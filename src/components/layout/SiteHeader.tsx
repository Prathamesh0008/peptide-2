"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Heart, Hexagon, Menu, Search, ShoppingBag, User, X } from "lucide-react";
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
      <div className="border-b border-stone-line bg-graphite text-white">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="truncate font-mono text-xs uppercase tracking-widest text-white/90">
            {siteConfig.demoBadge}
          </span>
          <span className="hidden text-xs text-white/75 md:inline">
            Free Dispatch ₹10,000+ · Watermarked Sample PDFs
          </span>
        </div>
      </div>

      <header className="glass-nav sticky top-0 z-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={`${siteConfig.name} home`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt text-white shadow-sm">
              <Hexagon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-graphite">
              KovaLab<span className="text-cobalt">.</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            <Link
              href="/"
              className={`text-xs font-semibold uppercase tracking-wider transition-colors ${
                pathname === "/" ? "text-cobalt" : "text-ink-muted hover:text-graphite"
              }`}
            >
              Home
            </Link>
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active ? "text-cobalt" : "text-ink-muted hover:text-graphite"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/search"
              aria-label="Search catalogue"
              className="flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-stone-panel hover:text-cobalt"
            >
              <Search className="h-4 w-4" />
            </Link>
            <Link
              href="/saved"
              aria-label={`Saved packs (${savedSlugs.length})`}
              className="relative hidden h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-stone-panel hover:text-cobalt sm:flex"
            >
              <Heart className="h-4 w-4" />
              {savedSlugs.length > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-cobalt px-1 text-xs font-bold text-white tabular-nums">
                  {savedSlugs.length}
                </span>
              ) : null}
            </Link>
            <Link
              href={user ? "/account" : "/account/login"}
              aria-label={user ? "Account" : "Sign in"}
              className="hidden h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-stone-panel hover:text-cobalt sm:flex"
            >
              <User className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart with ${itemCount} item(s)`}
              className="relative inline-flex h-8 items-center gap-2 rounded-full border border-stone-line bg-white px-4 text-xs font-semibold text-graphite transition-colors hover:border-cobalt hover:text-cobalt"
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
              className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-line bg-white text-ink lg:hidden"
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
                  <Link href={item.href} onClick={() => setOpenAtPath(null)} className="block py-4 text-base font-medium text-ink">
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
                  {user ? "Account" : "Sign in"}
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
