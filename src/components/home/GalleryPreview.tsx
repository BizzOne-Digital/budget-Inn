import { PhotoGrid } from "@/components/services/PhotoGrid";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ButtonLink } from "@/components/shared/Button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { galleryItems } from "@/data/gallery";

export function GalleryPreview() {
  return (
    <section className="bg-mist section-space">
      <div className="container-site">
        <SectionHeading title="Take a Look Around" />
        <AnimatedSection className="mt-10 lg:mt-12">
          <PhotoGrid items={galleryItems.slice(0, 6)} />
        </AnimatedSection>
        <div className="mt-10 text-center">
          <ButtonLink href="/services#room-gallery">View Full Gallery</ButtonLink>
        </div>
      </div>
    </section>
  );
}
