import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-deep">
        404 · Not found
      </p>
      <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-ink">
        That record does not exist
      </h1>
      <p className="mt-4 text-base text-ink-muted">
        The pack, collection or batch document URL could not be found in Kova Lab.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="bg-graphite px-6 py-2 text-base font-medium text-stone-bg transition-colors hover:bg-graphite-soft"
        >
          Browse catalogue
        </Link>
        <Link
          href="/lab-results"
          className="border border-stone-line bg-white px-6 py-2 text-base font-medium text-ink transition-colors hover:border-graphite"
        >
          Check lab results
        </Link>
      </div>
    </section>
  );
}
