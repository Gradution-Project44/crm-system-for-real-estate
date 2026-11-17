export const CLIENT_STATUS = [
  "lead",
  "active",
  "converted",
  "inactive",
] as const;

export const DEAL_STAGE = ["negotiation", "agreed", "won", "lost"] as const;

export const INTERACTION_TYPE = [
  "call",
  "message",
  "meeting",
  "email",
] as const;

export const VIEWING_STATUS = ["scheduled", "completed", "cancelled"] as const;

export const PROPERTY_STATUS = ["available", "reserved", "sold"] as const;

export const ADMIN_ROLE = ["owner", "employee"] as const;
