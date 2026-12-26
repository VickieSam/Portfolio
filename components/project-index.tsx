"use client";
import Link from "next/link";
import { useState } from "react";
import { areas } from "@/content/site";

export type Row = { slug: string; title: string; subtitle: string; areas: string[] };

/** The register: every project against the areas of work it drew on. */
export function ProjectIndex({ rows }: { rows: Row[] }) {
  const [area, setArea] = useState<string>("all");
  const shown = rows.filter((r) => area === "all" || r.areas.includes(area));
  const label = areas.find((a) => a.id === area)?.label;
  return (
    <div className="register">
      <div className="filters" role="group" aria-label="Filter projects by area of work">
        <button aria-pressed={area === "all"} onClick={() => setArea("all")}>All projects</button>
        {areas.map((a) => <button key={a.id} aria-pressed={area === a.id} onClick={() => setArea(a.id)}>{a.label}</button>)}
      </div>
      <p className="count" role="status">{area === "all" ? `Showing all ${rows.length} projects` : `${shown.length} of ${rows.length} projects drew on ${label!.toLowerCase()}`}</p>
      <table>
        <caption className="sr">Projects and the areas of work each one drew on</caption>
        <thead><tr><th scope="col">Project</th>{areas.map((a) => <th key={a.id} scope="col" className={area === a.id ? "on" : ""}>{a.label}</th>)}</tr></thead>
        <tbody>
          {shown.map((r) => (
            <tr key={r.slug}>
              <th scope="row">
                <Link href={`/projects/${r.slug}`}>{r.title}</Link>
                <span className="sub">{r.subtitle}</span>
                <span className="areas" aria-hidden="true">{areas.filter((a) => r.areas.includes(a.id)).map((a) => a.label).join(", ")}</span>
              </th>
              {areas.map((a) => (
                <td key={a.id} className={area === a.id ? "on" : ""}>
                  {r.areas.includes(a.id) ? <><i className="mark" aria-hidden="true" /><span className="sr">Yes</span></> : <span className="sr">No</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
