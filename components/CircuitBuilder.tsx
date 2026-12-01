"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Circuit, GateId, Op, GATE_ARITY, MAX_QUBITS, MAX_COLS, hasAngle,
  simulate, probabilities, label, bloch, fidelity, runShots, stats, describe,
  fmtAngle, toQasm, toQiskit, encodeCircuit, decodeCircuit, Shots,
} from "../lib/quantum/sim";
import { examples } from "../lib/content/circuitLibrary";
import { challenges } from "../lib/content/circuitChallenges";

type Tool = GateId | "ERASE";
type Tab = "probs" | "state" | "qubits" | "shots" | "code";

const PALETTE: { group: string; ids: GateId[] }[] = [
  { group: "Single-qubit", ids: ["H", "X", "Y", "Z", "S", "SDG", "T", "TDG"] },
  { group: "Rotations", ids: ["RX", "RY", "RZ"] },
  { group: "Multi-qubit", ids: ["CX", "CZ", "CP", "SWAP", "CCX"] },
  { group: "Readout", ids: ["M"] },
];

const GATE_LABEL: Record<GateId, string> = {
  H: "H", X: "X", Y: "Y", Z: "Z", S: "S", SDG: "S†", T: "T", TDG: "T†",
  RX: "Rx", RY: "Ry", RZ: "Rz", CX: "CNOT", CZ: "CZ", CP: "CP", SWAP: "SWAP", CCX: "CCX", M: "M",
};

const ANGLES: { v: number; l: string }[] = [
  { v: Math.PI / 8, l: "π/8" }, { v: Math.PI / 4, l: "π/4" }, { v: Math.PI / 3, l: "π/3" },
  { v: Math.PI / 2, l: "π/2" }, { v: (2 * Math.PI) / 3, l: "2π/3" }, { v: (3 * Math.PI) / 4, l: "3π/4" },
  { v: Math.PI, l: "π" }, { v: -Math.PI / 2, l: "−π/2" }, { v: -Math.PI / 4, l: "−π/4" },
];

const CW = 56;
const RH = 52;
const LM = 78;

function emptyCols(n: number): Op[][] {
  return Array.from({ length: n }, () => [] as Op[]);
}
const span = (o: Op) => [Math.min(...o.qubits), Math.max(...o.qubits)];
const overlap = (a: Op, b: Op) => {
  const [a0, a1] = span(a);
  const [b0, b1] = span(b);
  return a0 <= b1 && b0 <= a1;
};
const clone = (c: Circuit): Circuit => ({ n: c.n, init: [...c.init], cols: c.cols.map((col) => col.map((o) => ({ ...o, qubits: [...o.qubits] }))) });

function pad(c: Circuit, ncols: number): Circuit {
  const out = clone(c);
  while (out.cols.length < ncols) out.cols.push([]);
  out.cols = out.cols.slice(0, ncols);
  return out;
}

function hint(tool: Tool, got: number): string {
  if (tool === "ERASE") return "Click a gate to remove it.";
  const need = GATE_ARITY[tool];
  if (need === 1) return `Click a cell to place ${GATE_LABEL[tool]}.`;
  const names = tool === "CCX" ? ["first control", "second control", "target"] : tool === "CX" ? ["control", "target"] : ["first qubit", "second qubit"];
  return `${GATE_LABEL[tool]}: click the ${names[got] ?? "next qubit"} in one column (${got}/${need} chosen).`;
}

export default function CircuitBuilder() {
  const [circ, setCirc] = useState<Circuit>(() => pad({ n: 3, init: [0, 0, 0], cols: [] }, 10));
  const [past, setPast] = useState<Circuit[]>([]);
  const [future, setFuture] = useState<Circuit[]>([]);
  const [tool, setTool] = useState<Tool>("H");
  const [angle, setAngle] = useState<number>(Math.PI / 2);
  const [pending, setPending] = useState<{ col: number; qubits: number[] } | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab>("probs");
  const [shots, setShots] = useState<number>(1024);
  const [gateErr, setGateErr] = useState<number>(0);
  const [readErr, setReadErr] = useState<number>(0);
  const [seed, setSeed] = useState<number>(7);
  const [mode, setMode] = useState<"build" | "challenges">("build");
  const [cid, setCid] = useState<string>(challenges[0].id);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState<boolean>(false);
  const [notice, setNotice] = useState<string>("");
  const [copied, setCopied] = useState<string>("");
  const [codeKind, setCodeKind] = useState<"qasm" | "qiskit">("qiskit");
  const loaded = useRef<boolean>(false);

  const ncols = circ.cols.length;
  const challenge = challenges.find((c) => c.id === cid) ?? challenges[0];

  // ---- load from URL and localStorage ----
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    try {
      const p = new URLSearchParams(window.location.search);
      const c = p.get("c");
      const l = p.get("load");
      if (c) {
        const d = decodeCircuit(c);
        if (d) { setCirc(pad(d, Math.max(10, d.cols.length))); setNotice("Loaded the shared circuit from the link."); }
        else setNotice("That share link could not be read, so the default circuit is shown.");
      } else if (l) {
        const ex = examples.find((e) => e.slug === l);
        if (ex) { setCirc(pad(ex.circuit, Math.max(10, ex.circuit.cols.length))); setNotice(`Loaded example: ${ex.title}.`); }
      }
    } catch { /* ignore */ }
    try {
      const raw = window.localStorage.getItem("qa-circuit-solved");
      if (raw) setSolved(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  function commit(next: Circuit) {
    setPast((p) => [...p.slice(-49), circ]);
    setFuture([]);
    setCirc(next);
    setStep(null);
  }
  function undo() {
    if (!past.length) return;
    setFuture((f) => [circ, ...f]);
    setCirc(past[past.length - 1]);
    setPast(past.slice(0, -1));
    setPending(null);
  }
  function redo() {
    if (!future.length) return;
    setPast((p) => [...p, circ]);
    setCirc(future[0]);
    setFuture(future.slice(1));
  }

  function setQubits(n: number) {
    const k = Math.max(1, Math.min(MAX_QUBITS, n));
    const next = clone(circ);
    next.n = k;
    next.init = Array.from({ length: k }, (_, i) => circ.init[i] ?? 0);
    next.cols = next.cols.map((col) => col.filter((o) => o.qubits.every((q) => q < k)));
    commit(next);
    setPending(null);
  }
  function setCols(c: number) {
    commit(pad(circ, Math.max(4, Math.min(MAX_COLS, c))));
  }
  function toggleInit(q: number) {
    const next = clone(circ);
    next.init[q] = next.init[q] ? 0 : 1;
    commit(next);
  }
  function clearAll() {
    commit(pad({ n: circ.n, init: circ.init, cols: [] }, ncols));
    setPending(null);
  }

  function place(col: number, qs: number[], id: GateId) {
    const op: Op = { id, qubits: qs };
    if (hasAngle(id)) op.angle = angle;
    const next = clone(circ);
    next.cols[col] = next.cols[col].filter((o) => !overlap(o, op));
    next.cols[col].push(op);
    commit(next);
  }

  function cellClick(q: number, c: number) {
    setNotice("");
    if (tool === "ERASE") {
      const next = clone(circ);
      const before = next.cols[c].length;
      next.cols[c] = next.cols[c].filter((o) => !o.qubits.includes(q));
      if (next.cols[c].length !== before) commit(next);
      return;
    }
    const need = GATE_ARITY[tool];
    if (need === 1) { place(c, [q], tool); return; }
    if (!pending || pending.col !== c) { setPending({ col: c, qubits: [q] }); return; }
    if (pending.qubits.includes(q)) { setPending(null); return; }
    const qs = [...pending.qubits, q];
    if (qs.length === need) {
      if (circ.n < need) { setNotice(`${GATE_LABEL[tool]} needs ${need} qubits.`); setPending(null); return; }
      place(c, qs, tool);
      setPending(null);
    } else setPending({ col: c, qubits: qs });
  }

  function opAt(q: number, c: number): Op | undefined {
    return circ.cols[c].find((o) => o.qubits.includes(q));
  }

  // ---- derived results ----
  const viewStep = step === null ? ncols : step;
  const st = useMemo(() => simulate(circ, viewStep), [circ, viewStep]);
  const probs: number[] = useMemo(() => probabilities(st), [st]);
  const blochs = useMemo(() => Array.from({ length: circ.n }, (_, q) => bloch(st, circ.n, q)), [st, circ.n]);
  const info = useMemo(() => stats(circ), [circ]);
  const text: string[] = useMemo(() => describe(st, circ.n), [st, circ.n]);
  const shotsRes: Shots = useMemo(
    () => runShots(circ, shots, seed, gateErr / 100, readErr / 100),
    [circ, shots, seed, gateErr, readErr]
  );
  const code = useMemo(() => (codeKind === "qasm" ? toQasm(circ) : toQiskit(circ)), [circ, codeKind]);

  const fid = useMemo(() => (mode === "challenges" ? (circ.n === challenge.n ? fidelity(simulate(circ), challenge.target) : 0) : 0), [circ, mode, challenge]);
  const forbidden = (challenge.forbid ?? []).some((id) => circ.cols.some((col) => col.some((o) => o.id === id)));
  const passed = mode === "challenges" && circ.n === challenge.n && fid >= 0.999 && info.gates <= challenge.maxGates && !forbidden && info.gates > 0;

  useEffect(() => {
    if (passed && !solved[cid]) {
      const next = { ...solved, [cid]: true };
      setSolved(next);
      try { window.localStorage.setItem("qa-circuit-solved", JSON.stringify(next)); } catch { /* ignore */ }
    }
  }, [passed, cid, solved]);

  function startChallenge(id: string) {
    const ch = challenges.find((c) => c.id === id) ?? challenges[0];
    setCid(id);
    setShowHint(false);
    setPast([]); setFuture([]); setPending(null); setStep(null);
    setCirc(pad({ n: ch.n, init: [...ch.init], cols: [] }, 8));
  }
  function showSolution() {
    const ch = challenge;
    setPast([]); setFuture([]); setStep(null);
    setCirc(pad(ch.solution, Math.max(8, ch.solution.cols.length)));
  }

  function loadExample(slug: string) {
    const ex = examples.find((e) => e.slug === slug);
    if (!ex) return;
    commit(pad(ex.circuit, Math.max(10, ex.circuit.cols.length)));
    setNotice(`Loaded: ${ex.title}.`);
  }

  async function copy(what: string, value: string) {
    try { await navigator.clipboard.writeText(value); setCopied(what); setTimeout(() => setCopied(""), 1500); }
    catch { setCopied("failed"); }
  }
  function shareLink() {
    const trimmed: Circuit = { ...circ, cols: circ.cols.slice(0, Math.max(1, lastUsed(circ) + 1)) };
    const url = `${window.location.origin}${window.location.pathname}?c=${encodeCircuit(trimmed)}`;
    copy("link", url);
  }

  const width = LM + ncols * CW + 12;
  const height = circ.n * RH + 28;
  const y = (q: number) => 22 + q * RH + RH / 2;
  const x = (c: number) => LM + c * CW + CW / 2;

  const tabs: [Tab, string][] = [["probs", "Probabilities"], ["state", "State vector"], ["qubits", "Qubits"], ["shots", "Shots"], ["code", "Code"]];
  const top = probs.map((p, i) => ({ p, i })).sort((a, b) => b.p - a.p).slice(0, 1)[0];

  return (
    <div className="space-y-5">
      {/* mode */}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setMode("build")} className={`rounded-full border px-4 py-1.5 text-sm ${mode === "build" ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>Free build</button>
        <button type="button" onClick={() => { setMode("challenges"); startChallenge(cid); }} className={`rounded-full border px-4 py-1.5 text-sm ${mode === "challenges" ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>
          Challenges ({Object.keys(solved).filter((k) => solved[k]).length}/{challenges.length} solved)
        </button>
        <span className="text-xs text-ink-soft ml-auto">Ideal simulator, up to {MAX_QUBITS} qubits and {MAX_COLS} steps. q0 is the leftmost bit.</span>
      </div>

      {mode === "challenges" && (
        <div className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex flex-wrap gap-2 mb-4">
            {challenges.map((c) => (
              <button key={c.id} type="button" onClick={() => startChallenge(c.id)}
                className={`rounded-lg border px-3 py-1 text-xs ${c.id === cid ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>
                {solved[c.id] ? "✓ " : ""}{c.title} <span className="text-ink-soft">· {c.level}</span>
              </button>
            ))}
          </div>
          <p className="text-sm text-ink font-semibold mb-1">{challenge.title}</p>
          <p className="text-sm text-ink-muted mb-2">{challenge.goal}</p>
          <p className="text-xs text-ink-soft mb-3">
            Budget: at most {challenge.maxGates} gate{challenge.maxGates === 1 ? "" : "s"}. You have used {info.gates}. Match: {(fid * 100).toFixed(1)}%.
            {forbidden ? " A forbidden gate is in use." : ""}
          </p>
          {passed ? (
            <p className="text-sm text-quantum font-semibold mb-2">Solved. {challenge.why}</p>
          ) : (
            <div className="flex flex-wrap gap-3 text-xs">
              <button type="button" className="text-quantum hover:underline" onClick={() => setShowHint((v) => !v)}>{showHint ? "Hide hint" : "Show hint"}</button>
              <button type="button" className="text-quantum hover:underline" onClick={showSolution}>Show a solution</button>
            </div>
          )}
          {showHint && !passed && <p className="text-xs text-ink-muted mt-2">Hint: {challenge.hint}</p>}
        </div>
      )}

      {/* palette */}
      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="flex flex-wrap gap-x-6 gap-y-3 items-start">
          {PALETTE.map((g) => (
            <div key={g.group}>
              <p className="text-[11px] uppercase tracking-wide text-ink-soft mb-1">{g.group}</p>
              <div className="flex flex-wrap gap-1">
                {g.ids.map((id) => (
                  <button key={id} type="button" title={GATE_LABEL[id]}
                    onClick={() => { setTool(id); setPending(null); }}
                    className={`min-w-[2.25rem] rounded-md border px-2 py-1 text-xs font-mono ${tool === id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>
                    {GATE_LABEL[id]}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div>
            <p className="text-[11px] uppercase tracking-wide text-ink-soft mb-1">Tools</p>
            <button type="button" onClick={() => { setTool("ERASE"); setPending(null); }}
              className={`rounded-md border px-2 py-1 text-xs ${tool === "ERASE" ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>Erase</button>
          </div>
          {tool !== "ERASE" && hasAngle(tool) && (
            <div>
              <p className="text-[11px] uppercase tracking-wide text-ink-soft mb-1">Angle</p>
              <select value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="rounded-md border border-line bg-surface px-2 py-1 text-xs" aria-label="Rotation angle">
                {ANGLES.map((a) => <option key={a.l} value={a.v}>{a.l}</option>)}
              </select>
            </div>
          )}
        </div>
        <p className="text-xs text-ink-soft mt-3" role="status">{hint(tool, pending ? pending.qubits.length : 0)} {notice}</p>
      </div>

      {/* canvas */}
      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
          <label className="flex items-center gap-1 text-ink-muted">Qubits
            <select value={circ.n} onChange={(e) => setQubits(Number(e.target.value))} className="rounded-md border border-line bg-surface px-1 py-0.5">
              {[1, 2, 3, 4, 5].map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-1 text-ink-muted">Steps
            <select value={ncols} onChange={(e) => setCols(Number(e.target.value))} className="rounded-md border border-line bg-surface px-1 py-0.5">
              {[4, 6, 8, 10, 12, 14, 16].map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </label>
          <button type="button" onClick={undo} disabled={!past.length} className="rounded-md border border-line px-2 py-0.5 disabled:opacity-40">Undo</button>
          <button type="button" onClick={redo} disabled={!future.length} className="rounded-md border border-line px-2 py-0.5 disabled:opacity-40">Redo</button>
          <button type="button" onClick={clearAll} className="rounded-md border border-line px-2 py-0.5">Clear</button>
          {mode === "build" && (
            <label className="flex items-center gap-1 text-ink-muted ml-auto">Load example
              <select value="" onChange={(e) => loadExample(e.target.value)} className="rounded-md border border-line bg-surface px-1 py-0.5 max-w-[11rem]">
                <option value="">Choose…</option>
                {examples.map((e) => <option key={e.slug} value={e.slug}>{e.title.split(":")[0]}</option>)}
              </select>
            </label>
          )}
          <button type="button" onClick={shareLink} className="rounded-md border border-quantum px-2 py-0.5 text-quantum">{copied === "link" ? "Link copied" : "Copy share link"}</button>
        </div>

        <div className="overflow-x-auto">
          <svg width={width} height={height} role="img" aria-label="Quantum circuit editor" className="block select-none">
            {Array.from({ length: circ.n }, (_, q) => (
              <g key={q}>
                <line x1={LM - 6} x2={width - 8} y1={y(q)} y2={y(q)} stroke="currentColor" className="text-line" strokeWidth={1.5} />
                <text x={8} y={y(q) + 4} className="fill-current text-ink-muted" fontSize={12} fontFamily="monospace">q{q}</text>
                <g onClick={() => toggleInit(q)} style={{ cursor: "pointer" }} role="button" aria-label={`Toggle starting value of q${q}`}>
                  <rect x={34} y={y(q) - 11} width={34} height={22} rx={5} className={circ.init[q] ? "fill-current text-quantum" : "fill-current text-surface"} stroke="currentColor" strokeOpacity={0.35} />
                  <text x={51} y={y(q) + 4} textAnchor="middle" fontSize={12} fontFamily="monospace" className={circ.init[q] ? "fill-white" : "fill-current text-ink"}>|{circ.init[q]}⟩</text>
                </g>
              </g>
            ))}
            {/* step marker */}
            {step !== null && step > 0 && (
              <line x1={LM + step * CW} x2={LM + step * CW} y1={6} y2={height - 6} stroke="currentColor" className="text-quantum" strokeDasharray="4 3" strokeWidth={2} />
            )}
            {/* clickable cells */}
            {circ.cols.map((_, c) =>
              Array.from({ length: circ.n }, (_, q) => (
                <rect key={`${q}-${c}`} x={LM + c * CW + 2} y={22 + q * RH + 2} width={CW - 4} height={RH - 4} rx={6}
                  fill="currentColor" className="text-quantum" fillOpacity={0}
                  onMouseEnter={(e) => e.currentTarget.setAttribute("fill-opacity", "0.08")}
                  onMouseLeave={(e) => e.currentTarget.setAttribute("fill-opacity", "0")}
                  onClick={() => cellClick(q, c)}
                  onContextMenu={(e) => { e.preventDefault(); const next = clone(circ); next.cols[c] = next.cols[c].filter((o) => !o.qubits.includes(q)); commit(next); }}
                  style={{ cursor: "pointer" }} />
              ))
            )}
            {/* column numbers */}
            {circ.cols.map((_, c) => (
              <text key={c} x={x(c)} y={height - 4} textAnchor="middle" fontSize={9} className="fill-current text-ink-soft">{c + 1}</text>
            ))}
            {/* pending marker */}
            {pending && pending.qubits.map((q) => (
              <circle key={q} cx={x(pending.col)} cy={y(q)} r={9} fill="none" stroke="currentColor" className="text-quantum" strokeWidth={2} strokeDasharray="3 2" />
            ))}
            {/* ops */}
            {circ.cols.map((col, c) => col.map((o, k) => <OpShape key={`${c}-${k}`} op={o} cx={x(c)} y={y} />))}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
          <label className="flex items-center gap-2">
            Inspect after step
            <input type="range" min={0} max={ncols} value={viewStep} onChange={(e) => setStep(Number(e.target.value) === ncols ? null : Number(e.target.value))} aria-label="Step slider" />
            <span className="font-mono">{viewStep}/{ncols}</span>
          </label>
          <span>Gates {info.gates} · two-qubit {info.twoQ} · T-count {info.tCount} · depth {info.depth}</span>
        </div>
      </div>

      {/* results */}
      <div className="rounded-2xl border border-line bg-surface p-5">
        <div role="tablist" className="flex flex-wrap gap-2 mb-4">
          {tabs.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)}
              className={`rounded-full border px-3 py-1 text-xs ${tab === k ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{l}</button>
          ))}
        </div>

        <div className="mb-4 text-sm text-ink-muted space-y-1">
          {text.map((t, i) => <p key={i}>{t}</p>)}
          {viewStep !== ncols && <p className="text-xs text-ink-soft">Showing the state after step {viewStep}, not the end of the circuit.</p>}
        </div>

        {tab === "probs" && (
          <div className="space-y-1.5">
            {probs.map((p, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-mono">
                <span className="w-16 text-ink">|{label(i, circ.n)}⟩</span>
                <div className="flex-1 h-4 rounded bg-line/40 overflow-hidden">
                  <div className="h-full bg-quantum" style={{ width: `${Math.max(0, p * 100)}%`, opacity: p < 1e-6 ? 0 : 1 }} />
                </div>
                <span className="w-14 text-right text-ink-muted">{(p * 100).toFixed(1)}%</span>
              </div>
            ))}
            {top && <p className="text-xs text-ink-soft pt-2">Most likely: |{label(top.i, circ.n)}⟩ at {(top.p * 100).toFixed(1)}%.</p>}
          </div>
        )}

        {tab === "state" && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono min-w-[420px]">
              <thead><tr className="text-left text-ink-soft"><th className="py-1 pr-3">Basis</th><th className="pr-3">Amplitude</th><th className="pr-3">Probability</th><th>Phase</th></tr></thead>
              <tbody>
                {probs.map((p, i) => {
                  if (p < 1e-9) return null;
                  const re = st.re[i], im = st.im[i];
                  const ph = Math.atan2(im, re);
                  return (
                    <tr key={i} className="border-t border-line">
                      <td className="py-1 pr-3 text-ink">|{label(i, circ.n)}⟩</td>
                      <td className="pr-3">{re.toFixed(3)} {im < 0 ? "−" : "+"} {Math.abs(im).toFixed(3)}i</td>
                      <td className="pr-3">{(p * 100).toFixed(2)}%</td>
                      <td>{fmtAngle(ph)} rad</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="text-xs text-ink-soft mt-2">Only basis states with non-zero amplitude are listed. A global phase has no physical meaning, so compare phases between rows.</p>
          </div>
        )}

        {tab === "qubits" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {blochs.map((b, q) => (
              <div key={q} className="rounded-xl border border-line p-3 text-xs">
                <p className="font-semibold text-ink mb-1">q{q}</p>
                <BlochDisc x={b.x} y={b.y} z={b.z} />
                <p className="font-mono text-ink-muted mt-1">x {b.x.toFixed(2)} · y {b.y.toFixed(2)} · z {b.z.toFixed(2)}</p>
                <p className="text-ink-muted">Length {b.len.toFixed(2)}. {circ.n > 1 && b.entangled ? "Shorter than 1: this qubit is entangled with others." : "Length 1: a pure single-qubit state."}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "shots" && (
          <div>
            <div className="flex flex-wrap gap-4 text-xs text-ink-muted mb-4 items-end">
              <label className="flex flex-col gap-1">Shots
                <select value={shots} onChange={(e) => setShots(Number(e.target.value))} className="rounded-md border border-line bg-surface px-2 py-1">
                  {[64, 256, 1024, 4096, 16384].map((k) => <option key={k} value={k}>{k}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-1">Gate error {gateErr.toFixed(1)}%
                <input type="range" min={0} max={5} step={0.1} value={gateErr} onChange={(e) => setGateErr(Number(e.target.value))} />
              </label>
              <label className="flex flex-col gap-1">Readout error {readErr.toFixed(1)}%
                <input type="range" min={0} max={10} step={0.5} value={readErr} onChange={(e) => setReadErr(Number(e.target.value))} />
              </label>
              <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-md border border-line px-3 py-1">Run again</button>
            </div>
            <ShotsChart res={shotsRes} />
            <p className="text-xs text-ink-soft mt-3">
              {shotsRes.measured.length === 0 ? "No measurement gates are placed, so all qubits are read at the end." : `Measured qubits: ${shotsRes.measured.map((q) => "q" + q).join(", ")}.`} Sampling uses a seeded pseudo-random generator, so the same seed repeats the same run. Noise is a simple Pauli-error model, not a model of any real device.
            </p>
          </div>
        )}

        {tab === "code" && (
          <div>
            <div className="flex gap-2 mb-2 text-xs">
              <button type="button" onClick={() => setCodeKind("qiskit")} className={`rounded-md border px-2 py-1 ${codeKind === "qiskit" ? "border-quantum bg-quantum-50" : "border-line text-ink-muted"}`}>Qiskit</button>
              <button type="button" onClick={() => setCodeKind("qasm")} className={`rounded-md border px-2 py-1 ${codeKind === "qasm" ? "border-quantum bg-quantum-50" : "border-line text-ink-muted"}`}>OpenQASM 2.0</button>
              <button type="button" onClick={() => copy("code", code)} className="rounded-md border border-line px-2 py-1 ml-auto">{copied === "code" ? "Copied" : "Copy"}</button>
            </div>
            <pre className="rounded-lg bg-line/30 p-3 text-xs font-mono overflow-x-auto whitespace-pre">{code}</pre>
            <p className="text-xs text-ink-soft mt-2">Qiskit prints qubit 0 on the right of a bitstring. This builder prints it on the left, so reverse the bitstrings when you compare. See <Link href="/learn/your-first-qiskit-circuit" className="text-quantum hover:underline">your first Qiskit circuit</Link> and <Link href="/learn/from-simulator-to-real-hardware" className="text-quantum hover:underline">from simulator to real hardware</Link>.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function lastUsed(c: Circuit): number {
  let k = -1;
  c.cols.forEach((col, i) => { if (col.length) k = i; });
  return k;
}

function OpShape({ op, cx, y }: { op: Op; cx: number; y: (q: number) => number }) {
  const ys = op.qubits.map(y);
  const top = Math.min(...ys), bot = Math.max(...ys);
  const box = (q: number, text: string, sub?: string) => (
    <g key={q}>
      <rect x={cx - 18} y={y(q) - 16} width={36} height={32} rx={6} className="fill-current text-quantum" />
      <text x={cx} y={y(q) + (sub ? 0 : 5)} textAnchor="middle" fontSize={text.length > 2 ? 11 : 14} fontWeight={600} fontFamily="monospace" className="fill-white">{text}</text>
      {sub && <text x={cx} y={y(q) + 11} textAnchor="middle" fontSize={8} fontFamily="monospace" className="fill-white">{sub}</text>}
    </g>
  );
  const dot = (q: number) => <circle key={q} cx={cx} cy={y(q)} r={5} className="fill-current text-quantum" />;
  const line = op.qubits.length > 1 ? <line x1={cx} x2={cx} y1={top} y2={bot} stroke="currentColor" className="text-quantum" strokeWidth={2} /> : null;

  if (op.id === "CX") {
    const t = op.qubits[op.qubits.length - 1];
    return (
      <g>{line}{op.qubits.slice(0, -1).map(dot)}
        <circle cx={cx} cy={y(t)} r={13} className="fill-current text-surface" stroke="currentColor" strokeWidth={2} />
        <circle cx={cx} cy={y(t)} r={13} fill="none" stroke="currentColor" className="text-quantum" strokeWidth={2} />
        <line x1={cx - 13} x2={cx + 13} y1={y(t)} y2={y(t)} stroke="currentColor" className="text-quantum" strokeWidth={2} />
        <line x1={cx} x2={cx} y1={y(t) - 13} y2={y(t) + 13} stroke="currentColor" className="text-quantum" strokeWidth={2} />
      </g>
    );
  }
  if (op.id === "CCX") {
    const t = op.qubits[2];
    return (
      <g>{line}{op.qubits.slice(0, 2).map(dot)}
        <circle cx={cx} cy={y(t)} r={13} className="fill-current text-surface" />
        <circle cx={cx} cy={y(t)} r={13} fill="none" stroke="currentColor" className="text-quantum" strokeWidth={2} />
        <line x1={cx - 13} x2={cx + 13} y1={y(t)} y2={y(t)} stroke="currentColor" className="text-quantum" strokeWidth={2} />
        <line x1={cx} x2={cx} y1={y(t) - 13} y2={y(t) + 13} stroke="currentColor" className="text-quantum" strokeWidth={2} />
      </g>
    );
  }
  if (op.id === "CZ") return <g>{line}{op.qubits.map(dot)}</g>;
  if (op.id === "CP") {
    return (
      <g>{line}{op.qubits.map(dot)}
        <text x={cx + 8} y={(top + bot) / 2 - 4} fontSize={10} fontFamily="monospace" className="fill-current text-ink">{fmtAngle(op.angle ?? 0)}</text>
      </g>
    );
  }
  if (op.id === "SWAP") {
    return (
      <g>{line}{op.qubits.map((q) => (
        <g key={q}>
          <line x1={cx - 8} x2={cx + 8} y1={y(q) - 8} y2={y(q) + 8} stroke="currentColor" className="text-quantum" strokeWidth={3} />
          <line x1={cx - 8} x2={cx + 8} y1={y(q) + 8} y2={y(q) - 8} stroke="currentColor" className="text-quantum" strokeWidth={3} />
        </g>
      ))}</g>
    );
  }
  if (op.id === "M") {
    const q = op.qubits[0];
    return (
      <g>
        <rect x={cx - 18} y={y(q) - 16} width={36} height={32} rx={6} className="fill-current text-ink" />
        <path d={`M ${cx - 10} ${y(q) + 6} A 10 10 0 0 1 ${cx + 10} ${y(q) + 6}`} fill="none" stroke="white" strokeWidth={1.8} />
        <line x1={cx} x2={cx + 7} y1={y(q) + 6} y2={y(q) - 8} stroke="white" strokeWidth={1.8} />
      </g>
    );
  }
  const q = op.qubits[0];
  return box(q, GATE_LABEL[op.id], hasAngle(op.id) ? fmtAngle(op.angle ?? 0) : undefined);
}

function BlochDisc({ x, y, z }: { x: number; y: number; z: number }) {
  // top-down side view: horizontal = x, vertical = z; y shown by dot opacity
  const R = 44;
  return (
    <svg width={110} height={110} viewBox="-55 -55 110 110" role="img" aria-label={`Bloch vector x ${x.toFixed(2)}, y ${y.toFixed(2)}, z ${z.toFixed(2)}`}>
      <circle r={R} fill="none" stroke="currentColor" className="text-line" strokeWidth={1.5} />
      <ellipse rx={R} ry={R * 0.3} fill="none" stroke="currentColor" className="text-line" strokeWidth={1} strokeDasharray="3 3" />
      <line x1={-R} x2={R} y1={0} y2={0} stroke="currentColor" className="text-line" strokeWidth={0.8} />
      <line y1={-R} y2={R} x1={0} x2={0} stroke="currentColor" className="text-line" strokeWidth={0.8} />
      <text x={0} y={-R - 4} textAnchor="middle" fontSize={9} className="fill-current text-ink-soft">|0⟩</text>
      <text x={0} y={R + 11} textAnchor="middle" fontSize={9} className="fill-current text-ink-soft">|1⟩</text>
      <line x1={0} y1={0} x2={x * R} y2={-z * R} stroke="currentColor" className="text-quantum" strokeWidth={2.5} />
      <circle cx={x * R} cy={-z * R} r={4.5} className="fill-current text-quantum" opacity={0.55 + 0.45 * ((y + 1) / 2)} />
    </svg>
  );
}

function ShotsChart({ res }: { res: Shots }) {
  const entries = Object.entries(res.counts).sort((a, b) => a[0].localeCompare(b[0]));
  const max = Math.max(1, ...entries.map((e) => e[1]));
  if (!entries.length) return <p className="text-xs text-ink-soft">No results.</p>;
  return (
    <div className="space-y-1.5">
      {entries.map(([k, v]) => (
        <div key={k} className="flex items-center gap-2 text-xs font-mono">
          <span className="w-16 text-ink">{k}</span>
          <div className="flex-1 h-4 rounded bg-line/40 overflow-hidden"><div className="h-full bg-quantum" style={{ width: `${(v / max) * 100}%` }} /></div>
          <span className="w-24 text-right text-ink-muted">{v} ({((v / res.shots) * 100).toFixed(1)}%)</span>
        </div>
      ))}
    </div>
  );
}
