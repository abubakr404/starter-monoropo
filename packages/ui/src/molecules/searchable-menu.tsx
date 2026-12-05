"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command";

export interface SearchableMenuProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

/**
 * Reusable searchable + scrollable menu shell (Popover + Command).
 * New menu pattern for long lists — not a one-off for PhoneField.
 */
export function SearchableMenu({
  open,
  onOpenChange,
  children,
}: SearchableMenuProps) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      {children}
    </Popover>
  );
}

export const SearchableMenuTrigger = PopoverTrigger;

export interface SearchableMenuContentProps
  extends React.ComponentPropsWithoutRef<typeof PopoverContent> {
  /** cmdk filter / shouldFilter. Default true. */
  shouldFilter?: boolean;
}

export function SearchableMenuContent({
  className,
  children,
  align = "start",
  shouldFilter = true,
  ...props
}: SearchableMenuContentProps) {
  return (
    <PopoverContent
      align={align}
      className={cn("w-[min(20rem,calc(100vw-2rem))] p-0", className)}
      {...props}
    >
      <Command
        shouldFilter={shouldFilter}
        className="rounded-md"
        data-slot="searchable-menu"
      >
        {children}
      </Command>
    </PopoverContent>
  );
}

export interface SearchableMenuInputProps
  extends React.ComponentPropsWithoutRef<typeof CommandInput> {}

export function SearchableMenuInput({
  className,
  placeholder = "Search…",
  ...props
}: SearchableMenuInputProps) {
  return (
    <CommandInput
      placeholder={placeholder}
      className={cn("h-9", className)}
      {...props}
    />
  );
}
SearchableMenuInput.displayName = "SearchableMenuInput";

export interface SearchableMenuListProps
  extends React.ComponentPropsWithoutRef<typeof CommandList> {
  /** Max height of the scrollable list. Default `max-h-60` (15rem). */
  maxHeightClassName?: string;
}

/** Scrollable results region — long lists stay inside the viewport. */
export function SearchableMenuList({
  className,
  maxHeightClassName = "max-h-60",
  ...props
}: SearchableMenuListProps) {
  return (
    <CommandList
      className={cn(maxHeightClassName, "overflow-y-auto overscroll-contain", className)}
      {...props}
    />
  );
}
SearchableMenuList.displayName = "SearchableMenuList";

export const SearchableMenuEmpty = CommandEmpty;
export const SearchableMenuGroup = CommandGroup;

export interface SearchableMenuItemProps
  extends React.ComponentPropsWithoutRef<typeof CommandItem> {}

export function SearchableMenuItem({
  className,
  ...props
}: SearchableMenuItemProps) {
  return (
    <CommandItem
      className={cn("cursor-pointer gap-2", className)}
      {...props}
    />
  );
}
SearchableMenuItem.displayName = "SearchableMenuItem";

export interface SearchableMenuOption<T = string> {
  value: T;
  /** Text used by cmdk filter (name, dial, code, …). */
  keywords?: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface SearchableMenuSelectProps<T extends string = string> {
  value?: T;
  onValueChange?: (value: T) => void;
  options: SearchableMenuOption<T>[];
  placeholder?: string;
  emptyText?: string;
  disabled?: boolean;
  align?: "start" | "center" | "end";
  /** Trigger button content. */
  trigger: React.ReactNode;
  triggerClassName?: string;
  contentClassName?: string;
  listClassName?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  "aria-label"?: string;
}

/**
 * High-level searchable select built on {@link SearchableMenu}.
 * Prefer this for country pickers and other long option lists.
 */
export function SearchableMenuSelect<T extends string = string>({
  value,
  onValueChange,
  options,
  placeholder = "Search…",
  emptyText = "No results",
  disabled,
  align = "start",
  trigger,
  triggerClassName,
  contentClassName,
  listClassName,
  open: openProp,
  onOpenChange,
  "aria-label": ariaLabel,
}: SearchableMenuSelectProps<T>) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const open = openProp ?? uncontrolledOpen;
  const setOpen = onOpenChange ?? setUncontrolledOpen;

  return (
    <SearchableMenu open={open} onOpenChange={setOpen}>
      <SearchableMenuTrigger asChild disabled={disabled}>
        <button
          type="button"
          aria-label={ariaLabel}
          disabled={disabled}
          className={cn(triggerClassName)}
        >
          {trigger}
        </button>
      </SearchableMenuTrigger>
      <SearchableMenuContent align={align} className={contentClassName}>
        <SearchableMenuInput placeholder={placeholder} />
        <SearchableMenuList className={listClassName}>
          <SearchableMenuEmpty>{emptyText}</SearchableMenuEmpty>
          <SearchableMenuGroup>
            {options.map((opt) => (
              <SearchableMenuItem
                key={opt.value}
                value={`${opt.value} ${opt.keywords ?? ""}`}
                disabled={opt.disabled}
                data-checked={value === opt.value ? "true" : undefined}
                onSelect={() => {
                  onValueChange?.(opt.value);
                  setOpen(false);
                }}
              >
                {opt.label}
              </SearchableMenuItem>
            ))}
          </SearchableMenuGroup>
        </SearchableMenuList>
      </SearchableMenuContent>
    </SearchableMenu>
  );
}
