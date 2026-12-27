import { Color, DirectionalLight, HemisphereLight, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, WebGLRenderer, type BufferGeometry, type Material, type Object3D } from "three";

export type Handle = { set: (state: Record<string, unknown>) => void; dispose: () => void };
export type Pointer = { x: number; y: number; inside: boolean; down: boolean; dx: number; dy: number };
export type Kit = { scene: Scene; camera: PerspectiveCamera; canvas: HTMLCanvasElement; pointer: Pointer; calm: boolean; wake: (seconds?: number) => void; size: { w: number; h: number } };
type Actor = { frame: (dt: number, t: number) => void; resize?: (w: number, h: number) => void; set?: (state: Record<string, unknown>) => void };

export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);
export const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const rand = (i: number) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
/** Reads a colour from the scheme in globals.css. */
export const tone = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
export const paint = (color: string, rough = 0.6) => new MeshStandardMaterial({ color: new Color(color), roughness: rough });

/** Soft key light from the upper left, with real shadows. */
export function light(scene: Scene, reach = 5, shadows = true) {
  scene.add(new HemisphereLight("#ffffff", "#8a90a6", 2.1));
  const key = new DirectionalLight("#ffffff", 2.2);
  key.position.set(-3.5, 7, 6);
  if (shadows) { key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03; Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.5, far: 26 }); }
  scene.add(key);
}

export function free(root: Object3D) {
  root.traverse((o) => { const m = o as Mesh; if (!m.isMesh) return; (m.geometry as BufferGeometry).dispose(); ([] as Material[]).concat(m.material).forEach((x) => { (x as MeshStandardMaterial).map?.dispose(); x.dispose(); }); });
}

/**
 * Runs one 3D scene. It draws only while it is on screen and something is moving, then rests, so it does not drain a battery.
 */
export function run(host: HTMLElement, build: (kit: Kit) => Actor, { fov = 30, shadows = true, settle = 7 } = {}): Handle {
  const canvas = document.createElement("canvas"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 1.75));
  renderer.shadowMap.enabled = shadows;
  host.appendChild(canvas);
  const scene = new Scene(), camera = new PerspectiveCamera(fov, 1, 0.1, 6000), pointer: Pointer = { x: 0, y: 0, inside: false, down: false, dx: 0, dy: 0 }, size = { w: 1, h: 1 };
  let raf = 0, last = 0, t = 0, until = 0, seen = true;
  const draw = (dt: number) => { actor.frame(dt, t); pointer.dx = pointer.dy = 0; renderer.render(scene, camera); };
  const tick = (now: number) => { const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now; t += dt; draw(dt); raf = seen && now < until ? requestAnimationFrame(tick) : 0; };
  const wake = (seconds = settle) => {
    if (calm) { for (let i = 0; i < 60; i++) { actor.frame(0.05, t); } renderer.render(scene, camera); return; }
    until = Math.max(until, performance.now() + seconds * 1000);
    if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };
  const actor = build({ scene, camera, canvas, pointer, calm, wake, size });
  const fit = () => {
    if (!host.isConnected) return;
    const r = host.getBoundingClientRect(); if (!r.width || !r.height) return;
    size.w = host.clientWidth; size.h = host.clientHeight; renderer.setSize(size.w, size.h, false);
    camera.aspect = size.w / size.h; actor.resize?.(size.w, size.h); camera.updateProjectionMatrix(); draw(0); wake(1);
  };
  const place = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1; pointer.y = 1 - ((e.clientY - r.top) / r.height) * 2; };
  const move = (e: PointerEvent) => { place(e); pointer.inside = true; if (pointer.down) { pointer.dx += e.movementX; pointer.dy += e.movementY; } wake(3); };
  const leave = () => { pointer.inside = false; wake(2); }, down = (e: PointerEvent) => { place(e); pointer.down = true; }, up = () => { pointer.down = false; };
  const lost = (e: Event) => { e.preventDefault(); seen = false; };
  if (!calm) { host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave); }
  host.addEventListener("pointerdown", down); addEventListener("pointerup", up); addEventListener("pointercancel", up); canvas.addEventListener("webglcontextlost", lost);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }); io.observe(host);
  const ro = new ResizeObserver(fit); ro.observe(host); fit(); wake();
  return {
    set: (s) => { actor.set?.(s); wake(); },
    dispose: () => { cancelAnimationFrame(raf); seen = false; io.disconnect(); ro.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); host.removeEventListener("pointerdown", down); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); free(scene); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); },
  };
}
