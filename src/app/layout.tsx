import type { Metadata } from "next";
import { EB_Garamond, Cormorant_Garamond, DM_Sans, Jost } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.primaryDomain),
  title: {
    default: `${siteConfig.wordmark} | Joey's Heritage Concierge Service`,
    template: `%s | ${siteConfig.wordmark}`,
  },
  description:
    "More than a journey—a statement of refinement. Experience the gold standard of chauffeured excellence across the Tri-State Area. Luxury limousines, party buses, and executive airport transfers.",
  keywords: [
    "luxury limousine",
    "chauffeur service",
    "party bus rental",
    "airport transportation",
    "executive car service",
    "Tri-State limousine",
    siteConfig.businessName,
  ],
  openGraph: {
    type: "website",
    title: `${siteConfig.wordmark} | ${siteConfig.tagline}`,
    description:
      "The gold standard of chauffeured excellence across the Tri-State Area.",
    siteName: siteConfig.businessName,
    url: siteConfig.primaryDomain,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.wordmark} | ${siteConfig.tagline}`,
    description:
      "The gold standard of chauffeured excellence across the Tri-State Area.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LimousineService",
  name: siteConfig.businessName,
  alternateName: siteConfig.wordmark,
  description:
    "Heritage luxury limousine, party bus, and executive airport concierge service.",
  url: siteConfig.primaryDomain,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  foundingDate: siteConfig.founded,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.zip,
    addressCountry: "US",
  },
  areaServed: siteConfig.serviceArea,
  openingHours: "Mo-Su 00:00-23:59",
  priceRange: "$$$$",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${cormorant.variable} ${dmSans.variable} ${jost.variable}`}
    >
      <body className="bg-background text-on-background antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
