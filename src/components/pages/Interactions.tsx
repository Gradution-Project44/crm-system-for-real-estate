import {
  addInteraction,
  DeleteInteraction,
  getClients,
  getInteractions,
  UpdateInteraction,
} from "@/api";
import type {
  IClient,
  IColumn,
  IInteraction,
  INewInteraction,
} from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import EntityFormCard from "../shared/EntityFormCard";
import { interactionFields, type Field } from "@/lib/formFields";
import useAuth from "@/context/useAuth";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { buildCsv, downloadFile } from "@/lib/exportCsv";
import { Link } from "react-router";
import TableSkeleton from "../UI/skeleton/TableSkeleton";
import { StatusBadge } from "../shared/StatusBadge";

const columns: IColumn<IInteraction>[] = [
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
    key: "type",
    header: "Type",
    render: (row) => <StatusBadge value={row.type} />,
  },
  {
    key: "admin",
    header: "Assigned admin",
    render: (row) => row.admin?.full_name ?? "_",
    exportValue: (row) => row.admin?.full_name ?? "",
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
  const [isOpen, setIsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [clients, setClients] = useState<IClient[]>([]);
  const [editingInteraction, setEditingInteraction] =
    useState<IInteraction | null>(null);
  const [deletingInteraction, setDeletingInteraction] =
    useState<IInteraction | null>(null);
  const { admin } = useAuth();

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

    loadClients();
  }, []);

  const interactionsFormFields: Field[] = interactionFields.map((field) =>
    field.name === "client_id"
      ? {
          ...field,
          options: clients.map((client) => ({
            value: String(client.id),
            label: client.full_name,
          })),
        }
      : field,
  );

  const handleExport = () =>
    downloadFile("interactions.csv", buildCsv(columns, interactions));

  const handleSubmit = async (values: Record<string, string>) => {
    if (!admin) throw new Error("Current admin is not loaded");

    const newInteraction: INewInteraction = {
      type: values.type,
      notes: values.notes,
      admin_id: admin.id,
      client_id: Number(values.client_id),
    };

    await addInteraction(newInteraction);
  };

  const handleEditSubmit = async (values: Record<string, string>) => {
    if (!editingInteraction)
      throw new Error("No interaction selected for editing");

    const updateInteraction = {
      type: values.type,
      notes: values.notes,
      client_id: Number(values.client_id),
    };

    await UpdateInteraction(editingInteraction.id, updateInteraction);
  };

  const editInitialValues = editingInteraction
    ? {
        type: editingInteraction.type ?? "",
        notes: editingInteraction.notes ?? "",
        client_id: String(editingInteraction.client_id ?? ""),
      }
    : undefined;

  return (
    <div>
      <PageHeader title="Interactions" description="Manage your interactions">
        <EntityFormCard
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onSaved={() => setRefreshKey((key) => key + 1)}
          title="Add Interaction"
          fields={interactionsFormFields}
          onSubmit={handleSubmit}
        />
        <EntityFormCard
          isOpen={editingInteraction !== null}
          onOpenChange={(open) => {
            if (!open) setEditingInteraction(null);
          }}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Edit Interaction"
          fields={interactionsFormFields}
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
            setIsOpen(true);
          }}
        >
          Add Interaction
        </Button>
      </PageHeader>
      {loading && <TableSkeleton columns={7} rows={10} />}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={interactions}
          action={(row) => (
            <>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setEditingInteraction(row)}
              >
                Edit
              </Button>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setDeletingInteraction(row)}
              >
                Delete
              </Button>
            </>
          )}
        />
      )}

      <ConfirmDeleteDialog
        isOpen={deletingInteraction !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingInteraction(null);
        }}
        title="Delete Interaction"
        itemName={
          deletingInteraction
            ? `Interaction #${deletingInteraction.id}`
            : undefined
        }
        onConfirm={async () => {
          if (!deletingInteraction) return;
          await DeleteInteraction(deletingInteraction.id);
          setRefreshKey((k) => k + 1);
        }}
      />
    </div>
  );
};

export default Interactions;
