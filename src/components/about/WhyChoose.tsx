import { BadgeDollarSign, CalendarDays, CalendarRange, MapPin, PhoneCall } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";

const reasons = [
  {
    icon: BadgeDollarSign,
    title: "Affordable accommodation",
    text: "Rooms for guests who want to keep costs down.",
  },
  { icon: CalendarDays, title: "Daily stay options", text: "Accommodation for short visits." },
  { icon: CalendarRange, title: "Weekly stay options", text: "Accommodation for longer visits." },
  {
    icon: PhoneCall,
    title: "Direct phone inquiries",
    text: "Call us about rates and availability.",
  },
  {
    icon: MapPin,
    title: "Waynesboro location",
    text: "A place to stay in Waynesboro, Virginia.",
  },
];

export function WhyChoose() {
  return (
    <section className="bg-mist section-space">
      <AnimatedSection className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <SectionHeading align="left" title="Why Choose Budget Inn?" />
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-5 py-5">
              <Icon aria-hidden className="size-9 shrink-0 text-brand" strokeWidth={2} />
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-1 text-slate">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </AnimatedSection>
    </section>
  );
}
