import * as React from "react";
import { cn } from "../../lib/utils";
import { flagDataUris, type FlagDataUriCode } from "./data-uris";

export type FlagCode = FlagDataUriCode;

export interface FlagProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  code: FlagCode;
  title?: string;
}

/** Figma Country Flags (`130:2`) — 4:3 vector exports for PhoneField. */
export function Flag({ code, className, title, alt, ...props }: FlagProps) {
  const label = title ?? alt ?? code;
  const src = flagDataUris[code];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={label}
      width={32}
      height={24}
      draggable={false}
      className={cn(
        "inline-block h-6 w-8 shrink-0 rounded-[3px] object-cover",
        className,
      )}
      {...props}
    />
  );
}

/** Full Figma set `130:2` — 24 flags · dial codes for PhoneField + gallery. */
export const PHONE_COUNTRIES: {
  code: FlagCode;
  dial: string;
  name: string;
}[] = [
  { code: "SA", dial: "+966", name: "Saudi Arabia" },
  { code: "AE", dial: "+971", name: "UAE" },
  { code: "EG", dial: "+20", name: "Egypt" },
  { code: "KW", dial: "+965", name: "Kuwait" },
  { code: "QA", dial: "+974", name: "Qatar" },
  { code: "BH", dial: "+973", name: "Bahrain" },
  { code: "JO", dial: "+962", name: "Jordan" },
  { code: "LB", dial: "+961", name: "Lebanon" },
  { code: "MA", dial: "+212", name: "Morocco" },
  { code: "TN", dial: "+216", name: "Tunisia" },
  { code: "IQ", dial: "+964", name: "Iraq" },
  { code: "YE", dial: "+967", name: "Yemen" },
  { code: "OM", dial: "+968", name: "Oman" },
  { code: "SY", dial: "+963", name: "Syria" },
  { code: "PS", dial: "+970", name: "Palestine" },
  { code: "US", dial: "+1", name: "United States" },
  { code: "GB", dial: "+44", name: "United Kingdom" },
  { code: "DE", dial: "+49", name: "Germany" },
  { code: "FR", dial: "+33", name: "France" },
  { code: "TR", dial: "+90", name: "Turkey" },
  { code: "IN", dial: "+91", name: "India" },
  { code: "PK", dial: "+92", name: "Pakistan" },
  { code: "JP", dial: "+81", name: "Japan" },
  { code: "CA", dial: "+1", name: "Canada" },
];

export const FLAG_CODES = PHONE_COUNTRIES.map((c) => c.code);
