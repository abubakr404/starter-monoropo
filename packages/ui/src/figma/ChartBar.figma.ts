// url=https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=40-187
// source=packages/ui/src/organisms/chart-bar.tsx
// component=ChartBar
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <ChartBar title="Top categories" items={chartBarDemoItems} />
  `,
  imports: [
    'import { ChartBar, chartBarDemoItems } from "@starter-monoropo/ui/organisms/chart-bar"',
  ],
  id: "starter-chart-bar",
  metadata: { nestable: true },
};
