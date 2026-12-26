import Link from "next/link";
import { CaseBody } from "@/components/case-body";
import { ContactBand } from "@/components/contact-band";
import { Flow } from "@/components/flow";
import { getSimulation, pageMeta } from "@/lib/content";

export const metadata = pageMeta("Oil & Gas Project Administration Simulation", "A labelled 12-week professional simulation covering document control, RAID, change control, reporting, status dashboards and project close-out.", "/project-administration/oil-gas-simulation");

const steps = (...names: string[]) => names.map((name) => ({ name }));
const milestones: [string, number, number, string][] = [["Mobilisation", 1, 1, "Complete"], ["Material delivery", 3, 4, "Complete, late"], ["Main repair", 5, 6, "At risk"], ["QA/QC", 6, 6, "Pending"], ["Handover", 12, 12, "On track"]];
const status = [["Schedule", "Amber"], ["HSE", "Green"], ["QA/QC", "Amber"], ["Procurement", "Amber"], ["Documentation", "Green"]];
const facts = [["Status", "Simulated professional training exercise"], ["Project type", "Brownfield oil and gas asset integrity / maintenance"], ["Simulated role", "Project Administrator / PMO Support"], ["Duration", "12 weeks"], ["Environment", "Onshore production facility"], ["Lifecycle", "Initiation, planning, execution, monitoring and control, close-out"]];
const at = (week: number) => `${((week - 0.5) / 12) * 100}%`;

function Milestones() {
  return (
    <table aria-label="Milestone tracker, simulated">
      <thead><tr><th scope="col">Milestone</th><th scope="col">Baseline</th><th scope="col">Forecast</th><th scope="col" className="track">12-week plan</th><th scope="col">Status</th></tr></thead>
      <tbody>{milestones.map(([name, b, f, st]) => (
        <tr key={name}><th scope="row">{name}</th><td data-label="Baseline">Week {b}</td><td data-label="Forecast">Week {f}</td>
          <td className="track" aria-hidden="true"><span className="rail">{f !== b && <i className="slip" style={{ left: at(b), width: `${((f - b) / 12) * 100}%` }} />}<i className="base" style={{ left: at(b) }} /><i className="fore" style={{ left: at(f) }} /></span></td>
          <td data-label="Status">{st}</td></tr>))}</tbody>
    </table>
  );
}

function Dashboard() {
  return (
    <div className="dashboard" role="group" aria-label="Simulated project dashboard">
      <p className="tag">Illustrative simulation data</p>
      <div className="dash-grid">
        <section><h3>Overall status</h3><p className="rag amber">Amber</p></section>
        <section><h3>Discipline status</h3><dl>{status.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className={`rag ${v.toLowerCase()}`}>{v}</dd></div>)}</dl></section>
        <section><h3>Actions</h3><dl>{[["Total", 7], ["Closed", 4], ["In progress", 1], ["Open", 2]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
        <section><h3>Critical issues</h3><ul><li>Shutdown confirmation outstanding.</li><li>Control-valve delivery delayed.</li></ul></section>
        <section><h3>Next major milestone</h3><p>Main piping replacement</p></section>
        <section><h3>Decisions required</h3><ul><li>Shutdown approval.</li><li>Revised schedule approval if required.</li></ul></section>
      </div>
    </div>
  );
}

export default function Simulation() {
  const c = getSimulation();
  return (
    <article>
      <div className="wrap page-head"><p className="back"><Link href="/project-administration">PMO support</Link></p><h1>{c.title}</h1><p className="subtitle">{c.subtitle}</p></div>
      <div className="wrap"><p className="sim-notice"><strong>This is a simulation.</strong> It is a professional-development exercise, not previous oil and gas employment. All registers, statuses and figures are illustrative.</p>
        <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      <CaseBody body={c.body} parts={{
        workflow: <Flow steps={steps("Receive information", "Review", "Register", "Document", "Assign", "Track", "Follow up", "Escalate where required", "Verify closure", "Archive")} />,
        meeting: <Flow title="Every meeting should clearly capture" steps={steps("Decision", "Action", "Owner", "Deadline", "Follow-up", "Closure")} />,
        milestones: <Milestones />, dashboard: <Dashboard />,
      }} />
      <ContactBand />
    </article>
  );
}
