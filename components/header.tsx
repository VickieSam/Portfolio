"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);
  const current = (href: string) => (path === href || path.startsWith(href + "/") ? "page" : undefined);
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="Victory Edikan, home">Victory Edikan</Link>
        <button ref={button} className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="menu" aria-label="Main" className={open ? "open" : ""} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
          {nav.map((n) => <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>)}
          <Link href="/contact" aria-current={current("/contact")}>Contact</Link>
          <a href={site.cv} download className="nav-cv">Download CV</a>
        </nav>
      </div>
    </header>
  );
}
