"use client";

import { buttonClass } from "@/components/shared/Button";
import { CallButton } from "@/components/shared/CallButton";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">This page did not load</h1>
      <p className="mt-4 max-w-lg text-lg text-slate">
        Something went wrong on our side. Try again, or call us and we will help you directly.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <button type="button" onClick={reset} className={buttonClass("red")}>
          Try Again
        </button>
        <CallButton variant="gold" />
      </div>
    </section>
  );
}
