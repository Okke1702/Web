import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { Logo } from "@/components/common/logo";
import { LangSwitch } from "@/components/common/lang-switch";
import { ThemeToggle } from "@/components/common/theme";
import { DemoBar } from "@/components/layout/demo-bar";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("common");
  return (
    <div className="flex min-h-dvh flex-col bg-surface-muted">
      <header className="border-b border-border bg-surface">
        <div className="container-page flex h-16 items-center justify-between">
          <Logo name={t("storeName")} />
          <div className="flex items-center gap-1">
            <Suspense><LangSwitch /></Suspense>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main" className="flex flex-1 items-start justify-center px-4 py-10 md:items-center">{children}</main>
      <DemoBar />
    </div>
  );
}
