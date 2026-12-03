"use client";
import { useTranslations } from "next-intl";
import { Check, Clock, PackageCheck, Truck, Home, XCircle, RotateCcw, ClipboardCheck } from "lucide-react";
import type { OrderStatus, PaymentStatus } from "@/mocks/types";
import { Chip } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const TONE: Record<OrderStatus, "warning" | "primary" | "ai" | "success" | "danger" | "neutral"> = {
  pending: "warning", confirmed: "primary", packing: "primary", shipping: "ai", delivered: "success", cancelled: "neutral", returned: "danger",
};
export function OrderStatusChip({ status }: { status: OrderStatus }) {
  const t = useTranslations("order.status");
  return <Chip tone={TONE[status]} dot>{t(status)}</Chip>;
}
const PTONE: Record<PaymentStatus, "warning" | "success" | "danger" | "neutral"> = { unpaid: "warning", paid: "success", refund_pending: "danger", refunded: "neutral" };
export function PaymentChip({ status }: { status: PaymentStatus }) {
  const t = useTranslations("order.payment");
  return <Chip tone={PTONE[status]}>{t(status)}</Chip>;
}

const FLOW: { s: OrderStatus; icon: typeof Clock }[] = [
  { s: "pending", icon: Clock },
  { s: "confirmed", icon: ClipboardCheck },
  { s: "packing", icon: PackageCheck },
  { s: "shipping", icon: Truck },
  { s: "delivered", icon: Home },
];

/** Thanh tiến trình đơn hàng (5 bước). Đơn hủy/hoàn hiện trạng thái riêng. */
export function OrderProgress({ status, compact }: { status: OrderStatus; compact?: boolean }) {
  const t = useTranslations("order");
  if (status === "cancelled" || status === "returned") {
    const Icon = status === "cancelled" ? XCircle : RotateCcw;
    return (
      <div className="flex items-center gap-2 rounded-sm bg-surface-sunken px-3 py-2 text-small text-ink-muted">
        <Icon className="size-4" /> {t(`status.${status}`)}
      </div>
    );
  }
  const idx = FLOW.findIndex((f) => f.s === status);
  return (
    <ol className="grid grid-cols-5" aria-label={t("progress")}>
      {FLOW.map(({ s, icon: Icon }, i) => {
        const done = i <= idx;
        return (
          <li key={s} className="relative flex flex-col items-center text-center" aria-current={i === idx ? "step" : undefined}>
            {i > 0 && <span aria-hidden className={cn("absolute right-1/2 h-0.5 w-full", compact ? "top-3.5" : "top-[18px]", i <= idx ? "bg-primary" : "bg-border")} />}
            <span className={cn("relative z-10 flex items-center justify-center rounded-full border-2", compact ? "size-7" : "size-9", done ? "border-primary bg-primary text-on-primary" : "border-border bg-surface text-ink-subtle")}>
              {i < idx ? <Check className="size-4" /> : <Icon className="size-4" />}
            </span>
            {!compact && <span className={cn("mt-2 px-1 text-caption leading-tight", done ? "font-medium text-ink" : "text-ink-subtle")}>{t(`status.${s}`)}</span>}
          </li>
        );
      })}
    </ol>
  );
}
