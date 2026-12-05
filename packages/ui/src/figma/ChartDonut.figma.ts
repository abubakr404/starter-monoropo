// url=https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=83-205
// source=packages/ui/src/organisms/chart-donut.tsx
// component=ChartDonut
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <ChartDonut title="Total volume" slices={chartDonutDemoSlices} />
  `,
  imports: [
    'import { ChartDonut, chartDonutDemoSlices } from "@starter-monoropo/ui/organisms/chart-donut"',
  ],
  id: "starter-chart-donut",
  metadata: { nestable: true },
};
