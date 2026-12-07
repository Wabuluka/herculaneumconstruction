import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollProgress, SmoothScroll } from "@/components/motion";
import { Cursor, HydrationMarker, Preloader } from "@/components/fx";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Analytics } from "@/components/analytics";
import { seo, site } from "@/content/site";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/schema";
import { ogDefaults } from "@/lib/meta";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Construction Company in Kampala, Uganda | Herculaneum",
    template: `%s | ${site.shortName}`,
  },
  description:
    "PPDA-registered construction company in Kampala, Uganda: building, civil engineering, water & sewerage works and construction materials since 2018.",
  applicationName: site.name,
  keywords: [...seo.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "construction",
  alternates: {
    canonical: "/",
    languages: { "en-UG": "/" },
  },
  openGraph: { ...ogDefaults, url: "/" },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Search Console → HTML tag → content value; Bing Webmaster Tools → Meta tag → content value.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
  other: {
    "geo.region": seo.region,
    "geo.placename": seo.placename,
  },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#212447",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-UG"
      className={`${inter.variable} ${bricolage.variable} ${jetbrains.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Skip the intro loader on repeat visits in the same session (runs before paint). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("hc-intro"))document.documentElement.dataset.intro="seen"}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`[style*="opacity:0"],[data-reveal]{opacity:1!important;transform:none!important}[data-reveal-cover],.preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="bg-gold-400 text-navy-900 sr-only z-100 rounded-full px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <HydrationMarker />
        <Preloader />
        <Cursor />
        <SmoothScroll>
          <ScrollProgress />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <Analytics />
        </SmoothScroll>
      </body>
    </html>
  );
}
