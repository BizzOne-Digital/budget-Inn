import { z } from "zod";
import { inquiryLimits, inquirySubjects } from "./inquiry";

/** Removes control characters, which have no place in an inquiry and enable header injection. */
const stripControl = (value: string) =>
  value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");

const singleLine = (value: string) =>
  stripControl(value).replace(/\s+/g, " ").trim();

const multiLine = (value: string) =>
  stripControl(value)
    .replace(/\r\n?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

export const inquirySchema = z.object({
  fullName: z
    .string()
    .transform(singleLine)
    .pipe(
      z
        .string()
        .min(2, "Enter your full name.")
        .max(inquiryLimits.fullName, `Use ${inquiryLimits.fullName} characters or fewer.`),
    ),
  email: z
    .string()
    .transform((value) => singleLine(value).toLowerCase())
    .pipe(
      z
        .string()
        .min(1, "Enter your email address.")
        .max(inquiryLimits.email, `Use ${inquiryLimits.email} characters or fewer.`)
        .pipe(z.email("Enter a valid email address, such as name@example.com.")),
    ),
  phone: z
    .string()
    .transform(singleLine)
    .pipe(
      z
        .string()
        .min(1, "Enter your phone number.")
        .max(inquiryLimits.phone, `Use ${inquiryLimits.phone} characters or fewer.`)
        .refine(
          (value) =>
            /^[+\d\s().\-x]*$/i.test(value) && value.replace(/\D/g, "").length >= 10,
          "Enter a phone number with area code, such as (540) 555-0123.",
        ),
    ),
  subject: z.enum(inquirySubjects, { error: "Choose an inquiry subject." }),
  message: z
    .string()
    .transform(multiLine)
    .pipe(
      z
        .string()
        .min(10, "Enter a message of at least 10 characters.")
        .max(inquiryLimits.message, `Use ${inquiryLimits.message} characters or fewer.`),
    ),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

/** First error message for each invalid field. */
export function fieldErrors(error: z.ZodError<InquiryInput>) {
  const errors: Partial<Record<keyof InquiryInput, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof InquiryInput | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}
