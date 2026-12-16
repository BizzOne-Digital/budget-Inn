import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CallButton } from "@/components/shared/CallButton";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { stayOptions } from "@/data/services";

export function StayOptions() {
  return (
    <section className="section-space">
      <div className="container-site">
        <SectionHeading title="Flexible Stays for Your Needs" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          {stayOptions.map(({ id, title, icon: Icon, summary }, index) => (
            <AnimatedSection key={id} delay={index * 0.08} className="h-full">
              <article
                className={`flex h-full flex-col items-start rounded-brand p-8 text-white lg:p-10 ${
                  index === 0 ? "bg-brand" : "bg-ink"
                }`}
              >
                <Icon aria-hidden className="size-14 text-gold" strokeWidth={1.75} />
                <h3 className="mt-6 text-2xl font-extrabold lg:text-3xl">{title}</h3>
                <p className="mt-3 mb-8 max-w-md text-lg leading-relaxed">{summary}</p>
                <CallButton variant="gold" className="mt-auto w-full sm:w-auto">
                  Call for Rates
                </CallButton>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
