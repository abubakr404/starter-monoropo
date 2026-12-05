/**
 * Bridge map between CSS tokens (theme.css) and Figma variable names.
 * Source of truth for values remains theme.css — this file documents the pairing
 * used by the Starter Monorepo Design System Figma file.
 *
 * Figma file: https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System
 * Foundations palette: node `124:2`
 */

export const FIGMA_FILE_KEY = "yw5Yit1ljqnVWiWWjDAAlJ" as const;
export const FIGMA_FILE_URL =
  "https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System" as const;

/** Primitive shade scales (50–950) ↔ Figma Color collection */
export const primitiveShadeBridge = {
  "--ui-primary-50": "primitive/primary/50",
  "--ui-primary-100": "primitive/primary/100",
  "--ui-primary-200": "primitive/primary/200",
  "--ui-primary-300": "primitive/primary/300",
  "--ui-primary-400": "primitive/primary/400",
  "--ui-primary-500": "primitive/primary/500",
  "--ui-primary-600": "primitive/primary/600",
  "--ui-primary-700": "primitive/primary/700",
  "--ui-primary-800": "primitive/primary/800",
  "--ui-primary-900": "primitive/primary/900",
  "--ui-primary-950": "primitive/primary/950",
  "--ui-secondary-50": "primitive/secondary/50",
  "--ui-secondary-100": "primitive/secondary/100",
  "--ui-secondary-500": "primitive/secondary/500",
  "--ui-secondary-950": "primitive/secondary/950",
  "--ui-grey-50": "primitive/grey/50",
  "--ui-grey-500": "primitive/grey/500",
  "--ui-grey-900": "primitive/grey/900",
  "--ui-grey-950": "primitive/grey/950",
  "--ui-info-500": "primitive/info/500",
  "--ui-success-500": "primitive/success/500",
  "--ui-warning-500": "primitive/warning/500",
  "--ui-error-500": "primitive/error/500",
} as const;

/** Semantic color CSS vars ↔ Figma Color collection variable paths */
export const colorTokenBridge = {
  "--ui-background": "color/background/default",
  "--ui-background-paper": "color/background/paper",
  "--ui-background-neutral": "color/background/neutral",
  "--ui-foreground": "color/text/primary",
  "--ui-text-secondary": "color/text/secondary",
  "--ui-text-disabled": "color/text/disabled",
  "--ui-divider": "color/divider",
  "--ui-card": "color/background/paper",
  "--ui-card-foreground": "color/text/primary",
  "--ui-primary": "color/primary/main",
  "--ui-primary-main": "color/primary/main",
  "--ui-primary-lighter": "color/primary/lighter",
  "--ui-primary-light": "color/primary/light",
  "--ui-primary-dark": "color/primary/dark",
  "--ui-primary-darker": "color/primary/darker",
  "--ui-primary-border": "color/primary/border",
  "--ui-primary-contrast": "color/primary/contrastText",
  "--ui-primary-foreground": "color/primary/contrastText",
  "--ui-secondary": "color/secondary/main",
  "--ui-secondary-main": "color/secondary/main",
  "--ui-secondary-lighter": "color/secondary/lighter",
  "--ui-secondary-foreground": "color/secondary/contrastText",
  "--ui-muted": "color/background/neutral",
  "--ui-muted-foreground": "color/text/secondary",
  "--ui-accent": "color/primary/lighter",
  "--ui-accent-foreground": "color/primary/main",
  "--ui-destructive": "color/error/main",
  "--ui-destructive-foreground": "color/error/contrastText",
  "--ui-success": "color/success/main",
  "--ui-success-foreground": "color/success/contrastText",
  "--ui-warning": "color/warning/main",
  "--ui-warning-foreground": "color/warning/contrastText",
  "--ui-info": "color/info/main",
  "--ui-info-foreground": "color/info/contrastText",
  "--ui-error-main": "color/error/main",
  "--ui-border": "color/border",
  "--ui-input": "color/border",
  "--ui-ring": "color/primary/main",
  "--ui-action-hover": "color/action/hover",
  "--ui-action-selected": "color/action/selected",
  "--ui-action-disabled-bg": "color/action/disabledBackground",
  "--ui-action-focus": "color/action/focus",
} as const;

/** Alpha channel CSS vars ↔ Figma Foundations §03 (8%–48%) */
export const alphaTokenBridge = {
  "--ui-primary-8": "color/primary/8%",
  "--ui-primary-12": "color/primary/12%",
  "--ui-primary-16": "color/primary/16%",
  "--ui-primary-24": "color/primary/24%",
  "--ui-primary-32": "color/primary/32%",
  "--ui-primary-48": "color/primary/48%",
  "--ui-secondary-8": "color/secondary/8%",
  "--ui-grey-8": "color/grey/8%",
  "--ui-info-8": "color/info/8%",
  "--ui-success-8": "color/success/8%",
  "--ui-warning-8": "color/warning/8%",
  "--ui-error-8": "color/error/8%",
  "--ui-common-black-8": "color/common/black-8%",
  "--ui-common-white-8": "color/common/white-8%",
} as const;

export const spacingTokenBridge = {
  "--ui-space-1": "spacing/ui-1",
  "--ui-space-2": "spacing/ui-2",
  "--ui-space-3": "spacing/ui-3",
  "--ui-space-4": "spacing/ui-4",
  "--ui-space-5": "spacing/ui-5",
  "--ui-space-6": "spacing/ui-6",
  "--ui-space-8": "spacing/ui-8",
  "--ui-space-10": "spacing/ui-10",
  "--ui-space-12": "spacing/ui-12",
  "--ui-px-sm": "spacing/px-sm",
  "--ui-px-md": "spacing/px-md",
  "--ui-px-lg": "spacing/px-lg",
} as const;

export const radiusTokenBridge = {
  "--ui-radius-sm": "radius/sm",
  "--ui-radius-md": "radius/md",
  "--ui-radius-lg": "radius/lg",
  "--ui-radius-xl": "radius/xl",
  "--ui-radius-full": "radius/full",
} as const;

export const controlTokenBridge = {
  "--ui-control-sm": "control/sm",
  "--ui-control-md": "control/md",
  "--ui-control-lg": "control/lg",
} as const;

/** Figma component node ids used by Code Connect templates / mapping helpers */
export const figmaComponentNodes = {
  Button: "1:210",
  Input: "1:271",
  Label: "1:277",
  Badge: "1:283",
  Card: "1:313",
  Checkbox: "5:15",
  Switch: "5:25",
  Textarea: "5:36",
  Avatar: "5:38",
  Separator: "5:40",
  Skeleton: "5:43",
  Spinner: "5:44",
  Radio: "5:45",
  Slider: "5:49",
  Toggle: "5:53",
  Alert: "5:58",
  Table: "5:71",
  IconButton: "5:86",
  Chip: "31:114",
  Fab: "31:121",
  ToggleGroup: "31:126",
  CounterBadge: "31:135",
  InputOTP: "31:140",
  Stepper: "31:153",
  Rating: "31:172",
  QuantityStepper: "31:173",
  AvatarGroup: "31:180",
  ButtonGroup: "31:187",
  CalendarDay: "36:33",
  DatePicker: "36:42",
  Upload: "36:68",
  Overlay: "36:81",
  Image: "36:86",
  TitlePair: "36:97",
  ListItem: "37:33",
  Carousel: "37:66",
  Command: "37:73",
  MenuItem: "37:84",
  Snackbar: "37:95",
  SegmentedControl: "37:106",
  CalendarMonth: "76:455",
  IconTitle: "53:293",
  IconMark: "54:267",
  ButtonIcon: "54:287",
  FormFieldPhone: "75:284",
  EmptyState: "54:250",
  AppShell: "47:2",
  WebShell: "47:46",
  HostSidebar: "52:9",
  AppBar: "52:90",
  ColorPalette: "124:2",
  IconsBoard: "111:3",
} as const;
