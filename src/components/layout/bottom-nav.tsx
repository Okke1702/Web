"use client";
import { useTranslations } from "next-intl";
import { Home, LayoutGrid, ShoppingCart, User } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { useDemo } from "@/features/demo-store";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const t = useTranslations("bottomNav");
  const pathname = usePathname();
  const demo = useDemo();
  const count = demo.ready ? demo.cart.reduce((s, l) => s + l.qty, 0) : 0;
  const items = [
    { href: "/", label: t("home"), icon: Home, active: pathname === "/" },
    { href: "/danh-muc", label: t("categories"), icon: LayoutGrid, active: pathname.startsWith("/danh-muc") || pathname.startsWith("/tim-kiem") },
    { href: "/gio-hang", label: t("cart"), icon: ShoppingCart, active: pathname.startsWith("/gio-hang"), count },
    { href: demo.role === "guest" ? "/dang-nhap" : demo.role === "customer" ? "/tai-khoan" : "/admin", label: t("account"), icon: User, active: pathname.startsWith("/tai-khoan") },
  ];
  return (
    <nav aria-label={t("home")} className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur md:hidden">
      <ul className="grid grid-cols-4">
        {items.map(({ href, label, icon: Icon, active, count }) => (
          <li key={href}>
            <Link href={href} aria-current={active ? "page" : undefined} className={cn("relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium", active ? "text-primary" : "text-ink-subtle")}>
              <span className="relative">
                <Icon className="size-6" strokeWidth={active ? 2.2 : 1.8} />
                {!!count && <span key={count} className="absolute -right-2.5 -top-1.5 flex h-[18px] min-w-[18px] animate-pop items-center justify-center rounded-full bg-danger px-1 text-[11px] font-semibold text-white">{count}</span>}
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
