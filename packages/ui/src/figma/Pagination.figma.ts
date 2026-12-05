// url=https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=88-2317
// source=packages/ui/src/organisms/pagination.tsx
// component=Pagination
import figma from "figma";

const instance = figma.selectedInstance;
const locale = instance.getEnum("Locale", {
  EN: "en",
  AR: "ar",
});

export default {
  example: figma.code`
    <Pagination
      locale="${locale}"
      page={1}
      totalPages={12}
      onPageChange={() => {}}
    />
  `,
  imports: ['import { Pagination } from "@starter-monoropo/ui/organisms/pagination"'],
  id: "starter-pagination",
  metadata: { nestable: true },
};
