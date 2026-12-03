import { useTranslations } from "next-intl";
import { Compass } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/common/states";
import { Logo } from "@/components/common/logo";

export default function NotFound() {
  const t = useTranslations("notFound");
  const tc = useTranslations("common");
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-surface-muted px-4">
      <Logo name={tc("storeName")} className="mb-8" />
      <div className="w-full max-w-lg rounded-lg border border-border bg-surface">
        <p className="pt-10 text-center text-[64px] font-bold leading-none text-primary/20">404</p>
        <EmptyState icon={Compass} title={t("title")} text={t("text")} className="pt-4" action={<><Link href="/" className={buttonVariants()}>{t("home")}</Link><Link href="/tim-kiem" className={buttonVariants({ variant: "secondary" })}>{t("search")}</Link></>} />
      </div>
    </div>
  );
}
