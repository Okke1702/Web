"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";

export function CopyButton({ value, label }: { value: string; label?: string }) {
  const t = useTranslations("common");
  const [ok, setOk] = React.useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try { await navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 1500); } catch {}
      }}
      className="inline-flex items-center gap-1 rounded-sm px-2 py-1 text-caption font-medium text-primary hover:bg-primary-soft"
      aria-label={`${t("copy")} ${label ?? value}`}
    >
      {ok ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {ok ? t("copied") : t("copy")}
    </button>
  );
}
