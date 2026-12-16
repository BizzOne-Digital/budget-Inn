import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCallButton } from "@/components/layout/MobileCallButton";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { business } from "@/data/business";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

// Rebuild static pages daily so the footer year stays current without a deploy.
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: business.name, template: `%s | ${business.name}` },
  applicationName: business.name,
};

export const viewport: Viewport = { themeColor: "#D00000" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Motel",
  "@id": `${siteUrl}/#motel`,
  name: business.name,
  url: siteUrl,
  description: "Motel in Waynesboro, Virginia offering daily and weekly stays.",
  telephone: business.phoneE164,
  email: business.email,
  logo: `${siteUrl}/images/logo/budget-inn-logo.webp`,
  address: {
    "@type": "PostalAddress",
    addressLocality: business.city,
    addressRegion: business.regionCode,
    addressCountry: business.countryCode,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-US"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${montserrat.variable}`}
    >
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main"
          className="sr-only z-50 bg-gold px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <MobileCallButton />
        </MotionProvider>
      </body>
    </html>
  );
}
