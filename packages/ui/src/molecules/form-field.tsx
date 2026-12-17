import * as React from "react";
import { Label } from "../atoms/label";
import { Input, type InputProps } from "../atoms/input";
import { cn } from "../lib/utils";

export interface FormFieldProps extends InputProps {
  label: string;
  error?: string;
  description?: string;
}

export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, description, id, className, ...props }, ref) => {
    const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className={cn("min-w-0 w-full space-y-2", className)}>
        <Label htmlFor={fieldId} className="block w-full">
          {label}
        </Label>
        <Input
          id={fieldId}
          ref={ref}
          aria-invalid={!!error}
          className="min-w-0 max-w-full"
          {...props}
        />
        {description && !error && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    );
  },
);
FormField.displayName = "FormField";
