import type { ReactNode } from "react";

export interface ColumnConfig {
  accessorKey: string;
  header: string;
  cell?: (value: unknown) => ReactNode;
}

export interface TableConfig {
  columns: ColumnConfig[];
}
