import type {
  IDeal,
  IMonthlyDeals,
  IProperty,
  IPropertyTypeCount,
  IStageDeals,
} from "@/interfaces";

const ACTIVE_STAGES = ["negotiation", "agreed"];
const STAGE_ORDER = ["negotiation", "agreed", "won", "lost"];
const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const getTotalRevenue = (deals: IDeal[]): number =>
  deals
    .filter((deal) => deal.stage === "won")
    .reduce((sum, deal) => sum + (deal.amount ?? 0), 0);

export const getActiveDealsCount = (deals: IDeal[]): number =>
  deals.filter(
    (deal) => deal.stage !== null && ACTIVE_STAGES.includes(deal.stage),
  ).length;

export const getDealsByStage = (deals: IDeal[]): IStageDeals[] =>
  STAGE_ORDER.map((stage) => ({
    stage,
    deals: deals.filter((deal) => deal.stage === stage).length,
  }));

export const getPropertiesByType = (
  properties: IProperty[],
): IPropertyTypeCount[] => {
  const counts: Record<string, number> = {};

  properties.forEach((property) => {
    const name = property.type?.name ?? "Unknown";
    counts[name] = (counts[name] ?? 0) + 1;
  });

  return Object.entries(counts).map(([type, count]) => ({ type, count }));
};

export const getDealsByMonth = (deals: IDeal[]): IMonthlyDeals[] => {
  if (deals.length === 0) return [];

  const counts = new Map<number, number>();

  deals.forEach((deal) => {
    const date = new Date(deal.created_at);
    const key = date.getFullYear() * 12 + date.getMonth();
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });

  const keys = [...counts.keys()];
  const first = Math.min(...keys);
  const last = Math.max(...keys);

  const result: IMonthlyDeals[] = [];
  for (let key = first; key <= last; key++) {
    result.push({ month: MONTH_LABELS[key % 12], deals: counts.get(key) ?? 0 });
  }
  return result;
};
