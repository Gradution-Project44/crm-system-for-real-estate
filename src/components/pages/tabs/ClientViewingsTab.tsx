import { useEffect, useState } from "react";
import DataTable from "../../shared/DataTable";
import { getViewingsByClientId } from "@/api";
import type { IClientViewing, IColumn } from "@/interfaces";
import { Link } from "react-router";
import { StatusBadge } from "@/components/shared/StatusBadge";

// 3 basic columns (decision): property, scheduled_at, status
const columns: IColumn<IClientViewing>[] = [
  {
    key: "property",
    header: "Property",
    render: (row) => (
      <Link
        to={`/properties/${row.id}`}
        className="font-semibold text-[#0B4F4A] hover:underline"
      >
        {row.property?.title ?? "-"}
      </Link>
    ),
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
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge value={row.status} />,
  },
];

const ViewingsTab = ({ clientId }: { clientId: number }) => {
  const [viewings, setViewings] = useState<IClientViewing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadViewings = async () => {
      try {
        const data = await getViewingsByClientId(clientId);
        setViewings(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load viewings");
      } finally {
        setLoading(false);
      }
    };
    loadViewings();
  }, [clientId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <DataTable columns={columns} data={viewings} />;
};

export default ViewingsTab;
