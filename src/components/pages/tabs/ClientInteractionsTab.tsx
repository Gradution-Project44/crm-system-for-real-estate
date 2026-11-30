import { useEffect, useState } from "react";
import DataTable from "../../shared/DataTable";
import { getInteractionsByClientId } from "@/api";
import type { IClientInteraction, IColumn } from "@/interfaces";
import { StatusBadge } from "@/components/shared/StatusBadge";

const columns: IColumn<IClientInteraction>[] = [
  {
    key: "type",
    header: "Type",
    render: (row) => <StatusBadge value={row.type} />,
  },
  {
    key: "notes",
    header: "Notes",
    render: (row) => (
      <span className="block max-w-md truncate" title={row.notes ?? ""}>
        {row.notes ?? "-"}
      </span>
    ),
  },
  {
    key: "created_at",
    header: "Date",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
];

const InteractionsTab = ({ clientId }: { clientId: number }) => {
  const [interactions, setInteractions] = useState<IClientInteraction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadInteractions = async () => {
      try {
        const data = await getInteractionsByClientId(clientId);
        setInteractions(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load interactions");
      } finally {
        setLoading(false);
      }
    };
    loadInteractions();
  }, [clientId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <DataTable columns={columns} data={interactions} />;
};

export default InteractionsTab;
