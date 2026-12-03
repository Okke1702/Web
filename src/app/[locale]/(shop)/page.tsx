import { use } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { ArrowRight, BadgeCheck, Banknote, RotateCcw, Truck, Zap, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { searchProducts, visibleProducts, tx, isOnSale } from "@/features/catalog";
import { getCatalog } from "@/features/catalog-server";
import { ProductRow } from "@/components/shop/product-row";
import { ProductGrid } from "@/components/shop/product-card";
import { Countdown } from "@/components/shop/countdown";
import { SectionHeader } from "@/components/common/states";
import { CategoryIcon } from "@/components/common/icon";
import { PhaseTag } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { formatVND } from "@/lib/money";

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("home");
  const tc = useTranslations("common");

  const cat = use(getCatalog());
  const { categories } = cat;
  const sale = visibleProducts(cat).filter(isOnSale);
  const best = searchProducts(cat, { sort: "best" }).slice(0, 10);
  const newest = searchProducts(cat, { sort: "newest" }).slice(0, 10);
  const top = searchProducts(cat, { sort: "popular" }).filter((p) => p.rating_avg >= 4.7).slice(0, 10);
  const flash = ["dep-quai-ngang-eva", "sac-du-phong-20000mah", "binh-nuoc-the-thao-1l", "son-duong-moi-mat-ong", "chuot-khong-day-im-lang"].map((s) => visibleProducts(cat).find((p) => p.slug === s)).filter((p) => !!p);
  const forYou = visibleProducts(cat).filter((_, i) => i % 4 === 1).slice(0, 5);
  const saleEnds = sale.map((p) => p.promotion!.ends_at).sort()[0];
  const heroPicks = ["ao-so-mi-linen-tay-dai", "noi-chien-khong-dau-5l", "ca-phe-rang-xay-da-lat"].map((s) => visibleProducts(cat).find((p) => p.slug === s)).filter((p) => !!p);
  // Nếu sản phẩm nổi bật bị ẩn/xóa thì lấy 3 sản phẩm bán chạy
  const hero = heroPicks.length === 3 ? heroPicks : best.slice(0, 3);

  const benefits = [
    { icon: Truck, label: t("benefitShip") },
    { icon: Banknote, label: t("benefitCod") },
    { icon: RotateCcw, label: t("benefitReturn") },
    { icon: BadgeCheck, label: t("benefitGenuine") },
  ];

  return (
    <div className="space-y-10 pb-6 md:space-y-14">
      {/* HERO */}
      <section className="bg-surface">
        <div className="container-page grid items-center gap-8 py-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:py-12">
          <div className="order-2 md:order-1">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-danger-soft px-3 py-1 text-small font-semibold text-danger-ink">
              <Zap className="size-4" /> {t("heroEyebrow")} · -20%
            </p>
            <h1 className="text-balance text-h1 font-bold tracking-tight text-ink md:text-[44px] md:leading-[52px]">{t("heroTitle")}</h1>
            <p className="mt-4 max-w-xl text-body text-ink-muted">{t("heroText")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/tim-kiem" className={buttonVariants({ size: "lg" })}>{t("heroCta")} <ArrowRight /></Link>
              <Link href="/tim-kiem?sale=1" className={buttonVariants({ size: "lg", variant: "secondary" })}>{t("heroSecondary")}</Link>
            </div>
          </div>
          <div className="order-1 grid aspect-[5/4] grid-cols-5 grid-rows-6 gap-3 md:order-2">
            <Link href={`/san-pham/${hero[0].slug}`} className="relative col-span-3 row-span-6 overflow-hidden rounded-lg bg-surface-sunken">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero[0].images[0]} alt={tx(hero[0], "name", locale)} className="size-full object-cover" />
              <span className="absolute bottom-3 left-3 right-3 rounded-sm bg-surface/95 px-3 py-2 text-small shadow-raise">
                <span className="line-clamp-1 font-medium text-ink">{tx(hero[0], "name", locale)}</span>
                <span className="font-semibold text-danger-ink">-20%</span>
              </span>
            </Link>
            {hero.slice(1).map((p) => (
              <Link key={p.id} href={`/san-pham/${p.slug}`} className="col-span-2 row-span-3 overflow-hidden rounded-lg bg-surface-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.images[1]} alt={tx(p, "name", locale)} className="size-full object-cover" />
              </Link>
            ))}
          </div>
        </div>
        <div className="border-t border-border">
          <ul className="container-page grid grid-cols-2 gap-y-3 py-4 md:grid-cols-4">
            {benefits.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-small font-medium text-ink"><Icon className="size-5 shrink-0 text-primary" />{label}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* DANH MỤC NỔI BẬT */}
      <section className="container-page">
        <SectionHeader title={t("featuredCategories")} />
        <div className="grid grid-cols-4 gap-2 md:grid-cols-8 md:gap-3">
          {categories.map((c) => (
            <Link key={c.id} href={`/danh-muc/${c.slug}`} className="group flex flex-col items-center gap-2 rounded-md border border-border bg-surface p-3 text-center transition-colors hover:border-primary/40">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary-soft text-primary-ink transition-transform duration-200 group-hover:scale-105 md:size-14">
                <CategoryIcon name={c.icon} className="size-6" />
              </span>
              <span className="line-clamp-2 text-caption font-medium text-ink md:text-small">{tx(c, "name", locale)}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ĐANG KHUYẾN MÃI */}
      {sale.length > 0 && (
      <section className="container-page">
        <div className="rounded-lg border border-danger/20 bg-surface p-4 md:p-6">
          <SectionHeader
            title={t("onSale")}
            eyebrow={<span className="hidden items-center gap-2 text-small text-ink-muted sm:inline-flex">{t("onSaleNote")} <Countdown until={saleEnds} tone="danger" showDays daysLabel={t("days")} /></span>}
            action={<Link href="/tim-kiem?sale=1" className="inline-flex items-center gap-1 text-small font-medium text-primary hover:underline">{tc("seeAll")} <ArrowRight className="size-4" /></Link>}
          />
          <ProductRow products={sale} />
        </div>
      </section>

      )}

      {/* FLASH SALE — V3 */}
      <section className="container-page" aria-describedby="flash-note">
        <div className="relative rounded-lg border border-dashed border-warning/60 bg-warning-soft/40 p-4 md:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h2 className="inline-flex items-center gap-2 text-h3 font-bold text-ink md:text-h2"><Zap className="size-6 fill-warning text-warning" />{t("flashSale")}</h2>
            <PhaseTag phase="V3" />
            <span className="inline-flex items-center gap-2 text-small text-ink-muted">{t("flashSaleEnds")} <Countdown until="2026-12-31T21:00:00+07:00" showDays daysLabel={t("days")} /></span>
          </div>
          <p id="flash-note" className="sr-only">{tc("notInMvp", { phase: "V3" })}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {flash.map((p, i) => {
              const total = 50;
              const sold = [42, 31, 18, 45, 9][i];
              return (
                <div key={p.id} className="rounded-md border border-border bg-surface p-2 opacity-90">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.images[0]} alt="" className="aspect-square w-full rounded-sm object-cover" />
                  <p className="mt-2 line-clamp-1 text-small text-ink">{tx(p, "name", locale)}</p>
                  <p className="text-h4 font-semibold text-danger-ink tabular-nums">{formatVND(Math.round((p.variants[0].price * 0.6) / 1000) * 1000)}</p>
                  <div className="mt-1.5 h-4 overflow-hidden rounded-full bg-danger-soft">
                    <div className="flex h-full items-center justify-center rounded-full bg-danger text-[10px] font-semibold text-white" style={{ width: `${(sold / total) * 100}%` }}>
                      {t("flashSaleSold", { sold, total })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BÁN CHẠY */}
      <section className="container-page">
        <SectionHeader title={t("bestSellers")} action={<Link href="/tim-kiem?sort=best" className="inline-flex items-center gap-1 text-small font-medium text-primary hover:underline">{tc("seeAll")} <ArrowRight className="size-4" /></Link>} />
        <ProductGrid products={best} />
      </section>

      {/* BANNER KHUYẾN MÃI */}
      <section className="container-page grid gap-4 md:grid-cols-2">
        <Link href="/tim-kiem" className="group flex items-center justify-between gap-4 overflow-hidden rounded-lg bg-primary p-6 text-on-primary">
          <div>
            <p className="text-h3 font-bold">{t("promoBannerTitle")}</p>
            <p className="mt-1 text-small opacity-90">{t("promoBannerText")}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-small font-semibold underline-offset-4 group-hover:underline">{t("promoBannerCta")} <ArrowRight className="size-4" /></span>
          </div>
          <Truck className="size-20 shrink-0 opacity-80" strokeWidth={1.2} />
        </Link>
        <Link href="/danh-muc/thuc-pham" className="group flex items-center justify-between gap-4 overflow-hidden rounded-lg border border-border bg-surface p-6">
          <div>
            <p className="text-h3 font-bold text-ink">{t("promo2Title")}</p>
            <p className="mt-1 text-small text-ink-muted">{t("promo2Text")}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-small font-semibold text-primary group-hover:underline">{t("promo2Cta")} <ArrowRight className="size-4" /></span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mock/products/gao-st25-1.svg" alt="" className="size-24 shrink-0 rounded-md object-cover" />
        </Link>
      </section>

      {/* MỚI VỀ */}
      <section className="container-page">
        <SectionHeader title={t("newArrivals")} action={<Link href="/tim-kiem?sort=newest" className="inline-flex items-center gap-1 text-small font-medium text-primary hover:underline">{tc("seeAll")} <ArrowRight className="size-4" /></Link>} />
        <ProductRow products={newest} />
      </section>

      {/* ĐÁNH GIÁ CAO */}
      <section className="container-page">
        <SectionHeader title={t("topRated")} />
        <ProductRow products={top} />
      </section>

      {/* CÓ THỂ BẠN THÍCH — V2 */}
      <section className="container-page">
        <div className="rounded-lg border border-dashed border-ai/40 bg-ai-soft/30 p-4 md:p-6">
          <SectionHeader title={t("forYou")} eyebrow={<><Sparkles className="size-5 text-ai" /><PhaseTag phase="V2" /></>} />
          <p className="-mt-2 mb-4 text-small text-ink-muted">{t("forYouNote")}</p>
          <ProductGrid products={forYou} />
        </div>
      </section>
    </div>
  );
}

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "common" });
  return { title: { absolute: `${t("storeName")} — ${t("tagline")}` } };
}
