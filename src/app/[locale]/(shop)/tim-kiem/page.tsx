import { Suspense, use } from "react";
import { setRequestLocale } from "next-intl/server";
import { ListingView, ListingSkeleton } from "@/components/shop/listing-view";

export default function SearchPage({ params }: PageProps<"/[locale]/tim-kiem">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <ListingView />
    </Suspense>
  );
}
