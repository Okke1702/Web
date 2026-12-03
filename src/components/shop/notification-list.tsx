"use client";
import { useLocale, useTranslations } from "next-intl";
import { BellOff } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { tx } from "@/features/catalog";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/states";
import { PanelCard } from "@/components/shop/account-shell";
import { NotifIcon, useMyNotifications } from "@/components/layout/notification-bell";

export function NotificationList() {
  const t = useTranslations("account");
  const locale = useLocale();
  const { list, unread, markRead } = useMyNotifications();
  return (
    <PanelCard title={t("notifications")} action={unread > 0 && <Button variant="ghost" size="sm" onClick={() => markRead(list.map((n) => n.id))}>{t("markAllRead")}</Button>}>
      {list.length === 0 ? (
        <EmptyState compact icon={BellOff} title={t("notificationsEmpty")} />
      ) : (
        <ul className="-mx-5 divide-y divide-border md:-mx-6">
          {list.map((n) => (
            <li key={n.id}>
              <Link href={n.link} onClick={() => markRead([n.id])} className={cn("flex gap-3 px-5 py-4 hover:bg-surface-sunken md:px-6", !n.is_read && "bg-primary-soft/40")}>
                <NotifIcon type={n.type} />
                <span className="min-w-0 flex-1">
                  <span className="block text-small font-medium">{tx(n, "title", locale)}</span>
                  <span className="block text-small text-ink-muted">{tx(n, "body", locale)}</span>
                  <span className="mt-1 block text-caption text-ink-subtle">{formatDate(n.created_at, locale, true)}</span>
                </span>
                {!n.is_read && <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-hidden />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PanelCard>
  );
}

