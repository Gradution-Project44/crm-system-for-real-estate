import { addAdmin, getAdmins } from "@/api";
import type { IAdmin, IColumn, INewAdmin } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import { adminFields } from "@/lib/formFields";
import EntityFormCard from "../shared/EntityFormCard";
import useAuth from "@/context/useAuth";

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
  { key: "role", header: "Role" },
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
  const { isOwner } = useAuth();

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
        {isOwner && (
          <Button variant="brand-outline" size="md">
            Export CSV
          </Button>
        )}
        {isOwner && (
          <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
            Add Admin
          </Button>
        )}
      </PageHeader>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={admins}
          action={
            isOwner
              ? () => (
                  <>
                    <Button variant="brand-outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="brand-outline" size="sm">
                      Delete
                    </Button>
                  </>
                )
              : undefined
          }
        />
      )}
    </div>
  );
};

export default Admins;
