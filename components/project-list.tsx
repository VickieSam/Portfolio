"use client";
import Link from "next/link";
import { useState, ViewTransition } from "react";
import { areas } from "@/content/site";
import { Cover } from "./cover";
import { Scene } from "./scene";
import { themeVars } from "@/content/covers";
import type { Row } from "./gallery";

/** Homepage index: pointing at a title brings its cover forward. On touch screens each project carries its own cover. */
export function ProjectList({ rows }: { rows: Row[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="plist">
      <ol>
        {rows.map((r, i) => (
          <li key={r.slug} className={on === i ? "on" : ""}>
            <Link href={`/projects/${r.slug}`} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <span className="plist-cover"><Cover slug={r.slug} /></span>
              <span className="plist-title">{r.title}</span>
              <span className="plist-sub">{r.subtitle}</span>
              <span className="plist-areas">{areas.filter((a) => r.areas.includes(a.id)).map((a) => a.label).join(", ")}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="plist-stage" aria-hidden="true">
        <div style={themeVars(rows[on].slug)}><Scene name="models" state={{ slug: rows[on].slug }} wide>{rows.map((r, i) => <ViewTransition key={r.slug} name={`cover-${r.slug}`}><span className={i === on ? "on" : ""}><Cover slug={r.slug} /></span></ViewTransition>)}</Scene></div>
      </div>
    </div>
  );
}
