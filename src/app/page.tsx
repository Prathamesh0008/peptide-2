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

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
              Featured Packs · Inline Variants
            </p>
            <h2 className="font-display text-2xl font-bold text-ink">
              Select a pack size, check stock, add direct
            </h2>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-2 text-base font-semibold text-ink underline underline-offset-4 hover:text-cobalt">
            <span>Browse all 14 packs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/collections/${cat.slug}`} className="glass-card flex flex-col justify-between gap-6 rounded-2xl p-6 transition-all hover:border-cobalt">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cobalt">{cat.code}</span>
                <span className="font-mono text-xs text-ink-muted tabular-nums">{cat.productCount} items</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold text-ink">{cat.name}</h3>
                <p className="text-base text-ink-muted">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <QualityStory />
      <SupportTabs />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">Grouped FAQs</p>
          <h2 className="font-display text-2xl font-bold text-ink">Questions about orders, PDFs and access</h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {faqGroups.map((group) => (
            <div key={group.id} className="space-y-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">{group.label}</h3>
              <Accordion items={group.items} idPrefix={`home-${group.id}`} />
            </div>
          ))}
        </div>
      </section>

      <HomeForms />
    </div>
  );
}
