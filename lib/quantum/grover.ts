// Exact Grover search math, independent of any UI.
// The state always stays in the span of "uniform over marked" and "uniform over unmarked",
// so every quantity below is computed exactly in O(1) per iteration, even for huge N.
import { Circuit, Op, circuit, H, X, CX, CZ, CCX, mulberry32 } from "./sim";

export const MAX_N = 12; // qubits in the interactive lab (4096 items)

export type Stage = "start" | "hadamard" | "oracle" | "diffusion";

export type Snap = {
  k: number; // completed iterations
  stage: Stage;
  aM: number; // amplitude of each marked item
  aU: number; // amplitude of each unmarked item
  mean: number;
  p: number; // probability of reading a marked item
};

export const theta = (N: number, M: number) => Math.asin(Math.sqrt(M / N));

export function pSuccess(N: number, M: number, k: number): number {
  return Math.sin((2 * k + 1) * theta(N, M)) ** 2;
}

export function optimalK(N: number, M: number): number {
  if (M >= N) return 0;
  const t = theta(N, M);
  return Math.max(0, Math.round(Math.PI / (4 * t) - 0.5));
}

// Step-by-step history: start, after H, then (oracle, diffusion) for each iteration.
export function history(N: number, M: number, k: number): Snap[] {
  const out: Snap[] = [];
  const snap = (kk: number, stage: Stage, aM: number, aU: number) => {
    const mean = (M * aM + (N - M) * aU) / N;
    out.push({ k: kk, stage, aM, aU, mean, p: M * aM * aM });
  };
  out.push({ k: 0, stage: "start", aM: 0, aU: 0, mean: 0, p: 0 }); // |0...0> is not in the symmetric subspace; placeholder
  const a = 1 / Math.sqrt(N);
  let aM = a, aU = a;
  snap(0, "hadamard", aM, aU);
  for (let j = 1; j <= k; j++) {
    aM = -aM;
    snap(j, "oracle", aM, aU);
    const mean = (M * aM + (N - M) * aU) / N;
    aM = 2 * mean - aM;
    aU = 2 * mean - aU;
    snap(j, "diffusion", aM, aU);
  }
  return out;
}

// Per-item amplitudes for display (small N only).
export function amplitudesFor(N: number, marked: number[], s: Snap): number[] {
  const set = new Set(marked);
  return Array.from({ length: N }, (_, i) => (set.has(i) ? s.aM : s.aU));
}

export const classicalExpected = (N: number, M: number) => (N + 1) / (M + 1);
export const classicalGuaranteed = (N: number, M: number) => Math.max(1, N - M);

// Simple, clearly-labelled noise model: each iteration keeps the state intact with probability (1 - e);
// otherwise the final read-out is no better than guessing.
export function noisyP(N: number, M: number, k: number, e: number): number {
  const f = Math.pow(1 - e, k);
  return f * pSuccess(N, M, k) + (1 - f) * (M / N);
}

export function sample(N: number, marked: number[], p: number, shots: number, seed: number) {
  const rnd = mulberry32(seed);
  const set = new Set(marked);
  const counts = new Map<number, number>();
  let hits = 0;
  for (let s = 0; s < shots; s++) {
    let idx: number;
    if (rnd() < p) { idx = marked[Math.floor(rnd() * marked.length)]; hits++; }
    else {
      do { idx = Math.floor(rnd() * N); } while (set.has(idx) && marked.length < N);
    }
    counts.set(idx, (counts.get(idx) ?? 0) + 1);
  }
  return { counts, hits };
}

export const bits = (i: number, n: number) => i.toString(2).padStart(n, "0");

// ---------- code export ----------

export function toQiskitGrover(n: number, marked: number[], k: number): string {
  const L: string[] = [];
  L.push("from qiskit import QuantumCircuit", "", `n = ${n}`, `marked = [${marked.map((m) => `"${bits(m, n)}"`).join(", ")}]  # q0 is the LEFT character here`, `iterations = ${k}`, "qc = QuantumCircuit(n, n)", "qc.h(range(n))", "",
    "def mcz(qc):", "    # multi-controlled Z on all qubits", n === 1 ? "    qc.z(0)" : n === 2 ? "    qc.cz(0, 1)" : "    qc.h(n - 1)\n    qc.mcx(list(range(n - 1)), n - 1)\n    qc.h(n - 1)", "",
    "for _ in range(iterations):",
    "    # oracle: flip the sign of every marked item",
    "    for m in marked:",
    "        zeros = [i for i, b in enumerate(m) if b == \"0\"]",
    "        if zeros: qc.x(zeros)",
    "        mcz(qc)",
    "        if zeros: qc.x(zeros)",
    "    # diffusion: reflect about the average",
    "    qc.h(range(n))",
    "    qc.x(range(n))",
    "    mcz(qc)",
    "    qc.x(range(n))",
    "    qc.h(range(n))", "",
    "qc.measure(range(n), range(n))",
    "# Qiskit prints qubit 0 on the RIGHT of a result string, so reverse the strings to compare with this page.");
  return L.join("\n");
}

// ---------- gate-level circuit for the Circuit Builder (n <= 3) ----------

function mcz(n: number): Op[][] {
  if (n === 1) return [[{ id: "Z", qubits: [0] }]];
  if (n === 2) return [[CZ(0, 1)]];
  return [[H(2)], [CCX(0, 1, 2)], [H(2)]];
}

export function groverCircuit(n: number, marked: number[], k: number): Circuit | null {
  if (n < 2 || n > 3) return null;
  const cols: Op[][] = [];
  cols.push(Array.from({ length: n }, (_, q) => H(q)));
  for (let it = 0; it < k; it++) {
    for (const m of marked) {
      const zeros: Op[] = [];
      for (let q = 0; q < n; q++) if (!((m >> (n - 1 - q)) & 1)) zeros.push(X(q));
      if (zeros.length) cols.push(zeros);
      cols.push(...mcz(n));
      if (zeros.length) cols.push(zeros.map((o) => ({ ...o })));
    }
    cols.push(Array.from({ length: n }, (_, q) => H(q)));
    cols.push(Array.from({ length: n }, (_, q) => X(q)));
    cols.push(...mcz(n));
    cols.push(Array.from({ length: n }, (_, q) => X(q)));
    cols.push(Array.from({ length: n }, (_, q) => H(q)));
  }
  return circuit(n, cols);
}

// ---------- scale table ----------

export function iterationsFor(N: number, M = 1): number {
  return optimalK(N, M);
}
