import { Star } from "lucide-react";
import type { Testimonial } from "@/types";

export function TestimonialList({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map(({ id, quote, name, rating, source }) => (
        <li key={id}>
          <figure className="flex h-full flex-col rounded-brand border-t-4 border-gold bg-white p-7 shadow-card">
            {rating && (
              <div role="img" aria-label={`Rated ${rating} out of 5`} className="mb-4 flex gap-1">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    aria-hidden
                    className={`size-5 ${index < rating ? "fill-gold text-gold-deep" : "text-ink/30"}`}
                  />
                ))}
              </div>
            )}
            <blockquote className="text-lg leading-relaxed">{quote}</blockquote>
            {(name || source) && (
              <figcaption className="mt-auto pt-5">
                {name && <span className="block font-heading font-bold">{name}</span>}
                {source && <span className="text-slate">{source}</span>}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  );
}
