import type { Step } from "@/lib/content";

export function Flow({ title, kind = "sequence", steps }: { title?: string; kind?: "sequence" | "parallel"; steps: Step[] }) {
  const items = steps.map((s) => <li key={s.name}><strong>{s.name}</strong>{s.detail && <span>{s.detail}</span>}</li>);
  return (
    <figure className={`flow ${kind}`}>
      {title && <figcaption>{title}</figcaption>}
      {kind === "sequence" ? <ol>{items}</ol> : <ul>{items}</ul>}
    </figure>
  );
}
