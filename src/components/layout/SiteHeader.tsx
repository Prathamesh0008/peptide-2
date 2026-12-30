"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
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
      <div className="dark-surface bg-graphite-soft border-b border-graphite-line text-stone-bg/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <span className="font-mono tracking-[0.14em] text-cyan-bright truncate">
            {siteConfig.demoBadge}
          </span>
          <span className="hidden text-stone-bg/70 sm:inline">
            INR pricing · Local simulator · No real shipments
          </span>
        </div>
      </div>

      <header className="dark-surface sticky top-0 z-50 border-b border-graphite-line bg-graphite text-stone-bg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 text-stone-bg"
            aria-label={`${siteConfig.name} home`}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2"
                width="32"
                height="32"
                rx="6"
                fill="#0F1115"
                stroke="#22D3EE"
                strokeWidth="2"
              />
              <path
                d="M11 10V26M11 18L23 10M15 15.5L23.5 26"
                stroke="#F1EFEA"
                strokeWidth="2.5"
                strokeLinecap="square"
              />
              <circle cx="25" cy="10" r="2.2" fill="#22D3EE" />
            </svg>
            <span className="font-display text-sm font-bold tracking-[0.18em] sm:text-base">
              {siteConfig.wordmark}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {siteConfig.nav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-cyan-bright"
                      : "text-stone-bg/80 hover:text-stone-bg"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/search"
              aria-label="Search catalogue"
              className="flex h-10 w-10 items-center justify-center text-stone-bg/85 transition-colors hover:text-cyan-bright"
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/saved"
              aria-label={`Saved packs (${savedSlugs.length})`}
              className="relative hidden h-10 w-10 items-center justify-center text-stone-bg/85 transition-colors hover:text-cyan-bright sm:flex"
            >
              <Bookmark className="h-[18px] w-[18px]" />
              {savedSlugs.length > 0 ? (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-cyan-bright px-1 text-[10px] font-bold text-graphite tabular-nums">
                  {savedSlugs.length}
                </span>
              ) : null}
            </Link>
            <Link
              href={user ? "/account" : "/account/login"}
              aria-label={user ? "Account" : "Sign in"}
              className="hidden h-10 w-10 items-center justify-center text-stone-bg/85 transition-colors hover:text-cyan-bright sm:flex"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart with ${itemCount} item(s)`}
              className="inline-flex h-10 items-center gap-2 border border-graphite-line bg-graphite-soft px-3 text-xs font-semibold text-stone-bg transition-colors hover:border-cyan-bright hover:text-cyan-bright"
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
              className="flex h-10 w-10 items-center justify-center text-stone-bg lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav
            id="kova-mobile-menu"
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full z-50 border-b border-graphite-line bg-graphite px-4 py-4 shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-graphite-line">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpenAtPath(null)}
                    className="block py-3 text-sm font-medium text-stone-bg hover:text-cyan-bright"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/saved"
                  onClick={() => setOpenAtPath(null)}
                  className="block py-3 text-sm font-medium text-stone-bg hover:text-cyan-bright"
                >
                  Saved packs ({savedSlugs.length})
                </Link>
              </li>
              <li>
                <Link
                  href={user ? "/account" : "/account/login"}
                  onClick={() => setOpenAtPath(null)}
                  className="block py-3 text-sm font-medium text-stone-bg hover:text-cyan-bright"
                >
                  {user ? `Account (${user.name})` : "Sign in / Register"}
                </Link>
              </li>
              {user?.role === "admin" ? (
                <li>
                  <Link
                    href="/admin"
                    onClick={() => setOpenAtPath(null)}
                    className="block py-3 text-sm font-medium text-cyan-bright"
                  >
                    Admin console
                  </Link>
                </li>
              ) : null}
            </ul>
          </nav>
        ) : null}
      </header>
      <CartDrawer />
    </>
  );
}
