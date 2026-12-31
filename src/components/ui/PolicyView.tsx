import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function PolicyView({
  crumb,
  title,
  subtitle,
  sections,
}: {
  crumb: string;
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: crumb }]} />
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-deep">
        Editable Draft Document
      </p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-5xl">
        {title}
      </h1>
      <p className="mt-2 text-base text-ink-muted">{subtitle}</p>
      <div className="mt-8 space-y-6 border-t border-stone-line pt-8">
        {sections.map((s) => (
          <section key={s.heading} className="border border-stone-line bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-ink">{s.heading}</h2>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
