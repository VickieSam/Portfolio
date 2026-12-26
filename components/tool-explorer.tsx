"use client";
import Link from "next/link";
import { useState } from "react";

export type ToolView = { name: string; use: string; projects: { slug: string; title: string }[] };

export function ToolExplorer({ groups }: { groups: { group: string; note?: string; items: ToolView[] }[] }) {
  const [on, setOn] = useState<Record<string, number>>({});
  return (
    <div className="tex">
      {groups.map((g, gi) => { const k = on[g.group] ?? 0, t = g.items[k]; return (
        <section key={g.group} data-reveal="">
          <h3>{g.group}</h3>
          <div className="tex-words" role="group" aria-label={g.group}>{g.items.map((x, i) => <button key={x.name} aria-pressed={i === k} aria-controls={`tool-${gi}`} onClick={() => setOn({ ...on, [g.group]: i })}>{x.name}</button>)}</div>
          <div className="tex-panel" id={`tool-${gi}`} aria-live="polite"><div key={t.name}>
            <p className="tex-name">{t.name}</p><p>{t.use}</p>
            {t.projects.length > 0 && <p className="small">Used on {t.projects.map((p, i) => <span key={p.slug}>{i > 0 && ", "}<Link href={`/projects/${p.slug}`}>{p.title}</Link></span>)}</p>}
          </div></div>
          {g.note && <p className="small tex-note">{g.note}</p>}
        </section>); })}
    </div>
  );
}
