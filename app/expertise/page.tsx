import Link from "next/link";
import { ContactBand } from "@/components/contact-band";
import { Flow } from "@/components/flow";
import { expertise, tools, workflow } from "@/content/expertise";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("Expertise, Tools and Workflow", "Business operations, executive support, project administration, PMO support, process improvement and workflow automation, with the tools behind them.", "/expertise");

const steps = [
  { name: "Capture", detail: "Record the request, decision or action in one place." },
  { name: "Clarify", detail: "Agree the owner, the due date and what done looks like." },
  { name: "Track", detail: "Keep status current and visible to the people who need it." },
  { name: "Follow up", detail: "Chase early, and escalate by impact." },
  { name: "Close and report", detail: "Confirm completion, file the record, update leadership." },
];

export default function Expertise() {
  return (
    <>
      <div className="wrap page-head"><h1>Expertise</h1><p className="lead">I combine administrative discipline, project coordination and digital tools, so leaders can see what is happening and trust that it will be followed through.</p>
        <ul className="jump"><li><a href="#capabilities">Capabilities</a></li><li><a href="#workflow">Workflow and productivity</a></li><li><a href="#tools">Tools</a></li></ul></div>
      <div className="wrap capabilities" id="capabilities">{expertise.map((e) => (
        <section key={e.title}><h2>{e.title}</h2><div><p>{e.text}</p><ul>{e.items.map((i) => <li key={i}>{i}</li>)}</ul>{e.link && <Link className="text-link" href={e.link.href}>{e.link.label}</Link>}</div></section>))}</div>
      <section className="band" id="workflow" aria-labelledby="wf"><div className="wrap">
        <div className="section-head"><h2 id="wf">How I approach work</h2><p>Requests, decisions and actions go through the same steps. That is what makes progress visible.</p></div>
        <Flow steps={steps} />
        <dl className="pillars">{workflow.map((w) => <div key={w.title}><dt>{w.title}</dt><dd>{w.text}</dd></div>)}</dl>
      </div></section>
      <section className="wrap block" id="tools" aria-labelledby="tl"><h2 id="tl">Tools</h2><div className="tool-groups">{tools.map((t) => <section key={t.group}><h3>{t.group}</h3><div><ul className="tools">{t.items.map((i) => <li key={i}>{i}</li>)}</ul>{t.note && <p className="small">{t.note}</p>}</div></section>)}</div></section>
      <ContactBand />
    </>
  );
}
