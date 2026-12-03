"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { PackageSearch, AlertCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useDemo } from "@/features/demo-store";
import type { Order } from "@/mocks/types";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { OrderProgress, OrderStatusChip, PaymentChip } from "./order-bits";
import { formatAddress } from "./address-fields";

export function LookupForm() {
  const t = useTranslations("lookup");
  const tv = useTranslations("validation");
  const tm = useTranslations("order.method");
  const to = useTranslations("order");
  const ts = useTranslations("success");
  const locale = useLocale();
  const sp = useSearchParams();
  const demo = useDemo();
  const [code, setCode] = React.useState(sp.get("code") ?? "");
  const [phone, setPhone] = React.useState(sp.get("phone") ?? "");
  const [errs, setErrs] = React.useState<{ code?: string; phone?: string }>({});
  const [result, setResult] = React.useState<Order | null | "none">(null);
  const sample = demo.allOrders.find((o) => !o.user_id)!;

  const find = (c = code, p = phone) => {
    const e: typeof errs = {};
    if (!c.trim()) e.code = tv("required", { field: t("code").toLowerCase() });
    if (!/^0\d{9}$/.test(p.replace(/\s/g, ""))) e.phone = tv("phone");
    setErrs(e);
    if (Object.keys(e).length) return;
    const o = demo.allOrders.find((x) => x.code === c.trim().toUpperCase() && x.phone === p.replace(/\s/g, ""));
    setResult(o ?? "none");
  };

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- tự tra cứu khi mở từ link có sẵn mã đơn
    if (demo.ready && sp.get("code") && sp.get("phone")) find(sp.get("code")!, sp.get("phone")!);
  }, [demo.ready]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="container-page py-8">
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="rounded-lg border border-border bg-surface p-6">
          <div className="mb-5 flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"><PackageSearch className="size-6" /></span>
            <div>
              <h1 className="text-h2 font-bold">{t("title")}</h1>
              <p className="mt-1 text-small text-ink-muted">{t("text")}</p>
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); find(); }} className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-start">
            <Field label={t("code")} htmlFor="lk-code" error={errs.code}>
              <Input id="lk-code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder={t("codePlaceholder")} aria-invalid={!!errs.code} className="uppercase placeholder:normal-case" />
            </Field>
            <Field label={t("phone")} htmlFor="lk-phone" error={errs.phone}>
              <Input id="lk-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" aria-invalid={!!errs.phone} />
            </Field>
            <Button type="submit" className="sm:mt-[26px]">{t("submit")}</Button>
          </form>
          {sample && (
            <button type="button" onClick={() => { setCode(sample.code); setPhone(sample.phone); find(sample.code, sample.phone); }} className="mt-3 text-caption text-ink-subtle underline-offset-4 hover:text-primary hover:underline">
              {t("tryDemo", { code: sample.code, phone: sample.phone })}
            </button>
          )}
          <p className="mt-4 border-t border-border pt-4 text-small text-ink-muted"><Link href="/dang-nhap" className="font-medium text-primary hover:underline">{t("hasAccount")}</Link></p>
        </div>

        {result === "none" && (
          <div role="alert" className="flex items-center gap-2 rounded-md border border-danger/30 bg-danger-soft p-4 text-small text-danger-ink"><AlertCircle className="size-5 shrink-0" />{t("notFound")}</div>
        )}
        {result && result !== "none" && (
          <div className="animate-fade-up space-y-4 rounded-lg border border-border bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-body font-semibold">{result.code}</p>
              <div className="flex gap-2"><OrderStatusChip status={result.status} /><PaymentChip status={result.payment_status} /></div>
            </div>
            <OrderProgress status={result.status} />
            <dl className="grid gap-2 text-small sm:grid-cols-2">
              <div><dt className="text-ink-subtle">{to("date")}</dt><dd>{formatDate(result.created_at, locale, true)}</dd></div>
              <div><dt className="text-ink-subtle">{to("total")}</dt><dd className="font-semibold">{formatVND(result.total)} · {tm(result.payment_method)}</dd></div>
              <div className="sm:col-span-2"><dt className="text-ink-subtle">{ts("deliverTo")}</dt><dd>{result.customer_name} · {formatAddress(result)}</dd></div>
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
