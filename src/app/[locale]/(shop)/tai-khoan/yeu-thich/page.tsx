"use client";
import { useTranslations } from "next-intl";
import { Heart } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useDemo } from "@/features/demo-store";
import { getProductById } from "@/features/catalog";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/common/states";
import { PanelCard } from "@/components/shop/account-shell";
import { ProductGrid } from "@/components/shop/product-card";

export default function WishlistPage() {
  const t = useTranslations("account");
  const tcart = useTranslations("cart");
  const demo = useDemo();
  const items = demo.wishlist.map(getProductById).filter((p): p is NonNullable<typeof p> => !!p && p.status === "active");
  return (
    <PanelCard title={`${t("wishlist")} (${items.length})`}>
      {items.length ? (
        <ProductGrid products={items} className="xl:grid-cols-4" />
      ) : (
        <EmptyState compact icon={Heart} title={t("wishlistEmpty")} text={t("wishlistEmptyText")} action={<Link href="/" className={buttonVariants()}>{tcart("emptyCta")}</Link>} />
      )}
    </PanelCard>
  );
}
