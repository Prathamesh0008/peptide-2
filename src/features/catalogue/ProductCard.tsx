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
  const initialVariant =
    product.variants.find((v) => v.stockQty > 0) ?? product.variants[0];
  const [selectedId, setSelectedId] = useState(initialVariant?.id ?? "");
  const activeVariant =
    product.variants.find((v) => v.id === selectedId) ?? initialVariant;

  if (!activeVariant) return null;

  const soldOut = activeVariant.stockQty === 0;
  const lowStock =
    activeVariant.stockQty > 0 &&
    activeVariant.stockQty <= activeVariant.lowStockThreshold;
  const saved = isSaved(product.slug);

  const handleQuickAdd = () => {
    if (soldOut) return;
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
    );
  };

  return (
    <article className="flex h-full flex-col border border-stone-line bg-white transition-colors hover:border-graphite">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-stone-line bg-graphite">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.imageUrl}
            alt={`${product.name} fictional pack mockup`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="bg-graphite/90 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-bright">
            {product.categoryCode}
          </span>
          {product.document?.status === "available" ? (
            <span className="inline-flex items-center gap-1 bg-stone-bg/95 px-2 py-1 font-mono text-[10px] font-semibold text-ink">
              <FileText className="h-3 w-3 text-cyan-deep" aria-hidden="true" />
              PDF
            </span>
          ) : (
            <span className="bg-stone-bg/90 px-2 py-1 font-mono text-[10px] font-medium text-ink-muted">
              Doc pending
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleSaved(product.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center border transition-colors ${
            saved
              ? "border-cyan-bright bg-graphite text-cyan-bright"
              : "border-graphite-line bg-graphite/75 text-stone-bg hover:border-cyan-bright"
          }`}
        >
          <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              {product.shortCode} · {product.categoryName}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink">
              <Link href={`/products/${product.slug}`} className="hover:text-cyan-deep">
                {product.name}
              </Link>
            </h3>
          </div>
        </div>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">
          {product.shortDescription}
        </p>

        {/* Inline variant chips */}
        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label={`Pack options for ${product.name}`}>
          {product.variants.map((variant) => {
            const active = variant.id === activeVariant.id;
            const oos = variant.stockQty === 0;
            return (
              <button
                key={variant.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(variant.id)}
                className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-graphite bg-graphite text-cyan-bright"
                    : oos
                      ? "border-stone-line bg-stone-panel text-ink-muted line-through hover:border-ink-muted"
                      : "border-stone-line bg-stone-bg text-ink hover:border-graphite"
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-stone-line pt-4 mt-5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-semibold tabular-nums text-ink">
                {formatInr(activeVariant.pricePaise)}
              </span>
              {activeVariant.compareAtPaise &&
              activeVariant.compareAtPaise > activeVariant.pricePaise ? (
                <span className="text-xs text-ink-muted line-through tabular-nums">
                  {formatInr(activeVariant.compareAtPaise)}
                </span>
              ) : null}
            </div>
            <p
              className={`mt-0.5 text-[11px] font-medium ${
                soldOut
                  ? "text-red-700"
                  : lowStock
                    ? "text-amber-700"
                    : "text-cyan-deep"
              }`}
            >
              {soldOut
                ? "Out of stock"
                : lowStock
                  ? `Low stock · ${activeVariant.stockQty} left`
                  : `In stock · ${activeVariant.stockQty} left`}
            </p>
          </div>

          {soldOut ? (
            <Link
              href={`/products/${product.slug}#restock`}
              className="border border-stone-line bg-stone-panel px-3.5 py-2 text-xs font-semibold text-ink hover:border-graphite"
            >
              Restock alert
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-graphite px-3.5 py-2 text-xs font-semibold text-stone-bg transition-colors hover:bg-cyan-deep hover:text-white"
            >
              Quick add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
