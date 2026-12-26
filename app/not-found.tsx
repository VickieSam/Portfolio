import Link from "next/link";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return <div className="wrap page-head not-found"><h1>This page does not exist</h1><p className="lead">The address may be mistyped, or the page may have moved.</p><div className="actions"><Link href="/" className="button">Go to the homepage</Link><Link href="/projects" className="button quiet">View my projects</Link></div></div>;
}
