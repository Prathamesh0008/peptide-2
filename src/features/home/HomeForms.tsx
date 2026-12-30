"use client";

import { useState } from "react";

export function HomeForms() {
  const [cbName, setCbName] = useState("");
  const [cbEmail, setCbEmail] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbNote, setCbNote] = useState("");
  const [cbState, setCbState] = useState<{ status: "idle" | "busy" | "ok" | "err"; msg: string }>({
    status: "idle",
    msg: "",
  });

  const [nlEmail, setNlEmail] = useState("");
  const [nlState, setNlState] = useState<{ status: "idle" | "busy" | "ok" | "err"; msg: string }>({
    status: "idle",
    msg: "",
  });

  async function submitCallback(e: React.FormEvent) {
    e.preventDefault();
    setCbState({ status: "busy", msg: "" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "callback",
          name: cbName,
          email: cbEmail,
          phone: cbPhone,
          subject: "Homepage callback request",
          message: cbNote,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCbState({ status: "err", msg: data.error || "Could not submit request." });
        return;
      }
      setCbState({ status: "ok", msg: data.message });
      setCbName("");
      setCbEmail("");
      setCbPhone("");
      setCbNote("");
    } catch {
      setCbState({ status: "err", msg: "Network error. Please retry." });
    }
  }

  async function submitNewsletter(e: React.FormEvent) {
    e.preventDefault();
    setNlState({ status: "busy", msg: "" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          email: nlEmail,
          subject: "Catalogue digest signup",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNlState({ status: "err", msg: data.error || "Could not save email." });
        return;
      }
      setNlState({ status: "ok", msg: data.message });
      setNlEmail("");
    } catch {
      setNlState({ status: "err", msg: "Network error. Please retry." });
    }
  }

  return (
    <section className="border-t border-stone-line bg-stone-panel py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="border border-stone-line bg-white p-6 sm:p-8 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-deep">
            Callback / Enquiry
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
            Request a demo desk callback
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Saves locally to SQLite and writes a confirmation preview to storage/outbox/.
          </p>

          <form onSubmit={submitCallback} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cb-name" className="block text-xs font-semibold text-ink">
                Full name
              </label>
              <input
                id="cb-name"
                required
                value={cbName}
                onChange={(e) => setCbName(e.target.value)}
                placeholder="Aarav Mehta (demo)"
                className="mt-1.5 w-full border border-stone-line bg-stone-bg px-3 py-2.5 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="cb-email" className="block text-xs font-semibold text-ink">
                Email
              </label>
              <input
                id="cb-email"
                type="email"
                required
                value={cbEmail}
                onChange={(e) => setCbEmail(e.target.value)}
                placeholder="demo@example.com"
                className="mt-1.5 w-full border border-stone-line bg-stone-bg px-3 py-2.5 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="cb-phone" className="block text-xs font-semibold text-ink">
                Phone (optional)
              </label>
              <input
                id="cb-phone"
                value={cbPhone}
                onChange={(e) => setCbPhone(e.target.value)}
                placeholder="9876543210"
                className="mt-1.5 w-full border border-stone-line bg-stone-bg px-3 py-2.5 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="cb-note" className="block text-xs font-semibold text-ink">
                Note / batch ID
              </label>
              <input
                id="cb-note"
                value={cbNote}
                onChange={(e) => setCbNote(e.target.value)}
                placeholder="Questions about KV-204"
                className="mt-1.5 w-full border border-stone-line bg-stone-bg px-3 py-2.5 text-sm text-ink"
              />
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={cbState.status === "busy"}
                className="bg-graphite px-5 py-2.5 text-sm font-semibold text-stone-bg transition-colors hover:bg-graphite-soft disabled:opacity-60"
              >
                {cbState.status === "busy" ? "Saving…" : "Save callback request"}
              </button>
              {cbState.msg ? (
                <p
                  role="status"
                  className={`text-sm ${
                    cbState.status === "err" ? "text-red-700" : "text-cyan-deep"
                  }`}
                >
                  {cbState.msg}
                </p>
              ) : null}
            </div>
          </form>
        </div>

        <div className="flex flex-col justify-between border border-graphite-line bg-graphite p-6 text-stone-bg sm:p-8 lg:col-span-5 dark-surface">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-bright">
              Catalogue Digest
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">
              Batch & pack update notes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-bg/75">
              Sign up to verify local form persistence and duplicate protection. No external emails are sent during demo mode.
            </p>
          </div>

          <form onSubmit={submitNewsletter} className="mt-6 space-y-3">
            <label htmlFor="nl-email" className="block text-xs font-semibold text-stone-bg/85">
              Email address
            </label>
            <input
              id="nl-email"
              type="email"
              required
              value={nlEmail}
              onChange={(e) => setNlEmail(e.target.value)}
              placeholder="research@example.com"
              className="w-full border border-graphite-line bg-graphite-soft px-3.5 py-2.5 text-sm text-stone-bg placeholder:text-stone-bg/45"
            />
            <button
              type="submit"
              disabled={nlState.status === "busy"}
              className="w-full bg-cyan-bright px-4 py-2.5 text-sm font-semibold text-graphite transition-colors hover:bg-white disabled:opacity-60"
            >
              {nlState.status === "busy" ? "Saving…" : "Subscribe (local demo)"}
            </button>
            {nlState.msg ? (
              <p
                role="status"
                className={`text-xs ${
                  nlState.status === "err" ? "text-amber-300" : "text-cyan-bright"
                }`}
              >
                {nlState.msg}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
