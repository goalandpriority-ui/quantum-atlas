import type { ReactElement, ReactNode } from "react";
import type { LessonDiagramId } from "@/lib/content/lessonTypes";

// Pure SVG diagrams for lessons. Colours use the site's theme tokens so they work in light and dark mode.
const FONT = { fontFamily: "IBM Plex Mono, monospace" } as const;

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-xl mx-auto" role="img" aria-label={label}>
      {children}
    </svg>
  );
}
function T({ x, y, children, size = 13, cls = "fill-ink", anchor = "start" }: { x: number; y: number; children: ReactNode; size?: number; cls?: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} className={cls} textAnchor={anchor} style={FONT}>
      {children}
    </text>
  );
}
function Arrow({ x1, y1, x2, y2, cls = "stroke-ink", w = 2 }: { x1: number; y1: number; x2: number; y2: number; cls?: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const L = 9;
  const p1 = `${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}`;
  const p2 = `${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}`;
  return (
    <g className={cls} fill="none" strokeWidth={w} strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polyline points={`${p1} ${x2},${y2} ${p2}`} />
    </g>
  );
}

function ComplexPlane() {
  const cx = 130, cy = 150, s = 70;
  const zx = cx + 1.5 * s, zy = cy - 1.2 * s;
  return (
    <Svg w={420} h={300} label="Complex plane showing z = a + bi with modulus r and angle phi">
      <line x1={20} y1={cy} x2={300} y2={cy} className="stroke-ink-soft" />
      <line x1={cx} y1={20} x2={cx} y2={285} className="stroke-ink-soft" />
      <T x={303} y={cy + 4} size={12} cls="fill-ink-muted">Re</T>
      <T x={cx + 6} y={22} size={12} cls="fill-ink-muted">Im</T>
      <circle cx={cx} cy={cy} r={s} fill="none" className="stroke-line" strokeDasharray="4 4" />
      <line x1={cx} y1={cy} x2={zx} y2={zy} className="stroke-collapse" strokeWidth={3} />
      <circle cx={zx} cy={zy} r={5} className="fill-collapse" />
      <line x1={zx} y1={zy} x2={zx} y2={cy} className="stroke-quantum" strokeDasharray="3 3" />
      <line x1={cx} y1={cy} x2={zx} y2={cy} className="stroke-quantum" strokeWidth={2} />
      <path d={`M ${cx + 34} ${cy} A 34 34 0 0 0 ${cx + 34 * Math.cos(Math.atan2(1.2, 1.5))} ${cy - 34 * Math.sin(Math.atan2(1.2, 1.5))}`} fill="none" className="stroke-ink" />
      <T x={cx + 40} y={cy - 8} size={13}>φ</T>
      <T x={zx + 8} y={zy - 4} cls="fill-collapse">z = a + bi</T>
      <T x={cx + 8} y={cy - 78} size={13} cls="fill-collapse" anchor="end">r = |z|</T>
      <T x={cx + 100} y={cy + 18} size={12} cls="fill-quantum">a</T>
      <T x={zx + 8} y={(zy + cy) / 2} size={12} cls="fill-quantum">b</T>
            <T x={20} y={290} size={12} cls="fill-ink-muted">r = √(a² + b²), z = r·e^(iφ)</T>
    </Svg>
  );
}

function PhaseCircle() {
  const cx = 210, cy = 150, R = 90;
  const pts = [
    { a: 0, l: "φ = 0", v: "e^(i0) = 1" },
    { a: 90, l: "φ = π/2", v: "i" },
    { a: 180, l: "φ = π", v: "−1" },
    { a: 270, l: "φ = 3π/2", v: "−i" },
  ];
  return (
    <Svg w={420} h={300} label="Unit circle with the phase factors 1, i, minus 1 and minus i">
      <line x1={80} y1={cy} x2={340} y2={cy} className="stroke-ink-soft" />
      <line x1={cx} y1={30} x2={cx} y2={270} className="stroke-ink-soft" />
      <circle cx={cx} cy={cy} r={R} fill="none" className="stroke-quantum" strokeWidth={2} />
      {pts.map((p) => {
        const x = cx + R * Math.cos((p.a * Math.PI) / 180);
        const y = cy - R * Math.sin((p.a * Math.PI) / 180);
        const dx = p.a === 0 ? 10 : p.a === 180 ? -10 : 0;
        const dy = p.a === 90 ? -12 : p.a === 270 ? 22 : -8;
        const anchor = p.a === 180 ? "end" : p.a === 0 ? "start" : "middle";
        return (
          <g key={p.a}>
            <circle cx={x} cy={y} r={5} className="fill-collapse" />
            <T x={x + dx} y={y + dy} size={12} anchor={anchor as "start" | "middle" | "end"}>{p.v}</T>
          </g>
        );
      })}
      <T x={cx + 16} y={cy + 44} size={11} cls="fill-ink-muted" >every point has |z| = 1</T>
      <T x={cx} y={290} size={12} cls="fill-ink-muted" anchor="middle">multiplying by e^(iφ) rotates a number by φ</T>
    </Svg>
  );
}

function BasisPlane() {
  const cx = 150, cy = 170, s = 110;
  const t = (50 * Math.PI) / 180; // psi angle from |0>
  const px = cx + s * Math.sin(t), py = cy - s * Math.cos(t);
  return (
    <Svg w={420} h={320} label="Real plane with basis vectors zero and one and a state vector with its two components">
      <Arrow x1={cx} y1={cy} x2={cx} y2={cy - s - 15} cls="stroke-quantum" />
      <Arrow x1={cx} y1={cy} x2={cx + s + 15} y2={cy} cls="stroke-quantum" />
      <T x={cx - 28} y={cy - s - 12} cls="fill-quantum">|0⟩</T>
      <T x={cx + s + 20} y={cy + 5} cls="fill-quantum">|1⟩</T>
      <Arrow x1={cx} y1={cy} x2={px} y2={py} cls="stroke-collapse" w={3} />
      <T x={px + 8} y={py - 4} cls="fill-collapse">|ψ⟩</T>
      <line x1={px} y1={py} x2={cx} y2={py} className="stroke-ink-soft" strokeDasharray="3 3" />
      <line x1={px} y1={py} x2={px} y2={cy} className="stroke-ink-soft" strokeDasharray="3 3" />
      <T x={cx - 8} y={py - 8} size={12} anchor="end">α = cos θ</T>
      <T x={(px + cx) / 2 - 16} y={cy + 18} size={12}>β = sin θ</T>
      <path d={`M ${cx} ${cy - 30} A 30 30 0 0 1 ${cx + 30 * Math.sin(t)} ${cy - 30 * Math.cos(t)}`} fill="none" className="stroke-ink" />
      <T x={cx + 24} y={cy - 38} size={13}>θ</T>
      <T x={20} y={290} size={12} cls="fill-ink-muted">|ψ⟩ = cos θ |0⟩ + sin θ |1⟩</T>
      <T x={20} y={308} size={12} cls="fill-ink-muted">(real amplitudes, unit length)</T>
    </Svg>
  );
}

function ReflectionH() {
  const cx = 160, cy = 170, s = 110;
  const ang = (22.5 * Math.PI) / 180; // axis at 22.5deg from |0> toward |1>
  const ax = (a: number, r: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [mx1, my1] = ax(ang, s + 20);
  const [mx2, my2] = ax(ang + Math.PI, 40);
  const [px, py] = ax(Math.PI / 4, s);
  const [qx, qy] = ax(-Math.PI / 4, s);
  return (
    <Svg w={420} h={320} label="The Hadamard gate drawn as a reflection across a line halfway between zero and plus">
      <Arrow x1={cx} y1={cy} x2={cx} y2={cy - s} cls="stroke-quantum" />
      <Arrow x1={cx} y1={cy} x2={cx + s} y2={cy} cls="stroke-quantum" />
      <T x={cx - 12} y={cy - s - 8} cls="fill-quantum">|0⟩</T>
      <T x={cx + s + 8} y={cy + 5} cls="fill-quantum">|1⟩</T>
      <line x1={mx2} y1={my2} x2={mx1} y2={my1} className="stroke-ink-soft" strokeDasharray="5 4" />
      <T x={mx1 + 6} y={my1 + 4} size={11} cls="fill-ink-muted">mirror line (22.5°)</T>
      <Arrow x1={cx} y1={cy} x2={px} y2={py} cls="stroke-collapse" w={3} />
      <T x={px + 8} y={py - 2} cls="fill-collapse">|+⟩</T>
      <Arrow x1={cx} y1={cy} x2={qx} y2={qy} cls="stroke-collapse" w={3} />
      <T x={qx - 40} y={qy - 2} cls="fill-collapse">|−⟩</T>
      <T x={20} y={290} size={12} cls="fill-ink-muted">H sends |0⟩ → |+⟩ and |1⟩ → |−⟩ = (|0⟩ − |1⟩)/√2.</T>
      <T x={20} y={308} size={12} cls="fill-ink-muted">Reflect |0⟩ across the mirror line and you land on |+⟩.</T>
    </Svg>
  );
}

function UnitaryVsNot() {
  return (
    <Svg w={500} h={250} label="A unitary map turns the unit circle into another unit circle while a non unitary map stretches it into an ellipse">
      <g transform="translate(110,110)">
        <circle r={60} fill="none" className="stroke-ink-soft" strokeDasharray="4 4" />
        <circle r={60} fill="none" className="stroke-quantum" strokeWidth={2} transform="rotate(30)" />
        <line x1={0} y1={0} x2={60} y2={0} className="stroke-ink-soft" />
        <Arrow x1={0} y1={0} x2={52} y2={30} cls="stroke-collapse" w={3} />
        <T x={-70} y={95} size={12} cls="fill-quantum" >unitary: length kept</T>
      </g>
      <g transform="translate(370,110)">
        <circle r={60} fill="none" className="stroke-ink-soft" strokeDasharray="4 4" />
        <ellipse rx={92} ry={32} fill="none" className="stroke-collapse" strokeWidth={2} transform="rotate(-20)" />
        <T x={-90} y={95} size={12} cls="fill-collapse">not unitary: lengths change</T>
      </g>
      <T x={250} y={235} size={12} cls="fill-ink-muted" anchor="middle">Unitary maps keep every state vector at length 1.</T>
    </Svg>
  );
}

function MeasureProjection() {
  const cx = 70, cy = 190, s = 150;
  const t = (35 * Math.PI) / 180;
  const px = cx + s * Math.sin(t), py = cy - s * Math.cos(t);
  return (
    <Svg w={500} h={300} label="Projection of a state vector onto the zero and one axes gives the two measurement probabilities">
      <Arrow x1={cx} y1={cy} x2={cx} y2={cy - s - 10} cls="stroke-quantum" />
      <Arrow x1={cx} y1={cy} x2={cx + s + 10} y2={cy} cls="stroke-quantum" />
      <T x={cx + 8} y={cy - s - 6} cls="fill-quantum">|0⟩</T>
      <T x={cx + s + 14} y={cy + 5} cls="fill-quantum">|1⟩</T>
      <Arrow x1={cx} y1={cy} x2={px} y2={py} cls="stroke-collapse" w={3} />
      <T x={px + 8} y={py} cls="fill-collapse">|ψ⟩</T>
      <line x1={px} y1={py} x2={cx} y2={py} className="stroke-ink-soft" strokeDasharray="3 3" />
      <line x1={px} y1={py} x2={px} y2={cy} className="stroke-ink-soft" strokeDasharray="3 3" />
      <T x={cx - 8} y={(py + cy) / 2} size={12} anchor="end">⟨0|ψ⟩</T>
      <T x={(px + cx) / 2 - 18} y={cy + 20} size={12}>⟨1|ψ⟩</T>
      <T x={270} y={90} size={13}>P(0) = |⟨0|ψ⟩|² = cos²θ</T>
      <T x={270} y={115} size={13}>P(1) = |⟨1|ψ⟩|² = sin²θ</T>
      <T x={270} y={150} size={12} cls="fill-ink-muted">cos²θ + sin²θ = 1</T>
      <T x={270} y={170} size={12} cls="fill-ink-muted">(Pythagoras = normalisation)</T>
    </Svg>
  );
}

// Oblique projection used by the Bloch sphere diagrams.
function proj(x: number, y: number, z: number, cx: number, cy: number, R: number) {
  return [cx + R * (y - 0.38 * x), cy - R * (z - 0.3 * x)] as const;
}
function sphereBase(cx: number, cy: number, R: number) {
  const eq: string[] = [];
  const mer: string[] = [];
  for (let i = 0; i <= 72; i++) {
    const a = (i / 72) * 2 * Math.PI;
    const [ex, ey] = proj(Math.cos(a), Math.sin(a), 0, cx, cy, R);
    const [mx, my] = proj(Math.cos(a), 0, Math.sin(a), cx, cy, R);
    eq.push(`${ex.toFixed(1)},${ey.toFixed(1)}`);
    mer.push(`${mx.toFixed(1)},${my.toFixed(1)}`);
  }
  return (
    <g fill="none">
      <circle cx={cx} cy={cy} r={R} className="stroke-quantum" strokeWidth={1.5} />
      <polyline points={eq.join(" ")} className="stroke-quantum" strokeOpacity={0.4} />
      <polyline points={mer.join(" ")} className="stroke-quantum" strokeOpacity={0.25} />
    </g>
  );
}

function BlochAxes() {
  const cx = 190, cy = 160, R = 115;
  const th = (62 * Math.PI) / 180, ph = (48 * Math.PI) / 180;
  const sx = Math.sin(th) * Math.cos(ph), sy = Math.sin(th) * Math.sin(ph), sz = Math.cos(th);
  const [px, py] = proj(sx, sy, sz, cx, cy, R);
  const [fx, fy] = proj(sx, sy, 0, cx, cy, R);
  const [zx, zy] = proj(0, 0, 1.18, cx, cy, R);
  const [yx, yy] = proj(0, 1.2, 0, cx, cy, R);
  const [xx, xy] = proj(1.2, 0, 0, cx, cy, R);
  const [mx, my] = proj(0, 0, -1, cx, cy, R);
  const [ox, oy] = proj(1, 0, 0, cx, cy, R);
  return (
    <Svg w={440} h={330} label="Bloch sphere with x, y and z axes, a state vector, and the angles theta and phi">
      {sphereBase(cx, cy, R)}
      <line x1={cx} y1={cy} x2={zx} y2={zy} className="stroke-ink-soft" />
      <line x1={cx} y1={cy} x2={yx} y2={yy} className="stroke-ink-soft" />
      <line x1={cx} y1={cy} x2={xx} y2={xy} className="stroke-ink-soft" />
      <T x={zx + 6} y={zy + 4} size={12}>z  |0⟩</T>
      <T x={mx + 6} y={my + 14} size={12}>−z  |1⟩</T>
      <T x={yx + 6} y={yy + 4} size={12}>y</T>
      <T x={xx - 14} y={xy + 14} size={12}>x</T>
      <line x1={px} y1={py} x2={fx} y2={fy} className="stroke-ink-soft" strokeDasharray="3 3" />
      <line x1={cx} y1={cy} x2={fx} y2={fy} className="stroke-ink-soft" strokeDasharray="3 3" />
      <Arrow x1={cx} y1={cy} x2={px} y2={py} cls="stroke-collapse" w={3} />
      <circle cx={px} cy={py} r={4} className="fill-collapse" />
      <T x={px + 8} y={py - 6} cls="fill-collapse">|ψ⟩</T>
      <circle cx={ox} cy={oy} r={2.5} className="fill-ink" />
      <T x={20} y={306} size={12} cls="fill-ink-muted">|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩</T>
      <T x={20} y={322} size={12} cls="fill-ink-muted">θ is measured from +z, φ goes around z</T>
    </Svg>
  );
}

function BlochCardinal() {
  const cx = 190, cy = 160, R = 115;
  const pts: { p: [number, number, number]; l: string; dx: number; dy: number }[] = [
    { p: [0, 0, 1], l: "|0⟩", dx: 8, dy: -4 },
    { p: [0, 0, -1], l: "|1⟩", dx: 8, dy: 14 },
    { p: [1, 0, 0], l: "|+⟩", dx: -34, dy: 16 },
    { p: [-1, 0, 0], l: "|−⟩", dx: 8, dy: -6 },
    { p: [0, 1, 0], l: "|+i⟩", dx: 8, dy: 4 },
    { p: [0, -1, 0], l: "|−i⟩", dx: -48, dy: 4 },
  ];
  return (
    <Svg w={440} h={330} label="Bloch sphere with the six standard states at the ends of the three axes">
      {sphereBase(cx, cy, R)}
      {pts.map((q) => {
        const [x, y] = proj(q.p[0], q.p[1], q.p[2], cx, cy, R);
        return (
          <g key={q.l}>
            <circle cx={x} cy={y} r={5} className="fill-collapse" />
            <T x={x + q.dx} y={y + q.dy} size={13}>{q.l}</T>
          </g>
        );
      })}
      <T x={20} y={304} size={12} cls="fill-ink-muted">z: |0⟩, |1⟩ · x: |+⟩, |−⟩ · y: |+i⟩, |−i⟩</T>
      <T x={20} y={320} size={12} cls="fill-ink-muted">Opposite points on the sphere are orthogonal states.</T>
    </Svg>
  );
}

function StateGrowth() {
  const ns = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const x0 = 50, base = 230, bw = 28, gap = 10;
  return (
    <Svg w={440} h={290} label="Bar chart showing the number of amplitudes doubling with each added qubit">
      <line x1={x0 - 6} y1={base} x2={x0 + 10 * (bw + gap)} y2={base} className="stroke-ink-soft" />
      {ns.map((n, i) => {
        const h = Math.max(4, (Math.log2(2 ** n) / 10) * 180);
        return (
          <g key={n}>
            <rect x={x0 + i * (bw + gap)} y={base - h} width={bw} height={h} className="fill-quantum" opacity={0.25 + 0.075 * n} />
            <T x={x0 + i * (bw + gap) + bw / 2} y={base + 16} size={11} anchor="middle" cls="fill-ink-muted">{n}</T>
            <T x={x0 + i * (bw + gap) + bw / 2} y={base - h - 5} size={10} anchor="middle">{2 ** n}</T>
          </g>
        );
      })}
      <T x={x0} y={274} size={12} cls="fill-ink-muted">qubits n → amplitudes 2ⁿ (bar height is log scale)</T>
      <T x={x0} y={18} size={12} cls="fill-collapse">n = 30: 1,073,741,824 amplitudes</T>
      <T x={x0} y={36} size={12} cls="fill-collapse">n = 50: about 1.1 × 10¹⁵ amplitudes</T>
    </Svg>
  );
}

function KroneckerLayout() {
  const cell = (x: number, y: number, w: number, h: number, t: string, cls = "fill-quantum") => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} className={cls} opacity={0.18} />
      <rect x={x} y={y} width={w} height={h} fill="none" className="stroke-quantum" />
      <T x={x + w / 2} y={y + h / 2 + 4} size={12} anchor="middle">{t}</T>
    </g>
  );
  return (
    <Svg w={500} h={260} label="The tensor product of two single qubit vectors gives four amplitudes made of all pairwise products">
      <T x={20} y={55} size={13} cls="fill-collapse">(a₀, a₁)</T>
      <T x={20} y={75} size={13} cls="fill-collapse">⊗ (b₀, b₁)</T>
      <T x={20} y={95} size={13}>=</T>
      {cell(130, 40, 60, 32, "a₀b₀")}
      {cell(130, 72, 60, 32, "a₀b₁")}
      {cell(130, 104, 60, 32, "a₁b₀")}
      {cell(130, 136, 60, 32, "a₁b₁")}
      <T x={205} y={60} size={12} cls="fill-ink-muted">|00⟩</T>
      <T x={205} y={92} size={12} cls="fill-ink-muted">|01⟩</T>
      <T x={205} y={124} size={12} cls="fill-ink-muted">|10⟩</T>
      <T x={205} y={156} size={12} cls="fill-ink-muted">|11⟩</T>
      <T x={250} y={70} size={12}>first qubit changes slowly,</T>
      <T x={250} y={88} size={12}>second qubit changes fast</T>
      <T x={250} y={118} size={12} cls="fill-ink-muted">Each entry is one amplitude</T>
      <T x={250} y={136} size={12} cls="fill-ink-muted">of A times one of B.</T>
      <T x={20} y={230} size={12} cls="fill-ink-muted">Example: (1,0) ⊗ (0,1) = (0,1,0,0) = |01⟩</T>
    </Svg>
  );
}

function BasisTree() {
  const xs = [40, 95, 150, 205, 260, 315, 370, 425];
  return (
    <Svg w={460} h={260} label="Binary tree of three qubits ending in the eight basis states 000 to 111">
      <T x={230} y={22} anchor="middle" size={12} cls="fill-ink-muted">start</T>
      {[115, 345].map((x, i) => (
        <g key={x}>
          <line x1={230} y1={30} x2={x} y2={78} className="stroke-ink-soft" />
          <T x={x} y={96} anchor="middle" size={12} cls="fill-quantum">q₀ = {i}</T>
        </g>
      ))}
      {[67, 162, 297, 392].map((x, i) => (
        <g key={x}>
          <line x1={x < 230 ? 115 : 345} y1={102} x2={x} y2={140} className="stroke-ink-soft" />
          <T x={x} y={156} anchor="middle" size={12} cls="fill-quantum">q₁ = {i % 2}</T>
        </g>
      ))}
      {xs.map((x, i) => {
        const parent = [67, 67, 162, 162, 297, 297, 392, 392][i];
        return (
          <g key={x}>
            <line x1={parent} y1={162} x2={x} y2={196} className="stroke-ink-soft" />
            <rect x={x - 22} y={198} width={44} height={24} rx={4} className="fill-quantum" opacity={0.15} />
            <T x={x} y={215} anchor="middle" size={12}>{`|${i.toString(2).padStart(3, "0")}⟩`}</T>
          </g>
        );
      })}
      <T x={230} y={248} anchor="middle" size={12} cls="fill-ink-muted">3 qubits → 2³ = 8 basis states; the index is the binary number</T>
    </Svg>
  );
}

function BellVsProduct() {
  const grid = (x: number, y: number, vals: string[], hot: number[], title: string, sub: string) => (
    <g>
      <T x={x + 60} y={y - 12} anchor="middle" size={12}>{title}</T>
      {vals.map((v, i) => {
        const cx = x + (i % 2) * 60, cy = y + Math.floor(i / 2) * 60;
        return (
          <g key={i}>
            <rect x={cx} y={cy} width={60} height={60} className={hot.includes(i) ? "fill-collapse" : "fill-quantum"} opacity={hot.includes(i) ? 0.3 : 0.1} />
            <rect x={cx} y={cy} width={60} height={60} fill="none" className="stroke-ink-soft" />
            <T x={cx + 30} y={cy + 34} anchor="middle" size={14}>{v}</T>
          </g>
        );
      })}
      <T x={x + 60} y={y + 142} anchor="middle" size={11} cls="fill-ink-muted">{sub}</T>
    </g>
  );
  return (
    <Svg w={460} h={250} label="Two by two grids of amplitudes for a product state and for a Bell state">
      {grid(40, 40, ["½", "½", "½", "½"], [], "product |+⟩|+⟩", "rows are proportional")}
      {grid(270, 40, ["1/√2", "0", "0", "1/√2"], [0, 3], "Bell state", "no a·b can give this")}
      <T x={20} y={236} size={12} cls="fill-ink-muted">Rows = first qubit (0, 1); columns = second qubit (0, 1).</T>
    </Svg>
  );
}


function BlochShrink() {
  const cx = 190, cy = 150, R = 115, r = 0.55 * R;
  const [tx, ty] = proj(0.35, 0.3, 0.88, cx, cy, R);
  const [mx, my] = proj(0.2, 0.17, 0.5, cx, cy, R);
  return (
    <Svg w={440} h={300} label="A Bloch sphere with a pure state on the surface and a noisy state shorter and inside">
      {sphereBase(cx, cy, R)}
      <circle cx={cx} cy={cy} r={r} fill="none" className="stroke-collapse" strokeDasharray="4 4" />
      <Arrow x1={cx} y1={cy} x2={tx} y2={ty} cls="stroke-quantum" w={2} />
      <circle cx={tx} cy={ty} r={4} className="fill-quantum" />
      <T x={tx + 8} y={ty - 4} size={12} cls="fill-quantum">pure, |r| = 1</T>
      <Arrow x1={cx} y1={cy} x2={mx} y2={my} cls="stroke-collapse" w={3} />
      <circle cx={mx} cy={my} r={4} className="fill-collapse" />
      <line x1={mx} y1={my} x2={308} y2={98} className="stroke-collapse" strokeDasharray="2 3" />
      <T x={312} y={100} size={12} cls="fill-collapse">mixed, |r| &lt; 1</T>
      <circle cx={cx} cy={cy} r={3} className="fill-ink" />
      <T x={cx + 6} y={cy + 30} size={11} cls="fill-ink-muted">centre: I/2</T>
      <T x={20} y={288} size={12} cls="fill-ink-muted">Noise shortens the Bloch vector toward the centre.</T>
    </Svg>
  );
}

function GhzW() {
  const labels = ["000", "001", "010", "011", "100", "101", "110", "111"];
  const bars = (x0: number, vals: number[], title: string, sub: string) => (
    <g>
      <T x={x0 + 100} y={22} anchor="middle" size={12}>{title}</T>
      {vals.map((v, i) => {
        const h = v * 120;
        return (
          <g key={i}>
            <rect x={x0 + i * 24} y={170 - h} width={18} height={h} className={v > 0 ? "fill-collapse" : "fill-ink-soft"} opacity={v > 0 ? 0.75 : 0.25} />
            <T x={x0 + i * 24 + 9} y={186} size={8} anchor="middle" cls="fill-ink-muted">{labels[i]}</T>
          </g>
        );
      })}
      <T x={x0 + 100} y={210} anchor="middle" size={11} cls="fill-ink-muted">{sub}</T>
    </g>
  );
  return (
    <Svg w={520} h={240} label="Amplitude bars for the three qubit GHZ state and W state over the eight basis states">
      <line x1={25} y1={170} x2={495} y2={170} className="stroke-ink-soft" />
      {bars(20, [0.707, 0, 0, 0, 0, 0, 0, 0.707], "GHZ: (|000⟩ + |111⟩)/√2", "two equal peaks")}
      {bars(290, [0, 0.577, 0.577, 0, 0.577, 0, 0, 0], "W: (|001⟩+|010⟩+|100⟩)/√3", "three equal peaks")}
      <T x={20} y={232} size={11} cls="fill-ink-muted">Bar height is amplitude. Labels are qubit strings.</T>
    </Svg>
  );
}

const registry: Record<LessonDiagramId, () => ReactElement> = {
  "complex-plane": ComplexPlane,
  "phase-circle": PhaseCircle,
  "basis-plane": BasisPlane,
  "reflection-h": ReflectionH,
  "unitary-vs-not": UnitaryVsNot,
  "measure-projection": MeasureProjection,
  "bloch-axes": BlochAxes,
  "bloch-cardinal": BlochCardinal,
  "state-growth": StateGrowth,
  "kronecker-layout": KroneckerLayout,
  "basis-tree": BasisTree,
  "bell-vs-product": BellVsProduct,
  "bloch-shrink": BlochShrink,
  "ghz-w": GhzW,
};

export function LessonDiagram({ id, caption }: { id: LessonDiagramId; caption: string }) {
  const D = registry[id];
  if (!D) return null;
  return (
    <figure className="my-8 rounded-xl border border-line bg-surface p-4">
      <D />
      <figcaption className="mt-3 text-sm text-ink-muted text-center">{caption}</figcaption>
    </figure>
  );
}
