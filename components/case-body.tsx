import { headings, toHtml } from "@/lib/content";

/** Case study text with a contents list. `parts` swaps {{name}} markers for components. */
export function CaseBody({ body, parts = {} }: { body: string; parts?: Record<string, React.ReactNode> }) {
  return (
    <div className="wrap case-grid">
      <nav className="contents" aria-label="On this page"><p>On this page</p><ul>{headings(body).map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul></nav>
      <div className="prose">{body.split(/\{\{(\w+)\}\}/).map((c, i) => (i % 2 ? <div key={i}>{parts[c]}</div> : <div key={i} dangerouslySetInnerHTML={{ __html: toHtml(c) }} />))}</div>
    </div>
  );
}
