import { getViewings } from "@/api";
import type { IColumn, IViewing } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";

const columns: IColumn<IViewing>[] = [
  { key: "id", header: "ID" },
  {
    key: "client",
    header: "Client",
    render: (row) => (
      <span className="font-semibold text-[#0B4F4A]">
        {row.client?.full_name ?? "_"}
      </span>
    ),
  },
  {
    key: "property",
    header: "Property",
    render: (row) => row.property?.title ?? "_",
  },
  {
    key: "admin",
    header: "Assigned admin",
    render: (row) => row.admin?.full_name ?? "_",
  },
  {
    key: "scheduled_at",
    header: "Scheduled at",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
  {
    key: "created_at",
    header: "Created at",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
  { key: "status", header: "Status" },
  { key: "notes", header: "Notes" },
];

const Viewings = () => {
  const [viewings, setViewings] = useState<IViewing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadViewings = async () => {
      try {
        const data = await getViewings();
        setViewings(data);
      } catch (err) {
        console.error(err);
        setError("Faild to load viewings");
      } finally {
        setLoading(false);
      }
    };

    loadViewings();
  }, []);

  return (
    <div>
      <PageHeader title="Viewings" description="Manage your viewings">
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md">
          Add Viewings
        </Button>
      </PageHeader>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={viewings}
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

export default Viewings;
