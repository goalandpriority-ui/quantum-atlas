import { buildFunction, classify, djRun, bvRun, simonRun, classicalFooled, djClassicalWorst, expectedSimonSamples, bits, parity, type FnKind } from "../lib/quantum/oracle";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

export function DJTable() {
  const n = 3;
  const rows: { label: string; kind: FnKind; opts?: { mask?: number; seed?: number } }[] = [
    { label: "Constant 0", kind: "const0" },
    { label: "Constant 1", kind: "const1" },
    { label: "Balanced: first bit", kind: "msb" },
    { label: "Balanced: parity of all bits", kind: "parity" },
    { label: "Balanced: random half (seed 7)", kind: "random", opts: { seed: 7 } },
  ];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Three input bits. Computed by the lab’s simulator.</caption>
        <thead><tr><th className={th}>Function f</th><th className={th}>f(000) … f(111)</th><th className={th}>Class</th><th className={th}>Chance of 000</th></tr></thead>
        <tbody>
          {rows.map((r) => {
            const f = buildFunction(n, r.kind, r.opts);
            return <tr key={r.label}><td className={td}>{r.label}</td><td className={`${td} font-mono`}>{f.join(" ")}</td><td className={td}>{classify(f)}</td><td className={`${td} font-mono`}>{pct(djRun(n, f).pZero, 1)}</td></tr>;
          })}
        </tbody>
      </table>
    </div>
  );
}

export function FooledTable() {
  const ks = [1, 2, 3, 4, 5, 8, 9];
  const ns = [3, 4, 5, 6];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Chance that k distinct classical queries to a balanced function all return the same bit. Exact product formula.</caption>
        <thead><tr><th className={th}>k</th>{ns.map((n) => <th key={n} className={th}>n = {n}</th>)}</tr></thead>
        <tbody>
          {ks.map((k) => <tr key={k}><td className={td}>{k}</td>{ns.map((n) => <td key={n} className={`${td} font-mono`}>{k > 2 ** (n - 1) ? "0 (certain)" : pct(classicalFooled(n, k), 3)}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export function BVTable() {
  const n = 4;
  const secrets = [0b0000, 0b0001, 0b1010, 0b1111];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Four input bits. One quantum query returns s with certainty, for either offset b.</caption>
        <thead><tr><th className={th}>Secret s</th><th className={th}>Chance of reading s (b = 0)</th><th className={th}>Chance of reading s (b = 1)</th></tr></thead>
        <tbody>{secrets.map((s) => <tr key={s}><td className={`${td} font-mono`}>{bits(s, n)}</td><td className={`${td} font-mono`}>{pct(bvRun(n, s, 0).probs[s], 2)}</td><td className={`${td} font-mono`}>{pct(bvRun(n, s, 1).probs[s], 2)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function SimonTable() {
  const n = 3, s = 0b101;
  const run = simonRun(n, s, 4);
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className={wrap}>
        <table className="w-full text-xs">
          <caption className="text-left text-xs text-ink-soft p-2">A hidden two-to-one function with s = 101 (seed 4).</caption>
          <thead><tr><th className={th}>x</th><th className={th}>f(x)</th><th className={th}>x ⊕ s</th></tr></thead>
          <tbody>{run.g.map((v, x) => <tr key={x}><td className={`${td} font-mono`}>{bits(x, n)}</td><td className={`${td} font-mono`}>{bits(v, n)}</td><td className={`${td} font-mono`}>{bits(x ^ s, n)}</td></tr>)}</tbody>
        </table>
      </div>
      <div className={wrap}>
        <table className="w-full text-xs">
          <caption className="text-left text-xs text-ink-soft p-2">Possible readings y: chance and the check y·s mod 2.</caption>
          <thead><tr><th className={th}>y</th><th className={th}>y·s mod 2</th><th className={th}>Chance</th></tr></thead>
          <tbody>{run.dist.map((p, y) => <tr key={y}><td className={`${td} font-mono`}>{bits(y, n)}</td><td className={`${td} font-mono`}>{parity(y & s)}</td><td className={`${td} font-mono`}>{pct(p, 1)}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

export function ScalingTable() {
  const ns = [4, 8, 16, 24, 32];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Oracle calls needed. Simon’s classical column is an order of growth, not an exact count.</caption>
        <thead><tr><th className={th}>n</th><th className={th}>DJ classical (guaranteed)</th><th className={th}>BV classical (b = 0)</th><th className={th}>Simon classical (about 2^(n/2))</th><th className={th}>Simon quantum (expected runs)</th></tr></thead>
        <tbody>{ns.map((n) => <tr key={n}><td className={td}>{n}</td><td className={`${td} font-mono`}>{djClassicalWorst(n).toLocaleString()}</td><td className={`${td} font-mono`}>{n}</td><td className={`${td} font-mono`}>{Math.round(2 ** (n / 2)).toLocaleString()}</td><td className={`${td} font-mono`}>{expectedSimonSamples(n).toFixed(2)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
