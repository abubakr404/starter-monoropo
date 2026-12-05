import * as React from "react";
import { cn } from "../../lib/utils";

export type FlagCode = "SA" | "AE" | "EG" | "US" | "GB";

export interface FlagProps extends React.SVGProps<SVGSVGElement> {
  code: FlagCode;
  title?: string;
}

/** Compact in-package flag marks for phone country picker. */
export function Flag({ code, className, title, ...props }: FlagProps) {
  const label = title ?? code;
  const common = {
    viewBox: "0 0 24 16",
    className: cn("inline-block h-3.5 w-5 shrink-0 rounded-[2px] overflow-hidden", className),
    role: "img" as const,
    "aria-label": label,
    ...props,
  };

  switch (code) {
    case "SA":
      return (
        <svg {...common}>
          <title>{label}</title>
          <rect width="24" height="16" fill="#165D31" />
          <path
            fill="#fff"
            d="M4 5.2h10.5v1.1H8.2v1.2h5.6v1.1H8.2v1.3h6.5V11H4z"
          />
          <rect x="17.5" y="4.5" width="1.2" height="7" rx="0.4" fill="#fff" />
        </svg>
      );
    case "AE":
      return (
        <svg {...common}>
          <title>{label}</title>
          <rect width="24" height="16" fill="#fff" />
          <rect width="24" height="5.33" y="0" fill="#00732F" />
          <rect width="24" height="5.33" y="10.67" fill="#000" />
          <rect width="6" height="16" fill="#FF0000" />
        </svg>
      );
    case "EG":
      return (
        <svg {...common}>
          <title>{label}</title>
          <rect width="24" height="5.33" y="0" fill="#CE1126" />
          <rect width="24" height="5.33" y="5.33" fill="#fff" />
          <rect width="24" height="5.34" y="10.66" fill="#000" />
          <circle cx="12" cy="8" r="1.6" fill="#C09300" />
        </svg>
      );
    case "US":
      return (
        <svg {...common}>
          <title>{label}</title>
          <rect width="24" height="16" fill="#B22234" />
          <rect width="24" height="1.23" y="1.23" fill="#fff" />
          <rect width="24" height="1.23" y="3.69" fill="#fff" />
          <rect width="24" height="1.23" y="6.15" fill="#fff" />
          <rect width="24" height="1.23" y="8.62" fill="#fff" />
          <rect width="24" height="1.23" y="11.08" fill="#fff" />
          <rect width="24" height="1.23" y="13.54" fill="#fff" />
          <rect width="10" height="8.6" fill="#3C3B6E" />
        </svg>
      );
    case "GB":
      return (
        <svg {...common}>
          <title>{label}</title>
          <rect width="24" height="16" fill="#012169" />
          <path stroke="#fff" strokeWidth="2.4" d="M0 0l24 16M24 0L0 16" />
          <path stroke="#C8102E" strokeWidth="1.2" d="M0 0l24 16M24 0L0 16" />
          <path stroke="#fff" strokeWidth="4" d="M12 0v16M0 8h24" />
          <path stroke="#C8102E" strokeWidth="2.2" d="M12 0v16M0 8h24" />
        </svg>
      );
    default:
      return null;
  }
}

export const PHONE_COUNTRIES: {
  code: FlagCode;
  dial: string;
  name: string;
}[] = [
  { code: "SA", dial: "+966", name: "Saudi Arabia" },
  { code: "AE", dial: "+971", name: "United Arab Emirates" },
  { code: "EG", dial: "+20", name: "Egypt" },
  { code: "GB", dial: "+44", name: "United Kingdom" },
  { code: "US", dial: "+1", name: "United States" },
];
