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
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background-paper px-ui-6 py-ui-12 text-center",
        className,
      )}
    >
      {illustration ? (
        <EmptyIllustration name={illustration} className="mb-ui-4" />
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
        <Button className="mt-ui-4" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
