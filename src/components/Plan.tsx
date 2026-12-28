/**
 * Planta de jardim desenhada em SVG. Substitui a fotografia enquanto não houver uma.
 * O mesmo `seed` dá sempre o mesmo desenho.
 */
const W = 800;
const H = 640;

function random(seed: string) {
  let a = 2166136261;
  for (let i = 0; i < seed.length; i++) a = Math.imul(a ^ seed.charCodeAt(i), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v: number) => Math.round(v * 10) / 10;
const GREENS = ["#4f7f4c", "#6c9558", "#386a45", "#86a765"];

type Spot = { x: number; y: number; r: number; kind: number; fill: string; turn: number };

function Tree({ x, y, r, kind, fill, turn }: Spot) {
  const at = (deg: number, d: number) => {
    const a = ((deg + turn) * Math.PI) / 180;
    return `${n(x + Math.cos(a) * d)} ${n(y + Math.sin(a) * d)}`;
  };
  let crown: string;
  let lines = "";
  if (kind === 2) {
    // palmeira: folhas longas a partir do centro
    crown = "";
    for (let i = 0; i < 10; i++) {
      const d = i * 36;
      crown += `M${n(x)} ${n(y)}Q${at(d - 16, r * 0.6)} ${at(d, r)}Q${at(d + 16, r * 0.6)} ${n(x)} ${n(y)}Z`;
    }
  } else {
    // copa recortada
    const lobes = kind === 0 ? 9 : 14;
    const step = 360 / lobes;
    crown = `M${at(0, r * 0.92)}`;
    for (let i = 0; i < lobes; i++) crown += `Q${at((i + 0.5) * step, r * 1.16)} ${at((i + 1) * step, r * 0.92)}`;
    crown += "Z";
    const spokes = kind === 0 ? 9 : 7;
    for (let i = 0; i < spokes; i++) lines += `M${n(x)} ${n(y)}L${at((i * 360) / spokes, r * (i % 2 ? 0.5 : 0.76))}`;
  }
  return (
    <g>
      <circle cx={n(x + r * 0.16)} cy={n(y + r * 0.2)} r={n(r * 0.92)} fill="#15301f" opacity="0.16" />
      <path d={crown} fill={fill} />
      {lines && <path d={lines} stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />}
      <circle cx={n(x)} cy={n(y)} r="3" fill="#fff" fillOpacity="0.8" />
    </g>
  );
}

export default function Plan({ seed, className = "" }: { seed: string; className?: string }) {
  const rnd = random(seed);
  const between = (a: number, b: number) => a + rnd() * (b - a);

  // caminho que atravessa o terreno
  const p = [
    [-60, between(400, 540)],
    [between(180, 300), between(260, 400)],
    [between(420, 560), between(400, 560)],
    [W + 60, between(200, 360)],
  ];
  const curve = `M${n(p[0][0])} ${n(p[0][1])}C${n(p[1][0])} ${n(p[1][1])} ${n(p[2][0])} ${n(p[2][1])} ${n(p[3][0])} ${n(p[3][1])}`;
  const track = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    const u = 1 - t;
    const b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [0, 1].map((k) => b.reduce((sum, w, j) => sum + w * p[j][k], 0));
  });

  // casa e tanque de água
  const left = rnd() > 0.5;
  const house = { x: left ? between(70, 130) : between(470, 530), y: between(30, 60), w: 200, h: 124 };
  const pool = { x: left ? house.x + 250 : house.x - 190, y: house.y + between(14, 50), w: 140, h: 64 };
  const inside = (b: typeof house, x: number, y: number, m: number) =>
    x > b.x - m && x < b.x + b.w + m && y > b.y - m && y < b.y + b.h + m;

  const spots: Spot[] = [];
  for (let i = 0; i < 420 && spots.length < 34; i++) {
    const r = spots.length < 9 ? between(44, 66) : between(15, 30);
    const x = between(0, W);
    const y = between(0, H);
    if (inside(house, x, y, r + 8) || inside(pool, x, y, r + 10)) continue;
    if (track.some(([tx, ty]) => Math.hypot(tx - x, ty - y) < r + 34)) continue;
    if (spots.some((s) => Math.hypot(s.x - x, s.y - y) < (s.r + r) * 0.94)) continue;
    spots.push({ x, y, r, kind: Math.floor(rnd() * 3), fill: GREENS[Math.floor(rnd() * GREENS.length)], turn: between(0, 60) });
  }

  // enquadramentos diferentes, para dois projectos não parecerem o mesmo terreno
  const zoom = between(0.62, 1);
  const view = [between(0, W * (1 - zoom)), between(0, H * (1 - zoom)), W * zoom, H * zoom].map(n).join(" ");
  const flip = rnd() > 0.5 ? `matrix(1 0 0 -1 0 ${H})` : undefined;

  let contours = "";
  for (let i = 0; i < 7; i++) {
    const y = 40 + i * 95;
    contours += `M-20 ${y}C200 ${y - 60} 380 ${y + 70} 560 ${y}S760 ${y - 40} 830 ${y + 10}`;
  }

  return (
    <svg className={className} viewBox={view} preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden>
      <g transform={flip}>
        <path d={`M0 0H${W}V${H}H0Z`} fill="#cfdcc4" />
        <path d={contours} stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d={curve} stroke="#a9b99b" strokeWidth="52" />
        <path d={curve} stroke="#f4f3ec" strokeWidth="46" />
        <path d={curve} stroke="#c9cbbd" strokeWidth="46" strokeDasharray="2 26" />
        <rect x={n(pool.x)} y={n(pool.y)} width={pool.w} height={pool.h} rx="8" fill="#9fc3c4" stroke="#fff" strokeWidth="7" />
        <rect x={n(house.x + 9)} y={n(house.y + 11)} width={house.w} height={house.h} fill="#15301f" opacity="0.2" />
        <rect x={n(house.x)} y={n(house.y)} width={house.w} height={house.h} fill="#fbfbf8" />
        <path
          d={`M${n(house.x)} ${n(house.y)}l62 62h76l62 -62M${n(house.x)} ${n(house.y + house.h)}l62 -62M${n(house.x + house.w)} ${n(house.y + house.h)}l-62 -62`}
          stroke="#b9c0b3"
          strokeWidth="1.5"
        />
        {spots.map((s, i) => (
          <Tree key={i} {...s} />
        ))}
      </g>
    </svg>
  );
}
