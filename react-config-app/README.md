# React Config-Driven App

A configuration-driven React application that renders **dynamic forms** and **dynamic data tables** entirely from JSON schemas, without modifying core components.

## Tech Stack

- **React 18** with **TypeScript** (strict mode)
- **Vite** for build tooling
- **Tailwind CSS** (v4) for styling
- **@tanstack/react-table** for the data table
- **React Hook Form** + **Zod** for form handling and validation

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
  types/           – Strict TypeScript types (FormSchema, TableConfig, UserRecord)
  config/          – JSON schema definitions (form fields, table columns, seed data)
  components/
    form/
      FormRenderer – Generic schema-driven form renderer
      fields/      – Reusable field components (Text, Number, Select, Checkbox, Date)
    table/
      DataTable    – Config-driven table with sorting, pagination, filtering
      ColumnVisibility – Column toggle dropdown
      FilterInput  – Global search input
  App.tsx          – Wires form and table together with shared state
```

## Design Decisions

**Schema-driven rendering** – Both form and table are entirely configuration-driven. Adding or removing fields/columns requires only schema changes; no component code needs modification.

**Type-safe discriminated unions** – `FormField` uses a discriminated union on `type` so that `options` is only available on `"select"` fields, enforced at compile time.

**Validation generated from schema** – Zod schemas are built dynamically at runtime from the `FormSchema`, so validation rules stay in the config and are never duplicated.

**Conditional rendering** – Fields support a `visibleWhen` property that watches another field's value, enabling dynamic form logic without custom code.

**Component reusability** – `FormRenderer` and `DataTable` are fully generic components that accept any schema/config. The user-specific schemas live in `src/config/` and can be swapped or extended independently.

**Custom cell rendering** – The table automatically formats boolean values as status badges and dates as human-readable strings. Additional custom renderers can be passed via the column config's `cell` property.
