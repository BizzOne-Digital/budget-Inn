import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { business } from "@/data/business";
import { ButtonLink, type ButtonVariant } from "./Button";

export function CallButton({
  children = business.phoneDisplay,
  variant,
  className,
}: {
  children?: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <ButtonLink href={business.phoneHref} variant={variant} className={className}>
      <Phone
        aria-hidden
        className="size-5 shrink-0 fill-current transition-transform duration-200 group-hover:-rotate-12"
        strokeWidth={0}
      />
      <span>{children}</span>
    </ButtonLink>
  );
}
