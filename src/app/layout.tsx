import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, EB_Garamond, Great_Vibes, Tiro_Devanagari_Marathi } from "next/font/google";
import { siteMeta } from "@/data/wedding";
import "./globals.css";

// Self-hosted at build time by next/font (no runtime requests to Google).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  display: "swap",
});
const vibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vibes",
  display: "swap",
});
const tiro = Tiro_Devanagari_Marathi({
  subsets: ["devanagari"],
  weight: "400",
  variable: "--font-tiro",
  display: "swap",
});

/**
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://example.com) at deploy time so
 * WhatsApp receives absolute Open Graph URLs. The preview image is
 * src/app/opengraph-image.jpg (picked up automatically).
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://chinmay-weds-samira.vercel.app";

export const metadata: Metadata = {
  // Without it, Next.js falls back to the Vercel production URL (or localhost in dev).
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: siteMeta.title,
  description: siteMeta.description,
  applicationName: siteMeta.title,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: siteMeta.title,
    description: siteMeta.description,
    siteName: siteMeta.title,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
  },
  // Personal invitation: ask search engines not to list it.
  // NOTE: this is not privacy or access control — anyone with the link can open it.
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3a0f18",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. colour pickers) add
    // attributes to <html>/<body> before React hydrates; this is not our markup.
    <html
      lang="en-IN"
      data-intro="open"
      suppressHydrationWarning
      className={`${cormorant.variable} ${garamond.variable} ${vibes.variable} ${tiro.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
