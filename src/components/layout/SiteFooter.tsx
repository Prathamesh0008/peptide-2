import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-stone-line bg-graphite text-white">
      <div className="ambient-orb-cobalt pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-display text-2xl font-bold tracking-widest text-white">
              {siteConfig.wordmark}
            </p>
            <p className="max-w-sm text-base text-white/75">
              {siteConfig.tagline}
            </p>
            <p className="max-w-sm border-l-2 border-cobalt pl-4 text-xs text-white/70">
              {siteConfig.demoDisclaimer}
            </p>
            <p className="text-xs text-white/60">
              {siteConfig.contact.emailValue} · {siteConfig.contact.city}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {siteConfig.footerColumns.map((col) => (
              <div key={col.heading} className="space-y-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-white/60">
                  {col.heading}
                </h2>
                <ul className="space-y-2 text-base">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-white/80 transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>{siteConfig.legalLabel} · INR (₹)</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/account" className="hover:text-white">Account</Link>
            <Link href="/admin" className="hover:text-white">Admin</Link>
            <Link href="/research-use" className="hover:text-white">Research-use notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
