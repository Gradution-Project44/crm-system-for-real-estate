import { Button } from "@/components/UI/button";
import DataTable from "../shared/DataTable";
import PageHeader from "../shared/PageHeader";
import type { IClient, IColumn, INewClient } from "@/interfaces";
import { useEffect, useState } from "react";
import { getClients } from "@/api";
import { useSearchParams } from "react-router";
import EntityFormCard from "../shared/EntityFormCard";
import { clientFields } from "@/lib/formFields";
import { addClient } from "@/api";
import useAuth from "@/context/useAuth";

const columns: IColumn<IClient>[] = [
  { key: "id", header: "ID" },
  {
    key: "full_name",
    header: "Name",
    render: (row) => (
      <span className="font-semibold text-[#0B4F4A]">{row.full_name}</span>
    ),
  },
  { key: "phone", header: "Phone" },
  { key: "email", header: "Email" },
  {
    key: "created_at",
    header: "Created at",
    render: (row) => new Date(row.created_at).toLocaleDateString("en-US"),
  },
  {
    key: "admin",
    header: "Assigned admin",
    render: (row) => row.admin?.full_name ?? "_",
  },
];

const Clients = () => {
  const [clients, setClients] = useState<IClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [refreshKey, setRefreshKey] = useState(0);
  const raw = searchParams.get("highlight");
  const highlightedId = raw ? Number(raw) : null;
  const { admin } = useAuth();

  //Handle submit event to add a new client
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
    }, 1300);

    return () => clearTimeout(timer);
  }, [highlightedId, loading, setSearchParams]);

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
      <PageHeader title="Clients" description="Manage your clients">
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md" onClick={() => setIsOpen(true)}>
          Add Client
        </Button>
      </PageHeader>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={clients}
          highlightedId={highlightedId}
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

export default Clients;
