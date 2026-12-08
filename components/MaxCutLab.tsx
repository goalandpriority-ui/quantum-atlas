"use client";

import { useMemo, useState } from "react";
import { PRESET_GRAPHS, summarize, exactMaxCut, qaoaEval, valueDistribution, expectedBestOfK, degree } from "../lib/quantum/maxcut";

type Tab = "graph" | "classical" | "qaoa" | "samples";
const TABS: { id: Tab; label: string }[] = [
  { id: "graph", label: "Graph and best cut" },
  { id: "classical", label: "Classical heuristics" },
  { id: "qaoa", label: "QAOA, one layer" },
  { id: "samples", label: "Best of many samples" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const f = (x: number, d = 2) => x.toFixed(d);
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;

export default function MaxCutLab({ initial }: { initial?: Tab }) {
  const graphs = useMemo(() => PRESET_GRAPHS(), []);
  const [tab, setTab] = useState<Tab>(initial || "graph");
  const [gi, setGi] = useState(0);
  const g = graphs[gi];
  const S = useMemo(() => summarize(g), [g]);
  const ex = useMemo(() => exactMaxCut(g), [g]);
  const [gam, setGam] = useState(0.5), [bet, setBet] = useState(0.4), [k, setK] = useState(5);
  const r = useMemo(() => qaoaEval(g, [gam], [bet], ex.table, ex.best), [g, gam, bet, ex]);
  const bk = useMemo(() => ({ u: expectedBestOfK(S.q.du, k), q: expectedBestOfK(S.q.dq, k) }), [S, k]);
  const dist = useMemo(() => valueDistribution(ex.table, r.probs, S.m), [ex, r, S]);
  const deg = degree(g);
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-3 text-xs">{graphs.map((x, i) => <button key={x.name} className={`${btn} ${gi === i ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setGi(i)}>{x.name}</button>)}</div>
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>

      {tab === "graph" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">Max-Cut splits the nodes of a graph into two sides so that as many edges as possible join a node on one side to a node on the other. The lab finds the best cut by trying every one of the 2^n splits. A random split cuts half the edges on average, because each edge is cut with probability one half, and that sets the baseline everything else is compared with.</p>
          <table className="text-sm"><tbody>
            <Row k="Nodes and edges" v={`${g.n} and ${S.m}`} note={`node degrees ${deg.join(", ")}`} />
            <Row k="Best cut" v={String(S.best)} note={S.bip ? "every edge is cut, so the graph is bipartite" : `${S.m - S.best} edges must stay uncut`} />
            <Row k="Splits that reach it" v={String(S.count)} note="a split and its mirror count separately" />
            <Row k="Random split, expected cut" v={f(S.m / 2, 1)} note={`${f(100 * (S.m / 2) / S.best, 1)} percent of the best`} />
            <Row k="Edges" v={g.edges.map(([a, b]) => `${a}-${b}`).join(" ")} />
          </tbody></table>
          <p className="text-xs text-ink-soft">Odd cycles and triangles cannot be fully cut, since going around an odd cycle would need the two sides to alternate and end on the wrong side. That is why the ring of five loses an edge and the ring of six does not.</p>
        </div>
      )}

      {tab === "classical" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">Two simple methods, each run 400 times. Greedy visits the nodes in a random order and puts each on the side that cuts more edges to nodes already placed. Local search starts from a random split and moves any node whose move cuts more edges, until none does. Both always cut at least half of the edges, and the lab shows how close to the best they get.</p>
          <table className="text-sm"><tbody>
            <Row k="Best cut" v={String(S.best)} />
            <Row k="Guaranteed minimum for either method" v={f(S.m / 2, 1)} note="half the edges" />
            <Row k="Greedy, average and worst of 400" v={`${f(S.heur.greedy, 2)} and ${S.heur.greedyMin}`} note={`${f(100 * S.heur.greedy / S.best, 1)} percent of the best on average`} />
            <Row k="Local search, average and worst of 400" v={`${f(S.heur.local, 2)} and ${S.heur.localMin}`} note={`${f(100 * S.heur.local / S.best, 1)} percent of the best on average`} />
          </tbody></table>
          <p className="text-xs text-ink-soft">Both methods are far above the random baseline on these graphs. The cube, a bipartite graph with an obvious perfect cut, is a good example of a method getting stuck: local search can end with a cut of 8 of 12 edges.</p>
        </div>
      )}

      {tab === "qaoa" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">QAOA with one layer prepares an equal superposition of all splits, applies a phase proportional to the cut value with strength gamma, and mixes with a rotation by beta on every node. The lab simulates the exact state of all {g.n} qubits and reports the expected cut and the chance of measuring a best cut. Move the two angles and watch both. The best pair on a grid of 24 by 24 is listed for comparison.</p>
          <div className="flex flex-wrap gap-4 items-end text-xs">
            {slider(`gamma = ${f(gam, 2)}`, gam, 0.02, 3.1, 0.02, setGam)}
            {slider(`beta = ${f(bet, 2)}`, bet, 0.02, 1.55, 0.02, setBet)}
          </div>
          <table className="text-sm"><tbody>
            <Row k="Expected cut at these angles" v={f(r.expected, 3)} note={`${f(100 * r.expected / S.best, 1)} percent of the best`} />
            <Row k="Chance a measurement gives a best cut" v={`${f(100 * r.probOpt, 1)} percent`} note={`uniform guessing gives ${f(100 * S.count / (1 << g.n), 1)} percent`} />
            <Row k="Best expected cut on the grid" v={f(S.q.expected, 3)} note={`gamma ${f(S.q.gamma, 2)}, beta ${f(S.q.beta, 2)}, ratio ${f(S.q.ratio, 3)}`} />
            <Row k="Chance of a best cut at the grid optimum" v={`${f(100 * S.q.probOpt, 1)} percent`} />
          </tbody></table>
          <div className="text-xs text-ink-soft">Probability of each cut value at these angles:</div>
          <div className="flex gap-3 flex-wrap text-xs font-mono">{dist.map((p, v) => <span key={v}>{v}: {f(100 * p, 1)}%</span>)}</div>
        </div>
      )}

      {tab === "samples" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">A solver can run many times and keep the best result. Here that means drawing k splits and keeping the largest cut. The lab computes the exact expected best of k draws for two sources: uniformly random splits, and measurements of the one-layer QAOA state at its best grid angles. The comparison is about samples only. It does not count the cost of preparing the state.</p>
          <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Samples k = ${k}`, k, 1, 30, 1, setK)}</div>
          <table className="text-sm"><tbody>
            <Row k="Best cut" v={String(S.best)} />
            <Row k="Expected best of k, random splits" v={f(bk.u, 3)} />
            <Row k="Expected best of k, QAOA samples" v={f(bk.q, 3)} />
            <Row k="Difference" v={f(bk.q - bk.u, 3)} note="positive means QAOA samples are better per draw" />
          </tbody></table>
          <p className="text-xs text-ink-soft">On these small graphs both sources reach the best cut with enough draws, since there are at most 1,024 splits. A fair test would compare against a good classical method with equal total effort on much larger graphs.</p>
        </div>
      )}
    </div>
  );
}
