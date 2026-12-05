import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

/** Figma Skeleton `74:406` / Overview `88:1590` kinds. */
export type SkeletonKind = "line" | "circle" | "block" | "card";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma kind — defaults to a generic muted pulse bar. */
  kind?: SkeletonKind;
}

const kindClass: Record<SkeletonKind, string> = {
  line: "h-3 w-[120px] rounded-md",
  circle: "size-10 rounded-full",
  block: "h-16 w-full max-w-[200px] rounded-lg",
  card: "h-[120px] w-full max-w-[240px] rounded-xl",
};

/**
 * Loading placeholder — Figma Skeleton `74:406`.
 * Use `kind` for Line / Circle / Block / Card; omit for free-form sizing via `className`.
 */
export function Skeleton({ kind, className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      data-kind={kind}
      className={cn(
        "animate-pulse bg-muted",
        kind ? kindClass[kind] : "rounded-md",
        className,
      )}
      {...props}
    />
  );
}

/** Card-shaped skeleton (Figma Card kind). */
export function SkeletonCard({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="skeleton-card"
      className={cn(
        "flex w-full max-w-[240px] flex-col gap-3 rounded-xl border border-border bg-background-paper p-4",
        className,
      )}
      {...props}
    >
      <Skeleton kind="block" className="h-20 max-w-none w-full" />
      <Skeleton kind="line" className="w-3/4" />
      <Skeleton kind="line" className="w-1/2" />
    </div>
  );
}

/** List-row loading placeholder. */
export function SkeletonListItem({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="skeleton-list-item"
      className={cn("flex items-center gap-3", className)}
      {...props}
    >
      <Skeleton kind="circle" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton kind="line" className="w-2/3" />
        <Skeleton kind="line" className="w-1/3" />
      </div>
    </div>
  );
}

/** Shell chrome loading placeholder (top bar + content). */
export function SkeletonShell({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="skeleton-shell"
      className={cn(
        "w-full max-w-md overflow-hidden rounded-xl border border-border bg-background-paper",
        className,
      )}
      {...props}
    >
      <div className="flex h-12 items-center gap-3 border-b border-border px-4">
        <Skeleton kind="circle" className="size-7" />
        <Skeleton kind="line" className="w-24" />
        <div className="ms-auto flex gap-2">
          <Skeleton kind="circle" className="size-7" />
          <Skeleton kind="circle" className="size-7" />
        </div>
      </div>
      <div className="space-y-3 p-4">
        <Skeleton kind="line" className="w-1/2" />
        <Skeleton kind="block" className="h-24 max-w-none w-full" />
        <SkeletonListItem />
        <SkeletonListItem />
      </div>
    </div>
  );
}
