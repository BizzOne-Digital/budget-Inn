import { Phone } from "lucide-react";
import Link from "next/link";
import { CallButton } from "@/components/shared/CallButton";
import { business } from "@/data/business";
import { DesktopNav } from "./DesktopNav";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <>
      <section aria-label="Announcement" className="bg-brand text-white">
        <div className="container-site flex min-h-11 items-center justify-between gap-3 font-heading text-xs font-bold min-[22.5rem]:text-sm sm:text-base">
          <p>Daily &amp; Weekly Stays</p>
          <a
            href={business.phoneHref}
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap underline-offset-4 hover:underline"
          >
            <Phone aria-hidden className="size-4 fill-current" strokeWidth={0} />
            {business.phoneDisplay}
          </a>
        </div>
      </section>

      <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_rgb(24_24_24/0.08),0_6px_16px_-10px_rgb(24_24_24/0.3)]">
        <div className="container-site flex h-20 items-center justify-between gap-4 lg:h-24">
          <Link href="/" aria-label="Budget Inn home" className="shrink-0">
            <Logo className="h-16 lg:h-20" preload />
          </Link>
          <DesktopNav />
          <div className="hidden lg:block">
            <CallButton>Call Us</CallButton>
          </div>
          <MobileMenu />
        </div>
      </header>
    </>
  );
}
