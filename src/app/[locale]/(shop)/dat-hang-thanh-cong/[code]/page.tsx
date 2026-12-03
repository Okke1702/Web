"use client";
import { use } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Clock, SearchX, QrCode } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { storeSettings } from "@/mocks/data";
import { useDemo } from "@/features/demo-store";
import { formatVND } from "@/lib/money";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/states";
import { Countdown } from "@/components/shop/countdown";
import { DemoQR } from "@/components/shop/vietqr";
import { CopyButton } from "@/components/shop/copy-button";
import { formatAddress } from "@/components/shop/address-fields";

export default function SuccessPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const t = useTranslations("success");
  const tm = useTranslations("order.method");
  const demo = useDemo();
  if (!demo.ready) return <div className="container-page py-10"><Skeleton className="mx-auto h-96 max-w-2xl" /></div>;
  const o = demo.allOrders.find((x) => x.code === code);
  if (!o) {
    return (
      <div className="container-page py-10">
        <div className="rounded-lg border border-border bg-surface"><EmptyState icon={SearchX} title={t("notFound")} action={<Link href="/" className={buttonVariants()}>{t("continue")}</Link>} /></div>
      </div>
    );
  }
  const bank = o.payment_method === "bank_transfer";
  const rows: [string, string, boolean?][] = [
    [t("bank"), storeSettings.bank_name],
    [t("account"), storeSettings.bank_account, true],
    [t("holder"), storeSettings.bank_holder],
    [t("amount"), formatVND(o.total), true],
    [t("content"), o.code, true],
  ];
  return (
    <div className="container-page py-8">
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="rounded-lg border border-border bg-surface p-6 text-center md:p-8">
          <span className={bank ? "mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary" : "mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-success-soft text-success"}>
            {bank ? <QrCode className="size-8" /> : <CheckCircle2 className="size-8" />}
          </span>
          <h1 className="text-h2 font-bold">{bank ? t("titleBank") : t("titleCod")}</h1>
          <p className="mx-auto mt-2 max-w-lg text-small text-ink-muted">{bank ? t("textBank", { hours: storeSettings.payment_hours }) : t("textCod", { amount: formatVND(o.total) })}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-sm bg-surface-sunken px-3 py-1.5 text-small">{t("orderCode")}: <span className="font-mono font-semibold">{o.code}</span><CopyButton value={o.code} /></p>

          {bank && o.payment_status === "unpaid" && (
            <div className="mt-6 grid items-center gap-6 rounded-md border border-border p-4 text-left sm:grid-cols-[auto_minmax(0,1fr)]">
              <div className="mx-auto text-center">
                <div className="rounded-md border border-border bg-white p-2"><DemoQR payload={`DEMO|${storeSettings.bank_bin}|${storeSettings.bank_account}|${o.total}|${o.code}`} alt={t("qrAlt", { code: o.code })} size={196} /></div>
                <p className="mt-2 text-[11px] text-warning-ink">{t("qrDemo")}</p>
              </div>
              <div>
                <dl className="divide-y divide-border text-small">
                  {rows.map(([k, v, copy]) => (
                    <div key={k} className="flex items-center justify-between gap-2 py-2">
                      <dt className="text-ink-muted">{k}</dt>
                      <dd className="flex items-center gap-1 text-right font-medium text-ink">{v}{copy && <CopyButton value={v.replace(/[^\dA-Z]/gi, "")} label={k} />}</dd>
                    </div>
                  ))}
                </dl>
                {o.payment_deadline && (
                  <p className="mt-3 flex flex-wrap items-center gap-2 text-small text-ink-muted"><Clock className="size-4" />{t("countdown")}: <Countdown until={o.payment_deadline} tone="danger" /></p>
                )}
              </div>
              <p className="text-caption text-ink-subtle sm:col-span-2">{t("afterPay")}</p>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-border bg-surface p-5">
          <h2 className="mb-3 text-h4 font-semibold">{t("summary")}</h2>
          <ul className="space-y-3">
            {o.items.map((it) => (
              <li key={it.id} className="flex gap-3 text-small">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.image} alt="" className="size-12 rounded-sm border border-border object-cover" />
                <span className="min-w-0 flex-1"><span className="line-clamp-1">{it.product_name}</span><span className="text-caption text-ink-subtle">{it.variant_label} × {it.quantity}</span></span>
                <span className="tabular-nums">{formatVND(it.line_total)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1.5 border-t border-border pt-4 text-small">
            <div className="flex justify-between gap-4"><dt className="text-ink-muted">{t("deliverTo")}</dt><dd className="text-right">{o.customer_name} · {o.phone}<br /><span className="text-ink-muted">{formatAddress(o)}</span></dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">{t("paymentMethod")}</dt><dd>{tm(o.payment_method)}</dd></div>
            <div className="flex justify-between text-body font-semibold"><dt>{t("amount")}</dt><dd className="text-danger-ink tabular-nums">{formatVND(o.total)}</dd></div>
          </dl>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={o.user_id ? `/tai-khoan/don-hang/${o.code}` : `/tra-cuu-don?code=${o.code}&phone=${o.phone}`} className={buttonVariants({ size: "lg", className: "flex-1" })}>{t("trackOrder")}</Link>
          <Link href="/" className={buttonVariants({ size: "lg", variant: "secondary", className: "flex-1" })}>{t("continue")}</Link>
        </div>
      </div>
    </div>
  );
}
