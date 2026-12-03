"use client";
import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/** Chạy trước khi trang hiện để không bị nháy màu khi dùng chế độ tối. */
export const themeInitScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches&&false)){document.documentElement.classList.add('dark')}}catch(e){}`;

export function useTheme() {
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc trạng thái đã có trên <html>
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  const set = (v: boolean) => {
    document.documentElement.classList.toggle("dark", v);
    try { localStorage.setItem("theme", v ? "dark" : "light"); } catch {}
    setDark(v);
  };
  return { dark, setDark: set };
}

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("common");
  const { dark, setDark } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-label={t("toggleTheme")}
      title={dark ? t("light") : t("dark")}
      className={cn("inline-flex size-10 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink", className)}
    >
      {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}
