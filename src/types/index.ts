import type { LucideIcon } from "lucide-react";

export type GalleryCategory = "guest-rooms" | "room-interiors" | "property-exterior";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  caption?: string;
  /** True while the image is an illustrative stand-in for a real photograph. */
  placeholder?: boolean;
}

export interface SitePhoto {
  src: string;
  alt: string;
  placeholder?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  /** Include only when the guest agreed to be named. */
  name?: string;
  /** Include only when the guest gave a rating. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Where the review was originally left, for example "Google". */
  source?: string;
}

export interface StayOption {
  id: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  heading: string;
  paragraphs: string[];
  points: string[];
  cta: string;
  photo: SitePhoto;
}

export interface NavItem {
  label: string;
  href: string;
}
