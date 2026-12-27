"use client";
import { useState } from "react";
import { folders } from "@/content/pmo";

/** The simulated filing structure as a drawer. Choosing a folder slides it up and shows what it holds. */
export function Folders() {
  const [on, setOn] = useState(0);
  return (
    <div className="drawer" role="group" aria-label="Project folders">
      <div className="drawer-3d">
        {folders.map(([name, holds], i) => (
          <div key={name} className={`folder${i === on ? " on" : ""}`} style={{ "--i": i } as React.CSSProperties}>
            <button aria-expanded={i === on} aria-controls={`folder-${i}`} onClick={() => setOn(i)}>{name}</button>
            <p id={`folder-${i}`}>{holds}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
