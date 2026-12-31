"use client";

import { useState } from "react";

export function HomeForms() {
  const [cbName, setCbName] = useState("");
  const [cbEmail, setCbEmail] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbNote, setCbNote] = useState("");
  const [cbState, setCbState] = useState<{ status: "idle" | "busy" | "ok" | "err"; msg: string }>({ status: "idle", msg: "" });
  const [nlEmail, setNlEmail] = useState("");
  const [nlState, setNlState] = useState<{ status: "idle" | "busy" | "ok" | "err"; msg: string }>({ status: "idle", msg: "" });

  async function submitCallback(e: React.FormEvent) {
    e.preventDefault();
    setCbState({ status: "busy", msg: "" });
    const res = await fetch("/api/enquiries", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "callback", name: cbName, email: cbEmail, phone: cbPhone, subject: "Homepage callback request", message: cbNote }),
    });
    const data = await res.json();
    setCbState(res.ok ? { status: "ok", msg: data.message } : { status: "err", msg: data.error || "Could not submit." });
    if (res.ok) { setCbName(""); setCbEmail(""); setCbPhone(""); setCbNote(""); }
  }

  async function submitNewsletter(e: React.FormEvent) {
    e.preventDefault();
    setNlState({ status: "busy", msg: "" });
    const res = await fetch("/api/enquiries", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "newsletter", email: nlEmail, subject: "Catalogue digest signup" }),
    });
    const data = await res.json();
    setNlState(res.ok ? { status: "ok", msg: data.message } : { status: "err", msg: data.error || "Could not save." });
    if (res.ok) setNlEmail("");
  }

  return (
    <section className="relative overflow-hidden border-t border-stone-line bg-stone-panel py-16">
      <div className="ambient-orb-cobalt pointer-events-none absolute -bottom-24 right-8 h-96 w-96 rounded-full opacity-50" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="glass-surface rounded-3xl p-8 lg:col-span-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">Callback / Enquiry</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink">Request a demo desk callback</h2>
          <form onSubmit={submitCallback} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input required value={cbName} onChange={(e) => setCbName(e.target.value)} placeholder="Full name" aria-label="Full name" className="rounded-xl border border-stone-line bg-white/80 px-4 py-2 text-base" />
            <input type="email" required value={cbEmail} onChange={(e) => setCbEmail(e.target.value)} placeholder="Email address" aria-label="Email" className="rounded-xl border border-stone-line bg-white/80 px-4 py-2 text-base" />
            <input value={cbPhone} onChange={(e) => setCbPhone(e.target.value)} placeholder="Phone (optional)" aria-label="Phone" className="rounded-xl border border-stone-line bg-white/80 px-4 py-2 text-base" />
            <input value={cbNote} onChange={(e) => setCbNote(e.target.value)} placeholder="Batch or note" aria-label="Note" className="rounded-xl border border-stone-line bg-white/80 px-4 py-2 text-base" />
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" disabled={cbState.status === "busy"} className="rounded-full bg-graphite px-6 py-4 text-base font-semibold text-white hover:bg-cobalt">
                {cbState.status === "busy" ? "Saving…" : "Save callback request"}
              </button>
              {cbState.msg ? <p role="status" className="text-xs font-semibold text-cobalt">{cbState.msg}</p> : null}
            </div>
          </form>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-graphite p-8 text-white shadow-xl lg:col-span-5">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-300">Catalogue Digest</p>
            <h2 className="font-display text-2xl font-bold">Batch & pack update notes</h2>
            <p className="text-base text-white/75">Receive batch release notifications and pack availability updates. Preview environment — no external email sent.</p>
          </div>
          <form onSubmit={submitNewsletter} className="space-y-4">
            <input type="email" required value={nlEmail} onChange={(e) => setNlEmail(e.target.value)} placeholder="research@example.com" aria-label="Digest email" className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-base text-white placeholder:text-white/50" />
            <button type="submit" disabled={nlState.status === "busy"} className="w-full rounded-full bg-cobalt px-6 py-4 text-base font-semibold text-white hover:bg-white hover:text-graphite">
              {nlState.status === "busy" ? "Saving…" : "Subscribe (demo)"}
            </button>
            {nlState.msg ? <p role="status" className="text-xs text-blue-300">{nlState.msg}</p> : null}
          </form>
        </div>
      </div>
    </section>
  );
}
