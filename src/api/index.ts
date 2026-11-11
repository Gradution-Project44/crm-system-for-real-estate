import type {
  IAdmin,
  IClient,
  IDeal,
  IInteraction,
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

export const getProperties = async (): Promise<IProperty[]> => {
  const { data, error } = await supabase
    .from("Properties")
    .select("*, type:PropertyTypes(name)");

  if (error) throw error;

  return data ?? [];
};

export const getPropertyTypes = async (): Promise<IPropertyType[]> => {
  const { data, error } = await supabase.from("PropertyTypes").select("*");

  if (error) throw error;

  return data ?? [];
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

export const getViewings = async (): Promise<IViewing[]> => {
  const { data, error } = await supabase
    .from("Viewings")
    .select(
      "*, admin:Admin(full_name), client:Clients(full_name), property:Properties(title)",
    );

  if (error) throw error;

  return data ?? [];
};

export const getInteractions = async (): Promise<IInteraction[]> => {
  const { data, error } = await supabase
    .from("Interactions")
    .select("*, admin:Admin(full_name), client:Clients(full_name)");

  if (error) throw error;

  return data ?? [];
};

export const getAdmins = async (): Promise<IAdmin[]> => {
  const { data, error } = await supabase.from("Admin").select("*");

  if (error) throw error;

  return data ?? [];
};
