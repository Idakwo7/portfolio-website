import { NextResponse } from "next/server";

// Very small in-memory limiter. Good enough for a single-instance portfolio;
// swap for Upstash/Redis if you deploy to multiple regions.
const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 3;

function rateLimit(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_PER_WINDOW) return false;

  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a minute." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, message } = (body ?? {}) as Record<string, unknown>;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !message.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    name.length > 100 ||
    email.length > 200 ||
    message.length > 2000
  ) {
    return NextResponse.json(
      { error: "Please fill in every field with a valid email." },
      { status: 400 },
    );
  }

  // TODO: wire this to a real provider before going live, e.g. Resend:
  //
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "portfolio@yourdomain.com",
  //     to: site.email,
  //     replyTo: email,
  //     subject: `New message from ${name}`,
  //     text: message,
  //   });
  //
  // Until then the submission is only logged on the server.
  console.log("[contact]", { name, email, message });

  return NextResponse.json({ ok: true });
}
