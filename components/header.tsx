"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";

const items = [...nav, { href: "/contact", label: "Contact" }];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null), list = useRef<HTMLElement>(null), bar = useRef<HTMLSpanElement>(null);
  const isOn = (href: string) => path === href || path.startsWith(href + "/");

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const outside = [document.getElementById("main"), document.querySelector("footer")];
    outside.forEach((el) => el?.toggleAttribute("inert", open));
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const wide = matchMedia("(min-width: 1081px)"), close = () => setOpen(false);
    addEventListener("keydown", key); wide.addEventListener("change", close);
    return () => { removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);

  // The gold marker slides under the link being pointed at, and rests under the current page.
  const point = (el?: Element | null) => {
    const to = (el ?? list.current?.querySelector("[aria-current]")) as HTMLElement | null;
    if (!bar.current) return;
    bar.current.style.opacity = to ? "1" : "0";
    if (to) { bar.current.style.width = `${to.offsetWidth}px`; bar.current.style.transform = `translateX(${to.offsetLeft}px)`; }
  };
  useEffect(() => { point(); document.fonts?.ready.then(() => point()); const watch = new ResizeObserver(() => point()); list.current?.querySelectorAll("a").forEach((a) => watch.observe(a)); if (list.current) watch.observe(list.current); return () => watch.disconnect(); }, [path]);

  return (
    <header className={`site-header${open ? " open" : ""}`}>
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="Victory Edikan, home">Victory Edikan</Link>
        <button ref={button} className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><span>{open ? "Close" : "Menu"}</span><i aria-hidden="true" /></button>
        <nav id="menu" ref={list} aria-label="Main" className={open ? "open" : ""} onPointerLeave={() => point()} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
          {items.map((n, i) => <Link key={n.href} href={n.href} style={{ "--i": i } as React.CSSProperties} aria-current={isOn(n.href) ? "page" : undefined} onPointerEnter={(e) => point(e.currentTarget)} onFocus={(e) => point(e.currentTarget)} onBlur={() => point()}>{n.label}</Link>)}
          <span ref={bar} className="nav-bar" aria-hidden="true" />
          <Link href={site.cv} className="nav-cv" style={{ "--i": 7 } as React.CSSProperties}>View CV</Link>
        </nav>
      </div>
    </header>
  );
}
