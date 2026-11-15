import { getClients, getDeals, getProperties } from "@/api";
import type { IClient, IDeal, IProperty } from "@/interfaces";
import {
  getActiveDealsCount,
  getDealsByMonth,
  getDealsByStage,
  getPropertiesByType,
  getTotalRevenue,
} from "@/lib/dashboardUtils";
import { useEffect, useState } from "react";

export const useDashboardData = () => {
  const [clients, setClients] = useState<IClient[]>([]);
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [deals, setDeals] = useState<IDeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [clientsData, propertiesData, dealsData] = await Promise.all([
          getClients(),
          getProperties(),
          getDeals(),
        ]);
        setClients(clientsData);
        setProperties(propertiesData);
        setDeals(dealsData);
      } catch (err) {
        setError(
          (err as { message?: string }).message ??
            "Failed to load dashboard data",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return {
    loading,
    error,
    totalClients: clients.length,
    totalProperties: properties.length,
    activeDeals: getActiveDealsCount(deals),
    totalRevenue: getTotalRevenue(deals),
    dealsByStage: getDealsByStage(deals),
    dealsByMonth: getDealsByMonth(deals),
    propertiesByType: getPropertiesByType(properties),
  };
};
