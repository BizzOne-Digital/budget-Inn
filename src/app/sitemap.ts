import type { MetadataRoute } from "next";
import { mainNav } from "@/data/business";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return mainNav.map(({ href }) => ({ url: `${siteUrl}${href === "/" ? "" : href}` }));
}
