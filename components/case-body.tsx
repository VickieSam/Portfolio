import { chapters, toHtml } from "@/lib/content";
import { Fold } from "./fold";

/** Case study chapters with a contents list that follows the reader. `parts` swaps {{name}} markers for components. */
export function CaseBody({ body, parts = {}, fold = false }: { body: string; fold?: boolean; parts?: Record<string, React.ReactNode> }) {
  const list = chapters(body);
  const sections = list.map((c) => {
    const title = <h2>{c.title.split("&amp;").join("&")}</h2>;
    const text = c.body.split(/\{\{(\w+)\}\}/).map((x, i) => (i % 2 ? <div key={i}>{parts[x]}</div> : <div key={i} dangerouslySetInnerHTML={{ __html: toHtml(x, c.title) }} />));
    return <section key={c.id} id={c.id} className={`chapter ${c.kind}`} data-chapter="" data-reveal="">{fold ? <details className="chap-fold" open><summary>{title}</summary>{text}</details> : <>{title}{text}</>}</section>;
  });
  return (
    <div className="wrap case-grid">
      <nav className="contents" aria-label="On this page" data-toc=""><p>On this page</p><ul>{list.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.title}</a></li>)}</ul></nav>
      <div className="prose">{fold ? <Fold>{sections}</Fold> : sections}</div>
    </div>
  );
}
