export type { FieldType, FormField, FormSchema, SelectField, NonSelectField, VisibleWhenCondition } from "./form";
export type { ColumnConfig, TableConfig } from "./table";

export interface UserRecord {
  name: string;
  age: number;
  role: string;
  isActive: boolean;
  joiningDate: string;
}
