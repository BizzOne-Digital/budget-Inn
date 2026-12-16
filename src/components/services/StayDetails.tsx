import { Check } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CallButton } from "@/components/shared/CallButton";
import { Photo } from "@/components/shared/Photo";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { StayOption } from "@/types";

export function StayDetails({ stay, reversed = false }: { stay: StayOption; reversed?: boolean }) {
  return (
    <section id={stay.id} className={`section-space ${reversed ? "bg-mist" : ""}`}>
      <AnimatedSection className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div
          className={`relative aspect-4/3 overflow-hidden rounded-brand ${reversed ? "lg:order-2" : ""}`}
        >
          <Photo photo={stay.photo} sizes="(min-width: 64rem) 50vw, 100vw" />
        </div>
        <div>
          <SectionHeading align="left" title={stay.title} />
          <p className="mt-6 font-heading text-xl font-bold">{stay.heading}</p>
          {stay.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-lg leading-relaxed text-slate">
              {paragraph}
            </p>
          ))}
          <ul className="mt-6 space-y-3">
            {stay.points.map((point) => (
              <li key={point} className="flex items-center gap-3 font-medium">
                <Check aria-hidden className="size-6 shrink-0 text-brand" strokeWidth={3} />
                {point}
              </li>
            ))}
          </ul>
          <CallButton className="mt-8 w-full sm:w-auto">{stay.cta}</CallButton>
        </div>
      </AnimatedSection>
    </section>
  );
}
