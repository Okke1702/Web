"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { Switch } from "@/components/ui/checkbox";
import { LangSwitch } from "@/components/common/lang-switch";
import { useTheme } from "@/components/common/theme";
import { PanelCard } from "@/components/shop/account-shell";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const t = useTranslations("account");
  const tc = useTranslations("common");
  const { dark, setDark } = useTheme();
  const [orders, setOrders] = React.useState(true);
  const [promos, setPromos] = React.useState(false);
  const row = "flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0";
  return (
    <div className="space-y-4">
      <PanelCard title={t("settings")}>
        <div className="divide-y divide-border">
          <div className={row}><span className="text-small font-medium">{t("language")}</span><React.Suspense><LangSwitch /></React.Suspense></div>
          <div className={row}>
            <span className="text-small font-medium">{t("themeLabel")}</span>
            <div className="inline-flex rounded-sm border border-border p-0.5 text-small">
              {[false, true].map((d) => (
                <button key={String(d)} onClick={() => setDark(d)} aria-pressed={dark === d} className={cn("rounded-[6px] px-3 py-1.5", dark === d ? "bg-ink text-bg" : "text-ink-muted")}>{d ? tc("dark") : tc("light")}</button>
              ))}
            </div>
          </div>
        </div>
      </PanelCard>
      <PanelCard title={t("notifySettings")}>
        <div className="divide-y divide-border">
          <div className={row}><span className="text-small">{t("notifyOrders")}</span><Switch checked={orders} onCheckedChange={setOrders} label={t("notifyOrders")} /></div>
          <div className={row}><span className="text-small">{t("notifyPromos")}</span><Switch checked={promos} onCheckedChange={setPromos} label={t("notifyPromos")} /></div>
        </div>
      </PanelCard>
      <PanelCard title={t("deleteAccount")}>
        <p className="text-small text-ink-muted">{t("deleteAccountText")}</p>
      </PanelCard>
    </div>
  );
}
