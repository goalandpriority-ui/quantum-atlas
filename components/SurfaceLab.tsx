"use client";

import { useMemo, useState } from "react";
import {
  layout, decodeSide, monteCarlo, sampleShot, physicalQubits, LEADING_COUNTS, leadingEstimate, ruleOfThumb, distanceFor, weightOf, qubitRC,
  type Model,
} from "../lib/quantum/surface";
import { mulberry32 } from "../lib/quantum/sim";

type Tab = "code" | "threshold" | "scaling" | "resources";
const TABS: { id: Tab; label: string }[] = [
  { id: "code", label: "Code and decoder" },
  { id: "threshold", label: "Threshold" },
  { id: "scaling", label: "Below threshold" },
  { id: "resources", label: "Resources" },
];

const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const btnOn = "rounded-lg border border-quantum bg-quantum-50 px-3 py-1.5 text-sm text-ink";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";

function LineChart({ series, logx, logy, label, xTitle, yTitle }: {
  series: { name: string; xs: number[]; ys: number[]; cls: string; dash?: string }[]; logx?: boolean; logy?: boolean; label: string; xTitle: string; yTitle: string;
}) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const fx = (x: number) => (logx ? Math.log10(x) : x), fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-16)) : y);
  const all = series.flatMap((s) => s.xs.map((x, i) => [fx(x), fy(s.ys[i])]));
  let x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0]));
  let y0 = Math.min(...all.map((p) => p[1])), y1 = Math.max(...all.map((p) => p[1]));
  if (logy) { y0 = Math.floor(y0); y1 = Math.ceil(y1); } else { const pad = (y1 - y0) * 0.08 || 0.1; y0 = Math.max(0, y0 - pad); y1 += pad; }
  if (x1 === x0) x1 += 1;
  if (y1 === y0) y1 += 1;
  const px = (x: number) => L + ((fx(x) - x0) / (x1 - x0)) * (W - L - R), py = (y: number) => T + (1 - (fy(y) - y0) / (y1 - y0)) * (H - T - B);
  const yTicks = logy ? Array.from({ length: Math.min(8, y1 - y0 + 1) }, (_, i) => y0 + Math.round(((y1 - y0) / Math.max(1, Math.min(7, y1 - y0))) * i)) : [y0, (y0 + y1) / 2, y1];
  const xTicks = series[0].xs.filter((_, i) => i % Math.max(1, Math.ceil(series[0].xs.length / 7)) === 0);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={label}>
        {yTicks.map((v, i) => { const yy = T + (1 - (v - y0) / (y1 - y0)) * (H - T - B); return (
          <g key={i}><line x1={L} x2={W - R} y1={yy} y2={yy} stroke="currentColor" className="text-line" strokeWidth={1} /><text x={L - 6} y={yy + 3} textAnchor="end" fontSize={9} fill="currentColor" className="text-ink-soft">{logy ? `1e${v}` : `${(v * 100).toFixed(0)}%`}</text></g>
        ); })}
        {xTicks.map((x, i) => <text key={i} x={px(x)} y={H - B + 12} textAnchor="middle" fontSize={9} fill="currentColor" className="text-ink-soft">{logx ? x : x.toFixed(2)}</text>)}
        <line x1={L} x2={L} y1={T} y2={H - B} stroke="currentColor" className="text-line" />
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="currentColor" className="text-line" />
        {series.map((s) => (
          <polyline key={s.name} fill="none" stroke="currentColor" strokeWidth={1.8} strokeDasharray={s.dash} className={s.cls}
            points={s.xs.map((x, i) => `${px(x).toFixed(1)},${py(s.ys[i]).toFixed(1)}`).join(" ")} />
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-soft">{xTitle}</text>
        <text x={10} y={(T + H - B) / 2} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-soft" transform={`rotate(-90 10 ${(T + H - B) / 2})`}>{yTitle}</text>
      </svg>
      <div className="flex flex-wrap gap-4 text-[11px] text-ink-soft mt-1">
        {series.map((s) => <span key={s.name} className="flex items-center gap-1"><svg width="22" height="6"><line x1="0" x2="22" y1="3" y2="3" stroke="currentColor" strokeWidth={2} strokeDasharray={s.dash} className={s.cls} /></svg>{s.name}</span>)}
      </div>
    </div>
  );
}

const SERIES_STYLE = [
  { cls: "text-ink-soft", dash: "2 4" },
  { cls: "text-quantum", dash: undefined },
  { cls: "text-ink", dash: "7 3" },
  { cls: "text-quantum", dash: "2 3" },
];

// ------------------------------------------------------------------ code and decoder

function CodeTab() {
  const [d, setD] = useState(5);
  const L = useMemo(() => layout(d), [d]);
  const [ex, setEx] = useState<number[]>(() => Array.from({ length: 25 }, (_, q) => (q === 12 ? 1 : 0)));
  const [ez, setEz] = useState<number[]>(() => Array(25).fill(0));
  const [tool, setTool] = useState<"X" | "Z" | "Y">("X");
  const [showCorr, setShowCorr] = useState(true);
  const [p, setP] = useState(0.08);
  const [seed, setSeed] = useState(1);

  const resetTo = (nd: number, qs: number[] = [], kind: "X" | "Z" = "X") => {
    const n = nd * nd;
    const a = Array(n).fill(0), b = Array(n).fill(0);
    qs.forEach((q) => { (kind === "X" ? a : b)[q] = 1; });
    setEx(a); setEz(b);
  };
  const changeD = (nd: number) => { setD(nd); resetTo(nd, [((nd - 1) / 2) * nd + (nd - 1) / 2]); };
  const toggle = (q: number) => {
    if (tool === "X" || tool === "Y") setEx((a) => a.map((v, i) => (i === q ? 1 - v : v)));
    if (tool === "Z" || tool === "Y") setEz((a) => a.map((v, i) => (i === q ? 1 - v : v)));
  };
  const random = () => {
    const rng = mulberry32(seed * 7919 + d);
    const { ex: x, ez: z } = sampleShot(L.n, p, "depol", rng);
    setEx(Array.from(x)); setEz(Array.from(z)); setSeed((s) => s + 1);
  };

  const rx = useMemo(() => decodeSide(L, "X", ex), [L, ex]);
  const rz = useMemo(() => decodeSide(L, "Z", ez), [L, ez]);
  const failed = rx.fail || rz.fail;
  const nErr = ex.reduce((a, v, i) => a + (v | ez[i] ? 1 : 0), 0);

  const S = 54, pad = 46;
  const size = (d - 1) * S + 2 * pad;
  const pos = (q: number): [number, number] => { const [r, c] = qubitRC(d, q); return [pad + c * S, pad + r * S]; };
  const off = S * 0.55;
  const faces = L.checks.map((c, k) => {
    const pts = c.qubits.map(pos);
    let poly: [number, number][];
    if (pts.length === 4) poly = [pts[0], pts[1], pts[3], pts[2]];
    else {
      const [a, b] = pts;
      const o: [number, number] = c.i === 0 ? [0, -off] : c.i === d ? [0, off] : c.j === 0 ? [-off, 0] : [off, 0];
      poly = [a, b, [b[0] + o[0], b[1] + o[1]], [a[0] + o[0], a[1] + o[1]]];
    }
    const cx = poly.reduce((s, q) => s + q[0], 0) / poly.length, cy = poly.reduce((s, q) => s + q[1], 0) / poly.length;
    return { k, c, poly, cx, cy };
  });
  const trig = new Set<number>([...rx.defects, ...rz.defects]);
  const corrQ = (q: number) => rx.correction[q] === 1 || rz.correction[q] === 1;
  const label = (k: number) => `(${L.checks[k].i},${L.checks[k].j})`;
  const errList = (v: number[]) => v.map((x, q) => (x ? `(${qubitRC(d, q).join(",")})` : "")).filter(Boolean).join(" ") || "none";
  const xLogical = rz.fail, zLogical = rx.fail;

  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">A distance-{d} rotated surface code: {L.n} data qubits (circles), {L.zIdx.length} Z checks (grey) and {L.xIdx.length} X checks (blue), {physicalQubits(d)} qubits in all. Click a data qubit to flip it. Z checks light up when an odd number of X errors touch them, and X checks for Z errors. The decoder pairs up the lit checks, or sends them to the nearest edge, using the fewest flips it can.</p>
      <div className="flex flex-wrap gap-3 items-end mb-3 text-xs">
        <label className="flex flex-col gap-1">Distance
          <select className={sel} value={d} onChange={(e) => changeD(Number(e.target.value))}>{[3, 5, 7].map((v) => <option key={v} value={v}>{v}</option>)}</select>
        </label>
        <div className="flex gap-2" role="group" aria-label="Error to place">
          {(["X", "Z", "Y"] as const).map((t) => <button key={t} className={tool === t ? btnOn : btn} onClick={() => setTool(t)} aria-pressed={tool === t}>{t} error</button>)}
        </div>
        <label className="flex flex-col gap-1">Random error rate p = {p.toFixed(2)}<input type="range" min={0.01} max={0.2} step={0.01} value={p} onChange={(e) => setP(Number(e.target.value))} /></label>
        <button className={btn} onClick={random}>Random errors</button>
        <button className={btn} onClick={() => resetTo(d)}>Clear</button>
        <button className={btn} onClick={() => resetTo(d, Array.from({ length: (d + 1) / 2 }, (_, k) => k * d))}>Majority of a logical chain</button>
        <button className={btn} onClick={() => resetTo(d, Array.from({ length: (d - 1) / 2 }, (_, k) => k * d))}>Minority of a logical chain</button>
        <button className={showCorr ? btnOn : btn} onClick={() => setShowCorr((v) => !v)} aria-pressed={showCorr}>Show correction</button>
      </div>
      <div className="grid md:grid-cols-[auto_1fr] gap-4">
        <div className="rounded-xl border border-line p-2 mx-auto" style={{ maxWidth: 420 }}>
          <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto" role="group" aria-label={`Distance ${d} surface code. Click a circle to flip that data qubit.`}>
            {faces.map((f) => {
              const lit = trig.has(f.k);
              const isX = f.c.kind === "X";
              return (
                <g key={f.k}>
                  <polygon points={f.poly.map((q) => q.join(",")).join(" ")} fill="currentColor" stroke="currentColor"
                    fillOpacity={lit ? 0.55 : 0.12} strokeOpacity={lit ? 0.9 : 0.35} strokeWidth={lit ? 1.5 : 1}
                    className={isX ? "text-quantum" : "text-ink-soft"} />
                  {lit && <text x={f.cx} y={f.cy + 3} textAnchor="middle" fontSize={9} fill="currentColor" className="text-ink">{isX ? "X" : "Z"}</text>}
                </g>
              );
            })}
            {Array.from({ length: L.n }, (_, q) => {
              const [x, y] = pos(q);
              const e = ex[q] ? (ez[q] ? "Y" : "X") : ez[q] ? "Z" : "";
              return (
                <g key={q} role="button" tabIndex={0} aria-label={`Data qubit row ${qubitRC(d, q)[0]} column ${qubitRC(d, q)[1]}${e ? `, ${e} error` : ""}`}
                  onClick={() => toggle(q)} onKeyDown={(ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(q); } }} style={{ cursor: "pointer" }}>
                  {showCorr && corrQ(q) && <circle cx={x} cy={y} r={17} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="3 3" className="text-ink" />}
                  <circle cx={x} cy={y} r={11} fill="currentColor" fillOpacity={e ? 0.9 : 0.04} stroke="currentColor" strokeWidth={1.2} className={e ? "text-quantum" : "text-ink"} />
                  {e && <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fill="white" fontWeight={600}>{e}</text>}
                </g>
              );
            })}
          </svg>
          <p className="text-[11px] text-ink-soft mt-1">Filled circle: error on that data qubit. Dashed ring: the decoder flips that qubit back. Lit shape: a triggered check.</p>
        </div>
        <div className="space-y-3 text-xs">
          <div className="rounded-xl border border-line p-3 space-y-1.5">
            <p className="text-ink">What happened</p>
            <p>X errors on: <span className="font-mono text-ink">{errList(ex)}</span></p>
            <p>Z errors on: <span className="font-mono text-ink">{errList(ez)}</span></p>
            <p>Lit Z checks: <span className="font-mono text-ink">{rx.defects.length ? rx.defects.map(label).join(" ") : "none"}</span></p>
            <p>Lit X checks: <span className="font-mono text-ink">{rz.defects.length ? rz.defects.map(label).join(" ") : "none"}</span></p>
          </div>
          <div className="rounded-xl border border-line p-3 space-y-1.5">
            <p className="text-ink">What the decoder does</p>
            {[...rx.pairs.map((x) => ({ ...x, t: "Z" })), ...rz.pairs.map((x) => ({ ...x, t: "X" }))].map((x, i) => (
              <p key={i}>{x.t} check {label(x.a)} is {x.b < 0 ? "sent to the nearest edge" : `paired with ${label(x.b)}`}.</p>
            ))}
            {rx.pairs.length + rz.pairs.length === 0 && <p>No lit checks, so there is nothing to pair.</p>}
            <p>Flips applied: <span className="font-mono text-ink">{weightOf(rx.correction)}</span> X and <span className="font-mono text-ink">{weightOf(rz.correction)}</span> Z, against <span className="font-mono text-ink">{weightOf(ex)}</span> X and <span className="font-mono text-ink">{weightOf(ez)}</span> Z errors placed.</p>
          </div>
          <div className={`rounded-xl border p-3 space-y-1.5 ${failed ? "border-ink" : "border-quantum"}`}>
            <p className="text-ink">{nErr === 0 ? "No errors placed" : failed ? "Logical error" : "Corrected"}</p>
            {nErr === 0 ? <p>Place an error, or use Random errors.</p> : failed ? (
              <p>After the correction, what remains is {zLogical && xLogical ? "a logical X and a logical Z, which together make a logical Y" : zLogical ? "a chain of X flips running edge to edge, a logical X operator" : "a chain of Z flips running edge to edge, a logical Z operator"}. No check sees it, but it flips the encoded qubit. The decoder chose the shorter explanation and the shorter one was wrong.</p>
            ) : (
              <p>The errors and the correction together form a closed loop or a stabilizer, so the encoded qubit is unchanged. All checks are quiet again.</p>
            )}
            <p>The code is guaranteed to correct any {(d - 1) / 2} error{(d - 1) / 2 === 1 ? "" : "s"}; {nErr} placed here.</p>
          </div>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">Try this: the button Majority of a logical chain places {(d + 1) / 2} X errors along the left edge, more than half of the {d} qubits in a logical X. The decoder sees a shorter way to cancel them, finishing the chain with {(d - 1) / 2} flips, and ends with a full logical X. Minority places {(d - 1) / 2} and is corrected. The dashed rings show the difference.</p>
    </div>
  );
}

// ------------------------------------------------------------------ threshold

function ThresholdTab() {
  const [draft, setDraft] = useState<{ model: Model; shots: number }>({ model: "bitflip", shots: 2000 });
  const [run, setRun] = useState<{ model: Model; shots: number; seed: number }>({ model: "bitflip", shots: 2000, seed: 1 });
  const ds = [3, 5, 7];
  const ps = useMemo(() => (run.model === "bitflip" ? [0.02, 0.04, 0.06, 0.08, 0.09, 0.10, 0.11, 0.12, 0.14] : [0.04, 0.08, 0.10, 0.12, 0.13, 0.14, 0.15, 0.16, 0.18, 0.20]), [run.model]);
  const res = useMemo(() => ds.map((d) => ps.map((p) => monteCarlo(d, p, run.shots, run.seed * 1000 + d, run.model))), [run, ps]); // eslint-disable-line react-hooks/exhaustive-deps
  const cross = useMemo(() => {
    // first sign change of (d=3 rate) - (d=7 rate), scanning p upward, by linear interpolation
    for (let i = 1; i < ps.length; i++) {
      const a = res[0][i - 1].rate - res[2][i - 1].rate, b = res[0][i].rate - res[2][i].rate;
      if (a > 0 && b <= 0) return ps[i - 1] + (ps[i] - ps[i - 1]) * (a / (a - b));
    }
    return null;
  }, [res, ps]);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Each point is a Monte Carlo run: random errors, exact minimum-weight matching, count the shots that end in a logical error. Below the threshold a bigger code is better, above it a bigger code is worse, and the curves cross near it. Perfect measurements and errors on data qubits only (code-capacity noise).</p>
      <div className="flex flex-wrap gap-3 items-end mb-3 text-xs">
        <label className="flex flex-col gap-1">Noise
          <select className={sel} value={draft.model} onChange={(e) => setDraft({ ...draft, model: e.target.value as Model })}>
            <option value="bitflip">Bit flips only (X with chance p)</option>
            <option value="depol">Depolarizing (X, Y or Z, total chance p)</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">Shots per point
          <select className={sel} value={draft.shots} onChange={(e) => setDraft({ ...draft, shots: Number(e.target.value) })}>{[500, 2000, 8000].map((v) => <option key={v} value={v}>{v.toLocaleString()}</option>)}</select>
        </label>
        <button className={btn} onClick={() => setRun({ ...draft, seed: run.seed + 1 })}>Run again, new seed</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3">
          <LineChart label="Logical failure rate against physical error rate for distances 3, 5 and 7" xTitle="Physical error rate p" yTitle="Logical failure rate"
            series={[
              { name: "One bare qubit (no coding)", xs: ps, ys: ps, cls: "text-ink-soft", dash: "2 4" },
              ...ds.map((d, i) => ({ name: `Distance ${d}`, xs: ps, ys: res[i].map((r) => r.rate), cls: SERIES_STYLE[i + 1].cls, dash: SERIES_STYLE[i + 1].dash })),
            ]} />
        </div>
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">p</th>{ds.map((d) => <th key={d} className="font-normal">d = {d}</th>)}</tr></thead>
            <tbody>{ps.map((p, i) => <tr key={p} className="border-t border-line"><td>{p.toFixed(2)}</td>{ds.map((d, j) => <td key={d}>{pct(res[j][i].rate, 1)}</td>)}</tr>)}</tbody>
          </table>
          <p className="font-sans mt-2">One standard error at {run.shots.toLocaleString()} shots is at most {pct(0.5 / Math.sqrt(run.shots), 1)} (worst case).</p>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">
        {cross !== null ? <>Distance 3 and distance 7 cross at about p = <strong className="text-ink font-mono">{cross.toFixed(3)}</strong> in this run. </> : <>No crossing between distance 3 and distance 7 was found in this range for this run. </>}
        Small codes cross a little below the true threshold, because finite-size effects push the crossing around. Two things this lab does not model: noisy measurements and noisy gates. With those included the papers cited in the guide give 0.57 to 1.4 percent for circuit-level noise; that is not simulated here.
      </p>
    </div>
  );
}

// ------------------------------------------------------------------ below threshold

function ScalingTab() {
  const [draft, setDraft] = useState({ p: 0.03, shots: 5000 });
  const [run, setRun] = useState({ p: 0.03, shots: 5000, seed: 1 });
  const ds = [3, 5, 7, 9];
  const res = useMemo(() => ds.map((d) => monteCarlo(d, run.p, run.shots, run.seed * 100 + d, "bitflip")), [run]); // eslint-disable-line react-hooks/exhaustive-deps
  const ok = res.filter((r) => r.fails >= 10);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Below threshold, every step up in distance (two more rows and columns) divides the logical failure rate by a roughly constant factor Λ. That is the whole promise of error correction. The catch is that rare failures need many shots to see, so a failure count is shown with every rate.</p>
      <div className="flex flex-wrap gap-3 items-end mb-3 text-xs">
        <label className="flex flex-col gap-1">Physical error rate p = {draft.p.toFixed(3)}<input type="range" min={0.01} max={0.07} step={0.005} value={draft.p} onChange={(e) => setDraft({ ...draft, p: Number(e.target.value) })} /></label>
        <label className="flex flex-col gap-1">Shots per distance
          <select className={sel} value={draft.shots} onChange={(e) => setDraft({ ...draft, shots: Number(e.target.value) })}>{[5000, 20000, 50000].map((v) => <option key={v} value={v}>{v.toLocaleString()}</option>)}</select>
        </label>
        <button className={btn} onClick={() => setRun({ ...draft, seed: run.seed + 1 })}>Run</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <p className="text-ink mb-2">Bit-flip noise at p = {run.p.toFixed(3)}, {run.shots.toLocaleString()} shots each</p>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">d</th><th className="font-normal">Logical rate</th><th className="font-normal">Failures</th><th className="font-normal">Λ to next</th><th className="font-normal">Leading-order</th></tr></thead>
            <tbody>{ds.map((d, i) => {
              const r = res[i], nx = res[i + 1];
              const lc = LEADING_COUNTS[d];
              return <tr key={d} className="border-t border-line"><td>{d}</td><td>{r.rate.toExponential(2)}</td><td>{r.fails}{r.fails < 10 ? " (few)" : ""}</td><td>{nx && nx.fails > 0 && r.fails > 0 ? (r.rate / nx.rate).toFixed(2) : "–"}</td><td>{lc ? leadingEstimate(lc.w, lc.failing, d * d, run.p).toExponential(2) : "–"}</td></tr>;
            })}</tbody>
          </table>
          <p className="font-sans mt-2">Leading-order is the exact count of failing patterns of the smallest failing weight, times p^w. It ignores heavier patterns, so it falls below the simulated rate as p grows. Distance 9 has no enumerated count.</p>
        </div>
        <div className="rounded-xl border border-line p-3">
          {ok.length >= 2 ? (
            <LineChart logy label="Logical failure rate against distance, log scale" xTitle="Code distance d" yTitle="Logical failure rate"
              series={[{ name: "Simulated (cells with at least 10 failures)", xs: ok.map((r) => r.d), ys: ok.map((r) => r.rate), cls: "text-quantum" }]} />
          ) : <p className="text-xs">Too few failures to plot. Raise p or the number of shots.</p>}
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">A straight line on this log plot means a constant Λ. When p is closer to the threshold the line is flatter, and above it the line tilts up: more qubits make things worse.</p>
    </div>
  );
}

// ------------------------------------------------------------------ resources

function ResourcesTab() {
  const [p, setP] = useState(0.001);
  const [target, setTarget] = useState(1e-9);
  const [logical, setLogical] = useState(100);
  const d = distanceFor(target, p);
  const rows = [3, 5, 7, 9, 11, 13, 15, 17, 21, 25].map((dd) => ({ d: dd, rate: ruleOfThumb(p, dd), q: physicalQubits(dd) }));
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">How many physical qubits does one reliable logical qubit cost? This tab uses a rule of thumb, not a simulation: logical error per round ≈ 0.1 × (p / 0.01)^((d + 1)/2). The 0.1 and the 1% threshold are round numbers chosen for this page, near the 1.1 to 1.4 percent that Wang, Fowler and Hollenberg report for circuit-level noise. Treat the output as an order of magnitude.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Physical error per operation
          <select className={sel} value={p} onChange={(e) => setP(Number(e.target.value))}>{[0.0001, 0.0003, 0.001, 0.002, 0.003, 0.005, 0.008].map((v) => <option key={v} value={v}>{v}</option>)}</select>
        </label>
        <label className="flex flex-col gap-1">Target logical error per round
          <select className={sel} value={target} onChange={(e) => setTarget(Number(e.target.value))}>{[1e-6, 1e-9, 1e-12, 1e-15].map((v) => <option key={v} value={v}>{v.toExponential(0)}</option>)}</select>
        </label>
        <label className="flex flex-col gap-1">Logical qubits needed
          <select className={sel} value={logical} onChange={(e) => setLogical(Number(e.target.value))}>{[1, 100, 1000, 10000].map((v) => <option key={v} value={v}>{v.toLocaleString()}</option>)}</select>
        </label>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Result</p>
          {d ? (
            <>
              <p>Smallest odd distance that meets the target: <strong className="text-ink font-mono">{d}</strong>, predicted rate <span className="font-mono">{ruleOfThumb(p, d).toExponential(1)}</span>.</p>
              <p>Qubits for one logical qubit: <strong className="text-ink font-mono">{physicalQubits(d).toLocaleString()}</strong> ({(d * d).toLocaleString()} data and {(d * d - 1).toLocaleString()} measurement qubits).</p>
              <p>For {logical.toLocaleString()} logical qubit{logical === 1 ? "" : "s"}: <strong className="text-ink font-mono">{(physicalQubits(d) * logical).toLocaleString()}</strong> physical qubits, before routing space, magic-state factories and decoder hardware.</p>
            </>
          ) : <p>At p = {p} the physical error is not below the 1% threshold used here, or no distance up to 99 meets the target. Error correction does not help.</p>}
        </div>
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">d</th><th className="font-normal">Predicted rate</th><th className="font-normal">Qubits per logical</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.d} className={`border-t border-line ${r.d === d ? "text-ink" : ""}`}><td>{r.d}</td><td>{r.rate.toExponential(1)}</td><td>{r.q.toLocaleString()}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">Notice how sharply the cost depends on p. Going from 0.3% to 0.1% physical error at a 1e-9 target cuts the footprint from 1,921 to 577 qubits per logical qubit in the rule of thumb, a factor of about 3.3. Improving the physical qubits is worth as much as building more of them.</p>
    </div>
  );
}

export default function SurfaceLab({ initial = "code" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>
      {tab === "code" && <CodeTab />}
      {tab === "threshold" && <ThresholdTab />}
      {tab === "scaling" && <ScalingTab />}
      {tab === "resources" && <ResourcesTab />}
    </div>
  );
}
