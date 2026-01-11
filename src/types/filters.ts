export type FieldType =
  | "text"
  | "number"
  | "date"
  | "boolean"
  | "singleSelect"
  | "multiSelect"
  | "currency";

export interface FilterField {
  key: string; 
  label: string;
  type: FieldType;
  options?: string[];
}

export interface FilterCondition {
  id: string;
  field: string;
  type: FieldType;
  operator: string;
  value: any;
}
