"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { MapPin, Plus, Pencil, Trash2 } from "lucide-react";
import { addresses as seed } from "@/mocks/data";
import type { Address } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { EmptyState } from "@/components/common/states";
import { PanelCard } from "@/components/shop/account-shell";
import { AddressFields, formatAddress, validateAddress, type AddressErrors, type AddressValue } from "@/components/shop/address-fields";

export default function AddressesPage() {
  const t = useTranslations("account");
  const tc = useTranslations("common");
  const tco = useTranslations("checkout");
  const tv = useTranslations("validation");
  const demo = useDemo();
  const toast = useToast();
  const [list, setList] = React.useState<Address[]>(() => seed.filter((a) => a.user_id === demo.customerId));
  React.useEffect(() => setList(seed.filter((a) => a.user_id === demo.customerId)), [demo.customerId]); // eslint-disable-line react-hooks/set-state-in-effect
  const [editing, setEditing] = React.useState<Address | "new" | null>(null);
  const [val, setVal] = React.useState<AddressValue>({ recipient_name: "", phone: "", province_code: "", ward_code: "", street: "" });
  const [err, setErr] = React.useState<AddressErrors>({});

  const open = (a: Address | "new") => {
    setEditing(a);
    setErr({});
    setVal(a === "new" ? { recipient_name: demo.me?.full_name ?? "", phone: demo.me?.phone ?? "", province_code: "", ward_code: "", street: "" } : a);
  };
  const save = () => {
    const e = validateAddress(val, tv, { name: tco("fullName"), phone: tco("phone"), province: tco("province"), ward: tco("ward"), street: tco("street") });
    setErr(e);
    if (Object.keys(e).length) return;
    setList((l) => (editing === "new" ? [...l, { ...val, id: `new-${Date.now()}`, user_id: demo.customerId, is_default: l.length === 0 }] : l.map((x) => (x.id === (editing as Address).id ? { ...x, ...val } : x))));
    setEditing(null);
    toast({ tone: "success", title: t("addressSaved") });
  };

  return (
    <PanelCard title={t("addresses")} action={<Button onClick={() => open("new")}><Plus />{t("addAddress")}</Button>}>
      {list.length === 0 ? (
        <EmptyState compact icon={MapPin} title={t("noAddresses")} action={<Button onClick={() => open("new")}><Plus />{t("addAddress")}</Button>} />
      ) : (
        <ul className="divide-y divide-border">
          {list.map((a) => (
            <li key={a.id} className="flex flex-wrap items-start justify-between gap-3 py-4 first:pt-0 last:pb-0">
              <div className="text-small">
                <p className="font-medium text-ink">{a.recipient_name} <span className="font-normal text-ink-muted">· {a.phone}</span> {a.is_default && <Chip tone="primary" className="ml-1">{t("defaultAddress")}</Chip>}</p>
                <p className="mt-1 text-ink-muted">{formatAddress(a)}</p>
              </div>
              <div className="flex items-center gap-1">
                {!a.is_default && <Button variant="ghost" size="sm" onClick={() => setList((l) => l.map((x) => ({ ...x, is_default: x.id === a.id })))}>{t("setDefault")}</Button>}
                <Button variant="ghost" size="icon-sm" onClick={() => open(a)} aria-label={t("editAddress")}><Pencil /></Button>
                <Button variant="ghost" size="icon-sm" disabled={a.is_default} onClick={() => { setList((l) => l.filter((x) => x.id !== a.id)); toast({ tone: "success", title: t("addressDeleted") }); }} aria-label={tc("delete")}><Trash2 /></Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        {editing && (
          <DialogContent title={editing === "new" ? t("addAddress") : t("editAddress")} closeLabel={tc("close")} size="lg">
            <AddressFields idPrefix="ad" value={val} onChange={setVal} errors={err} />
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setEditing(null)}>{tc("cancel")}</Button>
              <Button onClick={save}>{tc("save")}</Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </PanelCard>
  );
}
