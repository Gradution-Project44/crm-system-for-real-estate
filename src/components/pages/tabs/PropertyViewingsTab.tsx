import { useEffect, useState } from "react";
import DataTable from "../../shared/DataTable";
import { getViewingsByPropertyId } from "@/api";
import type { IColumn, IPropertyViewing } from "@/interfaces";
import { Link } from "react-router";
import { StatusBadge } from "@/components/shared/StatusBadge";

const columns: IColumn<IPropertyViewing>[] = [
  {
    key: "client",
    header: "Client",
    render: (row) => (
      <Link
        to={`/clients/${row.id}`}
        className="font-semibold text-[#0B4F4A] hover:underline"
      >
        {row.client?.full_name ?? "-"}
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

const PropertyViewingsTab = ({ propertyId }: { propertyId: number }) => {
  const [viewings, setViewings] = useState<IPropertyViewing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadViewings = async () => {
      try {
        const data = await getViewingsByPropertyId(propertyId);
        setViewings(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load viewings");
      } finally {
        setLoading(false);
      }
    };
    loadViewings();
  }, [propertyId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <DataTable columns={columns} data={viewings} />;
};

export default PropertyViewingsTab;
