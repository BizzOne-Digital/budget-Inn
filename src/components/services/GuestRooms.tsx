import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CallButton } from "@/components/shared/CallButton";
import { Photo } from "@/components/shared/Photo";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { guestRoomPhotos } from "@/data/services";

const questions = [
  "Is a room available for my dates?",
  "What is the current daily or weekly rate?",
  "What is included in the room?",
  "What time can I arrive?",
];

export function GuestRooms() {
  return (
    <section id="guest-rooms" className="section-space">
      <div className="container-site">
        <SectionHeading
          title="Guest Rooms"
          description="Take a look, then call us for details on the rooms available for your dates."
        />
        <AnimatedSection className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          {guestRoomPhotos.map((photo) => (
            <div key={photo.src} className="relative aspect-4/3 overflow-hidden rounded-brand">
              <Photo photo={photo} sizes="(min-width: 80rem) 610px, (min-width: 48rem) 50vw, 100vw" />
            </div>
          ))}
        </AnimatedSection>

        <div
          id="room-details"
          className="mt-6 grid gap-8 rounded-brand bg-ink p-8 text-white lg:grid-cols-[1fr_1.3fr] lg:items-center lg:p-12"
        >
          <div>
            <h3 className="text-2xl font-extrabold lg:text-3xl">Room Details</h3>
            <p className="mt-3 text-lg leading-relaxed text-white/85">
              Rates and availability change, so we confirm everything by phone. Here are some useful
              things to ask.
            </p>
            <CallButton variant="gold" className="mt-6 w-full sm:w-auto" />
          </div>
          <ul className="divide-y divide-white/20 border-y border-white/20 font-heading text-lg font-bold">
            {questions.map((question) => (
              <li key={question} className="py-4">
                {question}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
