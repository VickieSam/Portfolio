import Link from "next/link";
import { site } from "@/content/site";

export function ContactBand() {
  return (
    <section className="contact-band" aria-labelledby="connect">
      <div className="wrap">
        <h2 id="connect">Hiring for operations, executive support or project coordination?</h2>
        <p>I am open to fully remote roles with international teams, and comfortable coordinating across UK, European and US business hours.</p>
        <div className="actions"><Link href="/contact" className="button light">Contact me</Link><a href={site.cv} download className="button outline">Download CV</a></div>
      </div>
    </section>
  );
}
