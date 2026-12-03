"use client";
import * as React from "react";
import { use } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, Printer, CheckCircle2, XCircle, Phone, Mail, MapPin, Banknote, Clock, SearchX } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { OrderStatus } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { EmptyState } from "@/components/common/states";
import { Card, PageHeader } from "@/components/admin/admin-shell";
import { OrderProgress, OrderStatusChip, PaymentChip } from "@/components/shop/order-bits";
import { formatAddress } from "@/components/shop/address-fields";
import { CARRIERS } from "@/mocks/ui-samples";

const NEXT: Partial<Record<OrderStatus, OrderStatus>> = { pending: "confirmed", confirmed: "packing", packing: "shipping", shipping: "delivered" };

export default function AdminOrderDetail({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const t = useTranslations("admin.orders");
  const to = useTranslations("order");
  const tc = useTranslations("common");
  const tv = useTranslations("validation");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const [dlg, setDlg] = React.useState<null | "paid" | "cancel">(null);
  const [reason, setReason] = React.useState("");
  const [reasonErr, setReasonErr] = React.useState("");
  const o = demo.allOrders.find((x) => x.code === code);
  const [tracking, setTracking] = React.useState(o?.tracking_code ?? "");
  const [carrier, setCarrier] = React.useState(o?.carrier_name ?? CARRIERS[0]);

  if (!o) return <div className="rounded-md border border-border bg-surface"><EmptyState icon={SearchX} title={t("notFound")} action={<Link href="/admin/don-hang" className={buttonVariants({ variant: "secondary" })}>{tc("back")}</Link>} /></div>;

  const me = demo.me?.full_name ?? "";
  const next = NEXT[o.status];
  const needPaid = o.status === "pending" && o.payment_method === "bank_transfer" && o.payment_status !== "paid";
  const advance = () => {
    if (!next) return;
    demo.patchOrder(o.code, {
      status: next,
      payment_status: next === "delivered" && o.payment_method === "cod" ? "paid" : o.payment_status,
      tracking_code: next === "shipping" ? tracking || `GHN${o.code.slice(-6)}` : o.tracking_code ?? undefined,
      history: [...o.history, { to_status: next, at: new Date().toISOString(), by: me, note: next === "shipping" ? `${carrier} · ${tracking}` : undefined }],
    });
    toast({ tone: "success", title: t("statusUpdated", { status: to(`status.${next}`) }) });
  };
  const markPaid = () => {
    demo.patchOrder(o.code, { payment_status: "paid" });
    setDlg(null);
    toast({ tone: "success", title: t("markPaidDone") });
  };
  const cancel = () => {
    if (!reason.trim()) return setReasonErr(tv("reasonRequired"));
    demo.patchOrder(o.code, { status: "cancelled", cancel_reason: reason, payment_status: o.payment_status === "paid" ? "refund_pending" : o.payment_status, history: [...o.history, { to_status: "cancelled", at: new Date().toISOString(), by: me, note: reason }] });
    setDlg(null);
    toast({ tone: "success", title: t("cancelDone") });
  };

  return (
    <div>
      <PageHeader
        back={<Link href="/admin/don-hang" className="mb-2 inline-flex items-center gap-1 text-small text-ink-muted hover:text-primary"><ArrowLeft className="size-4" />{t("title")}</Link>}
        title={t("detailTitle", { code: o.code })}
        description={`${formatDate(o.created_at, locale, true)} · ${t("createdVia")}`}
        actions={<><OrderStatusChip status={o.status} /><PaymentChip status={o.payment_status} /><Button variant="secondary" size="sm" onClick={() => toast({ tone: "success", title: t("printed", { count: 1 }) })}><Printer />{t("print")}</Button></>}
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4">
          <Card>
            <OrderProgress status={o.status} />
            {o.status !== "cancelled" && o.status !== "delivered" && o.status !== "returned" && (
              <div className="mt-6 space-y-4 border-t border-border pt-5">
                {o.status === "packing" && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label={t("carrier")} htmlFor="carrier"><Select id="carrier" value={carrier} onChange={(e) => setCarrier(e.target.value)}>{CARRIERS.map((c) => <option key={c}>{c}</option>)}</Select></Field>
                    <Field label={t("tracking")} htmlFor="tracking"><Input id="tracking" value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder={t("trackingPlaceholder")} /></Field>
                  </div>
                )}
                {needPaid && <p className="flex items-center gap-2 rounded-sm bg-warning-soft px-3 py-2 text-small text-warning-ink"><Clock className="size-4 shrink-0" />{t("needPaid")}</p>}
                <div className="flex flex-wrap gap-2">
                  {needPaid && <Button onClick={() => setDlg("paid")}><Banknote />{t("markPaid")}</Button>}
                  {next && <Button onClick={advance} disabled={needPaid} variant={needPaid ? "secondary" : "primary"}><CheckCircle2 />{t("nextStep", { status: to(`status.${next}`) })}</Button>}
                  {["pending", "confirmed", "packing"].includes(o.status) && <Button variant="danger-outline" onClick={() => { setReason(""); setReasonErr(""); setDlg("cancel"); }}><XCircle />{t("cancel")}</Button>}
                </div>
              </div>
            )}
            {o.payment_status === "refund_pending" && (
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                <Button onClick={() => { demo.patchOrder(o.code, { payment_status: "refunded" }); toast({ tone: "success", title: to("payment.refunded") }); }}><Banknote />{t("markRefunded")}</Button>
              </div>
            )}
            {o.cancel_reason && <p className="mt-4 text-small text-ink-muted">{t("cancelReason")}: {o.cancel_reason}</p>}
          </Card>

          <Card title={`${t("items")} (${o.items.length})`} padded={false}>
            <ul className="divide-y divide-border">
              {o.items.map((it) => (
                <li key={it.id} className="flex items-center gap-3 px-5 py-3 text-small">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image} alt="" className="size-12 rounded-sm border border-border object-cover" />
                  <span className="min-w-0 flex-1"><span className="line-clamp-1">{it.product_name}</span><span className="text-caption text-ink-subtle">{it.variant_label || "—"} · {it.sku}</span></span>
                  <span className="text-ink-muted tabular-nums">{formatVND(it.unit_price)} × {it.quantity}</span>
                  <span className="w-28 text-right font-medium tabular-nums">{formatVND(it.line_total)}</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-1.5 border-t border-border px-5 py-4 text-small">
              <div className="flex justify-between"><dt className="text-ink-muted">{t("subtotal")}</dt><dd className="tabular-nums">{formatVND(o.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-muted">{t("shippingFee")}</dt><dd className="tabular-nums">{formatVND(o.shipping_fee)}</dd></div>
              {o.discount_amount > 0 && <div className="flex justify-between text-success-ink"><dt>{t("discount", { code: o.coupon_code ?? "" })}</dt><dd className="tabular-nums">−{formatVND(o.discount_amount)}</dd></div>}
              <div className="flex justify-between border-t border-border pt-2 text-body font-semibold"><dt>{t("grandTotal")}</dt><dd className="tabular-nums">{formatVND(o.total)}</dd></div>
            </dl>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title={t("customerInfo")}>
            <p className="font-medium">{o.customer_name} {!o.user_id && <span className="text-caption font-normal text-ink-subtle">({t("guest")})</span>}</p>
            <ul className="mt-2 space-y-1.5 text-small text-ink-muted">
              <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0" />{o.phone}</li>
              {o.email && <li className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0" />{o.email}</li>}
              <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" />{formatAddress(o)}</li>
            </ul>
            {o.user_id && <Link href={`/admin/khach-hang/${o.user_id}`} className="mt-3 inline-block text-small font-medium text-primary hover:underline">{tc("viewDetail")}</Link>}
          </Card>
          <Card title={t("paymentInfo")}>
            <p className="text-small">{to(`method.${o.payment_method}`)} · <PaymentChip status={o.payment_status} /></p>
            {o.payment_deadline && o.payment_status === "unpaid" && <p className="mt-2 text-small text-ink-muted">{t("deadline", { date: formatDate(o.payment_deadline, locale, true) })}</p>}
            {o.tracking_code && <p className="mt-2 text-small text-ink-muted">{t("tracking")}: <span className="font-mono text-ink">{o.tracking_code}</span> ({o.carrier_name})</p>}
          </Card>
          <Card title={t("note")}>
            <p className="text-small text-ink-muted">{o.note || t("noNote")}</p>
          </Card>
          <Card title={t("history")}>
            <ol className="relative space-y-4 border-l border-border pl-5">
              {[...o.history].reverse().map((h, i) => (
                <li key={i} className="relative text-small">
                  <span className={`absolute -left-[25px] top-1 size-2.5 rounded-full ${i === 0 ? "bg-primary ring-4 ring-primary-soft" : "bg-border-strong"}`} />
                  <p className="font-medium">{to(`status.${h.to_status}`)}</p>
                  <p className="text-caption text-ink-subtle">{formatDate(h.at, locale, true)} · {t("by", { name: h.by })}</p>
                  {h.note && <p className="text-caption text-ink-muted">{h.note}</p>}
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>

      <Dialog open={!!dlg} onOpenChange={(v) => !v && setDlg(null)}>
        {dlg === "paid" && (
          <DialogContent title={t("markPaid")} description={t("markPaidConfirm", { amount: formatVND(o.total), code: o.code })} closeLabel={tc("close")} size="sm">
            <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setDlg(null)}>{tc("cancel")}</Button><Button onClick={markPaid}>{tc("confirm")}</Button></div>
          </DialogContent>
        )}
        {dlg === "cancel" && (
          <DialogContent title={t("cancelTitle", { code: o.code })} description={t("cancelText")} closeLabel={tc("close")}>
            <Field label={t("cancelReason")} htmlFor="cr" error={reasonErr} required>
              <Textarea id="cr" value={reason} onChange={(e) => { setReason(e.target.value); setReasonErr(""); }} aria-invalid={!!reasonErr} />
            </Field>
            <div className="mt-5 flex justify-end gap-2"><Button variant="secondary" onClick={() => setDlg(null)}>{tc("back")}</Button><Button variant="danger" onClick={cancel}>{t("cancel")}</Button></div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
