import {
  DeletePropertyType,
  getPropertyTypes,
  UpdatePropertyType,
} from "@/api";
import type { IColumn, IPropertyType, INewPropertyType } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import { addPropertyType } from "@/api";
import { propertyTypeFields } from "@/lib/formFields";
import EntityFormCard from "../shared/EntityFormCard";
import useAuth from "@/context/useAuth";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { buildCsv, downloadFile } from "@/lib/exportCsv";
import TableSkeleton from "../UI/skeleton/TableSkeleton";

const columns: IColumn<IPropertyType>[] = [
  { key: "id", header: "ID" },
  { key: "name", header: "Name" },
];

const PropertyType = () => {
  const [propertyTypes, setPropertyTypes] = useState<IPropertyType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingPropertyType, setEditingPropertyType] =
    useState<IPropertyType | null>(null);
  const [deletingType, setDeletingType] = useState<IPropertyType | null>(null);
  const { isOwner } = useAuth();

  useEffect(() => {
    const loadPropertyTypes = async () => {
      try {
        const data = await getPropertyTypes();
        setPropertyTypes(data);
      } catch (err) {
        console.error(err);
        setError("Faild to load property types");
      } finally {
        setLoading(false);
      }
    };

    loadPropertyTypes();
  }, [refreshKey]);

  const handleExport = () =>
    downloadFile("propertyTypes.csv", buildCsv(columns, propertyTypes));

  const handleSubmit = async (values: Record<string, string>) => {
    const newPropertyType: INewPropertyType = {
      name: values.name,
    };
    await addPropertyType(newPropertyType);
  };

  const handleEditSubmit = async (values: Record<string, string>) => {
    if (!editingPropertyType)
      throw new Error("No property type selected for editing");

    const updatePropertyType = {
      name: values.name,
    };

    await UpdatePropertyType(editingPropertyType.id, updatePropertyType);
  };

  const editInitialValues = editingPropertyType
    ? {
        name: editingPropertyType.name ?? "",
      }
    : undefined;

  return (
    <div>
      <PageHeader
        title="Property Types"
        description="Manage your property types"
      >
        {isOwner && (
          <Button variant="brand-outline" size="md" onClick={handleExport}>
            Export CSV
          </Button>
        )}
        {isOwner && (
          <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
            Add Property Type
          </Button>
        )}
      </PageHeader>
      <EntityFormCard
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onSaved={() => setRefreshKey((k) => k + 1)}
        title="Add Property Type"
        fields={propertyTypeFields}
        onSubmit={handleSubmit}
      />
      <EntityFormCard
        isOpen={editingPropertyType !== null}
        onOpenChange={(open) => {
          if (!open) setEditingPropertyType(null);
        }}
        onSaved={() => setRefreshKey((k) => k + 1)}
        title="Edit Property Type"
        fields={propertyTypeFields}
        initialValues={editInitialValues}
        onSubmit={handleEditSubmit}
      />
      {loading && <TableSkeleton columns={2} rows={4} />}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={propertyTypes}
          action={
            isOwner
              ? (row) => (
                  <>
                    <Button
                      variant="brand-outline"
                      size="sm"
                      onClick={() => setEditingPropertyType(row)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="brand-outline"
                      size="sm"
                      onClick={() => setDeletingType(row)}
                    >
                      Delete
                    </Button>
                  </>
                )
              : undefined
          }
        />
      )}

      <ConfirmDeleteDialog
        isOpen={deletingType !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingType(null);
        }}
        title="Delete Property Type"
        itemName={deletingType?.name}
        onConfirm={async () => {
          if (!deletingType) return;
          await DeletePropertyType(deletingType.id);
          setRefreshKey((k) => k + 1);
        }}
      />
    </div>
  );
};

export default PropertyType;
