import { Badge } from "@/components/UI/badge";

type BadgeVariant =
  | "warning"
  | "info"
  | "success"
  | "danger"
  | "neutral"
  | "copper"
  | "teal";

const VARIANT_BY_VALUE: Record<string, BadgeVariant> = {
  // CLIENT_STATUS
  lead: "info",
  active: "success",
  converted: "teal",
  inactive: "neutral",
  // DEAL_STAGE (نفس ألوان الـ chart)
  negotiation: "warning",
  agreed: "info",
  won: "success",
  lost: "danger",
  // INTERACTION_TYPE
  call: "teal",
  message: "info",
  meeting: "copper",
  email: "neutral",
  // VIEWING_STATUS
  scheduled: "info",
  completed: "success",
  cancelled: "danger",
  // PROPERTY_STATUS
  available: "success",
  reserved: "warning",
  sold: "neutral",
  // ADMIN_ROLE
  owner: "teal",
  employee: "neutral",
  // أنواع العقارات (PropertyTypes.name)
  apartment: "teal",
  villa: "copper",
  shop: "info",
  land: "neutral",
};

interface IProps {
  value: string | null | undefined;
}

export function StatusBadge({ value }: IProps) {
  if (!value) return <span className="text-[#9CA3AF]">–</span>;

  const variant = VARIANT_BY_VALUE[value.toLowerCase()] ?? "neutral";

  return (
    <Badge
      variant={variant}
      className="h-6 px-2.5 text-xs font-semibold capitalize"
    >
      {value}
    </Badge>
  );
}
