import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { accommodationNav, business, mainNav } from "@/data/business";
import type { NavItem } from "@/types";
import { Logo } from "./Logo";

const linkClass =
  "inline-flex min-h-11 items-center text-white/85 underline-offset-4 transition-colors hover:text-gold hover:underline";

function FooterLinks({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-heading text-base font-bold sm:text-lg">{title}</h2>
      <ul className="mt-2">
        {items.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pb-20 text-white md:pb-0">
      <div className="container-site grid grid-cols-2 gap-x-4 gap-y-10 py-14 sm:gap-x-6 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" aria-label="Budget Inn home" className="inline-block">
            <Logo className="h-24" />
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed text-white/85">
            Affordable accommodation for daily and weekly guests in Waynesboro, Virginia.
          </p>
        </div>
        <FooterLinks title="Quick Links" items={mainNav} />
        <FooterLinks title="Accommodation" items={accommodationNav} />
        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-heading text-base font-bold sm:text-lg">Contact Information</h2>
          <ul className="mt-2">
            <li>
              <a href={business.phoneHref} className={`${linkClass} gap-3`}>
                <Phone aria-hidden className="size-5 shrink-0 text-gold" />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={business.emailHref} className={`${linkClass} gap-3 break-all`}>
                <Mail aria-hidden className="size-5 shrink-0 text-gold" />
                {business.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3 text-white/85">
              <MapPin aria-hidden className="size-5 shrink-0 text-gold" />
              {business.locationShort}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-site py-5 text-sm text-white/75">
          Copyright &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
