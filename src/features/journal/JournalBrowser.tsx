"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Clock, Search } from "lucide-react";
import type { JournalArticle } from "@/content/site-content";

/* Exact retralabs.in/blogs layout: search pill, dark-navy active category chips with counts, "Start here" 2-col featured cards, "Recent articles" 3-col cards */
export function JournalBrowser({ articles }: { articles: JournalArticle[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    articles.forEach((a) => counts.set(a.category, (counts.get(a.category) ?? 0) + 1));
    return [["All", articles.length] as const, ...Array.from(counts.entries())];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catOk = category === "All" || a.category === category;
      const qOk = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [articles, query, category]);

  const featured = filtered.slice(0, 2);

  return (
    <div className="space-y-12">
      <div className="space-y-6">
        <div className="flex max-w-xl items-center gap-2 rounded-full border border-stone-line bg-white px-4 py-2 shadow-sm">
          <Search className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          <label htmlFor="journal-search" className="sr-only">Search articles</label>
          <input
            id="journal-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map(([cat, count]) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-graphite bg-graphite text-white"
                    : "border-stone-line bg-white text-ink-muted hover:border-cobalt hover:text-graphite"
                }`}
              >
                <span>{cat === "All" ? "All articles" : cat}</span>
                <span className={`font-mono ${active ? "text-white/75" : "text-ink-muted"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <p className="font-display text-2xl font-bold text-graphite">No articles match</p>
          <button type="button" onClick={() => { setQuery(""); setCategory("All"); }} className="mt-4 rounded-full bg-cobalt px-6 py-2 text-xs font-semibold text-white">
            Show all articles
          </button>
        </div>
      ) : (
        <>
          {featured.length > 0 ? (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-graphite">Start here</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {featured.map((art) => (
                  <Link
                    key={`feat-${art.slug}`}
                    href={`/journal/${art.slug}`}
                    className="glass-card group flex flex-col justify-between gap-6 rounded-2xl p-8 transition-all hover:border-cobalt hover:shadow-xl"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-ice px-4 py-1 text-xs font-semibold text-cobalt">
                          {art.category}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-4 py-1 text-xs font-semibold text-emerald-700">
                          Featured
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-graphite group-hover:text-cobalt">
                        {art.title}
                      </h3>
                      <p className="text-base text-ink-muted">{art.excerpt}</p>
                    </div>
                    <p className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      <span>{art.readMinutes} min read · {art.publishedAt}</span>
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="space-y-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-graphite">Recent articles</h2>
              <span className="font-mono text-xs text-ink-muted">{filtered.length} {filtered.length === 1 ? "article" : "articles"}</span>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((art) => (
                <Link
                  key={art.slug}
                  href={`/journal/${art.slug}`}
                  className="glass-card group flex flex-col justify-between gap-6 rounded-2xl p-6 transition-all hover:border-cobalt"
                >
                  <div className="space-y-4">
                    <span className="inline-flex rounded-full bg-ice px-4 py-1 text-xs font-semibold text-cobalt">
                      {art.category}
                    </span>
                    <h3 className="font-display text-base font-bold text-graphite group-hover:text-cobalt">
                      {art.title}
                    </h3>
                    <p className="line-clamp-3 text-xs text-ink-muted">{art.excerpt}</p>
                  </div>
                  <p className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{art.readMinutes} min read · {art.publishedAt}</span>
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
