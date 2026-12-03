"use client";
import { Minus, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export function QtyStepper({ value, onChange, max = 99, min = 1, size = "md", disabled }: { value: number; onChange: (v: number) => void; max?: number; min?: number; size?: "sm" | "md"; disabled?: boolean }) {
  const t = useTranslations("detail");
  const h = size === "sm" ? "h-9" : "h-11";
  return (
    <div className={cn("inline-flex items-center rounded-sm border border-border bg-surface", h, disabled && "opacity-50")}>
      <button type="button" disabled={disabled || value <= min} onClick={() => onChange(value - 1)} aria-label={t("decrease")} className={cn("flex items-center justify-center text-ink-muted hover:text-ink disabled:opacity-40", size === "sm" ? "w-9" : "w-11")}>
        <Minus className="size-4" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        aria-label={t("quantity")}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10);
          if (!Number.isNaN(n)) onChange(Math.max(min, Math.min(max, n)));
        }}
        className={cn("h-full border-x border-border bg-transparent text-center text-small font-medium tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none", size === "sm" ? "w-10" : "w-12")}
      />
      <button type="button" disabled={disabled || value >= max} onClick={() => onChange(value + 1)} aria-label={t("increase")} className={cn("flex items-center justify-center text-ink-muted hover:text-ink disabled:opacity-40", size === "sm" ? "w-9" : "w-11")}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}
