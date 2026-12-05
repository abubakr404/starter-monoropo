// url=https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=88-2417
// source=packages/ui/src/organisms/data-table.tsx
// component=DataTable
import figma from "figma";

const instance = figma.selectedInstance;
const locale = instance.getEnum("Locale", {
  EN: "en",
  AR: "ar",
});

export default {
  example: figma.code`
    <DataTable
      locale="${locale}"
      columns={dataTableDemoColumns}
      data={[...dataTableDemoRows]}
    />
  `,
  imports: [
    'import { DataTable, dataTableDemoColumns, dataTableDemoRows } from "@starter-monoropo/ui/organisms/data-table"',
  ],
  id: "starter-data-table",
  metadata: { nestable: true },
};
