/**
 * Alçado de jardim desenhado em SVG: imbondeiro, acácias e palmeiras vistos de lado.
 * `dark` desenha só as silhuetas, para assentar sobre o verde-floresta.
 */
const n = (v: number) => Math.round(v * 10) / 10;

type Tone = { crown: string; crown2: string; trunk: string; shrub: string };

const LIGHT: Tone = { crown: "#4f7f4c", crown2: "#386a45", trunk: "#7d7a64", shrub: "#6c9558" };
const FAR: Tone = { crown: "#b3caa6", crown2: "#a8c19b", trunk: "#b3bfa5", shrub: "#b9cfac" };
const DARK: Tone = { crown: "#1e432c", crown2: "#1a3b27", trunk: "#1e432c", shrub: "#1e432c" };

/** Copa recortada, centrada em (x, y). */
function crown(x: number, y: number, rx: number, ry: number, lobes: number) {
  const at = (i: number, k: number) => {
    const a = (i / lobes) * Math.PI * 2;
    return `${n(x + Math.cos(a) * rx * k)} ${n(y + Math.sin(a) * ry * k)}`;
  };
  let d = `M${at(0, 0.92)}`;
  for (let i = 0; i < lobes; i++) d += `Q${at(i + 0.5, 1.2)} ${at(i + 1, 0.92)}`;
  return d + "Z";
}

function Baobab({ x, y, s, t }: { x: number; y: number; s: number; t: Tone }) {
  const tops = [
    [-104, -236, 50, 27],
    [-52, -284, 54, 30],
    [14, -304, 58, 32],
    [76, -272, 52, 28],
    [116, -224, 44, 24],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-46 4C-30 -40 -36 -110 -30 -160L-98 -232L-90 -238L-24 -190L-50 -276L-40 -279L-6 -200L8 -296L19 -295L17 -198L68 -266L77 -260L31 -178L108 -220L113 -212L35 -146C36 -100 32 -40 50 4Z" fill={t.trunk} />
      {tops.map(([cx, cy, rx, ry], i) => (
        <path key={i} d={crown(cx, cy, rx, ry, 11)} fill={i % 2 ? t.crown2 : t.crown} />
      ))}
    </g>
  );
}

function Acacia({ x, y, s, t }: { x: number; y: number; s: number; t: Tone }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-7 4L-4 -92L-70 -168L-64 -172L0 -112L10 -182L17 -181L10 -106L68 -164L73 -158L9 -84L10 4Z" fill={t.trunk} />
      <path d={crown(-34, -178, 84, 24, 15)} fill={t.crown} />
      <path d={crown(48, -186, 78, 25, 14)} fill={t.crown2} />
      <path d={crown(4, -208, 66, 20, 13)} fill={t.crown} />
    </g>
  );
}

function Palm({ x, y, s, t, lean = 0 }: { x: number; y: number; s: number; t: Tone; lean?: number }) {
  const top = -250;
  const leaves = [-172, -148, -118, -90, -62, -32, -8, 20, 160];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-8 4Q${lean / 4 - 5} ${top / 2} ${lean - 4} ${top}L${lean + 4} ${top}Q${lean / 4 + 7} ${top / 2} 9 4Z`} fill={t.trunk} />
      {leaves.map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        const ex = lean + Math.cos(a) * 92;
        const ey = top + Math.sin(a) * 66 + 30;
        const mx = lean + Math.cos(a) * 52;
        const my = top + Math.sin(a) * 66 - 14;
        return <path key={deg} d={`M${lean} ${top}Q${n(mx)} ${n(my - 9)} ${n(ex)} ${n(ey)}Q${n(mx)} ${n(my + 15)} ${lean} ${top}Z`} fill={i % 2 ? t.crown2 : t.crown} />;
      })}
    </g>
  );
}

/** Maciço de arbustos, recortado pela linha do chão. */
function Shrubs({ x, y, sizes, t }: { x: number; y: number; sizes: number[]; t: Tone }) {
  let cx = x;
  return (
    <g>
      {sizes.map((r, i) => {
        cx += i ? (sizes[i - 1] + r) * 0.8 : 0;
        return <path key={i} d={crown(cx, y - r * 0.5, r, r * 0.86, 11)} fill={[t.shrub, t.crown2, t.crown][i % 3]} />;
      })}
    </g>
  );
}

function grass(x: number, y: number, h: number) {
  return [-16, -9, -3, 4, 10, 17].map((d, i) => `M${x + d / 3} ${y}Q${x + d / 2} ${y - h * 0.6} ${n(x + d * 1.3)} ${n(y - h * (i % 2 ? 1 : 0.76))}`).join("");
}

export default function Elevation({ dark = false }: { dark?: boolean }) {
  const t = dark ? DARK : LIGHT;
  const G = 520; // linha do chão
  return (
    <svg viewBox={dark ? "0 60 1600 480" : "0 0 1600 640"} preserveAspectRatio={dark ? "xMidYMax slice" : "xMidYMid slice"} fill="none" aria-hidden>
      {!dark && (
        <>
          <path d="M0 0H1600V640H0Z" fill="#dfe9d8" />
          <path d="M0 400C220 320 420 352 640 384S1080 300 1280 340S1520 380 1600 350V560H0Z" fill="#cfdec5" />
          <Acacia x={390} y={G} s={0.98} t={FAR} />
          <Palm x={610} y={G} s={1.18} t={FAR} lean={-14} />
          <Acacia x={760} y={G} s={1.3} t={FAR} />
          <Palm x={1500} y={G} s={1.1} t={FAR} lean={18} />
          <Baobab x={60} y={G} s={0.86} t={FAR} />
          {/* casa */}
          <path d="M850 372H1080V520H850Z" fill="#fbfbf8" />
          <path d="M826 356H1104V374H826Z" fill="#8a9384" />
          <path d="M872 396H950V520H872ZM964 396H1058V482H964Z" fill="#a9c4c0" />
          <path d="M911 396V520M1011 396V482" stroke="#fbfbf8" strokeWidth="4" />
        </>
      )}
      <Palm x={150} y={G} s={1.24} t={t} lean={22} />
      <Palm x={244} y={G} s={0.92} t={t} lean={-16} />
      <Acacia x={1436} y={G} s={1.2} t={t} />
      <Baobab x={1160} y={G} s={1.3} t={t} />
      <Palm x={866} y={G} s={0.98} t={t} lean={-20} />
      {dark && <Acacia x={560} y={G} s={1.2} t={t} />}
      {dark && <Palm x={1530} y={G} s={1.2} t={t} lean={-18} />}
      <Shrubs x={330} y={G} sizes={[24, 38, 30, 20]} t={t} />
      <Shrubs x={1244} y={G} sizes={[20, 30, 24]} t={t} />
      <Shrubs x={1350} y={G} sizes={[28, 40, 32, 24]} t={t} />
      <Shrubs x={20} y={G} sizes={[34, 26]} t={t} />
      <path d={[520, 556, 600, 900, 934, 1010, 1046, 1078].map((x, i) => grass(x, G, 34 + (i % 3) * 9)).join("")} stroke={t.crown2} strokeWidth="3" strokeLinecap="round" />
      {dark ? (
        <path d="M0 516H1600V640H0Z" fill="#0f2417" />
      ) : (
        <>
          <path d="M0 516H1600V640H0Z" fill="#c3b79c" />
          <path d="M0 516H1600V530H0Z" fill="#7fa069" />
          <path d="M0 568C300 556 520 584 800 570S1300 556 1600 574M0 606C260 618 560 596 840 610S1320 618 1600 602" stroke="#a99c7f" strokeWidth="2" strokeDasharray="14 12" />
        </>
      )}
    </svg>
  );
}
