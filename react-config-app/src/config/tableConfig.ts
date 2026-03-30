import type { TableConfig, UserRecord } from "../types";

export const userTableConfig: TableConfig = {
  columns: [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "age", header: "Age" },
    { accessorKey: "role", header: "Role" },
    { accessorKey: "isActive", header: "Status" },
    { accessorKey: "joiningDate", header: "Joining Date" },
  ],
};

export const initialData: UserRecord[] = [
  {
    name: "John Doe",
    age: 28,
    role: "Admin",
    isActive: true,
    joiningDate: "2023-01-15",
  },
];
