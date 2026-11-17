import { supabase } from "@/lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";
import { useEffect, useState, type ReactNode } from "react";
import AuthContext from "./AuthContext";
import type { IAdmin } from "@/interfaces";
import { getCurrentAdmin } from "@/api";

interface IProps {
  children: ReactNode;
}

const AuthProvider = ({ children }: IProps) => {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [admin, setAdmin] = useState<IAdmin | null | undefined>(undefined);

  const userId = session?.user.id;

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setSessionLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
        if (!newSession) setAdmin(undefined);
      },
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return;

    let ignore = false;

    getCurrentAdmin(userId)
      .then((data) => {
        if (!ignore) setAdmin(data);
      })
      .catch(() => {
        if (!ignore) setAdmin(null);
      });

    return () => {
      ignore = true;
    };
  }, [userId]);

  const loading =
    sessionLoading || (userId !== undefined && admin === undefined);
  const isOwner = admin?.role === "owner";

  return (
    <AuthContext.Provider
      value={{ session, loading, admin: admin ?? null, isOwner }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
