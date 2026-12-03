import { useTranslations } from "next-intl";
import { Banknote, QrCode, Truck, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { storeSettings } from "@/mocks/data";
import { Logo } from "@/components/common/logo";

export function SiteFooter() {
  const t = useTranslations("footer");
  const tc = useTranslations("common");
  const tp = useTranslations("policy");
  const th = useTranslations("header");
  const pages = ["chinh-sach-doi-tra", "chinh-sach-van-chuyen", "chinh-sach-bao-mat", "dieu-khoan"] as const;
  return (
    <footer className="mt-12 border-t border-border bg-surface pb-20 md:pb-0">
      <div className="container-page grid gap-8 py-10 md:grid-cols-4">
        <div className="space-y-3">
          <Logo name={tc("storeName")} />
          <p className="text-small text-ink-muted">{tc("tagline")}</p>
        </div>
        <div>
          <h3 className="mb-3 text-small font-semibold text-ink">{t("support")}</h3>
          <ul className="space-y-2 text-small text-ink-muted">
            <li><Link href="/tra-cuu-don" className="hover:text-primary">{th("trackOrder")}</Link></li>
            <li><Link href="/gioi-thieu" className="hover:text-primary">{tp("gioi-thieu")}</Link></li>
            <li><Link href="/lien-he" className="hover:text-primary">{tp("lien-he")}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-small font-semibold text-ink">{t("policies")}</h3>
          <ul className="space-y-2 text-small text-ink-muted">
            {pages.map((p) => (
              <li key={p}><Link href={`/${p}`} className="hover:text-primary">{tp(p)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-small font-semibold text-ink">{t("contact")}</h3>
          <ul className="space-y-2 text-small text-ink-muted">
            <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0" />{t("hotline", { phone: storeSettings.hotline })}</li>
            <li className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0" />{storeSettings.email}</li>
            <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" />{storeSettings.address}</li>
          </ul>
          <h3 className="mb-2 mt-5 text-small font-semibold text-ink">{t("payments")}</h3>
          <div className="flex flex-wrap gap-2 text-caption text-ink-muted">
            <span className="inline-flex items-center gap-1 rounded-sm border border-border px-2 py-1"><Banknote className="size-3.5" />{t("codLabel")}</span>
            <span className="inline-flex items-center gap-1 rounded-sm border border-border px-2 py-1"><QrCode className="size-3.5" />{t("bankLabel")}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-4 text-caption text-ink-subtle md:flex-row md:items-center md:justify-between">
          <p>{t("copyright", { year: 2026, store: tc("storeName") })}</p>
          <p className="inline-flex items-center gap-1"><Truck className="size-3.5" />GHN · GHTK · Viettel Post</p>
        </div>
      </div>
    </footer>
  );
}
