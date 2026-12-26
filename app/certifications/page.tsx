import { CertList } from "@/components/cert-list";
import { ContactBand } from "@/components/contact-band";
import { PageHead } from "@/components/page-head";
import { certGroups } from "@/content/certifications";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("Certifications and Professional Development", "Course certificates, certifications, learning paths and digital badges in project management, PMO, business operations, automation and AI.", "/certifications");

export default function Certifications() {
  return (
    <>
      <PageHead title="Certifications and professional development" lead="Each entry is labelled with what it is: a certification, a professional certificate, a course certificate, a specialisation, a learning path, a digital badge or professional development." />
      <CertList groups={certGroups} />
      <ContactBand />
    </>
  );
}
