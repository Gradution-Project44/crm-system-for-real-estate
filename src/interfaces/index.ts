import type { Session } from "@supabase/supabase-js";

export interface IAuthContext {
  session: Session | null;
  loading: boolean;
}
