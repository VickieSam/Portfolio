import Link from "next/link";
import { ContactBand } from "@/components/contact-band";
import { CvViewer } from "@/components/cv-viewer";
import { Rise } from "@/components/type";
import { pageMeta } from "@/lib/content";

export const metadata = pageMeta("CV", "The CV of Effiong Victory Edikan: executive support, business operations, project coordination and workflow automation.", "/cv");

export default function Cv() {
  return (
    <>
      <div className="night cv-night">
        <header className="wrap cv-head"><Rise as="h1">My CV</Rise><p className="serif">Read it here, page by page. The same details are also written out under <Link href="/experience">experience</Link>, <Link href="/expertise">expertise</Link> and <Link href="/certifications">certifications</Link>.</p></header>
        <CvViewer />
      </div>
      <ContactBand />
    </>
  );
}
