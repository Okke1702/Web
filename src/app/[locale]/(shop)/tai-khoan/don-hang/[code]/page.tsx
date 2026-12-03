"use client";
import * as React from "react";
import { use } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, SearchX, Truck, RotateCcw, ShoppingCart, QrCode } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { reviews } from "@/mocks/data";
import { useDemo } from "@/features/demo-store";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { Button, buttonVariants } from "@/components/ui/button";
import { PhaseTag } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Radio } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/toast";
import { EmptyState } from "@/components/common/states";
import { PanelCard } from "@/components/shop/account-shell";
import { OrderProgress, OrderStatusChip, PaymentChip } from "@/components/shop/order-bits";
import { formatAddress } from "@/components/shop/address-fields";
import { ReviewDialog } from "@/components/shop/review-dialog";

export default function MyOrderDetail({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const t = useTranslations("account");
  const to = useTranslations("order");
  const tc = useTranslations("common");
  const ta = useTranslations("admin.orders");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const router = useRouter();
  const [cancelOpen, setCancelOpen] = React.useState(false);
  const [reason, setReason] = React.useState("changed_mind");
  const [reviewItem, setReviewItem] = React.useState<string | null>(null);
  const [reviewedNow, setReviewedNow] = React.useState<string[]>([]);

  const o = demo.allOrders.find((x) => x.code === code && x.user_id === demo.customerId);
  if (!o) return <PanelCard><EmptyState compact icon={SearchX} title={ta("notFound")} action={<Link href="/tai-khoan/don-hang" className={buttonVariants({ variant: "secondary" })}>{tc("back")}</Link>} /></PanelCard>;

  const canCancel = o.status === "pending" || o.status === "confirmed";
  const reviewed = (pid: string) => reviewedNow.includes(pid) || reviews.some((r) => r.product_id === pid && r.user_id === o.user_id);
  const ri = o.items.find((i) => i.id === reviewItem);

  const doCancel = () => {
    demo.patchOrder(o.code, {
      status: "cancelled",
      payment_status: o.payment_status === "paid" ? "refund_pending" : o.payment_status,
      cancel_reason: t(`cancelReasons.${reason}` as "cancelReasons.other"),
      history: [...o.history, { to_status: "cancelled", at: new Date().toISOString(), by: o.customer_name, note: t(`cancelReasons.${reason}` as "cancelReasons.other") }],
    });
    setCancelOpen(false);
    toast({ tone: "success", title: t("cancelled"), description: o.payment_status === "paid" ? t("cancelRefundNote") : undefined });
  };

  return (
    <div className="space-y-4">
      <Link href="/tai-khoan/don-hang" className="inline-flex items-center gap-1 text-small text-ink-muted hover:text-primary"><ArrowLeft className="size-4" />{t("orders")}</Link>
      <PanelCard
        title={t("orderDetail", { code: o.code })}
        action={<div className="flex gap-2"><PaymentChip status={o.payment_status} /><OrderStatusChip status={o.status} /></div>}
      >
        <p className="-mt-3 mb-5 text-small text-ink-subtle">{to("date")}: {formatDate(o.created_at, locale, true)}</p>
        <OrderProgress status={o.status} />
        {o.tracking_code && <p className="mt-4 flex items-center gap-2 rounded-sm bg-surface-muted px-3 py-2 text-small"><Truck className="size-4 text-primary" />{t("tracking", { code: o.tracking_code, carrier: o.carrier_name ?? "" })}</p>}
        {o.payment_method === "bank_transfer" && o.payment_status === "unpaid" && o.status === "pending" && (
          <Link href={`/dat-hang-thanh-cong/${o.code}`} className={buttonVariants({ variant: "soft", className: "mt-4" })}><QrCode />{t("payNow")}</Link>
        )}
      </PanelCard>

      <div className="grid gap-4 md:grid-cols-2">
        <PanelCard title={t("shippingInfo")}>
          <p className="text-small font-medium">{o.customer_name} · {o.phone}</p>
          <p className="mt-1 text-small text-ink-muted">{formatAddress(o)}</p>
          {o.note && <p className="mt-3 text-small text-ink-muted">“{o.note}”</p>}
        </PanelCard>
        <PanelCard title={t("timeline")}>
          <ol className="relative space-y-4 border-l border-border pl-5">
            {[...o.history].reverse().map((h, i) => (
              <li key={i} className="relative text-small">
                <span className={`absolute -left-[25px] top-1 size-2.5 rounded-full ${i === 0 ? "bg-primary ring-4 ring-primary-soft" : "bg-border-strong"}`} />
                <p className="font-medium text-ink">{to(`status.${h.to_status}`)}</p>
                <p className="text-caption text-ink-subtle">{formatDate(h.at, locale, true)}{h.note ? ` · ${h.note}` : ""}</p>
              </li>
            ))}
          </ol>
        </PanelCard>
      </div>

      <PanelCard>
        <ul className="divide-y divide-border">
          {o.items.map((it) => {
            const prod = it.product_id;
            return (
              <li key={it.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.image} alt="" className="size-16 rounded-sm border border-border object-cover" />
                <div className="min-w-0 flex-1 text-small">
                  <p className="line-clamp-2 text-ink">{it.product_name}</p>
                  <p className="text-caption text-ink-subtle">{it.variant_label} × {it.quantity}</p>
                </div>
                <p className="w-28 text-right text-small font-medium tabular-nums">{formatVND(it.line_total)}</p>
                {o.status === "delivered" && (
                  <div className="flex w-full justify-end gap-2 sm:w-auto">
                    {reviewed(prod) ? <span className="text-caption text-success-ink">{t("reviewed")}</span> : <Button size="sm" variant="soft" onClick={() => setReviewItem(it.id)}>{t("review")}</Button>}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 space-y-1.5 border-t border-border pt-4 text-small">
          <div className="flex justify-between"><dt className="text-ink-muted">{ta("subtotal")}</dt><dd className="tabular-nums">{formatVND(o.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-muted">{ta("shippingFee")}</dt><dd className="tabular-nums">{formatVND(o.shipping_fee)}</dd></div>
          {o.discount_amount > 0 && <div className="flex justify-between text-success-ink"><dt>{ta("discount", { code: o.coupon_code ?? "" })}</dt><dd className="tabular-nums">−{formatVND(o.discount_amount)}</dd></div>}
          <div className="flex justify-between text-body font-semibold"><dt>{ta("grandTotal")}</dt><dd className="text-danger-ink tabular-nums">{formatVND(o.total)}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-muted">{t("paymentInfo")}</dt><dd>{to(`method.${o.payment_method}`)}</dd></div>
        </dl>
        <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-border pt-4">
          {canCancel ? (
            <Button variant="danger-outline" onClick={() => setCancelOpen(true)}>{t("cancelOrder")}</Button>
          ) : ["packing", "shipping"].includes(o.status) ? (
            <p className="mr-auto text-caption text-ink-subtle">{t("cannotCancel")}</p>
          ) : null}
          {o.status === "delivered" && <Button variant="secondary" disabled><RotateCcw />{t("returnRequest")} <PhaseTag phase="V2" /></Button>}
          {["delivered", "cancelled"].includes(o.status) && (
            <Button onClick={() => { o.items.forEach((it) => demo.addToCart(it.variant_id, it.quantity)); router.push("/gio-hang"); }}><ShoppingCart />{t("buyAgain")}</Button>
          )}
        </div>
      </PanelCard>

      <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
        {cancelOpen && (
          <DialogContent title={t("cancelTitle", { code: o.code })} description={t("cancelText")} closeLabel={tc("close")}>
            <fieldset className="space-y-2">
              <legend className="mb-2 text-small font-medium">{t("cancelReason")}</legend>
              {(["changed_mind", "wrong_item", "better_price", "other"] as const).map((r) => (
                <label key={r} className="flex cursor-pointer items-center gap-3 rounded-sm border border-border p-3 text-small has-[:checked]:border-primary has-[:checked]:bg-primary-soft/40">
                  <Radio name="reason" checked={reason === r} onChange={() => setReason(r)} />{t(`cancelReasons.${r}`)}
                </label>
              ))}
            </fieldset>
            {o.payment_status === "paid" && <p className="mt-3 text-small text-warning-ink">{t("cancelRefundNote")}</p>}
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setCancelOpen(false)}>{tc("back")}</Button>
              <Button variant="danger" onClick={doCancel}>{t("cancelOrder")}</Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
      {ri && <ReviewDialog open={!!reviewItem} onOpenChange={(v) => !v && setReviewItem(null)} productName={ri.product_name} image={ri.image} onDone={() => setReviewedNow((s) => [...s, ri.product_id])} />}
    </div>
  );
}
