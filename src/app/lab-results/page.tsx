import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LabResultsClient } from "@/features/documents/LabResultsClient";
import { getAllBatchDocuments } from "@/server/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Lab Results & Batch Documents",
};

export default async function LabResultsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const reqCode = typeof sp.request === "string" ? sp.request : "";
  const documents = getAllBatchDocuments();

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Lab results" }]} />
      <div className="mb-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-deep">
          Watermarked Sample PDFs
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-5xl">
          Lab results & batch index
        </h1>
        <p className="mt-2 text-base text-ink-muted">
          Every record below is synthetic demonstration data. Available records stream watermarked PDF summaries via <code className="font-mono">pdf-lib</code>; missing records route straight to the request queue.
        </p>
      </div>
      <LabResultsClient documents={documents} initialRequestCode={reqCode} />
    </section>
  );
}
