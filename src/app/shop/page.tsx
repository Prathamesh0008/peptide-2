import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogueBrowser } from "@/features/catalogue/CatalogueBrowser";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Shop Catalogue",
  description: "Browse fictional Kova Lab research-peptide reference packs in INR.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const category = typeof sp.category === "string" ? sp.category : "";
  const inStockOnly = sp.inStock === "true";
  const sortParam = typeof sp.sort === "string" ? sp.sort : "featured";
  const sort =
    sortParam === "price_asc" ||
    sortParam === "price_desc" ||
    sortParam === "name_asc"
      ? sortParam
      : "featured";

  const products = getProducts({
    search: q,
    categorySlug: category || undefined,
    inStockOnly,
    sort,
  });
  const categories = getCategories();

  return (
    <div className="bg-stone-bg">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Breadcrumbs items={[{ label: "Products" }]} />
            <span className="rounded-full bg-ice px-2 py-1 font-mono text-xs font-semibold text-cobalt tabular-nums">
              {products.length} Packs
            </span>
          </div>
          <h1 className="font-display text-5xl font-bold tracking-tight text-graphite">
            Products
          </h1>
          <p className="max-w-2xl text-base text-ink-muted">
            Analytical reference packs with live stock counts and per-batch sample documentation. Switch pack sizes directly on any card.
          </p>
        </div>
        <Suspense fallback={<p className="text-base text-ink-muted">Loading catalogue…</p>}>
          <CatalogueBrowser products={products} categories={categories} />
        </Suspense>
      </section>
    </div>
  );
}
