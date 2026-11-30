import { useEffect, useState } from "react";
import DataTable from "../../shared/DataTable";
import { getDealsByPropertyId } from "@/api";
import type { IColumn, IPropertyDeal } from "@/interfaces";
import { Link } from "react-router";
import { StatusBadge } from "@/components/shared/StatusBadge";

// 3 basic columns (decision): client, stage, amount
const columns: IColumn<IPropertyDeal>[] = [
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
    key: "stage",
    header: "Stage",
    render: (row) => <StatusBadge value={row.stage} />,
  },
  {
    key: "amount",
    header: "Amount",
    render: (row) => row.amount?.toLocaleString("en-US") ?? "-",
  },
];

const PropertyDealsTab = ({ propertyId }: { propertyId: number }) => {
  const [deals, setDeals] = useState<IPropertyDeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDeals = async () => {
      try {
        const data = await getDealsByPropertyId(propertyId);
        setDeals(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load deals");
      } finally {
        setLoading(false);
      }
    };
    loadDeals();
  }, [propertyId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <DataTable columns={columns} data={deals} />;
};

export default PropertyDealsTab;
