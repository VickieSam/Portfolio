import Link from "next/link";
import { CertList } from "@/components/cert-list";
import { ContactBand } from "@/components/contact-band";
import { Flow } from "@/components/flow";
import { Library } from "@/components/hse-tools";
import { PageHead } from "@/components/page-head";
import { RiskMatrix } from "@/components/risk-matrix";
import { Rise } from "@/components/type";
import { certGroups } from "@/content/certifications";
import { brings, competencies, hseGroups, notion, openTo, placements, priorities, transfers, workflow } from "@/content/hse";
import { getHse, getRisks, pageMeta } from "@/lib/content";

export const metadata = pageMeta("HSE Portfolio", "Health, safety and environment training work by Effiong Victory Edikan: risk assessments, HAZID, HAZOP, inspections, investigations, emergency plans and certificates.", "/hse");

export default function Hse() {
  const docs = getHse().map(({ slug, title, group, summary }) => ({ slug, title, group, summary }));
  return (
    <div className="hse">
      <PageHead title="HSE portfolio" lead="I am a public health graduate developing a career in health, safety and environment. This is how I apply my training, academic background and operational experience to realistic HSE scenarios.">
        <ul className="jump"><li><a href="#documents">Training documents</a></li><li><a href="#competency">Competency</a></li><li><a href="#experience">Experience</a></li><li><a href="#hse">Certificates</a></li></ul></PageHead>
      <p className="sim-notice"><span className="wrap"><strong>Training work, clearly labelled.</strong> The documents here are professional training exercises. All facilities, personnel, incidents and figures in them are fictional. Real experience is listed separately.</span></p>
      <section className="wrap block" aria-labelledby="brings"><Rise id="brings">What I bring to an HSE team</Rise><dl className="pillars">{brings.map(([t, d], i) => <div key={t} data-reveal="" style={{ "--i": i % 2 } as React.CSSProperties}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
      <section className="night block-night" aria-labelledby="risk"><div className="wrap"><div className="section-head"><Rise id="risk">What controls do to a risk</Rise><p>Ten activities from my oil and gas risk assessment. Choose one, then apply its controls.</p></div><RiskMatrix risks={getRisks()} /></div></section>
      <section className="wrap block" id="documents" aria-labelledby="docs"><div className="section-head"><Rise id="docs">Training documents</Rise><p>Seventeen documents I prepared to practise the tools an HSE team uses.</p></div><Library docs={docs} groups={hseGroups} /></section>
      <section className="wrap block" aria-labelledby="way"><Rise id="way">My HSE workflow</Rise><p className="serif hse-principle">Identify the hazard early, assess the risk accurately, implement appropriate controls, verify effectiveness, document the outcome and learn from deviations.</p><Flow steps={workflow} /></section>
      <section className="wrap block prose" id="competency" aria-labelledby="comp"><Rise id="comp">HSE competency</Rise>
        <table aria-label="HSE competency matrix"><thead><tr><th scope="col">Competency</th><th scope="col">Current level</th><th scope="col">Evidence</th></tr></thead><tbody>{competencies.map(([c, l, e, slug]) => <tr key={c}><th scope="row">{c}</th><td data-label="Current level">{l}</td><td data-label="Evidence">{slug ? <Link href={`/hse/${slug}`}>{e}</Link> : e}</td></tr>)}</tbody></table></section>
      <section className="wrap block split" id="experience" aria-labelledby="exp"><div><Rise id="exp" className="mid">What carries over from operations</Rise><p>At <Link href="/projects/leisure-sports-park">Leisure Sports Park</Link> I conducted operational checks, documented observations, and followed issues through to close-out across 11 business units.</p><p>I do not present that role as industrial HSE employment. It shows that I can build systems, identify problems, document them and drive actions to closure.</p></div>
        <ul className="transfers">{transfers.map(([a, b]) => <li key={a} data-reveal=""><span>{a}</span><strong><span className="sr">corresponds to </span>{b}</strong></li>)}</ul></section>
      <section className="wrap block" aria-labelledby="found"><Rise id="found">Public and occupational health foundation</Rise>
        <div className="disclosures">{placements.map((p, i) => <details key={p.place} open={i === 0}><summary>{p.place}</summary><p><strong>{p.role}</strong></p><ul className="columns">{p.points.map((x) => <li key={x}>{x}</li>)}</ul></details>)}</div></section>
      <section className="block" aria-label="HSE and healthcare certificates"><CertList filters={false} groups={certGroups.filter((g) => g.id === "hse" || g.id === "health")} /></section>
      <section className="wrap block split" aria-labelledby="next"><div><Rise id="next" className="mid">Where I am heading</Rise><p>I am still developing direct industrial field experience, and I want to build it under experienced HSE and operational professionals.</p><h3>Open to</h3><ul>{openTo.map((x) => <li key={x}>{x}</li>)}</ul><p><a className="text-link" href={notion} target="_blank" rel="noopener noreferrer">View the full HSE portfolio on Notion<span className="sr"> (opens in a new tab)</span></a></p></div>
        <div><h3>What I am strengthening now</h3><ul className="ruled two">{priorities.map((x) => <li key={x}>{x}</li>)}</ul></div></section>
      <ContactBand title="Hiring for an HSE or safety role?" text="I am open to site-based work, relocation to Port Harcourt, industrial facilities, oil and gas operations and EPC projects." />
    </div>
  );
}
