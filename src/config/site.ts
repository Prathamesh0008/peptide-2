export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export interface VolumeTier {
  minQty: number;
  discountPercent: number;
  label: string;
}

export interface SiteConfig {
  slug: string;
  cookiePrefix: string;
  storagePrefix: string;
  name: string;
  wordmark: string;
  legalLabel: string;
  tagline: string;
  description: string;
  port: number;
  baseUrl: string;
  locale: string;
  currency: "INR";
  demoBadge: string;
  demoDisclaimer: string;
  noticeGate: {
    enabled: boolean;
    storageKey: string;
    cookieName: string;
    eyebrow: string;
    title: string;
    body: string;
    confirmLabel: string;
    declineLabel: string;
    declineHeading: string;
    declineBody: string;
    requireAge21: boolean;
  };
  features: {
    demoPayment: boolean;
    cod: boolean;
    showWhatsApp: boolean;
    showInstagram: boolean;
    savedItems: boolean;
    livePaymentConfigured: boolean;
    mailProvider: "outbox" | "unconfigured";
    deliveryProvider: "local_timeline";
  };
  contact: {
    emailLabel: string;
    emailValue: string;
    phoneLabel: string;
    hours: string;
    city: string;
    whatsappUrl?: string;
    instagramUrl?: string;
  };
  pricing: {
    gstRatePercent: number;
    gstInclusive: boolean;
    freeShippingThresholdPaise: number;
    standardShippingPaise: number;
    codFeePaise: number;
    volumeTiers: VolumeTier[];
  };
  brandPaths: {
    logo: string;
    favicon: string;
    ogImage: string;
  };
  nav: NavItem[];
  footerColumns: FooterColumn[];
}

export const siteConfig: SiteConfig = {
  slug: "kova-lab",
  cookiePrefix: process.env.COOKIE_PREFIX || "kova_lab",
  storagePrefix: "kova_lab_v1",
  name: "Kova Lab",
  wordmark: "KOVA LAB",
  legalLabel: "Kova Lab (Fictional Demo Storefront)",
  tagline: "Analytical reference packs with traceable batch records.",
  description:
    "Kova Lab is an independent, fictional demonstration storefront for laboratory research-peptide reference packs in India, priced in INR.",
  port: 3001,
  baseUrl: process.env.SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://127.0.0.1:3001"),
  locale: "en-IN",
  currency: "INR",
  demoBadge: "PREVIEW STORE · SAMPLE DATA · INR",
  demoDisclaimer:
    "Demonstration storefront only. All products, batch records, sample PDFs, payments and delivery timelines are synthetic placeholders for local testing. Not for human or veterinary use.",
  noticeGate: {
    enabled: process.env.ENABLE_AGE_GATE !== "false",
    storageKey: "kova_lab_notice_v1",
    cookieName: "kova_lab_notice_v1",
    eyebrow: "RESEARCH-USE NOTICE",
    title: "Confirm laboratory research scope",
    body: "This local storefront demonstrates fictional inventory strictly intended for qualified in-vitro and analytical laboratory research. No items are sold, shipped or formulated for human, clinical or veterinary use. By entering you acknowledge this demo notice.",
    confirmLabel: "Enter demo storefront",
    declineLabel: "Decline & exit notice",
    declineHeading: "Access paused",
    declineBody:
      "You chose not to acknowledge the laboratory research-use notice for Kova Lab. You may review the demo policy documents below or revisit this notice whenever you are ready.",
    requireAge21: false,
  },
  features: {
    demoPayment:
      process.env.APP_MODE !== "live" &&
      process.env.ENABLE_DEMO_PAYMENT !== "false",
    cod: process.env.APP_MODE !== "live" && process.env.ENABLE_COD !== "false",
    showWhatsApp: Boolean(process.env.WHATSAPP_URL),
    showInstagram: Boolean(process.env.INSTAGRAM_URL),
    savedItems: true,
    livePaymentConfigured: Boolean(
      process.env.PAYMENT_KEY_ID && process.env.PAYMENT_KEY_SECRET
    ),
    mailProvider: "outbox",
    deliveryProvider: "local_timeline",
  },
  contact: {
    emailLabel: "Demo Support Inbox (Local Outbox)",
    emailValue: "demo-desk@kova-lab.example",
    phoneLabel: "Unconfigured in local demo",
    hours: "Mon–Sat, 10:00–18:00 IST (simulated SLA)",
    city: "Bengaluru, Karnataka (demo address)",
    whatsappUrl: process.env.WHATSAPP_URL || undefined,
    instagramUrl: process.env.INSTAGRAM_URL || undefined,
  },
  pricing: {
    gstRatePercent: 18,
    gstInclusive: true,
    freeShippingThresholdPaise: 1000000, // ₹10,000
    standardShippingPaise: 19900, // ₹199
    codFeePaise: 7500, // ₹75
    volumeTiers: [
      { minQty: 1, discountPercent: 0, label: "Single pack" },
      { minQty: 3, discountPercent: 5, label: "3+ packs (-5%)" },
      { minQty: 5, discountPercent: 10, label: "5+ packs (-10%)" },
      { minQty: 10, discountPercent: 15, label: "10+ packs (-15%)" },
    ],
  },
  brandPaths: {
    logo: "/brand/kova-mark.svg",
    favicon: "/brand/favicon.svg",
    ogImage: "/images/hero-pack.webp",
  },
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Collections", href: "/collections" },
    { label: "Lab Results", href: "/lab-results" },
    { label: "Journal", href: "/journal" },
    { label: "Track Order", href: "/track-order" },
    { label: "Contact", href: "/contact" },
  ],
  footerColumns: [
    {
      heading: "Catalogue",
      links: [
        { label: "All packs", href: "/shop" },
        { label: "Collections", href: "/collections" },
        { label: "Lab results index", href: "/lab-results" },
        { label: "Search catalogue", href: "/search" },
        { label: "Saved packs", href: "/saved" },
      ],
    },
    {
      heading: "Support",
      links: [
        { label: "Track an order", href: "/track-order" },
        { label: "FAQ", href: "/faq" },
        { label: "Shipping info", href: "/shipping" },
        { label: "Returns & issues", href: "/returns" },
        { label: "Contact & callback", href: "/contact" },
      ],
    },
    {
      heading: "Company & Demo",
      links: [
        { label: "About Kova Lab", href: "/about" },
        { label: "Journal", href: "/journal" },
        { label: "Research-use notice", href: "/research-use" },
        { label: "Privacy draft", href: "/privacy" },
        { label: "Terms draft", href: "/terms" },
      ],
    },
  ],
};
