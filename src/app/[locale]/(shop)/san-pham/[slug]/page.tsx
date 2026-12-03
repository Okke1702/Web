import { use } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { BadgeCheck, Banknote, ChevronRight, RotateCcw, Truck, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { storeSettings } from "@/mocks/data";
import { getCatalog } from "@/features/catalog-server";
import { getCategoryById, getProduct, relatedProducts, tx } from "@/features/catalog";
import { formatVND, formatCompact } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { ProductGallery } from "@/components/shop/product-gallery";
import { PurchasePanel } from "@/components/shop/purchase-panel";
import { ProductReviews } from "@/components/shop/product-reviews";
import { ProductRow } from "@/components/shop/product-row";
import { Stars } from "@/components/common/states";
import { PhaseTag, Chip } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShippingEstimator } from "@/components/shop/shipping-estimator";

export async function generateMetadata({ params }: PageProps<"/[locale]/san-pham/[slug]">) {
  const { locale, slug } = await params;
  const p = getProduct(await getCatalog(), slug);
  if (!p) return {};
  await getTranslations({ locale });
  return { title: tx(p, "name", locale), description: tx(p, "short_desc", locale), openGraph: { images: [p.images[0]] } };
}

export default function ProductPage({ params }: PageProps<"/[locale]/san-pham/[slug]">) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("detail");
  const tc = useTranslations("common");
  const th = useTranslations("home");
  const catalog = use(getCatalog());
  const p = getProduct(catalog, slug);
  if (!p || p.status !== "active") notFound();
  const cat = getCategoryById(catalog, p.category_id);
  const promo = p.promotion;
  const name = tx(p, "name", locale);

  return (
    <div className="container-page py-6">
      <nav aria-label={tc("breadcrumb")} className="mb-4 flex flex-wrap items-center gap-1 text-caption text-ink-subtle">
        <Link href="/" className="hover:text-primary">{tc("home")}</Link>
        <ChevronRight className="size-3.5" />
        {cat && (
          <>
            <Link href={`/danh-muc/${cat.slug}`} className="hover:text-primary">{tx(cat, "name", locale)}</Link>
            <ChevronRight className="size-3.5" />
          </>
        )}
        <span className="line-clamp-1 text-ink-muted">{name}</span>
      </nav>

      <div className="grid gap-6 rounded-lg border border-border bg-surface p-4 md:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
        <ProductGallery images={p.images} alt={name} />
        <div className="space-y-5">
          <div>
            <p className="mb-1 text-small text-ink-muted">{t("brand")}: <span className="font-medium text-primary">{p.brand}</span></p>
            <h1 className="text-h2 font-bold text-ink md:text-h1">{name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-small text-ink-muted">
              {p.rating_count > 0 && (
                <a href="#reviews" className="inline-flex items-center gap-1.5 hover:text-primary">
                  <span className="font-semibold text-ink">{p.rating_avg.toFixed(1)}</span>
                  <Stars value={p.rating_avg} size="md" />
                  <span className="underline-offset-4 hover:underline">{t("reviewsCount", { count: p.rating_count })}</span>
                </a>
              )}
              <span className="border-l border-border pl-3">{t("sold", { count: formatCompact(p.sold_count, locale) })}</span>
            </div>
            {promo && <Chip tone="danger" className="mt-3">{promo.name} · {t("promoEnds", { date: formatDate(promo.ends_at, locale) })}</Chip>}
          </div>

          <PurchasePanel product={p} />

          <div className="space-y-3 rounded-md border border-border p-4 text-small">
            <ShippingEstimator />
            <p className="flex gap-2 text-ink-muted"><Truck className="mt-0.5 size-4 shrink-0 text-primary" />{t("shipFree", { amount: formatVND(storeSettings.free_ship_threshold) })} · {t("shipEta")}</p>
            <p className="flex gap-2 text-ink-muted"><Banknote className="mt-0.5 size-4 shrink-0 text-primary" />{t("cod")}</p>
            <p className="flex gap-2 text-ink-muted"><RotateCcw className="mt-0.5 size-4 shrink-0 text-primary" />{t("returns", { days: storeSettings.return_days })}</p>
            <p className="flex gap-2 text-ink-muted"><BadgeCheck className="mt-0.5 size-4 shrink-0 text-primary" />{th("benefitGenuine")}</p>
          </div>

          <button type="button" className="inline-flex items-center gap-2 text-small font-medium text-ai-ink" disabled>
            <Sparkles className="size-4" /> {t("aiAsk")} <PhaseTag phase="V2" />
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-surface p-4 md:p-6">
        <Tabs defaultValue="desc">
          <TabsList>
            <TabsTrigger value="desc">{t("description")}</TabsTrigger>
            <TabsTrigger value="specs">{t("specs")}</TabsTrigger>
            <TabsTrigger value="reviews">{t("reviews")} ({p.rating_count})</TabsTrigger>
          </TabsList>
          <TabsContent value="desc">
            <div className="max-w-3xl space-y-3 whitespace-pre-line text-body text-ink">{tx(p, "description", locale)}</div>
          </TabsContent>
          <TabsContent value="specs">
            <table className="w-full max-w-2xl overflow-hidden rounded-md border border-border text-small">
              <tbody>
                <tr className="border-b border-border">
                  <th className="w-2/5 bg-surface-muted px-4 py-3 text-left font-medium text-ink-muted">{t("brand")}</th>
                  <td className="px-4 py-3 text-ink">{p.brand}</td>
                </tr>
                {p.specs.map((s, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <th className="bg-surface-muted px-4 py-3 text-left font-medium text-ink-muted">{tx(s, "name", locale)}</th>
                    <td className="px-4 py-3 text-ink">{tx(s, "value", locale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TabsContent>
          <TabsContent value="reviews">
            <div id="reviews"><ProductReviews product={p} /></div>
          </TabsContent>
        </Tabs>
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-h3 font-semibold">{t("related")}</h2>
        <ProductRow products={relatedProducts(catalog, p, 10)} />
      </section>
    </div>
  );
}
