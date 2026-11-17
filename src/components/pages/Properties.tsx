import { AddProperty, getProperties } from "@/api";
import type { IColumn, INewProperty, IProperty } from "@/interfaces";
import { useEffect, useState } from "react";
import { Button } from "../UI/button";
import PageHeader from "../shared/PageHeader";
import DataTable from "../shared/DataTable";
import { useSearchParams } from "react-router";
import EntityFormCard from "../shared/EntityFormCard";
import { property } from "@/lib/formFields";

const columns: IColumn<IProperty>[] = [
  { key: "id", header: "ID" },
  { key: "title", header: "Title" },
  {
    key: "type",
    header: "Type",
    render: (row) => row.type?.name ?? "_",
  },
  { key: "address", header: "Location" },
  {
    key: "price",
    header: "Price",
    render: (row) => row.price?.toLocaleString("en-US") ?? "_",
  },
  { key: "area_sqm", header: "Area (m²)" },
  { key: "bedrooms", header: "Bedrooms" },
  { key: "status", header: "Status" },
];

const handleSubmit = async (values: Record<string, string>) => {
  const newProperty: INewProperty = {
    title: values.title,
    address: values.address,
    price: Number(values.price),
    area_sqm: Number(values.area_sqm),
    bedrooms: Number(values.bedrooms),
    status: values.status,
    type: values.text,
  };
  await AddProperty(newProperty);
};

const Properties = () => {
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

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
    if (highlightedId === null || loading) return;

    document
      .getElementById(`row-${highlightedId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });

    const timer = setTimeout(() => {
      setSearchParams({}, { replace: true });
    }, 1300);

    return () => clearTimeout(timer);
  }, [highlightedId, loading, setSearchParams]);

  return (
    <div>
      <PageHeader title="Properties" description="Manage your properties">
        <EntityFormCard
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Add property"
          fields={property}
          onSubmit={handleSubmit}
        />
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
          Add Properties
        </Button>
      </PageHeader>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={properties}
          highlightedId={highlightedId}
          action={() => (
            <>
              <Button variant="brand-outline" size="sm">
                Edit
              </Button>
              <Button variant="brand-outline" size="sm">
                Delete
              </Button>
            </>
          )}
        />
      )}
    </div>
  );
};

export default Properties;
