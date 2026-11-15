import { getAdmins } from "@/api";
import type { IAdmin, IColumn } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";
import { adminFields } from "@/lib/formFields";
import EntityFormCard from "../shared/EntityFormCard";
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
  }, []);
const handleSubmit = async (values: Record<string, string>) => { // مؤقت
  console.log("Admin form values (not saved yet):", values);
};
  return (
    <div>
      <PageHeader title="Admins" description="Manage your admins">
        <EntityFormCard
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onSaved={() => {}}
        title="Add Admin"
        fields={adminFields}
        onSubmit={handleSubmit}/>
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
          Add Admin
        </Button>
      </PageHeader>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={admins}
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

export default Admins;
