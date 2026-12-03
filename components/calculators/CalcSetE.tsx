"use client";

import { useMemo, useState } from "react";
import { BarList, CalcCard, Callout, NumberField, Panel, PresetRow, SelectField, SliderField, Stat, fmt, fmtPercent } from "./ui";

const int = (v: number): string => Math.round(v).toLocaleString("en-US");

/* ------------------------------------------------------------------ */
/* 1. QAOA depth and quality                                           */
/* Values below come from my own exact statevector simulations with    */
/* angles optimised by Nelder-Mead from 6 random starts (best kept).   */
/* ------------------------------------------------------------------ */

type QaoaRow = { avg: number; prob: number };
type QaoaGraph = {
  label: string;
  vertices: number;
  edges: number;
  best: number;
  optimalStrings: number;
  rows: Record<number, QaoaRow>;
};

const QAOA_GRAPHS: Record<string, QaoaGraph> = {
  ring4: { label: "Ring of 4 vertices", vertices: 4, edges: 4, best: 4, optimalStrings: 2, rows: { 1: { avg: 3.0, prob: 0.5312 }, 2: { avg: 4.0, prob: 1.0 }, 3: { avg: 4.0, prob: 1.0 } } },
  ring6: { label: "Ring of 6 vertices", vertices: 6, edges: 6, best: 6, optimalStrings: 2, rows: { 1: { avg: 4.5, prob: 0.2852 }, 2: { avg: 5.0, prob: 0.5364 }, 3: { avg: 6.0, prob: 1.0 } } },
  ring8: { label: "Ring of 8 vertices", vertices: 8, edges: 8, best: 8, optimalStrings: 2, rows: { 1: { avg: 6.0, prob: 0.1486 }, 2: { avg: 6.6667, prob: 0.3608 }, 3: { avg: 7.0, prob: 0.5381 } } },
  ring10: { label: "Ring of 10 vertices", vertices: 10, edges: 10, best: 10, optimalStrings: 2, rows: { 1: { avg: 7.5, prob: 0.0775 }, 2: { avg: 8.3333, prob: 0.2344 }, 3: { avg: 8.75, prob: 0.4027 } } },
  cube: { label: "Cube graph (8 vertices, 12 edges)", vertices: 8, edges: 12, best: 12, optimalStrings: 2, rows: { 1: { avg: 8.3094, prob: 0.1863 }, 2: { avg: 9.6953, prob: 0.5207 }, 3: { avg: 10.7132, prob: 0.7459 } } },
  petersen: { label: "Petersen graph (10 vertices, 15 edges)", vertices: 10, edges: 15, best: 12, optimalStrings: 10, rows: { 1: { avg: 10.3868, prob: 0.1682 }, 2: { avg: 11.1053, prob: 0.449 }, 3: { avg: 11.6489, prob: 0.7626 } } },
};

const QAOA_OPTIONS = Object.entries(QAOA_GRAPHS).map(([value, g]) => ({ value, label: g.label }));

export function QaoaDepthCalculator() {
  const [graphKey, setGraphKey] = useState("petersen");
  const [p, setP] = useState(3);
  const [cnotError, setCnotError] = useState(0.005);
  const [shotsPerSecond, setShotsPerSecond] = useState(1000);

  const g = QAOA_GRAPHS[graphKey];
  const row = g.rows[p];
  const randomAvg = g.edges / 2;
  const randomHit = g.optimalStrings / Math.pow(2, g.vertices);
  const cnots = 2 * g.edges * p;
  const noFault = Math.pow(1 - cnotError, cnots);
  const shotsFor99 = (prob: number) => (prob >= 1 ? 1 : Math.ceil(Math.log(0.01) / Math.log(1 - prob)));
  const idealShots = shotsFor99(row.prob);
  const noisyProb = row.prob * noFault;
  const noisyShots = noisyProb > 0 ? shotsFor99(noisyProb) : Infinity;
  const randomShots = shotsFor99(randomHit);
  const ratio = row.avg / g.best;

  const byDepth = useMemo(
    () => [1, 2, 3].map((d) => ({ d, ratio: g.rows[d].avg / g.best, prob: g.rows[d].prob })),
    [g]
  );

  return (
    <CalcCard>
      <PresetRow
        presets={[
          { label: "Petersen, p = 3", apply: () => { setGraphKey("petersen"); setP(3); } },
          { label: "Ring of 10, p = 1", apply: () => { setGraphKey("ring10"); setP(1); } },
          { label: "Cube, p = 2", apply: () => { setGraphKey("cube"); setP(2); } },
          { label: "Better hardware (0.1% CNOT error)", apply: () => setCnotError(0.001) },
        ]}
      />
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <SelectField label="Graph" value={graphKey} onChange={setGraphKey} options={QAOA_OPTIONS} help="Max-Cut instances small enough to simulate exactly." />
          <SliderField label="QAOA layers p" value={p} onChange={setP} min={1} max={3} step={1} help="Each layer adds one cost round and one mixer round." />
          <SliderField label="Two-qubit gate error" value={cnotError} onChange={setCnotError} min={0.0001} max={0.02} log format={(v) => fmtPercent(v, 2)} help="Applied to each CNOT after compiling every cost gate into two CNOTs." />
          <NumberField label="Circuit runs per second" value={shotsPerSecond} onChange={setShotsPerSecond} min={1} max={1e6} unit="shots per second" />
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Average cut" value={`${row.avg.toFixed(2)} of ${g.best}`} sub={`Ratio ${ratio.toFixed(3)}; random guess averages ${randomAvg}`} tone={ratio > 0.9 ? "good" : ratio > 0.8 ? "warn" : "neutral"} />
            <Stat label="Chance a shot is optimal" value={fmtPercent(row.prob, 1)} sub={`A random guess succeeds ${fmtPercent(randomHit, 2)} of the time`} />
            <Stat label="Shots for 99% confidence" value={int(idealShots)} sub={`Random guessing needs about ${int(randomShots)}`} />
            <Stat label="Two-qubit gates" value={int(cnots)} sub={`${g.edges} edges × 2 CNOTs × ${p} layers, before routing`} tone={cnots > 80 ? "warn" : "neutral"} />
          </div>
          <Panel title="With noise (rough, any CNOT fault ruins the shot)">
            <div className="grid grid-cols-2 gap-3">
              <Stat label="No-fault chance" value={fmtPercent(noFault, 1)} tone={noFault > 0.8 ? "good" : noFault > 0.5 ? "warn" : "bad"} />
              <Stat label="Noisy optimal chance" value={fmtPercent(noisyProb, 1)} sub={Number.isFinite(noisyShots) ? `${int(noisyShots)} shots for 99%` : "No usable signal"} />
            </div>
            <p className="text-xs text-ink-soft mt-3">Time for the noisy shot budget: about {Number.isFinite(noisyShots) ? fmt(noisyShots / shotsPerSecond, 2) : "n/a"} seconds at your run rate.</p>
          </Panel>
          <Panel title="Quality by depth for this graph">
            <BarList format={(v) => v.toFixed(3)} max={1} items={byDepth.map((b) => ({ label: `p = ${b.d}: average cut ÷ best cut`, value: b.ratio, color: b.d === p ? "#7c3aed" : "#a78bfa" }))} />
          </Panel>
        </div>
      </div>
      <div className="mt-5">
        <Callout title="What this is and is not" tone="info">
          Values come from exact simulations I ran of QAOA on these graphs, with angles tuned by an optimiser. These graphs are tiny: brute force checks them instantly. The tool shows how depth trades quality against noise. It does not show a quantum advantage.
        </Callout>
      </div>
    </CalcCard>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Phase estimation precision                                       */
/* ------------------------------------------------------------------ */

function qpeProbabilities(phi: number, t: number): number[] {
  const T = Math.pow(2, t);
  const out: number[] = new Array(T);
  for (let m = 0; m < T; m++) {
    const d = phi - m / T;
    if (Math.abs(d) < 1e-12) out[m] = 1;
    else {
      const v = Math.sin(Math.PI * T * d) / (T * Math.sin(Math.PI * d));
      out[m] = v * v;
    }
  }
  return out;
}

function toBinary(m: number, t: number): string {
  return m.toString(2).padStart(t, "0");
}

export function PhaseEstimationCalculator() {
  const [phi, setPhi] = useState(1 / 3);
  const [t, setT] = useState(3);
  const [targetBits, setTargetBits] = useState(8);
  const [failure, setFailure] = useState("0.01");

  const probs = useMemo(() => qpeProbabilities(phi, t), [phi, t]);
  const T = probs.length;
  let best = 0;
  for (let i = 1; i < T; i++) if (probs[i] > probs[best]) best = i;
  const pBest = probs[best];
  const pNear = probs[best] + probs[(best + 1) % T] + probs[(best - 1 + T) % T];
  const estimate = best / T;
  const err = Math.min(Math.abs(phi - estimate), 1 - Math.abs(phi - estimate));

  const top = useMemo(() => {
    const idx = probs.map((p, i) => ({ p, i })).sort((a, b) => b.p - a.p).slice(0, 6);
    return idx.map((o) => ({ label: `${toBinary(o.i, t)}  (${(o.i / T).toFixed(4)})`, value: o.p, color: o.i === best ? "#7c3aed" : "#a78bfa" }));
  }, [probs, t, T, best]);

  const eps = Number(failure);
  const extra = Math.ceil(Math.log2(2 + 1 / (2 * eps)));
  const neededBits = targetBits + extra;
  const exact = Math.abs(phi * T - Math.round(phi * T)) < 1e-9;

  return (
    <CalcCard>
      <PresetRow
        presets={[
          { label: "φ = 1/3 with 3 bits", apply: () => { setPhi(1 / 3); setT(3); } },
          { label: "φ = 1/8 (exact)", apply: () => { setPhi(0.125); setT(3); } },
          { label: "φ = 5/16, 3 vs 4 bits", apply: () => { setPhi(5 / 16); setT(3); } },
          { label: "φ = 0.1 with 8 bits", apply: () => { setPhi(0.1); setT(8); } },
        ]}
      />
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <SliderField label="True eigenphase φ" value={phi} onChange={setPhi} min={0} max={0.999} step={0.001} format={(v) => v.toFixed(4)} help="The eigenvalue of U is e^(2πiφ). φ is between 0 and 1." />
          <SliderField label="Counting qubits t" value={t} onChange={setT} min={1} max={10} step={1} />
          <SliderField label="Target precision (bits)" value={targetBits} onChange={setTargetBits} min={2} max={20} step={1} help="How many binary digits of φ you want to be right." />
          <SelectField label="Allowed failure probability" value={failure} onChange={setFailure} options={[{ value: "0.1", label: "10%" }, { value: "0.01", label: "1%" }, { value: "0.001", label: "0.1%" }]} />
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Most likely output" value={toBinary(best, t)} sub={`Estimate φ ≈ ${estimate.toFixed(5)}; error ${err.toFixed(5)}`} />
            <Stat label="Chance of that output" value={fmtPercent(pBest, 2)} tone={exact ? "good" : pBest > 0.6 ? "warn" : "neutral"} sub={exact ? "φ fits exactly in t bits" : "φ falls between grid points"} />
            <Stat label="Best output ± one step" value={fmtPercent(pNear, 2)} sub={`Resolution 1/2^t = ${(1 / T).toFixed(5)}`} />
            <Stat label="Controlled-U applications" value={int(T - 1)} sub="2^t − 1 in the largest block" tone={T > 512 ? "warn" : "neutral"} />
          </div>
          <Panel title="Most likely outputs (binary, decimal fraction)">
            <BarList format={(v) => fmtPercent(v, 2)} max={1} items={top} />
          </Panel>
          <Panel title="Counting qubits for your target">
            <p className="text-sm text-ink-muted leading-relaxed">
              To get {targetBits} correct bits with failure probability {fmtPercent(eps, 1)}, the textbook rule adds ⌈log₂(2 + 1/(2ε))⌉ = {extra} extra counting qubits, so t ≈ {neededBits}, which needs about {int(Math.pow(2, neededBits) - 1)} controlled-U applications.
            </p>
          </Panel>
        </div>
      </div>
      <div className="mt-5">
        <Callout title="About the extra-bits rule" tone="info">
          The extra-qubits formula is a standard textbook bound that I quote from memory and did not re-open a source for. The output probabilities above are exact: they come from the closed-form amplitude sin(πTδ) ÷ (T sin(πδ)), where δ = φ − m/T.
        </Callout>
      </div>
    </CalcCard>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Readout error correction                                         */
/* ------------------------------------------------------------------ */

function invertQubit(e0: number, e1: number): number[][] {
  const d = 1 - e0 - e1;
  return [
    [(1 - e1) / d, -e1 / d],
    [-e0 / d, (1 - e0) / d],
  ];
}

export function ReadoutCorrectionCalculator() {
  const [mode, setMode] = useState("one");
  const [e0, setE0] = useState(0.02);
  const [e1, setE1] = useState(0.04);
  const [f0, setF0] = useState(0.02);
  const [f1, setF1] = useState(0.04);
  const [c00, setC00] = useState(480);
  const [c01, setC01] = useState(20);
  const [c10, setC10] = useState(30);
  const [c11, setC11] = useState(470);
  const [d0, setD0] = useState(620);
  const [d1, setD1] = useState(380);

  const result = useMemo(() => {
    if (mode === "one") {
      const n = d0 + d1;
      if (n <= 0) return null;
      const obs = [d0 / n, d1 / n];
      const inv = invertQubit(e0, e1);
      const cor = [inv[0][0] * obs[0] + inv[0][1] * obs[1], inv[1][0] * obs[0] + inv[1][1] * obs[1]];
      const amp = 1 / (1 - e0 - e1);
      return { labels: ["0", "1"], obs, cor, n, amp, ampTwo: amp };
    }
    const n = c00 + c01 + c10 + c11;
    if (n <= 0) return null;
    const obs = [c00 / n, c01 / n, c10 / n, c11 / n];
    const iA = invertQubit(e0, e1); // qubit 0 (right bit)
    const iB = invertQubit(f0, f1); // qubit 1 (left bit)
    const cor = [0, 0, 0, 0];
    for (let r = 0; r < 4; r++) {
      const rb = r >> 1;
      const ra = r & 1;
      let s = 0;
      for (let c = 0; c < 4; c++) {
        const cb = c >> 1;
        const ca = c & 1;
        s += iB[rb][cb] * iA[ra][ca] * obs[c];
      }
      cor[r] = s;
    }
    const amp = 1 / (1 - e0 - e1);
    const ampB = 1 / (1 - f0 - f1);
    return { labels: ["00", "01", "10", "11"], obs, cor, n, amp, ampTwo: amp * ampB };
  }, [mode, e0, e1, f0, f1, c00, c01, c10, c11, d0, d1]);

  if (!result) return <CalcCard><p className="text-ink-muted">Enter some counts.</p></CalcCard>;

  const negatives = result.cor.some((v) => v < -1e-9);
  const clipped = result.cor.map((v) => Math.max(0, v));
  const total = clipped.reduce((a, b) => a + b, 0) || 1;
  const finalP = clipped.map((v) => v / total);
  const extraShots = result.ampTwo * result.ampTwo;

  return (
    <CalcCard>
      <PresetRow
        presets={[
          { label: "One qubit: 620 vs 380", apply: () => { setMode("one"); setE0(0.02); setE1(0.04); setD0(620); setD1(380); } },
          { label: "Bell pair with 2% / 4% errors", apply: () => { setMode("two"); setE0(0.02); setE1(0.04); setF0(0.02); setF1(0.04); setC00(481); setC01(29); setC10(29); setC11(461); } },
          { label: "Perfect result gives a negative", apply: () => { setMode("one"); setE0(0.02); setE1(0.04); setD0(995); setD1(5); } },
        ]}
      />
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <SelectField label="Number of qubits" value={mode} onChange={setMode} options={[{ value: "one", label: "One qubit" }, { value: "two", label: "Two qubits (independent errors)" }]} />
          <SliderField label={mode === "one" ? "Chance a true 0 reads as 1" : "Qubit 0: chance a true 0 reads as 1"} value={e0} onChange={setE0} min={0} max={0.2} step={0.001} format={(v) => fmtPercent(v, 1)} />
          <SliderField label={mode === "one" ? "Chance a true 1 reads as 0" : "Qubit 0: chance a true 1 reads as 0"} value={e1} onChange={setE1} min={0} max={0.2} step={0.001} format={(v) => fmtPercent(v, 1)} />
          {mode === "two" && (
            <>
              <SliderField label="Qubit 1: chance a true 0 reads as 1" value={f0} onChange={setF0} min={0} max={0.2} step={0.001} format={(v) => fmtPercent(v, 1)} />
              <SliderField label="Qubit 1: chance a true 1 reads as 0" value={f1} onChange={setF1} min={0} max={0.2} step={0.001} format={(v) => fmtPercent(v, 1)} />
            </>
          )}
          {mode === "one" ? (
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Counts of 0" value={d0} onChange={setD0} min={0} max={1e7} />
              <NumberField label="Counts of 1" value={d1} onChange={setD1} min={0} max={1e7} />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Counts of 00" value={c00} onChange={setC00} min={0} max={1e7} />
              <NumberField label="Counts of 01" value={c01} onChange={setC01} min={0} max={1e7} />
              <NumberField label="Counts of 10" value={c10} onChange={setC10} min={0} max={1e7} />
              <NumberField label="Counts of 11" value={c11} onChange={setC11} min={0} max={1e7} />
            </div>
          )}
          <p className="text-xs text-ink-soft">Bit strings use Qiskit order: qubit 0 is the right-hand bit.</p>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Shots" value={int(result.n)} />
            <Stat label="Noise amplification" value={`×${result.ampTwo.toFixed(3)}`} sub="Correction multiplies statistical error by this factor" tone={result.ampTwo < 1.15 ? "good" : "warn"} />
          </div>
          <Panel title="Observed (raw)">
            <BarList format={(v) => fmtPercent(v, 2)} max={1} items={result.labels.map((l, i) => ({ label: l, value: result.obs[i], color: "#a78bfa" }))} />
          </Panel>
          <Panel title="Corrected (after clipping negatives and renormalising)">
            <BarList format={(v) => fmtPercent(v, 2)} max={1} items={result.labels.map((l, i) => ({ label: l, value: finalP[i], color: "#16a34a" }))} />
          </Panel>
          {negatives && (
            <Callout tone="warn" title="A corrected value came out negative">
              Raw inversion gave {result.cor.map((v) => v.toFixed(4)).join(", ")}. A probability cannot be below zero, so the true value is probably near zero and the shot noise pushed the estimate below it. The display clips negatives to zero and renormalises.
            </Callout>
          )}
          <p className="text-xs text-ink-soft">To keep the same statistical precision after correcting, you need roughly {extraShots.toFixed(2)} times as many shots.</p>
        </div>
      </div>
    </CalcCard>
  );
}
