import Link from "next/link";
import { ContactBand } from "@/components/contact-band";
import { education, roles, type Role } from "@/content/experience";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("Professional Experience", "Executive assistant, operations management and business support roles across travel, hospitality, care technology, entertainment and fashion.", "/experience");

const FIRST = 2022;
const now = new Date().toISOString().slice(0, 7);
const YEARS = Number(now.slice(0, 4)) - FIRST + 1;
const index = (d: string) => { const [y, m] = d.split("-").map(Number); return (y - FIRST) * 12 + m - 1; };
const pct = (n: number) => `${(n / (YEARS * 12)) * 100}%`;
const label = (d: string) => new Date(`${d}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const dates = (r: Role) => `${label(r.start)} to ${r.end ? label(r.end) : "present"}`;
const slug = (s: string) => s.toLowerCase().replace(/\W+/g, "-");

export default function Experience() {
  const list = [...roles].sort((a, b) => (b.end ?? "9999").localeCompare(a.end ?? "9999"));
  return (
    <>
      <div className="wrap page-head"><h1>Professional experience</h1><p className="lead">Direct support to founders, CEOs and leadership teams across technology, hospitality, entertainment, fashion and service businesses.</p></div>
      <figure className="wrap gantt" aria-label="Timeline of roles. Some roles overlapped.">
        <div className="gantt-years" aria-hidden="true">{Array.from({ length: YEARS }, (_, i) => <span key={i}>{FIRST + i}</span>)}</div>
        <ul>{list.map((r) => { const a = index(r.start), b = index(r.end ?? now) + 1; return (
          <li key={r.company}><a href={`#${slug(r.company)}`}><span className="gantt-name">{r.company}</span><span className="gantt-track" aria-hidden="true" style={{ backgroundSize: `${100 / YEARS}% 100%` }}><i className={r.end ? "" : "now"} style={{ left: pct(a), width: pct(b - a) }} /></span><span className="sr">{dates(r)}</span></a></li>); })}</ul>
      </figure>
      <div className="wrap roles">{list.map((r) => (
        <section key={r.company} id={slug(r.company)}>
          <div className="role-meta"><p className="role-dates">{dates(r)}</p>{r.note && <p>{r.note}</p>}<p>{r.place}</p></div>
          <div><h2>{r.title}</h2><p className="subtitle">{r.company}{r.sector && `, ${r.sector.toLowerCase()}`}</p>{r.summary && <p>{r.summary}</p>}<ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>{r.project && <Link className="text-link" href={r.project.href}>{r.project.label}</Link>}</div>
        </section>))}
        <section id="education"><div className="role-meta"><p className="role-dates">{education.years}</p></div><div><h2>Education</h2><p className="subtitle">{education.degree}, {education.school}</p><p>{education.service}</p></div></section>
      </div>
      <ContactBand />
    </>
  );
}
