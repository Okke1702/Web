"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Plus, Pencil, Truck, CheckCircle2 } from "lucide-react";
import { provinces, shippingZones, storeSettings } from "@/mocks/data";
import { tx } from "@/features/catalog";
import { formatVND } from "@/lib/money";
import { Button } from "@/components/ui/button";
import { PhaseTag } from "@/components/ui/badge";
import { Field, Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { AdminOnly, Card, PageHeader } from "@/components/admin/admin-shell";

export default function ShippingAdmin() {
  const t = useTranslations("admin.shipping");
  const tc = useTranslations("common");
  const locale = useLocale();
  const toast = useToast();
  const [threshold, setThreshold] = React.useState(String(storeSettings.free_ship_threshold));
  return (
    <AdminOnly>
      <PageHeader title={t("title")} actions={<Button onClick={() => toast({ tone: "success", title: t("saved") })}>{tc("saveChanges")}</Button>} />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Card title={t("zones")} action={<Button size="sm" variant="secondary"><Plus />{t("addZone")}</Button>} padded={false}>
          <ul className="divide-y divide-border">
            {shippingZones.map((z) => (
              <li key={z.id} className="flex flex-wrap items-start gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{tx(z, "name", locale)}</p>
                  <p className="mt-1 text-caption text-ink-subtle">{t("provincesCount", { count: z.province_codes.length })}: {z.province_codes.map((c) => provinces.find((p) => p.code === c)?.name).join(", ")}</p>
                </div>
                <label className="flex items-center gap-2 text-small"><span className="sr-only">{t("fee")}</span><Input defaultValue={z.fee} inputMode="numeric" className="h-9 w-28 text-right tabular-nums" aria-label={`${t("fee")} ${tx(z, "name", locale)}`} /> ₫</label>
                <Button variant="ghost" size="icon-sm" aria-label={t("editZone")}><Pencil /></Button>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 border-t border-border px-5 py-3 text-caption text-success-ink"><CheckCircle2 className="size-4" />{t("unassigned")}</p>
        </Card>
        <div className="space-y-4">
          <Card title={t("freeThreshold")}>
            <Field label={t("freeThreshold")} htmlFor="thr" hint={formatVND(+threshold || 0)}><Input id="thr" inputMode="numeric" value={threshold} onChange={(e) => setThreshold(e.target.value.replace(/\D/g, ""))} className="tabular-nums" /></Field>
          </Card>
          <Card title={<span className="inline-flex items-center gap-2">{t("carriers")} <PhaseTag phase="V3" /></span>}>
            <p className="flex gap-2 text-small text-ink-muted"><Truck className="mt-0.5 size-4 shrink-0" />{t("carriersText")}</p>
          </Card>
        </div>
      </div>
    </AdminOnly>
  );
}
