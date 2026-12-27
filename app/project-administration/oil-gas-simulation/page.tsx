import { CaseBody } from "@/components/case-body";
import { ContactBand } from "@/components/contact-band";
import { Flow } from "@/components/flow";
import { Folders } from "@/components/folders";
import { PageHead } from "@/components/page-head";
import { Dashboard, Milestones } from "@/components/simulation";
import { getSimulation, pageMeta } from "@/lib/content";

export const metadata = pageMeta("Oil & Gas Project Administration Simulation", "A labelled 12-week professional simulation covering document control, RAID, change control, reporting, status dashboards and project close-out.", "/project-administration/oil-gas-simulation");

const steps = (...names: string[]) => names.map((name) => ({ name }));
const facts = [["Status", "Simulated professional training exercise"], ["Project type", "Brownfield oil and gas asset integrity / maintenance"], ["Simulated role", "Project Administrator / PMO Support"], ["Duration", "12 weeks"], ["Environment", "Onshore production facility"], ["Lifecycle", "Initiation, planning, execution, monitoring and control, close-out"]];

export default function Simulation() {
  const c = getSimulation();
  return (
    <article className="case sim">
      <PageHead title={c.title} lead={c.subtitle} back={{ href: "/project-administration", label: "PMO support" }} />
      <p className="sim-notice"><span className="wrap"><strong>This is a simulation.</strong> It is a professional-development exercise, not previous oil and gas employment. All registers, statuses and figures are illustrative.</span></p>
      <div className="wrap"><dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      <CaseBody fold body={c.body} parts={{
        workflow: <Flow steps={steps("Receive information", "Review", "Register", "Document", "Assign", "Track", "Follow up", "Escalate where required", "Verify closure", "Archive")} />,
        meeting: <Flow title="Every meeting should clearly capture" steps={steps("Decision", "Action", "Owner", "Deadline", "Follow-up", "Closure")} />,
        folders: <Folders />, milestones: <Milestones />, dashboard: <Dashboard />,
      }} />
      <ContactBand />
    </article>
  );
}
