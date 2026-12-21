import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollHelpers } from "@/components/ScrollHelpers";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";
import { LEGACY_HASH_BOOTSTRAP_SCRIPT } from "@/lib/legacy-hash";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8E4A5C",
};

const gscCode = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const bingCode = process.env.NEXT_PUBLIC_BING_VERIFICATION;
const pinterestClaim = process.env.NEXT_PUBLIC_PINTEREST_CLAIM;
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_CONFIG.brand} — ${SITE_CONFIG.niche}`,
  description: SITE_CONFIG.tagline,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    ...(gscCode ? { google: gscCode } : {}),
    ...(bingCode ? { other: { "msvalidate.01": bingCode } } : {}),
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.brand,
    title: SITE_CONFIG.brand,
    description: SITE_CONFIG.tagline,
    url: `${SITE_URL}/`,
    images: [{ url: "/og-default.webp", width: 1200, height: 630, alt: SITE_CONFIG.brand }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.brand,
    description: SITE_CONFIG.tagline,
    images: ["/og-default.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <head>
        <script
          id="legacy-hash-bootstrap"
          dangerouslySetInnerHTML={{ __html: LEGACY_HASH_BOOTSTRAP_SCRIPT }}
        />
        {/* Pinterest domain claim meta tag — set NEXT_PUBLIC_PINTEREST_CLAIM in env */}
        {pinterestClaim ? <meta name="p:domain_verify" content={pinterestClaim} /> : null}
      </head>
      <body>
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollHelpers />
        <Analytics />
      </body>
    </html>
  );
}
