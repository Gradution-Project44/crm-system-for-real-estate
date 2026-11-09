import type { Session } from "@supabase/supabase-js";
import type { ReactNode } from "react";

export interface IAuthContext {
  session: Session | null;
  loading: boolean;
}

export interface IColumn<T> {
  key: keyof T;
  header: string;
  render?: (row: T) => ReactNode;
}
