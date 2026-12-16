import { CalendarDays, CalendarRange, MapPin } from "lucide-react";

const highlights = [
  { label: "Daily Stays", icon: CalendarDays },
  { label: "Weekly Stays", icon: CalendarRange },
  { label: "Waynesboro Location", icon: MapPin },
];

export function Highlights() {
  return (
    <section aria-label="Highlights" className="bg-gold">
      <ul className="container-site grid divide-y divide-ink/25 py-2 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-6">
        {highlights.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="flex items-center gap-4 py-4 font-heading text-lg font-extrabold md:justify-center md:px-3 md:py-2 lg:text-2xl"
          >
            <Icon aria-hidden className="size-9 shrink-0 text-brand-deep lg:size-11" strokeWidth={2.25} />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
