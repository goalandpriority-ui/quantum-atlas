import type { ReactNode } from "react";
import { NAMED, GATE_LIST, applyGate, toAngles, amplitudes, probPlus, shortest, CHALLENGES, gateById, fmtAngle, type V3 } from "@/lib/quantum/bloch";

const f = (x: number, d = 3) => (Math.abs(x) < 5e-4 ? (0).toFixed(d) : x.toFixed(d));
const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-ink-muted";
const vec = (v: V3) => `${f(v[0], 2)}, ${f(v[1], 2)}, ${f(v[2], 2)}`;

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

export function NamedTable() {
  return (
    <Wrap cap="The six named states. Coordinates are (x, y, z).">
      <thead><tr><th className={th}>State</th><th className={th}>In the basis |0⟩, |1⟩</th><th className={th}>x, y, z</th><th className={th}>θ, φ</th><th className={th}>P(0)</th></tr></thead>
      <tbody>
        {NAMED.map((s) => {
          const a = toAngles(s.v), am = amplitudes(s.v);
          return (
            <tr key={s.id} className="border-t border-line">
              <td className="py-1.5 pr-3 text-ink font-mono">{s.label}</td><td className="pr-3 text-xs text-ink-muted font-mono">{s.ket}</td>
              <td className={td}>{vec(s.v)}</td><td className={td}>{Math.round((a.theta * 180) / Math.PI)}°, {Math.round((a.phi * 180) / Math.PI)}°</td><td className={td}>{(am.p0 * 100).toFixed(0)}%</td>
            </tr>
          );
        })}
      </tbody>
    </Wrap>
  );
}

export function GatesTable() {
  return (
    <Wrap cap="Each gate as a rotation of the Bloch vector. “Image of |0⟩” is where the north pole goes.">
      <thead><tr><th className={th}>Gate</th><th className={th}>Axis</th><th className={th}>Angle</th><th className={th}>Image of |0⟩</th></tr></thead>
      <tbody>
        {GATE_LIST.filter((g) => !g.param).map((g) => (
          <tr key={g.id} className="border-t border-line">
            <td className="py-1.5 pr-3 text-ink font-mono">{g.label}</td>
            <td className={td}>{g.axis.map((x) => f(x, 2)).join(", ")}</td>
            <td className={td}>{fmtAngle(g.angle)} ({Math.round((g.angle * 180) / Math.PI)}°)</td>
            <td className={td}>{vec(applyGate([0, 0, 1], g.id))}</td>
          </tr>
        ))}
      </tbody>
    </Wrap>
  );
}

export function RyTable() {
  const degs = [0, 30, 45, 60, 90, 120, 150, 180];
  return (
    <Wrap cap="Ry(θ) applied to |0⟩. The chance of reading 1 is sin²(θ/2).">
      <thead><tr><th className={th}>θ</th><th className={th}>x, y, z</th><th className={th}>P(1)</th></tr></thead>
      <tbody>
        {degs.map((d) => {
          const v = applyGate([0, 0, 1], "RY", (d * Math.PI) / 180);
          return <tr key={d} className="border-t border-line"><td className={td}>{d}°</td><td className={td}>{vec(v)}</td><td className={td}>{(((1 - v[2]) / 2) * 100).toFixed(1)}%</td></tr>;
        })}
      </tbody>
    </Wrap>
  );
}

export function BasisTable() {
  const T_PLUS = applyGate(applyGate([0, 0, 1], "H"), "T");
  const rows: { n: string; v: V3 }[] = [
    { n: "|0⟩", v: [0, 0, 1] }, { n: "|+⟩", v: [1, 0, 0] }, { n: "|+i⟩", v: [0, 1, 0] }, { n: "T|+⟩", v: T_PLUS }, { n: "Ry(60°)|0⟩", v: applyGate([0, 0, 1], "RY", Math.PI / 3) },
  ];
  return (
    <Wrap cap="Chance of the first outcome (0, +, +i) when measuring in each basis.">
      <thead><tr><th className={th}>State</th><th className={th}>Z basis: 0</th><th className={th}>X basis: +</th><th className={th}>Y basis: +i</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.n} className="border-t border-line"><td className="py-1.5 pr-3 text-ink font-mono">{r.n}</td><td className={td}>{(probPlus(r.v, "Z") * 100).toFixed(1)}%</td><td className={td}>{(probPlus(r.v, "X") * 100).toFixed(1)}%</td><td className={td}>{(probPlus(r.v, "Y") * 100).toFixed(1)}%</td></tr>
        ))}
      </tbody>
    </Wrap>
  );
}

export function OrderTable() {
  const pairs: { a: string; b: string; ang?: number }[] = [
    { a: "H", b: "T" }, { a: "H", b: "S" }, { a: "S", b: "T" }, { a: "X", b: "Z" }, { a: "RX", b: "RZ", ang: Math.PI / 2 }, { a: "H", b: "X" },
  ];
  return (
    <Wrap cap="Two gates applied to |0⟩ in both orders. “A then B” means A acts first.">
      <thead><tr><th className={th}>A, B</th><th className={th}>A then B</th><th className={th}>B then A</th><th className={th}>Same?</th></tr></thead>
      <tbody>
        {pairs.map((p) => {
          const ab = applyGate(applyGate([0, 0, 1], p.a, p.ang ?? 0), p.b, p.ang ?? 0);
          const ba = applyGate(applyGate([0, 0, 1], p.b, p.ang ?? 0), p.a, p.ang ?? 0);
          const same = Math.hypot(ab[0] - ba[0], ab[1] - ba[1], ab[2] - ba[2]) < 1e-6;
          return (
            <tr key={p.a + p.b} className="border-t border-line">
              <td className="py-1.5 pr-3 text-ink font-mono">{gateById(p.a).label}{p.ang ? "(π/2)" : ""}, {gateById(p.b).label}{p.ang ? "(π/2)" : ""}</td>
              <td className={td}>{vec(ab)}</td><td className={td}>{vec(ba)}</td><td className="font-sans text-xs text-ink-muted">{same ? "yes" : "no"}</td>
            </tr>
          );
        })}
      </tbody>
    </Wrap>
  );
}

export function PuzzlesTable() {
  return (
    <Wrap cap="Shortest sequences from |0⟩ using H, S, S†, T, T†, X, Y, Z (found by breadth-first search). One shortest solution is shown; others of the same length may exist.">
      <thead><tr><th className={th}>Target</th><th className={th}>Shortest</th><th className={th}>Gates</th><th className={th}>T gates</th></tr></thead>
      <tbody>
        {CHALLENGES.map((c) => {
          const p = shortest([0, 0, 1], c.target, 8);
          return (
            <tr key={c.id} className="border-t border-line">
              <td className="py-1.5 pr-3 text-xs font-sans text-ink">{c.title}</td>
              <td className={td}>{p ? p.map((g) => gateById(g).label).join(" → ") : "none"}</td>
              <td className={td}>{p ? p.length : "?"}</td>
              <td className={td}>{p ? p.filter((g) => g === "T" || g === "TDG").length : "?"}</td>
            </tr>
          );
        })}
      </tbody>
    </Wrap>
  );
}
