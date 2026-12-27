import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { CaseBody } from "@/components/case-body";
import { ContactBand } from "@/components/contact-band";
import { Cover } from "@/components/cover";
import { Flow } from "@/components/flow";
import { ProjectObject } from "@/components/project-object";
import { Rise } from "@/components/type";
import { WorkflowDemo } from "@/components/workflow-demo";
import { themeOf, themeVars } from "@/content/covers";
import { areas } from "@/content/site";
import { getProjects, pageMeta } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getProjects().find((x) => x.slug === slug);
  return p ? pageMeta(`${p.title}: ${p.subtitle}`, p.summary, `/projects/${slug}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const all = getProjects();
  const i = all.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = all[i], next = all[(i + 1) % all.length], prev = all[(i - 1 + all.length) % all.length], note = themeOf(slug).note;
  const facts: [string, string | undefined][] = [["Organisation", p.organisation], ["Project type", p.type], ["Timeline", p.timeline], ["My role", p.role], ["Reporting line", p.reporting], ["Delivery partner", p.partner], ["Areas of work", areas.filter((a) => p.areas.includes(a.id)).map((a) => a.label).join(", ")]];
  return (
    <article className="case" style={themeVars(slug)}>
      <style>{`:root{--head:${themeOf(slug).bg};--head-fg:${themeOf(slug).ink}}`}</style>
      <header className="case-hero">
        <div className="wrap">
          <div className="case-title"><p className="back"><Link href="/projects">All projects</Link></p><Rise as="h1">{p.title}</Rise><p className="case-sub">{p.subtitle}</p></div>
          <ProjectObject slug={slug} note={note} parts={themeOf(slug).parts}><ViewTransition name={`cover-${slug}`}><span className="case-flat"><Cover slug={slug} className="live" /></span></ViewTransition></ProjectObject>
        </div>
      </header>
      <div className="wrap case-lead"><p className="serif" data-reveal="">{p.summary}</p><dl className="facts">{facts.filter(([, v]) => v).map(([k, v], n) => <div key={k} data-reveal="" style={{ "--i": n } as React.CSSProperties}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      {slug === "rooted-journeys" ? (
        <section className="night block-night" aria-labelledby="flow"><div className="wrap"><h2 id="flow" className="mid">{p.flow!.title}</h2><WorkflowDemo /></div></section>
      ) : p.flow && <div className="case-flow"><div className="wrap"><Flow {...p.flow} /></div></div>}
      {p.image && <figure className="wrap shot" data-reveal="mask" data-view=""><Image src={p.image.src} alt={p.image.alt} width={655} height={347} sizes="(max-width: 700px) 100vw, 655px" /><figcaption>{p.image.caption}</figcaption></figure>}
      <CaseBody body={p.body} />
      <div className="wrap case-end">
        <section aria-labelledby="tools"><h2 id="tools">Tools and systems used</h2><ul className="tools">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul></section>
        {p.lesson && <section aria-labelledby="lesson"><h2 id="lesson">Professional takeaway</h2><p className="serif">{p.lesson}</p></section>}
      </div>
      <nav className="next" aria-label="More projects" style={themeVars(next.slug)}>
        <Link href={`/projects/${next.slug}`} data-cursor="Open case study"><span className="wrap"><span><span>Next project</span><strong>{next.title}</strong></span><ViewTransition name={`cover-${next.slug}`}><span className="next-art"><Cover slug={next.slug} /></span></ViewTransition></span></Link>
        <p className="wrap"><Link href={`/projects/${prev.slug}`}>Previous project: {prev.title}</Link></p>
      </nav>
      <ContactBand />
    </article>
  );
}
