"use client";

import { useMemo, useState } from "react";
import { groverProb, groverBestK, groverTrace, groverSim, makePairs, survivors, expectedSurvivors, parallelGrover, parallelClassical, machinesForDepth, serialIterations, log2, mulberry32 } from "@/lib/quantum/groverattack";

type Tab = "search" | "cipher" | "parallel" | "keys";
const TABS: { id: Tab; label: string }[] = [
  { id: "search", label: "Grover search" },
  { id: "cipher", label: "Toy key search" },
  { id: "parallel", label: "Parallel machines" },
  { id: "keys", label: "Key sizes" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const f = (x: number, d = 1) => x.toFixed(d);
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
function Plot({ curves, xTitle, yTitle, label }: { curves: Curve[]; xTitle: string; yTitle: string; label: string }) {
  const W = 560, H = 220, L = 46, R = 12, T = 10, B = 34;
  const xs = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const px = (x: number) => L + ((x - x0) / (x1 - x0 || 1)) * (W - L - R), py = (y: number) => T + (1 - y) * (H - T - B);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label={label}>
        {[0, 0.5, 1].map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(1)}</text></g>)}
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => { const x = x0 + t * (x1 - x0); return <text key={i} x={px(x)} y={H - 16} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{Math.round(x)}</text>; })}
        {curves.map((c) => <polyline key={c.name} fill="none" strokeWidth="2" strokeDasharray={c.dash} className={`stroke-current ${c.cls}`} points={c.xs.map((x, i) => `${px(x)},${py(c.ys[i])}`).join(" ")} />)}
        <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">{xTitle}</text>
        <text x={12} y={H / 2} transform={`rotate(-90 12 ${H / 2})`} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">{yTitle}</text>
      </svg>
      <p className="text-xs text-ink-soft mt-1">{curves.map((c) => c.name).join(". ")}</p>
    </div>
  );
}

function Search() {
  const [n, setN] = useState(8), [Mraw, setM] = useState(1), [k, setK] = useState(6);
  const N = 1 << n;
  const M = Math.min(Mraw, N / 2);
  const kb = groverBestK(N, M);
  const kmax = Math.max(2 * kb + 2, 8);
  const trace = useMemo(() => { const marked: number[] = []; for (let i = 0; i < M; i++) marked.push(Math.floor((i * N) / M)); return groverTrace(n, marked, kmax); }, [n, M, kmax]);
  const xs = trace.map((_, i) => i);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Grover search looks for a marked item among N = 2^n. Each iteration flips the sign of the marked amplitudes and then reflects every amplitude about the average, which rotates the state a fixed angle toward the marked items. The picture below is an exact state-vector simulation. After about pi/4 times the square root of N/M iterations the marked items are found with probability close to 1. Keep going and the state rotates past them, and the probability falls again.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`n = ${n} qubits (N = ${N.toLocaleString("en-US")})`, n, 3, 12, 1, (x) => { setN(x); setK(Math.max(1, groverBestK(1 << x, M))); })}
        {slider(`Marked items M = ${M}`, M, 1, Math.min(16, N / 2), 1, setM)}
        {slider(`Iterations k = ${k}`, k, 0, Math.min(kmax, 80), 1, setK)}
      </div>
      <table className="text-sm"><tbody>
        <Row k="Best number of iterations" v={String(kb)} note={`pi/4 x sqrt(N/M) = ${f((Math.PI / 4) * Math.sqrt(N / M), 2)}`} />
        <Row k="Success probability at your k" v={`${f(100 * (trace[Math.min(k, kmax)] ?? 0), 2)}%`} note={`Formula: ${f(100 * groverProb(N, M, k), 2)}%`} />
        <Row k="Success at the best k" v={`${f(100 * groverProb(N, M, kb), 2)}%`} />
        <Row k="Classical guessing, same probability" v={`about ${Math.round(groverProb(N, M, kb) * N / M).toLocaleString("en-US")} tries`} note="Random trials to reach the same chance of success, approximately" />
      </tbody></table>
      <Plot label="Success probability against the number of iterations" xTitle="Iterations" yTitle="Probability of a marked item" curves={[{ name: "Solid: exact simulation", xs, ys: trace, cls: "text-quantum" }, { name: "Dashed: sin squared of (2k+1) theta", xs, ys: xs.map((i) => groverProb(N, M, i)), cls: "text-ink", dash: "4 3" }]} />
    </div>
  );
}

function Cipher() {
  const [K, setK] = useState(12), [m, setM] = useState(1), [seed, setSeed] = useState(1), [shots, setShots] = useState(0);
  const secret = useMemo(() => Math.floor(mulberry32(seed * 7919)() * (1 << K)), [seed, K]);
  const pairs = useMemo(() => makePairs(K, secret, m, seed), [K, secret, m, seed]);
  const sv = useMemo(() => survivors(K, pairs), [K, pairs]);
  const N = 1 << K, M = sv.length, kb = groverBestK(N, M), p = groverProb(N, M, kb);
  const run = useMemo(() => {
    if (shots === 0) return null;
    const r = mulberry32(shots * 31 + seed);
    if (r() < p) return { key: sv[Math.floor(r() * sv.length)], good: true };
    let key = Math.floor(r() * N);
    while (sv.indexOf(key) >= 0) key = Math.floor(r() * N);
    return { key, good: false };
  }, [shots, sv, p, N, seed]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A small block cipher with an 8-bit block and a key of 8 to 14 bits stands in for a real one. An attacker knows some pairs of plaintext and ciphertext and wants the key. The oracle marks every key that reproduces all the known pairs. With few pairs several wrong keys also fit, and Grover finds one of the fitting keys, which may not be the real one. The numbers of qubits are tiny and the cipher is a toy. The point is the counting.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Key bits = ${K}`, K, 8, 14, 1, setK)}
        {slider(`Known plaintext-ciphertext pairs = ${m}`, m, 1, 3, 1, setM)}
        <button className={btn} onClick={() => { setSeed(seed + 1); setShots(0); }}>New secret key</button>
        <button className={btn} onClick={() => setShots(shots + 1)}>Run Grover and measure</button>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Secret key" v={String(secret)} note={`${N.toLocaleString("en-US")} possible keys`} />
        <Row k="Keys that fit all pairs" v={String(M)} note={`Predicted about ${f(expectedSurvivors(K, m), 2)} on average. Found by trying every key.`} />
        <Row k="Best number of Grover iterations" v={String(kb)} note={`Classical brute force needs about ${Math.round(N / (M + 1)).toLocaleString("en-US")} tries on average`} />
        <Row k="Chance the result is a fitting key" v={`${f(100 * p, 2)}%`} note={`Checked by state-vector simulation: ${f(100 * groverSim(K, sv, kb), 2)}%`} />
        <Row k="Chance it is the real key" v={`${f((100 * p) / M, 2)}%`} note="If several keys fit, the others look equally good" />
      </tbody></table>
      {run && <p className="text-sm text-ink-muted">Measured key: <span className="font-mono text-ink">{run.key}</span>. {run.good ? (run.key === secret ? "It is the secret key." : "It fits every known pair but is not the secret key. Another pair would tell them apart.") : "It does not fit the known pairs. Grover failed this time, which happens with the probability shown."}</p>}
    </div>
  );
}

function Parallel() {
  const [bits, setBits] = useState(128), [s, setS] = useState(0), [o, setO] = useState(20), [d, setD] = useState(96);
  const c = parallelClassical(bits, s), g = parallelGrover(bits, s);
  const need = machinesForDepth(bits, o, d);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Classical brute force speeds up in proportion to the number of machines: 1,000 machines are 1,000 times faster. Grover does not. Splitting the key space among 2^s machines shortens each machine&apos;s run by only 2^(s/2), and the total number of oracle calls across all machines rises. The square-root speedup is also a speedup of serial depth, so a limit on how long one quantum computation can run matters. The figures are in oracle calls, and one call costs far more than a classical trial.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Key bits = ${bits}`, bits, 40, 256, 8, setBits)}
        {slider(`log2 of machines = ${s}`, s, 0, Math.min(bits, 80), 1, setS)}
        {slider(`log2 of oracle depth = ${o} (assumption)`, o, 0, 40, 1, setO)}
        {slider(`log2 of depth limit = ${d}`, d, 20, 128, 1, setD)}
      </div>
      <table className="text-sm"><thead><tr><th className="text-left font-normal text-ink-soft pr-6"></th><th className="text-left font-normal text-ink-soft pr-6">Per machine, log2</th><th className="text-left font-normal text-ink-soft">Total, log2</th></tr></thead>
        <tbody>
          <tr><td className="pr-6">Classical brute force</td><td className="pr-6 font-mono">{f(log2(c.perMachine))}</td><td className="font-mono">{f(log2(c.total))}</td></tr>
          <tr><td className="pr-6">Grover</td><td className="pr-6 font-mono">{f(log2(g.perMachine))}</td><td className="font-mono">{f(log2(g.total))}</td></tr>
          <tr><td className="pr-6">Grover, serial depth in gate units</td><td className="pr-6 font-mono">{f(log2(g.perMachine) + o)}</td><td className="font-mono"></td></tr>
        </tbody></table>
      <p className="text-sm text-ink-muted">With an oracle depth of 2^{o} and a depth limit of 2^{d}, a single machine is enough only if {f(log2(serialIterations(bits)) + o)} is at most {d}. {need === 0 ? "In this case one machine fits." : `The key space must be split among at least 2^${need} machines, and the total oracle calls become ${f(log2(parallelGrover(bits, need).total))} in log2.`}</p>
      <p className="text-xs text-ink-soft">The oracle depth is an assumption you can change. The lab does not compute the depth of the AES circuit, and no measured figure is built in. The depth limit stands for the practical limit on one quantum computation, whose real value nobody knows.</p>
    </div>
  );
}

function Keys() {
  const [o, setO] = useState(20);
  const rows = [{ n: "AES-128 key search", b: 128 }, { n: "AES-192 key search", b: 192 }, { n: "AES-256 key search", b: 256 }, { n: "SHA-256 preimage search", b: 256 }];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Against a symmetric cipher, Grover turns a search of 2^k keys into about 2^(k/2) iterations. That is a quadratic speedup, not the exponential speedup of Shor&apos;s algorithm against public-key schemes. The usual advice is therefore to double the key length: a 256-bit key leaves about 128 bits of Grover work. The table gives the arithmetic. It ignores the cost of one iteration, which holds a whole cipher evaluation run in superposition and error-corrected. Change the assumed oracle depth to see how that moves the total.</p>
      {slider(`Assumed log2 of oracle depth = ${o}`, o, 0, 40, 1, setO)}
      <table className="text-sm"><thead><tr><th className="text-left font-normal text-ink-soft pr-6">Target</th><th className="text-left font-normal text-ink-soft pr-6">Classical trials, log2</th><th className="text-left font-normal text-ink-soft pr-6">Grover iterations, log2</th><th className="text-left font-normal text-ink-soft">Serial Grover depth, log2</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.n}><td className="pr-6">{r.n}</td><td className="pr-6 font-mono">{r.b - 1}</td><td className="pr-6 font-mono">{f(log2(serialIterations(r.b)), 2)}</td><td className="font-mono">{f(log2(serialIterations(r.b)) + o, 1)}</td></tr>)}</tbody></table>
      <p className="text-xs text-ink-soft">The classical column is the average, half of the search space. The depth column adds your assumed oracle depth to the iteration count. Published resource estimates for attacking AES with Grover, which I recall exist and which I cannot quote from memory, include the cost of the circuit, error correction and the limit on depth, and they are the figures to use.</p>
    </div>
  );
}

export default function GroverAttackLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "search");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "search" && <Search />}
      {tab === "cipher" && <Cipher />}
      {tab === "parallel" && <Parallel />}
      {tab === "keys" && <Keys />}
    </div>
  );
}
