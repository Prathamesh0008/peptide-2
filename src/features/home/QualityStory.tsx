"use client";

import Image from "next/image";
import { useState } from "react";
import { homeContent } from "@/content/site-content";

/* Deep midnight-navy process showcase card with cobalt pill tabs matching retralabs.in */
export function QualityStory() {
  const steps = homeContent.qualitySteps;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = steps[activeIndex] ?? steps[0]!;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-graphite p-8 text-white shadow-2xl lg:p-16">
        <div className="ambient-orb-cobalt pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-45" aria-hidden="true" />
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-bright">
                Workflow Standards
              </p>
              <h2 className="font-display text-5xl font-bold text-white">
                How every pack moves through verification.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Verification steps">
              {steps.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.step}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "bg-cobalt text-white"
                        : "border border-white/20 bg-white/5 text-white/75 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {item.step} {item.title.split(" ")[0]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-start gap-6 border-t border-white/15 pt-8">
              <span className="font-display text-5xl font-bold text-cobalt tabular-nums">
                {current.step}
              </span>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                  {current.title}
                </h3>
                <p className="text-base text-white/80">{current.summary}</p>
                <p className="text-xs text-white/60">{current.detail}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 backdrop-blur-md">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-graphite-soft">
                <Image
                  src={`${current.image}?v=3`}
                  unoptimized
                  alt={current.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-4 font-mono text-xs">
                <span className="uppercase tracking-widest text-white/60">{current.metricLabel}</span>
                <span className="font-semibold text-cyan-bright">{current.metricValue}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
