import type { UseFormRegisterReturn } from "react-hook-form";

interface CheckboxFieldProps {
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
}

export function CheckboxField({ label, registration, error }: CheckboxFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
        <input
          type="checkbox"
          {...registration}
          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500/20"
        />
        {label}
      </label>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
