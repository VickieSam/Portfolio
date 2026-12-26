import Link from "next/link";
import { ContactBand } from "@/components/contact-band";
import { Gallery } from "@/components/gallery";
import { PageHead } from "@/components/page-head";
import { Rise } from "@/components/type";
import { getProjects, pageMeta, toRow } from "@/lib/content";

export const metadata = pageMeta("Projects", "Nine case studies in business operations, executive support, project coordination, business development and workflow automation.", "/projects");

export default function Projects() {
  return (
    <>
      <PageHead title="Projects" lead="Each case study covers the objective, my responsibilities, how the work was run and what came out of it." />
      <Gallery rows={getProjects().map(toRow)} />
      <section className="wrap block"><div className="sim-card" data-reveal="mask"><Rise>Looking for PMO and project controls?</Rise><div className="head-foot"><p className="serif">My project administration work includes a separate, clearly labelled simulation set in an oil and gas environment.</p><Link className="button dark" href="/project-administration" data-magnetic="">See PMO support</Link></div></div></section>
      <ContactBand />
    </>
  );
}
