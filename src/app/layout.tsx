import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StoreProviders } from "@/components/providers/StoreProviders";
import { NoticeGate } from "@/components/ui/NoticeGate";
import { siteConfig } from "@/config/site";
import { getCurrentUser } from "@/server/auth";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: { index: false, follow: false }, // Demo storefront excluded from indexing
  openGraph: {
    title: `${siteConfig.name} — Research Reference Packs (Demo)`,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    images: [siteConfig.brandPaths.ogImage],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-stone-bg text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-graphite focus:text-cyan-bright focus:px-4 focus:py-2 focus:text-base focus:font-medium"
        >
          Skip to main content
        </a>
        <StoreProviders initialUser={user}>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          {siteConfig.noticeGate.enabled ? <NoticeGate /> : null}
        </StoreProviders>
      </body>
    </html>
  );
}
