import {
  ADMIN_ROLE,
  CLIENT_STATUS,
  DEAL_STAGE,
  PROPERTY_STATUS,
} from "@/lib/constants";
export type Field = {
  name: string;
  label: string;
  type: "text" | "select" | "textarea" | "password" | "number" | "date";
  options?: readonly (string | Option)[];
  step?: number;
};

export type Option = { value: string; label: string };

export const clientFields: Field[] = [
  {
    name: "full_name",
    label: "Full Name",
    type: "text",
  },
  { name: "phone", label: "Phone", type: "text" },
  {
    name: "email",
    label: "Email",
    type: "text",
  },
  { name: "status", label: "Status", type: "select", options: CLIENT_STATUS },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const propertyTypeFields: Field[] = [
  { name: "name", label: "Name", type: "text" },
];

export const adminFields: Field[] = [
  { name: "full_name", label: "Full Name", type: "text" },
  { name: "phone", label: "Phone", type: "text" },
  { name: "role", label: "Role", type: "select", options: ADMIN_ROLE },
];
export const property: Field[] = [
  { name: "title", label: "title", type: "text" },
  { name: "address", label: "address", type: "text" },
  { name: "area_sqm", label: "area_sqm", type: "number" },
  { name: "bedrooms", label: "bedrooms", type: "number" },
  { name: "status", label: "status", type: "select", options: PROPERTY_STATUS },
  { name: "price", label: "price", type: "number" },
  { name: "type", label: "type", type: "text" },
];

export const dealFields: Field[] = [
  { name: "amount", label: "amount", type: "number" },
  { name: "stage", label: "stage", type: "select", options: DEAL_STAGE },
  { name: "closed_at", label: "closed_at", type: "date" },
];
