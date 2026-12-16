import { FAQ } from "@/components/services/FAQ";
import { GuestRooms } from "@/components/services/GuestRooms";
import { RoomGallery } from "@/components/services/RoomGallery";
import { StayDetails } from "@/components/services/StayDetails";
import { CallToAction } from "@/components/shared/CallToAction";
import { PageHero } from "@/components/shared/PageHero";
import { stayOptions } from "@/data/services";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Daily & Weekly Motel Rooms in Waynesboro, VA | Budget Inn",
  description:
    "Daily motel rooms and weekly motel stays in Waynesboro, Virginia. Browse room and property photos, read common questions and call for rates.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Rooms & Services"
        subtitle="Explore accommodation options for daily and weekly stays."
        photo={{
          src: "/images/banners/services-banner.webp",
          alt: "Guest room with a made bed, bedside lamps and a small table",
          placeholder: true,
        }}
      />
      {stayOptions.map((stay, index) => (
        <StayDetails key={stay.id} stay={stay} reversed={index % 2 === 1} />
      ))}
      <GuestRooms />
      <RoomGallery />
      <FAQ />
      <CallToAction title="Ready to Ask About a Room?" />
    </>
  );
}
