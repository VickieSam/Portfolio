import type { Metadata, Viewport } from "next";
import "@fontsource-variable/mona-sans/wdth.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

const description = "Business operations and executive support professional in Lagos, working with international teams on project administration, PMO support and workflow automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | Business Operations, Executive Support and Project Management`, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: site.name, description, url: "/", siteName: site.name, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#2b1640" };

export default function Layout({ children }: { children: React.ReactNode }) {
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: site.name, url: siteUrl, sameAs: [site.linkedin],
    jobTitle: "Executive Assistant to the CEO",
    address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Kwara State University" },
    knowsAbout: ["Business operations", "Executive support", "Project administration", "PMO support", "Workflow automation", "Process improvement", "Product operations"],
  };
  return (
    <html lang="en-GB" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
