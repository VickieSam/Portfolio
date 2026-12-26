import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseBody } from "@/components/case-body";
import { ContactBand } from "@/components/contact-band";
import { Flow } from "@/components/flow";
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
  const p = all[i], next = all[(i + 1) % all.length];
  const facts: [string, string | undefined][] = [["Organisation", p.organisation], ["Project type", p.type], ["Timeline", p.timeline], ["My role", p.role], ["Reporting line", p.reporting], ["Delivery partner", p.partner], ["Areas of work", areas.filter((a) => p.areas.includes(a.id)).map((a) => a.label).join(", ")]];
  return (
    <article>
      <div className="wrap page-head"><p className="back"><Link href="/projects">All projects</Link></p><h1>{p.title}</h1><p className="subtitle">{p.subtitle}</p><p className="lead">{p.summary}</p></div>
      <div className="wrap"><dl className="facts">{facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      {p.flow && <div className="wrap"><Flow {...p.flow} /></div>}
      {p.image && <figure className="wrap shot"><Image src={p.image.src} alt={p.image.alt} width={655} height={347} sizes="(max-width: 700px) 100vw, 655px" /><figcaption>{p.image.caption}</figcaption></figure>}
      <CaseBody body={p.body} />
      <div className="wrap case-end">
        <section aria-labelledby="tools"><h2 id="tools">Tools and systems used</h2><ul className="tools">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul></section>
        {p.lesson && <section aria-labelledby="lesson"><h2 id="lesson">Professional takeaway</h2><p className="lesson">{p.lesson}</p></section>}
      </div>
      <nav className="wrap next" aria-label="Next project"><Link href={`/projects/${next.slug}`}><span>Next project</span><strong>{next.title}</strong></Link></nav>
      <ContactBand />
    </article>
  );
}
