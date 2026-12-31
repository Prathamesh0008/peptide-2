import Link from "next/link";
import { Hexagon, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-graphite text-white">
      <div className="ambient-orb-cobalt pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full opacity-35" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt text-white">
                <Hexagon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                KovaLab<span className="text-cobalt">.</span>
              </span>
            </div>
            <p className="max-w-sm text-base text-white/75">{siteConfig.tagline}</p>
            <p className="max-w-sm border-l-2 border-cobalt pl-4 text-xs text-white/65">
              {siteConfig.demoDisclaimer}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {siteConfig.footerColumns.map((col) => (
              <div key={col.heading} className="space-y-4">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-white">
                  <span>{col.heading}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden="true" />
                </h2>
                <ul className="space-y-2 text-xs">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-white/75 transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-4">
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-white">
                <span>Contact</span>
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden="true" />
              </h2>
              <ul className="space-y-2 text-xs text-white/75">
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.emailValue}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                  <span>{siteConfig.contact.city}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>{siteConfig.legalLabel} · INR (₹)</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/account" className="hover:text-white">Account</Link>
            <Link href="/admin" className="hover:text-white">Admin</Link>
            <Link href="/research-use" className="hover:text-white">For research use only</Link>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-8 select-none text-center font-display text-5xl font-bold uppercase tracking-[0.38em] text-white/[0.06]"
        >
          KOVALAB
        </p>
      </div>
    </footer>
  );
}
