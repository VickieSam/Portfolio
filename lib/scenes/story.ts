import { CanvasTexture, Euler, Group, Mesh, MeshStandardMaterial, PlaneGeometry, Quaternion, ShadowMaterial, SphereGeometry, SRGBColorSpace, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { ease, light, mix, paint, rand, run, smooth, tone, type Handle } from "./stage";

const kinds: [string, string, string][] = [["Email", "#ffffff", "#0b1640"], ["Approval", "#ffd166", "#0b1640"], ["Request", "#ff9472", "#0b1640"], ["Deadline", "#9fd0ff", "#0b1640"], ["Document", "#8ce3c3", "#0b1640"]];
const COUNT = 30, W = 1.5, H = 0.94;

const face = (label: string, bg: string, ink: string) => {
  const c = document.createElement("canvas"); c.width = 384; c.height = 240; const g = c.getContext("2d")!;
  g.fillStyle = bg; g.fillRect(0, 0, 384, 240); g.fillStyle = ink; g.font = `800 58px ${getComputedStyle(document.body).fontFamily}`; g.fillText(label, 28, 78);
  g.globalAlpha = 0.28; [[28, 118, 300], [28, 150, 250], [28, 182, 180]].forEach(([x, y, w]) => g.fillRect(x, y, w, 13));
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
};
const tag = (text: string, w = 512) => {
  const c = document.createElement("canvas"); c.width = w; c.height = 96; const g = c.getContext("2d")!;
  g.fillStyle = "#ffffff"; g.font = `700 52px ${getComputedStyle(document.body).fontFamily}`; g.textAlign = "center"; g.fillText(text, w / 2, 66);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  return new Mesh(new PlaneGeometry(w / 190, 96 / 190), new MeshStandardMaterial({ map: t, transparent: true, opacity: 0, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.4 }));
};

type Pose = { p: Vector3; q: Quaternion };
const pose = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): Pose => ({ p: new Vector3(x, y, z), q: new Quaternion().setFromEuler(new Euler(rx, ry, rz)) });

/** Thirty pieces of work: scattered, captured in one pile, sorted by type with an owner and a date, then shown by status. */
export function mount(host: HTMLElement, first: Record<string, unknown>): Handle {
  let at = Number(first.at ?? 0);
  return run(host, ({ scene, camera, pointer }) => {
    light(scene, 8);
    const world = new Group(); scene.add(world);
    const floor = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: 0.26 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.3; floor.receiveShadow = true; world.add(floor);
    const box = new RoundedBoxGeometry(W, H, 0.075, 3, 0.035), dot = new SphereGeometry(0.105, 20, 14), pill = new RoundedBoxGeometry(0.42, 0.15, 0.05, 2, 0.024);
    const skins = kinds.map(([l, bg, ink]) => { const side = paint(bg, 0.7), front = new MeshStandardMaterial({ map: face(l, bg, ink), roughness: 0.7 }); return [side, side, side, side, front, side]; });
    const owner = paint(tone("brand"), 0.4), due = paint(tone("ink"), 0.5), statusOf = (i: number) => (i < 17 ? 0 : i < 26 ? 1 : 2);
    const tray = new Mesh(new RoundedBoxGeometry(2.15, 0.14, 1.6, 3, 0.05), paint(tone("night-mid"))); tray.position.y = -2.2; tray.castShadow = tray.receiveShadow = true; world.add(tray);
    const towers = [["Done", -2.35], ["In progress", 0], ["Needs a decision", 2.35]].map(([text, x]) => { const m = tag(String(text)); m.position.set(Number(x), -1.98, 1.25); m.rotation.x = -0.5; world.add(m); return m; });
    const seen = [0, 0, 0];
    const cards = Array.from({ length: COUNT }, (_, i) => {
      const kind = i % 5, row = Math.floor(i / 5), st = statusOf(i), level = seen[st]++;
      const m = new Mesh(box, skins[kind]); m.castShadow = m.receiveShadow = true; world.add(m);
      const o = new Mesh(dot, owner), d = new Mesh(pill, due); o.position.set(W / 2 - 0.2, -H / 2 + 0.2, 0.09); d.position.set(W / 2 - 0.55, -H / 2 + 0.2, 0.05); m.add(o, d);
      const a = rand(i) * 6.283, r = 1.9 + rand(i + 30) * 2.5, y = (rand(i + 60) - 0.5) * 4;
      return { m, o, d, i, spin: rand(i + 9) * 2 - 1, poses: [
        pose(Math.cos(a) * r, y, Math.sin(a) * r * 0.8, rand(i + 1) * 2.6 - 1.3, rand(i + 2) * 2.6 - 1.3, rand(i + 3) * 2.4 - 1.2),
        pose((rand(i + 5) - 0.5) * 0.09, -2.08 + i * 0.083, (rand(i + 6) - 0.5) * 0.07, -Math.PI / 2, 0, (rand(i + 7) - 0.5) * 0.13),
        pose((kind - 2) * 1.66, 2.35 - row * 1.04, 0),
        pose([-2.35, 0, 2.35][st] + (rand(i + 5) - 0.5) * 0.05, -2.2 + level * 0.12, 0, -Math.PI / 2, 0, (rand(i + 8) - 0.5) * 0.07),
      ] };
    });
    // Camera for each step: position, then what it looks at
    const cams = [[0, 0.6, 12.6, 0, 0, 0], [4.2, 2.6, 8.2, 0, -0.95, 0], [-1.6, 0.2, 15.6, 0.25, -0.35, 0], [0, 5.6, 11.4, 0.1, -1.5, 0.2]].map((c) => ({ p: new Vector3(c[0], c[1], c[2]), l: new Vector3(c[3], c[4], c[5]) }));
    const look = new Vector3(), from = new Vector3(), q = new Quaternion(), p = new Vector3(), wob = new Quaternion(), e = new Euler();
    let now = at, zoom = 1, shift = 0;
    return {
      set: (s) => { at = Number(s.at); },
      resize: (w, h) => { const wide = w > 900; zoom = wide ? Math.max(1, 1.5 / (w / h)) : Math.max(1.12, 1.02 / (w / h)); shift = wide ? w * 0.19 : 0; if (shift) camera.setViewOffset(w, h, -shift, 0, w, h); else camera.clearViewOffset(); },
      frame: (dt, t) => {
        now = mix(now, at, ease(6.5, dt));
        const k = Math.min(2.9999, Math.max(0, now)), a = Math.floor(k), f = k - a, calmness = smooth(0, 0.8, now);
        cards.forEach((c) => {
          const lag = (c.i / COUNT) * 0.42, g = smooth(lag, lag + 0.58, f), A = c.poses[a], B = c.poses[a + 1];
          p.lerpVectors(A.p, B.p, g); q.slerpQuaternions(A.q, B.q, g);
          const arc = Math.sin(g * Math.PI); p.z += arc * 1.1; p.y += arc * (a === 0 ? 0.5 : 0.25);
          const drift = 1 - calmness; p.y += Math.sin(t * 0.7 + c.i) * 0.16 * drift; p.x += Math.cos(t * 0.5 + c.i * 2) * 0.13 * drift;
          e.set(Math.sin(t * 0.5 + c.i) * 0.22 * drift, t * 0.16 * c.spin * drift, 0); wob.setFromEuler(e);
          c.m.position.copy(p); c.m.quaternion.copy(q).multiply(wob);
          const tagged = smooth(1.55 + lag * 0.7, 1.85 + lag * 0.7, now); c.o.scale.setScalar(Math.max(0.001, tagged)); c.d.scale.setScalar(Math.max(0.001, tagged));
        });
        const s1 = smooth(0.25, 0.8, now) * (1 - smooth(1.15, 1.6, now)); tray.scale.setScalar(Math.max(0.001, s1));
        towers.forEach((m) => { (m.material as MeshStandardMaterial).opacity = smooth(2.55, 2.95, now); m.visible = now > 2.5; });
        from.lerpVectors(cams[a].p, cams[a + 1].p, smooth(0, 1, f)).multiplyScalar(zoom); look.lerpVectors(cams[a].l, cams[a + 1].l, smooth(0, 1, f));
        const px = pointer.inside ? pointer.x : 0, py = pointer.inside ? pointer.y : 0;
        world.rotation.y = mix(world.rotation.y, px * 0.22, ease(3, dt)); world.rotation.x = mix(world.rotation.x, -py * 0.08, ease(3, dt));
        camera.position.copy(from); camera.lookAt(look);
       
      },
    };
  }, { fov: 34, settle: 6 });
}
