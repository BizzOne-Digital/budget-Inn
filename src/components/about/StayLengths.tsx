import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { stayOptions } from "@/data/services";

const copy: Record<string, string> = {
  "daily-stays":
    "Stopping in Waynesboro for a night or two? Choose a daily stay and let us know your dates.",
  "weekly-stays":
    "Planning to be here longer? Ask about a weekly stay and tell us how long you expect to need a room.",
};

export function StayLengths() {
  return (
    <section className="bg-gold section-space">
      <AnimatedSection className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <SectionHeading align="left" title="A Place for Short and Extended Stays" />
        <div className="grid gap-8 sm:grid-cols-2">
          {stayOptions.map(({ id, title, icon: Icon }) => (
            <div key={id} className="border-t-4 border-ink pt-6">
              <Icon aria-hidden className="size-11 text-brand-deep" strokeWidth={2} />
              <h3 className="mt-4 text-2xl font-extrabold">{title}</h3>
              <p className="mt-2 text-lg leading-relaxed">{copy[id]}</p>
              <Link
                href={`/services#${id}`}
                className="group mt-3 inline-flex min-h-11 items-center gap-2 font-heading font-bold underline underline-offset-4"
              >
                About {title.toLowerCase()}
                <ArrowRight
                  aria-hidden
                  className="size-5 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
