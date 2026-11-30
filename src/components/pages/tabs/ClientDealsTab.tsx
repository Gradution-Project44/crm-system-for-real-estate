import { useEffect, useState } from "react";
import DataTable from "../../shared/DataTable";
import { getDealsByClientId } from "@/api";
import type { IClientDeal, IColumn } from "@/interfaces";
import { Link } from "react-router";
import { StatusBadge } from "@/components/shared/StatusBadge";

const columns: IColumn<IClientDeal>[] = [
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

const DealsTab = ({ clientId }: { clientId: number }) => {
  const [deals, setDeals] = useState<IClientDeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDeals = async () => {
      try {
        const data = await getDealsByClientId(clientId);
        setDeals(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load deals");
      } finally {
        setLoading(false);
      }
    };
    loadDeals();
  }, [clientId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <DataTable columns={columns} data={deals} />;
};

export default DealsTab;
