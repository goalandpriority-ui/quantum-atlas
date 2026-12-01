import type { ReactNode } from "react";
import {
  BASES, baseState, depolarise, concurrence, formationEntropy, maxChsh, reduced, purity1, corr, joint,
  classicalGame, TRIS, tangleOneVsRest, reducedPair,
} from "@/lib/quantum/entangle";

const rad = (d: number) => (d * Math.PI) / 180;
const f = (x: number, d = 3) => (Math.abs(x) < 5e-4 ? (0).toFixed(d) : x.toFixed(d));

function Wrap({ cap, children }: { cap: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm min-w-[520px]">
        <caption className="text-left text-xs text-ink-soft pb-2">{cap}</caption>
        {children}
      </table>
    </div>
  );
}
const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-ink-muted";

export function StatesTable() {
  return (
    <Wrap cap="Computed by the Entanglement Lab’s engine. The partly entangled row uses α = 30°.">
      <thead><tr><th className={th}>State</th><th className={th}>Concurrence</th><th className={th}>Ebits</th><th className={th}>Largest CHSH</th><th className={th}>Purity of one qubit</th></tr></thead>
      <tbody>
        {BASES.map((b) => {
          const r = baseState(b.id, rad(30));
          const C = concurrence(r);
          return (
            <tr key={b.id} className="border-t border-line">
              <td className="py-1.5 pr-3 text-ink text-xs font-sans">{b.name.split(":")[0].split("=")[0].trim()}</td>
              <td className={td}>{f(C)}</td><td className={td}>{f(formationEntropy(C))}</td><td className={td}>{f(maxChsh(r))}</td><td className={td}>{f(purity1(reduced(r, "A")))}</td>
            </tr>
          );
        })}
      </tbody>
    </Wrap>
  );
}

export function WernerTable() {
  const vs = [1, 0.9, 0.8, Math.SQRT1_2, 0.6, 0.5, 0.4, 1 / 3, 0.2, 0];
  const bell = baseState("phi+");
  return (
    <Wrap cap="A Bell pair mixed with random noise: ρ = v·Φ+ + (1 − v)·I/4. The fidelity with Φ+ is (1 + 3v)/4.">
      <thead><tr><th className={th}>Visibility v</th><th className={th}>Concurrence</th><th className={th}>Largest CHSH</th><th className={th}>Fidelity with Φ+</th><th className={th}>Verdict</th></tr></thead>
      <tbody>
        {vs.map((v) => {
          const r = depolarise(bell, v);
          const C = concurrence(r), S = maxChsh(r);
          const verdict = C === 0 ? "separable" : S > 2 + 1e-6 ? "entangled, CHSH can show it" : "entangled, CHSH cannot show it";
          return (
            <tr key={v} className="border-t border-line">
              <td className={td}>{f(v)}</td><td className={td}>{f(C)}</td><td className={td}>{f(S)}</td><td className={td}>{f((1 + 3 * v) / 4)}</td><td className="py-1.5 text-xs font-sans text-ink-muted">{verdict}</td>
            </tr>
          );
        })}
      </tbody>
    </Wrap>
  );
}

export function StrategiesTable() {
  const rows = classicalGame();
  return (
    <Wrap cap="All 16 fixed classical strategies. a(x) and b(y) are the bits each player answers. Bits 0 and 1 count as results +1 and −1.">
      <thead><tr><th className={th}>a(0) a(1)</th><th className={th}>b(0) b(1)</th><th className={th}>CHSH value S</th><th className={th}>Game win rate</th></tr></thead>
      <tbody>
        {rows.map((r, i) => {
          const A = r.a.map((x) => (x ? -1 : 1)), B = r.b.map((x) => (x ? -1 : 1));
          const S = A[0] * B[0] + A[0] * B[1] + A[1] * B[0] - A[1] * B[1];
          return (
            <tr key={i} className="border-t border-line">
              <td className={td}>{r.a[0]} {r.a[1]}</td><td className={td}>{r.b[0]} {r.b[1]}</td><td className={td}>{S}</td><td className={td}>{(r.win * 100).toFixed(0)}%</td>
            </tr>
          );
        })}
      </tbody>
    </Wrap>
  );
}

export function AnglesTable() {
  const bell = baseState("phi+"), mix = baseState("classical");
  const pairs: [number, number][] = [[0, 0], [45, 45], [90, 90], [0, 45], [0, 90]];
  return (
    <Wrap cap="Correlation E (+1 means the two always agree, 0 means unrelated) when Alice measures at angle a and Bob at angle b.">
      <thead><tr><th className={th}>Alice a</th><th className={th}>Bob b</th><th className={th}>Bell pair Φ+</th><th className={th}>Classical mix</th></tr></thead>
      <tbody>
        {pairs.map(([a, b]) => (
          <tr key={`${a}-${b}`} className="border-t border-line">
            <td className={td}>{a}°</td><td className={td}>{b}°</td><td className={td}>{f(corr(bell, rad(a), rad(b)))}</td><td className={td}>{f(corr(mix, rad(a), rad(b)))}</td>
          </tr>
        ))}
      </tbody>
    </Wrap>
  );
}

export function MarginalsTable() {
  const bell = baseState("phi+");
  const bobs = [0, 45, 90, 135];
  return (
    <Wrap cap="Alice measures at 0° on a Bell pair. Her chance of seeing +1, whatever Bob chooses (computed from the joint probabilities).">
      <thead><tr><th className={th}>Bob’s angle</th>{bobs.map((b) => <th key={b} className={th}>{b}°</th>)}</tr></thead>
      <tbody>
        <tr className="border-t border-line"><td className="py-1.5 pr-3 text-xs">Alice sees +1</td>{bobs.map((b) => { const j = joint(bell, 0, rad(b)); return <td key={b} className={td}>{((j[0] + j[1]) * 100).toFixed(1)}%</td>; })}</tr>
        <tr className="border-t border-line"><td className="py-1.5 pr-3 text-xs">Both see +1</td>{bobs.map((b) => { const j = joint(bell, 0, rad(b)); return <td key={b} className={td}>{(j[0] * 100).toFixed(1)}%</td>; })}</tr>
      </tbody>
    </Wrap>
  );
}

export function ThreeTable() {
  return (
    <Wrap cap="Squared concurrences C² and the 3-tangle. “After losing C” is the concurrence of the remaining pair A–B.">
      <thead><tr><th className={th}>State</th><th className={th}>C²(A vs rest)</th><th className={th}>C²(A–B)</th><th className={th}>C²(A–C)</th><th className={th}>3-tangle</th><th className={th}>A–B after losing C</th></tr></thead>
      <tbody>
        {TRIS.map((t) => {
          const one = tangleOneVsRest(t.amps, 0);
          const ab = concurrence(reducedPair(t.amps, 2)), ac = concurrence(reducedPair(t.amps, 1));
          return (
            <tr key={t.id} className="border-t border-line">
              <td className="py-1.5 pr-3 text-xs font-sans text-ink">{t.name.split(":")[0].split(" on")[0]}</td>
              <td className={td}>{f(one)}</td><td className={td}>{f(ab * ab)}</td><td className={td}>{f(ac * ac)}</td><td className={td}>{f(Math.max(0, one - ab * ab - ac * ac))}</td><td className={td}>{f(ab)}</td>
            </tr>
          );
        })}
      </tbody>
    </Wrap>
  );
}
