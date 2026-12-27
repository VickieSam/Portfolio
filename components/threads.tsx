"use client";
import { useEffect, useRef } from "react";

const N = 44, smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const seed = (i: number) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

/**
 * Loose threads on the left become ordered lines on the right. Four of them are gold and end at the four disciplines.
 * It settles after a few seconds and only moves again when the visitor points at it or scrolls.
 */
export function Threads({ active = -1, loose = false }: { active?: number; loose?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), chosen = useRef(active), wake = useRef(() => {});
  useEffect(() => { chosen.current = active; wake.current(); }, [active]);
  useEffect(() => {
    const css = getComputedStyle(document.documentElement), tone = (n: string) => css.getPropertyValue(n).trim();
    const cv = ref.current!, g = cv.getContext("2d")!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, last = 0, t = 4, energy = 1, born = calm ? 1 : 0, visible = true, px = -1, pull = 0;
    const glow = [0, 0, 0, 0];
    const strands = Array.from({ length: N }, (_, i) => ({ a: seed(i) * 6.28, b: seed(i + 90) * 6.28, f: 3 + seed(i + 40) * 6, k: 1.5 + seed(i + 60) * 3, gold: -1, y: (i + 0.5) / N }));
    [0, 1, 2, 3].forEach((k) => { const s = strands[Math.round((k + 0.5) / 4 * N)]; s.gold = k; s.y = (k + 0.5) / 4; });
    const order = [...strands].sort((a, b) => a.gold - b.gold);
    const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.75); w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
    const draw = () => {
      g.clearRect(0, 0, w, h);
      const scrolled = Math.min(1, scrollY / Math.max(1, innerHeight * 0.7)), edge = loose ? 1.2 : 0.62 - 0.42 * born - scrolled * 0.75, reach = w * Math.min(1, born * 1.15), dx = Math.max(7, w / 110);
      for (const s of order) {
        const on = s.gold >= 0 ? glow[s.gold] : 0;
        g.beginPath();
        for (let x = 0; ; x = Math.min(x + dx, reach)) {
          const u = x / w, near = px < 0 ? 0 : Math.exp(-((x - px) ** 2) / (w * 0.012 * w)) * pull;
          const m = Math.min(1, smooth(edge, edge + 0.5, u) + near), wild = 0.5 + 0.47 * Math.sin(s.a + u * s.f + t * 0.5) * Math.cos(s.b + u * s.k - t * 0.3);
          const y = (wild * (1 - m) + s.y * m) * h;
          if (x) g.lineTo(x, y); else g.moveTo(x, y);
          if (x >= reach) break;
        }
        g.globalAlpha = s.gold >= 0 ? 0.6 + 0.4 * on : 0.38; g.strokeStyle = tone(s.gold >= 0 ? "--accent" : "--night-soft");
        g.lineWidth = s.gold >= 0 ? 1.8 + on * 3.2 : 1;
        g.stroke();
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      t += dt * energy * 1.5; energy *= Math.exp(-dt / 2.4); born = Math.min(1, born + dt / 1.5); pull += ((px < 0 ? 0 : 1) - pull) * Math.min(1, dt * 7);
      let moving = false; glow.forEach((v, i) => { const to = chosen.current === i ? 1 : 0; glow[i] = v + (to - v) * Math.min(1, dt * 9); if (Math.abs(to - glow[i]) > 0.01) moving = true; });
      draw();
      raf = visible && (energy > 0.02 || born < 1 || moving || Math.abs((px < 0 ? 0 : 1) - pull) > 0.01) ? requestAnimationFrame(tick) : 0;
    };
    const go = (e = 0) => { energy = Math.min(1, energy + e); if (calm) { glow.forEach((_, i) => { glow[i] = chosen.current === i ? 1 : 0; }); draw(); } else if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    wake.current = () => go();
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; go(0.05); };
    const leave = () => { px = -1; go(); }, scroll = () => go(0.03), resize = () => { size(); draw(); go(); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) go(); });
    size(); draw(); go(); io.observe(cv);
    if (!calm) { cv.addEventListener("pointermove", move); cv.addEventListener("pointerleave", leave); addEventListener("scroll", scroll, { passive: true }); }
    const ro = new ResizeObserver(resize); ro.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener("scroll", scroll); };
  }, [loose]);
  return <canvas ref={ref} className="threads" aria-hidden="true" />;
}
