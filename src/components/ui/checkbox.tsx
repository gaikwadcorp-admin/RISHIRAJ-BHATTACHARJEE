import * as React from "react";
import { cn } from "@/lib/utils";

function CheckBox({
  className,
  id,
  children,
  ...props
}: React.ComponentProps<"input"> & { id?: string }) {
  // Generate a unique ID if none is provided
  const defaultId = React.useId();
  const checkboxId = id || defaultId;

  return (
    <div className="flex gap-2">
      <input
        type="checkbox"
        id={checkboxId}
        data-slot="checkbox"
        className={cn(
          "montserrat-regular h-4 w-4 mt-1 rounded border border-[#24343B] text-[#E74238] focus:ring-[#E74238] focus:ring-offset-2 focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
          "transition-colors duration-200",
          className
        )}
        {...props}
      />
      {children}
    </div>
  );
}

function CheckBoxLabel({
  className,
  htmlFor,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="checkbox-label"
      htmlFor={htmlFor}
      className={cn(
        "montserrat-regular text-sm text-foreground select-none",
        className
      )}
      {...props}
    />
  );
}

export { CheckBox, CheckBoxLabel };