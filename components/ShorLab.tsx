"use client";

import { useMemo, useState } from "react";
import {
  SEMIPRIMES, gcd, modPow, orderOf, reduce, allBases, baseSummary, powers, countingQubits, periodDist,
  postProcess, outcomeStats, sampleY, peaks, toyRsa, smallestFactor, bitsOf,
} from "../lib/quantum/shor";

type Tab = "factor" | "quantum" | "bases" | "rsa" | "scale";
const TABS: { id: Tab; label: string }[] = [
  { id: "factor", label: "Factor" },
  { id: "quantum", label: "Period finding" },
  { id: "bases", label: "Which a works?" },
  { id: "rsa", label: "Toy RSA" },
  { id: "scale", label: "Real scale" },
];
const PRIMES = [5, 7, 11, 13, 17, 19, 23];
const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
const statusText: Record<string, string> = { lucky: "lucky gcd", odd: "odd period", trivial: "a^(r/2) ≡ −1", ok: "works" };
const statusCls: Record<string, string> = { lucky: "text-ink-soft", odd: "text-ink-soft", trivial: "text-ink-soft", ok: "text-quantum" };

function Histogram({ Q, P, r, hi }: { Q: number; P: Float64Array; r: number; hi: number | null }) {
  const W = 640, H = 170, L = 8, B = 28;
  const cols = Math.min(Q, 512);
  const per = Q / cols;
  const vals: number[] = [];
  let mx = 0;
  for (let c = 0; c < cols; c++) {
    let m = 0;
    for (let y = Math.floor(c * per); y < Math.floor((c + 1) * per); y++) m = Math.max(m, P[y]);
    vals.push(m); mx = Math.max(mx, m);
  }
  const bw = (W - 2 * L) / cols;
  const ticks: number[] = [];
  if (r > 0) for (let k = 0; k < r; k++) ticks.push((k * Q) / r);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto text-quantum" role="img" aria-label="Probability of each measurement outcome y of the counting register">
      <line x1={L} y1={H - B} x2={W - L} y2={H - B} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.6} />
      {vals.map((v, c) => v > 0 && (
        <rect key={c} x={L + c * bw} y={H - B - (v / (mx || 1)) * (H - B - 14)} width={Math.max(bw - 0.3, 0.6)} height={(v / (mx || 1)) * (H - B - 14)} fill="currentColor" fillOpacity={0.85} />
      ))}
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L + (t / Q) * (W - 2 * L)} y1={H - B} x2={L + (t / Q) * (W - 2 * L)} y2={H - B + 6} stroke="currentColor" className="text-ink" />
        </g>
      ))}
      {hi !== null && <line x1={L + (hi / Q) * (W - 2 * L)} y1={8} x2={L + (hi / Q) * (W - 2 * L)} y2={H - B} stroke="currentColor" className="text-ink" strokeDasharray="3 3" />}
      <text x={L} y={H - 8} fontSize={10} className="fill-current text-ink-soft">y = 0</text>
      <text x={W - L} y={H - 8} fontSize={10} textAnchor="end" className="fill-current text-ink-soft">y = {Q - 1}</text>
      <text x={W / 2} y={H - 8} fontSize={10} textAnchor="middle" className="fill-current text-ink-soft">ticks mark k·Q/r</text>
    </svg>
  );
}

export default function ShorLab() {
  const [tab, setTab] = useState<Tab>("factor");
  const [N, setN] = useState(15);
  const [a, setA] = useState(7);
  const [extra, setExtra] = useState(0);
  const [seed, setSeed] = useState(1);
  const [y, setY] = useState<number | null>(null);
  const [tally, setTally] = useState<{ shots: number; ok: number; period: number } | null>(null);
  const [pp, setPp] = useState(3), [qq, setQq] = useState(5), [msg, setMsg] = useState(9);

  const t = Math.min(countingQubits(N, extra), 11);
  const tMin = countingQubits(N, 0) > 11 ? 11 : countingQubits(N, 0);
  const red = useMemo(() => reduce(a, N), [a, N]);
  const r = orderOf(a, N);
  const seq = useMemo(() => powers(a, N, Math.min(Math.max(2 * r + 2, 8), 26)), [a, N, r]);
  const stats = useMemo(() => (tab === "quantum" && r > 0 ? outcomeStats(a, N, t) : null), [tab, a, N, t, r]);
  const dist = useMemo(() => (r > 0 ? periodDist(a, N, t) : null), [a, N, t, r]);
  const post = useMemo(() => (y !== null && dist ? postProcess(y, dist.Q, a, N) : null), [y, dist, a, N]);
  const bases = useMemo(() => allBases(N), [N]);
  const sum = useMemo(() => baseSummary(N), [N]);
  const topPeaks = useMemo(() => (dist ? peaks(dist, 6) : []), [dist]);

  const pickN = (n: number) => {
    setN(n); setY(null); setTally(null);
    let k = 2; while (k < n && gcd(k, n) !== 1) k++;
    const good = allBases(n).find((x) => x.status === "ok" && x.a > 2);
    setA(good ? good.a : k);
  };
  const pickA = (v: number) => { setA(v); setY(null); setTally(null); };
  const measure = () => { if (!dist) return; const s = seed + 1; setSeed(s); setY(sampleY(dist, s * 7919 + N * 31 + a)); };
  const runShots = () => {
    if (!dist) return;
    let ok = 0, per = 0;
    for (let i = 1; i <= 100; i++) {
      const yy = sampleY(dist, i * 104729 + a * 13 + N);
      const p = postProcess(yy, dist.Q, a, N);
      if (p.rFound === dist.r) per++;
      if (p.red && p.red.status === "ok") ok++;
    }
    setTally({ shots: 100, ok, period: per });
  };

  const rsa = useMemo(() => {
    const p = pp, q = qq;
    if (p === q) return null;
    const phi = (p - 1) * (q - 1);
    let e = 3; while (e < phi && gcd(e, phi) !== 1) e += 2;
    if (e >= phi) return null;
    const k = toyRsa(p, q, e);
    const m = msg % k.N;
    const c = modPow(m, e, k.N);
    const f = smallestFactor(k.N);
    const phiAttack = (f - 1) * (k.N / f - 1);
    const dAttack = toyRsa(f, k.N / f, e).d;
    return { ...k, m, c, f, phiAttack, dAttack, back: modPow(c, dAttack, k.N) };
  }, [pp, qq, msg]);

  const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
  const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>

      {(tab === "factor" || tab === "quantum" || tab === "bases") && (
        <div className="flex flex-wrap gap-4 items-end mb-4 text-sm text-ink-muted">
          <label className="flex flex-col gap-1">Number N to factor
            <select className={sel} value={N} onChange={(e) => pickN(Number(e.target.value))}>{SEMIPRIMES.map((n) => <option key={n} value={n}>{n}</option>)}</select>
          </label>
          {tab !== "bases" && (
            <label className="flex flex-col gap-1">Guess a (1 &lt; a &lt; N)
              <input type="number" className={`${sel} w-24`} min={2} max={N - 1} value={a} onChange={(e) => { const v = Math.round(Number(e.target.value)); if (v >= 2 && v < N) pickA(v); }} />
            </label>
          )}
          {tab === "quantum" && (
            <label className="flex flex-col gap-1">Extra counting qubits: +{extra} (t = {t})
              <input type="range" min={0} max={Math.max(0, 11 - tMin)} value={Math.min(extra, Math.max(0, 11 - tMin))} onChange={(e) => { setExtra(Number(e.target.value)); setY(null); setTally(null); }} />
            </label>
          )}
        </div>
      )}

      {tab === "factor" && (
        <div className="grid lg:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="font-semibold text-ink mb-2">Step 1: is a already lucky?</p>
            <p className="text-ink-muted mb-3 font-mono">gcd({a}, {N}) = {gcd(a, N)}</p>
            {red.status === "lucky" ? (
              <p className="rounded-xl border border-quantum bg-quantum-50 p-3 text-ink-muted">{red.reason} Factors: {red.f1} × {red.f2} = {N}.</p>
            ) : (
              <>
                <p className="font-semibold text-ink mb-2">Step 2: the powers of a, mod N</p>
                <div className="flex flex-wrap gap-1 mb-2 font-mono text-xs">
                  {seq.map((v, i) => <span key={i} className={`rounded border px-1.5 py-0.5 ${i === r ? "border-quantum text-ink bg-quantum-50" : "border-line text-ink-muted"}`}>{a}^{i}={v}</span>)}
                </div>
                <p className="text-ink-muted mb-3">The sequence repeats with period <b className="text-ink">r = {r}</b>: a^r ≡ 1 (mod N). Finding r is the only step a quantum computer helps with.</p>
                <p className="font-semibold text-ink mb-2">Step 3: turn r into factors</p>
                <p className={`rounded-xl border p-3 text-ink-muted ${red.status === "ok" ? "border-quantum bg-quantum-50" : "border-line"}`}>
                  {red.reason}{red.status === "ok" && <> So {N} = {red.f1} × {red.f2}.</>}
                </p>
              </>
            )}
          </div>
          <div className="rounded-xl border border-line p-4 text-ink-muted leading-relaxed">
            <p className="font-semibold text-ink mb-2">The algebra</p>
            <p className="font-mono text-xs mb-2">a^r ≡ 1 (mod N)<br />(a^(r/2) − 1)(a^(r/2) + 1) ≡ 0 (mod N)</p>
            <p>If N divides neither bracket alone, the two brackets share the factors of N between them, and gcd finds them. This part is ordinary arithmetic. Try a few values of a: some work, some hit the odd-period or −1 traps.</p>
            <button className={`${btn} mt-3`} onClick={() => { const c = bases.filter((x) => x.status === "ok"); const n = c[(seed * 5) % c.length]; setSeed(seed + 1); if (n) pickA(n.a); }}>Pick a working a</button>
            <button className={`${btn} mt-3 ml-2`} onClick={() => { const c = bases.filter((x) => x.status === "odd" || x.status === "trivial"); const n = c[(seed * 3) % (c.length || 1)]; setSeed(seed + 1); if (n) pickA(n.a); }}>Pick a failing a</button>
          </div>
        </div>
      )}

      {tab === "quantum" && (
        <div className="text-sm">
          {r === 0 || !dist || !stats ? (
            <p className="rounded-xl border border-line p-3 text-ink-muted">gcd({a}, {N}) = {gcd(a, N)} &gt; 1, so a has no period mod N. This a is a lucky guess: {red.f1} × {red.f2} = {N}. Choose another a to run the quantum step.</p>
          ) : (
            <div className="grid lg:grid-cols-2 gap-6">
              <div>
                <p className="text-ink-muted mb-2">Counting register: t = {t} qubits, Q = 2^t = {dist.Q}. True period r = {r}. The chart is the exact probability of each outcome y.</p>
                <Histogram Q={dist.Q} P={dist.P} r={r} hi={y} />
                <p className="text-xs text-ink-soft mt-1">Peaks sit near y = k·Q/r for k = 0 … r−1 ({r} peaks). Taller and sharper with more counting qubits.</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <button className={btn} onClick={measure}>Measure once</button>
                  <button className={btn} onClick={runShots}>Run 100 shots</button>
                </div>
                {tally && <p className="text-xs text-ink-muted mt-2">100 seeded shots: period recovered in {tally.period}, factors found in {tally.ok}. Exact chance per shot: period {pct(stats.pPeriod)}, factors {pct(stats.pFactor)}.</p>}
                {!tally && <p className="text-xs text-ink-muted mt-2">Exact chance per shot: period recovered {pct(stats.pPeriod)}, factors found {pct(stats.pFactor)}.</p>}
              </div>
              <div className="rounded-xl border border-line p-4 text-ink-muted">
                {post ? (
                  <>
                    <p className="text-ink font-semibold mb-1">You measured y = {post.y}</p>
                    <p className="font-mono text-xs mb-2">y/Q = {post.y}/{post.Q} = {(post.y / post.Q).toFixed(5)}</p>
                    {post.y === 0 ? <p>y = 0 tells nothing about r. Measure again.</p> : (
                      <>
                        <p className="mb-1">Continued-fraction convergents (denominators up to N):</p>
                        <p className="font-mono text-xs mb-2">{post.conv.map((c) => `${c.num}/${c.den}`).join(",  ")}</p>
                        {post.rFound ? (
                          <>
                            <p className="mb-1">Testing each denominator d (and 2d, 3d, … 8d) for a^d ≡ 1 gives <b className="text-ink">r = {post.rFound}</b>.</p>
                            {post.red && <p className={`rounded-lg border p-2 ${post.red.status === "ok" ? "border-quantum bg-quantum-50" : "border-line"}`}>{post.red.reason}{post.red.status === "ok" && <> So {N} = {post.red.f1} × {post.red.f2}.</>}</p>}
                          </>
                        ) : <p>No convergent gave a^d ≡ 1, so this shot failed. Measure again; shots are cheap.</p>}
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-ink font-semibold mb-1">Strongest outcomes</p>
                    <p className="font-mono text-xs mb-2">{topPeaks.map((p) => `y=${p.y} (${pct(p.p)})`).join(", ")}</p>
                    <p>Press <b>Measure once</b>. The simulator samples one y from the exact distribution, then runs the classical post-processing a real experiment would.</p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "bases" && (
        <div className="text-sm">
          <p className="text-ink-muted mb-3">For N = {N}, every a from 2 to {N - 1}: {sum.lucky} are lucky (gcd &gt; 1), {sum.odd} have an odd period, {sum.trivial} hit a^(r/2) ≡ −1, and <b className="text-ink">{sum.good} of {sum.coprime}</b> coprime choices ({pct(sum.good / sum.coprime)}) give factors.</p>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-1.5">
            {bases.map((b) => (
              <button key={b.a} onClick={() => { pickA(b.a); setTab("factor"); }} className="rounded-lg border border-line px-2 py-1 text-left hover:border-quantum">
                <span className="font-mono text-ink">a={b.a}</span> <span className="text-xs text-ink-soft">r={b.r || "–"}</span><br />
                <span className={`text-xs ${statusCls[b.status]}`}>{statusText[b.status]}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-ink-soft mt-2">Click a value to see its steps in the Factor tab.</p>
        </div>
      )}

      {tab === "rsa" && (
        <div className="text-sm">
          <div className="flex flex-wrap gap-4 items-end mb-4 text-ink-muted">
            <label className="flex flex-col gap-1">Secret prime p<select className={sel} value={pp} onChange={(e) => setPp(Number(e.target.value))}>{PRIMES.map((n) => <option key={n}>{n}</option>)}</select></label>
            <label className="flex flex-col gap-1">Secret prime q<select className={sel} value={qq} onChange={(e) => setQq(Number(e.target.value))}>{PRIMES.map((n) => <option key={n}>{n}</option>)}</select></label>
            <label className="flex flex-col gap-1">Message m<input type="number" className={`${sel} w-24`} min={2} value={msg} onChange={(e) => setMsg(Math.max(2, Math.round(Number(e.target.value)) || 2))} /></label>
          </div>
          {!rsa ? <p className="text-ink-muted">Choose two different primes.</p> : (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-xl border border-line p-4 text-ink-muted">
                <p className="text-ink font-semibold mb-2">The owner</p>
                <p className="font-mono text-xs leading-6">N = p·q = {rsa.N} ({bitsOf(rsa.N)} bits)<br />φ = (p−1)(q−1) = {rsa.phi}<br />public key (N, e) = ({rsa.N}, {rsa.e})<br />private d = e⁻¹ mod φ = {rsa.d}<br />m = {rsa.m} → c = m^e mod N = {rsa.c}</p>
              </div>
              <div className="rounded-xl border border-line p-4 text-ink-muted">
                <p className="text-ink font-semibold mb-2">The attacker, knowing only (N, e, c)</p>
                <p className="font-mono text-xs leading-6">factor N → {rsa.f} × {rsa.N / rsa.f}<br />φ = {rsa.phiAttack}, d = {rsa.dAttack}<br />c^d mod N = {rsa.back}</p>
                <p className="mt-2">{rsa.back === rsa.m ? "Message recovered. Everything hinges on factoring N, which is the step Shor’s algorithm speeds up." : "Recovery failed, so pick a message smaller than N."}</p>
                <p className="text-xs text-ink-soft mt-2">The toy factors N by trial division. At 2048 bits that is hopeless for any classical computer. Shor’s algorithm is the shortcut.</p>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "scale" && (
        <div className="text-sm text-ink-muted">
          <p className="mb-3">The lab works with N up to 143, about 8 bits. RSA-2048 is 2048 bits. These are the sizes that matter, from the sources listed on this page.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead><tr className="text-xs text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Estimate</th><th className="pr-3 font-normal">Physical qubits</th><th className="font-normal">Run time</th></tr></thead>
              <tbody>
                <tr className="border-t border-line"><td className="py-1.5 pr-3">Fowler et al. 2012 (as cited by Gidney–Ekerå)</td><td className="pr-3 font-mono">about 1 billion</td><td>about a day</td></tr>
                <tr className="border-t border-line"><td className="py-1.5 pr-3">Gidney and Ekerå 2019</td><td className="pr-3 font-mono">about 20 million</td><td>about 8 hours</td></tr>
                <tr className="border-t border-line"><td className="py-1.5 pr-3">Gidney 2025</td><td className="pr-3 font-mono">under 1 million</td><td>under a week</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-ink-soft mt-2">The 2019 and 2025 estimates assume a 0.1% gate error rate, a 1 microsecond surface-code cycle, a 10 microsecond reaction time and a square grid of qubits. Check the originals for the full assumptions.</p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full min-w-[520px]">
              <caption className="text-left text-xs text-ink-soft pb-2">Counting register in the textbook circuit: Q ≥ N², so t = ⌈log₂ N²⌉ qubits (this lab’s default).</caption>
              <thead><tr className="text-xs text-ink-soft text-left"><th className="py-1 pr-3 font-normal">N</th><th className="pr-3 font-normal">Bits of N</th><th className="pr-3 font-normal">Counting qubits t</th><th className="font-normal">Work register</th></tr></thead>
              <tbody>
                {[15, 35, 143].map((n) => <tr key={n} className="border-t border-line font-mono"><td className="py-1.5 pr-3">{n}</td><td className="pr-3">{bitsOf(n)}</td><td className="pr-3">{countingQubits(n)}</td><td>{bitsOf(n)} qubits</td></tr>)}
                <tr className="border-t border-line font-mono"><td className="py-1.5 pr-3">2^2048 (about)</td><td className="pr-3">2048</td><td className="pr-3">4096</td><td>2048 qubits</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-ink-soft mt-2">Those are logical qubits of the simplest textbook circuit. Optimised versions in the papers above use fewer, and error correction multiplies every logical qubit into many physical ones. That multiplication is why the physical counts are in the millions.</p>
        </div>
      )}
    </div>
  );
}
