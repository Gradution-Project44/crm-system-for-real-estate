import { getPropertyTypes } from "@/api";
import type { IColumn, IPropertyType } from "@/interfaces";
import { useEffect, useState } from "react";
import PageHeader from "../shared/PageHeader";
import { Button } from "../UI/button";
import DataTable from "../shared/DataTable";

const columns: IColumn<IPropertyType>[] = [
  { key: "id", header: "ID" },
  { key: "name", header: "Name" },
];

const PropertyType = () => {
  const [propertyTypes, setPropertyTypes] = useState<IPropertyType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPropertyTypes = async () => {
      try {
        const data = await getPropertyTypes();
        setPropertyTypes(data);
      } catch (err) {
        console.error(err);
        setError("Faild to load property types");
      } finally {
        setLoading(false);
      }
    };

    loadPropertyTypes();
  }, []);
  return (
    <div>
      <PageHeader
        title="Property Types"
        description="Manage your property types"
      >
        <Button variant="brand-outline" size="md">
          Export CSV
        </Button>
        <Button variant="brand" size="md">
          Add Client
        </Button>
      </PageHeader>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <DataTable
          columns={columns}
          data={propertyTypes}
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

export default PropertyType;
