"use client";

import type { ReactNode } from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { Chip } from "../atoms/chip";
import { Skeleton } from "../atoms/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../atoms/table";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  headerAr?: string;
  className?: string;
  render?: (row: T, locale: "en" | "ar") => ReactNode;
}

export type DataTableStatusTone = "success" | "warning" | "neutral";

export interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  locale?: "en" | "ar";
  emptyTitle?: string;
  emptyTitleAr?: string;
  className?: string;
}

/** Demo rows aligned with Figma DataTable `78:405` / `78:469`. */
export const dataTableDemoRows = [
  {
    id: "1",
    item: "North Ridge Studio",
    itemAr: "استوديو شمال المدينة",
    category: "Workspace",
    categoryAr: "مساحة عمل",
    status: "Active",
    statusAr: "نشط",
    statusTone: "success" as const,
    updated: "Today, 10:20",
    updatedAr: "اليوم، ١٠:٢٠",
    amount: "$420.00",
    amountAr: "٤٢٠ ر.س",
  },
  {
    id: "2",
    item: "Cedar Loft Suite",
    itemAr: "جناح الاجتماعات",
    category: "Meeting",
    categoryAr: "قاعة",
    status: "Pending",
    statusAr: "معلق",
    statusTone: "warning" as const,
    updated: "Yesterday",
    updatedAr: "أمس",
    amount: "$185.00",
    amountAr: "١٨٥ ر.س",
  },
  {
    id: "3",
    item: "Harbor View Desk",
    itemAr: "مكتب الميناء",
    category: "Hot Desk",
    categoryAr: "مكتب مرن",
    status: "Active",
    statusAr: "نشط",
    statusTone: "success" as const,
    updated: "Nov 24, 2026",
    updatedAr: "٢٤ نوفمبر",
    amount: "$95.00",
    amountAr: "٩٥ ر.س",
  },
  {
    id: "4",
    item: "Skyline Terrace",
    itemAr: "تراس الأفق",
    category: "Event",
    categoryAr: "فعاليات",
    status: "Archived",
    statusAr: "مؤرشف",
    statusTone: "neutral" as const,
    updated: "Nov 20, 2026",
    updatedAr: "٢٠ نوفمبر",
    amount: "$1,240.00",
    amountAr: "١,٢٤٠ ر.س",
  },
] as const;

export type DataTableDemoRow = (typeof dataTableDemoRows)[number];

export const dataTableDemoColumns: Column<DataTableDemoRow>[] = [
  {
    key: "item",
    header: "Item",
    headerAr: "العنصر",
    render: (row, locale) => (locale === "ar" ? row.itemAr : row.item),
  },
  {
    key: "category",
    header: "Category",
    headerAr: "الفئة",
    render: (row, locale) => (locale === "ar" ? row.categoryAr : row.category),
  },
  {
    key: "status",
    header: "Status",
    headerAr: "الحالة",
    render: (row, locale) => (
      <Chip
        tone={row.statusTone === "neutral" ? "neutral" : row.statusTone}
        size="sm"
        dot={false}
        className="h-auto px-2.5 py-[3px] text-[12px] font-medium"
      >
        {locale === "ar" ? row.statusAr : row.status}
      </Chip>
    ),
  },
  {
    key: "updated",
    header: "Updated",
    headerAr: "التحديث",
    render: (row, locale) => (locale === "ar" ? row.updatedAr : row.updated),
  },
  {
    key: "amount",
    header: "Amount",
    headerAr: "المبلغ",
    render: (row, locale) => (locale === "ar" ? row.amountAr : row.amount),
  },
];

/**
 * Figma DataTable Overview `88:2417` / masters `78:405` (EN) · `78:469` (AR).
 * Card shell, muted header row, pill status cells, horizontal rules only.
 */
export function DataTable<T extends { id: string }>({
  columns,
  data,
  loading,
  locale,
  emptyTitle = "No data found",
  emptyTitleAr = "لا توجد بيانات",
  className,
}: DataTableProps<T>) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";

  if (loading) {
    return (
      <div
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          "overflow-hidden rounded-xl border border-border bg-card",
          className,
        )}
      >
        <div className="flex h-11 items-center gap-4 bg-background-neutral px-5">
          {columns.map((col) => (
            <Skeleton key={String(col.key)} className="h-3 flex-1" />
          ))}
        </div>
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="flex h-[52px] items-center gap-4 border-t border-border px-5"
          >
            {columns.map((col) => (
              <Skeleton key={String(col.key)} className="h-3.5 flex-1" />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          "rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground",
          className,
        )}
      >
        {isAr ? emptyTitleAr : emptyTitle}
      </div>
    );
  }

  return (
    <div
      data-slot="data-table"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card",
        className,
      )}
    >
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent data-[state=selected]:bg-transparent">
            {columns.map((col) => (
              <TableHead
                key={String(col.key)}
                className={cn(
                  "h-11 bg-background-neutral px-5 text-[12px] font-semibold text-muted-foreground",
                  isAr ? "text-end" : "text-start",
                  col.className,
                )}
              >
                {isAr && col.headerAr ? col.headerAr : col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow
              key={row.id}
              className="border-border hover:bg-transparent data-[state=selected]:bg-transparent"
            >
              {columns.map((col) => (
                <TableCell
                  key={String(col.key)}
                  className={cn(
                    "h-[52px] px-5 py-0 text-[13px] font-medium text-foreground",
                    isAr ? "text-end" : "text-start",
                    col.className,
                  )}
                >
                  {col.render
                    ? col.render(row, isAr ? "ar" : "en")
                    : String(row[col.key as keyof T] ?? "")}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
