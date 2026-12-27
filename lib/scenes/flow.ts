import { CanvasTexture, CatmullRomCurve3, Color, CylinderGeometry, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, TubeGeometry, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { ease, light, mix, paint, run, smooth, tone, type Handle } from "./stage";

const range = (k: number) => Array.from({ length: k }, (_, i) => i);
const block = (x: number, y: number, z: number, r = 0.04) => new RoundedBoxGeometry(x, y, z, 3, Math.min(r, x / 2.01, y / 2.01, z / 2.01));
const digit = (n: number) => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!; g.fillStyle = tone("ink"); g.font = `800 82px ${getComputedStyle(document.body).fontFamily}`; g.textAlign = "center"; g.fillText(String(n), 64, 94); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t; };

/** The published workflow as four stations. A gold inquiry travels from the form to the sheet, fills nine fields, then becomes two emails. */
export function mount(host: HTMLElement, first: Record<string, unknown>): Handle {
  let at = Number(first.at ?? 0);
  return run(host, ({ scene, camera, pointer }) => {
    light(scene, 9);
    const world = new Group(); scene.add(world);
    const solid = (g: ConstructorParameters<typeof Mesh>[0], c: string, r = 0.55) => { const m = new Mesh(g, paint(c, r)); m.castShadow = m.receiveShadow = true; return m; };
    const X = [-6, -2, 2, 6], white = "#ffffff", gold = tone("accent"), plum = tone("ink"), stone = tone("night-line");
    const pads = X.map((x) => { const p = solid(new CylinderGeometry(1.55, 1.62, 0.22, 72), stone); p.position.set(x, -1.2, 0); world.add(p); return p; });
    // 1. The form
    const form = new Group(); form.position.set(X[0], 0.25, 0); form.rotation.x = -0.12; form.add(solid(block(1.7, 2.2, 0.1), white));
    const lines = range(3).map((i) => { const box = solid(block(1.35, 0.3, 0.03, 0.02), "#d5defc"); box.position.set(0, 0.7 - i * 0.48, 0.06); const ink = solid(block(1, 0.09, 0.03, 0.02), plum); ink.position.set(0, 0.7 - i * 0.48, 0.085); form.add(box, ink); return ink; });
    const send = solid(block(0.7, 0.28, 0.09), gold); send.position.set(-0.32, -0.78, 0.09); form.add(send); world.add(form);
    // 2. The response sheet
    const sheet = new Group(); sheet.position.set(X[1], -0.55, 0); sheet.rotation.x = 0.42; const page = solid(block(2.1, 0.1, 1.9), white); sheet.add(page);
    const rows = range(4).map((i) => { const r = solid(block(1.8, 0.07, 0.3, 0.02), i === 3 ? gold : "#b9c7f7"); r.position.set(0, 0.08, -0.62 + i * 0.42); sheet.add(r); return r; }); world.add(sheet);
    // 3. The tracker: nine tiles
    const tracker = new Group(); tracker.position.set(X[2], -0.55, 0); tracker.rotation.x = 0.42; tracker.add(solid(block(2.2, 0.1, 2.2), plum));
    const tiles = range(9).map((i) => { const g = new Group(), b = solid(block(0.6, 0.16, 0.6), gold), f = new Mesh(new PlaneGeometry(0.44, 0.44), new MeshStandardMaterial({ map: digit(i + 1), transparent: true, roughness: 0.6 })); f.rotation.x = -Math.PI / 2; f.position.y = 0.085; g.add(b, f); g.position.set(((i % 3) - 1) * 0.68, 0.14, (Math.floor(i / 3) - 1) * 0.68); tracker.add(g); return g; }); world.add(tracker);
    // 4. Two emails
    const mails = [-1, 1].map((s) => { const g = new Group(), flap = solid(new CylinderGeometry(0.5, 0.5, 0.03, 3), gold); g.add(solid(block(1.25, 0.84, 0.09), white)); flap.rotation.set(Math.PI / 2, Math.PI, 0); flap.scale.set(1.25, 1, 0.62); flap.position.set(0, 0.16, 0.05); g.add(flap); g.userData.s = s; world.add(g); return g; });
    const track = new CatmullRomCurve3([new Vector3(X[0], -0.3, 0.7), new Vector3(-4, 1.5, 0.3), new Vector3(X[1], 0.05, 0.3), new Vector3(0, 1.6, 0.3), new Vector3(X[2], 0.05, 0.3), new Vector3(4, 1.6, 0.3), new Vector3(X[3], 0.4, 0.2)]);
    const wire = solid(new TubeGeometry(track, 200, 0.028, 8), tone("night-soft")); wire.castShadow = false; world.add(wire);
    const token = solid(block(0.5, 0.34, 0.08), gold, 0.35); world.add(token);
    const live = new Color(gold), idle = new Color(stone), eye = new Vector3(), p = new Vector3();
    let now = at, held = 9, near = 10, focus = X[at];
    return {
      set: (s) => { const to = Number(s.at); if (to !== at) held = 0; at = to; },
      resize: (w, h) => { near = 9.4 * Math.max(1, 1.25 / (w / h)); },
      frame: (dt, t) => {
        now = mix(now, at, ease(at < now ? 5 : 2.6, dt)); if (Math.abs(now - at) < 0.12) held += dt;
        const k = Math.min(1, Math.max(0, now / 3)); track.getPoint(k, p); token.position.copy(p); token.position.y += 0.22 + Math.sin(t * 2) * 0.04; token.rotation.set(0.2, t * 1.2, 0);
        const ends = Math.min(1, 6 * Math.abs(now - Math.round(now))); token.scale.setScalar(Math.max(0.001, now > 2.9 ? 0 : Math.max(ends, now < 0.5 ? 1 : 0)));
        pads.forEach((m, i) => { (m.material as MeshStandardMaterial).color.lerp(i === at ? live : idle, ease(6, dt)); });
        lines.forEach((l, i) => { const f = at === 0 ? smooth(0.2 + i * 0.35, 0.75 + i * 0.35, held) : 1; l.scale.x = Math.max(0.001, f); l.position.x = -0.5 * (1 - f); });
        const r = now < 0.9 ? 0 : at === 1 ? smooth(0, 0.7, held) : 1; rows[3].scale.x = Math.max(0.001, r); rows[3].position.set(-0.9 * (1 - r), 0.08 + Math.sin(Math.min(1, r) * Math.PI) * 0.3, 0.64);
        tiles.forEach((g, i) => { const f = now < 1.85 ? 0 : at === 2 ? smooth(i * 0.14, i * 0.14 + 0.4, held) : 1; g.scale.setScalar(Math.max(0.001, f)); g.position.y = 0.14 + Math.sin(f * Math.PI) * 0.55; });
        mails.forEach((g) => { const s = g.userData.s as number, f = smooth(2.35, 2.98, now); g.scale.setScalar(Math.max(0.001, f)); g.position.set(X[3] + s * 0.74 * f, 0.25 + s * 0.16 + Math.sin(t * 1.4 + s) * 0.06, 0.2 + s * 0.12); g.rotation.set(-0.08, -s * 0.2 + (1 - f) * 2.4, s * 0.05); });
        focus = mix(focus, X[0] + now * 4, ease(5, dt));
        world.rotation.y = mix(world.rotation.y, pointer.inside ? pointer.x * 0.12 : 0, ease(3, dt));
        eye.set(focus + 1.5, 2.9 + (pointer.inside ? pointer.y * 0.7 : 0), near); camera.position.lerp(eye, ease(6, dt)); if (!dt) camera.position.copy(eye); camera.lookAt(focus, -0.1, 0);
      },
    };
  }, { fov: 30, settle: 5 });
}
