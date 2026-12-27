import Link from "next/link";
import { ContactBand } from "@/components/contact-band";
import { PageHead } from "@/components/page-head";
import { Fill } from "@/components/type";
import { education } from "@/content/experience";
import { recommendations } from "@/content/recommendations";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("About", "Effiong Victory Edikan is an operations and executive support professional in Lagos who turns leadership priorities into organised, visible execution.", "/about");

const strengths = ["Executive judgement, discretion and confidentiality", "Organisation and priority management", "Proactive problem-solving and initiative", "Clear business communication", "Analytical and process-oriented thinking", "Attention to detail and documentation accuracy", "Adaptability in fast-paced environments", "Accountability and consistent follow-through", "Independent execution and cross-functional collaboration"];

export default function About() {
  return (
    <>
      <PageHead title="I turn business priorities into structured execution" />
      <section className="statement wrap" aria-label="Summary"><Fill>I am an operations and executive support professional with experience supporting CEOs, founders and leadership teams across technology, hospitality, entertainment, fashion and service-based businesses.</Fill></section>
      <div className="wrap about">
        <div className="prose">
          <p>I have worked mainly in lean and growing businesses. I manage executive priorities, coordinate meetings and business communications, prepare reports and proposals, maintain operational documentation, and track deliverables through to completion.</p>
          <h2 data-reveal="">How I support leaders</h2>
          <p>I focus on understanding leadership priorities, organising information, anticipating requirements and ensuring that tasks and deliverables receive consistent attention. That has included coordinating an 11-business-unit hospitality and leisure portfolio, helping manage a care-technology pipeline of 166 prospective customers, and finding a replacement caterer when a supplier cancelled 48 hours before an event.</p>
          <h2>What I believe about operations</h2>
          <p>Sustainable business growth is built on strong operational foundations. Effective execution requires clear processes, accountable teams, structured communication, customer awareness, and continuous improvement. My approach combines strategic thinking with practical execution to create systems that improve efficiency and strengthen collaboration.</p>
          <h2>Projects, PMO and automation</h2>
          <p>I combine that background with project administration and practical workflow automation. I designed, tested and published a <Link href="/projects/rooted-journeys">Zapier workflow for Rooted Journeys</Link>, and I built a detailed <Link href="/project-administration">project administration simulation</Link> to develop my PMO and project controls knowledge.</p>
          <h2>Health, safety and environment</h2>
          <p>My degree is in Public Health Science, and I am developing technical competence in health, safety and environment. My <Link href="/hse">HSE portfolio</Link> holds my training documents, from risk assessments to emergency plans, and my HSE and healthcare certificates.</p>
          <h2>Working remotely</h2>
          <p>I work effectively in remote and cross-functional environments, balancing independent execution with clear communication, accountability and timely escalation. I am comfortable coordinating across UK, European and US business hours, and have supported a US creative agency remotely on EST hours.</p>
        </div>
        <aside>
          <h2>Professional strengths</h2><ul className="ruled">{strengths.map((s) => <li key={s}>{s}</li>)}</ul>
          <h2>Education</h2><p>{education.degree}<br />{education.school}, {education.years}</p><p>{education.service}</p>
          <Link className="text-link" href="/experience">See my experience</Link>
        </aside>
      </div>
      <section id="recommendation" className="wrap block note" aria-labelledby="note">
        <h2 id="note">A note of appreciation</h2>
        {recommendations.map((r) => <figure key={r.name}><blockquote>{r.full.map((p, i) => <p key={i}>{i === 0 && "“"}{p}{i === r.full.length - 1 && "”"}</p>)}</blockquote><figcaption className="who"><strong>{r.name}</strong>{r.role}</figcaption></figure>)}
      </section>
      <ContactBand />
    </>
  );
}
