import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-full border-2 border-transparent bg-[var(--tg-surface-2)] px-4 text-sm font-medium text-[var(--tg-ink)] transition-colors placeholder:text-[var(--tg-ink-3)] focus-visible:border-[var(--tg-edge)] focus-visible:bg-[var(--tg-surface)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
