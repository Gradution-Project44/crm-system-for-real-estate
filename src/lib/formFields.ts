import { ADMIN_ROLE, CLIENT_STATUS } from "@/lib/constants";

export type Field = {
  name: string;
  label: string;
  type: "text" | "select" | "textarea" | "password";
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
  { name: "full_name", label: "Full Name", type: "text", step: 1 },
  { name: "phone", label: "Phone", type: "text", step: 1 },
  { name: "role", label: "Role", type: "select", options: ADMIN_ROLE, step: 1 },
  { name: "email", label: "Email", type: "text", step: 2 },
  { name: "password", label: "Password", type: "password", step: 2 },
];
