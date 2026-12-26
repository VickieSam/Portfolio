import { site } from "@/content/site";

export const EmailLink = () => <a href={`mailto:${site.email}`}>{site.email}</a>;
export const PhoneLink = () => <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>;
export const LinkedInLink = ({ children }: { children: React.ReactNode }) => (
  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">{children}<span className="sr"> (opens in a new tab)</span></a>
);
