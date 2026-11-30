import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { getPendingViewings } from "@/api";
import type { IViewingRequest } from "@/interfaces";

export function usePendingViewings() {
  const [requests, setRequests] = useState<IViewingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      setRequests(await getPendingViewings());
      setError("");
    } catch {
      setError("Could not load requests");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();

    const channel = supabase
      .channel("pending-viewings")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "Viewings" },
        () => refresh(),
      )
      .subscribe((status) => console.log("Realtime:", status));

    return () => {
      supabase.removeChannel(channel);
    };
  }, [refresh]);

  return { requests, loading, error, refresh };
}
