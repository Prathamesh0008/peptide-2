import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SavedPacksClient } from "@/features/catalogue/SavedPacksClient";
import { getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Saved Packs",
  robots: { index: false, follow: false },
};

export default function SavedPage() {
  const products = getProducts();
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Saved packs" }]} />
      <h1 className="font-display text-2xl font-semibold text-ink">
        Saved reference packs
      </h1>
      <p className="mt-2 mb-8 text-base text-ink-muted">
        Stored locally in this browser under the <code className="font-mono">kova_lab_v1_saved</code> namespace.
      </p>
      <SavedPacksClient products={products} />
    </section>
  );
}
