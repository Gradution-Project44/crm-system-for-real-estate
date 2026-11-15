import { useDashboardData } from "@/hooks/useDashboardData";
import DealsByStageChart from "./dashboard/DealsByStageChart";
import DealsOverTimeChart from "./dashboard/DealsOverTimeChart";
import PropertiesByTypeChart from "./dashboard/PropertiesByTypeChart";
import StatCards from "./dashboard/StatCards";
import DashboardSkeleton from "../UI/skeleton/DashboardSkeleton";

function Dashboard() {
  const {
    loading,
    error,
    totalClients,
    totalProperties,
    activeDeals,
    totalRevenue,
    dealsByStage,
    dealsByMonth,
    propertiesByType,
  } = useDashboardData();

  if (loading) return <DashboardSkeleton />;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="space-y-4">
      <StatCards
        totalClients={totalClients}
        totalProperties={totalProperties}
        activeDeals={activeDeals}
        totalRevenue={totalRevenue}
      />
      <div className="grid grid-cols-3 gap-4">
        <DealsOverTimeChart data={dealsByMonth} className="col-span-2" />
        <PropertiesByTypeChart data={propertiesByType} />
        <DealsByStageChart data={dealsByStage} className="col-span-3" />
      </div>
    </div>
  );
}
export default Dashboard;
