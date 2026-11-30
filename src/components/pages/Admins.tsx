import { addAdmin, DeleteAdmin, getAdmins, UpdateAdmin } from "@/api";
import type { IAdmin, IColumn, INewAdmin } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import { adminFields } from "@/lib/formFields";
import EntityFormCard from "../shared/EntityFormCard";
import useAuth from "@/context/useAuth";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { buildCsv, downloadFile } from "@/lib/exportCsv";
import TableSkeleton from "../UI/skeleton/TableSkeleton";
import { StatusBadge } from "../shared/StatusBadge";

const columns: IColumn<IAdmin>[] = [
  { key: "id", header: "ID" },
  {
    key: "full_name",
    header: "Name",
    render: (row) => (
      <span className="font-semibold text-[#0B4F4A]">{row.full_name}</span>
    ),
  },
  { key: "phone", header: "Phone" },
  {
    key: "role",
    header: "Role",
    render: (row) => <StatusBadge value={row.role} />,
  },
  {
    key: "created_at",
    header: "Appointment date",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
];

const Admins = () => {
  const [admins, setAdmins] = useState<IAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingAdmin, setEditingAdmin] = useState<IAdmin | null>(null);
  const [deletingAdmin, setDeletingAdmin] = useState<IAdmin | null>(null);
  const { isOwner, admin } = useAuth();

  useEffect(() => {
    const loadAdmins = async () => {
      try {
        const data = await getAdmins();
        setAdmins(data);
      } catch (err) {
        console.error(err);
        setError("Faild to load admins");
      } finally {
        setLoading(false);
      }
    };

    loadAdmins();
  }, [refreshKey]);

  const handleExport = () =>
    downloadFile("admins.csv", buildCsv(columns, admins));

  const handleSubmit = async (values: Record<string, string>) => {
    const newAdmin: INewAdmin = {
      email: values.email,
      password: values.password,
      full_name: values.full_name,
      phone: values.phone,
      role: values.role,
    };

    await addAdmin(newAdmin);
  };

  const handleEditSubmit = async (values: Record<string, string>) => {
    if (!editingAdmin) throw new Error("No admin selected for editing");

    const updateAdmin = {
      full_name: values.full_name,
      phone: values.phone,
      role: values.role,
    };

    await UpdateAdmin(editingAdmin.id, updateAdmin);
  };

  const editInitialValues = editingAdmin
    ? {
        full_name: editingAdmin.full_name ?? "",
        phone: editingAdmin.phone ?? "",
        role: editingAdmin.role ?? "",
      }
    : undefined;

  return (
    <div>
      <PageHeader title="Admins" description="Manage your admins">
        <EntityFormCard
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Add Admin"
          fields={adminFields}
          onSubmit={handleSubmit}
        />
        <EntityFormCard
          isOpen={editingAdmin !== null}
          onOpenChange={(open) => {
            if (!open) setEditingAdmin(null);
          }}
          onSaved={() => setRefreshKey((k) => k + 1)}
          title="Edit Admin"
          fields={adminFields.filter(
            (field) => field.name !== "email" && field.name !== "password",
          )}
          initialValues={editInitialValues}
          onSubmit={handleEditSubmit}
        />
        {isOwner && (
          <Button variant="brand-outline" size="md" onClick={handleExport}>
            Export CSV
          </Button>
        )}
        {isOwner && (
          <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
            Add Admin
          </Button>
        )}
      </PageHeader>
      {loading && <TableSkeleton columns={7} rows={5} />}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={admins}
          action={
            isOwner
              ? (row) => (
                  <>
                    <Button
                      variant="brand-outline"
                      size="sm"
                      onClick={() => setEditingAdmin(row)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="brand-outline"
                      size="sm"
                      onClick={() => setDeletingAdmin(row)}
                      disabled={row.id === admin?.id || row.role === "owner"}
                    >
                      Delete
                    </Button>
                  </>
                )
              : undefined
          }
        />
      )}

      <ConfirmDeleteDialog
        isOpen={deletingAdmin !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingAdmin(null);
        }}
        title="Delete Admin"
        itemName={deletingAdmin?.full_name}
        onConfirm={async () => {
          if (!deletingAdmin) return;
          await DeleteAdmin(deletingAdmin.id);
          setRefreshKey((k) => k + 1);
        }}
      />
    </div>
  );
};

export default Admins;
