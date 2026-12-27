"use client";
import { useState } from "react";
import { cvPages } from "@/content/cv";

const sizes = [1, 1.4, 1.9, 2.6];

export function CvViewer() {
  const [z, setZ] = useState(0);
  return (
    <div className="cv">
      <div className="wrap cv-bar" role="group" aria-label="Page size">
        <button className="button line" onClick={() => setZ(z - 1)} disabled={z === 0}>Smaller</button>
        <button className="button line" onClick={() => setZ(z + 1)} disabled={z === sizes.length - 1}>Larger</button>
        <p className="sr" role="status">Shown at {Math.round(sizes[z] * 100)}%</p>
      </div>
      <div className="cv-scroll" tabIndex={0} role="region" aria-label="CV pages">
        <div className="cv-pages" style={{ "--z": sizes[z] } as React.CSSProperties} data-view="">
          {cvPages.map((p) => (
            <div key={p.src} className="cv-page" data-lay="">
              <div className="cv-image" role="img" aria-label={p.label} style={{ backgroundImage: `url(${p.src})` }} />
              {p.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%` }}><span className="sr">{l.label} (opens in a new tab)</span></a>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
