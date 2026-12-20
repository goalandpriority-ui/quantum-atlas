import type { Reference } from "@/lib/content/gatesGuide";

export const SPIN_REVIEWED = "20 December 2026";

export type SqSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "swap" | "cz" | "noise" | "coherence";
};

export type SpinGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: SqSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots,” Physical Review A 57, 120 (1998), arXiv:cond-mat/9701055", url: "https://arxiv.org/abs/cond-mat/9701055", note: "Read the abstract. Gates by gating the tunnel barrier between neighbouring dots, with gate quality computed from a spin master equation. This site’s research page describes the square root of swap and readout by spin-to-charge conversion." },
  { label: "D. P. DiVincenzo, “The physical implementation of quantum computation,” Fortschritte der Physik (2000), as described on this site’s research page", url: "/research/divincenzo-physical-implementation-2000", note: "Read this site’s research page: five criteria for a quantum computer and two more for quantum communication." },
  { label: "J. R. Petta et al., “Coherent manipulation of coupled electron spins in semiconductor quantum dots,” Science 309, 2180 (2005), doi:10.1126/science.1116955", url: "https://doi.org/10.1126/science.1116955", note: "Read the paper. Rapid electrical control of exchange in a gallium arsenide double dot, T2* of about 10 ns limited by hyperfine interactions with the host nuclei, and a coherence time exceeding 1 µs with spin echo." },
  { label: "J. M. Elzerman et al., “Single-shot read-out of an individual electron spin in a quantum dot,” Nature 430, 431 (2004), doi:10.1038/nature02693, arXiv:cond-mat/0411232", url: "https://arxiv.org/abs/cond-mat/0411232", note: "Read the abstract. Spin-to-charge conversion detected with a quantum point contact, and relaxation times up to 0.85 ms at 8 tesla." },
  { label: "M. Pioro-Ladrière et al., “Electrically driven single-electron spin resonance in a slanting Zeeman field,” Nature Physics (2008), doi:10.1038/nphys1053, arXiv:0805.1083", url: "https://arxiv.org/abs/0805.1083", note: "Read the abstract. A micron-sized ferromagnet next to a double dot gives addressable, electrically driven rotations of two electrons." },
  { label: "F. A. Zwanenburg et al., “Silicon quantum electronics,” Reviews of Modern Physics 85, 961 (2013), doi:10.1103/RevModPhys.85.961, arXiv:1206.5202", url: "https://arxiv.org/abs/1206.5202", note: "Read the abstract and the sections on materials and valleys. Natural silicon is 95 percent non-magnetic nuclei, 92 percent silicon-28 and 3 percent silicon-30; the valley splitting is sensitive to atomic-scale interface details, mostly 0.3 to 1.2 meV in inversion layers." },
  { label: "M. Veldhorst et al., “An addressable quantum dot qubit with fault-tolerant control fidelity,” Nature Nanotechnology (2014), doi:10.1038/nnano.2014.216, arXiv:1407.1950", url: "https://arxiv.org/abs/1407.1950", note: "Read the paper. Silicon with 800 ppm silicon-29, ESR from an on-chip transmission line, single-shot readout by spin-to-energy conversion, T2* = 120 µs, Hahn echo 1.2 ms and CPMG 28 ms." },
  { label: "M. Veldhorst et al., “A two-qubit logic gate in silicon,” Nature 526, 410 (2015), doi:10.1038/nature15263, arXiv:1411.5760", url: "https://arxiv.org/abs/1411.5760", note: "Read the abstract. A two-qubit gate between silicon dot spins using exchange, with over 100 two-qubit gates within an 8 µs coherence time." },
  { label: "L. M. K. Vandersypen et al., “Interfacing spin qubits in quantum dots and donors: hot, dense and coherent,” npj Quantum Information (2017), arXiv:1612.05936", url: "https://arxiv.org/abs/1612.05936", note: "Read the paper. Dots below 100 nm with a 50 nm pitch, possible operation at 1 to 4 K with about a thousand times more cooling power, and wiring as a central challenge." },
  { label: "J. Yoneda et al., “A quantum-dot spin qubit with coherence limited by charge noise and fidelity higher than 99.9%,” Nature Nanotechnology 13, 102 (2018), doi:10.1038/s41565-017-0014-x, arXiv:1708.01454", url: "https://arxiv.org/abs/1708.01454", note: "Read the abstract. Single-qubit fidelities above 99.9 percent, a coherence time of 20 µs in enriched silicon, and dephasing from charge noise with a 1/f spectrum over seven decades of frequency." },
  { label: "M. Russ et al., “High-fidelity quantum gates in Si/SiGe double quantum dots,” Physical Review B 97, 085421 (2018), arXiv:1711.00754", url: "https://arxiv.org/abs/1711.00754", note: "Read the abstract and the sections on the dc controlled-phase gate. Square-pulse exchange gates with a field gradient, and a synchronization method that avoids spin flips during the gate." },
  { label: "X. Xue et al., “Quantum logic with spin qubits crossing the surface code threshold,” Nature 601, 343 (2022), doi:10.1038/s41586-021-04273-w, arXiv:2107.00628", url: "https://arxiv.org/abs/2107.00628", note: "Read the abstract and this site’s research page. Single- and two-qubit gate fidelities all above 99.5 percent from gate set tomography; the research page gives about 99.65 percent for the two-qubit gate in purified silicon-28." },
];

const DEMO = `import numpy as np
from scipy.linalg import expm

sx = np.array([[0, 1], [1, 0]], dtype=complex)
sy = np.array([[0, -1j], [1j, 0]])
sz = np.array([[1, 0], [0, -1]], dtype=complex)
I2 = np.eye(2)
S1 = [np.kron(s, I2) / 2 for s in (sx, sy, sz)]
S2 = [np.kron(I2, s) / 2 for s in (sx, sy, sz)]

def H(J, dE, dsum=0.0, ddiff=0.0):
    e1 = (dsum + dE + ddiff) / 2
    e2 = (dsum - dE - ddiff) / 2
    heis = sum(a @ b for a, b in zip(S1, S2)) - np.eye(4) / 4
    return J * heis + e1 * S1[2] + e2 * S2[2]

def U(J, dE, t, dsum=0.0, ddiff=0.0):
    return expm(-2j * np.pi * H(J, dE, dsum, ddiff) * t)

# Basis order: up-up, up-down, down-up, down-down. Energies in MHz, times in microseconds.

# 1. Exchange oscillation against the closed form
J, dE, t = 10.0, 30.0, 0.012
u = U(J, dE, t)
om = np.hypot(J, dE)
print("swap probability", round(abs(u[2, 1]) ** 2, 6),
      "closed form", round((J / om) ** 2 * np.sin(np.pi * om * t) ** 2, 6))

# 2. Square root of swap at dE = 0, J t = 1/4
u = U(10.0, 0.0, 0.025)
target = np.array([[1, 0, 0, 0], [0, .5 + .5j, .5 - .5j, 0], [0, .5 - .5j, .5 + .5j, 0], [0, 0, 0, 1]])
print("square root of swap, largest difference", float(np.abs(u - target).max()))

# 3. Controlled-Z with J t = 1/2 and dE = J sqrt(4 n^2 - 1)
def best_fidelity(u):
    best, arg = 0.0, (0.0, 0.0)
    for a in np.linspace(0, 2 * np.pi, 181):
        for b in np.linspace(0, 2 * np.pi, 181):
            T = np.diag([np.exp(1j * a), np.exp(1j * b), np.exp(-1j * b), -np.exp(-1j * a)])
            f = abs(np.trace(T.conj().T @ u)) ** 2 / 16
            if f > best:
                best, arg = f, (a, b)
    return best, arg

J, n = 5.0, 1
dE, t = J * np.sqrt(4 * n * n - 1), 1 / (2 * J)
u = U(J, dE, t)
d = np.diag(u)
print("dE", round(dE, 4), "pulse length (ns)", 1000 * t,
      "conditional phase (turns)", round((np.angle(d[0] * d[3] / (d[1] * d[2])) / (2 * np.pi)) % 1, 6))
f0, (a, b) = best_fidelity(u)
print("noiseless infidelity", 1 - f0)

# 4. Quasi-static nuclear noise, averaged over random draws
T = np.diag([np.exp(1j * a), np.exp(1j * b), np.exp(-1j * b), -np.exp(-1j * a)])
rng = np.random.default_rng(1)
sigma = 0.1
acc = []
for _ in range(4000):
    d1, d2 = rng.normal(0, sigma, 2)
    v = U(J, dE, t, d1 + d2, d1 - d2)
    acc.append(abs(np.trace(T.conj().T @ v)) ** 2 / 16)
print("infidelity at sigma = 0.1 MHz", 1 - np.mean(acc), "+-", np.std(acc) / np.sqrt(len(acc)))
print("T2* (microseconds)", 1 / (np.sqrt(2) * np.pi * sigma))
`;

const OUT = `swap probability 0.086335 closed form 0.086335
square root of swap, largest difference 1.1102230246251565e-16
dE 8.6603 pulse length (ns) 100.0 conditional phase (turns) 0.5
noiseless infidelity 0.0
infidelity at sigma = 0.1 MHz 0.001711373159720475 +- 2.7821111415183262e-05
T2* (microseconds) 2.2507907903927653`;

const CHECK_LAB = `// Runs the spin qubit lab's own engine outside the browser and prints every number the guides quote.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
const src = ts.transpileModule(fs.readFileSync("lib/quantum/spin.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.writeFileSync("_chk/spin.mjs", src);
const Q = await import(process.cwd() + "/_chk/spin.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const f = (x, d = 4) => x.toFixed(d), e = (x) => x.toExponential(3);

console.log("== Exchange oscillation, J = 10 MHz");
lab.swap = [0, 0.5, 1, 2, 5, 10, 20, 30, 50, 100].map((dE) => { const Om = Math.hypot(10, dE); return [dE, Om, 1000 / Om, 100 / (Om * Om), Q.sqrtSwapInfidelity(10, dE, 0.025)]; });
for (const [dE, Om, per, mp, inf] of lab.swap) console.log("dE", dE, "Omega", f(Om, 3), "period ns", f(per, 1), "max swap", f(mp), "sqrt-swap infidelity", e(inf), "(dE/J)^2/4", e((dE / 10) ** 2 / 4));
console.log("swap probability at t = 25 and 50 ns, dE = 0:", f(Q.swapProb(10, 0, 0.025)), f(Q.swapProb(10, 0, 0.05)));
let lo = 0, hi = 2; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (Q.sqrtSwapInfidelity(10, m, 0.025) < 1e-3) lo = m; else hi = m; }
console.log("largest dE for sqrt-swap infidelity 1e-3:", f(lo, 3), "MHz");

console.log("== Controlled-Z with J t = 1/2");
lab.czRatio = [0.5, 1, Math.sqrt(3), 2, 3, Math.sqrt(15), 5, Math.sqrt(35), 11, 21].map((r) => [r, Math.sqrt(1 + r * r) / 2, Q.swapProb(1, r, 0.5), Q.czInfidelity(1, r, 0.5)]);
for (const [r, turns, sw, inf] of lab.czRatio) console.log("dE/J", f(r, 3), "turns", f(turns, 3), "swap", e(sw), "infidelity", e(inf), "x (dE/J)^2", f(inf * r * r, 3));
lab.calib = [1, 2, 3, 4].map((n) => { const c = Q.czCalib(n, 5); const U = Q.evolve(5, c.dE, c.t); return [n, c.dE, c.t, Q.condPhaseTurns(U), Q.czInfidelity(5, c.dE, c.t)]; });
for (const [n, dE, t, ph, inf] of lab.calib) console.log("n", n, "dE", f(dE, 4), "dE/J", f(dE / 5, 3), "t ns", f(1000 * t, 1), "phase turns", f(ph, 6), "infidelity", e(inf));

console.log("== Calibration errors at J = 5 MHz");
const c1 = Q.czCalib(1, 5), c2 = Q.czCalib(2, 5), c3 = Q.czCalib(3, 5), es = [0.01, 0.02, 0.05];
lab.calErr = [
  ["J too large", es.map((x) => Q.czInfidelity(5 * (1 + x), c1.dE, c1.t))],
  ["pulse too long", es.map((x) => Q.czInfidelity(5, c1.dE, c1.t * (1 + x)))],
  ["dE n=1", es.map((x) => Q.czInfidelity(5, c1.dE * (1 + x), c1.t))],
  ["dE n=2", es.map((x) => Q.czInfidelity(5, c2.dE * (1 + x), c2.t))],
  ["dE n=3", es.map((x) => Q.czInfidelity(5, c3.dE * (1 + x), c3.t))],
];
for (const [k, v] of lab.calErr) console.log(k, v.map(e).join(" "), "ratio 2%/1%", f(v[1] / v[0], 2));
const tol = (fn) => { let a = 0, b = 0.05; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (fn(m) < 1e-4) a = m; else b = m; } return a; };
console.log("error allowed for 1e-4: pulse", f(100 * tol((x) => Q.czInfidelity(5, c1.dE, c1.t * (1 + x))), 2), "%  J", f(100 * tol((x) => Q.czInfidelity(5 * (1 + x), c1.dE, c1.t)), 2), "%");

console.log("== Quasi-static nuclear noise");
const cz = (n, J, s, sJ = 0) => { const c = Q.czCalib(n, J); return Q.noisyInfidelity("cz", J, c.dE, c.t, s, sJ); };
lab.noiseTable = [0.02, 0.05, 0.1, 0.2, 0.5].map((s) => [s, Q.t2StarFromSigma(s), cz(1, 5, s), cz(2, 5, s), cz(3, 5, s), Q.noisyInfidelity("sqrtswap", 10, 0, 0.025, s, 0)]);
for (const r of lab.noiseTable) console.log("sigma", r[0], "T2*", f(r[1], 2), "CZ n=1,2,3", e(r[2]), e(r[3]), e(r[4]), "sqrt-swap", e(r[5]));
const dbl = [0.025, 0.05, 0.1, 0.2].map((s) => cz(1, 5, s));
console.log("doubling sigma from 0.025: ratios", f(dbl[1] / dbl[0], 2), f(dbl[2] / dbl[1], 2), f(dbl[3] / dbl[2], 2));
lab.coef = [1, 2, 3, 4, 6].map((n) => [n, cz(n, 5, 0.05) / (0.05 * 0.1) ** 2]);
console.log("c = infidelity/(sigma t)^2 at sigma 0.05:", lab.coef.map(([n, c]) => "n" + n + " " + f(c, 2)).join(", "), "| sqrt-swap", f(Q.noisyInfidelity("sqrtswap", 10, 0, 0.025, 0.05, 0) / (0.05 * 0.025) ** 2, 2));
const c17 = lab.coef[0][1];
console.log("c / (2 pi^2) =", f(c17 / (2 * Math.PI ** 2), 3), "(coefficient of (t/T2*)^2); c / 4 pi^2 =", f(c17 / (4 * Math.PI ** 2), 4), "7/16 =", 7 / 16);
lab.Jsweep = [1, 2, 5, 10, 20].map((J) => [J, cz(1, J, 0.1)]);
console.log("J sweep at sigma 0.1:", lab.Jsweep.map(([J, v]) => "J" + J + " " + e(v)).join(", "));
console.log("targets: sigma 0.0761 ->", e(cz(1, 5, 0.0761)), " sigma 0.024 ->", e(cz(1, 5, 0.024)), " T2* at 0.0761, 0.024:", f(Q.t2StarFromSigma(0.0761), 2), f(Q.t2StarFromSigma(0.024), 2));
console.log("== Exchange noise");
lab.jnoise = [0.001, 0.01, 0.05].map((sJ) => [sJ, cz(1, 5, 0, sJ), Q.noisyInfidelity("sqrtswap", 10, 0, 0.025, 0, sJ)]);
for (const [sJ, a, b] of lab.jnoise) console.log("sigmaJ", sJ, "CZ", e(a), "/sJ^2", f(a / sJ / sJ, 3), "sqrt-swap", e(b), "/sJ^2", f(b / sJ / sJ, 3));
lab.both = [cz(1, 5, 0.1, 0), cz(1, 5, 0, 0.01), cz(1, 5, 0.1, 0.01)];
console.log("sigma 0.1 alone", e(lab.both[0]), " sigmaJ 1% alone", e(lab.both[1]), " both", e(lab.both[2]), " sum", e(lab.both[0] + lab.both[1]));

console.log("== Ramsey and echo");
console.log("T2* for sigma 0.02, 0.1, 0.5:", [0.02, 0.1, 0.5].map((s) => f(Q.t2StarFromSigma(s), 2)).join(" "));
lab.coh = [0.5, 1, 2, 3, 5, 10, 20].map((t) => [t, Q.ramseyDrift(t, 0.1, 0), Q.ramseyDrift(t, 0.1, 0.005), Q.echoDrift(t, 0.002), Q.echoDrift(t, 0.005), Q.echoDrift(t, 0.02)]);
for (const r of lab.coh) console.log("t", r[0], r.slice(1).map((x) => (x < 0.001 ? x.toExponential(2) : f(x))).join(" "));
const t2 = Q.t2StarFromSigma(0.1);
lab.echo1e = [0.002, 0.005, 0.01, 0.02].map((g) => [g, Math.sqrt((4 * Math.SQRT2) / (2 * Math.PI * g))]);
for (const [g, t] of lab.echo1e) console.log("echo 1/e for drift", g, ":", f(t, 1), "us, echo(t) =", f(Q.echoDrift(t, g)), " ratio to T2*", f(t / t2, 2));
lab.evolve = [[10, 30, 0.012, 0, 0], [5, 8.660254037844386, 0.1, 0.13, -0.07], [3, 2, 0.37, 0.4, 0.25]].map((a) => [a, Q.evolve(...a)]);
lab.cal1 = Q.czTarget(Q.evolve(5, c1.dE, c1.t));
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json");`;

const CHECK_LAB_OUT = `== Exchange oscillation, J = 10 MHz
dE 0 Omega 10.000 period ns 100.0 max swap 1.0000 sqrt-swap infidelity 0.000e+0 (dE/J)^2/4 0.000e+0
dE 0.5 Omega 10.012 period ns 99.9 max swap 0.9975 sqrt-swap infidelity 6.248e-4 (dE/J)^2/4 6.250e-4
dE 1 Omega 10.050 period ns 99.5 max swap 0.9901 sqrt-swap infidelity 2.497e-3 (dE/J)^2/4 2.500e-3
dE 2 Omega 10.198 period ns 98.1 max swap 0.9615 sqrt-swap infidelity 9.956e-3 (dE/J)^2/4 1.000e-2
dE 5 Omega 11.180 period ns 89.4 max swap 0.8000 sqrt-swap infidelity 6.079e-2 (dE/J)^2/4 6.250e-2
dE 10 Omega 14.142 period ns 70.7 max swap 0.5000 sqrt-swap infidelity 2.239e-1 (dE/J)^2/4 2.500e-1
dE 20 Omega 22.361 period ns 44.7 max swap 0.2000 sqrt-swap infidelity 6.516e-1 (dE/J)^2/4 1.000e+0
dE 30 Omega 31.623 period ns 31.6 max swap 0.1000 sqrt-swap infidelity 9.167e-1 (dE/J)^2/4 2.250e+0
dE 50 Omega 50.990 period ns 19.6 max swap 0.0385 sqrt-swap infidelity 9.527e-1 (dE/J)^2/4 6.250e+0
dE 100 Omega 100.499 period ns 10.0 max swap 0.0099 sqrt-swap infidelity 7.282e-1 (dE/J)^2/4 2.500e+1
swap probability at t = 25 and 50 ns, dE = 0: 0.5000 1.0000
largest dE for sqrt-swap infidelity 1e-3: 0.633 MHz
== Controlled-Z with J t = 1/2
dE/J 0.500 turns 0.559 swap 7.728e-1 infidelity 4.549e-1 x (dE/J)^2 0.114
dE/J 1.000 turns 0.707 swap 3.166e-1 infidelity 1.658e-1 x (dE/J)^2 0.166
dE/J 1.732 turns 1.000 swap 8.025e-32 infidelity 0.000e+0 x (dE/J)^2 0.000
dE/J 2.000 turns 1.118 swap 2.626e-2 infidelity 1.318e-2 x (dE/J)^2 0.053
dE/J 3.000 turns 1.581 swap 9.364e-2 infidelity 4.740e-2 x (dE/J)^2 0.427
dE/J 3.873 turns 2.000 swap 3.749e-33 infidelity 0.000e+0 x (dE/J)^2 0.000
dE/J 5.000 turns 2.550 swap 3.754e-2 infidelity 1.886e-2 x (dE/J)^2 0.471
dE/J 5.916 turns 3.000 swap 3.749e-33 infidelity 0.000e+0 x (dE/J)^2 0.000
dE/J 11.000 turns 5.523 swap 8.155e-3 infidelity 4.082e-3 x (dE/J)^2 0.494
dE/J 21.000 turns 10.512 swap 2.259e-3 infidelity 1.130e-3 x (dE/J)^2 0.498
n 1 dE 8.6603 dE/J 1.732 t ns 100.0 phase turns 0.500000 infidelity 0.000e+0
n 2 dE 19.3649 dE/J 3.873 t ns 100.0 phase turns 0.500000 infidelity 0.000e+0
n 3 dE 29.5804 dE/J 5.916 t ns 100.0 phase turns 0.500000 infidelity 0.000e+0
n 4 dE 39.6863 dE/J 7.937 t ns 100.0 phase turns 0.500000 infidelity 0.000e+0
== Calibration errors at J = 5 MHz
J too large 6.957e-5 2.790e-4 1.756e-3 ratio 2%/1% 4.01
pulse too long 1.850e-4 7.395e-4 4.598e-3 ratio 2%/1% 4.00
dE n=1 6.852e-5 2.706e-4 1.624e-3 ratio 2%/1% 3.95
dE n=2 1.064e-4 4.165e-4 2.411e-3 ratio 2%/1% 3.92
dE n=3 1.141e-4 4.441e-4 2.475e-3 ratio 2%/1% 3.89
error allowed for 1e-4: pulse 0.74 %  J 1.20 %
== Quasi-static nuclear noise
sigma 0.02 T2* 11.25 CZ n=1,2,3 6.908e-5 7.648e-5 7.785e-5 sqrt-swap 4.467e-6
sigma 0.05 T2* 4.50 CZ n=1,2,3 4.316e-4 4.779e-4 4.864e-4 sqrt-swap 2.792e-5
sigma 0.1 T2* 2.25 CZ n=1,2,3 1.725e-3 1.909e-3 1.944e-3 sqrt-swap 1.117e-4
sigma 0.2 T2* 1.13 CZ n=1,2,3 6.871e-3 7.605e-3 7.741e-3 sqrt-swap 4.466e-4
sigma 0.5 T2* 0.45 CZ n=1,2,3 4.174e-2 4.613e-2 4.693e-2 sqrt-swap 2.786e-3
doubling sigma from 0.025: ratios 4.00 4.00 3.98
c = infidelity/(sigma t)^2 at sigma 0.05: n1 17.27, n2 19.12, n3 19.46, n4 19.58, n6 19.66 | sqrt-swap 17.87
c / (2 pi^2) = 0.875 (coefficient of (t/T2*)^2); c / 4 pi^2 = 0.4373 7/16 = 0.4375
J sweep at sigma 0.1: J1 4.174e-2, J2 1.070e-2, J5 1.725e-3, J10 4.316e-4, J20 1.079e-4
targets: sigma 0.0761 -> 9.994e-4  sigma 0.024 -> 9.948e-5  T2* at 0.0761, 0.024: 2.96 9.38
== Exchange noise
sigmaJ 0.001 CZ 9.253e-7 /sJ^2 0.925 sqrt-swap 4.626e-7 /sJ^2 0.463
sigmaJ 0.01 CZ 9.251e-5 /sJ^2 0.925 sqrt-swap 4.626e-5 /sJ^2 0.463
sigmaJ 0.05 CZ 2.306e-3 /sJ^2 0.922 sqrt-swap 1.155e-3 /sJ^2 0.462
sigma 0.1 alone 1.725e-3  sigmaJ 1% alone 9.251e-5  both 1.817e-3  sum 1.817e-3
== Ramsey and echo
T2* for sigma 0.02, 0.1, 0.5: 11.25 2.25 0.45
t 0.5 0.9518 0.9518 1.0000 1.0000 1.0000
t 1 0.8209 0.8208 1.0000 1.0000 0.9995
t 2 0.4540 0.4531 0.9999 0.9995 0.9921
t 3 0.1692 0.1675 0.9996 0.9975 0.9608
t 5 0.0072 0.0067 0.9969 0.9809 0.7346
t 10 2.68e-9 7.79e-10 0.9518 0.7346 0.0072
t 20 5.12e-35 1.37e-43 0.4540 0.0072 5.12e-35
echo 1/e for drift 0.002 : 21.2 us, echo(t) = 0.3679  ratio to T2* 9.43
echo 1/e for drift 0.005 : 13.4 us, echo(t) = 0.3679  ratio to T2* 5.96
echo 1/e for drift 0.01 : 9.5 us, echo(t) = 0.3679  ratio to T2* 4.22
echo 1/e for drift 0.02 : 6.7 us, echo(t) = 0.3679  ratio to T2* 2.98
wrote lab.json`;

const CHECK_PY = `# Independent check of the spin qubit lab with Qiskit, NumPy and SciPy.
import json, sys
import numpy as np
from scipy.linalg import expm
from scipy.optimize import minimize
from scipy import constants as C
from qiskit.quantum_info import SparsePauliOp, Operator, process_fidelity
from qiskit.circuit.library import SwapGate, CZGate, RZGate

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
worst = 0.0
def check(name, a, b, tol, rel=False):
    global worst
    d = abs(a - b) / (abs(b) if rel else 1)
    if not rel and tol < 1e-6: worst = max(worst, d)
    print(f"{name}: {a:.10g} vs {b:.10g} {'rel ' if rel else ''}diff {d:.2e} {'OK' if d <= tol else 'FAIL'}")
    assert d <= tol, name

print("== Physical constants (g = 2)")
gamma = 2 * C.physical_constants["Bohr magneton"][0] / C.h          # Hz per tesla
print(f"g muB / h = {gamma / 1e9:.3f} GHz per tesla")
check("field for 8.66 MHz (mT)", 8.66e6 / gamma * 1e3, 0.31, 0.005)
check("field for 0.1 MHz (microtesla)", 0.1e6 / gamma * 1e6, 3.6, 0.05)
check("field for 30 MHz (mT)", 30e6 / gamma * 1e3, 1.07, 0.01)
check("h f / kB at 14 GHz (K)", C.h * 14e9 / C.k, 0.67, 0.005)
check("frequency at 0.5 T (GHz)", gamma * 0.5 / 1e9, 14.0, 0.05)
check("h x 10 MHz (neV)", C.h * 10e6 / C.e * 1e9, 41.4, 0.05)

print("== The Hamiltonian, built with Qiskit, against the lab's evolve()")
# Basis order up-up, up-down, down-up, down-down: up is |0>, and Qiskit's label "AB" is kron(A, B).
def H(J, dE, dsum=0.0, ddiff=0.0):
    e1, e2 = (dsum + dE + ddiff) / 2, (dsum - dE - ddiff) / 2
    op = SparsePauliOp(["XX", "YY", "ZZ", "II", "ZI", "IZ"], [J / 4, J / 4, J / 4, -J / 4, e1 / 2, e2 / 2])
    return Operator(op).data
def U(J, dE, t, dsum=0.0, ddiff=0.0): return expm(-2j * np.pi * H(J, dE, dsum, ddiff) * t)
for args, m in lab["evolve"]:
    L = np.array(m["re"]).reshape(4, 4) + 1j * np.array(m["im"]).reshape(4, 4)
    check(f"evolve{tuple(round(a, 3) for a in args)} largest entry difference", float(np.abs(L - U(*args)).max()), 0, 1e-12)

print("== Square root of swap")
SS = Operator(SwapGate()).power(0.5).data
u = U(10, 0, 0.025)
ph = np.vdot(SS.flatten(), u.flatten()); ph /= abs(ph)
check("U(J=10, dE=0, 25 ns) against Qiskit's SWAP^(1/2), up to a global phase", float(np.abs(u - ph * SS).max()), 0, 1e-12)
P = lambda J, dE, t: abs(U(J, dE, t)[2, 1]) ** 2
check("swap probability at 25 ns", P(10, 0, 0.025), 0.5, 1e-12)
check("swap probability at 50 ns", P(10, 0, 0.05), 1.0, 1e-12)
for dE, Om, per, mp, inf in lab["swap"]:
    ts = np.linspace(0, 0.2, 20001)
    check(f"dE={dE}: largest swap probability over 200 ns (sampled)", max(P(10, dE, t) for t in ts[::20]) if dE < 30 else max(P(10, dE, t) for t in np.linspace(0, 1 / Om, 2001)), mp, 2e-4)
    f = process_fidelity(Operator(SS), Operator(U(10, dE, 0.025)))
    check(f"dE={dE}: square-root-of-swap infidelity from Qiskit's process_fidelity", 1 - f, inf, 1e-12)

print("== Controlled-Z: best match to CZ times single-qubit Z rotations, found with SciPy")
CZ = Operator(CZGate()).data
def best(u):
    def neg(x):
        T = CZ @ np.kron(Operator(RZGate(x[0])).data, Operator(RZGate(x[1])).data)
        return -abs(np.trace(T.conj().T @ u)) ** 2 / 16
    starts = [(a, b) for a in np.linspace(0, 2 * np.pi, 9) for b in np.linspace(0, 2 * np.pi, 9)]
    r = min((minimize(neg, s, method="Nelder-Mead", options={"xatol": 1e-12, "fatol": 1e-15, "maxiter": 4000}) for s in starts), key=lambda r: r.fun)
    T = CZ @ np.kron(Operator(RZGate(r.x[0])).data, Operator(RZGate(r.x[1])).data)
    return -r.fun, T
for r, turns, sw, inf in lab["czRatio"]:
    f, _ = best(U(1, r, 0.5))
    check(f"dE/J = {r:.3f}: infidelity", 1 - f, inf, 2e-9)
    check(f"dE/J = {r:.3f}: swap probability", P(1, r, 0.5), sw, 1e-12)
for n, dE, t, phase, inf in lab["calib"]:
    d = np.diag(U(5, dE, t))
    check(f"n = {n}: dE = J sqrt(4n^2-1)", dE, 5 * np.sqrt(4 * n * n - 1), 1e-12)
    check(f"n = {n}: conditional phase in turns", (np.angle(d[0] * d[3] / (d[1] * d[2])) / (2 * np.pi)) % 1, 0.5, 1e-12)
    check(f"n = {n}: off-diagonal (swap) amplitude", abs(U(5, dE, t)[1, 2]), 0, 1e-12)
c1 = (5 * np.sqrt(3), 0.1); c2 = (5 * np.sqrt(15), 0.1); c3 = (5 * np.sqrt(35), 0.1)
cases = {"J too large": lambda x: U(5 * (1 + x), c1[0], c1[1]), "pulse too long": lambda x: U(5, c1[0], c1[1] * (1 + x)),
         "dE n=1": lambda x: U(5, c1[0] * (1 + x), c1[1]), "dE n=2": lambda x: U(5, c2[0] * (1 + x), c2[1]), "dE n=3": lambda x: U(5, c3[0] * (1 + x), c3[1])}
for k, v in lab["calErr"]:
    for x, val in zip([0.01, 0.02, 0.05], v):
        check(f"{k} by {int(100 * x)}%: infidelity", 1 - best(cases[k](x))[0], val, 2e-9)

print("== Quasi-static noise: Gauss-Hermite quadrature with 40 nodes per variable")
_, Tcz = best(U(5, c1[0], c1[1]))
check("lab's CZ target and the SciPy one agree", process_fidelity(Operator(Tcz), Operator(np.diag(np.array(lab["cal1"]["T"]["re"]).reshape(4, 4).diagonal() + 1j * np.array(lab["cal1"]["T"]["im"]).reshape(4, 4).diagonal()))), 1.0, 1e-9)
xg, wg = np.polynomial.hermite_e.hermegauss(40); wg = wg / wg.sum()
def noisy(T, J, dE, t, s, sJ):
    F = 0.0
    for a, wa in zip(xg * s if s else [0], wg if s else [1]):
        for b, wb in zip(xg * s if s else [0], wg if s else [1]):
            for c, wc in zip(xg * sJ if sJ else [0], wg if sJ else [1]):
                F += wa * wb * wc * abs(np.trace(T.conj().T @ U(J * (1 + c), dE, t, a + b, a - b))) ** 2 / 16
    return 1 - F
targets = {n: best(U(5, 5 * np.sqrt(4 * n * n - 1), 0.1))[1] for n in (1, 2, 3, 4, 6)}
for row in lab["noiseTable"]:
    s = row[0]
    for n, val in zip((1, 2, 3), row[2:5]):
        check(f"sigma {s}, CZ n = {n}", noisy(targets[n], 5, 5 * np.sqrt(4 * n * n - 1), 0.1, s, 0), val, 2e-3, rel=True)
    check(f"sigma {s}, square root of swap", noisy(SS, 10, 0, 0.025, s, 0), row[5], 2e-3, rel=True)
for n, c in lab["coef"]:
    check(f"coefficient c for n = {n}", noisy(targets[n], 5, 5 * np.sqrt(4 * n * n - 1), 0.1, 0.05, 0) / (0.005 ** 2), c, 2e-3, rel=True)
for J, val in lab["Jsweep"]:
    T = best(U(J, J * np.sqrt(3), 1 / (2 * J)))[1]
    check(f"J = {J} MHz at sigma 0.1", noisy(T, J, J * np.sqrt(3), 1 / (2 * J), 0.1, 0), val, 2e-3, rel=True)
for sJ, a, b in lab["jnoise"]:
    check(f"sigmaJ {sJ}: CZ", noisy(targets[1], 5, c1[0], 0.1, 0, sJ), a, 2e-3, rel=True)
    check(f"sigmaJ {sJ}: square root of swap", noisy(SS, 10, 0, 0.025, 0, sJ), b, 2e-3, rel=True)
check("sigma 0.1 and sigmaJ 1% together", noisy(targets[1], 5, c1[0], 0.1, 0.1, 0.01), lab["both"][2], 2e-3, rel=True)
rng = np.random.default_rng(7)
d = rng.normal(0, 0.1, (200000, 2))
fs = np.array([abs(np.trace(targets[1].conj().T @ U(5, c1[0], 0.1, a + b, a - b))) ** 2 / 16 for a, b in d[:20000]])
mc, se = 1 - fs.mean(), fs.std() / np.sqrt(len(fs))
print(f"random sampling, 20,000 draws at sigma 0.1: {mc:.4e} +- {se:.1e} against the lab's {lab['noiseTable'][2][2]:.4e}")
assert abs(mc - lab["noiseTable"][2][2]) < 4 * se

print("== Ramsey and echo: random fields integrated over the run")
def signal(t, sigma, sg, echo, N=200000, steps=400):
    r = np.random.default_rng(11)
    d0, g = r.normal(0, sigma, N), r.normal(0, sg, N)
    ts = np.linspace(0, t, steps + 1); w = np.full(steps + 1, t / steps); w[0] = w[-1] = t / steps / 2
    if echo: w = np.where(ts < t / 2, w, -w); w[steps // 2] = 0
    phase = 2 * np.pi * (d0 * w.sum() + g * (w * ts).sum())
    s = np.cos(phase)
    return s.mean(), s.std() / np.sqrt(N)
for t, *vals in lab["coh"]:
    if t > 5: continue
    for (sig, sg, echo), v in zip([(0.1, 0, False), (0.1, 0.005, False), (0, 0.002, True), (0, 0.005, True), (0, 0.02, True)], vals):
        m, se = signal(t, sig, sg, echo)
        ok = abs(m - v) <= 4 * se + 1e-4
        print(f"t={t} {'echo' if echo else 'Ramsey'} sigma={sig} drift={sg}: sampled {m:.4f} +- {se:.4f}, lab {v:.4f} {'OK' if ok else 'FAIL'}"); assert ok
for g, t in lab["echo1e"]:
    check(f"echo 1/e time for drift {g}: closed form exp(-(2 pi g (t/2)^2)^2/2)", np.exp(-(2 * np.pi * g * (t / 2) ** 2) ** 2 / 2), np.exp(-1), 1e-12)
print(f"max abs difference on exact comparisons: {worst:.2e}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== Physical constants (g = 2)
g muB / h = 27.992 GHz per tesla
field for 8.66 MHz (mT): 0.3093686932 vs 0.31 diff 6.31e-04 OK
field for 0.1 MHz (microtesla): 3.572386758 vs 3.6 diff 2.76e-02 OK
field for 30 MHz (mT): 1.071716027 vs 1.07 diff 1.72e-03 OK
h f / kB at 14 GHz (K): 0.6718940303 vs 0.67 diff 1.89e-03 OK
frequency at 0.5 T (GHz): 13.99624492 vs 14 diff 3.76e-03 OK
h x 10 MHz (neV): 41.35667697 vs 41.4 diff 4.33e-02 OK
== The Hamiltonian, built with Qiskit, against the lab's evolve()
evolve(10, 30, 0.012, 0, 0) largest entry difference: 2.98936698e-16 vs 0 diff 2.99e-16 OK
evolve(5, 8.66, 0.1, 0.13, -0.07) largest entry difference: 6.557254739e-16 vs 0 diff 6.56e-16 OK
evolve(3, 2, 0.37, 0.4, 0.25) largest entry difference: 6.661338148e-16 vs 0 diff 6.66e-16 OK
== Square root of swap
U(J=10, dE=0, 25 ns) against Qiskit's SWAP^(1/2), up to a global phase: 2.482534153e-16 vs 0 diff 2.48e-16 OK
swap probability at 25 ns: 0.5 vs 0.5 diff 1.11e-16 OK
swap probability at 50 ns: 1 vs 1 diff 4.44e-16 OK
dE=0: largest swap probability over 200 ns (sampled): 1 vs 1 diff 4.44e-16 OK
dE=0: square-root-of-swap infidelity from Qiskit's process_fidelity: 0 vs 0 diff 0.00e+00 OK
dE=0.5: largest swap probability over 200 ns (sampled): 0.9975060714 vs 0.9975062344 diff 1.63e-07 OK
dE=0.5: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.000624826003 vs 0.000624826003 diff 0.00e+00 OK
dE=1: largest swap probability over 200 ns (sampled): 0.9900967226 vs 0.9900990099 diff 2.29e-06 OK
dE=1: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.002497217378 vs 0.002497217378 diff 0.00e+00 OK
dE=2: largest swap probability over 200 ns (sampled): 0.9615376296 vs 0.9615384615 diff 8.32e-07 OK
dE=2: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.009955562972 vs 0.009955562972 diff 2.22e-16 OK
dE=5: largest swap probability over 200 ns (sampled): 0.7999987265 vs 0.8 diff 1.27e-06 OK
dE=5: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.06078718044 vs 0.06078718044 diff 2.22e-16 OK
dE=10: largest swap probability over 200 ns (sampled): 0.499999464 vs 0.5 diff 5.36e-07 OK
dE=10: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.2238600737 vs 0.2238600737 diff 0.00e+00 OK
dE=20: largest swap probability over 200 ns (sampled): 0.1999999886 vs 0.2 diff 1.14e-08 OK
dE=20: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.6516314664 vs 0.6516314664 diff 0.00e+00 OK
dE=30: largest swap probability over 200 ns (sampled): 0.1 vs 0.1 diff 5.55e-17 OK
dE=30: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.9166997808 vs 0.9166997808 diff 1.11e-16 OK
dE=50: largest swap probability over 200 ns (sampled): 0.03846153846 vs 0.03846153846 diff 2.08e-17 OK
dE=50: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.9526987503 vs 0.9526987503 diff 1.11e-16 OK
dE=100: largest swap probability over 200 ns (sampled): 0.009900990099 vs 0.009900990099 diff 5.20e-18 OK
dE=100: square-root-of-swap infidelity from Qiskit's process_fidelity: 0.7282390539 vs 0.7282390539 diff 7.77e-16 OK
== Controlled-Z: best match to CZ times single-qubit Z rotations, found with SciPy
dE/J = 0.500: infidelity: 0.4548825391 vs 0.4548825391 diff 2.22e-16 OK
dE/J = 0.500: swap probability: 0.7728129695 vs 0.7728129695 diff 2.22e-16 OK
dE/J = 1.000: infidelity: 0.1657899686 vs 0.1657899686 diff 3.33e-16 OK
dE/J = 1.000: swap probability: 0.3165638355 vs 0.3165638355 diff 5.55e-17 OK
dE/J = 1.732: infidelity: 0 vs 0 diff 0.00e+00 OK
dE/J = 1.732: swap probability: 1.217064263e-31 vs 8.02458275e-32 diff 4.15e-32 OK
dE/J = 2.000: infidelity: 0.0131752411 vs 0.0131752411 diff 0.00e+00 OK
dE/J = 2.000: swap probability: 0.02626311219 vs 0.02626311219 diff 3.82e-17 OK
dE/J = 3.000: infidelity: 0.04739624513 vs 0.04739624513 diff 0.00e+00 OK
dE/J = 3.000: swap probability: 0.09364185484 vs 0.09364185484 diff 1.39e-16 OK
dE/J = 3.873: infidelity: -4.440892099e-16 vs 0 diff 4.44e-16 OK
dE/J = 3.873: swap probability: 0 vs 3.749399457e-33 diff 3.75e-33 OK
dE/J = 5.000: infidelity: 0.01885903215 vs 0.01885903215 diff 2.22e-16 OK
dE/J = 5.000: swap probability: 0.03753853586 vs 0.03753853586 diff 3.47e-17 OK
dE/J = 5.916: infidelity: 0 vs 0 diff 0.00e+00 OK
dE/J = 5.916: swap probability: 4.493190832e-32 vs 3.749399457e-33 diff 4.12e-32 OK
dE/J = 11.000: infidelity: 0.004081762274 vs 0.004081762274 diff 7.77e-16 OK
dE/J = 11.000: swap probability: 0.008155177111 vs 0.008155177111 diff 1.04e-17 OK
dE/J = 21.000: infidelity: 0.00112996133 vs 0.00112996133 diff 8.88e-16 OK
dE/J = 21.000: swap probability: 0.002259283893 vs 0.002259283893 diff 1.30e-18 OK
n = 1: dE = J sqrt(4n^2-1): 8.660254038 vs 8.660254038 diff 0.00e+00 OK
n = 1: conditional phase in turns: 0.5 vs 0.5 diff 0.00e+00 OK
n = 1: off-diagonal (swap) amplitude: 3.468351787e-16 vs 0 diff 3.47e-16 OK
n = 2: dE = J sqrt(4n^2-1): 19.36491673 vs 19.36491673 diff 0.00e+00 OK
n = 2: conditional phase in turns: 0.5 vs 0.5 diff 0.00e+00 OK
n = 2: off-diagonal (swap) amplitude: 1.372308574e-16 vs 0 diff 1.37e-16 OK
n = 3: dE = J sqrt(4n^2-1): 29.58039892 vs 29.58039892 diff 0.00e+00 OK
n = 3: conditional phase in turns: 0.5 vs 0.5 diff 0.00e+00 OK
n = 3: off-diagonal (swap) amplitude: 1.90947024e-16 vs 0 diff 1.91e-16 OK
n = 4: dE = J sqrt(4n^2-1): 39.68626967 vs 39.68626967 diff 0.00e+00 OK
n = 4: conditional phase in turns: 0.5 vs 0.5 diff 2.22e-16 OK
n = 4: off-diagonal (swap) amplitude: 1.176802269e-17 vs 0 diff 1.18e-17 OK
J too large by 1%: infidelity: 6.956806999e-05 vs 6.956806999e-05 diff 3.33e-16 OK
J too large by 2%: infidelity: 0.0002789530335 vs 0.0002789530335 diff 1.11e-16 OK
J too large by 5%: infidelity: 0.001755857991 vs 0.001755857991 diff 2.22e-16 OK
pulse too long by 1%: infidelity: 0.0001850094275 vs 0.0001850094275 diff 2.22e-16 OK
pulse too long by 2%: infidelity: 0.0007394901144 vs 0.0007394901144 diff 2.22e-16 OK
pulse too long by 5%: infidelity: 0.004597925247 vs 0.004597925247 diff 4.44e-16 OK
dE n=1 by 1%: infidelity: 6.85232582e-05 vs 6.85232582e-05 diff 2.22e-16 OK
dE n=1 by 2%: infidelity: 0.000270564982 vs 0.000270564982 diff 2.22e-16 OK
dE n=1 by 5%: infidelity: 0.001623548296 vs 0.001623548296 diff 4.44e-16 OK
dE n=2 by 1%: infidelity: 0.000106370812 vs 0.000106370812 diff 4.44e-16 OK
dE n=2 by 2%: infidelity: 0.0004165168619 vs 0.0004165168619 diff 4.44e-16 OK
dE n=2 by 5%: infidelity: 0.002410850916 vs 0.002410850916 diff 2.22e-16 OK
dE n=3 by 1%: infidelity: 0.0001140910558 vs 0.0001140910558 diff 1.11e-15 OK
dE n=3 by 2%: infidelity: 0.0004441034681 vs 0.0004441034681 diff 8.88e-16 OK
dE n=3 by 5%: infidelity: 0.002475294947 vs 0.002475294947 diff 8.88e-16 OK
== Quasi-static noise: Gauss-Hermite quadrature with 40 nodes per variable
lab's CZ target and the SciPy one agree: 1 vs 1 diff 0.00e+00 OK
sigma 0.02, CZ n = 1: 6.908343965e-05 vs 6.908174834e-05 rel diff 2.45e-05 OK
sigma 0.02, CZ n = 2: 7.648502963e-05 vs 7.648315716e-05 rel diff 2.45e-05 OK
sigma 0.02, CZ n = 3: 7.785566261e-05 vs 7.785375659e-05 rel diff 2.45e-05 OK
sigma 0.02, square root of swap: 4.467385677e-06 vs 4.467276267e-06 rel diff 2.45e-05 OK
sigma 0.05, CZ n = 1: 0.0004316471329 vs 0.0004316365868 rel diff 2.44e-05 OK
sigma 0.05, CZ n = 2: 0.000477886952 vs 0.0004778752774 rel diff 2.44e-05 OK
sigma 0.05, CZ n = 3: 0.0004864486386 vs 0.0004864367553 rel diff 2.44e-05 OK
sigma 0.05, square root of swap: 2.792065441e-05 vs 2.791997069e-05 rel diff 2.45e-05 OK
sigma 0.1, CZ n = 1: 0.001724813699 vs 0.001724771865 rel diff 2.43e-05 OK
sigma 0.1, CZ n = 2: 0.001909485888 vs 0.001909439592 rel diff 2.42e-05 OK
sigma 0.1, CZ n = 3: 0.00194366459 vs 0.001943617472 rel diff 2.42e-05 OK
sigma 0.1, square root of swap: 0.0001116753884 vs 0.000111672655 rel diff 2.45e-05 OK
sigma 0.2, CZ n = 1: 0.00687097019 vs 0.006870808336 rel diff 2.36e-05 OK
sigma 0.2, CZ n = 2: 0.007605085195 vs 0.007604906311 rel diff 2.35e-05 OK
sigma 0.2, CZ n = 3: 0.007740716973 vs 0.007740535004 rel diff 2.35e-05 OK
sigma 0.2, square root of swap: 0.0004465859156 vs 0.0004465750047 rel diff 2.44e-05 OK
sigma 0.5, CZ n = 1: 0.04173699804 vs 0.04173619567 rel diff 1.92e-05 OK
sigma 0.5, CZ n = 2: 0.04613050139 vs 0.04612962312 rel diff 1.90e-05 OK
sigma 0.5, CZ n = 3: 0.0469323738 vs 0.0469314836 rel diff 1.90e-05 OK
sigma 0.5, square root of swap: 0.00278611083 vs 0.002786043625 rel diff 2.41e-05 OK
coefficient c for n = 1: 17.26588532 vs 17.26546347 rel diff 2.44e-05 OK
coefficient c for n = 2: 19.11547808 vs 19.1150111 rel diff 2.44e-05 OK
coefficient c for n = 3: 19.45794554 vs 19.45747021 rel diff 2.44e-05 OK
coefficient c for n = 4: 19.5778045 vs 19.57732624 rel diff 2.44e-05 OK
coefficient c for n = 6: 19.66341649 vs 19.66293615 rel diff 2.44e-05 OK
J = 1 MHz at sigma 0.1: 0.04173699804 vs 0.04173619567 rel diff 1.92e-05 OK
J = 2 MHz at sigma 0.1: 0.01070292885 vs 0.01070268218 rel diff 2.30e-05 OK
J = 5 MHz at sigma 0.1: 0.001724813699 vs 0.001724771865 rel diff 2.43e-05 OK
J = 10 MHz at sigma 0.1: 0.0004316471329 vs 0.0004316365868 rel diff 2.44e-05 OK
J = 20 MHz at sigma 0.1: 0.0001079395426 vs 0.0001079369006 rel diff 2.45e-05 OK
sigmaJ 0.001: CZ: 9.252742996e-07 vs 9.25251638e-07 rel diff 2.45e-05 OK
sigmaJ 0.001: square root of swap: 4.626374208e-07 vs 4.626260904e-07 rel diff 2.45e-05 OK
sigmaJ 0.01: CZ: 9.251640679e-05 vs 9.251414315e-05 rel diff 2.45e-05 OK
sigmaJ 0.01: square root of swap: 4.626091697e-05 vs 4.625978454e-05 rel diff 2.45e-05 OK
sigmaJ 0.05: CZ: 0.00230624319 vs 0.002306188089 rel diff 2.39e-05 OK
sigmaJ 0.05: square root of swap: 0.001154812484 vs 0.001154784558 rel diff 2.42e-05 OK
sigma 0.1 and sigmaJ 1% together: 0.001817161466 vs 0.001817117376 rel diff 2.43e-05 OK
random sampling, 20,000 draws at sigma 0.1: 1.7121e-03 +- 1.2e-05 against the lab's 1.7248e-03
== Ramsey and echo: random fields integrated over the run
t=0.5 Ramsey sigma=0.1 drift=0: sampled 0.9519 +- 0.0001, lab 0.9518 OK
t=0.5 Ramsey sigma=0.1 drift=0.005: sampled 0.9519 +- 0.0001, lab 0.9518 OK
t=0.5 echo sigma=0 drift=0.002: sampled 1.0000 +- 0.0000, lab 1.0000 OK
t=0.5 echo sigma=0 drift=0.005: sampled 1.0000 +- 0.0000, lab 1.0000 OK
t=0.5 echo sigma=0 drift=0.02: sampled 1.0000 +- 0.0000, lab 1.0000 OK
t=1 Ramsey sigma=0.1 drift=0: sampled 0.8210 +- 0.0005, lab 0.8209 OK
t=1 Ramsey sigma=0.1 drift=0.005: sampled 0.8209 +- 0.0005, lab 0.8208 OK
t=1 echo sigma=0 drift=0.002: sampled 1.0000 +- 0.0000, lab 1.0000 OK
t=1 echo sigma=0 drift=0.005: sampled 1.0000 +- 0.0000, lab 1.0000 OK
t=1 echo sigma=0 drift=0.02: sampled 0.9995 +- 0.0000, lab 0.9995 OK
t=2 Ramsey sigma=0.1 drift=0: sampled 0.4541 +- 0.0013, lab 0.4540 OK
t=2 Ramsey sigma=0.1 drift=0.005: sampled 0.4533 +- 0.0013, lab 0.4531 OK
t=2 echo sigma=0 drift=0.002: sampled 0.9999 +- 0.0000, lab 0.9999 OK
t=2 echo sigma=0 drift=0.005: sampled 0.9995 +- 0.0000, lab 0.9995 OK
t=2 echo sigma=0 drift=0.02: sampled 0.9922 +- 0.0000, lab 0.9921 OK
t=3 Ramsey sigma=0.1 drift=0: sampled 0.1687 +- 0.0015, lab 0.1692 OK
t=3 Ramsey sigma=0.1 drift=0.005: sampled 0.1671 +- 0.0015, lab 0.1675 OK
t=3 echo sigma=0 drift=0.002: sampled 0.9996 +- 0.0000, lab 0.9996 OK
t=3 echo sigma=0 drift=0.005: sampled 0.9975 +- 0.0000, lab 0.9975 OK
t=3 echo sigma=0 drift=0.02: sampled 0.9610 +- 0.0001, lab 0.9608 OK
t=5 Ramsey sigma=0.1 drift=0: sampled 0.0092 +- 0.0016, lab 0.0072 OK
t=5 Ramsey sigma=0.1 drift=0.005: sampled 0.0082 +- 0.0016, lab 0.0067 OK
t=5 echo sigma=0 drift=0.002: sampled 0.9969 +- 0.0000, lab 0.9969 OK
t=5 echo sigma=0 drift=0.005: sampled 0.9810 +- 0.0001, lab 0.9809 OK
t=5 echo sigma=0 drift=0.02: sampled 0.7359 +- 0.0007, lab 0.7346 OK
echo 1/e time for drift 0.002: closed form exp(-(2 pi g (t/2)^2)^2/2): 0.3678794412 vs 0.3678794412 diff 1.67e-16 OK
echo 1/e time for drift 0.005: closed form exp(-(2 pi g (t/2)^2)^2/2): 0.3678794412 vs 0.3678794412 diff 1.11e-16 OK
echo 1/e time for drift 0.01: closed form exp(-(2 pi g (t/2)^2)^2/2): 0.3678794412 vs 0.3678794412 diff 1.11e-16 OK
echo 1/e time for drift 0.02: closed form exp(-(2 pi g (t/2)^2)^2/2): 0.3678794412 vs 0.3678794412 diff 1.11e-16 OK
max abs difference on exact comparisons: 1.11e-15
ALL CHECKS PASSED`;

export const guides: SpinGuide[] = [
  {
    slug: "what-a-spin-qubit-is",
    title: "What a spin qubit is: an electron spin in a quantum dot",
    summary: "How one electron spin becomes a qubit, what the numbers J, ΔE and σ in the lab mean as magnetic fields, and why silicon is the favourite material.",
    minutes: 5,
    sections: [
      {
        h: "The qubit",
        p: [
          "An electron carries a spin of one half. In a magnetic field B its two spin states, called up and down, have different energies, and the gap between them is the Zeeman splitting. The state |↑⟩ is the lower one and |↓⟩ the upper one, and together they make a qubit. The splitting corresponds to a frequency f = g μB B / h, where μB is the Bohr magneton and g is the electron g-factor. For an electron in silicon g is close to 2, so the frequency is about 28 GHz for every tesla of field.",
          "A spin qubit is therefore a very small compass needle. Its two states are separated by a microwave frequency, and a microwave pulse at exactly that frequency rotates it between them. This is the same idea as in magnetic resonance imaging, applied to one electron instead of billions of protons.",
        ],
        formula: ["f = g μB B / h ≈ 28 GHz × B (in tesla), for g = 2"],
      },
      {
        h: "A quantum dot holds one electron",
        p: [
          "To use a single electron as a qubit you must trap it and keep it still. A quantum dot does this. Metal gate electrodes on top of a semiconductor chip produce a small electric well, a few tens of nanometres across, and a voltage on a neighbouring gate controls how many electrons sit in it. The dot is tuned to hold exactly one electron. Its charge is then fixed, and the only thing left to use is its spin.",
          "This matters because charge is a poor carrier of quantum information. Electric noise from the surroundings moves charges and destroys their state quickly. Spin couples only weakly to electric noise, so a spin tends to keep its state longer than a charge does. The Loss and DiVincenzo proposal of 1998, listed in this site's research section, is built on that idea.",
          "Two neighbouring dots form a double dot. Lowering the barrier between the dots lets the two electrons feel each other, and this produces the exchange coupling J that is the second main character of the lab. Raising the barrier switches it off.",
        ],
      },
      {
        h: "What the lab's numbers mean as magnetic fields",
        p: [
          "The lab quotes every energy in megahertz, because on a spin qubit an energy is a frequency. With g = 2, one millitesla of field difference corresponds to 28 MHz, so a frequency can be turned into a field by dividing by 28,000 MHz per tesla. This is this page's arithmetic.",
        ],
        list: [
          "The field difference between the two dots, ΔE. In the controlled-Z example of the lab, J = 5 MHz needs ΔE = 8.66 MHz, which is a field difference of 0.31 millitesla between neighbouring dots.",
          "The nuclear field spread σ. A value of 0.1 MHz, which the lab uses as its default, is a field of 3.6 microtesla, millions of times smaller than the applied field. It is small, and it still decides how long the qubit lasts, as the guide on dephasing shows.",
          "The exchange J. This is an energy set by the electrical barrier, not by a magnetic field, and it is switched with a gate voltage. Values of a few megahertz to tens of megahertz give gates of tens to hundreds of nanoseconds.",
        ],
      },
      {
        h: "Worked example: temperature and the Zeeman gap",
        p: [
          "At a field of 0.5 tesla the qubit frequency is 14 GHz. The temperature that corresponds to this gap is h f / kB = 0.67 K, using the standard constants. For the spin to sit in its lower state with high probability, the sample must be much colder than that. A dilution refrigerator at a few tens of millikelvin satisfies the condition easily. This is this page's arithmetic. Vandersypen and colleagues argue that spin qubits may be operated at 1 to 4 K, where a refrigerator has about a thousand times more cooling power, and the Dilution Refrigerator entry in the dictionary explains the usual cooling.",
          "The same gap shows why the field cannot be chosen freely. A higher field gives a larger splitting and a higher frequency, which makes the control electronics more demanding. A lower field makes the spin harder to read and to keep in its lower state. Real devices pick a compromise.",
        ],
      },
      {
        h: "Why silicon",
        p: [
          "The surroundings of the electron decide how long its spin lives. In gallium arsenide, every nucleus of both elements has a spin, and the electron spin feels their changing field, and Petta and colleagues measured a dephasing time of about 10 nanoseconds in a gallium arsenide double dot, limited by these hyperfine interactions. Silicon is better because the most common isotope, silicon-28, has no nuclear spin. Zwanenburg and colleagues give natural silicon as 92 percent silicon-28 and 3 percent silicon-30, so about 5 percent is silicon-29, which does have one. Growing silicon from purified silicon-28 removes almost all of them. The research page on this site describing the 2022 Delft work notes that the device used isotopically purified silicon-28 for this reason.",
          "Silicon has a second advantage that has little to do with physics. Transistors are made from silicon in huge numbers, and a spin-qubit chip is a modified transistor chip. The site's page on silicon spin qubits describes the hope that quantum chips could be built in existing factories.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "The spin is not a tiny rotating ball. It has no classical picture, and the compass needle is only a way to think about the two energy levels.",
          "Spin qubits are not immune to noise. They are less sensitive to electric noise than charge qubits, and they are sensitive to magnetic noise from nuclei, as the lab shows.",
          "The lab models two spins in an ideal double dot. It does not model the dot itself, the valley structure of silicon, the readout, or the wiring.",
          "A qubit frequency of 14 GHz does not mean the gate takes 70 picoseconds. Gate times come from the control pulse and from J, and in the lab they are 25 to 500 nanoseconds.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: change J and ΔE on the Exchange oscillations tab", href: "/spin-qubit-lab" },
      { label: "Guide: Exchange and the swap gate", href: "/spin-qubit-lab#exchange-interaction-and-the-swap-gate" },
      { label: "Dictionary: spin qubit", href: "/dictionary/spin-qubit" },
    ],
    faq: [
      { q: "Is a spin qubit the same as a silicon qubit?", a: "Not exactly. A spin qubit stores information in the spin of an electron. Silicon is one material for it, and gallium arsenide is another. Silicon spin qubits are the most studied now." },
      { q: "Why do I need a magnetic field at all?", a: "Without a field the two spin states have the same energy, and there is no frequency to drive. The field creates the gap that makes the two states distinguishable." },
      { q: "How is a spin qubit rotated?", a: "By a microwave pulse at the qubit frequency, applied either as a magnetic field from an on-chip antenna or as an electric field in a device with a nearby micromagnet. The control guide describes both." },
      { q: "How many electrons does a dot hold?", a: "For a spin qubit, one. The voltages are set so that exactly one electron sits in each dot." },
      { q: "Does the lab simulate a real device?", a: "No. It simulates two ideal spins with an exchange and a field difference, and it adds simple noise. It quotes no device results." },
    ],
    related: ["exchange-interaction-and-the-swap-gate", "nuclear-spins-and-dephasing", "control-readout-and-scaling-of-spin-qubits"],
  },
  {
    slug: "exchange-interaction-and-the-swap-gate",
    title: "Exchange and the swap gate: from J to the square root of swap",
    summary: "How the exchange coupling between two spins works, the formula for the swap probability, the square root of swap, and what a field difference does to it.",
    minutes: 6,
    sections: [
      {
        h: "The Hamiltonian",
        p: [
          "When the barrier between two dots is lowered, the two electrons can hop between the dots virtually. The Pauli exclusion principle allows this hopping only for a particular spin pairing, and the result is a coupling between the spins called the exchange. Written for two spins of one half, it takes a simple form.",
          "The operator S1·S2 equals one half of the total spin squared minus three quarters. The three triplet states, with total spin 1, give S1·S2 = +1/4, and the singlet, with total spin 0, gives −3/4. The lab uses the form J(S1·S2 − 1/4), which puts the triplets at zero and the singlet at −J, in the same units as the rest of the lab: megahertz.",
        ],
        formula: ["H = J (S1·S2 − 1/4) + Ez1 S1z + Ez2 S2z", "triplet energy 0, singlet energy −J, for the exchange part"],
      },
      {
        h: "Only two states matter for the swap",
        p: [
          "The magnetic field leaves |↑↑⟩ and |↓↓⟩ alone apart from a phase, because exchange does not act on the triplet pair. The two opposite-spin states |↑↓⟩ and |↓↑⟩ are different. In that two-state space the exchange acts as a sideways coupling of strength J/2, and the field difference ΔE = Ez1 − Ez2 acts as an energy offset of ±ΔE/2. This is the same mathematics as any two-level system driven off resonance.",
          "The result is a rotation at the frequency Ω = √(J² + ΔE²). A spin pair that starts as |↑↓⟩ oscillates into |↓↑⟩ and back. The probability of finding it swapped after a pulse of length t is the standard off-resonant formula.",
        ],
        formula: ["Ω = √(J² + ΔE²)", "P(↑↓ → ↓↑) = (J/Ω)² sin²(π Ω t)"],
      },
      {
        h: "Worked example: no field difference",
        p: [
          "Set ΔE = 0 and J = 10 MHz. Then Ω = J, and the swap probability is sin²(π J t). It reaches 0.5 at t = 25 ns and 1 at t = 50 ns. At 50 ns the two spins have exchanged states completely, which is a swap gate. At 25 ns the state is halfway between |↑↓⟩ and |↓↑⟩, which is the square root of swap.",
          "The square root of swap is a two-qubit gate that can entangle the spins. Applied twice, it gives the swap. The Loss and DiVincenzo paper listed on this site notes that it, together with single-spin rotations, forms a universal gate set. A separate SciPy matrix exponential of the full four-by-four Hamiltonian reproduces the gate matrix, which has entries (1 ± i)/2 in the middle block, to about 10⁻¹⁶.",
        ],
      },
      {
        h: "Worked example: a field difference spoils the swap",
        p: [
          "Now keep J = 10 MHz and add ΔE = 30 MHz, a field difference of about one millitesla. Then Ω = 31.6 MHz, the period of the oscillation is 31.6 ns, and the largest swap probability is (J/Ω)² = 0.1. The spin pair never gets far from where it started, because the field difference holds each spin in place. With ΔE = 100 MHz the largest swap probability is 0.0099, close to 1 percent.",
          "This is why the exchange gate is natural when the two dots are alike, and why a device with a deliberate field difference, for example from a micromagnet that makes each dot's frequency distinct, needs a different gate. The next guide shows that gate. In a device where the dots have different fields, a swap needs J much larger than ΔE, or a pulse that moves the field difference away.",
        ],
        table: "swap",
      },
      {
        h: "How small a field difference can the square root of swap take?",
        p: [
          "A pulse that is calibrated for ΔE = 0 but is used with a small leftover ΔE has an error. The table shows the infidelity of the square-root-of-swap pulse at J = 10 MHz for several ΔE. At ΔE = 0.5 MHz the infidelity is 6.2 × 10⁻⁴, at 1 MHz it is 2.5 × 10⁻³, and at 2 MHz it is 1.0 × 10⁻². Those numbers follow (ΔE/J)²/4 closely for small ΔE, which is an observation from the table and not a derivation. For the pulse to reach an infidelity of 10⁻³, the field difference has to be below about 0.6 MHz at J = 10 MHz.",
          "The scaling is quadratic, the same as for most small calibration errors. Halving the field difference cuts the error by four.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Exchange is not magnetic. It comes from electrostatics and the exclusion principle, and it is controlled by a gate voltage, not by a magnetic field.",
          "J depends exponentially on the barrier gate voltage, so a small voltage error is a large J error. The lab treats a J error as a random relative spread, and it does not model the voltage.",
          "The lab uses perfectly square pulses. Real pulses have rise times, and a rise time that is not short compared with the pulse changes the result.",
          "A swap is not always a gate you want. In a quantum processor with several spins, an unwanted exchange on idle pairs is an error, and it is a main reason that J must be switched fully off.",
          "The two-state picture assumes two electrons in two dots. It leaves out the doubly occupied states, which matter when J is large compared with the dot energy spacing.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Exchange oscillations tab, set ΔE = 0 then 30", href: "/spin-qubit-lab" },
      { label: "Guide: The controlled-Z gate and the gradient", href: "/spin-qubit-lab#the-controlled-z-gate-and-the-gradient" },
      { label: "Dictionary: qubit connectivity", href: "/dictionary/qubit-connectivity" },
    ],
    faq: [
      { q: "Why is it called the square root of swap?", a: "Applying it twice gives the swap gate. The state after half the swap time is halfway between the starting arrangement and the swapped one." },
      { q: "Is the square root of swap enough for a quantum computer?", a: "With single-spin rotations it is universal, as the Loss and DiVincenzo proposal pointed out. Controlled-Z gates are often used instead because the pulses are simpler to calibrate when there is a field difference." },
      { q: "What does J = 10 MHz mean in energy?", a: "A frequency of 10 MHz corresponds to an energy of h × 10 MHz, about 41 nanoelectronvolts. This is this page's arithmetic from the Planck constant." },
      { q: "Why does the field difference reduce the swap?", a: "Because the two opposite-spin states then have different energies, and the exchange can only mix states that are close in energy. The mixing is weaker the bigger the difference is compared with J." },
      { q: "Does the swap work between spins that are far apart?", a: "Not directly. The coupling comes from overlap of the electron wave functions, so it exists between neighbouring dots only." },
    ],
    related: ["what-a-spin-qubit-is", "the-controlled-z-gate-and-the-gradient", "noise-and-gate-error-in-spin-qubits"],
  },
  {
    slug: "the-controlled-z-gate-and-the-gradient",
    title: "The controlled-Z gate and the gradient: J t = 1/2 and ΔE = J√(4n² − 1)",
    summary: "Why exchange with a field difference gives a controlled-Z gate, the exact conditional phase, the calibration condition for a square pulse, and how calibration errors cost fidelity.",
    minutes: 7,
    sections: [
      {
        h: "What a controlled-Z gate asks for",
        p: [
          "A controlled-Z gate multiplies one of the four two-spin basis states by −1, a phase of one half turn, and leaves the other three alone. In a device the exchange pulse produces this phase together with some extra phases on individual spins. Those extra phases are rotations of single spins about z. Single-spin z rotations are cheap in a spin processor, because they can be applied in software by redefining the reference of each qubit's phase. A gate that is a controlled-Z up to such rotations is therefore a full controlled-Z gate for practical purposes. The lab scores gates in that way.",
          "A deliberate field difference between the dots is common in silicon devices, since it gives each qubit its own frequency and lets them be addressed one by one. When ΔE is much larger than J, the swap is suppressed, as the previous guide showed, and what is left is mostly a phase that depends on the spin pair. That is the controlled phase.",
        ],
      },
      {
        h: "The conditional phase is exactly 2π J t",
        p: [
          "In the space of opposite spins the evolution is a rotation. The diagonal entries of the evolution operator for |↑↓⟩ and |↓↑⟩ share a common phase factor e^{iπJt}, which comes from the −J/2 shift of the exchange. Each is multiplied by a complex number, and these two numbers are complex conjugates of each other, because ΔE enters with opposite signs. In the product of the two entries their phases cancel, and the common factor squared, e^{2πiJt}, is left. The states |↑↑⟩ and |↓↓⟩ are not shifted by the exchange, so the combined phase is 2π J t. The combined phase is the phase of |↑↑⟩ times that of |↓↓⟩, divided by the product of the phases of the two opposite-spin states. This holds for any ΔE and for a square pulse.",
          "The lab prints this number as the conditional phase. It is 0.5 turn exactly when J t = 1/2, for example 100 ns at J = 5 MHz. This is this page's derivation, and the lab's engine and an independent SciPy calculation both give 0.5 for the calibrated gates. What this number does not guarantee is that the gate has no swap error. For that, the second condition is needed.",
        ],
        formula: ["conditional phase = 2π J t (square pulse, any ΔE)", "target: J t = 1/2"],
      },
      {
        h: "The swap must close: ΔE = J√(4n² − 1)",
        p: [
          "At the end of the pulse, the two-state rotation must have returned to its starting point, or some of |↑↓⟩ has been left in |↓↑⟩. The rotation completes whole turns when Ω t is a whole number n. With t = 1/(2J) this means Ω = 2nJ. Since Ω² = J² + ΔE², the field difference must be ΔE = J√(4n² − 1).",
          "The smallest solution, n = 1, is ΔE = √3 J = 1.73 J. The next ones are √15 J = 3.87 J for n = 2, √35 J = 5.92 J for n = 3, and √63 J = 7.94 J for n = 4. Russ and colleagues, in the sources, analyse this kind of square-pulse gate, which they call a dc controlled-phase gate, and present a synchronization method that avoids spin flips. This exact formula was not found in the part of their paper that was read, so it is this page’s own derivation, checked against Qiskit and SciPy in the checking guide.",
        ],
        formula: ["Ω t = n and J t = 1/2 give Ω = 2 n J", "ΔE = J √(4 n² − 1): 1.73 J, 3.87 J, 5.92 J, 7.94 J, ..."],
      },
      {
        h: "Worked example: J = 5 MHz",
        p: [
          "Take J = 5 MHz. The pulse length is 1/(2 × 5 MHz) = 100 ns. For n = 1 the field difference is 8.66 MHz, for n = 2 it is 19.36 MHz and for n = 3 it is 29.58 MHz. In the lab each of these gives an infidelity of zero to machine precision, and a conditional phase of exactly 0.5 turn.",
          "What does the engine give when ΔE/J is not at one of those values? The table shows it. At ΔE/J = 1 the infidelity is 0.166. At 2 it is 0.013, at 3 it is 0.047 and at 5 it is 0.019. The error is not a simple falling curve. It oscillates, because the swap oscillation closes only at the calibrated ratios. At ΔE/J = 11 the oscillation is between turns (5.52 turns), and the infidelity is 0.0041. At 21 it is 0.0011. A large field difference makes the leftover swap small, with infidelity near 0.5/(ΔE/J)² at the points halfway between calibrated ones, but never zero in a square pulse unless the ratio is one of the calibrated values. That 0.5 coefficient is an observation from the table (0.47 at ΔE/J = 5, 0.49 at 11 and 0.50 at 21), not a derivation.",
        ],
        table: "cz",
      },
      {
        h: "Worked example: calibration errors",
        p: [
          "The second table in the page above lists errors when one parameter is off by 1, 2 or 5 percent. For n = 1 at J = 5 MHz, a J that is 1 percent too large costs 7.0 × 10⁻⁵, 2 percent costs 2.8 × 10⁻⁴ and 5 percent costs 1.8 × 10⁻³. A pulse that is 1 percent too long costs 1.9 × 10⁻⁴ and 5 percent costs 4.6 × 10⁻³. A field difference that is 1 percent off costs 6.9 × 10⁻⁵ for n = 1, 1.1 × 10⁻⁴ for n = 2 and 1.1 × 10⁻⁴ for n = 3.",
          "All of these are quadratic: doubling the error multiplies the infidelity by about four. To stay at 10⁻⁴ infidelity, the pulse length must be held within about 0.7 percent and J within about 1.2 percent, which follow from the quadratic scaling and are this page's arithmetic. In a real device J is controlled by a gate voltage through an exponential relation, so a percent-level control of J needs a very stable voltage.",
        ],
      },
      {
        h: "What the lab does not model",
        list: [
          "Smooth pulses. A square pulse is the simplest case. Shaped pulses with a slow turn-on can reach the same target, and as I understand it, when ΔE is very large a slow pulse follows the eigenstates and gives a controlled phase with a small swap error. The lab's numbers apply only to square pulses.",
          "The change of ΔE during the pulse. In a real device, changing the voltage on the barrier gate shifts the dots' fields slightly too.",
          "Crosstalk to other spins. The lab has two spins only.",
          "Single-spin gates. A controlled-Z gate is useful only together with them.",
        ],
        callout: "A larger gradient does not make the square-pulse gate better, but it does make the qubits easier to tell apart. The lab shows that the n = 1, 2 and 3 pulses are equally exact without noise, and with noise the larger n costs about 10 percent more error. The gradient is chosen for addressing, and the gate is calibrated to match it.",
      },
    ],
    tryIt: [
      { label: "Lab: Controlled-Z gate tab, set n = 1, 2 and 3", href: "/spin-qubit-lab" },
      { label: "Lab: Noise tab, compare n = 1 with n = 3", href: "/spin-qubit-lab" },
      { label: "Guide: Noise and gate error in spin qubits", href: "/spin-qubit-lab#noise-and-gate-error-in-spin-qubits" },
    ],
    faq: [
      { q: "Why must the swap close?", a: "Because a leftover swap moves part of the state from |↑↓⟩ to |↓↑⟩. The calibration makes that rotation complete a whole number of turns, so nothing is left over." },
      { q: "Why is the conditional phase exact for any field difference?", a: "Because the diagonal entries for the two opposite-spin states have opposite phase contributions from the field difference, which cancel in the product. What remains is the phase from the exchange shift, 2π J t." },
      { q: "Is the lab's controlled-Z up to single-spin rotations realistic?", a: "Yes in the sense that z rotations are applied in software in many spin processors. The lab does not model how the rotations are tracked." },
      { q: "Can I use any n?", a: "Yes, as long as the field difference matches J√(4n² − 1). Larger n means a larger gradient for the same J, which affects addressing and crosstalk, and the lab does not model those." },
      { q: "What is the process infidelity?", a: "One minus the entanglement fidelity, |Tr(T†U)|²/16. For four-level systems the average-gate infidelity is 4/5 of this number." },
    ],
    related: ["exchange-interaction-and-the-swap-gate", "noise-and-gate-error-in-spin-qubits", "control-readout-and-scaling-of-spin-qubits"],
  },
  {
    slug: "nuclear-spins-and-dephasing",
    title: "Nuclear spins and dephasing: where T2* comes from",
    summary: "Why a spin qubit loses its phase in a fraction of a microsecond to tens of microseconds, the quasi-static noise model, and the conversion between a field spread σ and the time T2*.",
    minutes: 6,
    sections: [
      {
        h: "A field that is the same in one run and different in the next",
        p: [
          "The electron in a dot does not sit in a perfectly known magnetic field. Besides the applied field, it feels the field of the nuclei that overlap with its wave function. Each nucleus with a spin has a tiny magnetic moment, and their sum is a random field, called the Overhauser field. It changes slowly, because the nuclear spins interact weakly with each other and with their surroundings. Over the length of one gate the field is nearly constant, but from one run of the experiment to the next it takes a different value.",
          "The simplest model of this is quasi-static noise. In each run, the spin sees a constant frequency shift δ drawn from a Gaussian distribution with spread σ, in megahertz. The shift is constant inside the run, and it is independent between runs. The lab uses this model for both spins, with independent shifts. This is a model, and real noise is more complicated, as the guide on Ramsey and echo explains.",
        ],
      },
      {
        h: "From σ to T2*",
        p: [
          "A spin that starts on the equator of the Bloch sphere, in the state (|↑⟩ + |↓⟩)/√2, rotates around the z axis at a frequency δ. After a time t it has turned by the phase 2πδt. Averaged over the Gaussian spread, the signal that remains is the average of cos(2πδt), which for a Gaussian is exp(−(2πσt)²/2). Writing this as exp(−(t/T2*)²) defines the dephasing time T2* = 1/(√2 π σ).",
          "Two features are worth noting. The decay is Gaussian in time, not exponential, which comes directly from the static noise. And T2* is a property of an ensemble of runs, not of one run. Any single run is a perfect rotation by an unknown angle.",
        ],
        formula: ["signal(t) = exp(−(2π σ t)² / 2) = exp(−(t/T2*)²)", "T2* = 1 / (√2 π σ), σ in MHz, T2* in µs"],
      },
      {
        h: "Worked examples",
        p: [
          "A spread of σ = 0.1 MHz gives T2* = 2.25 µs. At t = 1 µs the signal is exp(−(1/2.25)²) = 0.82, which the lab's Ramsey table gives as 0.8209, and at 2 µs it is 0.454. At 5 µs it is 0.0072, so the qubit has lost nearly all of its phase.",
          "A spread of 0.02 MHz gives T2* = 11.3 µs, and 0.5 MHz gives 0.45 µs. As a field, 0.1 MHz is 3.6 microtesla, so a spread of a few microtesla in the field is enough to limit the qubit to a few microseconds.",
          "These are this page's arithmetic from the formula. The checking guide simulates 200,000 runs and gets 0.4541 ± 0.0013 for the signal at 2 µs, against 0.4540 from the formula.",
        ],
      },
      {
        h: "Where do the nuclear spins come from?",
        p: [
          "About 5 percent of natural silicon is the isotope silicon-29, which has a nuclear spin of one half: Zwanenburg and colleagues give 92 percent silicon-28 and 3 percent silicon-30, which have none. A device made from natural silicon therefore has a nuclear field from the 29Si atoms near each dot. Growing the silicon from material enriched in silicon-28 reduces the number of 29Si atoms by orders of magnitude, and with them the noise. Veldhorst and colleagues used material with 800 parts per million of silicon-29 left. The Delft work described on this site's research page used purified silicon-28 in a silicon-germanium structure.",
          "In gallium arsenide, every atom has a nuclear spin, and the dephasing time is much shorter. Petta and colleagues measured about 10 nanoseconds in gallium arsenide. In enriched silicon, Yoneda and colleagues report 20 microseconds and Veldhorst and colleagues measured 120 microseconds with 800 parts per million of silicon-29. The lab does not take these as input.",
        ],
      },
      {
        h: "Other sources of dephasing",
        p: [
          "Nuclei are not the only noise. Electric noise from charges moving near the dot changes J, and in a device with a micromagnet it also changes the qubit frequency, because the electron sits in a field gradient and the motion of its position changes the field it feels. This is why devices with a micromagnet can have a shorter T2* than their nuclear environment alone would suggest, as I understand it. The lab includes the exchange part, as a relative spread in J, and it does not include the electric-noise part for single-spin frequencies.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Calling T2* the lifetime of the qubit. It is the time over which an unknown but constant phase error makes an average signal decay. A spin echo can recover most of the signal, as the guide on echo shows.",
          "Using the exponential decay exp(−t/T) for static noise. The Gaussian form follows from the model, and a fit to an exponential gives a different time.",
          "Mixing T2* with the time a gate takes. The error of a gate depends on the ratio of the two, as the next guide shows.",
          "Assuming σ is the same for both spins and all runs. The lab does so for simplicity. In a real device the two dots can differ.",
          "Treating the natural 5 percent as the figure for every material. Enriched wafers are described by their own residual fractions, such as the 800 parts per million in the experiment of Veldhorst and colleagues.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ramsey and echo tab, move σ and read T2*", href: "/spin-qubit-lab" },
      { label: "Guide: Ramsey, echo and the limits of the static model", href: "/spin-qubit-lab#ramsey-echo-and-the-limits-of-static-noise" },
      { label: "Dictionary: coherence time", href: "/dictionary/coherence-time" },
    ],
    faq: [
      { q: "What is the difference between T2* and T2?", a: "T2* is the decay time of a Ramsey signal, which includes the effect of slowly varying noise. T2 is usually the decay time of a spin echo, in which a constant error is cancelled. T2 is longer than T2* when the noise is slow." },
      { q: "Why is the decay Gaussian?", a: "Because the phase error in each run is proportional to time and has a Gaussian spread, and the average of the cosine of a Gaussian variable is a Gaussian function of time." },
      { q: "Does a larger magnetic field help?", a: "It does not change the nuclear field spread directly. It changes other things, such as how readily the nuclei flip, the readout, and the qubit frequency. The lab does not model these." },
      { q: "How much of a nuclear field is 0.1 MHz?", a: "For g = 2, 3.6 microtesla. That is the arithmetic of dividing by 28,000 MHz per tesla." },
      { q: "Can nuclear noise be removed?", a: "It can be reduced by purifying the silicon, by echo sequences, or by measuring the field and correcting for it. The lab shows the effect of the first two only through the choice of σ and the echo." },
    ],
    related: ["what-a-spin-qubit-is", "noise-and-gate-error-in-spin-qubits", "ramsey-echo-and-the-limits-of-static-noise"],
  },
  {
    slug: "noise-and-gate-error-in-spin-qubits",
    title: "Noise and gate error in spin qubits: why a faster gate is a better gate",
    summary: "How quasi-static nuclear noise and exchange noise turn into gate infidelity, the scaling with pulse length, and an error budget for a target fidelity.",
    minutes: 7,
    sections: [
      {
        h: "From a spread in frequency to a gate error",
        p: [
          "A gate is a pulse of fixed length. If the spin frequencies differ from their nominal values by a random constant amount, the pulse produces the wrong unitary, and the error depends on how far the frequencies move during the pulse. For frequency shifts δ1 and δ2 on the two spins, the phase errors are 2π δ t, so the error scale is σ t, the product of the spread and the pulse length. Because errors in the phase add as squares in the fidelity, the infidelity is proportional to (σ t)².",
          "The lab averages over the spread on a fixed grid of noise values, and its numbers are verified against random sampling in Python. For the controlled-Z gate at J = 5 MHz and σ = 0.1 MHz, the grid gives an infidelity of 1.72 × 10⁻³. In the checking guide, 20,000 random draws give 1.712 × 10⁻³ with a sampling error of 0.012 × 10⁻³, and 40-point quadrature agrees with the grid to two parts in a hundred thousand.",
        ],
      },
      {
        h: "The (σ t)² law",
        p: [
          "In the lab, doubling σ multiplies the infidelity by 4.00, 4.00 and 3.98 in the three doublings from 0.025 to 0.2 MHz. The coefficient in infidelity = c (σ t)² is 17.25 for n = 1, 19.1 for n = 2, 19.4 for n = 3 and 19.6 for n = 4 and 6. For the square root of swap with J = 10 MHz and a 25 ns pulse, c = 17.9. These coefficients are observations from the engine and are not derived here.",
          "Written with T2* instead of σ, using σ = 1/(√2 π T2*), the controlled-Z error is close to 0.87 (t/T2*)² for n = 1. A gate that takes one tenth of T2* has an error near 0.9 percent, and a gate that takes one thirtieth has an error near 0.1 percent. These ratios are this page's arithmetic from the coefficient.",
        ],
        formula: ["infidelity ≈ c (σ t)², c ≈ 17 to 20", "infidelity ≈ 0.87 (t / T2*)² for the n = 1 controlled-Z"],
      },
      {
        h: "Worked example: speed",
        p: [
          "Because the gate time is 1/(2J) for the controlled-Z, a larger J shortens the pulse and reduces the error. At σ = 0.1 MHz the engine gives an infidelity of 4.2 × 10⁻² at J = 1 MHz with a 500 ns pulse, 1.1 × 10⁻² at J = 2 MHz, 1.7 × 10⁻³ at 5 MHz, 4.3 × 10⁻⁴ at 10 MHz and 1.1 × 10⁻⁴ at 20 MHz with a 25 ns pulse. Doubling J cuts the error by four.",
          "The practical limit is not in this model. A large J needs a low barrier, which makes the gate more sensitive to charge noise, because J depends exponentially on the gate voltage. The lab includes this through a random relative error in J, and it does not link the size of J to the noise level.",
        ],
        table: "noise",
      },
      {
        h: "Worked example: an error budget",
        p: [
          "Suppose the target is a controlled-Z infidelity of 10⁻³ with a 100 ns pulse. From infidelity = 17.25 (σ t)², the spread must satisfy σ t ≤ 7.6 × 10⁻³, so σ ≤ 0.076 MHz, which corresponds to T2* = 2.96 µs. The engine confirms this: at σ = 0.0761 MHz it gives 9.99 × 10⁻⁴. For a target of 10⁻⁴, σ must be 0.024 MHz and T2* about 9.4 µs, and the engine gives 9.9 × 10⁻⁵ at that spread. These are this page's arithmetic, checked with the lab's engine.",
          "The same arithmetic applies to the other target. For a given gate time, every factor of ten in the infidelity needs a factor of 3.2 in σ. This is why purifying the silicon, which can reduce σ by large factors, was so important for the first high-fidelity two-qubit gates, as the Delft paper on this site's research page, which used purified silicon-28, illustrates.",
        ],
      },
      {
        h: "Exchange noise",
        p: [
          "The exchange J also fluctuates, because it responds exponentially to the barrier voltage and charge noise changes the barrier. The lab models this as a Gaussian relative spread σJ in J, constant during a gate. For the controlled-Z gate at n = 1, the engine gives an infidelity of 9.3 × 10⁻⁷ at σJ = 0.1 percent, 9.3 × 10⁻⁵ at 1 percent and 2.3 × 10⁻³ at 5 percent, which is close to 0.93 σJ² for small σJ. For the square root of swap it is about half of this, 0.46 σJ². These coefficients are observations from the engine.",
          "The two kinds of noise add. With σ = 0.1 MHz and σJ = 0 the controlled-Z infidelity is 1.72 × 10⁻³, with σJ = 1 percent alone it is 9.3 × 10⁻⁵, and with both the engine gives 1.8 × 10⁻³, the same as the sum. This is a result of the model and only holds when the errors are small.",
        ],
      },
      {
        h: "What the model leaves out",
        list: [
          "Fast noise. The model assumes the noise is constant during the pulse. A noise with fast components damages the gate in a different way, and the (σ t)² law does not apply to it.",
          "Relaxation and leakage. There is no energy decay and no coupling to states outside the four-level space.",
          "Frequency-dependent errors from the control electronics, such as pulse distortion.",
          "Errors from single-spin gates and measurement. A computation needs those too.",
          "Charge noise acting on ΔE. The lab treats ΔE as fixed apart from the nuclear shifts.",
        ],
        callout: "The (σ t)² law shows the benefit of speed and of a quiet material. It is a result for a particular model, and it is not a prediction for a device. Measured device fidelities are given by the papers, and this site's research page on the 2022 Delft work quotes about 99.65 percent for its two-qubit gate.",
      },
    ],
    tryIt: [
      { label: "Lab: Noise and gate error tab, change J and σ", href: "/spin-qubit-lab" },
      { label: "Lab: compare n = 1 with n = 3 at the same σ", href: "/spin-qubit-lab" },
      { label: "Research: Xue et al., 2022", href: "/research/xue-spin-qubits-surface-code-threshold-2022" },
    ],
    faq: [
      { q: "Does a larger gradient reduce the noise error?", a: "Not in this model. The error for n = 2 and 3 is about 10 percent higher than for n = 1 at the same J and σ. The gradient is chosen for addressing, and the lab does not model crosstalk." },
      { q: "Why does a faster gate not always win in practice?", a: "A faster gate needs a larger J, which comes with a lower barrier and more sensitivity to charge noise, and a shorter pulse needs electronics with a wider bandwidth. The lab does not model these." },
      { q: "Is the 17.25 coefficient exact?", a: "It is the value measured from the engine for n = 1. The ratio to 4π² is close to 7/16, but the lab does not rely on a closed form for it." },
      { q: "Why does the grid average give the same answer as random sampling?", a: "Because the noise is smooth, a fixed grid of weighted points gives the same average as many random samples, without the sampling error. The lab checks this against random draws." },
      { q: "What fidelity does a device need?", a: "That depends on the error-correcting code. The research page on this site quotes about 99 percent for the surface code in the Delft paper, and the error correction guides on this site discuss thresholds." },
    ],
    related: ["the-controlled-z-gate-and-the-gradient", "nuclear-spins-and-dephasing", "ramsey-echo-and-the-limits-of-static-noise"],
  },
  {
    slug: "ramsey-echo-and-the-limits-of-static-noise",
    title: "Ramsey, echo and the limits of the static-noise model",
    summary: "How a Ramsey experiment and a Hahn echo measure a spin's coherence, why the echo cancels a constant error, and what the lab's drift model can and cannot say.",
    minutes: 6,
    sections: [
      {
        h: "Two experiments",
        p: [
          "A Ramsey experiment puts the spin on the equator of the Bloch sphere, lets it evolve freely for a time t, and then measures how much of the phase is still known. It is the experiment that measures T2*. If the frequency has a constant but unknown error in each run, the signal decays as a Gaussian, which the previous guides covered.",
          "A Hahn echo adds one step. Halfway through, at t/2, a pulse flips the spin by half a turn. The phase that built up before the flip is then undone by the phase that builds up afterwards, as long as the frequency error was the same in the two halves. Any error that is constant during the run cancels exactly, and only the part of the error that changes during the run remains. For the static noise model of the earlier guides, the echo signal does not decay at all.",
        ],
      },
      {
        h: "A model with drift",
        p: [
          "Real fields do change during a run, so a model with only static noise is too optimistic for the echo. The lab adds the simplest change: a linear drift. The frequency error is δ(t) = δ0 + g t, where δ0 is Gaussian with spread σ, as before, and the drift rate g is Gaussian with spread σg in megahertz per microsecond.",
          "For the Ramsey experiment the phase is 2π(δ0 t + g t²/2), whose variance gives a signal exp(−(2π)²(σ²t² + σg² t⁴/4)/2). For the echo, the constant part cancels, and the leftover phase is 2π g (t/2)², so the signal is exp(−(2π σg (t/2)²)²/2). The time at which the echo signal drops to 1/e is t = √(4√2/(2π σg)). These formulas are this page's own derivation, and the checking guide’s 200,000 simulated runs, with the field integrated over each run, give 0.9610 ± 0.0001 for the echo signal at 3 µs and σg = 0.02, against 0.9608 from the formula.",
        ],
        formula: ["Ramsey: exp(−(2π)² (σ² t² + σg² t⁴ / 4) / 2)", "Echo: exp(−(2π σg (t/2)²)² / 2)", "echo 1/e time = √(4√2 / (2π σg))"],
      },
      {
        h: "Worked example",
        p: [
          "Take σ = 0.1 MHz, so T2* = 2.25 µs, and drift spreads of 0.002, 0.005, 0.01 and 0.02 MHz per microsecond. The echo signal falls to 1/e at 21.2, 13.4, 9.5 and 6.7 µs. With σg = 0.002 the echo lasts about 9.4 times as long as T2*. With σg = 0.02 it lasts about three times as long.",
          "The table lists the signals. At 5 µs, a Ramsey signal with no drift is 0.0072 and the echo with σg = 0.005 is 0.981. At 10 µs the echo with σg = 0.005 is 0.735, and with σg = 0.02 it is 0.007. The two Ramsey columns are close, because with these numbers the static part dominates the Ramsey decay for as long as there is any signal left. At 3 µs they give 0.169 and 0.168.",
        ],
        table: "coherence",
      },
      {
        h: "Reading the model honestly",
        p: [
          "A constant spread plus a linear drift is a toy model. It has two parameters and a closed form, which makes it easy to understand. Real noise has a spectrum, and the loss of coherence under an echo depends on that spectrum. Yoneda and colleagues found that the dephasing in their silicon device came from charge noise with a 1/f spectrum over seven decades of frequency, which is noise dominated by low frequencies, the kind an echo partly cancels. Veldhorst and colleagues, in purified silicon, measured T2* = 120 µs and a Hahn echo time of 1.2 ms. The lab does not predict any such number.",
          "The echo shows an idea that holds more generally. If noise is slow compared with the pulse sequence, a sequence of flips can cancel it. This is the basis of dynamical decoupling, in which many flips are applied in a row. In the experiment of Veldhorst and colleagues, a CPMG sequence of repeated flips extended the coherence time from 1.2 ms with one echo to 28 ms. The lab has no sequences beyond the single echo.",
        ],
      },
      {
        h: "Echo and two-qubit gates",
        p: [
          "A controlled-Z gate is not an echo, and it has no built-in refocusing. Its phase builds up for the whole pulse, so the nuclear noise enters as in the previous guide. A circuit can add echo pulses on idle qubits to protect them while another gate acts, and the cost is extra gates. The lab does not simulate multi-qubit circuits.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing that an echo cancels all noise. It cancels only what is the same on both sides of the flip.",
          "Comparing a T2* from a Ramsey measurement with an echo time as if both were lifetimes of the same quantity. They answer different questions.",
          "Reading the lab's echo times as device numbers. The drift spread is a free parameter of a toy model.",
          "Forgetting that the flip pulse itself is imperfect. A real echo has the error of the flip, which the lab does not include.",
          "Using a Gaussian for the echo decay in general. The Gaussian form comes from the linear drift. Other noise gives other shapes.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ramsey and echo tab, set drift to 0.002 and 0.02", href: "/spin-qubit-lab" },
      { label: "Guide: Nuclear spins and dephasing", href: "/spin-qubit-lab#nuclear-spins-and-dephasing" },
      { label: "Dictionary: decoherence", href: "/dictionary/decoherence" },
    ],
    faq: [
      { q: "Why does the echo flip halfway?", a: "So that the phase gained in the second half has the opposite sign from the phase gained in the first half. A constant error then cancels exactly." },
      { q: "Is the echo time the same as T2?", a: "In this model the echo time plays the role of T2. In real devices T2 depends on how the noise is distributed in frequency, and the number is read from an echo experiment." },
      { q: "What is dynamical decoupling?", a: "A sequence of many flips that cancels slow noise more completely than a single echo does. The lab does not simulate it." },
      { q: "Why is the Ramsey signal Gaussian but the echo signal also Gaussian?", a: "Both come from a phase error with a Gaussian spread. In the Ramsey case the error grows linearly with time for the static part, and in the echo case the leftover error from the drift grows as the square of the time." },
      { q: "What is the unit of σg?", a: "Megahertz per microsecond. It is the spread of the rate at which the spin's frequency drifts during the run." },
    ],
    related: ["nuclear-spins-and-dephasing", "noise-and-gate-error-in-spin-qubits", "reproduce-the-spin-qubit-lab-in-python"],
  },
  {
    slug: "control-readout-and-scaling-of-spin-qubits",
    title: "Control, readout and scaling: what the lab leaves out of a spin-qubit processor",
    summary: "How single spins are rotated and read out, why the field difference is also an addressing tool, and what limits the scale-up of a spin-qubit chip.",
    minutes: 6,
    sections: [
      {
        h: "A processor needs more than a two-qubit gate",
        p: [
          "The lab simulates one thing, a pair of spins with exchange. A quantum processor also needs a way to rotate each spin alone, a way to read it out, a way to put it in a known state at the start, and a way to do all of this for many qubits at once. DiVincenzo's list of requirements, which has an entry on this site's research section, makes the same point: the two-qubit gate is only one item of five. This guide describes the other items in outline, from the papers in the sources, and the lab does not simulate any of it.",
        ],
      },
      {
        h: "Rotating a single spin",
        p: [
          "A single-spin rotation is a resonant microwave pulse at the qubit frequency. There are two common ways to apply it. In electron spin resonance, an on-chip line carries an oscillating current, which makes an oscillating magnetic field at the spin, as in the experiment of Veldhorst and colleagues. In electric-dipole spin resonance, an oscillating voltage on a gate shakes the electron back and forth through a field gradient, and the spin sees an oscillating field in its own frame. The gradient comes from a micromagnet near the dots, as in the experiment of Pioro-Ladrière and colleagues, who rotated two electrons individually this way, and it is the same kind of field difference as the ΔE used in the lab's controlled-Z gate.",
          "That gives the field difference two jobs. It makes each qubit's frequency distinct, so a pulse at one frequency rotates only one spin, and it enables the controlled-Z gate of the earlier guide. The same difference that makes addressing easy makes a swap harder. In the lab's numbers, a J of 5 MHz calls for a ΔE of 8.7 MHz, so with n = 1 the frequencies of neighbouring qubits differ by less than twice the exchange. A pulse that is short in time has a wide frequency spread, of the order of 1/t, which is 10 MHz for a 100 ns pulse. A fast single-spin rotation can therefore also disturb a neighbour whose frequency is only a few megahertz away. This crosstalk problem is not modelled in the lab.",
        ],
      },
      {
        h: "Reading a spin out",
        p: [
          "Spin is hard to measure directly, so most schemes convert it to charge first. In one scheme, called Pauli spin blockade, two electrons in a double dot can move between the dots only when their spins are in a certain pairing, and a nearby charge sensor detects whether they moved. In another, an electron is allowed to leave its dot only if its spin has the higher energy, and the sensor detects the electron leaving. Elzerman and colleagues read out a single spin in one shot with the second kind and a quantum point contact as the sensor, and Zwanenburg and colleagues list Pauli spin blockade among the main advances in silicon dots. Both turn the spin into a charge signal. The Loss and DiVincenzo paper on this site discusses this idea, spin-to-charge conversion, as the way to read out.",
          "Readout takes time, because the charge sensor signal is small and must be averaged, and the readout fidelity is a separate error that adds to the gate error. A two-qubit gate fidelity quoted in a paper usually comes from a protocol that separates the errors of state preparation and measurement from those of the gate, for example the gate set tomography used in the Delft work, as this site's research page describes.",
        ],
      },
      {
        h: "What the 2022 results showed",
        p: [
          "The research page on this site on the Delft paper by Xue and colleagues lists single-qubit gate fidelities of about 99.8 percent and a two-qubit gate fidelity of about 99.65 percent in an isotopically purified silicon device, near the level the surface code needs. It states that this was one of three papers published together in 2022. For the lab, the point is the order of magnitude: an infidelity of 3.5 × 10⁻³ for 99.65 percent is of the same order as the 1.7 × 10⁻³ that the lab gives at σ = 0.1 MHz and J = 5 MHz. The two numbers are not comparable in detail, because the lab includes only one error source, the device has others, and the fidelity measures differ.",
        ],
      },
      {
        h: "Scaling up",
        p: [
          "The site's page on silicon spin qubits describes the main hope, that a chip made with transistor processes could hold very many qubits, and the main difficulties: uniform devices, short control lines and local control electronics. A few of these can be put in numbers from the lab's own arithmetic.",
        ],
        list: [
          "Wiring. Each dot needs several gate lines, and the qubits sit at a very low temperature. The dilution refrigerator in the dictionary has limited space and cooling power, and the number of lines to the room-temperature electronics becomes a bottleneck. Vandersypen and colleagues expect that below 100 mK only very simple electronics can sit near the qubits without too much heat, and argue that operating at 1 to 4 K, with about a thousand times more cooling power, would make room for more.",
          "Uniformity. The lab assumes that J and ΔE can be set to chosen values. In a real array each dot has its own offsets from disorder, and each device is tuned separately. Variation in the energy splitting between silicon's valleys is one such source: Zwanenburg and colleagues describe it as very sensitive to atomic-scale details of the interface, mostly 0.3 to 1.2 meV in silicon inversion layers, with some values much smaller.",
          "Connectivity. Exchange works only between neighbouring dots, so a spin processor has nearest-neighbour connectivity unless there are links. The dictionary entry on qubit connectivity explains the cost of that.",
          "Calibration. Every gate has the sensitivity shown in the guide on the controlled-Z gate. In the lab's model a 1 percent error in J costs 7 × 10⁻⁵ of fidelity in each gate, and an array of a million spins has a very large number of such parameters to tune, so calibration is itself a large task.",
        ],
      },
      {
        h: "Limits of this guide",
        list: [
          "The descriptions of control and readout are qualitative summaries of the papers in the sources. They are not simulated, and the details differ between devices.",
          "No claim is made about any company's roadmap. The Diraq and RIKEN hardware pages on this site describe specific systems.",
          "The comparison of the lab's number with a measured fidelity is for orientation only.",
          "The guide does not say that spin qubits are better or worse than other kinds. The comparison guide on this site sets the main approaches side by side.",
        ],
      },
    ],
    tryIt: [
      { label: "Hardware: Diraq Core 1", href: "/hardware/diraq-core1" },
      { label: "Future: silicon spin qubits", href: "/future/silicon-spin-qubits-future" },
      { label: "Guide: Comparison of qubit types", href: "/learn/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom" },
    ],
    faq: [
      { q: "Do spin qubits need a micromagnet?", a: "Not always. A micromagnet gives a field gradient for electric driving and addressing. Other devices use microwave magnetic fields from an antenna and different ways to make the qubit frequencies distinct." },
      { q: "Why is readout done through charge?", a: "A single spin has a tiny magnetic moment that is hard to detect directly, while a single electron's charge can be sensed by a nearby transistor-like device." },
      { q: "Is 99.65 percent good enough?", a: "It is close to the level the surface code needs in the usual estimates, as the site's research page says. A useful computation needs far more than that, and the error correction guides discuss why." },
      { q: "Why are spin qubits small?", a: "Vandersypen and colleagues describe dots smaller than 100 nm, with a dot-to-dot pitch of about 50 nm, much smaller than a superconducting circuit. Smaller qubits give a denser chip but make wiring and uniformity harder." },
      { q: "Does the lab show crosstalk?", a: "No. It has two spins and no neighbours." },
    ],
    related: ["what-a-spin-qubit-is", "the-controlled-z-gate-and-the-gradient", "reproduce-the-spin-qubit-lab-in-python"],
  },
  {
    slug: "reproduce-the-spin-qubit-lab-in-python",
    title: "Reproduce the spin-qubit lab in Python with SciPy",
    summary: "A short script that rebuilds the lab's exchange, controlled-Z and noise results from the full four-by-four Hamiltonian and a matrix exponential, with its output.",
    minutes: 7,
    sections: [
      {
        h: "Why check the lab against a different method",
        p: [
          "The lab uses closed formulas for the two-spin evolution. The two-state rotation in the space of opposite spins is solved by hand, the other two states only pick up phases, and the whole four-by-four matrix is assembled from them. This is fast, and it is also a place where a sign or a factor of two could hide. A matrix exponential of the full Hamiltonian is a different calculation of the same thing. If the two agree, the hand-derived formulas are right.",
          "The script below builds the Hamiltonian from Pauli matrices, exponentiates it with SciPy and compares the results with the closed forms of the earlier guides. It needs NumPy and SciPy. Everything is in megahertz and microseconds, so a phase is 2π times an energy times a time.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "spin.py", code: DEMO, note: "Needs NumPy and SciPy. Run as python3 spin.py. The last block takes a few seconds." }],
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide, and a rerun on 20 December 2026 gave the same output. The random part uses a fixed seed, so a rerun gives the same number on the same library versions.",
        ],
        code: [{ title: "Output", code: OUT }],
      },
      {
        h: "What each part of the script does",
        p: [
          "The function H builds the Hamiltonian of the lab, J(S1·S2 − 1/4) plus a Zeeman term for each spin, from the Pauli matrices. The two Zeeman energies are written in terms of their sum and difference, because that is how the lab splits them. The sum only gives single-spin phases, and the difference is the ΔE of the lab. The nuclear shifts enter in the same way, one added to the sum and one to the difference.",
          "The function U exponentiates this Hamiltonian for a time t. The factor −2πi turns an energy in megahertz and a time in microseconds into a phase. Nothing else is needed: no rotating-wave approximation, no two-state reduction, and no assumption about which states matter. This is why it is a useful check of the lab's formulas, which do use the two-state reduction.",
          "The function best_fidelity looks for the single-spin z rotations that make the evolution as close as possible to a controlled-Z. It tries a grid of 181 by 181 angle pairs and keeps the best. The target is a diagonal matrix, so the search needs only the diagonal of the evolution, and the quantity it maximises is the entanglement fidelity |Tr(T†U)|²/16. The lab does the same search with a finer refinement step.",
          "In the noise block the rotations found for the noiseless gate are kept fixed, and each noisy evolution is compared with that fixed target. This matches how the lab scores noisy gates. A rotation that was re-tuned for each noisy run would hide part of the error, which no experiment can do, because the noise is not known in advance.",
        ],
      },
      {
        h: "How to read it",
        list: [
          "The first line compares the swap probability from the matrix exponential with the formula (J/Ω)² sin²(πΩt). They agree to six digits.",
          "The second line shows that the matrix exponential gives the square root of swap, with entries (1 ± i)/2, to rounding error.",
          "The third line gives the calibrated controlled-Z for J = 5 MHz and n = 1: ΔE = 8.6603 MHz, a pulse of 100 ns and a conditional phase of exactly 0.5 turn. The search over single-spin z rotations then finds an infidelity of zero.",
          "The fourth block averages over 4,000 random nuclear fields with σ = 0.1 MHz. The result, 1.71 × 10⁻³ with a sampling error of 0.03 × 10⁻³, agrees with the lab's grid value of 1.72 × 10⁻³.",
          "The last line converts σ to T2* with the formula 1/(√2 π σ).",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change n to 2 and 3 and confirm that ΔE = J√(4n² − 1) still gives a conditional phase of 0.5 and an infidelity of zero.",
          "Multiply ΔE by 1.01 and compare the infidelity with the table in the controlled-Z guide, which gives 6.9 × 10⁻⁵ for n = 1.",
          "Add a relative random error to J inside the loop, for example J * (1 + rng.normal(0, 0.01)), and check the value near 9 × 10⁻⁵ from the guide on noise.",
          "Replace the static shifts with a drift by splitting the pulse into many short steps, each with its own field, and compare the single-spin echo with the formula of the guide on echo.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Using a different ordering of the basis. The script uses up-up, up-down, down-up, down-down. The tensor product of two matrices follows that order.",
          "Using hertz and seconds in one place and megahertz and microseconds in another. A mismatch gives an error of a factor of a million.",
          "Forgetting the 2π. The matrix exponential needs the angular frequency, so the energy in megahertz is multiplied by 2π.",
          "Forgetting that the best-fidelity search is done over the single-spin z rotations. Without it, a correct controlled-Z looks wrong.",
          "Expecting the random average to match the grid average to many digits. A sampling error of the size printed is normal.",
          "Treating the check as validation of the physics. It confirms that the lab's formulas solve the model correctly. It does not show that the model describes a device.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Controlled-Z gate tab", href: "/spin-qubit-lab" },
      { label: "Lab: compare with the Noise and gate error tab", href: "/spin-qubit-lab" },
      { label: "Guide: The controlled-Z gate and the gradient", href: "/spin-qubit-lab#the-controlled-z-gate-and-the-gradient" },
    ],
    faq: [
      { q: "Do I need SciPy?", a: "Yes, for the matrix exponential. The four-by-four exponential can also be written by hand, as the lab does, which is what the script checks." },
      { q: "How long does the script take?", a: "Under a second on an ordinary computer, as it was run for this guide. The z-rotation search is the slowest step." },
      { q: "Why does the infidelity print as 0.0?", a: "Because the calibrated gate is exact in the model, so the remainder is at rounding level, and the line prints the rounded value. The lab treats such values as zero." },
      { q: "Is the random result the same on every machine?", a: "It uses a fixed seed, so it is the same for the same NumPy version. A different version of the random generator can give slightly different draws." },
      { q: "Can I use this for a real device?", a: "Not directly. The script covers two ideal spins and static noise, and a device has more levels and more noise." },
    ],
    related: ["the-controlled-z-gate-and-the-gradient", "noise-and-gate-error-in-spin-qubits", "ramsey-echo-and-the-limits-of-static-noise"],
  },
  {
    slug: "check-the-spin-qubit-lab",
    title: "Checking every number against Qiskit, NumPy and SciPy",
    summary: "Two scripts, one that runs the lab’s own engine and one that rebuilds the Hamiltonian in Qiskit and recomputes every table with SciPy, NumPy quadrature and random sampling, and what they found.",
    minutes: 10,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from a short TypeScript engine that runs in your browser. It writes the evolution of two exchange-coupled spins in closed form, searches for the controlled-Z gate that best matches each pulse, averages over nuclear noise on a fixed grid, and evaluates the Ramsey and echo signals from formulas. A sign error in the exchange term, a wrong factor in the grid weights or a misplaced factor of two in the echo formula would still give smooth tables. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s own engine with the TypeScript compiler and runs it outside the browser. It prints the exchange oscillation, the controlled-Z table for many ratios ΔE/J, the calibrated pulses, the calibration errors and the tolerances they imply, the noise table, the coefficient of the (σ t)² law, the sweep over J, the exchange noise, the Ramsey and echo signals and the echo’s 1/e times. It also records three evolution matrices and the calibrated target gate, and writes everything to lab.json.",
          "The second script, check_python.py, reads that file and recomputes each number another way. It builds the Hamiltonian from Pauli operators with Qiskit and exponentiates it with SciPy. It compares the square root of swap with Qiskit’s own SWAP gate raised to the power one half, and computes infidelities with Qiskit’s process_fidelity. It finds the best controlled-Z match with SciPy’s optimizer over Qiskit’s CZ and RZ gates, averages the noise with 40-point Gauss-Hermite quadrature from NumPy, samples 20,000 random nuclear fields, and simulates 200,000 Ramsey and echo runs with the field integrated step by step over each run.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles the engine file and imports it as ordinary JavaScript. It calls the same functions that the tabs and tables call. It runs in a few seconds.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python script imports nothing from the lab. It reads the lab’s numbers from lab.json only to compare them, and stops at the first disagreement beyond its tolerance. It needs Qiskit, NumPy and SciPy, and the quadrature and sampling take a few minutes.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. The tolerances are written next to each comparison." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed exactly",
        list: [
          "The evolution. The lab’s closed-form matrices equal the SciPy exponential of the Qiskit Hamiltonian to 7 × 10⁻¹⁶, including two cases with nuclear shifts on both spins.",
          "The square root of swap. A 25 ns pulse at J = 10 MHz equals Qiskit’s SWAP to the power one half, up to a global phase, to 2.5 × 10⁻¹⁶, and every infidelity in the exchange table matches Qiskit’s process_fidelity to 10⁻¹⁵.",
          "The controlled-Z gate. For every ratio ΔE/J in the table and every calibration error, SciPy’s search over CZ times single-qubit Z rotations finds the same infidelity as the lab to 10⁻¹⁵. At the calibrated points the conditional phase is 0.5 turn and the swap amplitude is below 4 × 10⁻¹⁶.",
          "The constants. With g = 2, the Bohr magneton and the Planck constant from SciPy give 27.99 GHz per tesla, 0.31 millitesla for 8.66 MHz, 3.57 microtesla for 0.1 MHz, 0.672 K for 14 GHz and 41.4 nanoelectronvolts for 10 MHz.",
        ],
      },
      {
        h: "What agreed within a small tolerance",
        p: [
          "The lab averages the noise on a grid of 15 points per variable, which is fast enough for a browser. Gauss-Hermite quadrature with 40 points gives every noise number, every coefficient and every exchange-noise value to within 2.5 × 10⁻⁵ of the lab’s values, relative. That is far below the last digit printed anywhere on the page.",
          "Random sampling agrees within its error. With 20,000 random nuclear fields at σ = 0.1 MHz, the controlled-Z infidelity is 1.712 × 10⁻³ ± 0.012 × 10⁻³, against the lab’s 1.725 × 10⁻³. With 200,000 simulated runs, every Ramsey and echo value up to 5 µs is within four sampling errors of the lab’s formula, for example 0.4541 ± 0.0013 against 0.4540 for Ramsey at 2 µs, and 0.9610 ± 0.0001 against 0.9608 for the echo at 3 µs with a drift spread of 0.02.",
        ],
      },
      {
        h: "What changed as a result",
        list: [
          "No number in the tables or in the guides’ arithmetic needed correcting. The lab’s figures for the swap oscillation, the calibration condition, the error coefficients, the noise sweep and the echo times are all reproduced.",
          "Three sampling results quoted from earlier unrecorded runs now give the recorded runs of the checking script, so that anyone can repeat them.",
          "The share of silicon-29 in natural silicon is now given as about 5 percent, from the isotope fractions in the review by Zwanenburg and colleagues, instead of a figure that was not from an opened source.",
          "Statements about devices that had been written from memory now cite the papers in the sources, with the values those papers give.",
        ],
        callout: "Qiskit, SciPy and NumPy reproduce every table on this page. The lab’s noise grid differs from 40-point quadrature by about two parts in a hundred thousand.",
      },
    ],
    tryIt: [
      { label: "Lab: controlled-Z tab, set ΔE to 8.66 MHz at J = 5 MHz", href: "/spin-qubit-lab" },
      { label: "Guide: The controlled-Z gate and the gradient", href: "/spin-qubit-lab#the-controlled-z-gate-and-the-gradient" },
    ],
    faq: [
      { q: "Why compare with Qiskit’s SWAP gate?", a: "Because it is defined independently of the lab. If the exchange term had the wrong sign or size, the 25 ns pulse would not equal the square root of Qiskit’s gate." },
      { q: "Why does the CZ check search over Z rotations?", a: "Because a square exchange pulse gives CZ only up to single-qubit Z rotations, which are free to correct in software. The lab searches the same family, and SciPy’s optimizer finds the same best match." },
      { q: "Is the lab’s 15-point grid accurate enough?", a: "Yes. It agrees with 40-point Gauss-Hermite quadrature to about 2.5 × 10⁻⁵ relative, so the last printed digit is safe." },
    ],
    related: ["exchange-interaction-and-the-swap-gate", "noise-and-gate-error-in-spin-qubits", "what-the-sources-say-about-spin-qubits"],
  },
  {
    slug: "what-the-sources-say-about-spin-qubits",
    title: "What the sources say about spin qubits",
    summary: "The papers behind this page, which were opened and read: what each one reports, which statement on the page it supports, and what the lab does not reproduce.",
    minutes: 8,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "An earlier version of this page described devices and experiments from memory and said so. For this version each paper was opened, and the list at the foot of the page says how much of each was read: the full text of the experiments by Petta and by Veldhorst and of the perspective by Vandersypen, parts of the review by Zwanenburg and of the theory paper by Russ, and the abstracts of the others. A value is attributed to a paper only where it appears there. The tables are the lab’s own, checked as the previous part describes.",
        ],
      },
      {
        h: "The proposal and the first experiments",
        p: [
          "Loss and DiVincenzo proposed in 1998 a quantum computer in which gates act by gating the tunnel barrier between neighbouring dots, and computed measures of gate quality with a spin master equation. This site’s research page on the paper describes the square root of swap from exchange, the universal set it forms with single-spin rotations, and readout by converting spin to charge.",
          "Petta and colleagues controlled two-electron spin states in a gallium arsenide double dot by rapid electrical control of the exchange interaction. They measured a dephasing time T2* of about 10 nanoseconds, limited by hyperfine interactions with the host nuclei, and with spin-echo sequences they observed a coherence time exceeding 1 microsecond. Elzerman and colleagues read out a single electron spin in one shot by spin-to-charge conversion, detecting the charge with a quantum point contact, and observed relaxation times up to 0.85 ms at 8 tesla.",
        ],
      },
      {
        h: "Silicon",
        p: [
          "Zwanenburg and colleagues reviewed silicon quantum electronics in 2013. They give natural silicon as 95 percent non-magnetic nuclei, 92 percent silicon-28 and 3 percent silicon-30, so that about 5 percent is silicon-29, and they note that it can be purified to nearly 100 percent zero-spin isotopes. They describe the valley splitting as very sensitive to atomic-scale details of the interface, with measured values in silicon inversion layers mostly between 0.3 and 1.2 meV and some much smaller, and they note that a second valley can lift Pauli spin blockade.",
          "Veldhorst and colleagues made a gate-addressable qubit in silicon with 800 ppm of residual silicon-29, driven by ESR pulses from an on-chip transmission line and read out in one shot by spin-to-energy conversion. They measured T2* = 120 µs, a Hahn echo time of 1.2 ms and 28 ms with CPMG dynamical decoupling. A year later they reported a two-qubit logic gate in silicon based on exchange, with over 100 two-qubit gates within an 8 µs coherence time.",
          "Yoneda and colleagues reported single-qubit gate fidelities above 99.9 percent in isotopically enriched silicon, with fast electrical control and a phase coherence time of 20 microseconds. They found that the free-evolution dephasing came from charge noise rather than magnetic noise, with a 1/f spectrum over seven decades of frequency. Pioro-Ladrière and colleagues had shown earlier how to rotate two electrons individually with electric fields, using the non-uniform field of a micron-sized ferromagnet next to a double dot.",
        ],
      },
      {
        h: "Two-qubit gates and scaling",
        p: [
          "Russ and colleagues analyse two-qubit gates from exchange between spins in neighbouring silicon-germanium dots with a field gradient. A square pulse gives what they call a dc controlled-phase gate, and they present a synchronization method that avoids spin flips during the gate. The calibration condition on this page, ΔE = J√(4n² − 1) with J t = 1/2, is this page’s own derivation, which the checking guide confirms with Qiskit. It was not found in the part of their paper that was read.",
          "Xue and colleagues reported single- and two-qubit gate fidelities all above 99.5 percent in silicon, from gate set tomography, and used the gates to compute molecular ground-state energies. This site’s research page on the paper gives about 99.65 percent for the two-qubit gate and describes the isotopically purified silicon-28.",
          "Vandersypen and colleagues argue that spin qubits suit large arrays because dots are smaller than 100 nm, with a pitch of about 50 nm, and because they may operate at 1 to 4 kelvin, where a refrigerator has about a thousand times more cooling power than below 100 mK. They expect only very simple electronics to work near the qubits at the lowest temperatures without excessive heat, and they name wiring as a central challenge for every platform.",
        ],
      },
      {
        h: "What the lab does not reproduce",
        list: [
          "Single-spin rotations, readout and initialisation. The lab simulates the two-spin exchange step only.",
          "Noise with a spectrum. The lab uses static noise and a linear drift, while Yoneda and colleagues report a 1/f spectrum. The echo and decoupling times of real devices are not predicted.",
          "Valleys, charge states and leakage. The lab has four spin states and nothing else.",
          "Device numbers. Every value from a device in this guide comes from the paper named, not from the lab.",
        ],
        callout: "Twelve sources, all opened: the proposal, two gallium arsenide experiments, a silicon review, five silicon experiments, a theory paper on the controlled-phase gate, and a perspective on scaling.",
      },
    ],
    tryIt: [
      { label: "Lab: Ramsey and echo tab, compare T2* with the echo time", href: "/spin-qubit-lab" },
      { label: "Research: Xue and colleagues, 2022", href: "/research/xue-spin-qubits-surface-code-threshold-2022" },
    ],
    faq: [
      { q: "Is the lab’s T2* of 2.25 µs realistic?", a: "It is a chosen default. Petta and colleagues measured about 10 ns in gallium arsenide, Yoneda and colleagues 20 µs and Veldhorst and colleagues 120 µs in enriched silicon." },
      { q: "Why does silicon need purifying?", a: "Because about 5 percent of natural silicon is silicon-29, which has a nuclear spin. Veldhorst and colleagues used material with 800 ppm left." },
      { q: "Where does the calibration formula come from?", a: "It is this page’s derivation, confirmed by the checking guide. Russ and colleagues study the same kind of gate with their own synchronization method." },
    ],
    related: ["check-the-spin-qubit-lab", "nuclear-spins-and-dephasing", "control-readout-and-scaling-of-spin-qubits"],
  },
];

export function getGuide(slug: string): SpinGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
