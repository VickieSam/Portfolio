import { ContactForm } from "@/components/contact-form";
import { EmailLink, LinkedInLink, PhoneLink } from "@/components/contact-links";
import { Rise } from "@/components/type";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("Contact", "Contact Effiong Victory Edikan about remote operations, executive support, project coordination and workflow roles.", "/contact");

export default function Contact() {
  return (
    <div className="night contact-night"><div className="wrap contact-page">
      <div>
        <Rise as="h1">Contact me</Rise>
        <p className="serif">Recruiters, hiring managers, founders and organisations are welcome to get in touch about a role, a project or a conversation.</p>
        <dl className="contact-list">
          {site.email && <div><dt>Email</dt><dd><EmailLink /></dd></div>}
          <div><dt>Phone</dt><dd><PhoneLink /></dd></div>
          <div><dt>LinkedIn</dt><dd><LinkedInLink>View my LinkedIn profile</LinkedInLink></dd></div>
          <div><dt>Location</dt><dd>{site.location}, available for remote work</dd></div>
        </dl>
        <a href={site.cv} download className="button line">Download CV</a>
      </div>
      <ContactForm />
    </div></div>
  );
}
