"use client";
import { useEffect, useRef, useState } from "react";
import { Scene } from "./scene";

const stages = [
  { name: "Inquiry form", detail: "A customer submits the existing Rooted Journeys form.", more: "The form already fed a Google Sheets response spreadsheet. That part of the process stayed as it was." },
  { name: "Google Sheets trigger", detail: "Zapier detects the new row in the response spreadsheet.", more: "A new submission is what starts the workflow, so no one has to copy anything across by hand." },
  { name: "Inquiry Tracker", detail: "Nine fields are written to a central tracker tab.", more: "The dedicated tab keeps every inquiry in one place for tracking, visibility and follow-up." },
  { name: "Gmail notification", detail: "Two team members receive an email.", more: "This was added alongside the existing GoHighLevel notifications, which were already active." },
];

/** An illustration of the published Zapier workflow. It holds no customer data. */
export function WorkflowDemo() {
  const [at, setAt] = useState(0), [playing, setPlaying] = useState(false), [ran, setRan] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    if (!playing) return;
    timer.current = setTimeout(() => { if (at < 3) setAt(at + 1); else { setPlaying(false); setRan(true); } }, at === 2 ? 2300 : 1500);
    return () => clearTimeout(timer.current);
  }, [playing, at]);
  const pick = (i: number) => { setPlaying(false); setAt(i); };
  return (
    <div className={`demo at-${at}${playing ? " playing" : ""}`}>
      <ol className="demo-rail" style={{ "--at": at } as React.CSSProperties}>
        {stages.map((s, i) => <li key={s.name} className={i < at ? "done" : i === at ? "on" : ""}><button aria-pressed={i === at} aria-controls="demo-text" onClick={() => pick(i)}><i aria-hidden="true" /><strong>{s.name}</strong><span>{s.detail}</span></button></li>)}
      </ol>
      <div className="demo-stage">
        <div className="demo-visual"><Scene name="flow" state={{ at }}>
          <div className="demo-form"><b /><b /><b /><em /></div>
          <div className="demo-sheet"><span>Responses</span>{[0, 1, 2, 3].map((i) => <b key={i} />)}</div>
          <div className="demo-tracker"><span>Inquiry Tracker</span><div>{Array.from({ length: 9 }, (_, i) => <b key={i} style={{ "--i": i } as React.CSSProperties}>{i + 1}</b>)}</div></div>
          <div className="demo-mail"><b /><b /></div>
        </Scene></div>
        <div className="demo-side">
          <p id="demo-text" className="serif" aria-live={playing ? "off" : "polite"}>{stages[at].more}</p>
          <button className="button gold" onClick={() => { setAt(0); setPlaying(true); }} disabled={playing}>{playing ? "Running…" : ran ? "Run it again" : "Run a sample inquiry"}</button>
          <p className="small">Illustration of the published workflow. No customer data is shown.</p>
        </div>
      </div>
    </div>
  );
}
