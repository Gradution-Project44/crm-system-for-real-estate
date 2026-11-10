import { getProperties } from "@/api";
import type { IColumn, IProperty } from "@/interfaces";
import { useEffect, useState } from "react";
import { Button } from "../UI/button";
import PageHeader from "../shared/PageHeader";
import DataTable from "../shared/DataTable";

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

  return (
    <div>
      <PageHeader title="Properties" description="Manage your properties">
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md">
          Add Client
        </Button>
      </PageHeader>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={properties}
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
