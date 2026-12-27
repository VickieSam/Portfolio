import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/contact-band";
import { PageHead } from "@/components/page-head";
import { Dashboard } from "@/components/simulation";
import { Rise } from "@/components/type";
import { applied, competencies, learning } from "@/content/pmo";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("Project Administration and PMO Support", "Document control, RAID, change logs, milestone tracking and project reporting, shown through transferable experience and a labelled professional simulation.", "/project-administration");

export default function PMO() {
  return (
    <>
      <PageHead title="Project administration and PMO support" lead="I focus on the administrative and coordination layer that keeps projects organised, traceable, compliant with established procedures, and ready to execute." />
      <section className="wrap sim-feature">
        <div><p className="tag">Simulated professional training exercise</p>
          <h2 className="mid">Oil & Gas Project Administration Simulation</h2>
          <p className="subtitle">Brownfield Asset Integrity & Piping Maintenance Project</p>
          <p>A 12-week simulated project at an onshore production facility. It covers document control, action tracking, RAID, change control, reporting, meetings, a status dashboard, correspondence, and close-out. It is not oil and gas employment, and it involves no engineering, inspection, permit or technical approval responsibility.</p>
          <Link href="/project-administration/oil-gas-simulation" className="button dark" data-magnetic="">Read the simulation case study</Link></div>
        <div data-reveal="mask" data-lay="" data-tilt="5"><Dashboard /></div>
      </section>
      <section className="wrap block" aria-labelledby="comp"><Rise id="comp">Core competencies</Rise>
        <div className="disclosures">{competencies.map(([t, items], i) => <details key={t} open={i === 0}><summary>{t}</summary><ul className="columns">{items.map((x) => <li key={x}>{x}</li>)}</ul></details>)}</div></section>
      <section className="wrap block" aria-labelledby="app"><Rise id="app">Where I have applied this at work</Rise><dl className="pillars">{applied.map(([t, d], i) => <div key={t} data-reveal="" style={{ "--i": i % 2 } as React.CSSProperties}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
      <section className="wrap block split" aria-labelledby="learn"><div><Rise id="learn" className="mid">Industry-specific learning</Rise><p>I am building toward project administration and PMO opportunities in the oil and gas and energy sectors. This is formal learning and developing industry knowledge, not previous oil and gas employment.</p><p><Link className="text-link" href="/hse">See my HSE portfolio</Link></p></div><ul className="ruled">{learning.map((x) => <li key={x} data-reveal="">{x}</li>)}</ul></section>
      <section className="wrap block split" aria-labelledby="course"><div><Rise id="course" className="mid">Coursework sample</Rise><p className="tag">Learning exercise with a fictional company</p><p>A status report for the “Plant Pals” pilot, from my project management coursework. It practises RAG status, milestone reporting and issue summaries.</p></div>
        <figure className="shot" data-reveal="mask" data-view="" data-tilt="6"><Image src="/work/coursework-status-report.webp" width={715} height={376} sizes="(max-width: 860px) 100vw, 640px" alt="Status report spreadsheet for the fictional Plant Pals pilot, with an amber overall status and tables of completed and upcoming milestones" /><figcaption>Coursework, March 2026. The company and all figures are fictional.</figcaption></figure></section>
      <ContactBand />
    </>
  );
}
