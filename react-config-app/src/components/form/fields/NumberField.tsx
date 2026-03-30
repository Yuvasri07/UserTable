import type { UseFormRegisterReturn } from "react-hook-form";

interface NumberFieldProps {
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  required?: boolean;
}

export function NumberField({ label, registration, error, required }: NumberFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        type="number"
        {...registration}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
