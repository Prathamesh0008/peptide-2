import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import { faqGroups } from "@/content/site-content";
import { ProductCard } from "@/features/catalogue/ProductCard";
import { FaqSplitSection } from "@/features/home/FaqSplitSection";
import { HeroSection } from "@/features/home/HeroSection";
import { QualityStory } from "@/features/home/QualityStory";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

const STATS = [
  { value: "14", label: "Reference packs" },
  { value: "4", label: "Pack collections" },
  { value: "PDF", label: "Sample batch records" },
  { value: "2–4 DAYS", label: "Dispatch window" },
];

const PLATFORM_STANDARDS = [
  { icon: FileText, title: "Batch PDFs", desc: "Watermarked per-lot records" },
  { icon: ShieldCheck, title: "Lot Tagging", desc: "Linked SKU to batch ID" },
  { icon: Tag, title: "Tier Pricing", desc: "Auto 3+ / 5+ / 10+ savings" },
  { icon: Lock, title: "Order Tokens", desc: "Protected guest lookup" },
  { icon: Boxes, title: "Live Stock", desc: "Real-time unit checks" },
  { icon: Search, title: "Fast Filter", desc: "Search by SKU or lot" },
  { icon: Clock, title: "Status Flow", desc: "Placed through Delivered" },
  { icon: ClipboardCheck, title: "Request Desk", desc: "Missing PDF enquiry form" },
];

export default function HomePage() {
  const featured = getProducts({ featuredOnly: true, limit: 4 });
  const categories = getCategories();

  return (
    <div className="bg-white">
      <HeroSection />

      {/* Pale icy-blue section containing floating Volume-Tier Offer glass card matching retralabs.in */}
      <section className="hero-sky border-b border-stone-line py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-surface grid grid-cols-1 items-center gap-8 rounded-3xl p-8 md:grid-cols-12 lg:p-12">
            <div className="space-y-4 md:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
                Automatic Volume Pricing
              </p>
              <h2 className="font-display text-5xl font-bold uppercase leading-tight text-graphite">
                Tiered Savings —{" "}
                <span className="text-cobalt">Up to 15% Off</span>
              </h2>
              <p className="text-base text-ink-muted">
                Quantity discounts apply automatically per line item at cart and checkout. Clear INR breakdown with inclusive GST.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-line bg-stone-bg p-6 md:col-span-5">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg border border-stone-line bg-white p-2">
                  <p className="font-mono text-xs font-semibold text-ink-muted">3+ Packs</p>
                  <p className="font-display text-base font-bold text-cobalt">−5%</p>
                </div>
                <div className="rounded-lg border border-stone-line bg-white p-2">
                  <p className="font-mono text-xs font-semibold text-ink-muted">5+ Packs</p>
                  <p className="font-display text-base font-bold text-cobalt">−10%</p>
                </div>
                <div className="rounded-lg border border-stone-line bg-white p-2">
                  <p className="font-mono text-xs font-semibold text-ink-muted">10+ Packs</p>
                  <p className="font-display text-base font-bold text-cobalt">−15%</p>
                </div>
              </div>
              <Link
                href="/shop"
                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-cobalt text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-cobalt-dark"
              >
                <span>Browse eligible packs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* THE COLLECTION: 4-column white catalog cards matching retralabs.in */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
              The Collection
            </p>
            <h2 className="font-display text-5xl font-bold text-cobalt">
              Engineered Carefully. Tagged Clearly.
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-graphite px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-cobalt"
          >
            <span>View More</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Full-width solid cobalt stats band matching retralabs.in (honest catalogue figures) */}
      <section className="bg-cobalt py-16 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="space-y-2">
              <p className="font-display text-5xl font-bold tabular-nums text-white">{s.value}</p>
              <p className="font-mono text-xs uppercase tracking-widest text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Split Feature Story: left studio CNC vial tray on white, right editorial points */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-stone-line bg-stone-panel p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/step-lot.webp?v=3"
                  unoptimized
                  alt="Three borosilicate analytical vials seated in a brushed aluminum tray"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
              Catalogue Integrity
            </p>
            <h2 className="font-display text-5xl font-bold text-cobalt">
              Traceability is a process, not a promise.
            </h2>
            <p className="text-base text-ink-muted">
              Every reference entry links directly to its pack variants, stock ledger, and batch documentation status — omitting unavailable records cleanly instead of inventing certificates.
            </p>
            <ul className="space-y-4">
              {[
                "SKU-to-batch mapping kept aligned across catalogue and lab results",
                "Downloadable watermarked sample PDFs stamped clearly on every page",
                "Transparent INR pricing recalculated identically across cart and checkout",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2 text-base font-medium text-graphite">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/lab-results"
              className="inline-flex items-center gap-2 rounded-full bg-graphite px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-cobalt"
            >
              <span>Inspect batch index</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bento Feature Grid matching retralabs.in */}
      <section className="hero-sky border-y border-stone-line py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass-surface grid grid-cols-1 items-center gap-6 rounded-3xl p-8 sm:grid-cols-2 lg:col-span-7">
              <div className="space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
                  Batch Clarity
                </p>
                <h2 className="font-display text-2xl font-bold text-graphite">
                  Transparent Specifications
                </h2>
                <p className="text-base text-ink-muted">
                  Inspect pack sizes, batch codes, and document availability side by side before adding to cart.
                </p>
                <Link href="/shop" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cobalt underline underline-offset-4">
                  <span>Explore catalogue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-panel">
                <Image
                  src="/images/prod-kv-101.webp?v=3"
                  unoptimized
                  alt="Clear analytical vial on layered glass plinth"
                  fill
                  sizes="280px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:col-span-5">
              {categories.slice(0, 2).map((cat) => (
                <Link key={cat.id} href={`/collections/${cat.slug}`} className="glass-card flex flex-col justify-between gap-2 rounded-2xl p-6 transition-all hover:border-cobalt">
                  <span className="font-mono text-xs font-bold text-cobalt">{cat.code} · {cat.productCount} SKUs</span>
                  <h3 className="font-display text-2xl font-bold text-graphite">{cat.name}</h3>
                  <p className="text-xs text-ink-muted">{cat.description}</p>
                </Link>
              ))}
            </div>

            <div className="flex items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-cobalt to-[#1d4ed8] p-8 text-white shadow-xl lg:col-span-7">
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold text-white">Quality × Transparency</h3>
                <p className="max-w-md text-base text-white/85">
                  Honest status badges separate available sample PDFs from pending batches with zero fabricated endorsements.
                </p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                <Sparkles className="h-6 w-6 text-white" aria-hidden="true" />
              </span>
            </div>

            <div className="glass-card flex flex-col justify-between gap-4 rounded-3xl p-8 lg:col-span-5">
              <div className="flex items-center gap-2 text-cobalt">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest">Collections</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/collections/${cat.slug}`}
                    className="rounded-lg border border-stone-line bg-stone-bg px-4 py-2 text-xs font-semibold text-graphite hover:border-cobalt hover:text-cobalt"
                  >
                    {cat.name.split(" ")[0]}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Midnight-Navy dark process showcase card matching retralabs.in */}
      <QualityStory />

      {/* 4x2 clean standards micro-cards grid (replaces fake clinics/reviews honestly) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
            Built for Reliability
          </p>
          <h2 className="font-display text-2xl font-bold text-cobalt">
            Structured workflows from lot index to order confirmation.
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {PLATFORM_STANDARDS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card space-y-2 rounded-2xl p-6 transition-all hover:border-cobalt">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ice text-cobalt">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-base font-bold text-graphite">{title}</h3>
              <p className="text-xs text-ink-muted">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Split FAQ matching retralabs.in */}
      <FaqSplitSection groups={faqGroups} />

      {/* Deep Midnight-Navy pre-footer CTA banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl bg-graphite p-8 text-white shadow-2xl lg:grid-cols-12 lg:p-12">
          <div className="ambient-orb-cobalt pointer-events-none absolute -left-16 bottom-0 h-72 w-72 rounded-full opacity-50" aria-hidden="true" />
          <div className="relative space-y-4 lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-bright">
              Ready to Explore?
            </p>
            <h2 className="font-display text-5xl font-bold text-white">
              Inspect every pack, variant, and sample record.
            </h2>
            <p className="max-w-lg text-base text-white/75">
              Compare quantities across all 14 reference packs and generate a tracked order preview in seconds.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-cobalt px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-cobalt-dark"
              >
                <span>Shop All Packs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/journal"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/5 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white hover:border-white"
              >
                Read Knowledge Base
              </Link>
            </div>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 lg:col-span-5">
            <Image
              src="/images/step-report.webp?v=3"
              unoptimized
              alt="Clean analytical vial studio banner"
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
