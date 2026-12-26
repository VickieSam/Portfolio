import { CapabilityMap } from "@/components/capability-map";
import { ContactBand } from "@/components/contact-band";
import { Flow } from "@/components/flow";
import { PageHead } from "@/components/page-head";
import { ToolExplorer } from "@/components/tool-explorer";
import { Rise } from "@/components/type";
import { expertise, tools, workflow } from "@/content/expertise";
import { getProjects, mapTargets, pageMeta } from "@/lib/content";

export const metadata = pageMeta("Expertise, Tools and Workflow", "Business operations, executive support, project administration, PMO support, process improvement and workflow automation, with the tools behind them.", "/expertise");

const steps = [
  { name: "Capture", detail: "Record the request, decision or action in one place." },
  { name: "Clarify", detail: "Agree the owner, the due date and what done looks like." },
  { name: "Track", detail: "Keep status current and visible to the people who need it." },
  { name: "Follow up", detail: "Chase early, and escalate by impact." },
  { name: "Close and report", detail: "Confirm completion, file the record, update leadership." },
];

export default function ExpertisePage() {
  const projects = getProjects();
  const groups = tools.map((g) => ({ ...g, items: g.items.map(({ name, use, match }) => { const re = new RegExp(match ?? name.replace(".", "\\."), "i"); return { name, use, projects: projects.filter((p) => p.tools.some((t) => re.test(t))).map(({ slug, title }) => ({ slug, title })) }; }) }));
  return (
    <>
      <PageHead title="Expertise" lead="I combine administrative discipline, project coordination and digital tools, so leaders can see what is happening and trust that it will be followed through.">
        <ul className="jump"><li><a href="#capabilities">Capabilities</a></li><li><a href="#workflow">Workflow and productivity</a></li><li><a href="#tools">Tools</a></li></ul></PageHead>
      <section className="wrap block" id="capabilities" aria-label="Capabilities"><CapabilityMap items={expertise} targets={mapTargets()} /></section>
      <section className="night block-night" id="workflow" aria-labelledby="wf"><div className="wrap">
        <div className="section-head"><Rise id="wf">How I approach work</Rise><p>Requests, decisions and actions go through the same steps. That is what makes progress visible.</p></div>
        <Flow steps={steps} />
        <dl className="pillars">{workflow.map((w, i) => <div key={w.title} data-reveal="" style={{ "--i": i % 2 } as React.CSSProperties}><dt>{w.title}</dt><dd>{w.text}</dd></div>)}</dl>
      </div></section>
      <section className="wrap block" id="tools" aria-labelledby="tl"><div className="section-head"><Rise id="tl">Tools</Rise><p>Choose a tool to see what I use it for and where it appears in my projects.</p></div><ToolExplorer groups={groups} /></section>
      <ContactBand />
    </>
  );
}
