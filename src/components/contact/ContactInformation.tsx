import { Mail, MapPin, Phone } from "lucide-react";
import { CallButton } from "@/components/shared/CallButton";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { business } from "@/data/business";

const details = [
  { icon: Phone, label: "Phone", value: business.phoneDisplay, href: business.phoneHref },
  { icon: Mail, label: "Email", value: business.email, href: business.emailHref },
  { icon: MapPin, label: "Location", value: business.locationFull },
];

export function ContactInformation() {
  return (
    <div>
      <SectionHeading align="left" title="Contact Information" />
      <p className="mt-6 text-lg leading-relaxed text-slate">
        Call us directly for current rates and room availability.
      </p>
      <ul className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
        {details.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex items-center gap-5 py-4">
            <Icon aria-hidden className="size-8 shrink-0 text-brand" strokeWidth={2} />
            <div className="min-w-0">
              <p className="text-sm text-slate">{label}</p>
              {href ? (
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center font-heading text-lg font-bold break-all underline-offset-4 transition-colors hover:text-brand hover:underline"
                >
                  {value}
                </a>
              ) : (
                <p className="flex min-h-11 items-center font-heading text-lg font-bold">{value}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <CallButton className="mt-8 w-full sm:w-auto">Call for Rates</CallButton>
    </div>
  );
}
