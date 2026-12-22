import type { Metadata, Viewport } from "next";
import { Barlow, Sriracha, UnifrakturMaguntia } from "next/font/google";
import type { ReactNode } from "react";
import { motel } from "@/data/motel";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const hand = Sriracha({ weight: "400", subsets: ["latin"], variable: "--font-hand" });
const script = UnifrakturMaguntia({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const sans = Barlow({ weight: ["400", "600"], subsets: ["latin"], variable: "--font-sans" });

const title = "Budget Inn | Motel in Waynesboro, Virginia | 540-942-9551";
const description =
  "Budget Inn, 2240 West Main Street, Waynesboro, VA 22980. Office-lobby open 24/7, complimentary high speed Wi-Fi, parking in front of room, pets welcome with charges. Call 540-942-9551.";
const socialImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "The Budget Inn sign on West Main Street at dusk",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: motel.name,
    title,
    description,
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export const viewport: Viewport = { themeColor: "#FF6347" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Motel",
  name: motel.name,
  url: siteUrl,
  image: `${siteUrl}${socialImage.url}`,
  logo: `${siteUrl}/images/budget-inn-logo.svg`,
  telephone: motel.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: motel.street,
    addressLocality: motel.city,
    addressRegion: motel.region,
    postalCode: motel.postalCode,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: motel.latitude, longitude: motel.longitude },
  petsAllowed: true,
  amenityFeature: [
    "Office-lobby open 24/7",
    "Complimentary high speed Wi-Fi",
    "Parking in front of room",
    "Air conditioning",
    "Heater",
    "Television",
    "Refrigerator",
    "Microwave",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" className={`${hand.variable} ${script.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
