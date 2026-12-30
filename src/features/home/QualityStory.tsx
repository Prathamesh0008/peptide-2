"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { homeContent } from "@/content/site-content";
import {
  MOTION,
  ScrollTrigger,
  gsap,
  useGSAP,
  usePrefersReducedMotion,
} from "@/lib/motion";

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
    <section
      ref={containerRef}
      className="dark-surface border-y border-graphite-line bg-graphite py-16 text-stone-bg sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-bright">
            Three-Step Quality Story
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            From pack label to tracked delivery.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-bg/75 sm:text-base">
            Every step reads directly from this app&apos;s SQLite database—keeping variant stock, watermarked PDF states and order events aligned.
          </p>
        </div>

        {/* Desktop scroll-linked split layout */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 space-y-6">
            {steps.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  data-quality-step={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`block w-full border-l-2 p-6 text-left transition-colors duration-200 ${
                    isActive
                      ? "border-cyan-bright bg-graphite-soft"
                      : "border-graphite-line bg-transparent hover:border-stone-bg/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.18em] text-cyan-bright">
                      STEP {item.step}
                    </span>
                    <span className="font-mono text-[11px] text-stone-bg/60">
                      {item.metricValue}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-stone-bg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-bg/85">
                    {item.summary}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-bg/65">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <div className="sticky top-24 border border-graphite-line bg-graphite-soft p-5">
              <div className="relative aspect-square w-full overflow-hidden bg-graphite">
                {steps.map((item, idx) => (
                  <div
                    key={item.step}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                    style={{
                      transitionDuration: prefersReduced
                        ? "0ms"
                        : `${MOTION.revealDuration * 1000}ms`,
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 520px, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-graphite-line pt-3 text-xs">
                <span className="font-mono uppercase tracking-[0.14em] text-stone-bg/65">
                  {current.metricLabel}
                </span>
                <span className="font-mono font-semibold text-cyan-bright">
                  {current.metricValue}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / tablet stacked steps — zero pinning */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:hidden">
          {steps.map((item) => (
            <article
              key={item.step}
              className="border border-graphite-line bg-graphite-soft"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-graphite">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-xs tracking-[0.16em] text-cyan-bright">
                  STEP {item.step} · {item.metricValue}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-stone-bg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-bg/80">
                  {item.summary}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone-bg/65">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
