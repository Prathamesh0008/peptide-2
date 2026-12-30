export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  body: string[];
}

export interface FaqGroup {
  id: string;
  label: string;
  items: { q: string; a: string }[];
}

export interface QualityStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
  metricLabel: string;
  metricValue: string;
}

export const homeContent = {
  hero: {
    eyebrow: "INDIA · DEMO REFERENCE STORE",
    title: "Reference packs built for clean records.",
    subtitle:
      "Browse fictional laboratory peptide packs, switch vial formats inline, inspect watermarked sample documentation and track simulated dispatches in INR.",
    primaryCta: { label: "Browse catalogue", href: "/shop" },
    secondaryCta: { label: "View lab results", href: "/lab-results" },
    heroImage: "/images/hero-pack.webp",
    heroImageAlt:
      "Original studio illustration of a dark graphite Kova Lab sealed reference pack vial with cyan ring band",
    specStrip: [
      { label: "Currency", value: "INR (paise exact)" },
      { label: "Documentation", value: "Sample PDF per batch" },
      { label: "Payments", value: "Local simulator + COD" },
      { label: "Order lookup", value: "Token-protected tracking" },
    ],
  },
  qualitySteps: [
    {
      step: "01",
      title: "Lot-tagged packaging",
      summary:
        "Every demo SKU maps to an explicit batch identifier recorded in the local SQLite database.",
      detail:
        "Batch tags connect product variants, stock counts and document states so catalogue updates never drift out of sync with certificates.",
      image: "/images/step-lot.webp",
      imageAlt: "Illustration of Kova Lab lot-tagged glass reference vial",
      metricLabel: "Traceability",
      metricValue: "SKU → Lot → PDF",
    },
    {
      step: "02",
      title: "Sample record inspection",
      summary:
        "Each available batch generates a watermarked PDF summary on demand using pdf-lib.",
      detail:
        "Missing records are labelled honestly and linked directly to the batch-document request queue rather than showing fabricated certificates.",
      image: "/images/step-report.webp",
      imageAlt: "Illustration of Kova Lab watermarked sample document sheet",
      metricLabel: "Document state",
      metricValue: "Available / Pending",
    },
    {
      step: "03",
      title: "Controlled order dispatch",
      summary:
        "Atomic stock checks and separate payment/fulfilment states power the tracking timeline.",
      detail:
        "Admins advance orders through Placed, Confirmed, Packed, Dispatched and Delivered while writing notification previews to the private local outbox.",
      image: "/images/step-dispatch.webp",
      imageAlt: "Illustration of Kova Lab protective transit carton mockup",
      metricLabel: "Tracking",
      metricValue: "Event-backed status",
    },
  ] satisfies QualityStep[],
  supportTabs: [
    {
      id: "ordering",
      label: "Ordering & Demo Pay",
      heading: "Predictable cart totals and safe retries",
      body: "Totals are recalculated on the server in integer paise using the live SQLite catalogue. Volume discounts apply automatically at 3, 5 and 10 units per line when enabled, and duplicate checkout submissions return the original order instead of double-charging.",
      bullets: [
        "Prices displayed in Indian Rupees with inclusive GST breakdown",
        "Local payment simulator supports Success, Failure, Cancellation and Retry",
        "Test Cash-on-Delivery path exercises the exact same stock rules",
      ],
      cta: { label: "Go to shop", href: "/shop" },
    },
    {
      id: "documents",
      label: "Batch Documents",
      heading: "Watermarked samples, honest missing states",
      body: "Available fictional batches generate downloadable watermarked PDF summaries clearly marked as synthetic demo data. Where a product deliberately lacks a certificate, the lab results index shows an unavailable badge and routes directly to the request form.",
      bullets: [
        "Searchable lab results index by product name or lot code",
        "Direct PDF download served via validated server endpoint",
        "Requests saved in SQLite and visible inside the admin desk",
      ],
      cta: { label: "Open lab results", href: "/lab-results" },
    },
    {
      id: "tracking",
      label: "Dispatch & Tracking",
      heading: "Separate payment and fulfilment timelines",
      body: "Each order receives a unique tracking token returned on the confirmation receipt. Guests can inspect status without creating an account, while signed-in customers see full history inside their protected account area.",
      bullets: [
        "Ownership-checked guest tracking requires Order # and token",
        "Admin status updates immediately reflect on the customer timeline",
        "Status email previews saved locally in storage/outbox/",
      ],
      cta: { label: "Track an order", href: "/track-order" },
    },
  ],
};

export const faqGroups: FaqGroup[] = [
  {
    id: "orders",
    label: "Orders & Pricing",
    items: [
      {
        q: "Are these real products or real orders?",
        a: "No. Kova Lab is an offline-capable demonstration storefront with fictional inventory, synthetic batch numbers and simulated checkout flows. No real charges or shipments occur.",
      },
      {
        q: "How are INR totals and GST calculated?",
        a: "Every variant stores its unit price in integer paise. Server-side checkout applies optional volume tiers (3+ -5%, 5+ -10%, 10+ -15%), shipping threshold (free at ₹10,000+), optional COD fee (₹75) and extracts the inclusive 18% GST share for display.",
      },
      {
        q: "What happens if a payment fails or I click Pay twice?",
        a: "A unique idempotency key prevents duplicate orders on double-click. If a simulated online payment fails or is cancelled, the order stays unpaid/failed and your cart remains recoverable so you can retry cleanly.",
      },
    ],
  },
  {
    id: "docs",
    label: "Documentation",
    items: [
      {
        q: "Why does every downloaded PDF carry a large watermark?",
        a: "To preserve content integrity during development and testing, every sample batch PDF generated by Kova Lab is stamped as synthetic demo data and excludes real lab names, signatures or accreditations.",
      },
      {
        q: "What if a pack does not yet have a sample document?",
        a: "One or more demo items intentionally model a missing-document state. You can submit a batch-document request from the Lab Results page; it persists in SQLite and appears in the admin queue.",
      },
    ],
  },
  {
    id: "tracking",
    label: "Tracking & Access",
    items: [
      {
        q: "How do guests track an order securely?",
        a: "On order confirmation, a guest tracking token is provided alongside the order number (format KVL-XXXXXX). Both values are required on /track-order so nobody can guess or enumerate another person's order.",
      },
      {
        q: "Does signing into Kova Lab sign me into the other three local apps?",
        a: "No. Session cookies, localStorage keys and secrets are strictly namespaced to kova_lab so all four stores can run side by side without crossing sessions.",
      },
    ],
  },
];

export const journalArticles: JournalArticle[] = [
  {
    slug: "how-lot-traceability-is-modelled",
    title: "How lot traceability is modelled across SKU variants",
    excerpt:
      "A practical note on linking variant stock, batch IDs and downloadable sample summaries inside one SQLite source of truth.",
    category: "Documentation",
    publishedAt: "2026-11-12",
    readMinutes: 4,
    body: [
      "Reliable catalogue tooling starts by avoiding duplicated facts. In Kova Lab, each product owns its descriptive record, each variant owns price in integer paise and stock count, and each batch document row links explicitly to a product and lot code.",
      "When an admin updates stock or attaches a new sample record, storefront pages read those changes directly on the next request without restarting the server or editing static files.",
      "Because this repository serves as a local demonstration, sample purity values and analysis dates are clearly labelled as fictional placeholders rather than real laboratory findings.",
    ],
  },
  {
    slug: "integer-paise-pricing-and-idempotency",
    title: "Avoiding rounding drift with integer paise and idempotent checkout",
    excerpt:
      "Why retail systems store INR as integer paise and guard checkout mutations with IMMEDIATE SQLite transactions.",
    category: "Engineering",
    publishedAt: "2026-11-28",
    readMinutes: 5,
    body: [
      "Floating-point rupees introduce subtle off-by-one errors when applying volume percentages or GST breakdowns. Storing 125000 instead of 1250.00 keeps cart, checkout, order row and receipt arithmetic deterministic.",
      "Concurrency matters even on a single-node SQLite store. Checking and decrementing stock inside an IMMEDIATE transaction guarantees that two simultaneous buyers competing for the last pack never oversell.",
      "Finally, attaching an idempotency key to every checkout submission ensures network retries and double-clicks return the existing order record instead of creating duplicate orders.",
    ],
  },
  {
    slug: "reading-demo-fulfilment-states",
    title: "Keeping payment status separate from fulfilment status",
    excerpt:
      "Why cash-on-delivery orders and failed card retries become clearer when payment and dispatch evolve independently.",
    category: "Operations",
    publishedAt: "2026-12-09",
    readMinutes: 3,
    body: [
      "Collapsing every order into one status field breaks down quickly: a cash-on-delivery order can be dispatched while payment is still due, and an online retry can transition from failed to paid before packing begins.",
      "Kova Lab stores payment_status and fulfilment_status separately and logs each change to order_events so the tracking page displays an honest timeline driven directly by saved admin updates.",
    ],
  },
  {
    slug: "watermarked-sample-documents",
    title: "Why sample documents remain visibly watermarked in demo builds",
    excerpt:
      "Balancing realistic PDF preview workflows against strict content integrity guidelines.",
    category: "Standards",
    publishedAt: "2026-12-19",
    readMinutes: 3,
    body: [
      "Downloadable documents are central to analytical supply storefronts, so demo builds should exercise real PDF generation and download routes rather than dead links.",
      "Using pdf-lib lets the server produce compact, readable PDF summaries stamped with diagonal sample watermarks—giving engineers realistic testing without fabricating real laboratory certificates.",
    ],
  },
];

export const policyDrafts = {
  about: {
    title: "About Kova Lab",
    subtitle: "Editable demo brand overview",
    sections: [
      {
        heading: "Independent demo storefront",
        body: "Kova Lab is a fictional working brand designed to demonstrate a product-led editorial storefront for India with INR pricing, inline variant switching, watermarked sample documentation and token-protected order tracking.",
      },
      {
        heading: "Replaceable configuration",
        body: "Brand name, navigation, pricing rules, contact placeholders and feature switches live in src/config/site.ts. Live catalogue, variants, stock, orders and requests are persisted inside this app's standalone SQLite database.",
      },
    ],
  },
  shipping: {
    title: "Shipping Information (Draft)",
    subtitle: "Placeholder policy for local demonstration — replace before live use",
    sections: [
      {
        heading: "Simulated dispatch timelines",
        body: "Local orders advance through Placed, Confirmed, Packed, Dispatched and Delivered inside the admin console. No physical parcels are dispatched in demo mode.",
      },
      {
        heading: "Demo shipping fee rules",
        body: "Standard demo shipping is ₹199 per order and waived automatically when the discounted subtotal reaches ₹10,000 or more. Test COD adds ₹75 unless fee overrides are switched on for automated tests.",
      },
    ],
  },
  returns: {
    title: "Returns & Issue Reporting (Draft)",
    subtitle: "Placeholder policy for local demonstration — replace before live use",
    sections: [
      {
        heading: "Order discrepancies",
        body: "Before taking a store live, publish your verified return eligibility, damaged-transit reporting window and refund processing timelines here. In demo mode, submit test enquiries through the Contact page.",
      },
    ],
  },
  privacy: {
    title: "Privacy Notice (Draft)",
    subtitle: "Placeholder draft — replace with reviewed legal copy before live launch",
    sections: [
      {
        heading: "Local demo storage",
        body: "In local demonstration mode, account credentials (bcrypt-hashed), test orders, addresses and form submissions remain inside ./data/kova-lab.sqlite and private email previews remain in ./storage/outbox/. Nothing is transmitted to external services.",
      },
      {
        heading: "Isolated cookies",
        body: "Session cookies use the kova_lab prefix so signing into Kova Lab never affects any sibling storefront running on another port.",
      },
    ],
  },
  terms: {
    title: "Terms of Demo Use (Draft)",
    subtitle: "Placeholder draft — replace with counsel-reviewed terms before live launch",
    sections: [
      {
        heading: "Demonstration scope only",
        body: "All catalogue items, prices, stock levels, batch codes and sample PDF certificates displayed on this application are fictional test records. Do not enter real payment card details or personal production data.",
      },
    ],
  },
  researchUse: {
    title: "Research-Use Notice",
    subtitle: "Mandatory scope reminder for this demonstration storefront",
    sections: [
      {
        heading: "Analytical & laboratory demonstration only",
        body: "Every fictional pack in this storefront is modelled strictly as an in-vitro analytical laboratory reference item. This application intentionally excludes personal dosing instructions, preparation/reconstitution guides, clinical claims and treatment advice.",
      },
      {
        heading: "Configurable acknowledgement gate",
        body: "The initial acknowledgement dialog can be enabled or disabled in src/config/site.ts (or via ENABLE_AGE_GATE=false in .env). Selecting Decline pauses entry without blocking policy review.",
      },
    ],
  },
};
