import Link from "next/link";
import { Threads } from "@/components/threads";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return <div className="night lost"><Threads loose /><div className="wrap"><h1>This page does not exist</h1><p className="serif">The address may be mistyped, or the page may have moved.</p><div className="actions"><Link href="/" className="button gold">Go to the homepage</Link><Link href="/projects" className="button line">View my projects</Link></div></div></div>;
}
