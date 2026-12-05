"use client";

import * as React from "react";
import { CaretDown } from "@phosphor-icons/react";
import { Label } from "../atoms/label";
import { cn } from "../lib/utils";
import { Flag, PHONE_COUNTRIES, type FlagCode } from "../assets/flags";

export interface PhoneFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
  description?: string;
  country?: FlagCode;
  onCountryChange?: (code: FlagCode) => void;
  countries?: typeof PHONE_COUNTRIES;
}

export const PhoneField = React.forwardRef<HTMLInputElement, PhoneFieldProps>(
  (
    {
      label = "Phone",
      error,
      description,
      id,
      className,
      country: countryProp,
      onCountryChange,
      countries = PHONE_COUNTRIES,
      defaultValue,
      disabled,
      ...props
    },
    ref,
  ) => {
    const fieldId = id ?? "phone";
    const [country, setCountry] = React.useState<FlagCode>(
      countryProp ?? countries[0]?.code ?? "SA",
    );
    React.useEffect(() => {
      if (countryProp) setCountry(countryProp);
    }, [countryProp]);

    const fallback = { code: "SA" as FlagCode, dial: "+966", name: "Saudi Arabia" };
    const selected =
      countries.find((c) => c.code === country) ?? countries[0] ?? fallback;

    return (
      <div className={cn("space-y-2", className)}>
        {label ? (
          <Label
            htmlFor={fieldId}
            className={cn(disabled && "text-text-disabled")}
          >
            {label}
          </Label>
        ) : null}
        <div
          className={cn(
            "flex h-control-md items-stretch overflow-hidden rounded-md border bg-background transition-shadow",
            "border-input focus-within:border-primary-main focus-within:ring-2 focus-within:ring-primary-main/20",
            error && "border-destructive focus-within:ring-destructive/20",
            disabled && "cursor-not-allowed bg-background-neutral opacity-60",
          )}
        >
          <label
            className={cn(
              "relative inline-flex min-w-[5.5rem] items-center gap-1.5 border-e border-input bg-background-neutral px-2.5 text-ui-sm text-foreground",
              disabled && "pointer-events-none",
            )}
          >
            <Flag code={selected.code} />
            <span className="font-medium tabular-nums">{selected.dial}</span>
            <CaretDown className="size-3.5 text-text-secondary" weight="bold" />
            <select
              aria-label="Country code"
              className="absolute inset-0 cursor-pointer opacity-0"
              value={selected.code}
              disabled={disabled}
              onChange={(e) => {
                const next = e.target.value as FlagCode;
                setCountry(next);
                onCountryChange?.(next);
              }}
            >
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.dial})
                </option>
              ))}
            </select>
          </label>
          <input
            ref={ref}
            id={fieldId}
            type="tel"
            inputMode="tel"
            disabled={disabled}
            defaultValue={defaultValue}
            aria-invalid={!!error}
            className="min-w-0 flex-1 bg-transparent px-3 text-ui-sm outline-none placeholder:text-text-disabled disabled:cursor-not-allowed"
            {...props}
          />
        </div>
        {description && !error ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
      </div>
    );
  },
);
PhoneField.displayName = "PhoneField";
