import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer select-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary hover:bg-primary-hover",
        secondary: "bg-surface text-ink border border-border hover:bg-surface-sunken",
        soft: "bg-primary-soft text-primary-ink hover:brightness-95",
        ghost: "text-ink hover:bg-surface-sunken",
        danger: "bg-danger text-white hover:brightness-95",
        "danger-outline": "border border-danger/40 text-danger-ink hover:bg-danger-soft",
        ai: "bg-ai-soft text-ai-ink border border-ai/25 hover:brightness-95",
        link: "text-primary hover:underline underline-offset-4 px-0 h-auto",
      },
      size: {
        sm: "h-9 px-3 text-small",
        md: "h-11 px-4 text-small",
        lg: "h-12 px-6 text-body",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8 [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot.Root : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
