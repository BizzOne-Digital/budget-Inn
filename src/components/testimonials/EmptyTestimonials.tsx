import { MessageSquareQuote } from "lucide-react";
import { ButtonLink } from "@/components/shared/Button";

export function EmptyTestimonials() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <MessageSquareQuote aria-hidden className="mx-auto size-14 text-brand" strokeWidth={1.75} />
      <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
        No reviews to show yet
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate">
        We only publish genuine reviews from guests who have agreed to share them. In the meantime,
        take a look at our rooms or get in touch with any questions.
      </p>
      <ButtonLink href="/services" className="mt-8">
        See Our Rooms
      </ButtonLink>
    </div>
  );
}
