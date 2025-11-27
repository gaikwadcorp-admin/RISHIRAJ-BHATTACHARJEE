import * as React from "react";
import { cn } from "@/lib/utils";
import { Input } from "./input";

// Define the props for InputWithIcon, extending Input's props
interface InputWithIconProps extends React.ComponentProps<typeof Input> {
  icon?: React.ReactNode; // Icon can be an SVG, img, or any React node
}

function InputWithIcon({ className, icon, ...props }: InputWithIconProps) {
  return (
    <div className="relative flex items-center">
      {icon && (
        <span className="absolute left-3 flex items-center pointer-events-none">
          {icon}
        </span>
      )}
      <Input
        className={cn(
          icon && "pl-10", // Add padding-left to avoid icon overlap
          className
        )}
        {...props}
      />
    </div>
  );
}

export { InputWithIcon };