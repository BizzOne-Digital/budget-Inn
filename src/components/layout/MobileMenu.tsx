"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CallButton } from "@/components/shared/CallButton";
import { business, mainNav } from "@/data/business";

/** A modal <dialog>, so the browser handles focus trapping, Escape and background inertness. */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const close = () => dialogRef.current?.close();

  useEffect(() => {
    // Close if the window grows to the desktop layout, where the drawer does not belong.
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
        className="grid size-12 place-items-center rounded-brand border-2 border-ink/15 transition-colors hover:border-brand hover:text-brand"
      >
        <Menu aria-hidden className="size-7" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="drawer fixed inset-y-0 right-0 left-auto h-dvh w-[min(20rem,85vw)] bg-white"
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <div className="flex items-center justify-between bg-brand py-2 pr-2 pl-6 text-white">
            <span className="font-heading text-lg font-bold">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid size-12 place-items-center rounded-brand transition-colors hover:bg-brand-deep"
            >
              <X aria-hidden className="size-7" />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul>
              {mainNav.map(({ label, href }) => {
                const active = pathname === href;
                return (
                  <li key={href} className="border-b border-ink/10">
                    <Link
                      href={href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-14 items-center border-l-4 px-5 font-heading text-lg font-bold transition-colors hover:text-brand ${
                        active ? "border-brand text-brand" : "border-transparent"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-auto p-6">
            <p className="mb-3 text-slate">Daily and weekly stays in {business.locationShort}</p>
            <CallButton className="w-full" />
          </div>
        </div>
      </dialog>
    </div>
  );
}
