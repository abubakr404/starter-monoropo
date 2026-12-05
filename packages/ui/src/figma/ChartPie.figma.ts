// url=https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=83-169
// source=packages/ui/src/organisms/chart-pie.tsx
// component=ChartPie
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <ChartPie title="Category share" slices={chartPieDemoSlices} />
  `,
  imports: [
    'import { ChartPie, chartPieDemoSlices } from "@starter-monoropo/ui/organisms/chart-pie"',
  ],
  id: "starter-chart-pie",
  metadata: { nestable: true },
};
