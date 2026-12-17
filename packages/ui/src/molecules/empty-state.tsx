import type { ReactNode } from "react";
import { cn } from "../lib/utils";
import { Button } from "../atoms/button";
import {
  EmptyIllustration,
  type EmptyIllustrationName,
} from "../assets/illustrations";

export interface EmptyStateProps {
  icon?: ReactNode;
  illustration?: EmptyIllustrationName;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  illustration,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-md flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background-paper px-4 py-8 text-center sm:px-ui-6 sm:py-ui-12",
        className,
      )}
    >
      {illustration ? (
        <EmptyIllustration
          name={illustration}
          className="mb-ui-4 h-[140px] w-[186px] sm:h-[180px] sm:w-[240px]"
        />
      ) : icon ? (
        <div className="mb-ui-3 text-muted-foreground">{icon}</div>
      ) : null}
      <h3 className="text-ui-lg font-semibold text-foreground">{title}</h3>
      {description ? (
        <p className="mt-ui-1 max-w-sm text-ui-sm text-text-secondary">
          {description}
        </p>
      ) : null}
      {actionLabel && onAction ? (
        <Button className="mt-ui-4 h-11 w-full sm:h-10 sm:w-auto" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
