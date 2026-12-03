"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Plus, ShieldCheck, ShieldOff } from "lucide-react";
import { staffMembers } from "@/mocks/data";
import type { Profile } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { formatDate } from "@/lib/date";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { AdminOnly, Card, PageHeader } from "@/components/admin/admin-shell";
import { DataTable, type Column } from "@/components/admin/data-table";

export default function StaffAdmin() {
  const t = useTranslations("admin.staff");
  const ta = useTranslations("admin");
  const tc = useTranslations("common");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const [open, setOpen] = React.useState(false);
  const cols: Column<Profile>[] = [
    { key: "n", header: t("name"), cell: (p) => <span className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full text-small font-semibold text-white" style={{ background: p.avatar_color }}>{p.full_name.split(" ").pop()![0]}</span><span><span className="block font-medium">{p.full_name} {demo.me?.id === p.id && <span className="text-caption text-ink-subtle">({t("you")})</span>}</span><span className="text-caption text-ink-subtle">{p.email}</span></span></span> },
    { key: "r", header: t("role"), cell: (p) => <Chip tone={p.role === "admin" ? "primary" : "neutral"}>{p.role === "admin" ? ta("roleAdmin") : ta("roleStaff")}</Chip> },
    { key: "j", header: t("joined"), cell: (p) => <span className="text-ink-muted">{formatDate(p.created_at, locale)}</span> },
    { key: "s", header: t("status"), cell: () => <Chip tone="success" dot>{t("active")}</Chip> },
    { key: "a", header: <span className="sr-only">{tc("actions")}</span>, align: "right", cell: (p) => p.role === "staff" ? <Button size="sm" variant="ghost">{t("lock")}</Button> : null },
  ];
  return (
    <AdminOnly>
      <PageHeader title={t("title")} actions={<Button onClick={() => setOpen(true)}><Plus />{t("add")}</Button>} />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <DataTable rows={staffMembers} columns={cols} rowKey={(p) => p.id} />
        <Card title={t("permissions")}>
          <p className="flex gap-2 text-small"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />{t("permList")}</p>
          <p className="mt-3 flex gap-2 text-small text-ink-muted"><ShieldOff className="mt-0.5 size-4 shrink-0 text-danger" />{t("noPerm")}</p>
        </Card>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        {open && (
          <DialogContent title={t("add")} description={t("inviteNote")} closeLabel={tc("close")}>
            <div className="space-y-4">
              <Field label={t("name")} htmlFor="s-n" required><Input id="s-n" /></Field>
              <Field label={t("email")} htmlFor="s-e" required><Input id="s-e" type="email" /></Field>
              <Field label={t("role")} htmlFor="s-r"><Select id="s-r"><option>{ta("roleStaff")}</option><option>{ta("roleAdmin")}</option></Select></Field>
            </div>
            <div className="mt-6 flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>{tc("cancel")}</Button><Button onClick={() => { setOpen(false); toast({ tone: "success", title: t("saved") }); }}>{tc("save")}</Button></div>
          </DialogContent>
        )}
      </Dialog>
    </AdminOnly>
  );
}
