"use client";

import Link from "next/link";
import { useStore } from "@/components/providers/StoreProviders";
import { ProductCard } from "@/features/catalogue/ProductCard";
import type { ProductRecord } from "@/server/queries";

export function SavedPacksClient({ products }: { products: ProductRecord[] }) {
  const { savedSlugs, hydrated } = useStore();
  if (!hydrated) return <p className="text-sm text-ink-muted">Loading saved packs…</p>;

  const saved = products.filter((p) => savedSlugs.includes(p.slug));
  if (saved.length === 0) {
    return (
      <div className="border border-stone-line bg-white p-12 text-center">
        <h2 className="font-display text-xl font-semibold text-ink">
          No saved packs yet
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Use the bookmark button on any product card to pin packs locally in this browser.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block bg-graphite px-5 py-2.5 text-sm font-semibold text-cyan-bright"
        >
          Browse catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {saved.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
