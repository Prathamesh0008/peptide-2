"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { CategoryRecord, ProductRecord } from "@/server/queries";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 12;

/* Exact retralabs.in/products filter toolbar & 3-column cobalt-CTA catalog grid */
export function CatalogueBrowser({
  products,
  categories,
  initialCategory = "",
  basePath = "/shop",
}: {
  products: ProductRecord[];
  categories: CategoryRecord[];
  initialCategory?: string;
  basePath?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [searchDraft, setSearchDraft] = useState(params.get("q") ?? "");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const activeCategory = initialCategory || params.get("category") || "";
  const activeQuery = (params.get("q") ?? "").trim();
  const inStockOnly = params.get("inStock") === "true";
  const sort = params.get("sort") ?? "featured";

  function updateQuery(next: Record<string, string | null>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (!v) sp.delete(k);
      else sp.set(k, v);
    }
    const qs = sp.toString();
    router.push(qs ? `${basePath}?${qs}` : basePath, { scroll: false });
    setVisibleCount(PAGE_SIZE);
  }

  function clearFilters() {
    setSearchDraft("");
    router.push(basePath, { scroll: false });
    setVisibleCount(PAGE_SIZE);
  }

  const visible = products.slice(0, visibleCount);
  const hasFilters = Boolean(activeQuery || inStockOnly || sort !== "featured" || (!initialCategory && activeCategory));

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateQuery({ q: searchDraft.trim() || null });
          }}
          className="flex w-full max-w-xl items-center gap-2 rounded-full border border-stone-line bg-white p-2 shadow-sm"
        >
          <Search className="ml-2 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          <label htmlFor="catalogue-search" className="sr-only">
            Search packs, SKU or lot code
          </label>
          <input
            id="catalogue-search"
            type="search"
            value={searchDraft}
            onChange={(e) => setSearchDraft(e.target.value)}
            placeholder="Search packs or lots…"
            className="min-w-0 flex-1 bg-transparent px-2 text-base text-ink focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-cobalt px-6 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-cobalt-dark"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-4">
          {!initialCategory ? (
            <select
              aria-label="Category"
              value={activeCategory}
              onChange={(e) => updateQuery({ category: e.target.value || null })}
              className="rounded-full border border-stone-line bg-white px-4 py-2 text-xs font-semibold text-graphite"
            >
              <option value="">All collections</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name} ({c.productCount})
                </option>
              ))}
            </select>
          ) : null}

          <select
            aria-label="Sort order"
            value={sort}
            onChange={(e) => updateQuery({ sort: e.target.value === "featured" ? null : e.target.value })}
            className="rounded-full border border-stone-line bg-white px-4 py-2 text-xs font-semibold text-graphite"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A – Z</option>
          </select>

          <button
            type="button"
            aria-pressed={inStockOnly}
            onClick={() => updateQuery({ inStock: inStockOnly ? null : "true" })}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              inStockOnly
                ? "border-graphite bg-graphite text-white"
                : "border-stone-line bg-white text-graphite hover:border-cobalt"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>In stock</span>
          </button>

          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Clear</span>
            </button>
          ) : null}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="glass-surface rounded-2xl p-12 text-center">
          <p className="font-display text-2xl font-bold text-graphite">No matching packs found</p>
          <p className="mt-2 text-base text-ink-muted">Adjust your search keyword or clear active filters.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 rounded-full bg-cobalt px-6 py-2 text-xs font-semibold uppercase tracking-wider text-white"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {products.length > visibleCount ? (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-full border border-graphite px-8 py-4 text-xs font-semibold uppercase tracking-wider text-graphite hover:bg-graphite hover:text-white"
              >
                Load more packs ({products.length - visibleCount} remaining)
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
