import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="dark-surface border-t border-graphite-line bg-graphite text-stone-bg">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-bold tracking-[0.18em] text-stone-bg">
              {siteConfig.wordmark}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-bg/75">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm border-l-2 border-cyan-bright pl-3 text-xs leading-relaxed text-stone-bg/70">
              {siteConfig.demoDisclaimer}
            </p>
            <div className="mt-5 space-y-1 text-xs text-stone-bg/70">
              <p>{siteConfig.contact.emailLabel}: {siteConfig.contact.emailValue}</p>
              <p>{siteConfig.contact.city}</p>
              <p>{siteConfig.contact.hours}</p>
            </div>
            {(siteConfig.features.showWhatsApp && siteConfig.contact.whatsappUrl) ||
            (siteConfig.features.showInstagram && siteConfig.contact.instagramUrl) ? (
              <div className="mt-4 flex gap-4 text-xs text-cyan-bright">
                {siteConfig.features.showWhatsApp && siteConfig.contact.whatsappUrl ? (
                  <a href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                ) : null}
                {siteConfig.features.showInstagram && siteConfig.contact.instagramUrl ? (
                  <a href={siteConfig.contact.instagramUrl} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {siteConfig.footerColumns.map((col) => (
              <div key={col.heading}>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-bright">
                  {col.heading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-stone-bg/75 transition-colors hover:text-stone-bg"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-graphite-line pt-6 text-xs text-stone-bg/60 sm:flex-row sm:items-center">
          <p>{siteConfig.legalLabel}. Currency: INR (₹).</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/account" className="hover:text-stone-bg">
              Account
            </Link>
            <Link href="/admin" className="hover:text-stone-bg">
              Admin
            </Link>
            <Link href="/research-use" className="hover:text-stone-bg">
              Research-use notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
