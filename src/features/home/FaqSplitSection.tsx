"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { FaqGroup } from "@/content/site-content";

/* Split FAQ section matching retralabs.in: left sticky heading + category pills + View All; right expandable white cards + dark help bar */
export function FaqSplitSection({ groups }: { groups: FaqGroup[] }) {
  const [groupId, setGroupId] = useState(groups[0]?.id ?? "");
  const [openIdx, setOpenIdx] = useState<number>(0);
  const current = groups.find((g) => g.id === groupId) ?? groups[0]!;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-4">
          <div className="space-y-2">
            <h2 className="font-display text-5xl font-bold leading-tight text-graphite">
              Your Questions{" "}
              <span className="text-cobalt">Our Answer</span>
            </h2>
            <p className="text-base text-ink-muted">
              Clear answers covering pack tiers, sample PDFs, dispatch status and checkout.
            </p>
          </div>

          <div className="flex flex-col gap-2" role="tablist" aria-label="FAQ categories">
            {groups.map((g) => {
              const active = g.id === groupId;
              return (
                <button
                  key={g.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setGroupId(g.id);
                    setOpenIdx(0);
                  }}
                  className={`flex items-center justify-between rounded-lg border px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? "border-cobalt bg-stone-bg text-cobalt"
                      : "border-stone-line bg-white text-ink-muted hover:border-cobalt hover:text-graphite"
                  }`}
                >
                  <span>{g.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <Link
            href="/faq"
            className="inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-cobalt-dark"
          >
            <span>View All FAQs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-4 lg:col-span-8">
          {current.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="glass-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-display text-base font-bold text-graphite">
                    {item.q}
                  </span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? "bg-graphite text-white" : "bg-stone-panel text-graphite"}`}>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  </span>
                </button>
                {isOpen ? (
                  <div className="border-t border-stone-line px-6 pb-6 pt-4 text-base text-ink-muted">
                    {item.a}
                  </div>
                ) : null}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-graphite p-6 text-white">
            <div>
              <p className="font-display text-base font-bold text-white">Still have questions?</p>
              <p className="text-xs text-white/75">Submit an enquiry or batch record request directly to the desk.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2 text-xs font-semibold uppercase tracking-wider text-graphite hover:bg-ice"
            >
              <span>Contact desk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
