import type { Reference } from "@/lib/content/gatesGuide";

export const PULSE_REVIEWED = "17 December 2026";

export type PcSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "rabi" | "ramsey" | "amplify" | "pulse";
};

export type PulseGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: PcSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "N. F. Ramsey, “A molecular beam resonance method with separated oscillating fields,” Physical Review 78, 695 (1950), DOI 10.1103/PhysRev.78.695", url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.78.695", note: "Read the abstract. Oscillating fields at the entrance and the exit of the steady-field region give a resonance whose theoretical half-width is 0.6 of the older method's, and less sensitivity to an uneven steady field. The origin of the lab's Ramsey tab." },
  { label: "P. Krantz, M. Kjaergaard, F. Yan, T. P. Orlando, S. Gustavsson and W. D. Oliver, “A quantum engineer's guide to superconducting qubits,” Applied Physics Reviews (2019), DOI 10.1063/1.5089550, arXiv:1904.06560", url: "https://arxiv.org/abs/1904.06560", note: "Read the abstract and the passages on Ramsey interferometry, T2*, DRAG and dynamical decoupling. Ramsey measures T2*, often with the drive detuned on purpose so the fringes are easy to fit; anharmonicity limits how short a drive pulse can be." },
  { label: "F. Motzoi, J. M. Gambetta, P. Rebentrost and F. K. Wilhelm, “Simple pulses for elimination of leakage in weakly nonlinear qubits,” Physical Review Letters 103, 110501 (2009), arXiv:0901.0534", url: "https://arxiv.org/abs/0901.0534", note: "Read the abstract. The DRAG correction adds a second control proportional to the time derivative of the first and, for realistic superconducting parameters, cuts the error by about an order of magnitude against the best smooth pulse shapes. Covered in the Transmon Qubit Lab." },
  { label: "L. M. K. Vandersypen and I. L. Chuang, “NMR techniques for quantum control and computation,” Reviews of Modern Physics 76, 1037 (2004), arXiv:quant-ph/0404064", url: "https://arxiv.org/abs/quant-ph/0404064", note: "Read the abstract and the sections on shaped and composite pulses. Shaped pulses can be far more selective in frequency than rectangular ones; composite pulses such as BB1 cancel amplitude, pulse-length and off-resonance errors." },
  { label: "M. A. Nielsen, “A simple formula for the average gate fidelity of a quantum dynamical operation,” Physics Letters A (2002), DOI 10.1016/S0375-9601(02)01272-0, arXiv:quant-ph/0205035", url: "https://arxiv.org/abs/quant-ph/0205035", note: "Read the abstract and equation 3, F = (d Fₑ + 1)/(d + 1), which with d = 2 gives the lab's rule that the average infidelity is two thirds of the process infidelity." },
  { label: "J. Kelly, P. O'Malley, M. Neeley, H. Neven and J. M. Martinis, “Physical qubit calibration on a directed acyclic graph,” arXiv:1803.03226 (2018)", url: "https://arxiv.org/abs/1803.03226", note: "Read the abstract and the passages on drift and ordering. Control parameters differ between devices and drift in time, each qubit is calibrated individually, the frequency comes before the Rabi scan, and manual calibration does not scale past a few dozen qubits." },
  { label: "D. P. DiVincenzo, “The physical implementation of quantum computation,” Fortschritte der Physik 48, 771 (2000), arXiv:quant-ph/0002077", url: "https://arxiv.org/abs/quant-ph/0002077", note: "Read the abstract. Five requirements for quantum computation and two for quantum communication, related to the main physical approaches. Also listed in this site's research section." },
  { label: "J. Koch et al., “Charge-insensitive qubit design derived from the Cooper pair box,” Physical Review A 76, 042319 (2007), arXiv:cond-mat/0703002", url: "https://arxiv.org/abs/cond-mat/0703002", note: "Read the abstract. The transmon trades charge sensitivity, which falls exponentially, for anharmonicity, which falls only as a weak power law, keeping enough for selective control. Also listed in this site's research section." },
];

const DEMO = `import numpy as np
from scipy.linalg import expm

X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)

def envelope(shape, u):
    if shape == "square":
        return 1.0
    if shape == "gaussian":
        z = (u - 0.5) * 6
        return np.exp(-0.5 * z * z)
    return np.sin(np.pi * u) ** 2

def mean_envelope(shape, n=2000):
    return np.mean([envelope(shape, (k + 0.5) / n) for k in range(n)])

def pulse(shape, theta, T, eps, delta, steps=2000):
    """Rotation by theta about X in T microseconds. Rates in MHz, times in microseconds."""
    omega = theta / (2 * np.pi * T * mean_envelope(shape)) * (1 + eps)
    U = np.eye(2, dtype=complex)
    dt = T / steps
    for k in range(steps):
        H = 2 * np.pi * (omega * envelope(shape, (k + 0.5) / steps) / 2 * X + delta / 2 * Z)
        U = expm(-1j * H * dt) @ U
    return U

target = expm(-1j * np.pi / 2 * X)

def avg_infidelity(U):
    fp = abs(np.trace(target.conj().T @ U)) ** 2 / 4
    return (2 / 3) * (1 - fp)

# 1. Rabi oscillation against the closed form
omega, delta, t = 10.0, 4.0, 0.03
U = pulse("square", 2 * np.pi * omega * t, t, 0.0, delta)
w = np.hypot(omega, delta)
print("Rabi population", round(abs(U[1, 0]) ** 2, 6), "closed form", round(omega ** 2 / w ** 2 * np.sin(np.pi * w * t) ** 2, 6))

# 2. Amplitude error: the cost does not depend on the shape
for shape in ("square", "gaussian", "sine-squared"):
    s = "hann" if shape == "sine-squared" else shape
    print(shape, "eps = 1%:", avg_infidelity(pulse(s, np.pi, 0.05, 0.01, 0.0)), " pi^2 eps^2 / 6 =", np.pi ** 2 * 0.01 ** 2 / 6)

# 3. Detuning: the cost depends on the shape
for shape in ("square", "gaussian", "hann"):
    print(shape, "delta = 1 MHz, 50 ns:", avg_infidelity(pulse(shape, np.pi, 0.05, 0.0, 1.0)))

# 4. Ramsey and amplification precision against random shots
rng = np.random.default_rng(2)
M, tau, t2 = 1000, 2.0, 5.0
c = np.exp(-(tau / t2) ** 2)
d = 0.25 / tau
p = 0.5 * (1 + c * np.cos(2 * np.pi * d * tau))
est = np.arccos(np.clip((2 * rng.binomial(M, p, 100000) / M - 1) / c, -1, 1)) / (2 * np.pi * tau)
print("Ramsey standard error", est.std(), "formula", 1 / (2 * np.pi * tau * c * np.sqrt(M)))
N, eps = 20, 0.0004
p = 0.5 * (1 + np.sin(N * np.pi * eps))
est = np.arcsin(2 * rng.binomial(M, p, 100000) / M - 1) / (N * np.pi)
print("Amplification standard error", est.std(), "formula", 1 / (N * np.pi * np.sqrt(M)))
`;

const OUT = `Rabi population 0.622145 closed form 0.622145
square eps = 1%: 0.00016447987797348534  pi^2 eps^2 / 6 = 0.00016449340668482266
gaussian eps = 1%: 0.0001644798780921312  pi^2 eps^2 / 6 = 0.00016449340668482266
sine-squared eps = 1%: 0.00016447987808917058  pi^2 eps^2 / 6 = 0.00016449340668482266
square delta = 1 MHz, 50 ns: 0.0066411731094984106
gaussian delta = 1 MHz, 50 ns: 0.0019874142411442364
hann delta = 1 MHz, 50 ns: 0.002480521207251618
Ramsey standard error 0.0029682075995958756 formula 0.002953093876653407
Amplification standard error 0.0005040822961149145 formula 0.0005032921210448703`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
const src = ts.transpileModule(fs.readFileSync("lib/quantum/pulsecal.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.mkdirSync("_chk", { recursive: true });
fs.writeFileSync("_chk/p.mjs", src);
const P = await import(process.cwd() + "/_chk/p.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const PI = Math.PI, X = P.idealX(PI);
const inf = (q) => P.avgInfidelity(X, q);
const pw = (q, n) => { let r = [1, 0, 0, 0]; for (let i = 0; i < n; i++) r = P.qmul(q, r); return r; };
// 1. Rabi table
lab.rabi = [0, 0.25, 0.5, 1, 2].map((r) => { const f = P.rabiFirstMax(10, 10 * r); return { r, w: Math.hypot(10, 10 * r), t_ns: 1000 * f.t, p: f.p }; });
lab.rabi.forEach((x) => console.log(\`1. rabi d/O=\${x.r} freq \${x.w.toFixed(3)} MHz first max \${x.t_ns.toFixed(2)} ns peak \${x.p.toFixed(4)}\`));
lab.rabiP1 = P.rabiP1(10, 4, 0.03);
lab.rabiEps = Math.cos(PI * 0.01 / 2) ** 2;
console.log(\`1. rabiP1(10,4,0.03) \${lab.rabiP1.toFixed(6)}; cos^2(pi*0.01/2) \${lab.rabiEps.toFixed(6)}\`);
// 2. Ramsey
lab.ramsey = [0.1, 0.5, 1, 2, 3.5355, 5, 8].map((t) => ({ t, c: Math.exp(-((t / 5) ** 2)), s_kHz: 1000 * P.ramseySigma(t, 5, 1000) }));
lab.ramsey.forEach((x) => console.log(\`2. ramsey tau=\${x.t} contrast \${x.c.toFixed(4)} sigma \${x.s_kHz.toFixed(3)} kHz\`));
const b = P.ramseyBest(5, 1000), b100 = P.ramseyBest(5, 100);
lab.ramseyBest = { tau: b.tau, s_kHz: 1000 * b.sigma, s100_kHz: 1000 * b100.sigma, k: b.sigma * 5 * Math.sqrt(1000) };
console.log(\`2. best tau \${b.tau.toFixed(4)} us sigma \${(1000 * b.sigma).toFixed(3)} kHz; 100 shots \${(1000 * b100.sigma).toFixed(3)} kHz; constant \${lab.ramseyBest.k.toFixed(4)}\`);
// 3. Amplification
lab.amp = {};
for (const c of [0.9999, 0.999, 0.99]) { lab.amp[c] = { bestN: P.amplifyBestN(c), rows: [2, 10, 50, 100, 500, 1000, 2000].map((n) => ({ n, s: P.amplifySigma(n, c, 1000) })) }; lab.amp[c].best = P.amplifySigma(Math.round(P.amplifyBestN(c)), c, 1000);
  console.log(\`3. c=\${c} bestN \${lab.amp[c].bestN.toFixed(2)} best sigma \${lab.amp[c].best.toExponential(3)} | \` + lab.amp[c].rows.map((r) => \`N=\${r.n}:\${r.s.toExponential(2)}\`).join(" ")); }
lab.amp20 = P.amplifySigma(20, 1, 1000);
console.log(\`3. N=20 c=1 sigma \${lab.amp20.toExponential(4)}\`);
// 4. Pulse shapes
lab.shape = {};
for (const s of ["square", "gaussian", "hann"]) {
  const peak = P.peakRate(s, PI, 0.05);
  const d = [0, 1, 2, 5].map((x) => inf(P.pulse(s, PI, 0.05, 0, x, 400)));
  const e = [0.005, 0.01, 0.02].map((x) => inf(P.pulse(s, PI, 0.05, x, 0, 400)));
  const coef = [0.05, 0.1].map((T) => inf(P.pulse(s, PI, T, 0, 0.1, 2000)) / (0.1 * T) ** 2);
  const coefSmall = inf(P.pulse(s, PI, 0.05, 0, 0.02, 2000)) / (0.02 * 0.05) ** 2;
  lab.shape[s] = { peak, d, e, coef, coefSmall };
  console.log(\`4. \${s} peak \${peak.toFixed(3)} MHz | delta 0,1,2,5: \${d.map((x) => x.toExponential(4)).join(" ")} | eps .5%,1%,2%: \${e.map((x) => x.toExponential(4)).join(" ")} | c(dT)^2 at T=50,100ns d=0.1: \${coef.map((x) => x.toFixed(4)).join(" ")} at d=0.02: \${coefSmall.toFixed(4)}\`);
}
lab.sqT = [0.025, 0.05, 0.1].map((T) => inf(P.pulse("square", PI, T, 0, 1, 400)));
console.log(\`4. square delta=1 at 25,50,100 ns: \${lab.sqT.map((x) => x.toExponential(4)).join(" ")}\`);
lab.sqHalf = inf(P.pulse("square", PI, 0.05, 0, 0.5, 400));
console.log(\`4. square delta=0.5 at 50 ns: \${lab.sqHalf.toExponential(4)}\`);
// 5. Combined and repeated
lab.both = inf(P.pulse("square", PI, 0.05, 0.01, 1, 400));
lab.sum = inf(P.pulse("square", PI, 0.05, 0.01, 0, 400)) + inf(P.pulse("square", PI, 0.05, 0, 1, 400));
console.log(\`5. eps=1% & delta=1MHz \${lab.both.toExponential(4)} sum \${lab.sum.toExponential(4)}\`);
const qa = P.pulse("square", PI, 0.05, 0.01, 0, 400), qd = P.pulse("square", PI, 0.05, 0, 1, 400);
lab.repA = [1, 2, 4, 10, 50].map((n) => P.avgInfidelity(P.idealX(n * PI), pw(qa, n)));
lab.repD = [1, 2, 4, 10].map((n) => P.avgInfidelity(P.idealX(n * PI), pw(qd, n)));
console.log(\`5. amplitude repeats 1,2,4,10,50: \${lab.repA.map((x) => x.toExponential(4)).join(" ")} ratios \${lab.repA.map((x) => (x / lab.repA[0]).toFixed(3)).join(" ")}\`);
console.log(\`5. detuning repeats 1,2,4,10: \${lab.repD.map((x) => x.toExponential(4)).join(" ")} ratios \${lab.repD.map((x) => (x / lab.repD[0]).toFixed(4)).join(" ")}\`);
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `1. rabi d/O=0 freq 10.000 MHz first max 50.00 ns peak 1.0000
1. rabi d/O=0.25 freq 10.308 MHz first max 48.51 ns peak 0.9412
1. rabi d/O=0.5 freq 11.180 MHz first max 44.72 ns peak 0.8000
1. rabi d/O=1 freq 14.142 MHz first max 35.36 ns peak 0.5000
1. rabi d/O=2 freq 22.361 MHz first max 22.36 ns peak 0.2000
1. rabiP1(10,4,0.03) 0.622145; cos^2(pi*0.01/2) 0.999753
2. ramsey tau=0.1 contrast 0.9996 sigma 50.349 kHz
2. ramsey tau=0.5 contrast 0.9900 sigma 10.167 kHz
2. ramsey tau=1 contrast 0.9608 sigma 5.238 kHz
2. ramsey tau=2 contrast 0.8521 sigma 2.953 kHz
2. ramsey tau=3.5355 contrast 0.6065 sigma 2.347 kHz
2. ramsey tau=5 contrast 0.3679 sigma 2.736 kHz
2. ramsey tau=8 contrast 0.0773 sigma 8.138 kHz
2. best tau 3.5355 us sigma 2.347 kHz; 100 shots 7.422 kHz; constant 0.3711
3. c=0.9999 bestN 9999.50 best sigma 2.736e-6 | N=2:5.03e-3 N=10:1.01e-3 N=50:2.02e-4 N=100:1.02e-4 N=500:2.12e-5 N=1000:1.11e-5 N=2000:6.15e-6
3. c=0.999 bestN 999.50 best sigma 2.738e-5 | N=2:5.04e-3 N=10:1.02e-3 N=50:2.12e-4 N=100:1.11e-4 N=500:3.32e-5 N=1000:2.74e-5 N=2000:3.72e-5
3. c=0.99 bestN 99.50 best sigma 2.750e-4 | N=2:5.14e-3 N=10:1.11e-3 N=50:3.33e-4 N=100:2.75e-4 N=500:3.06e-3 N=1000:2.33e-1 N=2000:2.70e+3
3. N=20 c=1 sigma 5.0329e-4
4. square peak 10.000 MHz | delta 0,1,2,5: 2.7978e-14 6.6412e-3 2.6261e-2 1.5146e-1 | eps .5%,1%,2%: 4.1123e-5 1.6448e-4 6.5776e-4 | c(dT)^2 at T=50,100ns d=0.1: 2.6666 2.6663 at d=0.02: 2.6667
4. gaussian peak 24.001 MHz | delta 0,1,2,5: 9.5035e-14 1.9875e-3 7.9160e-3 4.8029e-2 | eps .5%,1%,2%: 4.1126e-5 1.6449e-4 6.5777e-4 | c(dT)^2 at T=50,100ns d=0.1: 0.7961 0.7961 at d=0.02: 0.7961
4. hann peak 20.000 MHz | delta 0,1,2,5: 0.0000e+0 2.4806e-3 9.8739e-3 5.9645e-2 | eps .5%,1%,2%: 4.1123e-5 1.6448e-4 6.5776e-4 | c(dT)^2 at T=50,100ns d=0.1: 0.9938 0.9938 at d=0.02: 0.9938
4. square delta=1 at 25,50,100 ns: 1.6651e-3 6.6412e-3 2.6261e-2
4. square delta=0.5 at 50 ns: 1.6651e-3
5. eps=1% & delta=1MHz 6.8353e-3 sum 6.8057e-3
5. amplitude repeats 1,2,4,10,50: 1.6448e-4 6.5776e-4 2.6284e-3 1.6314e-2 3.3333e-1 ratios 1.000 3.999 15.980 99.188 2026.590
5. detuning repeats 1,2,4,10: 6.6412e-3 1.6366e-4 6.5449e-4 4.0835e-3 ratios 1.0000 0.0246 0.0986 0.6149`;

const CHECK_PY = `import json, sys, math
import numpy as np
from scipy.linalg import expm
from scipy.special import erf
from qiskit.quantum_info import Operator, average_gate_fidelity
lab = json.load(open(sys.argv[1]))
X = np.array([[0, 1], [1, 0]], complex); Z = np.diag([1, -1]).astype(complex)
def env(s, u):
    if s == "square": return 1.0
    if s == "gaussian": z = (u - .5) * 6; return math.exp(-.5 * z * z)
    return math.sin(math.pi * u) ** 2
# exact envelope means: Gaussian cut at +-3 sigma, sine-squared 1/2
mean = {"square": 1.0, "gaussian": math.sqrt(2 * math.pi) / 6 * erf(3 / math.sqrt(2)), "hann": 0.5}
def pulse(s, theta, T, eps, d, steps=4000):
    om = theta / (2 * math.pi * T * mean[s]) * (1 + eps); U = np.eye(2, dtype=complex); dt = T / steps
    for k in range(steps):
        H = 2 * math.pi * (om * env(s, (k + .5) / steps) / 2 * X + d / 2 * Z); U = expm(-1j * H * dt) @ U
    return U
def inf(U, theta=math.pi):
    return 1 - average_gate_fidelity(Operator(U), target=Operator(expm(-1j * theta / 2 * X)))
worst = {}
def cmp(name, a, b):
    r = abs(a - b) / max(abs(b), 1e-300); worst[name] = max(worst.get(name, 0), r); return r
# 1. Rabi closed form vs exponential, table
for row in lab["rabi"]:
    O, d = 10.0, 10.0 * row["r"]; w = math.hypot(O, d); t = 1 / (2 * w)
    U = expm(-1j * 2 * math.pi * (O / 2 * X + d / 2 * Z) * t)
    cmp("rabi peak", row["p"], abs(U[1, 0]) ** 2); cmp("rabi time", row["t_ns"], 1000 * t)
    ts = np.linspace(0, 3 / w, 30001); pops = (O / w) ** 2 * np.sin(np.pi * w * ts) ** 2
    cmp("rabi first max by scan", row["t_ns"], 1000 * ts[np.argmax(pops[: 15001])])
U = expm(-1j * 2 * math.pi * (10 / 2 * X + 4 / 2 * Z) * 0.03); cmp("rabiP1", lab["rabiP1"], abs(U[1, 0]) ** 2)
# 2. Ramsey: sigma by a numerical Fisher information, best tau by a numerical search
def ram_sigma(tau, t2, M):
    c = math.exp(-(tau / t2) ** 2); d = 0.25 / tau; h = 1e-7
    p = lambda dd: .5 * (1 + c * math.cos(2 * math.pi * dd * tau))
    dp = (p(d + h) - p(d - h)) / (2 * h); pp = p(d)
    return 1 / math.sqrt(M * dp * dp / (pp * (1 - pp)))
for row in lab["ramsey"]: cmp("ramsey sigma", row["s_kHz"], 1000 * ram_sigma(row["t"], 5, 1000))
taus = np.linspace(0.01, 10, 200001); best = taus[np.argmin([ram_sigma(t, 5, 1000) for t in taus[::100]]) * 100]
cmp("ramsey best tau (grid 0.005)", lab["ramseyBest"]["tau"], best); cmp("ramsey best sigma", lab["ramseyBest"]["s_kHz"], 1000 * ram_sigma(lab["ramseyBest"]["tau"], 5, 1000))
cmp("ramsey constant sqrt(2e)/2pi", lab["ramseyBest"]["k"], math.sqrt(2 * math.e) / (2 * math.pi))
# 3. Amplification: an ideal pi/2 about X, then N pulses of pi(1+eps) about X, as matrices; contrast c^N; slope by finite difference
def amp_sigma(N, c, M):
    def p(eps):
        U = np.linalg.matrix_power(expm(-1j * math.pi * (1 + eps) / 2 * X), N) @ expm(-1j * math.pi / 4 * X)
        return .5 * (1 + c ** N * (2 * abs(U[1, 0]) ** 2 - 1))
    h = 1e-7; dp = (p(h) - p(-h)) / (2 * h); pp = p(0)
    return 1 / math.sqrt(M * dp * dp / (pp * (1 - pp)))
Y = np.array([[0, -1j], [1j, 0]])
for c, v in lab["amp"].items():
    c = float(c)
    for row in v["rows"]: cmp("amplify sigma", row["s"], amp_sigma(row["n"], c, 1000))
    Ns = np.arange(1, 30000); cmp("amplify best N (integer search)", v["bestN"], Ns[np.argmax(Ns * c ** Ns)])
cmp("amplify N=20", lab["amp20"], amp_sigma(20, 1.0, 1000))
# 4. Pulse shapes with 4,000 steps and Qiskit's average gate fidelity
for s, v in lab["shape"].items():
    cmp("peak rate", v["peak"], math.pi / (2 * math.pi * 0.05 * mean[s]))
    for d, x in zip([1, 2, 5], v["d"][1:]): cmp("detuning infidelity", x, inf(pulse(s, math.pi, 0.05, 0, d)))
    for e, x in zip([0.005, 0.01, 0.02], v["e"]): cmp("amplitude infidelity", x, inf(pulse(s, math.pi, 0.05, e, 0)))
    cmp("amplitude closed form 1-|tr|^2", v["e"][1], (2 / 3) * math.sin(math.pi * 0.01 / 2) ** 2)
    cmp("coefficient c", v["coefSmall"], inf(pulse(s, math.pi, 0.05, 0, 0.02, 8000)) / (0.02 * 0.05) ** 2)
cmp("square coefficient = 8/3", lab["shape"]["square"]["coefSmall"], 8 / 3)
for T, x in zip([0.025, 0.05, 0.1], lab["sqT"]): cmp("square vs length", x, inf(pulse("square", math.pi, T, 0, 1, 50)))
# 5. Combined and repeated
cmp("combined", lab["both"], inf(pulse("square", math.pi, 0.05, 0.01, 1, 50)))
Ua = pulse("square", math.pi, 0.05, 0.01, 0, 50); Ud = pulse("square", math.pi, 0.05, 0, 1, 50)
for n, x in zip([1, 2, 4, 10, 50], lab["repA"]): cmp("repeated amplitude", x, inf(np.linalg.matrix_power(Ua, n), n * math.pi))
for n, x in zip([1, 2, 4, 10], lab["repD"]): cmp("repeated detuning", x, inf(np.linalg.matrix_power(Ud, n), n * math.pi))
for k, v in worst.items(): print(f"{k:38s} worst relative difference {v:.1e}")
print("largest", f"{max(worst.values()):.1e}")`;

const CHECK_PY_OUT = `rabi peak                              worst relative difference 3.5e-16
rabi time                              worst relative difference 0.0e+00
rabi first max by scan                 worst relative difference 1.6e-16
rabiP1                                 worst relative difference 1.8e-16
ramsey sigma                           worst relative difference 2.3e-09
ramsey best tau (grid 0.005)           worst relative difference 2.6e-04
ramsey best sigma                      worst relative difference 3.0e-11
ramsey constant sqrt(2e)/2pi           worst relative difference 1.5e-16
amplify sigma                          worst relative difference 2.6e-05
amplify best N (integer search)        worst relative difference 5.0e-03
amplify N=20                           worst relative difference 3.0e-10
peak rate                              worst relative difference 1.0e-08
detuning infidelity                    worst relative difference 2.0e-05
amplitude infidelity                   worst relative difference 9.5e-05
amplitude closed form 1-|tr|^2         worst relative difference 4.8e-05
coefficient c                          worst relative difference 7.5e-07
square coefficient = 8/3               worst relative difference 1.6e-06
square vs length                       worst relative difference 2.0e-11
combined                               worst relative difference 9.2e-14
repeated amplitude                     worst relative difference 1.2e-10
repeated detuning                      worst relative difference 1.9e-10
largest 5.0e-03`;

export const guides: PulseGuide[] = [
  {
    slug: "what-pulse-calibration-is",
    title: "What pulse calibration is: from a control signal to a rotation",
    summary: "How a microwave or laser pulse becomes a rotation of a qubit, which four numbers have to be tuned, and why every gate is only as good as its calibration.",
    minutes: 6,
    sections: [
      {
        h: "A gate is a pulse",
        p: [
          "On most qubits a single-qubit gate is a pulse of electromagnetic radiation. In a superconducting circuit it is a microwave burst sent down a cable, in a trapped ion or a neutral atom it is a laser or microwave pulse, and in a spin qubit it is a microwave or an electrical burst. In every case the pulse acts on the qubit as a rotation of its Bloch vector. The axis of the rotation is set by the phase of the pulse, and the angle is set by the strength and the length of the pulse.",
          "The designer of a gate therefore does not choose a rotation directly. They choose a waveform, and the physics of the qubit and of everything between the instrument and the qubit turns it into a rotation. Calibration is the process of finding the waveform that gives the rotation that is wanted, and of keeping it correct as the system changes.",
        ],
      },
      {
        h: "Four numbers to tune",
        p: [
          "For a single-qubit gate with a given pulse shape, four numbers have to be right.",
        ],
        list: [
          "The frequency of the drive. It must match the qubit's transition frequency, which depends on the environment and can shift. A mismatch is a detuning δ, and it tilts the rotation axis away from the one that was meant.",
          "The amplitude, or equivalently the length, of the pulse. This sets the rotation angle. An error here, a relative error ε, turns a π rotation into one by π(1 + ε).",
          "The phase of the pulse. This sets the axis of the rotation in the equatorial plane. An error of the phase turns an X rotation into a rotation about a slightly different axis, and phase errors also accumulate when the frame of reference of the drive is not tracked.",
          "The shape of the pulse. Smooth shapes reduce sensitivity to detuning and, on a multi-level qubit, reduce the transitions to other levels.",
        ],
      },
      {
        h: "Worked example: what a gate error of 10⁻⁴ allows",
        p: [
          "For a π pulse on a two-level qubit, an amplitude error ε gives an average gate infidelity of π²ε²/6. This lab shows that this holds for square, Gaussian and sine-squared envelopes alike, and a separate SciPy calculation agrees to 10⁻⁷ at ε = 1 percent. Setting the infidelity to 10⁻⁴ gives ε = 0.78 percent. For 10⁻³ it is ε = 2.5 percent. These are this page's arithmetic from the formula.",
          "A detuning is more demanding, and it depends on the shape. For a 50 ns square π pulse, the infidelity is close to 2.66 (δT)², so a detuning of 0.12 MHz already gives 10⁻⁴. The engine's number for a Gaussian envelope of the same length is 0.80 (δT)², and 0.12 MHz becomes 0.22 MHz for the same budget. For the square pulse the coefficient is exactly 8/3, which the check guide derives. The Gaussian's is an observation from the engine, reproduced by an independent script.",
          "In words: a calibration has to place the amplitude within a fraction of a percent and the frequency within about a hundred kilohertz, to keep one-qubit gate errors at 10⁻⁴. The numbers change with the qubit and the pulse, and the lab lets you move them.",
        ],
      },
      {
        h: "Calibration is a loop, not a step",
        p: [
          "Calibration is done by experiments on the qubit itself. A first experiment measures the qubit frequency, which is a Ramsey experiment. The next measures the amplitude for a π rotation, which is a Rabi experiment. Then come finer experiments that amplify the remaining errors by repeating the gate. The order matters, since an amplitude measurement made with a wrong frequency is biased by the detuning, as the Rabi guide shows. In practice the sequence is run again after each step, because each parameter slightly affects the others.",
          "The parameters also drift. A calibration that was right in the morning can be wrong in the evening. The guide on drift treats the question of how often to recalibrate. Because of this, calibration is part of the running of a quantum computer. Kelly and co-authors, in a preprint listed in the sources, describe a system that orders the calibration experiments as a graph, frequency before the Rabi scan, and revisits steps whose parameters may have drifted.",
        ],
      },
      {
        h: "What the lab covers and does not cover",
        list: [
          "It covers a two-level qubit driven in the rotating frame, with four experiments: Rabi, Ramsey, error amplification and pulse shape.",
          "It does not cover the transmon's third level and the DRAG correction, which are in the Transmon Qubit Lab.",
          "It does not cover two-qubit gate calibration, the readout calibration, or crosstalk between neighbouring qubits.",
          "It does not model pulse distortion by the cables and electronics, which in practice is a main reason for calibration.",
          "It quotes no device numbers. Device calibration results come from the papers and the hardware pages on this site.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Rabi oscillation tab", href: "/pulse-calibration-lab" },
      { label: "Guide: Rabi oscillations and the π pulse", href: "/pulse-calibration-lab#rabi-oscillations-and-the-pi-pulse" },
      { label: "Dictionary: pulse-level control", href: "/dictionary/pulse-level-control" },
    ],
    faq: [
      { q: "Why can't a gate just be designed once?", a: "Because the qubit's frequency, the gain of the cables and amplifiers, and the coupling to the environment change over time and from device to device. The designed waveform has to be adjusted to the actual system." },
      { q: "Is calibration the same as characterisation?", a: "They overlap. Calibration adjusts the control so the gate does what is wanted. Characterisation measures how well it does it, for example by randomized benchmarking, which is covered in the next lab of this series." },
      { q: "Which parameter should be calibrated first?", a: "The frequency, because an amplitude measurement made off resonance is biased. After that the amplitude, then finer corrections." },
      { q: "What is the rotating frame?", a: "A description in which the coordinate system turns at the drive frequency, so a resonant drive looks like a constant field. The lab works in it, and a detuning appears as a constant field along z." },
      { q: "How good must calibration be?", a: "It must keep the calibration-related error below the error from decoherence and other sources. For a target of 10⁻⁴, the lab's arithmetic gives an amplitude within about 0.8 percent and a detuning within about 0.12 MHz for a 50 ns square pulse." },
    ],
    related: ["rabi-oscillations-and-the-pi-pulse", "ramsey-and-frequency-calibration", "calibration-errors-and-gate-fidelity"],
  },
  {
    slug: "rabi-oscillations-and-the-pi-pulse",
    title: "Rabi oscillations and the π pulse: finding the right amplitude",
    summary: "The formula for a driven two-level qubit, how a Rabi experiment finds the π pulse, and how a detuning or an amplitude error shows up in the data.",
    minutes: 6,
    sections: [
      {
        h: "The driven qubit",
        p: [
          "A qubit driven by a resonant field rotates between its two states. In the frame that turns with the drive, the Hamiltonian is H = 2π[(Ω/2) X + (δ/2) Z], in megahertz, where Ω is the Rabi rate set by the drive strength and δ is the detuning of the drive from the qubit. The rotation axis is the vector (Ω, 0, δ), and the rotation rate is √(Ω² + δ²).",
          "A qubit that starts in the lower state |0⟩ and is driven for a time t has a probability of being found in |1⟩ of (Ω² / (Ω² + δ²)) sin²(π √(Ω² + δ²) t). On resonance this is sin²(π Ω t), which reaches 1 at t = 1/(2Ω). That is the π pulse. A SciPy matrix exponential reproduces this formula to six digits in the lab's checks.",
        ],
        formula: ["P(t) = Ω² / (Ω² + δ²) × sin²(π √(Ω² + δ²) t)", "π pulse: t = 1/(2Ω) on resonance"],
      },
      {
        h: "The Rabi experiment",
        p: [
          "To find the π pulse, the experimenter applies the pulse with a series of lengths, or of amplitudes at fixed length, and measures the population each time. The result is a sinusoid. The first maximum marks the π pulse, and the second zero marks the 2π pulse, which should return the qubit to |0⟩. Fitting a sinusoid to the whole curve gives the frequency of the oscillation with more precision than reading off a single maximum.",
          "Sweeping the amplitude is common, because the pulse length is often fixed by the hardware clock. For a pulse shape that is the same at every amplitude, the Rabi rate is proportional to the amplitude, so the population oscillates with the amplitude in the same way as with the length.",
        ],
      },
      {
        h: "Worked example: what a detuning does",
        p: [
          "Take Ω = 10 MHz, for which a resonant π pulse takes 50 ns. The table shows what happens as the detuning grows. At δ = 2.5 MHz, a quarter of Ω, the oscillation is at 10.31 MHz, the first maximum is at 48.5 ns, and the highest population is 0.9412. At δ = 5 MHz it is 0.8000 at 44.7 ns. At δ = 10 MHz the highest population is 0.5000 at 35.4 ns, and at δ = 20 MHz it is 0.2000.",
          "Two things follow. A detuning lowers the peak, so a Rabi curve with a peak below 1 can be a sign of a detuning, though readout error and decay lower it too. And a detuning shortens the apparent π time. A pulse length read off such a curve is wrong for the resonant case, which is why the frequency should be calibrated first.",
        ],
        table: "rabi",
      },
      {
        h: "Worked example: what an amplitude error does",
        p: [
          "Suppose the real drive is 1 percent stronger than assumed. A pulse of the nominal length 1/(2Ω) then rotates by π(1 + ε), and the population is sin²(π(1 + ε)/2) = cos²(πε/2). For ε = 0.01 this is 0.99975. The population differs from 1 by 2.5 × 10⁻⁴, which is easily lost in readout noise of a few percent.",
          "The Rabi experiment therefore finds the amplitude only to a precision set by the signal-to-noise ratio of a single shot, and it is not enough to reach 10⁻⁴ gate errors. A population near a maximum is also flat, with zero slope, which makes the maximum a poor place to measure. The error-amplification guide shows how to do better by repeating the pulse.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Calibrating the amplitude before the frequency. A detuning biases the result, as the table shows.",
          "Reading the π pulse off a single point. Fit the whole curve.",
          "Forgetting decay. A real Rabi curve is damped by relaxation and dephasing during the pulse, so the later maxima are lower. The lab has no damping.",
          "Assuming the Rabi rate is exactly proportional to the amplitude. The lab builds this in. On a device it is something to check, since an amplitude sweep would then show a Rabi frequency that changes along the sweep.",
          "Ignoring the third level of a transmon. A strong, short pulse excites it, which changes the curve. The Transmon Qubit Lab covers this.",
          "Treating the square pulse as the usual pulse. Many experiments use shaped pulses, for which the π pulse is set by the area, not by the length alone.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Rabi tab, set the detuning to 5 MHz", href: "/pulse-calibration-lab" },
      { label: "Lab: Rabi tab, set the amplitude error to 5 percent", href: "/pulse-calibration-lab" },
      { label: "Guide: Ramsey and frequency calibration", href: "/pulse-calibration-lab#ramsey-and-frequency-calibration" },
    ],
    faq: [
      { q: "Why does a detuning make the oscillation faster?", a: "Because the rotation rate is √(Ω² + δ²), which is larger than Ω. The axis also tilts, so the qubit no longer reaches the opposite pole." },
      { q: "What is the difference between a π pulse and a 2π pulse?", a: "A π pulse takes |0⟩ to |1⟩. A 2π pulse returns the qubit to its start, with a sign change of the state that has no effect on a single qubit but matters for a qubit that is part of a larger state." },
      { q: "Can I calibrate the amplitude with the length fixed?", a: "Yes. Sweep the amplitude and fit the sinusoid. For a fixed shape the Rabi rate is proportional to the amplitude." },
      { q: "How precise is a Rabi calibration?", a: "It is limited by shot noise and by the flat top of the curve. It is good for a first calibration, and finer methods are used afterwards." },
      { q: "Is the population exactly 1 after a perfect π pulse?", a: "In the lab, yes. In a real device it is limited by decay during the pulse and by readout error." },
    ],
    related: ["what-pulse-calibration-is", "ramsey-and-frequency-calibration", "error-amplification-and-pulse-trains"],
  },
  {
    slug: "ramsey-and-frequency-calibration",
    title: "Ramsey and frequency calibration: finding the qubit frequency",
    summary: "How a Ramsey experiment measures a detuning, why the best delay is T2*/√2, how precise the answer can be, and how to avoid reading the wrong fringe.",
    minutes: 7,
    sections: [
      {
        h: "The experiment",
        p: [
          "The Ramsey experiment has three steps. A π/2 pulse takes the qubit from |0⟩ to the equator of the Bloch sphere. The qubit then waits for a delay τ with no drive. During the wait it precesses at the difference δ between its own frequency and the frequency of the reference in the control electronics. A second π/2 pulse turns the phase 2πδτ into a population.",
          "For a qubit with a Gaussian decay of its phase, set by the dephasing time T2*, the population of the upper state after the second pulse is P = ½(1 + e^{−(τ/T2*)²} cos(2πδτ)). The experimenter repeats the sequence for a series of delays and fits the fringes. The fringe frequency is |δ|. The sign of δ is not given by one scan, and a common trick is to detune the reference on purpose by a known amount and see whether the fringes speed up or slow down.",
        ],
        formula: ["P(τ) = ½ (1 + exp(−(τ/T2*)²) cos(2π δ τ))"],
      },
      {
        h: "How precise can the answer be?",
        p: [
          "Take a single delay τ and M shots. The population is most sensitive to δ on the steep part of the fringe, where cos(2πδτ) is near zero. There the slope of the population with respect to δ is π τ c, with c = e^{−(τ/T2*)²} the contrast, and the variance of a single shot is 1/4. The standard error of a frequency estimate is then 1/(2π τ c √M). A random-sampling calculation with 100,000 simulated experiments gives 2.97 kHz for τ = 2 µs, T2* = 5 µs and 1,000 shots, against 2.95 kHz from the formula.",
          "The formula shows a trade-off. A longer delay increases the factor τ, and it decreases the contrast c. The product τ e^{−(τ/T2*)²} is largest at τ = T2*/√2, where the contrast is e^{−1/2} = 0.61. The best standard error is then √(2e) / (2π T2* √M) = 0.371 / (T2* √M). This is this page's derivation, and the lab prints it.",
        ],
        formula: ["σδ = 1 / (2π τ c √M), c = exp(−(τ/T2*)²)", "best τ = T2* / √2, best σδ = 0.371 / (T2* √M)"],
      },
      {
        h: "Worked example: T2* = 5 µs and 1,000 shots",
        p: [
          "The table lists the standard error for several delays. At τ = 0.1 µs it is 50 kHz, at 1 µs it is 5.2 kHz, at 2 µs it is 2.95 kHz, and at the best delay of 3.54 µs it is 2.35 kHz. At 5 µs, where the contrast has dropped to 0.37, it has risen again to 2.74 kHz, and at 8 µs it is 8.1 kHz. With 100 shots instead of 1,000 the best value is 7.4 kHz, which is √10 larger.",
          "How good is 2.35 kHz? For a 50 ns square π pulse the engine gives an infidelity of 2.66 (δT)². With δ = 0.00235 MHz and T = 0.05 µs this is 3.7 × 10⁻⁸, which is completely negligible. The precision of a single Ramsey scan is much better than needed for gate errors at the 10⁻⁴ level. The limit on the frequency is therefore not the measurement, as the guide on drift explains, and the frequency changes with time.",
        ],
        table: "ramsey",
      },
      {
        h: "Avoiding the wrong fringe",
        p: [
          "A population at a single delay τ is the same for δ and for δ + k/τ, with k a whole number, because the fringe repeats. If the starting guess is only known to within a few megahertz, a long delay can lock onto the wrong fringe. The usual remedy is a ladder of delays. A first, very short delay has a period longer than the uncertainty, so it picks the right range, if coarsely. Each later delay is several times longer than the one before, and it refines the estimate within the range left by the previous one.",
          "The lab prints the set of detunings that look the same at the delay you choose. At τ = 1 µs they are spaced 1 MHz apart. A ladder of 0.1, 0.5, 2.5 and 12.5 µs, with a factor of five between steps, would remove the ambiguity for a start uncertainty of up to about 5 MHz. These numbers are an illustration from this page's arithmetic and not a recipe.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Measuring on the flat part of the fringe. Pick delays that put the population near one half, or detune the reference so the fringe is stepped through.",
          "Ignoring drift during the scan. The model assumes the frequency is constant while the scan runs. Real scans take minutes, and a slow drift distorts the fringes.",
          "Treating T2* as fixed. It changes with the noise environment, so a value from last week may not hold today.",
          "Forgetting that the standard error is a shot-noise limit. Readout error and imperfect π/2 pulses raise it.",
          "Using a Ramsey fit with the wrong decay law. The Gaussian is right for static noise. Other noise gives other shapes, and a fit with the wrong shape biases T2* but usually not the frequency.",
        ],
        callout: "The measurement of the frequency is rarely the problem. A single Ramsey scan can find it to a few kilohertz, and the real difficulty is that it moves, so the question that matters is how fast, and how often to measure again.",
      },
    ],
    tryIt: [
      { label: "Lab: Ramsey tab, move the delay to the best value", href: "/pulse-calibration-lab" },
      { label: "Lab: Ramsey tab, set the detuning to 2 MHz and watch the fringes", href: "/pulse-calibration-lab" },
      { label: "Guide: Drift and recalibration", href: "/pulse-calibration-lab#drift-and-recalibration" },
    ],
    faq: [
      { q: "Why is it called Ramsey?", a: "After Norman Ramsey, whose 1950 paper in Physical Review analysed oscillating fields applied at the entrance and the exit of a molecular beam apparatus. Its abstract reports a resonance 0.6 times as wide as the older method's. The paper is in the sources." },
      { q: "Does Ramsey give the sign of the detuning?", a: "Not from one scan. A deliberate known offset of the reference frequency breaks the symmetry." },
      { q: "What does the contrast at the best delay mean?", a: "At T2*/√2 the contrast is 0.61. Longer delays have more sensitivity per shot and less contrast, and this is the best compromise." },
      { q: "How many shots are needed?", a: "The standard error falls as 1/√M. For 1 kHz at T2* = 5 µs, the formula gives M = (0.371/(5 × 0.001))² = 5,500 shots. This is this page's arithmetic." },
      { q: "Is a Ramsey scan the same as measuring T2*?", a: "The same scan gives both. The fringe frequency is the detuning and the decay of the fringes is T2*." },
    ],
    related: ["rabi-oscillations-and-the-pi-pulse", "drift-and-recalibration", "error-amplification-and-pulse-trains"],
  },
  {
    slug: "error-amplification-and-pulse-trains",
    title: "Error amplification and pulse trains: seeing a 0.01 percent error",
    summary: "How repeating a pulse N times multiplies a small rotation error by N, the best number of repetitions, and the limit set by the signal that is lost on the way.",
    minutes: 7,
    sections: [
      {
        h: "The idea",
        p: [
          "A rotation that is 0.1 percent wrong changes a population by only about 2.5 × 10⁻⁶ if the qubit sits near a pole, and no readout can see that. Repeating the pulse turns the same small error into a large one. If a pulse rotates by π(1 + ε) instead of π, then N such pulses rotate by Nπ(1 + ε), and the error in the angle is Nπε. A readout then sees a population change that grows with N. This is error amplification, and it is the main way to calibrate a pulse to a precision beyond what a single pulse can show.",
          "The sequence of the lab is an ideal π/2 pulse followed by N pulses of angle π(1 + ε), with N even. After the π/2 pulse the qubit is on the equator. The following π pulses flip it back and forth, and the small error adds up as a rotation about the same axis. The population of the upper state is ½(1 + sin(Nπε)). Near ε = 0 it changes linearly with ε and with a slope of Nπ/2, and it is on the steepest part of the curve, not on the flat top as in a Rabi experiment.",
        ],
        formula: ["P(N, ε) = ½ (1 + c^N sin(N π ε)), N even", "slope at ε = 0: N π c^N / 2"],
      },
      {
        h: "How precise is it?",
        p: [
          "With M shots, the population at the steep point has a variance of 1/4 per shot, so the standard error of ε is 1/(Nπ c^N √M), where c is the contrast kept at each pulse. This is the same argument as for the Ramsey experiment. A random-sampling calculation with 100,000 simulated experiments gives 5.04 × 10⁻⁴ for N = 20 and 1,000 shots without contrast loss, against 5.03 × 10⁻⁴ from the formula.",
          "The factor N in the denominator is the gain. The factor c^N is the price. The product N c^N is largest at N = −1/ln c, which is about 1/(1 − c) for c near 1. If every pulse keeps 99.9 percent of the contrast, the best N is 999 and the standard error with 1,000 shots is 2.7 × 10⁻⁵. Both are this page's derivation, and the lab prints them.",
        ],
      },
      {
        h: "Worked example: c = 0.999 and 1,000 shots",
        p: [
          "The table gives the standard error for several N and three values of c. For c = 0.999 it is 5.0 × 10⁻³ at N = 2, 1.0 × 10⁻³ at N = 10, 2.1 × 10⁻⁴ at N = 50, 1.1 × 10⁻⁴ at N = 100 and 3.3 × 10⁻⁵ at N = 500. It reaches its minimum of 2.7 × 10⁻⁵ at N = 1,000 and rises again to 3.7 × 10⁻⁵ at 2,000. The best N is 184 times better than N = 2.",
          "For c = 0.99 the best N is 99 and the best standard error is 2.7 × 10⁻⁴. For c = 0.9999 it is N = 9,999. The cleaner the pulses, the more repetitions pay off, and the more precisely the amplitude can be set. This is also a way to think about what the contrast loss per pulse means: it is the quantity that limits how well the gate can be tuned.",
        ],
        table: "amplify",
      },
      {
        h: "The catch: the signal wraps",
        p: [
          "The sine in the formula is unambiguous only while Nπ|ε| stays below π/2, so |ε| must be below 1/(2N). At N = 1,000 this is 0.05 percent. If the amplitude is off by more than that, the signal wraps around and an estimate from one N alone can be wrong by a whole number of periods. One way out, which this page suggests by analogy with the Ramsey delays, is a ladder of N: a small N finds the coarse value, and each larger N refines it within the range that the previous one left.",
          "A related point is that the lab's sequence uses an ideal π/2 pulse at the start. A real π/2 pulse has its own error, which shifts the starting point of the sine and biases the estimate. Variants of the sequence that cancel this are used in practice, and the lab does not model them.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Using too many pulses. Past the best N, the signal dies faster than the slope grows, and the error gets worse.",
          "Assuming the contrast loss is the same for every pulse. The lab does so. Real losses include decay, leakage and drift, and they are not always a constant factor per pulse.",
          "Reading the amplified error as the error of a single gate in a computation. The sequence measures the coherent part of the amplitude error. Random errors behave differently, as the next lab on randomized benchmarking shows.",
          "Forgetting that other errors also amplify. A detuning or a phase error adds up too, and a train that is sensitive to amplitude can be affected by the others. Separate sequences are used for each.",
          "Counting shots without counting the time. Long sequences take longer per shot, and the precision per second, not per shot, is what limits a calibration.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Error amplification tab, find the best N", href: "/pulse-calibration-lab" },
      { label: "Lab: Error amplification tab, set the loss per pulse to 0.01 percent", href: "/pulse-calibration-lab" },
      { label: "Dictionary: randomized benchmarking", href: "/dictionary/randomized-benchmarking" },
    ],
    faq: [
      { q: "Why does the π/2 pulse come first?", a: "It puts the qubit on the equator, where the readout is most sensitive to a small rotation. Starting from a pole, a small rotation changes the population only at second order." },
      { q: "Why must N be even?", a: "With an even number of π pulses the ideal sequence ends where it started, on the equator, and the signal has the form ½(1 + sin(Nπε)). For odd N the ideal sequence ends on the opposite side of the equator and the sign of the signal is reversed." },
      { q: "What is the best N for a given pulse train?", a: "−1/ln c, where c is the fraction of contrast kept per pulse. For c = 0.999 it is 999." },
      { q: "Can error amplification measure frequency errors?", a: "Yes, with different sequences. The Ramsey experiment is the simplest, and the lab covers it in its own tab." },
      { q: "Is this the same as randomized benchmarking?", a: "No. Amplification measures a systematic error by making it add up. Randomized benchmarking measures an average error by making random gates, and it is not sensitive to the same details. They are used together." },
    ],
    related: ["rabi-oscillations-and-the-pi-pulse", "ramsey-and-frequency-calibration", "calibration-errors-and-gate-fidelity"],
  },
  {
    slug: "pulse-shape-and-detuning-sensitivity",
    title: "Pulse shape and detuning sensitivity: why smooth pulses help",
    summary: "How the envelope of a π pulse changes its sensitivity to detuning but not to amplitude errors, what it costs in peak drive, and where the lab's two-level model stops.",
    minutes: 7,
    sections: [
      {
        h: "Same rotation, different envelope",
        p: [
          "A π pulse needs a certain area, the integral of the Rabi rate over time, which is half a turn. The same area can be delivered by a square pulse, which is constant for the length of the pulse, or by a pulse that rises and falls smoothly. The lab compares three: a square pulse, a Gaussian envelope cut at three standard deviations on each side, and a sine-squared envelope. The pulse length is the same for all three, and the amplitude of each is set so that the area gives exactly a π rotation.",
          "A smooth pulse delivers the same area with a higher peak, because the drive is weaker at the start and the end. For a 50 ns π pulse the square pulse needs a Rabi rate of 10 MHz. The sine-squared pulse needs 20 MHz at its peak, and the Gaussian needs 24 MHz. This is what the lab prints as the peak rate.",
        ],
      },
      {
        h: "What changes and what does not",
        p: [
          "The cost of an amplitude error does not depend on the shape. An amplitude error ε scales the whole pulse, and so it scales the area, whatever the envelope. The lab gives 1.645 × 10⁻⁴ for ε = 1 percent for all three, which is π²ε²/6, and a SciPy calculation with 2,000 steps per pulse gives the same number to eight digits.",
          "The cost of a detuning does depend on the shape. For a 50 ns pulse the average gate infidelity at δ = 1 MHz is 6.6 × 10⁻³ for the square pulse, 2.5 × 10⁻³ for the sine-squared pulse and 2.0 × 10⁻³ for the Gaussian. At δ = 2 MHz the numbers are 2.6 × 10⁻², 9.9 × 10⁻³ and 7.9 × 10⁻³. At 5 MHz they are 0.15, 0.060 and 0.048. The Gaussian is about 3.3 times better than the square pulse at small detuning.",
        ],
        table: "pulse",
      },
      {
        h: "Scaling with the length",
        p: [
          "For a small detuning the infidelity follows c (δT)², and the engine gives c = 2.66 for the square pulse, 0.99 for the sine-squared pulse and 0.80 for the Gaussian. The value of c does not change when T and δ change as long as δT is small, which the engine confirms for T = 50 and 100 ns. For the square pulse the coefficient is exactly 8/3, from a short derivation in the check guide. The other two are numbers from the engine, which an independent Python script reproduces to six digits.",
          "The scaling with T² has a practical meaning. At a fixed detuning, a pulse that is half as long has a quarter of the error. At δ = 1 MHz the square pulse has 1.7 × 10⁻³ at 25 ns, 6.6 × 10⁻³ at 50 ns and 2.6 × 10⁻² at 100 ns. A short pulse has a broad spectrum, and the detuning is small compared with its width. This is one reason why single-qubit gates in many systems are made as short as other limits allow.",
        ],
      },
      {
        h: "Worked example: a budget",
        p: [
          "Take a target of 10⁻⁴ for the detuning part of the error, for a 50 ns pulse. From c (δT)² = 10⁻⁴, δ = √(10⁻⁴/c)/T. For the square pulse this is 0.12 MHz, for the sine-squared pulse 0.20 MHz and for the Gaussian 0.22 MHz. Frequency knowledge to within about a tenth of a megahertz is enough for the square pulse, and about twice that for the smoother shapes. These are this page's arithmetic from the engine's coefficients.",
          "The Ramsey guide shows that a single scan can find the frequency to a few kilohertz, so the detuning budget is not the hard part at the moment of calibration. It becomes the hard part when the frequency drifts, as the drift guide shows, and when the same pulse has to work for several qubits whose frequencies are not all known equally well.",
        ],
      },
      {
        h: "Where the model stops",
        list: [
          "A two-level qubit. A transmon has a third level, and the strong, short pulses that are good against detuning excite it. The Transmon Qubit Lab treats this, and its DRAG correction, which is why a shaped pulse alone is not the full story.",
          "A bandwidth limit. The electronics and the cables filter a short pulse, and the lab assumes a perfect pulse arrives at the qubit.",
          "A drive that is limited in amplitude. A higher peak rate may not be available, and the shape that is best at fixed length may not be best at fixed peak.",
          "Other pulses. The Vandersypen–Chuang review in the sources describes composite pulses, such as BB1, that cancel amplitude and off-resonance errors, and the DRAG paper of Motzoi and co-authors adds a correction against leakage. The lab covers three simple shapes only.",
          "The cutoff of the Gaussian. The lab cuts it at three standard deviations on each side, and a different cutoff changes the numbers.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Pulse shape tab, compare the three curves at 50 ns", href: "/pulse-calibration-lab" },
      { label: "Lab: Pulse shape tab, change the length to 25 ns", href: "/pulse-calibration-lab" },
      { label: "Lab: Transmon Qubit Lab, DRAG on the drive tab", href: "/transmon-lab" },
    ],
    faq: [
      { q: "Why does a smooth pulse tolerate detuning better?", a: "A sharp edge contains a wide range of frequencies, and a detuning acts on the pulse over its whole length. In the lab's numbers the smooth shapes have a detuning coefficient 2.7 to 3.3 times lower than the square pulse. The square pulse's coefficient, 8/3, is derived in the check guide, and the smooth ones are computed, not derived." },
      { q: "Why is the amplitude error independent of the shape?", a: "Because it scales the whole envelope, so the rotation angle is multiplied by the same factor for any shape, and the rotation about X by a wrong angle has the same cost." },
      { q: "Is shorter always better?", a: "Against detuning, yes. Against leakage to a third level, no. A short pulse is broader in frequency and excites other transitions. The Transmon Qubit Lab shows this." },
      { q: "Which shape is used in practice?", a: "This page does not survey devices. The DRAG paper in the sources compares its correction with the best smooth shapes for superconducting qubits, and the NMR review lists Gaussian shapes among those with an analytic form." },
      { q: "What does average gate infidelity mean here?", a: "Two thirds of the process infidelity 1 − |Tr(U_ideal† U)|²/4, which is the average over all input states for a single qubit." },
    ],
    related: ["rabi-oscillations-and-the-pi-pulse", "calibration-errors-and-gate-fidelity", "drift-and-recalibration"],
  },
  {
    slug: "calibration-errors-and-gate-fidelity",
    title: "Calibration errors and gate fidelity: how errors add up",
    summary: "The formulas that connect an amplitude error and a detuning to gate infidelity, why small errors add, why coherent errors accumulate faster than random ones, and what a repeated gate does.",
    minutes: 7,
    sections: [
      {
        h: "Process fidelity and average fidelity",
        p: [
          "The lab scores a single-qubit gate by comparing its rotation with the ideal one. If the two are written as unit quaternions, the process fidelity is the square of their dot product, which equals |Tr(U_ideal† U)|²/4. The average gate fidelity, which is the average over all pure input states, is related to it by F_avg = (2 F_proc + 1)/3 for a single qubit. The average infidelity is therefore two thirds of the process infidelity. This is a standard relation, and the engine uses it.",
          "Two fidelities for the same gate are not the same number. A paper that quotes 99.9 percent should say which one it means, and this is one of the questions in the checklist on the lab page. For the same gate the process infidelity is 1.5 times the average one.",
        ],
        formula: ["F_avg = (2 F_proc + 1) / 3", "average infidelity = (2/3) × process infidelity"],
      },
      {
        h: "The two basic errors",
        p: [
          "An amplitude error ε in a π pulse rotates the qubit by π(1 + ε) instead of π. The process fidelity is cos²(πε/2), so the average infidelity is close to π²ε²/6. At ε = 1 percent this is 1.645 × 10⁻⁴, at 2 percent 6.58 × 10⁻⁴ and at 0.5 percent 4.1 × 10⁻⁵. The lab's engine and a SciPy calculation both give these numbers, and the closed form is a small-ε result.",
          "A detuning δ tilts the rotation axis. For a 50 ns square pulse the lab's engine gives 1.7 × 10⁻³ at 0.5 MHz, 6.6 × 10⁻³ at 1 MHz and 2.6 × 10⁻² at 2 MHz, which scales as (δT)² for small values. With both errors present, ε = 1 percent and δ = 1 MHz, the infidelity is 6.84 × 10⁻³, against a sum of 6.81 × 10⁻³ for the two taken separately. For small coherent errors, the infidelities add to within about half a percent in this example, and the lab does not claim that this holds in general.",
        ],
      },
      {
        h: "Coherent errors build up fast",
        p: [
          "An amplitude error is a coherent error, a small rotation that is the same every time. Repeating a gate with such an error adds the small rotation again each time, and the angle error grows as N, so the infidelity grows as N². The engine gives 1.64 × 10⁻⁴ for one π pulse with ε = 1 percent, and 6.58 × 10⁻⁴ for two, which is 4.00 times larger. It gives 2.63 × 10⁻³ for four, which is 16.0 times larger, and 1.63 × 10⁻² for ten, which is 99 times larger. At 50 pulses the accumulated angle error is Nπε = π/2, a quarter turn, and the infidelity is 0.33.",
          "A random error behaves differently. If each gate has a different random error of the same size, the errors add as independent steps and the infidelity grows as N. This is the reason that amplification is a good method for coherent errors, and it is why a benchmark that averages over random sequences gives a different number from one that repeats a single gate.",
        ],
      },
      {
        h: "Worked example: a detuning in a train",
        p: [
          "A detuning does not always add up. Take a 50 ns square π pulse with δ = 1 MHz and repeat it. The engine gives an infidelity for two pulses that is 0.025 times the single-pulse value, 0.099 times for four, and 0.61 times for ten. The second π pulse flips the qubit, so the Z-direction error of the first is largely undone by the second, as in a spin echo. The error then builds up again slowly.",
          "The point is that a repeated-gate test of a gate with a detuning error can look better than the single gate, while the same test of an amplitude error looks much worse. A test that repeats a single gate N times is sensitive to some errors and blind to others. A calibration routine must therefore use the right sequence for each parameter, which is the reason there is a Rabi sequence, a Ramsey sequence and an amplification sequence in this lab.",
        ],
      },
      {
        h: "Budgets",
        p: [
          "Suppose the target is a single-qubit infidelity of 10⁻⁴ and the calibration part is allowed a quarter of it, 2.5 × 10⁻⁵. For the amplitude, ε = √(6 × 2.5 × 10⁻⁵/π²) = 0.39 percent. For the detuning of a 50 ns square pulse, δ = √(2.5 × 10⁻⁵/2.66)/0.05 µs = 0.061 MHz, and for the Gaussian of the lab 0.11 MHz. These are this page's arithmetic from the formulas above and the engine's coefficients.",
          "The rest of the budget goes to decay during the pulse, to leakage, to pulse distortion and to the errors of the control electronics. The lab does not model these, and it does not claim a split. It claims only that the calibration part has to be kept small and that the error of the calibration measurement itself, which is shot-noise limited and small, as the Ramsey and amplification guides show, is rarely the limit.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Quoting a fidelity without saying whether it is the average or the process one.",
          "Assuming that errors always add. They add for small independent errors, as in the example, and they can interfere when they are coherent in the same direction.",
          "Judging a gate from a single repetition. Different errors respond differently to repetition, as the detuning example shows.",
          "Using the closed form π²ε²/6 for a large ε. It is a small-ε result.",
          "Forgetting that the lab has no decay, so its fidelities are the calibration part only.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Pulse shape tab, set the amplitude error to 1 percent", href: "/pulse-calibration-lab" },
      { label: "Lab: Error amplification tab", href: "/pulse-calibration-lab" },
      { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
    ],
    faq: [
      { q: "Why is the average infidelity two thirds of the process infidelity?", a: "For a qubit, the average over input states of the state fidelity is (2 F_proc + 1)/3, so the infidelity is 2/3 of the process infidelity. The factor depends on the dimension." },
      { q: "Do the lab's numbers include decay?", a: "No. They are the calibration part only. A real gate also has an error from decay, which depends on the pulse length and on T1 and T2." },
      { q: "Why does an amplitude error grow as N²?", a: "Because each pulse adds the same small rotation, so the angle error grows as N, and the infidelity depends on the square of the angle error." },
      { q: "Does a calibrated gate have zero error?", a: "Only in the model. A real calibration leaves a small error set by its precision, and the error moves with drift." },
      { q: "Where does randomized benchmarking come in?", a: "It measures the average error of a gate over random sequences, including the incoherent parts. The next lab in this series covers it." },
    ],
    related: ["pulse-shape-and-detuning-sensitivity", "error-amplification-and-pulse-trains", "drift-and-recalibration"],
  },
  {
    slug: "drift-and-recalibration",
    title: "Drift and recalibration: how long does a calibration last?",
    summary: "How a slowly moving qubit frequency or drive gain turns a good calibration into a bad one, how to turn a gate budget into a time between recalibrations, and what recalibration costs.",
    minutes: 6,
    sections: [
      {
        h: "Why parameters move",
        p: [
          "A qubit is calibrated at one moment, and the world keeps moving. The frequency of a qubit can change because of slow changes in its environment, such as temperature, magnetic fields or the charge and spin environment near it. The gain of the cables and amplifiers in the control chain changes with temperature too. A pulse that was exactly a π pulse in the morning is slightly wrong in the afternoon. I do not give a figure for how fast this happens, because it depends on the device and on the setup, and the lab models no particular device.",
          "What the lab does give is the other half of the question: how much error a given drift costs. With that, any drift rate that you measure on your own system can be turned into a time between recalibrations.",
        ],
      },
      {
        h: "From a budget to a time",
        p: [
          "The steps are simple. Choose a budget for the drift part of the gate error, for example 10⁻⁴. The infidelity from a detuning is c (δT)², with c = 2.66 for a square 50 ns pulse and 0.80 for the Gaussian of the lab. The largest tolerable detuning is therefore δmax = √(budget/c)/T, which is 0.12 MHz for the square pulse and 0.22 MHz for the Gaussian. For an amplitude drift the tolerable error is ε = √(6 × budget/π²) = 0.78 percent. Dividing the tolerable offset by the drift rate gives the time. These are this page's arithmetic.",
          "To be concrete, and only as a hypothetical rate, suppose the frequency drifts by 20 kHz per hour. A tolerance of 0.12 MHz is reached after 6 hours, and a tolerance of 0.22 MHz after 11 hours. The Gaussian pulse of the lab therefore lets the frequency go almost twice as long between measurements. Because the error is quadratic in the offset, halving the tolerance means recalibrating in half the time, but it cuts the allowed error by a factor of four.",
        ],
        formula: ["δmax = √(budget / c) / T, c = 2.66 (square), 0.99 (sine-squared), 0.80 (Gaussian)", "time between recalibrations = δmax / drift rate"],
      },
      {
        h: "The cost of measuring",
        p: [
          "Recalibration takes time on a machine that could be computing. A Ramsey scan with 1,000 shots at T2* = 5 µs reaches 2.35 kHz, as the table of the Ramsey guide shows, which is far below the 120 kHz tolerance. The measurement is therefore easy to make precise enough, and the cost is the wall-clock time of running it, plus the time for the programs that tune the rest of the system. At a repetition time of, say, 100 µs per shot, 1,000 shots take 0.1 seconds. The repetition time is an assumption of this page and not a property of any device, and the actual time of a calibration is dominated by overheads that the lab does not model.",
          "The precision that is required is therefore not a reason to measure more often or less often. The reasons are the drift rate and the sensitivity of the gate. A pulse that is tolerant of detuning can be recalibrated less often, which is a second reason for the shaped pulses of the previous guide.",
        ],
      },
      {
        h: "Worked example: two qubits, one pulse",
        p: [
          "Imagine two qubits driven by the same square 50 ns pulse, with the same Rabi rate, whose frequencies drift independently. A gate budget of 10⁻⁴ per qubit lets each go off by 0.12 MHz. If one qubit's frequency is known only to 0.12 MHz and the other to 0.06 MHz, the first contributes 10⁻⁴ and the second 2.5 × 10⁻⁵, and the mean is 6.3 × 10⁻⁵. The qubit that has drifted most sets the worst case, and for a computation the worst case, not the mean, is usually what decides the result. This is this page's arithmetic from the quadratic law.",
          "For a large machine, this is a scaling problem. The number of parameters grows with the number of qubits, each drifts, and the time to measure all of them grows too. Kelly and co-authors, in the sources, write that manual calibration does not scale past a few dozen qubits and describe an automated system that orders the experiments and revisits those that drift. The lab does not model such a scheduler.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Assuming the drift is linear. The lab's arithmetic uses a constant rate for illustration, and real drift can be erratic, with jumps.",
          "Mixing up the drift of the frequency with the drift of the amplitude. They have different tolerances and need different experiments.",
          "Recalibrating a single parameter and ignoring the others. The parameters are coupled, as the first guide said.",
          "Treating a calibration measurement as exact. It has an error, and it is part of the budget, though a small one here.",
          "Using the tolerances of this lab for a real device. They are for a two-level qubit with an ideal square or smooth pulse, and the lab has no decay or leakage.",
        ],
        callout: "A rule from this arithmetic: the time between recalibrations is the tolerable offset divided by the drift rate. A shaped pulse raises the tolerable offset, and a faster pulse raises it further, since the error scales as (δT)². Both lengthen the time without any extra measurement.",
      },
    ],
    tryIt: [
      { label: "Lab: Pulse shape tab, find the detuning at which each curve crosses 10⁻⁴", href: "/pulse-calibration-lab" },
      { label: "Guide: Pulse shape and detuning sensitivity", href: "/pulse-calibration-lab#pulse-shape-and-detuning-sensitivity" },
      { label: "Dictionary: coherence time", href: "/dictionary/coherence-time" },
    ],
    faq: [
      { q: "How often do real devices recalibrate?", a: "It depends on the device and the setup, and this lab does not give a number. Measure the drift on your own system and use the arithmetic above." },
      { q: "Why does a faster pulse tolerate a larger detuning?", a: "Because the error is c (δT)². Halving T allows δ to double for the same error." },
      { q: "Is recalibration done while computing?", a: "This page has no source on how machines share time between calibration and computing, and the lab does not model it." },
      { q: "Does a Ramsey scan need to be repeated at every recalibration?", a: "A single scan is usually enough to update the frequency. The lab's numbers show that its precision is far below the tolerance." },
      { q: "What if the amplitude and frequency both drift?", a: "Both errors add for small values, as the calibration-errors guide shows. The budget is shared between them." },
    ],
    related: ["ramsey-and-frequency-calibration", "pulse-shape-and-detuning-sensitivity", "calibration-errors-and-gate-fidelity"],
  },
  {
    slug: "reproduce-the-pulse-calibration-lab-in-python",
    title: "Reproduce the pulse-calibration lab in Python with SciPy",
    summary: "A short script that rebuilds the lab's Rabi, pulse-shape, Ramsey and amplification results from a step-by-step matrix exponential and random shots, with its output.",
    minutes: 7,
    sections: [
      {
        h: "Why check the lab against a different method",
        p: [
          "The lab stores each rotation as a unit quaternion and multiplies many small rotations together. That is fast and compact, and it is also an unusual way to write a qubit calculation, so an error in a sign or in the order of the products could hide in it. A matrix exponential of the same Hamiltonian, step by step, is the conventional method and it is independent of the quaternion code. If the two agree, the engine is right.",
          "The script below needs NumPy and SciPy. It builds the Hamiltonian H = 2π[(Ω(t)/2) X + (δ/2) Z] in megahertz and microseconds, exponentiates it for each small step, multiplies the steps, and compares the results with the closed forms and with the lab's numbers. The last block replaces the formulas for the precision of the Ramsey and amplification experiments with random shots.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "pulse_check.py", code: DEMO }],
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide. The random part uses a fixed seed, so a rerun gives the same numbers on the same library versions.",
        ],
        code: [{ title: "Output", code: OUT }],
      },
      {
        h: "What each part does",
        p: [
          "The function envelope gives the three shapes on a scale from 0 to 1 for the position in the pulse. The function pulse sets the peak Rabi rate so that the area gives the requested rotation, then multiplies in the amplitude error, and applies 2,000 short steps. Each step is the matrix exponential of the Hamiltonian at the middle of the step. The order is right to left, with each new step on the left of the product, because later operations act after earlier ones.",
          "The function avg_infidelity compares the result with an ideal π rotation about X, computes the process fidelity |Tr(U_ideal† U)|²/4, and returns two thirds of the infidelity. The lab does the same through the dot product of quaternions.",
          "In the random-shot block the detuning and the amplification error are chosen so that the signal sits on the steepest part of the curve, where the formulas apply. The script then draws 100,000 simulated experiments of 1,000 shots, converts each to an estimate of the parameter and takes the spread of the estimates.",
        ],
      },
      {
        h: "How to read it",
        list: [
          "The first line is the Rabi population with a detuning, from the matrix exponential and from the closed form. They agree to six digits.",
          "The next three lines show that an amplitude error of 1 percent costs 1.6448 × 10⁻⁴ for all three shapes, slightly below π²ε²/6 because that formula is the small-ε limit. The lab's engine gives 1.6448 × 10⁻⁴ as well.",
          "The next three lines give the detuning cost, which differs by shape. The square pulse costs 6.64 × 10⁻³, the sine-squared pulse 2.48 × 10⁻³ and the Gaussian 1.99 × 10⁻³, which are the table values of the lab.",
          "The Ramsey standard error from random shots is 2.97 × 10⁻³ MHz against 2.95 × 10⁻³ MHz from the formula, which is within about half a percent. The sampling error of the spread itself is about 0.2 percent for 100,000 repetitions, and an earlier run with another seed gave 2.952 × 10⁻³ against 2.953 × 10⁻³, so the gap is of the size of random variation.",
          "The amplification standard error is 5.04 × 10⁻⁴ against 5.03 × 10⁻⁴ from the formula.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change the number of steps from 2,000 to 100 and see how the gate infidelities change. The Gaussian and sine-squared pulses need more steps than the square pulse.",
          "Add a third level with an anharmonicity and see leakage appear for short Gaussian pulses. The Transmon Qubit Lab does this.",
          "Replace the fixed detuning with a random one drawn for each run and compare the average with the Ramsey formula for a Gaussian decay.",
          "Apply the pulse N times and reproduce the coherent growth of the amplitude error: 4 times for N = 2, 16 times for N = 4, 99 times for N = 10.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Using hertz and seconds in one place and megahertz and microseconds in another. The 2π converts a frequency in megahertz to an angle per microsecond.",
          "Taking the step order from left to right. The product must put the latest step on the left.",
          "Using too few steps for a shaped pulse. The result then depends on the step count.",
          "Treating the check as validation of the physics. It shows that the lab solves its model correctly. It does not show that the model describes a device.",
          "Expecting random-shot results to match to many digits. A spread of a few tenths of a percent is normal.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Pulse shape tab", href: "/pulse-calibration-lab" },
      { label: "Lab: compare with the Ramsey tab", href: "/pulse-calibration-lab" },
      { label: "Guide: Calibration errors and gate fidelity", href: "/pulse-calibration-lab#calibration-errors-and-gate-fidelity" },
    ],
    faq: [
      { q: "Do I need SciPy?", a: "Yes, for the matrix exponential. A two-by-two exponential can also be written by hand, which is what the quaternion code of the lab amounts to." },
      { q: "How long does the script take?", a: "A few seconds on an ordinary computer. The step-by-step exponentials of the three shapes are the slowest part." },
      { q: "Why does the closed form differ slightly from the simulation?", a: "The closed form π²ε²/6 is the small-ε limit. At ε = 1 percent the difference is under 0.01 percent." },
      { q: "Is the random result the same on every machine?", a: "It uses a fixed seed, so it is the same for the same NumPy version. A different version can give slightly different draws." },
      { q: "Can I use this for a real device?", a: "Not directly. The script covers an ideal two-level qubit with a perfect pulse. A device has more levels, decay and pulse distortion." },
    ],
    related: ["calibration-errors-and-gate-fidelity", "pulse-shape-and-detuning-sensitivity", "ramsey-and-frequency-calibration"],
  },
  {
    slug: "check-the-pulse-calibration-lab",
    title: "Checking the lab: an independent script, Qiskit's fidelity and an exact coefficient",
    summary: "How every number in the lab was checked: the engine's quaternions against matrix exponentials, its fidelities against Qiskit's average gate fidelity, its precision formulas against a direct calculation of the slope, and the square pulse's detuning coefficient against a short derivation that gives exactly 8/3.",
    minutes: 9,
    sections: [
      {
        h: "What was checked, and how",
        p: [
          "The lab's engine is one TypeScript file that the browser runs. To check it, a short script loads that same file, runs it on fixed inputs and writes every result to a file called lab.json. A second program, written separately in Python, reads lab.json and recomputes each result by another route. It builds every pulse as a product of 2 × 2 matrix exponentials with SciPy instead of quaternions, it scores gates with Qiskit's average_gate_fidelity function instead of the engine's dot product, and it finds the precision of the Ramsey and amplification experiments by differentiating the population numerically instead of using the closed forms.",
          "Five groups of numbers were checked: the Rabi table, the Ramsey table and its best delay, the amplification table and its best N, the pulse-shape table with its peak rates and detuning coefficients, and the numbers in the guides on combined and repeated errors. On a laptop the lab-side script takes under a second and the Python check about two seconds.",
        ],
      },
      {
        h: "The lab-side script",
        p: [
          "Run it from the root of the site's code with Node and the TypeScript package installed. It transpiles the engine, imports it, prints a line per result and writes lab.json.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB },
          { title: "Output", code: CHECK_LAB_OUT, note: "Every value in the four tables on this page, and every number quoted in the guides, is in this output." },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python program needs NumPy, SciPy and Qiskit. It shares no code with the lab. Its Gaussian envelope uses the exact mean of a Gaussian cut at three standard deviations, √(2π)/6 × erf(3/√2), instead of the engine's sum over 2,000 points, and its pulses use 4,000 or 8,000 steps instead of 400.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "The Rabi table. The peak population, the time of the first maximum and the population at 30 ns with a 4 MHz detuning agree with a single matrix exponential to rounding error, about 10⁻¹⁶. The first maximum was also found by scanning the closed form on a fine grid, with the same result.",
          "The Ramsey table. Each standard error agrees with the inverse square root of the Fisher information of the fringe, computed by numerical differentiation, to 2 × 10⁻⁹. A grid search puts the best delay at 3.535 µs, the engine's T2*/√2. The constant 0.3711 is √(2e)/(2π).",
          "The amplification table. The check builds the sequence itself, an ideal π/2 rotation followed by N rotations of π(1 + ε), all about X, and differentiates the population with respect to ε. Every entry agrees to 3 × 10⁻⁵. An integer search for the N that maximises N cᴺ gives 999 for c = 0.999, against the engine's −1/ln c = 999.5.",
          "The pulse shapes. With Qiskit's fidelity and ten times more steps, every detuning entry agrees to 2 × 10⁻⁵ and every amplitude entry to 10⁻⁴. The peak rates agree to 10⁻⁸. The small differences come from the step count and from the engine's numerical mean of the Gaussian.",
          "Combined and repeated errors. The infidelity with ε = 1 percent and δ = 1 MHz, and the growth of the error over 2, 4, 10 and 50 repeated pulses, agree to 10⁻¹⁰ when the pulse is raised to a matrix power and compared with Qiskit.",
        ],
        callout: "No bug was found in this lab. The largest difference, half a percent, is between the engine's best N, which is not a whole number, and the best whole number.",
      },
      {
        h: "An exact coefficient for the square pulse",
        p: [
          "The guides call the detuning coefficients an observation from the engine. For the square pulse the coefficient can be derived. Write x = δ/Ω. A square pulse rotates about the axis (1, 0, x)/√(1 + x²) by the angle π√(1 + x²). Its overlap with an ideal π rotation about X is the product of sin of half that angle and the X part of the axis. The sine is 1 − O(x⁴), so to second order the overlap is 1/√(1 + x²), and the process fidelity is its square, close to 1 − x².",
          "The average infidelity is two thirds of that, (2/3)x². For a π pulse of length T on resonance, Ω = 1/(2T), so x = 2δT and the infidelity is (8/3)(δT)², about 2.667 (δT)². The engine's 2.6667 and the Python check's value at δ = 0.02 MHz agree with 8/3 to 2 × 10⁻⁶. For the Gaussian and sine-squared shapes the guides keep the coefficients as numbers from the engine, 0.796 and 0.994, which the Python check reproduces to 10⁻⁶.",
        ],
        formula: ["square π pulse: average infidelity ≈ (8/3)(δT)² ≈ 2.667 (δT)²"],
      },
      {
        h: "What the check does not cover",
        list: [
          "It checks that the lab solves its own two-level model correctly. It says nothing about whether that model describes a device, which has a third level, decay during the pulse and a filtered drive.",
          "The Ramsey and amplification precisions are shot-noise limits for a measurement on the steepest part of the curve. The check confirms the formulas, not that a real experiment reaches them.",
          "The interactive tabs draw the same functions as the tables. Their sliders were not checked separately.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Pulse shape tab, compare with the table", href: "/pulse-calibration-lab" },
      { label: "Guide: Reproduce the lab in Python", href: "/pulse-calibration-lab#reproduce-the-pulse-calibration-lab-in-python" },
      { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
    ],
    faq: [
      { q: "Why check with Qiskit as well as SciPy?", a: "SciPy builds the unitary by a different route from the engine's quaternions, and Qiskit's average_gate_fidelity scores it without the engine's two-thirds factor written in by hand. A shared mistake would have to appear in both." },
      { q: "Why does the Python check use more steps?", a: "Shaped pulses are split into short steps of constant drive. More steps make the result less dependent on the splitting, so a difference that remains would point to a real error." },
      { q: "Is 8/3 a known result?", a: "It follows in a few lines from the rotation of a detuned square pulse, as derived above. This page does not cite it from a paper." },
      { q: "What would a failed check look like?", a: "A difference far larger than the step-count effect, for example a sign error in the detuning, which would change the repeated-pulse ratios completely." },
      { q: "Can I run the checks myself?", a: "Yes. Both scripts are printed on this page in full, and they need only Node with TypeScript, and Python with NumPy, SciPy and Qiskit." },
    ],
    related: ["reproduce-the-pulse-calibration-lab-in-python", "pulse-shape-and-detuning-sensitivity", "what-the-papers-say-about-pulse-calibration"],
  },
  {
    slug: "what-the-papers-say-about-pulse-calibration",
    title: "What the papers say: Ramsey, DRAG, composite pulses and calibration graphs",
    summary: "What eight opened sources say about the methods in this lab, from Ramsey's separated fields in 1950 to a calibration graph for superconducting qubits, and where the lab follows them or stops short.",
    minutes: 8,
    sections: [
      {
        h: "Ramsey's separated fields",
        p: [
          "Norman Ramsey's 1950 paper in Physical Review analysed a molecular beam experiment in which the oscillating field is applied at the entrance and at the exit of the region of steady field, instead of along its whole length. Its abstract reports a resonance whose theoretical half-width is 0.6 of that of the older method, and lists other advantages, including less sensitivity to an uneven steady field.",
          "The lab's Ramsey tab is the same idea on a qubit: two short π/2 pulses with a free delay between them, so the phase collected during the delay sets the signal. The lab's formula, with a Gaussian decay set by T2*, is the qubit version that the guides use, not a formula from Ramsey's paper.",
        ],
      },
      {
        h: "Ramsey and T2* on superconducting qubits",
        p: [
          "The review by Krantz and co-authors, A Quantum Engineer's Guide to Superconducting Qubits, describes Ramsey interferometry as the measurement of the transverse relaxation time, and explains that the star in T2* marks its sensitivity to inhomogeneous broadening. It describes driving the Ramsey pulses slightly away from the qubit frequency on purpose, so the Bloch vector precesses at that known offset and the fringes are easier to fit.",
          "That deliberate offset is the trick mentioned in the Ramsey guide for reading the sign of a detuning. The review also points to the DRAG pulse as a way to keep a drive from exciting levels above the qubit, and it notes that the weak anharmonicity of the transmon limits how short a drive pulse can be.",
        ],
      },
      {
        h: "DRAG and leakage",
        p: [
          "Motzoi, Gambetta, Rebentrost and Wilhelm, in Physical Review Letters in 2009, address qubits made from two levels of a weakly anharmonic oscillator, where a fast pulse leaks population into other levels. Their abstract describes an analytic correction that adds a second control proportional to the time derivative of the first, reports about an order of magnitude less error for realistic superconducting parameters than the best smooth pulse shapes known then, and concludes that weak anharmonicity is not a fundamental limit.",
          "This lab has only two levels, so it cannot show leakage, and its smooth shapes are the kind that the DRAG paper improves on. The Transmon Qubit Lab on this site adds the third level and the correction.",
        ],
      },
      {
        h: "Composite and shaped pulses from NMR",
        p: [
          "Vandersypen and Chuang's review in Reviews of Modern Physics, NMR Techniques for Quantum Control and Computation, treats composite pulses as sequences of pulses whose individual errors cancel. It names under- and over-rotation from a miscalibrated amplitude or an uneven drive field, and errors from a drive that is off resonance, and it gives the BB1 sequence as an example that works for any starting state.",
          "The same review compares shaped pulses with rectangular ones, says that shaping can make a pulse much more selective in frequency, and lists Gaussian shapes among those with an analytic form. This is the background to the lab's pulse-shape tab, which shows the related effect of a smooth envelope on the detuning error. The lab has no composite pulses. In its own numbers an amplitude error costs the same for every shape, so shaping alone does not remove it.",
        ],
      },
      {
        h: "Average fidelity",
        p: [
          "Michael Nielsen's note, A simple formula for the average gate fidelity of a quantum dynamical operation, gives the relation F = (d Fₑ + 1)/(d + 1) between the average fidelity and the entanglement fidelity, crediting it to the Horodeckis. For a unitary error, the entanglement fidelity is |Tr(U_ideal† U)|²/d², which is what the lab calls the process fidelity. With d = 2 this gives F_avg = (2 F_proc + 1)/3, so the average infidelity is two thirds of the process infidelity, the factor that the engine uses and that Qiskit's function reproduces in the check guide.",
        ],
      },
      {
        h: "Calibration as a graph",
        p: [
          "Kelly, O'Malley, Neeley, Neven and Martinis, in a 2018 preprint, Physical qubit calibration on a directed acyclic graph, describe calibration as a chain of experiments that build on each other, with the qubit frequency calibrated before the Rabi scan that finds the π pulse. They note that the best control parameters differ from device to device and drift in time, that each qubit's control must be calibrated individually, and that manual control does not scale to systems of more than a few dozen qubits. Their system, called Optimus, treats calibration as a walk through a graph and revisits calibrations that may have drifted.",
          "The lab's order of experiments, frequency first, then amplitude, then finer amplification, follows the same dependency, and its drift guide turns a drift rate into a time between recalibrations. It does not model a scheduler, which is the subject of that paper.",
        ],
      },
      {
        h: "The two references on this site",
        list: [
          "DiVincenzo's paper on the physical implementation of quantum computation lists the requirements for a quantum computer, among them a universal set of gates, which in practice means calibrated pulses.",
          "Koch and co-authors introduced the transmon, the superconducting qubit whose weak anharmonicity makes the DRAG correction necessary and which is the usual example in this lab's numbers.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ramsey tab", href: "/pulse-calibration-lab" },
      { label: "Lab: Transmon Qubit Lab, DRAG on the drive tab", href: "/transmon-lab" },
      { label: "Guide: Drift and recalibration", href: "/pulse-calibration-lab#drift-and-recalibration" },
    ],
    faq: [
      { q: "Did you read the papers in full?", a: "No. Each source note says what was read: for most, the abstract, and for the Krantz, Vandersypen–Chuang, Nielsen and Kelly papers, the passages on the topics named in this guide." },
      { q: "Is the lab's Ramsey formula from Ramsey's paper?", a: "No. Ramsey's paper is about molecular beams. The lab's formula is the standard qubit version, with a Gaussian decay, and its precision results are derived on this page." },
      { q: "Does the lab include DRAG?", a: "No. It has two levels only. The Transmon Qubit Lab adds the third level and the DRAG correction." },
      { q: "What is BB1?", a: "A composite pulse named in the Vandersypen–Chuang review that compensates pulse-length errors for any starting state. The lab does not simulate it." },
      { q: "Why cite a preprint?", a: "Kelly and co-authors' preprint is the opened source for how a group calibrating superconducting qubits ordered and automated the steps. The lab uses it only for that order and for the fact that parameters drift." },
    ],
    related: ["ramsey-and-frequency-calibration", "drift-and-recalibration", "check-the-pulse-calibration-lab"],
  },
];
