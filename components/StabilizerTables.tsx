import {
  runCircuit, stabStrings, entropy, presets, randomClifford, stabilizerStateCount, cliffordGroupSize, enumerateStabilizerStates, enumerateCliffords,
  tableauBits, stateVectorBytes, gateBitOps, measureBitOpsWorst, type Gate,
} from "../lib/quantum/stabilizer";
import { mulberry32 } from "../lib/quantum/sim";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

export const ENT_N = 8;
export const ENT_SAMPLES = 400;

export function StateMapTable() {
  const states: [string, Gate[]][] = [
    ["|0⟩", []], ["|1⟩", [{ g: "X", a: 0 }]], ["|+⟩", [{ g: "H", a: 0 }]], ["|−⟩", [{ g: "H", a: 0 }, { g: "Z", a: 0 }]],
    ["|+i⟩", [{ g: "H", a: 0 }, { g: "S", a: 0 }]], ["|−i⟩", [{ g: "H", a: 0 }, { g: "Sdg", a: 0 }]],
  ];
  const gates = ["H", "S", "X", "Z"] as const;
  const stab = (g: Gate[]) => stabStrings(runCircuit(1, g, () => 0).tab)[0];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">The six single-qubit stabilizer states and what each Clifford gate does to them. Each cell is the one stabilizer generator of the new state, read from the tableau simulator. A stabilizer state stays a stabilizer state, with the stabilizer relabelled.</caption>
        <thead><tr><th className={th}>State</th><th className={th}>Stabilizer</th>{gates.map((g) => <th key={g} className={th}>After {g}</th>)}</tr></thead>
        <tbody>{states.map(([nm, g]) => <tr key={nm}><td className={td}>{nm}</td><td className={`${td} font-mono`}>{stab(g)}</td>{gates.map((x) => <td key={x} className={`${td} font-mono`}>{stab([...g, { g: x, a: 0 }])}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

let enumCache: Record<number, number> | null = null;
let cliffCache: Record<number, number> | null = null;
export function CountTable() {
  enumCache ??= { 1: enumerateStabilizerStates(1), 2: enumerateStabilizerStates(2), 3: enumerateStabilizerStates(3) };
  cliffCache ??= { 1: enumerateCliffords(1), 2: enumerateCliffords(2) };
  const ns = [1, 2, 3, 4, 5, 6];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">How many states and gates the stabilizer formalism covers. Stabilizer states: closed form 2^n ∏ (2^k + 1), and the number counted by breadth-first search from |0…0⟩ with H, S and CNOT (done here for n up to 3; n = 4 gave 36,720 in the checking guide’s run, and a search over state vectors agrees). Clifford operations modulo global phase: closed form 2^(n²+2n) ∏ (4^j − 1), counted by search for n up to 2.</caption>
        <thead><tr><th className={th}>Qubits n</th><th className={th}>Hilbert space dimension 2^n</th><th className={th}>Stabilizer states (formula)</th><th className={th}>Counted by search</th><th className={th}>Clifford operations (formula)</th><th className={th}>Counted by search</th></tr></thead>
        <tbody>{ns.map((n) => (
          <tr key={n}><td className={td}>{n}</td><td className={`${td} font-mono`}>{(2 ** n).toLocaleString()}</td><td className={`${td} font-mono`}>{stabilizerStateCount(n).toLocaleString()}</td>
            <td className={`${td} font-mono`}>{enumCache![n] !== undefined ? enumCache![n].toLocaleString() : n === 4 ? "36,720 (checking run)" : "–"}</td>
            <td className={`${td} font-mono`}>{n <= 4 ? cliffordGroupSize(n).toLocaleString() : cliffordGroupSize(n).toExponential(3)}</td>
            <td className={`${td} font-mono`}>{cliffCache![n] !== undefined ? cliffCache![n].toLocaleString() : "–"}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}

let entCache: { names: string[]; rows: number[][]; max: number[] } | null = null;
function entRows() {
  if (entCache) return entCache;
  const n = ENT_N;
  const prefix = (t: ReturnType<typeof runCircuit>["tab"]) => Array.from({ length: n - 1 }, (_, k) => entropy(t, Array.from({ length: k + 1 }, (_, i) => i)));
  const bell: Gate[] = Array.from({ length: n / 2 }, (_, i) => [{ g: "H", a: 2 * i } as Gate, { g: "CX", a: 2 * i, b: 2 * i + 1 } as Gate]).flat();
  const rng = mulberry32(7);
  const sums = Array(n - 1).fill(0);
  for (let s = 0; s < ENT_SAMPLES; s++) { const e = prefix(runCircuit(n, randomClifford(n, 6 * n, rng), rng).tab); e.forEach((v, i) => (sums[i] += v)); }
  entCache = {
    names: ["Product state |+…+⟩", "GHZ state", "Linear cluster state", "Four Bell pairs", `Random Clifford states, mean of ${ENT_SAMPLES}`],
    rows: [prefix(runCircuit(n, presets.plus(n), () => 0).tab), prefix(runCircuit(n, presets.ghz(n), () => 0).tab), prefix(runCircuit(n, presets.cluster(n), () => 0).tab), prefix(runCircuit(n, bell, () => 0).tab), sums.map((v) => v / ENT_SAMPLES)],
    max: Array.from({ length: n - 1 }, (_, k) => Math.min(k + 1, n - k - 1)),
  };
  return entCache;
}
export function EntropyTable() {
  const { names, rows, max } = entRows();
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Entanglement entropy in bits between the first k qubits and the other {ENT_N} − k, for {ENT_N} qubits, from the stabilizer rank formula (the checking guide compares it with Qiskit’s entropy of the reduced density matrix). Random Clifford states come from circuits of depth {6 * ENT_N} layers with a fixed seed.</caption>
        <thead><tr><th className={th}>State</th>{max.map((_, k) => <th key={k} className={th}>k = {k + 1}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => <tr key={names[i]}><td className={td}>{names[i]}</td>{r.map((v, k) => <td key={k} className={`${td} font-mono`}>{Number.isInteger(v) ? v : v.toFixed(2)}</td>)}</tr>)}
          <tr><td className={`${td} text-ink-soft`}>Largest possible, min(k, n − k)</td>{max.map((v, k) => <td key={k} className={`${td} font-mono text-ink-soft`}>{v}</td>)}</tr>
        </tbody>
      </table>
    </div>
  );
}

const human = (b: number) => {
  const u = ["bytes", "kilobytes", "megabytes", "gigabytes", "terabytes", "petabytes", "exabytes"];
  let i = 0, v = b;
  while (v >= 1000 && i < u.length - 1) { v /= 1000; i++; }
  return v >= 1e6 ? `${v.toExponential(1)} ${u[i]}` : `${v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString()} ${u[i]}`;
};
export function CostTable() {
  const ns = [10, 20, 30, 40, 50, 100, 1000];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">What it costs to hold and update an n-qubit stabilizer state against a full state vector (16 bytes per complex amplitude). Exact arithmetic from the formulas, not timings.</caption>
        <thead><tr><th className={th}>Qubits n</th><th className={th}>Tableau size (bits)</th><th className={th}>State-vector memory</th><th className={th}>Bit operations per H, S or CNOT</th><th className={th}>Worst-case bit operations per measurement</th><th className={th}>Amplitudes touched per gate (state vector)</th></tr></thead>
        <tbody>{ns.map((n) => (
          <tr key={n}><td className={td}>{n}</td><td className={`${td} font-mono`}>{tableauBits(n).toLocaleString()}</td><td className={`${td} font-mono`}>{human(stateVectorBytes(n))}</td><td className={`${td} font-mono`}>{gateBitOps(n).toLocaleString()}</td><td className={`${td} font-mono`}>{measureBitOpsWorst(n).toLocaleString()}</td><td className={`${td} font-mono`}>{n <= 50 ? (2 ** n).toLocaleString("en-US", { maximumFractionDigits: 0 }) : `2^${n}`}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}
