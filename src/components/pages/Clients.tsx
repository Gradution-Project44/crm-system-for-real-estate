import { Button } from "@/components/UI/button";
import DataTable from "../shared/DataTable";
import PageHeader from "../shared/PageHeader";
import type { IClient, IColumn } from "@/interfaces";
import { useEffect, useState } from "react";
import { getClients } from "@/api";
import ClientFormCard from "./ClientFormCard";
import { useSearchParams } from "react-router";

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

  const raw = searchParams.get("highlight");
  const highlightedId = raw ? Number(raw) : null;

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
  }, []);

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
      <ClientFormCard isOpen={isOpen} onOpenChange={setIsOpen} />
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
