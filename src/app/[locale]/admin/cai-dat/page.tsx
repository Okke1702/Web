"use client";
import { useTranslations } from "next-intl";
import { ExternalLink, Scale } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { storeSettings } from "@/mocks/data";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { AdminOnly, Card, PageHeader } from "@/components/admin/admin-shell";
import { Logo } from "@/components/common/logo";

export default function SettingsAdmin() {
  const t = useTranslations("admin.settings");
  const tc = useTranslations("common");
  const tp = useTranslations("policy");
  const toast = useToast();
  const s = storeSettings;
  const pages = ["gioi-thieu", "chinh-sach-doi-tra", "chinh-sach-van-chuyen", "chinh-sach-bao-mat", "dieu-khoan", "lien-he"] as const;
  return (
    <AdminOnly>
      <PageHeader title={t("title")} actions={<Button onClick={() => toast({ tone: "success", title: t("saved") })}>{tc("saveChanges")}</Button>} />
      <div className="grid gap-4 xl:grid-cols-2">
        <Card title={t("store")}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("storeName")} htmlFor="st-n"><Input id="st-n" defaultValue={tc("storeName")} /></Field>
            <Field label={t("hotline")} htmlFor="st-h"><Input id="st-h" defaultValue={s.hotline} /></Field>
            <Field label={t("email")} htmlFor="st-e"><Input id="st-e" defaultValue={s.email} /></Field>
            <div><p className="mb-1.5 text-small font-medium">{t("logo")}</p><Logo name={tc("storeName")} /></div>
            <Field label={t("address")} htmlFor="st-a" className="sm:col-span-2"><Input id="st-a" defaultValue={s.address} /></Field>
          </div>
        </Card>
        <Card title={t("bank")}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("bankName")} htmlFor="b-n"><Input id="b-n" defaultValue={s.bank_name} /></Field>
            <Field label={t("bankAccount")} htmlFor="b-a"><Input id="b-a" defaultValue={s.bank_account} className="font-mono" /></Field>
            <Field label={t("bankHolder")} htmlFor="b-h" className="sm:col-span-2"><Input id="b-h" defaultValue={s.bank_holder} className="uppercase" /></Field>
          </div>
        </Card>
        <Card title={t("rules")}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("paymentHours")} htmlFor="r-p"><Input id="r-p" inputMode="numeric" defaultValue={s.payment_hours} /></Field>
            <Field label={t("returnDays")} htmlFor="r-r"><Input id="r-r" inputMode="numeric" defaultValue={s.return_days} /></Field>
            <Field label={t("lowStock")} htmlFor="r-l"><Input id="r-l" inputMode="numeric" defaultValue={s.low_stock_default} /></Field>
            <Field label={t("aiLimit")} htmlFor="r-a"><Input id="r-a" inputMode="numeric" defaultValue={s.ai_daily_limit} /></Field>
          </div>
        </Card>
        <Card title={t("policies")} padded={false}>
          <ul className="divide-y divide-border">
            {pages.map((p) => (
              <li key={p} className="flex items-center justify-between px-5 py-3 text-small">
                {tp(p)}
                <span className="flex gap-1"><Link href={`/${p}`} target="_blank" className="inline-flex items-center gap-1 rounded-sm px-2 py-1 text-primary hover:bg-primary-soft"><ExternalLink className="size-3.5" />{tc("viewDetail")}</Link><Button size="sm" variant="ghost">{tc("edit")}</Button></span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title={t("legal")} className="xl:col-span-2">
          <p className="flex gap-2 text-small text-ink-muted"><Scale className="mt-0.5 size-4 shrink-0" />{t("legalText")}</p>
        </Card>
      </div>
    </AdminOnly>
  );
}
