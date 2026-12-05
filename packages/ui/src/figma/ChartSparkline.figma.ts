// url=https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=83-211
// source=packages/ui/src/organisms/chart-sparkline.tsx
// component=ChartSparkline
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <ChartSparkline tone="primary" values={chartSparklineDemoValues.primary} />
  `,
  imports: [
    'import { ChartSparkline, chartSparklineDemoValues } from "@starter-monoropo/ui/organisms/chart-sparkline"',
  ],
  id: "starter-chart-sparkline",
  metadata: { nestable: true },
};
