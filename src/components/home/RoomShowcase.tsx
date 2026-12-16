import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Photo } from "@/components/shared/Photo";
import { SectionHeading } from "@/components/shared/SectionHeading";

// Alt text is empty because each card's title already names the link.
const cards = [
  {
    title: "Guest Rooms",
    href: "/services#guest-rooms",
    photo: { src: "/images/services/guest-room.webp", alt: "", placeholder: true },
  },
  {
    title: "Room Details",
    href: "/services#room-details",
    photo: { src: "/images/gallery/room-02.webp", alt: "", placeholder: true },
  },
  {
    title: "Property Gallery",
    href: "/services#room-gallery",
    photo: { src: "/images/gallery/property-02.webp", alt: "", placeholder: true },
  },
];

export function RoomShowcase() {
  return (
    <section className="section-space">
      <div className="container-site">
        <SectionHeading
          title="Find Your Comfortable Stay"
          description="Explore our rooms and property to find out more about staying at Budget Inn."
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
          {cards.map(({ title, href, photo }, index) => (
            <li key={title}>
              <AnimatedSection delay={index * 0.08}>
                <Link href={href} className="group block overflow-hidden rounded-brand shadow-card">
                  <div className="relative aspect-4/3 overflow-hidden bg-ink/10">
                    <Photo
                      photo={photo}
                      sizes="(min-width: 80rem) 390px, (min-width: 48rem) 33vw, 100vw"
                      className="transition-transform duration-500 ease-out-soft group-hover:scale-105"
                    />
                  </div>
                  <h3 className="bg-brand px-4 py-4 text-center text-xl font-bold text-white transition-colors group-hover:bg-brand-deep">
                    {title}
                  </h3>
                </Link>
              </AnimatedSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
