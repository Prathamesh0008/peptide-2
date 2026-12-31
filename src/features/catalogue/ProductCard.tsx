"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bookmark, FileText } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

export function ProductCard({ product }: { product: ProductRecord }) {
  const { addItem, toggleSaved, isSaved } = useStore();
  const initialVariant = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0];
  const [selectedId, setSelectedId] = useState(initialVariant?.id ?? "");
  const activeVariant = product.variants.find((v) => v.id === selectedId) ?? initialVariant;
  if (!activeVariant) return null;

  const soldOut = activeVariant.stockQty === 0;
  const lowStock = activeVariant.stockQty > 0 && activeVariant.stockQty <= activeVariant.lowStockThreshold;
  const saved = isSaved(product.slug);

  return (
    <article className="glass-card flex h-full flex-col overflow-hidden rounded-2xl transition-all hover:border-cobalt">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-panel">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.imageUrl}
            alt={`${product.name} studio photograph`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="glass-pill rounded-full px-4 py-2 font-mono text-xs font-bold uppercase text-cobalt">
            {product.categoryCode}
          </span>
          {product.document?.status === "available" ? (
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold text-ink">
              <FileText className="h-4 w-4 text-cobalt" aria-hidden="true" />
              PDF
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => toggleSaved(product.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`glass-pill absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
            saved ? "border-cobalt bg-cobalt text-white" : "text-ink hover:border-cobalt"
          }`}
        >
          <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            {product.shortCode} · {product.categoryName}
          </p>
          <h3 className="font-display text-2xl font-bold text-ink">
            <Link href={`/products/${product.slug}`} className="hover:text-cobalt">
              {product.name}
            </Link>
          </h3>
          <p className="line-clamp-2 text-base text-ink-muted">
            {product.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={`Pack options for ${product.name}`}>
          {product.variants.map((variant) => {
            const active = variant.id === activeVariant.id;
            const oos = variant.stockQty === 0;
            return (
              <button
                key={variant.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(variant.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-graphite text-white"
                    : oos
                      ? "bg-stone-panel text-ink-muted line-through"
                      : "glass-pill text-ink hover:border-cobalt"
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-stone-line pt-4">
          <div>
            <p className="font-display text-2xl font-bold tabular-nums text-ink">
              {formatInr(activeVariant.pricePaise)}
            </p>
            <p className={`text-xs font-semibold ${soldOut ? "text-red-700" : lowStock ? "text-amber-700" : "text-cobalt"}`}>
              {soldOut ? "Out of stock" : lowStock ? `Low · ${activeVariant.stockQty} left` : `In stock · ${activeVariant.stockQty}`}
            </p>
          </div>
          {soldOut ? (
            <Link href={`/products/${product.slug}#restock`} className="rounded-full border border-stone-line bg-white px-4 py-2 text-xs font-semibold text-ink hover:border-graphite">
              Restock alert
            </Link>
          ) : (
            <button
              type="button"
              onClick={() =>
                addItem({
                  variantId: activeVariant.id, productId: product.id, productSlug: product.slug,
                  productName: product.name, variantLabel: activeVariant.label, sku: activeVariant.sku,
                  imageUrl: activeVariant.imageUrl || product.imageUrl, unitPricePaise: activeVariant.pricePaise,
                }, 1, true)
              }
              className="rounded-full bg-graphite px-6 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-cobalt"
            >
              Quick add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
