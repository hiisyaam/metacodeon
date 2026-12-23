import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-bold transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[var(--tg-primary)] text-[var(--tg-primary-ink)] hover:bg-[var(--tg-primary-2)]",
        destructive: "bg-[var(--tg-bad)] text-[#12241E] hover:opacity-90",
        outline:
          "border-2 border-[var(--tg-edge)] bg-transparent text-[var(--tg-ink)] hover:bg-[var(--tg-surface-2)]",
        secondary:
          "bg-[var(--tg-surface-2)] text-[var(--tg-ink)] hover:bg-[var(--tg-inset)]",
        accent: "bg-[var(--tg-accent)] text-[#12241E] hover:brightness-95",
        ghost: "hover:bg-[var(--tg-surface-2)] text-[var(--tg-ink)]",
        link: "text-[var(--tg-ink)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
