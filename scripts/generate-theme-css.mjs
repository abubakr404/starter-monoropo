import fs from "node:fs";

function hexToHsl(hex) {
  hex = hex.replace("#", "").toLowerCase();
  if (hex.length === 8) hex = hex.slice(0, 6);
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  const rr = (v) => Math.round(v * 10) / 10;
  return `${rr(h * 360)} ${rr(s * 100)}% ${rr(l * 100)}%`;
}

const steps = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"];

const palettes = {
  primary: {
    50: "#F0F4FA",
    100: "#DCE6F5",
    200: "#B8CDEB",
    300: "#89AEE0",
    400: "#5785CE",
    500: "#2F5BB0",
    600: "#1E3F8A",
    700: "#172E66",
    800: "#12214A",
    900: "#0F172A",
    950: "#080D1A",
  },
  secondary: {
    50: "#F5F3FF",
    100: "#EDE9FE",
    200: "#DDD6FE",
    300: "#C4B5FD",
    400: "#A78BFA",
    500: "#8B5CF6",
    600: "#7C3AED",
    700: "#6D28D9",
    800: "#5B21B6",
    900: "#4C1D95",
    950: "#2E1065",
  },
  grey: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
    950: "#020617",
  },
  info: {
    50: "#F0F9FF",
    100: "#E0F2FE",
    200: "#BAE6FD",
    300: "#7DD3FC",
    400: "#38BDF8",
    500: "#0EA5E9",
    600: "#0284C7",
    700: "#0369A1",
    800: "#075985",
    900: "#0C4A6E",
    950: "#082F49",
  },
  success: {
    50: "#F0FDF4",
    100: "#DCFCE7",
    200: "#BBF7D0",
    300: "#86EFAC",
    400: "#4ADE80",
    500: "#22C55E",
    600: "#16A34A",
    700: "#15803D",
    800: "#166534",
    900: "#14532D",
    950: "#052E16",
  },
  warning: {
    50: "#FFFBEB",
    100: "#FEF3C7",
    200: "#FDE68A",
    300: "#FCD34D",
    400: "#FBBF24",
    500: "#F59E0B",
    600: "#D97706",
    700: "#B45309",
    800: "#92400E",
    900: "#78350F",
    950: "#451A03",
  },
  error: {
    50: "#FEF2F2",
    100: "#FEE2E2",
    200: "#FECACA",
    300: "#FCA5A5",
    400: "#F87171",
    500: "#EF4444",
    600: "#DC2626",
    700: "#B91C1C",
    800: "#991B1B",
    900: "#7F1D1D",
    950: "#450A0A",
  },
};

/** Light semantic roles from Figma Foundations variable dump */
const lightSem = {
  primary: {
    main: "900",
    lighter: "100",
    light: "300",
    dark: "800",
    darker: "950",
    border: "200",
    contrast: "#F8FAFC",
  },
  secondary: {
    main: "600",
    lighter: "100",
    light: "300",
    dark: "700",
    darker: "900",
    border: "200",
    contrast: "#FFFFFF",
  },
  info: {
    main: "700",
    lighter: "100",
    light: "300",
    dark: "700",
    darker: "900",
    border: "200",
    contrast: "#FFFFFF",
  },
  success: {
    main: "700",
    lighter: "100",
    light: "300",
    dark: "700",
    darker: "900",
    border: "200",
    contrast: "#FFFFFF",
  },
  warning: {
    main: "500",
    lighter: "100",
    light: "300",
    dark: "700",
    darker: "900",
    border: "200",
    contrast: "#0F172A",
  },
  error: {
    main: "600",
    lighter: "100",
    light: "300",
    dark: "700",
    darker: "900",
    border: "200",
    contrast: "#FFFFFF",
  },
};

/** Dark semantic roles (inverted; primary main→100, lighter→950) */
const darkSem = {
  primary: {
    main: "100",
    lighter: "950",
    light: "800",
    dark: "200",
    darker: "50",
    border: "700",
    contrast: "#0F172A",
  },
  secondary: {
    main: "300",
    lighter: "950",
    light: "800",
    dark: "200",
    darker: "50",
    border: "700",
    contrast: "#2E1065",
  },
  info: {
    main: "300",
    lighter: "950",
    light: "800",
    dark: "200",
    darker: "50",
    border: "700",
    contrast: "#082F49",
  },
  success: {
    main: "300",
    lighter: "950",
    light: "800",
    dark: "200",
    darker: "50",
    border: "700",
    contrast: "#052E16",
  },
  warning: {
    main: "400",
    lighter: "950",
    light: "800",
    dark: "200",
    darker: "50",
    border: "700",
    contrast: "#451A03",
  },
  error: {
    main: "400",
    lighter: "950",
    light: "800",
    dark: "200",
    darker: "50",
    border: "700",
    contrast: "#450A0A",
  },
};

function resolve(family, key, mode) {
  const sem = mode === "light" ? lightSem[family] : darkSem[family];
  const v = sem[key];
  if (typeof v === "string" && v.startsWith("#")) return hexToHsl(v);
  return hexToHsl(palettes[family][v]);
}

function primBlock() {
  let out = "";
  for (const [name, ramp] of Object.entries(palettes)) {
    for (const step of steps) {
      out += `  --ui-${name}-${step}: ${hexToHsl(ramp[step])};\n`;
    }
    out += "\n";
  }
  out += `  --ui-common-white: 0 0% 100%;\n  --ui-common-black: 0 0% 0%;\n`;
  return out;
}

function semBlock(mode) {
  let out = "";
  for (const family of ["primary", "secondary", "info", "success", "warning", "error"]) {
    for (const role of ["main", "lighter", "light", "dark", "darker", "border"]) {
      out += `  --ui-${family}-${role}: ${resolve(family, role, mode)};\n`;
    }
    out += `  --ui-${family}-contrast: ${resolve(family, "contrast", mode)};\n\n`;
  }
  return out;
}

function surfaceLight() {
  return `  --ui-background: ${hexToHsl("#FFFFFF")};
  --ui-background-paper: ${hexToHsl("#FFFFFF")};
  --ui-background-neutral: ${hexToHsl("#F1F5F9")};
  --ui-foreground: ${hexToHsl("#0F172A")};
  --ui-text-secondary: ${hexToHsl("#475569")};
  --ui-text-disabled: ${hexToHsl("#94A3B8")};
  --ui-divider: ${hexToHsl("#E2E8F0")};
`;
}

function surfaceDark() {
  return `  --ui-background: ${hexToHsl("#020617")};
  --ui-background-paper: ${hexToHsl("#0F172A")};
  --ui-background-neutral: ${hexToHsl("#1E293B")};
  --ui-foreground: ${hexToHsl("#F8FAFC")};
  --ui-text-secondary: ${hexToHsl("#94A3B8")};
  --ui-text-disabled: ${hexToHsl("#475569")};
  --ui-divider: ${hexToHsl("#334155")};
`;
}

function shadcnMap() {
  return `  /* shadcn-compatible aliases → semantic multi-shade roles */
  --ui-card: var(--ui-background-paper);
  --ui-card-foreground: var(--ui-foreground);
  --ui-popover: var(--ui-background-paper);
  --ui-popover-foreground: var(--ui-foreground);
  --ui-primary: var(--ui-primary-main);
  --ui-primary-foreground: var(--ui-primary-contrast);
  --ui-secondary: var(--ui-secondary-main);
  --ui-secondary-foreground: var(--ui-secondary-contrast);
  --ui-muted: var(--ui-background-neutral);
  --ui-muted-foreground: var(--ui-text-secondary);
  --ui-accent: var(--ui-primary-lighter);
  --ui-accent-foreground: var(--ui-primary-main);
  --ui-destructive: var(--ui-error-main);
  --ui-destructive-foreground: var(--ui-error-contrast);
  --ui-success: var(--ui-success-main);
  --ui-success-foreground: var(--ui-success-contrast);
  --ui-warning: var(--ui-warning-main);
  --ui-warning-foreground: var(--ui-warning-contrast);
  --ui-info: var(--ui-info-main);
  --ui-info-foreground: var(--ui-info-contrast);
  --ui-border: var(--ui-divider);
  --ui-input: var(--ui-divider);
  --ui-ring: var(--ui-primary-main);
`;
}

/** Figma Foundations §03 alpha steps (8 / 12 / 16 / 24 / 32 / 48%) */
const ALPHA_PCTS = [
  ["8", "0.08"],
  ["12", "0.12"],
  ["16", "0.16"],
  ["24", "0.24"],
  ["32", "0.32"],
  ["48", "0.48"],
];

/**
 * Alpha channel bases match Figma light variable dump on 124:2:
 * primary/main, secondary/main, grey/500, info/600, success/600,
 * warning/main, error/main, common black/white.
 */
function alphaBlock() {
  const bases = [
    ["primary", "var(--ui-primary-main)"],
    ["secondary", "var(--ui-secondary-main)"],
    ["grey", "var(--ui-grey-500)"],
    ["info", "var(--ui-info-600)"],
    ["success", "var(--ui-success-600)"],
    ["warning", "var(--ui-warning-main)"],
    ["error", "var(--ui-error-main)"],
    ["common-black", "var(--ui-common-black)"],
    ["common-white", "var(--ui-common-white)"],
  ];
  let out = `  /* ---------- Alpha channels (Figma 8%–48%) ---------- */\n`;
  out += `  --ui-alpha-8: 0.08;\n`;
  out += `  --ui-alpha-12: 0.12;\n`;
  out += `  --ui-alpha-16: 0.16;\n`;
  out += `  --ui-alpha-24: 0.24;\n`;
  out += `  --ui-alpha-32: 0.32;\n`;
  out += `  --ui-alpha-48: 0.48;\n\n`;
  for (const [name, base] of bases) {
    for (const [label, frac] of ALPHA_PCTS) {
      out += `  --ui-${name}-${label}: hsl(${base} / ${frac});\n`;
    }
    out += "\n";
  }
  return out;
}

/** Figma Foundations §04 action tokens */
function actionBlockLight() {
  return `  /* ---------- Action tokens (Light) ---------- */
  --ui-action-hover: hsl(var(--ui-grey-500) / 0.08);
  --ui-action-selected: hsl(var(--ui-primary-main) / 0.12);
  --ui-action-disabled-bg: hsl(var(--ui-grey-500) / 0.12);
  --ui-action-focus: hsl(var(--ui-primary-main) / 0.24);
`;
}

function actionBlockDark() {
  return `  /* ---------- Action tokens (Dark) ---------- */
  --ui-action-hover: hsl(var(--ui-common-white) / 0.08);
  --ui-action-selected: hsl(var(--ui-primary-main) / 0.12);
  --ui-action-disabled-bg: hsl(var(--ui-common-white) / 0.12);
  --ui-action-focus: hsl(var(--ui-primary-main) / 0.24);
`;
}

function alphaThemeEntries() {
  const families = [
    "primary",
    "secondary",
    "grey",
    "info",
    "success",
    "warning",
    "error",
    "common-black",
    "common-white",
  ];
  let out = "\n  /* Alpha channel utilities */\n";
  for (const name of families) {
    for (const [label] of ALPHA_PCTS) {
      out += `  --color-${name}-${label}: var(--ui-${name}-${label});\n`;
    }
  }
  out += `\n  --color-action-hover: var(--ui-action-hover);\n`;
  out += `  --color-action-selected: var(--ui-action-selected);\n`;
  out += `  --color-action-disabled-bg: var(--ui-action-disabled-bg);\n`;
  out += `  --color-action-focus: var(--ui-action-focus);\n`;
  return out;
}

const css = `/**
 * UI THEME TOKENS — multi-shade + light/dark (Figma Foundations 124:2)
 * 7 families × 11 steps (50–950) + semantic roles + alpha (8–48%) + action + shadcn aliases
 * Import: @import "@starter-monoropo/ui/theme.css";
 */

:root {
  /* ---------- Primitive shade scales ---------- */
${primBlock()}
  /* ---------- Surfaces / text (Light) ---------- */
${surfaceLight()}
  /* ---------- Semantic roles (Light) ---------- */
${semBlock("light")}
${shadcnMap()}
${alphaBlock()}
${actionBlockLight()}
  /* ---------- Border radius ---------- */
  --ui-radius-sm: 0.25rem;
  --ui-radius-md: 0.5rem;
  --ui-radius-lg: 0.75rem;
  --ui-radius-xl: 1rem;
  --ui-radius-full: 9999px;

  /* ---------- Spacing ---------- */
  --ui-space-1: 0.25rem;
  --ui-space-2: 0.5rem;
  --ui-space-3: 0.75rem;
  --ui-space-4: 1rem;
  --ui-space-5: 1.25rem;
  --ui-space-6: 1.5rem;
  --ui-space-8: 2rem;
  --ui-space-10: 2.5rem;
  --ui-space-12: 3rem;

  --ui-control-sm: 2rem;
  --ui-control-md: 2.5rem;
  --ui-control-lg: 2.75rem;
  --ui-px-sm: 0.75rem;
  --ui-px-md: 1rem;
  --ui-px-lg: 1.5rem;

  --ui-text-xs: 0.75rem;
  --ui-text-sm: 0.875rem;
  --ui-text-base: 1rem;
  --ui-text-lg: 1.125rem;
  --ui-text-xl: 1.25rem;
  --ui-text-2xl: 1.5rem;
  --ui-text-3xl: 1.875rem;

  --ui-shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --ui-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --ui-shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);

  --ui-container: 72rem;
  --ui-sidebar: 16rem;
  --ui-header: 4rem;
}

.dark {
  /* ---------- Surfaces / text (Dark) ---------- */
${surfaceDark()}
  /* ---------- Semantic roles (Dark) ---------- */
${semBlock("dark")}
${shadcnMap()}
${alphaBlock()}
${actionBlockDark()}
}

/**
 * RTL: directional mirroring for icons marked with data-rtl-flip
 */
[dir="rtl"] [data-rtl-flip="true"] {
  transform: scaleX(-1);
}

@theme inline {
  --color-background: hsl(var(--ui-background));
  --color-background-paper: hsl(var(--ui-background-paper));
  --color-background-neutral: hsl(var(--ui-background-neutral));
  --color-foreground: hsl(var(--ui-foreground));
  --color-text-secondary: hsl(var(--ui-text-secondary));
  --color-text-disabled: hsl(var(--ui-text-disabled));
  --color-divider: hsl(var(--ui-divider));

  --color-card: hsl(var(--ui-card));
  --color-card-foreground: hsl(var(--ui-card-foreground));
  --color-popover: hsl(var(--ui-popover));
  --color-popover-foreground: hsl(var(--ui-popover-foreground));
  --color-primary: hsl(var(--ui-primary));
  --color-primary-foreground: hsl(var(--ui-primary-foreground));
  --color-primary-main: hsl(var(--ui-primary-main));
  --color-primary-lighter: hsl(var(--ui-primary-lighter));
  --color-primary-light: hsl(var(--ui-primary-light));
  --color-primary-dark: hsl(var(--ui-primary-dark));
  --color-primary-darker: hsl(var(--ui-primary-darker));
  --color-primary-border: hsl(var(--ui-primary-border));
  --color-primary-contrast: hsl(var(--ui-primary-contrast));
  --color-secondary: hsl(var(--ui-secondary));
  --color-secondary-foreground: hsl(var(--ui-secondary-foreground));
  --color-secondary-main: hsl(var(--ui-secondary-main));
  --color-secondary-lighter: hsl(var(--ui-secondary-lighter));
  --color-secondary-light: hsl(var(--ui-secondary-light));
  --color-secondary-dark: hsl(var(--ui-secondary-dark));
  --color-secondary-darker: hsl(var(--ui-secondary-darker));
  --color-secondary-border: hsl(var(--ui-secondary-border));
  --color-secondary-contrast: hsl(var(--ui-secondary-contrast));
  --color-muted: hsl(var(--ui-muted));
  --color-muted-foreground: hsl(var(--ui-muted-foreground));
  --color-accent: hsl(var(--ui-accent));
  --color-accent-foreground: hsl(var(--ui-accent-foreground));
  --color-destructive: hsl(var(--ui-destructive));
  --color-destructive-foreground: hsl(var(--ui-destructive-foreground));
  --color-success: hsl(var(--ui-success));
  --color-success-foreground: hsl(var(--ui-success-foreground));
  --color-success-main: hsl(var(--ui-success-main));
  --color-success-lighter: hsl(var(--ui-success-lighter));
  --color-success-light: hsl(var(--ui-success-light));
  --color-success-dark: hsl(var(--ui-success-dark));
  --color-success-darker: hsl(var(--ui-success-darker));
  --color-success-border: hsl(var(--ui-success-border));
  --color-success-contrast: hsl(var(--ui-success-contrast));
  --color-warning: hsl(var(--ui-warning));
  --color-warning-foreground: hsl(var(--ui-warning-foreground));
  --color-warning-main: hsl(var(--ui-warning-main));
  --color-warning-lighter: hsl(var(--ui-warning-lighter));
  --color-warning-light: hsl(var(--ui-warning-light));
  --color-warning-dark: hsl(var(--ui-warning-dark));
  --color-warning-darker: hsl(var(--ui-warning-darker));
  --color-warning-border: hsl(var(--ui-warning-border));
  --color-warning-contrast: hsl(var(--ui-warning-contrast));
  --color-info: hsl(var(--ui-info));
  --color-info-foreground: hsl(var(--ui-info-foreground));
  --color-info-main: hsl(var(--ui-info-main));
  --color-info-lighter: hsl(var(--ui-info-lighter));
  --color-info-light: hsl(var(--ui-info-light));
  --color-info-dark: hsl(var(--ui-info-dark));
  --color-info-darker: hsl(var(--ui-info-darker));
  --color-info-border: hsl(var(--ui-info-border));
  --color-info-contrast: hsl(var(--ui-info-contrast));
  --color-error-main: hsl(var(--ui-error-main));
  --color-error-lighter: hsl(var(--ui-error-lighter));
  --color-error-light: hsl(var(--ui-error-light));
  --color-error-dark: hsl(var(--ui-error-dark));
  --color-error-darker: hsl(var(--ui-error-darker));
  --color-error-border: hsl(var(--ui-error-border));
  --color-error-contrast: hsl(var(--ui-error-contrast));
  --color-border: hsl(var(--ui-border));
  --color-input: hsl(var(--ui-input));
  --color-ring: hsl(var(--ui-ring));

  --color-grey-50: hsl(var(--ui-grey-50));
  --color-grey-100: hsl(var(--ui-grey-100));
  --color-grey-200: hsl(var(--ui-grey-200));
  --color-grey-300: hsl(var(--ui-grey-300));
  --color-grey-400: hsl(var(--ui-grey-400));
  --color-grey-500: hsl(var(--ui-grey-500));
  --color-grey-600: hsl(var(--ui-grey-600));
  --color-grey-700: hsl(var(--ui-grey-700));
  --color-grey-800: hsl(var(--ui-grey-800));
  --color-grey-900: hsl(var(--ui-grey-900));
  --color-grey-950: hsl(var(--ui-grey-950));
  --color-primary-50: hsl(var(--ui-primary-50));
  --color-primary-100: hsl(var(--ui-primary-100));
  --color-primary-200: hsl(var(--ui-primary-200));
  --color-primary-300: hsl(var(--ui-primary-300));
  --color-primary-400: hsl(var(--ui-primary-400));
  --color-primary-500: hsl(var(--ui-primary-500));
  --color-primary-600: hsl(var(--ui-primary-600));
  --color-primary-700: hsl(var(--ui-primary-700));
  --color-primary-800: hsl(var(--ui-primary-800));
  --color-primary-900: hsl(var(--ui-primary-900));
  --color-primary-950: hsl(var(--ui-primary-950));
${alphaThemeEntries()}
  --radius-sm: var(--ui-radius-sm);
  --radius-md: var(--ui-radius-md);
  --radius-lg: var(--ui-radius-lg);
  --radius-xl: var(--ui-radius-xl);
  --radius-full: var(--ui-radius-full);

  --spacing-ui-1: var(--ui-space-1);
  --spacing-ui-2: var(--ui-space-2);
  --spacing-ui-3: var(--ui-space-3);
  --spacing-ui-4: var(--ui-space-4);
  --spacing-ui-5: var(--ui-space-5);
  --spacing-ui-6: var(--ui-space-6);
  --spacing-ui-8: var(--ui-space-8);
  --spacing-ui-10: var(--ui-space-10);
  --spacing-ui-12: var(--ui-space-12);
  --spacing-px-sm: var(--ui-px-sm);
  --spacing-px-md: var(--ui-px-md);
  --spacing-px-lg: var(--ui-px-lg);

  --height-control-sm: var(--ui-control-sm);
  --height-control-md: var(--ui-control-md);
  --height-control-lg: var(--ui-control-lg);
  --width-control-sm: var(--ui-control-sm);
  --width-control-md: var(--ui-control-md);
  --width-control-lg: var(--ui-control-lg);

  --text-ui-xs: var(--ui-text-xs);
  --text-ui-sm: var(--ui-text-sm);
  --text-ui-base: var(--ui-text-base);
  --text-ui-lg: var(--ui-text-lg);
  --text-ui-xl: var(--ui-text-xl);
  --text-ui-2xl: var(--ui-text-2xl);
  --text-ui-3xl: var(--ui-text-3xl);

  --shadow-ui-sm: var(--ui-shadow-sm);
  --shadow-ui-md: var(--ui-shadow-md);
  --shadow-ui-lg: var(--ui-shadow-lg);

  --max-width-container: var(--ui-container);
  --width-sidebar: var(--ui-sidebar);
  --height-header: var(--ui-header);
}
`;

fs.writeFileSync(new URL("../packages/ui/src/theme.css", import.meta.url), css);
console.log("wrote packages/ui/src/theme.css", css.length, "chars");
