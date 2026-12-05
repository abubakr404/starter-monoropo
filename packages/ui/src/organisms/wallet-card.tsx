"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { Button } from "../atoms/button";

export interface WalletCardProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  balance?: string;
  balanceAr?: string;
  label?: string;
  labelAr?: string;
  mask?: string;
  onTopUp?: () => void;
}

/** Demo aligned with Figma WalletCard `80:225`. */
export const walletCardDemo = {
  balance: "$2,450.00",
  balanceAr: "٢,٤٥٠.٠٠ ر.س",
  label: "Wallet balance",
  labelAr: "رصيد المحفظة",
  mask: "•••• 4821",
} as const;

/**
 * Figma WalletCard `80:225` — dark primary surface · balance · mask · Top up.
 * Uses `dir` alone (no items-end / flex-row-reverse) to avoid RTL double-flip.
 */
export function WalletCard({
  locale,
  balance = walletCardDemo.balance,
  balanceAr = walletCardDemo.balanceAr,
  label = walletCardDemo.label,
  labelAr = walletCardDemo.labelAr,
  mask = walletCardDemo.mask,
  onTopUp,
  className,
  ...props
}: WalletCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";

  return (
    <div
      data-slot="wallet-card"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[300px] flex-col items-start gap-3 rounded-[14px] bg-primary-main p-[18px] text-primary-contrast",
        className,
      )}
      {...props}
    >
      <p className="text-xs font-medium text-primary-contrast/90">
        {isAr ? labelAr : label}
      </p>
      <p className="text-[26px] font-bold leading-none tracking-tight">
        {isAr ? balanceAr : balance}
      </p>
      <div className="flex w-full items-center justify-between gap-3">
        <p dir="ltr" className="text-xs font-medium text-primary-contrast/90">
          {mask}
        </p>
        <Button
          type="button"
          size="sm"
          onClick={onTopUp}
          className="h-auto bg-background px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-background/90"
        >
          {isAr ? "إضافة رصيد" : "Top up"}
        </Button>
      </div>
    </div>
  );
}
