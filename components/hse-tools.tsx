"use client";
import Link from "next/link";
import { useId, useState } from "react";

/** A training permit: nothing is ready until every item has been verified. */
export function Checklist({ items, ready, waiting }: { items: string[]; ready: string; waiting: string }) {
  const [on, setOn] = useState<string[]>([]), id = useId(), left = items.length - on.length;
  return (
    <div className={`checklist${left ? "" : " done"}`}>
      <ul>{items.map((x, i) => <li key={x}><input type="checkbox" id={id + i} checked={on.includes(x)} onChange={() => setOn(on.includes(x) ? on.filter((y) => y !== x) : [...on, x])} /><label htmlFor={id + i}>{x}</label></li>)}</ul>
      <p role="status"><strong>{left ? `${left} of ${items.length} still to verify.` : "All verified."}</strong> {left ? waiting : ready}</p>
    </div>
  );
}

export function Library({ docs, groups }: { docs: { slug: string; title: string; group: string; summary: string }[]; groups: string[] }) {
  const [group, setGroup] = useState("");
  const shown = docs.filter((d) => !group || d.group === group);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by type of document"><button type="button" aria-pressed={!group} onClick={() => setGroup("")}>All documents <small>{docs.length}</small></button>{groups.map((g) => <button type="button" key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>{g} <small>{docs.filter((d) => d.group === g).length}</small></button>)}</div>
      <p className="sr" role="status">{shown.length} documents shown</p>
      <ul className="library">{shown.map((d) => <li key={d.slug}><Link href={`/hse/${d.slug}`}><strong>{d.title}</strong><span>{d.summary}</span><em>{d.group}</em></Link></li>)}</ul>
    </>
  );
}
