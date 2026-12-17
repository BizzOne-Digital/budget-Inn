import { z } from "zod";

export const reviewLimits = { name: 100, review: 2000 } as const;

/** Hidden field that people never see; anything in it means the sender is a bot. */
export const honeypotField = "company_website";

/** Removes control characters (except tabs and line breaks), which enable header injection. */
const clean = (value: string) =>
  value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export const reviewSchema = z.object({
  rating: z.coerce.number().int().min(1).max(5),
  name: z
    .string()
    .transform((value) => clean(value).replace(/\s+/g, " "))
    .pipe(z.string().min(1).max(reviewLimits.name)),
  review: z.string().transform(clean).pipe(z.string().min(1).max(reviewLimits.review)),
});

export type Review = z.infer<typeof reviewSchema>;
