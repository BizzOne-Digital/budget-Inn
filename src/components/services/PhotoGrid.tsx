"use client";

import { Expand } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Photo } from "@/components/shared/Photo";
import type { GalleryItem } from "@/types";

const GalleryLightbox = dynamic(
  () => import("./GalleryLightbox").then((module) => module.GalleryLightbox),
  { ssr: false },
);

/** Photo tiles that open in a lightbox, which is downloaded on first use. */
export function PhotoGrid({ items }: { items: GalleryItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpenIndex(index)}
              className="group relative block aspect-4/3 w-full overflow-hidden rounded-brand bg-ink/10"
            >
              <Photo
                photo={item}
                sizes="(min-width: 80rem) 400px, (min-width: 64rem) 33vw, 50vw"
                className="transition-transform duration-500 ease-out-soft group-hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute right-0 bottom-0 grid size-11 place-items-center bg-brand text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Expand className="size-5" />
              </span>
              <span className="sr-only">, view larger</span>
            </button>
          </li>
        ))}
      </ul>
      {openIndex !== null && (
        <GalleryLightbox
          items={items}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
