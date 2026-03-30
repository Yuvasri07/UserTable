export type FieldType = "text" | "number" | "select" | "checkbox" | "date";

export interface VisibleWhenCondition {
  field: string;
  value: unknown;
}

interface BaseField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  defaultValue?: string | number | boolean;
  visibleWhen?: VisibleWhenCondition;
}

export interface SelectField extends BaseField {
  type: "select";
  options: string[];
}

export interface NonSelectField extends BaseField {
  type: Exclude<FieldType, "select">;
}

export type FormField = SelectField | NonSelectField;

export interface FormSchema {
  fields: FormField[];
}
