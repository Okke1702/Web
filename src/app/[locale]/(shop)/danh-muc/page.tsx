import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { tx, visibleProducts } from "@/features/catalog";
import { getCatalog } from "@/features/catalog-server";
import { CategoryIcon } from "@/components/common/icon";

/** Trang tất cả danh mục — mở từ nút "Danh mục" ở thanh menu dưới đáy (điện thoại). */
export default function CategoriesPage({ params }: PageProps<"/[locale]/danh-muc">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("header");
  const tl = useTranslations("listing");
  const cat = use(getCatalog());
  const { categories } = cat;
  return (
    <div className="container-page py-6">
      <h1 className="mb-4 text-h2 font-bold">{t("allCategories")}</h1>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const n = visibleProducts(cat).filter((p) => p.category_id === c.id).length;
          return (
            <li key={c.id}>
              <Link href={`/danh-muc/${c.slug}`} className="flex items-center gap-4 rounded-md border border-border bg-surface p-4 hover:border-primary/40">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary-soft text-primary-ink"><CategoryIcon name={c.icon} className="size-6" /></span>
                <span className="flex-1">
                  <span className="block font-medium text-ink">{tx(c, "name", locale)}</span>
                  <span className="text-small text-ink-subtle">{tl("count", { count: n })}</span>
                </span>
                <ChevronRight className="size-5 text-ink-subtle" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
