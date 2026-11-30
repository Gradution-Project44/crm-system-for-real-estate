import { Button } from "@/components/UI/button";
import DataTable from "../shared/DataTable";
import PageHeader from "../shared/PageHeader";
import type { IClient, IColumn, INewClient } from "@/interfaces";
import { useEffect, useState } from "react";
import { DeleteClient, getClients, UpdateClient } from "@/api";
import { Link, useSearchParams } from "react-router";
import EntityFormCard from "../shared/EntityFormCard";
import { clientFields } from "@/lib/formFields";
import { addClient } from "@/api";
import useAuth from "@/context/useAuth";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { buildCsv, downloadFile } from "@/lib/exportCsv";
import TableSkeleton from "../UI/skeleton/TableSkeleton";
import { StatusBadge } from "../shared/StatusBadge";

const columns: IColumn<IClient>[] = [
  { key: "id", header: "ID" },
  {
    key: "full_name",
    header: "Name",
    render: (row) => (
      <Link
        to={`/clients/${row.id}`}
        className="font-semibold text-[#0B4F4A] hover:underline"
      >
        {row.full_name}
      </Link>
    ),
  },
  { key: "phone", header: "Phone" },
  { key: "email", header: "Email" },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge value={row.status} />,
  },
  {
    key: "created_at",
    header: "Created at",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
  {
    key: "admin",
    header: "Assigned admin",
    render: (row) => row.admin?.full_name ?? "_",
    exportValue: (row) => row.admin?.full_name ?? "",
  },
  { key: "notes", header: "Notes" },
];

const Clients = () => {
  const [clients, setClients] = useState<IClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingClient, setEditingClient] = useState<IClient | null>(null);
  const [deletingClient, setDeletingClient] = useState<IClient | null>(null);
  const raw = searchParams.get("highlight");
  const highlightedId = raw ? Number(raw) : null;
  const { admin } = useAuth();

  //Load clients from the API when the component mounts or when refreshKey changes
  useEffect(() => {
    const loadClients = async () => {
      try {
        const data = await getClients();
        setClients(data);
      } catch (err) {
        console.error(err);
        setError("Faild to load clients");
      } finally {
        setLoading(false);
      }
    };
    loadClients();
  }, [refreshKey]);

  //Scroll to the highlighted row if highlightedId is present in the URL and clear it after 1.3 seconds
  useEffect(() => {
    if (highlightedId === null || loading) return;

    document
      .getElementById(`row-${highlightedId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });

    const timer = setTimeout(() => {
      setSearchParams({}, { replace: true });
    }, 2000);

    return () => clearTimeout(timer);
  }, [highlightedId, loading, setSearchParams]);

  const handleExport = () =>
    downloadFile("clients.csv", buildCsv(columns, clients));

  const handleSubmit = async (values: Record<string, string>) => {
    if (!admin) throw new Error("Current admin is not loaded");

    const newClient: INewClient = {
      full_name: values.full_name,
      phone: values.phone,
      email: values.email,
      status: values.status,
      notes: values.notes || null,
      admin_id: admin.id,
    };

    await addClient(newClient);
  };

  const handleEditSubmit = async (values: Record<string, string>) => {
    if (!editingClient) throw new Error("No client selected for editing");

    const updateClient = {
      full_name: values.full_name,
      phone: values.phone,
      email: values.email,
      status: values.status,
      notes: values.notes || null,
    };

    await UpdateClient(editingClient.id, updateClient);
  };

  const editInitialValues = editingClient
    ? {
        full_name: editingClient.full_name ?? "",
        phone: editingClient.phone ?? "",
        email: editingClient.email ?? "",
        status: editingClient.status ?? "",
        notes: editingClient.notes ?? "",
      }
    : undefined;

  return (
    <div>
      <EntityFormCard
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onSaved={() => setRefreshKey((k) => k + 1)}
        title="Add Client"
        fields={clientFields}
        onSubmit={handleSubmit}
      />
      <EntityFormCard
        isOpen={editingClient !== null}
        onOpenChange={(open) => {
          if (!open) setEditingClient(null);
        }}
        onSaved={() => setRefreshKey((k) => k + 1)}
        title="Edit Client"
        fields={clientFields}
        initialValues={editInitialValues}
        onSubmit={handleEditSubmit}
      />
      <PageHeader title="Clients" description="Manage your clients">
        <Button variant="brand-outline" size="md" onClick={handleExport}>
          Export CSV
        </Button>
        <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
          Add Client
        </Button>
      </PageHeader>
      {loading && <TableSkeleton columns={7} rows={10} />}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={clients}
          highlightedId={highlightedId}
          action={(row) => (
            <>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setEditingClient(row)}
              >
                Edit
              </Button>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setDeletingClient(row)}
              >
                Delete
              </Button>
            </>
          )}
        />
      )}

      <ConfirmDeleteDialog
        isOpen={deletingClient !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingClient(null);
        }}
        title="Delete Client"
        itemName={deletingClient?.full_name}
        onConfirm={async () => {
          if (!deletingClient) return;
          await DeleteClient(deletingClient.id);
          setRefreshKey((k) => k + 1);
        }}
      />
    </div>
  );
};

export default Clients;
