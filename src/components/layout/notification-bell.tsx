"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Bell, Package, Tag, AlertTriangle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { notifications, staffNotifications } from "@/mocks/data";
import { useDemo } from "@/features/demo-store";
import { tx } from "@/features/catalog";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { Dropdown, DropdownContent, DropdownTrigger } from "@/components/ui/dropdown";

export function useMyNotifications() {
  const demo = useDemo();
  const list = React.useMemo(() => {
    if (demo.role === "staff" || demo.role === "admin") return staffNotifications;
    if (demo.role === "customer") return notifications.filter((n) => n.user_id === demo.customerId).sort((a, b) => b.created_at.localeCompare(a.created_at));
    return [];
  }, [demo.role, demo.customerId]);
  const withRead = list.map((n) => ({ ...n, is_read: n.is_read || demo.readNotifs.includes(n.id) }));
  return { list: withRead, unread: demo.ready ? withRead.filter((n) => !n.is_read).length : 0, markRead: demo.markRead };
}

export const NotifIcon = ({ type }: { type: string }) => {
  const I = type === "order" ? Package : type === "stock" ? AlertTriangle : Tag;
  return (
    <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", type === "stock" ? "bg-warning-soft text-warning-ink" : type === "order" ? "bg-primary-soft text-primary-ink" : "bg-danger-soft text-danger-ink")}>
      <I className="size-4" />
    </span>
  );
};

export function NotificationBell() {
  const t = useTranslations("header");
  const locale = useLocale();
  const demo = useDemo();
  const { list, unread, markRead } = useMyNotifications();
  const isStaff = demo.role === "staff" || demo.role === "admin";
  return (
    <Dropdown>
      <DropdownTrigger className="relative inline-flex size-10 items-center justify-center rounded-sm text-ink-muted hover:bg-surface-sunken hover:text-ink" aria-label={`${t("notifications")}${unread ? ` (${unread})` : ""}`}>
        <Bell className="size-5" />
        {!!unread && <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-danger px-1 text-[11px] font-semibold text-white">{unread}</span>}
      </DropdownTrigger>
      <DropdownContent className="w-[min(380px,calc(100vw-24px))] p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="text-body font-semibold">{t("notifications")}</p>
          {!!unread && <button onClick={() => markRead(list.map((n) => n.id))} className="text-small font-medium text-primary hover:underline">{t("markAllRead")}</button>}
        </div>
        <div className="max-h-96 overflow-y-auto">
          {list.length === 0 ? (
            <p className="px-4 py-8 text-center text-small text-ink-muted">{t("noNotifications")}</p>
          ) : (
            list.slice(0, 6).map((n) => (
              <Link key={n.id} href={n.link} onClick={() => markRead([n.id])} className={cn("flex gap-3 border-b border-border px-4 py-3 last:border-0 hover:bg-surface-sunken", !n.is_read && "bg-primary-soft/40")}>
                <NotifIcon type={n.type} />
                <span className="min-w-0 flex-1">
                  <span className="block text-small font-medium text-ink">{tx(n, "title", locale)}</span>
                  <span className="line-clamp-2 block text-caption text-ink-muted">{tx(n, "body", locale)}</span>
                  <span className="mt-0.5 block text-caption text-ink-subtle">{formatDate(n.created_at, locale, true)}</span>
                </span>
                {!n.is_read && <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-hidden />}
              </Link>
            ))
          )}
        </div>
        <Link href={isStaff ? "/admin/thong-bao" : "/tai-khoan/thong-bao"} className="block border-t border-border px-4 py-3 text-center text-small font-medium text-primary hover:bg-surface-sunken">
          {t("viewAllNotifications")}
        </Link>
      </DropdownContent>
    </Dropdown>
  );
}
