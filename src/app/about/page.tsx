import { OurStory } from "@/components/about/OurStory";
import { PropertyPhotos } from "@/components/about/PropertyPhotos";
import { StayLengths } from "@/components/about/StayLengths";
import { WhyChoose } from "@/components/about/WhyChoose";
import { CallToAction } from "@/components/shared/CallToAction";
import { PageHero } from "@/components/shared/PageHero";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Budget Inn | Affordable Motel in Waynesboro, Virginia",
  description:
    "Learn about Budget Inn, a motel offering budget accommodation in Waynesboro, VA for guests who need a room for a night, a week or longer.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Budget Inn"
        subtitle="Affordable accommodation in Waynesboro, Virginia."
        photo={{
          src: "/images/banners/about-banner.webp",
          alt: "Two-story motel with trees and hills behind it",
          placeholder: true,
        }}
      />
      <OurStory />
      <StayLengths />
      <PropertyPhotos />
      <WhyChoose />
      <CallToAction title="Have Questions About Your Stay?" buttonLabel="Call Budget Inn" />
    </>
  );
}
