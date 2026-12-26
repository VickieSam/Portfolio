import Link from "next/link";
import { nav, site } from "@/content/site";
import { EmailLink, LinkedInLink, PhoneLink } from "./contact-links";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div><p className="footer-name">{site.name}</p><p>{site.location}. Open to international remote opportunities.</p></div>
        <nav aria-label="Footer">{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/contact">Contact</Link></nav>
        <address>{site.email && <EmailLink />}<PhoneLink /><LinkedInLink>LinkedIn</LinkedInLink></address>
      </div>
    </footer>
  );
}
