"use client";
import * as React from "react";
import type { Catalog } from "./catalog";

const CatalogContext = React.createContext<Catalog | null>(null);

/** Đưa dữ liệu danh mục/sản phẩm (tải ở máy chủ) xuống các thành phần chạy trên trình duyệt. */
export function CatalogProvider({ value, children }: { value: Catalog; children: React.ReactNode }) {
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): Catalog {
  const c = React.useContext(CatalogContext);
  if (!c) throw new Error("useCatalog phải nằm trong CatalogProvider");
  return c;
}
