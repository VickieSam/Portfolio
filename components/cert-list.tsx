"use client";
import Image from "next/image";
import { useState } from "react";
import type { Cert } from "@/content/certifications";

function Entry({ c }: { c: Cert }) {
  const main = <><strong>{c.name}</strong><span>{[c.issuer, c.date].filter(Boolean).join(", ")}</span><em>{c.kind}</em></>;
  if (!c.image) return <li><div className="cert">{main}</div></li>;
  const [w, h] = c.size ?? (c.image.includes("stellarstaff") ? [722, 906] : [818, 631]);
  return (
    <li><details><summary className="cert">{main}</summary><div className="cert-more">
      <span className="sheet-3d" data-view="" data-tilt="8"><Image src={c.image} alt={`${c.name} certificate awarded to Victory Effiong`} width={w} height={h} sizes="(max-width: 700px) 100vw, 480px" /></span>
      {c.id && <p className="small">Certificate ID {c.id}</p>}
      {c.verify && <a className="text-link" href={c.verify} target="_blank" rel="noopener noreferrer">Verify on Coursera<span className="sr"> (opens in a new tab)</span></a>}
    </div></details></li>
  );
}

export function CertList({ groups }: { groups: { title: string; items: Cert[] }[] }) {
  const [kind, setKind] = useState("all");
  const every = groups.flatMap((g) => g.items), kinds = [...new Set(every.map((c) => c.kind))];
  const fits = (c: Cert) => kind === "all" || (kind === "shown" ? !!c.image : c.kind === kind);
  const options: [string, string, number][] = [["all", "Everything", every.length], ["shown", "Certificate on view", every.filter((c) => c.image).length], ...kinds.map((k): [string, string, number] => [k, k, every.filter((c) => c.kind === k).length])];
  return (
    <div className="wrap">
      <div className="filters" role="group" aria-label="Filter by type of learning">{options.map(([id, label, n]) => <button key={id} aria-pressed={kind === id} onClick={() => setKind(id)}>{label} <small>{n}</small></button>)}</div>
      <p className="sr" role="status">{every.filter(fits).length} entries shown</p>
      <div className="certs">{groups.filter((g) => g.items.some(fits)).map((g) => <section key={g.title}><h2>{g.title}</h2><ul>{g.items.filter(fits).map((c) => <Entry key={c.name} c={c} />)}</ul></section>)}</div>
    </div>
  );
}
