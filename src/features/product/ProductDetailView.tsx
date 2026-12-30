"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bookmark, Download, FileWarning, Minus, Plus } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { siteConfig } from "@/config/site";
import { formatInr, getTierForQty } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";
import { ProductCard } from "@/features/catalogue/ProductCard";

export function ProductDetailView({
  product,
  related,
}: {
  product: ProductRecord;
  related: ProductRecord[];
}) {
  const { addItem, toggleSaved, isSaved } = useStore();
  const initialVariant =
    product.variants.find((v) => v.stockQty > 0) ?? product.variants[0]!;
  const [selectedId, setSelectedId] = useState(initialVariant.id);
  const [activeImage, setActiveImage] = useState(product.gallery[0] ?? product.imageUrl);
  const [qty, setQty] = useState(1);

  const [restockEmail, setRestockEmail] = useState("");
  const [restockState, setRestockState] = useState<{ kind: "idle" | "busy" | "ok" | "err"; msg: string }>({
    kind: "idle",
    msg: "",
  });

  const variant =
    product.variants.find((v) => v.id === selectedId) ?? initialVariant;
  const soldOut = variant.stockQty === 0;
  const lowStock =
    variant.stockQty > 0 && variant.stockQty <= variant.lowStockThreshold;
  const tier = getTierForQty(qty);
  const lineSubtotal = variant.pricePaise * qty;
  const lineTotal =
    lineSubtotal - Math.round((lineSubtotal * tier.discountPercent) / 100);
  const saved = isSaved(product.slug);

  const handleAdd = () => {
    if (soldOut) return;
    addItem(
      {
        variantId: variant.id,
        productId: product.id,
        productSlug: product.slug,
        productName: product.name,
        variantLabel: variant.label,
        sku: variant.sku,
        imageUrl: variant.imageUrl || product.imageUrl,
        unitPricePaise: variant.pricePaise,
      },
      qty,
      true
    );
  };

  async function submitRestock(e: React.FormEvent) {
    e.preventDefault();
    setRestockState({ kind: "busy", msg: "" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "restock",
          email: restockEmail,
          variantId: variant.id,
          subject: `Restock: ${product.name} (${variant.label})`,
          message: `Requested alert for SKU ${variant.sku}.`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRestockState({ kind: "err", msg: data.error || "Could not save alert." });
        return;
      }
      setRestockState({ kind: "ok", msg: data.message });
      setRestockEmail("");
    } catch {
      setRestockState({ kind: "err", msg: "Network error. Please retry." });
    }
  }

  return (
    <div className="pb-20 sm:pb-0">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square w-full overflow-hidden border border-stone-line bg-graphite">
            <Image
              src={activeImage}
              alt={`${product.name} illustration`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
          {product.gallery.length > 1 ? (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  aria-label={`View image ${i + 1} for ${product.name}`}
                  className={`relative aspect-square overflow-hidden border bg-graphite ${
                    activeImage === img
                      ? "border-cyan-deep ring-2 ring-cyan-deep"
                      : "border-stone-line hover:border-graphite"
                  }`}
                >
                  <Image src={img} alt="" fill sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Buy box */}
        <div className="lg:col-span-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-deep">
                {product.shortCode} · {product.categoryName}
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => toggleSaved(product.slug)}
              aria-pressed={saved}
              aria-label={saved ? "Remove from saved packs" : "Save pack"}
              className={`flex h-10 w-10 shrink-0 items-center justify-center border ${
                saved
                  ? "border-graphite bg-graphite text-cyan-bright"
                  : "border-stone-line bg-white text-ink hover:border-graphite"
              }`}
            >
              <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {product.description}
          </p>

          <div className="mt-6 border border-stone-line bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-semibold tabular-nums text-ink">
                  {formatInr(variant.pricePaise)}
                </span>
                {variant.compareAtPaise && variant.compareAtPaise > variant.pricePaise ? (
                  <span className="text-sm text-ink-muted line-through tabular-nums">
                    {formatInr(variant.compareAtPaise)}
                  </span>
                ) : null}
              </div>
              <span
                className={`font-mono text-xs font-semibold uppercase tracking-[0.1em] ${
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
                    ? `Low stock (${variant.stockQty})`
                    : `In stock (${variant.stockQty})`}
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Demo INR pricing · Inclusive of {siteConfig.pricing.gstRatePercent}% sample GST display · SKU{" "}
              <span className="font-mono text-ink">{variant.sku}</span>
            </p>

            {/* Variant selector */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                Select pack variant
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {product.variants.map((v) => {
                  const active = v.id === variant.id;
                  const oos = v.stockQty === 0;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedId(v.id);
                        setQty(1);
                        setRestockState({ kind: "idle", msg: "" });
                      }}
                      className={`border p-3 text-left transition-colors ${
                        active
                          ? "border-graphite bg-graphite text-stone-bg"
                          : oos
                            ? "border-stone-line bg-stone-panel text-ink-muted hover:border-ink-muted"
                            : "border-stone-line bg-stone-bg text-ink hover:border-graphite"
                      }`}
                    >
                      <span className="block text-sm font-semibold">{v.label}</span>
                      <span
                        className={`mt-0.5 block text-xs tabular-nums ${
                          active ? "text-cyan-bright" : "text-ink-muted"
                        }`}
                      >
                        {oos ? "Sold out" : formatInr(v.pricePaise)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Volume tier guide */}
            <div className="mt-5 border-t border-stone-line pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                Pack volume tiers (demo)
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {siteConfig.pricing.volumeTiers.map((t) => (
                  <div
                    key={t.minQty}
                    className={`border px-2.5 py-2 text-center text-xs ${
                      tier.minQty === t.minQty
                        ? "border-cyan-deep bg-cyan-deep/10 font-semibold text-ink"
                        : "border-stone-line bg-stone-bg text-ink-muted"
                    }`}
                  >
                    <span className="block tabular-nums">{t.minQty}+ qty</span>
                    <span className="font-mono text-[11px]">
                      {t.discountPercent === 0 ? "Standard" : `-${t.discountPercent}%`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {soldOut ? (
              <form
                id="restock"
                onSubmit={submitRestock}
                className="mt-6 border border-amber-700/30 bg-amber-50 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-900">
                  Unavailable · Request restock alert
                </p>
                <p className="mt-1 text-xs text-amber-900/80">
                  Purchase is blocked while stock is zero. Enter an email to log a demo restock alert in SQLite & local outbox.
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="restock-email" className="sr-only">
                    Email for restock alert
                  </label>
                  <input
                    id="restock-email"
                    type="email"
                    required
                    value={restockEmail}
                    onChange={(e) => setRestockEmail(e.target.value)}
                    placeholder="research@example.com"
                    className="flex-1 border border-stone-line bg-white px-3 py-2 text-sm text-ink"
                  />
                  <button
                    type="submit"
                    disabled={restockState.kind === "busy"}
                    className="bg-graphite px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-stone-bg hover:bg-graphite-soft disabled:opacity-60"
                  >
                    {restockState.kind === "busy" ? "Saving…" : "Notify me"}
                  </button>
                </div>
                {restockState.msg ? (
                  <p
                    role="status"
                    className={`mt-2 text-xs ${
                      restockState.kind === "err" ? "text-red-700" : "text-cyan-deep"
                    }`}
                  >
                    {restockState.msg}
                  </p>
                ) : null}
              </form>
            ) : (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-stone-line bg-stone-bg">
                  <button
                    type="button"
                    onClick={() => setQty((n) => Math.max(1, n - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-ink hover:bg-stone-panel"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((n) => Math.min(variant.stockQty, n + 1))}
                    aria-label="Increase quantity"
                    className="p-3 text-ink hover:bg-stone-panel"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 bg-graphite px-6 py-3.5 text-sm font-semibold text-cyan-bright transition-colors hover:bg-graphite-soft"
                >
                  Add {qty} to cart · <span className="tabular-nums">{formatInr(lineTotal)}</span>
                </button>
              </div>
            )}
          </div>

          {/* Batch documentation card */}
          <div className="mt-6 border border-stone-line bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Batch Documentation (Sample)
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-ink">
                  {product.document?.batchCode || product.batchCode || "No linked batch yet"}
                </p>
              </div>
              {product.document?.status === "available" ? (
                <a
                  href={`/api/documents/${product.document.id}/pdf`}
                  className="inline-flex items-center gap-2 border border-graphite bg-stone-bg px-3.5 py-2 text-xs font-semibold text-ink hover:bg-graphite hover:text-cyan-bright"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Sample PDF
                </a>
              ) : (
                <Link
                  href={`/lab-results?request=${encodeURIComponent(
                    product.batchCode || product.shortCode
                  )}#request`}
                  className="inline-flex items-center gap-2 border border-amber-700/40 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:border-amber-700"
                >
                  <FileWarning className="h-3.5 w-3.5" aria-hidden="true" />
                  Request batch PDF
                </Link>
              )}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              {product.document?.status === "available"
                ? `Sample field: ${product.document.purityDemoValue} · Issued ${product.document.issuedDate}. Watermarked synthetic record only.`
                : "No downloadable sample PDF is currently available for this demo item."}
            </p>
          </div>

          {/* Specs */}
          <div className="mt-6 border border-stone-line bg-white p-5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Specifications (Demo)
            </h2>
            <dl className="mt-3 divide-y divide-stone-line text-sm">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="text-right font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 ? (
        <section className="mt-16 border-t border-stone-line pt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Related reference packs
            </h2>
            <Link href="/shop" className="text-sm font-medium text-cyan-deep underline underline-offset-4">
              View all
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Mobile purchase bar — sits safely inside normal page bottom offset without covering text */}
      {!soldOut ? (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-graphite-line bg-graphite px-4 py-3 text-stone-bg lg:hidden">
          <div>
            <p className="text-[11px] text-stone-bg/70">{variant.label}</p>
            <p className="font-display text-base font-semibold tabular-nums">
              {formatInr(lineTotal)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="bg-cyan-bright px-5 py-2.5 text-xs font-semibold text-graphite"
          >
            Add {qty} to cart
          </button>
        </div>
      ) : null}
    </div>
  );
}
