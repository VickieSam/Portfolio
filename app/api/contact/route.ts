import { NextResponse } from "next/server";

const WINDOW = 10 * 60_000, PER_VISITOR = 5, HOUR = 60 * 60_000, PER_HOUR = 40, MAX_BYTES = 12_000;
const hits = new Map<string, number[]>();
let accepted: number[] = [];

/** First line of defence on each server. The Vercel Firewall rule on this address is the shared one. */
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (recent.length > PER_VISITOR) return true;
  accepted = accepted.filter((t) => now - t < HOUR); // protects the inbox if many addresses are used at once
  accepted.push(now);
  return accepted.length > PER_HOUR;
}
const fail = (error: string, status: number) => NextResponse.json({ error }, { status, headers: status === 429 ? { "Retry-After": "600" } : undefined });

// Control characters, and invisible ones that can disguise text, are removed. Line breaks and tabs stay in messages.
const text = (v: unknown, max: number) => (typeof v === "string" ? v.normalize("NFC").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B\u2028-\u202E\u2060-\u2069\uFEFF]/g, "").trim().slice(0, max) : "");
const line = (v: unknown, max: number) => text(v, max).replace(/\s+/g, " ");
const EMAIL = /^[^\s@<>(),;:"\\[\]]{1,64}@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\].]{2,}$/;

/** Only this website may use the form: the browser says where a request comes from, and it has to match. */
function sameSite(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  try { return new URL(req.headers.get("origin") ?? "").host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host")); } catch { return false; }
}

export async function POST(req: Request) {
  if (!sameSite(req)) return fail("This request was not accepted.", 403);
  if (!/^application\/json\b/i.test(req.headers.get("content-type") ?? "")) return fail("The form data could not be read.", 415);
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return fail("The message is too long.", 413);
  const raw = await req.text();
  if (Buffer.byteLength(raw) > MAX_BYTES) return fail("The message is too long.", 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return fail("The form data could not be read.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("The form data could not be read.", 400);

  if (text(body.website, 200)) return fail("The message was not sent.", 400); // hidden field, only bots fill it
  if (!(Number(body.elapsed) >= 2000)) return fail("That was sent very quickly. Wait a moment and try again.", 400);

  const name = line(body.name, 100), email = line(body.email, 200), company = line(body.company, 150), message = text(body.message, 5000), topic = line(body.topic, 40);
  const help = (Array.isArray(body.help) ? body.help : []).slice(0, 4).map((h) => line(h, 40)).filter(Boolean).join(", ");
  if (!name || !EMAIL.test(email) || message.length < 10) return fail("Check your name, email address and message, then try again.", 422);

  const ip = req.headers.get("x-real-ip") ?? (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return fail("Too many messages from this connection. Try again in 10 minutes.", 429);

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO;
  if (!key || !to) { console.error("Contact form: a required setting is missing."); return fail("The contact form is not available right now.", 503); }
  const service = (!process.env.VERCEL && process.env.RESEND_API_URL) || "https://api.resend.com/emails"; // the override is for tests only

  try {
    const res = await fetch(service, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio website <onboarding@resend.dev>",
        to: [to], reply_to: email, subject: `Portfolio message from ${name}${topic ? `: ${topic.toLowerCase()}` : ""}`,
        // Plain text on purpose: nothing a visitor types can run or display as a web page
        text: `Name: ${name}\nEmail: ${email}\nOrganisation: ${company || "Not given"}\nAbout: ${topic || "Not given"}\nLooking for help with: ${help || "Not given"}\n\n${message}`,
      }),
      redirect: "error", signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) { console.error("Contact form: email service returned", res.status); return fail("The message could not be delivered.", 502); }
  } catch (e) { console.error("Contact form: email service unreachable", (e as Error).name); return fail("The message could not be delivered.", 502); }
  return NextResponse.json({ ok: true });
}
