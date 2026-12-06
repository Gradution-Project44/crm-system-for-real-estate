import type { Session } from "@supabase/supabase-js";
import type { ReactNode } from "react";

export type IAdminClient = Pick<IClient, "id" | "full_name" | "phone">;

export interface IAuthContext {
  session: Session | null;
  loading: boolean;
  admin: IAdmin | null;
  isOwner: boolean;
}

export interface IColumn<T> {
  key: keyof T;
  header: string;
  render?: (row: T) => ReactNode;
  exportValue?: (row: T) => string;
}

export interface IClient {
  id: number;
  full_name: string;
  phone: string | null;
  email: string | null;
  status: string | null;
  created_at: string;
  notes: string | null;
  admin_id: number | null;
  admin: { full_name: string } | null;
}

export interface INewClient {
  full_name: string;
  phone: string;
  email: string;
  status: string;
  notes?: string | null;
  admin_id?: number;
}

export interface IClientViewing {
  id: number;
  scheduled_at: string;
  status: string;
  property: { title: string } | null;
}

export interface IClientInteraction {
  id: number;
  type: string;
  notes: string | null;
  created_at: string;
}
export interface IClientDeal {
  id: number;
  stage: string;
  amount: number | null;
  property: { title: string } | null;
}

export interface IProperty {
  id: number;
  title: string;
  address: string | null;
  price: number | null;
  area_sqm: number | null;
  bedrooms: number | null;
  status: string | null;
  created_at: string;
  admin_id: number | null;
  property_type_id: number | null;
  type: { name: string } | null;
  images: string[];
  description: string | null;
}

export interface INewProperty {
  title: string;
  address: string;
  price: number | null;
  area_sqm: number;
  bedrooms: number;
  status: string;
  property_type_id: number;
  admin_id: number;
  images: string[];
}

export interface IPropertyViewing {
  id: number;
  scheduled_at: string;
  status: string;
  client: { full_name: string } | null;
}

export interface IPropertyDeal {
  id: number;
  stage: string;
  amount: number | null;
  client: { full_name: string } | null;
}

export interface IPropertyType {
  id: number;
  name: string;
}

export interface INewPropertyType {
  name: string;
}
export interface IDeal {
  id: number;
  stage: string | null;
  amount: number | null;
  closed_at: string | null;
  created_at: string;
  admin_id: number | null;
  client_id: number | null;
  property_id: number | null;
  admin: { full_name: string } | null;
  client: { full_name: string } | null;
  property: { title: string } | null;
}

export interface INewDeal {
  amount: number;
  stage: string;
  closed_at: string | null;
  client_id: number;
  property_id: number;
  admin_id: number;
}

export interface IViewing {
  id: number;
  created_at: string;
  scheduled_at: string;
  status: string;
  notes: string;
  admin_id: number | null;
  client_id: number | null;
  property_id: number | null;
  admin: { full_name: string } | null;
  client: { full_name: string } | null;
  property: { title: string } | null;
}
export interface INewViewing {
  scheduled_at: string;
  status: string;
  notes: string;
  admin_id: number;
  client_id: number;
  property_id: number;
}
export interface IInteraction {
  id: number;
  created_at: string;
  type: string;
  notes: string;
  admin_id: number | null;
  client_id: number | null;
  admin: { full_name: string } | null;
  client: { full_name: string } | null;
}
export interface INewInteraction {
  type: string;
  notes: string;
  admin_id: number;
  client_id: number;
}
export interface IAdmin {
  id: number;
  full_name: string;
  phone: string | null;
  role: string;
  created_at: string;
  user_id: string | null;
}

export interface INewAdmin {
  email: string;
  password: string;
  full_name: string;
  phone: string;
  role: string;
}

export interface ISearchResult {
  id: number;
  type: "client" | "property";
  title: string;
  subtitle: string;
}

export interface IMonthlyDeals {
  month: string;
  deals: number;
}

export interface IStageDeals {
  stage: string;
  deals: number;
}

export interface IPropertyTypeCount {
  type: string;
  count: number;
}

export interface IConversation {
  id: number;
  title: string;
  created_at: string;
  updated_at: string;
  admin_id: number;
}

export interface IChatMessage {
  id: number;
  conversation_id: number;
  sender: "admin" | "assistant";
  content: string;
  created_at: string;
}

export interface IViewingRequest {
  id: number;
  scheduled_at: string;
  notes: string | null;
  created_at: string;
  client: { full_name: string; phone: string } | null;
  property: { title: string } | null;
}

export interface INotificationItemProps {
  request: IViewingRequest;
  onApprove: (id: number, scheduled_at?: string) => Promise<void>;
  onReject: (id: number) => Promise<void>;
}

export interface IImageUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
}

export interface IClientTransfer {
  client_id: number;
  new_admin_id: number;
}

export interface ITransferResult {
  clients: number;
  deals: number;
  viewings: number;
}
