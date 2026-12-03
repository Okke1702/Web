import { use } from "react";
import { notFound } from "next/navigation";
import { products } from "@/mocks/data";
import { ProductForm } from "@/components/admin/product-form";

export default function EditProductPage({ params }: PageProps<"/[locale]/admin/san-pham/[id]">) {
  const { id } = use(params);
  const p = products.find((x) => x.id === id);
  if (!p) notFound();
  return <ProductForm product={p} />;
}
