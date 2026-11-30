import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/UI/tabs";
import PropertyViewingsTab from "./tabs/PropertyViewingsTab";
import PropertyDealsTab from "./tabs/PropertyDealsTab";
import {
  DeleteProperty,
  getPropertyById,
  getPropertyTypes,
  UpdateProperty,
} from "@/api";
import type { IProperty, IPropertyType } from "@/interfaces";
import { Button } from "../UI/button";
import PageDetailsHeader from "../shared/PageDetailsHeader";
import EntityFormCard from "../shared/EntityFormCard";
import ConfirmDeleteDialog from "../shared/ConfirmDeleteDialog";
import { propertyFields, type Field } from "@/lib/formFields";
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

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<IProperty | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [propertyTypes, setPropertyTypes] = useState<IPropertyType[]>([]);

  useEffect(() => {
    const loadProperty = async () => {
      try {
        const data = await getPropertyById(Number(id));
        setProperty(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load property");
      } finally {
        setLoading(false);
      }
    };
    loadProperty();
  }, [id, refreshKey]);

  useEffect(() => {
    const loadPropertyTypes = async () => {
      try {
        setPropertyTypes(await getPropertyTypes());
      } catch (err) {
        console.error(err);
      }
    };
    loadPropertyTypes();
  }, []);

  if (loading) return <DetailsSkeleton fields={6} tabs={2} />;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!property)
    return <DetailsNotFound entity="Properties" backTo="/properties" />;

  const propertyFormFields: Field[] = propertyFields.map((field) =>
    field.name === "property_type_id"
      ? {
          ...field,
          options: propertyTypes.map((propertyType) => ({
            value: String(propertyType.id),
            label: propertyType.name,
          })),
        }
      : field,
  );

  const handleEditSubmit = async (values: Record<string, string>) => {
    await UpdateProperty(property.id, {
      title: values.title,
      address: values.address,
      price: Number(values.price),
      area_sqm: Number(values.area_sqm),
      bedrooms: Number(values.bedrooms),
      status: values.status,
      property_type_id: Number(values.property_type_id),
      images: JSON.parse(values.images || "[]"),
    });
  };

  const editInitialValues = {
    title: property.title ?? "",
    address: property.address ?? "",
    price: String(property.price ?? ""),
    area_sqm: String(property.area_sqm ?? ""),
    bedrooms: String(property.bedrooms ?? ""),
    status: property.status ?? "",
    property_type_id: String(property.property_type_id ?? ""),
    images: JSON.stringify(property.images ?? []),
  };

  return (
    <div>
      <EntityFormCard
        isOpen={isEditing}
        onOpenChange={setIsEditing}
        onSaved={() => setRefreshKey((k) => k + 1)}
        title="Edit Property"
        fields={propertyFormFields}
        initialValues={editInitialValues}
        onSubmit={handleEditSubmit}
      />

      <ConfirmDeleteDialog
        isOpen={isDeleting}
        onOpenChange={setIsDeleting}
        title="Delete Property"
        itemName={property.title}
        onConfirm={async () => {
          await DeleteProperty(property.id);
          navigate("/properties");
        }}
      />

      <PageDetailsHeader title={property.title} description="Property Details">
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

      <div className="grid grid-cols-2 gap-6 rounded-xl border border-[#E7E0D5] bg-white p-6 md:grid-cols-3 lg:grid-cols-6">
        <Detail label="Type" value={property.type?.name ?? "-"} />
        <Detail label="Status" value={property.status ?? "-"} />
        <Detail
          label="Price"
          value={property.price?.toLocaleString("en-US") ?? "-"}
        />
        <Detail label="Location" value={property.address ?? "-"} />
        <Detail
          label="Area"
          value={property.area_sqm != null ? `${property.area_sqm} m²` : "-"}
        />
        <Detail
          label="Bedrooms"
          value={property.bedrooms != null ? String(property.bedrooms) : "-"}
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
          <TabsTrigger value="deals" className={tabTriggerClass}>
            Deals
          </TabsTrigger>
        </TabsList>

        <TabsContent value="viewings" className="mt-2">
          <PropertyViewingsTab propertyId={property.id} />
        </TabsContent>
        <TabsContent value="deals" className="mt-2">
          <PropertyDealsTab propertyId={property.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PropertyDetails;
