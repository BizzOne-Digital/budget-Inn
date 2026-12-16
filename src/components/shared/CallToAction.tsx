import { business } from "@/data/business";
import { CallButton } from "./CallButton";

export function CallToAction({
  title,
  description = "Contact Budget Inn directly for room rates and availability.",
  buttonLabel = business.phoneDisplay,
}: {
  title: string;
  description?: string;
  buttonLabel?: string;
}) {
  return (
    <section className="bg-brand text-white">
      <div className="container-site flex flex-col items-center gap-8 py-12 text-center lg:flex-row lg:justify-between lg:py-14 lg:text-left">
        <div className="lg:flex-1">
          <h2 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-3 text-lg">{description}</p>
        </div>
        <span aria-hidden className="hidden h-20 w-px bg-white/70 lg:block" />
        <CallButton variant="gold" className="w-full px-8 text-xl sm:w-auto lg:min-h-16 lg:text-2xl">
          {buttonLabel}
        </CallButton>
      </div>
    </section>
  );
}
