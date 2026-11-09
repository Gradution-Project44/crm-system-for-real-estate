import { Button } from "@/components/UI/button";
import DataTable from "../shared/DataTable";
import PageHeader from "../shared/PageHeader";

const Clients = () => {
  return (
    <div>
      <PageHeader title="Clients" description="Manage your clients">
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md">
          Add Client
        </Button>
      </PageHeader>
      <DataTable />
    </div>
  );
};

export default Clients;
