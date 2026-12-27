import Link from "next/link";
import { CapabilityMap } from "@/components/capability-map";
import { ContactBand } from "@/components/contact-band";
import { Hero } from "@/components/hero";
import { ProjectList } from "@/components/project-list";
import { Story } from "@/components/story";
import { Fill, Rise } from "@/components/type";
import { WorkflowDemo } from "@/components/workflow-demo";
import { expertise } from "@/content/expertise";
import { recommendations } from "@/content/recommendations";
import { evidence } from "@/content/site";
import { getProjects, mapTargets, toRow } from "@/lib/content";

export default function Home() {
  const projects = getProjects();
  const rj = projects.find((p) => p.slug === "rooted-journeys")!;
  return (
    <>
      <Hero />
      <section className="statement wrap" aria-label="About">
        <Fill>I am an operations and executive support professional with experience supporting CEOs, founders and leadership teams across technology, hospitality, entertainment, fashion and service-based businesses.</Fill>
        <Link className="text-link" href="/about">More about me</Link>
      </section>
      <Story />
      <section className="wrap block" aria-labelledby="areas">
        <div className="section-head"><Rise id="areas">What I do</Rise><p>Choose a capability to see what it involves and which projects it shaped.</p></div>
        <CapabilityMap items={expertise} targets={mapTargets()} />
        <Link className="text-link" href="/expertise">Expertise, tools and how I work</Link>
      </section>
      <section className="wrap block" aria-labelledby="work">
        <div className="section-head"><Rise id="work">Nine projects, and what each one called for</Rise><p>Fashion shows, a care app, an 11-unit leisure business, a record label and a travel company.</p></div>
        <ProjectList rows={projects.map(toRow)} />
      </section>
      <section className="night block-night" aria-labelledby="rj"><div className="wrap">
        <div className="section-head"><Rise id="rj">A workflow I designed, tested and published</Rise><div><p>{rj.summary} It runs alongside the company’s existing notifications.</p><Link className="text-link" href="/projects/rooted-journeys">Read the Rooted Journeys case study</Link></div></div>
        <WorkflowDemo />
      </div></section>
      <section className="wrap block" aria-labelledby="record">
        <Rise id="record">From the record</Rise>
        <ul className="evidence">{evidence.map((e, i) => <li key={e.figure} data-reveal="" style={{ "--i": i } as React.CSSProperties}><strong><span className="sr">{e.figure}</span><span aria-hidden="true" data-count="">{e.figure}</span></strong><span>{e.label}</span><em>{e.source}</em></li>)}</ul>
        <Link className="text-link" href="/experience">Full professional experience</Link>
      </section>
      <section className="wrap block" aria-label="Recommendation">
        {recommendations.slice(0, 1).map((r) => <figure key={r.name} className="quote" data-reveal=""><blockquote><p>“{r.short}”</p></blockquote><figcaption><span className="who"><strong>{r.name}</strong>{r.role}</span><Link className="text-link" href="/about#recommendation">Read the full note</Link></figcaption></figure>)}
      </section>
      <section className="wrap block" aria-labelledby="pmo"><div className="sim-card" data-reveal="mask" data-tilt="3">
        <p className="tag">Simulated training exercise, not oil and gas employment</p>
        <Rise id="pmo">Project administration and PMO support</Rise>
        <div className="head-foot"><p className="serif">A 12-week professional simulation, set at an onshore production facility, showing how I structure registers, RAID, change control, reporting and close-out.</p><Link className="button dark" href="/project-administration" data-magnetic="">See PMO support</Link></div>
      </div></section>
      <ContactBand />
    </>
  );
}
