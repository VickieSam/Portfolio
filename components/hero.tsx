"use client";
import Link from "next/link";
import { useState } from "react";
import { pillars, site } from "@/content/site";
import { Threads } from "./threads";

export function Hero() {
  const [on, setOn] = useState(0);
  return (
    <section className="hero night">
      <div className="wrap hero-grid">
        <h1 aria-label={site.name}><span className="w"><span>Ef<span className="ff">f</span>iong</span></span><span className="w"><span style={{ "--i": 2 } as React.CSSProperties}>Victory Edikan</span></span></h1>
        <p className="hero-intro">{site.intro}</p>
      </div>
      <div className="hero-band">
        <div className="hero-threads"><Threads active={on} /></div>
        <div className="hero-roles" role="group" aria-label="What I do">
          {pillars.map((p, i) => <button key={p.title} aria-pressed={on === i} aria-controls="role-text" onClick={() => setOn(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }}>{p.title}</button>)}
        </div>
      </div>
      <div className="wrap hero-foot">
        <div className="actions">
          <Link href="/projects" className="button gold" data-magnetic="">View my projects</Link>
          <a href={site.cv} download className="button line">Download CV</a>
          <Link href="/contact" className="text-link">Contact me</Link>
        </div>
        <div id="role-text" className="role-text" aria-live="polite">{pillars.map((p, i) => <p key={p.title} hidden={on !== i}>{p.text}</p>)}</div>
      </div>
    </section>
  );
}
