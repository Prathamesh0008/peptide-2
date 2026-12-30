import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { faqGroups } from "@/content/site-content";
import { ProductCard } from "@/features/catalogue/ProductCard";
import { HeroSection } from "@/features/home/HeroSection";
import { HomeForms } from "@/features/home/HomeForms";
import { QualityStory } from "@/features/home/QualityStory";
import { SupportTabs } from "@/features/home/SupportTabs";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const featured = getProducts({ featuredOnly: true, limit: 6 });
  const categories = getCategories();

  return (
    <div>
      <HeroSection />

      {/* Featured packs — pulled up gently so first row peeks into laptop viewport */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-deep">
              Featured Packs · Inline Variants
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Select a pack size, check stock, add direct
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4 hover:text-cyan-deep"
          >
            <span>Browse all 14 demo packs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Asymmetric collections strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/collections/${cat.slug}`}
              className="group flex flex-col justify-between border border-stone-line bg-white p-5 transition-colors hover:border-graphite"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-cyan-deep">
                  {cat.code}
                </span>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  {cat.productCount} items
                </span>
              </div>
              <div className="mt-5">
                <h3 className="font-display text-lg font-semibold text-ink group-hover:text-cyan-deep">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <QualityStory />
      <SupportTabs />

      {/* Grouped FAQs */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-deep">
            Grouped FAQs
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            Questions about orders, PDFs and access
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {faqGroups.map((group) => (
            <div key={group.id}>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                {group.label}
              </h3>
              <Accordion items={group.items} idPrefix={`home-${group.id}`} />
            </div>
          ))}
        </div>
      </section>

      <HomeForms />
    </div>
  );
}
