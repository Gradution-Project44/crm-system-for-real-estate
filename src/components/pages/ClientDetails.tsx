import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { DeleteClient, getClientById, UpdateClient } from "@/api";
import type { IClient } from "@/interfaces";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../UI/tabs";
import { Button } from "../UI/button";
import ViewingsTab from "./tabs/ClientViewingsTab";
import InteractionsTab from "./tabs/ClientInteractionsTab";
import DealsTab from "./tabs/ClientDealsTab";
import PageDetailsHeader from "../shared/PageDetailsHeader";
import EntityFormCard from "../shared/EntityFormCard";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { clientFields } from "@/lib/formFields";
import DetailsSkeleton from "../UI/skeleton/DetailsSkeleton";
import DetailsNotFound from "./DetailsNotFound";

const Detail = ({ label, value }: { label: string; value: string }) => (
  <div className="text-center">
    <p className="text-xs font-semibold uppercase tracking-wide text-[#8A8578]">
      {label}
    </p>
    <p className="mt-1 text-sm font-medium text-[#1F2937]">{value}</p>
  </div>
);

const tabTriggerClass =
  "flex-none cursor-pointer px-4 text-[#6B7280] hover:text-[#0B4F4A] data-active:text-[#0B4F4A] after:bg-[#0B4F4A]";

const ClientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [client, setClient] = useState<IClient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const loadClient = async () => {
      try {
        const data = await getClientById(Number(id));
        setClient(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load client");
      } finally {
        setLoading(false);
      }
    };
    loadClient();
  }, [id, refreshKey]);

  if (loading) return <DetailsSkeleton fields={5} tabs={3} />;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!client) return <DetailsNotFound entity="Client" backTo="/clients" />;

  const handleEditSubmit = async (values: Record<string, string>) => {
    await UpdateClient(client.id, {
      full_name: values.full_name,
      phone: values.phone,
      email: values.email,
      status: values.status,
      notes: values.notes || null,
    });
  };

  const editInitialValues = {
    full_name: client.full_name ?? "",
    phone: client.phone ?? "",
    email: client.email ?? "",
    status: client.status ?? "",
    notes: client.notes ?? "",
  };

  return (
    <div>
      <EntityFormCard
        isOpen={isEditing}
        onOpenChange={setIsEditing}
        onSaved={() => setRefreshKey((k) => k + 1)}
        title="Edit Client"
        fields={clientFields}
        initialValues={editInitialValues}
        onSubmit={handleEditSubmit}
      />

      <ConfirmDeleteDialog
        isOpen={isDeleting}
        onOpenChange={setIsDeleting}
        title="Delete Client"
        itemName={client.full_name}
        onConfirm={async () => {
          await DeleteClient(client.id);
          navigate("/clients");
        }}
      />

      <PageDetailsHeader title={client.full_name} description="Client Details">
        <Button variant="brand" size="md" onClick={() => setIsEditing(true)}>
          Edit
        </Button>
        <Button
          variant="brand-outline"
          size="md"
          onClick={() => setIsDeleting(true)}
        >
          Delete
        </Button>
      </PageDetailsHeader>

      <div className="grid grid-cols-2 gap-8 rounded-xl border border-[#E7E0D5] bg-white p-6 md:grid-cols-3 lg:grid-cols-5">
        <Detail label="Status" value={client.status ?? "-"} />
        <Detail label="Phone" value={client.phone ?? "-"} />
        <div className="justify-self-center">
          <Detail label="Email" value={client.email ?? "-"} />
        </div>
        <Detail label="Assigned admin" value={client.admin?.full_name ?? "-"} />
        <Detail
          label="Created at"
          value={new Date(client.created_at).toLocaleDateString("en-US")}
        />
      </div>
      <Tabs defaultValue="viewings" className="mt-6">
        <TabsList
          variant="line"
          className="w-full justify-start rounded-none border-b border-[#E7E0D5]"
        >
          <TabsTrigger value="viewings" className={tabTriggerClass}>
            Viewings
          </TabsTrigger>
          <TabsTrigger value="interactions" className={tabTriggerClass}>
            Interactions
          </TabsTrigger>
          <TabsTrigger value="deals" className={tabTriggerClass}>
            Deals
          </TabsTrigger>
        </TabsList>

        <TabsContent value="viewings" className="mt-2">
          <ViewingsTab clientId={client.id} />
        </TabsContent>
        <TabsContent value="interactions" className="mt-2">
          <InteractionsTab clientId={client.id} />
        </TabsContent>
        <TabsContent value="deals" className="mt-2">
          <DealsTab clientId={client.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ClientDetails;
