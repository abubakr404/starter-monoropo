"use client";

import Link from "next/link";
import * as React from "react";
import { cn } from "../lib/utils";

export interface FooterColumnLink {
  href: string;
  label: string;
}

export interface FooterColumnProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma FooterColumn `49:6` — section title. */
  title: string;
  links?: FooterColumnLink[];
}

/**
 * Figma FooterColumn `49:6` — titled link stack used inside WebFooter Full.
 */
export function FooterColumn({
  title,
  links = [],
  className,
  ...props
}: FooterColumnProps) {
  return (
    <nav
      data-slot="footer-column"
      className={cn(
        "flex w-[180px] shrink-0 flex-col items-start gap-2 overflow-hidden whitespace-nowrap",
        className,
      )}
      {...props}
    >
      <p className="text-[13px] font-semibold text-foreground">{title}</p>
      {links.map((link) => (
        <Link
          key={`${link.href}-${link.label}`}
          href={link.href}
          className="text-[12px] text-text-secondary hover:text-foreground"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
