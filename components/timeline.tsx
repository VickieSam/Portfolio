"use client";
import Link from "next/link";
import { useState } from "react";

export type Entry = { id: string; company: string; title: string; dates: string; place: string; note?: string; sector?: string; summary?: string; points: string[]; project?: { href: string; label: string }; left: number; width: number; now: boolean };

export function Timeline({ entries, years }: { entries: Entry[]; years: number[] }) {
  const [open, setOpen] = useState<string[]>([entries[0].id]);
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const jump = (id: string) => { setOpen((o) => [...new Set([...o, id])]); requestAnimationFrame(() => { document.getElementById(id)?.scrollIntoView({ block: "start" }); document.querySelector<HTMLElement>(`#${id} button`)?.focus({ preventScroll: true }); }); };
  const all = open.length === entries.length;
  return (
    <>
      <div className="night gantt-wrap"><figure className="wrap gantt" aria-label="Timeline of roles. Some roles overlapped." data-reveal="flow" data-lay="">
        <div className="gantt-years" aria-hidden="true">{years.map((y) => <span key={y}>{y}</span>)}</div>
        <ul>{entries.map((e, i) => (
          <li key={e.id}><button onClick={() => jump(e.id)}><span className="gantt-name">{e.company}</span><span className="gantt-track" aria-hidden="true" style={{ backgroundSize: `${100 / years.length}% 100%` }}><i className={e.now ? "now" : ""} style={{ left: `${e.left}%`, width: `${e.width}%`, "--i": i } as React.CSSProperties} /></span><span className="sr">{e.dates}. Go to this role.</span></button></li>))}</ul>
        <figcaption>Choose a bar to open that role.</figcaption>
      </figure></div>
      <div className="wrap roles" data-spine="">
        <button className="text-link roles-all" onClick={() => setOpen(all ? [] : entries.map((e) => e.id))}>{all ? "Close all roles" : "Open all roles"}</button>
        {entries.map((e) => { const on = open.includes(e.id); return (
          <section key={e.id} id={e.id} className={on ? "on" : ""}>
            <div className="role-meta"><p className="role-dates">{e.dates}</p>{e.note && <p>{e.note}</p>}<p>{e.place}</p></div>
            <div>
              <h2><button aria-expanded={on} aria-controls={`${e.id}-more`} onClick={() => toggle(e.id)}><span>{e.title}</span><i aria-hidden="true" /></button></h2>
              <p className="subtitle">{e.company}{e.sector && `, ${e.sector}`}</p>
              <div id={`${e.id}-more`} className="fold" inert={!on}><div>{e.summary && <p className="serif">{e.summary}</p>}<ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>{e.project && <Link className="text-link" href={e.project.href}>{e.project.label}</Link>}</div></div>
            </div>
          </section>); })}
      </div>
    </>
  );
}
