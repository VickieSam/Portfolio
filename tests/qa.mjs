// Runs against a production build. Usage: npm run build && npm run qa
import { spawn } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import crypto from "node:crypto";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const PORT = 3100, BASE = process.env.QA_URL || `http://localhost:${PORT}`, results = [];
const check = (name, ok, info = "") => { results.push(ok); console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok || !info ? "" : "  " + info}`); };

const inbox = []; let mailStatus = 200;
const mail = http.createServer((q, s) => { let b = ""; q.on("data", (c) => (b += c)); q.on("end", () => { if (mailStatus === 200) inbox.push(JSON.parse(b)); s.writeHead(mailStatus).end("{}"); }); }).listen(3199);
const start = (env) => spawn("npx", ["next", "start", "-p", String(PORT)], { env: { ...process.env, ...env }, stdio: "ignore", detached: true });
const up = async () => { for (let i = 0; i < 60; i++) { try { await fetch(BASE); return; } catch { await new Promise((r) => setTimeout(r, 250)); } } throw new Error("server did not start"); };
const server = start({ RESEND_API_KEY: "test", CONTACT_TO: "inbox@example.com", RESEND_API_URL: "http://localhost:3199" });
fs.mkdirSync("tests/shots", { recursive: true });
let browser;
try {
  await up();
  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  check(`sitemap lists ${paths.length} pages`, paths.length === 18);
  check("robots.txt points to the sitemap", /Sitemap: .*sitemap\.xml/.test(await (await fetch(`${BASE}/robots.txt`)).text()));
  check("social image renders", (await fetch(`${BASE}/opengraph-image`)).headers.get("content-type") === "image/png");

  browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, channel: process.env.CHROME ? undefined : "chrome", args: ["--no-sandbox"] });
  const ctx = await browser.newContext({ acceptDownloads: true, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const problems = [];
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) problems.push(`${page.url()}: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`${page.url()}: ${e.message}`));
  const links = new Map(), titles = new Set(), descs = new Set();
  for (const p of paths) {
    const bad = [];
    for (const [name, width, height] of [["desktop", 1440, 900], ["laptop", 1100, 800], ["tablet", 768, 1024], ["mobile", 375, 812], ["small", 320, 640]]) {
      await page.setViewportSize({ width, height });
      const res = await page.goto(BASE + p, { waitUntil: "networkidle" });
      if (res.status() !== 200) bad.push(`status ${res.status()}`);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 0) bad.push(`${name} overflows by ${over}px`);
      if (["desktop", "mobile"].includes(name)) {
        const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        axe.violations.forEach((v) => bad.push(`${name} ${v.id}: ${v.nodes[0].target}`));
      }
      if (["desktop", "tablet", "mobile"].includes(name)) await page.screenshot({ path: `tests/shots/${name}${p.replaceAll("/", "_")}.png`, fullPage: true });
    }
    const info = await page.evaluate(() => ({ title: document.title, desc: document.querySelector("meta[name=description]")?.content, canon: document.querySelector("link[rel=canonical]")?.href, og: document.querySelector("meta[property='og:image']")?.content, h1: document.querySelectorAll("h1").length, noAlt: [...document.images].filter((i) => !i.alt).length, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.loading !== "lazy").length, links: [...document.querySelectorAll("a[href]")].map((a) => a.href), ids: [...document.querySelectorAll("[id]")].map((e) => e.id), text: document.body.innerText }));
    if (info.h1 !== 1) bad.push(`${info.h1} h1`); if (!info.og) bad.push("no social image"); if (info.noAlt || info.broken) bad.push("image problem");
    if (new Set(info.ids).size !== info.ids.length) bad.push("duplicate id"); if (/\{\{|undefined|lorem|TODO/i.test(info.text)) bad.push("placeholder text");
    titles.add(info.title); descs.add(info.desc);
    info.links.forEach((l) => links.set(l, p));
    for (const l of info.links) { const u = new URL(l); if (u.pathname === new URL(BASE + p).pathname && u.hash && !info.ids.includes(decodeURIComponent(u.hash.slice(1)))) bad.push(`missing anchor ${u.hash}`); }
    check(`page ${p}`, !bad.length, bad.join("; "));
  }
  check("every page has its own title and description", titles.size === paths.length && descs.size === paths.length);
  const dead = [];
  for (const [l, from] of links) if (l.startsWith(BASE)) { const s = (await fetch(l.split("#")[0])).status; if (s !== 200) dead.push(`${l} on ${from} (${s})`); }
  check(`${[...links.keys()].filter((l) => l.startsWith(BASE)).length} internal links work`, !dead.length, dead.join(", "));

  // Images inside the page, after scrolling them into view
  for (const p of ["/projects/rooted-journeys", "/project-administration"]) { await page.goto(BASE + p); const img = page.locator("main img").first(); await img.scrollIntoViewIfNeeded(); await page.waitForTimeout(600); check(`image loads on ${p}`, await img.evaluate((i) => i.naturalWidth > 0)); }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/projects`);
  for (const [label, n] of [["Operations", 5], ["Executive support", 7], ["Project coordination", 6], ["Business development", 3], ["Workflow systems", 2], ["All projects", 9]]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    const got = await page.locator(".register tbody tr").count(); check(`filter ${label} shows ${n}`, got === n, `got ${got}`);
  }
  await page.getByRole("link", { name: "Rooted Journeys", exact: true }).click(); await page.waitForURL("**/rooted-journeys"); check("project opens from the list", true);

  await page.setViewportSize({ width: 375, height: 812 }); await page.goto(BASE);
  await page.getByRole("button", { name: "Menu" }).click(); check("mobile menu opens", await page.locator("#menu").isVisible());
  await page.screenshot({ path: "tests/shots/menu.png" });
  await page.keyboard.press("Escape"); check("Escape closes the mobile menu", !(await page.locator("#menu").isVisible()));
  await page.getByRole("button", { name: "Menu" }).click(); await page.locator("#menu").getByRole("link", { name: "Experience" }).click(); await page.waitForURL("**/experience"); check("mobile menu navigates and closes", !(await page.locator("#menu").isVisible()));

  const original = crypto.createHash("sha256").update(fs.readFileSync("public/Effiong-Victory-Edikan-CV.pdf")).digest("hex");
  for (const [n, width] of [["desktop", 1440], ["mobile", 375]]) {
    await page.setViewportSize({ width, height: 812 }); await page.goto(BASE);
    const [d] = await Promise.all([page.waitForEvent("download"), page.locator(".hero").getByRole("link", { name: "Download CV" }).click()]);
    check(`CV downloads on ${n}, identical to the approved file`, crypto.createHash("sha256").update(fs.readFileSync(await d.path())).digest("hex") === original);
  }

  await page.goto(`${BASE}/certifications`); await page.locator("summary").nth(1).click(); await page.waitForTimeout(800);
  check("certificate opens with a verify link", await page.getByRole("link", { name: /Verify on Coursera/ }).first().isVisible()); await page.screenshot({ path: "tests/shots/cert-open.png" });
  const nf = await page.goto(`${BASE}/nope`); check("unknown address gives the custom 404 page", nf.status() === 404 && (await page.getByRole("link", { name: "Go to the homepage" }).isVisible()));
  check("unknown project gives 404", (await fetch(`${BASE}/projects/nope`)).status === 404);
  const expected = problems.filter((x) => !/404/.test(x)); check("no console errors or warnings on any page", !expected.length, expected.slice(0, 4).join(" | "));

  if (!process.env.QA_URL) {
    await page.goto(`${BASE}/contact`); await page.getByRole("button", { name: "Send message" }).click();
    check("empty form shows three field errors", (await page.locator(".field-error").count()) === 3); await page.screenshot({ path: "tests/shots/form-errors.png", fullPage: true });
    const fill = async () => { await page.getByLabel("Your name").fill("Test Recruiter"); await page.getByLabel("Email address").fill("recruiter@example.com"); await page.getByLabel("Message", { exact: true }).fill("Hello, this is a test message."); };
    await fill(); await page.waitForTimeout(2100); mailStatus = 500; await page.getByRole("button", { name: "Send message" }).click(); await page.locator(".notice.bad").waitFor();
    check("a failed delivery is reported, and the text is kept", (await page.getByLabel("Your name").inputValue()) === "Test Recruiter");
    mailStatus = 200; await page.getByRole("button", { name: "Send message" }).click(); await page.locator(".notice.good").waitFor();
    check("a message is delivered with the sender as reply address", inbox.length === 1 && inbox[0].reply_to === "recruiter@example.com" && inbox[0].to[0] === "inbox@example.com"); await page.screenshot({ path: "tests/shots/form-sent.png" });
    const post = (o, h = {}) => fetch(`${BASE}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": "9.9.9.9", ...h }, body: JSON.stringify({ name: "A", email: "a@example.com", message: "long enough text", elapsed: 9000, ...o }) }).then((r) => r.status);
    check("hidden-field bot is refused", (await post({ website: "x" })) === 400); check("instant submission is refused", (await post({ elapsed: 5 })) === 400);
    check("invalid email is refused by the server", (await post({ email: "bad" })) === 422); check("other websites cannot post to the form", (await post({}, { origin: "https://evil.example" })) === 403);
    let last; for (let i = 0; i < 6; i++) last = await post({}); check("sixth message in ten minutes is refused", last === 429);
  }
} finally { await browser?.close(); try { process.kill(-server.pid); } catch {} mail.close(); }

if (!process.env.QA_URL) {
  await new Promise((r) => setTimeout(r, 1000));
  const bare = start({ RESEND_API_KEY: "", CONTACT_TO: "" });
  try { await up(); const s = (await fetch(`${BASE}/api/contact`, { method: "POST", body: JSON.stringify({ name: "A", email: "a@example.com", message: "long enough text", elapsed: 9000 }) })).status; check("with no email service set up, the form reports failure instead of success", s === 503); } finally { process.kill(-bare.pid); }
}
console.log(`\n${results.filter(Boolean).length} of ${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
