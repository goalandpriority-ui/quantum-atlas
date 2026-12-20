import type { Reference } from "@/lib/content/gatesGuide";

export const METRO_REVIEWED = "18 December 2026";

export type MSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "fisher" | "noise" | "runs" | "squeeze";
};

export type MetroGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: MSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "V. Giovannetti, S. Lloyd and L. Maccone, “Quantum-enhanced measurements: beating the standard quantum limit,” Science 306, 1330 (2004), arXiv:quant-ph/0412078", url: "https://arxiv.org/abs/quant-ph/0412078", note: "Read the paper. With N independent probes the error falls as 1/√N, the shot-noise or standard quantum limit, which the authors call a consequence of the detection strategy rather than fundamental. Entangled probes such as |0…0⟩ + |1…1⟩ give a √N improvement, the 1/N Heisenberg limit. Squeezed vacuum in an interferometer gives 1/N^(3/4)." },
  { label: "C. M. Caves, “Quantum-mechanical noise in an interferometer,” Physical Review D 23, 1693 (1981)", url: "https://www.doi.org/10.1103/PHYSREVD.23.1693", note: "Read the publisher’s abstract. For gravitational-wave interferometers, light in a squeezed state, with unequal uncertainties in its two quadratures, entering the normally unused port lets photon-counting error be traded against radiation-pressure error. Such states can be made by degenerate parametric amplification." },
  { label: "M. Kitagawa and M. Ueda, “Squeezed spin states,” Physical Review A 47, 5138 (1993)", url: "https://ir.library.osaka-u.ac.jp/repo/ouka/all/77656/PhysRevA_47_06_005138.pdf", note: "Read the paper in the Osaka University repository. Defines squeezed spin states and two ways to make them, one-axis twisting, which this lab simulates, and two-axis countertwisting, which gives the larger noise reduction." },
  { label: "D. J. Wineland, J. J. Bollinger, W. M. Itano and D. J. Heinzen, “Squeezed atomic states and projection noise in spectroscopy,” Physical Review A 50, 67 (1994)", url: "https://www.nist.gov/node/557601", note: "Read the NIST publication record and abstract only. Studies angular-momentum states that are highly sensitive to rotation, squeezed-spin or correlated-particle states, for use in spectroscopy, and the projection noise of uncorrelated atoms." },
  { label: "A. Sørensen, L.-M. Duan, J. I. Cirac and P. Zoller, “Many-particle entanglement with Bose–Einstein condensates,” Nature 409, 63 (2001), arXiv:quant-ph/0006111", url: "https://arxiv.org/abs/quant-ph/0006111", note: "Read the paper. Proposes spin squeezing of a condensate with a J_z² interaction, shows that ξ² < 1 implies entanglement because every separable state has ξ² ≥ 1, and gives the large-N best squeezing ξ² = ½(3/N)^(2/3). The squeezing guide compares the lab with this formula." },
  { label: "L. Pezzè, A. Smerzi, M. K. Oberthaler, R. Schmied and P. Treutlein, “Quantum metrology with nonclassical states of atomic ensembles,” Reviews of Modern Physics 90, 035005 (2018), arXiv:1609.01609", url: "https://arxiv.org/abs/1609.01609", note: "Read the first two parts of the review. Without noise the ultimate limit is 1/N, and reaching it with many particles needs large amounts of protected entanglement. Defines ξ² = N (ΔJ⊥)²/⟨J⟩², with phase error ξ/√N, and states that ξ < 1 is a sufficient condition for useful entanglement." },
  { label: "C. L. Degen, F. Reinhard and P. Cappellaro, “Quantum sensing,” Reviews of Modern Physics 89, 035002 (2017), arXiv:1611.02427", url: "https://arxiv.org/abs/1611.02427", note: "Read the abstract. Defines quantum sensing as the use of quantum systems, properties or phenomena to measure a physical quantity, names SQUID and atomic vapour magnetometers and atomic clocks as earlier examples, and spin qubits, trapped ions and flux qubits as the main platforms." },
  { label: "M. Tse et al., “Quantum-enhanced Advanced LIGO detectors in the era of gravitational-wave astronomy,” Physical Review Letters 123, 231107 (2019)", url: "https://eprints.whiterose.ac.uk/155214", note: "Read the repository record and abstract. Squeezed vacuum was used in both Advanced LIGO detectors during the third observing run, improving sensitivity by up to 3 dB above 50 Hz and the expected detection rate by 40 and 50 per cent." },
];

const DEMO = `import numpy as np
from math import comb

# ---- probe states and quantum Fisher information F = 4 Var(Jz) -------------------------------
def jz_values(N):
    return np.array([bin(i).count("1") - N / 2 for i in range(2 ** N)])

def fisher(psi, N):
    m, p = jz_values(N), np.abs(psi) ** 2
    return 4 * (p @ m ** 2 - (p @ m) ** 2)

def product(N): return np.ones(2 ** N) / np.sqrt(2 ** N)
def ghz(N):
    s = np.zeros(2 ** N); s[0] = s[-1] = 1 / np.sqrt(2); return s

for N in (2, 4, 8):
    print(f"N={N}:  product F = {fisher(product(N), N):.1f}   GHZ F = {fisher(ghz(N), N):.1f}")

# ---- GHZ parity readout: signal and error propagation ----------------------------------------
def parity(psi, N, phi):
    phased = psi * np.exp(-1j * phi * jz_values(N))
    return float(np.real(np.vdot(phased, phased[::-1])))      # <X x X x ... x X>

N = 5
phi0, h = np.pi / (2 * N), 1e-6
slope = (parity(ghz(N), N, phi0 + h) - parity(ghz(N), N, phi0 - h)) / (2 * h)
err = np.sqrt(1 - parity(ghz(N), N, phi0) ** 2) / abs(slope)
print(f"GHZ N={N}: parity = {parity(ghz(N), N, 0.4):.6f} (cos(N phi) = {np.cos(N * 0.4):.6f}),  single-run error {err:.6f} (1/N = {1 / N:.6f})")

# ---- independent dephasing on a density matrix: signal shrinks by (1 - 2p)^N ------------------
def dephase(rho, N, p):
    for q in range(N):
        z = np.diag([(-1) ** ((i >> q) & 1) for i in range(2 ** N)])
        rho = (1 - p) * rho + p * z @ rho @ z
    return rho

N, p, phi = 3, 0.1, 0.4
psi = ghz(N) * np.exp(-1j * phi * jz_values(N))
rho = dephase(np.outer(psi, psi.conj()), N, p)
X = np.eye(2 ** N)[::-1]
print(f"dephased GHZ parity {np.real(np.trace(rho @ X)):.6f}   (1-2p)^N cos(N phi) = {(1 - 2 * p) ** N * np.cos(N * phi):.6f}")

# ---- one-axis twisting in the symmetric subspace ----------------------------------------------
def squeezing(N, mu):
    j = N / 2
    m = np.arange(N + 1) - j
    psi = np.sqrt([comb(N, k) for k in range(N + 1)]) / 2 ** (N / 2) * np.exp(-1j * mu * m ** 2)
    jp = np.zeros((N + 1, N + 1))
    for k in range(N):
        jp[k + 1, k] = np.sqrt(j * (j + 1) - m[k] * (m[k] + 1))
    J = [(jp + jp.T) / 2, (jp - jp.T) / 2j, np.diag(m)]
    mean = np.array([np.real(np.vdot(psi, A @ psi)) for A in J])
    cov = np.array([[np.real(np.vdot(psi, (A @ B + B @ A) @ psi)) / 2 for B in J] for A in J]) - np.outer(mean, mean)
    n = mean / np.linalg.norm(mean)
    P = np.eye(3) - np.outer(n, n)                      # project onto the plane perpendicular to the mean spin
    vals = np.sort(np.linalg.eigvalsh(P @ cov @ P))
    return N * vals[1] / np.linalg.norm(mean) ** 2      # smallest nonzero eigenvalue (one is zero along n)

print(f"N=50, mu=0:       xi^2 = {squeezing(50, 0.0):.4f}")
print(f"N=50, mu=0.0774:  xi^2 = {squeezing(50, 0.07738):.4f}   phase error xi/sqrt(N) = {np.sqrt(squeezing(50, 0.07738) / 50):.5f}  (standard limit {1 / np.sqrt(50):.5f})")
`;

const DEMO_OUT = `N=2:  product F = 2.0   GHZ F = 4.0
N=4:  product F = 4.0   GHZ F = 16.0
N=8:  product F = 8.0   GHZ F = 64.0
GHZ N=5: parity = -0.416147 (cos(N phi) = -0.416147),  single-run error 0.200000 (1/N = 0.200000)
dephased GHZ parity 0.185527   (1-2p)^N cos(N phi) = 0.185527
N=50, mu=0:       xi^2 = 1.0000
N=50, mu=0.0774:  xi^2 = 0.1040   phase error xi/sqrt(N) = 0.04562  (standard limit 0.14142)`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const m of ["metrology", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${m}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "\\.\\/(\\w+)"/g, 'from "./$1.mjs"');
  fs.writeFileSync(\`_chk/\${m}.mjs\`, src);
}
const Q = await import(process.cwd() + "/_chk/metrology.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
console.log("Fisher table (N: product, pairs, partialGHZ k=N/2, GHZ; closed forms)");
lab.fisher = [];
for (const N of [2, 4, 6, 8, 10, 12]) {
  const fp = Q.fisherJz(Q.productPlus(N), N), f2 = Q.fisherJz(Q.ghzGroups(N, 2), N), fh = Q.fisherJz(Q.ghzOn(N, N / 2), N), fg = Q.fisherJz(Q.ghzOn(N, N), N);
  lab.fisher.push([N, fp, f2, fh, fg]);
  console.log(N, fp.toFixed(6), f2.toFixed(6), fh.toFixed(6), fg.toFixed(6), "| closed", Q.fisherProduct(N), Q.fisherGroups(N, 2), Q.fisherPartialGhz(N, N / 2), Q.fisherGhz(N), "| 1/sqrtF", Q.cramerRao(fp, 1).toFixed(4), Q.cramerRao(fg, 1).toFixed(4));
}
console.log("Parity of GHZ N vs cos(N phi):");
lab.parity = [];
for (const N of [2, 3, 5, 8]) for (const phi of [0.1, 0.37, 1.2]) { const v = Q.parityAfterPhase(Q.ghzOn(N, N), N, phi); lab.parity.push([N, phi, v]); console.log(N, phi, v.toFixed(12), Math.cos(N * phi).toFixed(12)); }
console.log("product parity N=4 phi .37:", Q.parityAfterPhase(Q.productPlus(4), 4, 0.37).toFixed(12), "cos^4(phi/2)?", (Math.cos(0.37 / 2) ** 4).toFixed(12), "cos(phi)^4", (Math.cos(0.37) ** 4).toFixed(12));
console.log("Noise: p=0.01");
for (const N of [16, 25, 50]) console.log("N", N, "product", Q.productSens(N, 0.01).toFixed(4), "ghz", Q.ghzSens(N, 0.01).toFixed(4), "ratio", (Q.productSens(N, 0.01) / Q.ghzSens(N, 0.01)).toFixed(2));
let best = { N: 0, s: 9 }; for (let N = 2; N <= 400; N++) { const s = Q.ghzSens(N, 0.01); if (s < best.s) best = { N, s }; } console.log("min ghzSens p=.01 at N", best.N, best.s.toFixed(4));
console.log("ghzBeatsProductUpTo:", [0.001, 0.005, 0.01, 0.02, 0.05].map((p) => Q.ghzBeatsProductUpTo(p)).join(", "));
console.log("continuous optimum 1/(2 ln(1/v)):", [0.01, 0.02, 0.05].map((p) => (1 / (2 * Math.log(1 / (1 - 2 * p)))).toFixed(2)).join(", "));
lab.noise = [];
for (const p of [0.001, 0.005, 0.01, 0.02, 0.05]) { const b = Q.bestGroupSize(64, p); lab.noise.push([p, Q.ghzBeatsProductUpTo(p), b.k, b.sens, Q.productSens(64, p), b.gain]); console.log("p", p, "k", b.k, "sens", b.sens.toFixed(4), "product", Q.productSens(64, p).toFixed(4), "gain", b.gain.toFixed(2)); }
console.log("dephased GHZ visibility N=8 p=.1? (1-2p)^N for N=8,p=.1:", (0.8 ** 8).toFixed(6), "N=4 p=.17", ((1 - 0.34) ** 4).toFixed(6));
lab.runs = [];
for (const k of [1, 2, 4, 8]) for (const V of [1, 0.8]) { const r = Q.estimateRuns(k, V, Math.PI / (2 * k), 400, 3000, 100 + k * 10 + Math.round(V * 10)); lab.runs.push([k, V, r.std, r.crb, r.bias]); console.log("k", k, "V", V, "std", r.std.toExponential(3), "crb", r.crb.toExponential(3), "ratio", (r.std / r.crb).toFixed(3), "bias", r.bias.toExponential(2)); }
const s6 = Q.squeezing(6, 0.3); console.log("N=6 mu=.3: mean", Math.hypot(s6.meanX, s6.meanY, s6.meanZ).toFixed(12), "closed (N/2)cos^(N-1)mu", (3 * Math.cos(0.3) ** 5).toFixed(12), "varMin", s6.varMin.toFixed(12), "xi2", s6.xi2.toFixed(6));
lab.sq6 = s6;
lab.sq = [];
for (const N of [10, 20, 50, 100, 200, 500]) { const b = Q.bestSqueeze(N); const s = Q.squeezedSens(N, b.xi2); lab.sq.push([N, b.xi2, b.mu]); console.log("N", N, "xi2", b.xi2.toFixed(4), "mu", b.mu.toFixed(4), "err", s.toFixed(5), "SQL", (1 / Math.sqrt(N)).toFixed(5), "gain", (1 / Math.sqrt(N) / s).toFixed(2), "xi2 N^(2/3)", (b.xi2 * N ** (2 / 3)).toFixed(3)); }
console.log("slope", Q.logSlope(lab.sq.map((r) => r[0]), lab.sq.map((r) => r[1])).toFixed(3));
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `Fisher table (N: product, pairs, partialGHZ k=N/2, GHZ; closed forms)
2 2.000000 4.000000 2.000000 4.000000 | closed 2 4 2 4 | 1/sqrtF 0.7071 0.5000
4 4.000000 8.000000 6.000000 16.000000 | closed 4 8 6 16 | 1/sqrtF 0.5000 0.2500
6 6.000000 12.000000 12.000000 36.000000 | closed 6 12 12 36 | 1/sqrtF 0.4082 0.1667
8 8.000000 16.000000 20.000000 64.000000 | closed 8 16 20 64 | 1/sqrtF 0.3536 0.1250
10 10.000000 20.000000 30.000000 100.000000 | closed 10 20 30 100 | 1/sqrtF 0.3162 0.1000
12 12.000000 24.000000 42.000000 144.000000 | closed 12 24 42 144 | 1/sqrtF 0.2887 0.0833
Parity of GHZ N vs cos(N phi):
2 0.1 0.980066577841 0.980066577841
2 0.37 0.738468558730 0.738468558730
2 1.2 -0.737393715541 -0.737393715541
3 0.1 0.955336489126 0.955336489126
3 0.37 0.444661516742 0.444661516742
3 1.2 -0.896758416334 -0.896758416334
5 0.1 0.877582561890 0.877582561890
5 0.37 -0.275590246825 -0.275590246825
5 1.2 0.960170286650 0.960170286650
8 0.1 0.696706709347 0.696706709347
8 0.37 -0.983557313034 -0.983557313034
8 1.2 -0.984687855794 -0.984687855794
product parity N=4 phi .37: 0.755568232423 cos^4(phi/2)? 0.933472242644 cos(phi)^4 0.755568232423
Noise: p=0.01
N 16 product 0.2551 ghz 0.0864 ratio 2.95
N 25 product 0.2041 ghz 0.0663 ratio 3.08
N 50 product 0.1443 ghz 0.0549 ratio 2.63
min ghzSens p=.01 at N 50 0.0549
ghzBeatsProductUpTo: 400, 281, 119, 48, 13
continuous optimum 1/(2 ln(1/v)): 24.75, 12.25, 4.75
p 0.001 k 64 sens 0.0178 product 0.1253 gain 7.05
p 0.005 k 64 sens 0.0297 product 0.1263 gain 4.25
p 0.01 k 21 sens 0.0420 product 0.1276 gain 3.04
p 0.02 k 16 sens 0.0600 product 0.1302 gain 2.17
p 0.05 k 4 sens 0.0953 product 0.1389 gain 1.46
dephased GHZ visibility N=8 p=.1? (1-2p)^N for N=8,p=.1: 0.167772 N=4 p=.17 0.189747
k 1 V 1 std 5.104e-2 crb 5.000e-2 ratio 1.021 bias -1.11e-3
k 1 V 0.8 std 6.193e-2 crb 6.250e-2 ratio 0.991 bias 1.06e-3
k 2 V 1 std 2.537e-2 crb 2.500e-2 ratio 1.015 bias -3.85e-4
k 2 V 0.8 std 3.150e-2 crb 3.125e-2 ratio 1.008 bias -7.97e-4
k 4 V 1 std 1.238e-2 crb 1.250e-2 ratio 0.990 bias -1.02e-4
k 4 V 0.8 std 1.523e-2 crb 1.563e-2 ratio 0.975 bias -1.43e-5
k 8 V 1 std 6.456e-3 crb 6.250e-3 ratio 1.033 bias 6.51e-5
k 8 V 0.8 std 7.658e-3 crb 7.813e-3 ratio 0.980 bias 6.40e-5
N=6 mu=.3: mean 2.387278487677 closed (N/2)cos^(N-1)mu 2.387278487677 varMin 0.402995554412 xi2 0.424273
N 10 xi2 0.3099 mu 0.2005 err 0.17603 SQL 0.31623 gain 1.80 xi2 N^(2/3) 1.438
N 20 xi2 0.1979 mu 0.1342 err 0.09947 SQL 0.22361 gain 2.25 xi2 N^(2/3) 1.458
N 50 xi2 0.1040 mu 0.0774 err 0.04562 SQL 0.14142 gain 3.10 xi2 N^(2/3) 1.412
N 100 xi2 0.0629 mu 0.0504 err 0.02509 SQL 0.10000 gain 3.99 xi2 N^(2/3) 1.356
N 200 xi2 0.0380 mu 0.0325 err 0.01378 SQL 0.07071 gain 5.13 xi2 N^(2/3) 1.300
N 500 xi2 0.0196 mu 0.0181 err 0.00626 SQL 0.04472 gain 7.14 xi2 N^(2/3) 1.235
slope -0.709`;

const CHECK_PY = `# Independent check of the quantum metrology lab: Qiskit, full 2^N state vectors, density matrices, SciPy expm.
import json, numpy as np
from math import comb
from functools import reduce
from scipy.linalg import expm
from scipy.optimize import minimize_scalar
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, SparsePauliOp, DensityMatrix
lab = json.load(open("lab.json"))
I2, X, Y, Z = np.eye(2), np.array([[0,1],[1,0]]), np.array([[0,-1j],[1j,0]]), np.diag([1,-1])
def op(N, q, P): return reduce(np.kron, [P if i == q else I2 for i in range(N)])
def J(N, P): return sum(op(N, q, P) for q in range(N)) / 2

# 1. Fisher information with Qiskit circuits: product |+>^N, pairs, partial GHZ (k = N/2), GHZ
def circ(N, groups):
    qc = QuantumCircuit(N); start = 0
    for g in groups:
        qc.h(start)
        for t in range(start + 1, start + g): qc.cx(start, t)
        start += g
    return qc
worst = 0
for N, fp, f2, fh, fg in lab["fisher"]:
    Jz = SparsePauliOp.from_sparse_list([("Z", [q], 0.5) for q in range(N)], N)
    def F(groups):
        sv = Statevector(circ(N, groups)); m = sv.expectation_value(Jz).real; m2 = sv.expectation_value(Jz @ Jz).real
        return 4 * (m2 - m * m)
    got = [F([1]*N), F([2]*(N//2)), F([N//2] + [1]*(N - N//2)), F([N])]
    worst = max(worst, max(abs(a - b) for a, b in zip(got, [fp, f2, fh, fg])))
    print(f"N={N:2d} Qiskit F: product {got[0]:.6f} pairs {got[1]:.6f} partial {got[2]:.6f} GHZ {got[3]:.6f}")
print("Fisher table worst difference vs lab:", f"{worst:.1e}")

# 2. GHZ parity with Qiskit: apply RZ(phi) on each qubit (exp(-i phi Z/2) = exp(-i phi Jz) overall), measure X^N
worst = 0
for N, phi, v in lab["parity"]:
    qc = circ(N, [N]); [qc.rz(phi, q) for q in range(N)]
    par = Statevector(qc).expectation_value(SparsePauliOp("X" * N)).real
    worst = max(worst, abs(par - v), abs(par - np.cos(N * phi)))
print("GHZ parity vs lab and cos(N phi), worst:", f"{worst:.1e}")
# single-run error by error propagation, N = 2,3,5,8
for N in (2, 3, 5, 8):
    def par(phi):
        qc = circ(N, [N]); [qc.rz(phi, q) for q in range(N)]
        return Statevector(qc).expectation_value(SparsePauliOp("X" * N)).real
    phi0, h = 0.3 / N, 1e-6; sl = (par(phi0 + h) - par(phi0 - h)) / (2 * h)
    print(f"N={N}: error propagation {np.sqrt(1 - par(phi0)**2) / abs(sl):.9f}  1/N {1/N:.9f}")

# 3. dephasing on Qiskit density matrices, N = 2,3,4
worst = 0
for N in (2, 3, 4):
    for p in (0.02, 0.1, 0.25):
        for phi in (0.2, 0.4, 1.1):
            qc = circ(N, [N]); [qc.rz(phi, q) for q in range(N)]
            rho = DensityMatrix(qc).data
            for q in range(N):
                Zq = op(N, N - 1 - q, Z); rho = (1 - p) * rho + p * Zq @ rho @ Zq
            got = np.real(np.trace(rho @ SparsePauliOp("X" * N).to_matrix()))
            worst = max(worst, abs(got - (1 - 2*p)**N * np.cos(N * phi)))
print("dephased parity vs (1-2p)^N cos(N phi), worst:", f"{worst:.1e}")

# 4. noise table: independent brute force
def ps(N, p): return 1 / (np.sqrt(N) * (1 - 2*p))
def gs(N, p): return 1 / (N * (1 - 2*p)**N)
for (p, up, k, sens, prod, gain) in lab["noise"]:
    up2 = max([N for N in range(2, 401) if gs(N, p) < ps(N, p)] or [1])
    cand = [(1 / (np.sqrt(64 // kk) * kk * (1 - 2*p)**kk), kk) for kk in range(1, 65)]
    s2, k2 = min(cand)
    print(f"p={p}: up to {up2} (lab {up})  best k {k2} (lab {k})  sens {s2:.4f} (lab {sens:.4f})  gain {ps(64,p)/s2:.2f}")
print("continuous optimum k*:", [round(1 / (2 * np.log(1 / (1 - 2*p))), 2) for p in (0.01, 0.02, 0.05)])

# 5. repeated runs: own Monte Carlo with NumPy binomial counts
rng = np.random.default_rng(7)
for k, V, std_lab, crb, bias in lab["runs"]:
    phi0 = np.pi / (2 * k); pplus = (1 + V * np.cos(k * phi0)) / 2
    plus = rng.binomial(400, pplus, size=20000)
    est = np.arccos(np.clip((2 * plus / 400 - 1) / V, -1, 1)) / k
    print(f"k={k} V={V}: NumPy spread {est.std():.3e} (lab {std_lab:.3e}, formula {crb:.3e}) ratio {est.std()/crb:.3f}  bias {est.mean()-phi0:.1e} (lab {bias:.1e})")

# 6. one-axis twisting in the full 2^N space with expm, N = 6 and 8
for N, mu in ((6, 0.3), (8, 0.21)):
    Jx, Jy, Jz = J(N, X), J(N, Y), J(N, Z)
    plus = np.ones(2**N) / np.sqrt(2**N)
    psi = expm(-1j * mu * Jz @ Jz) @ plus
    mean = np.array([np.vdot(psi, A @ psi).real for A in (Jx, Jy, Jz)])
    Js = (Jx, Jy, Jz)
    cov = np.array([[np.vdot(psi, (A @ B + B @ A) @ psi).real / 2 for B in Js] for A in Js]) - np.outer(mean, mean)
    n = mean / np.linalg.norm(mean); P = np.eye(3) - np.outer(n, n)
    vmin = np.sort(np.linalg.eigvalsh(P @ cov @ P))[1]
    print(f"N={N} mu={mu}: |<J>| {np.linalg.norm(mean):.12f} closed {(N/2)*np.cos(mu)**(N-1):.12f}  varMin {vmin:.12f}  xi2 {N*vmin/np.linalg.norm(mean)**2:.6f}")
print("lab N=6 mu=0.3:", lab["sq6"]["varMin"], lab["sq6"]["xi2"])

# 7. best squeezing over mu, own Dicke matrices and SciPy bounded minimiser
def xi2(N, mu):
    j = N / 2; m = np.arange(N + 1) - j
    from math import lgamma, log
    amp = np.exp([0.5 * (lgamma(N + 1) - lgamma(k + 1) - lgamma(N - k + 1) - N * log(2)) for k in range(N + 1)])
    psi = amp * np.exp(-1j * mu * m**2)
    jp = np.diag(np.sqrt(j*(j+1) - m[:-1]*(m[:-1]+1)), -1)
    Js = [(jp + jp.T) / 2, (jp - jp.T) / 2j, np.diag(m)]
    mean = np.array([np.vdot(psi, A @ psi).real for A in Js])
    cov = np.array([[np.vdot(psi, (A @ B + B @ A) @ psi).real / 2 for B in Js] for A in Js]) - np.outer(mean, mean)
    n = mean / np.linalg.norm(mean); P = np.eye(3) - np.outer(n, n)
    return N * np.sort(np.linalg.eigvalsh(P @ cov @ P))[1] / np.linalg.norm(mean)**2
xs, ys = [], []
for N, x_lab, mu_lab in lab["sq"]:
    grid = np.geomspace(1e-4, np.pi/2, 2000); vals = [xi2(N, g) for g in grid]; i = int(np.argmin(vals))
    r = minimize_scalar(lambda t: xi2(N, t), bounds=(grid[max(i-1,0)], grid[i+1]), method="bounded", options={"xatol": 1e-10})
    xs.append(N); ys.append(r.fun)
    print(f"N={N}: xi2 {r.fun:.6f} at mu {r.x:.5f} (lab {x_lab:.6f} at {mu_lab:.5f})  gain {1/np.sqrt(r.fun):.2f}  xi2*N^(2/3) {r.fun*N**(2/3):.3f}")
print("slope", round(np.polyfit(np.log(xs), np.log(ys), 1)[0], 3))
print("coherent state xi2 (mu=0), N=50:", round(xi2(50, 0.0), 6))`;

const CHECK_PY_OUT = `N= 2 Qiskit F: product 2.000000 pairs 4.000000 partial 2.000000 GHZ 4.000000
N= 4 Qiskit F: product 4.000000 pairs 8.000000 partial 6.000000 GHZ 16.000000
N= 6 Qiskit F: product 6.000000 pairs 12.000000 partial 12.000000 GHZ 36.000000
N= 8 Qiskit F: product 8.000000 pairs 16.000000 partial 20.000000 GHZ 64.000000
N=10 Qiskit F: product 10.000000 pairs 20.000000 partial 30.000000 GHZ 100.000000
N=12 Qiskit F: product 12.000000 pairs 24.000000 partial 42.000000 GHZ 144.000000
Fisher table worst difference vs lab: 2.8e-14
GHZ parity vs lab and cos(N phi), worst: 4.4e-16
N=2: error propagation 0.500000000  1/N 0.500000000
N=3: error propagation 0.333333333  1/N 0.333333333
N=5: error propagation 0.200000000  1/N 0.200000000
N=8: error propagation 0.125000000  1/N 0.125000000
dephased parity vs (1-2p)^N cos(N phi), worst: 4.4e-16
p=0.001: up to 400 (lab 400)  best k 64 (lab 64)  sens 0.0178 (lab 0.0178)  gain 7.05
p=0.005: up to 281 (lab 281)  best k 64 (lab 64)  sens 0.0297 (lab 0.0297)  gain 4.25
p=0.01: up to 119 (lab 119)  best k 21 (lab 21)  sens 0.0420 (lab 0.0420)  gain 3.04
p=0.02: up to 48 (lab 48)  best k 16 (lab 16)  sens 0.0600 (lab 0.0600)  gain 2.17
p=0.05: up to 13 (lab 13)  best k 4 (lab 4)  sens 0.0953 (lab 0.0953)  gain 1.46
continuous optimum k*: [np.float64(24.75), np.float64(12.25), np.float64(4.75)]
k=1 V=1: NumPy spread 5.037e-02 (lab 5.104e-02, formula 5.000e-02) ratio 1.007  bias 3.9e-04 (lab -1.1e-03)
k=1 V=0.8: NumPy spread 6.251e-02 (lab 6.193e-02, formula 6.250e-02) ratio 1.000  bias 3.4e-04 (lab 1.1e-03)
k=2 V=1: NumPy spread 2.482e-02 (lab 2.537e-02, formula 2.500e-02) ratio 0.993  bias 1.5e-04 (lab -3.8e-04)
k=2 V=0.8: NumPy spread 3.118e-02 (lab 3.150e-02, formula 3.125e-02) ratio 0.998  bias 1.5e-04 (lab -8.0e-04)
k=4 V=1: NumPy spread 1.251e-02 (lab 1.238e-02, formula 1.250e-02) ratio 1.001  bias -1.4e-04 (lab -1.0e-04)
k=4 V=0.8: NumPy spread 1.570e-02 (lab 1.523e-02, formula 1.562e-02) ratio 1.005  bias 1.4e-04 (lab -1.4e-05)
k=8 V=1: NumPy spread 6.253e-03 (lab 6.456e-03, formula 6.250e-03) ratio 1.000  bias -2.1e-05 (lab 6.5e-05)
k=8 V=0.8: NumPy spread 7.790e-03 (lab 7.658e-03, formula 7.812e-03) ratio 0.997  bias -1.8e-05 (lab 6.4e-05)
N=6 mu=0.3: |<J>| 2.387278487677 closed 2.387278487677  varMin 0.402995554412  xi2 0.424273
N=8 mu=0.21: |<J>| 3.423955172408 closed 3.423955172408  varMin 0.523756383888  xi2 0.357407
lab N=6 mu=0.3: 0.4029955544121906 0.42427294307976215
N=10: xi2 0.309859 at mu 0.20048 (lab 0.309859 at 0.20048)  gain 1.80  xi2*N^(2/3) 1.438
N=20: xi2 0.197897 at mu 0.13416 (lab 0.197897 at 0.13416)  gain 2.25  xi2*N^(2/3) 1.458
N=50: xi2 0.104039 at mu 0.07738 (lab 0.104039 at 0.07738)  gain 3.10  xi2*N^(2/3) 1.412
N=100: xi2 0.062946 at mu 0.05037 (lab 0.062946 at 0.05037)  gain 3.99  xi2*N^(2/3) 1.356
N=200: xi2 0.038001 at mu 0.03251 (lab 0.038001 at 0.03251)  gain 5.13  xi2*N^(2/3) 1.300
N=500: xi2 0.019599 at mu 0.01806 (lab 0.019599 at 0.01806)  gain 7.14  xi2*N^(2/3) 1.235
slope -0.709
coherent state xi2 (mu=0), N=50: 1.0`;

export const guides: MetroGuide[] = [
  {
    slug: "what-is-quantum-metrology",
    title: "What is quantum metrology?",
    summary: "Quantum metrology is the science of measuring things as precisely as quantum mechanics allows. This guide explains the standard quantum limit, the Heisenberg limit and the idea that entanglement can lower the error.",
    minutes: 9,
    sections: [
      {
        h: "The task",
        p: [
          "Many measurements come down to one number: a phase. An atomic clock compares the phase that an atom’s superposition has picked up against a reference. A magnetometer reads a magnetic field from the phase that a spin accumulates while it precesses. An interferometer reads a length from the phase difference between two light paths. In each case a probe is prepared, allowed to evolve for a time, and then measured, and the result is a noisy estimate of the phase φ.",
          "The question of quantum metrology is how small the error in φ can be, given a fixed number of probes N, a fixed time and a fixed number of repetitions.",
        ],
      },
      {
        h: "The standard quantum limit",
        p: [
          "Take N qubits, each prepared in an equal superposition of 0 and 1. Each picks up the phase φ between its two components. Measure each one on its own. A single qubit measured this way gives an error of about 1 radian, and averaging N independent results reduces it by √N. The error is 1/√N. This is the standard quantum limit, also called the shot-noise limit. It is what independent probes can do, quantum or classical, and the lab’s exact calculation confirms the number: for eight separate qubits the best possible error from one run is 1/√8 = 0.354 radians.",
        ],
      },
      {
        h: "The Heisenberg limit",
        p: [
          "If the N probes are entangled, the phase of the whole can accumulate N times faster. A GHZ state, an equal superposition of all qubits in 0 and all in 1, picks up N times the phase between its two components. Measured in the right way, it gives an error of 1/N. This is the Heisenberg limit, and it is the best that quantum mechanics allows for N probes used once each. For eight qubits the best error from one run is 1/8 = 0.125 radians, 2.8 times better than the standard limit. For 100 qubits the gain would be 10 times.",
          "The table gives exact values from the lab for a range of N. The Fisher information F measures how much a probe can tell us, and the best error from one run is 1/√F. Separate qubits give F = N. A GHZ state gives F = N².",
        ],
        table: "fisher",
      },
      {
        h: "What stands in the way",
        list: [
          "Entangled states are fragile. Noise on any one of N qubits damages a GHZ state’s signal, so the advantage fades with N. The dephasing guide measures this.",
          "Making large entangled states is hard. The Pezzè review, in the sources, says that reaching the Heisenberg limit with many particles requires creating and protecting large amounts of entanglement.",
          "Some entangled states, such as spin-squeezed states, are easier to make and tolerate noise better, but do not reach the Heisenberg limit.",
          "The phase has to be read out with the right measurement. The Fisher information is a ceiling, and a poor readout wastes it.",
        ],
        callout: "Separate probes: error 1/√N. Entangled probes: down to 1/N. The gap is the promise of quantum metrology, and noise is its difficulty.",
      },
    ],
    tryIt: [
      { label: "Lab, Probes tab: slide N and compare separate qubits with one GHZ state", href: "/quantum-metrology-lab" },
      { label: "Calculator: Quantum sensing precision", href: "/calculators/quantum-sensing-precision-calculator" },
      { label: "Dictionary: Quantum sensing", href: "/dictionary/quantum-sensing" },
    ],
    faq: [
      { q: "Is the Heisenberg limit a real law?", a: "It is a bound on how well a phase can be estimated with N probes used once, derived from the quantum Fisher information. Schemes that use probes repeatedly or sequentially count resources differently." },
      { q: "Does entanglement always help?", a: "Not with noise. Without noise the gain grows with N. With noise there is a best amount of entanglement, and beyond it the signal loss outweighs the gain." },
      { q: "Is this the same as quantum computing?", a: "No. It uses the same quantum states, but the goal is to measure a physical quantity, not to compute." },
    ],
    related: ["quantum-fisher-information-and-the-limits", "ghz-states-and-parity-readout", "dephasing-and-the-limits-of-entanglement"],
  },
  {
    slug: "quantum-fisher-information-and-the-limits",
    title: "Quantum Fisher information and the limits",
    summary: "The quantum Fisher information is four times the variance of the generator. It sets the best error any measurement can reach. This guide derives the product and GHZ values and checks them numerically.",
    minutes: 9,
    sections: [
      {
        h: "From variance to a bound",
        p: [
          "The phase is imprinted by the operator exp(−iφJz), where Jz is half the sum of the Z operators of all qubits. The state carries information about φ only if it changes when φ changes, and the size of the change is governed by how widely spread the values of Jz are in the state. For a pure state, the quantum Fisher information is four times the variance of Jz.",
          "The Cramér–Rao bound then says that the error of any unbiased estimate of φ, from M independent repetitions of the experiment with any measurement, is at least 1/√(M F). So the Fisher information is a ceiling that no readout can beat, and the only question is how close a readout comes.",
        ],
        formula: ["F = 4 Var(Jz)", "error in φ  ≥  1 / √(M F)"],
      },
      {
        h: "Two values to remember",
        p: [
          "For N separate qubits, each in an equal superposition, the Z values are independent coin flips. Each contributes a variance of 1/4, the total variance is N/4, and F = N. For a GHZ state the two components have Jz equal to −N/2 and +N/2, each with chance one half, so the variance is (N/2)² and F = N². These are the standard quantum limit and the Heisenberg limit. The lab confirms them exactly, from the full 2^N amplitudes, for every N from 1 to 10.",
        ],
      },
      {
        h: "In between",
        p: [
          "Variances of independent parts add. A GHZ state on k qubits next to N − k separate qubits has F = k² + (N − k). N/k independent GHZ groups of size k give F = (N/k) k² = N k. The lab checks both formulas for every N up to 10 and every k. Entanglement therefore helps in proportion to how many qubits share it. Doubling the size of the groups doubles F, up to the limit N² when k = N.",
          "The table above shows the pairs and partial-GHZ cases for N up to 12. At N = 12, one GHZ state has F = 144, six independent pairs have F = 24, a GHZ on six qubits plus six separate ones has F = 42, and twelve separate qubits have F = 12.",
        ],
        table: "fisher",
      },
      {
        h: "A ceiling, not a recipe",
        list: [
          "The bound says the best possible error. It does not say how to reach it. For GHZ states the readout that reaches it is the parity of all qubits, treated in the next guide.",
          "The bound is for a pure state and a known generator. With noise it is lower, and the dephasing guide quantifies that for one model.",
          "Repeating the experiment M times improves the error by 1/√M, whichever probe is used. Entanglement and repetition are separate sources of gain.",
          "Counting resources matters. A fair comparison counts the number of probes N and the total time, and the lab does it for N qubits and one run.",
        ],
        callout: "F = 4 Var(Jz). N separate qubits give F = N. One GHZ state gives F = N². Groups of k give F = N k. All verified from the full state vector.",
      },
    ],
    tryIt: [
      { label: "Lab, Probes tab: set a group size k and compare F with the formula", href: "/quantum-metrology-lab" },
      { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
    ],
    faq: [
      { q: "Why four times the variance?", a: "It is the normalisation that makes F equal to the classical Fisher information of the best measurement. The factor depends on the convention for the generator, and here the generator is Jz with half-integer eigenvalues." },
      { q: "What if the state is mixed?", a: "The formula changes. The quantum Fisher information of a mixed state is lower than the variance formula suggests, which is why noise hurts." },
      { q: "Can F exceed N²?", a: "Not for N qubits and the generator Jz, since the largest possible variance is (N/2)². Other resources, such as using the probes several times, change the count." },
    ],
    related: ["what-is-quantum-metrology", "ghz-states-and-parity-readout", "spin-squeezing"],
  },
  {
    slug: "ghz-states-and-parity-readout",
    title: "GHZ states and parity readout",
    summary: "A GHZ state accumulates N times the phase, and measuring the parity of all qubits reads it. The error is exactly 1/N. This guide derives it, shows the check, and explains the catch: the signal repeats N times as fast.",
    minutes: 9,
    sections: [
      {
        h: "The state and its phase",
        p: [
          "The GHZ state is (|00…0⟩ + |11…1⟩)/√2. When the phase φ acts, each qubit in state 1 picks up the phase relative to 0, so the two components pick up phases 0 and Nφ relative to each other. After the phase, the state is (|00…0⟩ + e^{−iNφ}|11…1⟩)/√2, and the information about φ is carried by that relative phase, enlarged N times.",
        ],
      },
      {
        h: "Parity readout",
        p: [
          "To read the relative phase, measure the operator that is X on every qubit. Its eigenvalue is +1 or −1, the parity. For the phased GHZ state the average is cos(Nφ). The lab’s exact calculation confirms it to rounding error for N = 2, 3, 5 and 8, and the Python script in the last guide confirms it for N = 5.",
          "Each run gives +1 or −1. The chance of +1 is (1 + cos Nφ)/2, and the variance of a single outcome is 1 − cos²(Nφ) = sin²(Nφ). The slope of the average with respect to φ is N sin(Nφ). Error propagation then gives the phase error from one run as the square root of the variance divided by the slope, which is sin(Nφ) over N sin(Nφ), that is exactly 1/N, whatever φ is, as long as the sine is not zero. The lab confirms by numerical differentiation that the single-run error is 0.5, 0.3333, 0.2000 and 0.1250 for N = 2, 3, 5 and 8, equal to 1/N to nine digits.",
        ],
        formula: ["signal = cos(Nφ),    variance = sin²(Nφ),    slope = N sin(Nφ)", "error in φ from one run = √variance / |slope| = 1/N"],
      },
      {
        h: "The wrong readout wastes it",
        p: [
          "Parity is a joint measurement of all qubits. For N separate qubits the same parity measurement gives cos^N(φ), a signal that is nearly flat except close to φ = 0, and it is not the way to read independent qubits. For those, each qubit is measured on its own, and the lab’s checks confirm that the product-state parity is exactly cos^N(φ). The readout has to match the state.",
          "For the GHZ state there is also a practical difficulty: a joint parity measurement of N qubits is itself a hard operation to do cleanly, and errors in it reduce the visibility.",
        ],
      },
      {
        h: "The catch: a signal that repeats",
        p: [
          "The signal cos(Nφ) has a period of 2π/N, N times shorter than for one qubit. A reading of the parity fixes Nφ modulo 2π, so it fixes φ only modulo 2π/N. If φ could be anywhere in [0, 2π), a GHZ measurement alone cannot say which of the N possible values is right. The estimate is valid only inside a window of width 2π/N, which must be known in advance. This is the fringe ambiguity, and the fifth guide shows how it is handled in practice.",
        ],
        callout: "A GHZ state turns phase φ into Nφ. Parity readout gives error 1/N exactly, but φ is known only modulo 2π/N.",
      },
    ],
    tryIt: [
      { label: "Lab, Fringes tab: set k = 8 and read the period of the signal", href: "/quantum-metrology-lab" },
      { label: "Circuit builder: GHZ state example", href: "/circuit-builder/examples#ghz-state" },
      { label: "Entanglement visualizer: GHZ, W states and monogamy", href: "/entanglement-visualizer#ghz-w-states-and-monogamy" },
    ],
    faq: [
      { q: "Why is the error independent of φ?", a: "With perfect visibility, the variance and the slope both scale with sin(Nφ) and cancel. With noise the best phase is where the signal is steepest and the result depends on φ." },
      { q: "Does a W state work too?", a: "Not for this phase generator. A W state has a single excitation, so Jz has no spread and the Fisher information is zero for Jz." },
      { q: "What is a NOON state?", a: "The same structure with photons in two modes: all N in one mode or all N in the other. It gives the same N-fold phase." },
    ],
    related: ["quantum-fisher-information-and-the-limits", "dephasing-and-the-limits-of-entanglement", "repeated-runs-and-fringe-ambiguity"],
  },
  {
    slug: "dephasing-and-the-limits-of-entanglement",
    title: "Dephasing and the limits of entanglement",
    summary: "Noise multiplies a GHZ state’s signal by (1 − 2p)^N. The 1/N error then turns into a trade-off, with a best group size. This guide measures it.",
    minutes: 10,
    sections: [
      {
        h: "The noise model",
        p: [
          "Suppose each qubit independently suffers a Z flip with chance p during the probe time. A single qubit’s signal, its X average, shrinks by 1 − 2p. For N separate qubits that gives an error per run of 1/(√N (1 − 2p)) at the best phase.",
          "For a GHZ state, a Z flip on any of the N qubits exchanges the sign of the relative phase between the two components. The coherence survives only when an even number of flips happen, and averaging gives a shrinkage of (1 − 2p)^N. The parity signal becomes (1 − 2p)^N cos(Nφ). The lab checks this against an exact density-matrix calculation, applying the noise to each qubit in turn, for N = 2, 3 and 4 and several p and φ. The result agrees to rounding error, and the Python script in the last guide does the same for N = 3 and p = 0.1, giving 0.185527 both ways.",
        ],
        formula: ["separate qubits:   error = 1 / (√N (1 − 2p))", "one GHZ state:   error = 1 / (N (1 − 2p)^N)    at the best phase"],
      },
      {
        h: "A trade-off",
        p: [
          "The GHZ error 1/(N v^N), with v = 1 − 2p, falls as N grows but the factor v^N pushes it up. Compare it with separate qubits. At p = 0.01 and N = 16, separate qubits give 0.2551 and a GHZ state gives 0.0864, which is 2.95 times better. At N = 25 the GHZ error is 0.0663, and it keeps falling until about N = 50, where it is about 0.055, then rises again, because each added qubit multiplies the signal by 0.98 and the loss eventually outweighs the gain.",
          "The GHZ state beats separate qubits only while √N v^(N−1) is greater than one. The table gives the largest N for which this holds. At p = 0.001 it still holds beyond N = 400, at p = 0.005 up to N = 281, at p = 0.01 up to 119, at p = 0.02 up to 48 and at p = 0.05 only up to 13.",
        ],
      },
      {
        h: "Use groups",
        p: [
          "Instead of one big GHZ state, use independent GHZ groups of size k. With g = ⌊N/k⌋ groups the error is 1/(√g k v^k). For a fixed total, the group size should be chosen to minimise it. Treating k as continuous, the best is k = 1/(2 ln(1/v)). At p = 0.01 that is about 24.7, at p = 0.02 about 12.3 and at p = 0.05 about 4.7.",
          "For N = 64 the lab searches over whole group sizes, since the groups must fit. The best sizes are 64 at p = 0.001, 64 at 0.005, 21 at 0.01, 16 at 0.02 and 4 at 0.05, giving gains over 64 separate qubits of 7.05, 4.25, 3.04, 2.17 and 1.46 times. The size 21 at p = 0.01, not 25, is the effect of whole groups: three groups of 21 use 63 qubits, while groups of 25 would leave 14 qubits unused.",
        ],
        table: "noise",
      },
      {
        h: "What this says about real sensors",
        list: [
          "At 5 per cent dephasing the best group size is only 4 qubits and the gain over separate qubits is 1.5 times. This is one reason why entangled sensors have found it hard to outperform simpler ones.",
          "The advantage of entanglement is greatest where noise is smallest, which is why experiments aim for short probe times and well-isolated systems.",
          "Other noise changes the picture. Loss of a photon or atom is more damaging to some entangled states than dephasing is. This lab models only independent dephasing, and its numbers do not apply to other noise.",
        ],
        callout: "Under dephasing p, a GHZ signal falls as (1 − 2p)^N. The best entangled group has about 1/(2 ln(1/(1 − 2p))) qubits, which is 25 at 1% and 5 at 5%.",
      },
    ],
    tryIt: [
      { label: "Lab, Dephasing tab: raise p from 0.001 to 0.05 and watch the best group shrink", href: "/quantum-metrology-lab" },
      { label: "Quantum Noise Lab: dephasing and T2", href: "/quantum-noise-lab" },
      { label: "Hype cycle: quantum sensing", href: "/hype-cycle#quantum-sensing" },
    ],
    faq: [
      { q: "Is the optimum exactly 1/(2 ln(1/v))?", a: "For a continuous group size and a total large enough to fit it, yes. The lab uses whole groups, so its best size differs a little." },
      { q: "Why does a bigger group lose more?", a: "A single flip anywhere in the group scrambles the relative phase, and the chance of at least one flip rises with the group size." },
      { q: "Does this apply to all noise?", a: "No. It is for independent Z flips only. Correlated noise, loss or amplitude damping give different trade-offs." },
    ],
    related: ["ghz-states-and-parity-readout", "repeated-runs-and-fringe-ambiguity", "spin-squeezing"],
  },
  {
    slug: "repeated-runs-and-fringe-ambiguity",
    title: "Repeated runs and fringe ambiguity",
    summary: "Real experiments repeat the measurement and estimate the phase from the counts. This guide simulates that, compares the spread with the formula, and explains how the ambiguity of a fast fringe is resolved.",
    minutes: 9,
    sections: [
      {
        h: "From counts to an estimate",
        p: [
          "In one run of the GHZ parity measurement the result is +1 or −1. Repeat M times, take the average m of the results, and the estimate is φ̂ = arccos(m/V)/k, where V is the signal’s visibility and k the size of the GHZ state. This is the principal branch of the inverse cosine, so φ̂ lies in [0, π/k]. The experimenter has to know that φ is in this window.",
          "The spread of φ̂ over many repetitions of the whole experiment is what the formula 1/(k V √M) predicts, at the best phase kφ = π/2. For perfect visibility and k = 1 it is 1/√M, the usual shot noise.",
        ],
      },
      {
        h: "Simulated",
        p: [
          "The lab simulates 3,000 complete experiments, each of M = 400 runs, with fixed seeds, for GHZ sizes 1, 2, 4 and 8 and visibilities 1 and 0.8. In every row the spread of the simulated estimates is within 3.3 per cent of the formula. The ratios lie between 0.975 and 1.033, and the remaining difference is the statistical error of estimating a spread from 3,000 trials, which is about 1.3 per cent. The bias of the estimate stays within about a thousandth of a radian, at most 1.1 × 10⁻³ for a single qubit and less than 10⁻³ in the other rows, which is far below the spread.",
          "The numbers show the benefit directly. With V = 1, a GHZ state of 8 qubits gives a spread of 0.0065, against 0.0510 for one qubit, a gain of nearly 8 times from the same number of runs. With V = 0.8 for both, the spreads are 0.0077 and 0.0619, still a gain of 8 times, because the visibility cancels in the ratio. The gain from noise-free GHZ is real here, because this table fixes V, and does not include the fall of V with k that the previous guide measured.",
        ],
        table: "runs",
      },
      {
        h: "Fringe ambiguity",
        p: [
          "A larger GHZ state gives a steeper signal but a shorter period, 2π/k. If the phase could lie anywhere, a measurement with k = 8 cannot tell which of eight values is right. There are standard remedies, all with the same structure.",
          "Start with a measurement at small k, say k = 1, which has a period of 2π and so no ambiguity but a large error. It narrows the phase to a window. Then use k = 2, whose period fits inside that window, and narrow it further. Continue with 4, 8 and so on, each time using the previous result to choose the branch. The total number of probes grows geometrically, and the final error is close to the error of the largest k. Schemes of this kind use the same doubling idea as the phase estimation circuit in the QFT and Phase Estimation Lab, where controlled powers 1, 2, 4, 8 and so on read the phase one binary digit at a time.",
          "The cost is bookkeeping and the risk of a wrong branch. If the early window is too narrow or wrong, every later step confirms the wrong value with high confidence.",
        ],
      },
      {
        h: "What counts as a resource",
        list: [
          "Probes. A fair comparison fixes the total number of qubits, or the total number of probe-uses.",
          "Time. Longer probe times give a larger phase, but the noise grows too, and a short time repeated often is not the same as a long time once.",
          "Runs. Increasing M helps every probe type equally, by 1/√M.",
        ],
        callout: "From M runs, the phase error is 1/(k V √M), confirmed by simulation to within 3.3%. A fast fringe is ambiguous, so larger GHZ states are used after smaller ones have narrowed the range.",
      },
    ],
    tryIt: [
      { label: "Lab, Fringes tab: set k = 4, V = 0.8 and press Run", href: "/quantum-metrology-lab" },
      { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    ],
    faq: [
      { q: "Why arccos?", a: "The parity average is V cos(kφ), so the phase follows by inverting the cosine, within one half-period." },
      { q: "Is the estimator biased?", a: "Slightly, near the edges of the window. At the best phase the lab’s simulated bias is at most about a thousandth of a radian, and an independent run with 20,000 trials puts it lower still." },
      { q: "Why does the ratio scatter around one?", a: "Each ratio compares a spread estimated from 3,000 trials with an exact formula. The trial-to-trial scatter is about 1.3%." },
    ],
    related: ["ghz-states-and-parity-readout", "dephasing-and-the-limits-of-entanglement", "where-quantum-sensing-is-used"],
  },
  {
    slug: "spin-squeezing",
    title: "Spin squeezing: entanglement that scales",
    summary: "Twisting a coherent spin state with Jz² squeezes one spin component and improves the phase error to ξ/√N. This guide computes the best squeezing exactly for up to 500 spins and checks it two ways.",
    minutes: 10,
    sections: [
      {
        h: "The idea",
        p: [
          "Take N spins all pointing along x. This coherent spin state has the standard spread: the variance of Jy or Jz is N/4. Now apply an interaction proportional to Jz², which makes each spin’s precession depend on the total spin in z. The state is twisted, and its uncertainty region, round at the start, is stretched into an ellipse. One of its axes is shorter than N/4.",
          "A phase that rotates the state about the x axis moves it along the short axis if that axis is aligned right, and so is easier to detect. The Wineland squeezing parameter, ξ², is N times the smallest variance of a spin component perpendicular to the mean spin, divided by the squared length of the mean spin. When ξ² is below 1 the state beats the standard limit, and the phase error becomes ξ/√N.",
        ],
        formula: ["U = exp(−i μ Jz²),     ξ² = N · Var(J⊥)min / |⟨J⟩|²,     phase error = ξ / √N"],
      },
      {
        h: "Exact for hundreds of spins",
        p: [
          "The state and the twist are symmetric under swapping spins, so the whole evolution stays in the N + 1 dimensional subspace of states of total spin N/2. The lab works in that subspace, with exact ladder-operator matrices, so N = 500 is as easy as N = 5.",
          "Two independent checks support the code. First, the average spin along x has a closed form for this twist, (N/2) cos^(N−1)(μ), which follows from multiplying independent pair factors and which the engine reproduces to ten digits for N = 2, 3 and 6 at several μ, with the other two components of the mean spin equal to zero. Second, for N = 6 and μ = 0.3 the lab builds the full 64-dimensional state of six separate qubits and computes the mean spin and the smallest variance directly from the sums of Pauli operators. Mean spin 2.387278487677 and smallest variance 0.402995554412 agree with the symmetric-subspace values to all twelve digits shown. A separate NumPy program, in the last guide, gives ξ² = 0.1040 for N = 50 at the best twist, equal to the lab’s value.",
        ],
      },
      {
        h: "How good can it get",
        p: [
          "The table lists the best ξ² over the twist strength for N from 10 to 500, and what it gives. At N = 10, the best ξ² is 0.310 and the phase error is 0.176, which is 1.8 times better than the standard limit 0.316. At N = 100, ξ² is 0.0629, the error 0.0251, 4.0 times better than 0.1. At N = 500, ξ² is 0.0196, the error 0.00626, 7.1 times better than 0.0447. The Heisenberg limit, 1/N, would be 0.002 there, so squeezing gets part of the way: about three times short of it at N = 500.",
          "The fitted slope of log ξ² against log N is −0.709 over this range. Sørensen, Duan, Cirac and Zoller, in the sources, give the best one-axis squeezing for large N as ξ² = ½(3/N)^(2/3), which scales as N^(−2/3). The lab’s fit is a little steeper because its exact values approach that formula slowly from above: the ratio of the lab’s ξ² to the formula falls from 1.38 at N = 10 to 1.30 at N = 100 and 1.19 at N = 500, and the product ξ² N^(2/3) drifts from 1.44 to 1.23 towards the formula’s ½ · 3^(2/3) = 1.04. The point is that the phase error ξ/√N scales as N^(−5/6), between the standard limit N^(−1/2) and the Heisenberg limit N^(−1).",
        ],
        table: "squeeze",
      },
      {
        h: "Why squeezing matters",
        list: [
          "It scales with N, so squeezing gains more as the number of spins grows, where fragile GHZ states fall behind under noise.",
          "It can be made in large ensembles of atoms with interactions that are already available, which is why it is pursued for atomic clocks and magnetometers.",
          "It needs the right readout, an axis aligned with the short direction, and a mean spin that is still long. Past the best twist the state wraps around the sphere and the squeezing is lost, as the lab’s curve shows.",
        ],
        callout: "One-axis twisting turns N independent spins into a probe with phase error ξ/√N. At N = 500 the exact best is 7.1 times better than the standard limit and about three times short of the Heisenberg limit.",
      },
    ],
    tryIt: [
      { label: "Lab, Spin squeezing tab: press Jump to the best twist at N = 50 and N = 400", href: "/quantum-metrology-lab" },
      { label: "Future: Quantum sensing", href: "/future/quantum-sensing-future" },
    ],
    faq: [
      { q: "Is ξ² below 1 the same as entanglement?", a: "It is a one-way test. Sørensen and colleagues show that every separable state of spin-1/2 particles has ξ² ≥ 1, so ξ² < 1 proves entanglement. A coherent spin state is a product state with ξ² = 1. An entangled state can still fail the test: a GHZ state has a mean spin of zero, so its ξ² is not below 1." },
      { q: "Why does the mean spin shrink?", a: "Twisting spreads the state over the sphere. The lab shows the length of the mean spin next to the squeezing, and it falls as μ grows." },
      { q: "Does squeezing reach 1/N?", a: "Not in this scheme. Other interactions and protocols can approach the Heisenberg limit, and are harder to build." },
    ],
    related: ["quantum-fisher-information-and-the-limits", "dephasing-and-the-limits-of-entanglement", "where-quantum-sensing-is-used"],
  },
  {
    slug: "where-quantum-sensing-is-used",
    title: "Where quantum sensing is used",
    summary: "Quantum sensors are already in use, mostly without entanglement. This guide separates what is deployed from what the entangled limits promise, using the lab’s numbers for scale.",
    minutes: 8,
    sections: [
      {
        h: "Quantum sensors and quantum-enhanced sensors",
        p: [
          "The word quantum sensing covers two different things. In the first, a quantum system, such as an atom, an ion or a defect in diamond, is used as a very stable reference, because every atom of a species is identical. Atomic clocks are the clearest example. They use no entanglement, and their error follows the standard quantum limit for the number of atoms they interrogate.",
          "In the second, the quantum states are engineered, with entanglement or squeezing, to beat the standard quantum limit. This is quantum-enhanced sensing, and it is the subject of this lab. The two are often mixed up, and most deployed devices belong to the first kind.",
        ],
      },
      {
        h: "Examples from the sources",
        list: [
          "Gravitational-wave detectors. Caves proposed in 1981 that squeezed light entering the unused port of an interferometer could reduce its quantum noise. Tse and colleagues report that both Advanced LIGO detectors used squeezed vacuum in their third observing run, with up to 3 dB better sensitivity above 50 Hz and 40 to 50 per cent more expected detections. That is the optical analogue of the squeezing in this lab.",
          "Atomic clocks and magnetometers. Degen, Reinhard and Cappellaro name atomic clocks, SQUID magnetometers and atomic vapour magnetometers as established quantum sensors. The Pezzè review covers squeezed and entangled atomic states aimed at clocks and atom interferometers.",
          "Platforms. The same review by Degen and colleagues names spin qubits, trapped ions and flux qubits as the main platforms of the growing field.",
          "Atom interferometers, which the Pezzè review treats alongside atomic clocks as a main use of nonclassical atomic states.",
        ],
        p: ["These are the experiments and devices that the opened sources describe. The research and future pages on this site cover newer work."],
      },
      {
        h: "Using the lab’s numbers for scale",
        p: [
          "The lab’s results set expectations. With the standard limit, more precision costs more atoms and more time: ten times the precision needs 100 times the atoms. Entangled GHZ groups can lower this at a modest size, and the lab’s numbers say the gain is a factor of 3 at 1 per cent dephasing and 1.5 at 5 per cent for 64 qubits. Spin squeezing gives gains of 4 at 100 atoms and 7 at 500 in the ideal model, which is a large number if the squeezing survives real conditions.",
          "Real devices have other noise, finite readout efficiency and technical noise that can cancel the quantum gain entirely, so a measured improvement is usually smaller than the ideal. A fair claim of advantage compares against the best classical-state sensor with the same resources.",
        ],
      },
      {
        h: "What to watch for in claims",
        list: [
          "Does the claim compare against the standard quantum limit for the same number of probes and the same time?",
          "Is the enhancement measured, or computed from an ideal model like the one in this lab?",
          "Does it include state preparation and readout noise?",
          "Is the quantum advantage in precision, or in size, cost or stability? The last three are common and valuable, but they are not the Heisenberg scaling of this lab.",
        ],
        callout: "Most deployed quantum sensors use quantum systems as references and do not use entanglement. Entanglement and squeezing can beat the standard quantum limit in principle, and noise decides how much of that survives.",
      },
    ],
    tryIt: [
      { label: "Future: Quantum sensing", href: "/future/quantum-sensing-future" },
      { label: "Hype cycle: Quantum sensing", href: "/hype-cycle#quantum-sensing" },
      { label: "Hype cycle: Atomic clocks and quantum random numbers", href: "/hype-cycle#atomic-clocks-and-quantum-random-numbers" },
      { label: "Institution: IIT Bombay sensing hub", href: "/institutions/iit-bombay-qmet-sensing-hub" },
    ],
    faq: [
      { q: "Is an atomic clock a quantum computer?", a: "No. It is a quantum sensor that uses atoms as a stable reference and does not use entanglement in the standard design." },
      { q: "Do gravitational-wave detectors use entanglement?", a: "They use squeezed light, which is a non-classical state of light. Squeezing is closely related to entanglement but is not the same as the GHZ states of this lab." },
      { q: "Where can I learn about the Indian programme?", a: "The institutions section of this site lists the national sensing hub at IIT Bombay under the National Quantum Mission." },
    ],
    related: ["spin-squeezing", "repeated-runs-and-fringe-ambiguity", "run-a-metrology-calculation-in-code"],
  },
  {
    slug: "run-a-metrology-calculation-in-code",
    title: "Run a metrology calculation in code",
    summary: "A NumPy program computes the Fisher information of product and GHZ states, the GHZ error at 1/N, the dephased signal on a density matrix, and the squeezing of a twisted spin ensemble. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds states over 2^N basis states, computes the variance of Jz, applies the phase and the parity operator, applies independent dephasing to a density matrix, and finally builds the symmetric-subspace matrices to compute the squeezing of a twisted coherent spin state. It needs NumPy.",
        ],
        code: [{ title: "metrology.py", code: DEMO, note: "Needs NumPy. Run as python3 metrology.py. It takes under a second." }, { title: "Output", code: DEMO_OUT }],
        callout: "This script was run again on 18 December 2026 and its output is below. Output: product and GHZ Fisher information 2.0 and 4.0 at N = 2, 4.0 and 16.0 at N = 4, 8.0 and 64.0 at N = 8; GHZ N = 5 parity −0.416147 equal to cos(Nφ), single-run error 0.200000 equal to 1/N; dephased GHZ parity 0.185527 equal to (1 − 2p)^N cos(Nφ); ξ² = 1.0000 at μ = 0 and 0.1040 at μ = 0.0774 for N = 50, a phase error 0.04562 against the standard limit 0.14142.",
      },
      {
        h: "Reading the output",
        list: [
          "The Fisher information values are the lab’s: N for separate qubits, N² for GHZ.",
          "The GHZ parity equals cos(Nφ) and the numerical error propagation equals 1/N, the same result as the lab’s tests.",
          "The dephased value 0.185527 is the density-matrix calculation, and the closed form (1 − 2p)^N cos(Nφ) gives the same.",
          "The squeezing at N = 50 equals the lab’s best value of 0.1040, which the lab finds at a twist of about 0.0774.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change p and N in the dephasing part and compare the density-matrix parity with the formula.",
          "Compute the Fisher information of a GHZ state on k of N qubits, and confirm k² + (N − k).",
          "Scan mu in the squeezing part for N = 50 and find the best twist by hand. It should be near 0.077.",
          "Replace the coherent state with a Dicke state and compute the Fisher information for rotation about x. The result depends on which axis you choose, which is the point of the generator in the first guide.",
        ],
        p: [
          "One thing to watch for in the squeezing code is the choice of the plane perpendicular to the mean spin. After a twist the mean spin stays along x by symmetry, but if you apply the code to other states, use the mean direction as the script does, instead of assuming y and z.",
        ],
        callout: "A short NumPy program reproduces the lab’s Fisher, parity, dephasing and squeezing numbers.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Spin squeezing tab at N = 50", href: "/quantum-metrology-lab" },
      { label: "Guide: Spin squeezing", href: "/quantum-metrology-lab#spin-squeezing" },
    ],
    faq: [
      { q: "Why the vector reversal in the parity function?", a: "The operator X on every qubit flips every bit, so basis state i maps to the state with index 2^N − 1 − i, which is the reversed vector." },
      { q: "Does it scale?", a: "The state-vector parts store 2^N numbers, so they stop near N = 20. The squeezing part uses N + 1 dimensions and handles hundreds of spins." },
      { q: "Is this a quantum program?", a: "No. It is an exact classical calculation of what the probes and measurements would give." },
    ],
    related: ["spin-squeezing", "dephasing-and-the-limits-of-entanglement", "quantum-fisher-information-and-the-limits"],
  },
  {
    slug: "check-the-metrology-lab",
    title: "Checking every number against Qiskit, NumPy and SciPy",
    summary: "Two scripts, one that runs the lab’s own engine and one that rebuilds the probes with Qiskit circuits and the twisted spins with SciPy, what agreed to the last digit, what agreed only within statistical noise, and the three sentences that changed as a result.",
    minutes: 11,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from a short TypeScript engine that runs in your browser. It builds probe states by hand, applies the phase as a list of complex factors, adds dephasing through a closed formula, draws its own random measurement results and builds the twisted spin states from ladder-operator matrices that it writes out itself. None of that would crash if it were wrong. A phase with the wrong sign, a qubit order flipped or a ladder coefficient off by one would give smooth, plausible and wrong numbers, and every table and sentence built on them would inherit the mistake. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s own engine with the TypeScript compiler and runs it outside the browser. It prints the Fisher table, the GHZ parity at several phases, the dephasing trade-off at p = 0.01, the full noise table, the repeated-runs table with its bias, the mean spin and the smallest variance of one twisted state, and the squeezing table with its fitted slope. It writes these numbers to a file called lab.json.",
          "The second script, check_python.py, reads that file and recomputes each number another way. The probe states are built by Qiskit circuits, a Hadamard gate followed by a chain of CNOT gates for each GHZ group, and their statistics come from Qiskit’s Statevector and SparsePauliOp classes. The phase is applied with Qiskit’s RZ gate. Dephasing acts on Qiskit density matrices, one qubit at a time, instead of through the closed formula. The repeated runs are drawn with NumPy’s binomial generator. The twisted spin states are built twice, once in the full space of all 2^N basis states with SciPy’s matrix exponential, and once in the symmetric subspace with matrices built separately from the lab’s, then optimised over the twist with SciPy’s bounded minimiser instead of the lab’s grid and golden-section search.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles two engine files, the metrology code and the helper file that holds the random number generator, and imports them as ordinary JavaScript. It uses the same functions that the tabs and tables call, with the same seeds. It runs in under a second.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python script needs Qiskit, NumPy and SciPy. It was run with Qiskit 2.6.3, NumPy 2.5.3 and SciPy 1.18.1. Most of it runs in a few seconds. The last part, which scans 2,000 twist strengths for each N up to 500 with full matrices, takes a few minutes, which is the price of checking the lab’s grid search with a much finer one.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Put lab.json from the first script in the same folder, then run python3 check_python.py." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed exactly",
        list: [
          "Fisher information. Qiskit circuits for separate qubits, pairs, a GHZ state on half the qubits and a full GHZ state give 4 Var(Jz) equal to the lab’s values for N = 2 to 12, with a largest difference of 2.8 × 10⁻¹⁴. At N = 12 that is 12, 24, 42 and 144, the closed forms N, 2N, k² + (N − k) and N².",
          "GHZ parity. Qiskit’s expectation of X on every qubit, after an RZ gate on each, equals the lab’s value and cos(Nφ) to 4.4 × 10⁻¹⁶ for N = 2, 3, 5 and 8 at three phases. The single-run error from numerical error propagation is 0.5, 0.333333333, 0.2 and 0.125 to nine digits, that is 1/N.",
          "Dephasing. Applying a Z flip with chance p to each qubit of a Qiskit density matrix, for N = 2, 3 and 4, three values of p and three phases, gives the parity (1 − 2p)^N cos(Nφ) to 4.4 × 10⁻¹⁶. This is the step that the whole noise table rests on, since the table uses the closed formula.",
          "The noise table. A separate brute-force search over N and over group sizes gives the same largest N at which a GHZ state still wins, over 400, 281, 119, 48 and 13, the same best group sizes for 64 qubits, 64, 64, 21, 16 and 4, the same errors to four decimals and the same gains, 7.05, 4.25, 3.04, 2.17 and 1.46.",
          "One-axis twisting. In the full 64-dimensional space of six qubits, with the twist exp(−iμJz²) built by SciPy’s matrix exponential, the mean spin at μ = 0.3 is 2.387278487677, equal to the closed form (N/2) cos^(N−1)(μ), and the smallest perpendicular variance is 0.402995554412, both equal to the lab’s values to twelve digits. The same holds for eight qubits at μ = 0.21, a case the lab does not print.",
          "The squeezing table. A 2,000-point scan followed by SciPy’s bounded minimiser finds the same best ξ² as the lab to six digits at every N, 0.309859, 0.197897, 0.104039, 0.062946, 0.038001 and 0.019599, at the same twist strengths, and the same fitted slope, −0.709. At no twist the squeezing parameter is exactly 1, as it should be for a coherent spin state.",
        ],
      },
      {
        h: "What agreed within noise",
        p: [
          "The repeated-runs table is a Monte Carlo simulation, so the check cannot match it digit for digit. The independent script draws 20,000 experiments for each row with NumPy’s generator, against the lab’s 3,000 with its own. Its spreads divided by the formula 1/(k V √M) lie between 0.993 and 1.007, against the lab’s 0.975 to 1.033. Both are consistent with the formula, and the larger simulation is closer, as it should be if the lab’s differences are sampling noise. With 3,000 trials the relative error of an estimated spread is about 1/√(2 × 3,000), or 1.3 per cent, and the lab’s worst row, k = 8 with V = 1 at 1.033, is about two and a half of those from the formula. That is unremarkable over eight rows.",
        ],
      },
      {
        h: "What changed as a result",
        list: [
          "The bias. The repeated-runs guide said the bias of the estimate was below 10⁻³ radians in every row. The lab’s output shows −1.11 × 10⁻³ and +1.06 × 10⁻³ for one qubit, slightly over. The sentence now says the bias stays within about a thousandth of a radian, largest for a single qubit, and is far smaller than the spread. The independent run with 20,000 trials gives biases of a few times 10⁻⁴ or less, so most of the lab’s figure is itself sampling noise.",
          "The trade-off factor. The dephasing guide called the GHZ state 3.0 times better than separate qubits at p = 0.01 and N = 16. The exact ratio is 0.2551/0.0864 = 2.95, so the sentence now gives 2.95.",
          "The scaling of squeezing. The squeezing guide gave the large-N behaviour of one-axis twisting as N^(−2/3) without a source. Sørensen, Duan, Cirac and Zoller, in the sources, give the large-N minimum as ξ² = ½(3/N)^(2/3), so the guide now quotes their formula. The lab’s exact values sit above it by a factor that falls from 1.38 at N = 10 to 1.19 at N = 500, so they approach the formula slowly from above, which is why the fitted slope, −0.709, is a little steeper than −2/3 over this range.",
        ],
        callout: "Two independent routes, one through the lab’s own code and one through Qiskit circuits, density matrices and SciPy, give the same Fisher information, parity, dephasing and squeezing numbers to the last digit printed. The Monte Carlo table agrees within its statistical error.",
      },
    ],
    tryIt: [
      { label: "Lab, Probes tab: set N = 12 and compare the Fisher information with the first table", href: "/quantum-metrology-lab" },
      { label: "Guide: Run a metrology calculation in code", href: "/quantum-metrology-lab#run-a-metrology-calculation-in-code" },
    ],
    faq: [
      { q: "Has the lab been checked against an independent implementation?", a: "Yes. Qiskit circuits reproduce the Fisher information and the GHZ parity, Qiskit density matrices reproduce the dephased signal, SciPy’s matrix exponential reproduces the twisted spin states in the full space of six and eight qubits, and an independent optimisation reproduces the best squeezing at every N to six digits." },
      { q: "Why does the Monte Carlo table not match exactly?", a: "It is random. The independent check uses a different random generator and more trials, and both agree with the formula within the error expected from the number of trials." },
      { q: "Can I run the checks myself?", a: "Yes. The first script needs Node.js and the site’s code, the second needs Python with Qiskit, NumPy and SciPy. Both are printed in full above with their output." },
    ],
    related: ["run-a-metrology-calculation-in-code", "spin-squeezing", "what-the-sources-say-about-quantum-metrology"],
  },
  {
    slug: "what-the-sources-say-about-quantum-metrology",
    title: "What the sources say, and what this page adds",
    summary: "Nine opened sources, from Caves on squeezed light in 1981 to the 2019 squeezed-light upgrade of the LIGO detectors, each with what it reports and how it connects to the lab, and a clear line between what the papers state and what the lab computes.",
    minutes: 9,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "Each source below was opened for this page. For the papers, that means the paper itself or its arXiv version where it was available, and the publisher’s or a library’s record where it was not, and the summaries are written from what was read. Where only an abstract or a catalogue record could be opened, the entry in the sources list says so. No summary here relies on remembering a paper.",
          "The sources do two different jobs. Some state the limits and criteria that the lab implements, such as the 1/√N and 1/N limits, the squeezing parameter and the rule that squeezing below 1 means entanglement. Others report experiments, such as squeezed light in gravitational-wave detectors. The lab computes the first kind exactly for small systems. It does not reproduce the second kind, which depends on hardware.",
        ],
      },
      {
        h: "The limits",
        p: [
          "Giovannetti, Lloyd and Maccone, in Science in 2004, set out the distinction the whole lab rests on. With N independent probes, the error of a phase estimate falls as 1/√N, the shot-noise or standard quantum limit, and they stress that this limit is not fundamental but a consequence of using the probes independently. With entangled probes the error can fall as 1/N, which they call the Heisenberg limit. Their example of an entangled probe is the state |0…0⟩ + |1…1⟩ on N qubits, the GHZ state of the lab, which gives a √N improvement over N separate qubits. The Probes tab and the Fisher table show exactly this: F = N for separate qubits and F = N² for the GHZ state, so the best errors are 1/√N and 1/N.",
          "The same paper notes that injecting squeezed vacuum into the unused port of an interferometer improves the scaling to 1/N^(3/4), between the two limits. That is light, not spins, but it is the same kind of middle ground that spin squeezing occupies in the lab.",
          "Pezzè, Smerzi, Oberthaler, Schmied and Treutlein, in their 2018 review in Reviews of Modern Physics, state that in the absence of noise the ultimate limit is the Heisenberg limit 1/N, and that reaching it with many particles requires creating and protecting large amounts of entanglement. That sentence is the reason for the dephasing guide. The lab shows, with exact numbers, how quickly independent dephasing removes the advantage of one large GHZ state, and that splitting the qubits into smaller GHZ groups keeps part of it.",
        ],
      },
      {
        h: "Squeezing",
        p: [
          "Caves, in Physical Review D in 1981, analysed the quantum noise of the laser interferometers being planned for gravitational-wave detection. He showed that if the light entering the normally unused input port is a state whose two quadratures have unequal uncertainties, a squeezed state, the photon-counting error can be traded against the radiation-pressure error, and that such states can be made by nonlinear optics such as degenerate parametric amplification. This is the optical idea that spin squeezing carries over to atoms.",
          "Kitagawa and Ueda, in Physical Review A in 1993, defined squeezed spin states and introduced two ways of making them, one-axis twisting, which the lab simulates, and two-axis countertwisting, which they found gives the larger noise reduction. Wineland, Bollinger, Itano and Heinzen, in Physical Review A in 1994, studied correlated or squeezed spin states for spectroscopy and the projection noise that limits uncorrelated atoms. The Pezzè review gives the squeezing parameter in the form the lab uses, ξ² = N (ΔJ⊥)²/⟨J⟩², the variance perpendicular to the mean spin compared with the length of the mean spin, and the phase error ξ/√N that it allows.",
          "Sørensen, Duan, Cirac and Zoller, in Nature in 2001, proposed making spin-squeezed states in a Bose–Einstein condensate with an interaction of the form J_z², the one-axis twist. They show that ξ² < 1 implies that the atoms are entangled, since every separable state has ξ² ≥ 1. This is a sufficient condition: an entangled state can still have ξ² ≥ 1. For large N they give the best squeezing from this interaction as ξ² = ½(3/N)^(2/3). The lab’s exact values approach that formula from above, as the check guide shows, so the phase error ξ/√N falls as N^(−5/6), between the standard limit and the Heisenberg limit.",
        ],
      },
      {
        h: "Sensors in use",
        p: [
          "Degen, Reinhard and Cappellaro, in their 2017 review in Reviews of Modern Physics, define quantum sensing as the use of quantum systems, properties or phenomena to measure a physical quantity. They name older examples, SQUID magnetometers, atomic vapour magnetometers and atomic clocks, and describe the rapid growth of the field with spin qubits, trapped ions and flux qubits as the main platforms. Most of these sensors use quantum systems as references without entanglement, which is the first kind of quantum sensing in the guide on where it is used.",
          "Tse and colleagues, in Physical Review Letters in 2019, report the first use of squeezed vacuum to directly improve the gravitational-wave measurements of the Advanced LIGO detectors, during the third observing run, which was under way when they wrote. They report a sensitivity improvement of up to 3 dB above 50 Hz and an increase in the expected detection rate of 40 per cent for one detector and 50 per cent for the other. This is the clearest case of a measurement in routine use that beats the standard quantum limit, and it uses squeezed light, the optical relative of the lab’s spin squeezing.",
        ],
      },
      {
        h: "What this page adds",
        list: [
          "Exact numbers for small systems: the Fisher information of four kinds of probe up to 12 qubits, the parity signal and its error, and the squeezing of up to 500 spins, all checked against Qiskit and SciPy.",
          "A worked trade-off under independent dephasing, with the largest useful GHZ state and the best group size for 64 qubits. These numbers come from the closed formula that the check confirms on density matrices. They are not taken from a paper, and the noise model, independent Z flips during the probe time, is the simplest one.",
          "A Monte Carlo of repeated runs that shows the formula 1/(k V √M) holding at the best phase, and a plain account of the fringe ambiguity that a larger GHZ state brings.",
          "What the page does not do: model real hardware, correlated noise, imperfect state preparation or readout, or the experiments in the sources. For those, read the papers.",
        ],
        callout: "The limits, the squeezing parameter, the entanglement criterion and the large-N formula come from the sources. The exact tables and the dephasing trade-off are the lab’s own calculations, checked independently.",
      },
    ],
    tryIt: [
      { label: "Lab, Spin squeezing tab: compare the best ξ² at N = 400 with ½(3/N)^(2/3)", href: "/quantum-metrology-lab" },
      { label: "Guide: Spin squeezing", href: "/quantum-metrology-lab#spin-squeezing" },
    ],
    faq: [
      { q: "Which source should I read first?", a: "The Giovannetti, Lloyd and Maccone paper is short and sets out both limits. The Pezzè review is long and covers squeezing, entanglement and experiments with atoms in depth." },
      { q: "Do the sources say dephasing removes the Heisenberg scaling?", a: "The Pezzè review says reaching the Heisenberg limit needs large amounts of protected entanglement. The specific trade-off on this page, with its numbers, is the lab’s own calculation under a simple noise model." },
      { q: "Is the LIGO squeezing the same as the lab’s spin squeezing?", a: "It is the same idea applied to light: reduce the noise in one direction at the cost of another. The lab squeezes a collection of spins, not light." },
    ],
    related: ["spin-squeezing", "where-quantum-sensing-is-used", "check-the-metrology-lab"],
  },
];
