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
  const status = useSyncExternalStore<GateState>(subscribeGate, getClientGateState, () => "checking");
  const confirmRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (status === "open") confirmRef.current?.focus();
  }, [status]);

  if (status === "checking" || status === "accepted") return null;

  const setGate = (next: "accepted" | "declined" | "open") => {
    try {
      if (next === "open") window.localStorage.removeItem(siteConfig.noticeGate.storageKey);
      else window.localStorage.setItem(siteConfig.noticeGate.storageKey, next);
      if (next === "accepted") {
        document.cookie = `${siteConfig.noticeGate.cookieName}=accepted; path=/; max-age=2592000; SameSite=Lax`;
      }
      window.dispatchEvent(new Event(GATE_EVENT));
    } catch { /* ignore */ }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-graphite/55 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kova-gate-title"
      onKeyDown={(e) => { if (e.key === "Escape") setGate("declined"); }}
    >
      <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white/95 p-8 shadow-2xl backdrop-blur-xl">
        {status === "declined" ? (
          <div className="space-y-4 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
              {siteConfig.name} · Notice
            </p>
            <h2 id="kova-gate-title" className="font-display text-2xl font-bold text-ink">
              {siteConfig.noticeGate.declineHeading}
            </h2>
            <p className="text-base text-ink-muted">{siteConfig.noticeGate.declineBody}</p>
            <div className="flex justify-center gap-4 text-xs font-semibold text-cobalt underline underline-offset-4">
              <Link href="/terms" onClick={() => setGate("accepted")}>Terms</Link>
              <Link href="/privacy" onClick={() => setGate("accepted")}>Privacy</Link>
            </div>
            <button
              type="button"
              onClick={() => setGate("open")}
              className="w-full rounded-full bg-graphite px-6 py-4 text-base font-semibold text-white hover:bg-cobalt"
            >
              Review notice again
            </button>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-red-700">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{siteConfig.noticeGate.eyebrow}</span>
            </div>
            <h2 id="kova-gate-title" className="font-display text-2xl font-bold text-ink">
              {siteConfig.noticeGate.title}
            </h2>
            <p className="text-base text-ink-muted">{siteConfig.noticeGate.body}</p>
            <div className="flex flex-col gap-2 pt-2">
              <button
                ref={confirmRef}
                type="button"
                onClick={() => setGate("accepted")}
                className="w-full rounded-full bg-graphite px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-cobalt"
              >
                {siteConfig.noticeGate.confirmLabel}
              </button>
              <button
                type="button"
                onClick={() => setGate("declined")}
                className="w-full rounded-full border border-stone-line bg-stone-bg px-6 py-4 text-base font-medium text-ink transition-colors hover:border-graphite"
              >
                {siteConfig.noticeGate.declineLabel}
              </button>
            </div>
            <div className="flex items-center justify-center gap-6 pt-2 text-xs text-ink-muted">
              <Link href="/terms" onClick={() => setGate("accepted")} className="underline hover:text-ink">Terms</Link>
              <Link href="/privacy" onClick={() => setGate("accepted")} className="underline hover:text-ink">Privacy</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
