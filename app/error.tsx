"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="wrap page-head not-found"><h1>This page did not load</h1><p className="lead">Something failed while loading it. Try again, or go back to the homepage.</p><div className="actions"><button className="button" onClick={reset}>Try again</button><Link href="/" className="button quiet">Go to the homepage</Link></div></div>;
}
