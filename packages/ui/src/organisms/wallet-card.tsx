"use client";

import { Eye, EyeSlash, ArrowUpRight, ArrowDownLeft } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { toEasternDigits } from "../lib/locale-digits";
import { Button } from "../atoms/button";
import { ButtonIcon } from "../atoms/button-icon";
import { Icon } from "../icons";

export interface WalletCardProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  balance?: string;
  balanceAr?: string;
  currencyLabel?: string;
  currencyLabelAr?: string;
  masked?: boolean;
  onToggleMask?: () => void;
  onAddFunds?: () => void;
  onWithdraw?: () => void;
}

/** Demo aligned with Figma WalletCard `80:225`. */
export const walletCardDemo = {
  balance: "$2,480.00",
  balanceAr: "٩٬٢٨٠٫٠٠ ر.س",
  currencyLabel: "Available balance",
  currencyLabelAr: "الرصيد المتاح",
} as const;

/**
 * Figma WalletCard `80:225` — balance · mask toggle · add/withdraw actions × EN/AR.
 */
export function WalletCard({
  locale,
  balance = walletCardDemo.balance,
  balanceAr = walletCardDemo.balanceAr,
  currencyLabel = walletCardDemo.currencyLabel,
  currencyLabelAr = walletCardDemo.currencyLabelAr,
  masked = false,
  onToggleMask,
  onAddFunds,
  onWithdraw,
  className,
  ...props
}: WalletCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const display = masked
    ? isAr
      ? toEasternDigits("••••••")
      : "••••••"
    : isAr
      ? balanceAr
      : balance;

  return (
    <div
      data-slot="wallet-card"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[320px] flex-col gap-4 rounded-xl border border-border bg-card p-4",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-start justify-between gap-3",
          isAr && "flex-row-reverse",
        )}
      >
        <div className={cn(isAr && "text-right")}>
          <p className="text-xs text-text-secondary">
            {isAr ? currencyLabelAr : currencyLabel}
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            {display}
          </p>
        </div>
        <ButtonIcon
          icon={masked ? EyeSlash : Eye}
          aria-label={isAr ? "إظهار الرصيد" : "Toggle balance"}
          tone="soft"
          className="size-8 bg-background-neutral"
          onClick={onToggleMask}
        />
      </div>
      <div
        className={cn(
          "flex items-center gap-2",
          isAr && "flex-row-reverse",
        )}
      >
        <Button
          type="button"
          size="sm"
          onClick={onAddFunds}
          className="flex-1 gap-1.5 bg-primary-main text-primary-contrast hover:bg-primary-darker"
        >
          <Icon icon={ArrowDownLeft} size={16} weight="bold" />
          {isAr ? "إضافة" : "Add funds"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={onWithdraw}
          className="flex-1 gap-1.5 bg-background-neutral"
        >
          <Icon icon={ArrowUpRight} size={16} weight="bold" />
          {isAr ? "سحب" : "Withdraw"}
        </Button>
      </div>
    </div>
  );
}
