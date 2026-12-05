"use client";

import * as React from "react";
import { CaretDown } from "@phosphor-icons/react";
import { Label } from "../atoms/label";
import { cn } from "../lib/utils";
import { Flag, PHONE_COUNTRIES, type FlagCode } from "../assets/flags";
import { SearchableMenuSelect } from "./searchable-menu";

export interface PhoneFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
  description?: string;
  country?: FlagCode;
  onCountryChange?: (code: FlagCode) => void;
  countries?: typeof PHONE_COUNTRIES;
  /** Search box placeholder in the country menu. */
  countrySearchPlaceholder?: string;
  countryEmptyText?: string;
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
      countrySearchPlaceholder = "Search country or code…",
      countryEmptyText = "No countries found",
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

    const fallback = {
      code: "SA" as FlagCode,
      dial: "+966",
      name: "Saudi Arabia",
    };
    const selected =
      countries.find((c) => c.code === country) ?? countries[0] ?? fallback;

    const selectCountry = (next: FlagCode) => {
      setCountry(next);
      onCountryChange?.(next);
    };

    const options = React.useMemo(
      () =>
        countries.map((c) => ({
          value: c.code,
          keywords: `${c.name} ${c.dial} ${c.code}`,
          label: (
            <>
              <Flag code={c.code} />
              <span className="min-w-0 flex-1 truncate">{c.name}</span>
              <span className="tabular-nums text-text-secondary">{c.dial}</span>
            </>
          ),
        })),
      [countries],
    );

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
          <SearchableMenuSelect
            value={selected.code}
            onValueChange={selectCountry}
            options={options}
            disabled={disabled}
            aria-label="Country code"
            placeholder={countrySearchPlaceholder}
            emptyText={countryEmptyText}
            align="start"
            contentClassName="min-w-[16rem]"
            listClassName="max-h-60"
            triggerClassName={cn(
              "inline-flex h-full min-w-[5.5rem] items-center gap-1.5 border-e border-input bg-background-neutral px-2.5 text-ui-sm text-foreground outline-none",
              "hover:bg-background-neutral/80 focus-visible:ring-2 focus-visible:ring-ring",
              "disabled:pointer-events-none",
            )}
            trigger={
              <>
                <Flag code={selected.code} />
                <span className="font-medium tabular-nums">{selected.dial}</span>
                <CaretDown
                  className="size-3.5 text-text-secondary"
                  weight="bold"
                />
              </>
            }
          />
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
