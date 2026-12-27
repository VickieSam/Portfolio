"use client";
import Link from "next/link";
import { useState, ViewTransition } from "react";
import { areas } from "@/content/site";
import { Cover } from "./cover";

export type Row = { slug: string; title: string; subtitle: string; areas: string[]; organisation: string; timeline?: string };
const labels = (r: Row) => areas.filter((a) => r.areas.includes(a.id)).map((a) => a.label).join(", ");

export function Gallery({ rows }: { rows: Row[] }) {
  const [area, setArea] = useState("all"), [view, setView] = useState<"covers" | "table">("covers");
  const shown = rows.filter((r) => area === "all" || r.areas.includes(area));
  const label = areas.find((a) => a.id === area)?.label;
  return (
    <div className="wrap">
      <div className="gallery-bar">
        <div className="filters" role="group" aria-label="Filter projects by area of work">
          <button aria-pressed={area === "all"} onClick={() => setArea("all")}>All projects</button>
          {areas.map((a) => <button key={a.id} aria-pressed={area === a.id} onClick={() => setArea(a.id)}>{a.label}</button>)}
        </div>
        <div className="filters views" role="group" aria-label="Choose a view">
          <button aria-pressed={view === "covers"} onClick={() => setView("covers")}>Covers</button><button aria-pressed={view === "table"} onClick={() => setView("table")}>Table</button>
        </div>
      </div>
      <p className="count" role="status">{area === "all" ? `Showing all ${rows.length} projects` : `${shown.length} of ${rows.length} projects drew on ${label!.toLowerCase()}`}</p>
      {view === "covers" ? (
        <ul className="gallery" key={area}>
          {shown.map((r) => (
            <li key={r.slug} data-reveal="mask">
              <Link href={`/projects/${r.slug}`} data-cursor="Open case study">
                <ViewTransition name={`cover-${r.slug}`}><span className="gallery-art" data-tilt="7"><Cover slug={r.slug} /></span></ViewTransition>
                <span className="gallery-title">{r.title}</span>
                <span className="gallery-sub">{r.subtitle}</span>
                <span className="gallery-meta">{labels(r)}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="register"><table>
          <caption className="sr">Projects and the areas of work each one drew on</caption>
          <thead><tr><th scope="col">Project</th>{areas.map((a) => <th key={a.id} scope="col" className={area === a.id ? "on" : ""}>{a.label}</th>)}</tr></thead>
          <tbody>{shown.map((r) => (
            <tr key={r.slug}><th scope="row"><Link href={`/projects/${r.slug}`}>{r.title}</Link><span className="sub">{r.subtitle}</span><span className="areas" aria-hidden="true">{labels(r)}</span></th>
              {areas.map((a) => <td key={a.id} className={area === a.id ? "on" : ""}>{r.areas.includes(a.id) ? <><i className="mark" aria-hidden="true" /><span className="sr">Yes</span></> : <span className="sr">No</span>}</td>)}</tr>))}</tbody>
        </table></div>
      )}
    </div>
  );
}
