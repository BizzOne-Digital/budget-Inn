export function SectionHeading({
  title,
  description,
  align = "center",
  id,
}: {
  title: string;
  description?: string;
  align?: "center" | "left";
  id?: string;
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2
        id={id}
        className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      <span
        aria-hidden
        className={`mt-4 block h-1 w-24 bg-brand ${centered ? "mx-auto" : ""}`}
      />
      {description && (
        <p className="mt-5 text-base leading-relaxed text-slate sm:text-lg">{description}</p>
      )}
    </div>
  );
}
