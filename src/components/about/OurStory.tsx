import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Photo } from "@/components/shared/Photo";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function OurStory() {
  return (
    <section className="section-space">
      <AnimatedSection className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading align="left" title="Our Story" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate">
            <p>
              Budget Inn is a motel in Waynesboro, Virginia. We provide affordable rooms for people
              who need a place to stay, whether that is for a night or for a week or more.
            </p>
            <p>
              We keep things straightforward. When you want to know about a room, you call us
              directly, and we answer your questions about rates and availability.
            </p>
          </div>
        </div>
        <div className="relative aspect-14/11 overflow-hidden rounded-brand">
          <Photo
            photo={{
              src: "/images/about/motel-exterior.webp",
              alt: "Two-story motel with red doors beside a lawn and trimmed shrubs",
              placeholder: true,
            }}
            sizes="(min-width: 64rem) 50vw, 100vw"
          />
        </div>
      </AnimatedSection>
    </section>
  );
}
