"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { useDemo } from "@/features/demo-store";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { PanelCard } from "@/components/shop/account-shell";

export default function ProfilePage() {
  const t = useTranslations("account");
  const tv = useTranslations("validation");
  const tc = useTranslations("common");
  const tau = useTranslations("auth");
  const demo = useDemo();
  const toast = useToast();
  const me = demo.me!;
  const [name, setName] = React.useState(me.full_name);
  const [phone, setPhone] = React.useState(me.phone);
  const [err, setErr] = React.useState<{ name?: string; phone?: string }>({});
  React.useEffect(() => { setName(me.full_name); setPhone(me.phone); }, [me]); // eslint-disable-line react-hooks/set-state-in-effect
  return (
    <div className="space-y-4">
      <PanelCard title={t("profile")}>
        <form
          noValidate
          className="grid max-w-xl gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const er: typeof err = {};
            if (name.trim().length < 2) er.name = tv("nameLength");
            if (!/^0\d{9}$/.test(phone)) er.phone = tv("phone");
            setErr(er);
            if (!Object.keys(er).length) toast({ tone: "success", title: t("saved") });
          }}
        >
          <Field label={t("fullName")} htmlFor="pf-name" error={err.name} required><Input id="pf-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!err.name} /></Field>
          <Field label={t("email")} htmlFor="pf-email" hint={t("emailNote")}><Input id="pf-email" value={me.email} disabled /></Field>
          <Field label={t("phone")} htmlFor="pf-phone" error={err.phone} required><Input id="pf-phone" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!err.phone} inputMode="tel" /></Field>
          <div><Button type="submit">{tc("saveChanges")}</Button></div>
        </form>
      </PanelCard>
      <PanelCard title={t("changePassword")}>
        <form className="grid max-w-xl gap-4" onSubmit={(e) => { e.preventDefault(); toast({ tone: "success", title: t("saved") }); }}>
          <Field label={t("currentPassword")} htmlFor="pw-cur"><Input id="pw-cur" type="password" autoComplete="current-password" /></Field>
          <Field label={t("newPassword")} htmlFor="pw-new" hint={tau("passwordHint")}><Input id="pw-new" type="password" autoComplete="new-password" /></Field>
          <div><Button type="submit" variant="secondary">{t("changePassword")}</Button></div>
        </form>
      </PanelCard>
    </div>
  );
}
