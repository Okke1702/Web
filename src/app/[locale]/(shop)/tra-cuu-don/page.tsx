import { Suspense, use } from "react";
import { setRequestLocale } from "next-intl/server";
import { LookupForm } from "@/components/shop/lookup-form";

export default function LookupPage({ params }: PageProps<"/[locale]/tra-cuu-don">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return (
    <Suspense>
      <LookupForm />
    </Suspense>
  );
}
