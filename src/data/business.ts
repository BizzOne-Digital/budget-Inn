import type { NavItem } from "@/types";

/** Verified business details. Add an address or opening hours only once the client confirms them. */
export const business = {
  name: "Budget Inn",
  phoneDisplay: "(540) 649-7026",
  phoneE164: "+15406497026",
  phoneHref: "tel:+15406497026",
  email: "sonet10nzus@gmail.com",
  emailHref: "mailto:sonet10nzus@gmail.com",
  city: "Waynesboro",
  region: "Virginia",
  regionCode: "VA",
  countryCode: "US",
  locationShort: "Waynesboro, Virginia",
  locationFull: "Waynesboro, Virginia, USA",
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export const accommodationNav: NavItem[] = [
  { label: "Daily Stays", href: "/services#daily-stays" },
  { label: "Weekly Stays", href: "/services#weekly-stays" },
  { label: "Guest Rooms", href: "/services#guest-rooms" },
  { label: "Property Gallery", href: "/services#room-gallery" },
];
