"use client";
import { useEffect, useRef } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** One small motion layer for the whole site: reveals, counters, scroll-linked text, magnetic buttons, cursor label, progress ring. */
export function Motion() {
  const top = useRef<HTMLButtonElement>(null), tip = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const main = document.getElementById("main")!;
    const sel = "[data-reveal],[data-rise],[data-count]";
    const count = (el: HTMLElement) => {
      const full = el.textContent!, end = parseFloat(full), unit = full.replace(/^[\d.]+/, "");
      if (calm || !end) return;
      const t0 = performance.now();
      const step = (t: number) => { const k = clamp((t - t0) / 1100); el.textContent = k < 1 ? Math.round(end * (1 - (1 - k) ** 3)) + unit : full; if (k < 1 && el.isConnected) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      show(e.target as HTMLElement);
    }), { rootMargin: "0px 0px -8% 0px" });
    const seen = new WeakSet<Element>();
    const scan = () => main.querySelectorAll(sel).forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    const show = (el: HTMLElement) => { io.unobserve(el); el.classList.add("in"); if (el.hasAttribute("data-count")) count(el); };
    let frame = 0;
    const update = () => {
      frame = 0;
      // The observer says nothing about blocks skipped by a fast jump, so show anything that is already above the screen.
      main.querySelectorAll<HTMLElement>(sel).forEach((el) => { if (!el.classList.contains("in") && el.getBoundingClientRect().bottom < 0) show(el); });
      const y = scrollY, h = innerHeight, max = document.documentElement.scrollHeight - h;
      if (top.current) { top.current.style.setProperty("--p", String(max > 0 ? clamp(y / max) : 0)); top.current.classList.toggle("on", y > h * 0.9); top.current.tabIndex = y > h * 0.9 ? 0 : -1; }
      document.querySelectorAll<HTMLElement>("[data-fill]").forEach((p) => {
        const b = p.getBoundingClientRect(), k = calm ? 1 : clamp((h * 0.82 - b.top) / (b.height + h * 0.32)), on = Math.ceil(k * p.children.length);
        for (let i = 0; i < p.children.length; i++) p.children[i].classList.toggle("lit", i < on);
      });
      document.querySelectorAll<HTMLElement>("[data-lay]").forEach((s) => { const b = s.getBoundingClientRect(); s.style.setProperty("--lay", calm ? "0" : (1 - clamp((h - b.top) / (h * 0.62))).toFixed(3)); });
      document.querySelectorAll<HTMLElement>("[data-spine]").forEach((s) => { const b = s.getBoundingClientRect(); s.style.setProperty("--p", String(clamp((h * 0.55 - b.top) / b.height))); });
      const marks = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
      if (marks.length) { const here = marks.filter((m) => m.getBoundingClientRect().top < h * 0.4).pop() ?? marks[0]; document.querySelectorAll<HTMLAnchorElement>("[data-toc] a").forEach((a) => { if (a.hash === `#${here.id}`) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); }
    };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    const mo = new MutationObserver(() => { scan(); ask(); });
    scan(); update(); mo.observe(main, { childList: true, subtree: true });
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);

    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches && !calm;
    let pulled: HTMLElement | null = null, tilted: HTMLElement | null = null;
    const flat = (el: HTMLElement | null) => { el?.style.setProperty("--rx", "0"); el?.style.setProperty("--ry", "0"); };
    const move = (e: PointerEvent) => {
      const t = e.target as Element, mag = t.closest?.<HTMLElement>("[data-magnetic]") ?? null, label = t.closest?.<HTMLElement>("[data-cursor]")?.dataset.cursor;
      if (pulled && pulled !== mag) pulled.style.translate = "";
      if (mag) { const b = mag.getBoundingClientRect(); mag.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.16}px ${(e.clientY - b.top - b.height / 2) * 0.28}px`; }
      pulled = mag;
      const card = t.closest?.<HTMLElement>("[data-tilt]") ?? null;
      if (tilted !== card) flat(tilted);
      if (card) { const b = card.getBoundingClientRect(), k = Number(card.dataset.tilt), x = clamp((e.clientX - b.left) / b.width), y = clamp((e.clientY - b.top) / b.height); card.style.setProperty("--ry", ((x - 0.5) * 2 * k).toFixed(2)); card.style.setProperty("--rx", ((0.5 - y) * 2 * k).toFixed(2)); card.style.setProperty("--sx", `${x * 100}%`); card.style.setProperty("--sy", `${y * 100}%`); }
      tilted = card;
      if (tip.current) { tip.current.classList.toggle("on", !!label); if (label) { tip.current.textContent = label; tip.current.style.transform = `translate(${e.clientX + 18}px,${e.clientY + 18}px)`; } }
    };
    // Certificates, work samples and the CV are for viewing here
    const keep = (e: Event) => { if ((e.target as Element).closest?.("[data-view]")) e.preventDefault(); };
    document.addEventListener("contextmenu", keep); document.addEventListener("dragstart", keep);
    const hide = () => tip.current?.classList.remove("on");
    if (fine) { document.addEventListener("pointermove", move, { passive: true }); document.addEventListener("click", hide); addEventListener("scroll", hide, { passive: true }); }
    return () => { document.removeEventListener("contextmenu", keep); document.removeEventListener("dragstart", keep); io.disconnect(); mo.disconnect(); cancelAnimationFrame(frame); removeEventListener("scroll", ask); removeEventListener("resize", ask); document.removeEventListener("pointermove", move); document.removeEventListener("click", hide); removeEventListener("scroll", hide); };
  }, []);
  return (
    <>
      <button ref={top} className="to-top" tabIndex={-1} aria-label="Back to top" onClick={() => { scrollTo({ top: 0 }); document.getElementById("main")?.focus({ preventScroll: true }); }}>
        <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" /><circle className="ring" cx="24" cy="24" r="21" pathLength="1" /><path d="M17 26l7-7 7 7" /></svg>
      </button>
      <span ref={tip} className="cursor-tip" aria-hidden="true" />
    </>
  );
}
