import { use } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Info } from "lucide-react";
import { storeSettings } from "@/mocks/data";
import { formatVND } from "@/lib/money";

const PAGES = ["gioi-thieu", "chinh-sach-doi-tra", "chinh-sach-van-chuyen", "chinh-sach-bao-mat", "dieu-khoan", "lien-he"] as const;
type PolicyKey = (typeof PAGES)[number];

export function generateStaticParams() {
  return PAGES.map((policy) => ({ policy }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[policy]">) {
  const { locale, policy } = await params;
  if (!PAGES.includes(policy as PolicyKey)) return {};
  const t = await getTranslations({ locale, namespace: "policy" });
  return { title: t(policy as PolicyKey) };
}

export default function PolicyPage({ params }: PageProps<"/[locale]/[policy]">) {
  const { locale, policy } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("policy");
  const tc = useTranslations("common");
  if (!PAGES.includes(policy as PolicyKey)) notFound();
  const key = policy as PolicyKey;
  return (
    <div className="container-page py-8">
      <article className="mx-auto max-w-3xl rounded-lg border border-border bg-surface p-6 md:p-10">
        <h1 className="text-h1 font-bold">{t(key)}</h1>
        <p className="mt-2 text-small text-ink-subtle">{t("updated", { date: "01/12/2026" })}</p>
        <p className="mt-4 flex gap-2 rounded-sm border border-dashed border-warning/60 bg-warning-soft/50 p-3 text-caption text-warning-ink"><Info className="mt-0.5 size-4 shrink-0" />{t("draftNote")}</p>
        <p className="mt-6 text-body leading-7 text-ink">
          {t(`body.${key}`, {
            store: tc("storeName"),
            days: storeSettings.return_days,
            amount: formatVND(storeSettings.free_ship_threshold),
            phone: storeSettings.hotline,
            email: storeSettings.email,
            address: storeSettings.address,
          })}
        </p>
      </article>
    </div>
  );
}
