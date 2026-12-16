import type { GalleryCategory, GalleryItem } from "@/types";

/**
 * Every photo in the gallery comes from this list.
 *
 * To add one: save a 1200 x 900 WebP in public/images/gallery and add an entry.
 * To replace one: overwrite the file (or change `src`), update `alt`, and delete
 * `placeholder: true`. The order here is the order on the page; the first six
 * also appear on the homepage.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "property-01",
    src: "/images/gallery/property-01.webp",
    alt: "Two-story motel exterior with red room doors and parking in front",
    category: "property-exterior",
    placeholder: true,
  },
  {
    id: "room-01",
    src: "/images/gallery/room-01.webp",
    alt: "Guest room with a wooden headboard, burgundy bed runner and window",
    category: "guest-rooms",
    placeholder: true,
  },
  {
    id: "room-02",
    src: "/images/gallery/room-02.webp",
    alt: "Dresser with a television beside a writing desk and chair",
    category: "room-interiors",
    placeholder: true,
  },
  {
    id: "property-02",
    src: "/images/gallery/property-02.webp",
    alt: "Shade tree and lawn beside a two-story motel",
    category: "property-exterior",
    placeholder: true,
  },
  {
    id: "room-03",
    src: "/images/gallery/room-03.webp",
    alt: "Guest room with two beds and a bedside lamp between them",
    category: "guest-rooms",
    placeholder: true,
  },
  {
    id: "room-04",
    src: "/images/gallery/room-04.webp",
    alt: "Bedside table with a lit lamp next to a made bed",
    category: "room-interiors",
    placeholder: true,
  },
  {
    id: "property-03",
    src: "/images/gallery/property-03.webp",
    alt: "Upper-floor walkway with red room doors and wooded hills beyond",
    category: "property-exterior",
    placeholder: true,
  },
  {
    id: "room-05",
    src: "/images/gallery/room-05.webp",
    alt: "Guest room with a bed, desk and chair in the sunlight",
    category: "guest-rooms",
    placeholder: true,
  },
];

export const galleryCategories: { value: GalleryCategory | "all"; label: string }[] = [
  { value: "all", label: "All Photos" },
  { value: "guest-rooms", label: "Guest Rooms" },
  { value: "room-interiors", label: "Room Interiors" },
  { value: "property-exterior", label: "Property Exterior" },
];
