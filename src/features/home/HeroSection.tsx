"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, CreditCard, FileText, ShieldCheck, Truck } from "lucide-react";
import { homeContent } from "@/content/site-content";
import { MOTION, gsap, useGSAP, usePrefersReducedMotion } from "@/lib/motion";

const TRUST_BAR = [
  { icon: CreditCard, label: "Demo COD & UPI" },
  { icon: Truck, label: "Simulated Express" },
  { icon: FileText, label: "Watermarked PDFs" },
  { icon: ShieldCheck, label: "Token Tracking" },
  { icon: CheckCircle2, label: "INR Paise Exact" },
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
        { xPercent: -120, opacity: 0.5 },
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
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-stone-line bg-stone-bg"
    >
      {/* Ambient layered light orbs */}
      <div className="ambient-orb-cobalt pointer-events-none absolute -top-24 right-8 h-96 w-96 rounded-full" aria-hidden="true" />
      <div className="ambient-orb-ice pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Split-column clinical editorial hero matching retralabs.in */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
              {homeContent.hero.eyebrow}
            </span>
            <h1 className="font-display text-5xl font-bold uppercase tracking-tight text-ink">
              Reference packs built for{" "}
              <span className="text-cobalt">clean records.</span>
            </h1>
            <p className="max-w-xl text-base text-ink-muted">
              {homeContent.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={homeContent.hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-graphite px-8 py-4 text-base font-semibold text-white shadow-lg transition-colors hover:bg-cobalt"
              >
                <span>{homeContent.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={homeContent.hero.secondaryCta.href}
                className="glass-pill inline-flex items-center rounded-full px-6 py-4 text-base font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
              >
                {homeContent.hero.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-surface relative overflow-hidden rounded-3xl p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-panel">
                <Image
                  src="/images/hero-pack.webp"
                  alt={homeContent.hero.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <div
                  ref={sweepRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0"
                />
                <div className="glass-surface absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl px-4 py-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
                    KV-101 · Demo Pack
                  </span>
                  <Link href="/products/kv-101-linear-fragment" className="text-xs font-semibold text-ink underline underline-offset-4 hover:text-cobalt">
                    Inspect pack →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal trust & payment methods glass bar matching retralabs.in */}
        <div className="glass-surface mt-12 grid grid-cols-2 gap-4 rounded-2xl p-6 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_BAR.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-2 text-ink">
              <Icon className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
