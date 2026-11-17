import { getPropertyTypes } from "@/api";
import type { IColumn, IPropertyType, INewPropertyType } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import { addPropertyType } from "@/api";
import { propertyTypeFields } from "@/lib/formFields";
import EntityFormCard from "../shared/EntityFormCard";
import useAuth from "@/context/useAuth";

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

  const handleSubmit = async (values: Record<string, string>) => {
    const newPropertyType: INewPropertyType = {
      name: values.name,
    };
    await addPropertyType(newPropertyType);
  };

  return (
    <div>
      <PageHeader
        title="Property Types"
        description="Manage your property types"
      >
        {isOwner && (
          <Button variant="brand-outline" size="md">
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
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={propertyTypes}
          action={
            isOwner
              ? () => (
                  <>
                    <Button variant="brand-outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="brand-outline" size="sm">
                      Delete
                    </Button>
                  </>
                )
              : undefined
          }
        />
      )}
    </div>
  );
};

export default PropertyType;
