"use client";

import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { buttonClass } from "@/components/shared/Button";
import { business } from "@/data/business";
import { honeypotField, inquiryLimits, inquirySubjects } from "@/lib/inquiry";

type Field = "fullName" | "email" | "phone" | "subject" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = { type: "idle" | "sending" } | { type: "success" | "error"; message: string };

const FIELDS: Field[] = ["fullName", "email", "phone", "subject", "message"];
const REQUEST_TIMEOUT_MS = 25_000;
const connectionError = `We could not send your inquiry. Check your connection and try again, or call ${business.phoneDisplay}.`;

function FormField({
  name,
  label,
  error,
  children,
}: {
  name: Field;
  label: string;
  error?: string;
  children: (props: {
    id: Field;
    name: Field;
    required: true;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
    className: string;
  }) => ReactNode;
}) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="font-heading font-bold">
        {label}{" "}
        <span aria-hidden className="text-brand">
          *
        </span>
      </label>
      {children({
        id: name,
        name,
        required: true,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: `mt-2 block min-h-12 w-full rounded-brand border-2 bg-white px-4 py-2.5 text-base transition-colors hover:border-ink ${
          error ? "border-brand" : "border-ink/50"
        }`,
      })}
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-2 font-medium text-brand-deep">
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const sending = useRef(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });

  /** Shows the errors, then moves focus to the first field that needs attention. */
  function showErrors(form: HTMLFormElement, message: string, fields: Errors = {}) {
    flushSync(() => {
      setErrors(fields);
      setStatus({ type: "error", message });
    });
    const firstInvalid = FIELDS.find((field) => fields[field]);
    if (firstInvalid) form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
  }

  async function submit(form: HTMLFormElement) {
    const values = Object.fromEntries(new FormData(form));

    // Zod is loaded on submit to keep it out of the page's initial JavaScript.
    const { inquirySchema, fieldErrors } = await import("@/lib/validation");
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      showErrors(form, "Please check the highlighted fields.", fieldErrors(parsed.error));
      return;
    }

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...parsed.data, [honeypotField]: values[honeypotField] }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const result = (await response.json()) as { message: string; errors?: Errors };

    // 409 means an identical inquiry has already been received.
    if (response.ok || response.status === 409) {
      form.reset();
      setStatus({ type: "success", message: result.message });
    } else {
      showErrors(form, result.message, result.errors);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    sending.current = true;
    setErrors({});
    setStatus({ type: "sending" });
    try {
      await submit(form);
    } catch {
      setStatus({ type: "error", message: connectionError });
    } finally {
      sending.current = false;
    }
  }

  const isSending = status.type === "sending";

  return (
    <div className="rounded-brand border-t-8 border-brand bg-white p-6 shadow-card sm:p-10">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Send an Inquiry</h2>
      <p className="mt-2 text-slate">Fields marked * are required.</p>

      <form
        method="post"
        noValidate
        onSubmit={handleSubmit}
        onChange={(event) => {
          const { name } = event.target as unknown as { name: Field };
          if (errors[name]) setErrors({ ...errors, [name]: undefined });
        }}
        className="relative mt-6 space-y-5"
      >
        <FormField name="fullName" label="Full Name" error={errors.fullName}>
          {(props) => (
            <input {...props} type="text" autoComplete="name" maxLength={inquiryLimits.fullName} />
          )}
        </FormField>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField name="email" label="Email Address" error={errors.email}>
            {(props) => (
              <input {...props} type="email" autoComplete="email" maxLength={inquiryLimits.email} />
            )}
          </FormField>
          <FormField name="phone" label="Phone Number" error={errors.phone}>
            {(props) => (
              <input {...props} type="tel" autoComplete="tel" maxLength={inquiryLimits.phone} />
            )}
          </FormField>
        </div>
        <FormField name="subject" label="Inquiry Subject" error={errors.subject}>
          {(props) => (
            <select {...props} defaultValue="">
              <option value="" disabled>
                Choose a subject
              </option>
              {inquirySubjects.map((subject) => (
                <option key={subject}>{subject}</option>
              ))}
            </select>
          )}
        </FormField>
        <FormField name="message" label="Message" error={errors.message}>
          {(props) => <textarea {...props} rows={5} maxLength={inquiryLimits.message} />}
        </FormField>

        {/* Honeypot: hidden from people and assistive technology, tempting to bots. */}
        <div aria-hidden className="absolute top-0 left-0 size-px overflow-hidden opacity-0">
          <label htmlFor={honeypotField}>Leave this empty</label>
          <input id={honeypotField} name={honeypotField} type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <button
          type="submit"
          disabled={isSending}
          className={buttonClass("red", "w-full text-lg disabled:cursor-wait disabled:opacity-75")}
        >
          {isSending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
          {isSending ? "Sending..." : "Send Inquiry"}
        </button>

        <div role="status">
          {(status.type === "success" || status.type === "error") && (
            <p
              className={`flex items-start gap-3 rounded-brand border-2 p-4 font-medium ${
                status.type === "success"
                  ? "border-green-800 bg-green-50 text-green-900"
                  : "border-brand bg-red-50 text-brand-deep"
              }`}
            >
              {status.type === "success" ? (
                <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0" />
              ) : (
                <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
              )}
              {status.message}
            </p>
          )}
        </div>
      </form>

      <p className="mt-5 text-sm leading-relaxed text-slate">
        This form is for general inquiries only and does not confirm a room reservation.
      </p>
    </div>
  );
}
