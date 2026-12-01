"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  V3, GATE_LIST, NAMED, CHALLENGES, Basis, Step, gateById, applyGate, gateAngle, rotate, pathPoints,
  amplitudes, toAngles, fromAngles, probPlus, measureOnce, shots, shortest, sequenceName, fmtAngle, fidelity, runSequence,
} from "../lib/quantum/bloch";
import { mulberry32 } from "../lib/quantum/sim";

type Tab = "gates" | "state" | "measure" | "challenge" | "order";
const ANGLES = [Math.PI / 8, Math.PI / 4, Math.PI / 3, Math.PI / 2, (2 * Math.PI) / 3, Math.PI, -Math.PI / 2, -Math.PI / 4];
const SIZE = 420, C = SIZE / 2, RAD = 150;
const f3 = (x: number) => (Math.abs(x) < 5e-4 ? "0.000" : x.toFixed(3));

function project(p: V3, az: number, el: number) {
  const x1 = p[0] * Math.cos(az) - p[1] * Math.sin(az);
  const y1 = p[0] * Math.sin(az) + p[1] * Math.cos(az);
  const y2 = y1 * Math.cos(el) - p[2] * Math.sin(el);
  const z2 = y1 * Math.sin(el) + p[2] * Math.cos(el);
  return { sx: C + x1 * RAD, sy: C - z2 * RAD, depth: y2 };
}

function circlePath(fn: (t: number) => V3, az: number, el: number, front: boolean): string {
  let d = "", pen = false;
  const N = 96;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * 2 * Math.PI;
    const q = project(fn(t), az, el);
    const isFront = q.depth <= 0;
    if (isFront === front) { d += `${pen ? "L" : "M"}${q.sx.toFixed(1)},${q.sy.toFixed(1)} `; pen = true; } else pen = false;
  }
  return d;
}

export default function BlochLab() {
  const [v, setV] = useState<V3>([0, 0, 1]);
  const [seq, setSeq] = useState<Step[]>([]);
  const [trail, setTrail] = useState<V3[]>([]);
  const [anim, setAnim] = useState<{ from: V3; id: string; angle: number } | null>(null);
  const [animT, setAnimT] = useState<number>(0);
  const [az, setAz] = useState<number>(-0.6);
  const [el, setEl] = useState<number>(0.35);
  const [tab, setTab] = useState<Tab>("gates");
  const [angle, setAngle] = useState<number>(Math.PI / 2);
  const [basis, setBasis] = useState<Basis>("Z");
  const [log, setLog] = useState<string[]>([]);
  const [seed, setSeed] = useState<number>(5);
  const [n, setN] = useState<number>(1000);
  const [cid, setCid] = useState<string>(CHALLENGES[0].id);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [showSol, setShowSol] = useState<boolean>(false);
  const [gA, setGA] = useState<string>("H");
  const [gB, setGB] = useState<string>("T");
  const drag = useRef<{ x: number; y: number; az: number; el: number } | null>(null);

  useEffect(() => {
    try { const raw = window.localStorage.getItem("qa-bloch-solved"); if (raw) setSolved(JSON.parse(raw)); } catch { /* ignore */ }
  }, []);

  const challenge = CHALLENGES.find((c) => c.id === cid) ?? CHALLENGES[0];
  const par = useMemo(() => shortest([0, 0, 1], challenge.target, 8), [challenge]);

  // ---- animation ----
  useEffect(() => {
    if (!anim) return;
    let raf = 0;
    const reduce = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 1 : 450;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      setAnimT(t);
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        const nv = applyGate(anim.from, anim.id, anim.angle);
        setTrail((tr) => [...tr, ...pathPoints(anim.from, anim.id, anim.angle, 20)].slice(-400));
        setV(nv);
        setSeq((s) => [...s, gateById(anim.id).param ? { id: anim.id, angle: anim.angle } : { id: anim.id }]);
        setAnim(null);
        setAnimT(0);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [anim]);

  const shown: V3 = anim ? rotate(anim.from, gateById(anim.id).axis, gateAngle(anim.id, anim.angle) * animT) : v;

  function apply(id: string) {
    if (anim) return;
    setAnim({ from: v, id, angle });
  }
  function resetTo(nv: V3) { setAnim(null); setV(nv); setSeq([]); setTrail([]); setLog([]); setShowSol(false); }
  function undo() {
    if (anim || seq.length === 0) return;
    const s = seq.slice(0, -1);
    setSeq(s); setV(runSequence([0, 0, 1], s)); setTrail([]);
  }

  // ---- derived ----
  const am = amplitudes(shown);
  const ang = toAngles(shown);
  const fid = fidelity(shown, challenge.target);
  const done = tab === "challenge" && !anim && fid > 0.9999 && seq.length > 0;
  useEffect(() => {
    if (done && !solved[cid]) {
      const next = { ...solved, [cid]: true };
      setSolved(next);
      try { window.localStorage.setItem("qa-bloch-solved", JSON.stringify(next)); } catch { /* ignore */ }
    }
  }, [done, cid, solved]);

  const pAB = applyGate(applyGate(v, gA, angle), gB, angle);
  const pBA = applyGate(applyGate(v, gB, angle), gA, angle);
  const commute = Math.hypot(pAB[0] - pBA[0], pAB[1] - pBA[1], pAB[2] - pBA[2]) < 1e-6;

  const meas = useMemo(() => shots(v, basis, n, seed), [v, basis, n, seed]);
  const labels: Record<Basis, [string, string]> = { Z: ["0", "1"], X: ["+", "−"], Y: ["+i", "−i"] };

  // ---- drawing ----
  const eq = (t: number): V3 => [Math.cos(t), Math.sin(t), 0];
  const mxz = (t: number): V3 => [Math.cos(t), 0, Math.sin(t)];
  const myz = (t: number): V3 => [0, Math.cos(t), Math.sin(t)];
  const tip = project(shown, az, el);
  const foot = project([shown[0], shown[1], 0], az, el);
  const origin = project([0, 0, 0], az, el);
  const poles: { p: V3; l: string }[] = [
    { p: [0, 0, 1], l: "|0⟩" }, { p: [0, 0, -1], l: "|1⟩" }, { p: [1, 0, 0], l: "|+⟩" }, { p: [-1, 0, 0], l: "|−⟩" }, { p: [0, 1, 0], l: "|+i⟩" }, { p: [0, -1, 0], l: "|−i⟩" },
  ];
  const trailPts = trail.map((p) => project(p, az, el));

  const tabs: [Tab, string][] = [["gates", "Gates"], ["state", "Set state"], ["measure", "Measure"], ["challenge", "Challenges"], ["order", "Does order matter?"]];

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="rounded-2xl border border-line bg-surface p-4">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full h-auto touch-none select-none cursor-grab" role="img" tabIndex={0}
          aria-label={`Bloch sphere. State vector x ${f3(shown[0])}, y ${f3(shown[1])}, z ${f3(shown[2])}. Drag to rotate the view.`}
          onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY, az, el }; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { const d = drag.current; if (!d) return; setAz(d.az + (e.clientX - d.x) * 0.01); setEl(Math.max(-1.4, Math.min(1.4, d.el + (e.clientY - d.y) * 0.01))); }}
          onPointerUp={() => { drag.current = null; }}
          onKeyDown={(e) => { if (e.key === "ArrowLeft") setAz(az - 0.1); if (e.key === "ArrowRight") setAz(az + 0.1); if (e.key === "ArrowUp") setEl(Math.min(1.4, el + 0.1)); if (e.key === "ArrowDown") setEl(Math.max(-1.4, el - 0.1)); }}>
          <circle cx={C} cy={C} r={RAD} fill="currentColor" className="text-quantum" fillOpacity={0.04} stroke="currentColor" strokeOpacity={0.35} />
          {[eq, mxz, myz].map((fn, i) => (
            <g key={i}>
              <path d={circlePath(fn, az, el, false)} fill="none" stroke="currentColor" className="text-ink-soft" strokeOpacity={0.35} strokeDasharray="3 4" />
              <path d={circlePath(fn, az, el, true)} fill="none" stroke="currentColor" className="text-ink-soft" strokeOpacity={0.7} />
            </g>
          ))}
          {poles.map((q) => {
            const a = project(q.p, az, el), b = project([q.p[0] * 1.18, q.p[1] * 1.18, q.p[2] * 1.18], az, el);
            return (
              <g key={q.l}>
                <line x1={origin.sx} y1={origin.sy} x2={a.sx} y2={a.sy} stroke="currentColor" className="text-ink-soft" strokeOpacity={a.depth > 0 ? 0.25 : 0.55} strokeWidth={0.8} />
                <circle cx={a.sx} cy={a.sy} r={2.5} className="fill-current text-ink-soft" opacity={a.depth > 0 ? 0.4 : 0.9} />
                <text x={b.sx} y={b.sy + 4} textAnchor="middle" fontSize={12} className="fill-current text-ink" opacity={a.depth > 0 ? 0.55 : 1}>{q.l}</text>
              </g>
            );
          })}
          {trailPts.length > 1 && <polyline points={trailPts.map((p) => `${p.sx.toFixed(1)},${p.sy.toFixed(1)}`).join(" ")} fill="none" stroke="currentColor" className="text-quantum" strokeOpacity={0.45} strokeWidth={2} />}
          {tab === "challenge" && (() => { const t = project(challenge.target, az, el); return <g><circle cx={t.sx} cy={t.sy} r={9} fill="none" stroke="currentColor" className="text-ink" strokeWidth={2} strokeDasharray="3 2" /><text x={t.sx + 12} y={t.sy - 8} fontSize={10} className="fill-current text-ink">target</text></g>; })()}
          {tab === "order" && (() => { const a = project(pAB, az, el), b = project(pBA, az, el); return <g>
            <circle cx={a.sx} cy={a.sy} r={7} fill="none" stroke="currentColor" className="text-ink" strokeWidth={2} /><text x={a.sx + 10} y={a.sy - 8} fontSize={10} className="fill-current text-ink">A then B</text>
            <rect x={b.sx - 6} y={b.sy - 6} width={12} height={12} fill="none" stroke="currentColor" className="text-ink" strokeWidth={2} transform={`rotate(45 ${b.sx} ${b.sy})`} /><text x={b.sx + 10} y={b.sy + 16} fontSize={10} className="fill-current text-ink">B then A</text></g>; })()}
          <line x1={tip.sx} y1={tip.sy} x2={foot.sx} y2={foot.sy} stroke="currentColor" className="text-quantum" strokeOpacity={0.5} strokeDasharray="2 3" />
          <circle cx={foot.sx} cy={foot.sy} r={2.5} className="fill-current text-quantum" opacity={0.5} />
          <line x1={origin.sx} y1={origin.sy} x2={tip.sx} y2={tip.sy} stroke="currentColor" className="text-quantum" strokeWidth={3} strokeLinecap="round" />
          <circle cx={tip.sx} cy={tip.sy} r={7 - tip.depth * 2} className="fill-current text-quantum" />
        </svg>
        <div className="grid grid-cols-2 gap-3 text-xs text-ink-muted mt-2">
          <label className="flex flex-col gap-1">View: turn {Math.round((az * 180) / Math.PI)}°<input type="range" min={-180} max={180} value={Math.round((az * 180) / Math.PI)} onChange={(e) => setAz((Number(e.target.value) * Math.PI) / 180)} aria-label="Turn view" /></label>
          <label className="flex flex-col gap-1">View: tilt {Math.round((el * 180) / Math.PI)}°<input type="range" min={-80} max={80} value={Math.round((el * 180) / Math.PI)} onChange={(e) => setEl((Number(e.target.value) * Math.PI) / 180)} aria-label="Tilt view" /></label>
        </div>
        <p className="text-[11px] text-ink-soft mt-1">Drag the sphere to rotate it. The dotted line drops from the tip to the equator to show depth.</p>

        <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">x, y, z</p><p className="font-mono text-ink">{f3(shown[0])}, {f3(shown[1])}, {f3(shown[2])}</p></div>
          <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">θ, φ</p><p className="font-mono text-ink">{Math.round((ang.theta * 180) / Math.PI)}°, {Math.round((ang.phi * 180) / Math.PI)}°</p></div>
          <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">P(0), P(1)</p><p className="font-mono text-ink">{(am.p0 * 100).toFixed(1)}%, {(am.p1 * 100).toFixed(1)}%</p></div>
        </div>
        <p className="mt-2 text-xs text-ink-muted font-mono break-words">|ψ⟩ = {am.a.toFixed(3)}|0⟩ + ({f3(am.bRe)} {am.bIm < 0 ? "−" : "+"} {f3(Math.abs(am.bIm))}i)|1⟩</p>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-5">
        <div role="tablist" className="flex flex-wrap gap-2 mb-4">
          {tabs.map(([t, l]) => (
            <button key={t} role="tab" aria-selected={tab === t} type="button" onClick={() => { setTab(t); if (t === "challenge") resetTo([0, 0, 1]); }}
              className={`rounded-full border px-3 py-1 text-xs ${tab === t ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{l}</button>
          ))}
        </div>

        {tab === "gates" && (
          <div className="space-y-3">
            <p className="text-sm text-ink-muted">Every gate is a rotation of the vector. Click a gate and watch it turn. The trail shows the path.</p>
            <div className="flex flex-wrap gap-1.5">
              {GATE_LIST.map((g) => (
                <button key={g.id} type="button" disabled={!!anim} title={g.name} onClick={() => apply(g.id)} className="min-w-[2.5rem] rounded-md border border-line px-2 py-1.5 text-sm font-mono text-ink hover:border-quantum disabled:opacity-50">{g.label}</button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-xs text-ink-muted">Angle for Rx, Ry, Rz
              <select value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="rounded-md border border-line bg-surface px-2 py-1">{ANGLES.map((a) => <option key={a} value={a}>{fmtAngle(a)}</option>)}</select>
            </label>
            <div className="flex flex-wrap gap-2 text-xs">
              <button type="button" onClick={undo} disabled={seq.length === 0 || !!anim} className="rounded-md border border-line px-3 py-1 disabled:opacity-40">Undo</button>
              <button type="button" onClick={() => resetTo([0, 0, 1])} className="rounded-md border border-line px-3 py-1">Reset to |0⟩</button>
            </div>
            <p className="text-xs text-ink-muted"><span className="text-ink">Sequence:</span> {sequenceName(seq)}</p>
            <p className="text-xs text-ink-soft">Tip: H then Z then H gives the same result as X. Try it, then try it from a different starting state.</p>
          </div>
        )}

        {tab === "state" && (
          <div className="space-y-3">
            <p className="text-sm text-ink-muted">Set the state directly. θ is the angle down from the north pole, φ is the angle around the equator.</p>
            <label className="flex flex-col gap-1 text-xs text-ink-muted">θ: {Math.round((ang.theta * 180) / Math.PI)}°<input type="range" min={0} max={180} value={Math.round((ang.theta * 180) / Math.PI)} onChange={(e) => resetTo(fromAngles((Number(e.target.value) * Math.PI) / 180, ang.phi))} aria-label="Theta" /></label>
            <label className="flex flex-col gap-1 text-xs text-ink-muted">φ: {Math.round((ang.phi * 180) / Math.PI)}°<input type="range" min={0} max={360} value={Math.round((ang.phi * 180) / Math.PI)} onChange={(e) => resetTo(fromAngles(ang.theta, (Number(e.target.value) * Math.PI) / 180))} aria-label="Phi" /></label>
            <div className="flex flex-wrap gap-1.5">{NAMED.map((s) => <button key={s.id} type="button" onClick={() => resetTo(s.v)} title={s.ket} className="rounded-md border border-line px-2.5 py-1 text-sm font-mono hover:border-quantum">{s.label}</button>)}</div>
            <p className="text-xs text-ink-soft">At the poles φ means nothing, because there is no equator position to point at.</p>
          </div>
        )}

        {tab === "measure" && (
          <div className="space-y-3">
            <p className="text-sm text-ink-muted">Measuring in a basis asks whether the vector points towards or away from that axis. The chance of the first outcome is (1 + the vector’s component along the axis) ÷ 2.</p>
            <div className="flex gap-2 text-xs">{(["Z", "X", "Y"] as Basis[]).map((b) => <button key={b} type="button" onClick={() => setBasis(b)} className={`rounded-full border px-3 py-1 ${basis === b ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{b} basis</button>)}</div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Outcome {labels[basis][0]}</p><p className="font-mono text-ink">{(probPlus(v, basis) * 100).toFixed(1)}%</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Outcome {labels[basis][1]}</p><p className="font-mono text-ink">{((1 - probPlus(v, basis)) * 100).toFixed(1)}%</p></div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs items-end">
              <button type="button" onClick={() => { const r = measureOnce(v, basis, mulberry32(seed * 977 + log.length)); setV(r.after); setSeq([]); setTrail([]); setLog((l) => [`${basis}: ${labels[basis][r.outcome]}`, ...l].slice(0, 12)); setSeed((s) => s + 1); }} className="rounded-md border border-quantum px-3 py-1 text-quantum">Measure this qubit once</button>
              <label className="flex flex-col gap-1 text-ink-muted">Many copies<select value={n} onChange={(e) => setN(Number(e.target.value))} className="rounded-md border border-line bg-surface px-2 py-1">{[100, 1000, 10000].map((k) => <option key={k} value={k}>{k}</option>)}</select></label>
              <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-md border border-line px-3 py-1">Sample again</button>
            </div>
            <p className="text-xs text-ink-muted">Measuring {n} fresh copies in the {basis} basis: {meas.plus} × {labels[basis][0]} ({((meas.plus / n) * 100).toFixed(1)}%) and {meas.minus} × {labels[basis][1]}. A single qubit can only be measured once: after a measurement, the vector jumps to the axis.</p>
            {log.length > 0 && <p className="text-xs font-mono text-ink-muted">Collapses so far: {log.join("  ")}</p>}
          </div>
        )}

        {tab === "challenge" && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {CHALLENGES.map((c) => <button key={c.id} type="button" onClick={() => { setCid(c.id); resetTo([0, 0, 1]); }} className={`rounded-md border px-2.5 py-1 text-xs ${c.id === cid ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{solved[c.id] ? "✓ " : ""}{c.title}</button>)}
            </div>
            <p className="text-sm text-ink-muted">Start at |0⟩ and move the vector onto the dashed target ring using the gates H, S, S†, T, T†, X, Y, Z.</p>
            <div className="flex flex-wrap gap-1.5">
              {["H", "S", "SDG", "T", "TDG", "X", "Y", "Z"].map((id) => <button key={id} type="button" disabled={!!anim} onClick={() => apply(id)} className="min-w-[2.5rem] rounded-md border border-line px-2 py-1.5 text-sm font-mono text-ink hover:border-quantum disabled:opacity-50">{gateById(id).label}</button>)}
              <button type="button" onClick={undo} disabled={!seq.length || !!anim} className="rounded-md border border-line px-3 py-1 text-xs disabled:opacity-40">Undo</button>
              <button type="button" onClick={() => resetTo([0, 0, 1])} className="rounded-md border border-line px-3 py-1 text-xs">Restart</button>
            </div>
            <p className="text-xs text-ink-muted">Match {(fid * 100).toFixed(1)}% · gates used {seq.length} · shortest known {par ? par.length : "?"}</p>
            {done && <p className="text-sm text-quantum font-semibold">Solved{par && seq.length <= par.length ? " in the fewest gates." : `. A shortest solution uses ${par ? par.length : "fewer"} gates.`}</p>}
            <div className="flex gap-3 text-xs"><button type="button" className="text-quantum hover:underline" onClick={() => setShowSol((s) => !s)}>{showSol ? "Hide" : "Show"} hint and a shortest solution</button></div>
            {showSol && <p className="text-xs text-ink-muted">Hint: {challenge.hint} A shortest solution: <span className="font-mono text-ink">{par ? par.map((g) => gateById(g).label).join(" → ") : "none found within 8 gates"}</span></p>}
          </div>
        )}

        {tab === "order" && (
          <div className="space-y-3">
            <p className="text-sm text-ink-muted">Apply two gates in both orders from the current state. If the results differ, the gates do not commute.</p>
            <div className="flex flex-wrap gap-3 text-xs text-ink-muted">
              {([["Gate A", gA, setGA], ["Gate B", gB, setGB]] as const).map(([l, val, set]) => (
                <label key={l} className="flex flex-col gap-1">{l}<select value={val} onChange={(e) => set(e.target.value)} className="rounded-md border border-line bg-surface px-2 py-1 font-mono">{GATE_LIST.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}</select></label>
              ))}
              <label className="flex flex-col gap-1">Angle (for Rx, Ry, Rz)<select value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="rounded-md border border-line bg-surface px-2 py-1">{ANGLES.map((a) => <option key={a} value={a}>{fmtAngle(a)}</option>)}</select></label>
            </div>
            <table className="text-sm font-mono"><tbody>
              <tr className="border-t border-line"><td className="pr-4 py-1 text-ink-soft">A then B (circle)</td><td className="text-ink">{f3(pAB[0])}, {f3(pAB[1])}, {f3(pAB[2])}</td></tr>
              <tr className="border-t border-line"><td className="pr-4 py-1 text-ink-soft">B then A (diamond)</td><td className="text-ink">{f3(pBA[0])}, {f3(pBA[1])}, {f3(pBA[2])}</td></tr>
            </tbody></table>
            <p className="text-sm text-ink">{commute ? "Same result from this starting state." : "Different results, so the order matters."}</p>
            <p className="text-xs text-ink-soft">“Same from this state” is not the same as “always the same”. Move the starting state with the Set state tab and see if the answer changes. Rotations about the same axis always commute; rotations about different axes usually do not.</p>
          </div>
        )}
      </div>
    </div>
  );
}
