import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Trạng thái trống / lỗi / không có kết quả — luôn có lời giải thích và một hành động. */
export function EmptyState({
  icon: Icon,
  title,
  text,
  action,
  tone = "neutral",
  className,
  compact,
}: {
  icon: LucideIcon;
  title: string;
  text?: string;
  action?: React.ReactNode;
  tone?: "neutral" | "danger";
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center", compact ? "py-8" : "py-16", className)}>
      <div className={cn("mb-4 flex size-14 items-center justify-center rounded-full", tone === "danger" ? "bg-danger-soft text-danger-ink" : "bg-surface-sunken text-ink-subtle")}>
        <Icon className="size-7" aria-hidden />
      </div>
      <h2 className="text-h4 font-semibold text-ink">{title}</h2>
      {text && <p className="mt-1 max-w-md text-small text-ink-muted">{text}</p>}
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}

export function SectionHeader({ title, action, eyebrow }: { title: string; action?: React.ReactNode; eyebrow?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div className="flex items-center gap-3">
        <h2 className="text-h3 font-semibold text-ink md:text-h2">{title}</h2>
        {eyebrow}
      </div>
      {action}
    </div>
  );
}

export function Stars({ value, size = "sm", className }: { value: number; size?: "sm" | "md" | "lg"; className?: string }) {
  const px = { sm: 12, md: 16, lg: 20 }[size];
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1)));
        return (
          <svg key={i} width={px} height={px} viewBox="0 0 20 20" className="shrink-0">
            <defs>
              <linearGradient id={`st-${i}-${Math.round(fill * 100)}`}>
                <stop offset={`${fill * 100}%`} stopColor="var(--rating)" />
                <stop offset={`${fill * 100}%`} stopColor="var(--border-strong)" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#st-${i}-${Math.round(fill * 100)})`}
              d="M10 1.6l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.5l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z"
            />
          </svg>
        );
      })}
    </span>
  );
}

export function Price({ value, className }: { value: string; className?: string }) {
  return <span className={cn("whitespace-nowrap tabular-nums", className)}>{value}</span>;
}
