"use client";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LangSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("common");
  const pathname = usePathname();
  const router = useRouter();
  const sp = useSearchParams();
  const go = (l: "vi" | "en") => {
    const q = sp.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { locale: l });
  };
  return (
    <div className={cn("inline-flex h-9 items-center rounded-sm border border-border p-0.5 text-caption font-semibold", className)} role="group" aria-label={t("language")}>
      {(["vi", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => go(l)}
          aria-pressed={locale === l}
          aria-label={l === "en" ? t("switchToEn") : t("switchToVi")}
          className={cn(
            "h-full rounded-[6px] px-2 uppercase transition-colors",
            locale === l ? "bg-ink text-bg" : "text-ink-muted hover:text-ink",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
