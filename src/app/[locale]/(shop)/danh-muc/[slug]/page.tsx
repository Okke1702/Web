import { Suspense, use } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { categories } from "@/mocks/data";
import { getCategory } from "@/features/catalog";
import { ListingView, ListingSkeleton } from "@/components/shop/listing-view";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default function CategoryPage({ params }: PageProps<"/[locale]/danh-muc/[slug]">) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  if (!getCategory(slug)) notFound();
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <ListingView fixedCategory={slug} />
    </Suspense>
  );
}
