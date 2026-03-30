import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { FormSchema, FormField, SelectField as SelectFieldType } from "../../types";
import {
  TextField,
  NumberField,
  SelectField,
  CheckboxField,
  DateField,
} from "./fields";

interface FormRendererProps {
  schema: FormSchema;
  onSubmit: (data: Record<string, unknown>) => void;
}

function isSelectField(field: FormField): field is SelectFieldType {
  return field.type === "select";
}

function buildZodSchema(fields: FormField[]) {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const field of fields) {
    switch (field.type) {
      case "text":
        shape[field.name] = field.required
          ? z.string().min(1, `${field.label} is required`)
          : z.string();
        break;
      case "number":
        shape[field.name] = field.required
          ? z.coerce.number({ error: `${field.label} must be a number` }).min(1, `${field.label} is required`)
          : z.coerce.number({ error: `${field.label} must be a number` }).optional();
        break;
      case "select":
        shape[field.name] = field.required
          ? z.string().min(1, `${field.label} is required`)
          : z.string();
        break;
      case "checkbox":
        shape[field.name] = z.boolean();
        break;
      case "date":
        shape[field.name] = field.required
          ? z.string().min(1, `${field.label} is required`)
          : z.string();
        break;
    }
  }

  return z.object(shape);
}

function extractDefaults(fields: FormField[]): Record<string, unknown> {
  const defaults: Record<string, unknown> = {};
  for (const field of fields) {
    if (field.defaultValue !== undefined) {
      defaults[field.name] = field.defaultValue;
    } else {
      switch (field.type) {
        case "checkbox":
          defaults[field.name] = false;
          break;
        case "number":
          defaults[field.name] = "";
          break;
        default:
          defaults[field.name] = "";
      }
    }
  }
  return defaults;
}

export function FormRenderer({ schema, onSubmit }: FormRendererProps) {
  const zodSchema = useMemo(() => buildZodSchema(schema.fields), [schema.fields]);
  const defaultValues = useMemo(() => extractDefaults(schema.fields), [schema.fields]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(zodSchema),
    defaultValues,
  });

  const watchedValues = watch();

  const submitHandler = (data: Record<string, unknown>) => {
    onSubmit(data);
    reset(defaultValues);
  };

  const shouldRender = (field: FormField): boolean => {
    if (!field.visibleWhen) return true;
    const { field: depField, value } = field.visibleWhen;
    return watchedValues[depField] === value;
  };

  const renderField = (field: FormField) => {
    const error = errors[field.name]?.message as string | undefined;
    const reg = register(field.name, field.type === "number" ? { valueAsNumber: true } : undefined);

    switch (field.type) {
      case "text":
        return <TextField label={field.label} registration={reg} error={error} required={field.required} />;
      case "number":
        return <NumberField label={field.label} registration={reg} error={error} required={field.required} />;
      case "select":
        return isSelectField(field) ? (
          <SelectField label={field.label} options={field.options} registration={reg} error={error} required={field.required} />
        ) : null;
      case "checkbox":
        return <CheckboxField label={field.label} registration={reg} error={error} />;
      case "date":
        return <DateField label={field.label} registration={reg} error={error} required={field.required} />;
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {schema.fields.map((field) =>
          shouldRender(field) ? (
            <div key={field.name} className={field.type === "checkbox" ? "flex items-end" : ""}>
              {renderField(field)}
            </div>
          ) : null
        )}
      </div>
      <button
        type="submit"
        className="inline-flex items-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
      >
        Submit
      </button>
    </form>
  );
}
