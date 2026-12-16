import type { Metadata } from "next";
import { business } from "@/data/business";

function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercelHost ? `https://${vercelHost}` : "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

const socialImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Budget Inn, daily and weekly motel stays in Waynesboro, Virginia",
};

/** Complete metadata for one page: title, description, canonical and social tags. */
export function pageMetadata(page: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const { title, description, path } = page;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: business.name,
      title,
      description,
      url: path,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
