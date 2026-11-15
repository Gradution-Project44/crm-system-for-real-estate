import { getInteractions } from "@/api";
import type { IColumn, IInteraction } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";

const columns: IColumn<IInteraction>[] = [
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
  { key: "type", header: "Type" },
  {
    key: "admin",
    header: "Assigned admin",
    render: (row) => row.admin?.full_name ?? "_",
  },
  {
    key: "created_at",
    header: "Created at",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
  { key: "notes", header: "Notes" },
];

const Interactions = () => {
  const [interactions, setInteractions] = useState<IInteraction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadInteractions = async () => {
      try {
        const data = await getInteractions();
        setInteractions(data);
      } catch (err) {
        console.error(err);
        setError("Faild to load interactions");
      } finally {
        setLoading(false);
      }
    };

    loadInteractions();
  }, []);

  return (
    <div>
      <PageHeader title="Interactions" description="Manage your interactions">
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md">
          Add Interaction
        </Button>
      </PageHeader>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={interactions}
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

export default Interactions;
