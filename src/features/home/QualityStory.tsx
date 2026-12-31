"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { homeContent } from "@/content/site-content";
import { MOTION, ScrollTrigger, gsap, useGSAP, usePrefersReducedMotion } from "@/lib/motion";

export function QualityStory() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = usePrefersReducedMotion();
  const steps = homeContent.qualitySteps;

  useGSAP(
    () => {
      if (prefersReduced) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-quality-step]");
        cards.forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 62%",
            end: "bottom 42%",
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  );

  const current = steps[activeIndex] ?? steps[0]!;

  return (
    <section ref={containerRef} className="relative overflow-hidden border-y border-stone-line bg-stone-panel py-16 lg:py-24">
      <div className="ambient-orb-ice pointer-events-none absolute -left-24 top-16 h-96 w-96 rounded-full" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            Three-Step Quality Story
          </p>
          <h2 className="font-display text-5xl font-bold tracking-tight text-ink">
            From pack label to tracked delivery.
          </h2>
          <p className="text-base text-ink-muted">
            Every step reads directly from this app&apos;s SQLite database—keeping variant stock, watermarked PDF states and order events aligned.
          </p>
        </div>

        <div className="mt-12 hidden lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            {steps.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  data-quality-step={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`block w-full rounded-2xl p-6 text-left transition-all ${
                    isActive ? "glass-surface border-cobalt" : "border border-transparent hover:bg-white/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                      Step {item.step}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">{item.metricValue}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-base text-ink-muted">{item.summary}</p>
                </button>
              );
            })}
          </div>
          <div className="lg:col-span-6">
            <div className="glass-surface sticky top-24 rounded-3xl p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white">
                {steps.map((item, idx) => (
                  <div
                    key={item.step}
                    className={`absolute inset-0 transition-opacity ${idx === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"}`}
                    style={{ transitionDuration: prefersReduced ? "0ms" : `${MOTION.revealDuration * 1000}ms` }}
                  >
                    <Image src={item.image} alt={item.imageAlt} fill sizes="520px" className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between px-2 text-xs font-semibold">
                <span className="uppercase tracking-widest text-ink-muted">{current.metricLabel}</span>
                <span className="font-mono text-cobalt">{current.metricValue}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:hidden">
          {steps.map((item) => (
            <article key={item.step} className="glass-card overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image src={item.image} alt={item.imageAlt} fill sizes="100vw" className="object-cover" />
              </div>
              <div className="space-y-2 p-6">
                <p className="font-mono text-xs font-bold text-cobalt">Step {item.step}</p>
                <h3 className="font-display text-2xl font-bold text-ink">{item.title}</h3>
                <p className="text-base text-ink-muted">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
