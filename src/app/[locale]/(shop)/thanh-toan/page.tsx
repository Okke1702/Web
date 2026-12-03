"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { Lock, Banknote, QrCode, CreditCard, Wallet, Truck, ShoppingCart, Pencil, User } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { addresses, storeSettings, customers } from "@/mocks/data";
import type { Order, PaymentMethod } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { useCartLines } from "@/features/use-cart";
import { computeQuote } from "@/features/pricing";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea, Field } from "@/components/ui/input";
import { Radio } from "@/components/ui/checkbox";
import { PhaseTag } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { CouponBox } from "@/components/shop/coupon-box";
import { EmptyState } from "@/components/common/states";
import { AddressFields, validateAddress, formatAddress, type AddressValue, type AddressErrors } from "@/components/shop/address-fields";

/** Mã đơn tạm thời phía trình duyệt. Ở bản thật, máy chủ (database) sẽ cấp mã đơn. */
function newOrderCode() {
  const now = new Date();
  const code = `DH${now.toISOString().slice(2, 10).replace(/-/g, "")}${String(Math.floor(Math.random() * 900) + 100)}`;
  return { now, code };
}

function Step({ n, title, children, aside }: { n: number; title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="rounded-md border border-border bg-surface p-5" aria-labelledby={`step-${n}`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id={`step-${n}`} className="flex items-center gap-3 text-h4 font-semibold">
          <span className="flex size-7 items-center justify-center rounded-full bg-primary text-small font-bold text-on-primary">{n}</span>
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

export default function CheckoutPage() {
  const t = useTranslations("checkout");
  const tc = useTranslations("cart");
  const tv = useTranslations("validation");
  const th = useTranslations("header");
  const ta = useTranslations("account");
  const demo = useDemo();
  const router = useRouter();
  const toast = useToast();
  const { selected, subtotal, count, ready } = useCartLines();

  const saved = demo.role === "customer" ? addresses.filter((a) => a.user_id === demo.customerId) : [];
  const me = demo.role === "customer" ? customers.find((c) => c.id === demo.customerId) : null;
  const [addrId, setAddrId] = React.useState<string>("new");
  const [addr, setAddr] = React.useState<AddressValue>({ recipient_name: "", phone: "", email: "", province_code: "", ward_code: "", street: "" });
  const [errors, setErrors] = React.useState<AddressErrors>({});
  const [method, setMethod] = React.useState<PaymentMethod>("cod");
  const [note, setNote] = React.useState("");
  const [coupon, setCoupon] = React.useState<string | null>(null);
  const [placing, setPlacing] = React.useState(false);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc mã giảm giá đã nhập ở bước trước (chỉ có trên trình duyệt)
    try { const c = sessionStorage.getItem("coupon"); if (c) setCoupon(c); } catch {}
  }, []);
  React.useEffect(() => {
    const def = saved.find((a) => a.is_default);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- chọn sẵn địa chỉ mặc định khi đổi khách xem thử
    setAddrId(def ? def.id : "new");
  }, [demo.customerId, demo.role]); // eslint-disable-line react-hooks/exhaustive-deps

  const chosen = saved.find((a) => a.id === addrId);
  const province = chosen?.province_code ?? addr.province_code;
  const q = computeQuote(subtotal, province || null, coupon);

  if (!ready) return <div className="container-page py-6"><Skeleton className="h-[480px]" /></div>;
  if (!selected.length) {
    return (
      <div className="container-page py-10">
        <div className="rounded-lg border border-border bg-surface">
          <EmptyState icon={ShoppingCart} title={t("emptyTitle")} text={t("emptyText")} action={<Link href="/gio-hang" className={buttonVariants()}>{t("backToCart")}</Link>} />
        </div>
      </div>
    );
  }

  const labels = { name: t("fullName"), phone: t("phone"), province: t("province"), ward: t("ward"), street: t("street") };

  const place = () => {
    if (!chosen) {
      const e = validateAddress(addr, tv, labels, true);
      setErrors(e);
      if (Object.keys(e).length) {
        toast({ tone: "error", title: t("fixErrors") });
        document.getElementById(`co-${Object.keys(e)[0] === "recipient_name" ? "name" : Object.keys(e)[0] === "province_code" ? "prov" : Object.keys(e)[0] === "ward_code" ? "ward" : Object.keys(e)[0]}`)?.focus();
        return;
      }
    }
    setPlacing(true);
    const { now, code } = newOrderCode();
    const a = chosen ?? { ...addr, id: "", user_id: "", is_default: false };
    const order: Order = {
      id: `ord-new-${code}`,
      code,
      user_id: demo.role === "customer" ? demo.customerId : null,
      customer_name: a.recipient_name,
      phone: a.phone,
      email: chosen ? me?.email ?? "" : addr.email ?? "",
      province_code: a.province_code,
      ward_code: a.ward_code,
      street: a.street,
      items: selected.map((l, i) => ({ id: `${code}-${i}`, variant_id: l.variantId, product_id: l.product.id, product_name: l.product.name_vi, variant_label: l.label, sku: l.variant.sku, image: l.product.images[0], unit_price: l.price.price, quantity: l.qty, line_total: l.lineTotal })),
      subtotal: q.subtotal,
      discount_amount: q.discount + (q.coupon?.type === "free_shipping" ? q.shippingBeforeDiscount : 0),
      shipping_fee: q.shippingBeforeDiscount,
      total: q.total,
      coupon_code: q.coupon?.code ?? null,
      payment_method: method,
      payment_status: "unpaid",
      status: "pending",
      payment_deadline: method === "bank_transfer" ? new Date(now.getTime() + storeSettings.payment_hours * 3600000).toISOString() : null,
      tracking_code: null,
      carrier_name: null,
      note,
      cancel_reason: null,
      history: [{ to_status: "pending", at: now.toISOString(), by: a.recipient_name }],
      created_at: now.toISOString(),
    };
    setTimeout(() => {
      demo.placeOrder(order);
      demo.clearSelected();
      try { sessionStorage.removeItem("coupon"); } catch {}
      router.push(`/dat-hang-thanh-cong/${code}`);
    }, 700);
  };

  return (
    <div className="container-page py-6">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-h2 font-bold">{t("title")}</h1>
        <span className="inline-flex items-center gap-1.5 text-small text-success-ink"><Lock className="size-4" />{t("secure")}</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-4">
          {demo.role === "guest" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-primary/20 bg-primary-soft/60 px-4 py-3 text-small">
              <span className="inline-flex items-center gap-2 text-primary-ink"><User className="size-4" />{t("loginHint")}</span>
              <Link href="/dang-nhap" className="font-semibold text-primary hover:underline">{th("login")}</Link>
            </div>
          )}

          <Step n={1} title={t("step1")}>
            {chosen ? (
              <p className="text-small text-ink"><span className="font-medium">{chosen.recipient_name}</span> · {chosen.phone}{me ? ` · ${me.email}` : ""}</p>
            ) : (
              <>
                {demo.role === "guest" && <p className="-mt-2 mb-4 text-small text-ink-muted">{t("guestNote")}</p>}
                <AddressFields idPrefix="co" value={addr} onChange={setAddr} errors={errors} withEmail showContact showAddress={false} />
              </>
            )}
          </Step>

          <Step n={2} title={t("step2")}>
            {saved.length > 0 && (
              <fieldset className="mb-4 space-y-2">
                <legend className="mb-2 text-small font-medium text-ink-muted">{t("savedAddresses")}</legend>
                {saved.map((a) => (
                  <label key={a.id} className={cn("flex cursor-pointer gap-3 rounded-sm border p-3 text-small", addrId === a.id ? "border-primary bg-primary-soft/40" : "border-border hover:border-border-strong")}>
                    <Radio name="addr" checked={addrId === a.id} onChange={() => setAddrId(a.id)} className="mt-0.5" />
                    <span>
                      <span className="font-medium text-ink">{a.recipient_name}</span> · {a.phone}
                      {a.is_default && <span className="ml-2 rounded-[4px] border border-primary/30 px-1.5 text-caption text-primary">{ta("defaultAddress")}</span>}
                      <span className="mt-0.5 block text-ink-muted">{formatAddress(a)}</span>
                    </span>
                  </label>
                ))}
                <label className={cn("flex cursor-pointer gap-3 rounded-sm border p-3 text-small", addrId === "new" ? "border-primary bg-primary-soft/40" : "border-border")}>
                  <Radio name="addr" checked={addrId === "new"} onChange={() => setAddrId("new")} />
                  {t("newAddress")}
                </label>
              </fieldset>
            )}
            {!chosen && <AddressFields idPrefix="co" value={addr} onChange={setAddr} errors={errors} showContact={false} />}
          </Step>

          <Step n={3} title={t("step3")}>
            <label className="flex items-center gap-3 rounded-sm border border-primary bg-primary-soft/40 p-3 text-small">
              <Radio checked readOnly name="ship" />
              <Truck className="size-5 text-primary" />
              <span className="flex-1"><span className="font-medium text-ink">{t("standard")}</span><span className="block text-ink-muted">{t("standardEta")}</span></span>
              <span className="font-semibold tabular-nums">{province ? (q.shippingBeforeDiscount === 0 ? formatVND(0) : formatVND(q.shippingBeforeDiscount)) : <span className="font-normal text-ink-subtle">{t("chooseProvinceFirst")}</span>}</span>
            </label>
            <div className="mt-2 flex items-center gap-3 rounded-sm border border-dashed border-border p-3 text-small text-ink-subtle">
              <Radio disabled name="ship" />
              <span className="flex-1">{t("otherCarriers")}</span>
              <PhaseTag phase="V3" />
            </div>
          </Step>

          <Step n={4} title={t("step4")}>
            <div className="space-y-2" role="radiogroup" aria-label={t("step4")}>
              {([
                { id: "cod", icon: Banknote, title: t("cod"), desc: t("codDesc") },
                { id: "bank_transfer", icon: QrCode, title: t("bank"), desc: t("bankDesc", { hours: storeSettings.payment_hours }) },
              ] as const).map((m) => (
                <label key={m.id} className={cn("flex cursor-pointer items-start gap-3 rounded-sm border p-3 text-small", method === m.id ? "border-primary bg-primary-soft/40" : "border-border hover:border-border-strong")}>
                  <Radio name="pay" checked={method === m.id} onChange={() => setMethod(m.id)} className="mt-0.5" />
                  <m.icon className="mt-0.5 size-5 text-primary" />
                  <span><span className="font-medium text-ink">{m.title}</span><span className="block text-ink-muted">{m.desc}</span></span>
                </label>
              ))}
              {[{ icon: CreditCard, title: t("vnpay") }, { icon: Wallet, title: t("momo") }].map((m) => (
                <div key={m.title} className="flex items-center gap-3 rounded-sm border border-dashed border-border p-3 text-small text-ink-subtle" aria-disabled>
                  <Radio disabled name="pay" />
                  <m.icon className="size-5" />
                  <span className="flex-1">{m.title}</span>
                  <PhaseTag phase="V3" />
                </div>
              ))}
            </div>
          </Step>

          <Step n={5} title={t("step5")}>
            <Field label={t("note")} htmlFor="note" hint={`${note.length}/500`}>
              <Textarea id="note" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} placeholder={t("notePlaceholder")} className="min-h-20" />
            </Field>
          </Step>
        </div>

        <aside className="lg:sticky lg:top-[100px] lg:self-start">
          <div className="space-y-4 rounded-md border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-h4 font-semibold">{t("orderItems", { count })}</h2>
              <Link href="/gio-hang" className="inline-flex items-center gap-1 text-small text-primary hover:underline"><Pencil className="size-3.5" />{t("editCart")}</Link>
            </div>
            <ul className="max-h-64 space-y-3 overflow-y-auto">
              {selected.map((l) => (
                <li key={l.variantId} className="flex gap-3 text-small">
                  <span className="relative shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.product.images[0]} alt="" className="size-14 rounded-sm border border-border object-cover" />
                    <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-ink-muted text-[11px] font-semibold text-white">{l.qty}</span>
                  </span>
                  <span className="min-w-0 flex-1"><span className="line-clamp-2 text-ink">{l.name}</span>{l.label && <span className="text-caption text-ink-subtle">{l.label}</span>}</span>
                  <span className="tabular-nums">{formatVND(l.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <CouponBox subtotal={subtotal} code={q.coupon?.code ?? null} onChange={setCoupon} />
            <dl className="space-y-2 border-t border-border pt-4 text-small">
              <div className="flex justify-between"><dt className="text-ink-muted">{tc("subtotal", { count })}</dt><dd className="tabular-nums">{formatVND(q.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-muted">{tc("shipping")}</dt><dd className="tabular-nums">{province ? (q.shippingFee < q.shippingBeforeDiscount ? <><span className="mr-1 text-ink-subtle line-through">{formatVND(q.shippingBeforeDiscount)}</span>{formatVND(0)}</> : formatVND(q.shippingFee)) : "—"}</dd></div>
              {q.discount > 0 && <div className="flex justify-between text-success-ink"><dt>{tc("discount")}</dt><dd className="tabular-nums">−{formatVND(q.discount)}</dd></div>}
            </dl>
            <div className="flex items-baseline justify-between border-t border-border pt-4">
              <span className="font-medium">{tc("total")}</span>
              <span className="text-h2 font-bold text-danger-ink tabular-nums">{formatVND(q.total)}</span>
            </div>
            <Button size="lg" className="hidden w-full lg:flex" onClick={place} disabled={placing}>{placing ? t("placing") : t("placeOrder")}</Button>
            <p className="text-caption text-ink-subtle">{t("agree")}</p>
          </div>
        </aside>
      </div>

      {/* Thanh đặt hàng dính đáy trên điện thoại */}
      <div className="pb-safe fixed inset-x-0 bottom-16 z-30 flex items-center gap-3 border-t border-border bg-surface px-4 py-3 shadow-pop lg:hidden">
        <div className="flex-1">
          <p className="text-caption text-ink-muted">{tc("total")}</p>
          <p className="text-h4 font-bold text-danger-ink tabular-nums">{formatVND(q.total)}</p>
        </div>
        <Button size="lg" onClick={place} disabled={placing}>{placing ? t("placing") : t("placeOrder")}</Button>
      </div>
    </div>
  );
}
