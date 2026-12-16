import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ButtonLink } from "@/components/shared/Button";
import { Photo } from "@/components/shared/Photo";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function AboutPreview() {
  return (
    <section className="bg-mist section-space">
      <AnimatedSection className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-14/11 overflow-hidden rounded-brand">
          <Photo
            photo={{
              src: "/images/about/about-property.webp",
              alt: "Two-story motel with red doors, an outside staircase and parking",
              placeholder: true,
            }}
            sizes="(min-width: 64rem) 50vw, 100vw"
          />
        </div>
        <div>
          <SectionHeading align="left" title="A Welcoming Place to Stay" />
          <p className="mt-6 text-lg leading-relaxed text-slate">
            Budget Inn is a motel in Waynesboro, Virginia, offering affordable accommodation options
            for daily and weekly guests. Whether you are visiting the area or looking for a longer
            stay, contact us directly to learn more about our rooms and availability.
          </p>
          <ButtonLink href="/about" className="mt-8">
            About Budget Inn
            <ArrowRight
              aria-hidden
              className="size-5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </ButtonLink>
        </div>
      </AnimatedSection>
    </section>
  );
}
