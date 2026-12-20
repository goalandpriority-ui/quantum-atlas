import type { Reference } from "@/lib/content/gatesGuide";

export const TRANSMON_REVIEWED = "20 December 2026";

export type TSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "spectrum" | "dispersion" | "pulse" | "budget";
};

export type TransmonGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: TSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "J. Koch et al., “Charge-insensitive qubit design derived from the Cooper pair box,” Physical Review A 76, 042319 (2007), arXiv:cond-mat/0703002", url: "https://arxiv.org/abs/cond-mat/0703002", note: "Read the abstract and the sections on charge dispersion, and this site’s research page. The name, exponential suppression of charge dispersion with a power-law loss of anharmonicity, Eq. (5) for the dispersion, and typical ratios of several tens to several hundreds." },
  { label: "J. A. Schreier et al., “Suppressing charge noise decoherence in superconducting charge qubits,” Physical Review B 77, 180502 (2008), arXiv:0712.3581", url: "https://arxiv.org/abs/0712.3581", note: "Read the abstract. Experimental confirmation of the exponential suppression of sensitivity to 1/f charge noise, with microsecond relaxation and dephasing times." },
  { label: "F. Motzoi, J. M. Gambetta, P. Rebentrost and F. K. Wilhelm, “Simple pulses for elimination of leakage in weakly nonlinear qubits,” Physical Review Letters 103, 110501 (2009), arXiv:0901.0534", url: "https://arxiv.org/abs/0901.0534", note: "Read the abstract. A second control proportional to the time derivative of the first suppresses leakage, with about ten times less error than smooth pulses." },
  { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits,” Applied Physics Reviews 6, 021318 (2019), arXiv:1904.06560", url: "https://arxiv.org/abs/1904.06560", note: "Read the sections on the transmon, noise and gates. Typical qubits near 5 GHz, anharmonicity usually 100 to 300 MHz, E_J/E_C of at least 50, photon shot-noise dephasing, cross-resonance gates and tunable couplers." },
  { label: "A. P. M. Place et al., “New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds,” Nature Communications 12, 1779 (2021), arXiv:2003.00024", url: "https://arxiv.org/abs/2003.00024", note: "Read the abstract. Tantalum in place of niobium gives lifetimes above 0.3 ms across seventeen devices; loss from surfaces, interfaces and contaminants." },
  { label: "F. Arute et al., “Quantum supremacy using a programmable superconducting processor,” Nature 574, 505 (2019), arXiv:1910.11333", url: "https://arxiv.org/abs/1910.11333", note: "Read the main paper. With all qubits operating: 0.16 percent single-qubit, 0.62 percent two-qubit and 3.8 percent readout error." },
  { label: "M. McEwen et al., “Resolving catastrophic error bursts from cosmic rays in large arrays of superconducting qubits,” Nature Physics 18, 107 (2022), arXiv:2104.05219", url: "https://arxiv.org/abs/2104.05219", note: "Read the abstract. Particle impacts create bursts of quasiparticles that limit the energy coherence of all qubits at once." },
  { label: "Google Quantum AI and collaborators, “Quantum error correction below the surface code threshold,” Nature (2025), arXiv:2408.13687", url: "https://arxiv.org/abs/2408.13687", note: "Read the abstract. Repetition codes limited by rare correlated error events, about once an hour." },
];

const DEMO = `import numpy as np
from scipy.integrate import solve_ivp

def levels(EJ, EC, ng, k=3, NC=15):
    n = np.arange(-NC, NC + 1)
    H = np.diag(4 * EC * (n - ng) ** 2) - EJ / 2 * (np.eye(len(n), k=1) + np.eye(len(n), k=-1))
    return np.linalg.eigvalsh(H)[:k]

EJ, EC = 50.0, 1.0
a, b = levels(EJ, EC, 0.0), levels(EJ, EC, 0.5)
print("f01", round(a[1] - a[0], 6), "alpha", round(a[2] - 2 * a[1] + a[0], 6))
print("dispersion of f01", abs((b[1] - b[0]) - (a[1] - a[0])))

def pi_pulse(tg, alpha):
    sig = tg / 4
    t = np.linspace(0, tg, 40001)
    A = np.pi / np.trapezoid(np.exp(-(t - tg / 2) ** 2 / (2 * sig ** 2)), t)
    s = np.sqrt(2)
    def rhs(t, y):
        om = A * np.exp(-(t - tg / 2) ** 2 / (2 * sig ** 2))
        H = np.array([[0, om / 2, 0], [om / 2, 0, s * om / 2], [0, s * om / 2, alpha]], complex)
        return -1j * H @ y
    sol = solve_ivp(rhs, [0, tg], np.array([1, 0, 0], complex), rtol=1e-10, atol=1e-12)
    return np.abs(sol.y[:, -1]) ** 2

print(np.round(pi_pulse(10.0, -2 * np.pi * 0.3), 6))`;

const DEMO_OUT = `f01 18.941919 alpha -1.149223
dispersion of f01 3.963029869069601e-05
[1.40610e-02 9.85298e-01 6.41000e-04]`;

const CHECK_LAB = `// Runs the transmon lab's own engine outside the browser and prints every number the guides quote.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["transmon", "linalg"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "(\\.\\/|@\\/lib\\/quantum\\/)([a-zA-Z]+)"/g, 'from "./$2.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const T = await import(process.cwd() + "/_chk/transmon.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {}, e = (x) => x.toExponential(3), f = (x, k = 4) => x.toFixed(k);

console.log("== Spectrum (EC = 1)");
lab.spec = [1, 5, 10, 20, 30, 50, 60, 100].map((r) => [r, T.spectrum(r, 1), T.f01Approx(r, 1), T.levels(r, 1, 0, 4), T.levels(r, 1, 0.5, 4)]);
for (const [r, s, ap] of lab.spec) console.log(\`EJ/EC \${r}: f01 \${f(s.f01, 6)} (approx \${f(ap, 3)}), alpha \${f(s.alpha, 6)}, |alpha|/f01 \${(100 * Math.abs(s.alpha / s.f01)).toFixed(1)}%, dispersion of f01 \${e(Math.abs(s.disp01))}\`);
console.log("EC = 0.3 GHz, EJ/EC = 50: f01", f(0.3 * lab.spec[5][1].f01, 3), "GHz, alpha", f(300 * lab.spec[5][1].alpha, 1), "MHz; dispersion", f(300e3 * Math.abs(lab.spec[5][1].disp01), 1), "kHz; at 100:", f(300e3 * Math.abs(lab.spec[7][1].disp01), 4), "kHz");
console.log("EC = 0.25 GHz: alpha at 30 and 60", f(250 * lab.spec[4][1].alpha, 0), f(250 * lab.spec[6][1].alpha, 0), "MHz; dispersion", f(250 * Math.abs(lab.spec[4][1].disp01), 3), "MHz and", f(250e3 * Math.abs(lab.spec[6][1].disp01), 2), "kHz; ratio", f(lab.spec[4][1].disp01 / lab.spec[6][1].disp01, 0), "; f01", f(0.25 * lab.spec[4][1].f01, 2), f(0.25 * lab.spec[6][1].f01, 2), "GHz");
console.log("== Dispersion of levels 0 and 1: exact against the large-ratio formula");
lab.disp = [10, 20, 50, 100].map((r) => [r, [0, 1].map((m) => [T.levelDispersion(r, 1, m), T.dispersionApprox(r, 1, m)])]);
for (const [r, v] of lab.disp) console.log(\`EJ/EC \${r}: \` + v.map(([a, b], m) => \`level \${m} exact \${e(a)} formula \${e(b)} ratio \${f(a / b, 3)}\`).join("; "));
console.log("== Gaussian pi pulses, alpha = -300 MHz");
const tw = T.twoPi;
lab.pulse = [5, 10, 20, 40].map((tg) => [tg, [0, 1].map((d) => T.drivePulse({ tg, alpha: -tw * 0.3, drag: d }).pop)]);
for (const [tg, [a, b]] of lab.pulse) console.log(\`\${tg} ns: plain P0 \${a[0].toExponential(4)} P1 \${f(a[1], 6)} P2 \${a[2].toExponential(3)} error \${(100 * (1 - a[1])).toFixed(3)}% | DRAG P0 \${b[0].toExponential(4)} P1 \${f(b[1], 6)} P2 \${b[2].toExponential(3)} error \${(100 * (1 - b[1])).toFixed(3)}%\`);
lab.stark = [0.3, 1, 3, 10].map((a) => [a, 1 - T.drivePulse({ tg: 10, alpha: -tw * a, drag: 0 }).pop[1]]);
console.log("10 ns, larger anharmonicity, population error:", lab.stark.map(([a, v]) => \`\${a} GHz \${(100 * v).toPrecision(2)}%\`).join(", "));
console.log("== Error budget (DRAG, |alpha| = 300 MHz)");
for (const tg of [8, 12, 24, 48, 96]) { const pe = 1 - T.drivePulse({ tg, alpha: -tw * 0.3, drag: 1 }).pop[1]; const co = [50, 200].map((x) => 1 - T.idleFidelity(tg, x * 1000, x * 1000));
  console.log(\`\${tg} ns: pulse \${e(pe)}, decoherence \${co.map(e).join(" ")}, total \${co.map((c) => e(pe + c)).join(" ")}\`); }
console.log("== Two-qubit arithmetic: CZ time 1/(2 sqrt2 g), idle error over 44 ns at 100 us");
for (const g of [10, 8, 5]) console.log(\`g = \${g} MHz: \${f(1000 / (2 * Math.SQRT2 * g), 1)} ns\`);
console.log("idle error per qubit, 44.2 ns, T1 = T2 = 100 us:", e(1 - T.idleFidelity(1000 / (2 * Math.SQRT2 * 8), 1e5, 1e5)));
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json");`;

const CHECK_LAB_OUT = `== Spectrum (EC = 1)
EJ/EC 1: f01 4.100955 (approx 1.828), alpha -3.979243, |alpha|/f01 97.0%, dispersion of f01 3.105e+0
EJ/EC 5: f01 5.645553 (approx 5.325), alpha -3.524986, |alpha|/f01 62.4%, dispersion of f01 1.073e+0
EJ/EC 10: f01 7.899506 (approx 7.944), alpha -2.549857, |alpha|/f01 32.3%, dispersion of f01 2.512e-1
EJ/EC 20: f01 11.554822 (approx 11.649), alpha -1.455294, |alpha|/f01 12.6%, dispersion of f01 1.741e-2
EJ/EC 30: f01 14.413691 (approx 14.492), alpha -1.236361, |alpha|/f01 8.6%, dispersion of f01 1.793e-3
EJ/EC 50: f01 18.941919 (approx 19.000), alpha -1.149223, |alpha|/f01 6.1%, dispersion of f01 3.963e-5
EJ/EC 60: f01 20.856654 (approx 20.909), alpha -1.131742, |alpha|/f01 5.4%, dispersion of f01 7.501e-6
EJ/EC 100: f01 27.245136 (approx 27.284), alpha -1.095494, |alpha|/f01 4.0%, dispersion of f01 2.512e-8
EC = 0.3 GHz, EJ/EC = 50: f01 5.683 GHz, alpha -344.8 MHz; dispersion 11.9 kHz; at 100: 0.0075 kHz
EC = 0.25 GHz: alpha at 30 and 60 -309 -283 MHz; dispersion 0.448 MHz and 1.88 kHz; ratio 239 ; f01 3.60 5.21 GHz
== Dispersion of levels 0 and 1: exact against the large-ratio formula
EJ/EC 10: level 0 exact 9.965e-3 formula 1.114e-2 ratio 0.895; level 1 exact -2.413e-1 formula -3.985e-1 ratio 0.605
EJ/EC 20: level 0 exact 4.275e-4 formula 4.609e-4 ratio 0.927; level 1 exact -1.698e-2 formula -2.332e-2 ratio 0.728
EJ/EC 50: level 0 exact 5.619e-7 formula 5.884e-7 ratio 0.955; level 1 exact -3.907e-5 formula -4.707e-5 ratio 0.830
EJ/EC 100: level 0 exact 2.419e-10 formula 2.498e-10 ratio 0.968; level 1 exact -2.488e-8 formula -2.826e-8 ratio 0.880
== Gaussian pi pulses, alpha = -300 MHz
5 ns: plain P0 5.0577e-2 P1 0.932758 P2 1.666e-2 error 6.724% | DRAG P0 3.4035e-2 P1 0.962206 P2 3.758e-3 error 3.779%
10 ns: plain P0 1.4061e-2 P1 0.985298 P2 6.408e-4 error 1.470% | DRAG P0 7.1716e-3 P1 0.992144 P2 6.847e-4 error 0.786%
20 ns: plain P0 3.5455e-3 P1 0.996280 P2 1.748e-4 error 0.372% | DRAG P0 1.6956e-3 P1 0.998127 P2 1.772e-4 error 0.187%
40 ns: plain P0 8.8812e-4 P1 0.999068 P2 4.428e-5 error 0.093% | DRAG P0 4.1760e-4 P1 0.999538 P2 4.440e-5 error 0.046%
10 ns, larger anharmonicity, population error: 0.3 GHz 1.5%, 1 GHz 0.13%, 3 GHz 0.015%, 10 GHz 0.0013%
== Error budget (DRAG, |alpha| = 300 MHz)
8 ns: pulse 1.269e-2, decoherence 7.999e-5 2.000e-5, total 1.277e-2 1.271e-2
12 ns: pulse 5.375e-3, decoherence 1.200e-4 3.000e-5, total 5.495e-3 5.405e-3
24 ns: pulse 1.292e-3, decoherence 2.399e-4 6.000e-5, total 1.532e-3 1.352e-3
48 ns: pulse 3.203e-4, decoherence 4.798e-4 1.200e-4, total 8.000e-4 4.402e-4
96 ns: pulse 7.994e-5, decoherence 9.591e-4 2.399e-4, total 1.039e-3 3.199e-4
== Two-qubit arithmetic: CZ time 1/(2 sqrt2 g), idle error over 44 ns at 100 us
g = 10 MHz: 35.4 ns
g = 8 MHz: 44.2 ns
g = 5 MHz: 70.7 ns
idle error per qubit, 44.2 ns, T1 = T2 = 100 us: 2.209e-4
wrote lab.json`;

const CHECK_PY = `# Independent check of the transmon lab with scqubits, NumPy and SciPy.
import json, sys, math
import numpy as np
from scipy.integrate import solve_ivp
from scipy.linalg import expm
import scqubits as scq

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
def ok(name, cond):
    print(f"{name}: {'OK' if cond else 'FAIL'}"); assert cond, name
scq.settings.PROGRESSBAR_DISABLED = True

print("== Spectrum with scqubits (charge cutoff 30, twice the lab's)")
def ev(r, ng):
    return scq.Transmon(EJ=r, EC=1.0, ng=ng, ncut=30, truncated_dim=5).eigenvals(evals_count=4)
worst = 0.0
for r, s, approx, l0, l5 in lab["spec"]:
    a, b = ev(r, 0.0), ev(r, 0.5)
    f01, alpha, disp = a[1] - a[0], a[2] - 2 * a[1] + a[0], (b[1] - b[0]) - (a[1] - a[0])
    d = max(abs(f01 - s["f01"]), abs(alpha - s["alpha"]), abs(disp - s["disp01"]))
    worst = max(worst, d)
    print(f"EJ/EC = {r}: f01 {f01:.6f}, alpha {alpha:.6f}, dispersion {abs(disp):.4e} (largest difference from the lab {d:.1e})")
    assert abs(approx - (math.sqrt(8 * r) - 1)) < 1e-12
ok(f"all agree with the lab to {worst:.0e} in units of EC", worst < 1e-9)

print("== Charge dispersion of levels 0 and 1 against Koch et al., Eq. (5)")
def koch(r, m):
    return (-1) ** m * 2 ** (4 * m + 5) / math.factorial(m) * math.sqrt(2 / math.pi) * (r / 2) ** (m / 2 + 0.75) * math.exp(-math.sqrt(8 * r))
for r, v in lab["disp"]:
    a, b = ev(r, 0.0), ev(r, 0.5)
    for m, (ex_lab, ap_lab) in enumerate(v):
        ex = b[m] - a[m]
        assert abs(ex - ex_lab) <= 1e-9 * max(1, abs(ex)) + 1e-12 and abs(koch(r, m) - ap_lab) <= 1e-12 * abs(ap_lab)
    print(f"EJ/EC = {r}: exact/formula {(b[0] - a[0]) / koch(r, 0):.3f} for level 0 and {(b[1] - a[1]) / koch(r, 1):.3f} for level 1")
ok("scqubits dispersions and the formula of Koch et al. match the lab's table", True)

print("== Driven three-level transmon, integrated with SciPy's adaptive solver")
a = np.diag([1, math.sqrt(2)], 1).astype(complex)
X, Y = a + a.conj().T, 1j * (a.conj().T - a)
def pulse(tg, alpha_ghz, drag):
    sig = tg / 4; t = (np.arange(400) + 0.5) * tg / 400 - tg / 2
    A = math.pi / (np.exp(-t ** 2 / (2 * sig ** 2)).sum() * tg / 400); alpha = -2 * math.pi * alpha_ghz
    om = lambda t: A * math.exp(-(t - tg / 2) ** 2 / (2 * sig ** 2))
    dom = lambda t: -A * (t - tg / 2) / sig ** 2 * math.exp(-(t - tg / 2) ** 2 / (2 * sig ** 2))
    def rhs(t, y):
        H = alpha * np.diag([0, 0, 1]) + om(t) / 2 * X + (-drag * dom(t) / alpha) / 2 * Y
        return -1j * H @ y
    sol = solve_ivp(rhs, (0, tg), np.array([1, 0, 0], complex), rtol=1e-11, atol=1e-13, method="DOP853")
    return np.abs(sol.y[:, -1]) ** 2
w = 0.0
for tg, pops in lab["pulse"]:
    for d, p_lab in enumerate(pops):
        p = pulse(tg, 0.3, d); w = max(w, np.abs(p - np.array(p_lab)).max())
    print(f"{tg} ns: P(|1>) plain {pulse(tg, 0.3, 0)[1]:.6f}, with the derivative term {pulse(tg, 0.3, 1)[1]:.6f}")
for al, err in lab["stark"]:
    w = max(w, abs((1 - pulse(10, al, 0)[1]) - err))
ok(f"populations agree with the lab's Runge-Kutta integration to {w:.1e}", w < 1e-6)

print("== Two coupled transmons: where |11> meets the state with one qubit in level 2")
def two(wA, wB, al, g):
    b = np.diag([1, math.sqrt(2)], 1); I = np.eye(3)
    A, B = np.kron(b, I), np.kron(I, b)
    n = lambda c: c.conj().T @ c
    H = wA * n(A) + al / 2 * n(A) @ (n(A) - np.eye(9)) + wB * n(B) + al / 2 * n(B) @ (n(B) - np.eye(9)) + g * (A.conj().T @ B + A @ B.conj().T)
    return 2 * math.pi * H
idx = lambda i, j: 3 * i + j          # qubit A level i, qubit B level j
g, al, wA = 0.010, -0.3, 5.0
for label, wB in (("B higher than A by |alpha|", wA - al), ("B lower than A by |alpha|", wA + al)):
    E, V = np.linalg.eigh(two(wA, wB, al, g) / (2 * math.pi))
    overlap11 = np.abs(V[idx(1, 1)]) ** 2
    mixed = [k for k in range(9) if overlap11[k] > 0.2]
    partners = sorted({(i, j) for k in mixed for i in range(3) for j in range(3) if abs(V[idx(i, j), k]) ** 2 > 0.2 and (i, j) != (1, 1)})
    gap = (E[mixed[1]] - E[mixed[0]]) * 1000 if len(mixed) == 2 else float("nan")
    print(f"{label}: |11> is mixed with {partners} (A level, B level), splitting {gap:.2f} MHz, 2 sqrt2 g = {2 * math.sqrt(2) * g * 1000:.2f} MHz")
wB = wA - al
tg = 1 / (2 * math.sqrt(2) * g)
U = expm(-1j * two(wA, wB, al, g) * tg)
ph = lambda i, j: np.angle(U[idx(i, j), idx(i, j)])
cphase = (ph(1, 1) - ph(0, 1) - ph(1, 0) + ph(0, 0)) % (2 * math.pi)
print(f"gate time 1/(2 sqrt2 g) at g = 10 MHz: {tg:.1f} ns; |<11|U|11>|^2 = {abs(U[idx(1, 1), idx(1, 1)]) ** 2:.4f}, conditional phase {cphase / math.pi:.3f} pi")
ok("the |11> population returns and picks up a conditional phase near pi", abs(U[idx(1, 1), idx(1, 1)]) ** 2 > 0.97 and abs(cphase - math.pi) < 0.15 * math.pi)
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== Spectrum with scqubits (charge cutoff 30, twice the lab's)
EJ/EC = 1: f01 4.100955, alpha -3.979243, dispersion 3.1048e+00 (largest difference from the lab 1.9e-13)
EJ/EC = 5: f01 5.645553, alpha -3.524986, dispersion 1.0733e+00 (largest difference from the lab 4.0e-13)
EJ/EC = 10: f01 7.899506, alpha -2.549857, dispersion 2.5124e-01 (largest difference from the lab 4.4e-13)
EJ/EC = 20: f01 11.554822, alpha -1.455294, dispersion 1.7412e-02 (largest difference from the lab 2.7e-13)
EJ/EC = 30: f01 14.413691, alpha -1.236361, dispersion 1.7926e-03 (largest difference from the lab 4.6e-13)
EJ/EC = 50: f01 18.941919, alpha -1.149223, dispersion 3.9630e-05 (largest difference from the lab 1.6e-13)
EJ/EC = 60: f01 20.856654, alpha -1.131742, dispersion 7.5012e-06 (largest difference from the lab 2.3e-13)
EJ/EC = 100: f01 27.245136, alpha -1.095494, dispersion 2.5119e-08 (largest difference from the lab 9.4e-13)
all agree with the lab to 9e-13 in units of EC: OK
== Charge dispersion of levels 0 and 1 against Koch et al., Eq. (5)
EJ/EC = 10: exact/formula 0.895 for level 0 and 0.605 for level 1
EJ/EC = 20: exact/formula 0.927 for level 0 and 0.728 for level 1
EJ/EC = 50: exact/formula 0.955 for level 0 and 0.830 for level 1
EJ/EC = 100: exact/formula 0.969 for level 0 and 0.880 for level 1
scqubits dispersions and the formula of Koch et al. match the lab's table: OK
== Driven three-level transmon, integrated with SciPy's adaptive solver
5 ns: P(|1>) plain 0.932758, with the derivative term 0.962206
10 ns: P(|1>) plain 0.985298, with the derivative term 0.992144
20 ns: P(|1>) plain 0.996280, with the derivative term 0.998127
40 ns: P(|1>) plain 0.999068, with the derivative term 0.999538
populations agree with the lab's Runge-Kutta integration to 3.5e-11: OK
== Two coupled transmons: where |11> meets the state with one qubit in level 2
B higher than A by |alpha|: |11> is mixed with [(0, 2)] (A level, B level), splitting 28.28 MHz, 2 sqrt2 g = 28.28 MHz
B lower than A by |alpha|: |11> is mixed with [(2, 0)] (A level, B level), splitting 28.28 MHz, 2 sqrt2 g = 28.28 MHz
gate time 1/(2 sqrt2 g) at g = 10 MHz: 35.4 ns; |<11|U|11>|^2 = 0.9988, conditional phase 0.988 pi
the |11> population returns and picks up a conditional phase near pi: OK
ALL CHECKS PASSED`;

export const guides: TransmonGuide[] = [
  {
    slug: "what-a-transmon-is",
    title: "What a transmon is",
    summary: "A superconducting circuit whose two lowest energy levels serve as a qubit, built from a Josephson junction and a large capacitor.",
    minutes: 8,
    sections: [
      {
        h: "A circuit that behaves like an atom",
        p: [
          "A transmon is an electrical circuit made of a few parts: a thin insulating barrier between two superconducting electrodes, called a Josephson junction, and a capacitor that is in parallel with it. Cooled to a few thousandths of a degree above absolute zero, the circuit has discrete energy levels, just as an atom does. The lowest two levels are used as the qubit states. Because the levels belong to a circuit, they can be engineered: the numbers that set them are the sizes of the capacitor and the junction, and those are chosen at fabrication.",
          "The junction is a nonlinear inductor. A pure inductor and capacitor make a harmonic oscillator whose levels are equally spaced, and then a microwave pulse that moves the system from the lowest level to the next also moves it from the next to the one above. That is useless for a qubit. The nonlinearity of the junction makes the spacing uneven: the step from level 1 to level 2 is a little smaller than the step from 0 to 1. The difference is called the anharmonicity, and it is what lets a control pulse address only the transition between the two lowest levels.",
        ],
      },
      {
        h: "Two energies and one ratio",
        p: [
          "Two energy scales describe the circuit. The charging energy E_C is the energy cost of putting one electron's charge on the capacitor, so a bigger capacitor gives a smaller E_C. The Josephson energy E_J measures how strongly the junction couples the two electrodes, and it grows with the junction's critical current. The ratio E_J/E_C decides the character of the device. When the ratio is of order one, the circuit is a charge qubit whose frequency depends strongly on stray electrical charge nearby. When the ratio is large, tens or more, it is a transmon, whose frequency is nearly independent of that charge.",
          "The lab's first tab shows this directly. At E_J/E_C = 1 the lowest levels move a lot as the gate charge is swept. At 50 the curves are almost flat. The price of that flatness is that the levels become more evenly spaced, so the relative anharmonicity shrinks. The design of a transmon is a compromise between charge insensitivity and anharmonicity, discussed in the third guide.",
        ],
        formula: [
          "H = 4 E_C (n − n_g)² − E_J cos φ",
          "f₀₁ ≈ √(8 E_J E_C) − E_C,    α ≈ −E_C   (large E_J/E_C)",
        ],
      },
      {
        h: "A concrete example",
        p: [
          "Take E_C = 0.3 GHz, the value in an example figure of Krantz and colleagues, and E_J/E_C = 50. The lab's exact diagonalisation gives f₀₁ = 18.942 E_C, which is 5.68 GHz, and an anharmonicity of −1.149 E_C, which is −345 MHz. The leading-order formula gives 19.000 E_C for the frequency, so it is accurate to about 0.3 percent here. The anharmonicity is 6.1 percent of the qubit frequency. Krantz and colleagues, in the sources, describe typical qubits at about 5 GHz with anharmonicities of usually 100 to 300 MHz, so this example is realistic, at the strong end for the anharmonicity, though each manufacturer has its own design.",
        ],
        table: "spectrum",
      },
      {
        h: "What the qubit is made of",
        list: [
          "Metal: usually aluminium for the junction electrodes and capacitor pads, or niobium or tantalum for larger structures, patterned on silicon or sapphire. I mention these as common choices and not as a survey.",
          "A tunnel barrier: a few nanometres of aluminium oxide between two aluminium layers.",
          "A refrigerator: a dilution refrigerator keeps the chip at millikelvin temperatures so that the thermal energy is far below the qubit's energy.",
          "Microwave lines: the qubit is controlled and read out by signals in the few-gigahertz band.",
        ],
      },
      {
        h: "What the lab does and does not model",
        p: [
          "The lab diagonalises the exact Cooper-pair-box Hamiltonian in the charge basis, which describes the circuit's levels. It then adds a three-level model of a driven transmon and a simple decoherence estimate. It does not model the resonator used for readout, crosstalk between neighbouring qubits, the microwave control electronics or the fabrication variation that makes real qubit parameters scatter. It is a model of the single-qubit physics, not of a processor.",
        ],
        callout: "The transmon is the main qubit used in the superconducting devices on this site's hardware pages. The lab explains how the qubit works. It does not rate any particular machine.",
      },
    ],
    tryIt: [
      { label: "Lab: Energy levels", href: "/transmon-lab" },
      { label: "Dictionary: transmon", href: "/dictionary/transmon" },
      { label: "Research: Koch et al., 2007", href: "/research/koch-transmon-charge-insensitive-qubit-2007" },
    ],
    faq: [
      { q: "Why is it called a transmon?", a: "Koch and colleagues describe the device as a transmission-line shunted plasma oscillation qubit, which they call the transmon." },
      { q: "Is a transmon an atom?", a: "No. It is a circuit made of metal and an insulating barrier. Its levels are discrete because of quantum mechanics, but they are set by the circuit, not by a nucleus." },
      { q: "Why does it need a refrigerator?", a: "The thermal energy must be much smaller than the qubit energy, and the metal must be superconducting. Both require millikelvin temperatures." },
      { q: "What do the levels above 1 do?", a: "They are unused as qubit states but they matter, because pulses can leak into level 2, and some gates use level 2 deliberately." },
      { q: "How do I choose E_J and E_C?", a: "By the compromise between charge insensitivity and anharmonicity, set at fabrication through the junction size and capacitor size." },
    ],
    related: ["the-cooper-pair-box-hamiltonian", "charge-dispersion-and-anharmonicity", "driving-a-transmon-and-leakage"],
  },
  {
    slug: "the-cooper-pair-box-hamiltonian",
    title: "The Cooper pair box Hamiltonian",
    summary: "The charge-basis Hamiltonian behind the lab, how it is diagonalised, and what the numbers say at three values of E_J over E_C.",
    minutes: 9,
    sections: [
      {
        h: "Variables",
        p: [
          "The circuit has one dynamical degree of freedom. It can be described by the integer n, the number of Cooper pairs that have crossed the junction onto the island, or by the phase φ across the junction. These are conjugate: n is the generator of shifts in φ, so a state with a definite number of pairs is a uniform superposition of all phases. The Hamiltonian has a kinetic part in n and a potential part in φ.",
          "The first term is quadratic in the charge and measures the electrostatic energy, in units of the charging energy E_C. The parameter n_g is an offset charge, set by gate voltages and, uncontrollably, by stray charges in the environment. It is this offset that makes the qubit sensitive to charge noise. The second term is the junction's energy, minus E_J times the cosine of the phase. In the charge basis, the cosine becomes a hopping term between neighbouring values of n with amplitude −E_J/2.",
        ],
        formula: [
          "H = 4 E_C (n̂ − n_g)² − E_J cos φ̂",
          "⟨n|H|n⟩ = 4 E_C (n − n_g)²,   ⟨n|H|n±1⟩ = −E_J / 2",
        ],
      },
      {
        h: "Diagonalising it",
        p: [
          "The charge basis is infinite, but the states with large |n| have a large electrostatic energy and barely matter for the low-lying levels. The lab truncates at |n| ≤ 15, which makes a matrix of size 31. It is a real symmetric tridiagonal matrix, and the lab's Jacobi eigenvalue routine finds all its eigenvalues. I compared the lowest levels with NumPy's eigenvalue routine for the same matrix at six values of E_J/E_C from 1 to 100, with E_C set to 1, and the qubit frequency, anharmonicity and charge dispersion agree to six digits.",
          "A truncation check is worth doing. At E_J/E_C = 100 the ground-state wavefunction is a narrow bump in φ, so in the charge basis it is broad, extending over only a few charge states. A cutoff of 15 is far beyond that, which is why the results are converged.",
        ],
      },
      {
        h: "Three regimes",
        p: [
          "At E_J/E_C = 1 the charging energy dominates. The levels follow the parabola 4E_C(n − n_g)² with small gaps opened at the crossings by the E_J term. The qubit frequency is 4.10 E_C and the anharmonicity is −3.98 E_C, so the second transition is nearly twice as far from the first as it should be for a harmonic oscillator, which makes the levels well separated. The frequency depends so strongly on n_g that the peak-to-peak variation of f₀₁ is 3.1 E_C, comparable with the frequency itself.",
          "At E_J/E_C = 10 the dependence on n_g is down to 0.25 E_C, about 3 percent of f₀₁ = 7.90 E_C. The anharmonicity is −2.55 E_C, 32 percent of the frequency. At 50 the variation is 4 × 10⁻⁵ E_C and the anharmonicity is 6 percent of the frequency. At 100 the variation is 2.5 × 10⁻⁸ E_C and the anharmonicity is 4 percent. These are exact diagonalisation results from the lab. The table in this guide shows the same quantities in a different layout.",
        ],
        table: "spectrum",
      },
      {
        h: "The oscillator limit",
        p: [
          "For large E_J/E_C the phase stays near zero, and the cosine can be expanded: −E_J cos φ ≈ −E_J + (E_J/2) φ² − (E_J/24) φ⁴. The first terms make a harmonic oscillator with frequency √(8E_J E_C), and the quartic term lowers the level spacing by E_C per step, giving the anharmonicity −E_C and the shift in the qubit frequency by −E_C. That is where the formula f₀₁ ≈ √(8 E_J E_C) − E_C comes from, a standard perturbation-theory result that I checked numerically against the exact spectrum at E_J/E_C of 10, 20, 50 and 100. At 100 it gives 27.284 against the exact value 27.245, and at 10 it gives 7.944 against 7.900. Higher-order corrections account for the small differences.",
        ],
        callout: "The oscillator picture explains why the transmon is nearly harmonic: the junction behaves like a weak nonlinearity added to an inductor.",
      },
      {
        h: "Using the lab to check",
        list: [
          "Set E_J/E_C = 20 and read the frequency and anharmonicity. Compare f₀₁ with √(8·20) − 1 = 11.65 in units of E_C.",
          "Drag E_J/E_C from 1 to 100 and watch the lines flatten.",
          "Change E_C and note that frequencies in GHz scale with it while the ratios do not.",
          "Compare the anharmonicity with −E_C: it approaches it from below as the ratio grows.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Treating n_g as a control knob. It is also a noise source.",
          "Forgetting the −E_C correction to the frequency. At E_J/E_C = 50 it is 5 percent.",
          "Confusing the Josephson energy with the qubit frequency. They differ by a factor of order √(E_J/E_C).",
          "Using this single-junction model for a tunable device without including the flux dependence of E_J.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Energy levels, drag the ratio", href: "/transmon-lab" },
      { label: "Guide: Charge dispersion and anharmonicity", href: "/transmon-lab#charge-dispersion-and-anharmonicity" },
      { label: "Guide: Reproduce the lab in Python", href: "/transmon-lab#reproduce-the-transmon-lab-in-python" },
    ],
    faq: [
      { q: "What is a Cooper pair?", a: "A pair of electrons bound together in a superconductor. The island's charge is counted in units of one pair, which is two electron charges." },
      { q: "Why does the Hamiltonian have a cosine?", a: "The energy of a Josephson junction depends on the phase difference across it as minus E_J cos φ." },
      { q: "Why a cutoff of 15?", a: "The low-lying wavefunctions extend over only a few charge states, so 15 on each side is far more than needed." },
      { q: "What is n_g?", a: "The offset charge, in units of 2e, induced by gates and stray charges. It shifts the parabola in the charge basis." },
      { q: "Does the lab include higher levels?", a: "The diagonalisation includes all levels in the truncated basis. The plots show the lowest three." },
    ],
    related: ["what-a-transmon-is", "charge-dispersion-and-anharmonicity", "reproduce-the-transmon-lab-in-python"],
  },
  {
    slug: "charge-dispersion-and-anharmonicity",
    title: "Charge dispersion and anharmonicity",
    summary: "The central design trade-off of the transmon: exponential suppression of charge noise against a shrinking anharmonicity, with the numbers.",
    minutes: 9,
    sections: [
      {
        h: "Why charge noise matters",
        p: [
          "The offset charge n_g is the electrical charge induced on the island by everything around it. In a real device it is not constant. Charged defects in the substrate and the oxide hop between positions, and each hop changes n_g by a small amount. If the qubit frequency depends on n_g, those hops make the frequency jump randomly, and a qubit whose frequency jumps loses phase coherence. Early charge qubits suffered from exactly this and had short coherence times.",
          "The charge dispersion is the range over which the qubit frequency varies as n_g sweeps over one period. The lab reports its peak-to-peak value for the 0 to 1 transition, in units of E_C and, in the Charge noise tab, in megahertz for the chosen E_C. A dispersion of zero would mean complete insensitivity to charge.",
        ],
      },
      {
        h: "Exponential suppression",
        p: [
          "The dispersion falls exponentially with √(E_J/E_C). From the lab's exact diagonalisation, the peak-to-peak dispersion of f₀₁ is 3.10 E_C at E_J/E_C = 1, 0.251 at 10, 0.0174 at 20, 4.0 × 10⁻⁵ at 50 and 2.5 × 10⁻⁸ at 100. With E_C = 300 MHz, the last two are about 12 kHz and 0.008 kHz. These are far below the other sources of frequency noise in a real device. That is the sense in which the transmon is charge-insensitive.",
          "The large-ratio formula, Eq. (5) of Koch and colleagues, gives the dispersion of level m as (−1)^m E_C 2^(4m+5)/m! √(2/π) (E_J/2E_C)^(m/2+3/4) e^{−√(8E_J/E_C)}, which they say is valid for E_J/E_C ≫ 1. The dispersion of the transition is dominated by the level with the larger dispersion, which is level 1. The table compares the exact numbers for levels 0 and 1 with the formula. The ratio of exact to formula approaches 1 as E_J/E_C grows: 0.895, 0.927, 0.955 and 0.968 for the ground level at 10, 20, 50 and 100, and 0.605, 0.728, 0.830 and 0.880 for level 1. The formula is an asymptotic expansion, which is why it is poor at moderate ratio and better at large.",
        ],
        table: "dispersion",
      },
      {
        h: "What is lost: anharmonicity",
        p: [
          "As E_J/E_C grows, the anharmonicity α stays near −E_C while the qubit frequency grows as √(8E_J E_C). So the relative anharmonicity |α|/f₀₁ falls: 97 percent at ratio 1, 32 percent at 10, 12.6 percent at 20, 6.1 percent at 50 and 4.0 percent at 100. A small relative anharmonicity means the 1 to 2 transition is close in frequency to the 0 to 1 transition, so a control pulse must be slow or carefully shaped to avoid exciting the second. The next guide quantifies that.",
          "There is no ratio that is perfect. A designer picks a point where the charge dispersion is far below the other noise and the anharmonicity is large enough for the fastest gate wanted. Koch and colleagues expected ratios of several tens up to several hundreds, and Krantz and colleagues give at least 50, but the choice depends on the architecture.",
        ],
        callout: "The transmon trades a little anharmonicity for an exponential gain in charge insensitivity, and the exponential wins easily.",
      },
      {
        h: "Worked example",
        p: [
          "Suppose E_C = 250 MHz and you consider E_J/E_C = 30 and 60. The lab's engine gives an anharmonicity of −1.236 E_C at 30 and −1.132 E_C at 60, which is −309 MHz and −283 MHz, a drop of 8.5 percent. The peak-to-peak charge dispersion of f₀₁ is 1.8 × 10⁻³ E_C at 30, about 0.45 MHz, and 7.5 × 10⁻⁶ E_C at 60, about 2 kHz. Going from 30 to 60 therefore gains a factor of roughly 240 in charge insensitivity for a loss of 8.5 percent in anharmonicity, which is why the exponential wins. The qubit frequency rises from 14.4 E_C to 20.9 E_C, from 3.6 GHz to 5.2 GHz. Try both ratios in the lab to check the numbers.",
        ],
      },
      {
        h: "Other noise the transmon still has",
        list: [
          "Flux noise, for devices whose E_J is tunable with a magnetic flux through a loop.",
          "Photon shot noise from residual photons in the readout resonator, which Krantz and colleagues describe as a major source of dephasing.",
          "Energy relaxation by defects in materials and by quasiparticles, which sets T1.",
          "Charge-parity switching, in which a single quasiparticle tunnelling changes n_g by one half, which matters at small dispersion.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading zero charge dispersion as zero noise. Other noise sources remain.",
          "Comparing dispersions at different E_C without rescaling.",
          "Assuming larger E_J/E_C is always better. The anharmonicity falls.",
          "Using the asymptotic formula at ratios below 20.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Charge noise tab", href: "/transmon-lab" },
      { label: "Guide: Driving a transmon and leakage", href: "/transmon-lab#driving-a-transmon-and-leakage" },
      { label: "Dictionary: coherence time", href: "/dictionary/coherence-time" },
    ],
    faq: [
      { q: "What is the charge dispersion?", a: "The variation of the qubit frequency as the offset charge changes over one period." },
      { q: "Why does it fall exponentially?", a: "Charge sensitivity comes from tunnelling of the phase between neighbouring minima of the cosine potential, and that tunnelling is suppressed exponentially as the barrier grows." },
      { q: "Is the formula exact?", a: "No. It is the leading term of a large-ratio expansion and the lab shows how far it is from the exact value." },
      { q: "Why not make E_J/E_C very large?", a: "Because the anharmonicity falls toward E_C while the frequency grows, making fast selective gates harder." },
      { q: "Are real devices limited by charge noise?", a: "As far as I know, not at transmon ratios. Other mechanisms limit coherence." },
    ],
    related: ["the-cooper-pair-box-hamiltonian", "driving-a-transmon-and-leakage", "coherence-times-and-gate-speed"],
  },
  {
    slug: "driving-a-transmon-and-leakage",
    title: "Driving a transmon and leakage",
    summary: "A three-level model of a microwave pulse, what leakage to level 2 looks like in numbers, and what the derivative correction does and does not fix.",
    minutes: 10,
    sections: [
      {
        h: "The three-level model",
        p: [
          "A microwave drive couples neighbouring transmon levels. The matrix element from level n to level n+1 grows as the square root of n+1, so the 1 to 2 coupling is √2 times the 0 to 1 coupling. In the frame rotating at the drive frequency, chosen to match the 0 to 1 transition, level 2 appears detuned by the anharmonicity α. The Hamiltonian is a 3 by 3 matrix: the drive amplitude Ω(t)/2 on the 0-1 element, √2 Ω(t)/2 on the 1-2 element, and α on the diagonal for level 2. This is the rotating-wave approximation, valid when the drive is weak compared with the qubit frequency itself.",
          "The lab integrates this equation with a fourth-order Runge-Kutta method. I checked the final populations against SciPy's adaptive integrator for pulses of 5, 10, 20 and 40 ns, with and without the derivative term, and the populations agree to the six digits printed.",
        ],
        formula: [
          "H = α |2⟩⟨2| + (Ω_x(t)/2) (|0⟩⟨1| + √2 |1⟩⟨2| + h.c.) + (Ω_y(t)/2) (−i |0⟩⟨1| − i√2 |1⟩⟨2| + h.c.)",
          "Gaussian envelope, σ = t_g/4, area π for an X rotation",
        ],
      },
      {
        h: "What the numbers show",
        table: "pulse",
        p: [
          "The table is for α = −300 MHz and a Gaussian π pulse starting in |0⟩. A 5 ns pulse ends with 6.7 percent of the population outside |1⟩, 5.1 percent in |0⟩ and 1.7 percent in |2⟩. A 10 ns pulse leaves 1.5 percent in the wrong state in total, with 0.064 percent in |2⟩. A 20 ns pulse has 0.37 percent wrong and a 40 ns pulse 0.093 percent wrong. So the error falls quickly as the pulse lengthens, because a longer pulse has a narrower spectrum that overlaps less with the 1 to 2 transition.",
          "Most of the error at 10 ns and above is not leakage. The leakage is 6 × 10⁻⁴ at 10 ns, while the population left in |0⟩ is 1.4 percent. The extra error comes from the second level shifting the 0 to 1 transition during the pulse, a dynamic Stark shift, which detunes the drive from resonance and leaves the rotation incomplete. I checked that this is a level-2 effect by enlarging the anharmonicity in the model at a fixed 10 ns pulse: the population error is 1.5 percent at 300 MHz, 0.13 percent at 1 GHz, 0.015 percent at 3 GHz and 0.0013 percent at 10 GHz, falling roughly as one over the square of the anharmonicity. This is a point that is easy to miss when people talk only about leakage.",
        ],
      },
      {
        h: "The derivative correction",
        p: [
          "The DRAG idea of Motzoi, Gambetta, Rebentrost and Wilhelm adds a second control proportional to the time derivative of the first, which they show suppresses leakage, with about ten times less error than smooth pulses for realistic parameters. Here its coefficient is set by the anharmonicity. In the lab the coefficient is minus the derivative divided by α, with the sign chosen by trying both: in this lab's convention the positive coefficient reduced the error and the negative one made it worse.",
          "The result is mixed. At 5 ns it cuts the leakage from 1.7 percent to 0.38 percent, a factor of 4.4, and the population error from 6.7 percent to 3.8 percent. At 10 ns and above the leakage is unchanged, at 6.4 × 10⁻⁴ plain against 6.9 × 10⁻⁴ with the correction, but the population error halves, from 1.47 to 0.79 percent at 10 ns, 0.37 to 0.19 at 20 ns, and 0.093 to 0.046 at 40 ns. So in this model the first-order correction mainly removes the phase-type error and helps leakage only for very short pulses. A more complete treatment adds a detuning correction too, which I have not included, and the full theory has higher orders. Do not read this lab as a statement about what real devices achieve.",
        ],
        callout: "The numbers belong to a three-level rotating-wave model with a Gaussian pulse. They show trends, and not the performance of a particular chip.",
      },
      {
        h: "Why this limits gate speed",
        p: [
          "The anharmonicity sets a speed limit. A pulse of length t has frequency components of order 1/t. When 1/t approaches |α|/2π, the spectrum overlaps the 1 to 2 transition, and leakage and Stark shifts grow. With α = −300 MHz, 1/t is 100 MHz at t = 10 ns, well below the anharmonicity, and the leakage is at the 10⁻⁴ level. At 5 ns the spectrum reaches 200 MHz and the leakage jumps to the percent level. That scaling is why designers want a large anharmonicity, which pushes the transmon design toward smaller E_J/E_C, the opposite of what charge insensitivity prefers.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Equating leakage with the whole pulse error. In the table the dynamic phase error is larger at longer pulses.",
          "Copying the sign of the derivative term from a paper without checking its convention.",
          "Ignoring higher levels. The model has only three levels, and a fast pulse can reach level 3.",
          "Treating the rotating-wave model as exact for pulses shorter than a few nanoseconds.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Drive and leakage, switch DRAG on and off", href: "/transmon-lab" },
      { label: "Lab: Speed and decoherence", href: "/transmon-lab" },
      { label: "Guide: Coherence times and gate speed", href: "/transmon-lab#coherence-times-and-gate-speed" },
    ],
    faq: [
      { q: "What is leakage?", a: "Population that leaves the two computational levels, here into level 2." },
      { q: "What is the rotating-wave approximation?", a: "Dropping terms that oscillate at twice the drive frequency, valid for weak, near-resonant drives." },
      { q: "Does DRAG remove leakage?", a: "In this model it reduces leakage only for the shortest pulse tested. It halves the other error at longer pulses." },
      { q: "Why is the 1-2 coupling √2 larger?", a: "Because the matrix element between oscillator-like levels grows as the square root of the level number." },
      { q: "Can pulses be made arbitrarily short?", a: "Not without leakage and Stark shifts, because a short pulse has a broad spectrum." },
    ],
    related: ["charge-dispersion-and-anharmonicity", "coherence-times-and-gate-speed", "two-qubit-gates-and-coupling"],
  },
  {
    slug: "coherence-times-and-gate-speed",
    title: "Coherence times and gate speed",
    summary: "How T1 and T2 combine with pulse errors to set a best gate length, with an explicit table and the physical limits on T2.",
    minutes: 9,
    sections: [
      {
        h: "T1 and T2",
        p: [
          "Two times describe how long a qubit keeps its information. T1 is the energy relaxation time: the excited state decays to the ground state with probability 1 − e^{−t/T1} in time t. T2 is the coherence time of superpositions, the time over which the phase relation between 0 and 1 decays. The two are linked by 1/T2 = 1/(2T1) + 1/T_φ, where T_φ is the pure dephasing time. So T2 can never exceed 2T1, and the lab caps it there. The decoherence lab on this site works through the derivation and the fidelity formula in detail.",
          "For an idle qubit the average fidelity of the identity operation over time t is (3 + 2e^{−t/T2} + e^{−t/T1})/6, a formula I verified against an explicit Kraus-operator calculation in the decoherence lab. For short times the error is about t/(3T2) + t/(6T1).",
        ],
      },
      {
        h: "Adding pulse error",
        table: "budget",
        p: [
          "The table adds the π-pulse population error with DRAG at |α| = 300 MHz to the idle error for the same duration. For T1 = T2 = 50 µs the pulse error dominates below about 40 ns: at 12 ns the pulse error is 5.4 × 10⁻³ and decoherence only 1.2 × 10⁻⁴. At 48 ns the pulse error has fallen to 3.2 × 10⁻⁴ and decoherence has risen to 4.8 × 10⁻⁴, so the two are comparable and the total, 8.0 × 10⁻⁴, is close to its minimum. At 96 ns decoherence dominates and the total is 1.04 × 10⁻³. For T1 = T2 = 200 µs the total keeps falling past 96 ns: 3.2 × 10⁻⁴ at 96 ns.",
          "So the best gate time moves to longer durations as the coherence times shorten, and moves to shorter durations as they improve, until the leakage and Stark shifts of short pulses dominate. That is the speed and decoherence trade-off in its simplest form.",
        ],
      },
      {
        h: "What the estimate leaves out",
        list: [
          "It uses the population error 1 − P(|1⟩) of a π pulse, which is not the average gate fidelity. The fidelity over all input states includes phase errors.",
          "It adds the idle error for the pulse duration, which treats decoherence during the pulse as the same as at rest. That is an approximation, since the driven qubit is not idle.",
          "It ignores two-qubit gates, which are noisier than single-qubit gates: the 2019 Sycamore experiment reports 0.62 percent against 0.16 percent.",
          "It ignores readout error, crosstalk and drifts in frequency.",
        ],
        callout: "A single-qubit gate error near 10⁻⁴ can be understood from these terms alone. Real devices are limited by additional effects that this lab does not include.",
      },
      {
        h: "Physical sources of the times",
        p: [
          "T1 is set by energy loss: to defects in the materials, which behave like two-level systems that absorb energy near the qubit frequency, to quasiparticles, and to coupling to the readout line through the resonator, called the Purcell effect. T_φ is set by fluctuations of the qubit frequency, from flux noise in tunable qubits and from photons in the readout resonator. I give these as a standard list and not as a diagnosis of any machine. The improvement of coherence times over the years has come from materials, fabrication and design, and I do not quote figures here because they are specific to each device and change quickly. The hardware pages on this site are the place for current numbers.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting T2 greater than 2T1.",
          "Assuming that a longer coherence time always allows a slower gate. Leakage and pulse errors go the other way.",
          "Comparing gate fidelities from different benchmarking methods as if they were the same quantity.",
          "Forgetting that a quantum computer needs two-qubit gates, whose errors are larger.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Speed and decoherence tab", href: "/transmon-lab" },
      { label: "Decoherence T1 T2 Lab", href: "/decoherence-t1-t2-lab" },
      { label: "Hardware: IBM Heron", href: "/hardware/ibm-heron" },
    ],
    faq: [
      { q: "What is the maximum T2?", a: "Twice T1, reached when there is no pure dephasing." },
      { q: "Why does the optimum gate time depend on coherence?", a: "Short gates have larger pulse error and long gates have more decoherence, so the minimum of the sum moves with the coherence time." },
      { q: "Is the lab's total error a gate fidelity?", a: "No. It is a simple sum of a pulse population error and an idle decoherence error." },
      { q: "Where do real devices stand?", a: "See the hardware pages. I do not quote device numbers here." },
      { q: "What about two-qubit gates?", a: "They are covered conceptually in the next guide. The lab does not simulate them." },
    ],
    related: ["driving-a-transmon-and-leakage", "two-qubit-gates-and-coupling", "error-sources-in-real-superconducting-devices"],
  },
  {
    slug: "two-qubit-gates-and-coupling",
    title: "Two-qubit gates and coupling",
    summary: "How two coupled transmons exchange energy, why the level-2 state makes a controlled-phase gate possible, and a gate-time estimate from the page's own arithmetic.",
    minutes: 9,
    sections: [
      {
        h: "Coupling two transmons",
        p: [
          "Two transmons placed near each other are coupled, either by a shared capacitor or through an intermediate element such as a resonator or another circuit. In the lowest-order description the coupling exchanges one excitation between the qubits with strength g: it connects the state |01⟩ to |10⟩ with matrix element g. When the two qubit frequencies are the same, an excitation placed on one qubit oscillates between them, completely, at a rate set by g. When the frequencies differ by much more than g, the exchange is suppressed and the states are shifted only slightly. Frequency difference is therefore a switch: far detuned means the qubits are nearly independent, and resonant means they interact strongly.",
          "A transmon is not a perfect two-level system, and the coupling also connects the doubly excited state |11⟩ to the states |02⟩ and |20⟩, in which one qubit is in level 2 and the other in level 0. Because of the harmonic-oscillator-like matrix elements from the previous guide, that coupling is √2 g, not g. This is the key to the most common kind of two-qubit gate for transmons.",
        ],
      },
      {
        h: "The |11⟩ and |02⟩ avoided crossing",
        p: [
          "Suppose qubit B is tuned so that the energy of |02⟩ equals that of |11⟩. With |02⟩ meaning qubit A in level 0 and qubit B in level 2, this happens when qubit B’s frequency is higher than qubit A’s by |α_B|, because the energy of |11⟩ is f_A + f_B and that of |02⟩ is 2f_B + α_B. If instead B is lower than A by |α_A|, |11⟩ meets |20⟩, with qubit A in level 2, and the same argument applies. The two states are then coupled with matrix element √2 g, and they form an avoided crossing with splitting 2√2 g between the two eigenstates. If the system starts in |11⟩ and stays at resonance for a time t, the population oscillates between |11⟩ and |02⟩ with angular frequency 2√2 g. After one full cycle, the population is back in |11⟩ but its amplitude has acquired a factor of −1, the same sign change that a spin-1/2 gets from a 2π rotation. The other computational states, |00⟩, |01⟩ and |10⟩, are not at a crossing and do not pick up that sign. The result is a conditional phase of π on |11⟩, which is a controlled-Z gate up to single-qubit phases.",
          "This derivation is the page's own, from the two-level problem formed by |11⟩ and |02⟩. It ignores the more distant |20⟩ state, the small dispersive shifts of the other states, and the details of how the qubit frequency is moved. The gate time is one cycle, t = 1/(2√2 g_f) with g_f = g/2π in frequency units. For g_f = 10 MHz this is 35 ns. For 5 MHz it is 71 ns. These are estimates for a gate of this type, and not the gate times of any specific device.",
        ],
        formula: [
          "H_eff = [[E₁₁, √2 g], [√2 g, E₀₂]],   splitting at resonance = 2√2 g",
          "t_CZ = 2π / (2√2 g) = 1 / (2√2 g_f)",
        ],
      },
      {
        h: "Other approaches",
        p: [
          "There are other ways to entangle transmons, which Krantz and colleagues describe and the lab does not model. In a cross-resonance scheme, one qubit is driven at the frequency of its neighbour, which creates an interaction that is not tied to moving frequencies, so it suits devices whose qubits have fixed frequencies. In schemes with a tunable coupler, an extra circuit element between the qubits gives a wide range of coupling strengths, so the effective coupling can be turned on and off, which lowers unwanted always-on interaction. Each approach has its own error mechanisms and calibration problems, and the choice differs between companies and generations. The hardware pages on this site describe particular processors. Treat any statement of which device uses which scheme as something to check against that device's own documentation.",
        ],
      },
      {
        h: "Why two-qubit gates are harder",
        list: [
          "They are longer: tens to hundreds of nanoseconds in the estimates above, against ten to twenty for a single-qubit pulse, so decoherence during the gate is larger.",
          "They need frequency control or strong drives, both of which add noise channels such as flux noise on a tuned qubit.",
          "They involve the |02⟩ level, so leakage out of the computational space is a design concern.",
          "Neighbouring qubits interact weakly all the time, which produces unwanted phases that have to be calibrated and cancelled.",
        ],
        callout: "Two-qubit gates and readout dominate the error budget: the 2019 Sycamore experiment reports 0.62 and 3.8 percent against 0.16 percent for single-qubit gates. That is why the lab on this page stops at the single qubit and leaves the processor to the hardware pages.",
      },
      {
        h: "A worked estimate",
        p: [
          "Take g_f = 8 MHz and T1 = T2 = 100 µs. The CZ time is 1/(2√2 × 8 MHz) = 44 ns. During it, each of the two qubits is exposed to decoherence for 44 ns. Using the idle fidelity formula from the previous guide as a rough proxy, each qubit contributes about 44 ns/100 µs × (1/3 + 1/6) = 2.2 × 10⁻⁴, so the two together contribute about 4.4 × 10⁻⁴. This is the part of the gate error that coherence alone would set. It is a lower bound for the gate error in this simple picture, because it ignores leakage into |02⟩, the sign and frequency of the unwanted phases, and the pulse shape, which add to it. The lab does not simulate this gate, so treat the number as arithmetic and not as a measurement.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that more coupling is always better. Larger g gives faster gates and also stronger unwanted interaction.",
          "Forgetting the √2 in the coupling of |11⟩ to |02⟩.",
          "Treating the avoided crossing as a measurement of g without checking the detuning condition.",
          "Quoting a gate time without saying which scheme produced it.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Speed and decoherence", href: "/transmon-lab" },
      { label: "Guide: Coherence times and gate speed", href: "/transmon-lab#coherence-times-and-gate-speed" },
      { label: "Hardware: Google Willow", href: "/hardware/google-willow" },
    ],
    faq: [
      { q: "Why does level 2 help make an entangling gate?", a: "Because the |11⟩ state is coupled to |02⟩ with a different matrix element than the other states are coupled to anything, so a controlled phase appears when the system is taken around the avoided crossing." },
      { q: "What does g stand for?", a: "The coupling strength between the qubits, here in angular units. g_f is the same quantity in cycles per second." },
      { q: "Is the 35 ns figure a real gate time?", a: "No. It is the arithmetic for g_f = 10 MHz in a simple two-level model. Real gate times depend on the scheme and device." },
      { q: "Do all transmon devices use this gate?", a: "No. Krantz and colleagues describe cross-resonance gates and tunable couplers as well, and each device’s own documentation says which it uses." },
      { q: "Are two-qubit gates the main error source?", a: "In most superconducting processors that I know of, they are the largest single-gate error, but consult device documentation for specifics." },
    ],
    related: ["coherence-times-and-gate-speed", "error-sources-in-real-superconducting-devices", "driving-a-transmon-and-leakage"],
  },
  {
    slug: "error-sources-in-real-superconducting-devices",
    title: "Error sources in real superconducting devices",
    summary: "A map of what limits real transmon processors beyond the single-qubit model: materials, quasiparticles, crosstalk, readout, and cosmic rays, with careful hedging.",
    minutes: 8,
    sections: [
      {
        h: "What the lab leaves out",
        p: [
          "The lab on this page is a model of one qubit: a perfect circuit, a clean drive, and a simple decoherence estimate. A real processor has dozens to over a hundred qubits on a chip, wired to room-temperature electronics through a refrigerator. The distance between the model and the machine is made up of a list of effects, and this guide names them. It does not give numbers for any particular device, because those change from generation to generation and between chips on the same wafer. For current published figures, read the hardware pages on this site and, better, the manufacturer's own documentation.",
        ],
      },
      {
        h: "Energy loss and the materials",
        p: [
          "Energy relaxation in the best qubits is limited by loss in the materials near the qubit. Surfaces and interfaces between the metal, the substrate and the air have thin layers of oxide and adsorbed material, and some of these host defects that behave as two-level systems and absorb energy at the qubit frequency. Place and colleagues, in the sources, report lifetimes above 0.3 ms across seventeen devices after replacing niobium with tantalum, and note that relaxation far shorter than the bulk materials allow points to uncontrolled surfaces, interfaces and contaminants. Because the defects are individual, a qubit's T1 can change over time and from one cooldown to another.",
          "Quasiparticles, which are broken Cooper pairs, are another source of loss. They are created by stray radiation and by thermal effects, and they can tunnel through the junction and absorb energy. Shielding and filtering of the lines reduce them.",
        ],
      },
      {
        h: "Dephasing and the environment",
        list: [
          "Flux noise: in tunable qubits, the frequency depends on a magnetic flux, so noise in that flux dephases the qubit.",
          "Photon noise: residual photons in the readout resonator shift the qubit frequency through the dispersive coupling, which Krantz and colleagues describe as a major source of dephasing.",
          "Charge-parity switching: a single quasiparticle changes the offset charge by half a Cooper pair, which matters when the charge dispersion is not small, as in the lab's lower ratios.",
          "Temperature: if the effective temperature of the qubit is above the refrigerator's, there is thermal population of the excited state.",
        ],
      },
      {
        h: "Control and crosstalk",
        p: [
          "On a chip with many qubits, a drive meant for one qubit also reaches its neighbours, with reduced strength, and the qubits' frequencies are often spaced only a few hundred megahertz apart. Compensation pulses and careful frequency allocation limit the effect. The electronics generate pulses with finite resolution and some noise, and the cables and filters distort them, so the pulse that reaches the qubit differs from the pulse that was programmed. Calibration compensates for this and has to be repeated, because device parameters drift. The pulse model on this page assumes a perfect Gaussian pulse with exact timing, and the real pulse errors from the electronics are not in it.",
        ],
        callout: "Gate errors measured on a device combine every item on this page. The lab explains only the ones that come from the qubit's own level structure and from relaxation.",
      },
      {
        h: "Readout",
        p: [
          "The state of a transmon is read by coupling it to a resonator and measuring the resonator's response. The resonator's frequency depends on the qubit state, and a microwave pulse at the right frequency returns a different signal for 0 and 1. Errors arise from relaxation during the measurement, from the noise of the amplifiers, and from the measurement itself disturbing the qubit. Readout error is larger than single-qubit gate error: the 2019 Sycamore experiment reports 3.8 percent against 0.16 percent, which is part of why mid-circuit measurement and feedback are harder than gates.",
        ],
      },
      {
        h: "Correlated events",
        p: [
          "A different kind of error is one that hits many qubits at once. High-energy particles, including cosmic-ray muons and radioactivity in the materials, deposit energy in the substrate and create bursts of quasiparticles that spread across the chip and degrade many qubits for a short time. Such events are a particular problem for error correction, which assumes that errors on different qubits are largely independent. McEwen and colleagues observed such bursts on a Google processor and found that they severely limit the energy coherence of all qubits at once, and the 2024 Google error-correction experiment reports rare correlated error events, about once an hour, that limit its repetition codes. Mitigations include shielding, changes to the chip design and operating underground.",
        ],
      },
      {
        h: "How to read a device claim",
        list: [
          "Ask which quantity: T1, T2, single-qubit gate error, two-qubit gate error, or readout error. They differ by orders of magnitude.",
          "Ask whether it is a median, a mean, or the best qubit on the chip.",
          "Ask how it was measured: randomised benchmarking, interleaved benchmarking, or process tomography, which measure somewhat different things.",
          "Ask when: parameters drift, and a number measured last week may not hold today.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting the best qubit's coherence time as the device's.",
          "Attributing all errors to the qubit when control, readout and crosstalk contribute.",
          "Assuming errors on different qubits are independent.",
          "Taking a number from a news article without the benchmarking method.",
        ],
      },
    ],
    tryIt: [
      { label: "Hardware: IBM Heron", href: "/hardware/ibm-heron" },
      { label: "Hardware: Google Willow", href: "/hardware/google-willow" },
      { label: "Research: Sivak et al., 2023", href: "/research/sivak-error-correction-beyond-break-even-2023" },
    ],
    faq: [
      { q: "What limits T1 in good qubits?", a: "As far as I know, loss in the materials near the qubit, notably defects at surfaces and interfaces, with quasiparticles and the readout coupling also contributing." },
      { q: "Why do coherence times vary between qubits?", a: "Because individual defects and local fabrication details differ from one qubit to the next." },
      { q: "What is crosstalk?", a: "A control or measurement signal for one qubit that also affects another." },
      { q: "Why are cosmic rays a problem?", a: "They can disturb many qubits at the same time, which breaks the assumption of independent errors used in error-correction analysis." },
      { q: "Where can I find actual numbers?", a: "On the hardware pages here, and in the manufacturer's documents. They change, so check the date." },
    ],
    related: ["two-qubit-gates-and-coupling", "coherence-times-and-gate-speed", "reproduce-the-transmon-lab-in-python"],
  },
  {
    slug: "reproduce-the-transmon-lab-in-python",
    title: "Reproduce the transmon lab in Python",
    summary: "A short NumPy and SciPy script that diagonalises the Cooper-pair-box Hamiltonian and integrates a driven three-level transmon, with the output it gave.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script below reproduces the two main computations of the lab with standard libraries. It builds the 31 by 31 charge-basis Hamiltonian for E_J/E_C = 50 and E_C = 1, diagonalises it for several values of the gate charge n_g, and reports the qubit frequency, the anharmonicity and the charge dispersion. It then integrates a three-level driven transmon with a Gaussian π pulse of 10 ns and anharmonicity −300 MHz, using SciPy's adaptive integrator, and prints the final populations. It is a separate implementation from the one in the lab, and agreeing with it is the check that both are right.",
          "I ran this script and the lab's engine on the same inputs, and the printed values below are the output of the script. The site's lab uses a fixed-step Runge-Kutta integrator in TypeScript, which gives the same populations to the six digits printed. The pulse is area-normalised and truncated at the ends, as described in the drive guide.",
        ],
        code: [{ title: "transmon.py", code: DEMO, note: "Needs NumPy and SciPy. Run as python3 transmon.py." }, { title: "Output", code: DEMO_OUT }],
      },
      {
        h: "Reading the output",
        p: [
          "The script printed the following for the spectrum: f₀₁ = 18.941919 and α = −1.149223, in units of E_C, with a charge dispersion of the qubit frequency of 3.963 × 10⁻⁵ E_C. For the pulse it printed populations of 1.40610 × 10⁻² in |0⟩, 0.985298 in |1⟩ and 6.41 × 10⁻⁴ in |2⟩. These match the lab's spectrum table at E_J/E_C = 50 and its pulse table at 10 ns with no derivative term.",
          "To test a change, edit one number and rerun. Setting the ratio to 20 should give a frequency of about 11.555 and a dispersion of about 1.7 × 10⁻² E_C, as in the table. Shortening the pulse to 5 ns should raise the population left in |0⟩ and the leakage to |2⟩ substantially. Making the anharmonicity larger in magnitude should reduce both, which is the speed limit discussed in the drive guide.",
        ],
      },
      {
        h: "Extensions to try",
        list: [
          "Add the derivative quadrature, with the coefficient proportional to the time derivative of the envelope divided by the anharmonicity, and compare the leakage at 5 ns and 10 ns with the plain pulse. Check the sign by trying both.",
          "Add a fourth level, with matrix element √3 to level 3, and see how much the answer changes for short pulses.",
          "Compute the dispersion of levels 0 and 1 separately and compare with the large-ratio formula in the dispersion guide.",
          "Replace the Gaussian with a cosine-squared envelope and compare the pulse error.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting that the rotating frame removes the qubit frequency and leaves the anharmonicity as a diagonal term for level 2.",
          "Mixing units: angular frequency in rad/ns against frequency in GHz differ by a factor of 2π.",
          "Using too few charge states. Fifteen on each side is more than enough here, but five on each side is not at a ratio of 1.",
          "Not normalising the pulse area, which gives a rotation angle different from π.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Energy levels tab", href: "/transmon-lab" },
      { label: "Lab: compare with the Drive and leakage tab", href: "/transmon-lab" },
      { label: "Guide: Driving a transmon and leakage", href: "/transmon-lab#driving-a-transmon-and-leakage" },
    ],
    faq: [
      { q: "Do I need special packages?", a: "NumPy and SciPy are enough." },
      { q: "Why does the output match to six digits?", a: "Both integrators are accurate to better than that for this pulse, so the printed populations agree." },
      { q: "Is the script a model of a real chip?", a: "No. It reproduces the lab's model, which is a single transmon with a rotating-wave drive." },
      { q: "How do I get the charge dispersion?", a: "Diagonalise at n_g = 0 and n_g = 0.5, take the difference of the transition frequencies, and compare with the lab." },
      { q: "Can I use this for other levels?", a: "Yes. Change the number of levels kept in the drive model, and the matrix elements follow the square-root pattern." },
    ],
    related: ["the-cooper-pair-box-hamiltonian", "driving-a-transmon-and-leakage", "charge-dispersion-and-anharmonicity"],
  },
  {
    slug: "check-the-transmon-lab",
    title: "Checking every number against scqubits, NumPy and SciPy",
    summary: "Two scripts, one that runs the lab’s own engine and one that recomputes the spectrum with scqubits, the pulses with SciPy’s adaptive integrator and the two-qubit resonance with a two-transmon model, and the one statement that changed.",
    minutes: 9,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from the lab’s TypeScript engine. It builds the charge-basis Hamiltonian of a Cooper-pair box and diagonalises it with a Jacobi routine, evaluates the large-ratio formula for the charge dispersion, and integrates a driven three-level transmon with a fixed-step Runge-Kutta method. A truncation that is too small, a missing factor in the dispersion formula or a wrong sign in the derivative quadrature would still give plausible tables. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s engine with the TypeScript compiler and runs it outside the browser. It prints the spectrum at eight ratios E_J/E_C, the worked examples in gigahertz, the dispersion table, the pulse table with and without the derivative term, the test with larger anharmonicity, the error budget and the two-qubit arithmetic, and writes them to lab.json.",
          "The second script, check_python.py, recomputes them without the lab’s code. It diagonalises the transmon with scqubits, an open-source package for superconducting circuits, at twice the lab’s charge cutoff, and evaluates Eq. (5) of Koch and colleagues for the dispersion. It integrates the three-level model with SciPy’s adaptive DOP853 solver, and it builds two coupled three-level transmons to find which state meets |11⟩ and what phase a full cycle gives.",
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
          "The Python script reads lab.json only to compare, and stops at the first disagreement beyond its tolerance. It needs scqubits, NumPy and SciPy, and runs in a few seconds.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. Install scqubits with pip install scqubits." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "The spectrum. At all eight ratios from 1 to 100, scqubits gives the same qubit frequency, anharmonicity and charge dispersion as the lab to 10⁻¹² in units of E_C, so the lab’s cutoff of 15 charge states is converged.",
          "The dispersion formula. The lab’s large-ratio formula is exactly Eq. (5) of Koch and colleagues, and the ratios of exact to formula, from 0.895 to 0.968 for the ground level and 0.605 to 0.880 for level 1, are reproduced.",
          "The pulses. SciPy’s adaptive solver gives every population in the pulse table and in the larger-anharmonicity test to 4 × 10⁻¹¹ of the lab’s fixed-step integration, with and without the derivative term.",
          "The two-qubit gate. In a model of two coupled three-level transmons with g = 10 MHz, |11⟩ forms an avoided crossing with splitting 28.28 MHz, which is 2√2 g. After 35.4 ns, the time 1/(2√2 g) from the guide, the |11⟩ population has returned to 0.999 and the conditional phase is 0.99 π.",
        ],
      },
      {
        h: "What changed as a result",
        list: [
          "One statement was wrong. The two-qubit guide said that |02⟩, with qubit A in level 0 and qubit B in level 2, meets |11⟩ when B’s frequency is lower than A’s by |α_B|. The two-transmon model shows the opposite: |02⟩ meets |11⟩ when B is higher than A by |α_B|, and when B is lower than A by the anharmonicity, |11⟩ meets |20⟩ instead, with qubit A in level 2. The guide now says this.",
          "No other number needed correcting. The spectrum, dispersion, pulse, budget and gate-time figures are all reproduced.",
          "The statements that had been given without a source, the meaning of the name, typical parameters, the dispersion formula, the derivative pulse, materials loss, photon noise, other two-qubit schemes, the error budget and cosmic-ray bursts, now cite the papers in the sources.",
        ],
        callout: "scqubits and SciPy reproduce the lab’s spectrum and pulses to about 10⁻¹¹. A two-transmon model corrected which qubit has to be higher for the |11⟩ to |02⟩ resonance.",
      },
    ],
    tryIt: [
      { label: "Lab: spectrum tab, set EJ/EC to 50 and read f01 and α", href: "/transmon-lab" },
      { label: "Guide: Two-qubit gates and coupling", href: "/transmon-lab#two-qubit-gates-and-coupling" },
    ],
    faq: [
      { q: "Why use scqubits?", a: "Because it is a widely used, separately written package for exactly this Hamiltonian. Agreement to 10⁻¹² rules out a truncation or indexing mistake in the lab." },
      { q: "Why integrate the pulse twice?", a: "A fixed-step method can be off if the step is too large for the fastest dynamics. An adaptive solver with tight tolerances gives a reference that does not depend on the lab’s step size." },
      { q: "Why was the resonance condition wrong?", a: "The energy of |11⟩ is f_A + f_B and that of |02⟩ is 2 f_B + α_B. Setting them equal gives f_B = f_A − α_B, and since α_B is negative, B must be higher than A by |α_B|." },
    ],
    related: ["the-cooper-pair-box-hamiltonian", "two-qubit-gates-and-coupling", "what-the-sources-say-about-transmons"],
  },
  {
    slug: "what-the-sources-say-about-transmons",
    title: "What the sources say about transmons",
    summary: "The papers behind this page, which were opened and read: what each one reports about the design, control, coherence and errors of transmons, and how the lab’s numbers compare.",
    minutes: 8,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "An earlier version of this page cited four of its five papers without opening them, and gave typical values and device behaviour without a source. For this version each source was opened, and the list at the foot of the page says how much of each was read. A value is attributed to a paper only where it appears there. The lab’s own numbers are checked as the previous part describes.",
        ],
      },
      {
        h: "The design",
        p: [
          "Koch and colleagues introduced the transmon, a transmission-line shunted plasma oscillation qubit, designed to work at a much larger ratio E_J/E_C than the Cooper-pair box. Its charge dispersion falls exponentially with the ratio while its anharmonicity falls only with a weak power law. Their Eq. (5) gives the dispersion of level m for large ratios, and they say that a transmon will typically use ratios of several tens up to several hundreds. Schreier and colleagues confirmed the predicted exponential suppression of sensitivity to 1/f charge noise in experiment, which removed the leading source of dephasing in charge qubits and gave relaxation and dephasing times in the microsecond range in 2008.",
          "Krantz and colleagues, in their engineering guide, describe typical qubits at about 5 GHz, with an anharmonicity of usually 100 to 300 MHz and a ratio E_J/E_C of at least 50 to suppress charge sensitivity. The lab’s example at E_C = 0.3 GHz and a ratio of 50, with 5.68 GHz and −345 MHz, sits at the strong end of that range.",
        ],
      },
      {
        h: "Control",
        p: [
          "Motzoi, Gambetta, Rebentrost and Wilhelm showed that simple control of a qubit inside a weakly anharmonic oscillator fails on short time scales because of leakage, and that adding a second control proportional to the time derivative of the first suppresses it. They report about an order of magnitude less error than smooth pulse shapes for realistic parameters, and conclude that even weak anharmonicity is enough for gates. Krantz and colleagues note that the anharmonicity sets a limit on how short drive pulses can be. The lab’s simplified version of the derivative term halves the population error at 10 ns and above and cuts leakage only for very short pulses.",
          "For two-qubit gates, Krantz and colleagues describe the cross-resonance gate, whose performance depends on the detuning between the qubits, and tunable couplers, which give a wide range of coupling strengths. The lab models neither.",
        ],
      },
      {
        h: "Coherence and errors",
        p: [
          "Place and colleagues report transmons with lifetimes and decoupled coherence times above 0.3 ms after replacing niobium with tantalum, across seventeen devices. They note that relaxation is far shorter than the bulk materials allow, which points to loss in surfaces, interfaces and contaminants. Krantz and colleagues describe photon-number fluctuations from residual photons in the readout resonator as another major source of dephasing.",
          "Arute and colleagues, in the 2019 Sycamore experiment, report errors of 0.16 percent for single-qubit gates, 0.62 percent for two-qubit gates and 3.8 percent for readout with all qubits operating, so the two-qubit gates and readout dominate the budget. McEwen and colleagues observed bursts of quasiparticles from cosmic rays and radioactivity that severely limit the energy coherence of all qubits on a chip at once, violating the assumption of small, independent errors that error correction relies on. The 2024 Google error-correction experiment reports rare correlated error events about once an hour that limit its repetition codes.",
        ],
        list: [
          "The lab reproduces the single-transmon spectrum and single-qubit pulses. It does not simulate two-qubit gates, readout, materials loss, photon noise or radiation.",
          "The lab’s coherence times are inputs, not predictions, and the error budget is a simple sum, not a benchmark.",
        ],
        callout: "Nine sources, all opened: Koch and Schreier for the design, Krantz for typical values and control, Motzoi for derivative pulses, Place for materials, Arute for an error budget, McEwen for cosmic rays, and the 2024 Google experiment for correlated errors.",
      },
    ],
    tryIt: [
      { label: "Lab: pulse tab, compare 5 ns and 20 ns with and without the derivative term", href: "/transmon-lab" },
      { label: "Research: Koch et al., 2007", href: "/research/koch-transmon-charge-insensitive-qubit-2007" },
    ],
    faq: [
      { q: "What does transmon stand for?", a: "Koch and colleagues describe it as a transmission-line shunted plasma oscillation qubit, which they call the transmon." },
      { q: "What ratio do real devices use?", a: "Koch and colleagues expected several tens to several hundreds, and Krantz and colleagues give at least 50. The exact choice depends on the design." },
      { q: "Which errors dominate a real processor?", a: "In the 2019 Sycamore figures, two-qubit gates at 0.62 percent and readout at 3.8 percent, against 0.16 percent for single-qubit gates." },
    ],
    related: ["check-the-transmon-lab", "charge-dispersion-and-anharmonicity", "error-sources-in-real-superconducting-devices"],
  },
];

export function getGuide(slug: string): TransmonGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
