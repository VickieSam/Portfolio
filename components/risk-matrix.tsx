"use client";
import { useState } from "react";
import type { Risk } from "@/lib/content";

const band = (n: number) => (n <= 4 ? "Low" : n <= 9 ? "Medium" : n <= 16 ? "High" : "Extreme");
const likely = ["Rare", "Unlikely", "Possible", "Likely", "Almost certain"], severe = ["Insignificant", "Minor", "Moderate", "Major", "Catastrophic"];

/** Choose an activity: see where it sits on the five-by-five matrix, then how far the controls bring it down. */
export function RiskMatrix({ risks }: { risks: Risk[] }) {
  const [i, setI] = useState(0), [after, setAfter] = useState(false);
  const r = risks[i], before = r.likelihood * r.severity, score = after ? r.after : before;
  return (
    <div className="matrix">
      <div className="matrix-pick" role="group" aria-label="Choose an activity">{risks.map((x, n) => <button key={x.activity} type="button" aria-pressed={n === i} onClick={() => { setI(n); setAfter(false); }}>{x.activity}</button>)}</div>
      <div className="matrix-grid" aria-hidden="true">
        <span className="axis-y">Likelihood</span>
        {[5, 4, 3, 2, 1].map((l) => [<span key={`l${l}`} className="tick-y">{likely[l - 1]}</span>, ...[1, 2, 3, 4, 5].map((s) => <span key={`${l}${s}`} className={`cell ${band(l * s).toLowerCase()}${l === r.likelihood && s === r.severity ? (after ? " was" : " here") : ""}`}>{l * s}</span>)])}
        <span />{severe.map((s) => <span key={s} className="tick-x">{s}</span>)}
        <span className="axis-x">Severity</span>
      </div>
      <div className="matrix-read">
        <div role="status"><h3>{r.hazard}</h3><p className="matrix-score"><b className={band(score).toLowerCase()}>{score}</b><span>{band(score)} risk {after ? "after" : "before"} controls</span></p>
          <p>{after ? `With these in place: ${r.controls}.` : `Likelihood ${r.likelihood} (${likely[r.likelihood - 1].toLowerCase()}) × severity ${r.severity} (${severe[r.severity - 1].toLowerCase()}) = ${before}.`}</p></div>
        <div className="matrix-bar" aria-hidden="true"><i className="from" style={{ left: `${before * 4}%` }} /><i className="to" style={{ left: `${score * 4}%` }} /></div>
        <button type="button" className="button dark" onClick={() => setAfter(!after)}>{after ? "Remove the controls" : "Apply the controls"}</button>
      </div>
      <p className="small matrix-note">Training exercise. The facility and ratings are simulated.</p>
    </div>
  );
}
