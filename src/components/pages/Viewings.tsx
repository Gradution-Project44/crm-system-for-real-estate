import {
  addViewing,
  DeleteViewings,
  getClients,
  getProperties,
  getViewings,
  UpdateViewing,
} from "@/api";
import type {
  IClient,
  IColumn,
  INewViewing,
  IProperty,
  IViewing,
} from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import EntityFormCard from "../shared/EntityFormCard";
import { viewingFields, type Field } from "@/lib/formFields";
import useAuth from "@/context/useAuth";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { buildCsv, downloadFile } from "@/lib/exportCsv";
import { Link } from "react-router";
import TableSkeleton from "../UI/skeleton/TableSkeleton";
import { StatusBadge } from "../shared/StatusBadge";

const columns: IColumn<IViewing>[] = [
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
    key: "created_at",
    header: "Created at",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge value={row.status} />,
  },
  { key: "notes", header: "Notes" },
];

const toDateTimeLocal = (value?: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  const offsetMs = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
};

const Viewings = () => {
  const [viewings, setViewings] = useState<IViewing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [clients, setClients] = useState<IClient[]>([]);
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [editingViewing, setEditingViewing] = useState<IViewing | null>(null);
  const [deletingViewing, setDeletingViewing] = useState<IViewing | null>(null);
  const { admin } = useAuth();

  useEffect(() => {
    const loadViewings = async () => {
      try {
        const data = await getViewings();
        setViewings(data);
      } catch (err) {
        console.error(err);
        setError("Faild to load viewings");
      } finally {
        setLoading(false);
      }
    };

    loadViewings();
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

  const viewingsFormFields: Field[] = viewingFields.map((field) => {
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
    downloadFile("viewings.csv", buildCsv(columns, viewings));

  const handleSubmit = async (values: Record<string, string>) => {
    if (!admin) throw new Error("Current admin is not loaded");

    const newViewing: INewViewing = {
      scheduled_at: new Date(values.scheduled_at).toISOString(),
      status: values.status,
      notes: values.notes,
      admin_id: admin.id,
      client_id: Number(values.client_id),
      property_id: Number(values.property_id),
    };
    await addViewing(newViewing);
  };

  const handleEditSubmit = async (values: Record<string, string>) => {
    if (!editingViewing) throw new Error("No viewing selected for editing");

    const updateViewing = {
      scheduled_at: new Date(values.scheduled_at).toISOString(),
      status: values.status,
      notes: values.notes,
      client_id: Number(values.client_id),
      property_id: Number(values.property_id),
    };

    await UpdateViewing(editingViewing.id, updateViewing);
  };

  const editInitialValues = editingViewing
    ? {
        scheduled_at: toDateTimeLocal(editingViewing.scheduled_at),
        status: editingViewing.status ?? "",
        notes: editingViewing.notes ?? "",
        client_id: String(editingViewing.client_id ?? ""),
        property_id: String(editingViewing.property_id ?? ""),
      }
    : undefined;

  return (
    <div>
      <PageHeader title="Viewings" description="Manage your viewings">
        <EntityFormCard
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Add property"
          fields={viewingsFormFields}
          onSubmit={handleSubmit}
        />
        <EntityFormCard
          isOpen={editingViewing !== null}
          onOpenChange={(open) => {
            if (!open) setEditingViewing(null);
          }}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Edit Viewing"
          fields={viewingsFormFields}
          initialValues={editInitialValues}
          onSubmit={handleEditSubmit}
        />
        <Button variant="brand-outline" size="md" onClick={handleExport}>
          Export CSV
        </Button>
        <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
          Add Viewing
        </Button>
      </PageHeader>
      {loading && <TableSkeleton columns={7} rows={10} />}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={viewings}
          action={(row) => (
            <>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setEditingViewing(row)}
              >
                Edit
              </Button>
              <Button
                variant="brand-outline"
                size="sm"
                onClick={() => setDeletingViewing(row)}
              >
                Delete
              </Button>
            </>
          )}
        />
      )}

      <ConfirmDeleteDialog
        isOpen={deletingViewing !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingViewing(null);
        }}
        title="Delete Viewing"
        itemName={
          deletingViewing
            ? `${deletingViewing.property?.title ?? "Viewing"} (${new Date(
                deletingViewing.scheduled_at,
              ).toLocaleDateString("en-GB")})`
            : undefined
        }
        onConfirm={async () => {
          if (!deletingViewing) return;
          await DeleteViewings(deletingViewing.id);
          setRefreshKey((k) => k + 1);
        }}
      />
    </div>
  );
};

export default Viewings;
