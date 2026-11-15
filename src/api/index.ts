import type {
  IAdmin,
  IClient,
  IDeal,
  IInteraction,
  INewClient,
  INewProperty,
  INewPropertyType,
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
  const { error } = await supabase
    .from("Clients")
    .insert(values);

  if (error) throw error;
};

export const getProperties = async (): Promise<IProperty[]> => {
  const { data, error } = await supabase
    .from("Properties")
    .select("*, type:PropertyTypes(name)");

  if (error) throw error;

  return data ?? [];
};

export const AddProperty = async (values:INewProperty) =>{
  const {error} = await supabase
  .from("Properties")
  .insert(values);

  if(error) throw error
}

export const getPropertyTypes = async (): Promise<IPropertyType[]> => {
  const { data, error } = await supabase.from("PropertyTypes").select("*");

  if (error) throw error;

  return data ?? [];
};

export const addPropertyType = async (values: INewPropertyType) => {
  const { error } = await supabase
    .from( "PropertyTypes") 
    .insert(values);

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
