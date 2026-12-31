"use client";

import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-deep">
        Application Error
      </p>
      <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
        Something went wrong loading this view
      </h1>
      <p className="mt-4 text-base text-ink-muted">
        {error.message || "An unexpected error occurred in the local demo server."}{error.digest ? ` (Ref: ${error.digest})` : ""}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="bg-graphite px-6 py-2 text-base font-medium text-stone-bg transition-colors hover:bg-graphite-soft"
        >
          Try again
        </button>
        <Link
          href="/"
          className="border border-stone-line bg-white px-6 py-2 text-base font-medium text-ink transition-colors hover:border-graphite"
        >
          Return home
        </Link>
      </div>
    </section>
  );
}
