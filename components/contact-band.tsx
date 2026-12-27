import Link from "next/link";
import { site } from "@/content/site";
import { Rise } from "./type";

export function ContactBand() {
  return (
    <section className="contact-band night" aria-labelledby="connect">
      <div className="wrap">
        <Rise id="connect">Hiring for operations, executive support or project coordination?</Rise>
        <div className="band-foot">
          <p className="serif">I am open to fully remote roles with international teams, and comfortable coordinating across UK, European and US business hours.</p>
          <div className="actions"><Link href="/contact" className="button gold" data-magnetic="">Contact me</Link><Link href={site.cv} className="button line">View CV</Link></div>
        </div>
      </div>
    </section>
  );
}
