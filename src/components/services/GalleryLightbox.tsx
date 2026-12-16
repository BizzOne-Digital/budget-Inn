"use client";

import * as m from "framer-motion/m";
import { ChevronLeft, ChevronRight, LoaderCircle, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type TouchEvent } from "react";
import type { GalleryItem } from "@/types";

const SWIPE_DISTANCE = 50;
const controlClass =
  "grid size-12 shrink-0 place-items-center rounded-brand bg-ink text-white ring-1 ring-white/40 transition-colors hover:bg-brand";

/** Fullscreen viewer. The modal <dialog> handles focus trapping and Escape. */
export function GalleryLightbox({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const item = items[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  const step = (offset: number) => onIndexChange((index + offset + items.length) % items.length);

  const handleTouchStart = (event: TouchEvent) => {
    const { clientX: x, clientY: y } = event.touches[0];
    // A second finger means pinch-zoom, not a swipe.
    touchStart.current = event.touches.length === 1 ? { x, y } : null;
  };

  const handleTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      className="fixed inset-0 h-dvh w-full bg-ink text-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between p-3 sm:p-4">
          <p className="px-2 font-heading font-bold tabular-nums">
            {index + 1} of {items.length}
          </p>
          <button
            type="button"
            aria-label="Close photo viewer"
            onClick={onClose}
            className={controlClass}
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>

        <div
          className="relative min-h-0 flex-1"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Sits behind the photo, so it shows only until the photo has loaded. */}
          <LoaderCircle
            aria-hidden
            className="absolute inset-0 m-auto size-10 animate-spin text-white/60"
          />
          <m.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="100vw"
              loading="eager"
              draggable={false}
              className="object-contain select-none"
            />
          </m.div>
        </div>

        <div className="flex items-center justify-between gap-4 p-3 sm:p-4">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => step(-1)}
            className={controlClass}
          >
            <ChevronLeft aria-hidden className="size-7" />
          </button>
          <p aria-live="polite" className="text-center text-balance">
            {item.caption ?? item.alt}
          </p>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => step(1)}
            className={controlClass}
          >
            <ChevronRight aria-hidden className="size-7" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
