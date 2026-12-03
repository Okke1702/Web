import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const chipVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-caption font-medium whitespace-nowrap [&_svg]:size-3",
  {
    variants: {
      tone: {
        neutral: "bg-surface-sunken text-ink-muted border-border",
        primary: "bg-primary-soft text-primary-ink border-primary/20",
        success: "bg-success-soft text-success-ink border-success/25",
        warning: "bg-warning-soft text-warning-ink border-warning/30",
        danger: "bg-danger-soft text-danger-ink border-danger/25",
        ai: "bg-ai-soft text-ai-ink border-ai/25",
        solidDanger: "bg-danger text-white border-transparent",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export function Chip({
  className,
  tone,
  dot,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof chipVariants> & { dot?: boolean }) {
  return (
    <span className={cn(chipVariants({ tone }), className)} {...props}>
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden />}
      {props.children}
    </span>
  );
}

/** Nhãn nhỏ đánh dấu chức năng chưa làm ở MVP. */
export function PhaseTag({ phase, className }: { phase: "V2" | "V3"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[4px] border border-dashed px-1.5 py-px text-[11px] font-semibold leading-4",
        phase === "V2" ? "border-ai/50 text-ai-ink" : "border-warning/60 text-warning-ink",
        className,
      )}
      title={phase}
    >
      {phase}
    </span>
  );
}
