import nodemailer from "nodemailer";
import type { Review } from "./review";

export async function sendReview({ rating, name, review }: Review) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_RECEIVER_EMAIL } =
    process.env;
  if (!SMTP_HOST || !SMTP_FROM || !CONTACT_RECEIVER_EMAIL) {
    throw new Error("SMTP_HOST, SMTP_FROM and CONTACT_RECEIVER_EMAIL must be configured");
  }

  const port = Number(SMTP_PORT) || 587;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  await transport.sendMail({
    from: SMTP_FROM,
    to: CONTACT_RECEIVER_EMAIL,
    subject: `New guest review: ${rating} of 5 stars`,
    text: `Rating: ${rating} of 5\nName: ${name}\n\n${review}`,
  });
}
