import type { Reference } from "@/lib/content/gatesGuide";

export const ION_REVIEWED = "20 December 2026";

export type ISection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "modes" | "gate" | "robust" | "speed";
};

export type IonGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ISection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "J. I. Cirac and P. Zoller, “Quantum computations with cold trapped ions,” Physical Review Letters 74, 4091 (1995)", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.74.4091", note: "Read the abstract, and this site’s research page on it. Cold ions in a linear trap, gates between any set of ions through their collective quantized motion, negligible decoherence and efficient readout." },
  { label: "A. Sørensen and K. Mølmer, “Quantum computation with ions in thermal motion,” Physical Review Letters 82, 1971 (1999), arXiv:quant-ph/9810039", url: "https://arxiv.org/abs/quant-ph/9810039", note: "Read the full text. The gate this lab simulates: opposite detunings make the dependence on the vibrational quantum number cancel, assuming η√(n+1) well below one, with Fock, coherent and thermal states treated." },
  { label: "D. Kielpinski, C. Monroe and D. J. Wineland, “Architecture for a large-scale ion-trap quantum computer,” Nature 417, 709 (2002)", url: "https://tf.boulder.nist.gov/general/pdf/1566.pdf", note: "Read the full text (NIST copy). Memory and interaction regions, transport by changing trap voltages, sympathetic cooling by a second species, and a single many-ion trap limited to tens of ions." },
  { label: "D. F. V. James, “Quantum dynamics of cold trapped ions, with application to quantum computation,” Applied Physics B 66, 181 (1998), arXiv:quant-ph/9702053", url: "https://arxiv.org/abs/quant-ph/9702053", note: "Read the sections on positions and modes. The length unit, the exact positions for two and three ions, the centre-of-mass and breathing modes with eigenvalues 1 and 3, and 29/5 for the third mode of three ions." },
  { label: "D. J. Wineland et al., “Experimental issues in coherent quantum-state manipulation of trapped atomic ions,” Journal of Research of NIST 103, 259 (1998)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4898965", note: "Read the sections on traps, motion and the Lamb-Dicke parameter, defined as η = k z₀, and the Lamb-Dicke criterion." },
  { label: "H. Häffner, C. F. Roos and R. Blatt, “Quantum computing with trapped ions,” Physics Reports 469, 155 (2008), arXiv:0809.4368", url: "https://arxiv.org/abs/0809.4368", note: "Read the sections on qubits, gates and readout. An optical-qubit level living more than a second, radio-frequency qubits usually below 10 GHz, gate times of 0.1 to 500 µs, readout in about a millisecond." },
  { label: "C. D. Bruzewicz, J. Chiaverini, R. McConnell and J. M. Sage, “Trapped-ion quantum computing: Progress and challenges,” Applied Physics Reviews 6, 021314 (2019), arXiv:1904.04178", url: "https://arxiv.org/abs/1904.04178", note: "Read the full text. Hyperfine, clock and optical qubits, two-qubit gates of 10 to 100 µs and as fast as 1.6 µs, megahertz motional modes, and anomalous heating of unknown source scaling strongly with distance." },
  { label: "M. Brownnutt, M. Kumph, P. Rabl and R. Blatt, “Ion-trap measurements of electric-field noise near surfaces,” Reviews of Modern Physics 87, 1419 (2015), arXiv:1409.6572", url: "https://arxiv.org/abs/1409.6572", note: "Read the abstract. Electric-field noise measured from 30 to 3000 µm from surfaces, with several mechanisms, many poorly understood." },
  { label: "R. Ozeri et al., “Errors in trapped-ion quantum gates due to spontaneous photon scattering,” Physical Review A 75, 042329 (2007), arXiv:quant-ph/0611048", url: "https://arxiv.org/abs/quant-ph/0611048", note: "Read the full text. Raman scattering falls as the inverse square of the detuning, total scattering levels off, and more laser power lowers the error at fixed gate speed." },
  { label: "T. Choi et al., “Optimal quantum control of multimode couplings between trapped ion qubits for scalable entanglement,” Physical Review Letters 112, 190502 (2014), arXiv:1401.1575", url: "https://arxiv.org/abs/1401.1575", note: "Read the abstract. Shaped pulses that control the coupling to several modes give fast, high-fidelity gates in a five-ion chain." },
  { label: "J. M. Pino et al., “Demonstration of the trapped-ion quantum CCD computer architecture,” Nature 592, 209 (2021), arXiv:2003.01293", url: "https://arxiv.org/abs/2003.01293", note: "Read the abstract. Several ion crystals on one surface trap with qubits moved between them, a teleported CNOT with mid-circuit measurement and a quantum volume of 64." },
];

const DEMO = `import numpy as np
from scipy.optimize import fsolve
from scipy.integrate import solve_ivp

# 1. Equilibrium positions and axial normal modes (units: l and nu)
def chain(N):
    def force(u):
        return [u[i] - sum(np.sign(u[i] - u[k]) / (u[i] - u[k])**2 for k in range(N) if k != i) for i in range(N)]
    u = fsolve(force, (np.arange(N) - (N - 1) / 2) * 2.0 / N**0.559, xtol=1e-13)
    A = np.zeros((N, N))
    for i in range(N):
        for k in range(N):
            if k != i:
                A[i, k] = -2 / abs(u[i] - u[k])**3
                A[i, i] += 2 / abs(u[i] - u[k])**3
        A[i, i] += 1
    return np.sort(u), np.sqrt(np.linalg.eigvalsh(A))

for N in (2, 3):
    u, w = chain(N)
    print(N, "positions", np.round(u, 5), "modes", np.round(w, 5))

# 2. Two ions, centre-of-mass mode only: Moelmer-Soerensen gate with a Fock-space solver
T, eta, eps = 20.0, 0.1, 0.0
delta = 2 * np.pi * (1 / T + eps)            # detuning of the lasers from the mode, per trap period
g1 = 0.5 * eta * np.sqrt(0.5)                # coupling per ion for Omega = 1: eta * b / 2, b = 1/sqrt(2)
theta_unit = 2 * g1 * g1 * (T / (2 * np.pi / T) - 0)   # sin(delta T) = 0 at closure
s = np.sqrt(np.pi / (4 * theta_unit))        # laser scale that gives pair phase pi/4
print("Omega / nu =", s / (2 * np.pi))

nmax = 30
a = np.diag(np.sqrt(np.arange(1, nmax)), 1)
def evolve(F, d, T):
    def rhs(t, y):
        return -1j * F * (a @ y * np.exp(-1j * d * t) + a.T @ y * np.exp(1j * d * t))
    y0 = np.zeros(nmax, complex); y0[0] = 1
    return solve_ivp(rhs, [0, T], y0, rtol=1e-10, atol=1e-12).y[:, -1]

def fidelity(d):
    spins = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
    psi = [evolve(s * g1 * (xi + xj), d, T) for xi, xj in spins]
    rho = np.array([[0.25 * np.vdot(psi[b], psi[a_]) for b in range(4)] for a_ in range(4)])
    tgt = np.array([0.5 * np.exp(1j * np.pi / 4 * xi * xj) for xi, xj in spins])
    return np.real(np.conj(tgt) @ rho @ tgt)

print("error, loop closed        ", 1 - fidelity(2 * np.pi / T))
print("error, detuning off 0.002 ", 1 - fidelity(2 * np.pi * (1 / T + 0.002)))`;

const DEMO_OUT = `2 positions [-0.62996  0.62996] modes [1.      1.73205]
3 positions [-1.07722 -0.       1.07722] modes [1.      1.73205 2.40832]
Omega / nu = 0.3535533905932737
error, loop closed         1.239597313684726e-11
error, detuning off 0.002  0.010642082791610608`;

const CHECK_LAB = `// Runs the trapped-ion lab's own engine outside the browser and prints every number the guides quote.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["ion", "linalg"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "(\\.\\/|@\\/lib\\/quantum\\/)([a-zA-Z]+)"/g, 'from "./$2.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const I = await import(process.cwd() + "/_chk/ion.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {}, e = (x) => x.toExponential(3), f = (x, k = 5) => x.toFixed(k);
const err = (p) => 1 - I.finalFidelity(p);

console.log("== Positions (units of l) and axial mode frequencies (units of nu)");
lab.chain = [];
for (let N = 2; N <= 10; N++) {
  const m = I.modes(N);
  const sp = m.pos.slice(1).map((x, i) => x - m.pos[i]);
  const gaps = m.freq.slice(1).map((x, i) => x - m.freq[i]);
  lab.chain.push({ N, pos: m.pos, freq: m.freq, vec: m.vec });
  console.log(\`N = \${N}: outer ion \${f(m.pos[N - 1])}, closest spacing \${f(Math.min(...sp), 4)}, widest \${f(Math.max(...sp), 4)}, modes \${m.freq.map((x) => f(x)).join(" ")}, gaps \${f(Math.min(...gaps), 3)} to \${f(Math.max(...gaps), 3)}\`);
}
console.log("== Two ions, eta = 0.1: gate time, Rabi frequency and error");
const p2 = (T, extra = {}) => ({ N: 2, i: 0, j: 1, T, eta: 0.1, nbar: 0, ...extra });
lab.gate = [5, 10, 14.142, 20, 40].map((T) => ({ T, rabi: I.rabiOverNu(p2(T)), rabiCom: I.rabiOverNu(p2(T, { use: [0] })), com: [0, 1, 5].map((n) => err(p2(T, { use: [0], nbar: n }))), both: [0, 1, 5].map((n) => err(p2(T, { nbar: n }))) }));
for (const r of lab.gate) console.log(\`T = \${r.T}: Omega/nu \${f(r.rabi, 4)} (centre-of-mass only \${f(r.rabiCom, 4)}, formula \${f(1 / (Math.SQRT2 * 0.1 * r.T), 4)}); error COM only \${r.com.map(e).join(" ")}; both modes n=0,1,5 \${r.both.map(e).join(" ")}\`);
console.log("== Thermal spectator error at T = 20, both modes, against (2n+1) times the n = 0 value");
lab.thermal = [0, 1, 2, 3, 5, 7, 10].map((n) => [n, err(p2(20, { nbar: n }))]);
for (const [n, v] of lab.thermal) console.log(\`n = \${n}: \${e(v)}, ratio to (2n+1) e0 = \${f(v / ((2 * n + 1) * lab.thermal[0][1]), 4)}\`);
console.log("== Detuning error, centre-of-mass only, T = 20, power calibrated at zero error");
lab.robust = [0.001, 0.002, 0.003, 0.005, 0.01].map((eps) => [eps, [0, 1, 3, 5].map((n) => err(p2(20, { use: [0], nbar: n, eps })))]);
for (const [eps, v] of lab.robust) console.log(\`eps = \${eps}: n = 0,1,3,5 \${v.map(e).join(" ")}; n=5 / n=0 \${f(v[3] / v[0], 2)}\`);
console.log("ratio eps 0.002/0.001:", f(lab.robust[1][1][0] / lab.robust[0][1][0], 3), " 0.003/0.001:", f(lab.robust[2][1][0] / lab.robust[0][1][0], 3));
lab.fid = [[1, 0.002], [3, 0.002]].map(([n, eps]) => [n, eps, I.finalFidelity(p2(20, { use: [0], nbar: n, eps }))]);
console.log("fidelity, n = 1 and 3 at eps = 0.002:", lab.fid.map((r) => r[2].toFixed(8)).join(" "));
console.log("== Central pair of N ions, all modes, n = 0: error (Omega/nu)");
const ctr = (N) => Math.floor(N / 2) - 1;
lab.speed = [2, 4, 6, 8, 10].map((N) => ({ N, cells: [5, 10, 20, 40].map((T) => { const q = { N, i: ctr(N), j: ctr(N) + 1, T, eta: 0.1, nbar: 0 }; return [err(q), I.rabiOverNu(q)]; }) }));
for (const r of lab.speed) console.log(\`N = \${r.N}: \` + r.cells.map(([a, b], k) => \`T=\${[5, 10, 20, 40][k]} \${e(a)} (\${f(b, 3)})\`).join("  "));
console.log("== Six ions, T = 40: pairs");
lab.six = [[2, 3], [1, 4], [0, 5], [0, 1]].map(([i, j]) => { const q = { N: 6, i, j, T: 40, eta: 0.1, nbar: 0 }; return [i, j, err(q), I.rabiOverNu(q)]; });
for (const [i, j, a, b] of lab.six) console.log(\`ions \${i + 1} and \${j + 1}: error \${e(a)}, Omega/nu \${f(b, 3)}\`);
console.log("== Spectator detuning in units of delta, two ions");
for (const T of [5, 20]) { const mu = 1 + 1 / T; console.log(\`T = \${T}: tone at \${f(mu, 3)} nu, breathing-mode detuning / delta = \${f((Math.sqrt(3) - mu) / (1 / T), 2)}\`); }
console.log("== Ytterbium-171 at 1 MHz (CODATA constants)");
const hbar = 1.054571817e-34, u = 1.66053906660e-27, k = 8.9875517923e9 * (1.602176634e-19) ** 2, m = 171 * u, nu = 2 * Math.PI * 1e6;
const l = Math.cbrt(k / (m * nu * nu)), x0 = Math.sqrt(hbar / (2 * m * nu)), keff = Math.SQRT2 * 2 * Math.PI / 355e-9;
lab.yb = { l, x0, eta: keff * x0 };
console.log(\`l = \${f(l * 1e6, 3)} um, two-ion spacing \${f(2 * I.modes(2).pos[1] * l * 1e6, 2)} um, ten-ion centre spacing \${f((I.modes(10).pos[5] - I.modes(10).pos[4]) * l * 1e6, 2)} um, x0 = \${f(x0 * 1e9, 2)} nm, eta = \${f(keff * x0, 3)}\`);
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json");`;

const CHECK_LAB_OUT = `== Positions (units of l) and axial mode frequencies (units of nu)
N = 2: outer ion 0.62996, closest spacing 1.2599, widest 1.2599, modes 1.00000 1.73205, gaps 0.732 to 0.732
N = 3: outer ion 1.07722, closest spacing 1.0772, widest 1.0772, modes 1.00000 1.73205 2.40832, gaps 0.676 to 0.732
N = 4: outer ion 1.43680, closest spacing 0.9088, widest 0.9824, modes 1.00000 1.73205 2.41038 3.05096, gaps 0.641 to 0.732
N = 5: outer ion 1.74290, closest spacing 0.8221, widest 0.9208, modes 1.00000 1.73205 2.41199 3.05486 3.67081, gaps 0.616 to 0.732
N = 6: outer ion 2.01227, closest spacing 0.7398, widest 0.8761, modes 1.00000 1.73205 2.41330 3.05809 3.67612 4.27384, gaps 0.598 to 0.732
N = 7: outer ion 2.25454, closest spacing 0.6869, widest 0.8416, modes 1.00000 1.73205 2.41439 3.06084 3.68070 4.28025 4.86373, gaps 0.583 to 0.732
N = 8: outer ion 2.47582, closest spacing 0.6360, widest 0.8138, modes 1.00000 1.73205 2.41532 3.06322 3.68470 4.28591 4.87101 5.44292, gaps 0.572 to 0.732
N = 9: outer ion 2.68026, closest spacing 0.5996, widest 0.7906, modes 1.00000 1.73205 2.41613 3.06532 3.68825 4.29096 4.87755 5.45092 6.01316, gaps 0.562 to 0.732
N = 10: outer ion 2.87083, closest spacing 0.5642, widest 0.7708, modes 1.00000 1.73205 2.41684 3.06718 3.69144 4.29551 4.88347 5.45819 6.02176 6.57575, gaps 0.554 to 0.732
== Two ions, eta = 0.1: gate time, Rabi frequency and error
T = 5: Omega/nu 1.2762 (centre-of-mass only 1.4142, formula 1.4142); error COM only 0.000e+0 0.000e+0 0.000e+0; both modes n=0,1,5 2.470e-2 6.974e-2 2.065e-1
T = 10: Omega/nu 0.6775 (centre-of-mass only 0.7071, formula 0.7071); error COM only 0.000e+0 0.000e+0 0.000e+0; both modes n=0,1,5 4.711e-3 1.397e-2 4.892e-2
T = 14.142: Omega/nu 0.4854 (centre-of-mass only 0.5000, formula 0.5000); error COM only 0.000e+0 0.000e+0 0.000e+0; both modes n=0,1,5 2.483e-3 7.402e-3 2.649e-2
T = 20: Omega/nu 0.3462 (centre-of-mass only 0.3536, formula 0.3536); error COM only 0.000e+0 0.000e+0 0.000e+0; both modes n=0,1,5 1.213e-3 3.627e-3 1.314e-2
T = 40: Omega/nu 0.1750 (centre-of-mass only 0.1768, formula 0.1768); error COM only 0.000e+0 0.000e+0 0.000e+0; both modes n=0,1,5 2.122e-4 6.361e-4 2.328e-3
== Thermal spectator error at T = 20, both modes, against (2n+1) times the n = 0 value
n = 0: 1.213e-3, ratio to (2n+1) e0 = 1.0000
n = 1: 3.627e-3, ratio to (2n+1) e0 = 0.9970
n = 2: 6.026e-3, ratio to (2n+1) e0 = 0.9940
n = 3: 8.412e-3, ratio to (2n+1) e0 = 0.9910
n = 5: 1.314e-2, ratio to (2n+1) e0 = 0.9850
n = 7: 1.781e-2, ratio to (2n+1) e0 = 0.9792
n = 10: 2.471e-2, ratio to (2n+1) e0 = 0.9705
== Detuning error, centre-of-mass only, T = 20, power calibrated at zero error
eps = 0.001: n = 0,1,3,5 2.816e-3 6.566e-3 1.396e-2 2.122e-2; n=5 / n=0 7.54
eps = 0.002: n = 0,1,3,5 1.064e-2 2.460e-2 5.108e-2 7.578e-2; n=5 / n=0 7.12
eps = 0.003: n = 0,1,3,5 2.249e-2 5.121e-2 1.026e-1 1.472e-1; n=5 / n=0 6.55
eps = 0.005: n = 0,1,3,5 5.428e-2 1.184e-1 2.174e-1 2.903e-1; n=5 / n=0 5.35
eps = 0.01: n = 0,1,3,5 1.440e-1 2.778e-1 4.241e-1 5.027e-1; n=5 / n=0 3.49
ratio eps 0.002/0.001: 3.779  0.003/0.001: 7.986
fidelity, n = 1 and 3 at eps = 0.002: 0.97539779 0.94892194
== Central pair of N ions, all modes, n = 0: error (Omega/nu)
N = 2: T=5 2.470e-2 (1.276)  T=10 4.711e-3 (0.678)  T=20 1.213e-3 (0.346)  T=40 2.122e-4 (0.175)
N = 4: T=5 7.296e-3 (1.964)  T=10 1.813e-3 (0.992)  T=20 3.316e-4 (0.498)  T=40 1.025e-4 (0.250)
N = 6: T=5 4.985e-3 (2.476)  T=10 1.034e-3 (1.231)  T=20 3.851e-4 (0.614)  T=40 9.568e-5 (0.307)
N = 8: T=5 3.756e-3 (2.902)  T=10 8.174e-4 (1.431)  T=20 3.330e-4 (0.711)  T=40 9.912e-5 (0.355)
N = 10: T=5 3.175e-3 (3.274)  T=10 6.419e-4 (1.606)  T=20 3.263e-4 (0.797)  T=40 7.584e-5 (0.397)
== Six ions, T = 40: pairs
ions 3 and 4: error 9.568e-5, Omega/nu 0.307
ions 2 and 5: error 1.891e-4, Omega/nu 0.304
ions 1 and 6: error 5.955e-4, Omega/nu 0.301
ions 1 and 2: error 4.106e-4, Omega/nu 0.309
== Spectator detuning in units of delta, two ions
T = 5: tone at 1.200 nu, breathing-mode detuning / delta = 2.66
T = 20: tone at 1.050 nu, breathing-mode detuning / delta = 13.64
== Ytterbium-171 at 1 MHz (CODATA constants)
l = 2.740 um, two-ion spacing 3.45 um, ten-ion centre spacing 1.55 um, x0 = 5.44 nm, eta = 0.136
wrote lab.json`;

const CHECK_PY = `# Independent check of the trapped-ion lab with NumPy, SciPy and Qiskit.
# It recomputes the chain with SciPy's root finder and NumPy's eigensolver, and the gate by
# integrating the Schrödinger equation of every mode in a truncated Fock space with SciPy,
# then compares with the lab's own numbers in lab.json.
import json, sys, math
import numpy as np
from scipy.optimize import fsolve
from scipy.integrate import solve_ivp, quad
from scipy import constants as C
from qiskit.quantum_info import Statevector, DensityMatrix, Operator, state_fidelity
from qiskit.circuit.library import RXXGate, CXGate
from qiskit.synthesis import TwoQubitWeylDecomposition

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
def ok(name, cond):
    print(f"{name}: {'OK' if cond else 'FAIL'}"); assert cond, name

print("== Chain: SciPy root finder and NumPy eigensolver")
def chain(N):
    def force(u):
        return [u[i] - sum(np.sign(u[i] - u[k]) / (u[i] - u[k]) ** 2 for k in range(N) if k != i) for i in range(N)]
    u = np.sort(fsolve(force, np.linspace(-1, 1, N) * N ** 0.5, xtol=1e-12))
    A = np.eye(N)
    for i in range(N):
        for k in range(N):
            if k != i:
                A[i, k] = -2 / abs(u[i] - u[k]) ** 3
                A[i, i] += 2 / abs(u[i] - u[k]) ** 3
    w, v = np.linalg.eigh(A)
    return u, np.sqrt(w), v, A
worst = 0.0
CH = {}
for c in lab["chain"]:
    N = c["N"]; u, w, v, A = chain(N); CH[N] = (u, w, v)
    worst = max(worst, np.max(np.abs(u - c["pos"])), np.max(np.abs(w - c["freq"])))
    vl = np.array(c["vec"])
    worst = max(worst, max(min(np.max(np.abs(vl[k] - v[:, k])), np.max(np.abs(vl[k] + v[:, k]))) for k in range(N)))
    ok(f"N = {N}: breathing mode is the positions, eigenvalue 3", np.allclose(A @ u, 3 * u, atol=1e-10))
print(f"largest difference in positions, frequencies and mode vectors: {worst:.1e}")
ok("chain agrees with the lab", worst < 1e-9)
ok("two ions at ±(1/2)^(2/3)", abs(CH[2][0][1] - 0.5 ** (2 / 3)) < 1e-12)
ok("three ions at ±(5/4)^(1/3), third mode sqrt(29/5)", abs(CH[3][0][2] - 1.25 ** (1 / 3)) < 1e-12 and abs(CH[3][1][2] - math.sqrt(29 / 5)) < 1e-12)
ok("centre-of-mass mode is 1 for N = 2..10", all(abs(CH[N][1][0] - 1) < 1e-10 for N in CH))
g10 = np.diff(CH[10][1]); print(f"ten ions: neighbouring modes {g10.min():.3f} to {g10.max():.3f} apart, centre spacing {CH[10][0][5]-CH[10][0][4]:.4f}")

print("== Gate: Fock-space integration of H = sum_k F_k (a e^{-i d_k t} + a^dag e^{i d_k t})")
SX = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
def couplings(N, i, j, T, eta, use=None):
    u, w, v = CH[N]
    ks = list(range(N)) if use is None else use
    mu = 1 + 1 / T
    return [(0.5 * eta / math.sqrt(w[k]) * v[i, k], 0.5 * eta / math.sqrt(w[k]) * v[j, k], 2 * math.pi * (mu - w[k])) for k in ks]
def scale(cp, T):
    # pair-phase coefficient of sigma_x sigma_x from the double time integral, then the scale giving pi/4
    th = 0.0
    for gi, gj, d in cp:
        inner = lambda t: quad(lambda s: math.sin(d * (t - s)), 0, t, limit=200)[0]
        th += 2 * gi * gj * quad(inner, 0, T, limit=400)[0]
    return math.sqrt(math.pi / (4 * abs(th))), th
def propagate(F, d, T, D, ncol):
    # columns = initial Fock states 0..ncol-1, evolved in a D-level space
    sq = np.sqrt(np.arange(D))
    def rhs(t, y):
        U = y.reshape(D, ncol)
        aU = np.zeros_like(U); aU[:-1] = sq[1:, None] * U[1:]
        adU = np.zeros_like(U); adU[1:] = sq[1:, None] * U[:-1]
        return (-1j * F * (aU * np.exp(-1j * d * t) + adU * np.exp(1j * d * t))).ravel()
    y0 = np.eye(D, ncol, dtype=complex).ravel()
    return solve_ivp(rhs, [0, T], y0, method="DOP853", rtol=1e-11, atol=1e-13).y[:, -1].reshape(D, ncol)
def fidelities(N, i, j, T, eta, nbars, eps=0.0, use=None, D=None, ncol=None):
    cp = couplings(N, i, j, T, eta, use)
    s, th = scale(cp, T)
    nmax = max(nbars)
    ncol = ncol or (1 if nmax == 0 else int(30 + 28 * nmax))
    D = D or ncol + 25
    prods = {n: np.ones((4, 4), complex) for n in nbars}
    for gi, gj, d in cp:
        Us = [propagate(s * (gi * xi + gj * xj), d + 2 * math.pi * eps, T, D, ncol) for xi, xj in SX]
        for n in nbars:
            p = np.eye(1, ncol)[0] if n == 0 else (n / (n + 1)) ** np.arange(ncol) / (n + 1)
            for a in range(4):
                for b in range(4):
                    prods[n][a, b] *= np.sum(p * np.sum(np.conj(Us[b]) * Us[a], axis=0))
    # spin state in the x basis -> z basis with Qiskit; target exp(+i theta XX)|00> with theta = sign * pi/4
    xs = [np.array([1, 1]) / math.sqrt(2), np.array([1, -1]) / math.sqrt(2)]
    kets = [np.kron(xs[0 if xi == 1 else 1], xs[0 if xj == 1 else 1]) for xi, xj in SX]
    tgt = Statevector.from_label("00").evolve(RXXGate(-2 * math.copysign(math.pi / 4, th)))
    out = {}
    for n in nbars:
        rho = 0.25 * prods[n]
        R = sum(rho[a, b] * np.outer(kets[a], kets[b].conj()) for a in range(4) for b in range(4))
        out[n] = state_fidelity(DensityMatrix(R), tgt, validate=False)
    return out, s / (2 * math.pi)

worst = 0.0
def cmp(name, lab_err, sim_fid, tol):
    global worst
    d = abs((1 - sim_fid) - lab_err); worst = max(worst, d)
    print(f"{name}: lab {lab_err:.6e}, Fock space {1 - sim_fid:.6e}, difference {d:.1e}")
    assert d < tol, name

print("-- two ions, eta = 0.1, both modes and centre-of-mass only")
for r in lab["gate"]:
    T = r["T"]
    fb, rb = fidelities(2, 0, 1, T, 0.1, [0, 1, 5])
    fc, rc = fidelities(2, 0, 1, T, 0.1, [0, 1, 5], use=[0])
    ok(f"T = {T}: Rabi frequency {rb:.4f} (lab {r['rabi']:.4f}), centre-of-mass only {rc:.4f} = 1/(sqrt2 eta T)", abs(rb - r["rabi"]) < 1e-8 and abs(rc - r["rabiCom"]) < 1e-8 and abs(rc - 1 / (math.sqrt(2) * 0.1 * T)) < 1e-8)
    for k, n in enumerate([0, 1, 5]):
        cmp(f"T = {T}, n = {n}, both modes", r["both"][k], fb[n], 1e-8)
        cmp(f"T = {T}, n = {n}, centre-of-mass only", r["com"][k], fc[n], 1e-8)
print("-- thermal spectator error at T = 20")
ft, _ = fidelities(2, 0, 1, 20, 0.1, [n for n, _ in lab["thermal"]])
for n, v in lab["thermal"]:
    cmp(f"n = {n}", v, ft[n], 1e-8)
r10 = (1 - ft[10]) / (21 * (1 - ft[0]))
ok(f"error at n = 10 is {r10:.4f} of (2n+1) times the n = 0 error, within 3 percent", abs(1 - r10) < 0.03)
print("-- laser frequency error, centre-of-mass only, T = 20")
for eps, v in lab["robust"]:
    fe, _ = fidelities(2, 0, 1, 20, 0.1, [0, 1, 3, 5], eps=eps, use=[0])
    for k, n in enumerate([0, 1, 3, 5]):
        cmp(f"eps = {eps}, n = {n}", v[k], fe[n], 1e-8)
for n, eps, F in lab["fid"]:
    fe, _ = fidelities(2, 0, 1, 20, 0.1, [n], eps=eps, use=[0])
    print(f"fidelity at n = {n}, eps = {eps}: Fock space {fe[n]:.8f}, lab {F:.8f}")
    assert abs(fe[n] - F) < 1e-8
print("-- central pair of longer chains, all modes, vacuum")
for r in lab["speed"]:
    N = r["N"]
    for (e, rabi), T in zip(r["cells"], [5, 10, 20, 40]):
        if rabi > 3:
            print(f"N = {N}, T = {T}: skipped, Omega/nu = {rabi:.1f} is far outside the model"); continue
        f, rr = fidelities(N, N // 2 - 1, N // 2, T, 0.1, [0], D=40)
        assert abs(rr - rabi) < 1e-8, (N, T, rr, rabi)
        cmp(f"N = {N}, T = {T} (Omega/nu {rr:.3f})", e, f[0], 1e-8)
print("-- six ions, T = 40, four pairs")
for i, j, e, rabi in lab["six"]:
    f, rr = fidelities(6, i, j, 40, 0.1, [0], D=40)
    assert abs(rr - rabi) < 1e-8
    cmp(f"ions {i+1} and {j+1} (Omega/nu {rr:.3f})", e, f[0], 1e-8)
print(f"largest difference in gate error: {worst:.1e}")

print("== Qiskit: the ideal gate")
cx = TwoQubitWeylDecomposition(Operator(CXGate()).data); rxx = TwoQubitWeylDecomposition(Operator(RXXGate(math.pi / 2)).data)
ok(f"exp(-i pi/4 XX) has the Weyl coordinates of CNOT ({rxx.a:.4f}, {rxx.b:.4f}, {rxx.c:.4f})", np.allclose([cx.a, cx.b, cx.c], [rxx.a, rxx.b, rxx.c], atol=1e-12))
bell = Statevector.from_label("00").evolve(RXXGate(math.pi / 2))
ok("exp(-i pi/4 XX)|00> = (|00> - i|11>)/sqrt2", np.allclose(bell.data, np.array([1, 0, 0, -1j]) / math.sqrt(2)))

print("== Ytterbium-171 at 1 MHz with SciPy's CODATA constants")
m = 171 * C.atomic_mass; nu = 2 * math.pi * 1e6
l = (C.e ** 2 / (4 * math.pi * C.epsilon_0 * m * nu ** 2)) ** (1 / 3)
x0 = math.sqrt(C.hbar / (2 * m * nu)); eta = math.sqrt(2) * 2 * math.pi / 355e-9 * x0
print(f"l = {l*1e6:.3f} um, x0 = {x0*1e9:.2f} nm, eta = {eta:.3f}")
ok("same as the lab's arithmetic", abs(l - lab["yb"]["l"]) / l < 1e-6 and abs(eta - lab["yb"]["eta"]) < 1e-6)
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== Chain: SciPy root finder and NumPy eigensolver
N = 2: breathing mode is the positions, eigenvalue 3: OK
N = 3: breathing mode is the positions, eigenvalue 3: OK
N = 4: breathing mode is the positions, eigenvalue 3: OK
N = 5: breathing mode is the positions, eigenvalue 3: OK
N = 6: breathing mode is the positions, eigenvalue 3: OK
N = 7: breathing mode is the positions, eigenvalue 3: OK
N = 8: breathing mode is the positions, eigenvalue 3: OK
N = 9: breathing mode is the positions, eigenvalue 3: OK
N = 10: breathing mode is the positions, eigenvalue 3: OK
largest difference in positions, frequencies and mode vectors: 9.2e-13
chain agrees with the lab: OK
two ions at ±(1/2)^(2/3): OK
three ions at ±(5/4)^(1/3), third mode sqrt(29/5): OK
centre-of-mass mode is 1 for N = 2..10: OK
ten ions: neighbouring modes 0.554 to 0.732 apart, centre spacing 0.5642
== Gate: Fock-space integration of H = sum_k F_k (a e^{-i d_k t} + a^dag e^{i d_k t})
-- two ions, eta = 0.1, both modes and centre-of-mass only
T = 5: Rabi frequency 1.2762 (lab 1.2762), centre-of-mass only 1.4142 = 1/(sqrt2 eta T): OK
T = 5, n = 0, both modes: lab 2.469659e-02, Fock space 2.469659e-02, difference 1.4e-14
T = 5, n = 0, centre-of-mass only: lab 0.000000e+00, Fock space 1.110223e-16, difference 1.1e-16
T = 5, n = 1, both modes: lab 6.973929e-02, Fock space 6.973929e-02, difference 3.9e-14
T = 5, n = 1, centre-of-mass only: lab 0.000000e+00, Fock space 6.661338e-16, difference 6.7e-16
T = 5, n = 5, both modes: lab 2.065079e-01, Fock space 2.065079e-01, difference 5.1e-14
T = 5, n = 5, centre-of-mass only: lab 0.000000e+00, Fock space 3.663736e-14, difference 3.7e-14
T = 10: Rabi frequency 0.6775 (lab 0.6775), centre-of-mass only 0.7071 = 1/(sqrt2 eta T): OK
T = 10, n = 0, both modes: lab 4.710913e-03, Fock space 4.710913e-03, difference 5.3e-15
T = 10, n = 0, centre-of-mass only: lab 0.000000e+00, Fock space 0.000000e+00, difference 0.0e+00
T = 10, n = 1, both modes: lab 1.396788e-02, Fock space 1.396788e-02, difference 1.5e-14
T = 10, n = 1, centre-of-mass only: lab 0.000000e+00, Fock space 4.440892e-16, difference 4.4e-16
T = 10, n = 5, both modes: lab 4.892168e-02, Fock space 4.892168e-02, difference 9.4e-14
T = 10, n = 5, centre-of-mass only: lab 0.000000e+00, Fock space 3.641532e-14, difference 3.6e-14
T = 14.142: Rabi frequency 0.4854 (lab 0.4854), centre-of-mass only 0.5000 = 1/(sqrt2 eta T): OK
T = 14.142, n = 0, both modes: lab 2.482807e-03, Fock space 2.482807e-03, difference 4.0e-15
T = 14.142, n = 0, centre-of-mass only: lab 0.000000e+00, Fock space 2.220446e-16, difference 2.2e-16
T = 14.142, n = 1, both modes: lab 7.402421e-03, Fock space 7.402421e-03, difference 9.7e-15
T = 14.142, n = 1, centre-of-mass only: lab 0.000000e+00, Fock space 4.440892e-16, difference 4.4e-16
T = 14.142, n = 5, both modes: lab 2.648614e-02, Fock space 2.648614e-02, difference 8.6e-14
T = 14.142, n = 5, centre-of-mass only: lab 0.000000e+00, Fock space 3.652634e-14, difference 3.7e-14
T = 20: Rabi frequency 0.3462 (lab 0.3462), centre-of-mass only 0.3536 = 1/(sqrt2 eta T): OK
T = 20, n = 0, both modes: lab 1.212595e-03, Fock space 1.212595e-03, difference 1.1e-16
T = 20, n = 0, centre-of-mass only: lab 0.000000e+00, Fock space 0.000000e+00, difference 0.0e+00
T = 20, n = 1, both modes: lab 3.626784e-03, Fock space 3.626784e-03, difference 5.1e-15
T = 20, n = 1, centre-of-mass only: lab 0.000000e+00, Fock space 4.440892e-16, difference 4.4e-16
T = 20, n = 5, both modes: lab 1.313906e-02, Fock space 1.313906e-02, difference 4.1e-14
T = 20, n = 5, centre-of-mass only: lab 0.000000e+00, Fock space 3.641532e-14, difference 3.6e-14
T = 40: Rabi frequency 0.1750 (lab 0.1750), centre-of-mass only 0.1768 = 1/(sqrt2 eta T): OK
T = 40, n = 0, both modes: lab 2.121596e-04, Fock space 2.121596e-04, difference 4.0e-15
T = 40, n = 0, centre-of-mass only: lab 0.000000e+00, Fock space 2.220446e-16, difference 2.2e-16
T = 40, n = 1, both modes: lab 6.361414e-04, Fock space 6.361414e-04, difference 7.8e-15
T = 40, n = 1, centre-of-mass only: lab 0.000000e+00, Fock space 4.440892e-16, difference 4.4e-16
T = 40, n = 5, both modes: lab 2.327581e-03, Fock space 2.327581e-03, difference 1.0e-13
T = 40, n = 5, centre-of-mass only: lab 0.000000e+00, Fock space 3.663736e-14, difference 3.7e-14
-- thermal spectator error at T = 20
n = 0: lab 1.212595e-03, Fock space 1.212595e-03, difference 1.6e-15
n = 1: lab 3.626784e-03, Fock space 3.626784e-03, difference 6.9e-15
n = 2: lab 6.026405e-03, Fock space 6.026405e-03, difference 1.1e-14
n = 3: lab 8.411579e-03, Fock space 8.411579e-03, difference 1.5e-14
n = 5: lab 1.313906e-02, Fock space 1.313906e-02, difference 2.3e-14
n = 7: lab 1.781015e-02, Fock space 1.781015e-02, difference 3.0e-14
n = 10: lab 2.471308e-02, Fock space 2.471308e-02, difference 2.2e-13
error at n = 10 is 0.9705 of (2n+1) times the n = 0 error, within 3 percent: OK
-- laser frequency error, centre-of-mass only, T = 20
eps = 0.001, n = 0: lab 2.815961e-03, Fock space 2.815961e-03, difference 2.2e-16
eps = 0.001, n = 1: lab 6.566359e-03, Fock space 6.566359e-03, difference 3.3e-16
eps = 0.001, n = 3: lab 1.396200e-02, Fock space 1.396200e-02, difference 4.4e-16
eps = 0.001, n = 5: lab 2.122038e-02, Fock space 2.122038e-02, difference 2.0e-14
eps = 0.002, n = 0: lab 1.064208e-02, Fock space 1.064208e-02, difference 1.1e-16
eps = 0.002, n = 1: lab 2.460221e-02, Fock space 2.460221e-02, difference 4.4e-16
eps = 0.002, n = 3: lab 5.107806e-02, Fock space 5.107806e-02, difference 8.9e-16
eps = 0.002, n = 5: lab 7.577722e-02, Fock space 7.577722e-02, difference 9.4e-15
eps = 0.003, n = 0: lab 2.248919e-02, Fock space 2.248919e-02, difference 0.0e+00
eps = 0.003, n = 1: lab 5.121108e-02, Fock space 5.121108e-02, difference 2.2e-16
eps = 0.003, n = 3: lab 1.026183e-01, Fock space 1.026183e-01, difference 7.8e-16
eps = 0.003, n = 5: lab 1.472294e-01, Fock space 1.472294e-01, difference 8.1e-15
eps = 0.005, n = 0: lab 5.428013e-02, Fock space 5.428013e-02, difference 1.1e-16
eps = 0.005, n = 1: lab 1.183857e-01, Fock space 1.183857e-01, difference 4.4e-16
eps = 0.005, n = 3: lab 2.174342e-01, Fock space 2.174342e-01, difference 3.3e-16
eps = 0.005, n = 5: lab 2.902812e-01, Fock space 2.902812e-01, difference 1.8e-14
eps = 0.01, n = 0: lab 1.439664e-01, Fock space 1.439664e-01, difference 4.4e-16
eps = 0.01, n = 1: lab 2.778055e-01, Fock space 2.778055e-01, difference 4.4e-16
eps = 0.01, n = 3: lab 4.241198e-01, Fock space 4.241198e-01, difference 4.4e-16
eps = 0.01, n = 5: lab 5.027323e-01, Fock space 5.027323e-01, difference 1.7e-14
fidelity at n = 1, eps = 0.002: Fock space 0.97539779, lab 0.97539779
fidelity at n = 3, eps = 0.002: Fock space 0.94892194, lab 0.94892194
-- central pair of longer chains, all modes, vacuum
N = 2, T = 5 (Omega/nu 1.276): lab 2.469659e-02, Fock space 2.469659e-02, difference 4.8e-14
N = 2, T = 10 (Omega/nu 0.678): lab 4.710913e-03, Fock space 4.710913e-03, difference 9.1e-14
N = 2, T = 20 (Omega/nu 0.346): lab 1.212595e-03, Fock space 1.212595e-03, difference 1.0e-13
N = 2, T = 40 (Omega/nu 0.175): lab 2.121596e-04, Fock space 2.121596e-04, difference 2.3e-13
N = 4, T = 5 (Omega/nu 1.964): lab 7.296056e-03, Fock space 7.296056e-03, difference 1.5e-13
N = 4, T = 10 (Omega/nu 0.992): lab 1.813110e-03, Fock space 1.813110e-03, difference 2.4e-13
N = 4, T = 20 (Omega/nu 0.498): lab 3.316020e-04, Fock space 3.316020e-04, difference 6.1e-13
N = 4, T = 40 (Omega/nu 0.250): lab 1.025266e-04, Fock space 1.025266e-04, difference 9.1e-13
N = 6, T = 5 (Omega/nu 2.476): lab 4.984773e-03, Fock space 4.984773e-03, difference 2.9e-13
N = 6, T = 10 (Omega/nu 1.231): lab 1.033966e-03, Fock space 1.033966e-03, difference 6.9e-13
N = 6, T = 20 (Omega/nu 0.614): lab 3.851100e-04, Fock space 3.851100e-04, difference 1.2e-12
N = 6, T = 40 (Omega/nu 0.307): lab 9.568349e-05, Fock space 9.568349e-05, difference 1.3e-12
N = 8, T = 5 (Omega/nu 2.902): lab 3.755901e-03, Fock space 3.755901e-03, difference 5.7e-13
N = 8, T = 10 (Omega/nu 1.431): lab 8.174436e-04, Fock space 8.174436e-04, difference 1.2e-12
N = 8, T = 20 (Omega/nu 0.711): lab 3.330373e-04, Fock space 3.330373e-04, difference 1.5e-12
N = 8, T = 40 (Omega/nu 0.355): lab 9.911851e-05, Fock space 9.911852e-05, difference 1.6e-12
N = 10, T = 5: skipped, Omega/nu = 3.3 is far outside the model
N = 10, T = 10 (Omega/nu 1.606): lab 6.418840e-04, Fock space 6.418840e-04, difference 1.6e-12
N = 10, T = 20 (Omega/nu 0.797): lab 3.263152e-04, Fock space 3.263152e-04, difference 1.8e-12
N = 10, T = 40 (Omega/nu 0.397): lab 7.583591e-05, Fock space 7.583592e-05, difference 1.8e-12
-- six ions, T = 40, four pairs
ions 3 and 4 (Omega/nu 0.307): lab 9.568349e-05, Fock space 9.568349e-05, difference 1.3e-12
ions 2 and 5 (Omega/nu 0.304): lab 1.891342e-04, Fock space 1.891342e-04, difference 1.2e-12
ions 1 and 6 (Omega/nu 0.301): lab 5.955235e-04, Fock space 5.955235e-04, difference 9.4e-13
ions 1 and 2 (Omega/nu 0.309): lab 4.105816e-04, Fock space 4.105816e-04, difference 1.7e-12
largest difference in gate error: 1.8e-12
== Qiskit: the ideal gate
exp(-i pi/4 XX) has the Weyl coordinates of CNOT (0.7854, 0.0000, 0.0000): OK
exp(-i pi/4 XX)|00> = (|00> - i|11>)/sqrt2: OK
== Ytterbium-171 at 1 MHz with SciPy's CODATA constants
l = 2.740 um, x0 = 5.44 nm, eta = 0.136
same as the lab's arithmetic: OK
ALL CHECKS PASSED`;

export const guides: IonGuide[] = [
  {
    slug: "what-a-trapped-ion-qubit-is",
    title: "What a trapped-ion qubit is",
    summary: "An individual charged atom held in an electric trap, with two internal states as the qubit, controlled and read out with lasers.",
    minutes: 9,
    sections: [
      {
        h: "An atom as the qubit",
        p: [
          "A trapped-ion qubit is a single atom that has lost one electron, which makes it charged, and is held in place in vacuum by electric fields. Two of its internal energy levels are chosen as the qubit states 0 and 1. Because every ion of one isotope is identical, there is no fabrication spread between qubits: the levels are fixed by atomic physics, not by how a device was made. That is the main attraction. The price is that the ions must be isolated in ultra-high vacuum, cooled with lasers, and controlled by laser beams or microwaves that have to be aimed, timed and stabilised.",
          "Species named in the reviews in the sources include ytterbium, calcium, beryllium, magnesium and strontium ions. The choice depends on which transitions are available to lasers that are practical to build, and on whether the isotope has a hyperfine structure. I name them as examples and do not claim a ranking.",
        ],
      },
      {
        h: "Holding the ion: the Paul trap",
        p: [
          "A static electric field cannot trap a charge in all three directions at once. A Paul trap solves this with an oscillating radio-frequency field that, on average, makes a restoring force toward the trap centre. The ion then moves in a nearly harmonic potential. Along the trap axis it oscillates at a frequency that is set by the electrode voltages, typically in the megahertz range, according to the review of Bruzewicz and colleagues. This oscillation is the motion that carries entanglement between ions, and its frequency ν sets the unit of time in the lab: one trap period is 1/ν, which is one microsecond when ν/2π is 1 MHz.",
        ],
      },
      {
        h: "Two kinds of qubit level",
        list: [
          "Hyperfine qubit: two sublevels of the ground state, separated by a frequency of order a gigahertz, usually below 10 GHz according to Häffner, Roos and Blatt. Bruzewicz and colleagues call them some of the most long-lived states available, because the upper one practically cannot decay by emitting light. Gates use two laser beams (a Raman transition) or microwaves.",
          "Optical qubit: a ground state and a long-lived excited state, separated by an optical frequency. Bruzewicz and colleagues give the upper-state lifetime as about one to tens of seconds, and for calcium Häffner, Roos and Blatt give more than one second. That is long compared with gate times but sets a limit that a hyperfine qubit does not have. Gates use a single narrow laser.",
        ],
        callout: "The lab does not depend on which type is used. It models the motion-mediated two-qubit interaction, which works the same way in both.",
      },
      {
        h: "Preparing, controlling and reading the qubit",
        p: [
          "The procedure has the same four steps for most ion qubits. First the ion is cooled, first by Doppler cooling with a laser tuned slightly below a strong transition, and then, for gates that depend on motion, to near the motional ground state by sideband cooling. Then the qubit is set to a known state by optical pumping, a laser cycle that ends in one level and stays there. Gates are applied as timed laser or microwave pulses. Finally the state is read out by shining a laser on a transition that scatters many photons if the ion is in state 1 and none if it is in state 0, and counting the photons that a camera or detector sees. These are the standard steps that the review of Häffner, Roos and Blatt describes: optical pumping reaches the chosen level with a fidelity above 0.999, and fluorescence readout takes about a millisecond with a fidelity above 0.99. They are not the figures of a particular machine.",
        ],
      },
      {
        h: "The Lamb-Dicke parameter: how light talks to motion",
        p: [
          "Light carries momentum, and when an ion absorbs it the ion recoils. The ratio of the ion's ground-state motional spread to the light's wavelength is the Lamb-Dicke parameter η. In formula form, η = k x₀ where k is the effective wavevector of the light and x₀ = √(ħ/2mν) is the width of the motional ground state. As this page's own arithmetic, for an ion of mass 171 atomic units, a 1 MHz trap and a Raman beam pair with effective wavevector √2 × 2π/355 nm, x₀ is 5.4 nm and η is 0.136. The lab's default of 0.1 is the same order of magnitude, and Häffner, Roos and Blatt mention values of about 0.1 and, in some experiments, 0.3. The assumed numbers are mine and are examples, not a description of a specific apparatus.",
          "When η is small, light mostly changes the internal state, and motion is changed only weakly: this is the Lamb-Dicke regime. Wineland and colleagues, in the sources, stress that the condition is that the ion's motion stays a small fraction of the wavelength, which is stricter than η < 1. The two-qubit gate is built from that weak coupling, summed over many photons, and the lab's model is the first-order version of it.",
        ],
        formula: ["η = k x₀,   x₀ = √(ħ / 2 m ν)"],
      },
      {
        h: "What this lab does and does not model",
        list: [
          "It models the axial normal modes of an ion chain and a laser-driven entangling gate between two chosen ions.",
          "It does not model laser cooling, optical pumping, readout, single-qubit gates, the radio-frequency trap dynamics or the radial motion.",
          "It does not describe a specific company's machine. For those, see the hardware pages.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Thinking the ion's identity makes errors vanish. Identical qubits have no fabrication spread, but control errors are still there.",
          "Confusing the trap frequency ν with the qubit frequency. A hyperfine qubit near 10 GHz is about ten thousand times a 1 MHz trap frequency, and an optical qubit is hundreds of millions of times.",
          "Assuming the Lamb-Dicke condition holds at any temperature. It requires η√(2n̄+1) to be small. Sørensen and Mølmer write it as η√(n+1) well below one, which, they note, can still allow n well above one.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ion chain tab", href: "/trapped-ion-lab" },
      { label: "Dictionary: trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
      { label: "Hardware: Quantinuum H2", href: "/hardware/quantinuum-h2" },
    ],
    faq: [
      { q: "Why is the ion charged?", a: "Because electric fields can hold a charged particle. A neutral atom needs optical or magnetic traps, which the neutral-atom lab on this site covers." },
      { q: "What is the trap frequency?", a: "The frequency at which a single ion oscillates along the trap axis. It sets the time unit of the lab." },
      { q: "Why are all ions of one species the same?", a: "Their internal levels are determined by atomic physics, so qubits have the same frequency, apart from small shifts from fields at the ion's location." },
      { q: "Does the lab need an ion species?", a: "No. Only the mass enters, through the Lamb-Dicke parameter, which the lab takes as an input." },
      { q: "What is optical pumping?", a: "A laser cycle that moves population into one chosen level and leaves it there, used to initialise the qubit." },
    ],
    related: ["ion-crystals-and-normal-modes", "the-molmer-sorensen-gate", "error-sources-in-trapped-ion-systems"],
  },
  {
    slug: "ion-crystals-and-normal-modes",
    title: "Ion crystals and normal modes",
    summary: "Where the ions sit and how a line of them vibrates, with the exact frequencies that appear in the lab.",
    minutes: 10,
    sections: [
      {
        h: "Balancing two forces",
        p: [
          "Put N ions in a trap that is much tighter in two directions than along the axis. They line up along the axis. Each ion feels the trap's restoring force, which pulls it toward the centre in proportion to its distance, and the Coulomb repulsion of every other ion. At equilibrium the two balance on every ion. In units of the length scale l = (e²/4πε₀mν²)^(1/3), the equilibrium condition for ion i is u_i = Σ_{k≠i} sign(u_i − u_k)/(u_i − u_k)². There is no closed-form solution for general N, so the lab solves it by Newton's method.",
          "For two ions the answer is exact: they sit at ±(1/2)^(2/3) = ±0.62996 in these units. For three, the outer ions are at ±1.07722 and the middle ion at zero. For ten, the outer ions are at ±2.87083 and the centre pair is only 0.5642 apart, much closer than the outer pairs: a trapped chain is not evenly spaced. The spacing shrinks toward the middle because the trap's pull compresses the chain there, and the table below lists the closest spacing for several N. These positions match those from SciPy's root finder for every N from 2 to 10 to about 10⁻¹², and the values for two and three ions are the exact ones that James gives, ±(1/2)^(2/3) and ±(5/4)^(1/3).",
        ],
      },
      {
        h: "Small motions: the mode matrix",
        p: [
          "Displacing the ions slightly from equilibrium gives a restoring force that is a linear function of the displacements. Writing the force matrix, its diagonal elements are 1 + 2 Σ_{k≠i} 1/|u_i − u_k|³ and its off-diagonal elements are −2/|u_i − u_j|³. The eigenvectors of this symmetric matrix are the normal modes: patterns in which all the ions oscillate at one common frequency. The square roots of the eigenvalues are the mode frequencies, in units of ν.",
        ],
        formula: [
          "A_ii = 1 + 2 Σ_{k≠i} |u_i − u_k|⁻³,   A_ij = −2 |u_i − u_j|⁻³",
          "ω_m = √(eigenvalue_m of A),   modes b_m = eigenvectors",
        ],
      },
      {
        h: "The two modes that never change",
        p: [
          "The lowest mode is always the centre-of-mass mode, in which all ions move together as a rigid line. The Coulomb force between ions is internal and does nothing to a rigid shift, so only the trap acts, and the mode frequency is exactly ν for every N. The second mode is the breathing mode, in which the ions move out in proportion to their distance from the centre, and its frequency is exactly √3 ν for every N. James, in the sources, gives both, and shows that the breathing-mode vector is exactly the list of equilibrium positions. Both facts are visible in the table. Above these, the frequencies depend on N: for three ions the third mode is √(29/5) = 2.40832, the eigenvalue 29/5 that James gives, which the lab reproduces. For ten ions the highest mode is at 6.57575.",
        ],
        table: "modes",
      },
      {
        h: "Why this matters for gates",
        p: [
          "Two ions are entangled through a normal mode that both of them take part in. A pair of ions in the middle of the chain is coupled to the centre-of-mass mode with strength proportional to 1/√N, because the mode vector has N equal components. As the chain grows, that coupling drops, so the laser power must grow to get the same entangling phase in the same time. Modes also crowd. The distance of the centre-of-mass mode to the breathing mode is 0.73 ν for any N, and the gap between higher modes is typically smaller than that: for ten ions neighbouring mode frequencies are between 0.55 and 0.73 ν apart. A laser tuned near one mode excites the others slightly, and the next guides measure the consequence. For a laser tuned near the centre-of-mass mode, the closest other mode is always the breathing mode, 0.73 ν away, whatever the length of the chain.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "For ytterbium-171 at ν/2π = 1 MHz, the length unit works out to l = 2.74 µm as this page's own arithmetic from the formula above with a mass of 171 atomic units. Two ions then sit 2 × 0.62996 × 2.74 = 3.45 µm apart. Ten ions have a centre spacing of 0.5642 × 2.74 = 1.55 µm. A laser beam focused to address one ion therefore has to be narrower than about 1.5 µm in a ten-ion chain at this trap frequency, and crosstalk to the neighbours becomes a concern. That is one reason that single-addressing gets harder with longer chains, a point I make as general reasoning and not as a measurement.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Assuming the ions are evenly spaced. They are not, in a harmonic trap.",
          "Forgetting that the lab covers axial modes only. Each ion also moves in the two radial directions, which give 2N more modes that the lab leaves out.",
          "Treating the mode frequencies as fixed. They drift with trap voltage, and the gate guides show how a small drift becomes error.",
          "Using the lab's N = 1 case, which has no entangling partner.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ion chain, pick a mode", href: "/trapped-ion-lab" },
      { label: "Guide: The Mølmer-Sørensen gate", href: "/trapped-ion-lab#the-molmer-sorensen-gate" },
      { label: "Research: Cirac and Zoller, 1995", href: "/research/cirac-zoller-trapped-ions-1995" },
    ],
    faq: [
      { q: "Why is the centre-of-mass frequency always the trap frequency?", a: "Because the ions move rigidly, the Coulomb forces between them cancel, and only the trap's pull remains." },
      { q: "Why is the breathing mode at square root of 3?", a: "Stretch the chain in proportion to the positions. The trap's restoring force grows by one unit per unit of stretch, and the equilibrium condition means the Coulomb forces add exactly two more, so the force matrix multiplies the positions by 3 and the frequency is √3 ν for every N. James gives this mode in the sources." },
      { q: "Does the chain bend?", a: "At high N or weak radial confinement a line becomes a zigzag. The lab assumes the line is stable." },
      { q: "What are radial modes?", a: "Motions perpendicular to the axis. They are not in the lab." },
      { q: "How many ions can a chain hold?", a: "It depends on the trap. The lab goes to ten. Bruzewicz and colleagues mention chains of about 100 trapped ions and, at the time of their review, a largest fully controlled register of 20." },
    ],
    related: ["what-a-trapped-ion-qubit-is", "the-molmer-sorensen-gate", "spectator-modes-and-gate-speed"],
  },
  {
    slug: "the-molmer-sorensen-gate",
    title: "The Mølmer-Sørensen gate",
    summary: "How two laser tones push the ions around closed loops in phase space and leave an entangling phase, with the formulas and the gate-time arithmetic.",
    minutes: 11,
    sections: [
      {
        h: "The idea in one paragraph",
        p: [
          "Two ions share a vibrational mode. A laser pair makes a force on that mode whose sign depends on the ions' internal states: if the ions are in a spin pattern that makes the force larger, the motion is pushed further. If the laser frequency is slightly off resonance from the mode, the push does not build up forever; it makes the motion circle around the origin of phase space and return. At the end of one circle the motion is back where it started, so it carries no information about the spins, but the circle has left a phase on the spin pattern that is proportional to the area it enclosed. Different patterns enclose different areas, so the spins have become entangled with each other, with the motion left out of it. That is the Mølmer-Sørensen gate, from the 1999 paper listed in the sources, and it is the entangling gate this lab simulates.",
        ],
      },
      {
        h: "The model",
        p: [
          "In the first-order Lamb-Dicke model, with the rotating-wave approximation, the interaction in a frame that removes the free motion is H(t) = Σ_m F_m (a_m e^{−iδ_m t} + a_m† e^{iδ_m t}), where F_m = Σ_j g_{mj} σˣ_j is a spin operator. The sum over j runs over the driven ions. The coupling g_{mj} = η_m b_{mj} Ω/2 depends on the Lamb-Dicke parameter of mode m, on how much ion j takes part in it, and on the laser Rabi frequency Ω. The detuning δ_m is the distance of the laser tone from mode m.",
          "This Hamiltonian can be solved exactly because the spin operators all commute. Take a spin pattern with F equal to a number f. The motion then sees a driven oscillator, whose evolution is a displacement by α(t) = −f (e^{iδt} − 1)/δ times a phase Φ(t) = f² (t/δ − sin(δt)/δ²). I verified these against numerical solution of the Schrödinger equation for the two-ion case in a truncated Fock space using SciPy, for vacuum and thermal motion, and the gate errors agree to the digits printed in the tables.",
        ],
        formula: [
          "α(t) = −f (e^{iδt} − 1) / δ",
          "Φ(t) = f² (t/δ − sin(δt)/δ²)",
          "closed loop at t = 2π/δ, where α = 0 and Φ = 2π f² / δ²",
        ],
      },
      {
        h: "From phase to gate",
        p: [
          "For two ions on a single mode with equal couplings g, the operator f is g(σˣ₁ + σˣ₂), which takes values 2g, 0, 0 and −2g on the four spin patterns. Squaring it gives f² = g²(2 + 2σˣ₁σˣ₂). The constant part is a global phase. The rest is a phase on the spin pair of 2Φ σˣ₁σˣ₂, and at closure 2Φ = 4π g²/δ². A π/4 rotation about the σˣσˣ axis makes the Bell-type state (|00⟩ − i|11⟩)/√2 from |00⟩. Setting 4π g²/δ² = π/4 gives g = δ/4, and the gate time is t = 2π/δ = π/(2g).",
          "The loop is a circle. For the patterns with f = ±2g, the circle's radius is 2g/δ, which is 1/2 when g = δ/4, and the enclosed area is π/4. The phase of π/2 between the patterns with spin sum ±2 and the patterns with sum 0 is twice the area. This is this page's own check, and it matches the formula.",
        ],
        formula: ["g = δ/4,    t = 2π/δ = π/(2g)"],
      },
      {
        h: "How long does it take?",
        p: [
          "For two ions and the centre-of-mass mode, b = 1/√2 for each, so g = ηΩ/(2√2) in the lab's convention. Putting this into g = δ/4 and t = 2π/δ gives a gate time in trap periods of T = 1/(√2 η x), where x = Ω/2πν is the Rabi frequency as a fraction of the trap frequency. For η = 0.1 and x = 0.354 this is 20 trap periods, which is what the lab's default calibration finds (Ω/ν = 0.346 with the other mode included). So the gate time is set by how large the Rabi frequency can be, and that is limited because the model ignores the transition that does not change the motion, which becomes important when Ω approaches ν. If Ω is capped at half the trap frequency, the shortest gate at η = 0.1 is about 14 periods, which is 14 µs at 1 MHz. This is a rough estimate from the model and not a statement about a device.",
        ],
        table: "gate",
      },
      {
        h: "Reading the table and the lab",
        p: [
          "The table lists two ions at η = 0.1 with the laser tuned near the centre-of-mass mode and both modes included. Errors of 1.2 × 10⁻³ at 20 periods, 4.7 × 10⁻³ at 10 and 2.5 × 10⁻² at 5 show how the gate gets worse as it is made faster. All of that error comes from the second mode, because with the centre-of-mass mode alone the error is zero to rounding at every time. The faster gates also need a Rabi frequency of 0.68 ν at 10 periods and 1.28 ν at 5, which the lab flags as outside the model.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the gate as a cross-resonance or a Cirac-Zoller gate. The Cirac-Zoller gate in the 1995 proposal is different: it needs the ion motion to be cooled to the ground state, and the Mølmer-Sørensen gate does not, in the single-mode first-order model.",
          "Forgetting that the loop closes only if the gate time and detuning satisfy t = 2π/δ.",
          "Taking the area-and-phase picture as exact beyond the first Lamb-Dicke order.",
          "Treating Ω as free. It is limited by the carrier coupling and by laser power at the ion.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Entangling gate tab, watch the loops close", href: "/trapped-ion-lab" },
      { label: "Research: Mølmer and Sørensen, 1999", href: "/research/molmer-sorensen-hot-ions-1999" },
      { label: "Guide: Phase-space loops and robustness", href: "/trapped-ion-lab#phase-space-loops-and-robustness" },
    ],
    faq: [
      { q: "Why does the motion not matter?", a: "At closure the loop returns the motion to its start whatever the spin pattern, so no information is left in it. In the single-mode first-order model this is exact for any phonon number." },
      { q: "Is the gate a CNOT?", a: "It makes a maximally entangling operation, exp(−iπ/4 σxσx), which equals a CNOT up to single-qubit rotations." },
      { q: "What is the rotating-wave approximation here?", a: "Dropping terms that oscillate at about twice the qubit frequency, valid when Ω is much smaller than the qubit frequency." },
      { q: "Why two laser tones?", a: "A red and a blue sideband tone together make a force that depends on a spin operator that commutes with itself, which is what allows exact closure." },
      { q: "What did Mølmer and Sørensen show?", a: "That with opposite detunings the paths through unpopulated vibrational states interfere so that the gate does not depend on the vibrational quantum number, which makes computation possible with ions in thermal motion, as long as η√(n+1) is well below one." },
    ],
    related: ["ion-crystals-and-normal-modes", "phase-space-loops-and-robustness", "spectator-modes-and-gate-speed"],
  },
  {
    slug: "phase-space-loops-and-robustness",
    title: "Phase-space loops and robustness",
    summary: "Why the gate does not care how hot the motion is in the single-mode model, and what happens when the loop fails to close.",
    minutes: 10,
    sections: [
      {
        h: "The claim",
        p: [
          "The Mølmer-Sørensen gate is often described as insensitive to the motional state. In the lab's single-mode model this is exactly true. The motion's displacement depends only on the spin pattern and the time, not on the number of phonons, because a displacement operator acts the same on every Fock state up to a phase, and the phase that matters is the same for all of them. The lab confirms this: with the centre-of-mass mode alone, the gate error is zero to rounding for n̄ = 0, 1 and 5, as the table in this guide shows. I also checked the thermal result against a full Fock-space solution in SciPy, with mean phonon numbers of 1 and 3 and a detuning error of 0.002 ν. Using a large enough Fock space and enough thermal weights, the fidelities agree to better than 10⁻⁸ (0.97539779 and 0.94892194). An earlier version of this guide gave 0.97195500 and 0.94659012, which neither calculation reproduces. The checking guide prints the script.",
        ],
      },
      {
        h: "When the loop does not close",
        p: [
          "The claim depends on the loop closing at the gate time. If the laser frequency is off from its intended value by ε, in units of ν, the detuning from the mode is δ + 2πε instead of δ. The motion is then not back at the origin at time T, and the leftover displacement carries information about the spins. This is an error. The leftover displacement is proportional to the force and to how far the loop is from closing, and its effect depends on the motion's width, so hotter motion makes it worse.",
          "The second table gives the error for the centre-of-mass mode with the laser power calibrated at zero error and then the frequency shifted. At n̄ = 0 an error of ε = 0.001 gives a gate error of 2.8 × 10⁻³, and ε = 0.002 gives 1.06 × 10⁻², which is about four times as much for twice the shift. So the error is close to quadratic in the detuning error, as expected for a leftover displacement (the exact ratio is 3.78). For a trap at 1 MHz, ε = 0.001 means a frequency error of 1 kHz. At n̄ = 5 the same 1 kHz error gives 2.1 × 10⁻², about 7.5 times the n̄ = 0 value, because the thermal motion widens the cloud that the leftover displacement spoils.",
        ],
        table: "robust",
      },
      {
        h: "Why a larger detuning helps and costs",
        p: [
          "The loop radius is 2g/δ and the gate time is 2π/δ. The leftover displacement caused by a fixed frequency error ε is about the loop radius times 2π ε times the gate time, which scales as g ε/δ². With g = δ/4 this goes as ε/δ. A larger δ, meaning a shorter gate, makes the gate more tolerant of a given frequency error. But a shorter gate needs a larger Rabi frequency, which hits the carrier limit, and it brings the spectator modes closer, as the next guide shows. This is the trade-off that sets gate speed in practice.",
        ],
      },
      {
        h: "Thermal motion with spectator modes",
        p: [
          "Real ions have more than one mode. In the lab the second mode of a two-ion crystal is a spectator that is never exactly closed. The error it causes depends on n̄: at T = 20 the two-ion error is 1.21 × 10⁻³ at n̄ = 0, 3.6 × 10⁻³ at 1 and 1.3 × 10⁻² at 5. This page's own observation is that these values follow (2n̄ + 1) times the n̄ = 0 value to within about 3 percent over n̄ from 0 to 10, as the Gaussian form of the thermal displacement factor suggests. So the claim of insensitivity to motion holds for the mode the laser is tuned to, and not for the other modes.",
        ],
      },
      {
        h: "What the model leaves out",
        list: [
          "Higher orders in the Lamb-Dicke parameter. They make the gate depend on the phonon number even for one mode. The lab warns when η√(2n̄+1) exceeds 0.3.",
          "Heating during the gate, which changes n̄ in time and adds noise to the force.",
          "Drift of the mode frequency during the gate, which acts as a time-dependent ε.",
          "Fluctuations of the laser power, which change g and so the enclosed area.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting the insensitivity to temperature without saying it holds at lowest order in η and for one mode.",
          "Assuming the error is linear in the frequency error. It is quadratic for small errors.",
          "Treating n̄ as a single number when different modes have different temperatures.",
          "Ignoring the calibration step: the power is fixed at the nominal frequency, and the error is then measured.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Errors and motion tab", href: "/trapped-ion-lab" },
      { label: "Guide: The Mølmer-Sørensen gate", href: "/trapped-ion-lab#the-molmer-sorensen-gate" },
      { label: "Guide: Spectator modes and gate speed", href: "/trapped-ion-lab#spectator-modes-and-gate-speed" },
    ],
    faq: [
      { q: "Is the gate really independent of temperature?", a: "Only for one mode and at lowest order in the Lamb-Dicke parameter. The lab shows both limits." },
      { q: "What is n̄?", a: "The mean number of motional quanta in the mode. Zero means the motional ground state." },
      { q: "How accurate must the laser frequency be?", a: "In the lab's example, a 1 kHz error at a 1 MHz trap gives an error of about 3 × 10⁻³ for a 20-period gate. Real requirements depend on the design." },
      { q: "Does the loop have to be a circle?", a: "No. Shaped pulses make other closed paths. They are mentioned in the speed guide, and the lab does not simulate them." },
      { q: "Why is the error quadratic in the detuning error?", a: "Because the leftover displacement is linear in it, and the infidelity depends on the square of the displacement." },
    ],
    related: ["the-molmer-sorensen-gate", "spectator-modes-and-gate-speed", "error-sources-in-trapped-ion-systems"],
  },
  {
    slug: "spectator-modes-and-gate-speed",
    title: "Spectator modes and gate speed",
    summary: "Why a longer chain makes a fast gate harder, with the lab's numbers for chains of 2 to 10 ions.",
    minutes: 10,
    sections: [
      {
        h: "Modes that you did not mean to use",
        p: [
          "The gate in the previous guides uses one mode: the laser tone is placed near the centre-of-mass frequency, at a distance δ above it. Every other mode is also driven, by the same tone, but from farther away. For a spectator mode m the detuning is δ_m = 2π(μ − ω_m), which is much larger than δ and has its own loop. That loop closes only if the gate time is a whole number of periods 2π/δ_m, which is generally not true. So when the gate ends, each spectator mode is left with a small displacement that depends on the spin pattern, which is an error. The lab computes the effect of all of them together, exactly within the model.",
          "The spectators matter more as the gate gets shorter. A shorter gate needs a larger δ, which brings the tone closer to the breathing mode at √3 ν. For two ions at T = 20 trap periods the tone is at 1.05 ν and the breathing mode at 1.732 ν, so the spectator detuning is about 14 δ. At T = 5 the tone is at 1.2 ν and the spectator detuning is only 2.7 δ, and each spectator loop is bigger relative to its size.",
        ],
      },
      {
        h: "Error against time: the numbers",
        table: "speed",
        p: [
          "The table lists the error for the two central ions of chains of 2, 4, 6, 8 and 10 ions, at four gate times, with the Rabi frequency the lab needed for each. For two ions the error falls from 2.5 × 10⁻² at 5 periods to 4.7 × 10⁻³ at 10, 1.2 × 10⁻³ at 20 and 2.1 × 10⁻⁴ at 40. That is roughly the inverse square of the gate time, with a steeper fall at the long end. For the central pair of longer chains the error is lower, not higher: at 20 periods it is 3.3 × 10⁻⁴ for four ions and 3.3 × 10⁻⁴ for ten, and at 40 periods it is 7.6 × 10⁻⁵ for ten ions. The reason is the breathing mode. Its vector is proportional to the positions, so the two central ions, which sit near the middle, take only a small part in it, while in a two-ion crystal they take the full part.",
          "What grows with chain length is the laser power. The Rabi frequency for the central pair at 20 periods is 0.35 ν for two ions, 0.50 ν for four, 0.61 ν for six and 0.80 ν for ten, close to √N times the two-ion value divided by √2. If the Rabi frequency is to stay at or below ν/2, two ions can run a gate of about 14 periods and ten ions need about 32. So in this model a longer chain makes the gate slower because of laser power, not because of spectator error. This is the page's own reading of the table, for one laser tone of constant amplitude near the centre-of-mass mode. It is not a statement about other schemes or about shaped pulses. An earlier version of this guide said the opposite about spectator error, because the lab paired the wrong mode shapes with the modes, and the checking guide describes the fix.",
        ],
      },
      {
        h: "Why the Rabi frequency grows with chain length",
        p: [
          "Mainly one reason. The centre-of-mass mode has equal amplitude 1/√N on every ion, so the product g_i g_j for a pair falls as 1/N, and the gate phase, which is proportional to that product, falls with it. To keep the phase at π/4 in the same time, Ω² must grow as N, so Ω grows as √N. The spectator modes add small phases of both signs, which shift the required power by a few percent. For six ions at T = 40 the lab needs 0.307 ν for the central pair, 0.304 ν for the second and fifth ions, 0.301 ν for the outermost pair and 0.309 ν for the first two ions. The power hardly depends on the pair. The error does, as the connectivity guide shows. These are lab results, and they depend on the laser scheme assumed.",
        ],
      },
      {
        h: "What is done in practice",
        p: [
          "Experiments on longer chains shape the laser pulse, varying its amplitude, frequency or phase in time so that the loops of several modes close together rather than only one. Choi and colleagues, in the sources, did this in a five-ion chain and report fast, high-fidelity gates, and Bruzewicz and colleagues describe the same family of techniques. It trades more complicated control for speed. The lab does not simulate it. A second approach avoids long chains: keep chains short and move ions between zones, which is the subject of the connectivity guide.",
        ],
      },
      {
        h: "Using the lab",
        list: [
          "Open Chain size and speed, set η = 0.1, n̄ = 0, and read the error of each curve at T = 20 and T = 40.",
          "Raise n̄ to 5 and see that every chain length is hurt by about the same factor, because the spectator error scales close to 2n̄ + 1.",
          "Lower η to 0.05 and see the Rabi frequency table jump: a smaller η needs more laser power to get the same phase.",
          "Compare with the Entangling gate tab, where you can check the same numbers for two ions.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Reading the table as a prediction for a device. The model has one tone, constant amplitude and first-order Lamb-Dicke.",
          "Ignoring the Rabi frequency column. A low error with Ω above ν is not a valid result.",
          "Taking the 1/T² scaling as a law. It is an observation from a few points.",
          "Forgetting that the laser sits near the centre-of-mass mode. Other choices give other numbers, and gates on modes in the middle of the spectrum do feel the crowding.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Chain size and speed tab", href: "/trapped-ion-lab" },
      { label: "Guide: Ion crystals and normal modes", href: "/trapped-ion-lab#ion-crystals-and-normal-modes" },
      { label: "Guide: Connectivity and moving ions", href: "/trapped-ion-lab#all-to-all-connectivity-and-moving-ions" },
    ],
    faq: [
      { q: "What is a spectator mode?", a: "A normal mode that the gate does not intend to use but which is driven anyway." },
      { q: "Why does a longer chain slow the gate?", a: "Each ion takes a smaller share of the centre-of-mass mode, so the laser power must grow as √N for the same gate time. In the lab's scheme the spectator error of the central pair does not grow with N." },
      { q: "Does more laser power fix it?", a: "Only up to the limit where the carrier transition and off-resonant scattering take over. The lab flags this with the Rabi frequency column." },
      { q: "Is the 1/T² scaling exact?", a: "No. It is the rough trend of a few table values." },
      { q: "What does pulse shaping do?", a: "It varies the laser in time so that the loops of several modes close together. Choi and colleagues demonstrated it in a five-ion chain. The lab does not simulate it." },
    ],
    related: ["phase-space-loops-and-robustness", "all-to-all-connectivity-and-moving-ions", "error-sources-in-trapped-ion-systems"],
  },
  {
    slug: "all-to-all-connectivity-and-moving-ions",
    title: "All-to-all connectivity and moving ions",
    summary: "Why any two ions in a chain can be entangled directly, what it costs, and how moving ions between zones tries to scale it.",
    minutes: 9,
    sections: [
      {
        h: "Connectivity from a shared mode",
        p: [
          "In a superconducting chip two qubits interact only if they are physically wired together. In an ion chain the interaction runs through a vibrational mode that every ion shares, so a gate can in principle be applied to any pair by pointing the lasers at those two ions. This is called all-to-all connectivity, and it matters in practice because a circuit that needs two-qubit gates between distant qubits does not have to insert swap gates to bring them together. Fewer gates means less accumulated error.",
          "The lab shows that the claim is true in the model but not uniform. For six ions at a gate time of 40 trap periods and η = 0.1, every pair needs almost the same Rabi frequency, between 0.301 and 0.309 ν, because all of them share the centre-of-mass mode equally. Their errors differ. The central pair (ions 3 and 4) has an error of 9.6 × 10⁻⁵. The pair 2 and 5 has 1.9 × 10⁻⁴, the neighbours at the end, ions 1 and 2, have 4.1 × 10⁻⁴, and the end pair, ions 1 and 6, has 6.0 × 10⁻⁴, six times the central pair. Ions near the ends take a larger part in the breathing mode and the other low spectators, so more of the spectator error falls on them. These are results of this page's model with a single constant-amplitude tone, and I do not claim that the pattern holds for other schemes. An earlier version of this guide reported large differences in laser power between pairs, which came from a bug in the lab's mode shapes, now fixed.",
        ],
      },
      {
        h: "The cost of a long chain",
        p: [
          "The previous guide showed the cost in this model: the laser power grows as √N, so at a fixed power the gate time grows as √N, and every mode added is one more mode whose temperature matters. Kielpinski, Monroe and Wineland, in the sources, argued from scaling that a single trap holding many ions is limited to computations on tens of ions, and Bruzewicz and colleagues note that chains of about 100 ions have been trapped without entangling arbitrary pairs among them. That is a scaling limit of a single long chain, not of the physics of ions.",
        ],
        table: "modes",
      },
      {
        h: "Moving ions: the QCCD idea",
        p: [
          "The 2002 paper by Kielpinski, Monroe and Wineland proposed a different route: build a trap with many zones, keep only a few ions in each, and physically move ions between zones by changing the electrode voltages. Ions that store information wait in a memory region and are moved into an interaction region for a gate. Because transport heats the motion, the paper proposes sympathetic cooling by a second ion species held in the interaction region. This is called the quantum charge-coupled device architecture, and this site's dictionary entry on it has the definition. Short chains keep gates fast and well controlled. The cost is transport time, extra heating from moving the ions, and the complexity of a chip with many electrodes and the control electronics for them.",
          "Pino and colleagues, in the sources, demonstrated such a machine in 2021: several ion crystals on one cryogenic surface trap, with qubits moved between them so that any two can interact. For which current machine does what, I leave the hardware pages on this site and the manufacturers' own documents as the reference, since the details change from one generation to the next.",
        ],
      },
      {
        h: "Counting gates",
        p: [
          "As this page's arithmetic, a circuit of 20 qubits that needs a two-qubit gate between every pair has 190 pairs. On a line-connected chip, a gate between qubits 1 and 20 needs about 18 swaps to bring them next to each other, each swap being three two-qubit gates, so on the order of 54 extra gates for that pair alone. With all-to-all connectivity the cost is zero extra gates. The saving is largest for circuits that are not local, such as the arithmetic inside Shor's algorithm. The gate in a line-connected chip is faster, and the real comparison involves gate time as well as gate count, which is why the answer depends on the device and the circuit.",
        ],
      },
      {
        h: "Two ways to read a connectivity claim",
        list: [
          "Is it all-to-all within a zone, or across the whole machine, including after moving ions?",
          "What is the two-qubit error for the worst pair, not the best pair?",
          "How long does a gate take, including transport and recooling, where applicable?",
          "How many qubits can the connectivity extend to without slowing down?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming all pairs have the same error. In the lab the end pair of six ions has six times the error of the central pair.",
          "Counting only gate fidelity and not the time the circuit takes, which for ions is dominated by slow gates and by transport.",
          "Treating the architecture as one design. Chains and zones are combined in different ways.",
          "Confusing connectivity with qubit count. They scale differently.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Entangling gate, change the chain length", href: "/trapped-ion-lab" },
      { label: "Dictionary: QCCD architecture", href: "/dictionary/qccd-architecture" },
      { label: "Research: Kielpinski et al., 2002", href: "/research/kielpinski-ion-trap-architecture-2002" },
    ],
    faq: [
      { q: "Does all-to-all mean zero crosstalk?", a: "No. Laser beams aimed at one ion also touch its neighbours a little, and that is a separate error." },
      { q: "What is QCCD?", a: "A trap with many zones in which ions are shuttled around, in the way charge is moved across a camera sensor." },
      { q: "Is shuttling slow?", a: "It takes time that adds to the circuit duration and heats the ions. Kielpinski and colleagues proposed sympathetic cooling by a second species to remove that heat." },
      { q: "Do all ion machines use shuttling?", a: "No. See the hardware pages and the manufacturers' documents for each machine." },
      { q: "Why does connectivity help?", a: "It removes swap gates, each of which would add three two-qubit gates and their error." },
    ],
    related: ["spectator-modes-and-gate-speed", "error-sources-in-trapped-ion-systems", "reproduce-the-trapped-ion-lab-in-python"],
  },
  {
    slug: "error-sources-in-trapped-ion-systems",
    title: "Error sources in trapped-ion systems",
    summary: "A map of what limits real ion gates beyond the lab's model, with careful hedging and the lab's own error budget terms.",
    minutes: 9,
    sections: [
      {
        h: "What the lab includes and what it does not",
        p: [
          "The lab includes three sources of error: a laser frequency that is off by ε, spectator modes that are not closed, and thermal motion in those modes. All three are errors of the gate's design and its control, in a model with no noise in time. The lab does not include the sources that make real gates worse, and this guide names them. I list them from the reviews in the sources as a map and not as a ranking, and I give no numbers for any particular machine. Which of them dominates varies with the apparatus, the species and the year, and the hardware pages on this site and the manufacturers' documents are the place for current values.",
        ],
      },
      {
        h: "Motional heating",
        p: [
          "The ions' motion slowly picks up energy from noisy electric fields at the electrode surfaces. Bruzewicz and colleagues call this anomalous heating, because its source is unknown, note its strong scaling with the ion-electrode distance, and describe it as a current practical limit to multi-qubit gate fidelity. Brownnutt and colleagues review measurements from 30 to 3000 µm from a surface and find several mechanisms, many of them poorly understood. Heating hurts a Mølmer-Sørensen gate in two ways. It raises n̄ before the gate, which in the lab increases the spectator-mode error in proportion to 2n̄ + 1. It also adds random pushes during the gate, which the lab does not model. The remedy is recooling between gates, which takes time, and traps designed with cleaner surfaces or larger ion-electrode distances.",
        ],
      },
      {
        h: "Laser and microwave control",
        list: [
          "Intensity noise: the coupling g is proportional to the laser power at the ion, and the enclosed area, which sets the phase, scales as g². Power fluctuations therefore become phase errors.",
          "Frequency and phase noise: the lab's frequency error ε is a static version of this. Real noise varies during the gate and also dephases the qubit.",
          "Pointing and crosstalk: a beam aimed at one ion also reaches its neighbours. The lab's example in the crystal guide puts the centre spacing of a ten-ion chain near 1.5 µm at 1 MHz, which makes this hard.",
          "Spontaneous scattering: the laser has a small chance of scattering a photon from the ion, which resets or scrambles the qubit. Ozeri and colleagues, in the sources, show that the Raman part falls as the inverse square of the detuning far from resonance, while the total, which includes Rayleigh scattering, levels off. At a fixed gate speed the error falls with more laser power, and they found realistic powers enough to bring it below the fault-tolerance thresholds estimated then.",
        ],
      },
      {
        h: "Environment",
        p: [
          "Magnetic fields shift the qubit levels. Hyperfine qubit states whose transition frequency does not depend on the field to first order, called clock states, are chosen for that reason, as Bruzewicz and colleagues describe, but fluctuating fields still cause dephasing at second order. Trap voltage noise shifts the motional frequency, so the laser detuning from the mode drifts. In the lab this appears as ε, with the numbers in the robustness table: a 1 kHz shift at a 1 MHz trap gives 2.8 × 10⁻³ for a 20-period gate, and 3 kHz gives 2.25 × 10⁻² in the lab, a little less than the nine times that exact quadratic scaling would give. An earlier version of this guide gave 2.5 × 10⁻² from the scaling alone. Calibration is therefore repeated, and drift limits how long a calibration can be used.",
        ],
        table: "robust",
      },
      {
        h: "Beyond the model's approximations",
        list: [
          "Higher-order Lamb-Dicke terms. They are small when η√(2n̄+1) is small, and they make the gate depend on phonon number.",
          "Radial modes. The lab uses axial modes only, but the laser couples to radial motion too, and radial modes can heat and dephase.",
          "The carrier and off-resonant transitions. The lab's Rabi-frequency column shows where this becomes important.",
          "Readout and state preparation errors, which are separate from gate errors.",
        ],
        callout: "Gate times for ions are long compared with those of superconducting qubits. Bruzewicz and colleagues give 10 to 100 µs as typical for two-qubit gates, with high-fidelity gates as fast as 1.6 µs, and Häffner, Roos and Blatt give 0.1 to 500 µs for gate operations in general. Ion coherence times are also long, so the ratio is a separate question from either number alone.",
      },
      {
        h: "How to read an ion-gate claim",
        list: [
          "Which pair, and which chain length or zone?",
          "How many repetitions, and how is the error extracted: randomised benchmarking, or a Bell-state fidelity that includes readout error?",
          "Is the error for the gate alone, or does it include transport and recooling?",
          "What is the gate time? A very low error at a very long time can mean something different from a low error at a short one.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Equating a Bell-state fidelity with a gate fidelity. Bell-state numbers include preparation and readout.",
          "Believing that the temperature independence of the gate removes the need for cooling. It does not, once there are several modes, and heating still adds noise.",
          "Comparing gate errors without comparing gate times.",
          "Quoting one pair's error as the machine's.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Errors and motion tab", href: "/trapped-ion-lab" },
      { label: "Hardware: IonQ Forte", href: "/hardware/ionq-forte" },
      { label: "Hardware: Quantinuum H2", href: "/hardware/quantinuum-h2" },
    ],
    faq: [
      { q: "What heats the ions?", a: "Noisy electric fields near the electrodes. The reviews in the sources call the source unknown and the mechanisms poorly understood." },
      { q: "Why are hyperfine qubits chosen?", a: "They are among the longest-lived states available, and clock states are insensitive to magnetic-field changes to first order, as Bruzewicz and colleagues describe." },
      { q: "Is spontaneous scattering a hard floor?", a: "Not a fixed one. Ozeri and colleagues show that, at a fixed gate speed, more laser power lowers it, while larger detuning alone stops helping once Rayleigh scattering dominates." },
      { q: "How does the lab's error compare with real devices?", a: "It is an error from the model's own approximations only. It is not a prediction for real devices." },
      { q: "Where are real numbers?", a: "On the hardware pages here and in the manufacturers' documents, with their dates." },
    ],
    related: ["phase-space-loops-and-robustness", "spectator-modes-and-gate-speed", "reproduce-the-trapped-ion-lab-in-python"],
  },
  {
    slug: "reproduce-the-trapped-ion-lab-in-python",
    title: "Reproduce the trapped-ion lab in Python",
    summary: "A short NumPy and SciPy script that finds ion positions and normal modes and checks the gate by solving the Schrödinger equation in a Fock space.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script has two parts. The first finds the equilibrium positions of N ions with SciPy's root finder and builds the matrix of small-oscillation forces, whose eigenvalues give the mode frequencies. It prints the results for two and three ions. The second part solves the gate as a differential equation. For each of the four spin patterns of two ions, it integrates the driven oscillator of the centre-of-mass mode in a Fock space of 30 levels with SciPy's adaptive solver, forms the reduced spin density matrix from the overlaps of the four final motional states, and computes the overlap with the ideal entangled state. It does this once with the laser tuned so that the loop closes and once with a 0.002 ν frequency error.",
          "It is an independent implementation. The lab does not integrate a differential equation at all: it uses the closed-form displacement and phase from the gate guide. Agreement between the two is the check on the closed form. I ran this script. The printed output is below, unedited, and the numbers also appear in the lab's tables. It uses only the mode frequencies, which is why it agreed with the lab even while the lab's mode shapes were wrong for three or more ions.",
        ],
        code: [{ title: "trapped_ion.py", code: DEMO, note: "Needs NumPy and SciPy. Run as python3 trapped_ion.py." }, { title: "Output", code: DEMO_OUT }],
      },
      {
        h: "Reading the output",
        p: [
          "The positions and modes for two ions are ±0.62996 and 1, 1.73205, and for three ions they are ±1.07722 and 0, with modes 1, 1.73205 and 2.40832. The last matches the closed form √(29/5). The laser scale that gives a pair phase of π/4 comes out as Ω/ν = 0.35355, which is the value 1/(√2 η T) for η = 0.1 and T = 20 that the gate guide derives. With the loop closed, the error is 1.2 × 10⁻¹¹, which is the solver's tolerance and so zero for practical purposes. With a frequency error of 0.002 ν, the error is 1.0642 × 10⁻², matching the 1.06 × 10⁻² in the lab's robustness table.",
        ],
      },
      {
        h: "Extensions to try",
        list: [
          "Add a second mode: the stretch mode at √3 ν for two ions. Build a Fock space for both, and compare the error with the first row of the gate table (1.21 × 10⁻³ at T = 20, in the lab, where the laser power is calibrated with both modes).",
          "Make the motion thermal: loop over initial Fock states n with weights n̄ⁿ/(n̄+1)ⁿ⁺¹ and average the density matrices. Use a Fock space large enough for the thermal weights, and about 90 states of weight at n̄ = 3.",
          "Add the next order in the Lamb-Dicke parameter by writing the interaction as the full exponential of the position operator, and see how the result begins to depend on n̄ for a single mode.",
          "Try a laser tuned off the loop-closing condition and read how much of the error is the displacement, using the final motional states.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Mixing the gate-time unit. The script uses trap periods, and angular frequencies are in radians per trap period.",
          "Forgetting that the target state's sign depends on the sign of the pair phase. The wrong sign gives a fidelity near zero, as I saw when testing.",
          "Truncating the Fock space too early for thermal states. The displaced states need levels well above n̄.",
          "Forgetting the global phase. The overlap is computed with a state whose phase relations between spin patterns are what matter, so a constant phase cancels.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Entangling gate tab", href: "/trapped-ion-lab" },
      { label: "Guide: The Mølmer-Sørensen gate", href: "/trapped-ion-lab#the-molmer-sorensen-gate" },
      { label: "Guide: Phase-space loops and robustness", href: "/trapped-ion-lab#phase-space-loops-and-robustness" },
    ],
    faq: [
      { q: "Do I need special packages?", a: "NumPy and SciPy are enough." },
      { q: "Why is the closed-loop error 1e-11 and not zero?", a: "The adaptive solver has a finite tolerance. The exact error is zero in this model." },
      { q: "Why 30 Fock levels?", a: "For vacuum motion with small displacement it is plenty. Thermal states need more." },
      { q: "Can I run this for more ions?", a: "Yes, by adding more modes and more ions' spin patterns. Cost grows with the Fock space of each mode." },
      { q: "Is the script a model of a real machine?", a: "No. It checks the lab's model against a numerical solution of the same model." },
    ],
    related: ["check-the-trapped-ion-lab", "the-molmer-sorensen-gate", "ion-crystals-and-normal-modes"],
  },
  {
    slug: "check-the-trapped-ion-lab",
    title: "Checking every number against NumPy, SciPy and Qiskit",
    summary: "Two scripts, one that runs the lab’s own engine and one that recomputes the chain and every gate error by integrating the Schrödinger equation in a Fock space, and the bug the check found in the lab’s mode shapes.",
    minutes: 10,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from the lab’s TypeScript engine. It finds the ion positions by Newton’s method, diagonalises the force matrix with a Jacobi routine, and evaluates the closed-form displacement and phase of the Mølmer-Sørensen gate for every mode, with a thermal average done analytically. A wrong sign, a missing factor of two or a transposed matrix would still give plausible tables, because the numbers would still be small and still grow with temperature. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s engine with the TypeScript compiler and runs it outside the browser. It prints the positions, mode frequencies and spacings for chains of 2 to 10 ions, the two-ion gate at five gate times with and without the second mode, the thermal scaling, the detuning-error table, the chain-length table, four pairs in a six-ion chain, and the ytterbium arithmetic of the first two guides, and writes them all to lab.json.",
          "The second script, check_python.py, recomputes them without the lab’s code. It finds the positions with SciPy’s root finder and the modes with NumPy’s eigensolver, and compares positions, frequencies and the mode vectors themselves. For the gate it does not use the closed form at all. It writes the Hamiltonian of the model guide for each mode, H = F (a e^{−iδt} + a† e^{iδt}), and integrates the Schrödinger equation with SciPy’s adaptive DOP853 solver in a truncated Fock space, starting from every Fock state that matters for the thermal average. It sets the laser power from a numerical double integral of the pair phase, forms the two-ion spin state from the overlaps of the final motional states, and uses Qiskit to compute the fidelity with the target state.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles the engine and the linear-algebra file it uses, and calls the same functions that the tabs and tables call. It runs in a few seconds.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python script reads lab.json only to compare, and stops at the first disagreement beyond its tolerance, which is 10⁻⁸ in gate error. The thermal cases need several hundred Fock states for each mode, so it takes about four minutes.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. It needs NumPy, SciPy and Qiskit (pip install numpy scipy qiskit)." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "Positions and mode frequencies for every chain from 2 to 10 ions agree with SciPy and NumPy to about 10⁻¹². The exact results of James, in the sources, are reproduced: two ions at ±(1/2)^(2/3), three at ±(5/4)^(1/3), and a third mode at √(29/5) for three ions.",
          "For every chain the breathing-mode vector is exactly proportional to the equilibrium positions, with eigenvalue 3, as James’s Eq. (3.8) says. The script checks A u = 3u directly, which is a one-line proof that its frequency is √3 ν for every N.",
          "The calibrated Rabi frequency agrees with the double integral to 10⁻⁸, and with the centre-of-mass mode alone it equals 1/(√2 η T) exactly, the formula derived in the gate guide.",
          "Every gate error on this page agrees with the Fock-space integration to better than 10⁻¹¹: the two-ion table at five gate times and three temperatures, the thermal list from n̄ = 0 to 10, the detuning table at five frequency errors and four temperatures, the chain-length table and the six-ion pairs.",
          "The thermal spectator error at n̄ = 10 is 0.9705 times (2n̄ + 1) times the n̄ = 0 error, which is the ‘within about 3 percent’ of the robustness guide.",
          "Qiskit confirms that exp(−iπ/4 σˣσˣ) has the same Weyl-chamber coordinates as a CNOT, (π/4, 0, 0), so the two differ only by single-qubit gates, and that it takes |00⟩ to (|00⟩ − i|11⟩)/√2.",
          "With SciPy’s CODATA constants, the ytterbium length unit is 2.740 µm, the ground-state width 5.44 nm and the Lamb-Dicke parameter of the example 0.136, as the first two guides say.",
        ],
      },
      {
        h: "What changed: the mode shapes were transposed",
        p: [
          "The first run failed on the mode vectors. The positions and frequencies were right, but the lab’s vector for each mode was not the eigenvector of that mode. The linear-algebra routine returns each eigenvector as a row, and the lab read it as a column, so every mode vector was a row of the transposed matrix and belonged to no mode at all. For three ions, the lab drew the centre-of-mass mode as (0.41, −0.71, −0.58) where James gives (1, 1, 1)/√3.",
          "For two ions the mistake happened to change nothing that matters: the two vectors swapped their signs in a way that leaves every gate error the same, which is why the two-ion tables and the Python script in the reproduction guide agreed before and after. For three or more ions it changed everything that depends on which ion takes part in which mode. The chain tab drew the wrong patterns, and the chain-length table, the six-ion pairs and the conclusions drawn from them were wrong.",
          "The engine now reads each eigenvector as a row, and the check confirms the vectors against NumPy for every chain. The corrected numbers tell a different story from the old guides. Before, the central pair of a ten-ion chain at 40 periods had an error of 1.2 × 10⁻³ and the six-ion pairs differed by a factor of seven in laser power. Now the ten-ion error at 40 periods is 7.6 × 10⁻⁵, lower than for two ions, and the six-ion pairs need almost the same power, 0.30 to 0.31 ν, while their errors differ by a factor of six. The spectator and connectivity guides have been rewritten from the corrected numbers. What still holds is that the laser power grows with chain length, as √N, because each ion’s share of the centre-of-mass mode falls as 1/√N.",
        ],
      },
      {
        h: "Two smaller corrections",
        list: [
          "The robustness guide quoted fidelities of 0.97195500 and 0.94659012 for n̄ = 1 and 3 at a frequency error of 0.002 ν, as agreeing with a Fock-space solution. Neither the lab nor the Fock-space integration gives those values. Both give 0.97539779 and 0.94892194, and the guide now says so.",
          "The error-sources guide estimated the error for a 3 kHz frequency error as about 2.5 × 10⁻² by quadratic scaling, without computing it. The lab gives 2.25 × 10⁻², and the Fock-space integration agrees. The error grows a little more slowly than the square once it is no longer small.",
        ],
      },
      {
        h: "What the check does not cover",
        list: [
          "Both scripts solve the same model: first order in the Lamb-Dicke parameter, rotating-wave approximation, one laser tone, constant amplitude, the same n̄ in every mode and no noise in time. Agreement shows that the lab computes its model correctly, not that the model describes an experiment.",
          "The check does not test the drawings in the tabs, only the numbers behind them.",
          "Cells of the chain-length table with a Rabi frequency far above the trap frequency are skipped, because the model does not apply there and a Fock space large enough would only confirm a number that has no physical meaning.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ion chain tab, compare the mode shapes with the vectors of James", href: "/trapped-ion-lab" },
      { label: "Guide: Reproduce the trapped-ion lab in Python", href: "/trapped-ion-lab#reproduce-the-trapped-ion-lab-in-python" },
      { label: "Guide: Spectator modes and gate speed", href: "/trapped-ion-lab#spectator-modes-and-gate-speed" },
    ],
    faq: [
      { q: "Why integrate the Schrödinger equation when a closed form exists?", a: "Because the closed form is what is being checked. A Fock-space solution uses only the Hamiltonian, so a mistake in the closed form would show up as a disagreement." },
      { q: "Was the lab wrong before this check?", a: "Yes, for three or more ions. Every mode vector was taken from the wrong index of the eigenvector array. The positions, frequencies and every two-ion number were right." },
      { q: "How large a Fock space does the thermal check need?", a: "About 30 + 28 n̄ starting states and 25 more levels, so that the thermal weights left out are below 10⁻¹³. With fewer, the n̄ = 5 errors disagree in the eighth digit." },
      { q: "Does Qiskit simulate the ions?", a: "No. It checks the ideal two-qubit gate and computes the fidelity of the spin state that the Fock-space integration produces." },
      { q: "Can I run the check myself?", a: "Yes. Both scripts and their outputs are above, unedited." },
    ],
    related: ["reproduce-the-trapped-ion-lab-in-python", "spectator-modes-and-gate-speed", "what-the-trapped-ion-sources-say"],
  },
  {
    slug: "what-the-trapped-ion-sources-say",
    title: "What the sources say",
    summary: "The eleven papers and reviews behind this page, what each one reports, and which statement on the page rests on it.",
    minutes: 8,
    sections: [
      {
        h: "How this list was made",
        p: [
          "An earlier version of this page cited three of its six sources without opening them, and described species, lifetimes, heating, scattering, pulse shaping and gate times in general terms without a source. Every source below was opened for this version, at the abstract, the full text where it is free, or the publisher’s page, and the guides now say which source a statement comes from. Where a source only supports part of a statement, the guide says that too.",
        ],
      },
      {
        h: "The proposals",
        list: [
          "Cirac and Zoller, 1995. The abstract proposes a quantum computer built from cold ions in a linear trap, with gates between any set of ions made by coupling them through their collective quantized motion, negligible decoherence and efficient readout. This site’s research page on the paper describes the ground-state cooling and the controlled-NOT sequence. The page uses it for the idea of the motion as a shared bus.",
          "Sørensen and Mølmer, 1999. The gate the lab simulates. Opposite detunings on the two ions make the transition paths through unpopulated vibrational states interfere destructively, so the gate does not depend on the vibrational quantum number, and quantum computation becomes possible with ions in thermal motion. It assumes η√(n+1) well below one, which, the paper notes, can still allow n well above one. It treats Fock, coherent and thermal states, and integrates the exact Hamiltonian to all orders in η numerically.",
          "Kielpinski, Monroe and Wineland, 2002. The quantum charge-coupled device. Ions are held in a memory region and moved into an interaction region for gates by changing the trap voltages, the gate needs ions cooled near the ground state after transport, and the paper proposes sympathetic cooling by a second species. It argues that a single trap holding many ions is limited to computations on tens of ions.",
        ],
      },
      {
        h: "The theory of the chain and the light",
        list: [
          "James, 1998. The length unit l, the exact positions of two and three ions, the centre-of-mass mode with eigenvalue 1, the breathing mode with eigenvalue 3 and a vector proportional to the positions, and the third mode of three ions with eigenvalue 29/5. The lab reproduces all of them.",
          "Wineland and colleagues, 1998. The long NIST review of experimental issues. It defines the Lamb-Dicke parameter as η = k z₀, with z₀ the spread of the zero-point wavefunction, and separates the Lamb-Dicke criterion from the weaker condition η < 1.",
        ],
      },
      {
        h: "Reviews of the field",
        list: [
          "Häffner, Roos and Blatt, 2008. Calcium’s optical qubit level lives more than one second. Radio-frequency qubit transitions are usually below 10 GHz. Gate operation times are typically 0.1 to 500 µs. Readout by fluorescence takes about a millisecond with fidelities above 0.99, and optical pumping initialises the qubit with fidelities above 0.999. Lamb-Dicke parameters of about 0.1 to 0.3 appear in experiments.",
          "Bruzewicz, Chiaverini, McConnell and Sage, 2019. Hyperfine qubits are split by gigahertz frequencies and are among the longest-lived states available, and clock states make them insensitive to magnetic field to first order. Optical qubits are limited by an upper-state lifetime of about one to tens of seconds. Two-qubit gates typically take 10 to 100 µs, with high-fidelity gates as fast as 1.6 µs. Motional modes are typically in the megahertz range. Anomalous motional heating has an unknown source, scales strongly with ion-electrode distance, and is a current practical limit to multi-qubit gate fidelity. The largest fully controlled register, at the time, held 20 ions.",
          "Brownnutt, Kumph, Rabl and Blatt, 2015. A review of electric-field noise measured with ions at distances from 30 to 3000 µm from a surface. It finds several mechanisms, many poorly understood.",
        ],
      },
      {
        h: "Specific error sources and fixes",
        list: [
          "Ozeri and colleagues, 2007. Errors from spontaneous photon scattering in Raman gates on hyperfine qubits. The Raman part falls as the inverse square of the detuning far from resonance, while the total scattering, which includes Rayleigh scattering, levels off. At fixed gate speed the error falls with more laser power, and with realistic powers it can be brought below the fault-tolerance thresholds estimated at the time.",
          "Choi and colleagues, 2014. Entangling gates in a chain of five ions with laser pulses shaped to control the coupling to several modes at once, built into multi-ion entangled states, with high fidelity and speed.",
          "Pino and colleagues, 2021. A working QCCD machine: several ion crystals on a cryogenic surface trap, with qubits moved between them for full connectivity, benchmarked with a teleported CNOT using mid-circuit measurement and a quantum volume of 64.",
        ],
      },
      {
        h: "What no source here gives",
        list: [
          "Performance figures for a current named machine. Those change with each generation, so the page points to the hardware pages and the manufacturers’ own documents instead.",
          "A measured cost of transport time against gate time. Pino and colleagues show transport working, and the page says only that transport takes time and heats the ions, as Kielpinski and colleagues anticipated.",
          "The chain-length and six-ion numbers. Those are this page’s own model results, checked in the previous guide, and they apply to one laser tone of constant amplitude.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Cirac and Zoller, 1995", href: "/research/cirac-zoller-trapped-ions-1995" },
      { label: "Research: Mølmer and Sørensen, 1999", href: "/research/molmer-sorensen-hot-ions-1999" },
      { label: "Research: Kielpinski et al., 2002", href: "/research/kielpinski-ion-trap-architecture-2002" },
    ],
    faq: [
      { q: "Why not cite a manufacturer’s numbers?", a: "Because they change with each machine generation. The hardware pages on this site carry them with dates." },
      { q: "Is the 1.6 µs gate a typical gate?", a: "No. Bruzewicz and colleagues give 10 to 100 µs as typical and 1.6 µs as the fastest high-fidelity gate at the time of their review." },
      { q: "Is anomalous heating understood now?", a: "The reviews here call its source unknown and its mechanisms poorly understood." },
      { q: "Which source is the lab built on?", a: "Sørensen and Mølmer for the gate and James for the chain." },
      { q: "Why is the 2008 review still useful?", a: "It gives the order of magnitude of lifetimes, gate times and readout that the guides use, and those have not changed in kind." },
    ],
    related: ["what-a-trapped-ion-qubit-is", "error-sources-in-trapped-ion-systems", "check-the-trapped-ion-lab"],
  },
];

export function getGuide(slug: string): IonGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
