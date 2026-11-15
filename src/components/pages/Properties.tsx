import { getProperties } from "@/api";
import type { IColumn, IProperty } from "@/interfaces";
import { useEffect, useState } from "react";
import { Button } from "../UI/button";
import PageHeader from "../shared/PageHeader";
import DataTable from "../shared/DataTable";
import { useSearchParams } from "react-router";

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

const Properties = () => {
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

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
  }, []);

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
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md">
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
