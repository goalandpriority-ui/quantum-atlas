import type { Reference } from "@/lib/content/gatesGuide";

export const QK_REVIEWED = "18 December 2026";

export type QSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "gram" | "acc" | "shot" | "conc";
};

export type QKGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: QSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "V. Havlíček, A. D. Córcoles, K. Temme, A. W. Harrow, A. Kandala, J. M. Chow and J. M. Gambetta, “Supervised learning with quantum-enhanced feature spaces,” Nature 567, 209 (2019), arXiv:1804.11326", url: "https://arxiv.org/abs/1804.11326v2", note: "Read the paper. Defines the feature map U_Φ(x) = exp(i Σ φ_S(x) Π Z_i) with two Hadamard layers, φ_i = x_i and φ_12 = (π − x₁)(π − x₂), runs it on two of five superconducting qubits with 50,000 shots per kernel entry, and classifies artificial data separated by a gap of 0.3, with 100 percent on two sets and 94.75 percent on a third. Conjectures, without proof, that such kernels are hard to estimate classically." },
  { label: "M. Schuld and N. Killoran, “Quantum machine learning in feature Hilbert spaces,” Physical Review Letters 122, 040504 (2019), arXiv:1803.07128", url: "https://arxiv.org/abs/1803.07128v1", note: "Read the paper. Every feature map gives rise to a kernel; a quantum state prepared from an input is a feature map, which can be used either to estimate a kernel for a classical method or as a variational classifier in the space of states." },
  { label: "H.-Y. Huang, M. Broughton, M. Mohseni, R. Babbush, S. Boixo, H. Neven and J. R. McClean, “Power of data in quantum machine learning,” Nature Communications 12, 2631 (2021), arXiv:2011.01938", url: "https://arxiv.org/abs/2011.01938v2", note: "Read the paper. Classical models given data can predict some functions that are hard to compute classically. A small geometric difference between a classical and a quantum kernel guarantees that the classical model does as well or better. Proposes projected quantum kernels, with an advantage of more than 20 percent on engineered data up to 30 qubits." },
  { label: "Y. Liu, S. Arunachalam and K. Temme, “A rigorous and robust quantum speed-up in supervised machine learning,” Nature Physics (2021), arXiv:2010.02174", url: "https://arxiv.org/abs/2010.02174v2", note: "Read the paper. A classification problem built on the discrete logarithm, on which no efficient classical learner beats guessing by more than an inverse polynomial if discrete logarithms are hard, while a quantum kernel on a fault-tolerant computer stays accurate under shot noise. The authors call the problem not practically motivated." },
  { label: "S. Thanasilp, S. Wang, M. Cerezo and Z. Holmes, “Exponential concentration in quantum kernel methods,” Nature Communications 15, 5200 (2024), arXiv:2208.11060", url: "https://arxiv.org/abs/2208.11060v2", note: "Read the paper. Kernel values can concentrate exponentially in the number of qubits, from four sources: expressivity, global measurements, entanglement and noise. Then exponentially many shots are needed, and with a polynomial budget the estimated Gram matrix is the identity with high probability." },
  { label: "R. Shaydulin and S. M. Wild, “Importance of kernel bandwidth in quantum machine learning,” Physical Review A 106, 042407 (2022), arXiv:2111.05451", url: "https://arxiv.org/abs/2111.05451v1", note: "Read the abstract. Scaling the inputs by a bandwidth moves quantum kernels from underfitting to overfitting, and tuning it can mitigate the exponential decay of kernel values with the number of qubits." },
  { label: "Qiskit documentation, “zz_feature_map”", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/dev/qiskit.circuit.library.zz_feature_map", note: "Read the page. A second-order Pauli-Z evolution circuit: Hadamards, phase gates P(2φ(x_i)) and, for each pair, CX, P(2φ(x_i, x_j)), CX, with φ(x) = x and φ(x, y) = (π − x)(π − y), two repetitions and full entanglement by default. The check guide uses it." },
  { label: "scikit-learn documentation, “KernelRidge”", url: "https://scikit-learn.org/stable/modules/generated/sklearn.kernel_ridge.KernelRidge.html", note: "Read the page. Kernel ridge regression combines ridge regression with the kernel trick, is fitted in closed form, takes a precomputed kernel, and has the same model form as support vector regression with a squared-error loss. The check guide uses it." },
];

const DEMO = `import numpy as np

def zz_state(x, reps=2):
    n = len(x)
    size = 2 ** n
    h = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
    hn = np.array([[1.0]])
    for _ in range(n):
        hn = np.kron(hn, h)
    phase = np.zeros(size)
    for z in range(size):
        s = [-1 if (z >> (n - 1 - q)) & 1 else 1 for q in range(n)]
        phase[z] = sum(x[i] * s[i] for i in range(n)) + sum(
            (np.pi - x[i]) * (np.pi - x[j]) * s[i] * s[j] for i in range(n) for j in range(i + 1, n))
    psi = np.zeros(size, dtype=complex)
    psi[0] = 1
    for _ in range(reps):
        psi = np.exp(1j * phase) * (hn @ psi)
    return psi

def kernel(x, y, reps=2):
    return abs(np.vdot(zz_state(x, reps), zz_state(y, reps))) ** 2

points = [[0.3, 1.1], [2.0, 4.5], [5.5, 0.7], [3.1, 3.1]]
gram = np.array([[kernel(a, b) for b in points] for a in points])
print(np.round(gram, 4))
print("smallest eigenvalue", f"{np.linalg.eigvalsh(gram).min():.2e}")

# concentration: kernel values for random input pairs
rng = np.random.default_rng(0)
for n in (2, 4, 6, 8):
    vals = [kernel(rng.uniform(0, 2 * np.pi, n), rng.uniform(0, 2 * np.pi, n)) for _ in range(200)]
    print(f"{n} qubits: mean {np.mean(vals):.2e}  variance {np.var(vals, ddof=1):.2e}  2^-n {2.0 ** -n:.2e}")

# kernel ridge classification: ZZ kernel versus RBF on two rings
def rings(m):
    labels = np.where(np.arange(m) % 2 == 0, 1, -1)
    radius = np.where(labels == 1, 0.8, 2.0)
    angle = rng.uniform(0, 2 * np.pi, m)
    pts = np.pi + radius[:, None] * np.c_[np.cos(angle), np.sin(angle)] + 0.12 * rng.normal(size=(m, 2))
    return np.clip(pts, 0, 2 * np.pi), labels

x, y = rings(60)
xtr, ytr, xte, yte = x[:36], y[:36], x[36:], y[36:]

def ridge_accuracy(k_tr, k_te, lam=0.01):
    alpha = np.linalg.solve(k_tr + lam * np.eye(len(ytr)), ytr)
    return np.mean(np.sign(k_te @ alpha) == yte)

zz_tr = np.array([[kernel(a, b) for b in xtr] for a in xtr])
zz_te = np.array([[kernel(a, b) for b in xtr] for a in xte])
def rbf(a, b, g):
    return np.exp(-g * ((a[:, None, :] - b[None, :, :]) ** 2).sum(-1))
print("ZZ kernel accuracy", round(ridge_accuracy(zz_tr, zz_te), 3))
print("RBF kernel accuracy", round(ridge_accuracy(rbf(xtr, xtr, 0.3), rbf(xte, xtr, 0.3)), 3))
`;

const DEMO_OUT = `[[1.     0.3579 0.3272 0.1637]
 [0.3579 1.     0.1693 0.7842]
 [0.3272 0.1693 1.     0.3107]
 [0.1637 0.7842 0.3107 1.    ]]
smallest eigenvalue 1.60e-01
2 qubits: mean 3.20e-01  variance 4.99e-02  2^-n 2.50e-01
4 qubits: mean 7.46e-02  variance 5.14e-03  2^-n 6.25e-02
6 qubits: mean 2.10e-02  variance 3.72e-04  2^-n 1.56e-02
8 qubits: mean 4.81e-03  variance 2.24e-05  2^-n 3.91e-03
ZZ kernel accuracy 0.417
RBF kernel accuracy 1.0`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const m of ["qkernel", "sim", "linalg"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${m}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "\\.\\/(\\w+)"/g, 'from "./$1.mjs"');
  fs.writeFileSync(\`_chk/\${m}.mjs\`, src);
}
const Q = await import(process.cwd() + "/_chk/qkernel.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const P = [[0.3, 1.1], [2.0, 4.5], [5.5, 0.7], [3.1, 3.1]];
lab.gram = Q.gram("zz", P, P, 2);
console.log("Gram (ZZ, reps 2):"); lab.gram.forEach((r) => console.log(r.map((v) => v.toFixed(6)).join(" ")));
console.log("min eig of 4-point Gram", Q.minEigen(lab.gram).toFixed(6));
lab.angle = Q.kernelValue("angle", [0.3, 1.1], [2.0, 4.5]);
console.log("angle kernel", lab.angle.toFixed(6), "closed", Q.angleKernelClosed([0.3, 1.1], [2.0, 4.5]).toFixed(6), "cos2(.85)cos2(1.7)", (Math.cos(0.85) ** 2 * Math.cos(1.7) ** 2).toFixed(6));
lab.three = Q.kernelValue("zz", [0.3, 1.1, 2.2], [1.0, 0.4, 5.0], 2);
console.log("3-qubit ZZ", lab.three.toFixed(6));
const d40 = Q.makeData("circles", 40, 5);
console.log("40-point Gram min eig (circles seed 5)", Q.minEigen(Q.gram("zz", d40.X, d40.X, 2)).toExponential(2));
const d40e = Q.makeData("engineered", 40, 100);
console.log("40-point Gram min eig (engineered seed 100)", Q.minEigen(Q.gram("zz", d40e.X, d40e.X, 2)).toExponential(2));
// accuracy table
lab.acc = []; lab.data = {};
for (const d of Q.DATASETS) for (const reps of [1, 2, 3]) {
  let q = 0, r = 0, al = 0; const R = 20; const gs = {};
  for (let s = 0; s < R; s++) { const dd = Q.makeData(d.id, 60, 100 + s); if (reps === 1) lab.data[d.id + s] = dd; const e = Q.evaluate(dd, "zz", reps); q += e.quantum / R; r += e.rbf / R; al += e.align / R; gs[e.gamma] = (gs[e.gamma] || 0) + 1; }
  lab.acc.push({ id: d.id, reps, q, r, al });
  console.log(\`\${d.id} reps \${reps}: quantum \${(100 * q).toFixed(1)}% rbf \${(100 * r).toFixed(1)}% align \${al.toFixed(3)} rbf widths \${JSON.stringify(gs)}\`);
}
// shot table
const de = Q.makeData("engineered", 60, 100);
lab.exact = [0.01, 0.5].map((lam) => Q.evaluate(de, "zz", 2, lam).quantum);
console.log("exact engineered seed 100: lam .01", lab.exact[0], "lam .5", lab.exact[1]);
lab.shot = [];
for (const lam of [0.01, 0.5]) for (const shots of [10, 100, 1000, 10000]) {
  let a = 0, me = 0; const accs = [];
  for (let k = 0; k < 3; k++) { const r = Q.shotAccuracy(de, "zz", 2, shots, 10 + 7 * k, lam); a += r.acc / 3; accs.push(r.acc); }
  for (let k = 0; k < 5; k++) me += Q.shotAccuracy(de, "zz", 2, shots, 10 + 7 * k, lam).minEig / 5;
  lab.shot.push({ lam, shots, acc: a, minEig: me });
  console.log(\`lam \${lam} shots \${shots}: acc \${(100 * a).toFixed(1)}% (draws \${accs.map((x) => x.toFixed(3)).join(" ")}) mean min eig over 5 draws \${me.toFixed(3)}\`);
}
lab.conc = [2, 4, 6, 8, 10].map((nq) => ({ nq, ...Q.kernelSpread(nq, 2, 300, 7 + nq) }));
lab.conc.forEach((c) => console.log(\`conc \${c.nq}: mean \${c.mean.toExponential(2)} var \${c.variance.toExponential(2)} 2^-n \${(2 ** -c.nq).toExponential(2)}\`));
for (const reps of [1, 4]) console.log(\`conc reps \${reps}:\`, [2, 4, 6, 8, 10].map((nq) => { const c = Q.kernelSpread(nq, reps, 300, 7 + nq); return \`\${nq}: \${c.mean.toExponential(2)}/\${c.variance.toExponential(2)}\`; }).join("  "));
// random pairs for independent check
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
lab.pairs = [];
for (const n of [1, 2, 3, 4, 5]) for (const reps of [1, 2, 3]) for (let k = 0; k < 4; k++) {
  const x = Array.from({ length: n }, () => 2 * Math.PI * rnd()), y = Array.from({ length: n }, () => 2 * Math.PI * rnd());
  lab.pairs.push({ x, y, reps, zz: Q.kernelValue("zz", x, y, reps), angle: Q.kernelValue("angle", x, y) });
}
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log(\`\${lab.pairs.length} pairs written\`);`;

const CHECK_LAB_OUT = `Gram (ZZ, reps 2):
1.000000 0.357859 0.327221 0.163691
0.357859 1.000000 0.169271 0.784192
0.327221 0.169271 1.000000 0.310675
0.163691 0.784192 0.310675 1.000000
min eig of 4-point Gram 0.160070
angle kernel 0.007231 closed 0.007231 cos2(.85)cos2(1.7) 0.007231
3-qubit ZZ 0.037876
40-point Gram min eig (circles seed 5) -1.67e-15
40-point Gram min eig (engineered seed 100) -1.06e-15
circles reps 1: quantum 56.7% rbf 100.0% align 0.046 rbf widths {"0.1":20}
circles reps 2: quantum 68.5% rbf 100.0% align 0.069 rbf widths {"0.1":20}
circles reps 3: quantum 67.7% rbf 100.0% align 0.071 rbf widths {"0.1":20}
moons reps 1: quantum 90.4% rbf 97.3% align 0.201 rbf widths {"1":2,"0.3":11,"0.1":7}
moons reps 2: quantum 88.3% rbf 97.3% align 0.112 rbf widths {"1":2,"0.3":11,"0.1":7}
moons reps 3: quantum 73.3% rbf 97.3% align 0.063 rbf widths {"1":2,"0.3":11,"0.1":7}
xor reps 1: quantum 51.7% rbf 90.8% align 0.074 rbf widths {"1":9,"3":3,"10":1,"0.1":7}
xor reps 2: quantum 52.7% rbf 90.8% align 0.078 rbf widths {"1":9,"3":3,"10":1,"0.1":7}
xor reps 3: quantum 52.3% rbf 90.8% align 0.062 rbf widths {"1":9,"3":3,"10":1,"0.1":7}
engineered reps 1: quantum 75.6% rbf 83.3% align 0.384 rbf widths {"1":4,"3":2,"10":1,"0.3":5,"0.1":8}
engineered reps 2: quantum 91.0% rbf 83.3% align 0.540 rbf widths {"1":4,"3":2,"10":1,"0.3":5,"0.1":8}
engineered reps 3: quantum 94.0% rbf 83.3% align 0.529 rbf widths {"1":4,"3":2,"10":1,"0.3":5,"0.1":8}
exact engineered seed 100: lam .01 0.875 lam .5 0.9583333333333334
lam 0.01 shots 10: acc 52.8% (draws 0.625 0.458 0.500) mean min eig over 5 draws -1.241
lam 0.01 shots 100: acc 58.3% (draws 0.625 0.583 0.542) mean min eig over 5 draws -0.354
lam 0.01 shots 1000: acc 51.4% (draws 0.625 0.417 0.500) mean min eig over 5 draws -0.102
lam 0.01 shots 10000: acc 56.9% (draws 0.500 0.583 0.625) mean min eig over 5 draws -0.033
lam 0.5 shots 10: acc 59.7% (draws 0.667 0.500 0.625) mean min eig over 5 draws -1.241
lam 0.5 shots 100: acc 91.7% (draws 0.917 0.875 0.958) mean min eig over 5 draws -0.354
lam 0.5 shots 1000: acc 95.8% (draws 0.958 0.958 0.958) mean min eig over 5 draws -0.102
lam 0.5 shots 10000: acc 95.8% (draws 0.958 0.958 0.958) mean min eig over 5 draws -0.033
conc 2: mean 3.12e-1 var 5.34e-2 2^-n 2.50e-1
conc 4: mean 7.34e-2 var 4.26e-3 2^-n 6.25e-2
conc 6: mean 1.76e-2 var 2.64e-4 2^-n 1.56e-2
conc 8: mean 5.58e-3 var 3.15e-5 2^-n 3.91e-3
conc 10: mean 1.79e-3 var 2.92e-6 2^-n 9.77e-4
conc reps 1: 2: 2.66e-1/5.57e-2  4: 6.05e-2/3.67e-3  6: 1.77e-2/2.84e-4  8: 5.17e-3/2.82e-5  10: 1.68e-3/2.85e-6
conc reps 4: 2: 3.49e-1/5.12e-2  4: 7.37e-2/5.10e-3  6: 1.70e-2/2.82e-4  8: 4.46e-3/2.05e-5  10: 1.06e-3/1.06e-6
60 pairs written`;

const CHECK_PY = `import json, numpy as np, warnings
from qiskit.circuit.library import zz_feature_map
from qiskit.quantum_info import Statevector
from sklearn.kernel_ridge import KernelRidge
from sklearn.metrics.pairwise import rbf_kernel
warnings.filterwarnings("ignore")
lab = json.load(open("lab.json"))

def qiskit_state(x, reps):
    qc = zz_feature_map(len(x), reps=reps, entanglement="full")
    qc = qc.assign_parameters(list(x))
    return Statevector(qc).data

def qkern(x, y, reps=2):
    return abs(np.vdot(qiskit_state(x, reps), qiskit_state(y, reps))) ** 2

# 1. Gram matrix of the four inputs against Qiskit's ZZFeatureMap (full entanglement, 2 reps)
P = [[0.3, 1.1], [2.0, 4.5], [5.5, 0.7], [3.1, 3.1]]
G = np.array([[qkern(a, b) for b in P] for a in P])
print("Qiskit ZZFeatureMap Gram:\\n", np.round(G, 6))
print("max diff vs lab", np.abs(G - np.array(lab["gram"])).max())
print("min eig", np.linalg.eigvalsh(G).min())
print("3-qubit", round(qkern([0.3, 1.1, 2.2], [1.0, 0.4, 5.0]), 6), "lab", round(lab["three"], 6))
# 2. random pairs, 1-5 qubits, 1-3 reps; angle encoding by closed form
dz = max(abs(qkern(p["x"], p["y"], p["reps"]) - p["zz"]) for p in lab["pairs"] if len(p["x"]) > 1)
da = max(abs(np.prod(np.cos((np.array(p["x"]) - np.array(p["y"])) / 2) ** 2) - p["angle"]) for p in lab["pairs"])
print(f"{sum(len(p['x']) > 1 for p in lab['pairs'])} random pairs (2-5 qubits): max |Qiskit - lab| ZZ {dz:.1e}, angle closed form {da:.1e}")

# 3. accuracy table with scikit-learn KernelRidge (alpha = lambda) and sklearn's RBF kernel
def zzgram(A, B, reps):
    SA = [qiskit_state(a, reps) for a in A]; SB = [qiskit_state(b, reps) for b in B]
    return np.abs(np.array(SA).conj() @ np.array(SB).T) ** 2
def ridge_acc(Ktr, Kte, ytr, yte, lam):
    m = KernelRidge(alpha=lam, kernel="precomputed").fit(Ktr, ytr)
    return np.mean(np.where(m.predict(Kte) >= 0, 1, -1) == yte)
def align(K, y):
    Y = np.outer(y, y); return (K * Y).sum() / np.sqrt((K * K).sum() * (Y * Y).sum())
names = ["circles", "moons", "xor", "engineered"]
rows = {}
for d in names:
    for reps in (1, 2, 3):
        q = r = al = 0
        for s in range(20):
            D = lab["data"][d + str(s)]; X = np.array(D["X"]); y = np.array(D["y"])
            xtr, ytr, xte, yte = X[:36], y[:36], X[36:], y[36:]
            K = zzgram(xtr, xtr, reps); Kt = zzgram(xte, xtr, reps)
            q += ridge_acc(K, Kt, ytr, yte, 0.01) / 20; al += align(K, ytr) / 20
            r += max(ridge_acc(rbf_kernel(xtr, xtr, gamma=g), rbf_kernel(xte, xtr, gamma=g), ytr, yte, 0.01) for g in (0.1, 0.3, 1, 3, 10)) / 20
        L = next(a for a in lab["acc"] if a["id"] == d and a["reps"] == reps)
        print(f"{d} reps {reps}: quantum {100*q:.1f}% (lab {100*L['q']:.1f}) rbf {100*r:.1f}% (lab {100*L['r']:.1f}) align {al:.3f} (lab {L['al']:.3f})")
        if d == "engineered" and reps == 2: eng = (xtr, ytr, xte, yte)

# 4. shot noise with numpy's binomial generator (different random numbers from the lab)
D = lab["data"]["engineered0"]; X = np.array(D["X"]); y = np.array(D["y"])
xtr, ytr, xte, yte = X[:36], y[:36], X[36:], y[36:]
K = zzgram(xtr, xtr, 2); Kt = zzgram(xte, xtr, 2)
print("exact, engineered sample 0:", ridge_acc(K, Kt, ytr, yte, 0.01), ridge_acc(K, Kt, ytr, yte, 0.5))
rng = np.random.default_rng(1)
for shots in (10, 100, 1000, 10000):
    out = {0.01: [], 0.5: []}; me = []; norms = []
    for _ in range(20):
        Kn = rng.binomial(shots, K) / shots; Kn = np.triu(Kn, 1); Kn = Kn + Kn.T + np.eye(36)
        Ktn = rng.binomial(shots, Kt) / shots
        me.append(np.linalg.eigvalsh(Kn).min()); norms.append(np.linalg.norm(Kn - K, 2))
        for lam in out: out[lam].append(ridge_acc(Kn, Ktn, ytr, yte, lam))
    print(f"shots {shots}: acc lam .01 {100*np.mean(out[0.01]):.0f}%  lam .5 {100*np.mean(out[0.5]):.0f}%  mean min eig {np.mean(me):.3f}  noise spectral norm {np.mean(norms):.3f}  max entry sd {np.sqrt(0.25/shots):.4f}")
print("training kernel: mean off-diagonal value", round(K[np.triu_indices(36, 1)].mean(), 3))

# 5. concentration with numpy's generator, 200 pairs, and Haar reference 1/2^n
rng = np.random.default_rng(0)
for n in (2, 4, 6, 8, 10):
    v = [qkern(rng.uniform(0, 2*np.pi, n), rng.uniform(0, 2*np.pi, n)) for _ in range(200)]
    L = next(c for c in lab["conc"] if c["nq"] == n)
    print(f"{n} qubits: mean {np.mean(v):.2e} (lab {L['mean']:.2e}) var {np.var(v, ddof=1):.2e} (lab {L['variance']:.2e}) ratio {L['variance']/np.var(v, ddof=1):.2f}  Haar mean {2.0**-n:.2e} Haar var {(2**n-1)/(2**(2*n)*(2**n+1)):.2e}")`;

const CHECK_PY_OUT = `Qiskit ZZFeatureMap Gram:
 [[1.       0.357859 0.327221 0.163691]
 [0.357859 1.       0.169271 0.784192]
 [0.327221 0.169271 1.       0.310675]
 [0.163691 0.784192 0.310675 1.      ]]
max diff vs lab 3.774758283725532e-15
min eig 0.1600698958113978
3-qubit 0.037876 lab 0.037876
48 random pairs (2-5 qubits): max |Qiskit - lab| ZZ 2.7e-15, angle closed form 3.3e-16
circles reps 1: quantum 56.7% (lab 56.7) rbf 100.0% (lab 100.0) align 0.046 (lab 0.046)
circles reps 2: quantum 68.5% (lab 68.5) rbf 100.0% (lab 100.0) align 0.069 (lab 0.069)
circles reps 3: quantum 67.7% (lab 67.7) rbf 100.0% (lab 100.0) align 0.071 (lab 0.071)
moons reps 1: quantum 90.4% (lab 90.4) rbf 97.3% (lab 97.3) align 0.201 (lab 0.201)
moons reps 2: quantum 88.3% (lab 88.3) rbf 97.3% (lab 97.3) align 0.112 (lab 0.112)
moons reps 3: quantum 73.3% (lab 73.3) rbf 97.3% (lab 97.3) align 0.063 (lab 0.063)
xor reps 1: quantum 51.7% (lab 51.7) rbf 90.8% (lab 90.8) align 0.074 (lab 0.074)
xor reps 2: quantum 52.7% (lab 52.7) rbf 90.8% (lab 90.8) align 0.078 (lab 0.078)
xor reps 3: quantum 52.3% (lab 52.3) rbf 90.8% (lab 90.8) align 0.062 (lab 0.062)
engineered reps 1: quantum 75.6% (lab 75.6) rbf 83.3% (lab 83.3) align 0.384 (lab 0.384)
engineered reps 2: quantum 91.0% (lab 91.0) rbf 83.3% (lab 83.3) align 0.540 (lab 0.540)
engineered reps 3: quantum 94.0% (lab 94.0) rbf 83.3% (lab 83.3) align 0.529 (lab 0.529)
exact, engineered sample 0: 0.875 0.9583333333333334
shots 10: acc lam .01 58%  lam .5 61%  mean min eig -1.240  noise spectral norm 1.504  max entry sd 0.1581
shots 100: acc lam .01 58%  lam .5 87%  mean min eig -0.358  noise spectral norm 0.468  max entry sd 0.0500
shots 1000: acc lam .01 58%  lam .5 96%  mean min eig -0.106  noise spectral norm 0.146  max entry sd 0.0158
shots 10000: acc lam .01 64%  lam .5 96%  mean min eig -0.034  noise spectral norm 0.047  max entry sd 0.0050
training kernel: mean off-diagonal value 0.34
2 qubits: mean 3.20e-01 (lab 3.12e-01) var 4.99e-02 (lab 5.34e-02) ratio 1.07  Haar mean 2.50e-01 Haar var 3.75e-02
4 qubits: mean 7.46e-02 (lab 7.34e-02) var 5.14e-03 (lab 4.26e-03) ratio 0.83  Haar mean 6.25e-02 Haar var 3.45e-03
6 qubits: mean 2.10e-02 (lab 1.76e-02) var 3.72e-04 (lab 2.64e-04) ratio 0.71  Haar mean 1.56e-02 Haar var 2.37e-04
8 qubits: mean 4.81e-03 (lab 5.58e-03) var 2.24e-05 (lab 3.15e-05) ratio 1.41  Haar mean 3.91e-03 Haar var 1.51e-05
10 qubits: mean 1.98e-03 (lab 1.79e-03) var 2.61e-06 (lab 2.92e-06) ratio 1.12  Haar mean 9.77e-04 Haar var 9.52e-07`;

export const guides: QKGuide[] = [
  {
    slug: "what-a-quantum-kernel-is",
    title: "What a quantum kernel is",
    summary: "A kernel measures the similarity of two inputs. A quantum kernel computes that similarity as the overlap of two quantum states. This guide builds the idea from scratch, shows a Gram matrix and explains what makes a kernel valid.",
    minutes: 10,
    sections: [
      {
        h: "Kernels in one paragraph",
        p: [
          "Many machine learning methods only need to know how similar two data points are, not the points themselves. A function that returns a similarity score for any two inputs is called a kernel. Support vector machines and kernel ridge regression are built entirely from kernel values. The trick of kernel methods is that a kernel can correspond to a very rich set of features, even infinitely many, without ever writing those features down. The classical radial basis function kernel, exp(−γ‖x − x′‖²), is the standard example.",
          "A quantum kernel does the same with a quantum computer. An input x is turned into a quantum state |φ(x)⟩ by a circuit called a feature map, and the similarity of x and x′ is the squared overlap k(x, x′) = |⟨φ(x)|φ(x′)⟩|². The space of quantum states plays the role of the feature space.",
        ],
        formula: ["k(x, x′) = |⟨φ(x)|φ(x′)⟩|²"],
      },
      {
        h: "How the number is obtained on hardware",
        p: [
          "On a quantum computer, the overlap is estimated by running the feature-map circuit for x, then the inverse of the circuit for x′, and measuring the probability that all qubits return to zero. That probability equals the kernel value. Each estimate needs many shots, because each shot gives one yes or no, and the shot noise guide covers what that does to learning. In the lab the states are simulated exactly on a classical computer, so every value is exact unless you choose the shot-noise tab.",
        ],
      },
      {
        h: "The Gram matrix",
        p: [
          "For a training set of m points, the kernel values between all pairs form an m by m table called the Gram matrix. The table shows one for the ZZ feature map with two repetitions on four inputs. The diagonal is 1, because every state overlaps perfectly with itself. The off-diagonal values lie between 0 and 1, and a larger value means the two inputs are treated as more alike. The inputs (2.0, 4.5) and (3.1, 3.1) have a kernel value of 0.7842, and (0.3, 1.1) and (3.1, 3.1) have 0.1637. These numbers agree with an independent NumPy implementation to the digits shown.",
        ],
        table: "gram",
      },
      {
        h: "What makes a kernel valid",
        list: [
          "Symmetric: k(x, x′) = k(x′, x). An overlap squared is symmetric.",
          "Positive semi-definite: every Gram matrix has non-negative eigenvalues. A quantum kernel is an inner product of density matrices, so it satisfies this automatically. The lab prints the smallest Gram eigenvalue, which comes out at the level of 10⁻¹⁵, rounding error.",
          "Bounded: values lie in [0, 1].",
        ],
        p: ["Validity is what lets the training algorithms work. An estimated Gram matrix, built from finite shots, may break positive semi-definiteness, and that is why the lab shows negative eigenvalues in the shot noise tab."],
      },
      {
        h: "What a quantum kernel is not",
        list: [
          "It is not automatically better than a classical kernel. Whether it helps depends on the data, and the later guides show cases where it does not.",
          "It is not a quantum computer reading your data faster. The input is a classical vector, and loading it is done by the feature-map circuit.",
          "It is not the only quantum approach to machine learning. Variational circuits trained by gradient descent are a different approach, though Schuld and Killoran, in the sources, describe both as working in the same space of quantum states.",
        ],
        callout: "A quantum kernel is the squared overlap of two feature states. It is a valid kernel automatically, and whether it is useful depends on the data.",
      },
    ],
    tryIt: [
      { label: "Lab, Feature map and kernel tab: move the reference point and read the similarity picture", href: "/quantum-kernel-lab" },
      { label: "Algorithms: quantum kernel estimation", href: "/algorithms/quantum-kernel-estimation" },
      { label: "Density Matrix Lab: fidelity", href: "/density-matrix-lab#fidelity-and-trace-distance" },
    ],
    faq: [
      { q: "Is the kernel the same as the fidelity of the states?", a: "For pure states, yes. The squared overlap is the fidelity." },
      { q: "Why do we square the overlap?", a: "Because the overlap is a complex number, and its squared magnitude is the probability that the compute-uncompute circuit returns to zero. It also guarantees a real, non-negative value." },
      { q: "Can I use any quantum state as a feature?", a: "You can, but the feature map has to be a circuit you can run efficiently, and it has to depend on the input." },
      { q: "What is the feature space dimension?", a: "For n qubits the state lives in a space of dimension 2^n, and the kernel is an inner product of the density matrices in a space of dimension 4^n." },
    ],
    related: ["feature-maps-angle-encoding-and-the-zz-map", "training-a-kernel-classifier", "when-quantum-kernels-help-and-when-they-do-not"],
  },
  {
    slug: "feature-maps-angle-encoding-and-the-zz-map",
    title: "Feature maps: angle encoding and the ZZ map",
    summary: "Two feature maps in the lab. Angle encoding gives a product state and a kernel you can write by hand. The ZZ map adds entangling phases and repeats. This guide defines both and shows how to check the simulation.",
    minutes: 10,
    sections: [
      {
        h: "Angle encoding",
        p: [
          "The simplest feature map rotates each qubit by an angle equal to one input feature: qubit i goes from |0⟩ to cos(x_i/2)|0⟩ + sin(x_i/2)|1⟩. The total state is a product of single-qubit states. The overlap of two such states is the product of the single-qubit overlaps, so the kernel is the product of cos²((x_i − x′_i)/2) over the features.",
          "The lab checks this closed form against the state-overlap code and they agree to rounding error. The kernel for (0.3, 1.1) and (2.0, 4.5) is 0.007231, which is cos²(0.85) times cos²(1.7). That value is small because the two points are far apart in both features.",
        ],
        formula: ["k(x, x′) = Π_i cos²( (x_i − x′_i) / 2 )"],
      },
      {
        h: "Why a product kernel is a weak choice",
        p: [
          "Because the kernel factorises, it treats each feature on its own. It cannot represent interactions, such as 'the label depends on whether x₁ and x₂ are both large'. It is also easy to compute on a classical computer, so it offers no route to a quantum advantage. It is useful as a baseline and for checking code.",
        ],
      },
      {
        h: "The ZZ feature map",
        p: [
          "The ZZ map, used by Havlíček and colleagues in their 2019 experiment, applies a layer of Hadamard gates to every qubit and then a diagonal phase that depends on the input. The phase for a basis state with spins s_i = ±1 is Σ x_i s_i + Σ_{i<j} (π − x_i)(π − x_j) s_i s_j. The first sum encodes each feature separately. The second sum couples pairs of features through a product, which is what makes the map entangling. The layer is repeated a number of times, the repetitions in the lab. The Hadamards between repetitions turn phases into amplitude differences, so the repeated map is richer than a single layer.",
          "The lab simulates this exactly with a state vector. For two qubits it has four amplitudes and for ten qubits 1,024, which is trivial on a classical computer. The cost grows as 2^n, which is why a classical simulation of a wide feature map becomes impossible, and also why a claim of advantage can only apply to wide maps.",
        ],
        formula: ["phase(s) = Σ_i x_i s_i + Σ_{i<j} (π − x_i)(π − x_j) s_i s_j"],
      },
      {
        h: "Checking the simulation",
        list: [
          "The two-qubit Gram matrix of four inputs agrees with an independent NumPy implementation to six decimals, and with Qiskit's own ZZ feature map circuit to 3.8 × 10⁻¹⁵. For instance k((0.3, 1.1), (2.0, 4.5)) = 0.357859 in both.",
          "A three-qubit value, k((0.3, 1.1, 2.2), (1.0, 0.4, 5.0)) = 0.037876, also agrees.",
          "The smallest eigenvalue of a 40-point Gram matrix is −1.7 × 10⁻¹⁵ on one sample of the two rings and −1.1 × 10⁻¹⁵ on the engineered data, so the matrix is positive semi-definite up to rounding.",
        ],
        p: ["Phase conventions differ between papers and libraries, for instance in factors of 2. The lab uses the convention stated above, and results from a different convention would give different numbers for the same inputs."],
      },
      {
        h: "Repetitions",
        p: [
          "More repetitions make the map more expressive but also change the kernel's shape in ways that are hard to predict. In the lab's accuracy table, the interleaved-arcs dataset gets worse with more repetitions, from 90.4 percent at one repetition to 73.3 percent at three, while the engineered dataset gets better, from 75.6 to 94.0 percent. There is no general rule that more is better.",
        ],
        callout: "Angle encoding gives a product kernel with a closed form. The ZZ map adds pairwise phases and repetitions, and its kernel is checked here against NumPy.",
      },
    ],
    tryIt: [
      { label: "Lab, Feature map and kernel tab: switch between angle encoding and the ZZ map", href: "/quantum-kernel-lab" },
      { label: "Lab, Classify tab: change the repetitions on the arcs dataset", href: "/quantum-kernel-lab" },
    ],
    faq: [
      { q: "Why use inputs in the range 0 to 2π?", a: "The features appear as angles, so values outside that range wrap around and map to the same states as their remainders." },
      { q: "Do I need to scale my data?", a: "Yes. A scale that is too large or too small makes the kernel too wiggly or too flat. This is the quantum counterpart of choosing the RBF width." },
      { q: "Is the ZZ map the standard choice?", a: "It is a common one. Qiskit ships it as zz_feature_map, with the same functions as the lab and two repetitions by default, and the check guide shows its kernel equals the lab's. There are many other feature maps." },
      { q: "Does the lab use real hardware gates?", a: "No. It simulates the ideal states. Real devices add noise and compile the circuit to native gates." },
    ],
    related: ["what-a-quantum-kernel-is", "training-a-kernel-classifier", "exponential-concentration-and-wide-feature-maps"],
  },
  {
    slug: "training-a-kernel-classifier",
    title: "Training a kernel classifier",
    summary: "Kernel ridge regression turns a Gram matrix into a classifier with one linear solve. This guide explains the method, the role of regularisation and kernel-target alignment, and how the lab compares with an RBF baseline.",
    minutes: 10,
    sections: [
      {
        h: "Kernel ridge classification",
        p: [
          "Given m training points with labels y_i = ±1 and a kernel, the lab solves (K + λI) α = y for the weights α, where K is the Gram matrix and λ is a regularisation constant. A new point x is classified by the sign of Σ_i α_i k(x, x_i). This needs one linear solve of size m and kernel values between the new point and every training point. It is simpler than a support vector machine, and for this purpose it works similarly.",
          "The lab uses 60 points, 36 for training and 24 for testing. One test point is worth about 4 percent, so a single run is noisy, and the guide's tables average over 20 random samples.",
        ],
        formula: ["(K + λ I) α = y,        prediction(x) = sign( Σ_i α_i k(x, x_i) )"],
      },
      {
        h: "The baseline",
        p: [
          "To judge a quantum kernel you need a fair classical competitor. The lab fits an RBF kernel with the same method, tries five widths γ from 0.1 to 10, and reports the best test accuracy. This is generous to the classical side, since the width is chosen with the test data in view, and I note that as a limitation. A more careful comparison would choose γ by cross-validation on the training data.",
        ],
      },
      {
        h: "Regularisation",
        p: [
          "The constant λ trades fit against smoothness. With a very small λ the classifier can fit noise in the training data, and with a large λ it becomes too stiff. For exact kernels in the lab, λ = 0.01 is a reasonable choice. The shot noise guide shows that with noisy kernel estimates a much larger λ, such as 0.5, is needed, and that choosing it wrongly can cost tens of percentage points of accuracy.",
        ],
      },
      {
        h: "Kernel-target alignment",
        p: [
          "A quick diagnostic that does not need training is the alignment between the kernel and the labels: the normalised inner product of the Gram matrix with the matrix y yᵀ. It is 1 if the kernel gives a score of 1 for same-label pairs and 0 for different-label pairs. In the table the engineered dataset has alignment about 0.54 with two repetitions, and the two-rings dataset has about 0.07. At two repetitions the alignment puts the engineered data first and the arcs second, as the accuracy does, but it ranks XOR, at 0.078, slightly above the two rings, at 0.069, while the accuracy ranks the rings well above XOR. So it is a rough screen, good at spotting a clear winner and not at ordering weak kernels.",
        ],
        table: "acc",
      },
      {
        h: "Reading the table",
        list: [
          "On two rings, the quantum kernel reaches 56.7 to 68.5 percent while the RBF kernel reaches 100 percent.",
          "On interleaved arcs, the quantum kernel gets 73.3 to 90.4 percent against 97.3 percent.",
          "On XOR quadrants, the quantum kernel stays at about chance, 51.7 to 52.7 percent, while RBF reaches 90.8 percent.",
          "On the dataset engineered for the ZZ map, the quantum kernel reaches 91.0 percent at two repetitions against 83.3 percent for RBF.",
        ],
        p: ["These are averages over 20 samples of 60 points, for two-dimensional data, computed by the lab's code. They describe this feature map and this baseline, not quantum kernels in general."],
        callout: "Kernel ridge classification needs one linear solve. The quantum kernel helps only where its geometry matches the data, and the tables show both outcomes.",
      },
    ],
    tryIt: [
      { label: "Lab, Classify tab: try each dataset with the ZZ map and read the alignment", href: "/quantum-kernel-lab" },
    ],
    faq: [
      { q: "Why not use a support vector machine?", a: "Kernel ridge is simpler to implement exactly. The scikit-learn documentation notes that it learns a model of the same form as support vector regression with a different loss. I did not run an SVM here." },
      { q: "Is the 24-point test set enough?", a: "It is small. That is why the guide reports averages over 20 samples." },
      { q: "Should λ be tuned?", a: "Yes, by cross-validation on training data. The lab lets you set it by hand to show its effect." },
      { q: "Why does the quantum kernel fail on XOR?", a: "The ZZ map's geometry does not match a quadrant-parity pattern in this encoding. I did not search for scalings that would fix it." },
    ],
    related: ["what-a-quantum-kernel-is", "when-quantum-kernels-help-and-when-they-do-not", "shot-noise-and-regularisation"],
  },
  {
    slug: "when-quantum-kernels-help-and-when-they-do-not",
    title: "When quantum kernels help, and when they do not",
    summary: "A quantum kernel wins when the data has structure that its geometry captures and classical kernels do not. This guide uses the lab's four datasets to show failures and a constructed success, and says what the literature claims.",
    minutes: 11,
    sections: [
      {
        h: "Four datasets, four outcomes",
        p: [
          "The lab compares the ZZ kernel and a tuned RBF kernel on four two-dimensional datasets. On the standard toy shapes, two rings, interleaved arcs and XOR quadrants, the RBF kernel wins by a wide margin. On a dataset labelled by a property of the ZZ-map state itself, the quantum kernel wins, 91.0 percent against 83.3 percent at two repetitions.",
          "The last result needs careful reading. The labels were generated from the sign of the expectation value of X⊗X in the ZZ-map state, keeping only points with a clear margin. Of course a kernel built from that same state will fit it well. The dataset shows that the kernel can express a pattern; it says nothing about whether real data looks like that.",
        ],
        table: "acc",
      },
      {
        h: "What an honest claim of advantage needs",
        list: [
          "A task, with data, where the quantum kernel generalises well.",
          "A strong classical baseline, tuned fairly, including kernels beyond the RBF family. The lab's baseline is a single family, so it cannot support a claim about 'all classical methods'.",
          "A reason why the classical side cannot compute or approximate the quantum kernel. For two qubits, a laptop computes it exactly, so the lab's own quantum kernel is classically easy.",
        ],
        p: ["Havlíček and colleagues, in their 2019 paper, ran the ZZ-type map on two qubits of a superconducting device and wrote that an advantage requires that the kernel cannot be estimated classically. They conjecture that kernels from circuits like theirs are hard to estimate for many qubits, and do not prove it. In 2021 Liu, Arunachalam and Temme built a learning problem on the discrete logarithm for which a quantum kernel provably beats every efficient classical learner, assuming discrete logarithms are hard to compute. The quantum side needs a fault-tolerant computer, and the authors call the problem not practically motivated. The last guide summarises both."],
      },
      {
        h: "The role of the data",
        p: [
          "Huang and colleagues argued in 2021 that the data is as important as the feature map. They show that a classical learner given training data can predict some functions that are hard to compute classically, so a kernel that is hard to compute is not automatically hard to learn with. They define a geometric difference between a classical and a quantum kernel on a dataset and prove that when it is small, a classical method does as well or better. They then build datasets where it is large, up to 30 qubits, and find a projected quantum kernel ahead of six classical models there. Those datasets were constructed for the purpose, like the lab's engineered one.",
        ],
      },
      {
        h: "A checklist before believing a claim",
        list: [
          "Is the dataset real or constructed to suit the kernel?",
          "Is the classical baseline tuned with the same care, and is it more than one family?",
          "Could the quantum kernel be computed classically at the stated size? If yes, the claim is about the feature map's usefulness, not about quantum speed.",
          "Is the test set large enough? With 24 test points, the standard error of an accuracy near 80 percent is about 8 percentage points.",
          "Are shot noise and regularisation included? The next guide shows they matter.",
        ],
        callout: "The lab's ZZ kernel beats RBF only on data built for it. On the standard shapes it loses by roughly 7 to 43 points. A quantum kernel is a tool whose value depends on the data.",
      },
    ],
    tryIt: [
      { label: "Lab, Classify tab: compare the engineered and two-ring datasets", href: "/quantum-kernel-lab" },
      { label: "Algorithms: quantum kernel estimation", href: "/algorithms/quantum-kernel-estimation" },
      { label: "Myth: quantum supremacy means better than classical", href: "/myths/quantum-supremacy-means-better-than-classical" },
    ],
    faq: [
      { q: "Is the engineered dataset cheating?", a: "It is a demonstration that the kernel can express a pattern, labelled as such. It is not evidence for advantage on real data." },
      { q: "Could a better classical kernel win on the engineered data?", a: "Probably, and I did not test it. A kernel tailored to the same pattern would do at least as well. That is the point of the baseline caveat." },
      { q: "Does any real problem favour quantum kernels?", a: "I am not aware of a settled example on real-world data. Constructed problems with provable separations exist." },
      { q: "Why does the arcs result worsen with repetitions?", a: "The kernel becomes more oscillatory and fits the geometry less well. I did not investigate further." },
    ],
    related: ["training-a-kernel-classifier", "shot-noise-and-regularisation", "quantum-kernels-in-the-hype-cycle"],
  },
  {
    slug: "shot-noise-and-regularisation",
    title: "Shot noise and regularisation",
    summary: "On hardware every kernel entry is an estimate. This guide shows how finite shots turn a valid Gram matrix into a noisy one, how accuracy collapses, and how a larger regularisation constant rescues it.",
    minutes: 10,
    sections: [
      {
        h: "Estimating a kernel entry",
        p: [
          "Each entry is the probability that the compute-uncompute circuit returns all zeros, so estimating it from S shots gives a count divided by S. The standard error is √(k(1 − k)/S). For a value near 0.5, that is 0.05 with 100 shots and 0.005 with 10,000 shots. A training set of m points needs m(m − 1)/2 distinct entries, and the test points need m entries each. With 36 training and 24 test points and 1,000 shots per entry, that is 630 + 864 = 1,494 entries and about 1.5 million circuit runs, this page's arithmetic.",
        ],
      },
      {
        h: "What noise does to the matrix",
        p: [
          "A noisy Gram matrix is symmetric and has ones on the diagonal if we set them by hand, but it is no longer positive semi-definite. The lab prints its smallest eigenvalue. Averaged over five noise draws in my check on the engineered dataset it is about −1.2 with 10 shots, −0.35 with 100 shots, −0.10 with 1,000 shots and −0.033 with 10,000 shots. A kernel with negative eigenvalues is not a valid kernel, and a solver that assumes positive semi-definiteness can misbehave.",
        ],
      },
      {
        h: "What noise does to accuracy",
        p: [
          "With the exact kernel, the engineered dataset and the ZZ map reach 88 percent test accuracy at λ = 0.01 and 96 percent at λ = 0.5 for this sample. With shot noise and λ = 0.01, accuracy falls to between 51 and 58 percent at every shot count up to 10,000, which is close to chance. With λ = 0.5 the accuracy recovers: 60 percent at 10 shots, 92 percent at 100 shots and 96 percent at 1,000 and 10,000 shots.",
          "The explanation is that a small λ lets the solver chase the noise in the matrix. At 10,000 shots each entry has a standard error of at most 0.005, and together the errors on a 36 by 36 matrix perturb it by 0.047, measured as the largest eigenvalue of the noise in the check guide. At 1,000 shots it is 0.15 and at 100 shots 0.47. All of these exceed a λ of 0.01, so the solution is unreliable. A λ of 0.5 is larger than the noise from 100 shots on, and it suppresses it. This reasoning is this page's own, and the table supports it for this one dataset.",
        ],
        table: "shot",
      },
      {
        h: "Repairs and good practice",
        list: [
          "Increase λ with the noise level. Choose it by cross-validation using noisy matrices, not exact ones.",
          "Project the estimated Gram matrix onto the nearest positive semi-definite matrix, by setting negative eigenvalues to zero. The lab does not apply it, so its table shows the effect of the raw estimates.",
          "Use more shots for entries that matter. Small kernel values have small absolute error, since √(k(1 − k)/S) shrinks near zero.",
          "Reduce the number of training points, since the cost grows with the square of the training set.",
        ],
        p: ["Real hardware also has gate and readout errors, which bias the kernel values in a way that more shots cannot remove. The lab models only the shot noise."],
        callout: "Shot noise makes the Gram matrix non-positive and ruins accuracy unless the regularisation is raised. In the lab, λ = 0.5 restored 92 to 96 percent where λ = 0.01 gave about chance.",
      },
    ],
    tryIt: [
      { label: "Lab, Shot noise tab: run with λ = 0.01 and then λ = 0.5", href: "/quantum-kernel-lab" },
    ],
    faq: [
      { q: "Why set the diagonal to 1?", a: "Because the overlap of a state with itself is exactly 1, so no estimate is needed." },
      { q: "Is 10,000 shots a lot?", a: "For a single entry it gives a standard error of 0.005. For a Gram matrix of a few hundred points it means millions of circuit runs, which is a lot on current devices." },
      { q: "Is there a smarter way to estimate the whole matrix?", a: "The lab estimates each entry separately, as the 2019 experiment did with 50,000 shots per entry. Other estimation schemes are outside this page." },
      { q: "Why average over three draws?", a: "To smooth some randomness while keeping the lab fast. Three is a small number, so treat the table as indicative." },
    ],
    related: ["training-a-kernel-classifier", "exponential-concentration-and-wide-feature-maps", "run-a-quantum-kernel-in-code"],
  },
  {
    slug: "exponential-concentration-and-wide-feature-maps",
    title: "Exponential concentration and wide feature maps",
    summary: "With more qubits, kernel values between random inputs shrink toward 2^(−n) and stop telling inputs apart. This guide shows the effect in the lab, explains why it matters and says what the literature recommends.",
    minutes: 10,
    sections: [
      {
        h: "The measurement",
        p: [
          "The lab draws 300 random pairs of inputs, each feature uniform between 0 and 2π, and computes the ZZ-map kernel for each pair. With two qubits the mean value is 0.312 and the variance 0.053. With four qubits the mean is 0.073 and the variance 0.0043. With six it is 0.018 and 2.6 × 10⁻⁴, with eight 0.0056 and 3.2 × 10⁻⁵, and with ten 0.0018 and 2.9 × 10⁻⁶. An independent NumPy run with a different random generator and 200 pairs gives variances within a factor of about 1.4 of these. The spread is expected, because a variance estimated from a few hundred skewed values is itself noisy, so read the trend and not the third digit.",
        ],
        table: "conc",
      },
      {
        h: "What the numbers say",
        list: [
          "The mean follows a small multiple of 2^(−n). For ten qubits 2^(−10) is 9.8 × 10⁻⁴, and the measured mean is 1.8 × 10⁻³. That is the value expected if the two feature states were random vectors in a space of dimension 2^n, so for random inputs this feature map behaves like a random map.",
          "The variance shrinks faster than the mean. Going from 8 to 10 qubits it falls by a factor of about 11, this page's arithmetic from the table.",
          "So almost all kernel values are close to zero, and the differences between inputs are tiny. The Gram matrix looks like the identity matrix plus small noise, and a classifier built from it can do little better than guess.",
        ],
      },
      {
        h: "Why this matters for hardware",
        p: [
          "To resolve a kernel value of size 10⁻⁶ with shots you need on the order of 10⁶ or more shots per entry, since the signal must exceed the standard error. So wide feature maps with this behaviour cannot be learned from with a practical number of shots. Thanasilp, Wang, Cerezo and Holmes studied this effect in a paper published in 2024. They identify four sources, the expressivity of the embedding, global measurements, entanglement and noise, and show that a concentrated kernel needs exponentially many shots. With fewer, the estimated Gram matrix for this kind of test is the identity matrix with high probability, and the trained model ignores the data.",
        ],
      },
      {
        h: "What to do about it",
        list: [
          "Use feature maps whose structure matches the data and are not close to random, so kernel values vary with the inputs.",
          "Scale the inputs by a bandwidth parameter, so that nearby inputs map to nearby states. This is the analogue of choosing γ in the RBF kernel. Shaydulin and Wild report that tuning such a bandwidth can mitigate the decay of kernel values with the number of qubits. The lab does not include a bandwidth slider.",
          "Keep the circuit shallow and the number of qubits modest, which also limits noise.",
        ],
        p: ["The tension is that a map that is hard to simulate classically is more likely to be close to random, which is exactly when it fails to learn. That tension is an active research question, and I do not claim to resolve it here."],
        callout: "For random inputs the ZZ kernel's mean shrinks like a multiple of 2^(−n) and its variance faster. Wide maps need exponentially many shots to see any signal.",
      },
    ],
    tryIt: [
      { label: "Lab, Concentration tab: run 2 to 10 qubits with 1 and then 4 repetitions", href: "/quantum-kernel-lab" },
      { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Is this the same as barren plateaus?", a: "It is related. Both involve quantities concentrating exponentially as the system grows, and Thanasilp and colleagues describe concentration as a barrier similar to barren plateaus." },
      { q: "Does concentration happen for every feature map?", a: "No. The angle-encoding map's kernel is a product of cos² terms, and for nearby inputs it stays large. The effect depends on the map and the data." },
      { q: "Does it happen for real data, not random inputs?", a: "Data in a small region maps to nearby states for a well-scaled map, so the effect can be much weaker. The lab uses random inputs to show the worst behaviour." },
      { q: "Why does the lab stop at ten qubits?", a: "Because the exact simulation needs 2^n amplitudes. Ten is fast in a browser." },
    ],
    related: ["feature-maps-angle-encoding-and-the-zz-map", "shot-noise-and-regularisation", "quantum-kernels-in-the-hype-cycle"],
  },
  {
    slug: "quantum-kernels-in-the-hype-cycle",
    title: "Quantum kernels in the hype cycle",
    summary: "What the headline 'quantum machine learning beats classical' usually means, what has been shown on hardware, and a short list of questions that separate a real result from a marketing claim.",
    minutes: 9,
    sections: [
      {
        h: "What has been shown",
        p: [
          "The 2019 Nature paper by Havlíček and colleagues ran a classification task on two qubits of a five-qubit superconducting device with a ZZ-type feature map, estimating each kernel entry from 50,000 shots, and classified constructed data with 100 percent success on two test sets and 94.75 percent on a third. It established that the method can be run. It did not show an advantage, and with two qubits a classical computer simulates the kernel exactly, which the lab does in your browser.",
          "Liu, Arunachalam and Temme later built a problem where a quantum kernel is provably better than any efficient classical learner, assuming the discrete logarithm is hard to compute. The problem was constructed for the purpose, its feature map runs Shor's algorithm and needs a fault-tolerant quantum computer, and the authors call it not practically motivated. It is an example of what a rigorous claim looks like.",
        ],
      },
      {
        h: "Reading headlines",
        list: [
          "'Quantum machine learning outperforms classical' should be followed by 'on which dataset, against which baseline, with how many test points'.",
          "'Provable advantage' usually means a theorem about a constructed task under assumptions, not an improvement on practical data.",
          "'Demonstrated on a quantum computer' usually means a small instance. Check the number of qubits and whether the task is classically easy at that size.",
        ],
      },
      {
        h: "The lab as a sceptic's toolkit",
        list: [
          "Classify tab: on the standard shapes a tuned classical kernel wins. If a paper's dataset looks like one of those, ask for the baseline.",
          "Classify tab with the engineered data: a kernel can win on data built to suit it. Ask how the data was made.",
          "Shot noise tab: ask whether the reported accuracy used an exact kernel or estimates from finite shots, and what regularisation was used.",
          "Concentration tab: ask how many qubits, and what the typical kernel values were.",
        ],
      },
      {
        h: "A fair summary",
        p: [
          "Quantum kernels are a clean, well-defined idea, and there are open scientific questions about when they could help. They are not yet shown to help on real-world problems. The best available evidence is theoretical, on artificial problems, and the practical obstacles of shot noise, hardware noise and concentration are serious. A reader who holds all of this at once is better placed than one who has only heard one side.",
        ],
        callout: "Quantum kernels have been run on hardware only at small sizes, and rigorous advantages are known only for constructed problems. Ask for the dataset, the baseline, the test size and the noise treatment.",
      },
    ],
    tryIt: [
      { label: "Lab, Classify tab", href: "/quantum-kernel-lab" },
      { label: "Hype cycle: random circuit sampling advantage", href: "/hype-cycle#random-circuit-sampling-advantage" },
      { label: "Quantum advantage in 2030?", href: "/future/quantum-advantage-2030-future" },
    ],
    faq: [
      { q: "Is quantum machine learning pointless?", a: "No. It is an open research area. The honest position is that practical advantage has not been shown." },
      { q: "Could this change?", a: "It could, with larger error-corrected devices and well-matched problems. I do not make predictions here." },
      { q: "How do kernels compare with variational circuits?", a: "Schuld and Killoran describe both as using the same space of quantum states, one through a kernel and one as a classifier in that space, though they note that a variational model is not always linear there. I do not treat this further here." },
      { q: "Where can I read more?", a: "The sources list the original experiment, the kernel view, the papers on data and on concentration, a provable speed-up, the bandwidth remedy and two software references, all opened for this page. The last guide summarises each." },
    ],
    related: ["when-quantum-kernels-help-and-when-they-do-not", "exponential-concentration-and-wide-feature-maps", "run-a-quantum-kernel-in-code"],
  },
  {
    slug: "run-a-quantum-kernel-in-code",
    title: "Run a quantum kernel in code",
    summary: "A NumPy program builds the ZZ feature map, computes a Gram matrix and its smallest eigenvalue, measures kernel concentration, and compares a ZZ-kernel classifier with an RBF classifier on two rings.",
    minutes: 9,
    sections: [
      {
        h: "The program",
        p: [
          "The script builds the ZZ feature state with the same convention as the lab, computes the Gram matrix of four inputs, checks that its smallest eigenvalue is non-negative, draws random input pairs to measure the kernel's mean and variance for two to eight qubits, and trains a kernel ridge classifier on the two-rings dataset with both the ZZ kernel and an RBF kernel. It needs NumPy.",
        ],
        code: [{ title: "quantum_kernel.py", code: DEMO, note: "Needs NumPy. Run as python3 quantum_kernel.py. It takes a few seconds." }, { title: "Output", code: DEMO_OUT }],
        callout: "This script was run again on 18 December 2026 and its output is below. The Gram matrix rows are 1.0000 0.3579 0.3272 0.1637 for the first input and so on, matching the lab, and the smallest eigenvalue is 0.16. For 2, 4, 6 and 8 qubits the mean kernel value is 0.32, 0.075, 0.021 and 0.0048 and the variance 0.050, 0.0051, 3.7e-4 and 2.2e-5. On one random two-rings sample the ZZ kernel scored 0.417 and the RBF kernel 1.0. The concentration and classification numbers depend on the random seed.",
      },
      {
        h: "Reading the output",
        list: [
          "The Gram matrix equals the lab's table for the same four inputs, so the two implementations agree.",
          "The smallest eigenvalue is positive, as it must be for a valid kernel.",
          "The kernel mean falls by about a factor of 4 for every 2 qubits, close to 2^(−n) scaling.",
          "The single two-rings sample gives the ZZ kernel an accuracy below one half, which is within the noise of a 24-point test set, and agrees in spirit with the lab's average of about 57 to 69 percent for this dataset.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Replace the ZZ map by angle encoding and check the closed-form product of cos² terms.",
          "Add a scale factor to the inputs and see how the kernel and the accuracy change.",
          "Average the classification over 20 samples and compare with the lab's table.",
          "Add shot noise to the Gram matrix with a binomial draw and test several values of the regularisation constant.",
          "Run the same code with a quantum software library to check the ZZ map against a circuit implementation. The check guide does this with Qiskit.",
        ],
        callout: "A short NumPy program reproduces the lab's Gram matrix, concentration trend and kernel ridge comparison.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Feature map and kernel tab", href: "/quantum-kernel-lab" },
      { label: "Guide: Training a kernel classifier", href: "/quantum-kernel-lab#training-a-kernel-classifier" },
    ],
    faq: [
      { q: "Why does the script use complex numbers?", a: "The ZZ state has complex amplitudes because of the phase factors." },
      { q: "Is the code efficient?", a: "It is written for clarity. Building the phase with loops is slow for many qubits." },
      { q: "Does the random seed matter?", a: "Yes for the concentration and classification numbers. The Gram matrix of fixed inputs does not depend on it." },
      { q: "Can I use scikit-learn?", a: "Yes. The check guide passes a precomputed kernel to scikit-learn's KernelRidge and gets the lab's accuracies. This script avoids it to stay self-contained." },
    ],
    related: ["what-a-quantum-kernel-is", "training-a-kernel-classifier", "shot-noise-and-regularisation"],
  },
  {
    slug: "check-the-quantum-kernel-lab",
    title: "Checking every number against Qiskit and scikit-learn",
    summary: "Two scripts, one that runs the lab's own engine and one that rebuilds the feature map with Qiskit and trains with scikit-learn, what agreed to fifteen digits, what agreed only within noise, and the three sentences that changed as a result.",
    minutes: 11,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from a short TypeScript engine that runs in your browser. It builds the feature states by hand, one Hadamard gate and one phase at a time, solves the kernel ridge equations with its own Gaussian elimination, draws its own random datasets and its own shot noise. A swapped qubit order, a phase with the wrong sign or an off-by-one in the training split would not crash anything. It would quietly give wrong kernels, and every table and sentence built on them would be wrong too. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab's own engine with the TypeScript compiler and runs it outside the browser. It prints the Gram matrix of the four inputs in the first table, the angle-encoding kernel and its closed form, a three-qubit value, the smallest eigenvalue of two 40-point Gram matrices, the full accuracy table with the alignment and the RBF widths that won, the shot-noise table with the smallest eigenvalue of each noisy matrix, and the concentration table for one, two and four repetitions. It writes the datasets and 60 random input pairs to a file called lab.json.",
          "The second script, check_python.py, reads that file and recomputes each number another way. The feature states come from Qiskit's own zz_feature_map circuit, simulated with Qiskit's Statevector, not from a copy of the lab's formula. Training uses scikit-learn's KernelRidge with a precomputed kernel, and the RBF baseline uses scikit-learn's rbf_kernel. Shot noise is drawn with NumPy's binomial generator instead of the lab's, and the concentration test uses NumPy's random inputs. So the only thing the two scripts share is the datasets, which are passed across so that the accuracies can be compared sample by sample.",
        ],
      },
      {
        h: "The lab's engine, run outside the browser",
        p: [
          "The script compiles three engine files, the kernel code and the two helper files it imports for its random number generator and its eigenvalue routine, and imports them as ordinary JavaScript. It does not use the page or its controls, only the same functions that the tabs and tables call. It takes about seven seconds, most of it in the accuracy table, which trains 240 quantum-kernel classifiers and 1,200 RBF classifiers, five widths for each sample and each row.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the repository with Node 20 and the TypeScript package installed. Writes lab.json for the second script." },
          { title: "Output of check_lab.mjs", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "Qiskit's documentation describes its ZZ feature map as a Hadamard layer, a phase gate P(2φ(x_i)) on each qubit and, for each pair of qubits, a CX gate, a phase gate P(2φ(x_i, x_j)) and a second CX gate, repeated twice by default with every pair connected. Its default functions are φ(x_i) = x_i and φ(x_i, x_j) = (π − x_i)(π − x_j), the same as the lab's. A phase gate P(2φ) equals exp(−iφZ) up to an overall phase, so Qiskit's diagonal has the opposite sign to the lab's. That makes Qiskit's state the complex conjugate of the lab's, and since |⟨a*|b*⟩|² = |⟨a|b⟩|², the kernel values should be identical. Qiskit also numbers its qubits the other way round, which permutes both states in the same way and again leaves the overlap unchanged.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py in the folder that holds lab.json. Tested with Qiskit 2.6, NumPy 2.5 and scikit-learn 1.10. It takes about half a minute." },
          { title: "Output of check_python.py", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed exactly",
        list: [
          "The four-input Gram matrix agrees with Qiskit's circuit to 3.8 × 10⁻¹⁵ in every entry, including 0.357859, 0.163691 and 0.784192.",
          "The three-qubit value 0.037876 agrees to all six digits shown.",
          "For 48 random pairs on two to five qubits, with one, two and three repetitions, the largest difference between the lab and Qiskit is 2.7 × 10⁻¹⁵. For angle encoding the lab's state overlap matches the closed product of cos² terms to 3.3 × 10⁻¹⁶.",
          "The accuracy table agrees in every one of its 36 numbers to the digit printed: the quantum accuracy, the best RBF accuracy and the alignment for four datasets at three repetitions. So the lab's Gaussian elimination, kernel code and choice of the best width give the same averages as Qiskit and scikit-learn in every row.",
          "The exact accuracies on the first engineered sample, 87.5 percent at λ = 0.01 and 95.8 percent at λ = 0.5, agree.",
          "The smallest eigenvalue of a 40-point Gram matrix is −1.7 × 10⁻¹⁵ on one sample of the two rings and −1.1 × 10⁻¹⁵ on the engineered data, which is rounding error in a matrix whose exact eigenvalues cannot be negative.",
        ],
      },
      {
        h: "What agreed within noise",
        p: [
          "Two tables depend on random numbers that the two scripts draw differently, so they can only agree in trend. With NumPy's binomial draws, averaged over 20 noise draws instead of three, the accuracy at λ = 0.01 is 58 percent at 10, 100 and 1,000 shots and 64 percent at 10,000 shots, against the lab's 51 to 58 percent. At λ = 0.5 it is 61, 87, 96 and 96 percent, against the lab's 60, 92, 96 and 96. The smallest eigenvalue of the noisy Gram matrix is −1.24, −0.36, −0.11 and −0.034 against the lab's −1.24, −0.35, −0.10 and −0.033. The conclusion is the same in both: a small λ leaves accuracy far below the exact 88 percent at every shot count tried, and a λ of 0.5 brings it back once there are 100 or more shots.",
          "For concentration, NumPy's 200 random pairs give means within 20 percent of the lab's and variances within a factor of 1.41, the largest gap at eight qubits. Both fall steadily with the number of qubits. The script also prints the values expected for two completely random states in a space of dimension 2^n, a mean of 2^(−n) and a variance of (2^n − 1)/(2^(2n)(2^n + 1)). At ten qubits the ZZ map's mean is about 1.8 times the random-state value and its variance about 3 times, so for random inputs the map behaves like a random one up to a small factor. That is the sense in which the concentration guide says the mean is a small multiple of 2^(−n).",
        ],
      },
      {
        h: "What changed because of the check",
        list: [
          "The training guide said the alignment tracks the accuracy ranking across datasets. At two repetitions it puts the engineered data first and the arcs second, as the accuracy does, but it ranks XOR above the two rings, the opposite of the accuracy. The sentence now says so.",
          "The shot-noise guide said noise of 0.005 per entry perturbs a 36 by 36 Gram matrix by about 0.03. Measured as the largest eigenvalue of the noise, it is 0.047 at 10,000 shots, 0.15 at 1,000 and 0.47 at 100. The guide now gives those numbers, and the argument that λ must exceed the noise still holds: 0.5 is above the noise from 100 shots on, and 0.01 is below it at every shot count.",
          "The concentration guide said the smallest eigenvalue of a 40-point Gram matrix is about −2 × 10⁻¹⁵. It now gives the two measured values.",
          "The code guide said the ZZ map had not been checked against a circuit library. It now points here, where it was.",
        ],
        p: ["The program in the code guide was also rerun. Its output is the same as the numbers its callout states, line for line, including the 0.417 accuracy of the ZZ kernel and the 1.0 of the RBF kernel on its one sample of two rings."],
        callout: "The lab's ZZ kernel matches Qiskit's feature map to 3.8 × 10⁻¹⁵ and its accuracy table matches scikit-learn's KernelRidge in all 36 entries. Three sentences were corrected.",
      },
    ],
    tryIt: [
      { label: "Lab: Feature map and kernel tab, compare with the Gram matrix printed above", href: "/quantum-kernel-lab" },
      { label: "Guide: Run a quantum kernel in code", href: "/quantum-kernel-lab#run-a-quantum-kernel-in-code" },
    ],
    faq: [
      { q: "Why does Qiskit's opposite phase sign give the same kernel?", a: "Because its state is the complex conjugate of the lab's, and the squared overlap of two conjugated states equals that of the originals." },
      { q: "Why pass the datasets across instead of generating them again?", a: "So that the accuracy comparison tests the kernels and the solver, not two random number generators. Each dataset is generated once, by the lab." },
      { q: "Why do the shot-noise numbers differ?", a: "Different random draws and a different number of them, 20 against 3. With 24 test points one point is about 4 percent, so differences of a few percent are expected." },
      { q: "Can I run the scripts myself?", a: "Yes. The first needs the repository and Node, the second needs Qiskit, NumPy and scikit-learn and the lab.json file the first one writes." },
    ],
    related: ["run-a-quantum-kernel-in-code", "feature-maps-angle-encoding-and-the-zz-map", "what-the-sources-say-about-quantum-kernels"],
  },
  {
    slug: "what-the-sources-say-about-quantum-kernels",
    title: "What the sources say about quantum kernels",
    summary: "The kernel view of quantum models, the 2019 hardware experiment that introduced the ZZ-type map, the power-of-data argument, a provable speed-up on a constructed problem, exponential concentration, the bandwidth remedy and the classical kernel ridge method, each as the source itself states it.",
    minutes: 10,
    sections: [
      {
        h: "Quantum states as features",
        p: [
          "Maria Schuld and Nathan Killoran, in Physical Review Letters in 2019, start from the observation that “the basic idea of quantum computing is surprisingly similar to that of kernel methods in machine learning”. Both work in very large spaces. They note that “by definition of the inner product, every feature map gives rise to a kernel”, so encoding an input into a quantum state defines a kernel from the overlap of two such states. They describe two ways to use it: estimate the kernel on a quantum device and hand it to a classical method such as a support vector machine, or use a variational circuit as a classifier that works directly in the space of states. On the second, they add that depending on the measurement it “is not necessarily a linear model in feature Hilbert space.” This lab follows the first route.",
        ],
      },
      {
        h: "The 2019 experiment and the ZZ-type map",
        p: [
          "Vojtěch Havlíček and colleagues at IBM, in a paper posted in 2018 and published in Nature in 2019, define a feature map built from diagonal gates in the Pauli-Z basis, U_Φ(x) = exp(i Σ_S φ_S(x) Π_{i∈S} Z_i), and prepare the state U_Φ H U_Φ H applied to all zeros, which is two layers of Hadamards and two diagonal layers. For two qubits they use φ_i(x) = x_i and φ_{1,2}(x) = (π − x₁)(π − x₂). That is the lab's ZZ map with two repetitions, including its plus sign.",
          "They ran it on a device with five superconducting transmon qubits, of which two were used. Each kernel entry was estimated as the frequency of the all-zero outcome after running the map for one input and its inverse for the other, with 50,000 shots per entry. The data was artificial: labels came from the expectation of the parity Z₁Z₂ after a random two-qubit unitary, with points kept only if that expectation was at least 0.3 away from zero, and 20 points per label in each set. The kernel method classified two test sets perfectly and averaged 94.75 percent on a third. The lab's engineered dataset follows the same recipe in a simpler form, with the parity X⊗X, no random unitary and a gap of 0.15.",
          "On advantage the paper is careful. It says that an advantage requires that “the kernel cannot be estimated classically”, and it conjectures, without proof, that kernels from circuits with two basis changes are hard to estimate. Its supplement notes that with a single layer the kernel can be estimated classically. At two qubits, of course, it is easy, as this page shows by computing it in your browser.",
        ],
      },
      {
        h: "The power of data",
        p: [
          "Hsin-Yuan Huang and colleagues at Google, in Nature Communications in 2021, argue that some functions that are hard to compute classically can still be learned easily by a classical model that is given data. Hardness of computing a kernel is therefore not the same as hardness of learning the task. They define a geometric difference between a classical and a quantum kernel on a given dataset and state that “if the geometric difference is small, then a classical ML method is guaranteed to provide similar or better performance.” They find that ordinary quantum kernels often have a small geometric difference when the data spans many dimensions, because most inputs look far apart, and propose a projected quantum kernel that maps states back to local, classical-sized descriptions. On datasets engineered to favour it, with up to 30 qubits, the projected kernel beat the best of six classical models, including Gaussian support vector machines, random forests and neural networks, by more than 20 percent at large sizes. The datasets were built for the purpose, as the lab's engineered one is.",
        ],
      },
      {
        h: "A provable speed-up on a constructed problem",
        p: [
          "Yunchao Liu, Srinivasan Arunachalam and Kristan Temme, in a paper published in Nature Physics in 2021, construct a classification problem on which a quantum kernel provably beats every efficient classical learner, assuming that the discrete logarithm problem is hard. Each label says whether the discrete logarithm of a number falls in a fixed half of its range. Under that assumption no efficient classical algorithm can reach an accuracy better than one half plus an inverse polynomial, in practice guessing. The quantum feature map uses Shor's algorithm as a subroutine and needs a fault-tolerant quantum computer, and only the kernel estimation is quantum; the support vector machine runs classically. With shot noise modelled as random errors on each entry, they show the classifier still reaches at least 99 percent test accuracy with probability at least two thirds. The authors call the problem “not practically motivated”. It is a proof that a separation can exist, not a useful application.",
        ],
      },
      {
        h: "Exponential concentration",
        p: [
          "Supanut Thanasilp, Samson Wang, Marco Cerezo and Zoë Holmes, in a preprint from 2022 published in Nature Communications in 2024, show that under certain conditions quantum kernel values for different inputs concentrate exponentially, in the number of qubits, around a fixed value. They identify four sources: the expressivity of the data embedding, global measurements, entanglement and noise, and derive a bound for each. When kernels concentrate, “exponentially many measurement shots are required to evaluate the kernel on a quantum device.” With a polynomial budget of shots, the estimated Gram matrix for the compute-uncompute test used in this lab is the identity matrix with high probability, so the trained model does not depend on the data. They study both the fidelity kernel, which is the one in this lab, and the projected kernel, and they say the effect is “a similar barrier to barren plateaus”, the flat training landscapes of variational circuits. The lab's concentration table is a small-scale picture of the first source.",
        ],
      },
      {
        h: "Bandwidth as a remedy",
        p: [
          "Ruslan Shaydulin and Stefan Wild, in Physical Review A in 2022, add a bandwidth to quantum kernels by scaling the inputs before the feature map. They report that it moves the model “from underfitting (bandwidth too large) to overfitting (bandwidth too small)”, with the best generalisation in between, as for classical kernels, and that “optimizing the bandwidth can help mitigate the exponential decay of kernel values with qubit count.” With a tuned bandwidth they found performance improving with the number of qubits and competitive with the best classical methods on their datasets. The lab has no bandwidth control, so the effect cannot be seen here.",
        ],
      },
      {
        h: "The classical method",
        p: [
          "The lab trains with kernel ridge regression. The scikit-learn documentation describes it as combining “ridge regression (linear least squares with l2-norm regularization) with the kernel trick”, fitted in closed form, with a regularisation strength called alpha that plays the role of λ here. It notes that the model has the same form as support vector regression but uses a squared-error loss. The check guide uses scikit-learn's KernelRidge with a precomputed kernel and gets the same averages as the lab in every row of the accuracy table.",
        ],
        callout: "The sources agree on a clear picture: quantum kernels are well defined, have been run at two qubits, can provably win on a constructed problem with a fault-tolerant computer, and face concentration and a strong classical baseline elsewhere.",
      },
    ],
    tryIt: [
      { label: "Lab, Classify tab: compare the engineered dataset with the two rings", href: "/quantum-kernel-lab" },
      { label: "Guide: Quantum kernels in the hype cycle", href: "/quantum-kernel-lab#quantum-kernels-in-the-hype-cycle" },
    ],
    faq: [
      { q: "Is the lab's ZZ map the one from the 2019 paper?", a: "For two qubits, yes: the same functions φ, the same two layers and the same sign. The paper's labelling used a random unitary and the parity Z₁Z₂, and the lab's engineered labels use the parity X⊗X without the unitary." },
      { q: "How many shots did the experiment use?", a: "50,000 per kernel entry, on two of the five qubits of an IBM superconducting device." },
      { q: "Does the provable speed-up run on today's hardware?", a: "No. It needs Shor's algorithm inside the feature map, which needs a fault-tolerant quantum computer." },
      { q: "Were all the sources opened?", a: "Yes. Each was read on arXiv, in the journal or on the publisher's documentation page, and the notes in the sources list say what each one reports." },
    ],
    related: ["quantum-kernels-in-the-hype-cycle", "exponential-concentration-and-wide-feature-maps", "when-quantum-kernels-help-and-when-they-do-not"],
  },
];
