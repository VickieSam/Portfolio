import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked, Renderer } from "marked";
import { siteUrl } from "./site-url";

export type Step = { name: string; detail?: string };
export type Project = {
  slug: string; order: number; title: string; subtitle: string; organisation: string; type: string; timeline?: string;
  reporting?: string; partner?: string; role: string; summary: string; areas: string[]; tools: string[]; lesson?: string;
  flow?: { title: string; kind: "sequence" | "parallel"; steps: Step[] };
  image?: { src: string; alt: string; caption: string };
  body: string;
};

// Content files are data only: no code in the top section, no raw HTML and no unusual link types in the text
const read = (file: string) => matter(fs.readFileSync(file, "utf8"), { engines: { javascript: () => { throw new Error("Code is not allowed in content files"); } } });
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const dir = path.join(process.cwd(), "content/projects");

export function getProjects(): Project[] {
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((file) => {
    const { data, content } = read(path.join(dir, file));
    const flow = data.flow && { ...data.flow, steps: data.flow.steps.map((s: string | Step) => (typeof s === "string" ? { name: s } : s)) };
    return { ...data, flow, slug: file.replace(/^\d+-|\.md$/g, ""), body: content } as Project;
  }).sort((a, b) => a.order - b.order);
}

export const toRow = ({ slug, title, subtitle, areas, organisation, timeline }: Project) => ({ slug, title, subtitle, areas, organisation, timeline });

export const getSimulation = () => {
  const { data, content } = read(path.join(process.cwd(), "content/simulation.md"));
  return { title: data.title as string, subtitle: data.subtitle as string, body: content };
};

export type HseDoc = { slug: string; order: number; title: string; group: string; summary: string; flow?: string[]; permit?: string[]; closeout?: string[]; body: string };
export const getHse = (): HseDoc[] => {
  const at = path.join(process.cwd(), "content/hse");
  return fs.readdirSync(at).filter((f) => f.endsWith(".md")).map((file) => { const { data, content } = read(path.join(at, file)); return { ...data, slug: file.replace(/^\d+-|\.md$/g, ""), body: content } as HseDoc; }).sort((a, b) => a.order - b.order);
};

export type Risk = { activity: string; hazard: string; likelihood: number; severity: number; controls: string; after: number };
/** The matrix reads the same register the page shows, so the two can never disagree. */
export const getRisks = (): Risk[] => {
  const rows = getHse().find((d) => d.slug === "hira-oil-gas-facility")!.body.split("## HIRA register")[1].split("\n").filter((l) => l.startsWith("| ")).slice(1);
  return rows.map((l) => { const c = l.split("|").map((x) => x.trim()).slice(1, -1); return { activity: c[0], hazard: c[1], likelihood: +c[3], severity: +c[4], controls: c[6], after: parseInt(c[7]) }; });
};

export const slugify = (s: string) => s.toLowerCase().replace(/&amp;|&/g, "and").replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Turns markdown into HTML with heading anchors and labelled tables. */
export function toHtml(md: string, title = "") {
  const r = new Renderer();
  let last = title;
  r.html = ({ text }) => escape(text);
  r.link = function ({ href, tokens }) { const t = this.parser.parseInline(tokens); return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(href) ? `<a href="${escape(href)}">${t}</a>` : t; };
  r.heading = function ({ tokens, depth }) {
    const t = this.parser.parseInline(tokens);
    last = t.replace(/<[^>]+>/g, "");
    return `<h${depth} id="${slugify(t)}">${t}</h${depth}>`;
  };
  r.table = function (token) {
    const cell = (c: (typeof token.header)[number]) => this.parser.parseInline(c.tokens);
    const heads = token.header.map(cell);
    return `<table aria-label="${last}"><thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${token.rows
      .map((row) => `<tr>${row.map((c, i) => (i === 0 ? `<th scope="row">${cell(c)}</th>` : `<td data-label="${heads[i]}">${cell(c)}</td>`)).join("")}</tr>`)
      .join("")}</tbody></table>`;
  };
  return marked.parse(md, { renderer: r, async: false }) as string;
}

/** Splits a case study into chapters at each "## " heading. */
export function chapters(md: string) {
  return md.split(/^(?=## )/m).filter((x) => x.trim()).map((part) => {
    const [, text = ""] = part.match(/^## (.+)$/m) ?? [];
    const id = slugify(text);
    const kind = /^outcomes/.test(id) ? "outcomes" : /objective|purpose/.test(id) ? "objective" : /risk|mitigation/.test(id) ? "risks" : "plain";
    return { id, title: text, kind, body: part.replace(/^## .+\n/, "") };
  });
}

export const headings = (md: string) => [...md.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1] }));

export const pageMeta = (title: string, description: string, url: string) => ({
  title, description, alternates: { canonical: url },
  openGraph: { title: `${title} | Effiong Victory Edikan`, description, url, type: "website" as const, siteName: "Effiong Victory Edikan", locale: "en_GB", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Effiong Victory Edikan" }] },
});
export { siteUrl };

/** The right-hand side of the capability map: every project, then the labelled simulation. */
export const mapTargets = () => [...getProjects().map(({ slug, title }) => ({ slug, title })), { slug: "simulation", title: "Oil & Gas simulation" }];
