import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { AuthForm } from "@/components/shop/auth-form";

export default function Page({ params }: PageProps<"/[locale]/dang-nhap">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <AuthForm mode="login" />;
}
