import type Database from "better-sqlite3";

export interface SeedCategory {
  id: string;
  slug: string;
  name: string;
  code: string;
  description: string;
  sortOrder: number;
}

export interface SeedVariant {
  id: string;
  sku: string;
  label: string;
  packSize: string;
  pricePaise: number;
  compareAtPaise: number | null;
  stockQty: number;
  lowStockThreshold: number;
  imageUrl?: string;
}

export interface SeedProduct {
  id: string;
  slug: string;
  categorySlug: string;
  name: string;
  shortCode: string;
  shortDescription: string;
  description: string;
  specs: Record<string, string>;
  imageUrl: string;
  gallery: string[];
  batchCode: string | null;
  featured: boolean;
  sortOrder: number;
  variants: SeedVariant[];
  document?: {
    id: string;
    batchCode: string;
    status: "available" | "missing" | "archived";
    purityDemoValue: string;
    identityMethod: string;
    issuedDate: string;
    summary: string;
  };
}

export const seedCategories: SeedCategory[] = [
  {
    id: "cat-ref",
    slug: "reference-fragments",
    name: "Reference Fragments",
    code: "RF",
    description:
      "Fictional linear peptide reference packs for chromatography method checks and demo cataloguing.",
    sortOrder: 1,
  },
  {
    id: "cat-assay",
    slug: "assay-standards",
    name: "Assay Standards",
    code: "AS",
    description:
      "Synthetic standard vials designed to illustrate variant selection, lot tags and batch PDF states.",
    sortOrder: 2,
  },
  {
    id: "cat-cal",
    slug: "calibration-kits",
    name: "Calibration Kits",
    code: "CK",
    description:
      "Multi-vial demo calibration packs showcasing pack-size tiers and stock thresholds.",
    sortOrder: 3,
  },
  {
    id: "cat-acc",
    slug: "lab-accessories",
    name: "Lab Accessories",
    code: "LA",
    description:
      "Demo handling accessories and low-cost test packs with single-unit and multi-pack variants.",
    sortOrder: 4,
  },
];

export const seedProducts: SeedProduct[] = [
  {
    id: "prod-kv-101",
    slug: "kv-101-linear-fragment",
    categorySlug: "reference-fragments",
    name: "KV-101 Linear Fragment (Demo)",
    shortCode: "KV-101",
    shortDescription:
      "Sealed fictional reference pack in 5 mg, 10 mg and 20 mg sample vials with lot PDF.",
    description:
      "KV-101 is a fictional laboratory reference peptide created solely to demonstrate Kova Lab pack selection, inline pricing updates and watermarked batch PDF downloads. Not for human, clinical or veterinary use.",
    specs: {
      "Catalogue Type": "Fictional demo reference vial",
      "Format": "Sealed glass pack (illustration)",
      "Demo Purity Field": "99.2% (synthetic placeholder)",
      "Storage Label": "Cool, dry dark archive (placeholder)",
      "HSN (Demo)": "2933 (example only)",
    },
    imageUrl: "/images/prod-kv-101.webp",
    gallery: ["/images/prod-kv-101.webp", "/images/step-lot.webp", "/images/step-report.webp"],
    batchCode: "KVL-2601-A",
    featured: true,
    sortOrder: 1,
    variants: [
      {
        id: "var-kv-101-5mg",
        sku: "KV101-5MG",
        label: "5 mg pack",
        packSize: "5 mg",
        pricePaise: 125000,
        compareAtPaise: 149000,
        stockQty: 18,
        lowStockThreshold: 5,
      },
      {
        id: "var-kv-101-10mg",
        sku: "KV101-10MG",
        label: "10 mg pack",
        packSize: "10 mg",
        pricePaise: 229000,
        compareAtPaise: 269000,
        stockQty: 3,
        lowStockThreshold: 5,
      },
      {
        id: "var-kv-101-20mg",
        sku: "KV101-20MG",
        label: "20 mg pack",
        packSize: "20 mg",
        pricePaise: 399000,
        compareAtPaise: null,
        stockQty: 0,
        lowStockThreshold: 4,
      },
    ],
    document: {
      id: "doc-kvl-2601-a",
      batchCode: "KVL-2601-A",
      status: "available",
      purityDemoValue: "99.2% (sample)",
      identityMethod: "Synthetic LC-MS placeholder",
      issuedDate: "2026-10-14",
      summary: "Synthetic demo summary for KV-101 lot KVL-2601-A. Watermarked sample only.",
    },
  },
  {
    id: "prod-kv-102",
    slug: "kv-102-control-sequence",
    categorySlug: "reference-fragments",
    name: "KV-102 Control Sequence (Demo)",
    shortCode: "KV-102",
    shortDescription:
      "Synthetic reference control pack with ₹750 entry vial and downloadable sample PDF.",
    description:
      "KV-102 models a fast-moving control vial across three pack tiers so shoppers and automated tests can verify exact INR totals, cart persistence and low-stock indicators.",
    specs: {
      "Catalogue Type": "Fictional demo reference vial",
      "Format": "Amber-capped glass vial (illustration)",
      "Demo Purity Field": "99.0% (synthetic placeholder)",
      "Lot Prefix": "KVL-2602",
    },
    imageUrl: "/images/prod-kv-102.webp",
    gallery: ["/images/prod-kv-102.webp", "/images/step-lot.webp"],
    batchCode: "KVL-2602-B",
    featured: true,
    sortOrder: 2,
    variants: [
      {
        id: "var-kv-102-2mg",
        sku: "KV102-2MG",
        label: "2 mg pack",
        packSize: "2 mg",
        pricePaise: 75000,
        compareAtPaise: null,
        stockQty: 24,
        lowStockThreshold: 5,
      },
      {
        id: "var-kv-102-5mg",
        sku: "KV102-5MG",
        label: "5 mg pack",
        packSize: "5 mg",
        pricePaise: 159000,
        compareAtPaise: 185000,
        stockQty: 11,
        lowStockThreshold: 4,
      },
      {
        id: "var-kv-102-10mg",
        sku: "KV102-10MG",
        label: "10 mg pack",
        packSize: "10 mg",
        pricePaise: 289000,
        compareAtPaise: null,
        stockQty: 2,
        lowStockThreshold: 5,
      },
    ],
    document: {
      id: "doc-kvl-2602-b",
      batchCode: "KVL-2602-B",
      status: "available",
      purityDemoValue: "99.0% (sample)",
      identityMethod: "Synthetic RP-HPLC placeholder",
      issuedDate: "2026-10-22",
      summary: "Synthetic demo summary for KV-102 lot KVL-2602-B. Watermarked sample only.",
    },
  },
  {
    id: "prod-kv-103",
    slug: "kv-103-cyclic-marker",
    categorySlug: "reference-fragments",
    name: "KV-103 Cyclic Marker (Demo)",
    shortCode: "KV-103",
    shortDescription:
      "Fictional cyclic peptide marker pack featuring low-stock 5 mg and standard 10 mg options.",
    description:
      "Demonstrates variant switching across low-stock and healthy-stock options with linked sample batch documentation.",
    specs: {
      "Catalogue Type": "Fictional cyclic demo standard",
      "Format": "Crimped vial mockup",
      "Demo Purity Field": "98.8% (synthetic placeholder)",
    },
    imageUrl: "/images/prod-kv-103.webp",
    gallery: ["/images/prod-kv-103.webp", "/images/step-report.webp"],
    batchCode: "KVL-2603-C",
    featured: true,
    sortOrder: 3,
    variants: [
      {
        id: "var-kv-103-5mg",
        sku: "KV103-5MG",
        label: "5 mg pack",
        packSize: "5 mg",
        pricePaise: 245000,
        compareAtPaise: 279000,
        stockQty: 1,
        lowStockThreshold: 3,
      },
      {
        id: "var-kv-103-10mg",
        sku: "KV103-10MG",
        label: "10 mg pack",
        packSize: "10 mg",
        pricePaise: 429000,
        compareAtPaise: null,
        stockQty: 9,
        lowStockThreshold: 3,
      },
    ],
    document: {
      id: "doc-kvl-2603-c",
      batchCode: "KVL-2603-C",
      status: "available",
      purityDemoValue: "98.8% (sample)",
      identityMethod: "Synthetic MS placeholder",
      issuedDate: "2026-11-02",
      summary: "Synthetic demo summary for KV-103 lot KVL-2603-C. Not a real lab report.",
    },
  },
  {
    id: "prod-kv-104",
    slug: "kv-104-terminal-tag",
    categorySlug: "reference-fragments",
    name: "KV-104 Terminal Tag (Demo)",
    shortCode: "KV-104",
    shortDescription:
      "Mid-range fictional peptide fragment pack with standard availability and batch file.",
    description:
      "Built for browsing pagination, collection filtering and related-product traversal across the reference fragments group.",
    specs: {
      "Catalogue Type": "Fictional reference item",
      "Format": "Single or dual vial pack",
      "Demo Purity Field": "99.3% (synthetic placeholder)",
    },
    imageUrl: "/images/prod-kv-104.webp",
    gallery: ["/images/prod-kv-104.webp"],
    batchCode: "KVL-2604-A",
    featured: true,
    sortOrder: 4,
    variants: [
      {
        id: "var-kv-104-5mg",
        sku: "KV104-5MG",
        label: "5 mg single",
        packSize: "5 mg",
        pricePaise: 185000,
        compareAtPaise: null,
        stockQty: 14,
        lowStockThreshold: 4,
      },
      {
        id: "var-kv-104-2x5mg",
        sku: "KV104-2X5MG",
        label: "2 × 5 mg pack",
        packSize: "10 mg",
        pricePaise: 339000,
        compareAtPaise: 370000,
        stockQty: 6,
        lowStockThreshold: 3,
      },
    ],
    document: {
      id: "doc-kvl-2604-a",
      batchCode: "KVL-2604-A",
      status: "available",
      purityDemoValue: "99.3% (sample)",
      identityMethod: "Synthetic LC-UV placeholder",
      issuedDate: "2026-11-08",
      summary: "Sample demo document record for KV-104 lot KVL-2604-A.",
    },
  },
  {
    id: "prod-kv-201",
    slug: "kv-201-assay-matrix",
    categorySlug: "assay-standards",
    name: "KV-201 Assay Matrix (Demo)",
    shortCode: "KV-201",
    shortDescription:
      "Multi-size synthetic assay standard demonstrating volume pricing and stock alerts.",
    description:
      "A fictional assay matrix pack used to test cart quantity editing, automatic discount tiers and admin price updates.",
    specs: {
      "Catalogue Type": "Fictional assay standard",
      "Format": "Sealed glass pack",
      "Demo Purity Field": "99.4% (synthetic placeholder)",
    },
    imageUrl: "/images/prod-kv-201.webp",
    gallery: ["/images/prod-kv-201.webp", "/images/step-report.webp"],
    batchCode: "KVL-2605-D",
    featured: true,
    sortOrder: 5,
    variants: [
      {
        id: "var-kv-201-5mg",
        sku: "KV201-5MG",
        label: "5 mg vial",
        packSize: "5 mg",
        pricePaise: 299000,
        compareAtPaise: 335000,
        stockQty: 12,
        lowStockThreshold: 4,
      },
      {
        id: "var-kv-201-15mg",
        sku: "KV201-15MG",
        label: "15 mg vial",
        packSize: "15 mg",
        pricePaise: 749000,
        compareAtPaise: null,
        stockQty: 4,
        lowStockThreshold: 4,
      },
    ],
    document: {
      id: "doc-kvl-2605-d",
      batchCode: "KVL-2605-D",
      status: "available",
      purityDemoValue: "99.4% (sample)",
      identityMethod: "Synthetic LC-MS placeholder",
      issuedDate: "2026-11-16",
      summary: "Synthetic demo summary for KV-201 lot KVL-2605-D.",
    },
  },
  {
    id: "prod-kv-202",
    slug: "kv-202-gradient-std",
    categorySlug: "assay-standards",
    name: "KV-202 Gradient Standard (Demo)",
    shortCode: "KV-202",
    shortDescription:
      "Demo chromatographic standard with single-vial and lab-box options.",
    description:
      "Fictional analytical standard demonstrating search matching and SKU-level stock visibility.",
    specs: {
      "Catalogue Type": "Fictional gradient standard",
      "Demo Purity Field": "99.1% (synthetic placeholder)",
    },
    imageUrl: "/images/prod-kv-202.webp",
    gallery: ["/images/prod-kv-202.webp"],
    batchCode: "KVL-2606-A",
    featured: false,
    sortOrder: 6,
    variants: [
      {
        id: "var-kv-202-10mg",
        sku: "KV202-10MG",
        label: "10 mg pack",
        packSize: "10 mg",
        pricePaise: 325000,
        compareAtPaise: null,
        stockQty: 15,
        lowStockThreshold: 4,
      },
      {
        id: "var-kv-202-30mg",
        sku: "KV202-30MG",
        label: "3 × 10 mg box",
        packSize: "30 mg",
        pricePaise: 895000,
        compareAtPaise: 975000,
        stockQty: 5,
        lowStockThreshold: 2,
      },
    ],
    document: {
      id: "doc-kvl-2606-a",
      batchCode: "KVL-2606-A",
      status: "available",
      purityDemoValue: "99.1% (sample)",
      identityMethod: "Synthetic HPLC placeholder",
      issuedDate: "2026-11-20",
      summary: "Synthetic demo summary for KV-202 lot KVL-2606-A.",
    },
  },
  {
    id: "prod-kv-203",
    slug: "kv-203-baseline-ref",
    categorySlug: "assay-standards",
    name: "KV-203 Baseline Reference (Demo)",
    shortCode: "KV-203",
    shortDescription:
      "Currently out-of-stock demo item illustrating restock request handling.",
    description:
      "All variants of KV-203 are intentionally seeded at zero stock or low stock so shoppers can verify out-of-stock purchase guards and working restock alerts.",
    specs: {
      "Catalogue Type": "Fictional baseline reference",
      "Status": "Demo restock scenario",
    },
    imageUrl: "/images/prod-kv-203.webp",
    gallery: ["/images/prod-kv-203.webp"],
    batchCode: "KVL-2607-R",
    featured: false,
    sortOrder: 7,
    variants: [
      {
        id: "var-kv-203-5mg",
        sku: "KV203-5MG",
        label: "5 mg pack",
        packSize: "5 mg",
        pricePaise: 215000,
        compareAtPaise: null,
        stockQty: 0,
        lowStockThreshold: 3,
      },
      {
        id: "var-kv-203-10mg",
        sku: "KV203-10MG",
        label: "10 mg pack",
        packSize: "10 mg",
        pricePaise: 389000,
        compareAtPaise: null,
        stockQty: 0,
        lowStockThreshold: 3,
      },
    ],
    document: {
      id: "doc-kvl-2607-r",
      batchCode: "KVL-2607-R",
      status: "archived",
      purityDemoValue: "Archived (sample)",
      identityMethod: "Synthetic archive placeholder",
      issuedDate: "2026-08-30",
      summary: "Archived placeholder record from previous fictional batch.",
    },
  },
  {
    id: "prod-kv-204",
    slug: "kv-204-pending-lot",
    categorySlug: "assay-standards",
    name: "KV-204 Pending Lot Standard (Demo)",
    shortCode: "KV-204",
    shortDescription:
      "Demo standard intentionally seeded with a missing batch document for request testing.",
    description:
      "KV-204 models the honest missing-document state: the pack is available in the catalogue, while its batch PDF is marked pending so users can test the batch-document request workflow.",
    specs: {
      "Catalogue Type": "Fictional pending-doc case",
      "Document State": "Unavailable (intentional demo case)",
    },
    imageUrl: "/images/prod-kv-204.webp",
    gallery: ["/images/prod-kv-204.webp"],
    batchCode: "KVL-2608-P",
    featured: true,
    sortOrder: 8,
    variants: [
      {
        id: "var-kv-204-5mg",
        sku: "KV204-5MG",
        label: "5 mg pack",
        packSize: "5 mg",
        pricePaise: 199000,
        compareAtPaise: null,
        stockQty: 10,
        lowStockThreshold: 3,
      },
      {
        id: "var-kv-204-10mg",
        sku: "KV204-10MG",
        label: "10 mg pack",
        packSize: "10 mg",
        pricePaise: 359000,
        compareAtPaise: null,
        stockQty: 7,
        lowStockThreshold: 3,
      },
    ],
    document: {
      id: "doc-kvl-2608-p",
      batchCode: "KVL-2608-P",
      status: "missing",
      purityDemoValue: "Pending",
      identityMethod: "Not yet uploaded (demo)",
      issuedDate: "2026-12-01",
      summary: "Intentionally missing document case for testing batch-document requests.",
    },
  },
  {
    id: "prod-kv-301",
    slug: "kv-301-tri-pack-kit",
    categorySlug: "calibration-kits",
    name: "KV-301 Tri-Pack Kit (Demo)",
    shortCode: "KV-301",
    shortDescription:
      "Three-vial fictional calibration kit crossing the free-shipping threshold.",
    description:
      "Showcases kit-level pricing, higher INR values formatted in the Indian numbering system (₹10,450) and dispatch carton mockup art.",
    specs: {
      "Catalogue Type": "Fictional multi-vial kit",
      "Contents": "3 sealed placeholder vials",
    },
    imageUrl: "/images/prod-kv-301.webp",
    gallery: ["/images/prod-kv-301.webp", "/images/step-dispatch.webp"],
    batchCode: "KVL-2609-K",
    featured: false,
    sortOrder: 9,
    variants: [
      {
        id: "var-kv-301-kit",
        sku: "KV301-KIT3",
        label: "3-vial kit",
        packSize: "3 × 5 mg",
        pricePaise: 549000,
        compareAtPaise: 599000,
        stockQty: 8,
        lowStockThreshold: 3,
      },
      {
        id: "var-kv-301-kit6",
        sku: "KV301-KIT6",
        label: "6-vial kit",
        packSize: "6 × 5 mg",
        pricePaise: 1045000,
        compareAtPaise: 1180000,
        stockQty: 4,
        lowStockThreshold: 2,
      },
    ],
    document: {
      id: "doc-kvl-2609-k",
      batchCode: "KVL-2609-K",
      status: "available",
      purityDemoValue: "99.5% (sample)",
      identityMethod: "Synthetic composite placeholder",
      issuedDate: "2026-12-03",
      summary: "Synthetic demo kit summary for lot KVL-2609-K.",
    },
  },
  {
    id: "prod-kv-302",
    slug: "kv-302-quad-bench-set",
    categorySlug: "calibration-kits",
    name: "KV-302 Quad Bench Set (Demo)",
    shortCode: "KV-302",
    shortDescription:
      "Four-vial synthetic bench calibration set with traceable lot summary.",
    description:
      "Demonstrates higher-value INR formatting and free-shipping eligibility in the cart summary.",
    specs: {
      "Catalogue Type": "Fictional bench kit",
      "Contents": "4 sealed placeholder vials",
    },
    imageUrl: "/images/prod-kv-302.webp",
    gallery: ["/images/prod-kv-302.webp", "/images/step-dispatch.webp"],
    batchCode: "KVL-2610-K",
    featured: false,
    sortOrder: 10,
    variants: [
      {
        id: "var-kv-302-set",
        sku: "KV302-SET4",
        label: "4-vial set",
        packSize: "4 × 10 mg",
        pricePaise: 1180000,
        compareAtPaise: 1290000,
        stockQty: 5,
        lowStockThreshold: 2,
      },
    ],
    document: {
      id: "doc-kvl-2610-k",
      batchCode: "KVL-2610-K",
      status: "available",
      purityDemoValue: "99.2% (sample)",
      identityMethod: "Synthetic LC-MS placeholder",
      issuedDate: "2026-12-06",
      summary: "Synthetic demo summary for KV-302 quad bench set.",
    },
  },
  {
    id: "prod-kv-303",
    slug: "kv-303-archive-tray",
    categorySlug: "calibration-kits",
    name: "KV-303 Archive Tray (Demo)",
    shortCode: "KV-303",
    shortDescription:
      "Fictional organizer kit with no linked batch document row yet.",
    description:
      "Exercises catalogue cards and product pages where no batch_documents record exists at all, displaying an honest unavailable notice.",
    specs: {
      "Catalogue Type": "Fictional hardware tray",
      "Document State": "Not applicable / missing",
    },
    imageUrl: "/images/prod-kv-303.webp",
    gallery: ["/images/prod-kv-303.webp"],
    batchCode: null,
    featured: false,
    sortOrder: 11,
    variants: [
      {
        id: "var-kv-303-std",
        sku: "KV303-TRAY1",
        label: "10-slot tray",
        packSize: "1 unit",
        pricePaise: 165000,
        compareAtPaise: null,
        stockQty: 20,
        lowStockThreshold: 5,
      },
      {
        id: "var-kv-303-lg",
        sku: "KV303-TRAY2",
        label: "25-slot tray",
        packSize: "1 unit",
        pricePaise: 295000,
        compareAtPaise: null,
        stockQty: 3,
        lowStockThreshold: 4,
      },
    ],
  },
  {
    id: "prod-kv-401",
    slug: "kv-401-amber-storage-case",
    categorySlug: "lab-accessories",
    name: "KV-401 Amber Storage Case (Demo)",
    shortCode: "KV-401",
    shortDescription:
      "Protective foam-lined demo storage case for sample reference vials.",
    description:
      "Synthetic accessory SKU priced cleanly for multi-item cart testing alongside peptide reference packs.",
    specs: {
      "Catalogue Type": "Fictional lab accessory",
      "Capacity": "12 placeholder vials",
    },
    imageUrl: "/images/prod-kv-401.webp",
    gallery: ["/images/prod-kv-401.webp"],
    batchCode: "KVL-2611-X",
    featured: false,
    sortOrder: 12,
    variants: [
      {
        id: "var-kv-401-1",
        sku: "KV401-STD",
        label: "Single case",
        packSize: "1 unit",
        pricePaise: 95000,
        compareAtPaise: null,
        stockQty: 30,
        lowStockThreshold: 5,
      },
      {
        id: "var-kv-401-2",
        sku: "KV401-DUO",
        label: "Twin pack",
        packSize: "2 units",
        pricePaise: 175000,
        compareAtPaise: 190000,
        stockQty: 14,
        lowStockThreshold: 4,
      },
    ],
    document: {
      id: "doc-kvl-2611-x",
      batchCode: "KVL-2611-X",
      status: "available",
      purityDemoValue: "Spec sheet (sample)",
      identityMethod: "Material sheet placeholder",
      issuedDate: "2026-12-10",
      summary: "Sample material specification sheet placeholder for KV-401.",
    },
  },
  {
    id: "prod-kv-402",
    slug: "kv-402-label-ledger-pack",
    categorySlug: "lab-accessories",
    name: "KV-402 Lot Label Ledger (Demo)",
    shortCode: "KV-402",
    shortDescription:
      "Low-cost demo batch-tagging labels and logbook cards for inventory workflows.",
    description:
      "Ideal for exercising small-order checkout totals and multi-variant cart persistence.",
    specs: {
      "Catalogue Type": "Fictional accessory pack",
      "Units": "100 blank lot tags",
    },
    imageUrl: "/images/prod-kv-402.webp",
    gallery: ["/images/prod-kv-402.webp"],
    batchCode: "KVL-2612-L",
    featured: false,
    sortOrder: 13,
    variants: [
      {
        id: "var-kv-402-100",
        sku: "KV402-100",
        label: "100-tag pack",
        packSize: "100 tags",
        pricePaise: 45000,
        compareAtPaise: null,
        stockQty: 40,
        lowStockThreshold: 8,
      },
      {
        id: "var-kv-402-500",
        sku: "KV402-500",
        label: "500-tag box",
        packSize: "500 tags",
        pricePaise: 189000,
        compareAtPaise: 225000,
        stockQty: 12,
        lowStockThreshold: 3,
      },
    ],
    document: {
      id: "doc-kvl-2612-l",
      batchCode: "KVL-2612-L",
      status: "available",
      purityDemoValue: "QC card (sample)",
      identityMethod: "Lot check placeholder",
      issuedDate: "2026-12-12",
      summary: "Sample print-lot card placeholder for KV-402.",
    },
  },
  {
    id: "prod-kv-403",
    slug: "kv-403-transit-sleeve-kit",
    categorySlug: "lab-accessories",
    name: "KV-403 Transit Sleeve Kit (Demo)",
    shortCode: "KV-403",
    shortDescription:
      "Insulated demo transit sleeves modelled for simulated dispatch tests.",
    description:
      "Represents packaging accessories with a mix of available and low-stock packs.",
    specs: {
      "Catalogue Type": "Fictional packaging demo",
      "Material": "Recycled board (placeholder)",
    },
    imageUrl: "/images/prod-kv-403.webp",
    gallery: ["/images/prod-kv-403.webp", "/images/step-dispatch.webp"],
    batchCode: "KVL-2613-S",
    featured: false,
    sortOrder: 14,
    variants: [
      {
        id: "var-kv-403-5",
        sku: "KV403-PK5",
        label: "5-sleeve pack",
        packSize: "5 units",
        pricePaise: 65000,
        compareAtPaise: null,
        stockQty: 2,
        lowStockThreshold: 5,
      },
      {
        id: "var-kv-403-20",
        sku: "KV403-PK20",
        label: "20-sleeve box",
        packSize: "20 units",
        pricePaise: 219000,
        compareAtPaise: null,
        stockQty: 9,
        lowStockThreshold: 3,
      },
    ],
  },
];

export function seedDatabase(db: Database.Database): void {
  const insertCat = db.prepare(`
    INSERT OR IGNORE INTO categories (id, slug, name, code, description, sort_order, active)
    VALUES (@id, @slug, @name, @code, @description, @sortOrder, 1)
  `);

  const findCat = db.prepare(`SELECT id FROM categories WHERE slug = ?`);

  const insertProd = db.prepare(`
    INSERT OR IGNORE INTO products (
      id, slug, category_id, name, short_code, short_description, description,
      specs_json, image_url, gallery_json, batch_code, featured, active, sort_order
    ) VALUES (
      @id, @slug, @categoryId, @name, @shortCode, @shortDescription, @description,
      @specsJson, @imageUrl, @galleryJson, @batchCode, @featured, 1, @sortOrder
    )
  `);

  const insertVariant = db.prepare(`
    INSERT OR IGNORE INTO product_variants (
      id, product_id, sku, label, pack_size, price_paise, compare_at_paise,
      stock_qty, low_stock_threshold, image_url, sort_order, active
    ) VALUES (
      @id, @productId, @sku, @label, @packSize, @pricePaise, @compareAtPaise,
      @stockQty, @lowStockThreshold, @imageUrl, @sortOrder, 1
    )
  `);

  const insertDoc = db.prepare(`
    INSERT OR IGNORE INTO batch_documents (
      id, product_id, batch_code, status, purity_demo_value, identity_method, issued_date, summary
    ) VALUES (
      @id, @productId, @batchCode, @status, @purityDemoValue, @identityMethod, @issuedDate, @summary
    )
  `);

  const tx = db.transaction(() => {
    for (const c of seedCategories) {
      insertCat.run(c);
    }

    for (const p of seedProducts) {
      const cat = findCat.get(p.categorySlug) as { id: string } | undefined;
      if (!cat) continue;

      insertProd.run({
        id: p.id,
        slug: p.slug,
        categoryId: cat.id,
        name: p.name,
        shortCode: p.shortCode,
        shortDescription: p.shortDescription,
        description: p.description,
        specsJson: JSON.stringify(p.specs),
        imageUrl: p.imageUrl,
        galleryJson: JSON.stringify(p.gallery),
        batchCode: p.batchCode,
        featured: p.featured ? 1 : 0,
        sortOrder: p.sortOrder,
      });

      p.variants.forEach((v, idx) => {
        insertVariant.run({
          id: v.id,
          productId: p.id,
          sku: v.sku,
          label: v.label,
          packSize: v.packSize,
          pricePaise: v.pricePaise,
          compareAtPaise: v.compareAtPaise,
          stockQty: v.stockQty,
          lowStockThreshold: v.lowStockThreshold,
          imageUrl: v.imageUrl ?? null,
          sortOrder: idx + 1,
        });
      });

      if (p.document) {
        insertDoc.run({
          ...p.document,
          productId: p.id,
        });
      }
    }
  });

  tx();
}
