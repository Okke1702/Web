"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import {
  LayoutDashboard, ShoppingBag, Package, FileSpreadsheet, FolderTree, Warehouse, Users, MessageSquareText,
  BadgePercent, Truck, UserCog, Settings, Menu, Store, ShieldAlert, LogOut, Search,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { useDemo } from "@/features/demo-store";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/common/logo";
import { LangSwitch } from "@/components/common/lang-switch";
import { ThemeToggle } from "@/components/common/theme";
import { NotificationBell } from "@/components/layout/notification-bell";
import { DemoBar } from "@/components/layout/demo-bar";
import { EmptyState } from "@/components/common/states";
import { Dialog, DialogTrigger, SheetContent } from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type Item = { href: string; key: string; icon: typeof Package; adminOnly?: boolean; exact?: boolean };
const GROUPS: { key: string; items: Item[] }[] = [
  { key: "groupSales", items: [
    { href: "/admin", key: "overview", icon: LayoutDashboard, exact: true },
    { href: "/admin/don-hang", key: "orders", icon: ShoppingBag },
  ] },
  { key: "groupCatalog", items: [
    { href: "/admin/san-pham", key: "products", icon: Package, exact: true },
    { href: "/admin/san-pham/nhap-excel", key: "import", icon: FileSpreadsheet },
    { href: "/admin/danh-muc", key: "categories", icon: FolderTree },
    { href: "/admin/ton-kho", key: "inventory", icon: Warehouse },
  ] },
  { key: "groupPeople", items: [
    { href: "/admin/khach-hang", key: "customers", icon: Users },
    { href: "/admin/danh-gia", key: "reviews", icon: MessageSquareText },
  ] },
  { key: "groupStore", items: [
    { href: "/admin/khuyen-mai", key: "promotions", icon: BadgePercent, adminOnly: true },
    { href: "/admin/van-chuyen", key: "shipping", icon: Truck, adminOnly: true },
    { href: "/admin/nhan-vien", key: "staff", icon: UserCog, adminOnly: true },
    { href: "/admin/cai-dat", key: "settings", icon: Settings, adminOnly: true },
  ] },
];

function Nav({ isAdmin, onNavigate }: { isAdmin: boolean; onNavigate?: () => void }) {
  const t = useTranslations("admin.nav");
  const pathname = usePathname();
  return (
    <nav className="space-y-5">
      {GROUPS.map((g) => {
        const items = g.items.filter((i) => isAdmin || !i.adminOnly);
        if (!items.length) return null;
        return (
          <div key={g.key}>
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wide text-ink-subtle">{t(g.key)}</p>
            <ul className="space-y-0.5">
              {items.map(({ href, key, icon: Icon, exact }) => {
                const active = exact ? pathname === href || (href === "/admin/san-pham" && /^\/admin\/san-pham\/(moi|prd)/.test(pathname)) : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link href={href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={cn("flex items-center gap-3 rounded-sm px-3 py-2 text-small transition-colors", active ? "bg-primary-soft font-medium text-primary-ink" : "text-ink-muted hover:bg-surface-sunken hover:text-ink")}>
                      <Icon className="size-[18px]" />
                      {t(key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations("admin");
  const tc = useTranslations("common");
  const th = useTranslations("header");
  const demo = useDemo();
  const [open, setOpen] = React.useState(false);
  const isAdmin = demo.role === "admin";
  const isStaff = demo.role === "staff" || isAdmin;

  return (
    <div className="flex min-h-dvh bg-surface-muted">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-border px-5">
          <Logo name={tc("storeName")} />
          <span className="rounded-[4px] bg-ink px-1.5 py-0.5 text-[11px] font-semibold text-bg">{t("panel")}</span>
        </div>
        <div className="flex-1 overflow-y-auto p-3">{demo.ready && isStaff && <Nav isAdmin={isAdmin} />}</div>
        <div className="border-t border-border p-3">
          <Link href="/" className="flex items-center gap-3 rounded-sm px-3 py-2 text-small text-ink-muted hover:bg-surface-sunken hover:text-ink"><Store className="size-[18px]" />{t("backToShop")}</Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur md:px-6">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="-ml-1 inline-flex size-10 items-center justify-center rounded-sm text-ink-muted hover:bg-surface-sunken lg:hidden" aria-label={th("menu")}><Menu className="size-5" /></DialogTrigger>
            <SheetContent side="left" title={t("panel")} closeLabel={tc("close")}>
              {isStaff && <Nav isAdmin={isAdmin} onNavigate={() => setOpen(false)} />}
              <Link href="/" className="mt-6 flex items-center gap-3 rounded-sm px-3 py-2 text-small text-ink-muted"><Store className="size-[18px]" />{t("backToShop")}</Link>
            </SheetContent>
          </Dialog>
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-subtle" aria-hidden />
            <input aria-label={t("searchPlaceholder")} placeholder={t("searchPlaceholder")} className="h-10 w-full rounded-sm border border-border bg-surface-muted pl-9 pr-3 text-small focus:border-primary focus:bg-surface focus:outline-none" />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <React.Suspense><LangSwitch className="hidden sm:inline-flex" /></React.Suspense>
            <ThemeToggle />
            {isStaff && <NotificationBell />}
            {demo.me && (
              <div className="ml-2 flex items-center gap-2 border-l border-border pl-3">
                <span className="flex size-8 items-center justify-center rounded-full text-small font-semibold text-white" style={{ background: demo.me.avatar_color }}>{demo.me.full_name.split(" ").pop()![0]}</span>
                <span className="hidden text-small leading-tight md:block">
                  <span className="block font-medium">{demo.me.full_name}</span>
                  <span className="text-caption text-ink-subtle">{isAdmin ? t("roleAdmin") : isStaff ? t("roleStaff") : ""}</span>
                </span>
                <button onClick={() => demo.setRole("guest")} className="ml-1 rounded-sm p-2 text-ink-subtle hover:bg-surface-sunken hover:text-ink" aria-label={th("logout")} title={th("logout")}><LogOut className="size-4" /></button>
              </div>
            )}
          </div>
        </header>
        <main id="main" className="flex-1 p-4 md:p-6">
          {!demo.ready ? (
            <div className="space-y-4"><Skeleton className="h-10 w-64" /><Skeleton className="h-64" /></div>
          ) : !isStaff ? (
            <div className="rounded-lg border border-border bg-surface">
              <EmptyState icon={ShieldAlert} title={t("noAccessTitle")} text={t("customerNoAccess")} action={<Link href="/" className={buttonVariants()}>{t("backToShop")}</Link>} />
            </div>
          ) : (
            children
          )}
        </main>
      </div>
      <DemoBar className="lg:left-[272px]" />
    </div>
  );
}

/** Chặn trang chỉ dành cho Admin khi đang xem bằng vai trò Staff. */
export function AdminOnly({ children }: { children: React.ReactNode }) {
  const t = useTranslations("admin");
  const demo = useDemo();
  if (demo.role !== "admin") {
    return (
      <div className="rounded-lg border border-border bg-surface">
        <EmptyState icon={ShieldAlert} title={t("noAccessTitle")} text={t("noAccessText", { role: t("roleAdmin") })} action={<Link href="/admin" className={buttonVariants({ variant: "secondary" })}>{t("nav.overview")}</Link>} />
      </div>
    );
  }
  return <>{children}</>;
}

export function PageHeader({ title, description, actions, back }: { title: string; description?: string; actions?: React.ReactNode; back?: React.ReactNode }) {
  return (
    <div className="mb-5">
      {back}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-h2 font-bold text-ink">{title}</h1>
          {description && <p className="mt-1 text-small text-ink-muted">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function Card({ title, action, children, className, padded = true }: { title?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; className?: string; padded?: boolean }) {
  return (
    <section className={cn("rounded-md border border-border bg-surface", className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          {title && <h2 className="text-body font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      <div className={padded ? "p-5" : ""}>{children}</div>
    </section>
  );
}
