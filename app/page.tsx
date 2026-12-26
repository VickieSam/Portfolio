import Link from "next/link";
import { ProjectIndex } from "@/components/project-index";
import { Flow } from "@/components/flow";
import { ContactBand } from "@/components/contact-band";
import { evidence, pillars, site } from "@/content/site";
import { getProjects, toRow } from "@/lib/content";

export default function Home() {
  const projects = getProjects();
  const rj = projects.find((p) => p.slug === "rooted-journeys")!;
  return (
    <>
      <section className="hero wrap">
        <h1>{site.name}</h1>
        <div className="hero-body">
          <p className="hero-roles">{site.headline.map((h) => <span key={h}>{h}</span>)}</p>
          <div>
            <p className="lead">{site.intro}</p>
            <div className="actions">
              <Link href="/projects" className="button">View my projects</Link>
              <a href={site.cv} download className="button quiet">Download CV</a>
              <Link href="/contact" className="text-link">Contact me</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="band" aria-labelledby="work"><div className="wrap">
        <div className="section-head"><h2 id="work">Nine projects, and what each one called for</h2><p>Fashion shows, a care app, an 11-unit leisure business, a record label and a travel company. Choose an area to see where I have used it.</p></div>
        <ProjectIndex rows={projects.map(toRow)} />
      </div></section>
      <section className="wrap block" aria-labelledby="areas">
        <h2 id="areas">What I do</h2>
        <dl className="pillars">{pillars.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}</dl>
        <Link className="text-link" href="/expertise">Expertise, tools and how I work</Link>
      </section>
      <section className="wrap block split" aria-labelledby="rj">
        <div><h2 id="rj">A workflow I designed, tested and published</h2><p>{rj.summary} It runs alongside the company’s existing notifications.</p><Link className="text-link" href="/projects/rooted-journeys">Read the Rooted Journeys case study</Link></div>
        <Flow steps={rj.flow!.steps} />
      </section>
      <section className="wrap block" aria-labelledby="record">
        <h2 id="record">From the record</h2>
        <ul className="evidence">{evidence.map((e) => <li key={e.figure}><strong>{e.figure}</strong><span>{e.label}</span><em>{e.source}</em></li>)}</ul>
        <Link className="text-link" href="/experience">Full professional experience</Link>
      </section>
      <section className="wrap block split" aria-labelledby="pmo">
        <div><h2 id="pmo">Project administration and PMO support</h2><p>A 12-week professional simulation, set at an onshore production facility, showing how I structure registers, RAID, change control, reporting and close-out.</p><p className="tag">Simulated training exercise, not oil and gas employment</p></div>
        <div className="split-end"><Link className="button quiet" href="/project-administration">See PMO support</Link></div>
      </section>
      <ContactBand />
    </>
  );
}
