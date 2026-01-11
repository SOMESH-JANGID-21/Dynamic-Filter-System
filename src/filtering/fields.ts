import type { FilterField } from "../types/filters";

export const FILTER_FIELDS: FilterField[] = [
  { key: "name", label: "Name", type: "text" },
  { key: "email", label: "Email", type: "text" },
  {
    key: "department",
    label: "Department",
    type: "singleSelect",
    options: ["Engineering", "HR", "Sales", "Marketing"]
  },
  { key: "salary", label: "Salary", type: "currency" },
  { key: "joinDate", label: "Join Date", type: "date" },
  { key: "isActive", label: "Active", type: "boolean" },
  {
    key: "skills",
    label: "Skills",
    type: "multiSelect",
    options: ["React", "TypeScript", "Node.js", "GraphQL"]
  },
  { key: "address.city", label: "City", type: "text" }
];
