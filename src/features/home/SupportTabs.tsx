"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { homeContent } from "@/content/site-content";

export function SupportTabs() {
  const tabs = homeContent.supportTabs;
  const [activeId, setActiveId] = useState(tabs[0]!.id);
  const current = tabs.find((t) => t.id === activeId) ?? tabs[0]!;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-stone-line pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-deep">
            Support Architecture
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            Built for clear checks before and after checkout
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Support topics"
          className="flex flex-wrap gap-2"
        >
          {tabs.map((tab, idx) => {
            const selected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`support-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`support-panel-${tab.id}`}
                type="button"
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    setActiveId(tabs[(idx + 1) % tabs.length]!.id);
                  } else if (e.key === "ArrowLeft") {
                    setActiveId(tabs[(idx - 1 + tabs.length) % tabs.length]!.id);
                  }
                }}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  selected
                    ? "bg-graphite text-cyan-bright"
                    : "border border-stone-line bg-white text-ink hover:border-graphite"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`support-panel-${current.id}`}
        aria-labelledby={`support-tab-${current.id}`}
        className="mt-8 grid grid-cols-1 gap-8 border border-stone-line bg-white p-6 sm:p-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <h3 className="font-display text-2xl font-semibold text-ink">
            {current.heading}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {current.body}
          </p>
          <Link
            href={current.cta.href}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-deep underline underline-offset-4 hover:text-graphite"
          >
            <span>{current.cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="space-y-3 border-t border-stone-line pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {current.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-sm text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-deep" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
