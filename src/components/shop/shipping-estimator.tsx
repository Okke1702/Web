"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";
import { provinces, addresses } from "@/mocks/data";
import { shippingFeeFor } from "@/features/pricing";
import { useDemo } from "@/features/demo-store";
import { formatVND } from "@/lib/money";

export function ShippingEstimator() {
  const t = useTranslations("detail");
  const demo = useDemo();
  const def = addresses.find((a) => a.user_id === demo.customerId && a.is_default);
  const [code, setCode] = React.useState(def?.province_code ?? "P05");
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đổi theo khách đang xem thử
    if (def && demo.role === "customer") setCode(def.province_code);
  }, [def, demo.role]);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <MapPin className="size-4 text-primary" />
      <label htmlFor="ship-to" className="text-ink-muted">{t("shipTo")}</label>
      <select id="ship-to" value={code} onChange={(e) => setCode(e.target.value)} className="h-8 rounded-sm border border-border bg-surface px-2 text-small font-medium text-ink focus:border-primary focus:outline-none">
        {provinces.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
      </select>
      <span className="text-ink">{t("shipFee", { fee: formatVND(shippingFeeFor(code)) })}</span>
    </div>
  );
}
