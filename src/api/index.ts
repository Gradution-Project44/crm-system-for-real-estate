import type {
  IAdmin,
  IClient,
  IDeal,
  IInteraction,
  INewAdmin,
  INewClient,
  INewDeal,
  INewInteraction,
  INewProperty,
  INewPropertyType,
  INewViewing,
  IProperty,
  IPropertyType,
  IViewing,
} from "@/interfaces";
import { supabase } from "@/lib/supabaseClient";

export const getClients = async (): Promise<IClient[]> => {
  const { data, error } = await supabase
    .from("Clients")
    .select("*, admin:Admin(full_name)")
    .order("id");

  if (error) throw error;

  return data ?? [];
};

export const addClient = async (values: INewClient) => {
  const { error } = await supabase.from("Clients").insert(values);

  if (error) throw error;
};

export const UpdateClient = async (
  id: number,
  client: Omit<INewClient, "admin_id">,
) => {
  const { error } = await supabase.from("Clients").update(client).eq("id", id);

  if (error) throw error;
};

export const DeleteClient = async (id: number) => {
  const { error } = await supabase.from("Clients").delete().eq("id", id);

  if (error) throw error;
};

export const getProperties = async (): Promise<IProperty[]> => {
  const { data, error } = await supabase
    .from("Properties")
    .select("*, type:PropertyTypes(name)")
    .order("id");

  if (error) throw error;

  return data ?? [];
};

export const AddProperty = async (values: INewProperty) => {
  const { error } = await supabase.from("Properties").insert(values);

  if (error) throw error;
};

export const UpdateProperty = async (
  id: number,
  property: Omit<INewProperty, "admin_id">,
) => {
  const { error } = await supabase
    .from("Properties")
    .update(property)
    .eq("id", id);

  if (error) throw error;
};

export const DeleteProperty = async (id: number) => {
  const { error } = await supabase.from("Properties").delete().eq("id", id);

  if (error) throw error;
};

export const getPropertyTypes = async (): Promise<IPropertyType[]> => {
  const { data, error } = await supabase
    .from("PropertyTypes")
    .select("*")
    .order("id");

  if (error) throw error;

  return data ?? [];
};

export const addPropertyType = async (values: INewPropertyType) => {
  const { error } = await supabase.from("PropertyTypes").insert(values);

  if (error) throw error;
};

export const UpdatePropertyType = async (
  id: number,
  property_type: Omit<INewPropertyType, "admin_id">,
) => {
  const { error } = await supabase
    .from("PropertyTypes")
    .update(property_type)
    .eq("id", id);

  if (error) throw error;
};

export const DeletePropertyType = async (id: number) => {
  const { error } = await supabase.from("PropertyTypes").delete().eq("id", id);

  if (error) throw error;
};

export const getDeals = async (): Promise<IDeal[]> => {
  const { data, error } = await supabase
    .from("Deals")
    .select(
      "*, admin:Admin(full_name), client:Clients(full_name), property:Properties(title)",
    )
    .order("id");

  if (error) throw error;

  return data ?? [];
};

export const addDeals = async (values: INewDeal) => {
  const { error } = await supabase.from("Deals").insert(values);

  if (error) throw error;
};

export const UpdateDeal = async (
  id: number,
  deal: Omit<INewDeal, "admin_id">,
) => {
  const { error } = await supabase.from("Deals").update(deal).eq("id", id);

  if (error) throw error;
};

export const DeleteDeal = async (id: number) => {
  const { error } = await supabase.from("Deals").delete().eq("id", id);

  if (error) throw error;
};

export const getViewings = async (): Promise<IViewing[]> => {
  const { data, error } = await supabase
    .from("Viewings")
    .select(
      "*, admin:Admin(full_name), client:Clients(full_name), property:Properties(title)",
    )
    .order("id");

  if (error) throw error;

  return data ?? [];
};

export const addViewing = async (viewing: INewViewing) => {
  const { error } = await supabase.from("Viewings").insert(viewing);
  if (error) {
    console.error("Error adding viewing:", error);
    throw error;
  }
};

export const UpdateViewing = async (
  id: number,
  viewing: Omit<INewViewing, "admin_id">,
) => {
  const { error } = await supabase
    .from("Viewings")
    .update(viewing)
    .eq("id", id);

  if (error) throw error;
};

export const DeleteViewings = async (id: number) => {
  const { error } = await supabase.from("viewings").delete().eq("id", id);

  if (error) throw error;
};

export const getInteractions = async (): Promise<IInteraction[]> => {
  const { data, error } = await supabase
    .from("Interactions")
    .select("*, admin:Admin(full_name), client:Clients(full_name)")
    .order("id");

  if (error) throw error;

  return data ?? [];
};

export const addInteraction = async (interaction: INewInteraction) => {
  const { error } = await supabase.from("Interactions").insert(interaction);
  if (error) {
    console.error("Error adding interaction:", error);
    throw error;
  }
};

export const UpdateInteraction = async (
  id: number,
  interaction: Omit<INewInteraction, "admin_id">,
) => {
  const { error } = await supabase
    .from("Interactions")
    .update(interaction)
    .eq("id", id);

  if (error) throw error;
};

export const DeleteInteraction = async (id: number) => {
  const { error } = await supabase.from("Interactions").delete().eq("id", id);

  if (error) throw error;
};

export const getAdmins = async (): Promise<IAdmin[]> => {
  const { data, error } = await supabase
    .from("Admin")
    .select("*")
    .order("id", { ascending: true });

  if (error) throw error;

  return data ?? [];
};

export const getCurrentAdmin = async (
  userId: string,
): Promise<IAdmin | null> => {
  const { data, error } = await supabase
    .from("Admin")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const addAdmin = async (newAdmin: INewAdmin) => {
  const { data, error } = await supabase.functions.invoke("create-admin", {
    body: newAdmin,
  });

  if (error) throw error;
  return data;
};

export const UpdateAdmin = async (
  id: number,
  admin: Omit<INewAdmin, "email" | "password">,
) => {
  const { error } = await supabase.from("Admin").update(admin).eq("id", id);

  if (error) throw error;
};

export const DeleteAdmin = async (id: number) => {
  const { data, error } = await supabase.functions.invoke("delete-admin", {
    body: { id },
  });

  if (error) throw error;
  return data;
};
