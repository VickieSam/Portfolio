import Image from "next/image";
import { ContactBand } from "@/components/contact-band";
import { certGroups, type Cert } from "@/content/certifications";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("Certifications and Professional Development", "Course certificates, certifications, learning paths and digital badges in project management, PMO, business operations, automation and AI.", "/certifications");

function Entry({ c }: { c: Cert }) {
  const main = <><strong>{c.name}</strong><span>{[c.issuer, c.date].filter(Boolean).join(", ")}</span><em>{c.kind}</em></>;
  if (!c.image) return <li><div className="cert">{main}</div></li>;
  const tall = c.image.includes("stellarstaff");
  return (
    <li><details><summary className="cert">{main}</summary><div className="cert-more">
      <Image src={c.image} alt={`${c.name} certificate awarded to Victory Effiong`} width={tall ? 722 : 818} height={tall ? 906 : 631} sizes="(max-width: 700px) 100vw, 480px" />
      {c.verify && <a className="text-link" href={c.verify} target="_blank" rel="noopener noreferrer">Verify on Coursera<span className="sr"> (opens in a new tab)</span></a>}
    </div></details></li>
  );
}

export default function Certifications() {
  return (
    <>
      <div className="wrap page-head"><h1>Certifications and professional development</h1><p className="lead">Each entry is labelled with what it is: a certification, a professional certificate, a course certificate, a specialisation, a learning path, a digital badge or professional development.</p></div>
      <div className="wrap certs">{certGroups.map((g) => <section key={g.title}><h2>{g.title}</h2><ul>{g.items.map((c) => <Entry key={c.name} c={c} />)}</ul></section>)}</div>
      <ContactBand />
    </>
  );
}
