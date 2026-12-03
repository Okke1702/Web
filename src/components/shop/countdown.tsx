"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

/** Đồng hồ đếm ngược đến thời điểm `until` (ISO). Tính trên trình duyệt sau khi trang hiện. */
export function Countdown({ until, className, tone = "dark", showDays, daysLabel }: { until: string; className?: string; tone?: "dark" | "danger"; showDays?: boolean; daysLabel?: string }) {
  const [left, setLeft] = React.useState<number | null>(null);
  React.useEffect(() => {
    const end = new Date(until).getTime();
    const tick = () => setLeft(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [until]);
  const d = left == null ? null : Math.floor(left / 86400);
  const rest = left == null ? 0 : showDays ? left % 86400 : left;
  const h = Math.floor(rest / 3600);
  const m = Math.floor((rest % 3600) / 60);
  const s = rest % 60;
  const box = cn("inline-flex min-w-8 justify-center rounded-[6px] px-1.5 py-1 text-small font-semibold tabular-nums", tone === "dark" ? "bg-ink text-bg" : "bg-danger text-white");
  const v = (n: number) => (left == null ? "--" : String(n).padStart(2, "0"));
  return (
    <span className={cn("inline-flex items-center gap-1", className)} role="timer" aria-live="off">
      {showDays && d != null && d > 0 && <span className="mr-1 text-small font-semibold tabular-nums">{d} {daysLabel}</span>}
      <span className={box}>{v(h)}</span>:<span className={box}>{v(m)}</span>:<span className={box}>{v(s)}</span>
    </span>
  );
}
