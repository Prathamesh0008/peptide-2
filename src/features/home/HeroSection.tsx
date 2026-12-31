"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, CreditCard, FileText, ShieldCheck, Truck } from "lucide-react";
import { homeContent } from "@/content/site-content";
import { MOTION, gsap, useGSAP, usePrefersReducedMotion } from "@/lib/motion";

const TRUST_BAR = [
  { icon: CreditCard, label: "COD & UPI Ready" },
  { icon: Truck, label: "Free Ship ₹10k+" },
  { icon: FileText, label: "Sample Batch PDFs" },
  { icon: ShieldCheck, label: "Token Tracking" },
  { icon: CheckCircle2, label: "Transparent INR" },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sweepRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !sweepRef.current) return;
      gsap.fromTo(
        sweepRef.current,
        { xPercent: -120, opacity: 0.45 },
        {
          xPercent: 180,
          opacity: 0,
          duration: MOTION.sweepDuration,
          delay: 0.2,
          ease: MOTION.easeInOut,
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section ref={sectionRef} className="hero-sky relative overflow-hidden">
      <div className="ambient-orb-cobalt pointer-events-none absolute -top-24 right-12 h-96 w-96 rounded-full" aria-hidden="true" />
      <div className="ambient-orb-ice pointer-events-none absolute bottom-12 left-0 h-80 w-80 rounded-full" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="font-display text-5xl font-bold uppercase tracking-tight text-cobalt">
              Kova Lab
            </p>
            <h1 className="font-display text-2xl font-bold leading-tight text-graphite">
              Analytical reference packs engineered for clean batch traceability.
            </h1>
            <p className="max-w-lg text-base text-ink-muted">
              {homeContent.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={homeContent.hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-graphite px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition-colors hover:bg-cobalt"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={homeContent.hero.secondaryCta.href}
                className="glass-pill inline-flex items-center rounded-full px-6 py-4 text-xs font-semibold uppercase tracking-wider text-graphite transition-colors hover:border-cobalt hover:text-cobalt"
              >
                View Lab Results
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-surface relative overflow-hidden rounded-3xl p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-panel">
                <Image
                  src="/images/hero-pack.webp?v=3"
                  unoptimized
                  alt={homeContent.hero.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <div
                  ref={sweepRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slim white horizontal trust bar directly beneath hero matching retralabs.in */}
      <div className="border-y border-stone-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          {TRUST_BAR.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-xs font-semibold text-graphite">
              <Icon className="h-4 w-4 text-cobalt" aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
