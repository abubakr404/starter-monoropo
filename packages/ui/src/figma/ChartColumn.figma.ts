// url=https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=40-152
// source=packages/ui/src/organisms/chart-column.tsx
// component=ChartColumn
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <ChartColumn
      title="Series by period"
      data={chartColumnDemoData}
      index="period"
    />
  `,
  imports: [
    'import { ChartColumn, chartColumnDemoData } from "@starter-monoropo/ui/organisms/chart-column"',
  ],
  id: "starter-chart-column",
  metadata: { nestable: true },
};
