import type { Reference } from "@/lib/content/gatesGuide";

export const ANNEAL_REVIEWED = "17 December 2026";

export type ASection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "problems" | "success" | "sa" | "scaling";
};

export type AnnealGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ASection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "T. Kadowaki and H. Nishimori, “Quantum annealing in the transverse Ising model,” Physical Review E 58, 5355 (1998), DOI 10.1103/PhysRevE.58.5355, arXiv:cond-mat/9804280", url: "https://arxiv.org/abs/cond-mat/9804280", note: "Read the abstract. Quantum fluctuations, a transverse field that is lowered over time the way temperature is lowered in simulated annealing, drive transitions between states; for small systems solved exactly, the quantum version reached the ground state with much higher probability than thermal annealing with the same schedule in almost all cases." },
  { label: "M. W. Johnson et al., “Quantum annealing with manufactured spins,” Nature 473, 194–198 (2011), DOI 10.1038/nature10012", url: "https://www.nature.com/articles/nature10012", note: "Read the abstract. Eight superconducting flux qubits with programmable couplings; the authors separate quantum from classical thermal annealing by how the time at which the dynamics freeze depends on temperature. Some authors worked for D-Wave Systems." },
  { label: "E. Farhi, J. Goldstone, S. Gutmann and M. Sipser, “Quantum computation by adiabatic evolution,” arXiv:quant-ph/0001106 (2000)", url: "https://arxiv.org/abs/quant-ph/0001106", note: "Read the abstract. The evolution time depends on the minimum gap between the two lowest levels; the authors could not estimate the gap in general, but for some symmetric special cases the algorithm runs in polynomial time." },
  { label: "T. Albash and D. A. Lidar, “Adiabatic quantum computation,” Reviews of Modern Physics 90, 015002 (2018), DOI 10.1103/RevModPhys.90.015002, arXiv:1611.04471", url: "https://arxiv.org/abs/1611.04471", note: "Read the abstract. A review of closed-system adiabatic computation: several versions of the adiabatic theorem, algorithms with speedups, proofs of universality, and a detailed discussion of stoquastic adiabatic computation with its obstacles and possible fixes." },
  { label: "D. Aharonov, W. van Dam, J. Kempe, Z. Landau, S. Lloyd and O. Regev, “Adiabatic quantum computation is equivalent to standard quantum computation,” arXiv:quant-ph/0405098 (2004)", url: "https://arxiv.org/abs/quant-ph/0405098", note: "Read the abstract. Any quantum algorithm can be simulated efficiently by an adiabatic computation, so the two models are polynomially equivalent, also with particles on a two-dimensional grid with nearest-neighbour interactions." },
  { label: "T. F. Rønnow, Z. Wang, J. Job, S. Boixo, S. V. Isakov, D. Wecker, J. M. Martinis, D. A. Lidar and M. Troyer, “Defining and detecting quantum speedup,” Science (2014), DOI 10.1126/science.1252319, arXiv:1401.2910", url: "https://arxiv.org/abs/1401.2910", note: "Read the abstract. A D-Wave Two device with up to 503 qubits on random spin-glass instances, compared with simulated classical and quantum annealers: no evidence of speedup over the whole set, inconclusive results on subsets, and no ruling out of speedup for other problem classes." },
  { label: "S. Bravyi, D. P. DiVincenzo, R. I. Oliveira and B. M. Terhal, “The complexity of stoquastic local Hamiltonian problems,” arXiv:quant-ph/0606140 (2006)", url: "https://arxiv.org/abs/quant-ph/0606140", note: "Read the abstract. For Hamiltonians whose off-diagonal entries are real and non-positive, the local Hamiltonian problem is in the class AM and its 2-local version is MA-hard; with a polynomial gap promise it is in PostBPP, and so is stoquastic adiabatic computation." },
];

const DEMO = `import numpy as np
from scipy.linalg import expm

X = np.array([[0.0, 1.0], [1.0, 0.0]])
Z = np.diag([1.0, -1.0])
I2 = np.eye(2)

def op(m, q, n):
    out = np.array([[1.0]])
    for k in range(n):
        out = np.kron(out, m if k == q else I2)
    return out

n = 5
edges = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
HB = -sum(op(X, q, n) for q in range(n))
HP = sum(op(Z, i, n) @ op(Z, j, n) for i, j in edges)
E = np.diag(HP)
ground = np.where(E < E.min() + 1e-9)[0]
print("lowest energy", E.min(), "with", len(ground), "states")

def success(T, steps=400):
    psi = np.ones(2 ** n, complex) / np.sqrt(2 ** n)
    for k in range(steps):
        s = (k + 0.5) / steps
        psi = expm(-1j * (T / steps) * ((1 - s) * HB + s * HP)) @ psi
    return float(np.sum(np.abs(psi[ground]) ** 2))

for T in (2, 10, 40):
    print(T, round(success(T), 6))

def gap(s):
    w = np.linalg.eigvalsh((1 - s) * HB + s * HP)
    return w[1] - w[0]
print("full-spectrum gap at s=0:", round(gap(0.0), 4), " s=0.5:", round(gap(0.5), 4))`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["annealing", "linalg", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "\\.\\/(\\w+)"/g, 'from "./$1.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const A = await import(process.cwd() + "/_chk/annealing.mjs");
const L = await import(process.cwd() + "/_chk/linalg.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const ALL = [...A.PRESETS.map((p) => ({ id: p.id, p: p.problem })), { id: "ring5u", p: A.RING5_UNWEIGHTED }];
const steps = (T) => Math.min(3000, Math.max(300, Math.round(25 * T)));
lab.problems = ALL.map(({ id, p }) => ({ id, n: p.n, h: p.h, J: p.J }));
// Problem table
lab.ptable = ALL.map(({ id, p }) => { const b = A.bruteForce(p), g = A.gapScan(p, 40), t90 = A.timeToTarget(p, 0.9);
  const r = { id, e0: b.e0, grounds: b.ground.length, cgap: b.gap, mingap: g.minGap, at: g.at, d: g.d, t90, inv: 1 / g.minGap ** 2 };
  console.log(\`P \${id} e0 \${b.e0.toFixed(4)} grounds \${r.grounds} cgap \${b.gap.toFixed(4)} mingap \${g.minGap.toFixed(6)} at \${g.at.toFixed(3)} d \${g.d} t90 \${t90 === null ? "null" : t90.toFixed(2)} inv \${r.inv.toFixed(2)} ratio \${t90 ? (t90 * g.minGap ** 2).toFixed(2) : "-"}\`); return r; });
// gap at s=0 and s=1 in sector, and full
for (const { id, p } of ALL) { const g = A.gapScan(p, 40); console.log(\`G \${id} gap s=0 \${g.gap[0].toFixed(4)} s=1 \${g.gap[40].toFixed(4)}\`); }
// Success table
const TS = [2, 5, 10, 20, 40, 80, 160];
lab.success = ALL.map(({ id, p }) => ({ id, v: TS.map((T) => A.anneal(p, T, steps(T)).success) }));
lab.success.forEach((r) => console.log(\`S \${r.id} \` + r.v.map((x, i) => \`T\${TS[i]}:\${(100 * x).toFixed(1)}\`).join(" ")));
// SA table
const SW = [1, 5, 20, 100, 500];
lab.sa = ALL.map(({ id, p }) => ({ id, v: SW.map((s) => A.simulatedAnnealing(p, s, 400, 5)) }));
lab.sa.forEach((r) => console.log(\`SA \${r.id} \` + r.v.map((x, i) => \`\${SW[i]}:\${(100 * x).toFixed(1)}\`).join(" ")));
// Engine checks
const u = A.RING5_UNWEIGHTED, fc = A.PRESETS[3].problem;
lab.engU = [2, 10, 40].map((T) => A.anneal(u, T, 400).success);
lab.engF = [2, 10, 40].map((T) => A.anneal(fc, T, 1600).success);
lab.conv = [100, 400, 1600].map((n) => A.anneal(u, 10, n).success);
console.log("E unweighted 400 steps", lab.engU.map((x) => x.toFixed(6)).join(" "));
console.log("E field 1600 steps", lab.engF.map((x) => x.toFixed(6)).join(" "));
console.log("E conv T=10", lab.conv.map((x) => x.toFixed(8)).join(" "));
// population traces
const g6 = A.PRESETS[1].problem, tr = A.anneal(g6, 20, steps(20), 20).trace;
console.log("TR graph6 T=20", tr.filter((x) => [0.1, 0.5, 1].some((s) => Math.abs(x.s - s) < 1e-9)).map((x) => \`s=\${x.s}:\${(100 * x.pop).toFixed(1)}\`).join(" "));
console.log("TR field T=20 end", (100 * A.anneal(fc, 20, steps(20)).success).toFixed(1));
lab.trace = tr;
// Scaling
lab.scaling = [3, 4, 5].map((n) => { const s = A.gapStats(n, 12, 100, true);
  const inst = s.gaps.map((g, k) => { const p = A.randomProblem(n, 100 + k, true), b = A.bruteForce(p), sc = A.gapScan(p, 40); return { seed: 100 + k, h: p.h, J: p.J, gap: g, at: sc.at, cgap: b.gap, t: s.times[k] }; });
  const g = s.gaps.slice().sort((a, b) => a - b), tt = s.times.filter((x) => x !== null).sort((a, b) => a - b);
  console.log(\`SC n=\${n} min \${g[0].toFixed(3)} med \${g[6].toFixed(3)} max \${g[11].toFixed(3)} medT \${tt[Math.floor(tt.length / 2)].toFixed(1)} fail \${12 - tt.length}\`);
  inst.forEach((x) => console.log(\`   seed \${x.seed} gap \${x.gap.toFixed(4)} at \${x.at.toFixed(3)} cgap \${x.cgap.toFixed(4)} t \${x.t === null ? "fail" : x.t.toFixed(1)}\`));
  return { n, inst }; });
// stoquastic positivity
let worst = 1;
for (const id of ["glass6", "field5", "ring5"]) { const p = ALL.find((x) => x.id === id).p;
  for (const s of [0.2, 0.5, 0.8]) { const H = A.hamiltonian(p, s), e = L.jacobi(H); let k = 0; e.values.forEach((v, i) => { if (v < e.values[k]) k = i; });
    const vec = e.vectors[k], sg = Math.sign(vec.reduce((a, b) => a + b, 0)), v = vec.map((x) => x * sg); const mn = Math.min(...v); worst = Math.min(worst, mn);
    console.log(\`ST \${id} s=\${s} min amplitude \${mn.toExponential(3)}\`); } }
lab.stoqWorst = worst;
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `P ring5 e0 -3.7000 grounds 2 cgap 0.2000 mingap 0.187198 at 0.925 d 1 t90 67.25 inv 28.54 ratio 2.36
P graph6 e0 -6.0500 grounds 2 cgap 0.6000 mingap 0.438072 at 0.725 d 1 t90 19.81 inv 5.21 ratio 3.80
P glass6 e0 -6.9069 grounds 2 cgap 1.4357 mingap 0.851331 at 0.600 d 1 t90 8.75 inv 1.38 ratio 6.34
P field5 e0 -4.2000 grounds 1 cgap 0.4000 mingap 0.130891 at 0.625 d 1 t90 159.00 inv 58.37 ratio 2.72
P ring5u e0 -3.0000 grounds 10 cgap 4.0000 mingap 0.000000 at 0.250 d 5 t90 1.95 inv 2.028240960365167e+31 ratio 0.00
G ring5 gap s=0 4.0000 s=1 0.2000
G graph6 gap s=0 4.0000 s=1 0.6000
G glass6 gap s=0 4.0000 s=1 1.4357
G field5 gap s=0 2.0000 s=1 0.4000
G ring5u gap s=0 0.0000 s=1 4.0000
S ring5 T2:22.8 T5:32.6 T10:43.9 T20:60.0 T40:78.5 T80:92.9 T160:99.2
S graph6 T2:24.2 T5:50.9 T10:70.5 T20:90.3 T40:99.4 T80:100.0 T160:100.0
S glass6 T2:27.6 T5:69.9 T10:93.0 T20:99.6 T40:100.0 T80:100.0 T160:100.0
S field5 T2:17.9 T5:32.7 T10:40.8 T20:47.8 T40:56.5 T80:72.2 T160:90.2
S ring5u T2:91.1 T5:99.5 T10:100.0 T20:100.0 T40:100.0 T80:100.0 T160:100.0
SA ring5 1:13.3 5:54.3 20:58.3 100:63.7 500:64.8
SA graph6 1:7.0 5:42.8 20:57.8 100:74.8 500:89.5
SA glass6 1:10.3 5:63.2 20:81.5 100:95.5 500:99.3
SA field5 1:6.8 5:26.0 20:36.0 100:46.0 500:58.3
SA ring5u 1:48.8 5:100.0 20:100.0 100:100.0 500:100.0
E unweighted 400 steps 0.910914 0.999529 0.999981
E field 1600 steps 0.179147 0.408025 0.565395
E conv T=10 0.99953782 0.99952854 0.99952796
TR graph6 T=20 s=0.1:4.2 s=0.5:29.0 s=1:90.3
TR field T=20 end 47.8
SC n=3 min 0.044 med 0.549 max 1.032 medT 15.2 fail 2
   seed 100 gap 1.0321 at 0.725 cgap 1.2133 t 4.9
   seed 101 gap 0.9485 at 0.525 cgap 1.9743 t 6.0
   seed 102 gap 0.0443 at 0.875 cgap 0.0783 t fail
   seed 103 gap 0.5159 at 0.525 cgap 1.3948 t 17.5
   seed 104 gap 0.5492 at 0.925 cgap 0.5709 t 13.8
   seed 105 gap 0.0553 at 0.875 cgap 0.0928 t fail
   seed 106 gap 0.9058 at 0.800 cgap 1.0182 t 6.4
   seed 107 gap 0.5576 at 0.850 cgap 0.6042 t 15.2
   seed 108 gap 0.4310 at 0.850 cgap 0.4734 t 23.6
   seed 109 gap 0.3950 at 0.775 cgap 0.4424 t 18.0
   seed 110 gap 0.1981 at 1.000 cgap 0.1981 t 82.3
   seed 111 gap 0.7070 at 0.500 cgap 1.2330 t 8.5
SC n=4 min 0.010 med 0.324 max 0.869 medT 27.6 fail 2
   seed 100 gap 0.2771 at 0.575 cgap 0.4866 t 38.4
   seed 101 gap 0.4852 at 0.550 cgap 1.1339 t 19.2
   seed 102 gap 0.5459 at 0.625 cgap 0.8719 t 12.3
   seed 103 gap 0.3575 at 0.625 cgap 0.5289 t 21.4
   seed 104 gap 0.8100 at 0.450 cgap 1.3565 t 7.7
   seed 105 gap 0.0675 at 0.950 cgap 0.0700 t 202.5
   seed 106 gap 0.3244 at 0.625 cgap 0.4542 t 27.6
   seed 107 gap 0.1019 at 1.000 cgap 0.1019 t fail
   seed 108 gap 0.1391 at 0.650 cgap 0.4308 t 105.0
   seed 109 gap 0.8686 at 0.350 cgap 2.6713 t 9.9
   seed 110 gap 0.0105 at 0.775 cgap 0.0528 t fail
   seed 111 gap 0.2391 at 0.550 cgap 0.4149 t 46.5
SC n=5 min 0.067 med 0.349 max 0.868 medT 43.1 fail 2
   seed 100 gap 0.3492 at 0.375 cgap 1.1485 t 43.1
   seed 101 gap 0.2481 at 0.450 cgap 1.1472 t 71.8
   seed 102 gap 0.5064 at 0.400 cgap 1.3126 t 24.4
   seed 103 gap 0.1866 at 0.425 cgap 0.5329 t 93.5
   seed 104 gap 0.4229 at 0.425 cgap 0.5193 t 28.2
   seed 105 gap 0.0665 at 1.000 cgap 0.0665 t fail
   seed 106 gap 0.1606 at 0.550 cgap 0.4452 t 84.8
   seed 107 gap 0.6689 at 0.350 cgap 1.3421 t 14.5
   seed 108 gap 0.0904 at 0.950 cgap 0.0951 t fail
   seed 109 gap 0.2214 at 0.500 cgap 0.5046 t 66.3
   seed 110 gap 0.8676 at 0.325 cgap 1.3679 t 10.0
   seed 111 gap 0.5929 at 0.925 cgap 0.6199 t 16.4
ST glass6 s=0.2 min amplitude 7.637e-2
ST glass6 s=0.5 min amplitude 1.594e-2
ST glass6 s=0.8 min amplitude 3.513e-4
ST field5 s=0.2 min amplitude 1.105e-1
ST field5 s=0.5 min amplitude 3.376e-2
ST field5 s=0.8 min amplitude 3.937e-4
ST ring5 s=0.2 min amplitude 1.251e-1
ST ring5 s=0.5 min amplitude 4.437e-2
ST ring5 s=0.8 min amplitude 3.986e-3`;

const CHECK_PY = `import json, sys
import numpy as np
from scipy.linalg import expm
from qiskit.quantum_info import SparsePauliOp

lab = json.load(open(sys.argv[1]))
X = np.array([[0., 1.], [1., 0.]]); I2 = np.eye(2)

def spins(n):
    z = np.arange(2 ** n)
    return np.array([1 - 2 * ((z >> (n - 1 - q)) & 1) for q in range(n)])  # qubit 0 = leftmost bit

def energies(p):
    n = p["n"]; S = spins(n)
    E = sum(p["h"][i] * S[i] for i in range(n)) + sum(w * S[i] * S[j] for i, j, w in p["J"])
    return np.asarray(E, float) + np.zeros(2 ** n)

def driver(n):
    HB = np.zeros((2 ** n, 2 ** n))
    for q in range(n):
        m = np.array([[1.]])
        for k in range(n): m = np.kron(m, X if k == q else I2)
        HB -= m
    return HB

def qiskit_problem(p):
    # A Pauli label's first character is the leftmost Kronecker factor of to_matrix(), which is the lab's qubit 0.
    n = p["n"]; terms = []
    for i, h in enumerate(p["h"]):
        if h: lbl = ["I"] * n; lbl[i] = "Z"; terms.append(("".join(lbl), h))
    for i, j, w in p["J"]:
        lbl = ["I"] * n; lbl[i] = "Z"; lbl[j] = "Z"; terms.append(("".join(lbl), w))
    return SparsePauliOp.from_list(terms).to_matrix().real

def H(p, s): return (1 - s) * driver(p["n"]) + s * np.diag(energies(p))

def even_proj(n):
    N = 2 ** n; cols = []
    for z in range(N // 2):
        v = np.zeros(N); v[z] = v[N - 1 - z] = 1 / np.sqrt(2); cols.append(v)
    return np.array(cols).T

def gap_scan(p, m=40):
    E = energies(p); e0 = E.min(); g = int(np.sum(E < e0 + 1e-9)); nofield = all(abs(x) < 1e-12 for x in p["h"])
    d = max(1, g // 2) if nofield else g
    P = even_proj(p["n"]) if nofield else None
    out = []
    for k in range(m + 1):
        s = k / m; M = H(p, s)
        if P is not None: M = P.T @ M @ P
        w = np.linalg.eigvalsh(M); out.append(w[d] - w[d - 1])
    k = int(np.argmin(out)); return out[k], k / m, out

def success(p, T, steps):
    n = p["n"]; HB = driver(n); E = energies(p); D = np.diag(E); ground = np.where(E < E.min() + 1e-9)[0]
    psi = np.ones(2 ** n, complex) / np.sqrt(2 ** n)
    for k in range(steps):
        s = (k + 0.5) / steps; psi = expm(-1j * (T / steps) * ((1 - s) * HB + s * D)) @ psi
    return float(np.sum(np.abs(psi[ground]) ** 2))

steps = lambda T: min(3000, max(300, round(25 * T)))
P = {p["id"]: p for p in lab["problems"]}
worst = {}
def rec(k, a, b): worst[k] = max(worst.get(k, 0), abs(a - b))

# 0. Qiskit check of the energy convention
for p in lab["problems"]:
    d = np.diag(qiskit_problem(p)); E = energies(p)
    rec("qiskit", 0, np.max(np.abs(d - E)))
print("0. Qiskit SparsePauliOp diagonal vs NumPy energies, max diff", f"{worst['qiskit']:.1e}")

# 1. Problem table
for r in lab["ptable"]:
    p = P[r["id"]]; E = energies(p); e0 = E.min(); g = int(np.sum(E < e0 + 1e-9)); higher = E[E > e0 + 1e-9]; cg = higher.min() - e0
    mg, at, _ = gap_scan(p)
    rec("e0", e0, r["e0"]); rec("cgap", cg, r["cgap"]); rec("mingap", mg, r["mingap"])
    if mg > 1e-3: rec("at", at, r["at"])  # a gap of zero has no meaningful position
    assert g == r["grounds"]
    line = f"1. {r['id']}: e0 {e0:.4f} grounds {g} cgap {cg:.4f} mingap {mg:.6f} at {at:.3f}"
    if r["t90"] is not None and r["id"] != "ring5u":
        hi = success(p, r["t90"], steps(r["t90"])); lo = success(p, 0.97 * r["t90"], steps(0.97 * r["t90"]))
        line += f" | t90 {r['t90']:.2f}: SciPy success there {hi:.4f}, at 0.97*t90 {lo:.4f}"
    print(line)
print("   max diffs:", {k: f"{worst[k]:.1e}" for k in ["e0", "cgap", "mingap", "at"]})

# 2. Success table
TS = [2, 5, 10, 20, 40, 80, 160]
for r in lab["success"]:
    v = [success(P[r["id"]], T, steps(T)) for T in TS]
    for a, b in zip(v, r["v"]): rec("success", a, b)
    print(f"2. {r['id']}: " + " ".join(f"{100*x:.1f}" for x in v))
print(f"   max |SciPy - lab| over the success table {worst['success']:.1e}")

# 3. Engine checks
u, f = P["ring5u"], P["field5"]
eu = [success(u, T, 400) for T in (2, 10, 40)]; ef = [success(f, T, 1600) for T in (2, 10, 40)]
print("3. unweighted 400 steps SciPy", " ".join(f"{x:.6f}" for x in eu), "| lab", " ".join(f"{x:.6f}" for x in lab["engU"]))
print("3. field chain 1600 steps SciPy", " ".join(f"{x:.6f}" for x in ef), "| lab", " ".join(f"{x:.6f}" for x in lab["engF"]))
# converged reference for the field chain at T=40
print("3. field chain T=40 with 6400 SciPy steps", f"{success(f, 40, 6400):.6f}")

# 4. Simulated annealing: my own vectorised Metropolis loop with NumPy's generator, 4000 runs per cell
rng = np.random.default_rng(1)
def sa(p, sweeps, runs=4000):
    E = energies(p); e0 = E.min(); n = p["n"]
    mags = [abs(w) for _, _, w in p["J"]] + [abs(x) for x in p["h"]]; mags = [m for m in mags if m > 0]; c = sum(mags) / len(mags)
    b0, b1 = 0.2 / c, 6 / c
    z = rng.integers(2 ** n, size=runs); e = E[z]
    for t in range(sweeps):
        beta = b0 + (b1 - b0) * t / max(1, sweeps - 1)
        for _ in range(n):
            zn = z ^ (1 << rng.integers(n, size=runs)); dE = E[zn] - e
            ok = (dE <= 0) | (rng.random(runs) < np.exp(-beta * np.maximum(dE, 0)))
            z = np.where(ok, zn, z); e = E[z]
    return float(np.mean(np.abs(e - e0) < 1e-9))
SW = [1, 5, 20, 100, 500]; zmax = 0
for r in lab["sa"]:
    v = [sa(P[r["id"]], s) for s in SW]
    for a, b in zip(v, r["v"]):
        se = np.sqrt(max(a * (1 - a), 1e-4) * (1 / 400 + 1 / 4000)); zmax = max(zmax, abs(a - b) / se)
    print(f"4. SA {r['id']}: " + " ".join(f"{100*x:.1f}" for x in v) + " | lab " + " ".join(f"{100*x:.1f}" for x in r["v"]))
print(f"   largest difference in standard errors {zmax:.2f}")

# 5. Scaling instances
for blk in lab["scaling"]:
    for x in blk["inst"]:
        p = {"n": blk["n"], "h": x["h"], "J": x["J"]}
        mg, at, _ = gap_scan(p); E = np.sort(energies(p))
        rec("scaling gap", mg, x["gap"]); rec("scaling at", at, x["at"]); rec("scaling cgap", E[1] - E[0], x["cgap"])
        if x["t"] is None:
            print(f"5. n={blk['n']} seed {x['seed']} not reached: SciPy success at T=256 {success(p, 256, 3000):.4f}, at T=320 {success(p, 320, 3000):.4f}")
        else:
            rec("t90", success(p, x["t"], steps(x["t"])), 0.9)
print(f"5. 36 instances: max gap diff {worst['scaling gap']:.1e}, position diff {worst['scaling at']:.1e}, classical gap diff {worst['scaling cgap']:.1e}; largest |SciPy success at the lab's time - 0.9| {worst['t90']:.4f}")

# 6. Stoquastic ground states
mn = (1, None)
for id_ in ["glass6", "field5", "ring5"]:
    for s in (0.2, 0.5, 0.8):
        w, V = np.linalg.eigh(H(P[id_], s)); v = V[:, 0] * np.sign(V[:, 0].sum())
        if v.min() < mn[0]: mn = (v.min(), (id_, s))
offd = max(H(P[i], 0.5)[~np.eye(2 ** P[i]["n"], dtype=bool)].max() for i in P)
print(f"6. stoquastic: smallest ground-state amplitude {mn[0]:.3e} at {mn[1]} (lab {lab['stoqWorst']:.3e}); largest off-diagonal element {offd:.1f}")`;

const CHECK_PY_OUT = `0. Qiskit SparsePauliOp diagonal vs NumPy energies, max diff 4.4e-16
1. ring5: e0 -3.7000 grounds 2 cgap 0.2000 mingap 0.187198 at 0.925 | t90 67.25: SciPy success there 0.9002, at 0.97*t90 0.8945
1. graph6: e0 -6.0500 grounds 2 cgap 0.6000 mingap 0.438072 at 0.725 | t90 19.81: SciPy success there 0.9006, at 0.97*t90 0.8930
1. glass6: e0 -6.9069 grounds 2 cgap 1.4357 mingap 0.851331 at 0.600 | t90 8.75: SciPy success there 0.9006, at 0.97*t90 0.8914
1. field5: e0 -4.2000 grounds 1 cgap 0.4000 mingap 0.130891 at 0.625 | t90 159.00: SciPy success there 0.9004, at 0.97*t90 0.8939
1. ring5u: e0 -3.0000 grounds 10 cgap 4.0000 mingap 0.000000 at 0.175
   max diffs: {'e0': '0.0e+00', 'cgap': '0.0e+00', 'mingap': '3.9e-14', 'at': '0.0e+00'}
2. ring5: 22.8 32.6 43.9 60.0 78.5 92.9 99.2
2. graph6: 24.2 50.9 70.5 90.3 99.4 100.0 100.0
2. glass6: 27.6 69.9 93.0 99.6 100.0 100.0 100.0
2. field5: 17.9 32.7 40.8 47.8 56.5 72.2 90.2
2. ring5u: 91.1 99.5 100.0 100.0 100.0 100.0 100.0
   max |SciPy - lab| over the success table 2.2e-04
3. unweighted 400 steps SciPy 0.910915 0.999529 0.999981 | lab 0.910914 0.999529 0.999981
3. field chain 1600 steps SciPy 0.179147 0.408027 0.565437 | lab 0.179147 0.408025 0.565395
3. field chain T=40 with 6400 SciPy steps 0.565437
4. SA ring5: 10.9 52.7 62.5 65.3 66.6 | lab 13.2 54.2 58.2 63.7 64.8
4. SA graph6: 7.7 39.8 60.5 77.0 88.2 | lab 7.0 42.8 57.8 74.8 89.5
4. SA glass6: 10.2 61.1 79.8 95.6 99.2 | lab 10.2 63.2 81.5 95.5 99.2
4. SA field5: 8.2 22.8 35.5 47.7 56.5 | lab 6.8 26.0 36.0 46.0 58.2
4. SA ring5u: 51.7 100.0 100.0 100.0 100.0 | lab 48.8 100.0 100.0 100.0 100.0
   largest difference in standard errors 1.66
5. n=3 seed 102 not reached: SciPy success at T=256 0.6136, at T=320 0.6729
5. n=3 seed 105 not reached: SciPy success at T=256 0.7130, at T=320 0.7762
5. n=4 seed 107 not reached: SciPy success at T=256 0.8855, at T=320 0.9107
5. n=4 seed 110 not reached: SciPy success at T=256 0.1707, at T=320 0.1743
5. n=5 seed 105 not reached: SciPy success at T=256 0.8056, at T=320 0.8296
5. n=5 seed 108 not reached: SciPy success at T=256 0.8869, at T=320 0.9359
5. 36 instances: max gap diff 2.0e-14, position diff 0.0e+00, classical gap diff 1.8e-15; largest |SciPy success at the lab's time - 0.9| 0.0008
6. stoquastic: smallest ground-state amplitude 3.513e-04 at ('glass6', 0.8) (lab 3.513e-04); largest off-diagonal element 0.0`;

export const guides: AnnealGuide[] = [
  {
    slug: "what-quantum-annealing-is",
    title: "What quantum annealing is",
    summary: "A way of looking for the lowest-energy configuration of a classical energy function by starting in an easy quantum state and changing the Hamiltonian slowly.",
    minutes: 8,
    sections: [
      {
        h: "The problem it is aimed at",
        p: [
          "Many optimisation problems can be written as the search for the configuration of binary variables that makes an energy function as small as possible. Each variable is a spin that points up or down, every pair of spins may interact with a coupling strength, and each spin may feel a local field. The energy of a configuration is the sum of those contributions. Finding the configuration of lowest energy is called finding the ground state, and for general couplings the problem is hard in the worst case, which is why people look for heuristics, including quantum ones.",
          "Quantum annealing is a heuristic of that kind. It does not try to be a general-purpose quantum computer. It takes one specific form of problem, an Ising energy, and tries to produce low-energy configurations by letting a quantum system evolve. In this lab the system is a handful of qubits that you can simulate exactly on your own computer, which lets you look at everything the real devices hide: the energy levels, the state at every moment and the exact probability of success.",
        ],
      },
      {
        h: "The Hamiltonian and the schedule",
        p: [
          "The lab uses the standard textbook form. A driver term, minus the sum of the X operators on every qubit, has the uniform superposition of all configurations as its unique ground state. A problem term, the Ising energy, is diagonal in the computational basis, so its ground state is the answer you want. The total Hamiltonian blends the two with a schedule parameter s that runs from 0 to 1.",
        ],
        formula: [
          "H(s) = −(1 − s) · Σ X_i  +  s · H_P",
          "H_P = Σ h_i Z_i + Σ J_ij Z_i Z_j",
          "s = t / T, from 0 to 1 over a total time T",
        ],
        callout: "This page uses units in which the transverse-field coefficient is 1 and ħ = 1, and a linear schedule. Real devices use their own calibrated schedules in physical units, and I do not model those.",
      },
      {
        h: "Why the start is easy and why the end is the answer",
        p: [
          "At s = 0 only the driver is present. The ground state of minus the sum of X operators is every qubit in the plus state, which is the equal superposition of all 2ⁿ configurations. You can prepare that state by cooling the qubits in a strong transverse field, so the start is simple and does not depend on the problem. At s = 1 only the problem term remains. If the system is in its ground state then, and you measure each qubit, you read out a lowest-energy configuration with certainty.",
          "In between, the two terms compete. The driver wants each spin in a superposition and the problem wants each spin pointing along the direction that lowers the energy. The transverse field is what lets the quantum state explore many configurations at once, and what allows a state to change from one configuration to another without climbing over an energy barrier the way a classical thermal search must. Whether that helps in practice is a question about the energy spectrum, which is the subject of the next guides.",
        ],
      },
      {
        h: "The adiabatic idea",
        p: [
          "The adiabatic theorem says that if you change a Hamiltonian slowly enough, a system that starts in the ground state stays in the instantaneous ground state, provided the ground state is separated from the rest of the spectrum by a gap at every moment. The condition on slowness involves the size of that gap and how fast the Hamiltonian changes. The consequence for annealing is that the total time T needed to keep the state in the ground state grows as the minimum gap along the sweep shrinks. A common rough statement, which I give as a rule of thumb and not as a theorem, is that T must be large compared with one over the square of the minimum gap, with extra factors that depend on matrix elements.",
          "You can see this in the lab's first two tabs. The Spectrum and gap tab draws the lowest energy levels as the schedule moves, and the Run the anneal tab shows the success probability for each total time. A problem with a small minimum gap needs a long time. A problem with a large gap succeeds quickly. The relationship is not an exact formula, and the measured table in the guide on the minimum gap shows how loosely it holds.",
        ],
      },
      {
        h: "Annealing, adiabatic computing and the lab",
        p: [
          "People use two names. Adiabatic quantum computation usually means the idealised model: a closed system, a fully controlled Hamiltonian, the guarantee of the adiabatic theorem and, for general Hamiltonians, computational power equal to the circuit model, which is the result of the Aharonov et al. paper in the sources. Quantum annealing usually means the practical version: a physical device whose qubits are coupled to a cold environment, with a limited set of terms, imperfect control and a finite run time, which in general is not guaranteed to follow the ground state. The lab simulates the idealised closed-system version. It tells you what a perfect annealer would do on tiny problems, and nothing about the noise, temperature or layout limits of any particular machine.",
          "That distinction matters when you read claims. Statements such as an annealer found a good solution to a large problem describe hardware behaviour and are judged by benchmarks against classical solvers. Statements about gaps and adiabatic times describe an idealised model. The two are related but they are not the same evidence.",
        ],
      },
      {
        h: "What you can do in the lab",
        list: [
          "Open the Spectrum and gap tab, choose the six-spin spin glass and drag the schedule position. Watch the two lowest levels approach and separate.",
          "Open Run the anneal and set T to 2, 10 and 40. The success probability climbs as the sweep slows.",
          "Compare the weighted five-cycle with the Ising chain that has local fields. The chain with fields is harder at the same size.",
        ],
        callout: "Everything here is exact simulation of a closed system. A real annealer is an open system, and a small simulated problem says nothing about how hardware performs on a thousand-variable problem.",
      },
    ],
    tryIt: [
      { label: "Lab: the Spectrum and gap tab", href: "/quantum-annealing-lab" },
      { label: "Guide: The minimum gap", href: "/quantum-annealing-lab#the-minimum-gap" },
      { label: "Algorithm page: quantum annealing", href: "/algorithms/quantum-annealing" },
    ],
    faq: [
      { q: "Is quantum annealing the same as adiabatic quantum computing?", a: "They share the same equation but are used differently. Adiabatic quantum computing is the idealised closed-system model, with a guarantee when the sweep is slow enough. Quantum annealing is the practical heuristic, run on hardware that is an open system and does not carry that guarantee." },
      { q: "Does annealing find the exact optimum?", a: "In the closed-system model it does if the sweep is slow enough and the minimum gap is not zero. On a real device it produces low-energy samples with some probability, and you usually run it many times and keep the best." },
      { q: "Why a transverse field?", a: "Because its ground state is a simple, problem-independent superposition, and because it does not commute with the problem term, so it drives transitions between configurations." },
      { q: "What does s mean?", a: "It is the fraction of the way through the sweep. At s = 0 only the driver acts and at s = 1 only the problem term acts." },
      { q: "Is this a universal quantum computer?", a: "The Hamiltonian in this lab, with only X and ZZ terms and no sign problem, is a restricted form. Adiabatic computation with more general terms is universal, but the common annealing hardware does not implement those." },
    ],
    related: ["ising-and-max-cut-encoding", "the-minimum-gap", "real-hardware-noise-and-embedding"],
  },
  {
    slug: "ising-and-max-cut-encoding",
    title: "Ising energies and Max-Cut encoding",
    summary: "How a real problem becomes an energy function of spins, using Max-Cut on a small graph, and why degenerate answers change what success means.",
    minutes: 9,
    sections: [
      {
        h: "From a problem to an energy",
        p: [
          "An annealer only understands one language: an energy made of local fields and pairwise couplings between spins. To use it on a problem you first translate the problem into that language. The translation is called an embedding of the problem into the Ising form, and it is a classical step with its own cost and its own pitfalls. Some problems translate naturally. Max-Cut, in which you split the nodes of a graph into two groups to cut as many edge weights as possible, is the standard example because the energy is almost the problem itself.",
          "Take a graph with an edge between nodes i and j of weight w. Give each node a spin that is +1 for one group and −1 for the other. The edge is cut when the spins differ, and the product of the two spins is then −1. So if you set the energy to the sum of w times the product of spins over all edges, every cut edge lowers the energy and every uncut edge raises it. Minimising the energy then maximises the cut. The couplings in the lab's two Max-Cut presets are the edge weights, and there are no local fields.",
        ],
        formula: [
          "E(z) = Σ_edges w_ij · s_i · s_j,   s_i = +1 or −1",
          "cut weight = (W_total − E) / 2,   W_total = Σ w_ij",
        ],
      },
      {
        h: "A worked example on five nodes",
        p: [
          "The lab's first preset is a five-cycle with weights 1.0, 1.2, 0.9, 1.1 and 1.3 around the ring. An odd cycle cannot be cut perfectly: whichever way you colour the nodes alternately, at least one edge joins two nodes of the same colour. The best you can do is leave the lightest edge uncut. The total weight is 5.5 and the lightest edge is 0.9, so the best cut has weight 4.6 and the lowest energy is 0.9 − 4.6 = −3.7. The lab reports exactly that lowest energy, and the first excited energy sits at −3.5, a classical gap of 0.2, because leaving the next-lightest edge (1.0) uncut instead gives a cut of 4.5.",
          "That worked arithmetic is useful as a check on your own understanding. The energy of any configuration is the total weight minus twice the cut weight. If you ever see an annealer report an energy that does not match this relation for your graph, the problem was encoded wrongly, not solved wrongly.",
        ],
        callout: "The values above are this page's own arithmetic from the weights in the first preset. They agree with the exhaustive search that the lab runs over all 32 configurations.",
      },
      {
        h: "Ground states come in pairs, or more",
        p: [
          "Flipping every spin leaves a Max-Cut energy unchanged, because each product of two spins is unchanged. So every Max-Cut problem has at least two ground states, a colouring and its mirror image, and the Problem table lists two lowest-energy configurations for the weighted cycle for that reason. The same symmetry means the dynamics never reaches half of the Hilbert space. The starting state is even under the global flip, so evolution stays in the even sector, and the gap that matters is the gap inside that sector. The engine uses this fact, and it is why the gap scan for the field-free problems looks only at even states.",
          "Degeneracy can be worse than a pair. The unweighted five-cycle has ten ground states, because every choice of one uncut edge gives a lowest-energy configuration and each comes with its mirror. With ten acceptable answers the anneal finds one very quickly, and the lab's success table shows more than ninety percent already at T = 2. Success for a degenerate problem means the combined probability of all lowest-energy states, and the lab computes that.",
        ],
      },
      {
        h: "Local fields break the symmetry",
        p: [
          "When a spin has a local field the global flip no longer leaves the energy unchanged. The fifth preset is a five-spin chain with ferromagnetic couplings, which want neighbouring spins aligned, plus small local fields that pull each spin towards a preferred direction. Its single ground state is all spins down, and the first excited energy is 0.4 above. Because there is no flip symmetry the lab uses the plain gap on the full 32-dimensional space.",
          "This problem is deliberately awkward. Aligned couplings and small fields of mixed sign give frustrating competition between a coupling that wants one direction and a field that wants another. The success table shows it is the slowest of the five problems: even at T = 160 the success is about 90 percent, while the six-spin spin glass is above 99 percent by T = 20.",
        ],
      },
      {
        h: "QUBO form and variable choices",
        p: [
          "Many tools describe the same problem with binary variables x equal to 0 or 1 and an energy with products x_i x_j. This is called QUBO, for quadratic unconstrained binary optimisation. The two forms are equivalent through the change s = 1 − 2x, and a conversion shifts fields and couplings and adds a constant. A constant does not change which configuration is lowest, but a conversion that is done carelessly changes the scale of couplings relative to the transverse field, and on hardware the allowed range of couplings is limited, so scaling choices matter.",
          "Constraints are the other practical difficulty. A problem such as scheduling or assignment has rules that must hold, and the usual trick is to add a penalty term that raises the energy for forbidden configurations. The penalty must be large enough to outrank the objective but not so large that it swamps the objective once the couplings are scaled to hardware limits. I describe this at the level of principle and do not simulate a constrained problem in the lab.",
        ],
        list: [
          "Write the energy first and check by hand that lower energy really means better for your goal.",
          "Find all ground states of a small version by exhaustive search before trusting a larger run.",
          "Check the symmetry: if there are no local fields, a configuration and its mirror image always tie.",
          "Watch the scale of fields and couplings against the transverse field, because hardware has limited range.",
        ],
      },
      {
        h: "Reading the Problem table",
        table: "problems",
        p: [
          "The table lists the five problems of the lab. Look at the third column first, the number of classical lowest-energy states. Then compare the minimum gap with the time needed for 90 percent success. Notice that the unweighted five-cycle, which has ten ground states and a gap that touches zero by my definition, is nonetheless the fastest to succeed. The lesson is that a vanishing gap between the ground manifold and the rest is not always an obstacle when many states count as correct.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: choose the weighted five-cycle on the Spectrum and gap tab", href: "/quantum-annealing-lab" },
      { label: "Guide: The minimum gap", href: "/quantum-annealing-lab#the-minimum-gap" },
      { label: "Algorithm page: quantum annealing", href: "/algorithms/quantum-annealing" },
    ],
    faq: [
      { q: "Why is Max-Cut a favourite example?", a: "Because the Ising energy is the problem written directly, with no penalty terms and no auxiliary variables, so what you simulate is what you mean." },
      { q: "What is the difference between Ising and QUBO?", a: "Ising uses spins of plus or minus one, QUBO uses bits of zero or one. They convert into each other with a change of variable and a constant shift." },
      { q: "Why are there always two answers for Max-Cut?", a: "Reversing every spin swaps the two groups and leaves every cut unchanged, so a colouring and its mirror have the same energy." },
      { q: "What does the lab count as success when several states tie?", a: "The total probability of all lowest-energy configurations." },
      { q: "Can I enter my own graph?", a: "Not in this version. The engine accepts any small problem, and the page shows how to build one in Python in the last guide." },
    ],
    related: ["what-quantum-annealing-is", "the-minimum-gap", "reproduce-the-annealing-lab-in-python"],
  },
  {
    slug: "the-minimum-gap",
    title: "The minimum gap",
    summary: "What the gap is, how the lab finds it, and how loosely the one-over-gap-squared rule predicts the time you actually need.",
    minutes: 9,
    sections: [
      {
        h: "Levels and avoided crossings",
        p: [
          "At every value of s the Hamiltonian has a set of energy levels, the eigenvalues of H(s). The gap is the difference between the lowest level and the next one. At s = 0 the gap is large, set by the cost of flipping one qubit out of the plus state, which is 2 in the lab's units for the full spectrum. For problems with no local fields the lab measures the gap inside the even sector, where the lowest excitation needs two flipped qubits, so the lab's gap at s = 0 is 4. At s = 1 the gap is the classical gap between the best and second-best configuration. Between those ends the gap can dip. The dip is usually an avoided crossing: two levels that would cross if the transverse field were absent are pushed apart by the coupling the field creates, and the closest approach is the minimum gap.",
          "A system sent through an avoided crossing too fast behaves like a system that jumps across the gap: part of its amplitude stays on the diabatic path and lands on the wrong configuration. A slow sweep follows the lower level. The probability of crossing wrongly in a simple two-level model is given by the Landau–Zener formula, in which the probability of a jump falls exponentially with the square of the gap divided by the sweep rate. This two-level picture is the usual intuition behind the one-over-gap-squared scale, and the Farhi et al. paper in the sources ties the running time of adiabatic computation to the minimum gap. The lab's problems have many levels, so the two-level picture is only a guide.",
        ],
      },
      {
        h: "How the lab measures it",
        p: [
          "The engine builds the Hamiltonian matrix at 41 values of s, diagonalises it with a Jacobi eigenvalue routine and takes the smallest difference. For problems without local fields the matrix is first reduced to the sector that is even under flipping every spin, because that is the only sector the starting state can reach, and odd states that happen to lie lower would otherwise give a misleadingly small gap. For degenerate problems the gap is measured between the group of lowest-energy states, counted as half the classical ground states because of the pairing, and the next level.",
          "The grid has 41 points, so the reported minimum is the smallest value on the grid and can be slightly larger than the true minimum between grid points. I checked the gap of the Ising chain with fields against an independent NumPy calculation, and the minimum 0.130891 at s = 0.625 matched to six digits. I did not repeat that check for every preset.",
        ],
      },
      {
        h: "The rule of thumb, tested",
        table: "problems",
        p: [
          "The last two columns of the table compare the measured time to reach 90 percent success with one over the gap squared. If the rule were accurate the ratio would be a constant. It is not. For the weighted five-cycle the time is 67.3 against 28.5, a ratio of about 2.4. For the six-node graph it is 19.8 against 5.2, about 3.8. For the spin glass 8.8 against 1.4, about 6.3, and for the chain with fields 159.0 against 58.4, about 2.7. These ratios are this page's own arithmetic from the table.",
          "Two lessons follow. First, the rule gets the order right: the problems with smaller gaps need longer sweeps. Second, it gets the size wrong by a factor of a few, and the factor changes from problem to problem, because the real condition depends on the matrix element that couples the two levels, on the schedule and on how many other levels are nearby. Treat one over gap squared as a way to compare instances roughly, never as a prediction of a running time.",
        ],
      },
      {
        h: "Success against sweep time",
        table: "success",
        p: [
          "The success table shows the probability of a lowest-energy outcome for seven total times. The four problems with few ground states start between 18 and 28 percent at T = 2, which is well above the 3 percent that the uniform superposition would give for one or two answers among 32 or 64 configurations, so even a very fast sweep does some work. Then they separate. The six-spin glass passes 99 percent at T = 20, the six-node graph at about T = 40, the weighted cycle near T = 160 and the chain with fields never quite reaches 99 percent in the range shown.",
          "A flat region of slow improvement, as in the chain with fields, is the signature of a small gap met late in the sweep. The state follows the ground level up to the anticrossing and then loses weight there. More time reduces that loss gradually.",
        ],
      },
      {
        h: "Where the gap sits",
        p: [
          "The position of the minimum is informative too. For the six-spin glass it lies at s = 0.6, in the middle, and for the weighted five-cycle at 0.925, very near the end. A minimum near the end means that the state must resolve the final small energy differences between competing configurations, and the relevant gap is close to the classical gap of the problem, here 0.2 for the weighted cycle, with a slightly smaller value of 0.187 because the transverse field is not quite zero. A minimum in the middle reflects a competition between the driver and the problem term themselves.",
          "This matters for schedule design. If the minimum is known to sit at a particular place, you can slow the sweep there and speed it up elsewhere. Real devices offer such controls, called pauses and non-linear schedules, and I describe the idea but do not simulate it, because the lab uses a strictly linear sweep.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Reading one over gap squared as a time. It is only a scale and is off by a factor of several in this lab.",
          "Using the full-spectrum gap when the problem has a flip symmetry. The relevant gap is inside the even sector.",
          "Forgetting that finite-grid gap scans can miss a narrow dip. Increase the grid when a gap looks suspiciously flat.",
          "Assuming a bigger gap always means an easier problem for a real device. Noise and embedding also matter, and the lab does not model them.",
        ],
        callout: "The gaps and times here come from exact simulation of closed systems with at most six spins. They illustrate the idea. They are not evidence about large instances.",
      },
    ],
    tryIt: [
      { label: "Lab: Spectrum and gap, drag the schedule position", href: "/quantum-annealing-lab" },
      { label: "Lab: Run the anneal for the same problem", href: "/quantum-annealing-lab" },
      { label: "Guide: Scaling and hard instances", href: "/quantum-annealing-lab#scaling-and-hard-instances" },
    ],
    faq: [
      { q: "What is an avoided crossing?", a: "A place where two energy levels come close but do not touch because a coupling between them pushes them apart. The distance at closest approach is the gap there." },
      { q: "Does a zero gap mean the anneal fails?", a: "A true zero gap between the ground state and the next level in the same symmetry sector means the adiabatic guarantee fails. A zero gap between states that both count as correct answers, as with degenerate ground states, does not matter for success." },
      { q: "Why does the lab use an even sector?", a: "Without local fields the problem is symmetric under flipping all spins. The starting state is even and the Hamiltonian preserves that, so odd states are unreachable." },
      { q: "Why does a faster sweep not give a random answer?", a: "Even a very fast sweep leaves some weight on the ground state, and the lab's success at T = 2 is well above zero for every problem." },
      { q: "Can the gap be made larger?", a: "Only by changing the problem or the schedule. Rescaling the whole Hamiltonian rescales time but not the dimensionless difficulty." },
    ],
    related: ["what-quantum-annealing-is", "running-the-anneal-numerically", "scaling-and-hard-instances"],
  },
  {
    slug: "running-the-anneal-numerically",
    title: "Running the anneal numerically",
    summary: "How the engine integrates the Schrödinger equation with split steps, what it was checked against, and what its success probability means.",
    minutes: 9,
    sections: [
      {
        h: "What is being computed",
        p: [
          "The state of n qubits is a vector of 2ⁿ complex amplitudes. The Schrödinger equation says that the state changes under H(s(t)) with s = t divided by T. To simulate it you cannot simply exponentiate H once, because H changes in time. The standard approach, and the one used in the lab, is to cut the total time T into many small steps, treat H as constant within each step and apply the matrix exponential of minus i times H times the step length. As the step shrinks the result converges to the true evolution.",
          "The cost is the issue. The matrix is 2ⁿ by 2ⁿ, so for six spins it is 64 by 64 and for ten spins 1,024 by 1,024. Exponentiating a dense matrix at every step would be wasteful, so the lab uses the structure of H: it is the sum of a diagonal piece, the problem energy, and a sum of single-qubit X terms that all commute with each other.",
        ],
      },
      {
        h: "The split step",
        p: [
          "Each step of length dt applies, in this order, half of the diagonal phase, then the full X rotation on every qubit, then the other half of the diagonal phase. The diagonal phase multiplies the amplitude of basis state z by a phase determined by its energy, which costs one multiplication per amplitude. The X rotation on qubit q mixes each pair of amplitudes that differ only in bit q, and since the rotations on different qubits commute, applying them one after another is exact. The only approximation comes from the diagonal and X parts not commuting with each other. Placing half of the diagonal phase on each side makes the error per step shrink with the cube of the step length, which is what second order means here.",
        ],
        formula: [
          "step = D(dt/2) · Π_q R_x(q; (1 − s)·dt) · D(dt/2)",
          "D(τ): amplitude of z multiplied by exp(−i · s · τ · E_z)",
          "R_x(q; θ): amplitudes of the pair differing in bit q mix by exp(+iθ X)",
        ],
        callout: "Each step costs about n · 2ⁿ operations, and the whole run costs that times the number of steps. This is why exact simulation of annealing stops being practical beyond a few dozen qubits.",
      },
      {
        h: "What it was checked against",
        p: [
          "I compared the engine with an independent calculation in Python that builds the full dense Hamiltonian at each step and exponentiates it with SciPy's matrix exponential, using the same midpoint value of s. For the unweighted five-cycle at T = 2, 10 and 40 with 400 steps the two agree on the success probabilities 0.910915, 0.999529 and 0.999981 to within 10⁻⁶. For the five-spin chain with fields at the same three times and 1,600 steps the engine gave 0.179147, 0.408025 and 0.565395 against 0.179147, 0.408027 and 0.565437 from SciPy. The small difference at T = 40 is of order 4 × 10⁻⁵ and is the split-step error at that step count.",
          "I also checked convergence by changing the number of steps. For the unweighted cycle at T = 10 the success probability was 0.99953782 with 100 steps, 0.99952854 with 400 and 0.99952796 with 1,600, which converges at the expected quadratic rate. These checks cover the unweighted cycle and the field chain. The other presets use the same code with different numbers and I did not run separate independent checks on them.",
        ],
      },
      {
        h: "Step counts used by the lab",
        p: [
          "The lab uses 25 steps per unit of time, with a floor of 300 and a ceiling of 3,000. At T = 160 that is 3,000 steps, a step of about 0.05. The step needed for a given accuracy depends on the largest energy scale in H, roughly the coupling size times the number of terms, not only on T. The weights in the presets are of order one and the problems are small, so this setting kept the success probability within about 10⁻⁴ of the converged value in the checks above. For a problem with large couplings or many spins you would need smaller steps, and you should repeat the convergence test rather than trust the default.",
        ],
        list: [
          "Halve the step length and see how much the success probability changes.",
          "Check that the total probability stays one. The split step is unitary, so it should, up to rounding error.",
          "Compare with a dense matrix exponential on a small case before trusting a faster method.",
        ],
      },
      {
        h: "What success means",
        p: [
          "At the end of the run the probability of each basis state is the squared magnitude of its amplitude. The lab sums these probabilities over all configurations that attain the lowest energy and calls the total the success probability. That is the chance that one measurement returns a correct answer. On hardware you would repeat the run many times, so the quantity that determines how many runs you need is this probability. If it is 0.3, about three runs suffice to see an answer; if it is 0.001, you need about a thousand.",
          "The Run the anneal tab also draws the population on the correct states along the sweep. For the six-node graph at T = 20 it is 4 percent at s = 0.1, 29 percent at s = 0.5 and 90 percent at the end; for the field chain it ends near 48 percent. It is small early and rises late, because the uniform superposition has only a few correct states out of 2ⁿ and the competition between the two terms only begins to favour them when s is large enough. A population curve that rises early and then falls is a sign of leakage out of the ground state through a gap that was crossed too fast.",
        ],
      },
      {
        h: "Limits of this simulation",
        list: [
          "It is a closed system. Real annealers exchange energy with a bath and relax, which can help or hurt.",
          "It uses a linear schedule with a fixed transverse-field strength. Hardware schedules are tabulated curves.",
          "It uses the exact problem Hamiltonian with no control error. Real devices realise couplings and fields with noise and limited precision.",
          "It handles up to about ten spins comfortably in the browser, and the gap scan limits the lab to six.",
        ],
        callout: "What you learn here transfers to ideas about gaps and sweep times. It does not transfer to claims about any commercial annealer's speed or accuracy.",
      },
    ],
    tryIt: [
      { label: "Lab: Run the anneal, change T and watch the population curve", href: "/quantum-annealing-lab" },
      { label: "Guide: Reproduce the lab in Python", href: "/quantum-annealing-lab#reproduce-the-annealing-lab-in-python" },
      { label: "Guide: The minimum gap", href: "/quantum-annealing-lab#the-minimum-gap" },
    ],
    faq: [
      { q: "Why not just diagonalise H once?", a: "H changes with time, so the eigenvectors change too. You need the time-ordered evolution, which the step method approximates." },
      { q: "Is the split step exact?", a: "No. It is second order, so the error falls with the cube of the step length per step and with the square overall." },
      { q: "How large a problem can the engine handle?", a: "About ten spins in a browser at reasonable speed. The memory and time grow as 2ⁿ." },
      { q: "Why do I get a different success probability from a hardware run?", a: "The hardware is an open system with noise, a different schedule and limited control, and the lab is none of those." },
      { q: "What would a fully quantum simulation look like?", a: "A circuit implementing the same evolution, by Trotter steps on a gate-based machine. That is a different cost model and is covered in the Hamiltonian simulation lab." },
    ],
    related: ["the-minimum-gap", "reproduce-the-annealing-lab-in-python", "simulated-annealing-and-fair-comparison"],
  },
  {
    slug: "simulated-annealing-and-fair-comparison",
    title: "Simulated annealing and fair comparison",
    summary: "The classical algorithm that annealers are measured against, what the lab's comparison does and does not show, and the checklist for a fair benchmark.",
    minutes: 9,
    sections: [
      {
        h: "What simulated annealing does",
        p: [
          "Simulated annealing is a classical heuristic for the same Ising energy. Start with a random configuration. Repeatedly pick a spin, compute the change in energy if you flip it, and accept the flip if the energy goes down, or with probability e raised to minus the inverse temperature times the energy increase if it goes up. At high temperature almost every flip is accepted and the search wanders freely. As the temperature is lowered, uphill moves become rare and the configuration settles into a low-energy state. Because uphill moves are possible early on, the search can leave a local minimum, which a purely greedy search cannot.",
          "The lab's version uses single-spin Metropolis moves and a linear ramp in the inverse temperature from 0.2 divided by the average coupling magnitude to 6 divided by it, with one sweep meaning one attempted flip per spin on average. I wrote it for this page. I tested that it behaves sensibly on the problems shown, but I did not check it against another implementation, and the temperature range is not tuned for any single instance.",
        ],
      },
      {
        h: "The lab's comparison",
        table: "sa",
        p: [
          "The table shows the fraction of 400 runs that finish in a lowest-energy configuration, for several run lengths. On the six-spin glass the fraction passes 95 percent at 100 sweeps and reaches 99 percent at 500. On the weighted six-node graph it reaches about 90 percent at 500 sweeps. On the weighted five-cycle it saturates around 65 percent, and on the chain with fields it reaches 58 percent at 500 sweeps. For the degenerate unweighted cycle it is perfect from five sweeps.",
          "Put that next to the exact closed-system anneal in the success table. The quantum column reaches 99 percent for the glass at T = 20, 99 percent for the graph at T = 40, 99 percent for the weighted cycle at T = 160 and 90 percent for the chain with fields at T = 160. Does that mean the quantum method wins on these problems? It does not, and I want to be specific about why. The two columns count different things. A sweep of simulated annealing is a certain number of classical operations. A unit of anneal time is a unit of dimensionless evolution time in an idealised model, and the cost of making that evolution happen on a real device is not captured. And my simulated annealing schedule is untuned, which may handicap it, especially on the weighted cycle and the field chain, where its success stalls below 100 percent.",
        ],
        callout: "The lab shows what the two procedures do on six spins. It does not show that either is faster. Six-spin problems can be solved exactly by trying all 64 configurations.",
      },
      {
        h: "Why saturating below 100 percent happens",
        p: [
          "A simulated-annealing run that ends in a wrong configuration has frozen into a local minimum. With a fixed ramp, runs that fall into the wrong basin early cannot recover once the temperature is low, so more sweeps with the same ramp do not push the success to one. The usual remedies are restarting many times, which multiplies the success by independent chances, or slowing the ramp near the temperature where the system freezes. The lab's saturation near 65 percent for the weighted cycle is the signature of that freezing, and for that problem repeated restarts would quickly give a correct answer with high probability.",
          "This is the right comparison for hardware as well: not one run against one run, but the total time to find a correct answer with a stated probability, counting restarts. Researchers call it time to solution, and it needs a fair choice of parameters for both sides.",
        ],
      },
      {
        h: "A checklist for a fair benchmark",
        list: [
          "Define success the same way for both methods, such as reaching the best known energy, and report it with a confidence interval.",
          "Count time honestly, including the pre-processing, the embedding, the programming of the device and the readout, as well as the sampling.",
          "Tune each method, the classical one included, by instance or by class, and report how much tuning it took.",
          "Use many instances from a stated family, because single instances are easy to cherry-pick.",
          "Compare against the best classical solver for that problem family, not only against a generic one. For some families, a specialised exact or heuristic solver is far better than simulated annealing.",
          "Compare at problem sizes where the difference could grow. A gap that shrinks with size means nothing at six spins.",
        ],
      },
      {
        h: "What the published record says",
        p: [
          "The Rønnow et al. paper in the sources tested a D-Wave Two device with up to 503 qubits on random spin-glass instances, against simulated classical and quantum annealers. Its abstract reports no evidence of speedup over the whole data set and inconclusive results when instances are compared one by one, and it says plainly that this does not rule out a speedup for other classes of problems. Later claims for newer machines exist, some about quantum simulation rather than optimisation. I have not opened them for this page, so I give no verdict on them. The site's hype-cycle and future pages track the claims, and you should read the primary sources.",
        ],
        callout: "A pattern in this field: a new quantum result is announced, classical researchers find a better classical method, and the quantum side responds with a harder instance. A fair benchmark is a moving target, so look at the date of any claim.",
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing a tuned quantum method with an untuned classical one, or the reverse.",
          "Quoting a speedup from a single instance or a single problem size.",
          "Counting only the annealing time and leaving out the embedding and the many repeated samples.",
          "Treating better energy samples as proof of quantum behaviour. Classical thermal dynamics can do that too.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Versus simulated annealing tab", href: "/quantum-annealing-lab" },
      { label: "Hype cycle: quantum annealing", href: "/hype-cycle#quantum-annealing" },
      { label: "Future: quantum annealing", href: "/future/quantum-annealing-future" },
    ],
    faq: [
      { q: "Is the lab's simulated annealing a strong baseline?", a: "No. It is a simple fixed ramp, written to show the idea. Strong classical baselines tune the schedule and often use better moves." },
      { q: "Why is the quantum anneal not simply faster here?", a: "The comparison counts different things, and both tasks are trivial at six spins. No speed claim is supported by this lab." },
      { q: "What is time to solution?", a: "The total time for repeated runs to find a correct answer with a stated probability, usually 99 percent, which accounts for single-run success rates." },
      { q: "Can classical thermal annealing mimic tunnelling?", a: "Thermal hopping and quantum tunnelling can give similar behaviour on some landscapes, which is why a claimed quantum effect has to be tested against classical thermal methods instead of being assumed." },
      { q: "Where should I look for current claims?", a: "In the primary papers, the hype-cycle page of this site for the claims it tracks, and any later classical-simulation responses to them." },
    ],
    related: ["real-hardware-noise-and-embedding", "scaling-and-hard-instances", "running-the-anneal-numerically"],
  },
  {
    slug: "real-hardware-noise-and-embedding",
    title: "Real hardware: noise, temperature and embedding",
    summary: "What separates the clean model in this lab from a physical annealing machine, and what to ask before believing a result from one.",
    minutes: 9,
    sections: [
      {
        h: "An open system, not a closed one",
        p: [
          "The lab evolves a closed system. A real annealer is a collection of superconducting circuits kept very cold and coupled, however weakly, to a thermal environment. Three effects follow. Thermal excitation can lift the system out of the ground state during the sweep. Relaxation can bring it back down towards the ground state, which may help. And decoherence, the loss of quantum phase relations, may shorten the stretch in which the system is quantum coherent. Experimenters study how much the machine behaves coherently. The Johnson et al. paper in the sources, on eight superconducting flux qubits, told quantum from classical thermal annealing by how the moment at which the dynamics freeze depends on temperature. That is a test on one small device, not a general answer.",
          "A consequence is that the adiabatic theorem, which is a statement about closed systems, does not apply directly. The relevant picture is closer to thermal annealing with quantum fluctuations added, and the final distribution of outcomes may be closer to a thermal distribution than to the ground state. That makes hardware annealers useful as samplers of low-energy states, a use that does not require staying in the exact ground state.",
        ],
      },
      {
        h: "Limited connectivity and embedding",
        p: [
          "Real chips connect each qubit to only some of the others. A problem that needs interactions between spins that are not wired together cannot be programmed directly. The remedy is minor embedding: represent one logical spin by a chain of several physical qubits that are strongly coupled together so they act as one. A fully connected problem of n variables may need chains whose length grows with n, so the number of logical variables that fit is much smaller than the number of physical qubits.",
          "Chains cost twice. They consume qubits, and they can break: if the qubits in a chain end up pointing in different directions, the logical value is ambiguous, and post-processing must repair it. The strength of the coupling that holds a chain together competes with the problem couplings for the limited range available, so a stronger chain compresses the useful problem energies into a smaller part of the range. The lab has no embedding step, because it simulates logical spins directly, and a real run would add this layer.",
        ],
        list: [
          "Logical variables available are far fewer than physical qubits for dense problems.",
          "Chain strength is a tuning parameter that affects the answer.",
          "Chain breaks need a repair rule, and the choice changes the reported energies.",
        ],
      },
      {
        h: "Precision and control errors",
        p: [
          "The couplings and fields on a chip are set by analogue controls with finite resolution and some noise, so the Hamiltonian the machine runs differs a little from the one you asked for. For problems where the best and second-best configuration differ by a tiny energy, such as the near-tie instances among the random spin glasses in the scaling table, a small control error can swap which configuration is lowest. The machine then solves a slightly different problem exactly. This is why a hardware answer is checked against the original energy, and why low-precision problems are easier to run than ones that depend on fine energy differences.",
          "The lab's near-tie cases make the point. Among the twelve random four-spin instances in the scaling table, the one with the smallest gap, 0.010, has a gap between its two best configurations of 0.053 at the end of the sweep. A control error of a few percent of the coupling scale could change the ordering.",
        ],
      },
      {
        h: "Schedules, pauses and the time axis",
        p: [
          "A hardware anneal runs in physical time, with a schedule given as a pair of curves, one for the transverse field and one for the problem term. Controls of the kind discussed for such machines include changing the total anneal time, inserting a pause, or running the sweep in reverse from a classical state to refine a candidate solution. I did not open a vendor's documentation for this page, so I give these as ideas and no device figures; the hardware page is the place for those. These controls correspond to the schedule shaping mentioned in the guide on the minimum gap. The lab's linear sweep with a fixed transverse-field strength is the simplest member of that family.",
        ],
        callout: "Time in this lab is dimensionless. A T of 40 is not 40 of any physical unit, and converting it needs the actual energy scale of a device. I give no such conversion.",
      },
      {
        h: "What to ask when a result is reported",
        list: [
          "Was the problem embedded, and how long were the chains? How many chains broke, and how were they repaired?",
          "What were the chain strength and the coupling range, and how was precision handled?",
          "How many samples were drawn, and what is the success rate per sample on the ground-state energy?",
          "What classical solver was the comparison, how was it tuned, and how much time did it get?",
          "Does the claim concern optimisation, sampling or simulating a physical system? Those are three different tasks with three different standards.",
        ],
      },
      {
        h: "Where to read about specific machines",
        p: [
          "This site has a hardware page for D-Wave's Advantage2 system. I do not repeat its specification here, because hardware figures change and the dedicated page is the place to keep them current. If you compare the numbers there with this guide, remember that a machine's qubit count and its useful problem size are different numbers, for the reasons above.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Equating the number of physical qubits with the number of problem variables.",
          "Assuming a hardware result shows ground-state dynamics because the lab does at six spins.",
          "Ignoring embedding when comparing with a classical solver that has no such cost.",
          "Reading a low energy from hardware as proof of a quantum effect without a test that rules out classical thermal explanations.",
        ],
      },
    ],
    tryIt: [
      { label: "Hardware: D-Wave Advantage2", href: "/hardware/dwave-advantage2" },
      { label: "Algorithm page: quantum annealing", href: "/algorithms/quantum-annealing" },
      { label: "Guide: Simulated annealing and fair comparison", href: "/quantum-annealing-lab#simulated-annealing-and-fair-comparison" },
    ],
    faq: [
      { q: "Does hardware stay in the ground state?", a: "Not in general. It is an open system, so thermal effects play a role, and its final samples may follow something closer to a thermal distribution." },
      { q: "What is minor embedding?", a: "Representing one logical spin by a chain of strongly coupled physical qubits so that a problem whose connections do not match the chip's wiring can still be programmed." },
      { q: "Why do chains break?", a: "The problem couplings pull qubits in a chain in different directions, and if the holding coupling is not strong enough, they disagree." },
      { q: "Can this lab predict a machine's performance?", a: "No. It has no noise, no temperature, no embedding and uses dimensionless time." },
      { q: "Is more qubits always better?", a: "Not by itself. Connectivity, precision, coherence and the quality of the schedule decide how large a problem is useful." },
    ],
    related: ["simulated-annealing-and-fair-comparison", "scaling-and-hard-instances", "what-quantum-annealing-is"],
  },
  {
    slug: "scaling-and-hard-instances",
    title: "Scaling, hard instances and stoquastic limits",
    summary: "What the gap statistics of random problems show at three to five spins, why no scaling law can be read from them, and what is known and unknown at large sizes.",
    minutes: 9,
    sections: [
      {
        h: "The question that matters",
        p: [
          "Whether quantum annealing is worth the trouble for large problems depends on how the required time grows with the number of variables. If the minimum gap closes only polynomially with size, the time is polynomial. If it closes exponentially, then the time is exponential and the method offers at most a smaller exponent than the classical alternatives. Which of those happens depends on the problem family, and in general it is unknown for the problems people care about.",
          "A tool that simulates exactly can only reach about six to ten spins in a browser, so it cannot answer the question. What it can do is show how much instance-to-instance variation there is at small sizes, which is a warning against any claim based on averages over a few problems.",
        ],
      },
      {
        h: "Random problems at three to five spins",
        table: "scaling",
        p: [
          "For each size the lab draws twelve spin glasses with Gaussian couplings and fields from fixed seeds. The table gives the smallest, median and largest minimum gap, and the time needed to reach 90 percent success. At three spins the minimum gaps run from 0.044 to 1.032 with a median of 0.549. At four they run from 0.010 to 0.869 with a median of 0.324, and at five from 0.067 to 0.868 with a median of 0.349. In each size two of the twelve instances did not reach 90 percent within a total time of 256, and the median time to 90 percent among those that did is 15.2, 27.6 and 43.1.",
          "Look at what can and cannot be read from this. The largest gap falls from 1.03 to 0.87 and then stays there, the median gap drops from three to four spins and then stays flat, and the smallest gap is set by whichever instance happened to have two nearly tied configurations. The median time grows, from 15 to 28 to 43, about 14 per extra spin, but three points from twelve instances each cannot distinguish a line from an exponential, and I do not draw a conclusion.",
        ],
        callout: "Numbers in the table are this page's own computation with fixed seeds. They illustrate spread. They are not an estimate of how annealing scales.",
      },
      {
        h: "What makes the hard instances hard here",
        p: [
          "I looked at the six instances that failed to reach 90 percent by T = 256. Two of them, at four and five spins, would pass just beyond that, with 91 and 94 percent at T = 320, as the guide on checking the lab shows. Their minimum gaps are 0.044 and 0.055 at three spins, 0.102 and 0.010 at four, and 0.067 and 0.090 at five. Each minimum sits late in the sweep, at s between 0.78 and 1.00, and each is at or below the classical gap between the two best configurations, which for these six is 0.078, 0.093, 0.102, 0.053, 0.067 and 0.095. In other words these instances are hard because two configurations have almost the same energy. Telling them apart requires resolving a small energy difference, which takes a long time, and in a physical machine it would be blurred by control errors. That is a different kind of difficulty from the avoided crossings in the middle of the sweep that the literature on exponentially small gaps discusses.",
          "The instances with minima in the middle of the sweep, around s = 0.4 to 0.65, are the ones where the driver and the problem term compete. In this small sample they have gaps from 0.14 up to about 0.95, and all of them reached 90 percent. Whether such middle crossings close exponentially at large size for any family is the real question, and it cannot be seen here.",
        ],
      },
      {
        h: "What the opened papers say",
        p: [
          "The abstracts I opened for this page set the frame. Farhi et al. made the running time depend on the minimum gap and said they could not estimate the gap in general; for some symmetric special cases they could, and there the method runs in polynomial time. Aharonov et al. showed that adiabatic computation with general Hamiltonians can simulate any quantum algorithm efficiently, so the general model is as powerful as the circuit model. Albash and Lidar review the adiabatic theorem in several versions and end with a detailed discussion of the stoquastic case, its obstacles and possible fixes. None of these settles how the gap behaves for the random problem families people care about, and the lab cannot either.",
        ],
      },
      {
        h: "Stoquastic Hamiltonians",
        p: [
          "All off-diagonal elements of the lab's Hamiltonian, in the computational basis, are zero or negative, because the driver term is minus the sum of X operators. Hamiltonians with this property are called stoquastic. A mathematical result, the Perron–Frobenius theorem, then guarantees that the ground state can be chosen with all amplitudes non-negative. I checked that on the lab's problems: the lowest eigenvector of the six-spin glass, the field chain and the weighted cycle had every amplitude positive at s = 0.2, 0.5 and 0.8, with the smallest about 3.5 × 10⁻⁴, for the six-spin glass at s = 0.8. NumPy's eigenvector routine gives the same.",
          "Why does it matter? With no sign problem, classical methods that sample configurations, such as quantum Monte Carlo, are natural tools for these Hamiltonians, so claims of quantum advantage for stoquastic annealing have to be tested against them. That does not make stoquastic problems classically easy. The Bravyi et al. paper in the sources places the stoquastic local Hamiltonian problem in the class AM, shows its 2-local version is MA-hard, and puts stoquastic adiabatic computation with a polynomial gap in PostBPP. Adding non-stoquastic terms removes the guarantee of non-negative amplitudes, and the Albash and Lidar review discusses that route among the possible fixes.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Extrapolating from three sizes. The table has three points and large scatter.",
          "Averaging gaps over instances. The mean is dominated by a few near-degenerate cases, so quote the spread.",
          "Assuming small gaps always come from avoided crossings in the middle. Here near-ties late in the sweep explain every instance that failed.",
          "Treating stoquastic as meaning classically easy, or non-stoquastic as meaning advantage. Neither implication is established.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Gap scaling tab", href: "/quantum-annealing-lab" },
      { label: "Guide: The minimum gap", href: "/quantum-annealing-lab#the-minimum-gap" },
      { label: "Hype cycle: quantum annealing", href: "/hype-cycle#quantum-annealing" },
    ],
    faq: [
      { q: "Does the table prove that annealing scales badly?", a: "No. Three sizes, twelve instances each and sizes this small cannot show a scaling law." },
      { q: "Why did two instances in each size not reach 90 percent by T = 256?", a: "All six failing instances have two nearly tied best configurations, with a classical gap between 0.053 and 0.102, so resolving them needs a very long sweep." },
      { q: "What does stoquastic mean?", a: "A Hamiltonian whose off-diagonal elements in a chosen basis are all zero or negative. Its ground state can be taken with non-negative amplitudes." },
      { q: "Why is stoquastic relevant for advantage claims?", a: "Because classical methods with no sign problem may simulate such systems well, so a claimed advantage must be checked against them." },
      { q: "Where can I read the real theory?", a: "The Albash and Lidar review, then the other papers in the sources. I read their abstracts for this page, and the last guide sums up what each one says." },
    ],
    related: ["the-minimum-gap", "real-hardware-noise-and-embedding", "simulated-annealing-and-fair-comparison"],
  },
  {
    slug: "reproduce-the-annealing-lab-in-python",
    title: "Reproduce the lab in Python",
    summary: "A short NumPy and SciPy script that rebuilds the five-cycle anneal from scratch, with the output I got, and ideas for extending it.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script builds the Hamiltonian of the unweighted five-cycle as full 32 by 32 matrices using Kronecker products, defines the driver as minus the sum of X operators and the problem as the sum of ZZ products over the five edges, and then steps through the sweep. At each step it uses the schedule value at the middle of the step, builds the instantaneous Hamiltonian and applies its exact matrix exponential from SciPy. That is a different and slower method than the split step in the lab's engine, which is why it is a useful independent check.",
          "It prints the lowest classical energy with the number of states that reach it, the success probability for three total times, and the full-spectrum gap at two values of the schedule.",
        ],
        code: [{ title: "anneal_demo.py", code: DEMO, note: "Needs NumPy and SciPy. Runs in under a second." }],
      },
      {
        h: "The output I got",
        p: [
          "Running the script as written, the output was: the lowest energy −3 with 10 states; success probabilities 0.910915 for T = 2, 0.999529 for T = 10 and 0.999981 for T = 40; and a full-spectrum gap of 2.0 at s = 0 and 0.4596 at s = 0.5. The three success probabilities are the same as the lab's success table row for the unweighted five-cycle, rounded to a tenth of a percent: 91.1, 100.0 and 100.0.",
          "Two comments on reading the output. First, the lowest energy of −3 with ten states is the degeneracy discussed in the guide on encoding: five choices of the single uncut edge, each with a mirror image. Second, the gap printed here is the plain gap between the two lowest eigenvalues of the full matrix. For this problem the lowest levels become degenerate at s = 1, which is why the lab uses a sector-aware definition for the gap scan and why the plain gap is not shown at the end of the sweep in the script.",
        ],
      },
      {
        h: "Extending it step by step",
        list: [
          "Change the edge list and weights to the weighted five-cycle of the lab, 1.0, 1.2, 0.9, 1.1, 1.3, and check that the lowest energy is −3.7 with two states.",
          "Add local fields by adding terms h_i times the Z operator on qubit i to the problem, and test the chain with fields from the lab.",
          "Replace the matrix exponential with the split step and compare the speed and the accuracy as the step count changes.",
          "Scan s from 0 to 1 and print the lowest two eigenvalues to find the gap, restricting to even states when there are no fields.",
          "Write a simple Metropolis simulated annealing loop and compare its success fraction with the exact anneal.",
          "Add a non-linear schedule, for example slowing near the minimum gap, and see how much shorter a total time reaches 90 percent.",
        ],
      },
      {
        h: "Pitfalls when you reproduce it",
        p: [
          "The most common error is the sign convention. The lab writes the driver as minus X, so its ground state is the plus state. If you use plus X, the starting state you should use is the minus state, not the plus state, and the algorithm silently starts from a highest-energy state of the driver. A second pitfall is the qubit ordering in the Kronecker product, which only matters if you compare individual basis states with the lab: the lab's first qubit is the leftmost bit of the printed string. A third is using too few steps. A total time of 40 with 40 steps is far too coarse, and the success probabilities will be wrong in the second or third digit.",
        ],
        callout: "The script matches the lab's engine within 10⁻⁶ for the unweighted five-cycle. It is a check of the code, not of any real device.",
      },
      {
        h: "Where to go from here",
        p: [
          "Gate-based simulation of the same evolution by Trotter steps is covered in the Hamiltonian simulation lab. A variational cousin of annealing, which replaces the continuous schedule with a short sequence of alternating layers, appears in the literature as the quantum approximate optimisation algorithm. For real-hardware questions, read the guide on embedding and noise before drawing any conclusion from a small simulation.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Run the anneal tab", href: "/quantum-annealing-lab" },
      { label: "Guide: Running the anneal numerically", href: "/quantum-annealing-lab#running-the-anneal-numerically" },
      { label: "Guide: Ising energies and Max-Cut encoding", href: "/quantum-annealing-lab#ising-and-max-cut-encoding" },
    ],
    faq: [
      { q: "Why does the script need SciPy?", a: "For the matrix exponential. The lab's own engine avoids it by splitting the evolution, which scales better." },
      { q: "Can I run it for ten spins?", a: "Yes, but the dense matrices are 1,024 by 1,024 and each step needs an exponential, so it will be slow. Use the split step for larger sizes." },
      { q: "Why is the script's energy an integer?", a: "All five weights are 1, so each energy is a whole number." },
      { q: "Do I need a quantum computing library?", a: "No. It is ordinary linear algebra." },
      { q: "What else could go wrong?", a: "Using a wrong sign in the driver or too few steps. Check convergence by doubling the step count." },
    ],
    related: ["running-the-anneal-numerically", "ising-and-max-cut-encoding", "simulated-annealing-and-fair-comparison"],
  },
  {
    slug: "check-the-annealing-lab",
    title: "Checking every table against an independent script",
    summary: "Two scripts, one that runs the lab's own engine and one that rebuilds every number with SciPy, NumPy and Qiskit, what they agreed on, and the one label that turned out to be wrong.",
    minutes: 10,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from a small TypeScript engine running in your browser. A wrong sign in the driver, a qubit read from the wrong end of a bit string or an off-by-one in a search would not crash anything. It would simply print a wrong table. So on 17 December 2026 I ran two scripts. The first, check_lab.mjs, compiles the lab's own engine with the TypeScript compiler, runs it on every preset and on all 36 random instances, prints the results and saves the problem definitions and the numbers to a file called lab.json. The second, check_python.py, reads only the problem definitions from that file and rebuilds every number another way.",
          "The point of the second script is that it shares as little as possible with the first. Where the engine uses split steps, it uses SciPy's dense matrix exponential at every step. Where the engine diagonalises with a Jacobi routine and builds the even sector by folding indices, it builds the even basis vectors explicitly and calls NumPy's eigvalsh. Where the engine's simulated annealing uses its own seeded random generator, the Python version uses NumPy's generator and a vectorised loop. And to check the convention that ties a basis state to a spin pattern, it builds the problem energy a third way, with Qiskit's SparsePauliOp, and compares the diagonal.",
        ],
        list: [
          "Convention: Qiskit's matrix diagonal equals the NumPy energies to 4.4 × 10⁻¹⁶ for all five problems, so qubit 0 really is the leftmost bit and plus one really is bit 0.",
          "Problem structure: the lowest energy, the number of lowest-energy configurations and the classical gap agree exactly for all five problems.",
          "Minimum gaps: agree to 4 × 10⁻¹⁴, at the same position on the 41-point grid.",
          "Success probabilities: all 35 cells of the success table agree to 2.2 × 10⁻⁴, so every printed percentage is the same.",
          "Simulated annealing: all 25 cells agree within 1.7 standard errors of the sampling noise.",
          "Random instances: all 36 gaps agree to 2 × 10⁻¹⁴, and every time to 90 percent is confirmed to within 0.0008 of the target.",
        ],
      },
      {
        h: "The problems, the gaps and the time to 90 percent",
        p: [
          "For the four presets with a well-defined gap the Python script found the same minimum gaps: 0.187198 at s = 0.925 for the weighted five-cycle, 0.438072 at 0.725 for the six-node graph, 0.851331 at 0.600 for the six-spin glass and 0.130891 at 0.625 for the chain with fields. The agreement is to 4 × 10⁻¹⁴, which is rounding error, because both scripts diagonalise the same matrices exactly and only the routines differ.",
          "The time to 90 percent is found by the engine with a doubling-then-halving search, so it is only as good as the bracket. I tested it directly: at the engine's time the SciPy success is between 0.9002 and 0.9006 for all four presets, and at 97 percent of that time it is between 0.891 and 0.895, below the target. So each reported time is within 3 percent of the true crossing, which is finer than the one decimal printed in the table and far finer than any conclusion drawn from it.",
          "The unweighted five-cycle is the exception, and the check showed why its table row needed a small change. Its ten lowest-energy configurations form five even combinations, and early in the sweep the gap the scan measures sits between two members of a degenerate level, so it is zero, up to rounding, at many points. The engine reported the position of that zero as s = 0.250 and the Python script as 0.175. Both are meaningless, because a zero gap has no single position. The table now prints not meaningful in that cell, as it already did for one over the gap squared.",
        ],
      },
      {
        h: "Success probabilities and the step error",
        p: [
          "All 35 cells of the success table agree to 2.2 × 10⁻⁴ between the split-step engine and the SciPy calculation at the same step counts. The largest differences come at long times with many steps, where the split-step error accumulates. The chain with fields shows it clearly. At T = 40 with 1,600 steps the engine gives 0.565395 and SciPy 0.565437, and SciPy with 6,400 steps gives 0.565437 again, so the SciPy figure is converged and the engine's figure is low by 4.2 × 10⁻⁵. That is the size of error the guide on running the anneal predicts for a second-order method at that step, and it is invisible at the one decimal place of a percentage.",
          "The unweighted five-cycle at 400 steps agrees to 10⁻⁶: 0.910914 against 0.910915 at T = 2, and the same six digits at T = 10 and T = 40. The convergence test in the same guide, 0.99953782, 0.99952854 and 0.99952796 for 100, 400 and 1,600 steps at T = 10, came out the same when I reran it.",
        ],
      },
      {
        h: "Simulated annealing within its noise",
        p: [
          "A simulated-annealing fraction from 400 runs is itself a random number, with a standard error of about 2.4 percentage points near 50 percent. So the check cannot ask for equal numbers. It asks whether an independent implementation, with a different random generator and 4,000 runs per cell, lands within the noise. It does. The largest difference over all 25 cells is 1.66 standard errors, and the pattern is the same: the six-spin glass reaches 99.2 percent at 500 sweeps in both, the weighted five-cycle levels off in the mid sixties in both, 64.8 in the lab and 66.6 in Python, and the chain with fields ends near 57 or 58 percent in both.",
          "This confirms that the lab's routine does what the guide on fair comparison says it does. It says nothing about whether the routine is a good baseline. It is not, and the guide explains why.",
        ],
      },
      {
        h: "The label that was wrong",
        p: [
          "One thing did not survive the check. The random-instance table said that two instances at each size did not reach 90 percent by T = 320. The search that produces that verdict starts at T = 1 and doubles, and it gives up as soon as the next doubling would pass the limit. With a limit of 320 the last time it tests is 256, because the next would be 512. So the true statement was not reaching 90 percent by T = 256.",
          "The difference matters for two of the six instances. Running them to T = 320 with SciPy, the four-spin instance with seed 107 reaches 0.9107 and the five-spin instance with seed 108 reaches 0.9359, so both would have counted as successes under the old label. The other four stay below: 0.6729, 0.7762, 0.1743 and 0.8296 at T = 320. I changed the limit in the engine to 256, which gives exactly the same numbers, and changed the labels in the table, in the lab's scaling tab and in the guide on hard instances to say T = 256.",
        ],
        callout: "No other number on this page changed. The fix is to the words, so that the table now says what the code actually did.",
      },
      {
        h: "Other claims in the guides",
        p: [
          "The guide on hard instances says that the ground state of a stoquastic Hamiltonian can be taken with all amplitudes non-negative, and that I checked this on three presets at three points of the sweep. The Python script repeated the check with NumPy's eigh: every off-diagonal element of the Hamiltonian is zero or negative, and the smallest ground-state amplitude over the nine cases is 3.513 × 10⁻⁴, for the six-spin glass at s = 0.8, the same as the engine's figure. The script in the guide on reproducing the lab gave exactly the output printed there when I ran it again, including the gaps of 2.0 at s = 0 and 0.4596 at s = 0.5.",
          "The worked numbers in the other guides were checked against the same runs: the ratios of time to one over gap squared, 2.36, 3.80, 6.34 and 2.72; the population on the answer for the six-node graph at T = 20, 4.2, 29.0 and 90.3 percent at s = 0.1, 0.5 and 1; and the minimum gaps, positions and classical gaps of all six instances that did not reach 90 percent.",
        ],
      },
      {
        h: "Run it yourself",
        p: [
          "Save the first script as check_lab.mjs in the root of a copy of the site's code, where the TypeScript compiler is already installed, and run it with Node. It prints the lines shown and writes lab.json. Then run the second script with Python, giving it that file. It needs NumPy, SciPy and Qiskit and took about a minute here.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB },
          { title: "Output of check_lab.mjs, 17 December 2026", code: CHECK_LAB_OUT },
          { title: "check_python.py", code: CHECK_PY },
          { title: "Output of check_python.py, 17 December 2026", code: CHECK_PY_OUT, note: "The unweighted five-cycle's position differs between the two scripts because its gap is zero there and has no meaningful position; the table now says so. The simulated-annealing fractions differ within the sampling noise, as they should." },
        ],
      },
    ],
    faq: [
      { q: "Why compare with SciPy rather than with another split-step code?", a: "Because a dense matrix exponential makes a different approximation. If both methods shared one, they could agree and both be wrong." },
      { q: "Why is Qiskit in the check?", a: "Only to settle the bit-order and sign convention by a third route. The anneal itself is plain linear algebra." },
      { q: "Was any bug found in the engine?", a: "No calculation was wrong. One label was: the search for the time to 90 percent stopped at 256, not at the 320 the table claimed, and the label now says 256." },
      { q: "How precise are the times to 90 percent?", a: "At each reported time the SciPy success is 0.9002 to 0.9006, and 3 percent earlier it is below 0.9, so each time is within 3 percent of the true crossing." },
      { q: "Can I check another problem?", a: "Yes. Add its fields and couplings to the list in the first script, rerun both scripts and compare." },
    ],
    tryIt: [
      { label: "Lab: the Gap scaling tab", href: "/quantum-annealing-lab" },
      { label: "Guide: Reproduce the lab in Python", href: "/quantum-annealing-lab#reproduce-the-annealing-lab-in-python" },
    ],
    related: ["reproduce-the-annealing-lab-in-python", "running-the-anneal-numerically", "scaling-and-hard-instances"],
  },
  {
    slug: "what-the-papers-say-about-quantum-annealing",
    title: "What the papers say",
    summary: "The seven sources behind this page, what each abstract reports, and how each one bears on what the lab shows and cannot show.",
    minutes: 8,
    sections: [
      {
        h: "How these sources were read",
        p: [
          "For this page I opened the abstract page of each of the seven sources listed at the bottom and read what it reports. I did not read every paper in full, and I say below what each abstract does and does not say. Where a guide on this page makes a claim that none of the seven supports, such as the Landau–Zener picture of a sweep through an avoided crossing, it gives it as standard textbook physics, not as something these papers state.",
        ],
      },
      {
        h: "Kadowaki and Nishimori, 1998",
        p: [
          "This is the paper usually credited with quantum annealing in the form used here, published in Physical Review E. Its abstract proposes adding quantum fluctuations to simulated annealing: a transverse field takes the role that temperature plays in the classical method and is lowered over time. The authors solved the time-dependent Schrödinger equation for small systems with various couplings and found that, with the same schedule, the quantum version reached the ground state with much higher probability than thermal annealing in almost all cases.",
          "The lab is a direct descendant of that numerical experiment: small systems, the exact Schrödinger equation, a transverse field that is turned down. The same caution applies to both. Small systems with the same schedule on both sides are a fair demonstration of the mechanism, not a measure of how either method scales.",
        ],
      },
      {
        h: "Farhi, Goldstone, Gutmann and Sipser, 2000",
        p: [
          "This paper proposed adiabatic evolution as a way of computing, aimed at satisfiability problems. The system starts in an easily prepared ground state and is moved slowly to a Hamiltonian whose ground state encodes the answer. The abstract ties the time needed to the minimum gap between the two lowest levels and says plainly that the authors could not estimate the gap in general. For some symmetric special cases they could, and there the algorithm runs in polynomial time.",
          "That is why the minimum gap is the central quantity in the lab, and why the guide on scaling refuses to read a trend from three sizes. Twenty-five years on, the general behaviour of the gap for hard problems is still the open question.",
        ],
      },
      {
        h: "Aharonov and colleagues, 2004",
        p: [
          "This paper shows that any quantum algorithm can be simulated efficiently by an adiabatic computation, so adiabatic computation and the circuit model are polynomially equivalent. The abstract adds that the result holds even for particles on a two-dimensional grid with nearest-neighbour interactions, and that it turns open questions about quantum algorithms into questions about spectral gaps.",
          "The equivalence needs Hamiltonians more general than the lab's. The lab's driver and problem terms are stoquastic, as the guide on scaling explains, and the universality result does not say that stoquastic annealing of an Ising problem is as powerful as a circuit computer.",
        ],
      },
      {
        h: "Bravyi, DiVincenzo, Oliveira and Terhal, 2006",
        p: [
          "This paper studies stoquastic Hamiltonians, those whose off-diagonal entries in the standard basis are real and non-positive, which is exactly the property the lab's Hamiltonian has. The abstract places the stoquastic local Hamiltonian problem in the complexity class AM and shows that its 2-local version is MA-hard. With a promise that the spectral gap is at least polynomially small, the problem is in PostBPP, and so is adiabatic computation with stoquastic Hamiltonians.",
          "In plain terms, stoquastic does not mean easy, but it does put stoquastic adiabatic computation inside a class that is not expected to contain everything a circuit computer can do. That is the theoretical background to the guide's statement that claims of advantage for stoquastic annealing must be tested against classical methods that exploit the absence of a sign problem.",
        ],
      },
      {
        h: "Johnson and colleagues, 2011",
        p: [
          "This Nature paper describes eight superconducting flux qubits with programmable couplings, used as an artificial Ising system. The abstract reports a clear signature of quantum annealing, separated from classical thermal annealing by how the time at which the dynamics freeze depends on temperature. Some authors were employees of D-Wave Systems, which was developing an annealing processor.",
          "The guide on real hardware uses this paper for one point only: that whether a physical annealer behaves quantum mechanically is an experimental question with experimental tests. Eight qubits is the scale of the lab, not of the machines that followed, and the abstract makes no claim about speed.",
        ],
      },
      {
        h: "Rønnow and colleagues, 2014",
        p: [
          "This Science paper asked how to define and detect a quantum speedup without being misled. It tested a D-Wave Two device with up to 503 qubits on random spin-glass instances, against simulated classical and quantum annealing. The abstract reports no evidence of speedup over the whole data set and inconclusive results when instances are compared one by one, and states that this does not rule out speedup for other classes of problems.",
          "The checklist in the guide on fair comparison follows the same logic: define success the same way on both sides, use many instances, and compare at sizes where a difference could grow. The lab's own comparison passes none of those tests, which is why it draws no conclusion.",
        ],
      },
      {
        h: "Albash and Lidar, 2018",
        p: [
          "This review in Reviews of Modern Physics covers adiabatic quantum computation as a closed-system model. Its abstract lists several versions of the adiabatic theorem, examples of algorithms with quantum speedups, proofs that the model is universal, and ends with a detailed discussion of stoquastic adiabatic computation, its obstacles and possible ways around them.",
          "It is the place to go for the exact conditions behind the rough rule that the time must be large compared with one over the gap squared, which this page treats only as a rule of thumb. The lab's table shows the rule off by a factor of 2.4 to 6.3 on five small problems, which is consistent with it being a scale and not a formula.",
        ],
      },
      {
        h: "What I did not open",
        list: [
          "Vendor documentation for any annealing machine, so the page gives no device figures. The hardware page keeps those.",
          "Later papers claiming an advantage for newer machines, and the classical responses to them. The hype-cycle page tracks those claims.",
          "The full text of the seven papers. The summaries above stay within what the abstracts say.",
        ],
      },
    ],
    faq: [
      { q: "Which paper should I read first?", a: "Kadowaki and Nishimori for the idea, then the Albash and Lidar review for the theory, then Rønnow et al. for how to benchmark." },
      { q: "Does any of these papers show that annealing beats classical methods?", a: "No. Kadowaki and Nishimori compare with thermal annealing on small systems with the same schedule, and Rønnow et al. found no evidence of speedup on the instances they tested." },
      { q: "Is adiabatic computation universal?", a: "With general Hamiltonians, yes, by the Aharonov et al. result. The stoquastic form used by the lab is not known to be." },
      { q: "Why read only abstracts?", a: "To keep every statement on this page to something I actually saw. The links let you read the full papers." },
    ],
    tryIt: [
      { label: "Hype cycle: quantum annealing", href: "/hype-cycle#quantum-annealing" },
      { label: "Research: Kadowaki and Nishimori, 1998", href: "/research/kadowaki-nishimori-quantum-annealing-1998" },
    ],
    related: ["what-quantum-annealing-is", "simulated-annealing-and-fair-comparison", "scaling-and-hard-instances"],
  },
];
