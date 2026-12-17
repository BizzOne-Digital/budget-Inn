import { NextResponse, type NextRequest } from "next/server";
import { sendReview } from "@/lib/email";
import { clearLimit, withinLimit } from "@/lib/rate-limit";
import { honeypotField, reviewSchema } from "@/lib/review";

export const maxDuration = 30;

const MAX_BODY_BYTES = 20_000;
const MINUTE = 60_000;

const reply = (status: number) =>
  NextResponse.json({ ok: status < 300 }, { status, headers: { "Cache-Control": "no-store" } });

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

export async function POST(request: NextRequest) {
  if (isCrossSite(request)) return reply(403);

  let body: Record<string, unknown> | null;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return reply(413);
    body = JSON.parse(raw);
  } catch {
    return reply(400);
  }

  // Look successful to bots, so they do not learn which field gave them away.
  if (body?.[honeypotField]) return reply(201);

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) return reply(422);

  // Vercel sets these headers itself, so a visitor cannot spoof them there.
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  if (!withinLimit(`ip:${ip}`, { max: 5, windowMs: 15 * MINUTE })) return reply(429);

  // The same review again within ten minutes is a repeat click and has already been sent.
  const duplicateKey = `duplicate:${JSON.stringify(parsed.data)}`;
  if (!withinLimit(duplicateKey, { max: 1, windowMs: 10 * MINUTE })) return reply(200);

  try {
    await sendReview(parsed.data);
  } catch (error) {
    clearLimit(duplicateKey);
    console.error(
      "[review] could not send:",
      error instanceof Error ? error.message : "unknown error",
    );
    return reply(503);
  }
  return reply(201);
}
