"use client";

import { useMemo, useState } from "react";
import {
  BASES, BaseId, baseState, depolarise, dephaseA, corr, margA, margB, runRounds, chsh, maxChsh, bestAngles,
  concurrence, formationEntropy, purity, reduced, purity1, gameWin, classicalChshMax, OPTIMAL, joint,
  TRIS, tangleOneVsRest, pairConcurrences, reducedPair, measureOne, Rho,
} from "../lib/quantum/entangle";
import { mulberry32 } from "../lib/quantum/sim";

type Tab = "measure" | "bell" | "game" | "measures" | "three";
type Noise = "none" | "depolarising" | "dephasing";

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => Math.round(((r * 180) / Math.PI) * 10) / 10;
const f3 = (x: number) => (Math.abs(x) < 5e-4 ? "0.000" : x.toFixed(3));
const pc = (x: number) => `${(x * 100).toFixed(1)}%`;

function Slider({ label, value, onChange, min = -180, max = 180, step = 5, unit = "°" }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; unit?: string }) {
  return (
    <label className="flex flex-col gap-1 text-xs text-ink-muted">
      <span>{label}: <span className="font-mono text-ink">{value}{unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
    </label>
  );
}

export default function EntangleLab() {
  const [tab, setTab] = useState<Tab>("measure");
  const [base, setBase] = useState<BaseId>("phi+");
  const [alpha, setAlpha] = useState<number>(30);
  const [noise, setNoise] = useState<Noise>("none");
  const [level, setLevel] = useState<number>(1);
  const [seed, setSeed] = useState<number>(3);
  const [rounds, setRounds] = useState<number>(1000);
  // measure tab
  const [aDeg, setADeg] = useState<number>(0);
  const [bDeg, setBDeg] = useState<number>(0);
  // bell tab
  const [bell, setBell] = useState<{ a: number; a2: number; b: number; b2: number }>({ a: 0, a2: 90, b: 45, b2: -45 });
  // game tab
  const [gameKind, setGameKind] = useState<"c0" | "custom" | "q">("q");
  const [custom, setCustom] = useState<[number, number, number, number]>([0, 0, 0, 0]);
  const [gameRounds, setGameRounds] = useState<number>(1000);
  const [gameSeed, setGameSeed] = useState<number>(1);
  // three qubits
  const [tri, setTri] = useState<string>("ghz");
  const [mq, setMq] = useState<0 | 1 | 2>(0);
  const [mb, setMb] = useState<"Z" | "X">("Z");

  const rho: Rho = useMemo(() => {
    let r = baseState(base, rad(alpha));
    if (noise === "depolarising") r = depolarise(r, level);
    if (noise === "dephasing") r = dephaseA(r, level);
    return r;
  }, [base, alpha, noise, level]);

  const C = useMemo(() => concurrence(rho), [rho]);
  const Smax = useMemo(() => maxChsh(rho), [rho]);
  const best = useMemo(() => bestAngles(rho), [rho]);
  const clsMax = useMemo(() => classicalChshMax(), []);

  const sel = TRIS.find((t) => t.id === tri) ?? TRIS[0];

  const tabs: [Tab, string][] = [["measure", "Measure the pair"], ["bell", "Bell test (CHSH)"], ["game", "CHSH game"], ["measures", "How entangled?"], ["three", "Three qubits"]];

  // ---- measure tab ----
  const mres = useMemo(() => runRounds(rho, rad(aDeg), rad(bDeg), rounds, seed), [rho, aDeg, bDeg, rounds, seed]);
  const mix = useMemo(() => baseState("classical"), []);
  const total = mres.counts.reduce((x, y) => x + y, 0);
  const pPlusA = (mres.counts[0] + mres.counts[1]) / total;
  const pPlusB = (mres.counts[0] + mres.counts[2]) / total;
  const Emeas = (mres.counts[0] + mres.counts[3] - mres.counts[1] - mres.counts[2]) / total;

  // ---- bell tab ----
  const A = rad(bell.a), A2 = rad(bell.a2), B = rad(bell.b), B2 = rad(bell.b2);
  const Es = [corr(rho, A, B), corr(rho, A, B2), corr(rho, A2, B), corr(rho, A2, B2)];
  const S = Es[0] + Es[1] + Es[2] - Es[3];
  const sample = useMemo(() => {
    const sets: [number, number][] = [[A, B], [A, B2], [A2, B], [A2, B2]];
    const per = Math.max(50, Math.floor(rounds / 4));
    const est = sets.map(([x, y], i) => { const r = runRounds(rho, x, y, per, seed * 7 + i); const c = r.counts; return (c[0] + c[3] - c[1] - c[2]) / per; });
    const Sx = est[0] + est[1] + est[2] - est[3];
    const sd = Math.sqrt(est.reduce((s, e) => s + (1 - e * e) / per, 0));
    return { Sx, sd, per };
  }, [rho, A, A2, B, B2, rounds, seed]);

  // ---- game tab ----
  const gameRes = useMemo(() => {
    const rnd = mulberry32(gameSeed * 101 + 7);
    let wins = 0;
    const q = { a: [best.a, best.a2] as [number, number], b: [best.b, best.b2] as [number, number] };
    for (let i = 0; i < gameRounds; i++) {
      const x = rnd() < 0.5 ? 0 : 1, y = rnd() < 0.5 ? 0 : 1;
      let a: number, b: number;
      if (gameKind === "q") {
        const p = joint(rho, q.a[x], q.b[y]);
        const u = rnd();
        const k = u < p[0] ? 0 : u < p[0] + p[1] ? 1 : u < p[0] + p[1] + p[2] ? 2 : 3;
        // outcome +1 -> bit 0, outcome -1 -> bit 1
        a = k === 0 || k === 1 ? 0 : 1; b = k === 0 || k === 2 ? 0 : 1;
      } else if (gameKind === "c0") { a = 0; b = 0; }
      else { a = custom[x]; b = custom[2 + y]; }
      if (((a ^ b) & 1) === (x & y)) wins++;
    }
    return wins / gameRounds;
  }, [gameKind, custom, gameRounds, gameSeed, rho, best]);
  const qExpected = gameWin(rho, { a: [best.a, best.a2], b: [best.b, best.b2] });

  // ---- measures tab: curves ----
  const curve = useMemo(() => {
    const pts: { v: number; c: number; s: number }[] = [];
    for (let i = 0; i <= 40; i++) {
      const v = i / 40;
      let r = baseState(base, rad(alpha));
      if (noise === "dephasing") r = dephaseA(r, v); else r = depolarise(r, v);
      pts.push({ v, c: concurrence(r), s: maxChsh(r) });
    }
    return pts;
  }, [base, alpha, noise]);

  const rA = reduced(rho, "A"), rB = reduced(rho, "B");
  const verdict = C === 0 ? "No entanglement: this state is separable, so its correlations can be produced by classical means." : Smax > 2 + 1e-9 ? "Entangled, and a Bell test can show it: some measurement settings give CHSH above 2." : "Entangled, but no CHSH test can reveal it: the largest possible CHSH value is 2 or less.";

  // ---- three-qubit data ----
  const triData = useMemo(() => {
    const one = [0, 1, 2].map((q) => tangleOneVsRest(sel.amps, q as 0 | 1 | 2));
    const pairs = [{ n: "A–B", C: concurrence(reducedPair(sel.amps, 2)) }, { n: "A–C", C: concurrence(reducedPair(sel.amps, 1)) }, { n: "B–C", C: concurrence(reducedPair(sel.amps, 0)) }];
    const tau = Math.max(0, one[0] - pairs[0].C ** 2 - pairs[1].C ** 2);
    return { one, pairs, tau };
  }, [sel]);
  const measured = useMemo(() => measureOne(sel.amps, mq, mb), [sel, mq, mb]);

  return (
    <div className="space-y-5">
      {/* state chooser */}
      <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 text-xs text-ink-muted">Two-qubit state
            <select value={base} onChange={(e) => setBase(e.target.value as BaseId)} className="rounded-md border border-line bg-surface px-2 py-1.5 text-sm text-ink">
              {BASES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
            <span className="text-ink-soft">{BASES.find((b) => b.id === base)?.note}</span>
          </label>
          <div className="space-y-2">
            {base === "partial" && <Slider label="α (degrees)" value={alpha} min={0} max={90} step={1} onChange={setAlpha} />}
            <label className="flex flex-col gap-1 text-xs text-ink-muted">Noise
              <select value={noise} onChange={(e) => setNoise(e.target.value as Noise)} className="rounded-md border border-line bg-surface px-2 py-1.5 text-sm text-ink">
                <option value="none">None (ideal)</option>
                <option value="depolarising">Depolarising: mixes in random noise</option>
                <option value="dephasing">Dephasing of qubit A: loses phase only</option>
              </select>
            </label>
            {noise !== "none" && <Slider label={noise === "depolarising" ? "Visibility v (1 = no noise)" : "Coherence γ (1 = no noise)"} value={level} min={0} max={1} step={0.01} unit="" onChange={setLevel} />}
          </div>
        </div>
        <div className="grid sm:grid-cols-4 gap-3 text-sm">
          <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Concurrence (0 to 1)</p><p className="font-mono text-lg text-ink">{f3(C)}</p></div>
          <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Entanglement (ebits)</p><p className="font-mono text-lg text-ink">{f3(formationEntropy(C))}</p></div>
          <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Largest possible CHSH</p><p className="font-mono text-lg text-ink">{Smax.toFixed(3)}</p></div>
          <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Classical limit</p><p className="font-mono text-lg text-ink">{clsMax.toFixed(0)}</p></div>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-5">
        <div role="tablist" className="flex flex-wrap gap-2 mb-4">
          {tabs.map(([t, l]) => (
            <button key={t} role="tab" aria-selected={tab === t} type="button" onClick={() => setTab(t)}
              className={`rounded-full border px-3 py-1 text-xs ${tab === t ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{l}</button>
          ))}
        </div>

        {tab === "measure" && (
          <div className="space-y-4">
            <p className="text-sm text-ink-muted">Alice measures qubit A and Bob measures qubit B. Each picks an angle: 0° means they measure in the standard 0/1 basis, 90° means the other basis (plus/minus). Results are +1 or −1.</p>
            <div className="grid sm:grid-cols-3 gap-4 items-end">
              <Slider label="Alice’s angle" value={aDeg} onChange={setADeg} />
              <Slider label="Bob’s angle" value={bDeg} onChange={setBDeg} />
              <div className="flex gap-2 text-xs">
                <label className="flex flex-col gap-1 text-ink-muted">Rounds
                  <select value={rounds} onChange={(e) => setRounds(Number(e.target.value))} className="rounded-md border border-line bg-surface px-2 py-1">{[100, 1000, 10000].map((v) => <option key={v} value={v}>{v}</option>)}</select>
                </label>
                <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-md border border-line px-3 py-1 self-end">Run again</button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {[["Same direction", 0, 0], ["Both plus/minus", 90, 90], ["45° apart", 0, 45], ["Perpendicular", 0, 90]].map(([n, a, b]) => (
                <button key={n as string} type="button" onClick={() => { setADeg(a as number); setBDeg(b as number); }} className="rounded-full border border-line px-3 py-1 text-ink-muted hover:border-quantum">{n}</button>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="text-sm font-mono min-w-[320px]">
                <thead><tr className="text-xs text-ink-soft text-left"><th className="pr-4 py-1"> </th><th className="pr-4">Bob +1</th><th>Bob −1</th></tr></thead>
                <tbody>
                  <tr className="border-t border-line"><td className="pr-4 py-1.5 text-ink-soft">Alice +1</td><td className="pr-4 text-ink">{mres.counts[0]} ({pc(mres.counts[0] / total)})</td><td className="text-ink">{mres.counts[1]} ({pc(mres.counts[1] / total)})</td></tr>
                  <tr className="border-t border-line"><td className="pr-4 py-1.5 text-ink-soft">Alice −1</td><td className="pr-4 text-ink">{mres.counts[2]} ({pc(mres.counts[2] / total)})</td><td className="text-ink">{mres.counts[3]} ({pc(mres.counts[3] / total)})</td></tr>
                </tbody>
              </table>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Alice alone sees +1</p><p className="font-mono text-ink">{pc(pPlusA)}</p><p className="text-xs text-ink-soft">theory {pc((1 + margA(rho, rad(aDeg))) / 2)}</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Bob alone sees +1</p><p className="font-mono text-ink">{pc(pPlusB)}</p><p className="text-xs text-ink-soft">theory {pc((1 + margB(rho, rad(bDeg))) / 2)}</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Correlation E (+1 = always agree)</p><p className="font-mono text-ink">{Emeas.toFixed(3)}</p><p className="text-xs text-ink-soft">theory {corr(rho, rad(aDeg), rad(bDeg)).toFixed(3)}</p></div>
            </div>
            <p className="text-xs text-ink-muted rounded-lg bg-quantum-50 border border-quantum px-3 py-2">
              Look at Alice’s and Bob’s own columns: for a maximally entangled pair each sees a fair coin at any angle. The pattern appears only when they compare lists. For contrast, the classical mix ½|00⟩⟨00| + ½|11⟩⟨11| gives E = {corr(mix, rad(aDeg), rad(bDeg)).toFixed(3)} at these angles, while this state gives {corr(rho, rad(aDeg), rad(bDeg)).toFixed(3)}. Try “Both plus/minus”.
            </p>
          </div>
        )}

        {tab === "bell" && (
          <div className="space-y-4">
            <p className="text-sm text-ink-muted">Alice chooses between two settings (a, a′) and Bob between (b, b′). The CHSH number is S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′). Any theory where results are fixed in advance by hidden local information gives |S| ≤ 2. Quantum mechanics allows up to 2√2 ≈ 2.828.</p>
            <div className="grid sm:grid-cols-4 gap-3">
              <Slider label="a" value={bell.a} onChange={(v) => setBell({ ...bell, a: v })} />
              <Slider label="a′" value={bell.a2} onChange={(v) => setBell({ ...bell, a2: v })} />
              <Slider label="b" value={bell.b} onChange={(v) => setBell({ ...bell, b: v })} />
              <Slider label="b′" value={bell.b2} onChange={(v) => setBell({ ...bell, b2: v })} />
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <button type="button" onClick={() => setBell({ a: deg(best.a), a2: deg(best.a2), b: deg(best.b), b2: deg(best.b2) })} className="rounded-full border border-quantum px-3 py-1 text-quantum">Best settings for this state</button>
              <button type="button" onClick={() => setBell({ a: deg(OPTIMAL.a), a2: deg(OPTIMAL.a2), b: deg(OPTIMAL.b), b2: deg(OPTIMAL.b2) })} className="rounded-full border border-line px-3 py-1 text-ink-muted">Textbook settings (0°, 90°, 45°, −45°)</button>
              <button type="button" onClick={() => setBell({ a: 0, a2: 0, b: 0, b2: 0 })} className="rounded-full border border-line px-3 py-1 text-ink-muted">All the same</button>
            </div>
            <table className="text-sm font-mono">
              <tbody>
                {[["E(a,b)", Es[0]], ["E(a,b′)", Es[1]], ["E(a′,b)", Es[2]], ["E(a′,b′)", Es[3]]].map(([n, v]) => (
                  <tr key={n as string} className="border-t border-line"><td className="pr-6 py-1 text-ink-soft">{n}</td><td className="text-ink">{(v as number).toFixed(3)}</td></tr>
                ))}
              </tbody>
            </table>
            <ScaleBar S={S} max={Smax} />
            <p className="text-sm text-ink">S = {S.toFixed(3)}. {S > 2 + 1e-9 ? "This beats the classical limit of 2, so no local hidden-variable model can reproduce these statistics." : S < -2 - 1e-9 ? "The magnitude exceeds 2, which is also a violation (flip one setting to make S positive)." : "This is within the classical limit of 2, so these results alone do not rule out hidden variables."}</p>
            <p className="text-xs text-ink-muted">Sampling {sample.per * 4} rounds in total gives S ≈ {sample.Sx.toFixed(2)} ± {sample.sd.toFixed(2)}. Real experiments always report an uncertainty like this. For this state the largest value any settings can reach is {Smax.toFixed(3)}.</p>
            <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-md border border-line px-3 py-1 text-xs">Sample again</button>
          </div>
        )}

        {tab === "game" && (
          <div className="space-y-4">
            <p className="text-sm text-ink-muted">The CHSH game: a referee sends a random bit x to Alice and y to Bob. They cannot talk. Alice answers a, Bob answers b. They win if a ⊕ b = x AND y. In other words they must give the same answer unless both received 1, in which case they must differ.</p>
            <div className="flex flex-wrap gap-2 text-xs">
              {([["c0", "Classical: always answer 0"], ["custom", "Classical: my own fixed table"], ["q", "Quantum: share the state above, use the best angles"]] as const).map(([k, l]) => (
                <button key={k} type="button" onClick={() => setGameKind(k)} className={`rounded-full border px-3 py-1 ${gameKind === k ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{l}</button>
              ))}
            </div>
            {gameKind === "custom" && (
              <div className="flex flex-wrap gap-3 text-xs text-ink-muted">
                {["Alice if x=0", "Alice if x=1", "Bob if y=0", "Bob if y=1"].map((l, i) => (
                  <button key={l} type="button" onClick={() => { const c = [...custom] as [number, number, number, number]; c[i] = c[i] ? 0 : 1; setCustom(c); }} className="rounded-md border border-line px-2 py-1">{l}: <span className="font-mono text-ink">{custom[i]}</span></button>
                ))}
              </div>
            )}
            <div className="flex gap-2 text-xs items-end">
              <label className="flex flex-col gap-1 text-ink-muted">Rounds
                <select value={gameRounds} onChange={(e) => setGameRounds(Number(e.target.value))} className="rounded-md border border-line bg-surface px-2 py-1">{[100, 1000, 10000].map((v) => <option key={v} value={v}>{v}</option>)}</select>
              </label>
              <button type="button" onClick={() => setGameSeed((s) => s + 1)} className="rounded-md border border-line px-3 py-1">Play again</button>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Win rate this run</p><p className="font-mono text-lg text-ink">{pc(gameRes)}</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Best any classical strategy</p><p className="font-mono text-lg text-ink">75.0%</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">This state, best angles</p><p className="font-mono text-lg text-ink">{pc(qExpected)}</p></div>
            </div>
            <p className="text-xs text-ink-muted">With a perfect Bell pair the quantum win rate is cos²(π/8) ≈ 85.4%. Statistical noise in a single run is a percent or two at 1,000 rounds. With too little entanglement the quantum strategy falls back to 75% or below.</p>
          </div>
        )}

        {tab === "measures" && (
          <div className="space-y-4">
            <p className="text-sm text-ink">{verdict}</p>
            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Purity of the whole state</p><p className="font-mono text-ink">{purity(rho).toFixed(3)}</p><p className="text-xs text-ink-soft">1 = pure, 0.25 = completely random</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Purity of qubit A on its own</p><p className="font-mono text-ink">{purity1(rA).toFixed(3)}</p><p className="text-xs text-ink-soft">0.5 = looks completely random</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Purity of qubit B on its own</p><p className="font-mono text-ink">{purity1(rB).toFixed(3)}</p></div>
            </div>
            <p className="text-xs text-ink-muted">A pure state whose single qubits look random is the signature of entanglement: the whole is perfectly known, the parts are not.</p>
            <Curve data={curve} noise={noise === "dephasing" ? "dephasing" : "depolarising"} current={noise === "none" ? 1 : level} />
            <p className="text-xs text-ink-muted">{noise === "dephasing"
              ? "Dephasing of one qubit shrinks entanglement in step with the coherence γ, but the CHSH ceiling stays above 2 for any γ above 0 (for a Bell state), so the Bell test keeps working even when the entanglement is small."
              : "With depolarising noise on a Bell state, entanglement survives until v = 1/3, but CHSH can only exceed 2 once v is above 1/√2 ≈ 0.707. Between those values the state is entangled but cannot violate CHSH."}</p>
            <p className="text-xs text-ink-soft">If coherence decays as e^(−t/T) then v = 1/√2 is reached at t = 0.35 T and v = 1/3 at t = 1.10 T (a simple model, not a measurement of any real device).</p>
          </div>
        )}

        {tab === "three" && (
          <div className="space-y-4">
            <label className="flex flex-col gap-1 text-xs text-ink-muted max-w-md">Three-qubit state
              <select value={tri} onChange={(e) => setTri(e.target.value)} className="rounded-md border border-line bg-surface px-2 py-1.5 text-sm text-ink">{TRIS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
            </label>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-line p-4">
                <p className="text-sm font-semibold text-ink mb-2">Each qubit against the other two</p>
                <table className="text-sm font-mono"><tbody>
                  {["A", "B", "C"].map((n, i) => <tr key={n} className="border-t border-line"><td className="pr-6 py-1 text-ink-soft">{n} vs rest (0 to 1)</td><td className="text-ink">{f3(triData.one[i])}</td></tr>)}
                </tbody></table>
              </div>
              <div className="rounded-xl border border-line p-4">
                <p className="text-sm font-semibold text-ink mb-2">Pairs, after the third qubit is thrown away</p>
                <table className="text-sm font-mono"><tbody>
                  {triData.pairs.map((p) => <tr key={p.n} className="border-t border-line"><td className="pr-6 py-1 text-ink-soft">{p.n} concurrence</td><td className="text-ink">{f3(p.C)}</td></tr>)}
                </tbody></table>
              </div>
            </div>
            <p className="text-xs text-ink-muted">Residual three-way entanglement (3-tangle, from the Coffman–Kundu–Wootters formula): <span className="font-mono text-ink">{f3(triData.tau)}</span>. GHZ keeps all of it in the three-way link and has no pair entanglement; W has none in the three-way sense and keeps entanglement in every pair. One qubit cannot be fully entangled with both others at once. That limit is called monogamy.</p>
            <div className="rounded-xl border border-line p-4 space-y-3">
              <p className="text-sm font-semibold text-ink">Measure one qubit, see what is left</p>
              <div className="flex flex-wrap gap-2 text-xs">
                {([0, 1, 2] as const).map((q) => <button key={q} type="button" onClick={() => setMq(q)} className={`rounded-full border px-3 py-1 ${mq === q ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>Qubit {"ABC"[q]}</button>)}
                {(["Z", "X"] as const).map((b) => <button key={b} type="button" onClick={() => setMb(b)} className={`rounded-full border px-3 py-1 ${mb === b ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{b === "Z" ? "0/1 basis" : "plus/minus basis"}</button>)}
              </div>
              <table className="text-sm font-mono"><thead><tr className="text-xs text-ink-soft text-left"><th className="pr-6">Outcome</th><th className="pr-6">Probability</th><th>Entanglement left in the other two</th></tr></thead><tbody>
                {measured.map((m) => <tr key={m.outcome} className="border-t border-line"><td className="pr-6 py-1 text-ink-soft">{m.outcome === 0 ? (mb === "Z" ? "0" : "+") : (mb === "Z" ? "1" : "−")}</td><td className="pr-6 text-ink">{pc(m.p)}</td><td className="text-ink">{m.p === 0 ? "n/a" : f3(m.C)}</td></tr>)}
              </tbody></table>
              <p className="text-xs text-ink-muted">Try GHZ: measuring in the 0/1 basis destroys all the entanglement, while measuring in the plus/minus basis leaves a perfect Bell pair. Then try W: a 0/1 measurement leaves a Bell pair two-thirds of the time, and nothing otherwise.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ScaleBar({ S, max }: { S: number; max: number }) {
  const W = 560, scale = (v: number) => 10 + (Math.max(0, Math.min(4, v)) / 4) * (W - 20);
  return (
    <svg viewBox={`0 0 ${W} 62`} className="w-full h-auto" role="img" aria-label="CHSH value against the classical and quantum limits">
      <rect x={10} y={22} width={W - 20} height={14} rx={7} className="fill-current text-line" opacity={0.5} />
      <rect x={10} y={22} width={scale(2) - 10} height={14} rx={7} className="fill-current text-ink-soft" opacity={0.5} />
      <rect x={scale(2)} y={22} width={scale(2 * Math.SQRT2) - scale(2)} height={14} className="fill-current text-quantum" opacity={0.35} />
      {[[2, "2 classical limit"], [2 * Math.SQRT2, "2.83 quantum limit"], [4, "4"], [0, "0"]].map(([v, l]) => (
        <g key={String(l)}><line x1={scale(v as number)} x2={scale(v as number)} y1={16} y2={42} stroke="currentColor" className="text-ink-soft" /><text x={scale(v as number)} y={56} textAnchor="middle" fontSize={9} className="fill-current text-ink-soft">{l as string}</text></g>
      ))}
      <line x1={scale(max)} x2={scale(max)} y1={14} y2={44} stroke="currentColor" className="text-ink" strokeDasharray="3 2" />
      <text x={scale(max)} y={10} textAnchor="middle" fontSize={9} className="fill-current text-ink">max for this state {max.toFixed(2)}</text>
      <circle cx={scale(Math.abs(S))} cy={29} r={6} className="fill-current text-ink" />
    </svg>
  );
}

function Curve({ data, noise, current }: { data: { v: number; c: number; s: number }[]; noise: string; current: number }) {
  const W = 560, H = 200, L = 36, B = 28, T = 10;
  const x = (v: number) => L + v * (W - L - 12);
  const y = (p: number) => T + (1 - p) * (H - T - B);
  const pathC = data.map((d, i) => `${i ? "L" : "M"}${x(d.v).toFixed(1)},${y(d.c).toFixed(1)}`).join(" ");
  const pathS = data.map((d, i) => `${i ? "L" : "M"}${x(d.v).toFixed(1)},${y(Math.min(1, d.s / (2 * Math.SQRT2))).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Entanglement and CHSH ceiling against noise level">
      {[0, 0.5, 1].map((g) => <g key={g}><line x1={L} x2={W - 12} y1={y(g)} y2={y(g)} stroke="currentColor" className="text-line" strokeWidth={0.7} /><text x={L - 4} y={y(g) + 3} textAnchor="end" fontSize={9} className="fill-current text-ink-soft">{g}</text></g>)}
      <line x1={L} x2={W - 12} y1={y(2 / (2 * Math.SQRT2))} y2={y(2 / (2 * Math.SQRT2))} stroke="currentColor" className="text-ink-soft" strokeDasharray="4 3" />
      <text x={W - 14} y={y(2 / (2 * Math.SQRT2)) - 3} textAnchor="end" fontSize={9} className="fill-current text-ink-soft">CHSH = 2 (classical limit)</text>
      <path d={pathC} fill="none" stroke="currentColor" className="text-quantum" strokeWidth={2} />
      <path d={pathS} fill="none" stroke="currentColor" className="text-ink" strokeWidth={2} strokeDasharray="6 3" />
      <line x1={x(current)} x2={x(current)} y1={T} y2={H - B} stroke="currentColor" className="text-ink-soft" strokeWidth={1} />
      <text x={W / 2} y={H - 4} textAnchor="middle" fontSize={10} className="fill-current text-ink-muted">{noise === "dephasing" ? "coherence γ" : "visibility v"}  (solid: concurrence · dashed: largest CHSH ÷ 2.83)</text>
    </svg>
  );
}
