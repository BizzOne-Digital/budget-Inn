import nodemailer from "nodemailer";
import type { InquiryInput } from "./validation";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function smtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_RECEIVER_EMAIL } =
    process.env;
  if (!SMTP_HOST || !SMTP_FROM || !CONTACT_RECEIVER_EMAIL) {
    throw new Error("SMTP_HOST, SMTP_FROM and CONTACT_RECEIVER_EMAIL must be configured");
  }

  const port = Number(SMTP_PORT) || 587;
  return {
    from: SMTP_FROM,
    to: CONTACT_RECEIVER_EMAIL,
    transport: {
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    },
  };
}

export async function sendInquiryNotification(inquiry: InquiryInput) {
  const { from, to, transport } = smtpConfig();

  const rows: [string, string][] = [
    ["Name", inquiry.fullName],
    ["Email", inquiry.email],
    ["Phone", inquiry.phone],
    ["Subject", inquiry.subject],
  ];

  await nodemailer.createTransport(transport).sendMail({
    from,
    to,
    replyTo: { name: inquiry.fullName, address: inquiry.email },
    subject: `Website inquiry: ${inquiry.subject}`,
    text: [
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      inquiry.message,
      "",
      "Reply to this email to answer the guest directly.",
    ].join("\n"),
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#181818;max-width:560px">
<h1 style="font-size:20px;border-bottom:4px solid #D00000;padding-bottom:8px">New website inquiry</h1>
<table cellpadding="0" cellspacing="0">${rows
      .map(
        ([label, value]) =>
          `<tr><td style="padding:4px 16px 4px 0;color:#606060">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`,
      )
      .join("")}</table>
<p style="white-space:pre-wrap;background:#F8F8F8;padding:16px">${escapeHtml(inquiry.message)}</p>
<p style="color:#606060;font-size:13px">Reply to this email to answer the guest directly.</p>
</div>`,
  });
}
