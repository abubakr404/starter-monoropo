import * as React from "react";
import { cn } from "../../lib/utils";
import { flagDataUris, type FlagDataUriCode } from "./data-uris";

export type FlagCode = FlagDataUriCode;

export interface FlagProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  code: FlagCode;
  title?: string;
}

/** Figma Country Flags (`130:2`) — crisp in-package marks for PhoneField. */
export function Flag({ code, className, title, alt, ...props }: FlagProps) {
  const label = title ?? alt ?? code;
  const src = flagDataUris[code];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={label}
      width={20}
      height={15}
      draggable={false}
      className={cn(
        "inline-block h-3.5 w-5 shrink-0 rounded-[2px] object-cover",
        className,
      )}
      {...props}
    />
  );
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
