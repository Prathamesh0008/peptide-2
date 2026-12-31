"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bookmark, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { siteConfig } from "@/config/site";
import { CartDrawer } from "./CartDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount, savedSlugs, setCartOpen, user } = useStore();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const mobileOpen = openAtPath === pathname;
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAtPath(null);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <div className="bg-graphite text-white">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-widest truncate">
            {siteConfig.demoBadge}
          </span>
          <span className="hidden text-xs text-white/75 md:inline">
            INR Pricing · Watermarked Sample PDFs · Demo Mode
          </span>
        </div>
      </div>

      <header className="glass-nav sticky top-0 z-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={`${siteConfig.name} home`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt text-base font-bold text-white shadow-sm">
              K
            </span>
            <span className="font-display text-base font-bold tracking-widest text-ink">
              {siteConfig.wordmark}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            <Link href="/" className={`text-base font-medium transition-colors ${pathname === "/" ? "text-cobalt" : "text-ink-muted hover:text-ink"}`}>
              Home
            </Link>
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-base font-medium transition-colors ${active ? "text-cobalt" : "text-ink-muted hover:text-ink"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/search" aria-label="Search catalogue" className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-ink hover:border-cobalt hover:text-cobalt">
              <Search className="h-4 w-4" />
            </Link>
            <Link href="/saved" aria-label={`Saved packs (${savedSlugs.length})`} className="glass-pill relative hidden h-10 w-10 items-center justify-center rounded-full text-ink hover:border-cobalt hover:text-cobalt sm:flex">
              <Bookmark className="h-4 w-4" />
              {savedSlugs.length > 0 ? (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-cobalt px-1 text-xs font-bold text-white tabular-nums">
                  {savedSlugs.length}
                </span>
              ) : null}
            </Link>
            <Link href={user ? "/account" : "/account/login"} aria-label={user ? "Account" : "Sign in"} className="glass-pill hidden h-10 w-10 items-center justify-center rounded-full text-ink hover:border-cobalt hover:text-cobalt sm:flex">
              <User className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart with ${itemCount} item(s)`}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-graphite px-4 text-xs font-semibold text-white transition-colors hover:bg-cobalt"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{itemCount}</span>
            </button>
            <button
              ref={menuBtnRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="kova-mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setOpenAtPath((cur) => (cur === pathname ? null : pathname))}
              className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav
            id="kova-mobile-menu"
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full z-50 border-b border-stone-line bg-white p-6 shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-stone-line">
              <li>
                <Link href="/" onClick={() => setOpenAtPath(null)} className="block py-4 text-base font-medium text-ink">
                  Home
                </Link>
              </li>
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpenAtPath(null)} className="block py-4 text-base font-medium text-ink hover:text-cobalt">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/saved" onClick={() => setOpenAtPath(null)} className="block py-4 text-base font-medium text-ink">
                  Saved packs ({savedSlugs.length})
                </Link>
              </li>
              <li>
                <Link href={user ? "/account" : "/account/login"} onClick={() => setOpenAtPath(null)} className="block py-4 text-base font-medium text-cobalt">
                  {user ? `Account (${user.name})` : "Sign in / Register"}
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>
      <CartDrawer />
    </>
  );
}
