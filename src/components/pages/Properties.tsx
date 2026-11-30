import {
  AddProperty,
  DeleteProperty,
  getProperties,
  getPropertyTypes,
  UpdateProperty,
} from "@/api";
import type {
  IColumn,
  INewProperty,
  IProperty,
  IPropertyType,
} from "@/interfaces";
import { useEffect, useState } from "react";
import { Button } from "../UI/button";
import PageHeader from "../shared/PageHeader";
import DataTable from "../shared/DataTable";
import { Link, useSearchParams } from "react-router";
import EntityFormCard from "../shared/EntityFormCard";
import { propertyFields, type Field } from "@/lib/formFields";
import useAuth from "@/context/useAuth";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { buildCsv, downloadFile } from "@/lib/exportCsv";
import TableSkeleton from "../UI/skeleton/TableSkeleton";
import { StatusBadge } from "../shared/StatusBadge";

const columns: IColumn<IProperty>[] = [
  { key: "id", header: "ID" },
  {
    key: "title",
    header: "Title",
    render: (row) => (
      <Link
        to={`/properties/${row.id}`}
        className="font-semibold text-[#0B4F4A] hover:underline"
      >
        {row.title}
      </Link>
    ),
  },
  {
    key: "type",
    header: "Type",
    render: (row) => <StatusBadge value={row.type?.name} />,
    exportValue: (row) => row.type?.name ?? "",
  },
  { key: "address", header: "Location" },
  {
    key: "price",
    header: "Price",
    render: (row) => row.price?.toLocaleString("en-US") ?? "_",
  },
  { key: "area_sqm", header: "Area (m²)" },
  { key: "bedrooms", header: "Bedrooms" },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge value={row.status} />,
  },
  {
    key: "images",
    header: "Images",
    render: (row) => `${row.images?.length ?? 0} photo(s)`,
    exportValue: (row) => (row.images ?? []).join(" | "),
  },
  { key: "description", header: "Description" },
];

const Properties = () => {
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [propertyTypes, setPropertyTypes] = useState<IPropertyType[]>([]);
  const [editingProperty, setEditingProperty] = useState<IProperty | null>(
    null,
  );
  const [deletingProperty, setDeletingProperty] = useState<IProperty | null>(
    null,
  );
  const { admin } = useAuth();

  const raw = searchParams.get("highlight");
  const highlightedId = raw ? Number(raw) : null;

  useEffect(() => {
    const loadProperties = async () => {
      try {
        const data = await getProperties();
        setProperties(data);
      } catch (err) {
        console.error(err);
        setError("Faild to load properties");
      } finally {
        setLoading(false);
      }
    };

    loadProperties();
  }, [refreshKey]);

  useEffect(() => {
    const loadPropertyTypes = async () => {
      try {
        const data = await getPropertyTypes();
        setPropertyTypes(data);
      } catch (err) {
        console.error(err);
      }
    };

    loadPropertyTypes();
  }, []);

  useEffect(() => {
    if (highlightedId === null || loading) return;

    document
      .getElementById(`row-${highlightedId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });

    const timer = setTimeout(() => {
      setSearchParams({}, { replace: true });
    }, 2000);

    return () => clearTimeout(timer);
  }, [highlightedId, loading, setSearchParams]);

  const propertyFormFields: Field[] = propertyFields.map((field) =>
    field.name === "property_type_id"
      ? {
          ...field,
          options: propertyTypes.map((propertyType) => ({
            value: String(propertyType.id),
            label: propertyType.name,
          })),
        }
      : field,
  );

  const handleExport = () =>
    downloadFile("properties.csv", buildCsv(columns, properties));

  const handleSubmit = async (values: Record<string, string>) => {
    if (!admin) throw new Error("Current admin is not loaded");

    const newProperty: INewProperty = {
      title: values.title,
      address: values.address,
      price: Number(values.price),
      area_sqm: Number(values.area_sqm),
      bedrooms: Number(values.bedrooms),
      status: values.status,
      property_type_id: Number(values.property_type_id),
      admin_id: admin.id,
      images: JSON.parse(values.images || "[]"),
    };

    await AddProperty(newProperty);
  };

  const handleEditSubmit = async (values: Record<string, string>) => {
    if (!editingProperty) throw new Error("No property selected for editing");

    const updateProperty = {
      title: values.title,
      address: values.address,
      price: Number(values.price),
      area_sqm: Number(values.area_sqm),
      bedrooms: Number(values.bedrooms),
      status: values.status,
      property_type_id: Number(values.property_type_id),
      images: JSON.parse(values.images || "[]"),
    };

    await UpdateProperty(editingProperty.id, updateProperty);
  };

  const editInitialValues = editingProperty
    ? {
        title: editingProperty.title ?? "",
        address: editingProperty.address ?? "",
        price: String(editingProperty.price ?? ""),
        area_sqm: String(editingProperty.area_sqm ?? ""),
        bedrooms: String(editingProperty.bedrooms ?? ""),
        status: editingProperty.status ?? "",
        property_type_id: String(editingProperty.property_type_id ?? ""),
        images: JSON.stringify(editingProperty.images ?? []),
      }
    : undefined;

  return (
    <div>
      <PageHeader title="Properties" description="Manage your properties">
        <EntityFormCard
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Add Property"
          fields={propertyFormFields}
          onSubmit={handleSubmit}
        />
        <EntityFormCard
          isOpen={editingProperty !== null}
          onOpenChange={(open) => {
            if (!open) setEditingProperty(null);
          }}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Edit Property"
          fields={propertyFormFields}
          initialValues={editInitialValues}
          onSubmit={handleEditSubmit}
        />
        <Button variant="brand-outline" size="md" onClick={handleExport}>
          Export CSV
        </Button>
        <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
          Add Property
        </Button>
      </PageHeader>
      {loading && <TableSkeleton columns={7} rows={10} />}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={properties}
          highlightedId={highlightedId}
          action={(row) => (
            <>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setEditingProperty(row)}
              >
                Edit
              </Button>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setDeletingProperty(row)}
              >
                Delete
              </Button>
            </>
          )}
        />
      )}

      <ConfirmDeleteDialog
        isOpen={deletingProperty !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingProperty(null);
        }}
        title="Delete Property"
        itemName={deletingProperty?.title}
        onConfirm={async () => {
          if (!deletingProperty) return;
          await DeleteProperty(deletingProperty.id);
          setRefreshKey((k) => k + 1);
        }}
      />
    </div>
  );
};

export default Properties;
