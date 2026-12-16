import { getImageProps } from "next/image";
import { ButtonLink } from "@/components/shared/Button";
import { CallButton } from "@/components/shared/CallButton";

const alt = "Two-story motel with red room doors on a sunny day";

/** Separate crops for wide and narrow screens; the browser downloads only the one it needs. */
function HeroPhoto() {
  const common = { alt, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const { props: desktop } = getImageProps({
    ...common,
    src: "/images/hero/hero-desktop.webp",
    width: 2400,
    height: 1200,
  });
  const { props: mobile } = getImageProps({
    ...common,
    src: "/images/hero/hero-mobile.webp",
    width: 1080,
    height: 1600,
  });

  return (
    <picture>
      <source media="(min-width: 48rem)" srcSet={desktop.srcSet} sizes="100vw" />
      <img
        {...mobile}
        alt={alt}
        className="absolute inset-x-0 bottom-0 -z-20 h-[135%] w-full object-cover object-bottom md:h-full md:object-right"
      />
    </picture>
  );
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-ink md:min-h-[32rem] md:items-center lg:min-h-[36rem] 2xl:min-h-[42rem]">
      <HeroPhoto />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 via-55% to-transparent to-85% md:bg-linear-to-r md:from-ink/95 md:via-ink/75 md:via-60% md:to-ink/10 md:to-100% lg:from-ink/90 lg:via-ink/60 lg:via-40% lg:to-transparent lg:to-70%"
      />
      {process.env.NODE_ENV === "development" && (
        <span
          aria-hidden
          className="absolute top-2 right-2 rounded bg-ink/85 px-2 py-1 text-xs font-medium text-white"
        >
          Placeholder photo
        </span>
      )}
      <div className="container-site pt-40 pb-12 md:py-16">
        <div className="animate-rise max-w-2xl text-white">
          <h1 className="text-[clamp(1.75rem,8.5vw,3rem)] leading-[1.08] font-extrabold tracking-tight md:text-[3.25rem] lg:text-6xl xl:text-[4rem]">
            <span className="block">Affordable Stays.</span>{" "}
            <span className="block text-gold">Comfortable Nights.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed md:text-xl">
            Daily and weekly motel rooms in Waynesboro, Virginia. Contact us directly to learn more
            about our rates and availability.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <CallButton className="sm:min-h-14 sm:px-8 sm:text-lg">Call for Rates</CallButton>
            <ButtonLink
              href="/services#room-gallery"
              variant="outline"
              className="sm:min-h-14 sm:px-8 sm:text-lg"
            >
              Explore Rooms
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
