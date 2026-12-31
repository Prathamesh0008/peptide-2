import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { journalArticles } from "@/content/site-content";
import { JournalBrowser } from "@/features/journal/JournalBrowser";

export const metadata: Metadata = {
  title: "Knowledge Base & Journal",
};

export default function JournalPage() {
  return (
    <div className="bg-stone-bg">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Journal" }]} />
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            Kova Lab Knowledge
          </p>
          <h1 className="font-display text-5xl font-bold text-graphite">
            Reference documentation, analysis and records.
          </h1>
          <p className="max-w-2xl text-base text-ink-muted">
            Operational notes covering batch documentation, pricing consistency, pack storage, and order tracking.
          </p>
        </div>
        <JournalBrowser articles={journalArticles} />
      </section>
    </div>
  );
}
