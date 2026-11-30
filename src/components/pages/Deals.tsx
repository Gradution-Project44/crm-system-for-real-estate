import {
  addDeals,
  DeleteDeal,
  getClients,
  getDeals,
  getProperties,
  UpdateDeal,
} from "@/api";
import type {
  IClient,
  IColumn,
  IDeal,
  INewDeal,
  IProperty,
} from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import EntityFormCard from "../shared/EntityFormCard";
import { dealFields, type Field } from "@/lib/formFields";
import useAuth from "@/context/useAuth";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { buildCsv, downloadFile } from "@/lib/exportCsv";
import { Link } from "react-router";
import TableSkeleton from "../UI/skeleton/TableSkeleton";
import { StatusBadge } from "../shared/StatusBadge";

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
      <Link
        to={`/clients/${row.id}`}
        className="font-semibold text-[#0B4F4A] hover:underline"
      >
        {row.client?.full_name ?? "_"}
      </Link>
    ),
    exportValue: (row) => row.client?.full_name ?? "",
  },
  {
    key: "property",
    header: "Property",
    render: (row) => (
      <Link
        to={`/properties/${row.id}`}
        className="font-semibold text-[#0B4F4A] hover:underline"
      >
        {row.property?.title ?? "_"}
      </Link>
    ),
    exportValue: (row) => row.property?.title ?? "",
  },
  {
    key: "admin",
    header: "Assigned admin",
    render: (row) => row.admin?.full_name ?? "_",
    exportValue: (row) => row.admin?.full_name ?? "",
  },
  { key: "amount", header: "Amount" },
  {
    key: "stage",
    header: "Stage",
    render: (row) => <StatusBadge value={row.stage} />,
  },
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
  const [clients, setClients] = useState<IClient[]>([]);
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [editingDeal, setEditingDeal] = useState<IDeal | null>(null);
  const [deletingDeal, setDeletingDeal] = useState<IDeal | null>(null);
  const { admin } = useAuth();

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

  useEffect(() => {
    const loadClients = async () => {
      try {
        const data = await getClients();
        setClients(data);
      } catch (err) {
        console.error(err);
      }
    };

    const loadProperties = async () => {
      try {
        const data = await getProperties();
        setProperties(data);
      } catch (err) {
        console.error(err);
      }
    };

    loadClients();
    loadProperties();
  }, []);

  const dealsFormFields: Field[] = dealFields.map((field) => {
    if (field.name === "client_id") {
      return {
        ...field,
        options: clients.map((client) => ({
          value: String(client.id),
          label: client.full_name,
        })),
      };
    }

    if (field.name === "property_id") {
      return {
        ...field,
        options: properties.map((property) => ({
          value: String(property.id),
          label: property.title,
        })),
      };
    }

    return field;
  });

  const handleExport = () =>
    downloadFile("deals.csv", buildCsv(columns, deals));

  const handleSubmit = async (values: Record<string, string>) => {
    const closedAtMessage = validateClosedAt(values.stage, values.closed_at);
    setClosedAtError(closedAtMessage);
    if (closedAtMessage) throw new Error(closedAtMessage);
    if (!admin) throw new Error("Current admin is not loaded");

    const newDeal: INewDeal = {
      amount: Number(values.amount),
      closed_at: values.closed_at === "" ? null : values.closed_at,
      stage: values.stage,
      admin_id: admin.id,
      client_id: Number(values.client_id),
      property_id: Number(values.property_id),
    };

    await addDeals(newDeal);
  };

  const handleEditSubmit = async (values: Record<string, string>) => {
    if (!editingDeal) throw new Error("No deal selected for editing");

    const updateDeals = {
      amount: Number(values.amount),
      closed_at: values.closed_at === "" ? null : values.closed_at,
      stage: values.stage,
      client_id: Number(values.client_id),
      property_id: Number(values.property_id),
    };

    await UpdateDeal(editingDeal.id, updateDeals);
  };

  const editInitialValues = editingDeal
    ? {
        amount: String(editingDeal.amount ?? ""),
        closed_at: editingDeal.closed_at?.slice(0, 10) ?? "",
        stage: editingDeal.stage ?? "",
        client_id: String(editingDeal.client_id ?? ""),
        property_id: String(editingDeal.property_id ?? ""),
      }
    : undefined;

  return (
    <div>
      <PageHeader title="Deals" description="Manage your deals">
        <EntityFormCard
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onSaved={() => setRefreshKey((key) => key + 1)}
          title="Add Deal"
          fields={dealsFormFields}
          onSubmit={handleSubmit}
          formError={closedAtError}
        />
        <EntityFormCard
          isOpen={editingDeal !== null}
          onOpenChange={(open) => {
            if (!open) setEditingDeal(null);
          }}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Edit Deal"
          fields={dealsFormFields}
          initialValues={editInitialValues}
          onSubmit={handleEditSubmit}
        />
        <Button variant="brand-outline" size="md" onClick={handleExport}>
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
          Add Deal
        </Button>
      </PageHeader>

      {loading && <TableSkeleton columns={7} rows={10} />}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={deals}
          action={(row) => (
            <>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setEditingDeal(row)}
              >
                Edit
              </Button>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setDeletingDeal(row)}
              >
                Delete
              </Button>
            </>
          )}
        />
      )}

      <ConfirmDeleteDialog
        isOpen={deletingDeal !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingDeal(null);
        }}
        title="Delete Deal"
        itemName={deletingDeal ? `Deal #${deletingDeal.id}` : undefined}
        onConfirm={async () => {
          if (!deletingDeal) return;
          await DeleteDeal(deletingDeal.id);
          setRefreshKey((key) => key + 1);
        }}
      />
    </div>
  );
};

export default Deals;
