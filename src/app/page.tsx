import { AboutPreview } from "@/components/home/AboutPreview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { Highlights } from "@/components/home/Highlights";
import { RoomShowcase } from "@/components/home/RoomShowcase";
import { StayOptions } from "@/components/home/StayOptions";
import { TestimonialsPreview } from "@/components/home/TestimonialsPreview";
import { CallToAction } from "@/components/shared/CallToAction";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Budget Inn Waynesboro VA | Affordable Daily & Weekly Motel",
  description:
    "Budget Inn is an affordable motel in Waynesboro, Virginia with daily and weekly rooms. Call (540) 649-7026 for current rates and availability.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <RoomShowcase />
      <AboutPreview />
      <StayOptions />
      <GalleryPreview />
      <TestimonialsPreview />
      <CallToAction title="Planning Your Next Stay?" />
    </>
  );
}
