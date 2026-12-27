import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial, Vector3, Vector4 } from "three";
import { ease, rand, run, tone, type Handle } from "./stage";

const N = 46, SEG = 150, RING = 6;

const vertex = /* glsl */ `
attribute vec2 along; attribute vec4 seed; attribute vec3 kind;
uniform float uTime, uBorn, uLoose, uTwist, uPx, uPull, uSway; uniform vec2 uSize; uniform vec4 uGlow; uniform float uBand, uFoot;
varying vec3 vN; varying float vDepth, vGold, vOn, vU;
vec3 path(float u) {
  float near = uPx < 0. ? 0. : exp(-pow((u - uPx) / .12, 2.)) * uPull;
  float m = clamp(smoothstep(uLoose, uLoose + .52, u) + near * .9, 0., 1.);
  float ang = seed.x * 6.283 + u * (4. + seed.y * 5.) + uTime * (.22 + seed.z * .2) + uTwist * (1. - u) * 2.4;
  float r = uBand * (.3 + .52 * seed.w) * (.72 + .28 * sin(u * 9. + seed.y * 20. + uTime * .3));
  vec2 wild = vec2(cos(ang), sin(ang)) * r;
  wild.x += uBand * (.1 - .1 * u) + uSway * (1. - u);
  float y = mix(wild.x, kind.x * uBand, m), z = wild.y * 1.25 * (1. - m);
  return vec3((u - .5) * uSize.x - pow(1. - u, 3.) * uSize.x * .3, y - (uSize.y - uBand) * .5 + uFoot, z);
}
void main() {
  float u = min(along.x, uBorn), on = kind.y < 0. ? 0. : dot(uGlow, vec4(kind.y < .5, kind.y > .5 && kind.y < 1.5, kind.y > 1.5 && kind.y < 2.5, kind.y > 2.5));
  vec3 p = path(u), q = path(u + .004) - path(u - .004), t = normalize(q), s = normalize(cross(t, vec3(0., .02, 1.))), b = cross(s, t);
  vec3 n = s * cos(along.y) + b * sin(along.y);
  float fat = kind.y < 0. ? .75 + seed.w * .9 : 1.5 + on * 2.1;
  fat *= 1. + max(0., p.z) / uBand * 1.5;
  vN = n; vDepth = p.z / uBand; vGold = kind.y < 0. ? 0. : 1.; vOn = on; vU = u;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p + n * fat, 1.);
}`;
const fragment = /* glsl */ `
uniform vec3 uNight, uLine, uAccent; varying vec3 vN; varying float vDepth, vGold, vOn, vU;
void main() {
  float lit = .55 + .45 * max(0., dot(normalize(vN), normalize(vec3(-.35, .8, .6))));
  float near = smoothstep(-1.2, 1.1, vDepth);
  vec3 c = mix(uLine * mix(.55, 1.1, near), uAccent * mix(.75, 1.08, max(near, vOn)), vGold) * lit;
  c = mix(uNight, c, vGold > .5 ? 1. : mix(.34, .74, near));
  gl_FragColor = vec4(c, 1.);
  
}`;

/** The hero: a twisted bundle of threads, turning in depth, that untwists into four clear lines. */
export function mount(host: HTMLElement, first: Record<string, unknown>): Handle {
  let active = Number(first.active ?? 0);
  return run(host, ({ scene, camera, pointer, calm, size }) => {
    const total = N * (SEG + 1) * RING, along = new Float32Array(total * 2), seed = new Float32Array(total * 4), kind = new Float32Array(total * 3), index: number[] = [];
    const golds = [0, 1, 2, 3].map((k) => Math.round(((k + 0.5) / 4) * N));
    let v = 0;
    for (let i = 0; i < N; i++) {
      const g = golds.indexOf(i), y = 0.5 - (g >= 0 ? (g + 0.5) / 4 : (i + 0.5) / N);
      for (let s = 0; s <= SEG; s++) for (let r = 0; r < RING; r++, v++) {
        along.set([s / SEG, (r / RING) * Math.PI * 2], v * 2); seed.set([rand(i), rand(i + 90), rand(i + 40), rand(i + 60)], v * 4); kind.set([y, g, 0], v * 3);
        if (s < SEG) { const a = v, b = v - r + ((r + 1) % RING), c = a + RING, d = b + RING; index.push(a, c, b, b, c, d); }
      }
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(total * 3), 3)); geo.setAttribute("along", new BufferAttribute(along, 2)); geo.setAttribute("seed", new BufferAttribute(seed, 4)); geo.setAttribute("kind", new BufferAttribute(kind, 3)); geo.setIndex(index);
    const rgb = (n: string) => { const h = tone(n).slice(1); return new Vector3(...[0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)); };
    const u = { uNight: { value: rgb("night") }, uLine: { value: rgb("night-soft") }, uAccent: { value: rgb("accent") }, uTime: { value: 3 }, uBorn: { value: calm ? 1 : 0 }, uLoose: { value: 0.5 }, uTwist: { value: 1 }, uPx: { value: -1 }, uPull: { value: 0 }, uSway: { value: 0 }, uSize: { value: [1, 1] }, uBand: { value: 1 }, uFoot: { value: 0 }, uGlow: { value: new Vector4() } };
    const mesh = new Mesh(geo, new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms: u })); mesh.frustumCulled = false; scene.add(mesh);
    let speed = 1;
    return {
      set: (s) => { active = Number(s.active); },
      // One unit is one pixel at the plane of the finished lines, so they meet the words exactly.
      resize: (w, h) => { u.uSize.value = [w, h]; u.uBand.value = host.parentElement!.clientHeight; const box = host.parentElement!.getBoundingClientRect(), own = host.getBoundingClientRect(); u.uFoot.value = own.bottom - box.bottom; camera.position.set(0, 0, h / 2 / Math.tan((camera.fov * Math.PI) / 360)); },
      frame: (dt) => {
        const scrolled = Math.min(1, scrollY / Math.max(1, innerHeight * 0.7));
        speed = pointer.inside ? 1 : mixTo(speed, 0.35, ease(0.5, dt));
        u.uTime.value += dt * speed; u.uBorn.value = Math.min(1, u.uBorn.value + dt / 1.5);
        u.uLoose.value = 0.62 - 0.4 * u.uBorn.value - scrolled * 0.8;
        u.uTwist.value = mixTo(u.uTwist.value, pointer.inside ? pointer.y * 0.9 : 0.2, ease(2.2, dt));
        u.uSway.value = mixTo(u.uSway.value, pointer.inside ? pointer.y * size.h * 0.05 : 0, ease(3, dt));
        if (pointer.inside) u.uPx.value = pointer.x / 2 + 0.5;
        u.uPull.value = mixTo(u.uPull.value, pointer.inside ? 1 : 0, ease(6, dt));
        (["x", "y", "z", "w"] as const).forEach((k, i) => { u.uGlow.value[k] = mixTo(u.uGlow.value[k], i === active ? 1 : 0, ease(9, dt)); });
      },
    };
  }, { fov: 40, shadows: false, settle: 9 });
}
const mixTo = (a: number, b: number, k: number) => a + (b - a) * k;
