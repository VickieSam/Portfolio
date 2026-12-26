import Link from "next/link";
import { Rise } from "./type";

export function PageHead({ title, lead, back, children, className = "" }: { title: string; lead?: string; back?: { href: string; label: string }; children?: React.ReactNode; className?: string }) {
  return (
    <div className={`page-head night ${className}`}><div className="wrap">
      {back && <p className="back"><Link href={back.href}>{back.label}</Link></p>}
      <Rise as="h1">{title}</Rise>
      <div className="head-foot">{lead && <p className="serif">{lead}</p>}{children}</div>
    </div></div>
  );
}
