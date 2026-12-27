"use client";
import { useEffect, useRef, useState } from "react";
import { Scene } from "./scene";
import { Rise } from "./type";

const steps = [
  { title: "Work arrives from everywhere", text: "Emails, requests, approvals and deadlines land at the same time, and it is hard to see the whole picture." },
  { title: "I capture all of it", text: "Everything goes into one register, so nothing lives only in an inbox or in someone’s memory." },
  { title: "Each item gets an owner and a date", text: "I sort the work by type, confirm who is responsible and when it is due, then follow up until it is closed." },
  { title: "Leaders see where things stand", text: "Finished work, work in progress and the few items that need a decision are clear at a glance." },
];

/** Scrolling moves the same thirty cards through four steps. */
export function Story() {
  const box = useRef<HTMLElement>(null), [at, setAt] = useState(0), [flat, setFlat] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setFlat(true); setAt(3); return; }
    let frame = 0;
    const read = () => { frame = 0; if (!box.current) return; const r = box.current.getBoundingClientRect(), k = -r.top / (r.height - innerHeight); setAt(Math.min(3, Math.max(0, Math.floor(k * 4)))); };
    const ask = () => { frame ||= requestAnimationFrame(read); };
    read(); addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, []);
  const go = (i: number) => { if (flat) { setAt(i); return; } const r = box.current!.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * ((i + 0.5) / 4) }); };
  return (
    <section ref={box} className={`story night${flat ? " flat" : ""}`} aria-labelledby="story">
      <div className="story-pin">
        <Scene name="story" state={{ at }} />
        <div className="wrap story-text">
          <Rise id="story" className="mid">How I bring order to busy teams</Rise>
          <ol>{steps.map((s, i) => <li key={s.title} className={i === at ? "on" : ""} style={{ "--i": i } as React.CSSProperties}><button aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>{s.title}</button><div><p>{s.text}</p></div></li>)}</ol>
        </div>
      </div>
    </section>
  );
}
