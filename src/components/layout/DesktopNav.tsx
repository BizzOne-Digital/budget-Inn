"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/data/business";

export function DesktopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-2 xl:gap-5">
        {mainNav.map(({ label, href }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-11 items-center px-3 font-heading text-base font-bold transition-colors duration-200 after:absolute after:inset-x-2 after:bottom-0 after:h-1 after:origin-left after:bg-brand after:transition-transform after:duration-300 hover:text-brand hover:after:scale-x-100 ${
                  active ? "text-brand after:scale-x-100" : "after:scale-x-0"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
