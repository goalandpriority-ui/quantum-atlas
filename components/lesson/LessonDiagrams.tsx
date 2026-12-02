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

function QcTimeline() {
  const ev = [
    ["1982", "Feynman", "simulate physics"],
    ["1985", "Deutsch", "universal QC"],
    ["1994", "Shor", "factoring"],
    ["1996", "Grover", "search"],
    ["2019", "Sycamore", "sampling"],
    ["2024", "Willow", "below threshold"],
    ["2025", "Echoes", "verifiable"],
  ];
  return (
    <Svg w={600} h={230} label="Timeline of quantum computing milestones from 1982 to 2025">
      <line x1={25} y1={115} x2={575} y2={115} className="stroke-ink-soft" strokeWidth={2} />
      {ev.map((e, i) => {
        const x = 55 + i * 82;
        const up = i % 2 === 0;
        return (
          <g key={e[0]}>
            <circle cx={x} cy={115} r={6} className={i < 4 ? "fill-quantum" : "fill-collapse"} />
            <line x1={x} y1={up ? 109 : 121} x2={x} y2={up ? 80 : 150} className="stroke-line" />
            <T x={x} y={up ? 66 : 168} size={13} anchor="middle" cls="fill-ink">{e[0]}</T>
            <T x={x} y={up ? 50 : 184} size={12} anchor="middle" cls="fill-ink">{e[1]}</T>
            <T x={x} y={up ? 34 : 200} size={10} anchor="middle" cls="fill-ink-muted">{e[2]}</T>
          </g>
        );
      })}
      <T x={25} y={222} size={11} cls="fill-ink-muted">Blue: theory. Orange: experiments. Dates of first public result.</T>
    </Svg>
  );
}

function AmplitudeInterference() {
  return (
    <Svg w={560} h={260} label="Two amplitudes adding in phase to a large amplitude, and adding out of phase to zero">
      <T x={140} y={22} size={13} anchor="middle" cls="fill-ink">In phase: constructive</T>
      <T x={420} y={22} size={13} anchor="middle" cls="fill-ink">Out of phase: destructive</T>
      <line x1={280} y1={34} x2={280} y2={240} className="stroke-line" strokeDasharray="4 4" />
      <Arrow x1={40} y1={70} x2={120} y2={70} cls="stroke-quantum" w={3} />
      <T x={40} y={60} size={12} cls="fill-quantum">path A: +1</T>
      <Arrow x1={120} y1={110} x2={200} y2={110} cls="stroke-quantum" w={3} />
      <T x={120} y={100} size={12} cls="fill-quantum">path B: +1</T>
      <Arrow x1={40} y1={160} x2={200} y2={160} cls="stroke-collapse" w={4} />
      <T x={40} y={150} size={12} cls="fill-collapse">sum: 2</T>
      <T x={40} y={190} size={12} cls="fill-ink">probability ∝ 2² = 4</T>
      <T x={40} y={210} size={11} cls="fill-ink-muted">(twice what two separate</T>
      <T x={40} y={226} size={11} cls="fill-ink-muted"> probabilities of 1 would give)</T>
      <Arrow x1={320} y1={70} x2={400} y2={70} cls="stroke-quantum" w={3} />
      <T x={320} y={60} size={12} cls="fill-quantum">path A: +1</T>
      <Arrow x1={400} y1={110} x2={320} y2={110} cls="stroke-quantum" w={3} />
      <T x={330} y={128} size={12} cls="fill-quantum">path B: −1</T>
      <circle cx={320} cy={160} r={5} className="fill-collapse" />
      <T x={332} y={164} size={12} cls="fill-collapse">sum: 0</T>
      <T x={320} y={190} size={12} cls="fill-ink">probability ∝ 0² = 0</T>
      <T x={320} y={210} size={11} cls="fill-ink-muted">The outcome never happens,</T>
      <T x={320} y={226} size={11} cls="fill-ink-muted">though each path alone allows it.</T>
    </Svg>
  );
}

function QcStack() {
  const layers = [
    ["Application", "chemistry, materials, cryptanalysis"],
    ["Algorithm", "Shor, Grover, quantum simulation"],
    ["Logical qubits + error correction", "codes, syndrome decoding"],
    ["Control + compilation", "pulses, classical real-time electronics"],
    ["Physical qubits", "chip or atoms, cryogenics or vacuum"],
  ];
  return (
    <Svg w={560} h={290} label="Layers of a quantum computer from physical qubits up to applications">
      {layers.map((l, i) => {
        const y = 14 + i * 52;
        const hot = i >= 2;
        return (
          <g key={l[0]}>
            <rect x={20} y={y} width={350} height={42} rx={6} className={hot ? "fill-collapse" : "fill-quantum"} fillOpacity={0.14} stroke="none" />
            <rect x={20} y={y} width={350} height={42} rx={6} fill="none" className={hot ? "stroke-collapse" : "stroke-quantum"} />
            <T x={32} y={y + 18} size={13} cls="fill-ink">{l[0]}</T>
            <T x={32} y={y + 34} size={11} cls="fill-ink-muted">{l[1]}</T>
          </g>
        );
      })}
      <path d="M 384 120 L 392 120 L 392 270 L 384 270" fill="none" className="stroke-collapse" strokeWidth={2} />
      <T x={400} y={186} size={12} cls="fill-collapse">Today’s</T>
      <T x={400} y={202} size={12} cls="fill-collapse">bottleneck</T>
      <T x={400} y={224} size={10} cls="fill-ink-muted">error rates and</T>
      <T x={400} y={238} size={10} cls="fill-ink-muted">qubit counts</T>
    </Svg>
  );
}

function ErrorThreshold() {
  const x0 = 60, y0 = 230, W = 380, H = 170;
  const pts = (f: (t: number) => number) =>
    Array.from({ length: 21 }, (_, i) => {
      const t = i / 20;
      return `${(x0 + t * W).toFixed(1)},${(y0 - f(t) * H).toFixed(1)}`;
    }).join(" ");
  return (
    <Svg w={500} h={290} label="Logical error against code size: falling below threshold, rising above it">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={y0} x2={x0} y2={40} className="stroke-ink-soft" />
      <T x={x0 + W / 2} y={262} size={12} anchor="middle" cls="fill-ink-muted">code size (more physical qubits) →</T>
      <T x={14} y={46} size={12} cls="fill-ink-muted">logical error</T>
      <polyline points={pts((t) => 0.55 * Math.exp(-2.6 * t) + 0.02)} fill="none" className="stroke-quantum" strokeWidth={3} />
      <polyline points={pts((t) => 0.55 + 0.4 * t)} fill="none" className="stroke-collapse" strokeWidth={3} />
      <T x={x0 + 150} y={160} size={12} cls="fill-quantum">physical error below threshold</T>
      <T x={x0 + 150} y={176} size={11} cls="fill-quantum">bigger code, fewer errors</T>
      <T x={x0 + 12} y={58} size={12} cls="fill-collapse">physical error above threshold</T>
      <T x={x0 + 12} y={74} size={11} cls="fill-collapse">bigger code, more errors</T>
      <T x={20} y={282} size={11} cls="fill-ink-muted">Schematic curves, not measured data.</T>
    </Svg>
  );
}

function EnergyLevels() {
  const lv = [
    { y: 230, l: "E0", note: "|0⟩" },
    { y: 170, l: "E1", note: "|1⟩" },
    { y: 120, l: "E2", note: "unused" },
    { y: 78, l: "E3", note: "unused" },
  ];
  return (
    <Svg w={500} h={270} label="Energy ladder with the lowest two levels chosen as the qubit and higher levels unused">
      {lv.map((v, i) => (
        <g key={v.l}>
          <line x1={90} y1={v.y} x2={260} y2={v.y} className={i < 2 ? "stroke-quantum" : "stroke-ink-soft"} strokeWidth={i < 2 ? 3 : 2} />
          <T x={60} y={v.y + 4} size={12} cls="fill-ink-muted" anchor="end">{v.l}</T>
          <T x={270} y={v.y + 4} size={12} cls={i < 2 ? "fill-quantum" : "fill-ink-muted"}>{v.note}</T>
        </g>
      ))}
      <Arrow x1={175} y1={226} x2={175} y2={174} cls="stroke-collapse" w={2} />
      <T x={185} y={204} size={12} cls="fill-collapse">f₀₁ = (E1 − E0)/h</T>
      <path d="M 340 238 L 348 238 L 348 160 L 340 160" fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={356} y={196} size={12} cls="fill-quantum">the qubit</T>
      <T x={90} y={256} size={11} cls="fill-ink-muted">Spacing shrinks upward, so a pulse at f₀₁ misses E1 → E2.</T>
    </Svg>
  );
}

function T1Decay() {
  const curve = (x0: number, f: (t: number) => number, W: number, y0: number, H: number) =>
    Array.from({ length: 81 }, (_, i) => {
      const t = (i / 80) * 4;
      return `${(x0 + (t / 4) * W).toFixed(1)},${(y0 - f(t) * H).toFixed(1)}`;
    }).join(" ");
  return (
    <Svg w={560} h={260} label="Exponential T1 decay curve and an oscillating dephasing signal with a decaying envelope">
      <T x={130} y={20} size={13} anchor="middle" cls="fill-ink">T1: excited population</T>
      <T x={430} y={20} size={13} anchor="middle" cls="fill-ink">T2: Ramsey signal</T>
      <line x1={30} y1={200} x2={240} y2={200} className="stroke-ink-soft" />
      <line x1={30} y1={200} x2={30} y2={40} className="stroke-ink-soft" />
      <polyline points={curve(30, (t) => Math.exp(-t), 200, 200, 150)} fill="none" className="stroke-collapse" strokeWidth={3} />
      <line x1={80} y1={200} x2={80} y2={200 - 150 * Math.exp(-1)} className="stroke-line" strokeDasharray="3 3" />
      <circle cx={80} cy={200 - 150 * Math.exp(-1)} r={4} className="fill-quantum" />
      <T x={86} y={200 - 150 * Math.exp(-1) - 8} size={11} cls="fill-quantum">37% at t = T1</T>
      <T x={80} y={218} size={11} anchor="middle" cls="fill-ink-muted">T1</T>
      <T x={135} y={240} size={11} anchor="middle" cls="fill-ink-muted">time →</T>
      <line x1={310} y1={120} x2={540} y2={120} className="stroke-ink-soft" />
      <polyline
        points={Array.from({ length: 161 }, (_, i) => {
          const t = (i / 160) * 4;
          const v = Math.exp(-t / 1.5) * Math.cos(2 * Math.PI * 3 * (t / 4) * 1.6);
          return `${(310 + (t / 4) * 230).toFixed(1)},${(120 - v * 70).toFixed(1)}`;
        }).join(" ")}
        fill="none"
        className="stroke-quantum"
        strokeWidth={2}
      />
      <polyline points={curve(310, (t) => Math.exp(-t / 1.5), 230, 120, 70)} fill="none" className="stroke-collapse" strokeDasharray="4 3" />
      <T x={430} y={218} size={11} anchor="middle" cls="fill-ink-muted">envelope decays with T2 (≤ 2·T1)</T>
      <T x={430} y={240} size={11} anchor="middle" cls="fill-ink-muted">time →</T>
    </Svg>
  );
}

function NoCloning() {
  return (
    <Svg w={560} h={270} label="A hypothetical quantum copier that fails for non-orthogonal states">
      <T x={20} y={64} size={14} cls="fill-ink">|ψ⟩</T>
      <T x={20} y={114} size={14} cls="fill-ink">|0⟩</T>
      <Arrow x1={52} y1={60} x2={170} y2={60} cls="stroke-ink" w={2} />
      <Arrow x1={52} y1={110} x2={170} y2={110} cls="stroke-ink" w={2} />
      <rect x={170} y={36} width={110} height={100} rx={8} fill="none" className="stroke-collapse" strokeWidth={2} strokeDasharray="6 4" />
      <T x={225} y={82} size={13} anchor="middle" cls="fill-collapse">copier U</T>
      <T x={225} y={100} size={11} anchor="middle" cls="fill-collapse">(impossible)</T>
      <Arrow x1={280} y1={60} x2={400} y2={60} cls="stroke-ink" w={2} />
      <Arrow x1={280} y1={110} x2={400} y2={110} cls="stroke-ink" w={2} />
      <T x={410} y={64} size={14} cls="fill-ink">|ψ⟩</T>
      <T x={410} y={114} size={14} cls="fill-ink">|ψ⟩</T>
      <T x={20} y={172} size={13} cls="fill-quantum">Works: |0⟩ and |1⟩ (orthogonal), like a classical bit.</T>
      <T x={20} y={196} size={13} cls="fill-collapse">Fails: |0⟩ and |+⟩ together, since ⟨0|+⟩ = 1/√2.</T>
      <T x={20} y={228} size={12} cls="fill-ink-muted">Reason: unitaries keep inner products. Copying would need</T>
      <T x={20} y={246} size={12} cls="fill-ink-muted">⟨ψ|φ⟩ = ⟨ψ|φ⟩², which only holds for 0 or 1.</T>
    </Svg>
  );
}

function BitQubitSpace() {
  const cx = 360, cy = 148, R = 80;
  const [px, py] = proj(0.45, 0.5, 0.65, cx, cy, R);
  return (
    <Svg w={520} h={275} label="A bit has two possible states while a qubit has a whole sphere of states">
      <T x={110} y={24} size={13} anchor="middle" cls="fill-ink">Bit: 2 states</T>
      <circle cx={60} cy={130} r={16} fill="none" className="stroke-ink" strokeWidth={2} />
      <T x={60} y={135} size={14} anchor="middle" cls="fill-ink">0</T>
      <circle cx={160} cy={130} r={16} className="fill-collapse" />
      <T x={160} y={135} size={14} anchor="middle" cls="fill-ink">1</T>
      <T x={110} y={190} size={11} anchor="middle" cls="fill-ink-muted">nothing in between</T>
      <line x1={238} y1={30} x2={238} y2={240} className="stroke-line" strokeDasharray="4 4" />
      <T x={360} y={24} size={13} anchor="middle" cls="fill-ink">Qubit: a sphere of states</T>
      {sphereBase(cx, cy, R)}
      <Arrow x1={cx} y1={cy} x2={px} y2={py} cls="stroke-collapse" w={3} />
      <circle cx={px} cy={py} r={4} className="fill-collapse" />
      <T x={cx - 8} y={cy - R - 8} size={12} anchor="end" cls="fill-ink">|0⟩</T>
      <T x={cx - 8} y={cy + R + 16} size={12} anchor="end" cls="fill-ink">|1⟩</T>
      <T x={360} y={266} size={11} anchor="middle" cls="fill-ink-muted">measurement still returns only 0 or 1</T>
    </Svg>
  );
}

function Holevo() {
  return (
    <Svg w={520} h={290} label="A funnel showing 2 to the n amplitudes described but only n bits read out">
      <polygon points="40,40 480,40 330,190 190,190" className="fill-quantum" fillOpacity={0.14} />
      <polygon points="40,40 480,40 330,190 190,190" fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={260} y={72} size={14} anchor="middle" cls="fill-ink">n qubits</T>
      <T x={260} y={94} size={12} anchor="middle" cls="fill-ink-muted">described by 2ⁿ complex amplitudes</T>
      <T x={260} y={126} size={11} anchor="middle" cls="fill-ink-muted">e.g. n = 50: about 10¹⁵ amplitudes</T>
      <T x={260} y={176} size={12} anchor="middle" cls="fill-quantum">measurement</T>
      <Arrow x1={260} y1={192} x2={260} y2={232} cls="stroke-collapse" w={3} />
      <rect x={180} y={236} width={160} height={36} rx={6} fill="none" className="stroke-collapse" strokeWidth={2} />
      <T x={260} y={259} size={14} anchor="middle" cls="fill-collapse">n classical bits</T>
      <T x={352} y={259} size={11} cls="fill-ink-muted">at most (Holevo)</T>
    </Svg>
  );
}

function Superdense() {
  return (
    <Svg w={600} h={290} label="Superdense coding: Alice and Bob share a Bell pair, Alice sends one qubit, Bob recovers two bits">
      <rect x={235} y={20} width={130} height={44} rx={8} fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={300} y={40} size={12} anchor="middle" cls="fill-quantum">Bell pair source</T>
      <T x={300} y={56} size={11} anchor="middle" cls="fill-ink-muted">(|00⟩ + |11⟩)/√2</T>
      <Arrow x1={260} y1={66} x2={110} y2={110} cls="stroke-quantum" w={2} />
      <Arrow x1={340} y1={66} x2={490} y2={110} cls="stroke-quantum" w={2} />
      <rect x={30} y={112} width={150} height={92} rx={8} fill="none" className="stroke-ink" strokeWidth={2} />
      <T x={105} y={134} size={13} anchor="middle" cls="fill-ink">Alice</T>
      <T x={105} y={154} size={11} anchor="middle" cls="fill-ink-muted">bits 00 → I</T>
      <T x={105} y={170} size={11} anchor="middle" cls="fill-ink-muted">01 → X, 10 → Z</T>
      <T x={105} y={186} size={11} anchor="middle" cls="fill-ink-muted">11 → ZX</T>
      <rect x={420} y={112} width={150} height={92} rx={8} fill="none" className="stroke-ink" strokeWidth={2} />
      <T x={495} y={134} size={13} anchor="middle" cls="fill-ink">Bob</T>
      <T x={495} y={154} size={11} anchor="middle" cls="fill-ink-muted">CNOT, then H,</T>
      <T x={495} y={170} size={11} anchor="middle" cls="fill-ink-muted">then measure both</T>
      <T x={495} y={186} size={11} anchor="middle" cls="fill-collapse">reads 2 bits</T>
      <Arrow x1={180} y1={158} x2={420} y2={158} cls="stroke-collapse" w={3} />
      <T x={300} y={148} size={12} anchor="middle" cls="fill-collapse">1 qubit sent</T>
      <T x={300} y={248} size={12} anchor="middle" cls="fill-ink-muted">1 qubit sent + 1 pre-shared half = 2 qubits used for 2 bits.</T>
      <T x={300} y={268} size={12} anchor="middle" cls="fill-ink-muted">This is consistent with the Holevo bound.</T>
    </Svg>
  );
}

function MzInterferometer() {
  return (
    <Svg w={460} h={270} label="Mach-Zehnder interferometer: beam splitter, two arms with a phase shift in one, second beam splitter, two detectors">
      <rect x={88} y={178} width={24} height={24} className="stroke-quantum" fill="none" strokeWidth={2} />
      <line x1={88} y1={202} x2={112} y2={178} className="stroke-quantum" />
      <T x={100} y={222} size={11} anchor="middle" cls="fill-ink-muted">BS1</T>
      <rect x={288} y={58} width={24} height={24} className="stroke-quantum" fill="none" strokeWidth={2} />
      <line x1={288} y1={82} x2={312} y2={58} className="stroke-quantum" />
      <T x={332} y={50} size={11} cls="fill-ink-muted">BS2</T>
      <line x1={90} y1={72} x2={110} y2={68} className="stroke-ink" strokeWidth={4} />
      <T x={70} y={64} size={11} anchor="middle" cls="fill-ink-muted">M</T>
      <line x1={290} y1={192} x2={310} y2={188} className="stroke-ink" strokeWidth={4} />
      <T x={330} y={200} size={11} cls="fill-ink-muted">M</T>
      <Arrow x1={20} y1={190} x2={86} y2={190} cls="stroke-collapse" w={3} />
      <T x={20} y={176} size={12} cls="fill-collapse">photon</T>
      <line x1={112} y1={190} x2={288} y2={190} className="stroke-collapse" strokeWidth={2} />
      <line x1={300} y1={190} x2={300} y2={84} className="stroke-collapse" strokeWidth={2} />
      <line x1={100} y1={176} x2={100} y2={70} className="stroke-quantum" strokeWidth={2} />
      <line x1={100} y1={70} x2={286} y2={70} className="stroke-quantum" strokeWidth={2} />
      <rect x={170} y={176} width={60} height={28} rx={4} className="fill-collapse" fillOpacity={0.15} stroke="none" />
      <rect x={170} y={176} width={60} height={28} rx={4} fill="none" className="stroke-collapse" />
      <T x={200} y={195} size={13} anchor="middle" cls="fill-collapse">phase φ</T>
      <Arrow x1={314} y1={70} x2={400} y2={70} cls="stroke-ink" w={2} />
      <T x={406} y={74} size={13} cls="fill-ink">D0</T>
      <Arrow x1={300} y1={56} x2={300} y2={18} cls="stroke-ink" w={2} />
      <T x={308} y={24} size={13} cls="fill-ink">D1</T>
      <T x={12} y={256} size={11} cls="fill-ink-muted">P(D0) = cos²(φ/2), P(D1) = sin²(φ/2). Equivalent to H, phase, H.</T>
    </Svg>
  );
}

function PureVsMixed() {
  const panel = (x0: number, y0: number, title: string, vals: [number, number], labs: [string, string]) => (
    <g>
      <T x={x0 + 70} y={y0 - 20} size={11} anchor="middle" cls="fill-ink-muted">{title}</T>
      <line x1={x0} y1={y0 + 60} x2={x0 + 140} y2={y0 + 60} className="stroke-ink-soft" />
      {vals.map((v, i) => (
        <g key={i}>
          <rect x={x0 + 20 + i * 60} y={y0 + 60 - v * 56} width={40} height={Math.max(v * 56, 0.5)} className={i === 0 ? "fill-quantum" : "fill-collapse"} fillOpacity={0.8} />
          <T x={x0 + 40 + i * 60} y={y0 + 76} size={11} anchor="middle" cls="fill-ink">{labs[i]}</T>
          <T x={x0 + 40 + i * 60} y={y0 + 60 - v * 56 - 4} size={10} anchor="middle" cls="fill-ink-muted">{v}</T>
        </g>
      ))}
    </g>
  );
  return (
    <Svg w={520} h={295} label="Bar charts comparing the plus state with a fifty-fifty mixture in the Z and X measurement bases">
      <T x={190} y={20} size={13} anchor="middle" cls="fill-ink">Superposition |+⟩</T>
      <T x={400} y={20} size={13} anchor="middle" cls="fill-ink">50/50 mixture of |0⟩ and |1⟩</T>
      <T x={14} y={118} size={11} cls="fill-ink-muted">Z basis</T>
      <T x={14} y={238} size={11} cls="fill-ink-muted">X basis</T>
      {panel(120, 76, "outcomes 0 / 1", [0.5, 0.5], ["0", "1"])}
      {panel(330, 76, "outcomes 0 / 1", [0.5, 0.5], ["0", "1"])}
      {panel(120, 196, "outcomes + / −", [1, 0], ["+", "−"])}
      {panel(330, 196, "outcomes + / −", [0.5, 0.5], ["+", "−"])}
    </Svg>
  );
}

function Grover4() {
  const bars = (x0: number, vals: number[], title: string) => (
    <g>
      <T x={x0 + 70} y={22} size={12} anchor="middle" cls="fill-ink">{title}</T>
      <line x1={x0} y1={120} x2={x0 + 140} y2={120} className="stroke-ink-soft" />
      {vals.map((v, i) => (
        <g key={i}>
          <rect x={x0 + 8 + i * 32} y={v >= 0 ? 120 - v * 80 : 120} width={22} height={Math.max(Math.abs(v) * 80, 0.5)} className={i === 3 ? "fill-collapse" : "fill-quantum"} fillOpacity={0.8} />
          <T x={x0 + 19 + i * 32} y={176} size={10} anchor="middle" cls="fill-ink-muted">{["00", "01", "10", "11"][i]}</T>
        </g>
      ))}
    </g>
  );
  return (
    <Svg w={540} h={240} label="Grover search on four items: amplitudes after Hadamards, after the oracle, and after inversion about the mean">
      {bars(15, [0.5, 0.5, 0.5, 0.5], "1. equal amplitudes")}
      {bars(195, [0.5, 0.5, 0.5, -0.5], "2. oracle flips 11")}
      {bars(375, [0, 0, 0, 1], "3. invert about mean")}
      <T x={15} y={206} size={11} cls="fill-ink-muted">Bar height is amplitude (signed). After step 3 the probability of 11 is 1.</T>
      <T x={15} y={224} size={11} cls="fill-ink-muted">Mean after step 2 is ¼; each amplitude a becomes 2·¼ − a.</T>
    </Svg>
  );
}

function BellCircuit() {
  return (
    <Svg w={460} h={215} label="Quantum circuit: Hadamard on qubit 1 then CNOT with qubit 1 as control, producing a Bell state">
      <T x={14} y={69} size={14} cls="fill-ink">|0⟩</T>
      <T x={14} y={139} size={14} cls="fill-ink">|0⟩</T>
      <line x1={50} y1={65} x2={100} y2={65} className="stroke-ink" strokeWidth={1.5} />
      <line x1={136} y1={65} x2={400} y2={65} className="stroke-ink" strokeWidth={1.5} />
      <line x1={50} y1={135} x2={400} y2={135} className="stroke-ink" strokeWidth={1.5} />
      <rect x={100} y={47} width={36} height={36} className="fill-quantum" fillOpacity={0.15} stroke="none" />
      <rect x={100} y={47} width={36} height={36} fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={118} y={71} size={15} anchor="middle" cls="fill-ink">H</T>
      <circle cx={230} cy={65} r={6} className="fill-ink" />
      <line x1={230} y1={65} x2={230} y2={153} className="stroke-ink" strokeWidth={2} />
      <circle cx={230} cy={135} r={16} fill="none" className="stroke-ink" strokeWidth={2} />
      <line x1={214} y1={135} x2={246} y2={135} className="stroke-ink" strokeWidth={2} />
      <T x={118} y={110} size={10} anchor="middle" cls="fill-ink-muted">(|0⟩+|1⟩)|0⟩/√2</T>
      <T x={330} y={110} size={13} anchor="middle" cls="fill-collapse">(|00⟩+|11⟩)/√2</T>
      <T x={330} y={126} size={11} anchor="middle" cls="fill-collapse">Bell state Φ⁺</T>
      <T x={14} y={186} size={11} cls="fill-ink-muted">Time runs left to right.</T>
      <T x={14} y={202} size={11} cls="fill-ink-muted">H makes a superposition; CNOT ties qubit 2 to it.</T>
    </Svg>
  );
}

function ChshSetup() {
  return (
    <Svg w={540} h={245} label="CHSH experiment: a source sends one particle to Alice and one to Bob, each chooses one of two settings and records plus or minus one">
      <circle cx={270} cy={110} r={34} fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={270} y={106} size={12} anchor="middle" cls="fill-quantum">source</T>
      <T x={270} y={122} size={10} anchor="middle" cls="fill-ink-muted">entangled pair</T>
      <Arrow x1={236} y1={110} x2={150} y2={110} cls="stroke-quantum" w={2} />
      <Arrow x1={304} y1={110} x2={390} y2={110} cls="stroke-quantum" w={2} />
      <rect x={20} y={70} width={130} height={80} rx={8} fill="none" className="stroke-ink" strokeWidth={2} />
      <T x={85} y={92} size={13} anchor="middle" cls="fill-ink">Alice</T>
      <T x={85} y={112} size={11} anchor="middle" cls="fill-ink-muted">picks a or a′</T>
      <T x={85} y={132} size={11} anchor="middle" cls="fill-collapse">result A = ±1</T>
      <rect x={390} y={70} width={130} height={80} rx={8} fill="none" className="stroke-ink" strokeWidth={2} />
      <T x={455} y={92} size={13} anchor="middle" cls="fill-ink">Bob</T>
      <T x={455} y={112} size={11} anchor="middle" cls="fill-ink-muted">picks b or b′</T>
      <T x={455} y={132} size={11} anchor="middle" cls="fill-collapse">result B = ±1</T>
      <T x={270} y={196} size={12} anchor="middle" cls="fill-ink">S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′)</T>
      <T x={270} y={216} size={11} anchor="middle" cls="fill-ink-muted">Settings are chosen at random,</T>
      <T x={270} y={232} size={11} anchor="middle" cls="fill-ink-muted">far apart, too fast for any signal between them.</T>
    </Svg>
  );
}

function ChshBound() {
  const x0 = 200, sc = 80;
  const rows = [
    { l: "Local hidden variables", v: 2, c: "fill-ink-soft" },
    { l: "Quantum mechanics", v: 2.828, c: "fill-collapse" },
    { l: "No-signalling maximum", v: 4, c: "fill-quantum" },
  ];
  return (
    <Svg w={580} h={225} label="Bar chart of the largest value of the CHSH quantity: 2 for local models, 2 root 2 for quantum, 4 for any no-signalling theory">
      <line x1={x0} y1={30} x2={x0} y2={170} className="stroke-ink-soft" />
      {rows.map((r, i) => (
        <g key={r.l}>
          <rect x={x0} y={40 + i * 44} width={r.v * sc} height={28} className={r.c} fillOpacity={0.8} />
          <T x={x0 - 8} y={59 + i * 44} size={11} anchor="end" cls="fill-ink">{r.l}</T>
          <T x={x0 + r.v * sc + 8} y={59 + i * 44} size={12} cls="fill-ink">{r.v === 2.828 ? "2√2 ≈ 2.83" : r.v}</T>
        </g>
      ))}
      <T x={20} y={192} size={11} cls="fill-ink-muted">Largest possible S in each kind of theory.</T>
      <T x={20} y={210} size={11} cls="fill-ink-muted">The Delft experiment measured 2.42 ± 0.20.</T>
    </Svg>
  );
}

function CorrelationCurve() {
  const x0 = 60, y0 = 130, W = 380, H = 90;
  const px = (d: number) => x0 + (d / Math.PI) * W;
  const py = (e: number) => y0 - e * H;
  const q = Array.from({ length: 61 }, (_, i) => {
    const d = (i / 60) * Math.PI;
    return `${px(d).toFixed(1)},${py(Math.cos(d)).toFixed(1)}`;
  }).join(" ");
  return (
    <Svg w={500} h={300} label="Correlation against angle: quantum cosine curve versus the straight-line local model">
      <line x1={x0} y1={y0} x2={x0 + W + 6} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={py(1) - 8} x2={x0} y2={py(-1) + 8} className="stroke-ink-soft" />
      <polyline points={q} fill="none" className="stroke-collapse" strokeWidth={3} />
      <line x1={px(0)} y1={py(1)} x2={px(Math.PI)} y2={py(-1)} className="stroke-quantum" strokeWidth={3} strokeDasharray="6 4" />
      <line x1={px(Math.PI / 4)} y1={py(0.5)} x2={px(Math.PI / 4)} y2={py(0.7071)} className="stroke-ink" strokeWidth={2} />
      <circle cx={px(Math.PI / 4)} cy={py(0.7071)} r={4} className="fill-collapse" />
      <circle cx={px(Math.PI / 4)} cy={py(0.5)} r={4} className="fill-quantum" />
      <T x={px(Math.PI / 4) + 10} y={py(0.7071) - 6} size={11} cls="fill-collapse">quantum 0.707</T>
      <T x={px(Math.PI / 4) + 10} y={py(0.5) + 34} size={11} cls="fill-quantum">local model 0.5</T>
      <T x={x0 - 8} y={py(1) + 4} size={11} anchor="end" cls="fill-ink-muted">+1</T>
      <T x={x0 - 8} y={py(-1) + 4} size={11} anchor="end" cls="fill-ink-muted">−1</T>
      {[0, 0.5, 1].map((f) => (
        <T key={f} x={px(f * Math.PI)} y={y0 + 16} size={10} anchor="middle" cls="fill-ink-muted">{["0°", "90°", "180°"][f * 2]}</T>
      ))}
      <T x={x0 + W / 2} y={y0 + 118} size={11} anchor="middle" cls="fill-ink-muted">angle between the two measurement directions</T>
      <T x={x0 + 6} y={y0 + 140} size={11} cls="fill-collapse">solid: quantum, cos δ</T>
      <T x={x0 + 6} y={y0 + 158} size={11} cls="fill-quantum">dashed: best local model, 1 − 2δ/π</T>
    </Svg>
  );
}

function CnotTruth() {
  const rows = [["00", "00"], ["01", "01"], ["10", "11"], ["11", "10"]];
  return (
    <Svg w={500} h={220} label="CNOT circuit symbol and truth table">
      <T x={14} y={69} size={13} cls="fill-ink">control</T>
      <T x={14} y={139} size={13} cls="fill-ink">target</T>
      <line x1={80} y1={65} x2={200} y2={65} className="stroke-ink" strokeWidth={1.5} />
      <line x1={80} y1={135} x2={200} y2={135} className="stroke-ink" strokeWidth={1.5} />
      <circle cx={140} cy={65} r={6} className="fill-ink" />
      <line x1={140} y1={65} x2={140} y2={151} className="stroke-ink" strokeWidth={2} />
      <circle cx={140} cy={135} r={16} fill="none" className="stroke-ink" strokeWidth={2} />
      <line x1={124} y1={135} x2={156} y2={135} className="stroke-ink" strokeWidth={2} />
      <T x={290} y={30} size={12} cls="fill-ink-muted">input</T>
      <T x={390} y={30} size={12} cls="fill-ink-muted">output</T>
      {rows.map((r, i) => (
        <g key={r[0]}>
          <T x={290} y={60 + i * 30} size={14} cls="fill-ink">{r[0]}</T>
          <T x={350} y={60 + i * 30} size={14} cls="fill-ink-muted">→</T>
          <T x={390} y={60 + i * 30} size={14} cls={r[0] !== r[1] ? "fill-collapse" : "fill-ink"}>{r[1]}</T>
        </g>
      ))}
      <T x={14} y={200} size={11} cls="fill-ink-muted">Target flips only when control = 1. First bit is the control.</T>
    </Svg>
  );
}

function UniversalityLadder() {
  const L = [
    ["Any unitary on n qubits", "what an algorithm needs"],
    ["Single-qubit rotations + CNOT", "exact universality (Barenco et al., 1995)"],
    ["Finite set {H, S, T, CNOT}", "approximate; Solovay–Kitaev: length polylog(1/ε)"],
    ["Native hardware gates", "calibrated pulses; compiler translates"],
  ];
  return (
    <Svg w={520} h={260} label="Ladder from native hardware gates up to arbitrary unitaries">
      {L.map((l, i) => {
        const y = 14 + i * 60;
        return (
          <g key={l[0]}>
            <rect x={30} y={y} width={360} height={44} rx={6} className={i === 0 ? "fill-collapse" : "fill-quantum"} fillOpacity={0.14} stroke="none" />
            <rect x={30} y={y} width={360} height={44} rx={6} fill="none" className={i === 0 ? "stroke-collapse" : "stroke-quantum"} />
            <T x={42} y={y + 19} size={13} cls="fill-ink">{l[0]}</T>
            <T x={42} y={y + 35} size={10} cls="fill-ink-muted">{l[1]}</T>
            {i < 3 && <Arrow x1={410} y1={y + 78} x2={410} y2={y + 28} cls="stroke-ink-soft" w={2} />}
          </g>
        );
      })}
      <T x={424} y={130} size={11} cls="fill-ink-muted">builds</T>
    </Svg>
  );
}

function Box({ x, y, w, h, label, cls = "quantum", size = 13 }: { x: number; y: number; w: number; h: number; label: string; cls?: "quantum" | "collapse"; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} className={cls === "quantum" ? "fill-quantum" : "fill-collapse"} fillOpacity={0.15} stroke="none" />
      <rect x={x} y={y} width={w} height={h} rx={5} fill="none" className={cls === "quantum" ? "stroke-quantum" : "stroke-collapse"} strokeWidth={2} />
      <T x={x + w / 2} y={y + h / 2 + size / 3} size={size} anchor="middle" cls="fill-ink">{label}</T>
    </g>
  );
}

function QftCircuit() {
  const ys = [50, 105, 160];
  const ctl = (x: number, c: number, t: number, lab: string) => (
    <g>
      <line x1={x} y1={ys[c]} x2={x} y2={ys[t]} className="stroke-ink" strokeWidth={2} />
      <circle cx={x} cy={ys[c]} r={5} className="fill-ink" />
      <Box x={x - 17} y={ys[t] - 15} w={34} h={30} label={lab} size={12} />
    </g>
  );
  return (
    <Svg w={520} h={215} label="Three qubit quantum Fourier transform circuit with Hadamards, controlled phase gates and final swap">
      {ys.map((y, i) => (
        <g key={y}>
          <line x1={30} y1={y} x2={490} y2={y} className="stroke-ink" strokeWidth={1.5} />
          <T x={8} y={y + 4} size={12} cls="fill-ink-muted">q{i + 1}</T>
        </g>
      ))}
      <Box x={48} y={35} w={30} h={30} label="H" />
      {ctl(115, 1, 0, "R₂")}
      {ctl(175, 2, 0, "R₃")}
      <Box x={215} y={90} w={30} h={30} label="H" />
      {ctl(285, 2, 1, "R₂")}
      <Box x={325} y={145} w={30} h={30} label="H" />
      <line x1={420} y1={ys[0]} x2={420} y2={ys[2]} className="stroke-ink" strokeWidth={2} />
      {[0, 2].map((i) => (
        <g key={i}>
          <line x1={411} y1={ys[i] - 9} x2={429} y2={ys[i] + 9} className="stroke-ink" strokeWidth={2} />
          <line x1={411} y1={ys[i] + 9} x2={429} y2={ys[i] - 9} className="stroke-ink" strokeWidth={2} />
        </g>
      ))}
      <T x={20} y={203} size={11} cls="fill-ink-muted">Rₖ is a phase rotation by 2π/2ᵏ. Gate count grows as about n²/2.</T>
    </Svg>
  );
}

function QpeCircuit() {
  const ys = [40, 85, 130];
  const ty = 190;
  const U = ["U⁴", "U²", "U¹"];
  return (
    <Svg w={600} h={245} label="Phase estimation circuit: counting qubits, controlled powers of U on a target register, inverse QFT, measurement">
      {ys.map((y, i) => (
        <g key={y}>
          <line x1={40} y1={y} x2={500} y2={y} className="stroke-ink" strokeWidth={1.5} />
          <T x={8} y={y + 4} size={12} cls="fill-ink">|0⟩</T>
          <Box x={55} y={y - 15} w={30} h={30} label="H" />
        </g>
      ))}
      <line x1={40} y1={ty} x2={500} y2={ty} className="stroke-ink" strokeWidth={1.5} />
      <T x={8} y={ty + 4} size={12} cls="fill-collapse">|u⟩</T>
      {U.map((u, i) => {
        const x = 130 + i * 65;
        return (
          <g key={u}>
            <line x1={x} y1={ys[i]} x2={x} y2={ty - 15} className="stroke-ink" strokeWidth={2} />
            <circle cx={x} cy={ys[i]} r={5} className="fill-ink" />
            <Box x={x - 20} y={ty - 15} w={40} h={30} label={u} cls="collapse" size={12} />
          </g>
        );
      })}
      <Box x={340} y={20} w={70} h={130} label="QFT⁻¹" size={14} />
      {ys.map((y) => (
        <g key={y}>
          <rect x={440} y={y - 13} width={28} height={26} rx={3} fill="none" className="stroke-ink" />
          <path d={`M 446 ${y + 5} A 8 8 0 0 1 462 ${y + 5}`} fill="none" className="stroke-ink" />
          <line x1={454} y1={y + 5} x2={460} y2={y - 6} className="stroke-ink" />
        </g>
      ))}
      <T x={508} y={ys[1] + 4} size={11} cls="fill-quantum">bits of φ</T>
      <T x={20} y={236} size={11} cls="fill-ink-muted">U|u⟩ = e^(2πiφ)|u⟩. Kickback writes φ into the counting phases.</T>
    </Svg>
  );
}

function AlgoLandscape() {
  const cols = [
    { x: 200, l: "no proven gain" },
    { x: 330, l: "quadratic" },
    { x: 450, l: "super-polynomial" },
  ];
  const rows: { l: string; c: number; solid: boolean; note: string }[] = [
    { l: "Shor (factoring)", c: 2, solid: true, note: "believed classical hardness" },
    { l: "Quantum simulation", c: 2, solid: false, note: "strong classical heuristics" },
    { l: "HHL linear systems", c: 2, solid: false, note: "four caveats apply" },
    { l: "Grover, amp. amplification", c: 1, solid: true, note: "optimal for black box" },
    { l: "Min finding, 3-SAT", c: 1, solid: true, note: "built on amplification" },
    { l: "Variational (VQE etc.)", c: 0, solid: false, note: "heuristic" },
  ];
  return (
    <Svg w={640} h={290} label="Chart placing quantum algorithm families by size of speed-up: none proven, quadratic, super-polynomial">
      {cols.map((c) => (
        <g key={c.l}>
          <T x={c.x} y={22} size={11} anchor="middle" cls="fill-ink">{c.l}</T>
          <line x1={c.x} y1={32} x2={c.x} y2={250} className="stroke-line" strokeDasharray="3 4" />
        </g>
      ))}
      {rows.map((r, i) => {
        const y = 58 + i * 36;
        const cx = cols[r.c].x;
        return (
          <g key={r.l}>
            <T x={8} y={y + 4} size={11} cls="fill-ink">{r.l}</T>
            <circle cx={cx} cy={y} r={7} className={r.solid ? "fill-collapse" : ""} fill={r.solid ? undefined : "none"} stroke="none" />
            {!r.solid && <circle cx={cx} cy={y} r={7} fill="none" className="stroke-collapse" strokeWidth={2} />}
            <T x={cx + 14} y={y + 4} size={9} cls="fill-ink-muted">{r.note}</T>
          </g>
        );
      })}
      <T x={8} y={275} size={10} cls="fill-ink-muted">Filled: proven or standard result. Hollow: conditional on assumptions or unproven.</T>
    </Svg>
  );
}

function ShorFlow() {
  const steps = [
    ["Input N", "classical", "quantum"],
    ["Easy cases? even N, prime power", "classical", "quantum"],
    ["Pick random a, check gcd(a, N) = 1", "classical", "quantum"],
    ["Period finding: superpose, a^x mod N, QFT, measure", "quantum", "collapse"],
    ["Continued fractions give candidate r", "classical", "quantum"],
    ["r even and a^(r/2) ≠ −1 mod N ?", "classical", "quantum"],
    ["gcd(a^(r/2) ± 1, N) gives the factors", "classical", "quantum"],
  ];
  return (
    <Svg w={560} h={400} label="Flowchart of Shor's algorithm: classical set-up, quantum period finding, classical post-processing">
      {steps.map((s, i) => {
        const y = 12 + i * 54;
        const q = s[1] === "quantum";
        return (
          <g key={i}>
            <Box x={40} y={y} w={380} h={38} label={s[0]} cls={q ? "collapse" : "quantum"} size={12} />
            {i < steps.length - 1 && <Arrow x1={230} y1={y + 38} x2={230} y2={y + 54} cls="stroke-ink-soft" w={2} />}
          </g>
        );
      })}
      <path d="M 420 295 L 470 295 L 470 70 L 420 70" fill="none" className="stroke-ink-soft" strokeWidth={2} strokeDasharray="5 4" />
      <Arrow x1={440} y1={70} x2={421} y2={70} cls="stroke-ink-soft" w={2} />
      <T x={478} y={180} size={11} cls="fill-ink-muted">if no:</T>
      <T x={478} y={196} size={11} cls="fill-ink-muted">new a</T>
      <T x={430} y={190 + 130} size={10} cls="fill-collapse"> </T>
      <T x={40} y={392} size={11} cls="fill-collapse">Orange box: the only quantum step.</T>
    </Svg>
  );
}

function PeriodPeaks() {
  const x0 = 40, W = 480, base = 200, H = 150;
  const peaks = [
    [0, 0.167], [85, 0.114], [171, 0.114], [256, 0.167], [341, 0.114], [427, 0.114],
  ];
  return (
    <Svg w={560} h={270} label="Measurement probability for N equals 21, a equals 2, Q equals 512 showing six peaks near multiples of 512 over 6">
      <line x1={x0} y1={base} x2={x0 + W} y2={base} className="stroke-ink-soft" />
      <line x1={x0} y1={base} x2={x0} y2={40} className="stroke-ink-soft" />
      {peaks.map(([y, pr]) => {
        const x = x0 + (y / 512) * W;
        return (
          <g key={y}>
            <rect x={x - 3} y={base - (pr / 0.18) * H} width={6} height={(pr / 0.18) * H} className="fill-collapse" />
            <T x={x} y={base + 16} size={10} anchor="middle" cls="fill-ink-muted">{y}</T>
            <T x={x} y={base - (pr / 0.18) * H - 6} size={10} anchor="middle" cls="fill-ink">{pr}</T>
          </g>
        );
      })}
      <T x={x0 + W / 2} y={base + 38} size={11} anchor="middle" cls="fill-ink-muted">measured value y (Q = 512), peaks near k·Q/6 = k·85.3</T>
      <T x={14} y={34} size={11} cls="fill-ink-muted">probability</T>
      <T x={x0} y={252} size={11} cls="fill-ink-muted">Six peaks hold about 79% of the probability; the rest sits next to them.</T>
    </Svg>
  );
}

function ModexpCycle() {
  const ring = (cx: number, cy: number, R: number, vals: number[], title: string, cls: string) => (
    <g>
      <T x={cx} y={cy - R - 28} size={12} anchor="middle" cls="fill-ink">{title}</T>
      <circle cx={cx} cy={cy} r={R} fill="none" className="stroke-line" strokeDasharray="3 4" />
      {vals.map((v, i) => {
        const a = -Math.PI / 2 + (i / vals.length) * 2 * Math.PI;
        const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        const a2 = -Math.PI / 2 + ((i + 1) / vals.length) * 2 * Math.PI;
        const mx = cx + R * Math.cos((a + a2) / 2 + 0), my = cy + R * Math.sin((a + a2) / 2 + 0);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={15} className={cls} fillOpacity={0.2} stroke="none" />
            <circle cx={x} cy={y} r={15} fill="none" className={i === 0 ? "stroke-collapse" : "stroke-quantum"} strokeWidth={2} />
            <T x={x} y={y + 4} size={12} anchor="middle" cls="fill-ink">{v}</T>
            <circle cx={mx} cy={my} r={2.5} className="fill-ink-muted" />
          </g>
        );
      })}
      <T x={cx} y={cy + 4} size={11} anchor="middle" cls="fill-ink-muted">period</T>
      <T x={cx} y={cy + 18} size={13} anchor="middle" cls="fill-collapse">{vals.length}</T>
    </g>
  );
  return (
    <Svg w={560} h={290} label="Two cycles: powers of 7 modulo 15 repeat every 4 steps and powers of 2 modulo 21 repeat every 6 steps">
      {ring(130, 150, 80, [1, 7, 4, 13], "7^x mod 15", "fill-quantum")}
      {ring(380, 150, 80, [1, 2, 4, 8, 16, 11], "2^x mod 21", "fill-quantum")}
      <T x={20} y={280} size={11} cls="fill-ink-muted">One full turn (x up by r) returns to 1. Clockwise from the top.</T>
    </Svg>
  );
}

function GroverGeometry() {
  const ox = 90, oy = 230, R = 170, th = (25 * Math.PI) / 180;
  const pt = (a: number, r = R) => [ox + r * Math.cos(a), oy - r * Math.sin(a)] as const;
  const [sx, sy] = pt(th);
  const [rx, ry] = pt(-th, 110);
  const [nx, ny] = pt(3 * th);
  const [wx, wy] = pt(Math.PI / 2);
  const [hx] = pt(0);
  return (
    <Svg w={500} h={305} label="Plane spanned by the solution state and the non-solution state, showing a rotation by two theta per Grover iteration">
      <line x1={ox - 20} y1={oy} x2={hx + 10} y2={oy} className="stroke-ink-soft" />
      <line x1={ox} y1={oy + 40} x2={ox} y2={wy - 6} className="stroke-ink-soft" />
      <T x={hx + 4} y={oy + 16} size={12} anchor="end" cls="fill-ink-muted">|w⊥⟩ (non-solutions)</T>
      <T x={ox} y={wy - 12} size={12} anchor="middle" cls="fill-ink-muted">|w⟩ (solution)</T>
      <Arrow x1={ox} y1={oy} x2={sx} y2={sy} cls="stroke-quantum" w={3} />
      <T x={sx + 6} y={sy + 14} size={12} cls="fill-quantum">|s⟩ start</T>
      <Arrow x1={ox} y1={oy} x2={rx} y2={ry} cls="stroke-ink-soft" w={2} />
      <T x={rx + 8} y={ry - 2} size={11} cls="fill-ink-muted">after oracle</T>
      <Arrow x1={ox} y1={oy} x2={nx} y2={ny} cls="stroke-collapse" w={3} />
      <T x={nx + 6} y={ny - 4} size={12} cls="fill-collapse">after 1 iteration</T>
      <path d={`M ${ox + 60} ${oy} A 60 60 0 0 0 ${ox + 60 * Math.cos(th)} ${oy - 60 * Math.sin(th)}`} fill="none" className="stroke-ink" />
      <T x={ox + 68} y={oy - 8} size={12} cls="fill-ink">θ</T>
      <path d={`M ${ox + 95 * Math.cos(th)} ${oy - 95 * Math.sin(th)} A 95 95 0 0 0 ${ox + 95 * Math.cos(3 * th)} ${oy - 95 * Math.sin(3 * th)}`} fill="none" className="stroke-collapse" strokeWidth={2} />
      <T x={ox + 100} y={oy - 62} size={12} cls="fill-collapse">2θ</T>
      <T x={14} y={298} size={11} cls="fill-ink-muted">θ drawn large; in practice sin θ = 1/√N is tiny.</T>
    </Svg>
  );
}

function GroverCurve() {
  const x0 = 50, y0 = 200, W = 400, H = 150;
  const th = Math.asin(1 / 8);
  const J = 15;
  const pts = Array.from({ length: J }, (_, j) => [x0 + (j / (J - 1)) * W, y0 - Math.sin((2 * j + 1) * th) ** 2 * H] as const);
  return (
    <Svg w={500} h={265} label="Success probability against Grover iterations for N equals 64, rising to a peak at 6 then falling">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - H - 12} className="stroke-ink-soft" />
      <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" className="stroke-collapse" strokeWidth={3} />
      {pts.map((q, i) => (
        <circle key={i} cx={q[0]} cy={q[1]} r={i === 6 ? 6 : 3.5} className={i === 6 ? "fill-quantum" : "fill-collapse"} />
      ))}
      <T x={pts[6][0] + 10} y={pts[6][1] - 4} size={12} cls="fill-quantum">j = 6: 0.997</T>
      {[0, 3, 6, 9, 12].map((j) => (
        <T key={j} x={x0 + (j / (J - 1)) * W} y={y0 + 16} size={10} anchor="middle" cls="fill-ink-muted">{j}</T>
      ))}
      <T x={x0 + W / 2} y={y0 + 34} size={11} anchor="middle" cls="fill-ink-muted">number of Grover iterations j</T>
      <T x={x0 - 8} y={y0 - H + 4} size={10} anchor="end" cls="fill-ink-muted">1</T>
      <T x={x0 - 8} y={y0 + 4} size={10} anchor="end" cls="fill-ink-muted">0</T>
      <T x={x0} y={256} size={11} cls="fill-ink-muted">N = 64, one solution. Too many iterations rotate past the answer.</T>
    </Svg>
  );
}

function GroverCircuit() {
  const ys = [45, 95, 145];
  return (
    <Svg w={560} h={260} label="Grover circuit: Hadamards, then repeated oracle and diffusion, then measurement">
      {ys.map((y, i) => (
        <g key={y}>
          <line x1={34} y1={y} x2={520} y2={y} className="stroke-ink" strokeWidth={1.5} />
          <T x={6} y={y + 4} size={12} cls="fill-ink">|0⟩</T>
          <Box x={56} y={y - 15} w={34} h={30} label="H" size={12} />
        </g>
      ))}
      <T x={73} y={176} size={11} anchor="middle" cls="fill-ink-muted">H^⊗n</T>
      <line x1={34} y1={205} x2={520} y2={205} className="stroke-ink" strokeWidth={1.5} />
      <T x={6} y={209} size={12} cls="fill-ink">|−⟩</T>
      <rect x={118} y={14} width={310} height={218} rx={8} fill="none" className="stroke-ink-soft" strokeDasharray="5 4" />
      <T x={273} y={248} size={11} anchor="middle" cls="fill-ink-muted">repeat about (π/4)√N times</T>
      <Box x={135} y={26} w={90} h={192} label="U_f oracle" cls="collapse" size={13} />
      <Box x={260} y={26} w={150} h={150} label="Diffusion" size={13} />
      <T x={335} y={118} size={10} anchor="middle" cls="fill-ink-muted">H^⊗n · (2|0⟩⟨0| − I) · H^⊗n</T>
      {ys.map((y) => (
        <g key={y}>
          <rect x={470} y={y - 13} width={28} height={26} rx={3} fill="none" className="stroke-ink" />
          <path d={`M 476 ${y + 5} A 8 8 0 0 1 492 ${y + 5}`} fill="none" className="stroke-ink" />
          <line x1={484} y1={y + 5} x2={490} y2={y - 6} className="stroke-ink" />
        </g>
      ))}
    </Svg>
  );
}

function RepCode() {
  const dy = [35, 80, 125];
  const ay = [175, 220];
  const cn = (x: number, from: number, to: number, key: string) => (
    <g key={key}>
      <line x1={x} y1={from} x2={x} y2={to} className="stroke-ink" strokeWidth={2} />
      <circle cx={x} cy={from} r={5} className="fill-ink" />
      <circle cx={x} cy={to} r={9} fill="none" className="stroke-ink" strokeWidth={2} />
      <line x1={x - 9} y1={to} x2={x + 9} y2={to} className="stroke-ink" strokeWidth={2} />
      <line x1={x} y1={to - 9} x2={x} y2={to + 9} className="stroke-ink" strokeWidth={2} />
    </g>
  );
  return (
    <Svg w={600} h={260} label="Three-qubit repetition code: two ancilla qubits measure the parities of neighbouring data qubits, and the pair of outcomes locates a single bit flip">
      {dy.map((y, i) => (
        <g key={y}>
          <line x1={50} y1={y} x2={300} y2={y} className="stroke-ink" strokeWidth={1.5} />
          <T x={8} y={y + 4} size={12} cls="fill-quantum">{`data ${i + 1}`}</T>
        </g>
      ))}
      {ay.map((y, i) => (
        <g key={y}>
          <line x1={50} y1={y} x2={300} y2={y} className="stroke-ink" strokeWidth={1.5} />
          <T x={8} y={y + 4} size={12} cls="fill-collapse">{`anc ${i + 1}`}</T>
          <rect x={262} y={y - 13} width={28} height={26} rx={3} fill="none" className="stroke-ink" />
          <path d={`M 268 ${y + 5} A 8 8 0 0 1 284 ${y + 5}`} fill="none" className="stroke-ink" />
          <line x1={276} y1={y + 5} x2={282} y2={y - 6} className="stroke-ink" />
        </g>
      ))}
      {cn(100, dy[0], ay[0], "a")}
      {cn(150, dy[1], ay[0], "b")}
      {cn(200, dy[1], ay[1], "c")}
      {cn(235, dy[2], ay[1], "d")}
      <T x={340} y={30} size={12} cls="fill-ink">Syndrome (anc 1, anc 2)</T>
      {[
        ["0 0", "no error"],
        ["1 0", "flip on data 1"],
        ["1 1", "flip on data 2"],
        ["0 1", "flip on data 3"],
      ].map(([s, m], i) => (
        <g key={s}>
          <T x={345} y={62 + i * 30} size={13} cls="fill-collapse">{s}</T>
          <T x={400} y={62 + i * 30} size={12} cls="fill-ink">{m}</T>
        </g>
      ))}
      <T x={20} y={254} size={11} cls="fill-ink-muted">Ancillas learn parities, never the data values themselves.</T>
    </Svg>
  );
}

function SurfacePatch() {
  const x0 = 150, y0 = 70, s = 70;
  const P = (i: number, j: number) => [x0 + i * s, y0 + j * s] as const;
  const bulk: [number, number, "Z" | "X"][] = [
    [0, 0, "Z"], [1, 0, "X"], [0, 1, "X"], [1, 1, "Z"],
  ];
  const col = (t: string) => (t === "Z" ? "fill-quantum" : "fill-collapse");
  const half: { x: number; y: number; w: number; h: number; t: "Z" | "X" }[] = [
    { x: x0, y: y0 - 34, w: s, h: 34, t: "X" },
    { x: x0 + s, y: y0 + 2 * s, w: s, h: 34, t: "X" },
    { x: x0 - 34, y: y0 + s, w: 34, h: s, t: "Z" },
    { x: x0 + 2 * s, y: y0, w: 34, h: s, t: "Z" },
  ];
  return (
    <Svg w={600} h={300} label="Distance-3 rotated surface code: nine data qubits, four bulk and four boundary stabilizer checks of two types, 17 qubits in total">
      {bulk.map(([i, j, t]) => {
        const [x, y] = P(i, j);
        return <rect key={`${i}${j}`} x={x} y={y} width={s} height={s} className={col(t)} fillOpacity={0.22} stroke="none" />;
      })}
      {half.map((h, k) => (
        <rect key={k} x={h.x} y={h.y} width={h.w} height={h.h} rx={12} className={col(h.t)} fillOpacity={0.22} stroke="none" />
      ))}
      {[0, 1, 2].map((i) => [0, 1, 2].map((j) => {
        const [x, y] = P(i, j);
        return <circle key={`d${i}${j}`} cx={x} cy={y} r={9} className="fill-ink" />;
      }))}
      {bulk.map(([i, j, t]) => {
        const [x, y] = P(i, j);
        return <circle key={`m${i}${j}`} cx={x + s / 2} cy={y + s / 2} r={6} fill="none" className={t === "Z" ? "stroke-quantum" : "stroke-collapse"} strokeWidth={2.5} />;
      })}
      {half.map((h, k) => (
        <circle key={`h${k}`} cx={h.x + h.w / 2} cy={h.y + h.h / 2} r={6} fill="none" className={h.t === "Z" ? "stroke-quantum" : "stroke-collapse"} strokeWidth={2.5} />
      ))}
      <circle cx={400} cy={90} r={9} className="fill-ink" />
      <T x={418} y={94} size={12} cls="fill-ink">data qubit (9)</T>
      <rect x={392} y={118} width={16} height={16} className="fill-quantum" fillOpacity={0.3} />
      <T x={418} y={131} size={12} cls="fill-ink">Z check (4)</T>
      <rect x={392} y={146} width={16} height={16} className="fill-collapse" fillOpacity={0.3} />
      <T x={418} y={159} size={12} cls="fill-ink">X check (4)</T>
      <T x={392} y={196} size={12} cls="fill-ink-muted">Each check circle is a</T>
      <T x={392} y={212} size={12} cls="fill-ink-muted">measure qubit: 9 + 8 = 17.</T>
      <T x={20} y={292} size={11} cls="fill-ink-muted">General distance d: d² data qubits and d² − 1 checks, so 2d² − 1 qubits.</T>
    </Svg>
  );
}

function LambdaScaling() {
  const x0 = 60, y0 = 215, W = 440, H = 165;
  const dMin = 3, dMax = 27;
  const xs = (d: number) => x0 + ((d - dMin) / (dMax - dMin)) * W;
  const lo = -12, hi = -2;
  const ys = (e: number) => y0 - ((Math.log10(e) - lo) / (hi - lo)) * H;
  const e7 = 1.43e-3;
  const line = (L: number) => {
    const pts: string[] = [];
    for (let d = 3; d <= 27; d += 2) {
      const e = e7 * Math.pow(L, -(d - 7) / 2);
      if (e < 1e-12 || e > 1e-2) continue;
      pts.push(`${xs(d)},${ys(e)}`);
    }
    return pts.join(" ");
  };
  return (
    <Svg w={560} h={280} label="Logical error per cycle against code distance for three values of the suppression factor, anchored at the measured distance-7 point">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - H - 8} className="stroke-ink-soft" />
      {[-3, -6, -9, -12].map((e) => (
        <g key={e}>
          <line x1={x0 - 4} y1={ys(Math.pow(10, e))} x2={x0 + W} y2={ys(Math.pow(10, e))} className="stroke-line" strokeDasharray="2 5" />
          <T x={x0 - 8} y={ys(Math.pow(10, e)) + 4} size={10} anchor="end" cls="fill-ink-muted">{`1e${e}`}</T>
        </g>
      ))}
      {[3, 7, 11, 15, 19, 23, 27].map((d) => (
        <T key={d} x={xs(d)} y={y0 + 16} size={10} anchor="middle" cls="fill-ink-muted">{String(d)}</T>
      ))}
      <polyline points={line(2.14)} fill="none" className="stroke-collapse" strokeWidth={3} />
      <polyline points={line(4)} fill="none" className="stroke-quantum" strokeWidth={2} />
      <polyline points={line(10)} fill="none" className="stroke-ink-soft" strokeWidth={2} />
      <circle cx={xs(7)} cy={ys(e7)} r={6} className="fill-collapse" />
      <T x={xs(7) + 10} y={ys(e7) - 8} size={10} cls="fill-collapse">measured d = 7</T>
      <T x={xs(21)} y={ys(e7 * Math.pow(2.14, -7)) - 12} size={10} anchor="middle" cls="fill-collapse">Λ = 2.14</T>
      <T x={xs(19) + 8} y={ys(e7 * Math.pow(4, -6)) + 4} size={10} cls="fill-quantum">Λ = 4</T>
      <T x={xs(13) + 8} y={ys(e7 * Math.pow(10, -3)) + 4} size={10} cls="fill-ink-muted">Λ = 10</T>
      <T x={x0 + W / 2} y={y0 + 32} size={11} anchor="middle" cls="fill-ink">code distance d</T>
      <T x={14} y={20} size={11} cls="fill-ink">logical error per cycle</T>
      <T x={20} y={272} size={10} cls="fill-ink-muted">Only Λ = 2.14 is measured; the other lines are hypothetical.</T>
    </Svg>
  );
}

function ThermalOccupation() {
  const x0 = 60, y0 = 210, W = 440, H = 160;
  const tMin = Math.log10(0.005), tMax = Math.log10(1);
  const xs = (T: number) => x0 + ((Math.log10(T) - tMin) / (tMax - tMin)) * W;
  const lo = -12, hi = 0;
  const ys = (r: number) => y0 - ((Math.log10(r) - lo) / (hi - lo)) * H;
  const f = (T: number) => Math.exp(-0.24 / T);
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const T = Math.pow(10, tMin + (i / 60) * (tMax - tMin));
    if (f(T) < 1e-12) continue;
    pts.push(`${xs(T)},${ys(f(T))}`);
  }
  return (
    <Svg w={560} h={265} label="Thermal excited-state population of a 5 gigahertz qubit against temperature, falling by many orders of magnitude between 100 millikelvin and 10 millikelvin">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - H - 8} className="stroke-ink-soft" />
      {[0, -3, -6, -9, -12].map((e) => (
        <g key={e}>
          <line x1={x0 - 4} y1={ys(Math.pow(10, e))} x2={x0 + W} y2={ys(Math.pow(10, e))} className="stroke-line" strokeDasharray="2 5" />
          <T x={x0 - 8} y={ys(Math.pow(10, e)) + 4} size={10} anchor="end" cls="fill-ink-muted">{e === 0 ? "1" : `1e${e}`}</T>
        </g>
      ))}
      {[0.01, 0.1, 1].map((tk) => (
        <T key={tk} x={xs(tk)} y={y0 + 16} size={10} anchor="middle" cls="fill-ink-muted">{tk === 1 ? "1 K" : `${tk * 1000} mK`}</T>
      ))}
      <polyline points={pts.join(" ")} fill="none" className="stroke-collapse" strokeWidth={3} />
      <circle cx={xs(0.01)} cy={ys(f(0.01))} r={5} className="fill-quantum" />
      <T x={xs(0.01) + 10} y={ys(f(0.01)) - 6} size={10} cls="fill-quantum">10 mK: about 4e-11</T>
      <circle cx={xs(0.1)} cy={ys(f(0.1))} r={5} className="fill-quantum" />
      <T x={xs(0.1) + 10} y={ys(f(0.1)) + 14} size={10} cls="fill-quantum">100 mK: about 0.09</T>
      <T x={x0 + W / 2} y={y0 + 32} size={11} anchor="middle" cls="fill-ink">temperature</T>
      <T x={14} y={20} size={11} cls="fill-ink">excited / ground population</T>
      <T x={20} y={257} size={10} cls="fill-ink-muted">Boltzmann factor exp(−hf/kT) for f = 5 GHz, where hf/k ≈ 0.24 K.</T>
    </Svg>
  );
}

function FidelityBudget() {
  const x0 = 55, y0 = 205, W = 430, H = 160, N = 2000;
  const xs = (n: number) => x0 + (n / N) * W;
  const ys = (v: number) => y0 - v * H;
  const curve = (F: number) => {
    const pts: string[] = [];
    for (let n = 0; n <= N; n += 20) pts.push(`${xs(n)},${ys(Math.pow(F, n))}`);
    return pts.join(" ");
  };
  return (
    <Svg w={560} h={275} label="Probability that a circuit runs with no error against the number of gates, for gate fidelities of 99 percent, 99.9 percent and 99.99 percent">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - H - 8} className="stroke-ink-soft" />
      {[0, 0.5, 1].map((v) => (
        <g key={v}>
          <line x1={x0 - 4} y1={ys(v)} x2={x0 + W} y2={ys(v)} className="stroke-line" strokeDasharray="2 5" />
          <T x={x0 - 8} y={ys(v) + 4} size={10} anchor="end" cls="fill-ink-muted">{String(v)}</T>
        </g>
      ))}
      {[0, 500, 1000, 1500, 2000].map((n) => (
        <T key={n} x={xs(n)} y={y0 + 16} size={10} anchor="middle" cls="fill-ink-muted">{String(n)}</T>
      ))}
      <polyline points={curve(0.99)} fill="none" className="stroke-ink-soft" strokeWidth={2} />
      <polyline points={curve(0.999)} fill="none" className="stroke-quantum" strokeWidth={2.5} />
      <polyline points={curve(0.9999)} fill="none" className="stroke-collapse" strokeWidth={2.5} />
      <T x={xs(200)} y={ys(0.32)} size={10} cls="fill-ink-muted">99%</T>
      <T x={xs(850)} y={ys(0.58)} size={10} cls="fill-quantum">99.9%</T>
      <T x={xs(1300)} y={ys(0.9) - 4} size={10} cls="fill-collapse">99.99%</T>
      <T x={x0 + W / 2} y={y0 + 30} size={11} anchor="middle" cls="fill-ink">number of gates</T>
      <T x={14} y={20} size={11} cls="fill-ink">chance of no error</T>
      <T x={20} y={266} size={10} cls="fill-ink-muted">Fidelity^n, assuming independent errors. Halfway points: n ≈ 69, 693 and 6,931.</T>
    </Svg>
  );
}

function ComplexityMap() {
  const rect = (x: number, y: number, w: number, h: number, label: string, cls: string, lx?: number) => (
    <g key={label}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" className={cls} strokeWidth={2} />
      <T x={lx ?? x + 12} y={y + 18} size={12} cls="fill-ink">{label}</T>
    </g>
  );
  return (
    <Svg w={600} h={345} label="Nested complexity classes: P inside BPP inside BQP inside PP inside P to the sharp P inside PSPACE, with NP drawn overlapping BQP because their relationship is unknown">
      {rect(10, 10, 580, 310, "PSPACE", "stroke-ink-soft")}
      {rect(30, 36, 540, 270, "P^#P", "stroke-ink-soft")}
      {rect(50, 62, 500, 230, "PP", "stroke-ink-soft")}
      {rect(70, 88, 300, 190, "BQP", "stroke-quantum")}
      {rect(90, 114, 220, 150, "BPP", "stroke-quantum")}
      {rect(110, 140, 120, 110, "P", "stroke-quantum")}
      <g>
        <rect x={290} y={110} width={235} height={120} rx={10} fill="none" className="stroke-collapse" strokeWidth={2} strokeDasharray="6 4" />
        <T x={400} y={132} size={12} cls="fill-collapse">NP</T>
        <T x={380} y={162} size={11} cls="fill-ink-muted">NP inside BQP?</T>
        <T x={380} y={178} size={11} cls="fill-ink-muted">Believed no, not proven.</T>
        <T x={380} y={194} size={11} cls="fill-ink-muted">Factoring is in BQP.</T>
      </g>
      <T x={120} y={218} size={11} cls="fill-ink-muted">problems solved</T>
      <T x={120} y={232} size={11} cls="fill-ink-muted">exactly and fast</T>
      <T x={20} y={338} size={10} cls="fill-ink-muted">Proven: P ⊆ BPP ⊆ BQP ⊆ PP ⊆ P^#P ⊆ PSPACE. Whether any inclusion is strict is open.</T>
    </Svg>
  );
}

function BlochChannels() {
  const R = 62;
  const panel = (cx: number, cy: number, rx: number, rz: number, dz: number, title: string, sub: string) => (
    <g key={title}>
      <T x={cx} y={cy - R - 22} size={12} anchor="middle" cls="fill-ink">{title}</T>
      <circle cx={cx} cy={cy} r={R} fill="none" className="stroke-line" strokeDasharray="3 4" />
      <line x1={cx - R - 8} y1={cy} x2={cx + R + 8} y2={cy} className="stroke-ink-soft" />
      <line x1={cx} y1={cy - R - 8} x2={cx} y2={cy + R + 8} className="stroke-ink-soft" />
      <ellipse cx={cx} cy={cy - dz} rx={rx} ry={rz} className="fill-collapse" fillOpacity={0.2} />
      <ellipse cx={cx} cy={cy - dz} rx={rx} ry={rz} fill="none" className="stroke-collapse" strokeWidth={2.5} />
      <T x={cx + R + 6} y={cy + 4} size={10} cls="fill-ink-muted">x</T>
      <T x={cx + 4} y={cy - R - 10} size={10} cls="fill-ink-muted">z</T>
      <T x={cx} y={cy + R + 26} size={11} anchor="middle" cls="fill-ink-muted">{sub}</T>
    </g>
  );
  return (
    <Svg w={600} h={250} label="The x-z section of the Bloch ball under three noise channels: dephasing squeezes it sideways, amplitude damping squeezes it and shifts it towards the ground state, depolarising shrinks it evenly">
      {panel(100, 120, 25, R, 0, "Dephasing", "x squeezed, z kept")}
      {panel(300, 120, 38, 23, 0.63 * R - 0 + 0, "Amplitude damping", "t = T₁: drifts to |0⟩")}
      {panel(500, 120, 0.7 * R, 0.7 * R, 0, "Depolarising", "shrinks by 0.7")}
      <T x={14} y={240} size={10} cls="fill-ink-muted">Dashed circle: all pure states. Shaded: states reachable from the full ball after the channel.</T>
    </Svg>
  );
}

function TrotterError() {
  const x0 = 60, y0 = 210, W = 440, H = 165;
  const n = [1, 2, 4, 8, 16, 32, 64];
  const e1 = [1.1302, 0.4027, 0.1820, 0.0887, 0.0441, 0.0220, 0.0110];
  const e2 = [0.6625, 0.1227, 0.0279, 0.00683, 0.00170, 0.000424, 0.000106];
  const xs = (v: number) => x0 + (Math.log2(v) / 6) * W;
  const lo = -4, hi = 0.3;
  const ys = (e: number) => y0 - ((Math.log10(e) - lo) / (hi - lo)) * H;
  const pl = (a: number[]) => a.map((e, i) => `${xs(n[i])},${ys(e)}`).join(" ");
  return (
    <Svg w={560} h={280} label="Error of first-order and second-order Trotter formulas against the number of steps on a two-qubit example, falling as one over n and one over n squared">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - H - 8} className="stroke-ink-soft" />
      {[-4, -3, -2, -1, 0].map((e) => (
        <g key={e}>
          <line x1={x0 - 4} y1={ys(Math.pow(10, e))} x2={x0 + W} y2={ys(Math.pow(10, e))} className="stroke-line" strokeDasharray="2 5" />
          <T x={x0 - 8} y={ys(Math.pow(10, e)) + 4} size={10} anchor="end" cls="fill-ink-muted">{e === 0 ? "1" : `1e${e}`}</T>
        </g>
      ))}
      {n.map((v) => (
        <T key={v} x={xs(v)} y={y0 + 16} size={10} anchor="middle" cls="fill-ink-muted">{String(v)}</T>
      ))}
      <polyline points={pl(e1)} fill="none" className="stroke-quantum" strokeWidth={2.5} />
      <polyline points={pl(e2)} fill="none" className="stroke-collapse" strokeWidth={2.5} />
      {e1.map((e, i) => <circle key={`a${i}`} cx={xs(n[i])} cy={ys(e)} r={3.5} className="fill-quantum" />)}
      {e2.map((e, i) => <circle key={`b${i}`} cx={xs(n[i])} cy={ys(e)} r={3.5} className="fill-collapse" />)}
      <T x={xs(8) + 8} y={ys(0.0887) - 8} size={11} cls="fill-quantum">first order: error ∝ 1/n</T>
      <T x={xs(16) + 8} y={ys(0.0017) - 8} size={11} cls="fill-collapse">second order: ∝ 1/n²</T>
      <T x={x0 + W / 2} y={y0 + 32} size={11} anchor="middle" cls="fill-ink">number of Trotter steps n</T>
      <T x={14} y={20} size={11} cls="fill-ink">operator-norm error</T>
      <T x={20} y={272} size={10} cls="fill-ink-muted">H = Z⊗I + I⊗Z + X⊗X, evolution time t = 1, computed numerically.</T>
    </Svg>
  );
}

function AdiabaticLevels() {
  const x0 = 60, y0 = 120, W = 400, H = 85;
  const E = (s: number) => Math.sqrt((1 - s) ** 2 + s * s);
  const xs = (s: number) => x0 + s * W;
  const ys = (e: number) => y0 - (e / 1.05) * H;
  const up: string[] = [], dn: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const s = i / 50;
    up.push(`${xs(s)},${ys(E(s))}`);
    dn.push(`${xs(s)},${ys(-E(s))}`);
  }
  return (
    <Svg w={560} h={275} label="The two energy levels of a one-qubit adiabatic Hamiltonian against the schedule parameter, with the smallest gap in the middle">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-line" strokeDasharray="3 4" />
      <line x1={x0} y1={y0 - H - 10} x2={x0} y2={y0 + H + 10} className="stroke-ink-soft" />
      <polyline points={up.join(" ")} fill="none" className="stroke-quantum" strokeWidth={2.5} />
      <polyline points={dn.join(" ")} fill="none" className="stroke-collapse" strokeWidth={3} />
      <line x1={xs(0.5)} y1={ys(E(0.5))} x2={xs(0.5)} y2={ys(-E(0.5))} className="stroke-ink" strokeWidth={1.5} strokeDasharray="4 3" />
      <T x={xs(0.5) + 8} y={y0 + 4} size={11} cls="fill-ink">minimum gap 1.414 at s = 0.5</T>
      <T x={x0 - 8} y={ys(E(0)) + 4} size={10} anchor="end" cls="fill-ink-muted">+1</T>
      <T x={x0 - 8} y={ys(-E(0)) + 4} size={10} anchor="end" cls="fill-ink-muted">−1</T>
      <T x={x0 - 40} y={y0 + H + 26} size={11} cls="fill-ink">s = 0: start H = −X, ground state |+⟩</T>
      <T x={x0 - 40} y={y0 + H + 44} size={11} cls="fill-ink">s = 1: end H = −Z, ground state |0⟩</T>
      <T x={xs(0.5) + 20} y={ys(-E(0.5)) + 34} size={11} cls="fill-collapse">ground state: the path to follow</T>
      <T x={20} y={20} size={11} cls="fill-ink">energy of H(s) = −(1 − s)X − sZ</T>
      <T x={20} y={266} size={10} cls="fill-ink-muted">The run must be slow compared with the inverse of the gap.</T>
    </Svg>
  );
}

function AdiabaticSuccess() {
  const x0 = 60, y0 = 190, W = 420, H = 150;
  const pts: [number, number][] = [[0, 0.5], [1, 0.578], [2, 0.752], [3, 0.909], [5, 1.0], [8, 0.9997], [10, 0.9973], [20, 0.9999]];
  const xs = (t: number) => x0 + (t / 20) * W;
  const ys = (v: number) => y0 - ((v - 0.4) / 0.62) * H;
  return (
    <Svg w={560} h={250} label="Probability of ending in the ground state of the final Hamiltonian against total run time, rising from one half to nearly one as the run gets slower">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - H - 12} className="stroke-ink-soft" />
      {[0.5, 0.75, 1].map((v) => (
        <g key={v}>
          <line x1={x0 - 4} y1={ys(v)} x2={x0 + W} y2={ys(v)} className="stroke-line" strokeDasharray="2 5" />
          <T x={x0 - 8} y={ys(v) + 4} size={10} anchor="end" cls="fill-ink-muted">{String(v)}</T>
        </g>
      ))}
      {[0, 5, 10, 15, 20].map((t) => (
        <T key={t} x={xs(t)} y={y0 + 16} size={10} anchor="middle" cls="fill-ink-muted">{String(t)}</T>
      ))}
      <polyline points={pts.map(([t, v]) => `${xs(t)},${ys(v)}`).join(" ")} fill="none" className="stroke-collapse" strokeWidth={2.5} />
      {pts.map(([t, v]) => <circle key={t} cx={xs(t)} cy={ys(v)} r={4} className="fill-collapse" />)}
      <T x={xs(1) + 8} y={ys(0.578) + 16} size={10} cls="fill-ink">T = 1: 0.58</T>
      <T x={xs(5) + 10} y={ys(1) + 16} size={10} cls="fill-ink">T = 5: ≈ 1.00</T>
      <T x={x0 + W / 2} y={y0 + 32} size={11} anchor="middle" cls="fill-ink">total run time T (units of 1/energy)</T>
      <T x={14} y={20} size={11} cls="fill-ink">probability of the answer</T>
      <T x={20} y={243} size={10} cls="fill-ink-muted">Simulated for the Hamiltonian in the previous figure. Small wiggles after T = 5 are real.</T>
    </Svg>
  );
}

function RepeaterChain() {
  const xs = [60, 150, 240, 330, 420, 510];
  return (
    <Svg w={580} h={256} label="A repeater chain: nodes share neighbouring entangled pairs, then Bell measurements at the middle nodes stitch them into one long-distance pair between the ends">
      <T x={20} y={20} size={12} cls="fill-ink">Step 1: entangle neighbours</T>
      {xs.map((x) => <circle key={x} cx={x} cy={50} r={9} className="fill-quantum" fillOpacity={0.3} />)}
      {xs.map((x) => <circle key={`o${x}`} cx={x} cy={50} r={9} fill="none" className="stroke-quantum" strokeWidth={2} />)}
      {xs.slice(0, -1).map((x, i) => (
        <path key={i} d={`M ${x + 9} 50 Q ${(x + xs[i + 1]) / 2} 30 ${xs[i + 1] - 9} 50`} fill="none" className="stroke-collapse" strokeWidth={2} />
      ))}
      <T x={20} y={100} size={12} cls="fill-ink">Step 2: Bell measurement at the middle nodes</T>
      {xs.map((x, i) => (
        <g key={`m${x}`}>
          <circle cx={x} cy={130} r={9} className={i === 0 || i === xs.length - 1 ? "fill-quantum" : "fill-ink-soft"} fillOpacity={0.3} />
          <circle cx={x} cy={130} r={9} fill="none" className={i === 0 || i === xs.length - 1 ? "stroke-quantum" : "stroke-ink-soft"} strokeWidth={2} />
        </g>
      ))}
      {xs.slice(1, -1).map((x) => <rect key={`b${x}`} x={x - 14} y={146} width={28} height={16} rx={3} fill="none" className="stroke-ink" />)}
      {xs.slice(1, -1).map((x) => <T key={`t${x}`} x={x} y={158} size={10} anchor="middle" cls="fill-ink">BM</T>)}
      <T x={20} y={190} size={12} cls="fill-ink">Step 3: the ends share one pair</T>
      <circle cx={xs[0]} cy={220} r={9} className="fill-quantum" fillOpacity={0.3} />
      <circle cx={xs[0]} cy={220} r={9} fill="none" className="stroke-quantum" strokeWidth={2} />
      <circle cx={xs[5]} cy={220} r={9} className="fill-quantum" fillOpacity={0.3} />
      <circle cx={xs[5]} cy={220} r={9} fill="none" className="stroke-quantum" strokeWidth={2} />
      <path d={`M ${xs[0] + 9} 220 Q ${(xs[0] + xs[5]) / 2} 195 ${xs[5] - 9} 220`} fill="none" className="stroke-collapse" strokeWidth={2.5} />
      <T x={xs[5]} y={246} size={10} anchor="end" cls="fill-ink-muted">BM = Bell measurement</T>
    </Svg>
  );
}

function LinkLoss() {
  const x0 = 60, y0 = 200, W = 430, H = 160;
  const xs = (d: number) => x0 + (d / 1200) * W;
  const ys = (lg: number) => y0 - (-lg / 20) * H;
  const pts = [0, 1200].map((d) => `${xs(d)},${ys(-0.016 * d)}`).join(" ");
  const marks: [number, string][] = [[100, "100 km: 0.025"], [500, "500 km: 1e-8"], [1200, "1,200 km: 6e-20"]];
  return (
    <Svg w={560} h={270} label="Fraction of photons surviving telecom fibre against distance on a logarithmic scale, falling to about one in ten to the nineteen at twelve hundred kilometres">
      <line x1={x0} y1={y0} x2={x0 + W + 10} y2={y0} className="stroke-ink-soft" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - H - 8} className="stroke-ink-soft" />
      {[0, -5, -10, -15, -20].map((e) => (
        <g key={e}>
          <line x1={x0 - 4} y1={ys(e)} x2={x0 + W} y2={ys(e)} className="stroke-line" strokeDasharray="2 5" />
          <T x={x0 - 8} y={ys(e) + 4} size={10} anchor="end" cls="fill-ink-muted">{e === 0 ? "1" : `1e${e}`}</T>
        </g>
      ))}
      {[0, 300, 600, 900, 1200].map((d) => (
        <T key={d} x={xs(d)} y={y0 + 16} size={10} anchor="middle" cls="fill-ink-muted">{String(d)}</T>
      ))}
      <polyline points={pts} fill="none" className="stroke-collapse" strokeWidth={3} />
      {marks.map(([d, l]) => <circle key={d} cx={xs(d)} cy={ys(-0.016 * d)} r={5} className="fill-quantum" />)}
      <T x={xs(100) + 10} y={ys(-1.6) - 8} size={10} cls="fill-quantum">100 km: 0.025</T>
      <T x={xs(500) + 10} y={ys(-8) - 8} size={10} cls="fill-quantum">500 km: 1e-8</T>
      <T x={xs(1200) - 10} y={ys(-19.2) - 10} size={10} anchor="end" cls="fill-quantum">1,200 km: 6e-20</T>
      <T x={x0 + W / 2} y={y0 + 32} size={11} anchor="middle" cls="fill-ink">fibre length (km)</T>
      <T x={14} y={20} size={11} cls="fill-ink">fraction of photons arriving</T>
      <T x={20} y={262} size={10} cls="fill-ink-muted">Using 0.16 dB/km, the figure for the best commercial fibre quoted in the satellite paper.</T>
    </Svg>
  );
}

function FtLadder() {
  const steps: [string, string, string][] = [
    ["1", "Good physical qubits", "Two-qubit fidelity near 99.8% reported (ions)"],
    ["2", "Logical memory below threshold", "Shown: Google d = 3, 5, 7"],
    ["3", "Logical gates and many logical qubits", "Partly: up to 48, with error detection"],
    ["4", "Logical error low enough for long runs", "Not yet: ~1e-3 now vs ~1e-12 needed"],
    ["5", "A useful algorithm, end to end", "Not yet"],
  ];
  const status = ["done", "done", "part", "todo", "todo"];
  return (
    <Svg w={600} h={290} label="Five-step ladder to fault tolerance with the status of each step: physical qubits and logical memory shown, logical gates partly shown, low logical error and a useful algorithm not yet">
      {steps.map(([n, t, d], i) => {
        const y = 14 + i * 54;
        const cls = status[i] === "done" ? "quantum" : status[i] === "part" ? "collapse" : "ink";
        return (
          <g key={n}>
            <rect x={20 + i * 14} y={y} width={540 - i * 14} height={44} rx={6} className={status[i] === "done" ? "fill-quantum" : status[i] === "part" ? "fill-collapse" : "fill-ink-soft"} fillOpacity={0.14} stroke="none" />
            <rect x={20 + i * 14} y={y} width={540 - i * 14} height={44} rx={6} fill="none" className={status[i] === "done" ? "stroke-quantum" : status[i] === "part" ? "stroke-collapse" : "stroke-ink-soft"} strokeWidth={2} strokeDasharray={status[i] === "todo" ? "5 4" : undefined} />
            <T x={34 + i * 14} y={y + 19} size={12} cls="fill-ink">{`${n}. ${t}`}</T>
            <T x={34 + i * 14} y={y + 36} size={10} cls="fill-ink-muted">{d}</T>
            <T x={548} y={y + 19} size={10} anchor="end" cls={cls === "quantum" ? "fill-quantum" : cls === "collapse" ? "fill-collapse" : "fill-ink-muted"}>{status[i] === "done" ? "shown" : status[i] === "part" ? "partial" : "open"}</T>
          </g>
        );
      })}
      <T x={20} y={286} size={10} cls="fill-ink-muted">Status as read from the sources opened in this course; it will change.</T>
    </Svg>
  );
}

function BitOrder() {
  const xs = [330, 390, 450], lab = ["q2", "q1", "q0"], val = ["0", "1", "0"];
  return (
    <Svg w={560} h={200} label="Qiskit bit ordering: in a printed bitstring the rightmost character is qubit 0 and the leftmost is the highest numbered qubit">
      <T x={20} y={22} size={12} cls="fill-ink">circuit: X on qubit 1</T>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <T x={20} y={64 + i * 34} size={12} cls="fill-ink-muted">q{i}</T>
          <line x1={50} y1={60 + i * 34} x2={250} y2={60 + i * 34} className="stroke-line" strokeWidth={1.5} />
        </g>
      ))}
      <rect x={135} y={79} width={30} height={30} rx={4} className="fill-quantum" fillOpacity={0.2} stroke="none" />
      <rect x={135} y={79} width={30} height={30} rx={4} fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={150} y={99} size={13} anchor="middle" cls="fill-ink">X</T>
      <T x={330} y={22} size={12} cls="fill-ink">printed key</T>
      {val.map((v, i) => (
        <g key={i}>
          <rect x={xs[i] - 18} y={36} width={36} height={40} rx={4} fill="none" className={v === "1" ? "stroke-collapse" : "stroke-line"} strokeWidth={2} />
          <T x={xs[i]} y={63} size={18} anchor="middle" cls={v === "1" ? "fill-collapse" : "fill-ink"}>{v}</T>
          <T x={xs[i]} y={92} size={11} anchor="middle" cls="fill-ink-muted">{lab[i]}</T>
        </g>
      ))}
      <T x={330} y={118} size={11} cls="fill-ink-muted">leftmost = highest qubit</T>
      <T x={330} y={134} size={11} cls="fill-ink-muted">rightmost = qubit 0</T>
      <T x={20} y={170} size={11} cls="fill-ink-muted">Key '010'. Integer value = q0·1 + q1·2 + q2·4 = 2.</T>
    </Svg>
  );
}

function CircuitAnatomy() {
  const ys = [60, 120];
  return (
    <Svg w={600} h={250} label="Anatomy of a circuit diagram: horizontal wires are qubits, boxes are gates, a dot and plus symbol is a controlled NOT, and the meter symbol is a measurement into a classical bit">
      {ys.map((y, i) => (
        <g key={i}>
          <T x={14} y={y + 4} size={12} cls="fill-ink">q{i}</T>
          <line x1={44} y1={y} x2={560} y2={y} className="stroke-ink" strokeWidth={1.5} />
        </g>
      ))}
      <T x={14} y={200} size={12} cls="fill-ink">c</T>
      <line x1={44} y1={197} x2={560} y2={197} className="stroke-ink-soft" strokeWidth={1} />
      <line x1={44} y1={203} x2={560} y2={203} className="stroke-ink-soft" strokeWidth={1} />
      <rect x={90} y={42} width={36} height={36} rx={4} className="fill-quantum" fillOpacity={0.2} stroke="none" />
      <rect x={90} y={42} width={36} height={36} rx={4} fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={108} y={66} size={14} anchor="middle" cls="fill-ink">H</T>
      <circle cx={220} cy={60} r={6} className="fill-ink" />
      <line x1={220} y1={60} x2={220} y2={136} className="stroke-ink" strokeWidth={2} />
      <circle cx={220} cy={120} r={16} fill="none" className="stroke-ink" strokeWidth={2} />
      <line x1={204} y1={120} x2={236} y2={120} className="stroke-ink" strokeWidth={2} />
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={340 + i * 90} y={ys[i] - 18} width={36} height={36} rx={4} fill="none" className="stroke-collapse" strokeWidth={2} />
          <path d={`M ${346 + i * 90} ${ys[i] + 8} A 12 12 0 0 1 ${370 + i * 90} ${ys[i] + 8}`} fill="none" className="stroke-collapse" strokeWidth={1.5} />
          <line x1={358 + i * 90} y1={ys[i] + 8} x2={366 + i * 90} y2={ys[i] - 8} className="stroke-collapse" strokeWidth={1.5} />
          <line x1={358 + i * 90} y1={ys[i] + 18} x2={358 + i * 90} y2={i === 0 ? 197 : 197} className="stroke-collapse" strokeWidth={1} strokeDasharray="3 3" />
        </g>
      ))}
      <T x={108} y={24} size={11} anchor="middle" cls="fill-ink-muted">gate</T>
      <T x={220} y={24} size={11} anchor="middle" cls="fill-ink-muted">control • target</T>
      <T x={394} y={24} size={11} anchor="middle" cls="fill-ink-muted">measure</T>
      <Arrow x1={170} y1={228} x2={290} y2={228} cls="stroke-quantum" w={1.5} />
      <T x={300} y={232} size={11} cls="fill-ink-muted">time runs left to right</T>
    </Svg>
  );
}

function TranspileFlow() {
  const bx = [10, 145, 280, 415], lab = ["Layout", "Routing", "Translation", "Optimization"];
  const sub = ["choose physical qubits", "insert SWAPs", "to native gates", "cancel and merge"];
  return (
    <Svg w={560} h={230} label="The transpiler stages: layout chooses physical qubits, routing inserts swaps, translation rewrites gates in the device's native set, and optimization cancels redundant gates">
      <T x={10} y={20} size={12} cls="fill-ink">your circuit</T>
      <Arrow x1={60} y1={28} x2={60} y2={54} cls="stroke-quantum" />
      {bx.map((x, i) => (
        <g key={i}>
          <Box x={x} y={58} w={125} h={46} label={lab[i]} size={12} />
          <T x={x + 62} y={124} size={10} anchor="middle" cls="fill-ink-muted">{sub[i]}</T>
          {i < 3 && <Arrow x1={x + 126} y1={81} x2={bx[i + 1] - 2} y2={81} cls="stroke-quantum" w={1.5} />}
        </g>
      ))}
      <Arrow x1={477} y1={104} x2={477} y2={156} cls="stroke-quantum" />
      <T x={550} y={176} size={12} anchor="end" cls="fill-ink">a circuit the device accepts</T>
      <T x={10} y={206} size={11} cls="fill-ink-muted">Stages as listed on IBM's optimization page.</T>
    </Svg>
  );
}

function HwWorkflow() {
  const bx = [8, 118, 228, 338, 448], lab = ["Build", "Transpile", "Submit", "Queue", "Results"];
  const cls = ["quantum", "quantum", "quantum", "collapse", "quantum"] as const;
  return (
    <Svg w={560} h={200} label="From simulator to hardware: build the circuit, transpile it for the device, submit a job, wait in the queue, then read counts or expectation values">
      {bx.map((x, i) => (
        <g key={i}>
          <Box x={x} y={50} w={100} h={46} label={lab[i]} cls={cls[i]} size={12} />
          <T x={x + 50} y={36} size={10} anchor="middle" cls="fill-ink-muted">{i + 1}</T>
          {i < 4 && <Arrow x1={x + 101} y1={73} x2={bx[i + 1] - 2} y2={73} cls="stroke-quantum" w={1.5} />}
        </g>
      ))}
      <T x={8} y={130} size={11} cls="fill-ink-muted">Only the queue is out of your hands.</T>
      <T x={8} y={150} size={11} cls="fill-ink-muted">The same circuit on a noiseless simulator skips steps 2 to 4.</T>
    </Svg>
  );
}

function GateSymbols() {
  // each cell: x offset, label
  const cells = ["H", "X", "CNOT", "CZ", "SWAP", "Toffoli"];
  const w = 90;
  const wire = (x: number, y: number) => <line x1={x + 6} y1={y} x2={x + w - 6} y2={y} className="stroke-line" strokeWidth={1.5} />;
  return (
    <Svg w={560} h={210} label="Common gate symbols: boxed single qubit gates H and X, a controlled NOT drawn as a dot and a circled plus, a controlled Z drawn as two dots, a swap drawn as two crosses, and a Toffoli drawn as two dots and a circled plus">
      {cells.map((c, i) => {
        const x = 10 + i * w;
        const ys = [50, 100, 150];
        return (
          <g key={c}>
            {(i < 2 ? [100] : i < 5 ? [70, 130] : ys).map((y) => <g key={y}>{wire(x, y)}</g>)}
            <T x={x + w / 2} y={196} size={11} anchor="middle" cls="fill-ink">{c}</T>
          </g>
        );
      })}
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={10 + i * w + 27} y={85} width={30} height={30} rx={4} className="fill-quantum" fillOpacity={0.2} stroke="none" />
          <rect x={10 + i * w + 27} y={85} width={30} height={30} rx={4} fill="none" className="stroke-quantum" strokeWidth={2} />
          <T x={10 + i * w + 42} y={105} size={13} anchor="middle" cls="fill-ink">{i === 0 ? "H" : "X"}</T>
        </g>
      ))}
      <g>
        <circle cx={10 + 2 * w + 45} cy={70} r={5} className="fill-ink" />
        <line x1={10 + 2 * w + 45} y1={70} x2={10 + 2 * w + 45} y2={146} className="stroke-ink" strokeWidth={2} />
        <circle cx={10 + 2 * w + 45} cy={130} r={14} fill="none" className="stroke-ink" strokeWidth={2} />
        <line x1={10 + 2 * w + 31} y1={130} x2={10 + 2 * w + 59} y2={130} className="stroke-ink" strokeWidth={2} />
      </g>
      <g>
        <circle cx={10 + 3 * w + 45} cy={70} r={5} className="fill-ink" />
        <circle cx={10 + 3 * w + 45} cy={130} r={5} className="fill-ink" />
        <line x1={10 + 3 * w + 45} y1={70} x2={10 + 3 * w + 45} y2={130} className="stroke-ink" strokeWidth={2} />
      </g>
      <g>
        {[70, 130].map((y) => (
          <g key={y}>
            <line x1={10 + 4 * w + 37} y1={y - 8} x2={10 + 4 * w + 53} y2={y + 8} className="stroke-ink" strokeWidth={2} />
            <line x1={10 + 4 * w + 37} y1={y + 8} x2={10 + 4 * w + 53} y2={y - 8} className="stroke-ink" strokeWidth={2} />
          </g>
        ))}
        <line x1={10 + 4 * w + 45} y1={70} x2={10 + 4 * w + 45} y2={130} className="stroke-ink" strokeWidth={2} />
      </g>
      <g>
        <circle cx={10 + 5 * w + 45} cy={50} r={5} className="fill-ink" />
        <circle cx={10 + 5 * w + 45} cy={100} r={5} className="fill-ink" />
        <line x1={10 + 5 * w + 45} y1={50} x2={10 + 5 * w + 45} y2={166} className="stroke-ink" strokeWidth={2} />
        <circle cx={10 + 5 * w + 45} cy={150} r={14} fill="none" className="stroke-ink" strokeWidth={2} />
        <line x1={10 + 5 * w + 31} y1={150} x2={10 + 5 * w + 59} y2={150} className="stroke-ink" strokeWidth={2} />
      </g>
      <T x={10} y={18} size={11} cls="fill-ink-muted">Dots are controls. A circled plus is the NOT target. CZ and SWAP are symmetric.</T>
    </Svg>
  );
}

function FrameworkStack() {
  const rows = [
    { y: 20, label: "Your idea", sub: "algorithm, experiment or model" },
    { y: 76, label: "Framework", sub: "Qiskit · Cirq · PennyLane · Braket SDK · QDK (Q#)" },
    { y: 132, label: "Compiler", sub: "layout, routing, native gates, optimisation" },
    { y: 188, label: "Backend", sub: "exact simulator · noisy simulator · cloud QPU" },
  ];
  return (
    <Svg w={560} h={260} label="The software stack: your idea is written in a framework, compiled for a target, and run on a simulator or a quantum processor, and the layers are mostly independent">
      {rows.map((r, i) => (
        <g key={r.label}>
          <Box x={20} y={r.y} w={520} h={44} label="" cls={i === 1 ? "collapse" : "quantum"} size={12} />
          <T x={36} y={r.y + 19} size={13} cls="fill-ink">{r.label}</T>
          <T x={36} y={r.y + 36} size={10} cls="fill-ink-muted">{r.sub}</T>
          {i < 3 && <Arrow x1={280} y1={r.y + 45} x2={280} y2={rows[i + 1].y - 1} cls="stroke-quantum" w={1.5} />}
        </g>
      ))}
      <T x={20} y={252} size={10} cls="fill-ink-muted">Switching framework changes the syntax of the second layer, not the physics.</T>
    </Svg>
  );
}

function TeleportCircuit() {
  const ys = [50, 100, 150];
  return (
    <Svg w={600} h={250} label="Teleportation circuit: a Bell pair is made on qubits 1 and 2, qubit 0 and qubit 1 are Bell measured, and two classical bits control X and Z corrections on qubit 2">
      {ys.map((y, i) => (
        <g key={i}>
          <T x={10} y={y + 4} size={12} cls="fill-ink">q{i}</T>
          <line x1={34} y1={y} x2={575} y2={y} className="stroke-ink" strokeWidth={1.5} />
        </g>
      ))}
      <T x={34} y={28} size={10} cls="fill-ink-muted">state to send</T>
      <rect x={70} y={82} width={30} height={30} rx={4} className="fill-quantum" fillOpacity={0.2} stroke="none" />
      <rect x={70} y={82} width={30} height={30} rx={4} fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={85} y={102} size={13} anchor="middle" cls="fill-ink">H</T>
      <circle cx={140} cy={100} r={5} className="fill-ink" />
      <line x1={140} y1={100} x2={140} y2={150} className="stroke-ink" strokeWidth={2} />
      <circle cx={140} cy={150} r={13} fill="none" className="stroke-ink" strokeWidth={2} />
      <line x1={127} y1={150} x2={153} y2={150} className="stroke-ink" strokeWidth={2} />
      <circle cx={200} cy={50} r={5} className="fill-ink" />
      <line x1={200} y1={50} x2={200} y2={100} className="stroke-ink" strokeWidth={2} />
      <circle cx={200} cy={100} r={13} fill="none" className="stroke-ink" strokeWidth={2} />
      <line x1={187} y1={100} x2={213} y2={100} className="stroke-ink" strokeWidth={2} />
      <rect x={240} y={32} width={30} height={30} rx={4} className="fill-quantum" fillOpacity={0.2} stroke="none" />
      <rect x={240} y={32} width={30} height={30} rx={4} fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={255} y={52} size={13} anchor="middle" cls="fill-ink">H</T>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={310 + i * 0} y={ys[i] - 15 + 0} width={30} height={30} rx={4} fill="none" className="stroke-collapse" strokeWidth={2} />
          <path d={`M ${315} ${ys[i] + 7} A 10 10 0 0 1 ${335} ${ys[i] + 7}`} fill="none" className="stroke-collapse" strokeWidth={1.5} />
        </g>
      ))}
      <line x1={325} y1={65} x2={325} y2={200} className="stroke-collapse" strokeWidth={1} strokeDasharray="3 3" />
      <line x1={325} y1={115} x2={405} y2={115} className="stroke-collapse" strokeWidth={0} />
      <line x1={420} y1={200} x2={420} y2={165} className="stroke-collapse" strokeWidth={1.5} strokeDasharray="3 3" />
      <line x1={500} y1={200} x2={500} y2={165} className="stroke-collapse" strokeWidth={1.5} strokeDasharray="3 3" />
      <line x1={325} y1={200} x2={500} y2={200} className="stroke-collapse" strokeWidth={1.5} strokeDasharray="3 3" />
      <rect x={405} y={135} width={30} height={30} rx={4} className="fill-collapse" fillOpacity={0.2} stroke="none" />
      <rect x={405} y={135} width={30} height={30} rx={4} fill="none" className="stroke-collapse" strokeWidth={2} />
      <T x={420} y={155} size={13} anchor="middle" cls="fill-ink">X</T>
      <rect x={485} y={135} width={30} height={30} rx={4} className="fill-collapse" fillOpacity={0.2} stroke="none" />
      <rect x={485} y={135} width={30} height={30} rx={4} fill="none" className="stroke-collapse" strokeWidth={2} />
      <T x={500} y={155} size={13} anchor="middle" cls="fill-ink">Z</T>
      <T x={90} y={188} size={10} cls="fill-ink-muted">1. Bell pair</T>
      <T x={150} y={226} size={10} cls="fill-ink-muted">2. entangle</T>
      <T x={275} y={226} size={10} cls="fill-ink-muted">3. measure</T>
      <T x={385} y={226} size={10} cls="fill-ink-muted">4. corrections</T>
    </Svg>
  );
}

function TeleportFidelity() {
  const x0 = 70, y0 = 190, W = 440, Hh = 150;
  const X = (F: number) => x0 + ((F - 0.25) / 0.75) * W;
  const Y = (f: number) => y0 - ((f - 0.4) / 0.6) * Hh;
  return (
    <Svg w={560} h={250} label="Average teleportation fidelity against the fidelity of the shared pair: a straight line from 0.5 at pair fidelity 0.25 to 1 at pair fidelity 1, crossing the classical limit of two thirds at pair fidelity one half">
      <T x={20} y={20} size={12} cls="fill-ink">average fidelity of the teleported state</T>
      <line x1={x0} y1={y0} x2={x0 + W} y2={y0} className="stroke-ink-soft" strokeWidth={1} />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - Hh - 10} className="stroke-ink-soft" strokeWidth={1} />
      <line x1={X(0.25)} y1={Y(0.5)} x2={X(1)} y2={Y(1)} className="stroke-quantum" strokeWidth={2.5} />
      <line x1={x0} y1={Y(2 / 3)} x2={x0 + W} y2={Y(2 / 3)} className="stroke-collapse" strokeWidth={1.5} strokeDasharray="5 4" />
      <T x={x0 + W} y={Y(2 / 3) - 6} size={11} anchor="end" cls="fill-collapse">best measure-and-send: 2/3</T>
      <circle cx={X(0.5)} cy={Y(2 / 3)} r={5} className="fill-ink" />
      <T x={X(0.5) + 8} y={Y(2 / 3) + 18} size={11} cls="fill-ink">pair fidelity 1/2</T>
      <circle cx={X(1)} cy={Y(1)} r={5} className="fill-quantum" />
      <T x={X(1) - 8} y={Y(1) + 18} size={11} anchor="end" cls="fill-ink">perfect pair</T>
      {[0.25, 0.5, 0.75, 1].map((F) => (
        <T key={F} x={X(F)} y={y0 + 16} size={11} anchor="middle" cls="fill-ink-muted">{F}</T>
      ))}
      <T x={x0 + W / 2} y={y0 + 34} size={11} anchor="middle" cls="fill-ink-muted">fidelity of the shared pair</T>
    </Svg>
  );
}

function QkdRate() {
  const x0 = 70, y0 = 190, W = 440, Hh = 150, qm = 0.12;
  const h = (q: number) => (q <= 0 || q >= 1 ? 0 : -q * Math.log2(q) - (1 - q) * Math.log2(1 - q));
  const X = (q: number) => x0 + (q / qm) * W;
  const Y = (r: number) => y0 - r * Hh;
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const q = (i / 60) * qm;
    pts.push(`${X(q)},${Y(Math.max(0, 1 - 2 * h(q)))}`);
  }
  return (
    <Svg w={560} h={250} label="Asymptotic BB84 secret fraction one minus two times the binary entropy of the error rate, falling from 1 at zero error to about zero at 11 percent">
      <T x={20} y={20} size={12} cls="fill-ink">secret fraction of the sifted key, 1 − 2h(Q)</T>
      <line x1={x0} y1={y0} x2={x0 + W} y2={y0} className="stroke-ink-soft" strokeWidth={1} />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - Hh - 10} className="stroke-ink-soft" strokeWidth={1} />
      <polyline points={pts.join(" ")} fill="none" className="stroke-quantum" strokeWidth={2.5} />
      {[0.02, 0.05, 0.11].map((q) => (
        <g key={q}>
          <circle cx={X(q)} cy={Y(Math.max(0, 1 - 2 * h(q)))} r={4} className="fill-collapse" />
          <T x={X(q) + 6} y={Y(Math.max(0, 1 - 2 * h(q))) - 8} size={11} cls="fill-ink">{`${q * 100}%: ${Math.max(0, 1 - 2 * h(q)).toFixed(2)}`}</T>
        </g>
      ))}
      {[0, 0.04, 0.08, 0.12].map((q) => (
        <T key={q} x={X(q)} y={y0 + 16} size={11} anchor="middle" cls="fill-ink-muted">{`${q * 100}%`}</T>
      ))}
      <T x={x0 + W / 2} y={y0 + 34} size={11} anchor="middle" cls="fill-ink-muted">error rate Q in the sifted key</T>
    </Svg>
  );
}

function AmpCurve() {
  const x0 = 60, y0 = 190, W = 440, Hh = 150;
  const th = Math.asin(Math.sqrt(0.1));
  const K = 11;
  const X = (k: number) => x0 + (k / K) * W;
  const Y = (p: number) => y0 - p * Hh;
  const pts = Array.from({ length: K + 1 }, (_, k) => ({ k, p: Math.sin((2 * k + 1) * th) ** 2 }));
  return (
    <Svg w={560} h={250} label="Success probability of amplitude amplification against the number of rounds for an initial success probability of 0.1: it rises to 0.999 at two rounds, then falls and rises again">
      <T x={20} y={20} size={12} cls="fill-ink">chance of success, starting from a = 0.1</T>
      <line x1={x0} y1={y0} x2={x0 + W} y2={y0} className="stroke-ink-soft" strokeWidth={1} />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - Hh - 10} className="stroke-ink-soft" strokeWidth={1} />
      <polyline points={pts.map((q) => `${X(q.k)},${Y(q.p)}`).join(" ")} fill="none" className="stroke-quantum" strokeWidth={2} />
      {pts.map((q) => (
        <circle key={q.k} cx={X(q.k)} cy={Y(q.p)} r={4} className={q.k === 2 ? "fill-collapse" : "fill-quantum"} />
      ))}
      <T x={X(2) + 8} y={Y(0.999) + 4} size={11} cls="fill-ink">2 rounds: 0.999</T>
      <T x={X(0.7)} y={Y(0.3)} size={11} cls="fill-ink-muted">k = 4 overshoots</T>
      {pts.map((q) => (
        <T key={q.k} x={X(q.k)} y={y0 + 16} size={11} anchor="middle" cls="fill-ink-muted">{q.k}</T>
      ))}
      <T x={x0 + W / 2} y={y0 + 34} size={11} anchor="middle" cls="fill-ink-muted">rounds of amplification k</T>
    </Svg>
  );
}

function QldpcCompare() {
  const x0 = 165, W = 320;
  const mx = 3444;
  const bar = (y: number, v: number, label: string, cls: string, txt: string) => (
    <g key={label}>
      <T x={20} y={y + 20} size={12} cls="fill-ink">{label}</T>
      <rect x={x0} y={y} width={(v / mx) * W} height={32} rx={4} className={cls} fillOpacity={0.3} stroke="none" />
      <rect x={x0} y={y} width={(v / mx) * W} height={32} rx={4} fill="none" className={cls === "fill-collapse" ? "stroke-collapse" : "stroke-quantum"} strokeWidth={2} />
      <T x={x0 + (v / mx) * W + 8} y={y + 20} size={12} cls="fill-ink">{txt}</T>
    </g>
  );
  return (
    <Svg w={600} h={170} label="Physical qubits for twelve logical qubits at distance twelve: 288 for IBM's gross code against about 3,444 for twelve separate surface code patches">
      {bar(16, 3444, "12 surface patches", "fill-collapse", "about 3,444")}
      {bar(64, 288, "IBM gross code", "fill-quantum", "288")}
      <T x={20} y={126} size={11} cls="fill-ink-muted">Both at nominal distance 12. Surface patch = 2d² − 1 = 287 qubits; × 12 = 3,444.</T>
      <T x={20} y={144} size={11} cls="fill-ink-muted">Distance alone does not capture speed, connectivity or logical gates.</T>
    </Svg>
  );
}


function FringeBuildup() {
  const rng = (seed: number) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const x0 = 60, W = 440, P = W / 4;
  const sample = (n: number, seed: number) => {
    const r = rng(seed);
    const out: number[] = [];
    while (out.length < n) {
      const u = r() * W;
      if (r() * 2 < 1 + Math.cos((2 * Math.PI * (u - W / 2)) / P)) out.push(u);
    }
    return out;
  };
  const rows: { n: number; y: number }[] = [
    { n: 10, y: 62 },
    { n: 200, y: 122 },
    { n: 6000, y: 182 },
  ];
  return (
    <Svg w={560} h={230} label="Build-up of a two-slit interference pattern from single detections: with 10 detections the dots look random, with 200 a pattern starts to show, and with 6,000 clear bright and dark fringes appear">
      <T x={20} y={20} size={12} cls="fill-ink">detections on the screen, one particle at a time</T>
      {rows.map(({ n, y }, ri) => {
        const pts = sample(n, 11 + ri);
        const bins = new Array(88).fill(0);
        if (n > 1000) pts.forEach((u) => (bins[Math.min(87, Math.floor((u / W) * 88))] += 1));
        const mx = Math.max(...bins, 1);
        return (
          <g key={n}>
            <T x={20} y={y + 4} size={11} cls="fill-ink-muted">{`N = ${n.toLocaleString("en-US")}`}</T>
            <line x1={x0} y1={y + 18} x2={x0 + W} y2={y + 18} className="stroke-line" strokeWidth={1} />
            {n > 1000
              ? bins.map((b, i) => (
                  <rect key={i} x={x0 + (i * W) / 88} y={y + 18 - (b / mx) * 36} width={W / 88 - 0.5} height={(b / mx) * 36} className="fill-quantum" opacity={0.85} />
                ))
              : pts.map((u, i) => <circle key={i} cx={x0 + u} cy={y + 18 - 4 - ((i * 37) % 24)} r={n > 100 ? 1.6 : 2.6} className="fill-quantum" />)}
          </g>
        );
      })}
    </Svg>
  );
}

function TunnelBarrier() {
  const xl = 40, xb1 = 230, xb2 = 330, xr = 520, yE = 110, yB = 60, yBase = 190;
  const wave = (xa: number, xb: number, amp: number, k: number) => {
    const p: string[] = [];
    for (let x = xa; x <= xb; x += 2) p.push(`${x},${yE + amp * Math.sin((x - xa) * k)}`);
    return p.join(" ");
  };
  const dec: string[] = [];
  for (let x = xb1; x <= xb2; x += 2) dec.push(`${x},${yE - 28 * Math.exp(-((x - xb1) / (xb2 - xb1)) * 3.2)}`);
  return (
    <Svg w={560} h={230} label="A particle wave meets a potential barrier. The wave is large on the left, decays exponentially inside the barrier, and continues with a smaller amplitude on the right">
      <T x={20} y={20} size={12} cls="fill-ink">tunnelling through a barrier of height V and width L</T>
      <rect x={xb1} y={yB} width={xb2 - xb1} height={yBase - yB} className="fill-line" opacity={0.55} />
      <line x1={xl} y1={yE} x2={xr} y2={yE} className="stroke-collapse" strokeDasharray="5 4" strokeWidth={1.2} />
      <T x={xr - 4} y={yE - 40} size={11} anchor="end" cls="fill-collapse">energy E of the particle</T>
      <polyline points={wave(xl, xb1, 28, 0.2)} fill="none" className="stroke-quantum" strokeWidth={2} />
      <polyline points={dec.join(" ")} fill="none" className="stroke-quantum" strokeWidth={2} />
      <polyline points={wave(xb2, xr, 9, 0.2)} fill="none" className="stroke-quantum" strokeWidth={2} />
      <T x={(xb1 + xb2) / 2} y={yB - 8} size={11} anchor="middle" cls="fill-ink">barrier: V &gt; E</T>
      <T x={xl} y={yBase + 22} size={11} cls="fill-ink-muted">incoming wave (large)</T>
      <T x={(xb1 + xb2) / 2} y={yBase + 22} size={11} anchor="middle" cls="fill-ink-muted">decays inside</T>
      <T x={xr} y={yBase + 22} size={11} anchor="end" cls="fill-ink-muted">transmitted (small)</T>
    </Svg>
  );
}

function SpinChain() {
  const data: [string, number][] = [["1", 0.5], ["2", 0.7286], ["5", 0.8835], ["10", 0.9401], ["100", 0.9939]];
  const x0 = 70, y0 = 190, H = 140, bw = 52, gap = 28;
  return (
    <Svg w={560} h={250} label="Probability that a spin prepared up along z is still found up along z after a 90 degree turn made in N equal steps with a measurement at each step: 0.50 for N equals 1, rising to 0.99 for N equals 100">
      <T x={20} y={20} size={12} cls="fill-ink">spin turned by 90° in N equal steps, measured at each step</T>
      <line x1={x0 - 10} y1={y0} x2={x0 + data.length * (bw + gap)} y2={y0} className="stroke-ink-soft" strokeWidth={1} />
      {data.map(([n, v], i) => {
        const x = x0 + i * (bw + gap);
        return (
          <g key={n}>
            <rect x={x} y={y0 - v * H} width={bw} height={v * H} className="fill-quantum" opacity={0.85} />
            <T x={x + bw / 2} y={y0 - v * H - 6} size={11} anchor="middle" cls="fill-ink">{v.toFixed(2)}</T>
            <T x={x + bw / 2} y={y0 + 16} size={11} anchor="middle" cls="fill-ink-muted">{`N = ${n}`}</T>
          </g>
        );
      })}
      <T x={x0 + (data.length * (bw + gap)) / 2 - 14} y={y0 + 36} size={11} anchor="middle" cls="fill-ink-muted">chance the spin ends up along the target axis</T>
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
  "qc-timeline": QcTimeline,
  "amplitude-interference": AmplitudeInterference,
  "qc-stack": QcStack,
  "error-threshold": ErrorThreshold,
  "energy-levels": EnergyLevels,
  "t1-decay": T1Decay,
  "no-cloning": NoCloning,
  "bit-qubit-space": BitQubitSpace,
  "holevo": Holevo,
  "superdense": Superdense,
  "mz-interferometer": MzInterferometer,
  "pure-vs-mixed": PureVsMixed,
  "grover-4": Grover4,
  "bell-circuit": BellCircuit,
  "chsh-setup": ChshSetup,
  "chsh-bound": ChshBound,
  "correlation-curve": CorrelationCurve,
  "cnot-truth": CnotTruth,
  "universality-ladder": UniversalityLadder,
  "qft-circuit": QftCircuit,
  "qpe-circuit": QpeCircuit,
  "algo-landscape": AlgoLandscape,
  "shor-flow": ShorFlow,
  "period-peaks": PeriodPeaks,
  "modexp-cycle": ModexpCycle,
  "grover-geometry": GroverGeometry,
  "grover-curve": GroverCurve,
  "grover-circuit": GroverCircuit,
  "rep-code": RepCode,
  "surface-patch": SurfacePatch,
  "lambda-scaling": LambdaScaling,
  "thermal-occupation": ThermalOccupation,
  "fidelity-budget": FidelityBudget,
  "complexity-map": ComplexityMap,
  "bloch-channels": BlochChannels,
  "trotter-error": TrotterError,
  "adiabatic-levels": AdiabaticLevels,
  "adiabatic-success": AdiabaticSuccess,
  "repeater-chain": RepeaterChain,
  "link-loss": LinkLoss,
  "ft-ladder": FtLadder,
  "qldpc-compare": QldpcCompare,
  "bit-order": BitOrder,
  "circuit-anatomy": CircuitAnatomy,
  "transpile-flow": TranspileFlow,
  "hw-workflow": HwWorkflow,
  "gate-symbols": GateSymbols,
  "framework-stack": FrameworkStack,
  "teleport-circuit": TeleportCircuit,
  "teleport-fidelity": TeleportFidelity,
  "qkd-rate": QkdRate,
  "amp-curve": AmpCurve,
  "fringe-buildup": FringeBuildup,
  "tunnel-barrier": TunnelBarrier,
  "spin-chain": SpinChain,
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
