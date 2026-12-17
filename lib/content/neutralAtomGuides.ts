import type { Reference } from "@/lib/content/gatesGuide";

export const NEUTRAL_REVIEWED = "15 December 2026";

export type NSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "blockade" | "gate" | "tradeoff" | "array";
};

export type NeutralGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: NSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "D. Jaksch, J. I. Cirac, P. Zoller, S. L. Rolston, R. Côté and M. D. Lukin, “Fast quantum gates for neutral atoms,” Physical Review Letters 85, 2208 (2000), arXiv:quant-ph/0004038", url: "https://arxiv.org/abs/quant-ph/0004038", note: "Read the abstract. Proposes fast two-qubit gates for neutral atoms using the dipole-dipole interaction of atoms excited to Rydberg states, with an analysis of gate imperfections." },
  { label: "M. Saffman, T. G. Walker and K. Mølmer, “Quantum information with Rydberg atoms,” Reviews of Modern Physics 82, 2313 (2010), arXiv:0909.4777", url: "https://arxiv.org/abs/0909.4777", note: "Read the sections used here. Credits the idea of Rydberg gates for neutral atoms to the 2000 paper above, gives the van der Waals coefficient growing roughly as n¹¹, lifetimes above about 50 µs for n above 50 at room temperature, and the blockade-gate error of Eq. (26), with 7π/(4Ωτ) for spontaneous emission and Ω²/(8B²) for population left in the Rydberg level. Eqs. (27) and (28) give the optimum Rabi frequency and the minimum error 3(7π)^(2/3)/8 · (Bτ)^(−2/3). Works only with rubidium and caesium." },
  { label: "M. Saffman, “Quantum computing with atomic qubits and Rydberg interactions: progress and challenges,” Journal of Physics B 49, 202001 (2016), arXiv:1605.05207", url: "https://arxiv.org/abs/1605.05207", note: "Read the sections used here. Says most experimental work has used rubidium and caesium, lists laser amplitude, phase and frequency noise among the effects that impact gate fidelity, discusses blackbody effects and cooling to 4 K, describes readout that pushes out one hyperfine state before imaging, and discusses optimal-control pulse shapes." },
  { label: "M. Endres et al., “Atom-by-atom assembly of defect-free one-dimensional cold atom arrays,” Science (2016), arXiv:1607.03044", url: "https://arxiv.org/abs/1607.03044", note: "Read in full. 100 tweezers loaded with probability about 0.6, rearranged into defect-free arrays of more than 50 atoms in under 400 ms. Success probability 0.75 for 30 atoms and 0.53 for 50. Losses set mainly by a vacuum lifetime of 6 to 12 s." },
  { label: "D. Barredo, S. de Léséleuc, V. Lienhard, T. Lahaye and A. Browaeys, “An atom-by-atom assembler of defect-free arbitrary two-dimensional atomic arrays,” Science (2016), DOI 10.1126/science.aah3778, arXiv:1607.03042", url: "https://arxiv.org/abs/1607.03042", note: "Read the abstract. Fully loaded two-dimensional arrays of up to 50 traps, each with one atom, in arbitrary geometries." },
  { label: "D. Barredo et al., “Synthetic three-dimensional atomic structures assembled atom by atom,” Nature (2018), DOI 10.1038/s41586-018-0450-2, arXiv:1712.02727", url: "https://arxiv.org/abs/1712.02727", note: "Read the abstract. Three-dimensional structures of up to 72 atoms a few micrometres apart." },
  { label: "H. Levine et al., “Parallel implementation of high-fidelity multi-qubit gates with neutral atoms,” Physical Review Letters 123, 170503 (2019), arXiv:1908.06101", url: "https://arxiv.org/abs/1908.06101", note: "Read the abstract. A controlled-phase gate using only global coupling of two qubits to Rydberg states, run in parallel on several clusters. Bell-state fidelity at least 95.0(2)% and gate fidelity at least 97.4(3)%, averaged over five pairs." },
  { label: "S. Ebadi et al., “Quantum phases of matter on a 256-atom programmable quantum simulator,” Nature (2021), DOI 10.1038/s41586-021-03582-4, arXiv:2012.12281", url: "https://arxiv.org/abs/2012.12281", note: "Read the abstract. Two-dimensional arrays of 64 to 256 atoms used as an analog simulator, with antiferromagnetic order, an Ising transition in (2+1) dimensions and several new phases. Also listed in this site's research section." },
  { label: "Y. Wu, S. Kolkowitz, S. Puri and J. D. Thompson, “Erasure conversion for fault-tolerant quantum computing in alkaline earth Rydberg atom arrays,” Nature Communications (2022), DOI 10.1038/s41467-022-32094-6, arXiv:2201.03540", url: "https://arxiv.org/abs/2201.03540", note: "Read the abstract. A proposal with ytterbium-171 estimating that 98% of errors could be converted into erasures, raising a threshold from 0.937% to 4.15%." },
  { label: "S. J. Evered et al., “High-fidelity parallel entangling gates on a neutral-atom quantum computer,” Nature (2023), DOI 10.1038/s41586-023-06481-y, arXiv:2304.05420", url: "https://arxiv.org/abs/2304.05420", note: "Read the abstract. Two-qubit gates with 99.5% fidelity on up to 60 atoms in parallel, using single-pulse gates found by optimal control. Also listed in this site's research section." },
  { label: "D. Bluvstein et al., “Logical quantum processor based on reconfigurable atom arrays,” Nature (2024), DOI 10.1038/s41586-023-06927-3, arXiv:2312.03982", url: "https://arxiv.org/abs/2312.03982", note: "Read the abstract. Up to 280 physical qubits in a zoned architecture. A surface code improves from distance 3 to 7, and circuits run on up to 48 logical qubits with 228 logical two-qubit gates and 48 logical CCZ gates. Also listed in this site's research section." },
  { label: "N.-C. Chiu et al., “Continuous operation of a coherent 3,000-qubit system,” Nature 646, 1075 (2025), arXiv:2506.20660", url: "https://arxiv.org/abs/2506.20660", note: "Read the abstract. Reloads 300,000 atoms per second into tweezers, creates over 30,000 initialized qubits per second, and keeps an array of over 3,000 atoms for more than 2 hours." },
];

const DEMO = `import numpy as np
from scipy.linalg import expm
from scipy.stats import binom

tp = 2 * np.pi
# Two atoms, three levels each: 0, 1, r. Only 1 <-> r is driven. V acts on |rr>.
s1 = np.zeros((3, 3)); s1[1, 2] = s1[2, 1] = 1.0
nr = np.diag([0.0, 0.0, 1.0]); I3 = np.eye(3)

def cz(omega_mhz, v_mhz, tau_us):
    Om, V, g = tp * omega_mhz, tp * v_mhz, 1.0 / tau_us
    def H(ctl, tgt):
        h = V * np.kron(nr, nr) - 0.5j * g * (np.kron(nr, I3) + np.kron(I3, nr))
        if ctl: h = h + 0.5 * Om * np.kron(s1, I3)
        if tgt: h = h + 0.5 * Om * np.kron(I3, s1)
        return h
    U = np.eye(9, dtype=complex)
    for t, c, d in [(np.pi / Om, 1, 0), (2 * np.pi / Om, 0, 1), (np.pi / Om, 1, 0)]:
        U = expm(-1j * t * H(c, d)) @ U
    comp = [0, 1, 3, 4]                       # |00>, |01>, |10>, |11> in the 9-level basis
    m = np.array([U[i, i] * s for i, s in zip(comp, [1, -1, -1, -1])])
    fid = (np.sum(abs(m) ** 2) + abs(m.sum()) ** 2) / 20
    return 1 - fid, m

err, m = cz(2.0, 50.0, 100.0)
print("error", err)
print("diagonal", np.round(m, 4))
print("decay-only formula 7 pi / (4 Omega tau):", 7 * np.pi / (4 * tp * 2.0 * 100.0))
print("tweezers for 95%% of 100 atoms: %d" % next(M for M in range(100, 400) if binom.sf(99, M, 0.5) >= 0.95))`;

const DEMO_OUT = `error 0.004952062402537649
diagonal [1.    +0.j     0.9988-0.j     0.9963-0.j     0.9943+0.0625j]
decay-only formula 7 pi / (4 Omega tau): 0.0043749999999999995
tweezers for 95% of 100 atoms: 224`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
const src = fs.readFileSync("lib/quantum/rydberg.ts", "utf8");
const out = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.writeFileSync("_ryd.mjs", out);
const R = await import(process.cwd() + "/_ryd.mjs");
fs.unlinkSync("_ryd.mjs");
const f = (x, d = 4) => Number(x).toFixed(d), e = (x) => Number(x).toExponential(2);
const tsr = Array.from({ length: 1201 }, (_, i) => i * 0.01);
const lab = {};
console.log("Blockade table (V/Omega, max P(rr), first max of W, time):");
lab.block = [0, 1, 3, 10, 30].map((v) => { const a = R.blockadeEvolve(v, tsr); const w = a.w.slice(0, 500), mw = Math.max(...w); const r = { v, rr: Math.max(...a.rr), w: mw, t: tsr[w.indexOf(mw)] }; console.log(\`  \${v}  \${f(r.rr)}  \${f(r.w)}  \${r.t.toFixed(2)}\`); return r; });
console.log("Gate table, V/2pi = 50 MHz, tau = 100 us (Omega, time, total, decay only, blockade only):");
lab.gate = [0.5, 1, 2, 5, 10, 20].map((om) => { const r = { om, T: R.czGate({ omegaMHz: om, vMHz: 50, tauUs: 100 }).gateTimeUs, tot: 1 - R.czGate({ omegaMHz: om, vMHz: 50, tauUs: 100 }).fidelity, dec: 1 - R.czGate({ omegaMHz: om, vMHz: 1e5, tauUs: 100 }).fidelity, blk: 1 - R.czGate({ omegaMHz: om, vMHz: 50, tauUs: 1e9 }).fidelity, formula: R.decayErrorFormula(om, 100) }; console.log(\`  \${om}  \${r.T.toFixed(2)}  \${e(r.tot)}  \${e(r.dec)}  \${e(r.blk)}  formula \${e(r.formula)}\`); return r; });
console.log("Blockade error times (V/Omega)^2, no decay:");
lab.bscale = [5, 10, 20, 40, 80].map((k) => { const x = (1 - R.czGate({ omegaMHz: 1, vMHz: k, tauUs: 1e12 }).fidelity) * k * k; console.log(\`  V/Omega \${k}: \${f(x, 3)}\`); return x; });
console.log("Trade-off table, tau = 100 us (V, best Omega, V/Omega, time, error):");
lab.trade = [10, 20, 50, 100, 200, 300].map((v) => { let best = 1, bo = 0; for (let i = 0; i <= 200; i++) { const o = Math.pow(10, -0.5 + (i * 2) / 200); const er = 1 - R.czGate({ omegaMHz: o, vMHz: v, tauUs: 100 }).fidelity; if (er < best) { best = er; bo = o; } } console.log(\`  \${v}  \${bo.toFixed(2)}  \${(v / bo).toFixed(1)}  \${(2 / bo).toFixed(2)}  \${e(best)}\`); return { v, om: bo, err: best }; });
const g = R.czGate({ omegaMHz: 2, vMHz: 50, tauUs: 100 });
console.log("Diagonal at 2 MHz, 50 MHz, 100 us:", g.diag.map((z) => \`\${f(z.re)}\${z.im >= 0 ? "+" : ""}\${f(z.im)}i\`).join(", "));
const g25 = R.czGate({ omegaMHz: 2, vMHz: 50, tauUs: 1e12 });
console.log("Phase of |11> at V/Omega = 25, no decay (deg):", f(Math.atan2(g25.diag[3].im, g25.diag[3].re) * 180 / Math.PI, 2));
console.log("Decay check 1 MHz / 50 us: formula", f(R.decayErrorFormula(1, 50)), "sim", f(1 - R.czGate({ omegaMHz: 1, vMHz: 1e5, tauUs: 50 }).fidelity));
lab.sens = {};
for (const [lbl, p] of [["det 0.05", { omegaMHz: 2, vMHz: 50, tauUs: 100, detMHz: 0.05 }], ["det 0.1", { omegaMHz: 2, vMHz: 50, tauUs: 100, detMHz: 0.1 }], ["amp 2%", { omegaMHz: 2, vMHz: 50, tauUs: 100, ampErr: 0.02 }], ["amp 5%", { omegaMHz: 2, vMHz: 50, tauUs: 100, ampErr: 0.05 }], ["10/300 none", { omegaMHz: 10, vMHz: 300, tauUs: 100 }], ["10/300 det 0.1", { omegaMHz: 10, vMHz: 300, tauUs: 100, detMHz: 0.1 }], ["5 MHz", { omegaMHz: 5, vMHz: 50, tauUs: 100 }]]) { lab.sens[lbl] = 1 - R.czGate(p).fidelity; console.log(\`Sensitivity \${lbl}: \${e(lab.sens[lbl])}\`); }
console.log("Blockade radius C6 = 500 GHz um^6: 2 MHz", f(R.blockadeRadius(500, 2), 2), "um; 10 MHz", f(R.blockadeRadius(500, 10), 2), "um");
console.log("Pair shift at 3, 5, 8 um (MHz):", [3, 5, 8].map((a) => f(R.pairShiftMHz(500, a), 1)).join(", "));
console.log("Neighbours within 7.94 um: 5 um lattice", R.neighboursWithin(5, R.blockadeRadius(500, 2)), "; 2 um lattice", R.neighboursWithin(2, R.blockadeRadius(500, 2)));
lab.arr = [50, 100, 200].map((n) => { let m = n; while (R.loadTail(m, 0.5, n) < 0.95) m++; const r = { n, m95: m, exact: R.loadTail(n, 0.5, n), two: R.loadTail(2 * n, 0.5, n), s: [0.99, 0.995, 0.999].map((s) => R.allSurvive(n, s)) }; console.log(\`Array \${n}: \${m} tweezers (x\${(m / n).toFixed(2)}), P(N of N) \${e(r.exact)}, P(enough with 2N) \${f(r.two, 3)}, survive \${r.s.map((x) => f(x, 3)).join(" / ")}\`); return r; });
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `Blockade table (V/Omega, max P(rr), first max of W, time):
  0  1.0000  0.5000  1.57
  1  0.5634  0.5476  1.74
  3  0.0785  0.9522  2.30
  10  0.0057  0.9935  2.22
  30  0.0006  0.9993  2.22
Gate table, V/2pi = 50 MHz, tau = 100 us (Omega, time, total, decay only, blockade only):
  0.5  4.00  1.73e-2  1.73e-2  3.70e-5  formula 1.75e-2
  1  2.00  8.85e-3  8.70e-3  1.48e-4  formula 8.75e-3
  2  1.00  4.95e-3  4.36e-3  5.92e-4  formula 4.37e-3
  5  0.40  5.44e-3  1.75e-3  3.70e-3  formula 1.75e-3
  10  0.20  1.56e-2  8.74e-4  1.48e-2  formula 8.75e-4
  20  0.10  8.06e-2  4.37e-4  8.02e-2  formula 4.38e-4
Blockade error times (V/Omega)^2, no decay:
  V/Omega 5: 0.369
  V/Omega 10: 0.370
  V/Omega 20: 0.370
  V/Omega 40: 0.370
  V/Omega 80: 0.370
Trade-off table, tau = 100 us (V, best Omega, V/Omega, time, error):
  10  1.00  10.0  2.00  1.24e-2
  20  1.82  11.0  1.10  7.83e-3
  50  2.95  16.9  0.68  4.25e-3
  100  5.01  20.0  0.40  2.68e-3
  200  7.41  27.0  0.27  1.69e-3
  300  10.00  30.0  0.20  1.29e-3
Diagonal at 2 MHz, 50 MHz, 100 us: 1.0000+0.0000i, 0.9988+0.0000i, 0.9963+0.0000i, 0.9943+0.0625i
Phase of |11> at V/Omega = 25, no decay (deg): 3.60
Decay check 1 MHz / 50 us: formula 0.0175 sim 0.0173
Sensitivity det 0.05: 1.63e-2
Sensitivity det 0.1: 4.48e-2
Sensitivity amp 2%: 6.95e-3
Sensitivity amp 5%: 1.73e-2
Sensitivity 10/300 none: 1.29e-3
Sensitivity 10/300 det 0.1: 3.53e-3
Sensitivity 5 MHz: 5.44e-3
Blockade radius C6 = 500 GHz um^6: 2 MHz 7.94 um; 10 MHz 6.07 um
Pair shift at 3, 5, 8 um (MHz): 685.9, 32.0, 1.9
Neighbours within 7.94 um: 5 um lattice 8 ; 2 um lattice 44
Array 50: 117 tweezers (x2.34), P(N of N) 8.88e-16, P(enough with 2N) 0.540, survive 0.605 / 0.778 / 0.951
Array 100: 224 tweezers (x2.24), P(N of N) 7.89e-31, P(enough with 2N) 0.528, survive 0.366 / 0.606 / 0.905
Array 200: 434 tweezers (x2.17), P(N of N) 6.22e-61, P(enough with 2N) 0.520, survive 0.134 / 0.367 / 0.819`;

const CHECK_NUMPY = `import json, numpy as np
from scipy.linalg import expm
from scipy.stats import binom
from scipy.optimize import minimize_scalar

lab = json.load(open("lab.json"))
tp = 2 * np.pi
s1 = np.zeros((3, 3)); s1[1, 2] = s1[2, 1] = 1.0
nr = np.diag([0.0, 0.0, 1.0]); I3 = np.eye(3)

def cz(om, v, tau, amp=0.0, det=0.0):
    Om, V, g, D = tp * om * (1 + amp), tp * v, 1.0 / tau, tp * det
    base = V * np.kron(nr, nr) - (D + 0.5j * g) * (np.kron(nr, I3) + np.kron(I3, nr))
    U = np.eye(9, dtype=complex)
    for t, c, d in [(np.pi / (tp * om), 1, 0), (2 * np.pi / (tp * om), 0, 1), (np.pi / (tp * om), 1, 0)]:
        h = base + (0.5 * Om * np.kron(s1, I3) if c else 0) + (0.5 * Om * np.kron(I3, s1) if d else 0)
        U = expm(-1j * t * h) @ U
    m = np.array([U[i, i] * s for i, s in zip([0, 1, 3, 4], [1, -1, -1, -1])])
    return 1 - (np.sum(abs(m) ** 2) + abs(m.sum()) ** 2) / 20, m

# 1. gate table and sensitivities against the nine-level model
d = 0
for r in lab["gate"]:
    d = max(d, abs(cz(r["om"], 50, 100)[0] - r["tot"]), abs(cz(r["om"], 1e5, 100)[0] - r["dec"]), abs(cz(r["om"], 50, 1e9)[0] - r["blk"]))
sens = {"det 0.05": dict(det=0.05), "det 0.1": dict(det=0.1), "amp 2%": dict(amp=0.02), "amp 5%": dict(amp=0.05)}
for k, kw in sens.items():
    d = max(d, abs(cz(2, 50, 100, **kw)[0] - lab["sens"][k]))
d = max(d, abs(cz(10, 300, 100, det=0.1)[0] - lab["sens"]["10/300 det 0.1"]))
print("1. largest gap, lab vs nine-level model, over 23 gate errors: %.1e" % d)

# 2. blockade populations from a four-level two-atom model (gg, gr, rg, rr)
t = np.arange(1201) * 0.01
db = 0
for r in lab["block"]:
    H = np.zeros((4, 4)); H[0, 1] = H[0, 2] = H[1, 3] = H[2, 3] = 0.5
    H = H + H.T; H[3, 3] = r["v"]
    w, P = np.linalg.eigh(H)
    psi = P @ (np.exp(-1j * np.outer(w, t)) * P[0][:, None])
    rr = abs(psi[3]) ** 2; W = abs(psi[1]) ** 2 + abs(psi[2]) ** 2
    db = max(db, abs(rr.max() - r["rr"]), abs(W[:500].max() - r["w"]))
print("2. largest gap, blockade table vs four-level model: %.1e" % db)

# 3. split the blockade error at V/Omega = 10 into leakage and the rest
e, m = cz(1, 10, 1e12)
leak = (1 - abs(m[3]) ** 2) * 100
print("3. V/Omega = 10, no decay: error x (V/Omega)^2 = %.3f, of which leakage out of |11> x (V/Omega)^2 = %.3f; |11> phase %.2f deg" % (e * 100, leak, np.degrees(np.angle(m[3]))))

# 4. the review's two-term formula against the lab's trade-off table
tau = 100.0
print("4. V/2pi  lab best   lab error | two-term model c=0.37: best, error | review c=1/8: best, E_min")
for r in lab["trade"]:
    B = tp * r["v"]
    for c in (0.37, 1 / 8):
        f = lambda om: 7 * np.pi / (4 * tp * om * tau) + c * (om / r["v"]) ** 2
        res = minimize_scalar(f, bounds=(0.05, 100), method="bounded")
        if c == 0.37: a = (res.x, res.fun)
        else: b = ((7 * np.pi * B ** 2 / tau) ** (1 / 3) / tp, 3 * (7 * np.pi) ** (2 / 3) / 8 * (B * tau) ** (-2 / 3), res.fun)
    print("   %4d   %5.2f   %.2e   |   %5.2f  %.2e   |   %5.2f  %.2e (numeric min %.2e)" % (r["v"], r["om"], r["err"], a[0], a[1], b[0], b[1], b[2]))

# 5. binomial loading with SciPy
for r in lab["arr"]:
    n = r["n"]; m95 = next(M for M in range(n, 5 * n) if binom.sf(n - 1, M, 0.5) >= 0.95)
    print("5. N=%d: SciPy %d tweezers (lab %d), P(N of N) %.2e, P(enough of 2N) %.3f, 0.995^N %.3f" % (n, m95, r["m95"], binom.sf(n - 1, n, 0.5), binom.sf(n - 1, 2 * n, 0.5), 0.995 ** n))

# 6. Doppler arithmetic: 87Rb at 10 uK, effective wavelength 300 nm (assumed)
kB, amu = 1.380649e-23, 1.66053906660e-27
v = np.sqrt(kB * 10e-6 / (86.909 * amu))
print("6. thermal speed %.4f m/s, Doppler shift v/lambda %.3f MHz" % (v, v / 300e-9 / 1e6))`;

const CHECK_NUMPY_OUT = `1. largest gap, lab vs nine-level model, over 23 gate errors: 2.7e-10
2. largest gap, blockade table vs four-level model: 2.7e-14
3. V/Omega = 10, no decay: error x (V/Omega)^2 = 0.370, of which leakage out of |11> x (V/Omega)^2 = 0.024; |11> phase 8.93 deg
4. V/2pi  lab best   lab error | two-term model c=0.37: best, error | review c=1/8: best, E_min
     10    1.00   1.24e-02   |    1.06  1.24e-02   |    1.52  8.64e-03 (numeric min 8.64e-03)
     20    1.82   7.83e-03   |    1.68  7.82e-03   |    2.41  5.45e-03 (numeric min 5.45e-03)
     50    2.95   4.25e-03   |    3.09  4.24e-03   |    4.44  2.96e-03 (numeric min 2.96e-03)
    100    5.01   2.68e-03   |    4.91  2.67e-03   |    7.05  1.86e-03 (numeric min 1.86e-03)
    200    7.41   1.69e-03   |    7.79  1.68e-03   |   11.19  1.17e-03 (numeric min 1.17e-03)
    300   10.00   1.29e-03   |   10.21  1.29e-03   |   14.66  8.95e-04 (numeric min 8.95e-04)
5. N=50: SciPy 117 tweezers (lab 117), P(N of N) 8.88e-16, P(enough of 2N) 0.540, 0.995^N 0.778
5. N=100: SciPy 224 tweezers (lab 224), P(N of N) 7.89e-31, P(enough of 2N) 0.528, 0.995^N 0.606
5. N=200: SciPy 434 tweezers (lab 434), P(N of N) 6.22e-61, P(enough of 2N) 0.520, 0.995^N 0.367
6. thermal speed 0.0309 m/s, Doppler shift v/lambda 0.103 MHz`;

export const guides: NeutralGuide[] = [
  {
    slug: "what-a-neutral-atom-qubit-is",
    title: "What a neutral-atom qubit is",
    summary: "An uncharged atom held by a focused laser beam, with two long-lived ground-state levels as the qubit, in an array that can be rearranged.",
    minutes: 9,
    sections: [
      {
        h: "An atom held by light",
        p: [
          "A neutral-atom qubit is a single uncharged atom, held in place by a tightly focused laser beam called an optical tweezer. A beam tuned to a frequency slightly below an atomic transition attracts atoms to the point of highest intensity, so a focused spot a micrometre or so wide acts as a small trap. Many spots made from one laser, by an acousto-optic deflector or a spatial light modulator, make an array of traps, and each trap can hold one atom. Because the atom is neutral, nothing in the array repels its neighbours at the distances used for storage, and atoms can be placed a few micrometres apart.",
          "The 2010 review by Saffman, Walker and Mølmer works only with the heavy alkali atoms rubidium and caesium, and Saffman's 2016 review says that most experimental work has used them. Alkaline-earth atoms are a second family: the 2022 proposal of Wu, Kolkowitz, Puri and Thompson is built on ytterbium-171. Species are chosen for practical reasons: transitions at wavelengths where good lasers exist, and a ground-state structure that gives a long-lived qubit. I name them as examples, not as a ranking.",
        ],
      },
      {
        h: "The qubit levels",
        p: [
          "The qubit is usually two hyperfine sublevels of the ground state, separated by a microwave frequency of a few gigahertz or, for some species, a nuclear-spin state. The levels are long lived because they have no way to emit light and decay. A third level, a Rydberg state, is used only during entangling gates. In a Rydberg state the outer electron is far from the nucleus, the atom is huge compared with normal, and two such atoms interact strongly at distances of micrometres. That interaction is the source of two-qubit gates in this lab. The lab models the qubit as a ground state |1⟩ coupled by a laser to a Rydberg state, and a second ground state |0⟩ that the laser does not touch.",
        ],
      },
      {
        h: "The four steps of an experiment",
        list: [
          "Load: a cloud of cold atoms is made and some atoms fall into the tweezers. Loading is random. The Saffman–Walker–Mølmer review gives a single-atom probability of about 0.5 when pairs are removed by collisions, and Endres and coauthors report about 0.6 in their 2016 experiment.",
          "Image and rearrange: a camera sees which traps are filled. Moving tweezers then shift atoms into a regular, defect-free pattern. The arrays guide works through the arithmetic of why this is necessary.",
          "Compute: laser pulses act on the atoms. Single-qubit gates rotate the qubit, and entangling gates use the Rydberg state.",
          "Read out: the atoms are imaged again. A laser makes atoms in one qubit state scatter light and the camera records which traps are bright. Saffman's 2016 review describes one common method: light first pushes out atoms in one hyperfine state, so an empty trap in the image stands for that state, and loss and state are partly mixed together in the readout.",
        ],
      },
      {
        h: "Why people build them: scale and geometry",
        p: [
          "Two features set neutral atoms apart. The first is that a tweezer array can be made large: Bluvstein and coauthors used up to 280 physical qubits in 2024, and Chiu and coauthors kept more than 3,000 atoms in one array for over two hours in 2025. The number is limited by laser power and by the loading statistics rather than by the wiring of a chip. The second is that the array can be reconfigured. Atoms can be moved between traps during a computation, so a qubit can be brought next to any other, and the geometry of the interaction is a choice made in software. The costs are slow cycles, because loading, imaging and rearrangement take milliseconds or longer, and atom loss, since an atom that is lost cannot be put back by a gate.",
        ],
      },
      {
        h: "What this lab does and does not model",
        list: [
          "It models the interaction of two driven atoms with a Rydberg shift, the three-pulse controlled-phase gate with decay, and arithmetic about blockade radius and array loading.",
          "It does not model laser cooling, single-qubit gates, readout, atom motion, laser noise or the optics that makes the array.",
          "It does not model any named company's machine. Use the hardware pages for those.",
        ],
        callout: "A statement such as hundreds of qubits describes the number of traps. It does not say how many are used in a given computation, or how well.",
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that an atom in a tweezer is at rest. It moves in the trap, and the motion shifts the laser frequency it sees.",
          "Treating loading as reliable. It is random, which is why arrays are oversized.",
          "Confusing the number of traps with the number of working qubits.",
          "Comparing gate times without counting the long cycle needed for imaging and rearrangement.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Arrays and loading", href: "/neutral-atom-lab" },
      { label: "Dictionary: neutral-atom qubit", href: "/dictionary/neutral-atom-qubit" },
      { label: "Dictionary: optical tweezers", href: "/dictionary/optical-tweezers" },
    ],
    faq: [
      { q: "Why is a neutral atom held by light?", a: "A focused beam tuned below an atomic resonance attracts the atom to the beam's brightest point, so each focus acts as a small trap." },
      { q: "How many atoms can an array hold?", a: "Chiu and coauthors report more than 3,000 atoms held for over two hours, and Bluvstein and coauthors used up to 280 as qubits. The limit comes from laser power, loading statistics and loss." },
      { q: "What is a Rydberg state?", a: "A state with the outer electron in a very high orbit, which makes the atom huge and strongly interacting." },
      { q: "Do neutral atoms have fixed connections?", a: "No. The array can be rearranged, so the connections are chosen in software." },
      { q: "What is the main limit?", a: "Several together: gate errors, atom loss, and the long cycle time. The error-source guide gives the map." },
    ],
    related: ["rydberg-atoms-and-the-blockade", "arrays-loading-and-rearrangement", "error-sources-in-neutral-atom-systems"],
  },
  {
    slug: "rydberg-atoms-and-the-blockade",
    title: "Rydberg atoms and the blockade",
    summary: "Why two nearby Rydberg atoms cannot both be excited, the √2 enhancement that signals it, and how big the blockade radius is.",
    minutes: 10,
    sections: [
      {
        h: "A giant atom with a strong interaction",
        p: [
          "In a Rydberg state, the outer electron has a large principal quantum number n. The size of the atom grows as n², and the interaction between two such atoms at a distance R is, for the van der Waals case, V = C₆/R⁶ with a coefficient C₆ that grows very steeply with n, roughly as n¹¹ according to the Saffman–Walker–Mølmer review, which also gives the size of the orbit as growing as n². Atoms a few micrometres apart in ground states do not notice each other. In Rydberg states they interact with energies of order tens of megahertz or more. This is a very large range of strengths, and it can be switched on by exciting the atoms and off by returning them to the ground state.",
        ],
      },
      {
        h: "The blockade",
        p: [
          "Take two atoms, both driven on resonance by one laser, from the ground state g to the Rydberg state r with Rabi frequency Ω. If the atoms did not interact, each would oscillate on its own, and the state with both excited would be reached after a time π/Ω. If the doubly excited state has an extra energy V, the laser is no longer resonant with the step from one excited atom to two, because it costs V extra. When V is much larger than Ω, that step is blocked. The pair can reach only the shared state W = (gr + rg)/√2, in which one of the two is excited, but it is not known which.",
          "This changes the oscillation frequency. The coupling from gg to W is √2 times the single-atom coupling, because the state W has two ways to be reached, and so the pair oscillates at √2 Ω rather than Ω. The lab's first tab shows this: for V/Ω of 10 or 30, the shared state first reaches 0.9935 and 0.9993 at t = 2.22/Ω, which is π/(√2 Ω). The doubly excited state reaches at most 0.0057 and 0.0006. For comparison, V = 0 gives a state in which both atoms are excited with probability 1 at some time. A √2 enhancement is the experimental signature of the blockade, and it is also the basis of the fast collective gate and of making states such as W.",
        ],
        formula: [
          "H = (Ω/2) Σᵢ (|g⟩⟨r|ᵢ + h.c.) + V |rr⟩⟨rr|",
          "gg ↔ W coupling = √2 Ω / 2,   oscillation at √2 Ω for V ≫ Ω",
        ],
        table: "blockade",
      },
      {
        h: "How big is the blockade radius?",
        p: [
          "The blockade is effective when V exceeds Ω, so the radius is where C₆/R⁶ = ħΩ, that is R_b = (C₆/ħΩ)^(1/6). The sixth root makes it insensitive to the inputs: a factor of 5 in Ω changes R_b by 5^(1/6) = 1.31. As this page's arithmetic with an example C₆/h of 500 GHz·µm⁶, Ω/2π = 2 MHz gives R_b = 7.94 µm and Ω/2π = 10 MHz gives 6.07 µm. I stress that the C₆ value is an illustration and is not the coefficient for a specific state, which depends on the species, the level and the geometry. The blockade-radius calculator on this site lets you try other inputs.",
          "At a distance of 5 µm, with the same example C₆, the interaction is 32 MHz. At 3 µm it is 686 MHz and at 8 µm it is 1.9 MHz. The sixth power makes the interaction fall off quickly, and the 8 µm value of 1.9 MHz is just below a 2 MHz Rabi frequency, which is why 7.94 µm is the blockade radius for that Rabi frequency.",
        ],
      },
      {
        h: "What blockade is good for",
        list: [
          "Entangling gates: the three-pulse gate in the next guide uses blockade directly.",
          "Collective states: the shared state W is an entangled state made in one pulse, with its fast collective rate.",
          "Many-body physics: with many atoms, blockade means that only a limited number of atoms inside a radius can be excited. The analog-simulation guide takes this up.",
        ],
      },
      {
        h: "Limits of the picture",
        p: [
          "The two-atom picture above assumes that V is the same for the whole doubly excited state and that the atoms see identical laser fields. Real interactions depend on the angle between the atoms and the Rydberg state, since the interaction between states of nonzero angular momentum has directional structure. A finite blockade leaves a small chance of double excitation, and the next guides quantify it. In the lab the doubly excited probability falls roughly as 0.5 to 0.6 times (Ω/V)².",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing that blockade means no interaction. It means that the interaction is large enough to shift the doubly excited state out of resonance.",
          "Quoting a blockade radius without the Rabi frequency used. It depends on it, weakly.",
          "Using the same C₆ for different Rydberg states.",
          "Forgetting that the blockaded pair has a faster rate by √2, which changes the pulse area needed.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Blockade tab, vary V over Ω", href: "/neutral-atom-lab" },
      { label: "Calculator: Rydberg blockade radius", href: "/calculators/rydberg-blockade-radius-calculator" },
      { label: "Dictionary: Rydberg state", href: "/dictionary/rydberg-state" },
    ],
    faq: [
      { q: "Why does the pair oscillate at √2 times the single-atom rate?", a: "Because the shared state is reached from the ground state with a coupling √2 times larger, from two equivalent ways to excite one atom." },
      { q: "What is the blockade radius?", a: "The distance at which the interaction equals the Rabi coupling, so that two atoms closer than that cannot both be excited." },
      { q: "Does C6 depend on the state?", a: "Yes, strongly. The Saffman–Walker–Mølmer review gives a scaling of roughly the eleventh power of the principal quantum number." },
      { q: "Is the blockade perfect?", a: "No. The doubly excited probability is small and falls as the square of Ω over V in the lab." },
      { q: "Do all atoms in an array interact?", a: "Only those inside the blockade radius, plus weaker long-range tails." },
    ],
    related: ["what-a-neutral-atom-qubit-is", "the-pi-2pi-pi-controlled-phase-gate", "analog-and-digital-neutral-atom-machines"],
  },
  {
    slug: "the-pi-2pi-pi-controlled-phase-gate",
    title: "The π, 2π, π controlled-phase gate",
    summary: "How three laser pulses give a controlled-Z gate, where every sign comes from, and what the lab's error numbers mean.",
    minutes: 10,
    sections: [
      {
        h: "The protocol",
        p: [
          "The gate, analysed in Section III.B of the 2010 Saffman–Walker–Mølmer review, which credits the idea of Rydberg gates for neutral atoms to the 2000 paper of Jaksch and coauthors, uses two atoms, a control and a target, each with a qubit state |0⟩ that the laser leaves alone and a state |1⟩ that the laser couples to a Rydberg state r. It has three steps. A π pulse on the control takes |1⟩ to r. A 2π pulse on the target takes |1⟩ through r and back to |1⟩. A final π pulse on the control brings it back to |1⟩. Each pulse acts only on the atom it is aimed at, so the atoms must be addressed individually.",
        ],
      },
      {
        h: "Where the signs come from",
        p: [
          "A π pulse on a two-level atom takes |1⟩ to −i|r⟩, and a second π pulse takes −i|r⟩ to −|1⟩. A 2π pulse takes |1⟩ to −|1⟩. These are the standard facts about a resonant pulse: a 2π rotation of a spin-1/2 gives a minus sign. Now go through the four inputs.",
        ],
        list: [
          "|00⟩: neither atom has anything to drive. The state is unchanged: +1.",
          "|01⟩: the control is in |0⟩ and idle, and the target gets a 2π pulse: −1.",
          "|10⟩: the control makes two π pulses, one on each side of the target pulse, which together are a 2π rotation: −1. The target is in |0⟩ and idle.",
          "|11⟩: the control goes to r. The target pulse is blocked if V is large, so the target does nothing, and the control returns with −1. Overall: −1.",
        ],
        formula: ["U = diag(1, −1, −1, −1) = CZ · (Z ⊗ Z),   CZ = diag(1, 1, 1, −1)"],
      },
      {
        h: "Is that a controlled-Z?",
        p: [
          "The ideal CZ gate is diag(1, 1, 1, −1). The Rydberg gate is diag(1, −1, −1, −1). They differ by the product of a Z operation on each qubit, which gives diag(1, −1, −1, 1), because diag(1,1,1,−1) times diag(1,−1,−1,1) equals diag(1,−1,−1,−1). Single-qubit Z rotations are cheap, so the gate is a CZ for the purposes of computation. The key point is that the entangling content comes from only one input, |11⟩, acquiring a different relative phase from what the single-qubit rule would give. In the blocked case, the target's 2π pulse is missing, and the missing sign makes the two-qubit phase.",
        ],
      },
      {
        h: "Reading the gate table",
        p: [
          "The table shows the lab's simulation for V/2π = 50 MHz and a Rydberg lifetime of 100 µs, both example values. At Ω/2π = 2 MHz the gate takes 1.0 µs, since the three pulses total 4π/Ω, and the error is 4.95 × 10⁻³. Of that, 4.4 × 10⁻³ is decay and 5.9 × 10⁻⁴ is imperfect blockade. At 0.5 MHz the gate takes 4 µs and the error is 1.7 × 10⁻², almost all decay. At 10 MHz it takes 0.2 µs, decay is down to 8.7 × 10⁻⁴ and blockade has grown to 1.5 × 10⁻², so the total is 1.6 × 10⁻². The next guide explains the trade-off. These values are a model result, with no laser noise or atomic motion.",
        ],
        table: "gate",
      },
      {
        h: "What the imperfection looks like",
        p: [
          "In the lab's per-input table, the effect of a finite blockade is a phase error on |11⟩ rather than a loss. At V/Ω of 25 the phase of |11⟩ is off by 3.6 degrees (0.0625 radians for the imaginary part divided by about 0.994 real part). The error comes from the target atom being not perfectly blocked: it is slightly shifted in energy by the control's interaction, and the target pulse gives a small light shift. The decay error appears instead as lost probability for the inputs that spend time in the Rydberg state, mostly |10⟩ and |11⟩, where the control sits in r during the 2π target pulse.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Thinking the gate needs the target to reach the Rydberg state. In the blocked case the target stays put.",
          "Forgetting that |10⟩ gets a sign from the control's two pulses.",
          "Calling the diag(1,−1,−1,−1) form a CZ without the Z rotations.",
          "Using this protocol without individual addressing. The 2019 gate of Levine and coauthors uses only global coupling of both atoms to Rydberg states, and it is a different design.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Controlled-phase gate tab", href: "/neutral-atom-lab" },
      { label: "Research: Jaksch et al., 2000", href: "/research/jaksch-fast-gates-neutral-atoms-2000" },
      { label: "Guide: Blockade error and decay", href: "/neutral-atom-lab#blockade-error-and-the-decay-trade-off" },
    ],
    faq: [
      { q: "Why three pulses?", a: "The first and last move the control into and out of the Rydberg state, and the middle one is the target operation that the control either allows or blocks." },
      { q: "Where does the entangling phase come from?", a: "From the target's 2π pulse being blocked only when the control is in |1⟩." },
      { q: "Is this the only Rydberg gate?", a: "No. Levine and coauthors (2019) used a protocol with only global coupling, and Evered and coauthors (2023) used single-pulse gates found by optimal control. The lab models this one." },
      { q: "What if V is infinite?", a: "Then there is no blockade error, and the error is only decay in this model, which the lab computes by setting V very large." },
      { q: "How do I get CZ from the lab's gate?", a: "Apply a Z rotation of π to each qubit afterwards, which maps diag(1,−1,−1,−1) to diag(1,1,1,−1)." },
    ],
    related: ["rydberg-atoms-and-the-blockade", "blockade-error-and-the-decay-trade-off", "reproduce-the-neutral-atom-lab-in-python"],
  },
  {
    slug: "blockade-error-and-the-decay-trade-off",
    title: "Blockade error and the decay trade-off",
    summary: "Two competing errors, derived and measured in the lab: decay of the Rydberg state, which favours fast gates, and imperfect blockade, which favours slow ones.",
    minutes: 11,
    sections: [
      {
        h: "Error one: the Rydberg state decays",
        p: [
          "A Rydberg atom does not stay excited for ever. It decays to other states, and its lifetime τ depends on the level and the temperature. The Saffman–Walker–Mølmer review states that for n above 50 the s, p, d and f states live longer than about 50 µs at room temperature, and its lifetime figure for rubidium reads about 70 µs at n = 50 and about 340 µs at n = 100. The lab's 100 µs default sits in that range, and it is an example value. A decay moves the atom out of the qubit space, which spoils the gate. The probability of a decay is the decay rate 1/τ times the time spent in the Rydberg state, so the error depends on how long the atoms are excited, summed over the four inputs.",
          "This page's derivation goes as follows. Time in the Rydberg state, for each input: for |00⟩ none. For |01⟩, the target's 2π pulse has the target excited half the time on average, giving π/Ω. For |10⟩ the control spends the two π pulses at half on average, which is π/Ω in total, plus the whole 2π/Ω of the target pulse in r, giving 3π/Ω in all. For |11⟩ the control does the same, 3π/Ω, and the blocked target adds almost nothing. The sum over the four inputs is 7π/Ω. The average gate fidelity of a diagonal operation with small losses is 1 − (average time in r)/τ, which gives an error of 7π/(4Ωτ).",
        ],
        formula: ["error from decay ≈ 7π / (4 Ω τ)   (Ω in rad per unit time)"],
      },
      {
        h: "Checking the formula against the simulation",
        p: [
          "For Ω/2π = 1 MHz, τ = 50 µs and perfect blockade, the formula gives 0.0175 and the lab's simulation gives 0.0173. For Ω/2π = 2 MHz, τ = 100 µs, the formula gives 4.375 × 10⁻³ and the simulation gives 4.36 × 10⁻³. The formula is within about one percent. The Saffman–Walker–Mølmer review has the same leading term: its Eq. (26) for the averaged gate error starts with 7π/(4Ωτ), which the paper calls the spontaneous emission error. The decay error falls as 1/Ω, so a faster gate helps.",
        ],
      },
      {
        h: "Error two: the blockade is not perfect",
        p: [
          "If V is finite, then when the control is in the Rydberg state, the target's 2π pulse is slightly off resonance by V rather than blocked. Two effects follow. A small amplitude reaches the doubly excited state, and the target acquires a light shift that changes the phase of |11⟩. The lab computes this exactly, with decay switched off. Its scaling is remarkably clean: the error times (V/Ω)² is 0.369, 0.370, 0.370, 0.370 and 0.370 at V/Ω of 5, 10, 20, 40 and 80. So, within this model, the error from imperfect blockade is about 0.37 (Ω/V)². That value is an observation from the lab's numbers, not a derived constant, and it applies to this three-pulse sequence.",
          "The lab can also split that error. At V/Ω = 10 with decay off, the error times (V/Ω)² is 0.370, and only 0.024 of it is probability that leaves |11⟩. The rest is the phase error on |11⟩, 8.9 degrees at that ratio. The review's Eq. (26) has a blockade term Ω²/(8B²), where B is the blockade shift, and describes it as the probability of an atom populating the Rydberg level at the end of the gate. That is leakage, not phase, so the lab's 0.37 and the review's 1/8 count different things. The leakage coefficients still differ, 0.024 against 0.125, and I have not traced why, so treat the 0.37 as this lab's number only.",
          "The consequence is that the blockade error grows as the square of Ω, while the decay error falls as 1/Ω. A faster gate has less decay and more blockade error.",
        ],
      },
      {
        h: "The best Rabi frequency for a given interaction",
        p: [
          "The sum of the two terms has a minimum. Setting the derivative of 7π/(4Ωτ) + 0.37 Ω²/V² to zero gives an optimum Ω that grows as V^(2/3) τ^(−1/3), and the minimum error scales as V^(−2/3) τ^(−2/3), up to constants. The lab's search for τ = 100 µs agrees with this form. For V/2π = 10 MHz the best Ω/2π is 1.0 MHz, with an error of 1.24 × 10⁻² and a gate time of 2 µs. For 50 MHz it is 2.95 MHz and 4.25 × 10⁻³. For 300 MHz it is 10 MHz and 1.29 × 10⁻³ with a 0.2 µs gate. The ratio V/Ω at the optimum rises from 10 to 30 across this range. So a stronger interaction both lowers the minimum error and speeds up the gate.",
          "The review gives the same scaling for its own two-term formula. Minimising 7π/(4Ωτ) + Ω²/(8B²) gives Ω³ = 7πB²/τ, and its Eq. (28) gives a minimum error of 3(7π)^(2/3)/8 times (Bτ)^(−2/3). Putting the lab's coefficient 0.37 in place of 1/8 and minimising numerically gives 1.24 × 10⁻² at V/2π = 10 MHz and 1.29 × 10⁻³ at 300 MHz, within 1 percent of the lab's exact search in all six rows. The review's own coefficient gives 8.6 × 10⁻³ and 9.0 × 10⁻⁴, lower by a factor of 1.44, which is the cube root of 0.37 × 8, as the formula's dependence on the coefficient requires.",
        ],
        table: "tradeoff",
      },
      {
        h: "What this says about hardware",
        p: [
          "Within the model, getting an error near 10⁻³ needs both a strong interaction, of order hundreds of megahertz, which means atoms a few micrometres apart in a suitable Rydberg state, and a long Rydberg lifetime. Whether a given machine reaches that depends on its atoms, geometry and lasers, and the hardware pages and manufacturers' documents are the place to look. The page's model also excludes the larger practical errors: laser noise, atomic motion and the Doppler shift, as the error-source guide explains. Reported gate errors in the literature are therefore not directly comparable with the lab's lower bound.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Using the 0.37 (Ω/V)² result for other pulse sequences. It was measured on this one.",
          "Taking the optimum as a design rule. Real design adds laser power limits and noise.",
          "Quoting a lifetime without the temperature and the level. Both matter for the decay rate.",
          "Ignoring decay into other Rydberg states, which can still blockade or can cause errors in neighbouring atoms. The lab treats decay as simple loss.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Speed and decay tab", href: "/neutral-atom-lab" },
      { label: "Guide: The π, 2π, π gate", href: "/neutral-atom-lab#the-pi-2pi-pi-controlled-phase-gate" },
      { label: "Hardware: QuEra Aquila", href: "/hardware/quera-aquila" },
    ],
    faq: [
      { q: "Why does a faster gate have less decay error?", a: "Because the atoms spend less time in the Rydberg state, and the decay probability is the rate times that time." },
      { q: "Why does it have more blockade error?", a: "A stronger laser makes the Rabi frequency closer to V, so the blockade is less effective." },
      { q: "Is the optimum sharp?", a: "No. In the gate table at V/2π = 50 MHz the error is 4.95 × 10⁻³ at 2 MHz and 5.44 × 10⁻³ at 5 MHz, against a minimum of 4.25 × 10⁻³ near 3 MHz." },
      { q: "Can shaped pulses do better?", a: "Saffman's 2016 review discusses optimal-control pulse shapes, and Evered and coauthors (2023) used single-pulse gates found by optimal control to reach 99.5 percent two-qubit fidelity. The lab does not simulate them." },
      { q: "What is the 0.37?", a: "A fitted coefficient from the lab's numbers for this sequence, constant over the V/Ω range 5 to 80." },
    ],
    related: ["the-pi-2pi-pi-controlled-phase-gate", "error-sources-in-neutral-atom-systems", "reproduce-the-neutral-atom-lab-in-python"],
  },
  {
    slug: "arrays-loading-and-rearrangement",
    title: "Arrays, loading and rearrangement",
    summary: "Why atom arrays are loaded at random and rearranged, with the binomial arithmetic for how many tweezers are needed and how loss compounds.",
    minutes: 9,
    sections: [
      {
        h: "Random loading",
        p: [
          "When a cloud of cold atoms is exposed to a tweezer array, each tweezer captures an atom or not, at random. In the scheme described in the Saffman–Walker–Mølmer review, pairs of atoms in one tweezer are removed by collisional blockade or light-assisted collisions, so each tweezer ends up with zero or one atom, and the chance of one is about 0.5. Endres and coauthors report a loading probability of about 0.6 in their 2016 experiment. The lab takes this probability as a slider with 0.5 as the default. The loaded pattern is therefore random, with about half of the traps filled, and no one pattern is wanted: the computer needs a specific set of qubits in a specific arrangement.",
        ],
      },
      {
        h: "Oversizing: the binomial arithmetic",
        p: [
          "If you need N atoms and have M tweezers, each loaded with probability p independently, the number loaded is binomial. The chance of at least N is a binomial tail. With p = 0.5 and exactly N tweezers, that chance is practically zero for large N: 8.9 × 10⁻¹⁶ for N = 50. With twice as many tweezers it is only about 0.54 for 50 atoms, 0.53 for 100 and 0.52 for 200, because the mean is exactly N and half the time you fall just short. To be 95 percent sure of enough atoms, the lab finds 117 tweezers for 50 atoms, 224 for 100 and 434 for 200. I checked these against SciPy's binomial survival function. The overhead is a factor of 2.3, 2.2 and 2.2.",
        ],
        table: "array",
      },
      {
        h: "Rearrangement",
        p: [
          "After loading, a camera image shows which traps are filled. A second set of movable tweezers then picks up atoms from the surplus traps and places them in the empty traps of the target pattern. The 2016 work of Endres and coauthors did this for a line of atoms, assembling more than 50 atoms without defects in under 400 ms. They found a probability of a defect-free result of 0.75 for 30 atoms and 0.53 for 50, with losses set mainly by a vacuum lifetime of 6 to 12 seconds. Barredo and coauthors built two-dimensional arrays of up to 50 atoms the same year, and three-dimensional structures of up to 72 atoms in 2018. The process takes time and is itself imperfect, because every move can lose an atom. For a target of N atoms, a loss probability per atom per move accumulates, and the all-survive probability is s^N where s is the per-atom survival.",
        ],
      },
      {
        h: "Loss compounds",
        p: [
          "The last three columns of the table show how fast. With a per-atom survival of 0.99 per image, 100 atoms all survive with probability 0.366. At 0.995 it is 0.606 and at 0.999 it is 0.905. For 200 atoms the same values are 0.134, 0.367 and 0.819. A 1 percent loss rate per image is small for one atom and decisive for hundreds, which is why recent work refills arrays while they run. Chiu and coauthors (2025) reloaded 300,000 atoms per second into tweezers and kept an array of more than 3,000 atoms going for more than 2 hours. The lab's model assumes independent loss. Real losses can be correlated, for example when a power drop affects many traps at once.",
        ],
      },
      {
        h: "Geometry from the array",
        p: [
          "The array gives a geometry that other platforms cannot easily match. The lab's arithmetic example on a 5 µm square lattice with R_b of 7.94 µm gives eight neighbours inside the blockade radius: the four nearest at 5 µm and the four diagonal at 7.07 µm. At a spacing of 2 µm the same radius includes 44 neighbours. The lattice spacing can be chosen to set how many atoms interact, and atoms can be moved between operations, so a circuit does not need to be mapped onto a fixed wiring. That flexibility is the main advantage, and it comes with the time cost of moving.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming loading is deterministic. It is random, and arrays are oversized for that reason.",
          "Counting qubits as tweezers. Only the filled and rearranged ones are qubits.",
          "Quoting survival per atom without the number of atoms. The compounded value is what matters.",
          "Treating rearrangement as free. It takes time and loses atoms.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Arrays and loading tab", href: "/neutral-atom-lab" },
      { label: "Research: Endres et al., 2016", href: "/research/endres-atom-by-atom-assembly-2016" },
      { label: "Dictionary: optical tweezers", href: "/dictionary/optical-tweezers" },
    ],
    faq: [
      { q: "Why are only half the traps loaded?", a: "Pairs are removed by collisional blockade or light-assisted collisions, leaving zero or one atom per trap. The Saffman–Walker–Mølmer review gives about 0.5 for one atom, and Endres and coauthors report about 0.6." },
      { q: "How many extra tweezers are needed?", a: "At p = 0.5 and a 95 percent target, about 2.2 times the number of atoms, from the lab's calculation." },
      { q: "What does rearranging do?", a: "It moves atoms from surplus traps into empty traps of the desired pattern." },
      { q: "Why does loss matter so much?", a: "Survival compounds as a power of the atom number, so small per-atom losses become large for hundreds of atoms." },
      { q: "Can atoms be replaced during a computation?", a: "Chiu and coauthors (2025) reported continuous reloading, with over 30,000 initialized qubits per second and more than 3,000 atoms kept for over 2 hours. It is a research result, and this page says nothing about which commercial machines do it." },
    ],
    related: ["what-a-neutral-atom-qubit-is", "analog-and-digital-neutral-atom-machines", "error-sources-in-neutral-atom-systems"],
  },
  {
    slug: "analog-and-digital-neutral-atom-machines",
    title: "Analog and digital neutral-atom machines",
    summary: "Two ways to use a Rydberg array: let the interaction run as a simulator, or apply discrete gates, with what the lab does and does not tell you about each.",
    minutes: 9,
    sections: [
      {
        h: "Analog: the array as a simulator",
        p: [
          "If you illuminate all the atoms with one laser and let the Hamiltonian evolve, you are running an analog quantum simulation. The Hamiltonian is H = (Ω/2) Σᵢ σˣᵢ − Δ Σᵢ nᵢ + Σ_{i<j} V_ij nᵢ nⱼ, where nᵢ is 1 if atom i is in the Rydberg state, Δ is the laser detuning, and V_ij = C₆/r_ij⁶. This is the Rydberg-Ising model, and its ground states include ordered patterns in which Rydberg atoms alternate with ground-state atoms, since blockade forbids two neighbouring excitations. The 2021 experiment of Ebadi and coauthors used two-dimensional arrays of 64 to 256 atoms, observed such antiferromagnetic order and an Ising transition in (2+1) dimensions, and reported several new phases.",
          "The blockade of the lab's first tab is the two-atom version of the same physics: the shared state W and the √2 enhancement are the smallest example of a constrained many-body state. The lab does not simulate the many-atom Hamiltonian.",
        ],
        formula: ["H = (Ω/2) Σᵢ σˣᵢ − Δ Σᵢ nᵢ + Σ_{i<j} (C₆ / r_ij⁶) nᵢ nⱼ"],
      },
      {
        h: "Digital: gates and circuits",
        p: [
          "In the digital mode, the atoms store qubits in ground states, single-qubit gates rotate them with individually addressed beams or microwaves, and two-qubit gates use blockade. The lab's controlled-phase gate is an example. Circuits are built from these gates. Three papers in the sources belong to this mode. Levine and coauthors (2019) ran controlled-phase gates with only global coupling, in parallel on several clusters, with a gate fidelity of at least 97.4 percent. Evered and coauthors (2023) reached 99.5 percent two-qubit fidelity on up to 60 atoms in parallel. Bluvstein and coauthors (2024) used up to 280 physical qubits in a zoned architecture of reconfigurable arrays and ran circuits on up to 48 logical qubits. These are research results, each with its own conditions, and the papers say how they were measured.",
        ],
      },
      {
        h: "How the two modes differ",
        list: [
          "What you program: an analog run chooses atom positions and sweeps of Ω and Δ. A digital run chooses a sequence of gates.",
          "What it can compute: analog runs are good at the physics of the model they implement. Digital runs can in principle run any circuit.",
          "What it needs: analog runs tolerate some errors because the observable may be robust. Digital circuits with many gates need low errors on every gate, or error correction.",
          "How to check it: analog runs are checked against classical methods at sizes where they are possible. Digital runs are checked by benchmarking gates and by testing small circuits.",
        ],
        callout: "A claim about a large atom array should say which mode it is. A 256-atom analog simulation and a 256-atom digital computer are different things.",
      },
      {
        h: "Geometry numbers from the lab",
        p: [
          "For the lab's example C₆, a 5 µm spacing and Ω/2π = 2 MHz, the blockade radius is 7.94 µm, so each atom blockades its 8 nearest neighbours, and the neighbour interaction is 32 MHz, which is 16 times Ω. Decreasing the spacing to 3 µm raises the neighbour interaction to 686 MHz. In an analog run the ratio of V to Ω and Δ sets which phase the system is in, and in a digital run the same ratio sets the blockade error through the 0.37 (Ω/V)² result. These are this page's arithmetic from an example coefficient.",
        ],
      },
      {
        h: "What a user should ask",
        list: [
          "Is the claimed number of qubits a number of traps, of loaded atoms, or of atoms used in the result?",
          "Was the experiment analog or digital, and what was verified?",
          "For gates, which gate, how many pairs in parallel, and what error on which benchmark?",
          "How many atoms were lost during the run?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading an analog simulation result as a general-purpose computation.",
          "Assuming the blockade picture is accurate for atoms at very different distances.",
          "Comparing an analog fidelity with a gate fidelity.",
          "Forgetting that the interaction depends on the Rydberg state and geometry, and not only on the distance.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Blockade and Arrays tabs", href: "/neutral-atom-lab" },
      { label: "Research: Ebadi et al., 2021", href: "/research/ebadi-256-atom-quantum-simulator-2021" },
      { label: "Hardware: Pasqal Fresnel", href: "/hardware/pasqal-fresnel" },
    ],
    faq: [
      { q: "What is analog quantum simulation?", a: "Letting a controllable quantum system evolve under a Hamiltonian that mimics the one you want to study, without breaking it into gates." },
      { q: "What is the Rydberg-Ising model?", a: "A many-body model of two-level atoms with a strong shift for neighbouring excitations, which the lab's two-atom blockade is the smallest case of." },
      { q: "Can the same array do both?", a: "The physics is the same Rydberg blockade, and the papers in the sources use it both ways. Whether a particular machine offers both is on its hardware page." },
      { q: "Does the lab simulate many atoms?", a: "No. It treats two atoms exactly and does arithmetic for arrays." },
      { q: "Why is the distinction important?", a: "Because errors, verification and usefulness differ between the two modes." },
    ],
    related: ["rydberg-atoms-and-the-blockade", "arrays-loading-and-rearrangement", "error-sources-in-neutral-atom-systems"],
  },
  {
    slug: "error-sources-in-neutral-atom-systems",
    title: "Error sources in neutral-atom systems",
    summary: "Beyond decay and imperfect blockade: Doppler shifts, laser noise, atom loss and the rest, with the lab's sensitivity numbers for detuning and amplitude errors.",
    minutes: 9,
    sections: [
      {
        h: "What the lab includes",
        p: [
          "The lab's gate model includes decay of the Rydberg state, imperfect blockade, a fractional error in the Rabi frequency and a static detuning error. Everything else that makes real gates worse is outside it. This guide names the other sources from the general literature, with no numbers for any particular machine, and gives the lab's sensitivity to the two errors it does include. Device numbers are on the hardware pages and in the manufacturers' documents.",
        ],
      },
      {
        h: "Motion and the Doppler shift",
        p: [
          "An atom in a tweezer is cold but not still. A moving atom sees the laser frequency shifted by k·v, and for the two-photon excitation to a Rydberg state the effective wavevector is large. As this page's arithmetic with assumed numbers, a rubidium-87 atom at 10 µK has a thermal speed of 0.031 m/s, and with an effective wavelength of 300 nm the Doppler shift is 0.10 MHz. The shift is different from shot to shot, so it acts as random detuning noise. In the lab, a 0.1 MHz detuning error at Ω/2π = 2 MHz raises the gate error from 4.95 × 10⁻³ to 4.5 × 10⁻², and 0.05 MHz raises it to 1.6 × 10⁻². At Ω/2π = 10 MHz and V/2π = 300 MHz, 0.1 MHz raises the error from 1.3 × 10⁻³ to 3.5 × 10⁻³. So fast gates are less sensitive to Doppler shifts, which is another reason for a large Rabi frequency, and cooling further reduces the shift. The atom's motion also changes the distance to its partner and so the interaction V.",
        ],
        table: "gate",
      },
      {
        h: "Laser errors",
        list: [
          "Intensity noise and inhomogeneity: the Rabi frequency is not exactly the same on every atom or every shot. In the lab, a 2 percent amplitude error raises the Ω/2π = 2 MHz gate error from 4.95 × 10⁻³ to 6.95 × 10⁻³, and a 5 percent error raises it to 1.73 × 10⁻².",
          "Phase and frequency noise: laser phase noise decorrelates the drive and also acts as detuning noise. Saffman's 2016 review lists laser amplitude, phase and frequency noise among the effects that all impact gate fidelity.",
          "Intermediate-state scattering: when Rydberg states are excited in two steps through an intermediate level, scattering from that level is a source of loss. It is reduced by large detuning of the intermediate level, which requires more laser power.",
          "Power: reaching a large Rabi frequency for a short gate needs a lot of laser power at the atoms, which is limited.",
        ],
      },
      {
        h: "Environment and the atoms themselves",
        p: [
          "Blackbody radiation at room temperature drives transitions between nearby Rydberg levels and shortens the effective lifetime, and Saffman's 2016 review discusses cooling to 4 K as a way to improve fidelity for this reason. Stray electric fields shift Rydberg levels strongly, because Rydberg atoms are very polarisable: the 2010 review gives a Stark shift growing as n⁷E². Fluctuating fields give dephasing. Magnetic-field noise shifts the qubit levels. Ground-state qubits are relatively insensitive, which is the reason they are used, but not immune. Atom loss, covered in the arrays guide, is a different kind of error: it is an erasure, in the sense that the position of the missing atom is known after an image, and that fact is useful for error correction. Wu and coauthors (2022) estimate that with ytterbium-171, 98 percent of errors could be converted into erasures, raising a threshold from 0.937 percent to 4.15 percent.",
        ],
      },
      {
        h: "Crosstalk and addressing",
        p: [
          "Individually addressed gates need beams focused to a micrometre or less on atoms a few micrometres apart. Light leaking onto neighbours changes their phase. Global gates avoid addressing by acting on all atoms and relying on other means to choose which interact, and they bring their own limits. The lab's gate assumes perfect addressing.",
        ],
        callout: "The lab's gate error is a lower bound within its model. Real gates are also limited by the effects in this guide that the lab leaves out, which Saffman's 2016 review lists among those that impact gate fidelity, so do not read the lab's numbers as the performance of a machine.",
      },
      {
        h: "How to read a claim",
        list: [
          "Is the error for a single gate, a layer of parallel gates or a whole circuit?",
          "How was it measured, and does it include state preparation, readout and atom loss?",
          "What was the Rabi frequency and the interaction used?",
          "How many atoms and pairs were involved, and was the quoted value the best or the average?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming Rydberg lifetime is the only limit on gate error.",
          "Comparing errors from different gate protocols without comparing times.",
          "Ignoring the Doppler shift for slow gates.",
          "Treating loss as an ordinary error. It is detectable, which changes how it is corrected.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Controlled-phase gate, add a detuning error", href: "/neutral-atom-lab" },
      { label: "Hardware: QuEra Aquila", href: "/hardware/quera-aquila" },
      { label: "Research: Evered et al., 2023", href: "/research/evered-parallel-entangling-gates-atoms-2023" },
    ],
    faq: [
      { q: "Why do slow gates suffer from Doppler shifts?", a: "A fixed frequency shift acts for longer, so it accumulates more phase, and it is larger compared with a small Rabi frequency." },
      { q: "What is intermediate-state scattering?", a: "Loss from the middle level of a two-step excitation, which is reduced by detuning from that level." },
      { q: "Is atom loss a normal error?", a: "It can be detected by imaging, which makes it an erasure, and that matters for error correction." },
      { q: "How does temperature enter?", a: "Through the Doppler shift, the atom's position spread and blackbody effects on Rydberg lifetime." },
      { q: "Where are real numbers?", a: "On the hardware pages and in the manufacturers' documents, with their dates." },
    ],
    related: ["blockade-error-and-the-decay-trade-off", "arrays-loading-and-rearrangement", "reproduce-the-neutral-atom-lab-in-python"],
  },
  {
    slug: "reproduce-the-neutral-atom-lab-in-python",
    title: "Reproduce the neutral-atom lab in Python",
    summary: "A short NumPy and SciPy script that builds the full nine-level two-atom model, runs the three-pulse gate with decay, and checks the lab's numbers.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script builds two atoms with three levels each, 0, 1 and r, as a nine-dimensional Hilbert space using Kronecker products. The laser couples |1⟩ to |r⟩ on the control or the target atom, the doubly excited state |rr⟩ is shifted by V, and decay is an imaginary term on each Rydberg state. It applies the three pulses with SciPy's matrix exponential, reads the four diagonal entries that matter, and computes the average gate fidelity with the standard formula for a map with loss, (Σ|mᵢ|² + |Σmᵢ|²)/20. It then compares with the decay-only formula and uses SciPy's binomial survival function to repeat the tweezer arithmetic.",
          "The lab's code takes a different route. It uses reduced two-level and four-level subspaces for the inputs and its own matrix exponential. Agreement between the two is the check. I ran this script on 15 December 2026 and its output is shown under it. The check guide that follows compares the two computations over 23 gate errors, including detuning and amplitude errors, and the largest gap is 2.7 × 10⁻¹⁰.",
        ],
        code: [{ title: "demo.py: the nine-level two-atom model, the decay formula and the tweezer count", code: DEMO, note: "Output, NumPy 2.5.3 and SciPy 1.18.1, about 1.3 s:\n" + DEMO_OUT }],
      },
      {
        h: "Reading the output",
        p: [
          "For Ω/2π = 2 MHz, V/2π = 50 MHz and τ = 100 µs the script prints an error of 4.952 × 10⁻³, matching the gate table. The diagonal entries are 1, 0.9988, 0.9963 and 0.9943 + 0.0625i. The first three are real: decay only shrinks them, with |10⟩ losing more than |01⟩ because its control atom spends longer in the Rydberg state. The last has an imaginary part, the phase error caused by imperfect blockade. The decay-only formula 7π/(4Ωτ) gives 4.375 × 10⁻³ at these values. The simulation with infinite V gives 4.36 × 10⁻³, and the remaining 0.6 × 10⁻³ in the total comes from the blockade. The last line is the tweezer count for a 95 percent chance of 100 atoms: 224.",
        ],
      },
      {
        h: "Extensions to try",
        list: [
          "Add a detuning argument by adding −D times the Rydberg projector to each atom's Hamiltonian, and reproduce the lab's 4.5 × 10⁻² error at 0.1 MHz.",
          "Scan Ω from 0.3 to 30 MHz and find the minimum error for several V, and compare with the tradeoff table.",
          "Replace the 2π pulse on the target with a pulse of different length, and find how the |11⟩ phase changes.",
          "Add a second Rydberg level that the decay feeds, and see whether the answer changes much.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using frequencies in MHz inside the exponent. Convert to rad per microsecond by multiplying by 2π.",
          "Reading the matrix element at the wrong index. With three levels per atom the basis index is a·3 + b.",
          "Forgetting the ideal signs, which make the diagonal 1, −1, −1, −1, before computing fidelity.",
          "Treating the loss-from-model-space as error in the wrong place. The fidelity formula counts it as error automatically.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Controlled-phase gate tab", href: "/neutral-atom-lab" },
      { label: "Guide: The π, 2π, π gate", href: "/neutral-atom-lab#the-pi-2pi-pi-controlled-phase-gate" },
      { label: "Guide: Blockade error and the decay trade-off", href: "/neutral-atom-lab#blockade-error-and-the-decay-trade-off" },
    ],
    faq: [
      { q: "Do I need special packages?", a: "NumPy and SciPy are enough." },
      { q: "Why a non-Hermitian Hamiltonian?", a: "An imaginary term on the Rydberg state makes the norm decay, which models loss out of the model space." },
      { q: "Why divide by 20?", a: "For a four-dimensional gate the average fidelity of a map with matrix M is (trace of M M-dagger plus the squared magnitude of the trace of M) over 20." },
      { q: "Is this the same as the lab?", a: "It is the same model with a different implementation, which is the point of the check." },
      { q: "Can it handle more atoms?", a: "Yes, with larger Kronecker products, at a cost that grows as three to the power of the number of atoms." },
    ],
    related: ["the-pi-2pi-pi-controlled-phase-gate", "blockade-error-and-the-decay-trade-off", "arrays-loading-and-rearrangement"],
  },
  {
    slug: "check-the-neutral-atom-lab",
    title: "Check the neutral-atom lab yourself",
    summary: "Two scripts that print every number this page quotes: one runs the lab's own code, the other rebuilds the physics in NumPy and SciPy and compares, including with the formulas of the 2010 review.",
    minutes: 10,
    sections: [
      {
        h: "Why a lab page needs a check",
        p: [
          "Every number in the guides above comes from a calculation. A reader has no way to tell, by reading, whether a table was computed by the code that draws the lab or typed in by hand and left to drift when the code changed. So this guide gives two scripts and their full output. The first runs the lab's own TypeScript engine and prints the four reference tables and every value the guides quote. The second builds the same physics a second way, with NumPy and SciPy, and reports the largest disagreement. If someone changes the lab's code and the guides are not updated, the first script shows it. If the lab's code has a bug that the guides faithfully repeat, the second script shows it.",
          "Both scripts were run on 15 December 2026. Their output is printed below each one exactly as it appeared. Running them takes about two seconds in total on an ordinary laptop. You need Node with the typescript package, which the site already uses, and Python with NumPy and SciPy.",
        ],
      },
      {
        h: "Check one: the lab's own numbers",
        p: [
          "The first script reads lib/quantum/rydberg.ts, which is the file the lab and its tables import, turns it into plain JavaScript with the TypeScript compiler, and calls its functions. It prints the blockade table, the gate table with its split into decay and blockade, the coefficient of the blockade error at five values of V/Ω, the trade-off table, the per-input diagonal of the gate, the sensitivity to detuning and amplitude errors, the blockade-radius arithmetic and the array table. It also writes the numbers to a file, lab.json, so that the second script can compare against them without retyping anything.",
          "Run it from the root of the repository with node check_lab.mjs. Each line of the output is a number quoted somewhere in the guides, so the output doubles as an index of where the guides' claims come from.",
        ],
        code: [{ title: "check_lab.mjs: runs the lab's engine and prints its numbers", code: CHECK_LAB, note: "Output, Node 22, about 1.5 s:\n" + CHECK_LAB_OUT }],
      },
      {
        h: "Check two: an independent model",
        p: [
          "The second script does not import anything from the site. It builds the two atoms as a nine-dimensional space, three levels each, and runs the three pulses with SciPy's matrix exponential, as in the reproduce guide. It also builds the blockade problem in the full four-level two-atom space, gg, gr, rg and rr, rather than the three-level symmetric subspace that the lab uses, and diagonalises it with NumPy. The two calculations share no code with the lab, and they use larger spaces, so agreement is a real test.",
          "It then does four more things. It splits the blockade error at V/Ω = 10 into the part that leaves |11⟩ and the part that is a phase. It compares the lab's trade-off table with a two-term formula of the kind given in the Saffman–Walker–Mølmer review, once with the lab's own coefficient and once with the review's. It recomputes the tweezer counts with SciPy's binomial survival function. And it redoes the Doppler arithmetic from physical constants.",
        ],
        code: [{ title: "check_numpy.py: rebuilds the physics and compares with lab.json", code: CHECK_NUMPY, note: "Output, NumPy 2.5.3 and SciPy 1.18.1, about 1.1 s:\n" + CHECK_NUMPY_OUT }],
      },
      {
        h: "What the output shows",
        list: [
          "Gates: over 23 gate errors, the six rows of the gate table in three variants plus five detuning and amplitude cases, the largest gap between the lab and the nine-level model is 2.7 × 10⁻¹⁰. The lab's reduced two- and four-level subspaces are exact for this problem, as they should be, because the laser never mixes |0⟩ with anything.",
          "Blockade: the lab's three-level symmetric subspace and the full four-level calculation agree to 2.7 × 10⁻¹⁴ on every entry of the blockade table. The antisymmetric combination of gr and rg is never reached from gg with equal drives, which is why three levels suffice.",
          "Phase, not leakage: at V/Ω = 10 the blockade error times (V/Ω)² is 0.370, and only 0.024 of it is probability lost from |11⟩. The rest is a phase error of 8.9 degrees on |11⟩. This is the reason the lab's 0.37 should not be compared with the 1/8 in the review's Eq. (26), which counts population left in the Rydberg level.",
          "Trade-off: the two-term model 7π/(4Ωτ) + 0.37 Ω²/V² reproduces the lab's minimum error to within 1 percent in all six rows, and its best Rabi frequency to within about 8 percent, the lab's search being on a grid of 201 values. The review's coefficient 1/8 gives minima lower by a factor of 1.44, and its closed form 3(7π)^(2/3)/8 · (Bτ)^(−2/3) matches a numerical minimisation of the same expression to the printed digits.",
          "Arrays: SciPy's binomial function gives 117, 224 and 434 tweezers for 50, 100 and 200 atoms, the same as the lab. The chance of loading all of N from exactly N tweezers is 8.9 × 10⁻¹⁶ for 50 atoms.",
          "Doppler: a rubidium-87 atom at 10 µK has a one-dimensional thermal speed of 0.0309 m/s, and with the assumed 300 nm effective wavelength that is a shift of 0.103 MHz, the value the error-source guide uses.",
        ],
      },
      {
        h: "What the checks do not show",
        p: [
          "Agreement between two codes shows that the lab computes its model correctly. It does not show that the model is right about atoms. Both scripts leave out the same things: laser phase noise, atomic motion beyond a fixed detuning, decay into other Rydberg states, blackbody transfer, intermediate-state scattering, the angular structure of the interaction and every effect of more than two atoms. The error-source guide describes them. The comparison with the review is also limited. It shows that the lab's errors follow the same scaling as the review's formula, and it locates the main reason the coefficients differ. It does not explain the remaining difference between the lab's leakage coefficient, 0.024, and the review's 1/8, which may come from a different averaging or a different definition, and I have not traced it.",
          "The example values deserve the same caution. C₆/h = 500 GHz·µm⁶, a lifetime of 100 µs and a loading probability of 0.5 are inputs that make the arithmetic concrete. The sources give the ranges they sit in, but no single real state or machine is being described.",
        ],
      },
      {
        h: "Common mistakes when checking",
        list: [
          "Comparing a table to a script run with different defaults. Both scripts print their inputs, so check those first.",
          "Using MHz inside the exponent. The physics needs rad per µs, which is 2π times the value in MHz.",
          "Reading the gate's |11⟩ entry without the ideal sign. The lab multiplies by the ideal diagonal 1, −1, −1, −1 before computing fidelity.",
          "Treating a tiny difference such as 10⁻¹⁰ as a bug. Matrix exponentials computed by different methods differ at that level.",
        ],
      },
    ],
    tryIt: [
      { label: "Guide: Reproduce the lab in Python", href: "/neutral-atom-lab#reproduce-the-neutral-atom-lab-in-python" },
      { label: "Guide: Blockade error and the decay trade-off", href: "/neutral-atom-lab#blockade-error-and-the-decay-trade-off" },
      { label: "Lab: Controlled-phase gate tab", href: "/neutral-atom-lab" },
    ],
    faq: [
      { q: "Does the check need the website running?", a: "No. The first script reads the engine file directly, and the second needs only NumPy and SciPy." },
      { q: "How close are the two calculations?", a: "Within 2.7 × 10⁻¹⁰ for the gate errors and 2.7 × 10⁻¹⁴ for the blockade populations." },
      { q: "Why is the lab's blockade coefficient larger than the review's?", a: "Mostly because the lab's fidelity counts the phase error on |11⟩, which is about 94 percent of its blockade error, while the review's term counts population left in the Rydberg level." },
      { q: "Does agreement prove the physics?", a: "No. It proves that the code computes its model. The model leaves out noise, motion and many-atom effects." },
      { q: "Can I change the inputs?", a: "Yes. Edit the values in either script and rerun. The second script reads the first one's output, so run them in order." },
    ],
    related: ["reproduce-the-neutral-atom-lab-in-python", "blockade-error-and-the-decay-trade-off", "what-the-papers-say-about-neutral-atoms"],
  },
  {
    slug: "what-the-papers-say-about-neutral-atoms",
    title: "What the papers say about neutral-atom computing",
    summary: "The proposal, the reviews and nine experiments and proposals from 2016 to 2025, each with the numbers its own abstract or text gives, and how the lab's simple model sits beside them.",
    minutes: 11,
    sections: [
      {
        h: "How this guide was written",
        p: [
          "Every statement below comes from a paper I opened while revising this page in December 2026, and each is in the source list at the end. For the two reviews I read the sections that the guides rely on. For the experiments I read the abstracts, and for Endres and coauthors the full paper. Numbers are quoted as the papers give them, with their uncertainties where the abstract states one. Nothing here describes a commercial product. The papers are research results, each measured under its own conditions, and a number from one should not be set against a number from another without reading how each was measured.",
        ],
      },
      {
        h: "The idea: Rydberg gates for neutral atoms (2000)",
        p: [
          "Jaksch, Cirac, Zoller, Rolston, Côté and Lukin proposed fast two-qubit gates for neutral atoms in 2000. The abstract describes several schemes, with gate times much shorter than the time scale of atomic motion in the trap, and its example uses the dipole-dipole interaction of atoms excited to Rydberg states in constant electric fields. It also analyses the gate's imperfections. The 2010 review by Saffman, Walker and Mølmer credits this paper with introducing the idea of using dipolar Rydberg interactions for neutral-atom gates.",
        ],
      },
      {
        h: "The reviews: the error budget (2010) and the challenges (2016)",
        p: [
          "The 2010 review in Reviews of Modern Physics is the standard reference for the blockade gate, and it is where this page's formulas are checked. It works only with the heavy alkali atoms rubidium and caesium. It gives the van der Waals coefficient growing roughly as n¹¹ and the orbit as n², states that for n above 50 the low-angular-momentum Rydberg states live longer than about 50 µs at room temperature, and shows lifetimes for rubidium of about 70 µs at n = 50 and about 340 µs at n = 100. For the three-pulse gate its Eq. (26) gives an averaged error whose leading terms are 7π/(4Ωτ), the spontaneous emission error, and Ω²/(8B²), the probability of an atom being left in the Rydberg level. Eq. (27) gives the Rabi frequency that minimises them, growing as B^(2/3), and Eq. (28) the minimum error, 3(7π)^(2/3)/8 · (Bτ)^(−2/3). It also describes loading with a single-atom probability of about 0.5, from collisional blockade and light-assisted collisions.",
          "Saffman's 2016 review in Journal of Physics B updates the picture. It says that most experimental work has used rubidium and caesium. It lists laser amplitude, phase and frequency noise among the effects that all impact gate fidelity, discusses blackbody-induced transfer out of the Rydberg state and the benefit of a 4 K environment, describes readout in which light first removes one hyperfine state before imaging, and discusses optimal-control pulse shapes and gates with a single continuous pulse on both atoms.",
        ],
      },
      {
        h: "Loading and assembling arrays (2016 and 2018)",
        list: [
          "Endres and coauthors (Science, 2016): 100 tweezers in a line, each loaded with probability about 0.6. After imaging, moving tweezers rearranged the atoms into defect-free arrays of more than 50 atoms in under 400 ms. The probability of a defect-free result was 0.75 for 30 atoms and 0.53 for 50, and losses were set mainly by the vacuum lifetime, 6 to 12 s.",
          "Barredo and coauthors (Science, 2016): fully loaded two-dimensional arrays of up to 50 traps, each with one atom, in arbitrary geometries.",
          "Barredo and coauthors (Nature, 2018): three-dimensional structures of up to 72 atoms, a few micrometres apart.",
        ],
      },
      {
        h: "Gates (2019 and 2023)",
        list: [
          "Levine and coauthors (Physical Review Letters, 2019): a controlled-phase gate with only global coupling of the two qubits to Rydberg states, so no beam has to be aimed at one atom, run in parallel on several clusters in a one-dimensional array. Bell-state fidelity at least 95.0(2) percent and gate fidelity at least 97.4(3) percent, averaged across five pairs.",
          "Evered and coauthors (Nature, 2023): two-qubit gates with 99.5 percent fidelity on up to 60 atoms in parallel, using single-pulse gates found by optimal control.",
        ],
      },
      {
        h: "Analog simulation (2021)",
        p: [
          "Ebadi and coauthors used two-dimensional arrays of 64 to 256 atoms as a programmable simulator of the Rydberg-Ising model. They observed antiferromagnetic order, studied an Ising transition in (2+1) dimensions and reported several new phases. This is the many-atom version of the blockade in the lab's first tab, and it is an analog result, not a gate-based computation.",
        ],
      },
      {
        h: "Error correction and erasures (2022 and 2024)",
        list: [
          "Wu, Kolkowitz, Puri and Thompson (Nature Communications, 2022): a proposal with ytterbium-171, an alkaline-earth-like atom, in which errors are converted into erasures that can be detected. They estimate that 98 percent of errors can be converted, raising a threshold from 0.937 percent to 4.15 percent. It is a theory paper.",
          "Bluvstein and coauthors (Nature, 2024): up to 280 physical qubits in a zoned architecture of reconfigurable arrays. A surface code improved as its distance grew from 3 to 7, and circuits ran on up to 48 logical qubits, with 228 logical two-qubit gates and 48 logical CCZ gates.",
        ],
      },
      {
        h: "Running continuously (2025)",
        p: [
          "Chiu and coauthors worked on the loss problem described in the arrays guide. Reloading 300,000 atoms per second into tweezers, they created over 30,000 initialized qubits per second and kept an array of over 3,000 atoms for more than 2 hours. Set against the lab's arithmetic, where a 0.5 percent loss per image leaves all of 200 atoms with a survival chance of 0.367, the paper's approach is to keep replacing atoms.",
        ],
      },
      {
        h: "How the lab sits beside these papers",
        p: [
          "The lab is a two-atom model of the 2010 review's gate, and the check guide shows that its errors follow the review's scaling: decay as 1/Ω, the optimum growing as V^(2/3) and the minimum error falling as (Vτ)^(−2/3). Its blockade coefficient is larger than the review's because it counts the phase error on |11⟩. Its loading arithmetic uses the review's 0.5 as a default, and Endres and coauthors report 0.6, which the lab's slider covers. Its compounded-loss arithmetic illustrates why success gets harder as arrays grow, as in Endres's results, 0.75 for 30 atoms and 0.53 for 50, and why Chiu and coauthors refill. The paper's own analysis of its losses is in the paper.",
          "The lab says nothing about what the experiments did beyond that. It has no laser noise, no motion and no optimal control, and its lowest errors are not comparable with the measured fidelities above. A gate fidelity of 99.5 percent in a paper is a measurement that includes everything the lab leaves out. A lab error of 1.3 × 10⁻³ is a model with most of those things removed.",
        ],
      },
      {
        h: "What this guide does not cover",
        list: [
          "Company roadmaps and product numbers. Those belong on the hardware pages, with dates.",
          "Papers I did not open, however well known. The source list is limited to those I read.",
          "Comparisons between platforms. The trapped-ion lab and the comparison pages cover those.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Endres et al., 2016", href: "/research/endres-atom-by-atom-assembly-2016" },
      { label: "Research: Bluvstein et al., 2024", href: "/research/bluvstein-logical-quantum-processor-2023" },
      { label: "Guide: Check the lab yourself", href: "/neutral-atom-lab#check-the-neutral-atom-lab" },
    ],
    faq: [
      { q: "Which atoms do the papers use?", a: "The 2010 review works with rubidium and caesium, and the 2016 review says most experiments use them. The 2022 erasure proposal uses ytterbium-171." },
      { q: "What is the best two-qubit fidelity in these sources?", a: "99.5 percent on up to 60 atoms in parallel, from Evered and coauthors in 2023, under that paper's conditions." },
      { q: "How large are the arrays?", a: "From 50 atoms assembled in 2016 to over 3,000 held for more than 2 hours in 2025." },
      { q: "Has error correction been shown?", a: "Bluvstein and coauthors report a surface code improving from distance 3 to 7 and circuits on up to 48 logical qubits." },
      { q: "Does the lab reproduce any experiment?", a: "No. It reproduces the scaling of the 2010 review's error formula, not any measured result." },
    ],
    related: ["check-the-neutral-atom-lab", "analog-and-digital-neutral-atom-machines", "arrays-loading-and-rearrangement"],
  },
];
