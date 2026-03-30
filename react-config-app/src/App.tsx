import { useState } from "react";
import { FormRenderer } from "./components/form/FormRenderer";
import { DataTable } from "./components/table/DataTable";
import { userFormSchema } from "./config/formSchema";
import { userTableConfig, initialData } from "./config/tableConfig";
import type { UserRecord } from "./types";

function App() {
  const [data, setData] = useState<UserRecord[]>(initialData);

  const handleSubmit = (formData: Record<string, unknown>) => {
    const record: UserRecord = {
      name: String(formData.name ?? ""),
      age: Number(formData.age ?? 0),
      role: String(formData.role ?? ""),
      isActive: Boolean(formData.isActive),
      joiningDate: String(formData.joiningDate ?? ""),
    };
    setData((prev) => [...prev, record]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            User Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Add users via the form below. Data appears in the table instantly.
          </p>
        </header>

        <section className="mb-10 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Add New User
          </h2>
          <FormRenderer schema={userFormSchema} onSubmit={handleSubmit} />
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            User Records
          </h2>
          <DataTable
            config={userTableConfig}
            data={data as unknown as Record<string, unknown>[]}
          />
        </section>
      </div>
    </div>
  );
}

export default App;
