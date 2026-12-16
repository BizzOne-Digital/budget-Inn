import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ButtonLink } from "@/components/shared/Button";
import { Photo } from "@/components/shared/Photo";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { galleryItems } from "@/data/gallery";

/** The first gallery photo is shown large, with the next two beside it. */
export function PropertyPhotos() {
  return (
    <section className="section-space">
      <div className="container-site">
        <SectionHeading title="Explore Our Property" />
        <AnimatedSection className="mt-10 grid gap-4 sm:grid-cols-3 lg:mt-12">
          {galleryItems.slice(0, 3).map((photo, index) => (
            <div
              key={photo.id}
              className={`relative aspect-4/3 overflow-hidden rounded-brand ${
                index === 0 ? "sm:col-span-2 sm:row-span-2 sm:aspect-auto" : ""
              }`}
            >
              <Photo
                photo={photo}
                sizes={
                  index === 0
                    ? "(min-width: 80rem) 810px, (min-width: 40rem) 66vw, 100vw"
                    : "(min-width: 80rem) 400px, (min-width: 40rem) 33vw, 100vw"
                }
              />
            </div>
          ))}
        </AnimatedSection>
        <div className="mt-10 text-center">
          <ButtonLink href="/services#room-gallery">View Full Gallery</ButtonLink>
        </div>
      </div>
    </section>
  );
}
