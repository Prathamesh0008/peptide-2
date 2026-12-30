"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";

type GateState = "checking" | "open" | "accepted" | "declined";
const GATE_EVENT = `${siteConfig.storagePrefix}_notice_change`;

function subscribeGate(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(GATE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(GATE_EVENT, onChange);
  };
}

function getClientGateState(): GateState {
  try {
    const saved = window.localStorage.getItem(siteConfig.noticeGate.storageKey);
    if (saved === "accepted") return "accepted";
    if (saved === "declined") return "declined";
    return "open";
  } catch {
    return "open";
  }
}

export function NoticeGate() {
  const status = useSyncExternalStore<GateState>(
    subscribeGate,
    getClientGateState,
    () => "checking"
  );
  const confirmRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (status === "open") {
      confirmRef.current?.focus();
    }
  }, [status]);

  if (status === "checking" || status === "accepted") return null;

  const setGate = (next: "accepted" | "declined" | "open") => {
    try {
      if (next === "open") {
        window.localStorage.removeItem(siteConfig.noticeGate.storageKey);
      } else {
        window.localStorage.setItem(siteConfig.noticeGate.storageKey, next);
      }
      if (next === "accepted") {
        document.cookie = `${siteConfig.noticeGate.cookieName}=accepted; path=/; max-age=2592000; SameSite=Lax`;
      }
      window.dispatchEvent(new Event(GATE_EVENT));
    } catch {
      // ignore storage block
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-graphite/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kova-gate-title"
      onKeyDown={(e) => {
        if (e.key === "Escape") setGate("declined");
      }}
    >
      <div className="w-full max-w-md border border-graphite-line bg-stone-bg p-6 shadow-2xl sm:p-8">
        {status === "declined" ? (
          <>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-deep">
              {siteConfig.name} · Notice
            </p>
            <h2
              id="kova-gate-title"
              className="mt-2 font-display text-2xl font-semibold text-ink"
            >
              {siteConfig.noticeGate.declineHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {siteConfig.noticeGate.declineBody}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-cyan-deep underline-offset-4">
              <Link href="/research-use" onClick={() => setGate("accepted")} className="underline">
                Research-use notice
              </Link>
              <Link href="/terms" onClick={() => setGate("accepted")} className="underline">
                Terms draft
              </Link>
              <Link href="/privacy" onClick={() => setGate("accepted")} className="underline">
                Privacy draft
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setGate("open")}
              className="mt-6 w-full bg-graphite px-4 py-3 text-sm font-medium text-stone-bg transition-colors hover:bg-graphite-soft"
            >
              Review notice again
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-deep">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{siteConfig.noticeGate.eyebrow}</span>
            </div>
            <h2
              id="kova-gate-title"
              className="mt-3 font-display text-2xl font-semibold leading-tight text-ink"
            >
              {siteConfig.noticeGate.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {siteConfig.noticeGate.body}
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                ref={confirmRef}
                type="button"
                onClick={() => setGate("accepted")}
                className="w-full bg-graphite px-4 py-3 text-sm font-semibold text-stone-bg transition-colors hover:bg-graphite-soft"
              >
                {siteConfig.noticeGate.confirmLabel}
              </button>
              <button
                type="button"
                onClick={() => setGate("declined")}
                className="w-full border border-stone-line bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-graphite"
              >
                {siteConfig.noticeGate.declineLabel}
              </button>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-stone-line pt-4 text-xs text-ink-muted">
              <span>Scoped to {siteConfig.name} only</span>
              <div className="flex gap-3">
                <Link href="/terms" onClick={() => setGate("accepted")} className="underline hover:text-ink">
                  Terms
                </Link>
                <Link href="/privacy" onClick={() => setGate("accepted")} className="underline hover:text-ink">
                  Privacy
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
