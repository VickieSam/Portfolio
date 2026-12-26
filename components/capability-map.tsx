"use client";
import Link from "next/link";
import { useState } from "react";
import type { Expertise } from "@/content/expertise";

type Target = { slug: string; title: string };

/** Choose a capability to see the projects it was used on, and what it involves. */
export function CapabilityMap({ items, targets }: { items: Expertise[]; targets: Target[] }) {
  const [on, setOn] = useState(0);
  const a = items[on], y = (i: number, n: number) => ((i + 0.5) / n) * 100;
  return (
    <div className="cmap" style={{ "--rows": items.length } as React.CSSProperties}>
      <ul className="cmap-left">
        {items.map((e, i) => (
          <li key={e.title} className={on === i ? "on" : ""}>
            <button aria-expanded={on === i} aria-controls={`cap-${i}`} onClick={() => setOn(i)}>{e.title}</button>
            <div id={`cap-${i}`} className="cmap-panel" hidden={on !== i}>
              <p className="serif">{e.text}</p>
              <ul>{e.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <div>
                <p className="cmap-used">{e.projects.length === targets.length - 1 ? "Used on all nine projects." : `Used on: ${e.projects.map((s) => targets.find((t) => t.slug === s)?.title).join(", ")}.`}</p>
                {e.link && <Link className="text-link" href={e.link.href}>{e.link.label}</Link>}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <svg className="cmap-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {items.map((e, i) => i !== on && e.projects.map((s) => { const j = targets.findIndex((t) => t.slug === s), p = y(i, items.length), q = y(j, targets.length); return <path key={i + s} d={`M0 ${p}C50 ${p} 50 ${q} 100 ${q}`} />; }))}
      </svg>
      <svg key={on} className="cmap-lines on" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {a.projects.map((s) => { const j = targets.findIndex((t) => t.slug === s), p = y(on, items.length), q = y(j, targets.length); return <path key={s} d={`M0 ${p}C50 ${p} 50 ${q} 100 ${q}`} />; })}
      </svg>
      <ul className="cmap-right">
        {targets.map((t) => <li key={t.slug} className={a.projects.includes(t.slug) ? "on" : ""}><Link href={t.slug === "simulation" ? "/project-administration/oil-gas-simulation" : `/projects/${t.slug}`}>{t.title}</Link></li>)}
      </ul>
    </div>
  );
}
