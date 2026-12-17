import type { Reference } from "@/lib/content/gatesGuide";

export const PHOTONIC_REVIEWED = "15 December 2026";

export type PSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "mzi" | "ns" | "cz" | "loss";
};

export type PhotonicGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: PSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "C. K. Hong, Z. Y. Ou and L. Mandel, “Measurement of subpicosecond time intervals between two photons by interference,” Physical Review Letters 59, 2044 (1987), DOI 10.1103/PhysRevLett.59.2044", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.59.2044", note: "Read the abstract. A fourth-order interference technique measures the time interval between two photons from parametric down-conversion, with a width of about 100 fs. The two-photon interference this lab's gates rely on." },
  { label: "R. Raussendorf and H. J. Briegel, “Quantum computing via measurements only,” arXiv:quant-ph/0010033 (2000)", url: "https://arxiv.org/abs/quant-ph/0010033", note: "Read the paper's opening. An entangled cluster state is a universal substrate, the computation is done by one-qubit measurements, and the authors show the scheme is universal." },
  { label: "E. Knill, R. Laflamme and G. J. Milburn, “A scheme for efficient quantum computation with linear optics,” Nature 409 (2001), DOI 10.1038/35051009; preprint arXiv:quant-ph/0006088", url: "https://arxiv.org/abs/quant-ph/0006088", note: "Read the preprint's sections on the gates. The nonlinear-sign gate's matrix is its Eq. (9), with success probability 1/4. A controlled sign built directly from it succeeds with probability 1/16, and one built with two teleportation steps with probability 1/4. Feedback from detectors to the optics is required." },
  { label: "T. C. Ralph, N. K. Langford, T. B. Bell and A. G. White, “Linear optical controlled-NOT gate in the coincidence basis,” Physical Review A 65, 062324 (2002), DOI 10.1103/PhysRevA.65.062324", url: "https://arxiv.org/abs/quant-ph/0112088", note: "Read the paper. Beam splitters of reflectivity one third, success one ninth of the time, post-selected in the coincidence basis. Estimates the effect of splitter errors and mode mismatch." },
  { label: "D. E. Browne and T. Rudolph, “Resource-efficient linear optical quantum computation,” arXiv:quant-ph/0405157 (2004)", url: "https://arxiv.org/abs/quant-ph/0405157", note: "Read the paper's account of fusion. Type-I and Type-II fusion each succeed with probability 1/2, and a failure acts as a measurement rather than destroying the cluster. Estimates savings of many orders of magnitude over KLM." },
  { label: "P. Kok, W. J. Munro, K. Nemoto, T. C. Ralph, J. P. Dowling and G. J. Milburn, “Linear optical quantum computing with photonic qubits,” Reviews of Modern Physics 79, 135 (2007), DOI 10.1103/RevModPhys.79.135", url: "https://arxiv.org/abs/quant-ph/0512071", note: "Read the abstract and introduction. A review of the KLM protocol, later improvements including cluster-state methods, experimental gates and errors from realistic components." },
  { label: "W. R. Clements, P. C. Humphreys, B. J. Metcalf, W. S. Kolthammer and I. A. Walmsley, “Optimal design for universal multiport interferometers,” Optica 3, 1460, DOI 10.1364/OPTICA.3.001460; preprint arXiv:1603.08788", url: "https://arxiv.org/abs/1603.08788", note: "Read the paper. A mesh of N(N − 1)/2 beam splitters can be programmed to any linear transformation. The new design has optical depth N against 2N − 3 for the Reck triangle, half the footprint, and better tolerance of loss." },
  { label: "H.-S. Zhong et al., “Quantum computational advantage using photons,” Science (2020), DOI 10.1126/science.abe8770; preprint arXiv:2012.01625", url: "https://arxiv.org/abs/2012.01625", note: "Read the abstract. Gaussian boson sampling with 50 squeezed states in a 100-mode interferometer, with up to 76 output photon clicks." },
  { label: "L. S. Madsen et al., “Quantum computational advantage with a programmable photonic processor,” Nature 606, 75–81 (2022), DOI 10.1038/s41586-022-04725-x", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9159949", note: "Read the abstract. Gaussian boson sampling on 216 squeezed modes, with events of up to 219 photons and a mean of 125, and 36 μs per sample." },
  { label: "S. Bartolucci et al., “Fusion-based quantum computation,” Nature Communications (2023), DOI 10.1038/s41467-023-36493-1; preprint arXiv:2101.09310", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9938229", note: "Read the abstract and introduction. Fusions are entangling measurements on small resource states, and error correction deals with failed fusions and loss. Reports thresholds of 10.4% loss per fusion, or 2.7% per photon, and 43.2% fusion failure without loss." },
];

const DEMO = `import numpy as np
from math import factorial, sqrt

def amplitude(U, n_in, n_out):
    """<n_out| U |n_in> for photons in linear optics, by applying creation operators one at a time."""
    state = {tuple([0] * len(U)): 1.0}
    for i, n in enumerate(n_in):
        for _ in range(n):
            new = {}
            for occ, a in state.items():
                for j in range(len(U)):
                    o = list(occ); o[j] += 1
                    new[tuple(o)] = new.get(tuple(o), 0.0) + a * U[j][i] * sqrt(o[j])
            state = new
    norm = np.prod([factorial(n) for n in n_in])
    return state.get(tuple(n_out), 0.0) / sqrt(norm)

# Nonlinear-sign gate: signal mode, one extra photon, one empty mode
q = sqrt(2)
U = np.array([[1 - q, 2 ** -0.25, sqrt(3 / q - 2)],
              [2 ** -0.25, 0.5, 0.5 - 1 / q],
              [sqrt(3 / q - 2), 0.5 - 1 / q, q - 0.5]])
print("unitary error", np.abs(U @ U.T - np.eye(3)).max())
f = [amplitude(U, [m, 1, 0], [m, 1, 0]) for m in range(3)]
print("factors for 0, 1, 2 photons", np.round(f, 6), " success probability", f[0] ** 2)

# Controlled-Z on two dual-rail qubits, rails a0 a1 b0 b1
Tr, att = 1 / 3, sqrt(1 / 3)
t, r = sqrt(Tr), sqrt(1 - Tr)
V = np.array([[att, 0, 0, 0], [0, t, 0, r], [0, 0, att, 0], [0, -r, 0, t]])
cases = {"00": [1, 0, 1, 0], "01": [1, 0, 0, 1], "10": [0, 1, 1, 0], "11": [0, 1, 0, 1]}
amps = {k: amplitude(V, c, c) for k, c in cases.items()}
print("coincidence amplitudes", {k: round(float(a), 6) for k, a in amps.items()})
print("success probability for |+>|+>", sum(a * a for a in amps.values()) / 4)`;

const DEMO_OUT = `unitary error 2.220446049250313e-16
factors for 0, 1, 2 photons [ 0.5  0.5 -0.5]  success probability 0.25
coincidence amplitudes {'00': 0.333333, '01': 0.333333, '10': 0.333333, '11': -0.333333}
success probability for |+>|+> 0.1111111111111111`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
// Transpile the lab's engine (lib/quantum/photonic.ts) and load it.
const src = ts.transpileModule(fs.readFileSync("lib/quantum/photonic.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.mkdirSync("_chk", { recursive: true });
fs.writeFileSync("_chk/photonic.mjs", src);
const P = await import(process.cwd() + "/_chk/photonic.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};

console.log("1. Mach-Zehnder: P(path 1) at phi = 0 and pi with 50:50 splitters:", P.mziProb(0.5, 0.5, 0).toFixed(6), P.mziProb(0.5, 0.5, Math.PI).toFixed(6));
const vFormula = (a, b) => 2 * Math.sqrt(a * (1 - a) * b * (1 - b)) / (a * (1 - b) + b * (1 - a));
lab.mzi = [[0.5, 0.5], [0.45, 0.55], [0.4, 0.5], [0.4, 0.6], [0.3, 0.5], [0.2, 0.5], [0.1, 0.5]].map(([a, b]) => {
  const v = P.mziVisibility(a, b);
  console.log(\`   R1 \${a}  R2 \${b}  visibility \${v.toFixed(4)}  formula \${vFormula(a, b).toFixed(4)}  1 - V \${(1 - v).toExponential(2)}\`);
  return { r1: a, r2: b, vis: v };
});
console.log("   one splitter off by x (other 0.5): 1 - V vs 2x^2:", [0.05, 0.1, 0.2].map((x) => \`x=\${x}: \${(1 - vFormula(0.5 - x, 0.5)).toFixed(4)} vs \${(2 * x * x).toFixed(4)}\`).join("; "));
console.log("   survival through three components at 1% loss:", P.allPhotonsSurvive(1, 3, 0.01).toFixed(4));

const U = P.nsUnitary();
let err = 0;
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let s = 0; for (let k = 0; k < 3; k++) s += U[i][k] * U[j][k]; err = Math.max(err, Math.abs(s - (i === j ? 1 : 0))); }
console.log("2. Nonlinear-sign gate: unitarity error", err.toExponential(1));
lab.ns = [0, 0.02, 0.05, 0.1, 0.2].map((d) => {
  const r = P.nsGate([1, 1, 1], d);
  console.log(\`   angle \${d}: factors \${r.factors.map((x) => x.toFixed(4)).join(" ")}  success \${r.success.toFixed(4)}  infidelity \${Math.max(0, 1 - r.fidelity).toExponential(2)}\`);
  return { d, factors: r.factors, success: r.success, fidelity: r.fidelity };
});
console.log("   pure inputs at angle 0.1, success for |0>, |1>, |2>:", [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((c) => P.nsGate(c, 0.1).success.toFixed(4)).join(" "));
console.log("   pure inputs at angle 0, success:", [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((c) => P.nsGate(c, 0).success.toFixed(4)).join(" "));

const s3 = Math.sqrt(1 / 3);
console.log("3. Controlled-Z gate, amplitudes at the ideal settings:", P.czPost(1 / 3, s3, 1).amps.map((x) => x.toFixed(6)).join(" "));
lab.cz = [];
for (const v of [1, 0.99, 0.95, 0.9, 0.5, 0]) {
  const r = P.czPost(1 / 3, s3, v); lab.cz.push({ T: 1 / 3, att: s3, v, success: r.success, fidelity: r.fidelity });
  console.log(\`   overlap \${v}: success \${r.success.toFixed(4)}  fidelity \${r.fidelity.toFixed(4)}  formula F \${((1 + v) / (2 * (2 - v))).toFixed(4)}  P \${((2 - v) / 9).toFixed(4)}\`);
}
for (const T of [0.3, 0.32, 0.36, 0.4]) {
  const r = P.czPost(T, s3, 1), q = P.czPost(T, Math.sqrt(T), 1); lab.cz.push({ T, att: s3, v: 1, success: r.success, fidelity: r.fidelity }); lab.cz.push({ T, att: Math.sqrt(T), v: 1, success: q.success, fidelity: q.fidelity });
  console.log(\`   transmissivity \${T}: fidelity \${r.fidelity.toFixed(4)} (dimming 1/sqrt3), \${q.fidelity.toFixed(4)} (dimming sqrt T)\`);
}
const o = P.czPost(0.36, 0.58, 1); lab.cz.push({ T: 0.36, att: 0.58, v: 1, success: o.success, fidelity: o.fidelity });
console.log(\`   transmissivity 0.36, dimming 0.58: success \${o.success.toFixed(4)}  fidelity \${o.fidelity.toFixed(4)}\`);
for (const v of [0.9, 0.5]) { const r = P.czPost(0.36, 0.58, v); lab.cz.push({ T: 0.36, att: 0.58, v, success: r.success, fidelity: r.fidelity }); }
console.log("   slope of 1 - F near v = 1:", ((1 - P.czPost(1 / 3, s3, 0.9999).fidelity) / 1e-4).toFixed(3), "  overlap for 1 - F = 1e-3:", (1 - 1e-3 / 1.5).toFixed(5), "->", (1 - P.czPost(1 / 3, s3, 1 - 1e-3 / 1.5).fidelity).toExponential(3));

console.log("4. Loss: all n photons survive d components at loss l");
lab.loss = [];
for (const n of [2, 10, 50]) for (const d of [10, 50]) { const v = [0.001, 0.01, 0.05].map((l) => P.allPhotonsSurvive(n, d, l)); lab.loss.push({ n, d, v }); console.log(\`   n \${n} d \${d}: \` + v.map((x) => x.toPrecision(3)).join("  ")); }
console.log("   ten gates, all succeed: p = 1/4:", Math.pow(0.25, 10).toExponential(2), " p = 1/9:", Math.pow(1 / 9, 10).toExponential(2));
console.log("   expected tries:", [0.25, 1 / 9, 1 / 16].map((p) => P.expectedTries(p).toFixed(1)).join(" "));
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `1. Mach-Zehnder: P(path 1) at phi = 0 and pi with 50:50 splitters: 1.000000 0.000000
   R1 0.5  R2 0.5  visibility 1.0000  formula 1.0000  1 - V 0.00e+0
   R1 0.45  R2 0.55  visibility 0.9802  formula 0.9802  1 - V 1.98e-2
   R1 0.4  R2 0.5  visibility 0.9798  formula 0.9798  1 - V 2.02e-2
   R1 0.4  R2 0.6  visibility 0.9231  formula 0.9231  1 - V 7.69e-2
   R1 0.3  R2 0.5  visibility 0.9165  formula 0.9165  1 - V 8.35e-2
   R1 0.2  R2 0.5  visibility 0.8000  formula 0.8000  1 - V 2.00e-1
   R1 0.1  R2 0.5  visibility 0.6000  formula 0.6000  1 - V 4.00e-1
   one splitter off by x (other 0.5): 1 - V vs 2x^2: x=0.05: 0.0050 vs 0.0050; x=0.1: 0.0202 vs 0.0200; x=0.2: 0.0835 vs 0.0800
   survival through three components at 1% loss: 0.9703
2. Nonlinear-sign gate: unitarity error 2.2e-16
   angle 0: factors 0.5000 0.5000 -0.5000  success 0.2500  infidelity 0.00e+0
   angle 0.02: factors 0.5040 0.4923 -0.4943  success 0.2469  infidelity 1.06e-4
   angle 0.05: factors 0.5097 0.4804 -0.4855  success 0.2421  infidelity 6.75e-4
   angle 0.1: factors 0.5182 0.4597 -0.4697  success 0.2335  infidelity 2.79e-3
   angle 0.2: factors 0.5312 0.4148 -0.4348  success 0.2144  infidelity 1.20e-2
   pure inputs at angle 0.1, success for |0>, |1>, |2>: 0.2685 0.2113 0.2206
   pure inputs at angle 0, success: 0.2500 0.2500 0.2500
3. Controlled-Z gate, amplitudes at the ideal settings: 0.333333 0.333333 0.333333 -0.333333
   overlap 1: success 0.1111  fidelity 1.0000  formula F 1.0000  P 0.1111
   overlap 0.99: success 0.1122  fidelity 0.9851  formula F 0.9851  P 0.1122
   overlap 0.95: success 0.1167  fidelity 0.9286  formula F 0.9286  P 0.1167
   overlap 0.9: success 0.1222  fidelity 0.8636  formula F 0.8636  P 0.1222
   overlap 0.5: success 0.1667  fidelity 0.5000  formula F 0.5000  P 0.1667
   overlap 0: success 0.2222  fidelity 0.2500  formula F 0.2500  P 0.2222
   transmissivity 0.3: fidelity 0.9899 (dimming 1/sqrt3), 0.9826 (dimming sqrt T)
   transmissivity 0.32: fidelity 0.9983 (dimming 1/sqrt3), 0.9973 (dimming sqrt T)
   transmissivity 0.36: fidelity 0.9930 (dimming 1/sqrt3), 0.9897 (dimming sqrt T)
   transmissivity 0.4: fidelity 0.9555 (dimming 1/sqrt3), 0.9423 (dimming sqrt T)
   transmissivity 0.36, dimming 0.58: success 0.1084  fidelity 0.9927
   slope of 1 - F near v = 1: 1.500   overlap for 1 - F = 1e-3: 0.99933 -> 9.993e-4
4. Loss: all n photons survive d components at loss l
   n 2 d 10: 0.980  0.818  0.358
   n 2 d 50: 0.905  0.366  0.00592
   n 10 d 10: 0.905  0.366  0.00592
   n 10 d 50: 0.606  0.00657  7.27e-12
   n 50 d 10: 0.606  0.00657  7.27e-12
   n 50 d 50: 0.0820  1.22e-11  2.04e-56
   ten gates, all succeed: p = 1/4: 9.54e-7  p = 1/9: 2.87e-10
   expected tries: 4.0 9.0 16.0`;

const CHECK_PY = `# Independent check of the photonic lab: a Fock-space simulation with internal modes,
# written without the lab's permanent formula. Reads lab.json from check_lab.mjs.
import json, itertools
import numpy as np
from math import factorial, sqrt

lab = json.load(open("lab.json"))

def propagate(U, photons):
    """photons: list of (input mode, internal vector). Each spatial mode has len(vector) internal modes.
    Returns {occupation tuple over (spatial, internal) modes: amplitude}."""
    k = len(photons[0][1]); M = len(U)
    state = {tuple([0] * (M * k)): 1.0 + 0j}
    for i, vec in photons:
        new = {}
        for occ, a in state.items():
            for j in range(M):
                for m in range(k):
                    c = U[j][i] * vec[m]
                    if c == 0: continue
                    o = list(occ); o[j * k + m] += 1
                    new[tuple(o)] = new.get(tuple(o), 0) + a * c * sqrt(o[j * k + m])
        state = new
    return state

worst = 0.0

# 1. Hong-Ou-Mandel dip: two photons on a 50:50 splitter, squared overlap v of their internal states
print("1. Hong-Ou-Mandel: coincidence probability on a 50:50 splitter")
B = np.array([[1, 1], [-1, 1]]) / sqrt(2)
for v in [1, 0.9, 0.5, 0]:
    psi, phi = np.array([1, 0]), np.array([sqrt(v), sqrt(1 - v)])
    out = propagate(B, [(0, psi), (1, phi)])
    pc = sum(abs(a) ** 2 for o, a in out.items() if sum(o[:2]) == 1 and sum(o[2:]) == 1)
    print(f"   v = {v}: P(coincidence) = {pc:.6f}   dip visibility 1 - 2P = {1 - 2 * pc:.6f}")

# 2. Controlled-Z gate with partially distinguishable photons
print("2. Controlled-Z gate, qubit state after tracing out the internal modes")
def cz(T, att, v):
    t, r = sqrt(T), sqrt(1 - T)
    U = np.array([[att, 0, 0, 0], [0, t, 0, r], [0, 0, att, 0], [0, -r, 0, t]])
    psi, phi = np.array([1, 0]), np.array([sqrt(v), sqrt(1 - v)])
    rows = {}  # internal labels -> amplitude vector over the four qubit outcomes
    for q, (ia, ib) in enumerate([(0, 2), (0, 3), (1, 2), (1, 3)]):
        out = propagate(U, [(ia, psi), (ib, phi)])
        for o, a in out.items():
            # keep one photon in rails a0/a1 (modes 0..3) and one in b0/b1 (modes 4..7)
            if sum(o[:4]) != 1 or sum(o[4:]) != 1: continue
            ka = o[:4].index(1); kb = 4 + o[4:].index(1)
            qa, ma = divmod(ka, 2); qb, mb = divmod(kb - 4, 2)
            rows.setdefault((ma, mb), np.zeros(4, complex))[2 * qa + qb] += a / 2
    rho = sum(np.outer(x, x.conj()) for x in rows.values())
    P = np.trace(rho).real; ideal = np.array([1, 1, 1, -1]) / 2
    return P, (ideal @ rho @ ideal).real / P
for row in lab["cz"]:
    P, F = cz(row["T"], row["att"], row["v"])
    d = max(abs(P - row["success"]), abs(F - row["fidelity"])); worst = max(worst, d)
    print(f"   T {row['T']:.4f} dimming {row['att']:.4f} v {row['v']}: success {P:.4f} fidelity {F:.4f}   lab differs by {d:.1e}")

# 3. Nonlinear-sign gate with the error rotation, by creation operators
print("3. Nonlinear-sign gate")
q = sqrt(2)
U0 = np.array([[1 - q, 2 ** -0.25, sqrt(3 / q - 2)], [2 ** -0.25, 0.5, 0.5 - 1 / q], [sqrt(3 / q - 2), 0.5 - 1 / q, q - 0.5]])
for row in lab["ns"]:
    d = row["d"]; R = np.array([[1, 0, 0], [0, np.cos(d), -np.sin(d)], [0, np.sin(d), np.cos(d)]])
    U = R @ U0
    f = []
    for m in range(3):
        out = propagate(U, [(0, [1])] * m + [(1, [1])])
        f.append((out.get((m, 1, 0), 0) / sqrt(factorial(m))).real)
    c = np.ones(3) / sqrt(3); amp = c * f; P = amp @ amp
    F = ((amp / sqrt(P)) @ (c * [1, 1, -1])) ** 2
    dd = max(max(abs(a - b) for a, b in zip(f, row["factors"])), abs(P - row["success"]), abs(F - row["fidelity"])); worst = max(worst, dd)
    print(f"   angle {d}: factors {np.round(f, 4)}  success {P:.4f}  1 - F {max(0.0, 1 - F):.2e}   lab differs by {dd:.1e}")

# 4. Mach-Zehnder visibility with complex 2x2 matrices and a fine phase scan
print("4. Mach-Zehnder visibility")
def bs(R): return np.array([[sqrt(1 - R), sqrt(R)], [-sqrt(R), sqrt(1 - R)]])
for row in lab["mzi"]:
    ps = [abs((bs(row["r2"]) @ np.diag([np.exp(1j * ph), 1]) @ bs(row["r1"]))[1, 0]) ** 2 for ph in np.linspace(0, 2 * np.pi, 20001)]
    V = (max(ps) - min(ps)) / (max(ps) + min(ps)); worst = max(worst, abs(V - row["vis"]))
    print(f"   R1 {row['r1']} R2 {row['r2']}: visibility {V:.6f}   lab differs by {abs(V - row['vis']):.1e}")

# 5. Loss table against exact powers
for row in lab["loss"]:
    for l, x in zip([0.001, 0.01, 0.05], row["v"]):
        worst = max(worst, abs(x - (1 - l) ** (row["n"] * row["d"])) / x)
print("5. Loss table checked against (1 - l)^(n d) for all 18 entries")
print(f"Largest difference between the lab and this check: {worst:.1e}")`;

const CHECK_PY_OUT = `1. Hong-Ou-Mandel: coincidence probability on a 50:50 splitter
   v = 1: P(coincidence) = 0.000000   dip visibility 1 - 2P = 1.000000
   v = 0.9: P(coincidence) = 0.050000   dip visibility 1 - 2P = 0.900000
   v = 0.5: P(coincidence) = 0.250000   dip visibility 1 - 2P = 0.500000
   v = 0: P(coincidence) = 0.500000   dip visibility 1 - 2P = 0.000000
2. Controlled-Z gate, qubit state after tracing out the internal modes
   T 0.3333 dimming 0.5774 v 1: success 0.1111 fidelity 1.0000   lab differs by 0.0e+00
   T 0.3333 dimming 0.5774 v 0.99: success 0.1122 fidelity 0.9851   lab differs by 2.2e-16
   T 0.3333 dimming 0.5774 v 0.95: success 0.1167 fidelity 0.9286   lab differs by 2.2e-16
   T 0.3333 dimming 0.5774 v 0.9: success 0.1222 fidelity 0.8636   lab differs by 3.3e-16
   T 0.3333 dimming 0.5774 v 0.5: success 0.1667 fidelity 0.5000   lab differs by 2.8e-17
   T 0.3333 dimming 0.5774 v 0: success 0.2222 fidelity 0.2500   lab differs by 8.3e-17
   T 0.3000 dimming 0.5774 v 1: success 0.1178 fidelity 0.9899   lab differs by 2.2e-16
   T 0.3000 dimming 0.5477 v 1: success 0.1075 fidelity 0.9826   lab differs by 0.0e+00
   T 0.3200 dimming 0.5774 v 1: success 0.1135 fidelity 0.9983   lab differs by 1.1e-16
   T 0.3200 dimming 0.5657 v 1: success 0.1092 fidelity 0.9973   lab differs by 1.1e-16
   T 0.3600 dimming 0.5774 v 1: success 0.1074 fidelity 0.9930   lab differs by 2.2e-16
   T 0.3600 dimming 0.6000 v 1: success 0.1168 fidelity 0.9897   lab differs by 2.2e-16
   T 0.4000 dimming 0.5774 v 1: success 0.1044 fidelity 0.9555   lab differs by 2.2e-16
   T 0.4000 dimming 0.6325 v 1: success 0.1300 fidelity 0.9423   lab differs by 1.1e-16
   T 0.3600 dimming 0.5800 v 1: success 0.1084 fidelity 0.9927   lab differs by 2.2e-16
   T 0.3600 dimming 0.5800 v 0.9: success 0.1200 fidelity 0.8525   lab differs by 1.1e-16
   T 0.3600 dimming 0.5800 v 0.5: success 0.1660 fidelity 0.4863   lab differs by 1.7e-16
3. Nonlinear-sign gate
   angle 0: factors [ 0.5  0.5 -0.5]  success 0.2500  1 - F 0.00e+00   lab differs by 2.2e-16
   angle 0.02: factors [ 0.504   0.4923 -0.4943]  success 0.2469  1 - F 1.06e-04   lab differs by 1.1e-16
   angle 0.05: factors [ 0.5097  0.4804 -0.4855]  success 0.2421  1 - F 6.75e-04   lab differs by 2.2e-16
   angle 0.1: factors [ 0.5182  0.4597 -0.4697]  success 0.2335  1 - F 2.79e-03   lab differs by 1.7e-16
   angle 0.2: factors [ 0.5312  0.4148 -0.4348]  success 0.2144  1 - F 1.20e-02   lab differs by 2.2e-16
4. Mach-Zehnder visibility
   R1 0.5 R2 0.5: visibility 1.000000   lab differs by 0.0e+00
   R1 0.45 R2 0.55: visibility 0.980198   lab differs by 0.0e+00
   R1 0.4 R2 0.5: visibility 0.979796   lab differs by 0.0e+00
   R1 0.4 R2 0.6: visibility 0.923077   lab differs by 0.0e+00
   R1 0.3 R2 0.5: visibility 0.916515   lab differs by 0.0e+00
   R1 0.2 R2 0.5: visibility 0.800000   lab differs by 1.1e-16
   R1 0.1 R2 0.5: visibility 0.600000   lab differs by 0.0e+00
5. Loss table checked against (1 - l)^(n d) for all 18 entries
Largest difference between the lab and this check: 3.3e-16`;

export const guides: PhotonicGuide[] = [
  {
    slug: "what-a-photonic-qubit-is",
    title: "What a photonic qubit is",
    summary: "A single particle of light carrying a qubit in its path, polarisation or timing, and why light is both the best carrier and the hardest thing to make interact.",
    minutes: 9,
    sections: [
      {
        h: "Light as the qubit",
        p: [
          "A photonic qubit is encoded in a single photon. There are several ways to do it. In the dual-rail encoding used in this lab the photon can be in one of two paths, and path 0 is the state |0⟩ while path 1 is |1⟩. In a polarisation encoding the two states are two polarisations of light, and in a time-bin encoding they are two arrival times. These are all two-level descriptions of a photon. The review by Kok and coauthors, listed in the sources, formalises the equivalence between polarisation and dual-rail encodings, and a polarising beam splitter turns one into the other. Which encoding a group uses depends on its hardware, and this page does not rank them.",
          "Photons have two properties that make them attractive. They barely interact with their environment, so a photon in a fibre or waveguide holds its quantum state for as long as it survives, and they travel at the speed of light, which is why they are the carrier of quantum communication. The same property creates the central difficulty: photons barely interact with each other either. A two-qubit gate needs an interaction, and photons will not supply one without help.",
        ],
      },
      {
        h: "Single-qubit operations are easy",
        p: [
          "An arbitrary single-qubit operation on a dual-rail photon is built from beam splitters, which mix the two paths, and phase shifters, which delay one path relative to the other. A beam splitter with a chosen reflectivity rotates the qubit by an angle set by that reflectivity. These are passive linear elements: they do not need power at the photon level and they add very little noise except loss. The next guide examines one such device, the Mach–Zehnder interferometer, and shows how imperfect splitting shows up in numbers.",
        ],
      },
      {
        h: "Two-qubit gates are hard, and a way around that",
        p: [
          "Two photons will pass through each other in a linear optical circuit without any effect on each other except interference, because the interference of identical photons depends on how they bunch. The 2001 scheme of Knill, Laflamme and Milburn showed that interference, extra photons, and measurements that tell you whether an operation worked can together make a universal quantum computer with linear optics alone, at a high cost in resources. This lab simulates its key components: the nonlinear-sign gate and a simpler post-selected controlled-Z gate.",
          "Another way is to give up the idea of building computations from gates. In the one-way model of Raussendorf and Briegel, a large entangled cluster state is made first and the computation is done only by measuring single qubits. Browne and Rudolph showed how to grow such clusters from photons with measurements they called fusion, and Bartolucci and coauthors built a whole architecture on that idea. These approaches are the basis of several current photonic efforts, and the fusion guide describes them in outline.",
        ],
      },
      {
        h: "What you need to make a photonic computer",
        list: [
          "Sources: devices that emit single photons on demand, or probabilistic sources, such as the spontaneous parametric down-conversion process, that emit them at random. The quality of the photons, in particular how identical they are, matters enormously.",
          "Circuits: networks of beam splitters and phase shifters, built as bulk optics or as waveguides on a chip.",
          "Detectors: devices that count photons, whose output heralds that a gate has worked. The KLM paper states that its scheme needs highly efficient photodetectors, and its nonlinear-sign gate needs detectors that tell one photon from two.",
          "Low loss: every component must lose few photons.",
        ],
        callout: "The lab models the circuit part. It assumes ideal sources and detectors and puts imperfect photons and loss in separate controls, so that you can see what each costs.",
      },
      {
        h: "Photonic devices in this site's hardware pages",
        p: [
          "This site has hardware pages for photonic machines, for example the Xanadu Borealis and an NTT photonic device. They are of a different kind from the gate-based circuits this lab models. The 2020 experiment of Zhong and coauthors sent 50 squeezed states into a 100-mode interferometer and saw up to 76 photon clicks, and the 2022 Borealis experiment of Madsen and coauthors used 216 squeezed modes, with events of up to 219 photons. Both were Gaussian boson sampling, where the output of a large linear-optical network is sampled. The Boson Sampling Lab on this site covers that. The distinction matters because a boson-sampling machine is not a universal quantum computer.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Thinking that because photons are good carriers they are easy to compute with. Their weak interaction is the reason it is hard.",
          "Confusing a photonic sampling machine with a gate-based photonic computer.",
          "Treating loss as a small correction. For many photons it is the dominant problem, as the loss tab shows.",
          "Assuming that photons from different sources are identical.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Interferometer qubit tab", href: "/photonic-lab" },
      { label: "Dictionary: photonic qubit", href: "/dictionary/photonic-qubit" },
      { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    ],
    faq: [
      { q: "What is a dual-rail qubit?", a: "A single photon in one of two paths, with the two paths as the states 0 and 1." },
      { q: "Why do photons not interact?", a: "In vacuum and in most linear materials, light beams pass through each other without effect, apart from interference of overlapping fields." },
      { q: "Can light do universal quantum computing with linear optics?", a: "Yes in principle, the KLM scheme shows, using extra photons, detectors and feedback, at a high resource cost." },
      { q: "What is a heralded event?", a: "A detector click pattern that announces that an operation has worked, without destroying the output." },
      { q: "Is a boson sampler a quantum computer?", a: "It is a quantum machine that does one task. It is not universal." },
    ],
    related: ["beam-splitters-and-the-mach-zehnder-qubit", "photon-interference-and-the-controlled-z-gate", "the-nonlinear-sign-gate-and-klm"],
  },
  {
    slug: "beam-splitters-and-the-mach-zehnder-qubit",
    title: "Beam splitters and the Mach–Zehnder qubit",
    summary: "How two beam splitters and a phase shifter rotate a dual-rail qubit, and what an imperfect splitting ratio costs, with numbers.",
    minutes: 9,
    sections: [
      {
        h: "The beam splitter as a rotation",
        p: [
          "A beam splitter has two input paths and two output paths. A photon entering one input leaves by one output or the other, with probabilities set by the splitter's reflectivity R and transmissivity 1 − R. In the amplitude picture it acts on the two path states with a real rotation: the amplitude to be transmitted is √(1 − R) and to be reflected is √R, with a relative minus sign for the other input, as the lab defines it. A 50:50 splitter has R = 1/2 and puts a photon into an equal superposition of the two paths, which is the Hadamard-like operation of the dual-rail qubit.",
        ],
        formula: [
          "B(R) = [[√(1 − R), √R], [−√R, √(1 − R)]]",
          "Mach–Zehnder: B(R₂) · diag(e^{iφ}, 1) · B(R₁)",
        ],
      },
      {
        h: "The Mach–Zehnder interferometer",
        p: [
          "Put a phase shifter between two beam splitters and you have a Mach–Zehnder interferometer. With two perfect 50:50 splitters and a photon entering path 0, the probability of leaving by path 1 is (1 + cos φ)/2 in the lab's convention, so the phase φ switches the photon smoothly from one path to the other. At φ = 0 the photon leaves by one path with certainty and at φ = π by the other. In the lab's convention, the photon entering path 0 leaves by path 1 with probability 1 at φ = 0 and 0 at φ = π, which the lab confirms. This single device is a programmable single-qubit gate: the phase sets one rotation angle and the splitters fix the axes.",
        ],
      },
      {
        h: "What an imperfect splitter costs",
        p: [
          "If the reflectivities are not exactly 1/2 the photon cannot be fully switched off at either output. The fringe visibility, the ratio of the swing to the sum of the maximum and minimum output, is 2√(R₁(1 − R₁)R₂(1 − R₂)) / (R₁(1 − R₂) + R₂(1 − R₁)), which I compared with the lab's numerical value for each row of the table. A splitter of 0.45 followed by 0.55 gives a visibility of 0.980, so 2 percent of the fringe is lost. A single splitter at 0.4 with the other at 0.5 gives 0.980. At 0.3 and 0.5 it is 0.917, at 0.2 it is 0.800 and at 0.1 it is 0.600.",
          "For a single splitter off from 1/2 by a deviation x, the lost contrast is about twice x squared: 0.020 for x = 0.1 and 0.084 for x = 0.2. This is this page's reading of the table and not a derivation. It shows that the loss of contrast is quadratic in the error, so a small error in the splitter is cheap and a large one is not.",
        ],
        table: "mzi",
      },
      {
        h: "Loss is separate from visibility",
        p: [
          "Every component can also lose the photon. In the lab, the survival through three components at 1 percent loss each is 0.99³ = 0.970. This is a different kind of error from imperfect splitting: it reduces the rate at which photons arrive, and not the fringe contrast. In a heralded scheme, where you only keep events in which all photons were detected, loss costs time and not accuracy. In a scheme that has to keep every photon, it ends the computation, which is the subject of the loss guide.",
        ],
      },
      {
        h: "From one qubit to a mesh",
        p: [
          "A network of beam splitters and phase shifters can be programmed to any linear transformation of many modes. Clements and coauthors, in the paper listed in the sources, describe the standard triangular design of Reck and coauthors and a newer arrangement of their own. Both use the minimum of N(N − 1)/2 beam splitters for N modes. The triangle's longest path crosses 2N − 3 of them and the newer design's crosses N, which halves the footprint and, they report, makes the mesh more tolerant of loss, because the paths pass through similar numbers of components. Each element adds its own imperfection, and they accumulate across the mesh. The Boson Sampling Lab uses Haar-random unitaries of this kind and shows how the output statistics depend on them.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating a beam splitter as a coin flip. It has amplitudes, and amplitudes interfere.",
          "Quoting visibility without saying which splitters.",
          "Confusing loss with imperfect contrast.",
          "Assuming the phase is stable. Real interferometers drift and need active control, which the lab does not model.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Interferometer qubit tab", href: "/photonic-lab" },
      { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
      { label: "Guide: Photon interference and the controlled-Z gate", href: "/photonic-lab#photon-interference-and-the-controlled-z-gate" },
    ],
    faq: [
      { q: "What is fringe visibility?", a: "How completely the output can be switched off, measured as the swing of the output probability divided by the sum of its maximum and minimum." },
      { q: "Why does a 0.45 splitter cost 2 percent?", a: "The photon cannot be fully switched off at the output, so the contrast falls to 0.98 for the lab's two-splitter case." },
      { q: "What does the phase shifter do?", a: "It changes the relative phase of the two paths, which sets the rotation angle of the qubit." },
      { q: "Can any unitary be made this way?", a: "Yes. Clements and coauthors describe meshes of N(N − 1)/2 beam splitters that can be programmed to any linear transformation of N modes." },
      { q: "Is loss the same as imperfect splitting?", a: "No. Loss reduces the number of photons that arrive, and imperfect splitting reduces contrast." },
    ],
    related: ["what-a-photonic-qubit-is", "photon-interference-and-the-controlled-z-gate", "loss-heralding-and-resource-costs"],
  },
  {
    slug: "photon-interference-and-the-controlled-z-gate",
    title: "Photon interference and the controlled-Z gate",
    summary: "How two photons meeting on a beam splitter make an entangling gate that works one time in nine, with the amplitudes worked out and checked.",
    minutes: 10,
    sections: [
      {
        h: "Two photons on a beam splitter",
        p: [
          "When one photon enters each input of a beam splitter, there are two ways for them to come out in different outputs: both are transmitted, or both are reflected. Their amplitudes are t² and −r², where t is the amplitude to be transmitted and r to be reflected, and the minus sign comes from the splitter's unitarity. For identical photons the two ways cannot be told apart and their amplitudes add: t² − r². For a 50:50 splitter this is zero, and the photons never leave in different outputs: they bunch, both leaving through one output. This is the Hong–Ou–Mandel effect. The 1987 paper of Hong, Ou and Mandel used this fourth-order interference to measure the time between two photons from a down-conversion source, finding a spread of about 100 femtoseconds. It is the simplest case of the interference that photonic gates use.",
          "If the splitter is not 50:50, the coincidence amplitude is not zero. For transmissivity 1/3 it is 1/3 − 2/3 = −1/3. A photon that passes alone, without a partner, has amplitude t = 1/√3 for staying in its path. The difference between these cases is the source of the gate.",
        ],
        formula: ["coincidence amplitude for identical photons: t² − r²,   t² = 1/3,  r² = 2/3  →  −1/3"],
      },
      {
        h: "The gate",
        p: [
          "Take two dual-rail qubits with rails a₀, a₁ and b₀, b₁. Overlap the two |1⟩ rails a₁ and b₁ on a beam splitter with transmissivity 1/3. Dim the two |0⟩ rails, a₀ and b₀, by an amplitude 1/√3 so that a photon passing through them is as likely to arrive as one passing through the splitter. Keep only events in which one photon is found in each qubit's pair of rails. Now check the four input states. For |00⟩ both photons are in dimmed rails: amplitude (1/√3)² = 1/3. For |01⟩, one is dimmed and the other stays in its rail: (1/√3)(1/√3) = 1/3. For |10⟩ the same: 1/3. For |11⟩ the two photons meet on the splitter and the coincidence amplitude is −1/3. So all four amplitudes have the same size, 1/3, and the |11⟩ one has the opposite sign: this is a controlled-Z gate, and it succeeds with probability (1/3)² = 1/9 for a given computational input.",
          "I computed these amplitudes with permanents in the lab's engine and by a separate script that applies creation operators one at a time; both give 0.3333, 0.3333, 0.3333 and −0.3333, and a success probability of 0.1111 for the |+⟩|+⟩ input. The code in the last guide reproduces it. The gate is post-selected, meaning that you only know it worked by detecting the photons after the fact, and the photons are consumed by the detection. The same construction, with beam splitters of reflectivity one third and success one time in nine, is the coincidence-basis gate of Ralph, Langford, Bell and White, published in 2002. They point out that loss and detector inefficiency do no harm to its accuracy, because they only take events out of the coincidence basis. That makes this gate useful as a demonstration, and not as a building block inside a longer computation. The next guide describes how KLM fixes that.",
        ],
        table: "cz",
      },
      {
        h: "What the table shows",
        p: [
          "The first rows of the table vary the overlap v between the two photons: the fidelity of the output state falls from 1 for identical photons to 0.985 at v = 0.99, 0.929 at 0.95, 0.864 at 0.9, 0.5 at 0.5 and 0.25 at 0, where the photons are fully distinguishable and no entanglement is made. The success probability rises as photons become distinguishable, from 0.111 to 0.222, because distinguishable photons no longer interfere destructively on |11⟩. This is a striking fact: a gate with a higher success rate is a worse gate. The distinguishability guide derives the formula.",
          "The last rows vary the splitter transmissivity with the dimming kept at its ideal value. A splitter of 0.32 instead of 1/3 gives a fidelity of 0.998. At 0.30 it is 0.990, at 0.36 it is 0.993 and at 0.40 it is 0.956. The gate is therefore fairly tolerant of the splitter, and not at all tolerant of the photons being different. If the dimming is instead re-matched to each transmissivity, taken as the square root of it, the fidelities at 0.30 and 0.40 are slightly lower (0.983 and 0.942), so re-matching in that way does not help.",
        ],
      },
      {
        h: "Why 1/9 matters",
        p: [
          "A success probability of 1/9 means that on average nine attempts are needed, and each needs a new pair of photons. For a computation of many gates, the probability of every gate working in one pass falls as (1/9) to the number of gates. For ten gates that is 3 × 10⁻¹⁰ by this page's arithmetic. A post-selected gate therefore cannot scale, which is the reason for the KLM construction, with heralding and teleportation, and for the fusion-based approach.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the 1/9 as a loss rate. It is the probability that the photons end up in the right outputs, and it is a property of the interference.",
          "Thinking a higher success rate means a better gate. In this gate it means worse photons.",
          "Forgetting the dimmed rails. Without them the amplitudes do not match.",
          "Using the gate inside a larger circuit. It destroys the photons when it is checked.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two-photon gate tab", href: "/photonic-lab" },
      { label: "Guide: Distinguishability and imperfect photons", href: "/photonic-lab#distinguishability-and-imperfect-photons" },
      { label: "Research: KLM, 2001", href: "/research/knill-laflamme-milburn-linear-optics-2001" },
    ],
    faq: [
      { q: "What is the Hong–Ou–Mandel effect?", a: "Two identical photons entering a 50:50 beam splitter from opposite sides leave together by one output, because the coincidence amplitudes cancel." },
      { q: "Why does the gate work one time in nine?", a: "Each of the four basis outcomes has amplitude of magnitude 1/3, so the probability of the right photon pattern is 1/9." },
      { q: "Is the gate heralded?", a: "No. You learn it worked only by detecting the photons, which consumes them." },
      { q: "Why dim the 0 rails?", a: "So that all four outcomes have equal magnitude, which makes the gate a pure phase gate." },
      { q: "Is this the gate used in real devices?", a: "It is a demonstration gate. Scalable schemes need heralding and are described in the following guides." },
    ],
    related: ["beam-splitters-and-the-mach-zehnder-qubit", "distinguishability-and-imperfect-photons", "the-nonlinear-sign-gate-and-klm"],
  },
  {
    slug: "the-nonlinear-sign-gate-and-klm",
    title: "The nonlinear-sign gate and the KLM scheme",
    summary: "The heralded gate that flips the sign of the two-photon part of a mode, its success probability of one in four, and what component errors do to it.",
    minutes: 10,
    sections: [
      {
        h: "What the gate does",
        p: [
          "The nonlinear-sign gate acts on a single light mode that holds 0, 1 or 2 photons. It leaves the 0- and 1-photon parts alone and flips the sign of the 2-photon part: c₀|0⟩ + c₁|1⟩ + c₂|2⟩ becomes c₀|0⟩ + c₁|1⟩ − c₂|2⟩. This is a nonlinear operation, in the sense that the phase it applies is not proportional to the photon number, and it is exactly what linear optics alone cannot do. A cross-Kerr-like phase on two modes would give a controlled-Z directly, and the nonlinear sign is the linear-optics substitute for it.",
        ],
      },
      {
        h: "How it is built",
        p: [
          "The signal mode, an ancilla mode with exactly one photon in it, and an empty ancilla mode are mixed by a three-mode linear network. The matrix has entries involving √2: 1 − √2, 2^(−1/4), √(3/√2 − 2), 1/2, 1/2 − 1/√2 and √2 − 1/2, exactly as in Eq. (9) of the KLM preprint. The lab confirms that it is orthogonal to machine precision, so it is a valid lossless network. The gate is declared a success if, after the network, a detector finds exactly one photon in the first ancilla mode and none in the second. Because the total number of photons is conserved, this leaves the signal mode with the same number it had before.",
          "The amplitudes for that event are computed with permanents. For 0, 1 and 2 signal photons the lab finds 0.5, 0.5 and −0.5. So whatever the input, the heralded output is the same state with the 2-photon sign flipped, and the probability of the herald is the sum of the squares of the three amplitudes weighted by the input, which is 0.25 for any normalised input because the three factors have equal magnitude. That is the 1/4 success probability, and it is independent of the input state, which is what makes it useful: the gate can be applied to an unknown state.",
        ],
        formula: [
          "factors ⟨m,1,0|U|m,1,0⟩ = ½, ½, −½   for m = 0, 1, 2",
          "success probability = Σ |cₘ|²/4 = 1/4",
        ],
        table: "ns",
      },
      {
        h: "What component errors do",
        p: [
          "The lab perturbs the two ancilla modes by a rotation of angle d before the network, as a simple stand-in for component error. The table shows an input of equal weights on 0, 1 and 2 photons. At d = 0.02 the infidelity is 1.1 × 10⁻⁴, at 0.05 it is 6.8 × 10⁻⁴, at 0.1 it is 2.8 × 10⁻³ and at 0.2 it is 1.2 × 10⁻². The success probability falls from 0.25 to 0.247, 0.242, 0.234 and 0.214. So the error is roughly quadratic in the angle, about 0.28 times d² at d = 0.1.",
          "The main effect is that the three factors stop being equal: at d = 0.1 they are 0.518, 0.460 and −0.470. Then the heralded state is a distorted version of the intended one, and the success probability depends on the input. For the pure inputs |0⟩, |1⟩ and |2⟩ at d = 0.1 the success probabilities are 0.269, 0.211 and 0.221. Such a gate is no longer input-independent, which matters when it is part of a larger circuit, and any scheme that uses it must tolerate that.",
        ],
      },
      {
        h: "From the NS gate to a controlled-Z",
        p: [
          "Two NS gates, placed between beam splitters on two modes, make a controlled sign flip, the controlled-Z of a photonic qubit pair. The KLM preprint states that this direct construction has the desired effect with probability 1/16, the product of two quarters. This lab does not simulate that combination. A gate that works one time in sixteen would be hopeless in a long computation if failure destroyed the qubits. The preprint's answer is teleportation. It first builds a controlled sign that succeeds with probability 1/4, by applying the gate to an entangled resource prepared offline and then teleporting both qubits in with a partial Bell measurement that succeeds half the time. It then shows how to make the teleportation nearly deterministic by using more ancilla photons, and it notes that feedback from the detectors to the optics is required. I do not reproduce the preprint's resource counts.",
        ],
      },
      {
        h: "Why the scheme was important and why it is not what is built",
        p: [
          "The KLM scheme proved that linear optics, single photons and detectors are enough for universal quantum computing. Its own preprint says that scalable use needs highly efficient photodetectors, very low-loss short-term photon storage and long state preparation times. Browne and Rudolph later estimated that growing cluster states by fusion saves many orders of magnitude of resources over KLM, and the fusion guide describes that route. The scheme remains the cleanest statement of why the technique works, and the NS gate is the simplest part of it to study.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the NS gate as a controlled gate. It acts on one mode, and two are needed for a two-qubit gate.",
          "Assuming the 1/4 success holds with imperfect components. The lab shows how it varies with input.",
          "Forgetting that the gate needs photon-number-resolving detectors that tell 1 from 2.",
          "Quoting 1/16 for the gate without saying it is the product of two 1/4 values.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Nonlinear-sign gate tab", href: "/photonic-lab" },
      { label: "Research: Knill, Laflamme, Milburn, 2001", href: "/research/knill-laflamme-milburn-linear-optics-2001" },
      { label: "Guide: Loss, heralding and resource costs", href: "/photonic-lab#loss-heralding-and-resource-costs" },
    ],
    faq: [
      { q: "What does the NS gate do?", a: "It flips the sign of the 2-photon component of a mode and leaves the 0- and 1-photon parts unchanged." },
      { q: "Why is it called nonlinear?", a: "The phase it applies is not linear in the photon number, which ordinary linear optics cannot produce deterministically." },
      { q: "What is its success probability?", a: "One in four, for any input, in the ideal case." },
      { q: "How is the success detected?", a: "By finding one photon in the first ancilla mode and none in the second." },
      { q: "Does it work with imperfect detectors?", a: "The lab assumes perfect photon-number-resolving detectors. Real detector imperfections lower the fidelity." },
    ],
    related: ["photon-interference-and-the-controlled-z-gate", "loss-heralding-and-resource-costs", "fusion-and-measurement-based-photonic-computing"],
  },
  {
    slug: "distinguishability-and-imperfect-photons",
    title: "Distinguishability and imperfect photons",
    summary: "Why interference-based gates need identical photons, the formula for the controlled-Z fidelity as the overlap falls, and what it implies for sources.",
    minutes: 9,
    sections: [
      {
        h: "What identical means",
        p: [
          "Two photons are identical, for interference, when they have the same frequency, the same polarisation, the same spatial shape and the same arrival time, within the resolution of the measurement. If any of these differ, in principle the experimenter could tell which photon is which by measuring that property, and the interference between the two paths is weakened or lost. The measure used in this lab is v = |⟨ψ|φ⟩|², the squared overlap of the two photons' internal states ψ and φ: v = 1 for identical photons and v = 0 for photons that can be told apart with certainty. It is the fraction of the possible interference that survives, and it is the squared overlap, not the overlap itself, that the formulas below use. The check guide confirms this with a simulation in which each photon carries an explicit internal state.",
          "Real photon sources produce photons that are not perfectly identical, and photons from different sources, in particular, differ in timing and frequency unless special steps are taken. How well photons from a given source can be made identical is a topic of active work, and I do not quote figures for any source here.",
        ],
      },
      {
        h: "The formula for the gate",
        p: [
          "For the post-selected controlled-Z gate, the |11⟩ outcome can be reached in two ways, both photons transmitted and both reflected. With internal overlap v, the two ways differ in which photon sits in which output. This page derives the effect as follows. The coherent amplitude that interferes with the other three outcomes is t² − r²v, and the rest of the |11⟩ probability, r⁴(1 − v²), is incoherent and carries no phase relation. At the ideal settings, t² = 1/3 and r² = 2/3, so the coherent amplitude is (1 − 2v)/3, and the output for an input |+⟩|+⟩ is a state with components (1, 1, 1, 1 − 2v)/6 plus an incoherent part of weight (1 − v²)/9 on |11⟩.",
          "The fidelity with the ideal output (1, 1, 1, −1)/2 and the success probability follow directly, and they come out as F = (1 + v) / (2(2 − v)) and P = (2 − v)/9. The check guide verifies this with a separate calculation in which each photon has two internal modes and the beam splitter acts on the path while leaving the internal mode alone. After tracing out the internal modes, it agrees with the lab's engine to within 4 × 10⁻¹⁶ for all six overlaps in the table, for the off-ideal splitters, and for transmissivity 0.36 with dimming 0.58 at overlaps 1, 0.9 and 0.5.",
        ],
        formula: [
          "F = (1 + v) / (2 (2 − v)),    P = (2 − v) / 9    (ideal splitter and dimming)",
          "for v close to 1:   1 − F ≈ 1.5 (1 − v)",
        ],
      },
      {
        h: "What the numbers mean",
        p: [
          "Take the rows of the gate table in the previous guide. At v = 0.99 the fidelity is 0.985, so the infidelity is 1.5 percent for a 1 percent loss of overlap, consistent with the factor 1.5 in the formula. At v = 0.9 it is 0.864. At v = 0 the output is a mixture with a fidelity of 0.25, no better than an unentangled state could do with this target. To reach a gate infidelity of 10⁻³ the overlap would have to be above 0.9993. This is this page's arithmetic from the formula, for this one gate. Ralph and coauthors, for their version of the gate, estimate that for small mismatch the error is roughly equal to the percentage of mode mismatch. Their error measure and their definition of mismatch are not the same as this page's fidelity and squared overlap, so the two numbers should not be compared directly. Both say that the photons must be very nearly identical.",
          "The success probability goes the opposite way. A distinguishable pair is more likely to produce the right photon pattern, because it does not interfere destructively, and the probability rises from 1/9 at v = 1 to 2/9 at v = 0. A gate's success rate therefore cannot be used as a sign of quality, and a rate above 1/9 here is a symptom of imperfect photons.",
        ],
      },
      {
        h: "How to measure the overlap",
        p: [
          "The standard measurement is the Hong–Ou–Mandel dip. Send two photons into a 50:50 splitter and count coincidences, as a function of the relative delay. For identical photons the coincidence rate falls to zero at zero delay. The depth of the dip is the visibility, which for an ideal 50:50 splitter equals the squared overlap v of the lab: the coincidence probability is (1 − v)/2. The check guide's simulation gives coincidence probabilities of 0, 0.05, 0.25 and 0.5 for v = 1, 0.9, 0.5 and 0. A source that gives a visibility of 0.9 gives a gate with the fidelity above, if nothing else is wrong. The same quantity is why the Boson Sampling Lab lets you vary photon distinguishability.",
        ],
      },
      {
        h: "Other imperfections that look similar",
        list: [
          "Multi-photon emission: a source that sometimes emits two photons instead of one adds events with the wrong photon number. The lab does not model it.",
          "Spectral correlations: in probabilistic sources, the two photons of a pair can be entangled in frequency, which reduces the purity of each one.",
          "Time jitter and drift: photons from separate sources may arrive at slightly different times, which reduces the overlap.",
          "Polarisation and mode mismatch in the circuit, which reduce the overlap in the same way.",
        ],
        callout: "A photon source specification should state the indistinguishability of its photons, how it was measured, and over what timescale. A single-number purity without that context is not enough to predict a gate.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the overlap as a small correction. For this gate 1 percent of it costs 1.5 percent of fidelity.",
          "Assuming that the dip visibility in an experiment equals the overlap when the splitter is not 50:50.",
          "Reading a high success rate as good.",
          "Applying the formula to other gates. It was derived for this one.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two-photon gate tab, vary the overlap", href: "/photonic-lab" },
      { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
      { label: "Guide: Photon interference and the controlled-Z gate", href: "/photonic-lab#photon-interference-and-the-controlled-z-gate" },
    ],
    faq: [
      { q: "What is photon distinguishability?", a: "The extent to which two photons can be told apart by any property, which reduces how much they interfere." },
      { q: "How is it measured?", a: "By the depth of the Hong–Ou–Mandel dip in coincidences as a function of delay." },
      { q: "How sensitive is the gate?", a: "For small loss of overlap, the infidelity is about 1.5 times the loss in the lab's formula." },
      { q: "Why does success probability rise?", a: "Distinguishable photons do not cancel on the |11⟩ outcome, so more events pass the coincidence test, and they are the wrong ones." },
      { q: "Does the formula apply to every gate?", a: "No. It was derived and checked for this post-selected controlled-Z gate only." },
    ],
    related: ["photon-interference-and-the-controlled-z-gate", "the-nonlinear-sign-gate-and-klm", "loss-heralding-and-resource-costs"],
  },
  {
    slug: "loss-heralding-and-resource-costs",
    title: "Loss, heralding and resource costs",
    summary: "How photon loss and probabilistic gates compound with circuit size, with the survival arithmetic for different photon numbers and depths.",
    minutes: 9,
    sections: [
      {
        h: "Loss is the main enemy",
        p: [
          "A photon that is lost leaves no trace in the qubit, and in a dual-rail encoding it takes the information with it. Photons are lost at every component: scattering in waveguides, imperfect coupling between components, absorption, and inefficient sources and detectors. In a circuit with many photons and many components, the chance that every photon survives falls exponentially. If each photon passes through d components and each component loses a fraction l, the probability that all n photons survive is (1 − l) to the power n·d.",
        ],
        table: "loss",
      },
      {
        h: "Reading the table",
        p: [
          "With 0.1 percent loss per component, 10 photons each passing through 50 components all survive with probability 0.606, and 50 photons through 50 components with probability 0.082. At 1 percent, the same cases give 0.0066 and 1.2 × 10⁻¹¹. At 5 percent, 10 photons through 10 components all survive with probability 0.0059, and 50 photons through 50 components with probability 2 × 10⁻⁵⁶. Even a loss of 1 percent per component, which sounds small, makes a circuit of this size hopeless if it needs every photon. These numbers are this page's arithmetic for independent loss.",
          "The lesson is that photonic computing needs very low-loss components, or schemes that tolerate loss. I give no figures for achieved component loss because they vary widely by technology and change quickly. The hardware pages and the manufacturers' documents are the place to look.",
        ],
      },
      {
        h: "Heralding and repeat-until-success",
        p: [
          "A heralded gate announces whether it worked. The NS gate does this with its detector pattern. If the gate fails, the signal photon has been disturbed. The KLM scheme therefore applies its gates to entangled resources prepared offline and teleports the qubits through them, so that a failure costs a resource and not the qubit, and the attempt can be made again with a fresh one. The expected number of attempts is 1 over the success probability: 4 for an NS gate with a one-in-four chance, 9 for the post-selected controlled-Z, and 16 for a controlled-Z built from two NS gates. The lab's last tab shows this in its table.",
          "Repeating a gate costs photons and time, and each new photon is another chance for loss. So the resource count of a heralded scheme is the number of attempts times the photons per attempt times the loss cost of every one. This is why later schemes compete on overhead. Browne and Rudolph estimate that their fusion scheme saves many orders of magnitude over KLM and needs on average no more than 52 Bell pairs to build one of the small cluster pieces it uses. I do not quote KLM's own resource counts here.",
        ],
      },
      {
        h: "Without heralding, success multiplies",
        p: [
          "A scheme with no heralding and no repeat has to succeed every time. For a gate with success probability p in a circuit of G such gates, the chance of success is p^G. With p = 1/4 and G = 10 that is 9.5 × 10⁻⁷, and with p = 1/9 it is 2.9 × 10⁻¹⁰, by this page's arithmetic. That is the difference between a demonstration, which is run until it succeeds once, and a computation.",
        ],
        formula: ["P(all photons survive) = (1 − l)^(n d),    P(G gates all succeed) = p^G"],
      },
      {
        h: "What helps",
        list: [
          "Lower loss per component. The exponent makes this the most effective improvement.",
          "Fewer components per photon path: a shallower circuit.",
          "Error correction that deals with loss directly. A lost photon is usually noticed, because a detector that should click does not. Bartolucci and coauthors report a fusion-based scheme that tolerates a 10.4 percent chance of photon loss in each fusion, which they say corresponds to 2.7 percent for each photon.",
          "Multiplexing: running several probabilistic attempts in parallel and routing one that worked onward. It needs extra sources and fast switches, which add loss of their own.",
        ],
      },
      {
        h: "How to read a photonic claim",
        list: [
          "How many photons were detected, out of how many generated?",
          "What is the total transmission of the circuit, including sources and detectors?",
          "Is the quoted success rate for a single attempt or after multiplexing?",
          "Were results post-selected, and on what?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting loss per component as if it were the whole system's loss.",
          "Forgetting that survival is multiplicative over photons.",
          "Treating post-selection as free. It reduces the data rate and hides failures. Ralph and coauthors note that loss does not spoil their gate's accuracy only because a lost photon removes the event from the coincidence count.",
          "Comparing a heralded rate with an unheralded one.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Loss and resources tab", href: "/photonic-lab" },
      { label: "Hardware: Xanadu Borealis", href: "/hardware/xanadu-borealis" },
      { label: "Guide: The nonlinear-sign gate and KLM", href: "/photonic-lab#the-nonlinear-sign-gate-and-klm" },
    ],
    faq: [
      { q: "Why is loss so damaging?", a: "Survival of all photons falls exponentially with the number of photons and components." },
      { q: "What does heralding do?", a: "It announces whether a gate worked, so failed attempts can be discarded and repeated." },
      { q: "What is an erasure?", a: "An error whose location is known, such as a missing photon, which is easier to correct than one whose location is unknown." },
      { q: "How many tries does the 1/9 gate need?", a: "Nine on average." },
      { q: "Is multiplexing a fix?", a: "It helps the probabilistic steps, but it needs many sources and fast switching, which have their own loss." },
    ],
    related: ["the-nonlinear-sign-gate-and-klm", "fusion-and-measurement-based-photonic-computing", "reproduce-the-photonic-lab-in-python"],
  },
  {
    slug: "fusion-and-measurement-based-photonic-computing",
    title: "Fusion and measurement-based photonic computing",
    summary: "The alternative to gate-by-gate computation: build small entangled states of photons, join them by measurements, and compute by choosing what to measure.",
    minutes: 9,
    sections: [
      {
        h: "A different way to compute",
        p: [
          "In the gate model, qubits are stored and gates are applied one after another. In measurement-based computing, a large entangled state of many qubits, called a cluster state, is prepared first, and the computation is done by measuring the qubits one at a time, with the choice of each measurement depending on earlier results. The measurement outcomes are random, but the dependence on earlier outcomes corrects them. Raussendorf and Briegel showed that this model is universal: any quantum circuit can be run on a large enough cluster, so it can do whatever the gate model can. For photons it has a large attraction: photons are easy to measure, and are consumed anyway.",
        ],
      },
      {
        h: "Fusion gates",
        p: [
          "How does one build a large entangled state out of photons that do not interact? Browne and Rudolph's answer, in 2004, is the fusion gate. Two small entangled states are brought together, and one photon from each is mixed on a polarising beam splitter and measured. If exactly one photon is detected, the two states are joined into a larger one. Their Type-I fusion succeeds with probability one half. When it fails, it acts as a measurement of both photons in the computational basis, which cuts the bonds attached to them but leaves the rest of the cluster intact. Their Type-II fusion also succeeds half the time, and its failure acts as a different single-photon measurement. By encoding each qubit in several photons, a failed Type-II fusion can be tried again while photons remain, with an expected two attempts. This is related to the interference in the controlled-Z gate of the earlier guides: the measurement is of a pair of photons after interference on a beam splitter, with the outcome determined by that interference.",
          "I do not simulate fusion in this lab. The lab's two-photon gate shows the underlying idea: interference on a splitter followed by a coincidence detection. Fusion uses a variant of it in which the detection projects two photons onto an entangled state.",
        ],
      },
      {
        h: "Fusion-based quantum computation",
        p: [
          "The 2023 paper by Bartolucci and coauthors, whose authors are at PsiQuantum, describes fusion-based quantum computation. Fusions are entangling measurements made on the qubits of small resource states of constant size, and the paper's abstract says that probabilistic photonic gates and errors are dealt with directly by the error-correcting code. It reports a scheme that tolerates a 10.4 percent chance of photon loss in each fusion, about 2.7 percent per photon, and, in the absence of loss, a threshold of 43.2 percent against fusion failure. Those are thresholds of a model, below which errors can be corrected, not figures for any machine.",
        ],
        callout: "Fusion-based computing turns the problem of photon loss and probabilistic gates into a problem of error correction thresholds. How much loss a given architecture tolerates is a question for the paper and the engineers, and not for this lab.",
      },
      {
        h: "Where the lab's tabs fit",
        list: [
          "Interferometer tab: the beam splitters and phase shifters that route photons to the fusion measurements.",
          "Two-photon gate tab: the interference and detection that fusion uses, and the sensitivity to photon overlap.",
          "Loss tab: why the amount of loss each photon sees decides whether the scheme can work.",
          "Nonlinear-sign tab: the earlier KLM route, which Browne and Rudolph estimated their fusion approach beats by many orders of magnitude in resources.",
        ],
      },
      {
        h: "Sampling machines are different again",
        p: [
          "The photonic advantage experiments of 2020 and 2022 were Gaussian boson sampling, where squeezed light is sent through a large interferometer and the photon patterns at the output are sampled. Madsen and coauthors report 36 μs per sample on Borealis, against their estimate of more than 9,000 years for exact classical methods on a supercomputer. That is not a gate-based or measurement-based computation of a general problem. It is a sampling task for which classical simulation is believed to be hard at large size. The Boson Sampling Lab on this site works through the physics and the verification problem, and its guides discuss how claims about it were challenged by classical algorithms.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Conflating Gaussian boson sampling with a gate-based photonic computer.",
          "Treating a 50 percent fusion success as a gate error rate. It is a heralded success probability, and failures are handled by the architecture.",
          "Quoting a resource number for an architecture without saying which error model it assumes.",
          "Assuming that measurement-based computing needs no gates at all. It needs entangled resource states, which must be made by something.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two-photon gate tab", href: "/photonic-lab" },
      { label: "Research: Bartolucci et al., 2023", href: "/research/bartolucci-fusion-based-quantum-computation-2023" },
      { label: "Future: photonic quantum computing", href: "/future/photonic-quantum-computing-future" },
    ],
    faq: [
      { q: "What is a cluster state?", a: "A large entangled state used as the resource for measurement-based computing." },
      { q: "What is a fusion gate?", a: "A measurement on two photons, from different small states, that joins the states into one larger entangled state when it succeeds." },
      { q: "Is fusion deterministic?", a: "No. Browne and Rudolph's Type-I and Type-II fusions each succeed with probability one half, and a failure acts as a measurement that the architecture can handle." },
      { q: "Does the lab simulate fusion?", a: "No. It simulates the interference and detection that the idea builds on." },
      { q: "Is Gaussian boson sampling measurement-based computing?", a: "No. It is a sampling experiment, covered in the Boson Sampling Lab." },
    ],
    related: ["the-nonlinear-sign-gate-and-klm", "loss-heralding-and-resource-costs", "what-a-photonic-qubit-is"],
  },
  {
    slug: "reproduce-the-photonic-lab-in-python",
    title: "Reproduce the photonic lab in Python",
    summary: "A short script that applies creation operators one at a time to get the nonlinear-sign gate and the controlled-Z amplitudes without permanents, with its output.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script computes photon-number amplitudes through a linear-optical network in the most direct way: it starts with the vacuum and applies, for each input photon, the operator that turns a photon in input mode i into a sum over output modes weighted by the matrix elements. Each application raises the occupation of the chosen output mode and multiplies by the square root of the new occupation. After all input photons are applied the state is a sum over output patterns, and the amplitude of a pattern is read off, with a factor to normalise inputs with several photons in one mode.",
          "The lab uses a different method, the permanent of a submatrix, which is the standard closed form for these amplitudes. The two should agree, and they do, so the script is a check of the lab's engine. It then builds the nonlinear-sign network, checks its unitarity and the three factors, and builds the dimmed beam-splitter network of the controlled-Z gate and prints its four coincidence amplitudes. I ran it on 15 December 2026 with NumPy 2.5.3, and its output is printed under the code.",
        ],
        code: [{ title: "demo.py: the NS gate and the controlled-Z gate by creation operators", code: DEMO, note: "Output:\n" + DEMO_OUT }],
      },
      {
        h: "Reading the output",
        p: [
          "The unitarity error of the nonlinear-sign matrix is 2 × 10⁻¹⁶, so it is orthogonal to machine precision. The three factors are 0.5, 0.5 and −0.5, and the success probability is 0.25. For the controlled-Z network the four coincidence amplitudes are 0.333333, 0.333333, 0.333333 and −0.333333, and the success probability for the |+⟩|+⟩ input is 0.1111, which is 1/9. These match the lab's numbers.",
          "The check guide that follows has a larger version, which gives each photon two internal modes so that partial distinguishability can be represented. It compares the lab's controlled-Z gate at 17 settings, the nonlinear-sign gate at five error angles and the interferometer table, and the largest difference from the lab is 3.3 × 10⁻¹⁶.",
        ],
      },
      {
        h: "Extensions to try",
        list: [
          "Add the error angle: multiply the network by a rotation of the two ancilla modes and reproduce the infidelities 1.1 × 10⁻⁴, 6.8 × 10⁻⁴ and 2.8 × 10⁻³ at angles 0.02, 0.05 and 0.1.",
          "Change the beam-splitter transmissivity of the controlled-Z network to 0.36 with dimming 0.58 and see the success probability and fidelity of 0.1084 and 0.9927.",
          "Build the Hong–Ou–Mandel experiment: one photon in each input of a 50:50 splitter, and check that the coincidence amplitude is zero.",
          "Add loss by embedding the network in a larger unitary with extra environment modes, and see how the heralded amplitudes shrink.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting the square root of the occupation when raising a mode, which gives wrong amplitudes for two photons in one mode.",
          "Forgetting to divide by the square root of the factorial of the input occupations.",
          "Mixing up the matrix index convention: here U[j][i] takes input i to output j.",
          "Counting coincidence events without restricting to the patterns that correspond to the qubit basis.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Nonlinear-sign gate tab", href: "/photonic-lab" },
      { label: "Lab: compare with the Two-photon gate tab", href: "/photonic-lab" },
      { label: "Guide: The nonlinear-sign gate and KLM", href: "/photonic-lab#the-nonlinear-sign-gate-and-klm" },
    ],
    faq: [
      { q: "Do I need special packages?", a: "Only NumPy. The standard library supplies the factorial." },
      { q: "Why not use permanents?", a: "The script is a check, so it uses a different method from the lab. Permanents are faster for many photons." },
      { q: "Why does the output pattern use three numbers?", a: "They are the photon counts in the signal mode and the two ancilla modes." },
      { q: "Is this efficient for many photons?", a: "No. The number of terms grows quickly, which is related to why photon sampling is hard to simulate." },
      { q: "Does it include loss?", a: "No. Loss can be added with extra environment modes." },
    ],
    related: ["photon-interference-and-the-controlled-z-gate", "the-nonlinear-sign-gate-and-klm", "distinguishability-and-imperfect-photons"],
  },
  {
    slug: "check-the-photonic-lab",
    title: "Check the photonic lab yourself",
    summary: "Two scripts with their full output: one prints every table from the lab's engine and tests the claims in the guides, the other rebuilds the gates in a Fock-space simulation with explicit internal states and agrees to 3.3 × 10⁻¹⁶.",
    minutes: 10,
    sections: [
      {
        h: "What is being checked",
        p: [
          "The guides on this page rest on four calculations: the visibility of an interferometer, the factors of the nonlinear-sign gate, the controlled-Z gate with imperfect photons, and the arithmetic of loss. Each has a number in a table and a claim in the text. This guide gives two scripts, both run on 15 December 2026, that test them in different ways.",
          "The first script runs the lab's own engine, the file lib/quantum/photonic.ts, which draws the tabs and the tables. It prints every table and the extra numbers the guides quote, such as the success probabilities for pure inputs to a faulty nonlinear-sign gate and the fidelities when the dimming is re-matched to the splitter. Next to each visibility it prints the closed-form formula from the beam-splitter guide, and next to each controlled-Z row it prints the formulas F = (1 + v)/(2(2 − v)) and P = (2 − v)/9. The second script does not use the lab's code or its permanent formula. It builds the states photon by photon in Fock space, gives each photon an explicit internal state, and compares the result with every number the first script saved.",
        ],
      },
      {
        h: "Check one: the lab's engine",
        p: [
          "The script turns the TypeScript engine into plain JavaScript with the TypeScript compiler and imports it. Run it from the repository root with node check_lab.mjs. It writes the numbers it printed to lab.json for the second script.",
        ],
        code: [{ title: "check_lab.mjs: the lab's tables and the guides' numbers", code: CHECK_LAB, note: "Output, Node 22:\n" + CHECK_LAB_OUT }],
      },
      {
        h: "Check two: an independent Fock-space simulation",
        p: [
          "The second script represents every spatial mode as two internal modes, so a photon can carry an internal state such as a slightly different colour or arrival time. A photon is added by spreading it over the output modes with the network's matrix and multiplying by the square root of the new occupation, one photon at a time. This method is slower than a permanent but has no shortcut in it, which is the point of a check.",
          "For the controlled-Z gate the first photon has internal state ψ = (1, 0) and the second φ = (√v, √(1 − v)), so that |⟨ψ|φ⟩|² = v. After the network the script keeps only events with one photon in each qubit's pair of rails, groups the amplitudes by the internal labels, and adds up the resulting outer products. That is the qubit state with the internal degrees of freedom traced out, which is what a measurement of the qubits alone can see. Fidelity and success probability come from that state. The script also runs a Hong–Ou–Mandel experiment, the nonlinear-sign gate with the error rotation, the interferometer with a fine phase scan, and the loss formula.",
        ],
        code: [{ title: "check_python.py: Fock-space check with internal modes", code: CHECK_PY, note: "Output, NumPy 2.5.3, about 1.7 s:\n" + CHECK_PY_OUT }],
      },
      {
        h: "What the output shows",
        list: [
          "Interferometer: with two 50:50 splitters the photon leaves by path 1 with probability 1 at φ = 0 and 0 at φ = π. Every visibility in the table matches the closed-form formula, and the phase scan agrees to within 1.1 × 10⁻¹⁶. One splitter off by x loses about 2x² of contrast: 0.0050, 0.0202 and 0.0835 for x = 0.05, 0.1 and 0.2.",
          "Nonlinear-sign gate: the matrix is orthogonal to 2.2 × 10⁻¹⁶, the factors are ½, ½ and −½, and the success probability is 1/4 for each of |0⟩, |1⟩ and |2⟩. At an error angle of 0.1 the pure inputs succeed with probabilities 0.2685, 0.2113 and 0.2206, as the gate guide says.",
          "Controlled-Z gate: the four coincidence amplitudes are 1/3, 1/3, 1/3 and −1/3. The fidelity and success probability match the two formulas at all six overlaps, the slope of 1 − F at v = 1 is 1.500, and an overlap of 0.99933 gives an infidelity of 1.0 × 10⁻³.",
          "Imperfect photons: the Fock-space simulation, with v used as the squared overlap, agrees with the lab at 17 settings to within 4 × 10⁻¹⁶. That confirms both the lab's coherent and incoherent split and the meaning of v.",
          "Hong–Ou–Mandel: the coincidence probability on a 50:50 splitter is (1 − v)/2, so the dip visibility equals v.",
          "Loss: every entry of the loss table equals (1 − l)^(nd), and ten gates at 1/4 and 1/9 succeed together with probabilities 9.54 × 10⁻⁷ and 2.87 × 10⁻¹⁰.",
        ],
      },
      {
        h: "What the checks do not cover",
        p: [
          "Both scripts simulate the same idealised physics. Detectors are perfect and resolve photon number, sources emit exactly one photon, and the internal state of a photon is a single pure state rather than a mixture. Real photons from real sources depart from all three. The scripts also do not simulate the KLM teleportation steps, fusion or any error-correcting architecture, which the guides describe from the papers rather than from code.",
          "Agreement between two implementations shows that the arithmetic is right. It cannot show that the model is the right one for a given experiment. For that, the papers in the next guide and the experimental literature are the place to look.",
        ],
      },
      {
        h: "Common mistakes when checking",
        list: [
          "Setting the second photon's amplitude overlap to v instead of √v. The lab's v is the squared overlap, so the formulas would then disagree.",
          "Forgetting to trace out the internal modes before computing fidelity. The internal labels are not part of the qubit.",
          "Dropping the factor √(n!) when two photons sit in one mode. The nonlinear-sign gate's 2-photon factor depends on it.",
          "Mixing up the matrix convention. Here U[j][i] takes input mode i to output mode j in both scripts.",
        ],
      },
    ],
    tryIt: [
      { label: "Guide: Reproduce the photonic lab in Python", href: "/photonic-lab#reproduce-the-photonic-lab-in-python" },
      { label: "Guide: Distinguishability and imperfect photons", href: "/photonic-lab#distinguishability-and-imperfect-photons" },
      { label: "Open the two-photon gate tab", href: "/photonic-lab" },
    ],
    faq: [
      { q: "What do I need to run the checks?", a: "Node with the typescript package for the first script, and Python with NumPy for the second. Both run in a few seconds on a laptop." },
      { q: "How closely do the lab and the check agree?", a: "The largest difference over all compared numbers is 3.3 × 10⁻¹⁶, which is rounding error." },
      { q: "What is v in the lab?", a: "The squared overlap |⟨ψ|φ⟩|² of the two photons' internal states. The check confirms that this is the quantity the formulas need." },
      { q: "Was anything on the page wrong?", a: "No table value changed. Several claims that were written from memory now come from the opened sources, and the definition of v is stated precisely." },
      { q: "Can I try other settings?", a: "Yes. Add rows to the lists in check_lab.mjs, run it, and run check_python.py on the new lab.json." },
    ],
    related: ["reproduce-the-photonic-lab-in-python", "distinguishability-and-imperfect-photons", "what-the-papers-say-about-photonic-computing"],
  },
  {
    slug: "what-the-papers-say-about-photonic-computing",
    title: "What the papers say about photonic quantum computing",
    summary: "Ten papers from 1987 to 2023, each with what its own text or abstract says, and how the tabs in this lab sit beside them.",
    minutes: 10,
    sections: [
      {
        h: "How this guide was written",
        p: [
          "Every statement here comes from a paper I opened while revising this page in December 2026. For some I read the whole paper or the sections that matter here, and for others only the abstract or introduction. The sources list at the foot of the page says which for each. Where a paper gives a number, it is quoted as the paper gives it, and where this page draws a conclusion of its own, it says so.",
        ],
      },
      {
        h: "Two-photon interference: Hong, Ou and Mandel, 1987",
        p: [
          "The 1987 letter in Physical Review Letters describes a fourth-order interference technique for measuring the time interval between two photons made by parametric down-conversion. The width of the interval distribution, set largely by an interference filter, was about 100 femtoseconds, and the authors note that the method could in principle reach an accuracy better than 1 femtosecond. The dip in coincidences that this technique uses is the same interference that makes the lab's controlled-Z gate work, and the same measurement is used today to test whether photons are identical.",
        ],
      },
      {
        h: "Computing by measurement: Raussendorf and Briegel, 2000",
        p: [
          "Raussendorf and Briegel describe a model in which an entangled cluster state is prepared first and serves as a universal substrate, and information is written, processed and read out by measurements of single qubits. They show that any quantum circuit can be run on a large enough cluster, so the model is universal. Photonic schemes took up this model because measuring a photon is easy, while making two photons interact is hard.",
        ],
      },
      {
        h: "Linear optics is enough: Knill, Laflamme and Milburn, 2000",
        p: [
          "The KLM preprint studies what passive and active linear optics and photodetectors can compute. It argues that single-photon sources, linear optics and detectors suffice for reliable quantum algorithms, with feedback from the detectors to the optical elements, and that without feedback the computation is possible but non-deterministic. Its nonlinear-sign gate uses the 3 × 3 matrix in Eq. (9) and succeeds with probability 1/4, which the lab reproduces. A controlled sign built directly from two such gates works with probability 1/16, and one built with two teleportation steps and a partial Bell measurement works with probability 1/4. The preprint then shows how to make teleportation nearly deterministic with more ancilla photons. It notes that scalable use needs highly efficient photodetectors, very low-loss short-term storage of photons and long state preparation times.",
        ],
      },
      {
        h: "A gate you can build: Ralph, Langford, Bell and White, 2002",
        p: [
          "This paper describes a controlled-NOT gate for photonic qubits that uses only linear optics and works in the coincidence basis: the result is kept only when one photon is found in each qubit. Three of its beam splitters have reflectivity one third, and coincidences occur one ninth of the time on average, the same 1/9 as the lab's controlled-Z. The authors estimate errors of about 0.7 percent for splitter ratios near the optimum, say that for small mode mismatch the error is roughly equal to the percentage mismatch, and stress that the photons must reach the central beam splitter at the same time, to a fraction of their coherence length. They also note that loss and detector inefficiency can be ignored for the gate's accuracy, because they take events out of the coincidence basis.",
        ],
      },
      {
        h: "Growing clusters by fusion: Browne and Rudolph, 2004",
        p: [
          "Browne and Rudolph propose a linear-optics scheme without teleported gates, which needs stable interferometry only over the coherence length of the photons. Small clusters are joined by fusion. Type-I fusion mixes two modes on a polarising beam splitter and succeeds, with exactly one photon detected, half the time. When it fails it measures both qubits in the computational basis, cutting the bonds attached to them but leaving the rest of the cluster. Type-II fusion also succeeds half the time, and with qubits encoded redundantly in several photons a failure can be retried, with an expected two attempts. The authors estimate savings of many orders of magnitude over KLM and several orders over an earlier cluster-state scheme of Nielsen, and they need on average no more than 52 Bell pairs for one L-shaped cluster piece.",
        ],
      },
      {
        h: "The review: Kok and coauthors, 2007",
        p: [
          "The review in Reviews of Modern Physics covers linear optical quantum computing with photon counting. Its abstract describes the KLM protocol as showing that efficient, scalable quantum computing with single photons, linear optical elements and projective measurements is possible, and it reviews later improvements, including cluster-state methods, experimental two-qubit gates, and the errors that realistic components introduce. It is the place to start for anyone who wants the full picture rather than this lab's slice of it.",
        ],
      },
      {
        h: "Programmable meshes: Clements and coauthors, 2016",
        p: [
          "Clements and coauthors describe universal multiport interferometers, which can be programmed to perform any linear transformation of their channels. The standard design, due to Reck and coauthors, is a triangular mesh. Their own design uses the same minimal number of beam splitters, N(N − 1)/2, with an optical depth of N rather than 2N − 3, half the physical footprint, and better tolerance of loss, because light on every path crosses a similar number of components. The interferometer tab of this lab is the 2 × 2 building block of such a mesh.",
        ],
      },
      {
        h: "Sampling experiments: Zhong and coauthors, 2020, and Madsen and coauthors, 2022",
        p: [
          "Zhong and coauthors sent 50 single-mode squeezed states into a 100-mode interferometer with 100 high-efficiency single-photon detectors and observed up to 76 output photon clicks, with an output state space of dimension 10³⁰. Madsen and coauthors ran Gaussian boson sampling on 216 squeezed modes with the programmable Borealis processor, registered events of up to 219 photons with a mean of 125, and estimated that the best exact classical methods on supercomputers would need more than 9,000 years per sample, against 36 μs on their device. Neither is a gate-based or measurement-based computer, and the Boson Sampling Lab on this site covers what they show and how the claims were tested.",
        ],
      },
      {
        h: "Fusion-based quantum computation: Bartolucci and coauthors, 2023",
        p: [
          "Bartolucci and coauthors, at PsiQuantum, describe fusion-based quantum computation, in which entangling measurements called fusions act on the qubits of small resource states of constant size, and the error-correcting code deals directly with probabilistic photonic gates and with errors. Their model accounts for photon loss and non-deterministic fusion. They report a scheme that tolerates a 10.4 percent chance of photon loss in each fusion, corresponding to 2.7 percent per photon, and, in the absence of loss, a threshold of 43.2 percent against fusion failure. These are thresholds of a model under stated assumptions, not measured performance.",
        ],
      },
      {
        h: "How the lab sits beside these papers",
        list: [
          "Interferometer tab: the building block of the meshes in Clements and coauthors. The lab adds the cost of an imperfect splitter, which the paper treats as part of a larger error model.",
          "Two-photon gate tab: the 1/9 coincidence-basis gate of Ralph and coauthors, written as a controlled-Z, with the interference of Hong, Ou and Mandel at its centre.",
          "Nonlinear-sign tab: Eq. (9) of the KLM preprint, with its 1/4 success, plus a simple error model that is this lab's own.",
          "Loss tab: this page's own arithmetic. The thresholds in Bartolucci and coauthors are the answer architectures give to it.",
          "Not simulated: teleportation, fusion and error correction, which this page reports from the papers.",
        ],
        callout: "The papers give designs, models and thresholds. The lab shows the small pieces they are built from. Neither is a measurement of a working photonic computer.",
      },
    ],
    tryIt: [
      { label: "Guide: Fusion and measurement-based photonic computing", href: "/photonic-lab#fusion-and-measurement-based-photonic-computing" },
      { label: "Guide: The nonlinear-sign gate and the KLM scheme", href: "/photonic-lab#the-nonlinear-sign-gate-and-klm" },
      { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    ],
    faq: [
      { q: "Where does the nonlinear-sign matrix come from?", a: "Eq. (9) of the KLM preprint, which gives the gate a success probability of 1/4." },
      { q: "Who first described the 1/9 gate?", a: "This page cites Ralph, Langford, Bell and White (2002), whose coincidence-basis CNOT uses beam splitters of reflectivity one third and works one ninth of the time." },
      { q: "How often does fusion succeed?", a: "Browne and Rudolph's Type-I and Type-II fusions each succeed with probability one half." },
      { q: "How much loss can a fusion-based scheme tolerate?", a: "Bartolucci and coauthors report 10.4 percent per fusion, or 2.7 percent per photon, for one scheme in their model." },
      { q: "Were the sampling experiments universal computers?", a: "No. Both were Gaussian boson sampling, a specific sampling task." },
    ],
    related: ["fusion-and-measurement-based-photonic-computing", "the-nonlinear-sign-gate-and-klm", "check-the-photonic-lab"],
  },
];
