import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  red: "bg-brand text-white hover:bg-brand-deep",
  gold: "bg-gold text-ink hover:bg-gold-deep",
  outline: "border-2 border-white text-white hover:bg-white hover:text-ink",
} as const;

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-brand px-6 py-3 text-center font-heading text-base font-bold transition-[background-color,color,transform] duration-200 active:scale-[0.98]";

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "red", className = "") =>
  `${base} ${variants[variant]} ${className}`;

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  variant?: ButtonVariant;
};

/** A link styled as a button. Uses a plain anchor for tel: and mailto: links. */
export function ButtonLink({ href, variant, className, ...props }: ButtonLinkProps) {
  const classes = buttonClass(variant, className);
  return href.startsWith("/") ? (
    <Link href={href} className={classes} {...props} />
  ) : (
    <a href={href} className={classes}>
      {props.children}
    </a>
  );
}
