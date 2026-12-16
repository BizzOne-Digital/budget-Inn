import type { SitePhoto } from "@/types";
import { Photo } from "./Photo";

export function PageHero({
  title,
  subtitle,
  photo,
}: {
  title: string;
  subtitle: string;
  photo: SitePhoto;
}) {
  return (
    <section className="relative isolate flex min-h-72 items-center overflow-hidden border-b-8 border-gold bg-ink sm:min-h-80 lg:min-h-96">
      <Photo photo={photo} sizes="100vw" preload className="-z-20" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-r from-ink/95 via-ink/75 to-ink/25"
      />
      <div className="container-site py-14">
        <div className="animate-rise max-w-2xl">
          <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-white sm:text-xl">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
