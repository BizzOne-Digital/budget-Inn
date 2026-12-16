import Image from "next/image";
import type { SitePhoto } from "@/types";

/**
 * Fills its positioned parent with a photo. In development, stand-in images
 * carry a visible label so they are not mistaken for the real property.
 */
export function Photo({
  photo,
  sizes,
  className = "",
  preload = false,
}: {
  photo: SitePhoto;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  return (
    <>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${className}`}
      />
      {photo.placeholder && process.env.NODE_ENV === "development" && (
        <span
          aria-hidden
          className="pointer-events-none absolute top-2 right-2 z-10 rounded bg-ink/85 px-2 py-1 text-xs font-medium text-white"
        >
          Placeholder photo
        </span>
      )}
    </>
  );
}
