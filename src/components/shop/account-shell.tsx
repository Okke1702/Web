"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { User, Package, MapPin, Heart, Bell, Settings, LogIn, LayoutDashboard } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { useDemo } from "@/features/demo-store";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/states";
import { useMyNotifications } from "@/components/layout/notification-bell";

export function AccountShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations("account");
  const th = useTranslations("header");
  const locale = useLocale();
  const pathname = usePathname();
  const demo = useDemo();
  const { unread } = useMyNotifications();

  if (!demo.ready) return <div className="container-page py-6"><Skeleton className="h-96" /></div>;
  if (demo.role === "guest") {
    return (
      <div className="container-page py-10">
        <div className="rounded-lg border border-border bg-surface">
          <EmptyState icon={LogIn} title={t("loginRequiredTitle")} text={t("loginRequiredText")} action={<><Link href="/dang-nhap" className={buttonVariants()}>{th("login")}</Link><Link href="/dang-ky" className={buttonVariants({ variant: "secondary" })}>{th("register")}</Link></>} />
        </div>
      </div>
    );
  }
  if (demo.role !== "customer") {
    return (
      <div className="container-page py-10">
        <div className="rounded-lg border border-border bg-surface">
          <EmptyState icon={LayoutDashboard} title={t("staffHere")} action={<Link href="/admin" className={buttonVariants()}>{t("goAdmin")}</Link>} />
        </div>
      </div>
    );
  }
  const me = demo.me!;
  const nav = [
    { href: "/tai-khoan", label: t("profile"), icon: User, exact: true },
    { href: "/tai-khoan/don-hang", label: t("orders"), icon: Package },
    { href: "/tai-khoan/dia-chi", label: t("addresses"), icon: MapPin },
    { href: "/tai-khoan/yeu-thich", label: t("wishlist"), icon: Heart },
    { href: "/tai-khoan/thong-bao", label: t("notifications"), icon: Bell, count: unread },
    { href: "/tai-khoan/cai-dat", label: t("settings"), icon: Settings },
  ];
  return (
    <div className="container-page py-6">
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside>
          <div className="mb-3 flex items-center gap-3 rounded-md border border-border bg-surface p-4">
            <span className="flex size-12 items-center justify-center rounded-full text-h4 font-semibold text-white" style={{ background: me.avatar_color }}>{me.full_name.split(" ").pop()![0]}</span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-ink">{me.full_name}</p>
              <p className="text-caption text-ink-subtle">{t("memberSince", { date: formatDate(me.created_at, locale) })}</p>
            </div>
          </div>
          <nav aria-label={t("title")} className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:rounded-md lg:border lg:border-border lg:bg-surface lg:p-2 lg:px-2">
            {nav.map(({ href, label, icon: Icon, exact, count }) => {
              const active = exact ? pathname === href : pathname.startsWith(href);
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn("flex shrink-0 items-center gap-3 rounded-full border px-4 py-2 text-small lg:rounded-sm lg:border-0 lg:px-3 lg:py-2.5", active ? "border-primary bg-primary-soft font-medium text-primary-ink" : "border-border bg-surface text-ink-muted hover:bg-surface-sunken hover:text-ink")}>
                  <Icon className="size-[18px]" />
                  <span className="flex-1">{label}</span>
                  {!!count && <span className="rounded-full bg-danger px-1.5 text-[11px] font-semibold text-white">{count}</span>}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

export function PanelCard({ title, action, children, className }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-md border border-border bg-surface p-5 md:p-6", className)}>
      {(title || action) && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          {title && <h1 className="text-h3 font-semibold">{title}</h1>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
