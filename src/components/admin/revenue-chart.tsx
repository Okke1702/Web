"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";

/** Biểu đồ cột doanh thu theo ngày (HTML thuần, tự co giãn theo chiều rộng). */
export function RevenueChart({ data }: { data: { date: string; revenue: number; orders: number }[] }) {
  const locale = useLocale();
  const t = useTranslations("admin.dashboard");
  const [hover, setHover] = React.useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.revenue));
  const nice = Math.ceil(max / 1000000) * 1000000;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * nice);
  const label = (d: string) => new Date(d).toLocaleDateString(locale === "vi" ? "vi-VN" : "en-GB", { day: "2-digit", month: "2-digit" });
  const h = hover ?? data.length - 1;
  return (
    <div>
      <div className="mb-3 flex items-baseline gap-2 text-small">
        <span className="text-h3 font-bold tabular-nums">{formatVND(data[h].revenue)}</span>
        <span className="text-ink-subtle">· {label(data[h].date)} · {data[h].orders} {t("orders").toLowerCase()}</span>
      </div>
      <div className="relative h-56 pl-12">
        {ticks.map((v) => (
          <div key={v} className="absolute inset-x-0 border-t border-dashed border-border" style={{ bottom: `${(v / nice) * 100}%` }}>
            <span className="absolute -top-2 left-0 w-10 text-right text-[11px] text-ink-subtle tabular-nums">{v ? `${v / 1000000}tr` : "0"}</span>
          </div>
        ))}
        <div className="relative flex h-full items-end gap-[3px]" onMouseLeave={() => setHover(null)}>
          {data.map((d, i) => (
            <button
              key={d.date}
              type="button"
              aria-label={`${label(d.date)}: ${formatVND(d.revenue)}`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              className="group flex h-full flex-1 items-end"
            >
              <span className={cn("w-full rounded-t-[3px] transition-colors", i === h ? "bg-primary" : "bg-primary/35 group-hover:bg-primary/60")} style={{ height: `${(d.revenue / nice) * 100}%` }} />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-2 flex justify-between pl-12 text-[11px] text-ink-subtle tabular-nums">
        {data.filter((_, i) => i % 7 === 0 || i === data.length - 1).map((d) => <span key={d.date}>{label(d.date)}</span>)}
      </div>
    </div>
  );
}
