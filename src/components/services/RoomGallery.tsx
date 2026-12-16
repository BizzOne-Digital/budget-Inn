"use client";

import * as m from "framer-motion/m";
import { useState } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { PhotoGrid } from "./PhotoGrid";

export function RoomGallery() {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]["value"]>("all");
  const visible =
    category === "all" ? galleryItems : galleryItems.filter((item) => item.category === category);

  return (
    <section id="room-gallery" className="border-t border-ink/10 section-space">
      <div className="container-site">
        <SectionHeading title="Explore Our Rooms & Property" />
        <div
          role="group"
          aria-label="Filter photos"
          className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3"
        >
          {galleryCategories.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
              className={`min-h-11 rounded-brand border-2 px-2 font-heading text-sm font-bold transition-colors duration-200 sm:px-5 sm:text-base ${
                category === value
                  ? "border-brand bg-brand text-white"
                  : "border-ink/20 bg-white hover:border-brand hover:text-brand"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {visible.length} {visible.length === 1 ? "photo" : "photos"} shown
        </p>
        <m.div
          key={category}
          data-reveal
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8"
        >
          <PhotoGrid items={visible} />
        </m.div>
      </div>
    </section>
  );
}
