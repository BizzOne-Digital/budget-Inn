import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TestimonialList } from "@/components/testimonials/TestimonialList";
import { testimonials } from "@/data/testimonials";

export function TestimonialsPreview() {
  return (
    <section className="section-space">
      <div className="container-site">
        <SectionHeading title="What Our Guests Say" />
        {testimonials.length > 0 && (
          <div className="mt-10">
            <TestimonialList items={testimonials.slice(0, 3)} />
          </div>
        )}
        <p className="mt-6 text-center">
          <Link
            href="/testimonials"
            className="group inline-flex min-h-11 items-center gap-2 font-heading text-lg font-bold text-brand underline-offset-4 hover:underline"
          >
            Visit our Testimonials page
            <ArrowRight
              aria-hidden
              className="size-5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </p>
      </div>
    </section>
  );
}
