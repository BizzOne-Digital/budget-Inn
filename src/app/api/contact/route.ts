import { NextResponse, type NextRequest } from "next/server";
import { business } from "@/data/business";
import { sendInquiryNotification } from "@/lib/email";
import { honeypotField } from "@/lib/inquiry";
import { clearLimit, withinLimit } from "@/lib/rate-limit";
import { fieldErrors, inquirySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BODY_BYTES = 20_000;
const MINUTE = 60_000;
const PER_VISITOR = { max: 5, windowMs: 15 * MINUTE };
const DUPLICATE = { max: 1, windowMs: 10 * MINUTE };

function reply(status: number, body: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

const accepted = () =>
  reply(201, { message: "Thank you. Your inquiry has been sent." });

/** Browsers always send Origin on a POST, so a mismatch means another site is posting here. */
function isCrossSite(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== request.headers.get("host");
  } catch {
    return true;
  }
}

function visitorIp(request: NextRequest) {
  // Vercel sets both headers itself, so a visitor cannot spoof them there.
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
  );
}

export async function POST(request: NextRequest) {
  if (isCrossSite(request)) return reply(403, { message: "Request not allowed." });

  let body: unknown;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
      return reply(413, { message: "That message is too long." });
    }
    body = JSON.parse(raw);
  } catch {
    return reply(400, { message: "The request could not be read." });
  }

  // Look successful to bots, so they do not learn which field gave them away.
  if ((body as Record<string, unknown> | null)?.[honeypotField]) return accepted();

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return reply(422, {
      message: "Please check the highlighted fields.",
      errors: fieldErrors(parsed.error),
    });
  }

  const inquiry = parsed.data;

  if (!withinLimit(`ip:${visitorIp(request)}`, PER_VISITOR)) {
    return reply(
      429,
      {
        message: `You have sent several inquiries already. Please wait 15 minutes or call ${business.phoneDisplay}.`,
      },
      { "Retry-After": String(PER_VISITOR.windowMs / 1000) },
    );
  }

  // The same inquiry again within ten minutes is a repeat click, not a new one.
  const duplicateKey = `duplicate:${JSON.stringify(inquiry)}`;
  if (!withinLimit(duplicateKey, DUPLICATE)) {
    return reply(409, {
      message: "We already have this inquiry, so there is no need to send it again.",
    });
  }

  // Email is the only record of an inquiry, so report success only once it is sent.
  try {
    await sendInquiryNotification(inquiry);
  } catch (error) {
    clearLimit(duplicateKey);
    // The error message only; never the visitor's details.
    console.error(
      "[contact] could not send inquiry:",
      error instanceof Error ? error.message : "unknown error",
    );
    return reply(503, {
      message: `We could not send your inquiry. Please try again, or call ${business.phoneDisplay}.`,
    });
  }

  return accepted();
}
