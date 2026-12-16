import type { Metadata } from "next";
import { ButtonLink } from "@/components/shared/Button";
import { CallButton } from "@/components/shared/CallButton";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-heading text-8xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
        We could not find that page
      </h1>
      <p className="mt-4 max-w-lg text-lg text-slate">
        It may have moved, or the address may be mistyped. Head back to the homepage or give us a
        call.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <ButtonLink href="/">Back to Home</ButtonLink>
        <CallButton variant="gold" />
      </div>
    </section>
  );
}
