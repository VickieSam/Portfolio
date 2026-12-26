import { themeVars } from "@/content/covers";

const r1 = (n: number) => Math.round(n * 10) / 10;
const n = (i: number, extra = {}) => ({ "--n": i, ...extra }) as React.CSSProperties;
const range = (k: number) => Array.from({ length: k }, (_, i) => i);
const ring = (cx: number, cy: number, r: number, count: number, turn = -90) => range(count).map((i) => { const a = ((turn + (360 / count) * i) * Math.PI) / 180; return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]; });

/** Original artwork. Each drawing counts something true about its project (see content/covers.ts). */
const art: Record<string, () => React.ReactNode> = {
  "future-face-global-2024": () => <>
    <circle cx="400" cy="210" r="128" fill="var(--mark)" />
    {range(5).map((i) => { const a = 330 + i * 28, b = -340 + i * 296; return <polygon key={i} style={n(i)} points={`${a},300 ${a + 28},300 ${b + 296},820 ${b},820`} fill={i % 2 ? "var(--mark)" : "var(--fg)"} />; })}
  </>,
  "lanre-da-silva-ajayi-ss25": () => range(14).map((i) => {
    const x = i * 58 - 6, w = 58, b = 26 + (i % 3) * 16;
    return <path key={i} style={n(i)} d={`M${x} -10 C${x + b} 210 ${x - b} 470 ${x + 14} 810 L${x + w * (i % 2 ? 0.96 : 0.42) + 14} 810 C${x + w - b} 470 ${x + w + b} 210 ${x + w * (i % 2 ? 0.5 : 0.94)} -10Z`} fill={i % 4 === 1 ? "var(--fg)" : "var(--mark)"} opacity={i % 2 ? 1 : 0.55} />;
  }),
  "tiffany-amber-at-25": () => range(25).map((i) => <circle key={i} style={n(i)} cx={r1(400 + i * 3.6)} cy={r1(400 - i * 4.4)} r={390 - i * 15} fill={i === 24 ? "var(--fg)" : "none"} stroke={i % 5 === 4 ? "var(--fg)" : "var(--mark)"} strokeWidth={i % 5 === 4 ? 7 : 3} />),
  "carenestpro-connect": () => <>
    {range(4).map((i) => { const r = 340 - i * 76; return <path key={i} style={n(i)} d={`M${400 - r} 400 A${r} ${r} 0 0 0 ${400 + r} 400`} fill="none" stroke={i % 2 ? "var(--fg)" : "var(--mark)"} strokeWidth="46" />; })}
    <circle className="float" cx="400" cy="330" r="74" fill="var(--mark)" />
  </>,
  "leisure-sports-park": () => [[40, 40, 340, 220], [400, 40, 170, 340], [590, 40, 170, 160], [590, 220, 170, 160], [40, 280, 160, 240], [220, 280, 160, 100], [220, 400, 350, 120], [590, 400, 170, 360], [40, 540, 250, 220], [310, 540, 120, 220], [450, 540, 120, 220]].map(([x, y, w, h], i) => (
    <g key={i} style={n(i)}><rect x={x} y={y} width={w} height={h} fill={[1, 4, 8].includes(i) ? "var(--fg)" : [3, 6, 10].includes(i) ? "var(--mark)" : "none"} stroke="var(--fg)" strokeWidth="6" />{i === 0 && <><path d={`M210 40V260M40 150H380`} stroke="var(--fg)" strokeWidth="5" /><circle cx="210" cy="150" r="46" fill="var(--bg)" stroke="var(--fg)" strokeWidth="5" /></>}</g>)),
  "maison-prive": () => <>
    <circle cx="400" cy="400" r="196" fill="none" stroke="var(--mark)" strokeWidth="4" /><circle cx="400" cy="400" r="132" fill="var(--mark)" />
    <g className="spin">{ring(400, 400, 286, 6).map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="82" fill="var(--bg)" stroke="var(--fg)" strokeWidth="5" /><circle cx={x} cy={y} r="50" fill={i % 2 ? "var(--fg)" : "none"} stroke="var(--fg)" strokeWidth="3" /></g>)}</g>
  </>,
  "mvg-entertainment": () => range(36).map((i) => {
    const part = Math.floor(i / 12), k = i % 12, h = r1(60 + Math.abs(Math.sin((k + 1) * 0.52 + part * 1.7)) * (part === 1 ? 560 : 360) * (1 - Math.abs(k - 5.5) / 14));
    return <rect key={i} style={n(i, { "--s": r1(0.45 + ((i * 7) % 11) / 9) })} x={34 + i * 19 + part * 24} y={r1(400 - h / 2)} width="11" height={h} rx="5.5" fill={part === 1 ? "var(--mark)" : "var(--fg)"} />;
  }),
  "beth-model-management": () => range(5).map((i) => (
    <g key={i} style={n(i)}><rect x={170 + i * 26} y={90 + i * 34} width="380" height="500" fill={i === 4 ? "var(--fg)" : i % 2 ? "var(--mark)" : "var(--bg)"} stroke="var(--fg)" strokeWidth="5" />
      {i === 4 && range(6).map((l) => <path key={l} d={`M${320} ${300 + l * 44}H${l === 5 ? 470 : 600}`} stroke="var(--bg)" strokeWidth={l ? 6 : 16} />)}</g>)),
  "rooted-journeys": () => {
    const at = (t: number) => [r1(80 + t * 540), r1(400 + Math.sin(t * Math.PI * 2) * 165)];
    return <><path className="route" pathLength="1" d={"M" + range(60).map((i) => at(i / 59).join(" ")).join("L")} fill="none" stroke="var(--mark)" strokeWidth="8" />
      {range(9).map((i) => { const [x, y] = at(i / 8); return <circle key={i} style={n(i)} cx={x} cy={y} r="27" fill={i ? "var(--bg)" : "var(--fg)"} stroke="var(--fg)" strokeWidth="9" />; })}
      <path d={`M${at(1).join(" ")}L712 ${at(1)[1] - 108}M${at(1).join(" ")}L712 ${at(1)[1] + 108}`} stroke="var(--fg)" strokeWidth="6" />
      {[-108, 108].map((d) => <circle key={d} style={n(10)} cx="716" cy={at(1)[1] + d} r="34" fill="var(--fg)" />)}</>;
  },
};

export function Cover({ slug, className = "" }: { slug: string; className?: string }) {
  const draw = art[slug] ?? (() => range(9).map((i) => <path key={i} style={n(i)} d={`M0 ${80 + i * 80}H800`} stroke="var(--mark)" strokeWidth="14" />));
  return <svg className={`cover cover-${slug} ${className}`} style={themeVars(slug)} viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="800" height="800" fill="var(--bg)" />{draw()}</svg>;
}
