import { addDeals, getDeals } from "@/api";
import type { IColumn, IDeal, INewDeal } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import EntityFormCard from "../shared/EntityFormCard";
import { dealFields } from "@/lib/formFields";

const CLOSED_STAGES = ["won", "lost"];

const validateClosedAt = (stage: string, closedAt: string): string => {
  const isClosed = CLOSED_STAGES.includes(stage);

  if (isClosed && closedAt === "")
    return "Closed date is required for won or lost deals";

  if (!isClosed && closedAt !== "")
    return "Closed date must be empty unless the deal is won or lost";

  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD بتوقيت جهازك
  if (isClosed && closedAt < today) return "Closed date cannot be in the past";

  return "";
};

const columns: IColumn<IDeal>[] = [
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
  { key: "amount", header: "Amount" },
  { key: "stage", header: "Stage" },
  {
    key: "closed_at",
    header: "Closed at",
    render: (row) =>
      row.closed_at ? new Date(row.closed_at).toLocaleDateString("en-US") : "_",
  },
  {
    key: "created_at",
    header: "Created at",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
];

const Deals = () => {
  const [deals, setDeals] = useState<IDeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [closedAtError, setClosedAtError] = useState("");
  useEffect(() => {
    const loadDeals = async () => {
      try {
        const data = await getDeals();
        setDeals(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load deals");
      } finally {
        setLoading(false);
      }
    };

    loadDeals();
  }, [refreshKey]);

  const handleSubmit = async (values: Record<string, string>) => {
    const closedAtMessage = validateClosedAt(values.stage, values.closed_at);
    setClosedAtError(closedAtMessage);
    if (closedAtMessage) throw new Error(closedAtMessage);
    const newDeal: INewDeal = {
      amount: Number(values.amount),
      closed_at: values.closed_at === "" ? null : values.closed_at,
      stage: values.stage,
    };

    await addDeals(newDeal);
  };

  return (
    <div>
      <PageHeader title="Deals" description="Manage your deals">
        <EntityFormCard
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onSaved={() => setRefreshKey((key) => key + 1)}
          title="Add Deal"
          fields={dealFields}
          onSubmit={handleSubmit}
          formError={closedAtError}
        />
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button
          variant="brand"
          size="md"
          onClick={() => {
            setClosedAtError("");
            setIsOpen(true);
          }}
        >
          Add Deals
        </Button>
      </PageHeader>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={deals}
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

export default Deals;
