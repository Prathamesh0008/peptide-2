import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { journalArticles } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Journal",
};

export default function JournalPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Journal" }]} />
      <h1 className="font-display text-2xl font-semibold text-ink sm:text-5xl">
        Notes & engineering journal
      </h1>
      <p className="mt-2 mb-10 max-w-2xl text-base text-ink-muted">
        Short operational notes explaining how Kova Lab models lots, pricing, order timelines and sample PDFs.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {journalArticles.map((art) => (
          <Link
            key={art.slug}
            href={`/journal/${art.slug}`}
            className="group flex flex-col border border-stone-line bg-white p-6 transition-colors hover:border-graphite"
          >
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              <span className="text-cyan-deep">{art.category}</span>
              <span>{art.publishedAt} · {art.readMinutes} min</span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink group-hover:text-cyan-deep">
              {art.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              {art.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
