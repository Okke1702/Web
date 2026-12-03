"use client";
import * as React from "react";
import { use } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, Lock, Unlock, Mail, Phone, SearchX } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { addresses, customers } from "@/mocks/data";
import { useDemo } from "@/features/demo-store";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { Button, buttonVariants } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { EmptyState } from "@/components/common/states";
import { Card, PageHeader } from "@/components/admin/admin-shell";
import { OrderStatusChip } from "@/components/shop/order-bits";
import { formatAddress } from "@/components/shop/address-fields";
import { useCustomerStats } from "@/components/admin/customer-stats";

export default function CustomerDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations("admin.customers");
  const tc = useTranslations("common");
  const ta = useTranslations("account");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const stats = useCustomerStats();
  const c = customers.find((x) => x.id === id);
  const [locked, setLocked] = React.useState(c?.is_locked ?? false);
  const [confirm, setConfirm] = React.useState(false);
  if (!c) return <div className="rounded-md border border-border bg-surface"><EmptyState icon={SearchX} title={t("notFound")} action={<Link href="/admin/khach-hang" className={buttonVariants({ variant: "secondary" })}>{tc("back")}</Link>} /></div>;
  const s = stats(c.id);
  const os = demo.allOrders.filter((o) => o.user_id === c.id);
  const isAdmin = demo.role === "admin";
  return (
    <div>
      <PageHeader
        back={<Link href="/admin/khach-hang" className="mb-2 inline-flex items-center gap-1 text-small text-ink-muted hover:text-primary"><ArrowLeft className="size-4" />{t("title")}</Link>}
        title={c.full_name}
        description={`${t("joined")}: ${formatDate(c.created_at, locale)}`}
        actions={<><Chip tone={locked ? "danger" : "success"} dot>{locked ? t("locked") : t("active")}</Chip><Button variant={locked ? "secondary" : "danger-outline"} disabled={!isAdmin} title={isAdmin ? undefined : t("onlyAdmin")} onClick={() => setConfirm(true)}>{locked ? <Unlock /> : <Lock />}{locked ? t("unlock") : t("lock")}</Button></>}
      />
      <div className="grid gap-4 xl:grid-cols-[340px_minmax(0,1fr)]">
        <div className="space-y-4">
          <Card title={t("stats")}>
            <dl className="grid grid-cols-2 gap-4">
              <div><dt className="text-caption text-ink-subtle">{t("orders")}</dt><dd className="text-h3 font-bold tabular-nums">{s.orders}</dd></div>
              <div><dt className="text-caption text-ink-subtle">{t("spent")}</dt><dd className="text-h3 font-bold tabular-nums">{formatVND(s.spent)}</dd></div>
            </dl>
            <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-small text-ink-muted">
              <li className="flex gap-2"><Mail className="mt-0.5 size-4" />{c.email}</li>
              <li className="flex gap-2"><Phone className="mt-0.5 size-4" />{c.phone}</li>
            </ul>
          </Card>
          <Card title={t("addresses")}>
            <ul className="space-y-3 text-small">
              {addresses.filter((a) => a.user_id === c.id).map((a) => <li key={a.id}><p className="font-medium">{a.recipient_name} {a.is_default && <Chip tone="primary">{ta("defaultAddress")}</Chip>}</p><p className="text-ink-muted">{formatAddress(a)}</p></li>)}
            </ul>
          </Card>
        </div>
        <Card title={t("orderHistory")} padded={false}>
          <ul className="divide-y divide-border">
            {os.map((o) => (
              <li key={o.id}>
                <Link href={`/admin/don-hang/${o.code}`} className="flex items-center gap-3 px-5 py-3 text-small hover:bg-surface-muted">
                  <span className="flex-1"><span className="block font-mono font-semibold">{o.code}</span><span className="text-caption text-ink-subtle">{formatDate(o.created_at, locale, true)}</span></span>
                  <OrderStatusChip status={o.status} />
                  <span className="w-28 text-right font-medium tabular-nums">{formatVND(o.total)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Dialog open={confirm} onOpenChange={setConfirm}>
        {confirm && (
          <DialogContent title={locked ? t("unlock") : t("lock")} description={locked ? undefined : t("lockConfirm", { name: c.full_name })} closeLabel={tc("close")} size="sm">
            <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setConfirm(false)}>{tc("cancel")}</Button><Button variant={locked ? "primary" : "danger"} onClick={() => { setLocked(!locked); setConfirm(false); toast({ tone: "success", title: t("lockDone") }); }}>{tc("confirm")}</Button></div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
