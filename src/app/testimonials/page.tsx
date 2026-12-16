import { CallToAction } from "@/components/shared/CallToAction";
import { PageHero } from "@/components/shared/PageHero";
import { EmptyTestimonials } from "@/components/testimonials/EmptyTestimonials";
import { TestimonialList } from "@/components/testimonials/TestimonialList";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Guest Testimonials | Budget Inn Waynesboro, VA",
  description:
    "Genuine guest feedback about Budget Inn, a daily and weekly motel in Waynesboro, Virginia. Call (540) 649-7026 with questions about your stay.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Guest Testimonials"
        subtitle="Hear from guests who have stayed with us."
        photo={{
          src: "/images/banners/testimonials-banner.webp",
          alt: "Two-story motel with red doors and hills in the distance",
          placeholder: true,
        }}
      />
      <section className="bg-mist section-space">
        <div className="container-site">
          {testimonials.length > 0 ? (
            <>
              <h2 className="sr-only">Guest reviews</h2>
              <TestimonialList items={testimonials} />
            </>
          ) : (
            <EmptyTestimonials />
          )}
        </div>
      </section>
      <CallToAction
        title="Thinking About a Stay?"
        description="Call Budget Inn directly to ask about rooms, rates and availability."
      />
    </>
  );
}
