"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { Eye, EyeOff, Info, MailCheck } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { useDemo } from "@/features/demo-store";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { PhaseTag } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2Z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10l3.7-2.9Z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4Z" />
    </svg>
  );
}

function Password({ id, label, value, onChange, error, hint, autoComplete }: { id: string; label: string; value: string; onChange: (v: string) => void; error?: string; hint?: string; autoComplete: string }) {
  const t = useTranslations("auth");
  const [show, setShow] = React.useState(false);
  return (
    <Field label={label} htmlFor={id} error={error} hint={hint} required>
      <div className="relative">
        <Input id={id} type={show ? "text" : "password"} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} autoComplete={autoComplete} className="pr-11" />
        <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-sm text-ink-subtle hover:text-ink" aria-label={show ? t("hidePassword") : t("showPassword")}>
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </Field>
  );
}

export function AuthForm({ mode }: { mode: "login" | "register" | "forgot" }) {
  const t = useTranslations("auth");
  const tv = useTranslations("validation");
  const tc = useTranslations("common");
  const demo = useDemo();
  const router = useRouter();
  const [v, setV] = React.useState({ name: "", phone: "", email: "", password: "", confirm: "", agree: false });
  const [e, setE] = React.useState<Record<string, string>>({});
  const [busy, setBusy] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const set = (k: keyof typeof v, val: string | boolean) => setV((s) => ({ ...s, [k]: val }));

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const err: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) err.email = v.email ? tv("email") : tv("required", { field: "email" });
    if (mode !== "forgot" && v.password.length < 8) err.password = tv("passwordLength");
    if (mode === "register") {
      if (v.name.trim().length < 2) err.name = tv("nameLength");
      if (!/^0\d{9}$/.test(v.phone.replace(/\s/g, ""))) err.phone = tv("phone");
      if (v.confirm !== v.password) err.confirm = tv("passwordMatch");
      if (!v.agree) err.agree = tv("agree");
    }
    setE(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (mode === "forgot") return setSent(true);
      demo.setCustomer("cus-01");
      router.push("/tai-khoan");
    }, 600);
  };

  const google = (
    <Button type="button" variant="secondary" size="lg" className="w-full" onClick={() => { demo.setCustomer("cus-02"); router.push("/tai-khoan"); }}>
      <GoogleIcon /> {t("google")}
    </Button>
  );
  const divider = (
    <div className="my-5 flex items-center gap-3 text-caption text-ink-subtle"><span className="h-px flex-1 bg-border" />{tc("or")}<span className="h-px flex-1 bg-border" /></div>
  );
  const note = (
    <p className="mt-5 flex gap-2 rounded-sm border border-dashed border-warning/60 bg-warning-soft/50 p-3 text-caption text-warning-ink"><Info className="mt-0.5 size-4 shrink-0" />{t("demoNote")}</p>
  );

  if (mode === "forgot") {
    return (
      <div className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-raise md:p-8">
        <h1 className="text-h2 font-bold">{t("forgotTitle")}</h1>
        <p className="mt-1 text-small text-ink-muted">{t("forgotText")}</p>
        {sent ? (
          <div role="status" className="mt-6 flex gap-3 rounded-md bg-success-soft p-4 text-small text-success-ink"><MailCheck className="size-5 shrink-0" />{t("forgotSent")}</div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-6 space-y-4">
            <Field label={t("email")} htmlFor="fg-email" error={e.email} required>
              <Input id="fg-email" type="email" value={v.email} onChange={(x) => set("email", x.target.value)} aria-invalid={!!e.email} autoComplete="email" />
            </Field>
            <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? tc("loading") : t("submitForgot")}</Button>
          </form>
        )}
        <p className="mt-6 text-center text-small"><Link href="/dang-nhap" className="font-medium text-primary hover:underline">{t("backToLogin")}</Link></p>
      </div>
    );
  }

  const emailForm = (
    <form onSubmit={submit} noValidate className="space-y-4">
      {mode === "register" && (
        <>
          <Field label={t("fullName")} htmlFor="rg-name" error={e.name} required><Input id="rg-name" value={v.name} onChange={(x) => set("name", x.target.value)} aria-invalid={!!e.name} autoComplete="name" /></Field>
          <Field label={t("phone")} htmlFor="rg-phone" error={e.phone} required><Input id="rg-phone" value={v.phone} onChange={(x) => set("phone", x.target.value)} aria-invalid={!!e.phone} inputMode="tel" autoComplete="tel" /></Field>
        </>
      )}
      <Field label={t("email")} htmlFor={`${mode}-email`} error={e.email} required>
        <Input id={`${mode}-email`} type="email" value={v.email} onChange={(x) => set("email", x.target.value)} aria-invalid={!!e.email} autoComplete="email" />
      </Field>
      <Password id={`${mode}-pw`} label={t("password")} value={v.password} onChange={(x) => set("password", x)} error={e.password} hint={mode === "register" ? t("passwordHint") : undefined} autoComplete={mode === "register" ? "new-password" : "current-password"} />
      {mode === "register" && <Password id="rg-confirm" label={t("confirmPassword")} value={v.confirm} onChange={(x) => set("confirm", x)} error={e.confirm} autoComplete="new-password" />}
      {mode === "login" && <div className="text-right"><Link href="/quen-mat-khau" className="text-small font-medium text-primary hover:underline">{t("forgot")}</Link></div>}
      {mode === "register" && (
        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-small text-ink-muted"><Checkbox checked={v.agree} onChange={(x) => set("agree", x.target.checked)} className="mt-0.5" aria-invalid={!!e.agree} />{t("agree")}</label>
          {e.agree && <p className="mt-1 text-caption text-danger-ink">{e.agree}</p>}
        </div>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? tc("loading") : mode === "login" ? t("submitLogin") : t("submitRegister")}</Button>
    </form>
  );

  return (
    <div className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-raise md:p-8">
      <h1 className="text-h2 font-bold">{mode === "login" ? t("loginTitle") : t("registerTitle")}</h1>
      <p className="mt-1 text-small text-ink-muted">{mode === "login" ? t("loginText", { store: tc("storeName") }) : t("registerText")}</p>
      <div className="mt-6">{google}</div>
      {divider}
      {mode === "login" ? (
        <Tabs defaultValue="email">
          <TabsList className="mb-1">
            <TabsTrigger value="email">{t("tabEmail")}</TabsTrigger>
            <TabsTrigger value="phone"><span className="inline-flex items-center gap-1.5">{t("tabPhone")} <PhaseTag phase="V2" /></span></TabsTrigger>
          </TabsList>
          <TabsContent value="email" className="pt-4">{emailForm}</TabsContent>
          <TabsContent value="phone" className="pt-4">
            <div className={cn("space-y-4 opacity-70")} aria-disabled>
              <p className="text-small text-ink-muted">{t("otpNote")}</p>
              <Field label={t("phone")} htmlFor="otp-phone"><Input id="otp-phone" disabled placeholder="09xx xxx xxx" /></Field>
              <Button size="lg" className="w-full" disabled>{t("sendOtp")}</Button>
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        emailForm
      )}
      <p className="mt-6 text-center text-small text-ink-muted">
        {mode === "login" ? t("noAccount") : t("hasAccount")}{" "}
        <Link href={mode === "login" ? "/dang-ky" : "/dang-nhap"} className="font-medium text-primary hover:underline">{mode === "login" ? t("submitRegister") : t("submitLogin")}</Link>
      </p>
      {note}
    </div>
  );
}
