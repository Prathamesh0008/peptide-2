"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/site-content";
import { MOTION, gsap, useGSAP, usePrefersReducedMotion } from "@/lib/motion";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sweepRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !sweepRef.current) return;
      // Restrained one-shot light sweep across hero pack artwork; text stays fully visible.
      gsap.fromTo(
        sweepRef.current,
        { xPercent: -120, opacity: 0.45 },
        {
          xPercent: 180,
          opacity: 0,
          duration: MOTION.sweepDuration,
          delay: 0.18,
          ease: MOTION.easeInOut,
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section
      ref={sectionRef}
      className="dark-surface border-b border-graphite-line bg-graphite text-stone-bg"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-bright">
            {homeContent.hero.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-stone-bg sm:text-5xl lg:text-[3.5rem]">
            {homeContent.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-bg/80">
            {homeContent.hero.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={homeContent.hero.primaryCta.href}
              className="inline-flex items-center gap-2 bg-cyan-bright px-6 py-3 text-sm font-semibold text-graphite transition-colors hover:bg-white"
            >
              <span>{homeContent.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={homeContent.hero.secondaryCta.href}
              className="inline-flex items-center border border-graphite-line bg-graphite-soft px-6 py-3 text-sm font-medium text-stone-bg transition-colors hover:border-cyan-bright hover:text-cyan-bright"
            >
              {homeContent.hero.secondaryCta.label}
            </Link>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-graphite-line pt-6 sm:grid-cols-4 lg:grid-cols-2">
            {homeContent.hero.specStrip.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-bg/60">
                  {item.label}
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-stone-bg">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-xl overflow-hidden border border-graphite-line bg-graphite-soft lg:aspect-square lg:max-h-[430px] lg:max-w-[430px]">
            <Image
              src={homeContent.hero.heroImage}
              alt={homeContent.hero.heroImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 430px"
              className="object-cover"
            />
            <div
              ref={sweepRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-bright/25 to-transparent opacity-0"
            />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between border border-graphite-line/90 bg-graphite/85 px-3 py-2 text-[11px] backdrop-blur-sm">
              <span className="font-mono uppercase tracking-[0.14em] text-cyan-bright">
                KV-101 · Demo Pack
              </span>
              <Link
                href="/products/kv-101-linear-fragment"
                className="font-medium text-stone-bg underline underline-offset-4 hover:text-cyan-bright"
              >
                Inspect pack
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
