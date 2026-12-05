"use client";

import { CaretLeft as ChevronLeft, CaretRight as ChevronRight } from "../icons";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  locale?: "en" | "ar";
  className?: string;
  /** Max numbered siblings around the active page (Figma shows 1 2 3 … 12). */
  siblingCount?: number;
}

function pageItems(page: number, totalPages: number, siblingCount: number) {
  if (totalPages <= 1) return [] as Array<number | "ellipsis">;
  if (totalPages <= siblingCount + 4) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const items: Array<number | "ellipsis"> = [];
  const left = Math.max(2, page - siblingCount);
  const right = Math.min(totalPages - 1, page + siblingCount);

  items.push(1);
  if (left > 2) items.push("ellipsis");
  for (let n = left; n <= right; n += 1) items.push(n);
  if (right < totalPages - 1) items.push("ellipsis");
  items.push(totalPages);
  return items;
}

/**
 * Figma Pagination Overview `88:2317` / masters `45:14` (EN) · `79:16` (AR).
 * Square 32px controls, active filled primary, ellipsis without chrome.
 */
export function Pagination({
  page,
  totalPages,
  onPageChange,
  locale,
  className,
  siblingCount = 1,
}: PaginationProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";

  if (totalPages <= 1) return null;

  const items = pageItems(page, totalPages, siblingCount);

  const btn =
    "inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-[12px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

  return (
    <nav
      data-slot="pagination"
      dir={isAr ? "rtl" : "ltr"}
      aria-label={isAr ? "ترقيم الصفحات" : "Pagination"}
      className={cn("flex h-9 items-center gap-1.5", className)}
    >
      <button
        type="button"
        aria-label={isAr ? "السابق" : "Previous page"}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={cn(btn, "border border-border bg-card text-foreground")}
      >
        {isAr ? (
          <ChevronRight className="size-3.5" weight="bold" />
        ) : (
          <ChevronLeft className="size-3.5" weight="bold" />
        )}
      </button>

      {items.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`e-${index}`}
            className="inline-flex size-8 items-center justify-center text-[12px] font-medium text-foreground"
            aria-hidden
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-label={
              isAr ? `الصفحة ${item}` : `Page ${item}`
            }
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={cn(
              btn,
              item === page
                ? "bg-primary-main font-semibold text-primary-contrast"
                : "border border-border bg-card text-foreground hover:bg-background-neutral",
            )}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        aria-label={isAr ? "التالي" : "Next page"}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={cn(btn, "border border-border bg-card text-foreground")}
      >
        {isAr ? (
          <ChevronLeft className="size-3.5" weight="bold" />
        ) : (
          <ChevronRight className="size-3.5" weight="bold" />
        )}
      </button>
    </nav>
  );
}
