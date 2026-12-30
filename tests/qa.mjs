// Runs against a production build. Usage: npm run build && npm run qa
import { spawn } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const PORT = 3100, BASE = process.env.QA_URL || `http://localhost:${PORT}`, results = [];
const check = (name, ok, info = "") => { results.push(!!ok); console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok || !info ? "" : "  " + info}`); };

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
  check(`sitemap lists ${paths.length} pages`, paths.length === 37);
  check("robots.txt points to the sitemap", /Sitemap: .*sitemap\.xml/.test(await (await fetch(`${BASE}/robots.txt`)).text()));
  check("social image renders", (await fetch(`${BASE}/opengraph-image`)).headers.get("content-type") === "image/png");

  browser = await chromium.launch({ channel: "chrome", args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const problems = [];
  const watch = (page) => { page.on("console", (m) => { if (["error", "warning"].includes(m.type()) && !/GL Driver|GPU stall/.test(m.text())) problems.push(`${page.url()}: ${m.text()}`); }); page.on("pageerror", (e) => problems.push(`${page.url()}: ${e.message}`)); return page; };
  const ctx = await browser.newContext({ acceptDownloads: true, reducedMotion: "reduce" });
  const page = watch(await ctx.newPage());
  const links = new Map(), titles = new Set(), descs = new Set();
  for (const p of paths) {
    const bad = [];
    for (const [name, width, height] of [["wide", 1920, 1080], ["desktop", 1440, 900], ["laptop", 1100, 700], ["tablet", 768, 1024], ["mobile", 375, 812], ["small", 320, 640]]) {
      await page.setViewportSize({ width, height });
      const res = await page.goto(BASE + p, { waitUntil: "networkidle" });
      if (res.status() !== 200) bad.push(`status ${res.status()}`);
      const over = await page.evaluate(() => { const lim = innerWidth + 1, out = []; const clipped = (e) => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowX !== "visible") return true; return false; }; for (const e of document.querySelectorAll("main *,header *,footer *")) { const r = e.getBoundingClientRect(); if (r.width && r.right > lim && !(e instanceof SVGElement) && !clipped(e) && getComputedStyle(e).visibility !== "hidden") out.push(e.className || e.tagName); } return [document.documentElement.scrollWidth - innerWidth, out.slice(0, 3).join()]; });
      if (over[0] > 0 || over[1]) bad.push(`${name} overflows ${over}`);
      if (["desktop", "mobile"].includes(name)) {
        const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        axe.violations.forEach((v) => bad.push(`${name} ${v.id} x${v.nodes.length}: ${v.nodes[0].target} ${v.nodes[0].any[0]?.message ?? ""}`));
      }
    }
    const info = await page.evaluate(() => ({ title: document.title, desc: document.querySelector("meta[name=description]")?.content, og: document.querySelector("meta[property='og:image']")?.content, h1: document.querySelectorAll("h1").length, noAlt: [...document.images].filter((i) => !i.alt).length, links: [...document.querySelectorAll("a[href]")].map((a) => a.href), ids: [...document.querySelectorAll("[id]")].map((e) => e.id), text: document.body.innerText }));
    if (info.h1 !== 1) bad.push(`${info.h1} h1`); if (!info.og) bad.push("no social image"); if (info.noAlt) bad.push("image without alt text");
    if (new Set(info.ids).size !== info.ids.length) bad.push("duplicate id"); if (/\{\{|undefined|lorem|TODO/i.test(info.text)) bad.push("placeholder text");
    titles.add(info.title); descs.add(info.desc);
    info.links.forEach((l) => links.set(l, p));
    for (const l of info.links) { const u = new URL(l); if (u.pathname === new URL(BASE + p).pathname && u.hash && !info.ids.includes(decodeURIComponent(u.hash.slice(1)))) bad.push(`missing anchor ${u.hash}`); }
    check(`page ${p}`, !bad.length, bad.join("; "));
  }
  check("every page has its own title and description", titles.size === paths.length && descs.size === paths.length);
  const dead = [], inner = new Set([...links.keys()].filter((l) => l.startsWith(BASE)).map((l) => l.split("#")[0]));
  for (const l of inner) { const s = (await fetch(l)).status; if (s !== 200) dead.push(`${l} (${s})`); }
  check(`${inner.size} internal addresses work`, !dead.length, dead.join(", "));
  for (const p of ["/projects/rooted-journeys", "/project-administration"]) { await page.goto(BASE + p); const img = page.locator("main img").first(); await img.scrollIntoViewIfNeeded(); await page.waitForTimeout(600); check(`image loads on ${p}`, await img.evaluate((i) => i.naturalWidth > 0)); }
  const hiddenCalm = await page.evaluate(() => [...document.querySelectorAll("[data-reveal],[data-rise] .w>span")].filter((e) => getComputedStyle(e).opacity !== "1").length);
  check("with reduced motion, nothing waits for an animation", hiddenCalm === 0, `${hiddenCalm} hidden`);

  // From here on, animations are on
  const live = await browser.newContext({ acceptDownloads: true, viewport: { width: 1440, height: 900 } });
  const m = watch(await live.newPage());
  for (const p of paths) {
    await m.goto(BASE + p); await m.waitForTimeout(250);
    const H = await m.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= H; y += 800) { await m.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await m.waitForTimeout(60); }
    await m.waitForTimeout(1300);
    const left = await m.evaluate(() => [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity !== "1").length);
    if (left) check(`all content appears after scrolling ${p}`, false, `${left} still hidden`);
  }
  check("all content appears after scrolling, on every page", true);
  await m.goto(BASE); await m.evaluate(() => scrollTo({ top: 99999, behavior: "instant" })); await m.waitForTimeout(1500);
  check("jumping straight to the bottom leaves no gaps", await m.evaluate(() => [...document.querySelectorAll("[data-reveal]")].every((e) => e.classList.contains("in"))));
  await m.getByRole("button", { name: "Back to top" }).click(); await m.waitForFunction(() => scrollY < 5); check("back to top works", true);

  for (const [w, h] of [[1920, 794], [1920, 1080], [1536, 730], [1366, 768], [1024, 768]]) {
    await m.setViewportSize({ width: w, height: h }); await m.goto(BASE);
    check(`hero buttons and text are on the first screen at ${w}x${h}`, await m.evaluate(() => [".hero .actions", ".role-text"].every((q) => document.querySelector(q).getBoundingClientRect().bottom <= innerHeight)));
  }
  await m.setViewportSize({ width: 1440, height: 900 }); await m.goto(BASE);
  const small = watch(await browser.newPage({ viewport: { width: 390, height: 844 } }));
  await small.goto(BASE + "/project-administration/oil-gas-simulation"); await small.waitForFunction(() => document.querySelectorAll("details.chap-fold:not([open])").length > 10);
  check("simulation is folded on phones", (await small.evaluate(() => document.documentElement.scrollHeight)) < 13000, String(await small.evaluate(() => document.documentElement.scrollHeight)));
  await small.locator("[data-toc] a", { hasText: "RAID" }).click();
  check("a contents link opens its folded section", await small.locator("section[id*=raid] details.chap-fold").evaluate((d) => d.open));
  await small.getByRole("button", { name: "Open all sections" }).click();
  check("open all sections works", (await small.locator("details.chap-fold:not([open])").count()) === 0); check("opened sections show their text", await small.evaluate(() => [...document.querySelectorAll("details.chap-fold > div")].every((e) => getComputedStyle(e).visibility === "visible"))); await small.close();

  const hero = m.locator(".hero");
  await hero.getByRole("button", { name: "Workflow Automation" }).click(); check("hero roles change the description", await hero.getByText("automation with Zapier").isVisible());
  await m.locator(".cmap").getByRole("button", { name: "Workflow Automation" }).click();
  check("capability map shows the matching project", (await m.locator(".cmap-right .on").allInnerTexts()).join() === "Rooted Journeys" && await m.getByText("Google Workspace integration").isVisible());
  await m.locator(".demo").getByRole("button", { name: "Run a sample inquiry" }).click(); await m.waitForFunction(() => document.querySelector(".demo.at-3:not(.playing)"), null, { timeout: 12000 });
  check("workflow demonstration plays through all four stages", await m.getByRole("button", { name: "Run it again" }).isVisible());
  await m.locator(".demo").getByRole("button", { name: /Inquiry Tracker/ }).click(); check("workflow stages can be chosen", await m.locator(".demo.at-2").count() === 1);
  await m.locator(".plist a", { hasText: "Maison Privé" }).hover(); await m.waitForTimeout(900); check("homepage index changes its cover", await m.locator(".plist-stage .on .cover-maison-prive").isVisible());

  const step = async (k) => { await m.evaluate((k) => { const r = document.querySelector(".story").getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * ((k + 0.5) / 4), behavior: "instant" }); }, k); await m.waitForTimeout(700); return m.locator(".story .on button").innerText(); };
  const told = []; for (let k = 0; k < 4; k++) told.push(await step(k)); check("scroll story moves through its four steps", new Set(told).size === 4, told.join("|"));
  await m.locator(".story.ready, .story .scene.ready").first().waitFor({ timeout: 15000 }); check("scroll story draws in 3D", true);
  for (const p of paths.filter((x) => x.startsWith("/projects/"))) { await m.goto(BASE + p); await m.locator(".object .scene.ready canvas").waitFor({ timeout: 15000 }); const b = m.locator(".object-parts button"); if (await b.count()) { await b.last().click(); if (await b.last().getAttribute("aria-pressed") !== "true") check(`labels work on ${p}`, false); } }
  check("all nine project objects draw in 3D and their labels respond", true);
  await m.goto(`${BASE}/project-administration/oil-gas-simulation`); await m.locator(".folder button", { hasText: "06 HSE" }).click(); await m.waitForTimeout(700); check("filing drawer opens a folder", await m.getByText("Risk assessments, JSA / JHA").isVisible());
  await m.goto(`${BASE}/projects`);
  for (const [label, n] of [["Operations", 5], ["Executive support", 7], ["Project coordination", 6], ["Business development", 3], ["Workflow systems", 2], ["All projects", 9]]) {
    await m.getByRole("button", { name: label, exact: true }).click(); const got = await m.locator(".gallery > li").count(); check(`filter ${label} shows ${n}`, got === n, `got ${got}`);
  }
  await m.getByRole("button", { name: "Table", exact: true }).click(); check("table view lists nine projects", await m.locator(".register tbody tr").count() === 9); await m.getByRole("button", { name: "Covers", exact: true }).click();
  await m.locator(".gallery a", { hasText: "Rooted Journeys" }).click(); await m.waitForURL("**/rooted-journeys"); await m.waitForTimeout(900);
  check("a project opens at the top, after the page transition", await m.evaluate(() => scrollY < 5) && await m.locator("h1", { hasText: "Rooted Journeys" }).isVisible());
  await m.locator(".next > a").click(); await m.waitForURL("**/future-face-global-2024"); check("next project works", true); await m.goBack(); await m.waitForURL("**/rooted-journeys"); check("the browser back button works", true);

  await m.goto(`${BASE}/experience`); await m.locator(".gantt").getByRole("button", { name: /CareNestPro/ }).click(); await m.waitForTimeout(1200);
  check("timeline bar opens its role", await m.locator("#carenestpro").getByText("166 prospective customers").isVisible());
  await m.getByRole("button", { name: "Open all roles" }).click(); await m.waitForTimeout(800); check("open all roles shows five", await m.locator(".roles > section.on").count() === 5);
  await m.goto(`${BASE}/expertise`); await m.locator(".tex").getByRole("button", { name: "Paystack" }).click(); check("tool explorer shows use and project", await m.getByText("Payment processing and recurring bookings.").isVisible() && await m.locator(".tex-panel a", { hasText: "Leisure Sports Park" }).last().isVisible());
  await m.goto(`${BASE}/hse`); check("HSE portfolio lists all 17 documents", await m.locator(".library li").count() === 17);
  await m.getByRole("button", { name: /Emergency response/ }).click(); check("HSE documents can be filtered", await m.locator(".library li").count() === 2);
  check("HSE page is labelled as training work", await m.getByText("professional training exercises").isVisible());
  await m.getByRole("button", { name: "Sour-gas operations" }).click(); const r0 = await m.locator(".matrix-score").innerText(); await m.getByRole("button", { name: "Apply the controls" }).click(); const r1 = await m.locator(".matrix-score").innerText(); check("risk matrix shows the risk before and after controls", /20[\s\S]*Extreme risk before/.test(r0) && /8[\s\S]*Medium risk after/.test(r1), r0 + r1);
  await m.goto(`${BASE}/hse/hira-oil-gas-facility`); const reg = await m.locator("#hira-register tbody tr").evaluateAll((t) => t.map((r) => [...r.children].map((c) => c.textContent))); const lab = (n) => (n <= 4 ? "Low" : n <= 9 ? "Medium" : n <= 16 ? "High" : "Extreme"); check("every risk score is worked out correctly", reg.length === 10 && reg.every((r) => r[5] === `${r[3] * r[4]} ${lab(r[3] * r[4])}` && r[7] === `${parseInt(r[7])} ${lab(parseInt(r[7]))}`));
  await m.goto(`${BASE}/hse/hot-work-permit`); const pl = m.locator(".checklist").first(); check("permit is not ready at first", /12 of 12/.test(await pl.innerText())); for (const b of await pl.locator("input").all()) await b.check(); check("permit is ready once everything is verified", /All verified/.test(await pl.innerText()));
  await m.goto(`${BASE}/certifications`); await m.getByRole("button", { name: /Verifiable online/ }).click(); check("17 certificates can be verified online", await m.locator(".certs li").count() === 17); check("each verify link is a Coursera record", (await m.locator('.certs a[href*="coursera.org"]').evaluateAll((a) => a.every((x) => /verify\/[A-Z0-9]{12}$/.test(x.href)))));
  await m.goto(`${BASE}/certifications`); await m.getByRole("button", { name: /Learning path/ }).click(); check("certificate filter works", await m.locator(".certs li").count() === 2);
  await m.getByRole("button", { name: /Certificate on view/ }).click(); await m.locator("summary").nth(1).click(); check("certificate opens with a verify link", await m.getByRole("link", { name: /Verify on Coursera/ }).first().isVisible());

  const phone = await browser.newContext({ acceptDownloads: true, viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true }); const t = watch(await phone.newPage());
  await t.goto(BASE); await t.getByRole("button", { name: "Menu" }).tap(); await t.waitForTimeout(900); check("mobile menu opens", await t.locator("#menu").isVisible()); await t.screenshot({ path: "tests/shots/menu.png" });
  check("page behind the menu is out of reach", await t.evaluate(() => document.getElementById("main").inert));
  await t.keyboard.press("Escape"); await t.waitForTimeout(700); check("Escape closes the mobile menu", !(await t.locator("#menu").isVisible()));
  await t.getByRole("button", { name: "Menu" }).tap(); await t.waitForTimeout(800); await t.locator("#menu").getByRole("link", { name: "Experience" }).tap(); await t.waitForURL("**/experience"); await t.waitForTimeout(800); check("mobile menu navigates and closes", !(await t.locator("#menu").isVisible()) && !(await t.evaluate(() => document.getElementById("main").inert)));

  for (const [n, pg] of [["desktop", m], ["mobile", t]]) { await pg.goto(BASE); await pg.locator(".hero").getByRole("link", { name: "View CV" }).click(); await pg.waitForURL("**/cv"); check(`CV opens to read on ${n}`, await pg.getByRole("img", { name: /Page 1/ }).isVisible()); }
  check("CV links still work", (await m.locator(".cv-page a").evaluateAll((a) => a.map((x) => new URL(x.href).hostname).join())) === "www.canva.com,www.linkedin.com,app.notion.com");
  const w0 = (await m.locator(".cv-page").first().boundingBox()).width; await m.getByRole("button", { name: "Larger" }).click(); await m.waitForTimeout(800); check("CV can be enlarged", (await m.locator(".cv-page").first().boundingBox()).width > w0 * 1.2);
  check("right-click saving is off on the CV", await m.locator(".cv-image").first().evaluate((e) => !e.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }))));
  const offers = []; for (const p of paths) { const h = await (await fetch(BASE + p)).text(); if (/ download[=> ]|\.pdf|Download CV/i.test(h)) offers.push(p); } check("no page offers a download", !offers.length, offers.join());
  for (const [a, b] of [["/Effiong-Victory-Edikan-CV.pdf", "/cv"], ["/view/cv-1.webp", "/cv"], ["/certificates/stellarstaff.webp", "/certifications"], ["/work/zapier-workflow.webp", "/projects"], ["/certificates/upsillon-nursing-assistant.webp", "/certifications"]]) { await m.goto(BASE + a); check(`${a} opened directly leads to ${b}`, new URL(m.url()).pathname === b); }
  const nf = await page.goto(`${BASE}/nope`); check("unknown address gives the custom 404 page", nf.status() === 404 && (await page.getByRole("link", { name: "Go to the homepage" }).isVisible()));
  const plain = await (await browser.newContext({ javaScriptEnabled: false })).newPage(); await plain.goto(`${BASE}/projects/maison-prive`); check("content is visible without scripts", await plain.getByText("Conducted extensive market research").isVisible());

  if (!process.env.QA_URL) {
    await m.goto(`${BASE}/contact`); await m.getByRole("button", { name: "Send message" }).click();
    check("empty form shows three field errors", (await m.locator(".field-error").count()) === 3); await m.screenshot({ path: "tests/shots/form-errors.png", fullPage: true });
    await m.getByRole("radio", { name: "A job" }).check(); await m.getByRole("checkbox", { name: "Executive Support" }).check(); await m.getByRole("button", { name: "Start it for me" }).click(); check("starter message uses the choices made", /hiring[\s\S]*executive support/.test(await m.getByLabel("Message", { exact: true }).inputValue()));
    await m.getByLabel("Your name").fill("Test Recruiter"); await m.getByLabel("Email address").fill("recruiter@example.com"); await m.getByLabel("Message", { exact: true }).fill("Hello, this is a test message.");
    await m.waitForTimeout(2100); mailStatus = 500; await m.getByRole("button", { name: "Send message" }).click(); await m.locator(".notice.bad").waitFor();
    check("a failed delivery is reported, and the text is kept", (await m.getByLabel("Your name").inputValue()) === "Test Recruiter");
    await m.route("**/api/contact", (r) => r.fulfill({ status: 429, contentType: "application/json", body: JSON.stringify({ error: { code: "429", message: "Too Many Requests", id: "x" } }) }));
    await m.getByRole("button", { name: "Send message" }).click(); await m.getByText("Try again in 10 minutes").waitFor({ timeout: 5000 });
    check("a visitor blocked by the firewall sees a clear message, and the text is kept", (await m.getByLabel("Your name").inputValue()) === "Test Recruiter"); await m.unroute("**/api/contact");
    mailStatus = 200; await m.getByRole("button", { name: "Send message" }).click(); await m.locator(".notice.good").waitFor();
    check("a message is delivered with the sender as reply address", inbox.length === 1 && inbox[0].reply_to === "recruiter@example.com" && inbox[0].to[0] === "inbox@example.com" && /About: A job\nLooking for help with: Executive Support/.test(inbox[0].text)); await m.waitForTimeout(3600); check("the confirmation is on screen after sending", await m.evaluate(() => { const r = document.querySelector(".posted").getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })); await m.screenshot({ path: "tests/shots/form-sent.png" });
    const post = (o, h = {}) => fetch(`${BASE}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json", origin: BASE, "x-forwarded-for": "9.9.9.9", ...h }, body: JSON.stringify({ name: "A", email: "a@example.com", message: "long enough text", elapsed: 9000, ...o }) }).then((r) => r.status);
    check("hidden-field bot is refused", (await post({ website: "x" })) === 400); check("instant submission is refused", (await post({ elapsed: 5 })) === 400);
    check("invalid email is refused by the server", (await post({ email: "bad" })) === 422); check("other websites cannot post to the form", (await post({}, { origin: "https://evil.example" })) === 403);
    check("requests that hide where they come from are refused", (await fetch(`${BASE}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })).status === 403);
    check("cross-site requests are refused", (await post({}, { "sec-fetch-site": "cross-site" })) === 403); check("wrong content type is refused", (await post({}, { "Content-Type": "text/plain" })) === 415);
    check("oversized messages are refused", (await post({ message: "x".repeat(20000) })) === 413);
    for (const method of ["GET", "PUT", "DELETE", "PATCH"]) check(`${method} on the form address is refused`, (await fetch(`${BASE}/api/contact`, { method, headers: { origin: BASE } })).status === 405);
    inbox.length = 0; await post({ name: "Eve\r\nBcc: victim@example.com", message: "<script>alert(1)</script> hello\u202e there" }, { "x-forwarded-for": "8.8.4.4" });
    check("header injection and hidden characters are neutralised", !/[\r\n]/.test(inbox[0].subject) && inbox[0].to.length === 1 && !inbox[0].bcc && !inbox[0].html && !inbox[0].text.includes("\u202e"));
    const pre = await fetch(`${BASE}/api/contact`, { method: "OPTIONS", headers: { origin: "https://evil.example", "access-control-request-method": "POST" } }); check("no other website is given access (CORS)", [pre, await fetch(BASE), await fetch(`${BASE}/view/cv-1.webp`)].every((r) => !["*", "https://evil.example"].includes(r.headers.get("access-control-allow-origin"))));
    const hd = (await fetch(BASE)).headers; check("security headers are present", ["content-security-policy", "strict-transport-security", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy", "cross-origin-opener-policy"].every((k) => hd.get(k)) && !hd.get("x-powered-by"));
    const open = []; for (const x of ["/.env", "/.env.local", "/.git/config", "/.git/HEAD", "/package.json", "/package-lock.json", "/next.config.ts", "/tests/qa.mjs", "/content/site.ts", "/admin", "/login", "/api", "/.vercel/project.json"]) { const st = (await fetch(BASE + x)).status; if (st !== 404) open.push(`${x} ${st}`); } check("private files and admin addresses do not exist", !open.length, open.join());
    let last; for (let i = 0; i < 6; i++) last = await post({}); check("sixth message in ten minutes is refused", last === 429);
  }
  const expected = problems.filter((x) => !/404|429|500 \(Internal|502/.test(x)); check("no console errors or warnings on any page", !expected.length, expected.slice(0, 4).join(" | "));
} catch (e) { check("test run finished", false, e.stack.split("\n").slice(0, 4).join(" ")); } finally { await browser?.close(); try { process.kill(-server.pid); } catch {} mail.close(); }

if (!process.env.QA_URL) {
  await new Promise((r) => setTimeout(r, 1000));
  const bare = start({ RESEND_API_KEY: "", CONTACT_TO: "" });
  try { await up(); const s = (await fetch(`${BASE}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json", origin: BASE }, body: JSON.stringify({ name: "A", email: "a@example.com", message: "long enough text", elapsed: 9000 }) })).status; check("with no email service set up, the form reports failure instead of success", s === 503); } finally { process.kill(-bare.pid); }
}
console.log(`\n${results.filter(Boolean).length} of ${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
