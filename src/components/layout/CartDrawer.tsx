"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotalPaise,
    cartOpen,
    setCartOpen,
    updateQty,
    removeItem,
  } = useStore();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!cartOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-graphite/60 backdrop-blur-[2px]">
      <div
        className="flex-1"
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="flex h-full w-full max-w-md flex-col border-l border-stone-line bg-stone-bg shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-stone-line bg-graphite px-6 py-4 text-stone-bg">
          <div>
            <h2 className="font-display text-base font-semibold tracking-wide">
              Your Cart ({itemCount})
            </h2>
            <p className="font-mono text-xs text-cyan-bright">
              FICTIONAL DEMO TOTALS · INR
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart drawer"
            className="p-2 text-stone-bg/80 transition-colors hover:text-cyan-bright"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-base font-medium text-ink">
                No packs added yet
              </p>
              <p className="mt-2 max-w-xs text-base text-ink-muted">
                Choose a reference pack and select a variant to estimate INR totals and volume tiers.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="mt-6 bg-graphite px-6 py-2 text-base font-medium text-stone-bg hover:bg-graphite-soft"
              >
                Explore catalogue
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-stone-line">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-4 py-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-stone-line bg-graphite">
                    <Image
                      src={item.imageUrl}
                      alt={item.productName}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.productSlug}`}
                        onClick={() => setCartOpen(false)}
                        className="truncate text-base font-semibold text-ink hover:text-cyan-deep"
                      >
                        {item.productName}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label={`Remove ${item.productName} ${item.variantLabel}`}
                        className="p-1 text-ink-muted hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-ink-muted">
                      {item.variantLabel} · <span className="font-mono">{item.sku}</span>
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div className="inline-flex items-center border border-stone-line bg-white">
                        <button
                          type="button"
                          onClick={() => updateQty(item.variantId, item.qty - 1)}
                          aria-label={`Decrease quantity for ${item.productName}`}
                          className="p-2 text-ink hover:bg-stone-panel"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[2rem] text-center text-xs font-semibold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.variantId, item.qty + 1)}
                          aria-label={`Increase quantity for ${item.productName}`}
                          className="p-2 text-ink hover:bg-stone-panel"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-base font-semibold tabular-nums text-ink">
                        {formatInr(item.unitPricePaise * item.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-stone-line bg-white p-6">
            <div className="flex items-center justify-between text-base">
              <span className="text-ink-muted">Estimated subtotal (before tier discounts)</span>
              <span className="font-display text-base font-semibold tabular-nums text-ink">
                {formatInr(subtotalPaise)}
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Exact discounts, GST share and shipping are recalculated on the server at cart & checkout.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href="/cart"
                onClick={() => setCartOpen(false)}
                className="border border-stone-line bg-stone-bg px-4 py-2 text-center text-base font-medium text-ink hover:border-graphite"
              >
                View cart
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="bg-graphite px-4 py-2 text-center text-base font-semibold text-cyan-bright hover:bg-graphite-soft"
              >
                Checkout
              </Link>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
