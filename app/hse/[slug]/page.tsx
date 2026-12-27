import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseBody } from "@/components/case-body";
import { ContactBand } from "@/components/contact-band";
import { Flow } from "@/components/flow";
import { Checklist } from "@/components/hse-tools";
import { PageHead } from "@/components/page-head";
import { RiskMatrix } from "@/components/risk-matrix";
import { getHse, getRisks, pageMeta } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getHse().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params, d = getHse().find((x) => x.slug === slug);
  return d ? pageMeta(d.title, `HSE training exercise. ${d.summary}`, `/hse/${slug}`) : {};
}

const closure = (
  <figure className="closure"><div aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} className={i < 20 ? "closed" : ""} style={{ "--i": i } as React.CSSProperties} />)}</div>
    <figcaption><strong>83.3%</strong> 20 actions closed out of 24 raised. Four remain open.</figcaption></figure>
);

export default async function HseDocument({ params }: Props) {
  const { slug } = await params, all = getHse(), i = all.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const d = all[i], next = all[(i + 1) % all.length], prev = all[(i - 1 + all.length) % all.length];
  return (
    <article className="case hse-doc">
      <PageHead title={d.title} lead={d.summary} back={{ href: "/hse#documents", label: "HSE portfolio" }} />
      <p className="sim-notice"><span className="wrap"><strong>This is a training exercise.</strong> I prepared it to practise the method. The facility, people and figures are fictional.</span></p>
      <CaseBody body={d.body} parts={{
        flow: d.flow && <Flow steps={d.flow.map((name) => ({ name }))} />, closure,
        matrix: slug === "hira-oil-gas-facility" && <RiskMatrix risks={getRisks()} />,
        permit: d.permit && <Checklist items={d.permit} waiting="Work cannot start." ready="In a live system, work could now start under the authorised permit." />,
        closeout: d.closeout && <Checklist items={d.closeout} waiting="The permit stays open." ready="In a live system, the permit could now be filed as closed." />,
      }} />
      <nav className="wrap hse-next" aria-label="More HSE documents"><Link href={`/hse/${prev.slug}`}><span>Previous document</span><strong>{prev.title}</strong></Link><Link href={`/hse/${next.slug}`}><span>Next document</span><strong>{next.title}</strong></Link></nav>
      <ContactBand title="Hiring for an HSE or safety role?" text="I am open to site-based work, relocation to Port Harcourt, industrial facilities, oil and gas operations and EPC projects." />
    </article>
  );
}
