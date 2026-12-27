"use client";
import { useState } from "react";
import { Scene } from "./scene";

/** The project's 3D object, with labels that show what each part stands for. */
export function ProjectObject({ slug, note, parts = [], children }: { slug: string; note: string; parts?: string[]; children: React.ReactNode }) {
  const [on, setOn] = useState(-1), [held, setHeld] = useState(-1);
  return (
    <figure className="object">
      <div className="case-art" data-cursor="Drag to turn"><Scene name="models" state={{ slug, part: on >= 0 ? on : held }}>{children}</Scene></div>
      <figcaption>{note}
        {parts.length > 0 && <span className="object-parts" role="group" aria-label="Parts of the object" onPointerLeave={() => setOn(-1)}>{parts.map((p, i) => <button key={p} aria-pressed={held === i} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }} onClick={() => { setHeld(held === i ? -1 : i); setOn(-1); }}>{p}</button>)}</span>}
      </figcaption>
    </figure>
  );
}
