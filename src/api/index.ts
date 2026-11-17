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
    .select("*, admin:Admin(full_name)");

  if (error) throw error;

  return data ?? [];
};

export const addClient = async (values: INewClient) => {
  const { error } = await supabase.from("Clients").insert(values);

  if (error) throw error;
};

export const getProperties = async (): Promise<IProperty[]> => {
  const { data, error } = await supabase
    .from("Properties")
    .select("*, type:PropertyTypes(name)");

  if (error) throw error;

  return data ?? [];
};

export const AddProperty = async (values: INewProperty) => {
  const { error } = await supabase.from("Properties").insert(values);

  if (error) throw error;
};

export const getPropertyTypes = async (): Promise<IPropertyType[]> => {
  const { data, error } = await supabase.from("PropertyTypes").select("*");

  if (error) throw error;

  return data ?? [];
};

export const addPropertyType = async (values: INewPropertyType) => {
  const { error } = await supabase.from("PropertyTypes").insert(values);

  if (error) throw error;
};

export const getDeals = async (): Promise<IDeal[]> => {
  const { data, error } = await supabase
    .from("Deals")
    .select(
      "*, admin:Admin(full_name), client:Clients(full_name), property:Properties(title)",
    );

  if (error) throw error;

  return data ?? [];
};

export const addDeals = async (values: INewDeal) => {
  const { error } = await supabase.from("Deals").insert(values);

  if (error) throw error;
};

export const getViewings = async (): Promise<IViewing[]> => {
  const { data, error } = await supabase
    .from("Viewings")
    .select(
      "*, admin:Admin(full_name), client:Clients(full_name), property:Properties(title)",
    );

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
export const getInteractions = async (): Promise<IInteraction[]> => {
  const { data, error } = await supabase
    .from("Interactions")
    .select("*, admin:Admin(full_name), client:Clients(full_name)");

  if (error) throw error;

  return data ?? [];
};

export const addInteraction = async (interaction: INewInteraction) => {
  const { error } = await supabase.from("Interactionsس").insert(interaction);
  if (error) {
    console.error("Error adding interaction:", error);
    throw error;
  }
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
