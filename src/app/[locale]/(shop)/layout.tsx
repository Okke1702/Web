import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BottomNav } from "@/components/layout/bottom-nav";
import { AiAssistant } from "@/components/shop/ai-assistant";
import { DemoBar } from "@/components/layout/demo-bar";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface-muted">
      <Suspense>
        <SiteHeader />
      </Suspense>
      <main id="main" className="flex-1 pb-24 md:pb-0">{children}</main>
      <SiteFooter />
      <BottomNav />
      <AiAssistant />
      <DemoBar />
    </div>
  );
}
