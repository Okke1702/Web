"use client";
import { useTranslations } from "next-intl";
import { ServerCrash } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/common/states";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("errorPage");
  return (
    <div className="flex min-h-[70dvh] items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-lg border border-border bg-surface">
        <p className="pt-10 text-center text-[64px] font-bold leading-none text-danger/20">500</p>
        <EmptyState tone="danger" icon={ServerCrash} title={t("title")} text={t("text")} className="pt-4" action={<><Button onClick={reset}>{t("retry")}</Button><Link href="/" className={buttonVariants({ variant: "secondary" })}>{t("home")}</Link></>} />
      </div>
    </div>
  );
}
