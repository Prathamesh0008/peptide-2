"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

/* Clean white catalog card with cobalt accent badge, cobalt active pack chip, and full-width cobalt Add to cart CTA (retralabs.in architecture) */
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
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl p-4 transition-all hover:border-cobalt hover:shadow-xl">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-stone-panel">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={`${product.imageUrl}?v=3`}
            unoptimized
            alt={`${product.name} studio photograph`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </Link>
        <span className={`absolute left-2 top-2 rounded-md px-2 py-1 font-mono text-xs font-bold uppercase text-white ${soldOut ? "bg-graphite" : lowStock ? "bg-amber-600" : "bg-cobalt"}`}>
          {soldOut ? "SOLD OUT" : lowStock ? `LOW · ${activeVariant.stockQty}` : product.document?.status === "available" ? "PDF READY" : product.categoryCode}
        </span>
        <button
          type="button"
          onClick={() => toggleSaved(product.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition-colors ${
            saved
              ? "border-cobalt bg-cobalt text-white"
              : "border-stone-line bg-white/90 text-ink-muted hover:border-cobalt hover:text-cobalt"
          }`}
        >
          <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-4 pt-4">
        <div>
          <h3 className="font-display text-base font-bold text-ink">
            <Link href={`/products/${product.slug}`} className="hover:text-cobalt">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 font-mono text-xs text-ink-muted">{product.shortCode}</p>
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
                className={`rounded-md border px-2 py-1 font-mono text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "border-cobalt bg-cobalt text-white"
                    : oos
                      ? "border-stone-line bg-stone-panel text-ink-muted line-through"
                      : "border-stone-line bg-white text-ink hover:border-cobalt"
                }`}
              >
                {variant.label.replace(/ pack$/i, "")}
              </button>
            );
          })}
        </div>

        <div className="mt-auto space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-2xl font-bold tabular-nums text-graphite">
              {formatInr(activeVariant.pricePaise)}
            </span>
            <span className={`font-mono text-xs font-semibold uppercase ${soldOut ? "text-red-700" : lowStock ? "text-amber-700" : "text-emerald-700"}`}>
              {soldOut ? "Unavailable" : lowStock ? "Low stock" : "In stock"}
            </span>
          </div>

          {soldOut ? (
            <Link
              href={`/products/${product.slug}#restock`}
              className="flex h-10 w-full items-center justify-center rounded-lg border border-stone-line bg-stone-panel text-xs font-semibold text-ink transition-colors hover:border-graphite"
            >
              Notify when available
            </Link>
          ) : (
            <button
              type="button"
              onClick={() =>
                addItem(
                  {
                    variantId: activeVariant.id,
                    productId: product.id,
                    productSlug: product.slug,
                    productName: product.name,
                    variantLabel: activeVariant.label,
                    sku: activeVariant.sku,
                    imageUrl: activeVariant.imageUrl || product.imageUrl,
                    unitPricePaise: activeVariant.pricePaise,
                  },
                  1,
                  true
                )
              }
              className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-cobalt text-xs font-semibold text-white transition-colors hover:bg-cobalt-dark"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span>Add to cart</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
