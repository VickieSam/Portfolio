import { CapsuleGeometry, CatmullRomCurve3, Color, CylinderGeometry, DoubleSide, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SphereGeometry, TorusGeometry, TubeGeometry, Vector3, type BufferGeometry, type Object3D } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { themeOf } from "@/content/covers";
import { ease, free, light, mix, paint, run, smooth, tone, type Handle } from "./stage";

/** Part `n` lights up when its label is chosen. `lift` is where it moves while lit. */
type Part = { o: Object3D; n: number; home: Vector3; lift: Vector3; skins: { m: MeshStandardMaterial; c: Color }[]; k: number };
type Model = { group: Group; parts: Part[]; frame?: (t: number, born: number) => void; tilt: [number, number]; far: number; wide?: boolean };
type Hue = { bg: string; ink: string; mark: string };

const range = (k: number) => Array.from({ length: k }, (_, i) => i);
const block = (x: number, y: number, z: number, r = 0.05) => new RoundedBoxGeometry(x, y, z, 3, Math.min(r, x / 2.01, y / 2.01, z / 2.01));

function kit(h: Hue) {
  const group = new Group(), parts: Part[] = [];
  const solid = (g: BufferGeometry, color: string, rough?: number) => { const m = new Mesh(g, paint(color, rough)); m.castShadow = m.receiveShadow = true; return m; };
  const add = (o: Object3D, n = -1, lift = new Vector3()) => {
    group.add(o); const skins: Part["skins"] = [];
    o.traverse((x) => { const m = x as Mesh; if (m.isMesh) { const s = m.material as MeshStandardMaterial; skins.push({ m: s, c: s.color.clone() }); } });
    parts.push({ o, n, home: o.position.clone(), lift, skins, k: 0 }); return o;
  };
  return { group, parts, solid, add, h };
}

const make: Record<string, (h: Hue) => Model> = {
  // Five runways, one for each workstream, meeting at one event
  "future-face-global-2024": (h) => {
    const { group, parts, solid, add } = kit(h), walkers: Object3D[] = [];
    add(solid(new CylinderGeometry(0.95, 0.95, 0.3, 64), h.ink)).position.set(0, 0, -1.7); parts[0].home.set(0, 0, -1.7);
    const orb = solid(new SphereGeometry(0.52, 48, 32), h.mark, 0.35); orb.position.set(0, 0.85, -1.7); add(orb);
    range(5).forEach((i) => {
      const arm = new Group(), color = i % 2 ? h.mark : h.ink; arm.position.set(0, 0, -1.7); arm.rotation.y = (i - 2) * 0.36;
      const deck = solid(block(0.62, 0.16, 3.7), color); deck.position.z = 2.75; arm.add(deck);
      const who = new Group(), body = solid(new CapsuleGeometry(0.13, 0.42, 8, 20), i % 2 ? h.ink : h.mark), head = solid(new SphereGeometry(0.115, 24, 16), i % 2 ? h.ink : h.mark); body.position.y = 0.42; head.position.y = 0.88; who.add(body, head); arm.add(who); walkers.push(who);
      add(arm, i, new Vector3(0, 0.42, 0));
    });
    return { group, parts, tilt: [0.66, 0], far: 12, wide: true, frame: (t) => walkers.forEach((w, i) => { w.position.set(0, 0.08 + Math.abs(Math.sin(t * 3 + i)) * 0.025, 2.75 + Math.sin(t * 0.42 + i * 1.3) * 1.5); }) };
  },
  // A pleated curtain in three widths: fittings, rehearsals, show day
  "lanre-da-silva-ajayi-ss25": (h) => {
    const { group, parts, solid, add } = kit(h), colors = [h.mark, "#c4618c", h.ink];
    const rail = solid(new CylinderGeometry(0.06, 0.06, 5.5, 20), h.ink, 0.3); rail.rotation.z = Math.PI / 2; rail.position.y = 2.15; add(rail);
    const cloth = range(3).map((i) => { const m = solid(new PlaneGeometry(1.7, 4, 70, 16), colors[i], 0.75); (m.material as MeshStandardMaterial).side = DoubleSide; m.position.set((i - 1) * 1.76, 0.1, 0); add(m, i, new Vector3(0, 0, 0.75)); return m; });
    const wave = (t: number) => cloth.forEach((m, i) => {
      const a = m.geometry.attributes.position;
      for (let j = 0; j < a.count; j++) { const x = a.getX(j), y = a.getY(j), low = (2 - y) / 4; a.setZ(j, Math.sin(x * 14.8 + low * 0.7 + Math.sin(t * 0.8 + i) * 0.25) * (0.1 + low * 0.17) + Math.sin(t * 0.9 + x * 1.4 + i * 1.8) * 0.17 * low); }
      a.needsUpdate = true; m.geometry.computeVertexNormals();
    });
    return { group, parts, tilt: [0.05, -0.38], far: 12.4, frame: wave };
  },
  // Twenty-five rings, one for each year
  "tiffany-amber-at-25": (h) => {
    const { group, parts, solid, add } = kit(h);
    const rings = range(25).map((i) => { const five = i % 5 === 4, m = solid(new TorusGeometry(2.35 - i * 0.088, five ? 0.055 : 0.028, 12, 96), five ? h.ink : h.mark, 0.35); add(m, five ? 1 : 0); return m; });
    return { group, parts, tilt: [0.1, -0.5], far: 12.6, frame: (t, b) => rings.forEach((m, i) => { m.position.z = (i - 12) * 0.17 * b + Math.sin(t * 0.9 - i * 0.28) * 0.11; m.rotation.set(Math.sin(t * 0.5 - i * 0.16) * 0.09, Math.cos(t * 0.42 - i * 0.16) * 0.09, 0); }) };
  },
  // Four arcs holding one launch
  "carenestpro-connect": (h) => {
    const { group, parts, solid, add } = kit(h), arcs = range(4).map((i) => { const m = solid(new TorusGeometry(2.25 - i * 0.47, 0.17, 24, 96, Math.PI), i % 2 ? h.ink : h.mark, 0.45); m.rotation.z = Math.PI; const g = new Group(); g.add(m, ...[-1, 1].map((s) => { const c = solid(new SphereGeometry(0.17, 24, 16), i % 2 ? h.ink : h.mark, 0.45); c.position.x = s * (2.25 - i * 0.47); return c; })); g.position.y = 0.75; add(g, i, new Vector3(0, 0, 0.55)); return g; });
    const orb = solid(new SphereGeometry(0.52, 48, 32), tone("accent"), 0.3); orb.position.y = 0.95; add(orb);
    return { group, parts, tilt: [0.18, -0.35], far: 10.6, frame: (t) => { arcs.forEach((a, i) => { a.rotation.y = Math.sin(t * 0.5 + i * 0.6) * 0.34; }); orb.position.y = 0.95 + Math.sin(t * 1.1) * 0.13; parts[4].home.y = orb.position.y; } };
  },
  // Eleven business units on one shared base
  "leisure-sports-park": (h) => {
    const { group, parts, solid, add } = kit(h), s = 1 / 165;
    const base = solid(block(4.95, 0.2, 4.95, 0.09), h.mark); base.position.y = -0.42; add(base, 1, new Vector3(0, 0.16, 0));
    const units = [[40, 40, 340, 220], [400, 40, 170, 340], [590, 40, 170, 160], [590, 220, 170, 160], [40, 280, 160, 240], [220, 280, 160, 100], [220, 400, 350, 120], [590, 400, 170, 360], [40, 540, 250, 220], [310, 540, 120, 220], [450, 540, 120, 220]].map(([x, y, w, d], i) => {
      const g = new Group(), tone = [h.ink, "#fbfde9", "#7ba23b"][i % 3], b = solid(block(w * s, 0.42, d * s, 0.06), tone); g.add(b); g.position.set((x + w / 2 - 400) * s, 0, (y + d / 2 - 400) * s);
      if (i === 0) { const l = (a: number, c: number) => { const m = solid(block(a, 0.02, c, 0.01), "#cbdf6a"); m.position.y = 0.215; g.add(m); }; l(0.03, d * s * 0.9); l(w * s * 0.92, 0.03); const ring = solid(new TorusGeometry(0.27, 0.016, 10, 48), "#cbdf6a"); ring.rotation.x = Math.PI / 2; ring.position.y = 0.215; g.add(ring); }
      add(g, 0, new Vector3(0, 0.45, 0)); return g;
    });
    return { group, parts, tilt: [0.76, 0.62], far: 14.6, frame: (_t, b) => units.forEach((u, i) => { const f = smooth(i * 0.05, i * 0.05 + 0.5, b); parts[i + 1].home.y = (1 - f) * (2.4 + i * 0.12); }) };
  },
  // A table with six covered plates, one for each supplier market
  "maison-prive": (h) => {
    const { group, parts, solid, add } = kit(h);
    const top = solid(new CylinderGeometry(2.55, 2.55, 0.14, 96), "#7a2339", 0.5); top.position.y = -0.12; add(top);
    const mid = solid(new CylinderGeometry(0.72, 0.72, 0.12, 64), h.mark, 0.35); add(mid); const flower = solid(new SphereGeometry(0.3, 32, 24), h.mark, 0.35); flower.position.y = 0.3; add(flower);
    range(6).forEach((i) => {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 2, x = Math.cos(a) * 1.78, z = Math.sin(a) * 1.78, plate = solid(new CylinderGeometry(0.56, 0.46, 0.07, 64), h.ink, 0.35); plate.position.set(x, 0, z); add(plate, i);
      const gem = solid(new SphereGeometry(0.2, 32, 20), tone("accent"), 0.3); gem.scale.y = 0.7; gem.position.set(x, 0.16, z); add(gem, i);
      const lid = new Group(), dome = solid(new SphereGeometry(0.42, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), h.mark, 0.22), knob = solid(new SphereGeometry(0.07, 20, 14), h.ink, 0.3); (dome.material as MeshStandardMaterial).side = DoubleSide; knob.position.y = 0.47; lid.add(dome, knob); lid.position.set(x, 0.05, z); add(lid, i, new Vector3(0, 0.95, 0));
    });
    return { group, parts, tilt: [0.72, 0.3], far: 10.6 };
  },
  // A waveform in three parts, one for each month
  "mvg-entertainment": (h) => {
    const { group, parts, solid, add } = kit(h), bars: { m: Mesh; h: number }[] = [];
    range(3).forEach((p) => {
      const g = new Group();
      range(12).forEach((k) => { const a = (p * 12.9 + k - 18.4) * 0.092, len = (60 + Math.abs(Math.sin((k + 1) * 0.52 + p * 1.7)) * (p === 1 ? 560 : 360) * (1 - Math.abs(k - 5.5) / 14)) / 165, m = solid(new CapsuleGeometry(0.075, 1, 8, 16), p === 1 ? h.mark : h.ink, 0.35); m.position.set(Math.sin(a) * 2.75, 0, Math.cos(a) * 2.75 - 2.2); g.add(m); bars.push({ m, h: len }); });
      add(g, p, new Vector3([-0.25, 0, 0.25][p], 0, 0.45));
    });
    return { group, parts, tilt: [0.2, -0.2], far: 10.8, frame: (t, b) => bars.forEach(({ m, h: len }, i) => { m.scale.y = Math.max(0.15, len * b * (0.78 + 0.26 * Math.sin(t * 2.1 + i * 0.75) * Math.sin(t * 0.9 + i * 0.2))); }) };
  },
  // Five sheets, from research to revision
  "beth-model-management": (h) => {
    const { group, parts, solid, add } = kit(h);
    range(5).forEach((i) => {
      const g = new Group(), last = i === 4, page = solid(block(2.5, 3.2, 0.06, 0.03), last ? h.ink : i % 2 ? h.mark : "#fbf7f2"); g.add(page);
      range(last ? 6 : 5 - (i % 2)).forEach((l) => { const w = l ? 1.9 - ((l * 7 + i * 3) % 4) * 0.22 : 1.15, r = solid(block(w, l ? 0.055 : 0.17, 0.02, 0.01), last || i % 2 ? "#fbf7f2" : h.ink); r.position.set(-0.95 + w / 2, 1.15 - l * 0.4, 0.04); r.castShadow = false; g.add(r); });
      g.position.set((i - 2) * 0.62, (2 - i) * 0.16, (i - 2) * 0.55); add(g, i, new Vector3(0, 0.75, 0));
    });
    return { group, parts, tilt: [0.14, 0.5], far: 12.2 };
  },
  // Nine stops for nine fields, then two people notified
  "rooted-journeys": (h) => {
    const { group, parts, solid, add } = kit(h), path = new CatmullRomCurve3(range(9).map((i) => new Vector3(-2.75 + i * 0.56, Math.sin(i * 0.82) * 0.72, Math.cos(i * 0.82) * 0.3)));
    const road = solid(new TubeGeometry(path, 160, 0.05, 12), h.mark, 0.4); add(road);
    range(9).forEach((i) => { const m = solid(new SphereGeometry(0.21, 32, 24), i ? "#fbfdff" : h.mark, 0.35); m.position.copy(path.getPoint(i / 8)); add(m, 0, new Vector3(0, 0.22, 0)); });
    const end = path.getPoint(1);
    [-1, 1].forEach((s) => { const to = new Vector3(2.9, end.y + s * 0.85, end.z), link = solid(new TubeGeometry(new CatmullRomCurve3([end, new Vector3(2.25, end.y + s * 0.3, end.z), to]), 24, 0.035, 10), h.ink); add(link); const mail = new Group(), body = solid(block(0.78, 0.52, 0.1, 0.04), h.ink), flap = solid(new CylinderGeometry(0.3, 0.3, 0.03, 3), h.mark); flap.rotation.set(Math.PI / 2, 0, 0); flap.scale.set(1.15, 1, 0.62); flap.position.set(0, 0.09, 0.055); flap.rotation.y = Math.PI; mail.add(body, flap); mail.position.copy(to); add(mail, 1, new Vector3(0.18, 0, 0.35)); });
    const ball = solid(new SphereGeometry(0.13, 24, 18), tone("accent"), 0.3); add(ball);
    return { group, parts, tilt: [0.2, -0.08], far: 11, wide: true, frame: (t) => { const p = path.getPoint((t * 0.16) % 1); parts[parts.length - 1].home.set(p.x, p.y + 0.36, p.z); } };
  },
};

/** One project object. It can be turned by dragging, leans toward the pointer, and lifts the part whose label is chosen. */
export function mount(host: HTMLElement, first: Record<string, unknown>): Handle {
  let slug = String(first.slug), part = Number(first.part ?? -1);
  return run(host, ({ scene, camera, pointer, size }) => {
    light(scene, 4.2);
    const pivot = new Group(); scene.add(pivot);
    let model: Model, shown = "", born = 0, spin = 0, turn = 0, lean = 0, bg = new Color();
    const load = () => { if (model) { pivot.remove(model.group); free(model.group); } const th = themeOf(slug); model = make[slug]({ bg: th.bg, ink: th.ink, mark: th.mark }); bg = new Color(th.bg); pivot.add(model.group); shown = slug; born = 0; spin = -0.7; turn = lean = 0; frameIt(size.w, size.h); };
    const frameIt = (w: number, h: number) => { camera.position.set(0, 0, model.far * Math.max(1, (model.wide ? 1.36 : 1.04) / (w / h))); camera.lookAt(0, 0, 0); };
    load();
    const grey = new Color();
    return {
      set: (s) => { slug = String(s.slug); part = Number(s.part ?? -1); if (slug !== shown) load(); },
      resize: (w, h) => frameIt(w, h),
      frame: (dt, t) => {
        born = Math.min(1, born + dt / 1.3); const b = 1 - (1 - born) ** 3;
        if (pointer.down) { spin += pointer.dx * 0.011; lean = Math.max(-0.5, Math.min(0.6, lean + pointer.dy * 0.006)); }
        else { spin = mix(spin, 0, ease(1.7, dt)); lean = mix(lean, 0, ease(1.1, dt)); }
        turn = mix(turn, pointer.inside && !pointer.down ? pointer.x * 0.42 : Math.sin(t * 0.35) * 0.16, ease(2.6, dt));
        pivot.rotation.set(model.tilt[0] + lean - (pointer.inside ? pointer.y * 0.16 : 0), model.tilt[1] + turn + spin, 0);
        pivot.scale.setScalar(mix(0.78, 1, b));
        model.frame?.(t, b);
        for (const p of model.parts) {
          const on = part >= 0 && p.n === part; p.k = mix(p.k, on ? 1 : 0, ease(7, dt));
          if (!model.frame || slug !== "tiffany-amber-at-25") p.o.position.copy(p.home).addScaledVector(p.lift, p.k);
          const dim = part >= 0 && !on ? 0.5 : 0;
          for (const s of p.skins) { grey.copy(s.c).lerp(bg, dim); s.m.color.lerp(grey, ease(8, dt)); }
        }
      },
    };
  }, { fov: 28, settle: 8 });
}
