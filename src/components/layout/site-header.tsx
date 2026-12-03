"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Heart, Menu, ShoppingCart, User, LogOut, Package, MapPin, Settings, LayoutDashboard, Truck } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { storeSettings } from "@/mocks/data";
import { useCatalog } from "@/features/catalog-context";
import { useDemo } from "@/features/demo-store";
import { tx } from "@/features/catalog";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/common/logo";
import { LangSwitch } from "@/components/common/lang-switch";
import { ThemeToggle } from "@/components/common/theme";
import { CategoryIcon } from "@/components/common/icon";
import { SearchBox } from "@/components/layout/search-box";
import { NotificationBell } from "@/components/layout/notification-bell";
import { Dropdown, DropdownContent, DropdownItem, DropdownLabel, DropdownSeparator, DropdownTrigger } from "@/components/ui/dropdown";
import { Dialog, SheetContent, DialogTrigger } from "@/components/ui/dialog";

function IconLink({ href, label, children, count, className }: { href: string; label: string; children: React.ReactNode; count?: number; className?: string }) {
  return (
    <Link href={href} aria-label={label} title={label} className={cn("relative inline-flex size-10 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink", className)}>
      {children}
      {!!count && (
        <span key={count} className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] animate-pop items-center justify-center rounded-full bg-danger px-1 text-[11px] font-semibold leading-none text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

export function SiteHeader() {
  const t = useTranslations("header");
  const tc = useTranslations("common");
  const ta = useTranslations("account");
  const locale = useLocale();
  const pathname = usePathname();
  const demo = useDemo();
  const { categories } = useCatalog();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const cartCount = demo.ready ? demo.cart.reduce((s, l) => s + l.qty, 0) : 0;
  const isStaff = demo.role === "staff" || demo.role === "admin";

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary">
        {tc("skipToContent")}
      </a>
      <div className="hidden bg-[#0f172a] text-white md:block dark:border-b dark:border-border dark:bg-surface-muted dark:text-ink-muted">
        <div className="container-page flex h-8 items-center justify-between text-caption">
          <span className="inline-flex items-center gap-1.5"><Truck className="size-3.5" />{t("freeShipBar", { amount: formatVND(storeSettings.free_ship_threshold) })}</span>
          <div className="flex items-center gap-4">
            <Link href="/tra-cuu-don" className="hover:underline">{t("trackOrder")}</Link>
            <span>{storeSettings.hotline}</span>
          </div>
        </div>
      </div>
      <header className={cn("sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur transition-shadow duration-200", scrolled && "shadow-raise")}>
        <div className="container-page flex h-16 items-center gap-3 md:h-[72px] md:gap-6">
          <Dialog>
            <DialogTrigger className="-ml-2 inline-flex size-10 items-center justify-center rounded-sm text-ink-muted hover:bg-surface-sunken md:hidden" aria-label={t("menu")}>
              <Menu className="size-5" />
            </DialogTrigger>
            <SheetContent side="left" title={t("allCategories")} closeLabel={tc("close")}>
              <nav className="flex flex-col gap-1">
                {categories.map((c) => (
                  <Link key={c.id} href={`/danh-muc/${c.slug}`} className="flex items-center gap-3 rounded-sm px-3 py-3 text-body hover:bg-surface-sunken">
                    <CategoryIcon name={c.icon} className="size-5 text-ink-subtle" />
                    {tx(c, "name", locale)}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 flex items-center gap-2 border-t border-border pt-4">
                <LangSwitch />
                <ThemeToggle />
              </div>
            </SheetContent>
          </Dialog>

          <Logo name={tc("storeName")} />

          <div className="hidden flex-1 md:block">
            <SearchBox />
          </div>

          <div className="ml-auto flex items-center gap-0.5 md:ml-0">
            <div className="mr-1 hidden items-center gap-1 lg:flex">
              <LangSwitch />
              <ThemeToggle />
            </div>
            {demo.role !== "guest" && <NotificationBell />}
            <IconLink href="/tai-khoan/yeu-thich" label={t("wishlist")} count={demo.ready && demo.role === "customer" ? demo.wishlist.length : 0}>
              <Heart className="size-5" />
            </IconLink>
            <IconLink href="/gio-hang" label={t("cartCount", { count: cartCount })} count={cartCount} className="hidden md:inline-flex">
              <ShoppingCart className="size-5" />
            </IconLink>

            {demo.me ? (
              <Dropdown>
                <DropdownTrigger className="ml-1 hidden items-center gap-2 rounded-sm py-1 pl-1 pr-2 hover:bg-surface-sunken md:inline-flex" aria-label={t("account")}>
                  <span className="flex size-8 items-center justify-center rounded-full text-small font-semibold text-white" style={{ background: demo.me.avatar_color }}>
                    {demo.me.full_name.split(" ").pop()?.[0]}
                  </span>
                  <span className="hidden max-w-28 truncate text-small font-medium xl:inline">{demo.me.full_name.split(" ").slice(-2).join(" ")}</span>
                </DropdownTrigger>
                <DropdownContent>
                  <DropdownLabel>{t("hello", { name: demo.me.full_name })}</DropdownLabel>
                  {isStaff ? (
                    <DropdownItem asChild><Link href="/admin"><LayoutDashboard />{t("admin")}</Link></DropdownItem>
                  ) : (
                    <>
                      <DropdownItem asChild><Link href="/tai-khoan/don-hang"><Package />{ta("orders")}</Link></DropdownItem>
                      <DropdownItem asChild><Link href="/tai-khoan"><User />{ta("profile")}</Link></DropdownItem>
                      <DropdownItem asChild><Link href="/tai-khoan/dia-chi"><MapPin />{ta("addresses")}</Link></DropdownItem>
                      <DropdownItem asChild><Link href="/tai-khoan/cai-dat"><Settings />{ta("settings")}</Link></DropdownItem>
                    </>
                  )}
                  <DropdownSeparator />
                  <DropdownItem onSelect={() => demo.setRole("guest")}><LogOut />{t("logout")}</DropdownItem>
                </DropdownContent>
              </Dropdown>
            ) : (
              <div className="ml-1 hidden items-center gap-2 md:flex">
                <Link href="/dang-nhap" className="inline-flex h-10 items-center rounded-sm px-3 text-small font-medium text-ink hover:bg-surface-sunken">{t("login")}</Link>
                <Link href="/dang-ky" className="inline-flex h-10 items-center rounded-sm bg-primary px-4 text-small font-medium text-on-primary hover:bg-primary-hover">{t("register")}</Link>
              </div>
            )}
          </div>
        </div>

        <div className="container-page pb-3 md:hidden">
          <SearchBox />
        </div>

        <nav
          aria-label={t("allCategories")}
          className={cn(
            "hidden overflow-hidden border-t border-border transition-[max-height,opacity] duration-200 md:block",
            scrolled ? "max-h-0 border-t-0 opacity-0" : "max-h-12 opacity-100",
          )}
        >
          <div className="container-page scrollbar-none flex h-11 items-center gap-1 overflow-x-auto">
            {categories.map((c) => {
              const active = pathname === `/danh-muc/${c.slug}`;
              return (
                <Link
                  key={c.id}
                  href={`/danh-muc/${c.slug}`}
                  className={cn(
                    "inline-flex h-8 shrink-0 items-center gap-2 rounded-full px-3 text-small transition-colors",
                    active ? "bg-primary-soft font-medium text-primary-ink" : "text-ink-muted hover:bg-surface-sunken hover:text-ink",
                  )}
                >
                  <CategoryIcon name={c.icon} className="size-4" />
                  {tx(c, "name", locale)}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>
    </>
  );
}
