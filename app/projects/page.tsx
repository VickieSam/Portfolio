import Link from "next/link";
import { ProjectIndex } from "@/components/project-index";
import { ContactBand } from "@/components/contact-band";
import { getProjects, pageMeta, toRow } from "@/lib/content";

export const metadata = pageMeta("Projects", "Nine case studies in business operations, executive support, project coordination, business development and workflow automation.", "/projects");

export default function Projects() {
  return (
    <>
      <div className="wrap page-head"><h1>Projects</h1><p className="lead">Each case study covers the objective, my responsibilities, how the work was run and what came out of it.</p></div>
      <div className="wrap"><ProjectIndex rows={getProjects().map(toRow)} /></div>
      <section className="wrap block split"><div><h2>Looking for PMO and project controls?</h2><p>My project administration work includes a separate, clearly labelled simulation set in an oil and gas environment.</p></div><div className="split-end"><Link className="button quiet" href="/project-administration">See PMO support</Link></div></section>
      <ContactBand />
    </>
  );
}
