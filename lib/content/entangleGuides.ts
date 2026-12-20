import type { Reference } from "@/lib/content/gatesGuide";

export const ENTANGLE_REVIEWED = "20 December 2026";

export type ESection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "states" | "werner" | "strategies" | "angles" | "marginals" | "three";
  code?: { title: string; code: string; note?: string }[];
};

export type EntangleGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ESection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "“November 1964: John Stewart Bell quietly rings in new era of quantum theory,” APS News (2022), on A. Einstein, B. Podolsky and N. Rosen (1935) and J. S. Bell, “On the Einstein Podolsky Rosen paradox,” Physics Physique Физика 1, 195 (1964)", url: "https://www.aps.org/apsnews/2022/10/john-stewart-bell-quantum-theory", note: "Read the article. The EPR argument that quantum mechanics is correct but incomplete, and Bell’s inequality as a limit on local hidden-variable theories." },
  { label: "P. Fraser and B. C. Sanders, “Loophole-free Bell tests and the falsification of local realism,” arXiv:1805.09289", url: "https://arxiv.org/abs/1805.09289", note: "Read the full text. |S| ≤ 2 under local realism and ≤ 2√2 in quantum mechanics (Cirel’son, 1980), the detection and locality loopholes, Aspect’s 1982 time-varying settings, and the 2015 experiments." },
  { label: "The Nobel Prize in Physics 2022, press release", url: "https://nobelprize.org/prizes/physics/2022/press-release/", note: "Read the press release. Aspect, Clauser and Zeilinger, “for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science”." },
  { label: "B. Hensen et al., “Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres,” Nature 526, 682 (2015), arXiv:1508.05949", url: "https://arxiv.org/abs/1508.05949", note: "Read the abstract. 245 trials, S = 2.42 ± 0.20, p = 0.039, with the detection and locality loopholes closed." },
  { label: "M. Giustina et al., “Significant-loophole-free test of Bell’s theorem with entangled photons,” Physical Review Letters 115, 250401 (2015), arXiv:1511.03190", url: "https://arxiv.org/abs/1511.03190", note: "Read the abstract. A probability under local realism of at most 3.74 × 10⁻³¹, an 11.5 standard-deviation effect." },
  { label: "L. K. Shalm et al., “A strong loophole-free test of local realism,” Physical Review Letters 115, 250402 (2015), arXiv:1511.03189", url: "https://arxiv.org/abs/1511.03189", note: "Read the full text. Photon pairs with the locality, freedom-of-choice and detection loopholes addressed, smallest p-value 5.9 × 10⁻⁹." },
  { label: "W. K. Wootters, “Entanglement of formation of an arbitrary state of two qubits,” Physical Review Letters 80, 2245 (1998), arXiv:quant-ph/9709029", url: "https://arxiv.org/abs/quant-ph/9709029", note: "Read the definitions. Concurrence and the entanglement of formation used by the lab." },
  { label: "R. Horodecki, M. Horodecki and P. Horodecki, “Teleportation, Bell’s inequalities and inseparability,” Physics Letters A 222, 21 (1996), arXiv:quant-ph/9606027", url: "https://arxiv.org/abs/quant-ph/9606027", note: "Read the full text. Restates their 1995 result (Physics Letters A 200, 340): the largest CHSH value of a two-qubit state is 2√M(ρ)." },
  { label: "R. F. Werner, “Quantum states with Einstein-Podolsky-Rosen correlations admitting a hidden-variable model,” Physical Review A 40, 4277 (1989)", url: "https://doi.org/10.1103/PhysRevA.40.4277", note: "Read the abstract. Some states with EPR correlations still satisfy all generalised Bell inequalities." },
  { label: "V. Coffman, J. Kundu and W. K. Wootters, “Distributed entanglement,” Physical Review A 61, 052306 (2000), arXiv:quant-ph/9907047", url: "https://arxiv.org/abs/quant-ph/9907047", note: "Read the abstract. The monogamy inequality for tangles and the permutation-invariant three-way tangle." },
  { label: "W. Dür, G. Vidal and J. I. Cirac, “Three qubits can be entangled in two inequivalent ways,” Physical Review A 62, 062314 (2000), arXiv:quant-ph/0005115", url: "https://arxiv.org/abs/quant-ph/0005115", note: "Read the abstract. GHZ and W as two inequivalent classes; W keeps maximal two-qubit entanglement when one qubit is traced out." },
  { label: "A. K. Ekert, “Quantum cryptography based on Bell’s theorem,” Physical Review Letters 67, 661 (1991)", url: "https://link.aps.org/doi/10.1103/PhysRevLett.67.661", note: "Read the abstract. Bell’s theorem used to test for eavesdropping in key distribution." },
];

const CHECK_LAB = `// Runs the Entanglement Lab's own engine outside the browser and prints every number the guides quote.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["entangle", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "(\\.\\/|@\\/lib\\/quantum\\/)([a-zA-Z]+)"/g, 'from "./$2.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const E = await import(process.cwd() + "/_chk/entangle.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {}, f = (x, k = 4) => (Math.abs(x) < 5e-13 ? 0 : x).toFixed(k), d = Math.PI / 180;
const stats = (r) => ({ C: E.concurrence(r), ebits: E.formationEntropy(E.concurrence(r)), S: E.maxChsh(r), purity: E.purity(r), pA: E.purity1(E.reduced(r, "A")), pB: E.purity1(E.reduced(r, "B")) });

console.log("== The seven states (partly entangled at alpha = 30 deg)");
lab.states = E.BASES.map((b) => ({ id: b.id, rho: E.baseState(b.id, 30 * d), ...stats(E.baseState(b.id, 30 * d)) }));
for (const s of lab.states) console.log(\`\${s.id}: concurrence \${f(s.C)}, ebits \${f(s.ebits)}, best CHSH \${f(s.S)}, purity \${f(s.purity)}, purity of A \${f(s.pA)}, of B \${f(s.pB)}\`);
lab.partial = [10, 20, 30, 45, 60].map((a) => [a, E.concurrence(E.baseState("partial", a * d))]);
console.log("partly entangled, concurrence against sin(2 alpha):", lab.partial.map(([a, c]) => \`\${a} deg \${f(c)} (\${f(Math.sin(2 * a * d))})\`).join(", "));
console.log("== Depolarised Bell pair, v Phi+ + (1 - v) I/4");
lab.werner = [1, 0.9, 0.8, 0.75, 0.7071, 0.6, 0.5, 0.4, 0.3333, 0.3, 0].map((v) => ({ v, rho: E.depolarise(E.baseState("phi+"), v), ...stats(E.depolarise(E.baseState("phi+"), v)) }));
for (const w of lab.werner) console.log(\`v = \${w.v}: concurrence \${f(w.C)} ((3v-1)/2 = \${f(Math.max(0, (3 * w.v - 1) / 2))}), best CHSH \${f(w.S)} (2 sqrt2 v = \${f(2 * Math.SQRT2 * w.v)}), fidelity \${f((1 + 3 * w.v) / 4)}\`);
console.log("== Dephased Bell pair (coherence gamma on qubit A)");
lab.dephase = [1, 0.8, 0.5, 0.2, 0.05, 0].map((g) => ({ g, rho: E.dephaseA(E.baseState("phi+"), g), ...stats(E.dephaseA(E.baseState("phi+"), g)) }));
for (const p of lab.dephase) console.log(\`gamma = \${p.g}: concurrence \${f(p.C)}, best CHSH \${f(p.S)} (2 sqrt(1 + gamma^2) = \${f(2 * Math.sqrt(1 + p.g * p.g))})\`);
console.log("== Time thresholds for v = exp(-t/T)");
console.log(\`CHSH lost at t = \${f(Math.log(Math.SQRT2), 3)} T, entanglement lost at t = \${f(Math.log(3), 3)} T\`);
console.log("== Correlations E(a, b) and single-party rates");
const angs = [0, 45, 90, -45, 135];
lab.corr = ["phi+", "classical", "psi-", "product"].map((id) => ({ id, E: angs.map((a) => angs.map((b) => E.corr(E.baseState(id), a * d, b * d))), mA: angs.map((a) => E.margA(E.baseState(id), a * d)), mB: angs.map((b) => E.margB(E.baseState(id), b * d)) }));
for (const c of lab.corr) console.log(\`\${c.id}: E(0,0) \${f(c.E[0][0])}, E(90,90) \${f(c.E[2][2])}, E(0,45) \${f(c.E[0][1])}, E(0,135) \${f(c.E[0][4])}; Alice's <A> at each angle \${c.mA.map((x) => f(x, 3)).join(" ")}\`);
const phi = E.baseState("phi+");
lab.marg = [0, 30, 45, 60, 90, 135].map((b) => [b, E.joint(phi, 0, b * d)]);
console.log("Alice at 0 deg, P(+1) for Bob's angles:", lab.marg.map(([b, p]) => \`\${b} deg \${f(p[0] + p[1])}\`).join(", "));
console.log("== CHSH");
lab.chshTextbook = E.chsh(phi, E.OPTIMAL.a, E.OPTIMAL.a2, E.OPTIMAL.b, E.OPTIMAL.b2);
lab.chshSame = E.chsh(phi, 0, 0, 0, 0);
lab.classicalMax = E.classicalChshMax();
lab.best = Object.fromEntries(["phi+", "classical", "product", "partial"].map((id) => [id, E.bestAngles(E.baseState(id, 30 * d))]));
console.log(\`textbook settings on Phi+: \${f(lab.chshTextbook)}; all angles 0: \${f(lab.chshSame)}; best over the 16 classical strategies: \${lab.classicalMax}\`);
for (const [id, b] of Object.entries(lab.best)) console.log(\`best angles for \${id}: S = \${f(b.S)} (Horodecki maximum \${f(E.maxChsh(E.baseState(id, 30 * d)))})\`);
console.log("== CHSH game");
lab.game = E.classicalGame();
lab.gameQ = E.gameWin(phi, { a: [0, Math.PI / 2], b: [Math.PI / 4, -Math.PI / 4] });
lab.gameQnoise = [0.75, 0.7071, 0.7].map((v) => [v, E.gameWin(E.depolarise(phi, v), { a: [0, Math.PI / 2], b: [Math.PI / 4, -Math.PI / 4] })]);
console.log(\`classical win rates of the 16 strategies: \${lab.game.map((s) => s.win).join(" ")}; best \${Math.max(...lab.game.map((s) => s.win))}\`);
console.log(\`quantum: \${f(lab.gameQ, 6)} (cos^2(pi/8) = \${f(Math.cos(Math.PI / 8) ** 2, 6)}, 1/2 + S/8 = \${f(0.5 + lab.chshTextbook / 8, 6)}); with noise \${lab.gameQnoise.map(([v, w]) => \`v \${v}: \${f(w)}\`).join(", ")}\`);
lab.rounds = [1, 2, 3].map((s) => E.runRounds(phi, 0, 45 * d, 10000, s).counts);
console.log("seeded rounds, Phi+ at 0 and 45 deg, 10,000 each:", lab.rounds.map((c) => c.join("/")).join("  "));
console.log("== Three qubits");
lab.three = E.TRIS.map((t) => ({ id: t.id, tangles: [0, 1, 2].map((q) => E.tangleOneVsRest(t.amps, q)), pairs: E.pairConcurrences(t.amps, 0), lostC: E.concurrence(E.reducedPair(t.amps, 2)), mz: E.measureOne(t.amps, 0, "Z"), mx: E.measureOne(t.amps, 0, "X") }));
for (const t of lab.three) {
  const ct = t.tangles[0] - t.pairs.reduce((s, p) => s + p.C * p.C, 0);
  console.log(\`\${t.id}: C^2(A|BC) \${f(t.tangles[0])}, C(AB) \${f(t.pairs[0].C)}, C(AC) \${f(t.pairs[1].C)}, 3-tangle \${f(ct)}, after losing C \${f(t.lostC)}; measure A in Z: \${t.mz.map((m) => \`p \${f(m.p)} C \${f(m.C)}\`).join(", ")}; in X: \${t.mx.map((m) => \`p \${f(m.p)} C \${f(m.C)}\`).join(", ")}\`);
}
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json");`;

const CHECK_LAB_OUT = `== The seven states (partly entangled at alpha = 30 deg)
phi+: concurrence 1.0000, ebits 1.0000, best CHSH 2.8284, purity 1.0000, purity of A 0.5000, of B 0.5000
phi-: concurrence 1.0000, ebits 1.0000, best CHSH 2.8284, purity 1.0000, purity of A 0.5000, of B 0.5000
psi+: concurrence 1.0000, ebits 1.0000, best CHSH 2.8284, purity 1.0000, purity of A 0.5000, of B 0.5000
psi-: concurrence 1.0000, ebits 1.0000, best CHSH 2.8284, purity 1.0000, purity of A 0.5000, of B 0.5000
partial: concurrence 0.8660, ebits 0.8113, best CHSH 2.6458, purity 1.0000, purity of A 0.6250, of B 0.6250
product: concurrence 0.0000, ebits 0.0000, best CHSH 2.0000, purity 1.0000, purity of A 1.0000, of B 1.0000
classical: concurrence 0.0000, ebits 0.0000, best CHSH 2.0000, purity 0.5000, purity of A 0.5000, of B 0.5000
partly entangled, concurrence against sin(2 alpha): 10 deg 0.3420 (0.3420), 20 deg 0.6428 (0.6428), 30 deg 0.8660 (0.8660), 45 deg 1.0000 (1.0000), 60 deg 0.8660 (0.8660)
== Depolarised Bell pair, v Phi+ + (1 - v) I/4
v = 1: concurrence 1.0000 ((3v-1)/2 = 1.0000), best CHSH 2.8284 (2 sqrt2 v = 2.8284), fidelity 1.0000
v = 0.9: concurrence 0.8500 ((3v-1)/2 = 0.8500), best CHSH 2.5456 (2 sqrt2 v = 2.5456), fidelity 0.9250
v = 0.8: concurrence 0.7000 ((3v-1)/2 = 0.7000), best CHSH 2.2627 (2 sqrt2 v = 2.2627), fidelity 0.8500
v = 0.75: concurrence 0.6250 ((3v-1)/2 = 0.6250), best CHSH 2.1213 (2 sqrt2 v = 2.1213), fidelity 0.8125
v = 0.7071: concurrence 0.5607 ((3v-1)/2 = 0.5606), best CHSH 2.0000 (2 sqrt2 v = 2.0000), fidelity 0.7803
v = 0.6: concurrence 0.4000 ((3v-1)/2 = 0.4000), best CHSH 1.6971 (2 sqrt2 v = 1.6971), fidelity 0.7000
v = 0.5: concurrence 0.2500 ((3v-1)/2 = 0.2500), best CHSH 1.4142 (2 sqrt2 v = 1.4142), fidelity 0.6250
v = 0.4: concurrence 0.1000 ((3v-1)/2 = 0.1000), best CHSH 1.1314 (2 sqrt2 v = 1.1314), fidelity 0.5500
v = 0.3333: concurrence 0.0000 ((3v-1)/2 = 0.0000), best CHSH 0.9427 (2 sqrt2 v = 0.9427), fidelity 0.5000
v = 0.3: concurrence 0.0000 ((3v-1)/2 = 0.0000), best CHSH 0.8485 (2 sqrt2 v = 0.8485), fidelity 0.4750
v = 0: concurrence 0.0000 ((3v-1)/2 = 0.0000), best CHSH 0.0000 (2 sqrt2 v = 0.0000), fidelity 0.2500
== Dephased Bell pair (coherence gamma on qubit A)
gamma = 1: concurrence 1.0000, best CHSH 2.8284 (2 sqrt(1 + gamma^2) = 2.8284)
gamma = 0.8: concurrence 0.8000, best CHSH 2.5612 (2 sqrt(1 + gamma^2) = 2.5612)
gamma = 0.5: concurrence 0.5000, best CHSH 2.2361 (2 sqrt(1 + gamma^2) = 2.2361)
gamma = 0.2: concurrence 0.2000, best CHSH 2.0396 (2 sqrt(1 + gamma^2) = 2.0396)
gamma = 0.05: concurrence 0.0500, best CHSH 2.0025 (2 sqrt(1 + gamma^2) = 2.0025)
gamma = 0: concurrence 0.0000, best CHSH 2.0000 (2 sqrt(1 + gamma^2) = 2.0000)
== Time thresholds for v = exp(-t/T)
CHSH lost at t = 0.347 T, entanglement lost at t = 1.099 T
== Correlations E(a, b) and single-party rates
phi+: E(0,0) 1.0000, E(90,90) 1.0000, E(0,45) 0.7071, E(0,135) -0.7071; Alice's <A> at each angle 0.000 0.000 0.000 0.000 0.000
classical: E(0,0) 1.0000, E(90,90) 0.0000, E(0,45) 0.7071, E(0,135) -0.7071; Alice's <A> at each angle 0.000 0.000 0.000 0.000 0.000
psi-: E(0,0) -1.0000, E(90,90) -1.0000, E(0,45) -0.7071, E(0,135) 0.7071; Alice's <A> at each angle 0.000 0.000 0.000 0.000 0.000
product: E(0,0) 0.0000, E(90,90) 1.0000, E(0,45) 0.0000, E(0,135) 0.0000; Alice's <A> at each angle 0.000 0.707 1.000 -0.707 0.707
Alice at 0 deg, P(+1) for Bob's angles: 0 deg 0.5000, 30 deg 0.5000, 45 deg 0.5000, 60 deg 0.5000, 90 deg 0.5000, 135 deg 0.5000
== CHSH
textbook settings on Phi+: 2.8284; all angles 0: 2.0000; best over the 16 classical strategies: 2
best angles for phi+: S = 2.8284 (Horodecki maximum 2.8284)
best angles for classical: S = 2.0000 (Horodecki maximum 2.0000)
best angles for product: S = 2.0000 (Horodecki maximum 2.0000)
best angles for partial: S = 2.6458 (Horodecki maximum 2.6458)
== CHSH game
classical win rates of the 16 strategies: 0.75 0.25 0.75 0.25 0.25 0.25 0.75 0.75 0.75 0.75 0.25 0.25 0.25 0.75 0.25 0.75; best 0.75
quantum: 0.853553 (cos^2(pi/8) = 0.853553, 1/2 + S/8 = 0.853553); with noise v 0.75: 0.7652, v 0.7071: 0.7500, v 0.7: 0.7475
seeded rounds, Phi+ at 0 and 45 deg, 10,000 each: 4293/717/746/4244  4249/739/718/4294  4253/739/726/4282
== Three qubits
ghz: C^2(A|BC) 1.0000, C(AB) 0.0000, C(AC) 0.0000, 3-tangle 1.0000, after losing C 0.0000; measure A in Z: p 0.5000 C 0.0000, p 0.5000 C 0.0000; in X: p 0.5000 C 1.0000, p 0.5000 C 1.0000
w: C^2(A|BC) 0.8889, C(AB) 0.6667, C(AC) 0.6667, 3-tangle 0.0000, after losing C 0.6667; measure A in Z: p 0.6667 C 1.0000, p 0.3333 C 0.0000; in X: p 0.5000 C 0.6667, p 0.5000 C 0.6667
bell-spec: C^2(A|BC) 1.0000, C(AB) 1.0000, C(AC) 0.0000, 3-tangle 0.0000, after losing C 1.0000; measure A in Z: p 0.5000 C 0.0000, p 0.5000 C 0.0000; in X: p 0.5000 C 0.0000, p 0.5000 C 0.0000
wrote lab.json`;

const CHECK_PY = `# Independent check of the Entanglement Lab with Qiskit, NumPy and SciPy.
import json, sys, math, itertools
import numpy as np
from scipy.optimize import minimize
from qiskit.quantum_info import Statevector, DensityMatrix, SparsePauliOp, partial_trace, concurrence, entanglement_of_formation, Operator

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
def ok(name, cond):
    print(f"{name}: {'OK' if cond else 'FAIL'}"); assert cond, name
d = math.pi / 180
r2 = 1 / math.sqrt(2)
# Qiskit labels qubits right to left, so the lab's qubit A (the left bit) is Qiskit's qubit 1.
def sv(amps): return Statevector(np.array(amps, dtype=complex))
STATES = {
    "phi+": DensityMatrix(sv([r2, 0, 0, r2])), "phi-": DensityMatrix(sv([r2, 0, 0, -r2])),
    "psi+": DensityMatrix(sv([0, r2, r2, 0])), "psi-": DensityMatrix(sv([0, r2, -r2, 0])),
    "partial": DensityMatrix(sv([math.cos(30 * d), 0, 0, math.sin(30 * d)])),
    "product": DensityMatrix(sv([0.5, 0.5, 0.5, 0.5])),
    "classical": 0.5 * DensityMatrix.from_label("00") + 0.5 * DensityMatrix.from_label("11"),
}
I4 = DensityMatrix(np.eye(4) / 4)
def M(a): return SparsePauliOp(["Z", "X"], [math.cos(a), math.sin(a)])
def E(rho, a, b): return rho.expectation_value(M(a).tensor(M(b))).real          # A is the left factor
def mA(rho, a): return rho.expectation_value(M(a).tensor(SparsePauliOp("I"))).real
def horodecki(rho):
    T = np.array([[rho.expectation_value(SparsePauliOp(p + q)).real for q in "XYZ"] for p in "XYZ"])
    u = np.sort(np.linalg.eigvalsh(T.T @ T))[::-1]
    return 2 * math.sqrt(u[0] + u[1])
def best_chsh(rho):
    # free directions on the whole sphere for all four settings, many random starts
    def obs(t, p): return SparsePauliOp(["X", "Y", "Z"], [math.sin(t) * math.cos(p), math.sin(t) * math.sin(p), math.cos(t)])
    def S(x):
        A, A2, B, B2 = obs(x[0], x[1]), obs(x[2], x[3]), obs(x[4], x[5]), obs(x[6], x[7])
        e = lambda P, Q: rho.expectation_value(P.tensor(Q)).real
        return -(e(A, B) + e(A, B2) + e(A2, B) - e(A2, B2))
    rng = np.random.default_rng(7)
    return max(-minimize(S, rng.uniform(0, 2 * math.pi, 8), method="BFGS").fun for _ in range(12))
worst = 0.0
def close(a, b, tol=1e-9):
    global worst
    dd = float(np.max(np.abs(np.array(a, dtype=float) - np.array(b, dtype=float)))); worst = max(worst, dd); return dd < tol

print("== The seven states: Qiskit's concurrence, entanglement of formation, purity, partial traces")
for s in lab["states"]:
    rho = STATES[s["id"]]
    ok(f"{s['id']}: density matrix matches the lab's", close(np.array(s["rho"]["re"]).reshape(4, 4), rho.data.real, 1e-12) and close(np.array(s["rho"]["im"]).reshape(4, 4), rho.data.imag, 1e-12))
    C, eof = concurrence(rho), entanglement_of_formation(rho)
    pA, pB = partial_trace(rho, [0]).purity().real, partial_trace(rho, [1]).purity().real
    ok(f"   concurrence {C:.4f}, ebits {eof:.4f}, purity {rho.purity().real:.4f}, of A {pA:.4f}, of B {pB:.4f}, Horodecki maximum {horodecki(rho):.4f}",
       close([C, eof, rho.purity().real, pA, pB, horodecki(rho)], [s["C"], s["ebits"], s["purity"], s["pA"], s["pB"], s["S"]], 1e-6))
for a, c in lab["partial"]:
    assert close(concurrence(DensityMatrix(sv([math.cos(a * d), 0, 0, math.sin(a * d)]))), [c], 1e-6) and abs(c - math.sin(2 * a * d)) < 1e-6
ok("partly entangled state: concurrence sin(2 alpha) at five angles", True)

print("== Depolarised and dephased Bell pairs")
for w in lab["werner"]:
    rho = w["v"] * STATES["phi+"] + (1 - w["v"]) * I4
    fid = np.real(np.vdot(sv([r2, 0, 0, r2]).data, rho.data @ sv([r2, 0, 0, r2]).data))
    assert close([concurrence(rho), horodecki(rho), fid], [w["C"], w["S"], (1 + 3 * w["v"]) / 4], 1e-6), w["v"]
    assert abs(concurrence(rho) - max(0, (3 * w["v"] - 1) / 2)) < 1e-6 and abs(horodecki(rho) - 2 * math.sqrt(2) * w["v"]) < 1e-9
ok("v = 1 to 0: concurrence (3v - 1)/2 above 1/3, best CHSH 2 sqrt2 v, fidelity (1 + 3v)/4", True)
ZA = Operator(SparsePauliOp("ZI"))
for p in lab["dephase"]:
    g = p["g"]; rho = STATES["phi+"]
    rho = DensityMatrix((1 + g) / 2 * rho.data + (1 - g) / 2 * (ZA.data @ rho.data @ ZA.data))
    assert close([concurrence(rho), horodecki(rho)], [p["C"], p["S"]], 1e-6) and abs(horodecki(rho) - 2 * math.sqrt(1 + g * g)) < 1e-9
ok("dephasing on A with coherence gamma: concurrence gamma, best CHSH 2 sqrt(1 + gamma^2)", True)
for v, label in [(0.5, "entangled (v = 0.5)"), (0.6, "entangled (v = 0.6)")]:
    rho = v * STATES["phi+"] + (1 - v) * I4
    ok(f"{label} but best CHSH over all directions {best_chsh(rho):.4f} is at most 2", concurrence(rho) > 0 and best_chsh(rho) <= 2 + 1e-6)
ok(f"thresholds: ln sqrt2 = {math.log(math.sqrt(2)):.3f}, ln 3 = {math.log(3):.3f}", abs(math.log(math.sqrt(2)) - 0.347) < 1e-3 and abs(math.log(3) - 1.099) < 1e-3)

print("== Correlations, single-party rates and CHSH")
angs = [0, 45, 90, -45, 135]
for c in lab["corr"]:
    rho = STATES[c["id"]]
    assert close([[E(rho, a * d, b * d) for b in angs] for a in angs], c["E"], 1e-12) and close([mA(rho, a * d) for a in angs], c["mA"], 1e-12)
ok("E(a, b) on a 5 x 5 grid and Alice's own averages, for four states", True)
ok("Phi+: E(a, b) = cos(a - b) on the grid", close([[E(STATES['phi+'], a * d, b * d) for b in angs] for a in angs], [[math.cos((a - b) * d) for b in angs] for a in angs], 1e-12))
for b, p in lab["marg"]:
    rho = STATES["phi+"]
    # Alice's P(+1) at 0 deg: probability of qubit A = 0 in the Z basis, whatever Bob measures
    PA = partial_trace(rho, [0]).probabilities()[0]
    assert abs((p[0] + p[1]) - PA) < 1e-12 and abs(PA - 0.5) < 1e-12
ok("Alice's chance of +1 is 1/2 for every angle of Bob's (no signalling)", True)
for b in [0, 30, 45, 60, 90]:
    U = Operator(np.kron(np.eye(2), np.array([[math.cos(b * d / 2), math.sin(b * d / 2)], [-math.sin(b * d / 2), math.cos(b * d / 2)]])))
    rho = STATES["phi+"].evolve(U)
    deph = sum(DensityMatrix(np.kron(np.eye(2), np.outer(e, e)) @ rho.data @ np.kron(np.eye(2), np.outer(e, e))) .data for e in np.eye(2))
    assert close(partial_trace(DensityMatrix(deph), [0]).data.real, np.eye(2) / 2, 1e-12)
ok("Alice's reduced state after any measurement by Bob is still I/2", True)
S_text = E(STATES["phi+"], 0, 45 * d) + E(STATES["phi+"], 0, -45 * d) + E(STATES["phi+"], 90 * d, 45 * d) - E(STATES["phi+"], 90 * d, -45 * d)
ok(f"textbook settings give {S_text:.6f} = 2 sqrt2; all-zero settings give {E(STATES['phi+'],0,0)*2:.1f}", close([S_text, lab["chshTextbook"], 2 * E(STATES['phi+'], 0, 0), lab["chshSame"]], [2 * math.sqrt(2), 2 * math.sqrt(2), 2, 2], 1e-12))
cl = max(A0 * B0 + A0 * B1 + A1 * B0 - A1 * B1 for A0, A1, B0, B1 in itertools.product([1, -1], repeat=4))
ok(f"all 16 fixed strategies: largest S is {cl}", cl == 2 == lab["classicalMax"])
for id_, b in lab["best"].items():
    bc = best_chsh(STATES[id_])
    ok(f"best CHSH for {id_}: free search over the whole sphere {bc:.4f}, lab's X-Z search {b['S']:.4f}", abs(bc - b["S"]) < 1e-5)

print("== CHSH game")
wins = []
for a0, a1, b0, b1 in itertools.product([0, 1], repeat=4):
    wins.append(sum(0.25 for x in (0, 1) for y in (0, 1) if ((a0, a1)[x] ^ (b0, b1)[y]) == (x & y)))
ok(f"16 classical strategies win {sorted(wins)[-1]} at best", sorted(wins) == sorted(s["win"] for s in lab["game"]) and max(wins) == 0.75)
def win(rho, A, B):
    return sum(0.25 * ((1 - E(rho, A[x], B[y])) / 2 if x * y else (1 + E(rho, A[x], B[y])) / 2) for x in (0, 1) for y in (0, 1))
Aq, Bq = (0, math.pi / 2), (math.pi / 4, -math.pi / 4)
ok(f"quantum strategy wins {win(STATES['phi+'], Aq, Bq):.6f} = cos^2(pi/8)", close([win(STATES['phi+'], Aq, Bq), lab["gameQ"]], [math.cos(math.pi / 8) ** 2] * 2, 1e-12))
for v, w in lab["gameQnoise"]:
    assert close([win(v * STATES["phi+"] + (1 - v) * I4, Aq, Bq)], [w], 1e-12)
ok("with noise the win rate is 1/2 + 2 sqrt2 v / 8, crossing 3/4 at v = 1/sqrt2", abs(0.5 + 2 * math.sqrt(2) * r2 / 8 - 0.75) < 1e-12)
pj = [(1 + E(STATES["phi+"], 0, 45 * d)) / 4, (1 - E(STATES["phi+"], 0, 45 * d)) / 4]
for c in lab["rounds"]:
    exp = np.array([pj[0], pj[1], pj[1], pj[0]]) * 10000
    chi2 = float(np.sum((np.array(c) - exp) ** 2 / exp))
    ok(f"seeded rounds {c}: chi-squared {chi2:.2f} with 3 degrees of freedom (99.9 percent point 16.3)", chi2 < 16.3)

print("== Three qubits")
r3 = 1 / math.sqrt(3)
TRI = {"ghz": sv([r2, 0, 0, 0, 0, 0, 0, r2]), "w": sv([0, r3, r3, 0, r3, 0, 0, 0]), "bell-spec": sv([r2, 0, 0, 0, 0, 0, r2, 0])}
# lab index 4A + 2B + C: in Qiskit's ordering A is qubit 2, B qubit 1, C qubit 0
for t in lab["three"]:
    psi = TRI[t["id"]]
    rhoA = partial_trace(psi, [0, 1])
    tangle = 4 * np.linalg.det(rhoA.data).real
    CAB, CAC = concurrence(partial_trace(psi, [0])), concurrence(partial_trace(psi, [1]))
    tau3 = tangle - CAB ** 2 - CAC ** 2
    ok(f"{t['id']}: C^2(A|BC) = 4 det rho_A = {tangle:.4f}, C(AB) {CAB:.4f}, C(AC) {CAC:.4f}, 3-tangle {tau3:.4f}", close([tangle, CAB, CAC, t["lostC"]], [t["tangles"][0], t["pairs"][0]["C"], t["pairs"][1]["C"], CAB], 1e-6) and tau3 > -1e-9)
    for basis, res in (("Z", t["mz"]), ("X", t["mx"])):
        p2 = psi.evolve(Operator(np.kron(np.array([[1, 1], [1, -1]]) / math.sqrt(2), np.eye(4)))) if basis == "X" else psi
        for o in (0, 1):
            amp = p2.data.reshape(2, 4)[o]; p = float(np.vdot(amp, amp).real)
            q = amp / math.sqrt(p) if p > 1e-12 else np.zeros(4)
            Crest = 2 * abs(q[0] * q[3] - q[1] * q[2])  # pure-state concurrence |<psi|Y x Y|psi*>|
            assert close([p, Crest], [res[o]["p"], res[o]["C"]], 1e-6), (t["id"], basis, o)
    ok(f"   measuring A in Z and X: outcome probabilities and the remaining pair's concurrence agree", True)
ok("GHZ 3-tangle 1, W 3-tangle 0 and W pair concurrence 2/3", abs(4 * np.linalg.det(partial_trace(TRI['ghz'], [0, 1]).data).real - 1) < 1e-12 and abs(concurrence(partial_trace(TRI['w'], [0])) - 2 / 3) < 1e-9)
print(f"largest difference from the lab: {worst:.1e}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== The seven states: Qiskit's concurrence, entanglement of formation, purity, partial traces
phi+: density matrix matches the lab's: OK
   concurrence 1.0000, ebits 1.0000, purity 1.0000, of A 0.5000, of B 0.5000, Horodecki maximum 2.8284: OK
phi-: density matrix matches the lab's: OK
   concurrence 1.0000, ebits 1.0000, purity 1.0000, of A 0.5000, of B 0.5000, Horodecki maximum 2.8284: OK
psi+: density matrix matches the lab's: OK
   concurrence 1.0000, ebits 1.0000, purity 1.0000, of A 0.5000, of B 0.5000, Horodecki maximum 2.8284: OK
psi-: density matrix matches the lab's: OK
   concurrence 1.0000, ebits 1.0000, purity 1.0000, of A 0.5000, of B 0.5000, Horodecki maximum 2.8284: OK
partial: density matrix matches the lab's: OK
   concurrence 0.8660, ebits 0.8113, purity 1.0000, of A 0.6250, of B 0.6250, Horodecki maximum 2.6458: OK
product: density matrix matches the lab's: OK
   concurrence 0.0000, ebits 0.0000, purity 1.0000, of A 1.0000, of B 1.0000, Horodecki maximum 2.0000: OK
classical: density matrix matches the lab's: OK
   concurrence 0.0000, ebits 0.0000, purity 0.5000, of A 0.5000, of B 0.5000, Horodecki maximum 2.0000: OK
partly entangled state: concurrence sin(2 alpha) at five angles: OK
== Depolarised and dephased Bell pairs
v = 1 to 0: concurrence (3v - 1)/2 above 1/3, best CHSH 2 sqrt2 v, fidelity (1 + 3v)/4: OK
dephasing on A with coherence gamma: concurrence gamma, best CHSH 2 sqrt(1 + gamma^2): OK
entangled (v = 0.5) but best CHSH over all directions 1.4142 is at most 2: OK
entangled (v = 0.6) but best CHSH over all directions 1.6971 is at most 2: OK
thresholds: ln sqrt2 = 0.347, ln 3 = 1.099: OK
== Correlations, single-party rates and CHSH
E(a, b) on a 5 x 5 grid and Alice's own averages, for four states: OK
Phi+: E(a, b) = cos(a - b) on the grid: OK
Alice's chance of +1 is 1/2 for every angle of Bob's (no signalling): OK
Alice's reduced state after any measurement by Bob is still I/2: OK
textbook settings give 2.828427 = 2 sqrt2; all-zero settings give 2.0: OK
all 16 fixed strategies: largest S is 2: OK
best CHSH for phi+: free search over the whole sphere 2.8284, lab's X-Z search 2.8284: OK
best CHSH for classical: free search over the whole sphere 2.0000, lab's X-Z search 2.0000: OK
best CHSH for product: free search over the whole sphere 2.0000, lab's X-Z search 2.0000: OK
best CHSH for partial: free search over the whole sphere 2.6458, lab's X-Z search 2.6458: OK
== CHSH game
16 classical strategies win 0.75 at best: OK
quantum strategy wins 0.853553 = cos^2(pi/8): OK
with noise the win rate is 1/2 + 2 sqrt2 v / 8, crossing 3/4 at v = 1/sqrt2: OK
seeded rounds [4293, 717, 746, 4244]: chi-squared 0.86 with 3 degrees of freedom (99.9 percent point 16.3): OK
seeded rounds [4249, 739, 718, 4294]: chi-squared 0.58 with 3 degrees of freedom (99.9 percent point 16.3): OK
seeded rounds [4253, 739, 726, 4282]: chi-squared 0.21 with 3 degrees of freedom (99.9 percent point 16.3): OK
== Three qubits
ghz: C^2(A|BC) = 4 det rho_A = 1.0000, C(AB) 0.0000, C(AC) 0.0000, 3-tangle 1.0000: OK
   measuring A in Z and X: outcome probabilities and the remaining pair's concurrence agree: OK
w: C^2(A|BC) = 4 det rho_A = 0.8889, C(AB) 0.6667, C(AC) 0.6667, 3-tangle 0.0000: OK
   measuring A in Z and X: outcome probabilities and the remaining pair's concurrence agree: OK
bell-spec: C^2(A|BC) = 4 det rho_A = 1.0000, C(AB) 1.0000, C(AC) 0.0000, 3-tangle 0.0000: OK
   measuring A in Z and X: outcome probabilities and the remaining pair's concurrence agree: OK
GHZ 3-tangle 1, W 3-tangle 0 and W pair concurrence 2/3: OK
largest difference from the lab: 7.9e-08
ALL CHECKS PASSED`;

export const guides: EntangleGuide[] = [
  {
    slug: "what-is-entanglement",
    title: "What is quantum entanglement? A test you can do by hand",
    summary: "Entanglement as a precise idea: a joint state that cannot be split into one state per qubit, with a short proof for the Bell state.",
    minutes: 9,
    sections: [
      {
        h: "Start with the opposite: a product state",
        p: [
          "If you have two qubits and each one has its own state, the joint state is a product. Write the first as a|0⟩ + b|1⟩ and the second as c|0⟩ + d|1⟩. Multiplying out, the pair is ac|00⟩ + ad|01⟩ + bc|10⟩ + bd|11⟩. Four amplitudes, but they come from only four numbers, and they are tied together: the amplitude for |00⟩ times the amplitude for |11⟩ always equals the amplitude for |01⟩ times the amplitude for |10⟩, because both products equal abcd.",
          "A product state means each qubit has a state of its own that you can describe without mentioning the other. Measuring one tells you nothing about the other.",
        ],
        formula: ["product state: amplitude(00) × amplitude(11) = amplitude(01) × amplitude(10)"],
      },
      {
        h: "A state that fails the test",
        p: [
          "Take the Bell state (|00⟩ + |11⟩)/√2. Its amplitudes are 1/√2, 0, 0, 1/√2. The product of the |00⟩ and |11⟩ amplitudes is 1/2, but the product of the |01⟩ and |10⟩ amplitudes is 0. They are not equal, so no choice of a, b, c, d can produce this state. It cannot be written as one state for the first qubit times one state for the second.",
          "That is the definition. A pure state of two qubits is entangled exactly when it is not a product. The number that measures how far from a product it is has a name, concurrence, and the lab computes it for you: it is 0 for a product state and 1 for a Bell state.",
        ],
        callout: "The product test above works only for pure states of two qubits. Mixed states, and states of three or more qubits, need more careful tests. The guide on measuring entanglement covers them.",
      },
      {
        h: "The whole is known, the parts are not",
        p: [
          "In a Bell state, the pair is in a single, completely known state. Yet if you look at either qubit alone, you find a perfectly random coin. In the lab, choose the Bell state and open the “How entangled?” tab: the purity of each qubit on its own is 0.5, the lowest possible, while the purity of the pair is 1.",
          "A product state is the reverse: each part is as well known as the whole. This contrast, a fully known pair made of two unknowable halves, is the clearest sign of entanglement.",
        ],
        table: "states",
      },
      {
        h: "What measurements show",
        p: [
          "Measure both halves of Φ+ in the 0/1 basis and the results always match: 00 or 11, each half the time. That alone could be explained by a pair of gloves, one in each box. What gloves cannot explain is what happens when the two people choose other measurement directions. The next guide explains why.",
        ],
      },
      {
        h: "Distance is not the point",
        p: [
          "Entanglement is often described as a link across great distances. The definition above says nothing about distance. Two qubits next to each other on a chip can be entangled, and two photons across a city can be entangled. What matters is that the joint state does not factorise. Distance only makes the experiments more dramatic, because it rules out ordinary communication between the two measurements.",
        ],
      },
      {
        h: "How a pair becomes entangled",
        p: [
          "Entanglement comes from interaction. Start with two qubits in |00⟩, apply a Hadamard gate to the first to make (|0⟩ + |1⟩)/√2 ⊗ |0⟩, then a CNOT gate that flips the second qubit only when the first is 1. The result is the Bell state. You can build it gate by gate in the Circuit Builder.",
        ],
      },
    ],
    tryIt: [{ label: "Open the Entanglement Lab", href: "/entanglement-visualizer" }, { label: "Build a Bell state gate by gate", href: "/circuit-builder/examples#bell-state" }, { label: "Dictionary: entanglement", href: "/dictionary/entanglement" }],
    faq: [
      { q: "Is every two-qubit state entangled?", a: "No. Product states are not entangled, and the lab includes one. Most random pure states are entangled to some degree." },
      { q: "Can a single qubit be entangled?", a: "Entanglement is a property of a joint state, so it is always between two or more systems. A single qubit can be entangled with others, which is what makes its own state look mixed." },
    ],
    related: ["entanglement-vs-classical-correlation", "measuring-entanglement"],
  },
  {
    slug: "entanglement-vs-classical-correlation",
    title: "Entanglement versus ordinary correlation",
    summary: "A pair of gloves and a Bell pair both always agree in one test. Here is the test where they stop agreeing.",
    minutes: 8,
    sections: [
      {
        h: "The gloves",
        p: [
          "Put a left glove and a right glove into two identical boxes at random, and send the boxes far apart. Whoever opens a box and finds a left glove knows at once that the other box holds the right one. Nothing mysterious: the outcome was fixed when the boxes were packed, and opening a box only reveals it.",
          "In the lab, the state “Classical mix” is exactly this: with probability ½ the pair is |00⟩ and with probability ½ it is |11⟩. If Alice and Bob both measure in the 0/1 basis they always agree, just as with a Bell pair.",
        ],
      },
      {
        h: "Where they differ",
        p: [
          "Now let both choose a different measurement direction, say the plus/minus basis (90° in the lab). For the classical mix, each qubit is simply 0 or 1, so a plus/minus measurement gives a fair coin on each side, and the two coins are unrelated. For the Bell pair, both results are still perfectly matched.",
          "The Bell pair carries correlations that hold in every basis at once, as long as both pick the same one. A pair of pre-packed gloves cannot do that, because a pre-packed value of 0 or 1 says nothing definite about a plus/minus measurement.",
        ],
        table: "angles",
      },
      {
        h: "The practical test",
        p: [
          "Open the lab and set both angles to 0°, with the state on Φ+. Then switch to “Classical mix”. The tables are identical. Now set both angles to 90°. The Bell pair still agrees every time; the mix agrees only half the time, which is no better than chance.",
          "This is why real experiments measure in more than one basis. Seeing agreement in a single basis proves nothing about entanglement.",
        ],
      },
      {
        h: "A common mistake",
        p: [
          "Popular articles often say “measure one particle and the other instantly takes the opposite value”, which describes the gloves just as well. The interesting claim is the one about several measurement choices, and it is the content of Bell’s theorem, covered in the next guide.",
        ],
      },
    ],
    tryIt: [{ label: "Try both states in the lab", href: "/entanglement-visualizer" }, { label: "Myth: entanglement is just correlation", href: "/myths/entanglement-is-just-classical-correlation" }],
    faq: [
      { q: "If a classical mix mimics one basis, how do we know the world is not secretly a mix?", a: "That is exactly the question Bell’s theorem answers. It shows that no mix of fixed, local values can reproduce all the predicted statistics, and experiments find the quantum statistics." },
      { q: "Is the classical mix a quantum state?", a: "Yes, it is a valid mixed state. It has no entanglement, and the lab reports a concurrence of 0 for it." },
    ],
    related: ["bell-inequality-and-chsh", "what-is-entanglement"],
  },
  {
    slug: "bell-inequality-and-chsh",
    title: "Bell’s theorem and the CHSH test, step by step",
    summary: "Why any theory with fixed local values obeys S ≤ 2, how quantum mechanics reaches 2√2, and what experiments have found.",
    minutes: 11,
    sections: [
      {
        h: "The setup",
        p: [
          "Alice and Bob share a pair of particles and are far apart. Each has two measurement settings and each measurement returns +1 or −1. Alice’s settings are a and a′, Bob’s are b and b′. Over many rounds they compare results and compute correlations: E(a,b) is the average of Alice’s result times Bob’s result when they used a and b.",
          "The CHSH quantity combines four of these averages. It is named after Clauser, Horne, Shimony and Holt, who wrote it down in 1969.",
        ],
        formula: ["S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′)"],
      },
      {
        h: "The classical bound",
        p: [
          "Suppose each pair carries hidden instructions: fixed values A, A′ for Alice’s two settings and B, B′ for Bob’s, each ±1, decided at the source. Then for that pair, the four products combine to A(B + B′) + A′(B − B′). Since B and B′ are each ±1, either B + B′ is 0 or B − B′ is 0, and the other is ±2. So the whole expression is exactly +2 or −2 for every pair.",
          "Averaging over any mix of pairs, and even over random choices of the hidden values, cannot push the average past 2 in size. The bound |S| ≤ 2 holds for any local hidden-variable model. The table shows all sixteen fixed strategies and their S values: none beats 2.",
        ],
        table: "strategies",
      },
      {
        h: "What quantum mechanics predicts",
        p: [
          "For the Bell state Φ+, the correlation when Alice and Bob measure at angles a and b is E = cos(a − b). Choose a = 0°, a′ = 90°, b = 45°, b′ = −45°. Three of the correlations are cos 45° ≈ 0.707 and the fourth is cos 135° ≈ −0.707, which enters with a minus sign. The sum is 4 × 0.707 = 2√2 ≈ 2.828.",
          "That is above 2. No assignment of fixed local values can match it. Boris Tsirelson showed in 1980 that 2√2 is the most that quantum mechanics itself allows, as the review of Fraser and Sanders in the sources records, so the lab’s scale marks both limits.",
        ],
      },
      {
        h: "What the experiments found",
        list: [
          "Early tests used photon pairs. The Nobel committee’s 2022 press release, in the sources, describes how John Clauser turned Bell’s ideas into an experiment whose measurements clearly violated a Bell inequality, and how Alain Aspect then switched the measurement settings after each pair had left its source, which the review of Fraser and Sanders dates to 1982.",
          "Those experiments left loopholes: for example the detectors might catch only a biased subset of pairs, or the settings might have been chosen before a signal could travel between the stations. Later experiments closed these gaps.",
          "In 2015, groups in Delft, Vienna and at NIST each reported experiments that closed the main loopholes together. The Delft experiment of Hensen and colleagues used entangled electron spins 1.3 kilometres apart and found S = 2.42 ± 0.20 in 245 trials, a p-value of 0.039. The Vienna and NIST experiments used photons and reported p-values of at most 3.74 × 10⁻³¹ and 5.9 × 10⁻⁹.",
          "The 2022 Nobel Prize in Physics went to Alain Aspect, John Clauser and Anton Zeilinger “for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science”, in the words of the press release.",
        ],
      },
      {
        h: "What it means and does not mean",
        p: [
          "A violation shows that the results cannot come from fixed local values. It does not show that signals travel faster than light, and it does not let anyone send a message. The next but one guide explains why. Physicists differ on which assumption to give up: locality, the idea that settings can be chosen freely, or the assumption that measurements have single definite outcomes. Each interpretation of quantum mechanics answers differently, and the experiment alone does not choose between them.",
        ],
        callout: "A p-value here is the probability that a local hidden-variable model could have produced results at least this far above 2. The Delft value of 0.039 is modest on its own, which is why the two photon experiments mattered.",
      },
      {
        h: "Using the lab",
        list: [
          "Open the Bell test tab and press “Textbook settings”. S is 2.83 for Φ+.",
          "Press “All the same”. S falls to 2 or below.",
          "Switch the state to the classical mix and use “Best settings for this state”. The best S is exactly 2.",
        ],
      },
    ],
    tryIt: [{ label: "Run a Bell test in the lab", href: "/entanglement-visualizer" }, { label: "CHSH calculator", href: "/calculators/chsh-bell-test-calculator" }, { label: "Dictionary: Bell inequality", href: "/dictionary/bell-inequality" }],
    faq: [
      { q: "Does a Bell violation prove faster-than-light influence?", a: "No. It rules out local hidden-variable models. It cannot be used to send a message." },
      { q: "Why do real experiments report S with an error bar?", a: "Each correlation is estimated from a finite number of rounds, so S has statistical uncertainty. The Bell test tab shows this by sampling." },
    ],
    related: ["chsh-game", "no-faster-than-light-messages"],
  },
  {
    slug: "chsh-game",
    title: "The CHSH game: winning more than classical players can",
    summary: "The same physics as the Bell test, told as a game with a 75 percent classical ceiling and an 85.4 percent quantum score.",
    minutes: 7,
    sections: [
      {
        h: "The rules",
        p: [
          "A referee picks two random bits, x and y, and sends x to Alice and y to Bob. They may agree on a strategy beforehand but cannot communicate once the round starts. Alice replies with a bit a and Bob with a bit b. They win if a XOR b equals x AND y.",
          "Put plainly: if either received a 0, they must give the same answer. If both received a 1, they must give different answers.",
        ],
      },
      {
        h: "Why classical players cannot do better than 75 percent",
        p: [
          "A classical strategy can be taken as deterministic, because shared randomness only mixes deterministic strategies and cannot beat the best of them. A deterministic strategy is a pair of rules: what Alice answers for x = 0 and x = 1, and what Bob answers for y = 0 and y = 1. That gives 2 × 2 × 2 × 2 = 16 strategies. The table in the previous guide lists them.",
          "No strategy wins all four input combinations: satisfying the three “same answer” cases forces the fourth to also be “same”, but it must be “different”. The best strategies win three of the four input pairs, so at most 3/4 of the rounds with random inputs.",
        ],
      },
      {
        h: "The quantum strategy",
        p: [
          "Alice and Bob share a Bell pair. Alice measures at 0° if she gets x = 0 and at 90° if x = 1. Bob measures at 45° if y = 0 and at −45° if y = 1. They convert +1 to bit 0 and −1 to bit 1. Each of the four input combinations is then won with probability cos²(π/8) ≈ 85.4 percent.",
          "Link back to the Bell test: the win probability of the game equals 1/2 + S/8, so S = 2√2 gives 1/2 + 0.3536 = 0.8536. A classical S of at most 2 gives 3/4.",
        ],
        formula: ["win probability = 1/2 + S/8", "classical: S ≤ 2 → 75%", "quantum: S = 2√2 → cos²(π/8) ≈ 85.36%"],
      },
      {
        h: "Playing it in the lab",
        list: [
          "Open the CHSH game tab with Φ+ and no noise. Choose the quantum strategy and play 10,000 rounds. The win rate lands near 85 percent.",
          "Choose “Classical: always answer 0”. The win rate is near 75 percent.",
          "Raise the depolarising noise until the quantum win rate drops below 75 percent. This happens when v falls below 1/√2, the same threshold as the Bell violation.",
        ],
      },
      {
        h: "Why this version matters",
        p: [
          "Framing it as a game removes the physics from the statement: the claim is purely about winning rates, so any reader can see that shared entanglement gives a strictly better outcome than shared classical randomness. The same idea appears in cryptography, where the winning rate in a game like this can certify that devices are behaving quantumly, even if you do not trust them.",
        ],
      },
    ],
    tryIt: [{ label: "Play the game in the lab", href: "/entanglement-visualizer" }],
    faq: [
      { q: "Could the players cheat by sending a signal?", a: "If they could communicate they could win every round, which is why the game forbids it. The quantum advantage holds with no communication at all." },
      { q: "Is 85.4 percent the best possible?", a: "Yes for quantum mechanics: it is Tsirelson’s bound. Hypothetical theories with stronger correlations could win more, but no one has found evidence for them." },
    ],
    related: ["bell-inequality-and-chsh", "making-and-using-entanglement"],
  },
  {
    slug: "no-faster-than-light-messages",
    title: "Why entanglement cannot send messages faster than light",
    summary: "What Bob sees on his own never changes with Alice’s choice. The pattern appears only when they compare notes by ordinary means.",
    minutes: 6,
    sections: [
      {
        h: "The tempting idea",
        p: [
          "If Alice’s choice of measurement seems to affect Bob’s result instantly, could she encode a message in her choice? She cannot, and the lab shows why in one table.",
        ],
      },
      {
        h: "Bob’s results look the same whatever Alice does",
        p: [
          "The table lists the chance that Alice sees +1 for a Bell pair, for several choices of Bob’s angle. It is 50 percent every time. Bob’s own chance is also 50 percent for every angle Alice chooses. Neither person’s results, taken alone, depend on what the other did.",
        ],
        table: "marginals",
      },
      {
        h: "The correlation lives in the comparison",
        p: [
          "The correlation between their lists is real, but you can only see it by putting the two lists side by side. That requires sending one list to the other person by a normal channel, which travels no faster than light. Until then, each person holds a random string.",
          "Physicists call this the no-signalling property. It is built into quantum mechanics: the reduced state of Bob’s qubit does not depend on what Alice measures.",
        ],
        callout: "The Measure tab shows both people’s own +1 rates beside the joint table. The own rates stay at 50 percent as you move the sliders. Only the joint table changes.",
      },
      {
        h: "Why Bell violations still matter",
        p: [
          "A Bell violation rules out local hidden-variable explanations, but because of no-signalling it cannot be used to communicate. The two facts are compatible: correlations stronger than any local model, with no ability to transmit information.",
        ],
      },
      {
        h: "What entanglement does allow",
        list: [
          "Teleportation: transferring an unknown qubit state, but only with two classical bits sent by ordinary means.",
          "Superdense coding: sending two classical bits by physically sending one qubit, when a pair is shared in advance.",
          "Key distribution that is secure because an eavesdropper’s measurements disturb the correlations.",
        ],
      },
    ],
    tryIt: [{ label: "Watch the single-party rates in the lab", href: "/entanglement-visualizer" }, { label: "Myth: entanglement sends messages instantly", href: "/myths/entanglement-faster-than-light-messages" }, { label: "Teleportation lesson", href: "/learn/quantum-teleportation-lesson" }],
    faq: [
      { q: "What if Alice could force her result to be +1?", a: "She cannot. Her result is random. Controlling only her setting is not enough to steer Bob’s statistics." },
      { q: "Does relativity forbid entanglement?", a: "No. Entanglement fits within relativity because no usable signal is sent." },
    ],
    related: ["bell-inequality-and-chsh", "making-and-using-entanglement"],
  },
  {
    slug: "ghz-w-states-and-monogamy",
    title: "Three qubits: GHZ, W and the monogamy of entanglement",
    summary: "Two kinds of three-way entanglement that behave very differently when you lose a qubit or measure one.",
    minutes: 9,
    sections: [
      {
        h: "Two states, two behaviours",
        p: [
          "With three qubits there are two genuinely different kinds of entanglement that cannot be converted into one another by local operations assisted by classical communication, as shown by Dür, Vidal and Cirac in 2000. Their representatives are the GHZ state, (|000⟩ + |111⟩)/√2, named for Greenberger, Horne and Zeilinger, and the W state, (|001⟩ + |010⟩ + |100⟩)/√3.",
          "The Three qubits tab compares them directly. The numbers in the table are computed by the same code.",
        ],
        table: "three",
      },
      {
        h: "Lose a qubit",
        p: [
          "Throw one qubit of the GHZ state away, which in practice means it is lost to the environment. The remaining two are left in the classical mix ½|00⟩⟨00| + ½|11⟩⟨11| with no entanglement at all. The entire GHZ entanglement was in the three-way link, and it is gone.",
          "Throw away one qubit of the W state and the remaining two still have a concurrence of 2/3. Dür, Vidal and Cirac note that the W state retains the most two-qubit entanglement possible when any one qubit is traced out. W entanglement is spread across pairs and survives the loss. That is why W-type states are considered more robust against particle loss.",
        ],
      },
      {
        h: "Measure a qubit",
        p: [
          "Measure one GHZ qubit in the 0/1 basis and the other two collapse to |00⟩ or |11⟩: a product state. Measure it in the plus/minus basis and the other two end up in a Bell state with full entanglement. So the entanglement is destroyed or kept depending on how you look, an effect sometimes called entanglement being “localised”.",
          "For the W state, a 0/1 measurement gives a Bell-type pair with probability 2/3 and a product state with probability 1/3. A plus/minus measurement leaves partial entanglement either way.",
        ],
      },
      {
        h: "Monogamy",
        p: [
          "A qubit cannot be maximally entangled with two different partners at once. If A and B form a Bell pair, then C cannot be entangled with either, and the table’s last row shows exactly that: the pair concurrence for A–C is 0.",
          "Coffman, Kundu and Wootters made this exact in 2000, and showed that the leftover three-way tangle is the same whichever qubit is chosen as A. The entanglement between one qubit and the rest of the system, written as the squared concurrence C², is at least the sum of the squared concurrences with each other qubit separately. The leftover is the 3-tangle: 1 for GHZ and 0 for W, with the table above computed from these formulas.",
        ],
        formula: ["C²(A | BC) ≥ C²(AB) + C²(AC)", "3-tangle = C²(A | BC) − C²(AB) − C²(AC)"],
      },
      {
        h: "Why monogamy matters",
        list: [
          "It limits what an eavesdropper can know in quantum key distribution: the more strongly Alice and Bob are entangled, the less any third party can be.",
          "It shapes the design of error-correcting codes, where information is spread across many qubits.",
          "It has been used as an analogy in discussions of black-hole physics, though that is a research topic and not settled.",
        ],
      },
    ],
    tryIt: [{ label: "Open the Three qubits tab", href: "/entanglement-visualizer" }, { label: "Build a GHZ state", href: "/circuit-builder/examples#ghz-state" }],
    faq: [
      { q: "Which is better, GHZ or W?", a: "Neither. GHZ is better for tests of strong non-classical behaviour and some sensing tasks. W is more resilient to losing a particle. The best choice depends on the task." },
      { q: "How many types of entanglement exist for four qubits?", a: "More than two, and the classification grows quickly with the number of qubits." },
    ],
    related: ["measuring-entanglement", "making-and-using-entanglement"],
  },
  {
    slug: "measuring-entanglement",
    title: "How entangled is it? Concurrence, ebits, purity and noise",
    summary: "The numbers the lab reports, how they are computed, and why a noisy state can be entangled without ever violating CHSH.",
    minutes: 10,
    sections: [
      {
        h: "Concurrence",
        p: [
          "Wootters showed in 1998, in the sources, that for any state of two qubits, pure or mixed, a single number called concurrence tells you how entangled it is. It ranges from 0 for a separable state to 1 for a maximally entangled one, and the state is entangled exactly when it is above 0. For the partly entangled state cos α|00⟩ + sin α|11⟩, the concurrence is sin 2α. The lab checks this against a numerical calculation.",
        ],
      },
      {
        h: "Ebits",
        p: [
          "The “entanglement of formation” converts concurrence into ebits, the number of Bell pairs needed to make the state by local operations. It is 1 ebit for a Bell state and 0 for a product. The conversion uses the binary entropy function and is exact for two qubits.",
        ],
      },
      {
        h: "Purity",
        p: [
          "Purity is the sum of the squared probabilities in the eigenbasis: 1 for a pure state, 1/2 for a single qubit that is completely random, 1/4 for two qubits that are completely random. For a pure two-qubit state, the purity of one qubit by itself tells you the entanglement, since the whole is pure and any impurity of a part must come from entanglement with the rest.",
        ],
      },
      {
        h: "Noise: two ways to lose it",
        p: [
          "Real entangled pairs are never perfect. Two simple models in the lab capture different failures. Depolarising noise mixes the Bell state with random noise, controlled by a visibility v between 0 and 1. Dephasing of one qubit destroys the phase relationship but leaves the 0/1 correlations intact, controlled by a coherence γ.",
          "The table lists values for a depolarised Bell state. The entanglement exists while v exceeds 1/3, the concurrence being (3v − 1)/2. The largest CHSH value is 2√2·v, which exceeds 2 only when v is above 1/√2, about 0.707. Between 1/3 and 0.707 the state is entangled, but no CHSH test can reveal it. Werner, in the sources, gave the first states of this kind in 1989: states with Einstein-Podolsky-Rosen correlations that still satisfy every Bell inequality of the type he considered. The checking guide confirms with a free search over all measurement directions that no CHSH value above 2 exists at v = 0.5 and 0.6.",
        ],
        table: "werner",
      },
      {
        h: "What this tells us",
        list: [
          "A CHSH test is a sufficient test for entanglement, not a necessary one. Failing it proves nothing.",
          "Experiments typically certify entanglement more easily by measuring the fidelity with a Bell state: for two qubits, a fidelity above 1/2 with a maximally entangled state proves entanglement. For the depolarised Bell state the fidelity is (1 + 3v)/4, which passes 1/2 exactly at v = 1/3.",
          "Dephasing behaves differently: the CHSH ceiling for a dephased Bell state is 2√(1 + γ²), above 2 for any γ above 0, so in that model a Bell test can reveal even small amounts of entanglement.",
        ],
      },
      {
        h: "Time",
        p: [
          "If coherence decays as e^(−t/T), the depolarising thresholds correspond to t = 0.35 T for losing the CHSH violation and t = 1.10 T for losing entanglement altogether. This is a toy model, and real devices decay in more complicated ways, but it explains why experiments race against the clock.",
        ],
        callout: "Concurrence here is computed by numerically finding eigenvalues of a four-by-four matrix. Values below 0.00001 are shown as exactly 0.",
      },
    ],
    tryIt: [{ label: "Slide the noise in the lab", href: "/entanglement-visualizer" }, { label: "Two-qubit entanglement calculator", href: "/calculators/two-qubit-entanglement-calculator" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }],
    faq: [
      { q: "Can entanglement disappear suddenly?", a: "Yes. For some noise models entanglement reaches exactly zero at a finite time, even while the coherence is still decaying smoothly. The depolarising model shows this at v = 1/3." },
      { q: "Is more entanglement always better?", a: "Not necessarily. Many algorithms use only a modest amount, and too much entanglement between the wrong qubits can make classical simulation of a circuit harder, which is a separate question from usefulness." },
    ],
    related: ["what-is-entanglement", "ghz-w-states-and-monogamy"],
  },
  {
    slug: "making-and-using-entanglement",
    title: "Making and using entanglement: from Bell pairs to quantum networks",
    summary: "How entangled pairs are produced, what they are used for, and why they are so fragile.",
    minutes: 8,
    sections: [
      {
        h: "How pairs are made",
        list: [
          "Gates: in a quantum computer, a Hadamard followed by a CNOT, or a native two-qubit gate on the hardware, creates a Bell pair from two qubits.",
          "Photons: a nonlinear crystal can convert one photon into a pair whose properties are entangled, a process called spontaneous parametric down-conversion. Many Bell-test experiments use it.",
          "Ions and atoms: shared motion or controlled interactions entangle trapped ions and neutral atoms.",
          "Solid-state spins: electron spins can be entangled through photons they emit, which was done in the 2015 Delft experiment of Hensen and colleagues.",
        ],
      },
      {
        h: "What entanglement is used for",
        list: [
          "Quantum teleportation: transferring an unknown qubit state with a shared pair and two classical bits.",
          "Superdense coding: two classical bits per transmitted qubit, with a pair prepared in advance.",
          "Quantum key distribution: Artur Ekert proposed in 1991 a scheme in which Bell’s theorem is used to test for eavesdropping, so that a Bell violation certifies that no eavesdropper has learned the key.",
          "Entanglement swapping: if A is entangled with B and C with D, a joint measurement on B and C entangles A and D, which extends entanglement through a chain. This is the idea behind quantum repeaters.",
          "Error correction: logical qubits are highly entangled states of many physical qubits.",
          "Algorithms: entanglement between qubits is present in the intermediate states of most known quantum algorithms.",
        ],
      },
      {
        h: "Why it is hard to keep",
        p: [
          "Every interaction with the environment can entangle a qubit with something else, which, by monogamy, takes entanglement away from the intended partner. This is decoherence. The noise models in the lab are the simplest versions, and the Measures tab shows how fast they can erase the useful part.",
          "For photons, loss in fibre is the main problem: the longer the fibre the fewer pairs arrive. That is why networks need repeaters or satellites, and why much current research is on memories that can hold entanglement while a chain is built.",
        ],
      },
      {
        h: "What to try in the builder",
        list: [
          "Teleportation: the three-qubit example in the Circuit Builder uses a Bell pair as the resource.",
          "Superdense coding: the Circuit Builder example sends two bits with one qubit.",
          "GHZ: add noise in the Circuit Builder’s shots tab and watch the wrong outcomes appear.",
        ],
      },
      {
        h: "Where the research stands",
        p: [
          "Entanglement has been demonstrated across many platforms and distances, and small networks of entangled nodes exist in laboratories. Large-scale, practical quantum networks are still a research goal. Check recent literature and news for current records, since claims in this area change quickly.",
        ],
      },
    ],
    tryIt: [{ label: "Open the Entanglement Lab", href: "/entanglement-visualizer" }, { label: "Teleportation in the Circuit Builder", href: "/circuit-builder/examples#quantum-teleportation" }, { label: "Superdense coding", href: "/circuit-builder/examples#superdense-coding" }, { label: "Dictionary: entanglement swapping", href: "/dictionary/entanglement-swapping" }, { label: "Networking lesson", href: "/learn/quantum-networking-fundamentals" }],
    faq: [
      { q: "Does using up entanglement destroy it?", a: "In teleportation and superdense coding the pair is consumed. It is a resource, spent when used." },
      { q: "Can entanglement be stored?", a: "Yes, in quantum memories, but only for a limited time that depends on the platform and its coherence." },
    ],
    related: ["no-faster-than-light-messages", "ghz-w-states-and-monogamy"],
  },
  {
    slug: "check-the-entanglement-lab",
    title: "Checking every number against Qiskit",
    summary: "Two scripts, one that runs the lab’s own engine and one that rebuilds every state in Qiskit and recomputes concurrence, CHSH values, the game, the noise thresholds and the three-qubit table independently.",
    minutes: 8,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "The lab computes concurrence by finding the eigenvalues of a four-by-four matrix with its own root finder, the largest CHSH value from the correlation matrix, the best measurement angles by a grid search in one plane, and the three-qubit numbers from partial traces written out by hand. Each of these is easy to get slightly wrong: a basis written in the wrong order, a missing spin flip or a search that misses the best angle would still give numbers between 0 and 1, or between 2 and 2√2, that look right.",
          "So the numbers were checked against code written for other purposes. The first script, check_lab.mjs, compiles the lab’s engine with the TypeScript compiler and prints the seven states, the depolarised and dephased Bell pairs, the correlations and single-party rates, the CHSH values, the game, the seeded rounds and the three-qubit table, and writes them to lab.json.",
          "The second script, check_python.py, rebuilds every state as a Qiskit density matrix and uses Qiskit’s own functions for concurrence, entanglement of formation, purity and partial traces. It computes correlations as expectation values of Pauli operators, finds the largest CHSH value with SciPy by letting all four measurement directions move freely on the whole sphere, and counts the sixteen classical strategies by brute force.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: ["The script compiles the engine and its seeded random-number generator, and calls the same functions that the tabs and tables call. It runs in about a second."],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: ["The Python script reads lab.json only to compare, and stops at the first disagreement. It runs in a few seconds."],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. It needs Qiskit, NumPy and SciPy (pip install qiskit numpy scipy)." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "Every density matrix the lab builds is the one Qiskit builds, after allowing for Qiskit’s habit of numbering qubits from the right.",
          "Concurrence, entanglement of formation, the purity of the pair and of each qubit, and the Horodecki maximum of CHSH agree for all seven states to better than 10⁻⁷. The largest difference comes from the lab’s own eigenvalue routine and is far below anything the page displays. The partly entangled state has concurrence sin 2α at five angles, as the measures guide says.",
          "For the depolarised Bell pair, the concurrence is (3v − 1)/2 above v = 1/3, the largest CHSH value is 2√2 v and the fidelity with Φ+ is (1 + 3v)/4, at eleven values of v. For the dephased pair, the concurrence is γ and the largest CHSH value is 2√(1 + γ²).",
          "At v = 0.5 and 0.6, where the state is entangled, a free search over all measurement directions on the whole sphere, not only the plane the lab searches, finds no CHSH value above 2. That is the statement that a Bell test can miss entanglement, checked directly.",
          "For Φ+ the correlation is exactly cos(a − b) on a grid of angles. Alice’s chance of +1 is 1/2 whatever Bob measures, and her reduced state after any measurement of Bob’s is still the completely random state, which is no-signalling in matrix form.",
          "The best over the sixteen fixed classical strategies is S = 2 and a win rate of 3/4. The quantum strategy wins cos²(π/8) = 0.853553, which is 1/2 + S/8 with S = 2√2, and with noise the win rate crosses 3/4 exactly at v = 1/√2.",
          "The lab’s best-angle search in one plane finds the same maximum as the free search over the whole sphere for Φ+, the partly entangled state, the product state and the classical mix.",
          "The seeded rounds of the Measure tab pass a chi-squared test against the exact probabilities, with values of 0.2 to 0.9 where 16.3 would be the 99.9 percent point.",
          "For GHZ, W and a Bell pair with a spare qubit, the squared concurrence of one qubit against the rest, computed as 4 det ρ_A, the pair concurrences, the 3-tangle and the effect of measuring one qubit in either basis all agree. The 3-tangle is 1 for GHZ and 0 for W, and one pair of the W state keeps concurrence 2/3.",
        ],
      },
      {
        h: "What the check found",
        p: [
          "No mistake in the lab. One limitation was worth knowing about: Qiskit’s concurrence function, given a pure state, uses a shortcut that takes a square root of a number that rounding can push slightly below zero, and it returned ‘not a number’ for one of the three-qubit cases. The script computes pure-state concurrence directly from the amplitudes instead, as 2|ad − bc|, which is Wootters’ definition for a pure state.",
        ],
      },
      {
        h: "What the check does not cover",
        list: [
          "The drawings and animations in the tabs. Only the numbers behind them are checked.",
          "Real experiments. Both scripts compute ideal quantum mechanics, with the two simple noise models the lab offers.",
          "The time thresholds 0.35 T and 1.10 T beyond the arithmetic ln √2 and ln 3. They belong to a toy model of exponential decay, as the measures guide says.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the best CHSH value with the concurrence as you add noise", href: "/entanglement-visualizer" },
      { label: "Guide: how entangled is it?", href: "/entanglement-visualizer#measuring-entanglement" },
      { label: "Two-qubit entanglement calculator", href: "/calculators/two-qubit-entanglement-calculator" },
    ],
    faq: [
      { q: "Why search over the whole sphere?", a: "The lab searches for the best CHSH angles in one plane. If the true maximum needed directions outside it, the lab would understate it. The free search shows that, for these states, it does not." },
      { q: "Did the check find a mistake in the lab?", a: "No. Every number agreed. It did find a limitation in a Qiskit function for pure states, and the script avoids it." },
      { q: "What is 4 det ρ_A?", a: "For a pure three-qubit state, the squared concurrence of qubit A against the other two. Coffman, Kundu and Wootters call it the tangle." },
      { q: "Can I run the check myself?", a: "Yes. Both scripts and their outputs are above, unedited." },
    ],
    related: ["measuring-entanglement", "bell-inequality-and-chsh", "what-the-entanglement-sources-say"],
  },
  {
    slug: "what-the-entanglement-sources-say",
    title: "What the sources say",
    summary: "The twelve papers, reviews and announcements behind this page, from the 1935 puzzle to the 2015 loophole-free tests, and what each one reports.",
    minutes: 8,
    sections: [
      {
        h: "How this list was made",
        p: [
          "An earlier version of this page listed ten references, most without saying what in them supported which statement, and one callout told readers to check the experiments themselves. Every source below was opened for this version, at the abstract, the full text where it is free, or the publisher’s page, and the guides now give the numbers the sources report.",
        ],
      },
      {
        h: "The question and the inequality",
        list: [
          "Einstein, Podolsky and Rosen, 1935, and Bell, 1964, as an APS News history article recounts them. Einstein, Podolsky and Rosen used a thought experiment to argue that quantum mechanics was correct but incomplete. Bell’s paper, On the Einstein Podolsky Rosen Paradox, appeared in November 1964 in the journal Physics Physique Физика and puts a limit on local hidden-variable theories that quantum correlations can exceed.",
          "Fraser and Sanders, a review of loophole-free Bell tests. Under local realism the CHSH statistic satisfies |S| ≤ 2, while in quantum mechanics |S| ≤ 2√2, a bound the review attributes to Cirel’son (Tsirelson) in 1980. It describes the detection loophole, the locality loophole, and the experiment of Aspect, Dalibard and Roger in 1982 that first varied the analyser settings in time.",
        ],
      },
      {
        h: "The experiments",
        list: [
          "The Nobel Prize in Physics 2022 press release. Aspect, Clauser and Zeilinger, for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science. Clauser’s measurements clearly violated a Bell inequality, Aspect closed an important loophole by switching the settings after each pair had left its source, and Zeilinger’s group demonstrated teleportation.",
          "Hensen and colleagues, Delft, 2015. Entangled electron spins 1.3 km apart, efficient readout closing the detection loophole and fast random settings closing the locality loophole, 245 trials, S = 2.42 ± 0.20, with a p-value of 0.039 against local realism.",
          "Giustina and colleagues, Vienna, 2015. Entangled photons with fast setting generation and highly efficient superconducting detectors, closing the most significant loopholes together, with a probability under local realism of at most 3.74 × 10⁻³¹, an effect of 11.5 standard deviations.",
          "Shalm and colleagues, NIST, 2015. Polarisation-entangled photons from down-conversion, with the locality, freedom-of-choice and detection loopholes addressed, and a smallest p-value of 5.9 × 10⁻⁹.",
        ],
      },
      {
        h: "Measuring entanglement",
        list: [
          "Wootters, 1998. The concurrence of a pure state, C = |⟨ψ|ψ̃⟩| with ψ̃ the spin-flipped state, its extension to mixed states of two qubits, and the entanglement of formation as a function of C. The lab’s concurrence and ebits come from these formulas.",
          "Horodecki, Horodecki and Horodecki, 1995, as restated in their 1996 paper on teleportation and Bell inequalities. The largest CHSH value of a two-qubit state is 2√M(ρ), where M is the sum of the two largest eigenvalues of TᵀT and T is the correlation matrix. The lab’s ‘best CHSH’ is this formula.",
          "Werner, 1989. Classically correlated states satisfy all generalised Bell inequalities, but the converse is false: the paper gives states with Einstein-Podolsky-Rosen correlations that still satisfy them. The depolarised Bell pair between v = 1/3 and v = 1/√2 is the two-qubit example the lab shows.",
        ],
      },
      {
        h: "Three qubits and cryptography",
        list: [
          "Coffman, Kundu and Wootters, 2000. The tangle between A and B plus the tangle between A and C cannot exceed the tangle between A and the pair BC, and the remainder, a three-way tangle, is the same whichever qubit is chosen as A.",
          "Dür, Vidal and Cirac, 2000. Three qubits can be entangled in two inequivalent ways, represented by GHZ and W, which cannot be converted into each other even with a nonzero probability of success. The W state retains maximal two-qubit entanglement when any one qubit is traced out.",
          "Ekert, 1991. A key distribution scheme in which Bell’s theorem is used to test for eavesdropping.",
        ],
      },
      {
        h: "What no source here gives",
        list: [
          "The details of the 1970s and 1980s experiments beyond what the Nobel press release and the review say.",
          "Current records for distance or rate in quantum networks, which change quickly.",
          "Any claim about which interpretation of quantum mechanics is right. The sources establish the violation, not its meaning.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Hensen et al., 2015", href: "/research/hensen-loophole-free-bell-test-2015" },
      { label: "Research: Ekert, 1991", href: "/research/ekert-quantum-cryptography-bell-1991" },
      { label: "People: John Bell", href: "/people/john-bell" },
    ],
    faq: [
      { q: "Why is the Delft S value only 2.42 when quantum mechanics allows 2.83?", a: "The experiment was built to close the loopholes, and with only 245 trials its uncertainty was ±0.20. What it showed is S above 2 with every main loophole closed at once, not a value near the maximum." },
      { q: "Is a p-value of 0.039 convincing?", a: "On its own it is modest, which is why the two photon experiments that followed with far smaller p-values mattered." },
      { q: "Who proved the 2√2 bound?", a: "Boris Tsirelson, whose name is also spelled Cirel’son, in 1980, as the Fraser and Sanders review records." },
      { q: "Why cite a review instead of the 1969 CHSH paper?", a: "The original could not be opened for this version. The review states the inequality and its quantum bound." },
    ],
    related: ["bell-inequality-and-chsh", "measuring-entanglement", "check-the-entanglement-lab"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
