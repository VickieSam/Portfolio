"use client";
import { useEffect, useRef, useState } from "react";
import type { Handle } from "@/lib/scenes/stage";

const load = { threads: () => import("@/lib/scenes/threads"), story: () => import("@/lib/scenes/story"), models: () => import("@/lib/scenes/models"), flow: () => import("@/lib/scenes/flow") };
let able: boolean | undefined;
const canDraw = () => { if (able === undefined) { try { const g = document.createElement("canvas").getContext("webgl2"); able = !!g; g?.getExtension("WEBGL_lose_context")?.loseContext(); } catch { able = false; } } return able; };

/**
 * Holds one 3D scene. The 3D code is only fetched when the scene is about to be seen.
 * `children` is the flat version. It stays in place until the 3D is ready, and for good where 3D is not available.
 */
export function Scene({ name, state, className = "", wide = false, children }: { name: keyof typeof load; state: Record<string, string | number>; className?: string; wide?: boolean; children?: React.ReactNode }) {
  const host = useRef<HTMLDivElement>(null), handle = useRef<Handle>(null), latest = useRef(state), [ready, setReady] = useState(false);
  const key = JSON.stringify(state);
  useEffect(() => { latest.current = state; handle.current?.set(state); }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    let gone = false;
    if ((wide && innerWidth <= 900) || !canDraw()) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      Promise.all([load[name](), document.fonts?.ready]).then(([m]) => { if (gone || !host.current) return; handle.current = m.mount(host.current, latest.current); setReady(true); }).catch(() => {});
    }, { rootMargin: "350px" });
    io.observe(host.current!);
    return () => { gone = true; io.disconnect(); handle.current?.dispose(); handle.current = null; };
  }, [name, wide]);
  return <div className={`scene ${className}${ready ? " ready" : ""}`} aria-hidden="true"><div className="scene-flat">{children}</div><div ref={host} className="scene-host" /></div>;
}
