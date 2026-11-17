import { addViewing, getViewings } from "@/api";
import type { IColumn, INewViewing, IViewing } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import EntityFormCard from "../shared/EntityFormCard";
import { viewingFields } from "@/lib/formFields";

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
    render: (row) =>
      new Date(row.scheduled_at).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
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
  const [isOpen, setIsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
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
  }, [refreshKey]);
  const handleSubmit = async (values: Record<string, string>) => {
    const newViewing: INewViewing = {
      scheduled_at: new Date(values.scheduled_at).toISOString(),
      status: values.status,
      notes: values.notes,
    };
    await addViewing(newViewing);
  };
  return (
    <div>
      <PageHeader title="Viewings" description="Manage your viewings">
        <EntityFormCard
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Add property"
          fields={viewingFields}
          onSubmit={handleSubmit}
        />
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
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
