/**
 * Typed mirror of theme.css tokens for docs / runtime reads.
 * Source of truth for values remains theme.css — keep names in sync.
 *
 * Figma pairing: see `./figma-bridge.ts` and docs/figma-code-sync.md
 */
export const themeTokenGroups = {
  primitiveFamilies: [
    "primary",
    "secondary",
    "grey",
    "info",
    "success",
    "warning",
    "error",
  ],
  shadeSteps: [
    "50",
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
    "950",
  ],
  semanticRoles: [
    "main",
    "lighter",
    "light",
    "dark",
    "darker",
    "border",
    "contrast",
  ],
  surfaces: [
    "background",
    "background-paper",
    "background-neutral",
    "foreground",
    "text-secondary",
    "text-disabled",
    "divider",
  ],
  alphaSteps: ["8", "12", "16", "24", "32", "48"],
  alphaFamilies: [
    "primary",
    "secondary",
    "grey",
    "info",
    "success",
    "warning",
    "error",
    "common-black",
    "common-white",
  ],
  actionTokens: [
    "action-hover",
    "action-selected",
    "action-disabled-bg",
    "action-focus",
  ],
  colors: [
    "background",
    "foreground",
    "primary",
    "secondary",
    "muted",
    "accent",
    "destructive",
    "success",
    "warning",
    "info",
    "border",
    "card",
  ],
  radii: ["sm", "md", "lg", "xl", "full"],
  spacing: ["ui-1", "ui-2", "ui-3", "ui-4", "ui-5", "ui-6", "ui-8"],
  controlHeights: ["control-sm", "control-md", "control-lg"],
  chartSeries: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"],
} as const;

export type ThemeColor = (typeof themeTokenGroups.colors)[number];
export type ShadeStep = (typeof themeTokenGroups.shadeSteps)[number];
export type SemanticRole = (typeof themeTokenGroups.semanticRoles)[number];

export {
  FIGMA_FILE_KEY,
  FIGMA_FILE_URL,
  primitiveShadeBridge,
  colorTokenBridge,
  alphaTokenBridge,
  spacingTokenBridge,
  radiusTokenBridge,
  controlTokenBridge,
  figmaComponentNodes,
} from "./figma-bridge";
