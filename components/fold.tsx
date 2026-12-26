"use client";
import { useEffect, useRef, useState } from "react";

/** Long pages: every chapter can be folded. On phones only the first two start open. */
export function Fold({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null), [all, setAll] = useState(true);
  const each = (f: (d: HTMLDetailsElement, i: number) => void) => box.current?.querySelectorAll<HTMLDetailsElement>("details.chap-fold").forEach(f);
  useEffect(() => {
    const reveal = (hash: string) => { const d = hash.length > 1 && document.getElementById(hash.slice(1))?.querySelector<HTMLDetailsElement>("details.chap-fold"); if (d) d.open = true; };
    if (innerWidth <= 900) { each((d, i) => { d.open = i < 2; }); setAll(false); }
    if (location.hash) { reveal(location.hash); document.getElementById(location.hash.slice(1))?.scrollIntoView(); }
    const click = (e: MouseEvent) => { const a = (e.target as Element).closest?.<HTMLAnchorElement>("[data-toc] a"); if (a) reveal(a.hash); };
    const onHash = () => reveal(location.hash);
    document.addEventListener("click", click, true); addEventListener("hashchange", onHash);
    return () => { document.removeEventListener("click", click, true); removeEventListener("hashchange", onHash); };
  }, []);
  return (
    <div ref={box} className="folds">
      <p className="fold-all"><button type="button" onClick={() => { each((d) => { d.open = !all; }); setAll(!all); }}>{all ? "Close all sections" : "Open all sections"}</button></p>
      {children}
    </div>
  );
}
