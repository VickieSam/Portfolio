import { NextResponse } from "next/server";

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000, LIMIT = 5;

/** Per-server limit. It slows repeat senders; it is not a full firewall. */
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin) {
    let host = "";
    try { host = new URL(origin).host; } catch { /* handled below */ }
    if (host !== (req.headers.get("x-forwarded-host") ?? req.headers.get("host"))) return fail("This request was not accepted.", 403);
  }
  const raw = await req.text();
  if (raw.length > 12_000) return fail("The message is too long.", 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return fail("The form data could not be read.", 400); }
  if (!body || typeof body !== "object") return fail("The form data could not be read.", 400);

  if (text(body.website, 200)) return fail("The message was not sent.", 400); // hidden field, only bots fill it
  if (!(Number(body.elapsed) >= 2000)) return fail("That was sent very quickly. Wait a moment and try again.", 400);

  const name = text(body.name, 100).replace(/[\r\n]+/g, " "), email = text(body.email, 200), company = text(body.company, 150), message = text(body.message, 5000);
  const line = (v: unknown, max: number) => text(v, max).replace(/[\r\n]+/g, " ");
  const topic = line(body.topic, 40), help = (Array.isArray(body.help) ? body.help : []).slice(0, 4).map((h) => line(h, 40)).filter(Boolean).join(", ");
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) return fail("Check your name, email address and message, then try again.", 422);

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return fail("Too many messages from this connection. Try again in 10 minutes.", 429);

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO;
  if (!key || !to) { console.error("Contact form: RESEND_API_KEY or CONTACT_TO is not set."); return fail("The contact form is not available right now.", 503); }

  try {
    const res = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio website <onboarding@resend.dev>",
        to: [to], reply_to: email, subject: `Portfolio message from ${name}${topic ? `: ${topic.toLowerCase()}` : ""}`,
        text: `Name: ${name}\nEmail: ${email}\nOrganisation: ${company || "Not given"}\nAbout: ${topic || "Not given"}\nLooking for help with: ${help || "Not given"}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) { console.error("Contact form: email service returned", res.status); return fail("The message could not be delivered.", 502); }
  } catch (e) { console.error("Contact form: email service unreachable", (e as Error).name); return fail("The message could not be delivered.", 502); }
  return NextResponse.json({ ok: true });
}
