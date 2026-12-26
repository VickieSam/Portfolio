import { ContactBand } from "@/components/contact-band";
import { PageHead } from "@/components/page-head";
import { Timeline, type Entry } from "@/components/timeline";
import { Rise } from "@/components/type";
import { education, roles, type Role } from "@/content/experience";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("Professional Experience", "Executive assistant, operations management and business support roles across travel, hospitality, care technology, entertainment and fashion.", "/experience");

const FIRST = 2022;
const now = new Date().toISOString().slice(0, 7);
const YEARS = Number(now.slice(0, 4)) - FIRST + 1;
const index = (d: string) => { const [y, m] = d.split("-").map(Number); return (y - FIRST) * 12 + m - 1; };
const pct = (n: number) => Math.round((n / (YEARS * 12)) * 1e4) / 100;
const label = (d: string) => new Date(`${d}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const entry = (r: Role): Entry => {
  const a = index(r.start), b = index(r.end ?? now) + 1;
  return { id: r.company.toLowerCase().replace(/\W+/g, "-"), company: r.company, title: r.title, dates: `${label(r.start)} to ${r.end ? label(r.end) : "present"}`, place: r.place, note: r.note, sector: r.sector?.toLowerCase(), summary: r.summary, points: r.points, project: r.project, left: pct(a), width: pct(b - a), now: !r.end };
};

export default function Experience() {
  const list = [...roles].sort((a, b) => (b.end ?? "9999").localeCompare(a.end ?? "9999"));
  return (
    <>
      <PageHead title="Professional experience" lead="Direct support to founders, CEOs and leadership teams across technology, hospitality, entertainment, fashion and service businesses." className="joined" />
      <Timeline entries={list.map(entry)} years={Array.from({ length: YEARS }, (_, i) => FIRST + i)} />
      <section className="wrap block split" id="education" aria-labelledby="edu"><Rise id="edu">Education</Rise><div><p className="role-dates">{education.years}</p><p className="serif">{education.degree}, {education.school}</p><p>{education.service}</p></div></section>
      <ContactBand />
    </>
  );
}
