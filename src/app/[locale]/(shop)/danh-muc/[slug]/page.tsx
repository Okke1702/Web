import { Suspense, use } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getCategory } from "@/features/catalog";
import { getCatalog } from "@/features/catalog-server";
import { ListingView, ListingSkeleton } from "@/components/shop/listing-view";

export default function CategoryPage({ params }: PageProps<"/[locale]/danh-muc/[slug]">) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  if (!getCategory(use(getCatalog()), slug)) notFound();
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <ListingView fixedCategory={slug} />
    </Suspense>
  );
}
