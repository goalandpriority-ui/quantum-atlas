import type { Reference } from "@/lib/content/gatesGuide";

export const CHEM_REVIEWED = "17 December 2026";

export type ChSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "curve" | "qubits" | "vqe" | "size";
};

export type ChGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ChSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. Peruzzo, J. McClean, P. Shadbolt, M.-H. Yung, X.-Q. Zhou, P. J. Love, A. Aspuru-Guzik and J. L. O'Brien, “A variational eigenvalue solver on a photonic quantum processor,” arXiv:1304.3061", url: "https://arxiv.org/abs/1304.3061", note: "Read the paper. The first variational eigensolver, on a two-qubit photonic chip, for the helium hydride ion HeH+ in a minimal basis. Each Pauli term is measured separately and the results are summed classically. More than 96 percent of the data were within chemical accuracy. The method “replaces the long coherent evolution required by QPE by many short coherent evolutions.”" },
  { label: "P. J. J. O'Malley and coauthors (senior author J. M. Martinis), “Scalable quantum simulation of molecular energies,” arXiv:1512.06860", url: "https://arxiv.org/abs/1512.06860", note: "Read the paper. H2 on superconducting qubits in the STO-6G basis, with the Bravyi-Kitaev mapping reduced to two qubits and six terms, and a one-parameter unitary coupled cluster state. Defines chemical accuracy as 1.6 × 10⁻³ hartree, or 1 kcal/mol. The variational dissociation energy was within (8 ± 5) × 10⁻⁴ hartree; phase estimation gave (1 ± 1) × 10⁻²." },
  { label: "J. R. McClean, J. Romero, R. Babbush and A. Aspuru-Guzik, “The theory of variational hybrid quantum-classical algorithms,” New Journal of Physics (2016), arXiv:1509.04279", url: "https://arxiv.org/abs/1509.04279", note: "Read the paper. Unitary coupled cluster trial states, usually cut off at pairs of excitations, the Jordan-Wigner mapping and its non-locality, and the number of state preparations as the number of terms times the summed variances over the square of the target error." },
  { label: "OpenFermion documentation, “The Jordan-Wigner and Bravyi-Kitaev transforms”", url: "https://quantumai.google/openfermion/tutorials/jordan_wigner_and_bravyi_kitaev_transforms", note: "Read the tutorial. An annihilation operator on mode p becomes (X + iY)/2 on qubit p times Z on every earlier qubit; each qubit holds its orbital's occupation; the worst case acts on all qubits, and Bravyi-Kitaev reduces this to order log N. The check guide uses OpenFermion's jordan_wigner." },
  { label: "M. Reiher, N. Wiebe, K. M. Svore, D. Wecker and M. Troyer, “Elucidating reaction mechanisms on quantum computers,” arXiv:1605.03590", url: "https://arxiv.org/abs/1605.03590", note: "Read the paper. Resource estimates for phase estimation on the FeMoco cluster of nitrogenase: one model has 54 electrons in 54 orbitals. For 0.1 millihartree, the serial approach needs about 111 logical qubits, about 10¹⁵ T gates and about 130 days. Exact diagonalisation is limited to about 18 electrons in 18 orbitals." },
  { label: "A. Aspuru-Guzik, A. D. Dutoi, P. J. Love and M. Head-Gordon, “Simulated quantum computation of molecular energies,” Science 309, 1704 (2005), arXiv:quant-ph/0604193", url: "https://arxiv.org/abs/quant-ph/0604193", note: "Read the abstract. Phase estimation simulated for water and lithium hydride; the qubits needed grow linearly with the number of basis functions and the gates polynomially with the number of qubits." },
  { label: "S. Lee, G. K.-L. Chan and coauthors, “Evaluating the evidence for exponential quantum advantage in ground-state quantum chemistry,” Nature Communications 14, 1952 (2023)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10082187/", note: "Read the paper. Evidence for an exponential advantage across chemical space “has yet to be found.” Phase estimation needs poly(1/S) repetitions for a starting-state overlap S, and simple starting states lose overlap as systems grow." },
  { label: "J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush and H. Neven, “Barren plateaus in quantum neural network training landscapes,” Nature Communications 9, 4812 (2018)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6240101/", note: "Read the paper. For a broad class of random parameterised circuits the gradient averages to zero and its variance shrinks exponentially with the number of qubits. Structured starting points are suggested as a remedy." },
  { label: "H.-Y. Huang, R. Kueng and J. Preskill, “Predicting many properties of a quantum system from very few measurements,” arXiv:2002.08953", url: "https://arxiv.org/abs/2002.08953", note: "Read the abstract. Classical shadows: order log M random measurements suffice to predict M functions of a state, independent of system size." },
  { label: "NIST Computational Chemistry Comparison and Benchmark Database, “What's a hartree?”", url: "https://cccbdb.nist.gov/hartreex.asp", note: "Read the page. One hartree is 627.5 kcal/mol, 2625.5 kJ/mol and 27.211 eV." },
  { label: "Wikipedia, “STO-nG basis sets”", url: "https://en.wikipedia.org/wiki/STO-nG_basis_sets", note: "Read the article. Cites Hehre, Stewart and Pople, Journal of Chemical Physics 51, 2657 (1969), and gives the STO-3G weights 0.154329, 0.535328 and 0.444635. The lab's hydrogen exponents are the article's exponents times 1.24 squared. I did not open the 1969 paper." },
  { label: "PySCF documentation, “Configuration interaction”", url: "https://pyscf.org/user/ci.html", note: "Read the user guide page. PySCF's fci module includes all Slater determinants of the right symmetry. The check guide uses PySCF 2.15 for the basis, integrals, Hartree-Fock and full configuration interaction." },
];

const DEMO = `import math, itertools
import numpy as np
from scipy.special import erf

# 1. H2 in a minimal basis: three Gaussians per atom, integrals from closed forms
AL = np.array([3.42525091, 0.62391373, 0.1688554]); CF = np.array([0.15432897, 0.53532814, 0.44463454]); NM = (2 * AL / np.pi) ** 0.75
def F0(t): return 1.0 if t < 1e-12 else 0.5 * math.sqrt(math.pi / t) * erf(math.sqrt(t))
def prims(z): return [(AL[i], CF[i] * NM[i], z) for i in range(3)]
def integrals(R):
    fn = [prims(0.0), prims(R)]; S = np.zeros((2, 2)); h = np.zeros((2, 2)); g = np.zeros((2, 2, 2, 2))
    for i in range(2):
        for j in range(2):
            for a, ca, za in fn[i]:
                for b, cb, zb in fn[j]:
                    p = a + b; zp = (a * za + b * zb) / p; K = math.exp(-a * b / p * (za - zb) ** 2); s = (math.pi / p) ** 1.5 * K
                    S[i, j] += ca * cb * s; r = a * b / p
                    h[i, j] += ca * cb * r * (3 - 2 * r * (za - zb) ** 2) * s
                    for zc in (0.0, R): h[i, j] += ca * cb * (-2 * math.pi / p * K * F0(p * (zp - zc) ** 2))
    for i, j, k, l in itertools.product(range(2), repeat=4):
        for a, ca, za in fn[i]:
            for b, cb, zb in fn[j]:
                p = a + b; zp = (a * za + b * zb) / p
                for c, cc, zc in fn[k]:
                    for d, cd, zd in fn[l]:
                        q = c + d; zq = (c * zc + d * zd) / q
                        g[i, j, k, l] += ca * cb * cc * cd * 2 * math.pi ** 2.5 / (p * q * math.sqrt(p + q)) * math.exp(-a * b / p * (za - zb) ** 2 - c * d / q * (zc - zd) ** 2) * F0(p * q / (p + q) * (zp - zq) ** 2)
    s = S[0, 1]; C = np.array([[1, 1], [1, -1]]) / np.sqrt(2 * np.array([[1 + s, 1 - s], [1 + s, 1 - s]]))
    return C.T @ h @ C, np.einsum('ia,jb,kc,ld,ijkl->abcd', C, C, C, C, g), 1 / R, s

# 2. Hartree-Fock and the exact 2 x 2 problem
def energies(R):
    hm, e, en, s = integrals(R)
    H = np.array([[2 * hm[0, 0] + e[0, 0, 0, 0] + en, e[0, 1, 0, 1]], [e[0, 1, 0, 1], 2 * hm[1, 1] + e[1, 1, 1, 1] + en]])
    w, v = np.linalg.eigh(H)
    return H[0, 0], w[0], v[:, 0], H
for R in (0.5, 1.0, 1.4, 2.0, 3.0, 6.0):
    hf, fci, v, H = energies(R)
    print("R=%.1f  HF %.5f  exact %.5f  correlation %.5f  weight of u,u %.2f%%" % (R, hf, fci, fci - hf, 100 * v[1] ** 2))

# 3. the qubit Hamiltonian on four qubits (Jordan-Wigner), its ground energy and number of Pauli terms
I = np.eye(2); X = np.array([[0, 1], [1, 0]]); Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1, -1]); lo = np.array([[0, 1], [0, 0]])
def kr(*m):
    out = np.array([[1.0]])
    for x in m: out = np.kron(out, x)
    return out
a = [kr(*[Z if q < j else lo if q == j else I for q in range(4)]) for j in range(4)]; ad = [x.T for x in a]
def qubit_hamiltonian(R):
    hm, e, en, s = integrals(R); sp = [0, 0, 1, 1]; sz = [0, 1, 0, 1]; H = en * np.eye(16)
    for p in range(4):
        for q in range(4):
            if sz[p] == sz[q]: H = H + hm[sp[p], sp[q]] * ad[p] @ a[q]
    for p, q, r, t in itertools.product(range(4), repeat=4):
        if sz[p] == sz[r] and sz[q] == sz[t]: H = H + 0.5 * e[sp[p], sp[r], sp[q], sp[t]] * ad[p] @ ad[q] @ a[t] @ a[r]
    return H
H = qubit_hamiltonian(1.4)
terms = {}
for ls in itertools.product("IXYZ", repeat=4):
    P = kr(*[{"I": I, "X": X, "Y": Y, "Z": Z}[l] for l in ls]); c = (np.trace(P @ H) / 16).real
    if abs(c) > 1e-10: terms["".join(ls)] = c
print("qubit Hamiltonian at R=1.4: %d Pauli terms, lowest eigenvalue %.6f" % (len(terms), np.linalg.eigvalsh(H)[0]))

# 4. one-angle circuit: cos(t)|1100> - sin(t)|0011>, energy by exact expectation and by sampling every term
psi = lambda t: np.eye(16)[12] * math.cos(t) - np.eye(16)[3] * math.sin(t)
def term_exp(lab, t):
    P = kr(*[{"I": I, "X": X, "Y": Y, "Z": Z}[l] for l in lab]); return (psi(t) @ P @ psi(t)).real
E = lambda t: sum(c * term_exp(l, t) for l, c in terms.items())
grid = np.linspace(-0.4, 0.4, 801); best = grid[int(np.argmin([E(t) for t in grid]))]
print("best angle %.3f rad, energy %.6f, Hartree-Fock (angle 0) %.6f" % (best, E(best), E(0.0)))
rng = np.random.default_rng(3)
for shots in (1000, 100000):
    est = []
    for _ in range(300):
        tot = 0.0
        for l, c in terms.items():
            if l == "IIII": tot += c; continue
            plus = rng.binomial(shots, (1 + term_exp(l, best)) / 2); tot += c * (2 * plus / shots - 1)
        est.append(tot)
    print("%6d shots per term: mean %.5f, scatter %.2f millihartree over 300 repeats" % (shots, np.mean(est), 1000 * np.std(est, ddof=1)))`;

const OUT = `R=0.5  HF -0.40333  exact -0.41079  correlation -0.00746  weight of u,u 0.22%
R=1.0  HF -1.06600  exact -1.07897  correlation -0.01297  weight of u,u 0.58%
R=1.4  HF -1.11671  exact -1.13728  correlation -0.02056  weight of u,u 1.27%
R=2.0  HF -1.04917  exact -1.08850  correlation -0.03933  weight of u,u 3.70%
R=3.0  HF -0.88527  exact -0.98516  correlation -0.09988  weight of u,u 15.29%
R=6.0  HF -0.64508  exact -0.93340  correlation -0.28833  weight of u,u 47.35%
qubit Hamiltonian at R=1.4: 15 Pauli terms, lowest eigenvalue -1.137276
best angle 0.113 rad, energy -1.137276, Hartree-Fock (angle 0) -1.116714
  1000 shots per term: mean -1.13750, scatter 3.78 millihartree over 300 repeats
100000 shots per term: mean -1.13726, scatter 0.39 millihartree over 300 repeats`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
let src = ts.transpileModule(fs.readFileSync("lib/quantum/chem.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.writeFileSync("_chk/chem.mjs", src);
const C = await import(process.cwd() + "/_chk/chem.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = { curve: [], ao: null, mo: {}, pauli: {}, vqe: [], sizes: C.sizes(), boys: {} };
for (const t of [0, 1e-8, 0.5, 1, 5, 30, 41, 100]) lab.boys[t] = C.boys0(t);
console.log("boys0", Object.entries(lab.boys).map(([t, v]) => \`\${t}:\${v.toPrecision(15)}\`).join(" "));
const ao = C.aoIntegrals(1.4); lab.ao = ao;
console.log(\`AO at R=1.4: S12 \${ao.S[0][1].toFixed(4)} h11 \${ao.h[0][0].toFixed(4)} h12 \${ao.h[0][1].toFixed(4)} (11|11) \${ao.g[0][0][0][0].toFixed(4)} (11|22) \${ao.g[0][0][1][1].toFixed(4)} (21|11) \${ao.g[1][0][0][0].toFixed(4)} (21|21) \${ao.g[1][0][1][0].toFixed(4)}\`);
for (const R of [0.5, 0.75, 1.0, 1.25, 1.4, 1.75, 2.0, 2.5, 3.0, 4.0, 6.0, 10.0]) {
  const e = C.energies(R);
  lab.curve.push({ R, hf: e.hf, fci: e.fci, corr: e.corr, w2: e.ci[1] ** 2, h11: e.h11, h22: e.h22, h12: e.h12, ci: e.ci, hmo: e.mo.hmo, eri: e.mo.eri });
  console.log(\`R=\${R} HF \${e.hf.toFixed(6)} exact \${e.fci.toFixed(6)} corr \${e.corr.toFixed(6)} w2 \${(100 * e.ci[1] ** 2).toFixed(2)}% hgg \${e.mo.hmo[0][0].toFixed(4)} huu \${e.mo.hmo[1][1].toFixed(4)} (gg|gg) \${e.mo.eri[0][0][0][0].toFixed(4)} (uu|uu) \${e.mo.eri[1][1][1][1].toFixed(4)} (gg|uu) \${e.mo.eri[0][0][1][1].toFixed(4)} (gu|gu) \${e.mo.eri[0][1][0][1].toFixed(4)}\`);
}
for (const R of [0.5, 1.0, 1.4, 2.0, 3.0, 6.0]) {
  const H = C.spinHamiltonian(R), terms = C.pauliDecompose(H); lab.pauli[R] = terms;
  const e = C.energies(R), o = C.vqeOptimum(e);
  lab.vqe.push({ R, theta: o, E: C.vqeEnergy(e, o), s1k: C.noisyEnergySigma(terms, o, 1000), s100k: C.noisyEnergySigma(terms, o, 100000) });
  if (R === 1.4) console.log("Pauli terms at 1.4:", terms.map((t) => \`\${t.label} \${t.coeff.toFixed(5)}\`).join(", "));
  console.log(\`R=\${R} terms \${terms.length} theta \${o.toFixed(4)} E \${C.vqeEnergy(e, o).toFixed(6)} sigma1k \${(1000 * C.noisyEnergySigma(terms, o, 1000)).toFixed(3)} mHa sigma100k \${(1000 * C.noisyEnergySigma(terms, o, 100000)).toFixed(4)} mHa\`);
}
const e14 = C.energies(1.4);
for (const th of [0, 0.05, 0.113, 0.2, 0.4]) console.log(\`theta \${th} E \${C.vqeEnergy(e14, th).toFixed(5)}\`);
// the lab's own sampling: 400 repeats at 1000 shots
const t14 = lab.pauli[1.4], o14 = C.vqeOptimum(e14), rng = C.mulberry32(12345), est = [];
for (let i = 0; i < 400; i++) est.push(C.noisyEnergy(t14, o14, 1000, rng));
const m = est.reduce((a, b) => a + b) / est.length, sd = Math.sqrt(est.reduce((a, b) => a + (b - m) ** 2, 0) / (est.length - 1));
console.log(\`engine sampling, 400 repeats x 1000 shots: mean \${m.toFixed(5)} sd \${(1000 * sd).toFixed(2)} mHa\`);
lab.sizes.forEach((r) => console.log(\`size \${r.name} \${r.orbitals} \${r.electrons} qubits \${r.qubits} dets \${r.dets} sz0 \${r.sz0}\`));
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `boys0 0:1.00000000000000 1:0.746824132812427 5:0.395712309610513 30:0.161802159379640 41:0.138405392834930 100:0.0886226925452758 1e-8:0.999999996666667 0.5:0.855624391892149
AO at R=1.4: S12 0.6593 h11 -1.1204 h12 -0.9584 (11|11) 0.7746 (11|22) 0.5697 (21|11) 0.4441 (21|21) 0.2970
R=0.5 HF -0.403326 exact -0.410788 corr -0.007462 w2 0.22% hgg -1.5800 huu 0.1080 (gg|gg) 0.7567 (uu|uu) 0.7912 (gg|uu) 0.7471 (gu|gu) 0.1597
R=0.75 HF -0.897999 exact -0.907723 corr -0.009724 w2 0.35% hgg -1.4844 huu -0.1140 (gg|gg) 0.7374 (uu|uu) 0.7661 (gg|uu) 0.7259 (gu|gu) 0.1644
R=1 HF -1.065999 exact -1.078970 corr -0.012970 w2 0.58% hgg -1.3902 huu -0.2917 (gg|gg) 0.7144 (uu|uu) 0.7388 (gg|uu) 0.7019 (gu|gu) 0.1702
R=1.25 HF -1.114578 exact -1.131914 corr -0.017335 w2 0.95% hgg -1.3022 huu -0.4193 (gg|gg) 0.6897 (uu|uu) 0.7125 (gg|uu) 0.6776 (gu|gu) 0.1769
R=1.4 HF -1.116714 exact -1.137276 corr -0.020562 w2 1.27% hgg -1.2528 huu -0.4756 (gg|gg) 0.6746 (uu|uu) 0.6975 (gg|uu) 0.6636 (gu|gu) 0.1813
R=1.75 HF -1.085695 exact -1.115900 corr -0.030205 w2 2.41% hgg -1.1484 huu -0.5649 (gg|gg) 0.6397 (uu|uu) 0.6651 (gg|uu) 0.6330 (gu|gu) 0.1922
R=2 HF -1.049171 exact -1.088496 corr -0.039325 w2 3.70% hgg -1.0827 huu -0.6049 (gg|gg) 0.6162 (uu|uu) 0.6439 (gg|uu) 0.6132 (gu|gu) 0.2005
R=2.5 HF -0.965794 exact -1.030474 corr -0.064680 w2 8.10% hgg -0.9704 huu -0.6509 (gg|gg) 0.5751 (uu|uu) 0.6057 (gg|uu) 0.5789 (gu|gu) 0.2179
R=3 HF -0.885275 exact -0.985157 corr -0.099882 w2 15.29% hgg -0.8809 huu -0.6692 (gg|gg) 0.5432 (uu|uu) 0.5734 (gg|uu) 0.5512 (gu|gu) 0.2351
R=4 HF -0.761082 exact -0.943778 corr -0.182696 w2 32.20% hgg -0.7568 huu -0.6674 (gg|gg) 0.5026 (uu|uu) 0.5259 (gg|uu) 0.5121 (gu|gu) 0.2651
R=6 HF -0.645077 exact -0.933402 corr -0.288325 w2 47.35% hgg -0.6396 huu -0.6267 (gg|gg) 0.4675 (uu|uu) 0.4740 (gg|uu) 0.4706 (gu|gu) 0.3040
R=10 HF -0.595971 exact -0.933164 corr -0.337193 w2 49.98% hgg -0.5666 huu -0.5665 (gg|gg) 0.4373 (uu|uu) 0.4373 (gg|uu) 0.4373 (gu|gu) 0.3373
R=0.5 terms 15 theta 0.0467 E -0.410788 sigma1k 3.677 mHa sigma100k 0.3677 mHa
R=1 terms 15 theta 0.0760 E -1.078970 sigma1k 3.821 mHa sigma100k 0.3821 mHa
Pauli terms at 1.4: IIII -0.09816, IIIZ -0.22304, IIZI -0.22304, IIZZ 0.17437, IZII 0.17128, IZIZ 0.12058, IZZI 0.16589, XXYY -0.04531, XYYX 0.04531, YXXY 0.04531, YYXX -0.04531, ZIII 0.17128, ZIIZ 0.16589, ZIZI 0.12058, ZZII 0.16865
R=1.4 terms 15 theta 0.1130 E -1.137276 sigma1k 3.967 mHa sigma100k 0.3967 mHa
R=2 terms 15 theta 0.1937 E -1.088496 sigma1k 4.156 mHa sigma100k 0.4156 mHa
R=3 terms 15 theta 0.4017 E -0.985157 sigma1k 3.915 mHa sigma100k 0.3915 mHa
R=6 terms 15 theta 0.7589 E -0.933402 sigma1k 2.526 mHa sigma100k 0.2526 mHa
theta 0 E -1.11671
theta 0.05 E -1.13087
theta 0.113 E -1.13728
theta 0.2 E -1.12504
theta 0.4 E -1.00755
engine sampling, 400 repeats x 1000 shots: mean -1.13719 sd 4.06 mHa
size H2 2 2 qubits 4 dets 6 sz0 4
size LiH 6 4 qubits 12 dets 495 sz0 225
size H2O 7 10 qubits 14 dets 1001 sz0 441
size N2 10 14 qubits 20 dets 38760 sz0 14400
size Larger, 30 orbitals 30 30 qubits 60 dets 118264581564861420 sz0 24061445010950400
size Larger, 50 orbitals 50 50 qubits 100 dets 1.0089134454556422e+29 sz0 1.5979641419960227e+28`;

const CHECK_PY = `import json, sys, math, itertools, warnings
warnings.filterwarnings("ignore")
import numpy as np
from scipy.special import erf, comb
import pyscf
from pyscf import gto, scf, fci, ao2mo
import openfermion as of
from openfermion import InteractionOperator, get_fermion_operator, jordan_wigner, get_sparse_operator, count_qubits
from qiskit.quantum_info import SparsePauliOp
import qiskit
print("numpy", np.__version__, "pyscf", pyscf.__version__, "openfermion", of.__version__, "qiskit", qiskit.__version__)
lab = json.load(open(sys.argv[1]))
worst = {}
def upd(k, v): worst[k] = max(worst.get(k, 0.0), float(v))

# 1. Boys function against the error function
for t, v in lab["boys"].items():
    t = float(t); ref = 1.0 if t == 0 else 0.5 * math.sqrt(math.pi / t) * erf(math.sqrt(t))
    upd("Boys F0 vs erf", abs(v - ref))

# 2. STO-3G for hydrogen from PySCF's own basis library
bas = gto.basis.load("sto3g", "H")[0]
print("PySCF STO-3G H exponents and coefficients:", [(round(e, 8), round(c, 8)) for e, c in bas[1:]])

def mol(R, basis="sto-3g", spin=0):
    return gto.M(atom=[["H", (0, 0, 0)], ["H", (0, 0, R)]], unit="Bohr", basis=basis, spin=spin, verbose=0)

# 3. AO integrals at R = 1.4
m = mol(1.4); S = m.intor("int1e_ovlp"); h = m.intor("int1e_kin") + m.intor("int1e_nuc"); g = m.intor("int2e")
ao = lab["ao"]
upd("AO overlap", np.max(np.abs(S - np.array(ao["S"])))); upd("AO one-electron", np.max(np.abs(h - np.array(ao["h"])))); upd("AO two-electron", np.max(np.abs(g - np.array(ao["g"]))))
print("PySCF AO at R=1.4: S12 %.4f h11 %.4f h12 %.4f (11|11) %.4f (11|22) %.4f (21|11) %.4f (21|21) %.4f" % (S[0, 1], h[0, 0], h[0, 1], g[0, 0, 0, 0], g[0, 0, 1, 1], g[1, 0, 0, 0], g[1, 0, 1, 0]))

# 4. Hartree-Fock (self-consistent, restricted) and FCI over the whole curve, MO integrals in PySCF's own orbitals
for c in lab["curve"]:
    R = c["R"]; m = mol(R); mf = scf.RHF(m); mf.conv_tol = 1e-12; ehf = mf.kernel()
    cis = fci.FCI(mf); efci, vec = cis.kernel()
    upd("HF energy", abs(ehf - c["hf"])); upd("FCI energy", abs(efci - c["fci"]))
    # weight of the doubly excited determinant (both electrons in the second orbital)
    upd("weight of D2", abs(vec[1, 1] ** 2 - c["w2"]))
    C = mf.mo_coeff; C = C * np.sign(C[0])  # fix sign convention to match g = A+B, u = A-B
    hmo = C.T @ (m.intor("int1e_kin") + m.intor("int1e_nuc")) @ C
    eri = ao2mo.restore(1, ao2mo.full(m, C), 2)
    upd("MO one-electron", np.max(np.abs(hmo - np.array(c["hmo"])))); upd("MO two-electron", np.max(np.abs(eri - np.array(c["eri"]))))
    if R in (1.4, 6.0, 10.0):
        print("R=%.1f PySCF RHF %.6f FCI %.6f weight of D2 %.2f%% orbital energies %s" % (R, ehf, efci, 100 * vec[1, 1] ** 2, np.round(mf.mo_energy, 4)))
c14 = [c for c in lab["curve"] if c["R"] == 1.4][0]
print("H11 %.5f H22 %.5f H12 %.5f ground coefficients %.4f %.4f" % (c14["h11"], c14["h22"], c14["h12"], c14["ci"][0], c14["ci"][1]))
# separated atoms: unrestricted H atom in STO-3G
atom = gto.M(atom="H 0 0 0", basis="sto-3g", spin=1, verbose=0); eat = scf.UHF(atom).kernel()
print("H atom STO-3G (UHF) %.5f, two atoms %.5f" % (eat, 2 * eat))

# 5. Qubit Hamiltonian with OpenFermion's Jordan-Wigner, built from PySCF integrals, qubit order g up, g down, u up, u down
def qubit_op(R):
    m = mol(R); mf = scf.RHF(m); mf.conv_tol = 1e-12; mf.kernel(); C = mf.mo_coeff * np.sign(mf.mo_coeff[0])
    hmo = C.T @ (m.intor("int1e_kin") + m.intor("int1e_nuc")) @ C; eri = ao2mo.restore(1, ao2mo.full(m, C), 2)
    n = 4; one = np.zeros((n, n)); two = np.zeros((n, n, n, n))
    for p in range(n):
        for q in range(n):
            if p % 2 == q % 2: one[p, q] = hmo[p // 2, q // 2]
    for p, q, r, s in itertools.product(range(n), repeat=4):
        if p % 2 == s % 2 and q % 2 == r % 2: two[p, q, r, s] = 0.5 * eri[p // 2, s // 2, q // 2, r // 2]
    return jordan_wigner(get_fermion_operator(InteractionOperator(1.0 / R, one, two))), m
for R_ in ("0.5", "1.0", "1.4", "2.0", "3.0", "6.0"):
    R = float(R_); qop, m = qubit_op(R)
    d = {}
    for term, coef in qop.terms.items():
        lab_ = ["I"] * 4
        for q, P in term: lab_[q] = P
        if abs(coef) > 1e-10: d["".join(lab_)] = coef.real
    eng = {t["label"]: t["coeff"] for t in lab["pauli"]["%g" % R]}
    assert set(d) == set(eng), (R, set(d) ^ set(eng))
    upd("Pauli coefficients (OpenFermion)", max(abs(d[k] - eng[k]) for k in d))
    Hs = get_sparse_operator(qop).toarray(); w = np.linalg.eigvalsh(Hs)
    if R == 1.4:
        print("OpenFermion at R=1.4: %d Pauli terms, eigenvalues %s" % (len(d), np.round(w[:4], 4)))
        # particle-number sectors of the low eigenvalues
        Nop = get_sparse_operator(of.number_operator(4)).toarray().real
        wv, vv = np.linalg.eigh(Hs)
        print("  electrons in the four lowest states:", [round(float(vv[:, k].conj() @ Nop @ vv[:, k]).real, 3) for k in range(4)])
        sp = SparsePauliOp.from_list([(k[::-1], v) for k, v in d.items()])
        groups_qw = sp.group_commuting(qubit_wise=True); groups = sp.group_commuting(qubit_wise=False)
        print("  Qiskit commuting groups of the 14 non-identity terms: qubit-wise %d, general %d" % (len([g for g in groups_qw if not (len(g) == 1 and g.paulis[0].to_label() == "IIII")]), len([g for g in groups if not (len(g) == 1 and g.paulis[0].to_label() == "IIII")])))
        print("  qubit-wise groups:", [sorted(p[::-1] for p in g.paulis.to_labels() if p != "IIII") for g in groups_qw])
        # the one-angle state and its energy, from the OpenFermion matrix
        def psi(t): v = np.zeros(16); v[12] = math.cos(t); v[3] = -math.sin(t); return v
        E = lambda t: psi(t) @ Hs.real @ psi(t)
        grid = np.linspace(0, 0.4, 40001); best = grid[np.argmin([E(t) for t in grid])]
        print("  best angle %.4f, energy %.6f" % (best, E(best)))
        # sampling model check: 300 repeats at 1000, 10000, 100000 shots
        rng = np.random.default_rng(2026)
        ex = {k: psi(best) @ get_sparse_operator(of.QubitOperator(" ".join(f"{P}{q}" for q, P in enumerate(k) if P != "I")), n_qubits=4).toarray().real @ psi(best) for k in d if k != "IIII"}
        sig = lambda N: math.sqrt(sum(d[k] ** 2 * (1 - ex[k] ** 2) for k in ex) / N)
        for N in (1000, 10000, 100000):
            est = [d["IIII"] + sum(d[k] * (2 * rng.binomial(N, (1 + ex[k]) / 2) / N - 1) for k in ex) for _ in range(300)]
            print("  %6d shots per term: model %.3f mHa, sampled mean %.5f scatter %.2f mHa (300 repeats)" % (N, 1000 * sig(N), np.mean(est), 1000 * np.std(est, ddof=1)))
for v in lab["vqe"]:
    c = [x for x in lab["curve"] if x["R"] == v["R"]][0]
    upd("VQE energy = FCI", abs(v["E"] - c["fci"]))

# 6. Sizes: orbitals and electrons in STO-3G from PySCF, and the counts
geo = {"H2": "H 0 0 0; H 0 0 0.74", "LiH": "Li 0 0 0; H 0 0 1.6", "H2O": "O 0 0 0; H 0 0.76 0.59; H 0 -0.76 0.59", "N2": "N 0 0 0; N 0 0 1.1"}
for r in lab["sizes"]:
    if r["name"] in geo:
        mm = gto.M(atom=geo[r["name"]], basis="sto-3g", verbose=0)
        assert (mm.nao, mm.nelectron) == (r["orbitals"], r["electrons"]), r
        print("PySCF STO-3G %s: %d orbitals, %d electrons" % (r["name"], mm.nao, mm.nelectron))
    upd("size counts (relative)", abs(comb(2 * r["orbitals"], r["electrons"], exact=True) - r["dets"]) / r["dets"])
    upd("size counts (relative)", abs(comb(r["orbitals"], r["electrons"] // 2, exact=True) ** 2 - r["sz0"]) / r["sz0"])
print("C(100,50) = %.4e, C(50,25)^2 = %.4e" % (comb(100, 50, exact=True), comb(50, 25, exact=True) ** 2))

# 7. How the number of Pauli terms grows: hydrogen chains in STO-3G
for nH in (2, 4, 6):
    mm = gto.M(atom=[["H", (0, 0, 1.4 * i)] for i in range(nH)], unit="Bohr", basis="sto-3g", verbose=0)
    mf = scf.RHF(mm); mf.kernel(); C = mf.mo_coeff; n = mm.nao
    h1 = C.T @ mf.get_hcore() @ C; e2 = ao2mo.restore(1, ao2mo.full(mm, C), n)
    one = np.zeros((2 * n, 2 * n)); two = np.zeros((2 * n,) * 4)
    for p in range(2 * n):
        for q in range(2 * n):
            if p % 2 == q % 2: one[p, q] = h1[p // 2, q // 2]
    for p, q, r, s in itertools.product(range(2 * n), repeat=4):
        if p % 2 == s % 2 and q % 2 == r % 2: two[p, q, r, s] = 0.5 * e2[p // 2, s // 2, q // 2, r // 2]
    qop = jordan_wigner(get_fermion_operator(InteractionOperator(mm.energy_nuc(), one, two)))
    nt = sum(1 for k, v in qop.terms.items() if abs(v) > 1e-10)
    print("H%d chain, STO-3G: %d spatial orbitals, %d qubits, %d Pauli terms, n^4 = %d" % (nH, n, 2 * n, nt, n ** 4))

# 8. A large basis for scale: FCI for H2 at R = 1.4 in cc-pV5Z
for b in ("cc-pvtz", "cc-pvqz", "cc-pv5z"):
    m = mol(1.4, b); mf = scf.RHF(m); mf.conv_tol = 1e-11; mf.kernel(); e, _ = fci.FCI(mf).kernel()
    print("H2 at R=1.4 bohr, %s: %d basis functions, HF %.5f, FCI %.5f" % (b, m.nao, mf.e_tot, e))
# 9. Where the minimum of the curve lies, in the lab's basis and in cc-pVQZ
from scipy.optimize import minimize_scalar
def emin(b, lo, hi, which):
    def f(R):
        m = mol(R, b); mf = scf.RHF(m); mf.conv_tol = 1e-12; mf.kernel()
        return fci.FCI(mf).kernel()[0] if which == "fci" else mf.e_tot
    r = minimize_scalar(f, bounds=(lo, hi), method="bounded", options={"xatol": 1e-5}); return r.x, r.fun
for b, which, lo, hi in (("sto-3g", "hf", 1.0, 2.0), ("sto-3g", "fci", 1.0, 2.0), ("cc-pvqz", "fci", 1.2, 1.6)):
    R, e = emin(b, lo, hi, which)
    print("minimum, %s %s: R = %.4f bohr (%.4f angstrom), E = %.6f" % (b, which.upper(), R, R * 0.529177, e))
print("STO-3G bond energy, two H atoms minus the exact minimum: %.4f hartree" % (2 * eat - (-1.137306)))
print("WORST:", {k: "%.1e" % v for k, v in worst.items()})`;

const CHECK_PY_OUT = `numpy 2.5.3 pyscf 2.15.1 openfermion 1.8.1 qiskit 2.6.3
PySCF STO-3G H exponents and coefficients: [(3.42525091, 0.15432897), (0.62391373, 0.53532814), (0.1688554, 0.44463454)]
PySCF AO at R=1.4: S12 0.6593 h11 -1.1204 h12 -0.9584 (11|11) 0.7746 (11|22) 0.5697 (21|11) 0.4441 (21|21) 0.2970
R=1.4 PySCF RHF -1.116714 FCI -1.137276 weight of D2 1.27% orbital energies [-0.5782  0.6703]
R=6.0 PySCF RHF -0.645077 FCI -0.933402 weight of D2 47.35% orbital energies [-0.1721  0.0105]
R=10.0 PySCF RHF -0.595971 FCI -0.933164 weight of D2 49.98% orbital energies [-0.1293 -0.0292]
H11 -1.11671 H22 0.46058 H12 0.18126 ground coefficients 0.9936 -0.1127
H atom STO-3G (UHF) -0.46658, two atoms -0.93316
OpenFermion at R=1.4: 15 Pauli terms, eigenvalues [-1.1373 -0.5385 -0.5385 -0.5318]
  electrons in the four lowest states: [2.0, 1.0, 1.0, 2.0]
  Qiskit commuting groups of the 14 non-identity terms: qubit-wise 5, general 2
  qubit-wise groups: [['YXXY'], ['YYXX'], ['XXYY'], ['XYYX'], ['IIIZ', 'IIZI', 'IIZZ', 'IZII', 'IZIZ', 'IZZI', 'ZIII', 'ZIIZ', 'ZIZI', 'ZZII']]
  best angle 0.1130, energy -1.137276
    1000 shots per term: model 3.967 mHa, sampled mean -1.13755 scatter 3.72 mHa (300 repeats)
   10000 shots per term: model 1.255 mHa, sampled mean -1.13715 scatter 1.31 mHa (300 repeats)
  100000 shots per term: model 0.397 mHa, sampled mean -1.13725 scatter 0.38 mHa (300 repeats)
PySCF STO-3G H2: 2 orbitals, 2 electrons
PySCF STO-3G LiH: 6 orbitals, 4 electrons
PySCF STO-3G H2O: 7 orbitals, 10 electrons
PySCF STO-3G N2: 10 orbitals, 14 electrons
C(100,50) = 1.0089e+29, C(50,25)^2 = 1.5980e+28
H2 chain, STO-3G: 2 spatial orbitals, 4 qubits, 15 Pauli terms, n^4 = 16
H4 chain, STO-3G: 4 spatial orbitals, 8 qubits, 185 Pauli terms, n^4 = 256
H6 chain, STO-3G: 6 spatial orbitals, 12 qubits, 919 Pauli terms, n^4 = 1296
H2 at R=1.4 bohr, cc-pvtz: 28 basis functions, HF -1.13296, FCI -1.17233
H2 at R=1.4 bohr, cc-pvqz: 60 basis functions, HF -1.13346, FCI -1.17380
H2 at R=1.4 bohr, cc-pv5z: 110 basis functions, HF -1.13361, FCI -1.17422
minimum, sto-3g HF: R = 1.3459 bohr (0.7122 angstrom), E = -1.117506
minimum, sto-3g FCI: R = 1.3887 bohr (0.7349 angstrom), E = -1.137306
minimum, cc-pvqz FCI: R = 1.4019 bohr (0.7419 angstrom), E = -1.173796
STO-3G bond energy, two H atoms minus the exact minimum: 0.2041 hartree
WORST: {'Boys F0 vs erf': '3.3e-16', 'AO overlap': '9.1e-09', 'AO one-electron': '1.0e-08', 'AO two-electron': '1.4e-08', 'HF energy': '7.7e-09', 'FCI energy': '9.5e-09', 'weight of D2': '2.4e-09', 'MO one-electron': '1.7e-08', 'MO two-electron': '2.4e-07', 'Pauli coefficients (OpenFermion)': '1.8e-07', 'VQE energy = FCI': '2.2e-16', 'size counts (relative)': '1.7e-16'}`;

export const guides: ChGuide[] = [
  {
    slug: "why-chemistry-is-the-natural-quantum-problem",
    title: "Why chemistry is the natural quantum problem",
    summary: "What it means to compute the energy of a molecule, why the exact problem grows combinatorially, what quantum computers are proposed to do about it, and what a two-electron example can and cannot show.",
    minutes: 7,
    sections: [
      {
        h: "What a molecular energy is",
        p: [
          "A molecule is a set of nuclei and electrons. The nuclei are heavy and slow, so chemists usually fix their positions and ask for the energy of the electrons in the field of the nuclei. That number, as a function of the nuclear positions, is called the potential energy surface. It decides which molecules are stable, how strong bonds are, how fast reactions go and what colours and magnetic properties a substance has. Almost every quantity a chemist wants is a difference between two such energies, and the differences that matter are small. Chemists speak of chemical accuracy, an error of about one kilocalorie per mole. The O'Malley experiment in the sources defines it as 1.6 × 10⁻³ hartree, and NIST's database gives 627.5 kilocalories per mole in one hartree, so one kilocalorie per mole is 1/627.5 hartree, about 1.6 millihartree.",
          "The electrons obey the Schrödinger equation, and the equation is exactly known. Its solution is not. For one electron it can be solved on paper. For two or more, the electrons repel one another and their motions are correlated, so no simple product form works. The lab's example, the hydrogen molecule with two electrons, is the smallest case in which the correlation can be seen and measured.",
        ],
      },
      {
        h: "Why the exact problem is hard",
        p: [
          "Describe the electrons with orbitals, one-electron wave functions. A molecule with n spatial orbitals has 2n spin orbitals, because each orbital holds one electron of each spin. With N electrons, the number of ways to choose which spin orbitals are occupied is the number of subsets of size N from 2n, which is a binomial coefficient. The exact ground state is a combination of all those configurations. For H2 in the lab's basis, n = 2 and N = 2, giving 6 configurations, of which 4 have balanced spin. For a molecule with 50 orbitals and 50 electrons the count is about 1.0 × 10^29, or 1.6 × 10^28 if only the configurations with balanced spin are kept.",
          "The exact answer to the problem in a given basis is called full configuration interaction. It is the benchmark every approximate method is judged against, and its cost grows so fast that exact calculations stop early. The Reiher et al. paper in the sources gives about 18 electrons in 18 orbitals as the practical limit for exact diagonalisation, and says that methods such as DMRG reach about 100 orbitals but with convergence problems. Practical chemistry therefore uses approximations that keep the important configurations and drop the rest. They work well for many molecules and fail for others, particularly those with several electrons that are strongly correlated, such as bond breaking and some transition-metal complexes.",
        ],
        table: "size",
      },
      {
        h: "What a quantum computer is proposed to do",
        p: [
          "A register of 2n qubits has a state space of the same size as the full configuration space, 2^(2n) dimensions, so the wave function fits naturally. The proposal is to prepare a state close to the ground state on the qubits and to measure the energy. Two broad families exist. Phase estimation can in principle give the energy to high precision if a good starting state is available, and needs a deep, error-corrected circuit. Aspuru-Guzik and coauthors, in the sources, simulated it for water and lithium hydride in 2005 and found that the qubits needed grow only linearly with the number of basis functions. Variational methods use a shallow circuit with adjustable parameters and a classical optimiser, and are aimed at devices without error correction. The lab implements a small version of the second and explains the first only in words.",
          "Whether either will beat the best classical methods on problems of real interest is an open question. A 2023 study by Lee, Chan and coauthors in Nature Communications, in the sources, looked for evidence of an exponential advantage for ground-state energies and concluded that it “has yet to be found” across chemical space. Two of its reasons are that phase estimation needs a starting state with a good overlap with the true ground state, which simple starting states lose as molecules grow, and that classical methods often scale polynomially on the problems it studied. The lab does not settle this and I do not claim it can.",
        ],
      },
      {
        h: "Worked example: counting configurations",
        p: [
          "For H2 in the lab's basis there are four spin orbitals, written g up, g down, u up and u down, where g is the bonding orbital and u the antibonding one. Two electrons can occupy them in 4 choose 2 = 6 ways. Of those, the ones with one up and one down electron are g up with g down, u up with u down, g up with u down, and u up with g down: four in all. By symmetry only two of them mix with the ground state: the one with both electrons in g and the one with both in u. So the problem that looks like 6 states collapses to a 2 by 2 matrix, which is why the lab can give the exact answer by hand-sized arithmetic.",
          "For LiH in a minimal basis, PySCF's STO-3G basis gives 6 orbitals and 4 electrons, giving 12 qubits and 495 configurations, with 225 of balanced spin. The count grows quickly with each added orbital. The lab's size table gives these numbers and the larger cases.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the exact answer in a small basis as the exact answer to chemistry. The basis limits it.",
          "Assuming each orbital needs a qubit and nothing else. Each spin orbital does, and the circuit to prepare the state is the expensive part.",
          "Comparing energies without the accuracy that chemistry needs. Differences of a millihartree matter.",
          "Reading the size table as a statement that quantum computers solve chemistry. It says only how large the exact problem is.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Why it gets hard tab, read the determinant counts", href: "/quantum-chemistry-lab" },
      { label: "Lab: Bond curve tab, compare Hartree-Fock and the exact energy", href: "/quantum-chemistry-lab" },
      { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    ],
    faq: [
      { q: "What does computing a molecular energy mean?", a: "Finding the lowest energy of the electrons for fixed nuclei, as a function of the nuclear positions." },
      { q: "Why is the exact problem hard?", a: "The number of electron configurations grows as a binomial coefficient in the number of spin orbitals." },
      { q: "What is chemical accuracy?", a: "About one kilocalorie per mole, which is 1.6 millihartree. The O'Malley experiment in the sources uses that definition." },
      { q: "How many qubits does H2 need?", a: "Four, one per spin orbital in the minimal basis, though symmetry allows two." },
      { q: "Will quantum computers beat classical chemistry?", a: "That is open. The lab does not settle it." },
    ],
    related: ["hydrogen-molecule-from-gaussians-to-integrals", "hartree-fock-and-what-it-misses", "from-orbitals-to-qubits-the-jordan-wigner-mapping"],
  },
  {
    slug: "hydrogen-molecule-from-gaussians-to-integrals",
    title: "The hydrogen molecule: from Gaussians to integrals",
    summary: "How a basis set turns the Schrödinger equation into a few numbers, what the overlap, kinetic, attraction and repulsion integrals are, how the lab computes them, and how its values compare with the textbook.",
    minutes: 8,
    sections: [
      {
        h: "A basis turns a continuous problem into a finite one",
        p: [
          "The wave function of an electron is a function in three-dimensional space. To work with it on a computer we write it as a combination of a few chosen functions, the basis. The more functions, the better the description and the more expensive the calculation. The smallest sensible choice for H2 is one function on each hydrogen atom, resembling the 1s orbital. Real orbitals decay like exp(−r), but integrals with them are awkward, so chemists replace each one with a sum of three Gaussians, functions that decay like exp(−a r squared). Three Gaussians with fixed exponents and weights approximate the Slater function well. This is the STO-3G basis, introduced by Hehre, Stewart and Pople in the Journal of Chemical Physics in 1969, as the Wikipedia article in the sources records. The lab uses the exponents 3.42525, 0.62391 and 0.16886 and the weights 0.15433, 0.53533 and 0.44463. PySCF's basis library, used in the check guide, has exactly these numbers for hydrogen. The Wikipedia table gives the same weights with exponents 2.22766, 0.405771 and 0.109818, which are for a Slater function of exponent 1. Multiplying those by 1.24 squared, 1.5376, gives the hydrogen values, so the function used for hydrogen in molecules is a little tighter than that.",
          "A wrong exponent or weight would not crash anything, so the numbers were checked against an independent program. PySCF, a widely used quantum chemistry package, gives a Hartree-Fock energy of −1.116714 hartree at a bond length of 1.4 bohr, about 0.74 angstrom, and so does the lab. The two agree to 10⁻⁸ hartree at every bond length in the tables.",
        ],
      },
      {
        h: "The integrals",
        p: [
          "Four kinds of integral appear, all over the two basis functions, which I call A and B. The overlap S measures how much A and B share space. At 1.4 bohr it is 0.6593. The kinetic energy T measures how strongly the function curves. The nuclear attraction V is the energy of an electron in the field of both nuclei. The sum h = T + V is the one-electron energy. The two-electron integrals (ab|cd) measure the repulsion between a charge density ab and a charge density cd. At 1.4 bohr, h for A with A is −1.1204 and h for A with B is −0.9584. The repulsion of the density of A with itself is 0.7746, of the density of A on one electron against B on the other 0.5697, the mixed one (AB|AA) 0.4441, and the exchange-type one with A and B on both sides 0.2970. PySCF's integral routines give the same numbers, and the largest difference over all the integrals is about 10⁻⁸.",
          "For s-type Gaussians every integral has a closed form with one special function, the Boys function F0, which is an error function in disguise. The lab evaluates it from a series for small and moderate arguments and from its large-argument limit for large ones. I checked it against the error function from SciPy at two arguments, 1 and 5, and the results agree to about 15 digits. The two-electron integrals are sums over 3 to the power 4 = 81 products of Gaussian terms for each of the 16 index combinations.",
        ],
      },
      {
        h: "From two functions to two orbitals",
        p: [
          "Two basis functions make two molecular orbitals. By symmetry, they are the sum and the difference of the two atomic functions, each normalised. The sum, g for gerade, is bonding: electron density piles up between the nuclei. The difference, u for ungerade, is antibonding: it has a node between them. Their coefficients are 1/sqrt(2(1 + S)) and 1/sqrt(2(1 − S)), so the overlap enters the normalisation. No iterative calculation is needed to find them, since symmetry fixes the orbitals, which is unusual and special to this molecule.",
          "Transforming the integrals to the molecular orbitals gives the numbers that matter. At 1.4 bohr, the one-electron energies are −1.2528 for g and −0.4756 for u. The repulsion of two electrons both in g is 0.6746, both in u is 0.6975, one in each is 0.6636, and the exchange integral between g and u is 0.1813. The nuclear repulsion is 1/1.4 = 0.7143. Everything else in the lab is built from these six numbers and the repulsion.",
        ],
      },
      {
        h: "Worked example: the energy of the doubly occupied bonding orbital",
        p: [
          "Put both electrons in g. The energy is twice the one-electron energy plus the repulsion between them plus the nuclear repulsion: 2 × (−1.2528) + 0.6746 + 0.7143 = −1.1167 hartree. That is the Hartree-Fock energy, and it reproduces the textbook value to the digits shown. Put both in u instead and the energy is 2 × (−0.4756) + 0.6975 + 0.7143 = +0.4606. The difference between these two configurations, about 1.58 hartree, is the energy to excite both electrons, and the next guides show how the two mix.",
        ],
        table: "curve",
      },
      {
        h: "What a larger basis would change",
        p: [
          "The lab's basis has one function per atom. Adding more functions per atom, such as a second s-type function of different width and p-type functions that can bend toward the other atom, gives the electrons more freedom, and the energy falls. For H2 at 1.4 bohr, the exact energy in PySCF's large cc-pV5Z basis, with 110 functions, is −1.17422 hartree, 0.0369 hartree below the lab's −1.13728. That gap is about 23 times chemical accuracy. So the lab's absolute numbers are not meant to be compared with experiment. What carries over to larger bases is the structure: the same integrals, the same Hartree-Fock reference, the same correlation problem, only with more orbitals and a larger qubit count. A basis with four orbitals per atom would need 16 spin orbitals for H2, and the number of Pauli terms in its qubit Hamiltonian would be much larger than 15.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting an energy without the basis set. The number depends on it.",
          "Forgetting the nuclear repulsion, which is added to the electronic energy.",
          "Using exponents for a different Slater exponent. The table values already include the factor for hydrogen in a molecule.",
          "Assuming a larger basis changes only the decimals. It changes the correlation energy a great deal.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, R = 1.4, and read the Hartree-Fock energy", href: "/quantum-chemistry-lab" },
      { label: "Lab: slide R to 0.5 and to 6 and watch the nuclear repulsion", href: "/quantum-chemistry-lab" },
      { label: "Guide: Hartree-Fock and what it misses", href: "/quantum-chemistry-lab#hartree-fock-and-what-it-misses" },
    ],
    faq: [
      { q: "What is a basis set?", a: "A finite set of functions in which the electron wave functions are written." },
      { q: "Why Gaussians?", a: "Their integrals have closed forms. Three of them mimic one Slater orbital." },
      { q: "What is STO-3G?", a: "A minimal basis in which each Slater orbital is a sum of three Gaussians." },
      { q: "How was the lab checked?", a: "Against PySCF, which gives the same integrals and energies to about 10⁻⁸, and against an independent Python implementation." },
      { q: "Why is there no iteration?", a: "In H2 the orbitals are fixed by symmetry." },
    ],
    related: ["hartree-fock-and-what-it-misses", "configuration-interaction-the-exact-answer-in-a-small-basis", "reproduce-the-quantum-chemistry-lab-in-python"],
  },
  {
    slug: "hartree-fock-and-what-it-misses",
    title: "Hartree-Fock and what it misses",
    summary: "The mean-field picture in which every electron moves in the average field of the others, how it works for H2 near its equilibrium bond length, why it fails when the bond is stretched, and how the correlation energy is defined.",
    minutes: 8,
    sections: [
      {
        h: "The mean-field picture",
        p: [
          "Hartree-Fock theory pretends that each electron moves independently in the average electric field of all the others. The many-electron wave function is then a single arrangement of orbitals, one electron per spin orbital, and the best orbitals are the ones that give the lowest energy. This is a good first approximation for many molecules near their equilibrium geometry, since the electrons repel one another in an average way that a mean field captures. Chemists call what it misses the correlation energy: the difference between the exact energy in a given basis and the Hartree-Fock energy.",
          "For H2 in the lab's basis, the Hartree-Fock state puts one electron of each spin in the bonding orbital g. The energy is 2 h_gg + (gg|gg) + 1/R, which at R = 1.4 bohr is −1.1167 hartree. The exact energy in the same basis is −1.1373. The correlation energy is −0.0206 hartree, which is 20.6 millihartree or about 12.9 kilocalories per mole, nearly thirteen times chemical accuracy. So even in the molecule's happiest geometry, Hartree-Fock is not accurate enough to be useful for chemistry's finer questions.",
        ],
      },
      {
        h: "What happens when the bond is stretched",
        p: [
          "The failure is worse as the atoms move apart. In the lab's table, the correlation energy is −0.0075 at R = 0.5, −0.0130 at 1.0, −0.0206 at 1.4, −0.0393 at 2.0, −0.0999 at 3.0, and −0.2883 at 6.0 bohr. At 6 bohr the Hartree-Fock energy is −0.6451 and the exact energy is −0.9334. Two separate hydrogen atoms in this basis have energy −0.46658 each, so the exact answer goes to −0.93316, which the lab confirms at R = 10 (−0.93316). The Hartree-Fock curve instead goes to about −0.5960 at R = 10, which is 0.337 hartree, or 212 kilocalories per mole, too high. That is not a small error.",
          "The reason is simple to see. Hartree-Fock keeps both electrons in the bonding orbital, which is a half-and-half mixture of the two atomic functions. Even at large separation the wave function says there is a 50 percent chance that both electrons are on the same atom, giving H plus and H minus, which costs a lot of energy. The true state has one electron on each atom. No single arrangement of orbitals can describe that, because the right description needs two configurations at once: both electrons in g, and both in u, combined with equal weight and opposite sign so that the ionic parts cancel.",
        ],
        table: "curve",
      },
      {
        h: "The weight of the second configuration",
        p: [
          "The lab reports how much of the exact state is the doubly excited configuration, both electrons in the antibonding orbital. At R = 0.5 it is 0.22 percent. At 1.0 it is 0.58 percent, at 1.4 it is 1.27 percent, at 2.0 it is 3.70 percent, at 3.0 it is 15.3 percent, and at 6.0 it is 47.4 percent. It tends to 50 percent as the atoms separate. A weight near zero means Hartree-Fock is nearly right. A weight near one half means that Hartree-Fock is the wrong picture altogether, and chemists call such cases strongly correlated.",
          "The two kinds of correlation have names. The small correction near equilibrium is dynamic correlation, the electrons avoiding one another. The large effect of stretching is static or strong correlation, where more than one configuration is needed even for a qualitative picture. Strong correlation is the case in which the proposals for quantum computers are most interesting, since many classical methods are built on a single reference configuration and handle it badly. The Reiher et al. paper in the sources makes the same point, saying that “molecules with much less than a hundred strongly correlated electrons are already out of reach” of systematically improvable classical methods.",
        ],
      },
      {
        h: "Worked example: how big an error is 20 millihartree",
        p: [
          "At R = 1.4 the correlation energy is −0.02056 hartree. Divide by chemical accuracy of 0.0016 hartree and the ratio is 12.9. A bond dissociation energy computed from Hartree-Fock for this molecule is wrong not by a few percent but by an amount that changes which reactions are favourable. The bond energy in the lab's basis is the energy at long range minus the energy at equilibrium: exact −0.93316 − (−1.13728) = 0.2041 hartree, or about 128 kilocalories per mole. Hartree-Fock gives, using its own energies at R = 1.4 and its separated-atom limit of −0.5960, a value of 0.5207 hartree, more than twice as big. I computed these numbers with the lab and by hand, and a real calculation would use a larger basis, for which the numbers differ.",
        ],
      },
      {
        h: "Why the electrons are not independent",
        p: [
          "Two electrons repel one another with a force that depends on how far apart they are at each instant. A mean field replaces that instantaneous repulsion by an average over where the other electron might be, and so it cannot let one electron dodge the other. In the stretched molecule this matters most, because the correct picture needs one electron on each atom and the mean field cannot enforce that. Many practical methods start from Hartree-Fock and add corrections, which work when the starting point is reasonable and fail when it is not, and the weight of the second configuration in the lab is a direct measure of which case you are in.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing Hartree-Fock is exact for two electrons. It is not: two electrons repel in a correlated way.",
          "Describing the stretched molecule with one configuration and trusting the result.",
          "Mixing up the correlation energy, defined within one basis, with the error against experiment, which also depends on the basis.",
          "Using the energy at one geometry to judge a method. The curve shows the failure.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, R = 0.5 then 3 then 6, and read the antibonding weight", href: "/quantum-chemistry-lab" },
      { label: "Lab: compare the correlation energy in millihartree with chemical accuracy at R = 1.4", href: "/quantum-chemistry-lab" },
      { label: "Guide: Configuration interaction", href: "/quantum-chemistry-lab#configuration-interaction-the-exact-answer-in-a-small-basis" },
    ],
    faq: [
      { q: "What is Hartree-Fock?", a: "A method in which each electron moves in the average field of the others and the state is a single arrangement of orbitals." },
      { q: "What is the correlation energy?", a: "The exact energy in a basis minus the Hartree-Fock energy." },
      { q: "Why does Hartree-Fock fail for a stretched H2?", a: "It forces both electrons into the bonding orbital, which keeps an ionic part that the true state does not have." },
      { q: "What is strong correlation?", a: "A case in which several configurations are needed even for a qualitative description." },
      { q: "How big is the error at equilibrium?", a: "In the lab, about 20.6 millihartree, around 13 times chemical accuracy." },
    ],
    related: ["hydrogen-molecule-from-gaussians-to-integrals", "configuration-interaction-the-exact-answer-in-a-small-basis", "the-variational-principle-and-a-one-angle-circuit"],
  },
  {
    slug: "configuration-interaction-the-exact-answer-in-a-small-basis",
    title: "Configuration interaction: the exact answer in a small basis",
    summary: "How mixing the ground configuration with the doubly excited one gives the exact energy of H2 in the lab's basis, the 2 by 2 matrix behind it, how the mixing grows with bond length, and why this is the benchmark for larger methods.",
    minutes: 8,
    sections: [
      {
        h: "Mixing configurations",
        p: [
          "Instead of insisting on one arrangement of electrons, configuration interaction writes the state as a sum of all arrangements allowed by the symmetry. In the minimal basis for H2 there are two that matter: both electrons in g, which I call D1, and both in u, which I call D2. The other two balanced-spin arrangements, with one electron in each orbital, have the wrong symmetry to mix with them. The state is c1 D1 + c2 D2, and the energy is the lowest eigenvalue of the matrix of the Hamiltonian between D1 and D2.",
          "The matrix has three numbers. H11 is the energy of D1, which is the Hartree-Fock energy, −1.11671 at R = 1.4. H22 is the energy of D2, +0.46058. The off-diagonal element H12 is the exchange integral between g and u, (gu|gu) = 0.18126. Its meaning is the repulsion energy that moves a pair of electrons from g to u together. It is positive, so the lowest state mixes D1 with a small amount of D2 of opposite sign, which lowers the energy. The lab checks all three against a second implementation.",
        ],
      },
      {
        h: "The solution",
        formula: ["E = (H11 + H22)/2 − sqrt( ((H11 − H22)/2)^2 + H12^2 )"],
        p: [
          "For a 2 by 2 symmetric matrix the lowest eigenvalue is the one above, which is an algebraic fact. At R = 1.4 the mean of H11 and H22 is −0.32807, half the difference is −0.78864, and the square root of 0.78864 squared plus 0.18126 squared is 0.80921. So E = −0.32807 − 0.80921 = −1.13728. The lab prints −1.137276, the same to the digits shown, and PySCF's full configuration interaction gives −1.137276 too.",
          "The coefficients follow. At R = 1.4 the ground state is 0.9937 of D1 and −0.1127 of D2, so the weight of D2 is 0.0127, or 1.27 percent, which is the number in the lab's table. As R grows, H22 − H11 shrinks relative to H12 and the mixing grows towards the equal weights of the separated atoms, where the weight of D2 reaches 50 percent.",
        ],
      },
      {
        h: "Why it is called exact, and in what sense",
        p: [
          "The answer is exact for the lab's basis. It is the lowest energy that any state built from these two orbitals and two electrons can have, and no better answer exists in that space. It is not exact for the real molecule, because a bigger basis allows a lower energy. For H2 at 1.4 bohr, the exact energy in PySCF's cc-pV5Z basis is −1.17422 hartree. So the minimal-basis error is about 0.037 hartree. This is a reminder that a small basis fails in its own way, separate from the failure of Hartree-Fock.",
          "The exactness within a basis makes configuration interaction the benchmark. When a new method is tested, its energy is compared with the full answer in the same basis, and the difference is attributed to the method, not to the basis. In the lab the same principle is used: the quantum circuit of the later guides is judged against this number.",
        ],
        table: "curve",
      },
      {
        h: "Worked example: the same calculation at R = 6",
        p: [
          "At 6 bohr, H11 is the Hartree-Fock energy −0.6451, and the exact energy is −0.9334. The correlation energy is −0.2883, which is 14 times its size at R = 1.4, since 0.2883 / 0.0206 = 14. The weight of D2 is 47.4 percent, nearly equal to the weight of D1. In this regime a calculation that kept only D1 would have the wrong answer by a third of a hartree. The mixing is not a small correction. It is the physics. A method that cannot treat several configurations on equal terms cannot describe the dissociation of this simplest of molecules.",
        ],
      },
      {
        h: "What happens in larger systems",
        p: [
          "In a bigger basis the matrix grows with the number of configurations, and with it the cost of finding its lowest eigenvalue. The matrix is sparse and its lowest eigenvalue can be found without storing it, but the vector itself has as many entries as there are configurations, and that is the combinatorial number of the first guide. This is the bottleneck. On a quantum computer the vector is stored in the amplitudes of the qubits, and the question is whether a short circuit can prepare a good approximation to it. For H2 it can, with one angle.",
        ],
      },
      {
        h: "Reading the matrix",
        p: [
          "The 2 by 2 matrix shows a pattern common in quantum mechanics. Two states, D1 at −1.1167 and D2 at +0.4606, are coupled by an element of 0.1813. The coupling pushes the lower level down and the upper level up, by an amount that is large when the two levels are close and small when they are far apart. At R = 1.4 the levels are 1.58 hartree apart, so the shift of the lower one is only 0.0206. At large R the two diagonal elements approach each other relative to the coupling, and the shift grows. The same two-level picture explains the splitting of energy levels in many other systems, and I mention it so that the lab's numbers do not look like a special feature of chemistry. They are the generic behaviour of a coupled pair.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Calling the configuration-interaction energy the true energy of the molecule. It is exact only in the chosen basis.",
          "Including configurations that cannot mix by symmetry and expecting them to change the answer.",
          "Treating the weight of D2 as a probability that the molecule is ionic. It measures a different thing: the mixing needed to remove the ionic part.",
          "Forgetting the nuclear repulsion in H11 and H22.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, R = 1.4, read the weight of the antibonding configuration", href: "/quantum-chemistry-lab" },
      { label: "Lab: R = 6, and compare with the 50 percent limit", href: "/quantum-chemistry-lab" },
      { label: "Guide: The variational principle and a one-angle circuit", href: "/quantum-chemistry-lab#the-variational-principle-and-a-one-angle-circuit" },
    ],
    faq: [
      { q: "What is configuration interaction?", a: "Writing the state as a combination of electron arrangements and finding the lowest energy of that combination." },
      { q: "Why only two configurations for H2?", a: "Symmetry. The others do not mix with the ground state." },
      { q: "Is the answer exact?", a: "Exact in the chosen basis, not for the real molecule." },
      { q: "How is it found?", a: "As the lowest eigenvalue of a 2 by 2 matrix, which has a closed form." },
      { q: "What does the weight of the second configuration tell me?", a: "How far the molecule is from the single-configuration picture of Hartree-Fock." },
    ],
    related: ["hartree-fock-and-what-it-misses", "from-orbitals-to-qubits-the-jordan-wigner-mapping", "the-variational-principle-and-a-one-angle-circuit"],
  },
  {
    slug: "from-orbitals-to-qubits-the-jordan-wigner-mapping",
    title: "From orbitals to qubits: the Jordan-Wigner mapping",
    summary: "How four spin orbitals become four qubits, how creation and annihilation operators turn into matrices, how the Hamiltonian becomes a sum of 15 Pauli strings, and what the coefficients mean.",
    minutes: 8,
    sections: [
      {
        h: "One qubit per spin orbital",
        p: [
          "The simplest way to put a molecule on qubits is to give every spin orbital a qubit. The qubit is 0 if the orbital is empty and 1 if it holds an electron. For H2 in the lab's basis the four spin orbitals are g up, g down, u up and u down, so there are four qubits, and the state of the two-electron ground configuration, both electrons in g, is |1100>. The doubly excited configuration, both in u, is |0011>. Both are among the 16 basis states of four qubits, and the Hamiltonian is a 16 by 16 matrix.",
          "Electrons are fermions, which means that exchanging two of them flips the sign of the wave function. Qubits do not do that. The mapping that builds the sign in is the Jordan-Wigner transformation, which the OpenFermion tutorial and the McClean et al. paper in the sources both describe. To annihilate an electron in orbital j, apply a Z gate to all the qubits before j, which counts the sign from the electrons in front, and then lower qubit j from 1 to 0. Creation is the transpose. The lab builds these as 16 by 16 matrices from Kronecker products and checks that they obey the anticommutation rules of fermions.",
        ],
      },
      {
        h: "Writing the Hamiltonian",
        p: [
          "In second quantisation the electronic Hamiltonian is a sum over pairs of orbitals of the one-electron energy times a creation and an annihilation operator, plus half the sum over quadruples of the two-electron integrals times two creations and two annihilations, plus the nuclear repulsion as a constant. The lab builds it from the six molecular integrals: one-electron energies and four repulsions. The spin structure means that only terms in which spins match survive. Substituting the Jordan-Wigner matrices gives the 16 by 16 matrix directly.",
          "The lowest eigenvalue of this matrix over the whole 16-dimensional space is −1.137276 hartree at R = 1.4, equal to the exact answer of the previous guide. The next eigenvalues, −0.5385 twice, belong to states with one electron, the hydrogen molecular ion in two spin states, and the matrix also contains the zero-electron, three-electron and four-electron sectors. The full qubit Hamiltonian describes them all. Particle number is not fixed by the qubits, which is something an algorithm must watch.",
        ],
      },
      {
        h: "Pauli strings",
        p: [
          "Any 16 by 16 matrix is a sum of products of the four single-qubit matrices I, X, Y and Z, one on each qubit. There are 4 to the power 4 = 256 such strings, and the coefficient of each is the trace of the string times the matrix, divided by 16. For the H2 Hamiltonian only 15 of the 256 coefficients are not zero. They are the identity, four terms with a single Z, six with two Z gates, and four with two X and two Y gates. The lab computes the decomposition and, in an independent Python script, found the same 15 strings with coefficients that agree to 8e-16.",
          "At R = 1.4 bohr the coefficients are these, in hartree, with the qubits numbered 0 to 3 in the order g up, g down, u up, u down. The identity has −0.09816. The single-Z terms are +0.17128 on each g qubit and −0.22304 on each u qubit. The Z-Z terms are +0.16865 between the two g qubits, +0.17437 between the two u qubits, +0.12058 between a g and a u qubit of the same spin, and +0.16589 between a g and a u qubit of opposite spin. The four terms with two X and two Y gates have magnitude 0.04531, two positive and two negative. The equal magnitudes reflect symmetry, and symmetry is what lets published work reduce the problem to two qubits. The O'Malley experiment in the sources used another mapping, Bravyi-Kitaev, in which two of the four qubits never flip for this problem, leaving six terms on two qubits. The lab keeps all four.",
        ],
        table: "qubits",
      },
      {
        h: "What the terms mean",
        list: [
          "The Z terms are diagonal. They count which orbitals are occupied and give the energy of each configuration, including the repulsion between occupied orbitals.",
          "The X and Y terms are the exchange terms. They move a pair of electrons from g to u together and are what makes the ground state a mixture of D1 and D2.",
          "The identity is the offset. It includes the nuclear repulsion and parts of the electron terms.",
          "The number of terms matters on hardware, since each group of commuting terms needs its own set of measurements.",
        ],
      },
      {
        h: "Worked example: the energy of the Hartree-Fock state",
        p: [
          "For the state |1100>, the Z operators on qubits 0 and 1 have the value −1 (those qubits are 1), and on qubits 2 and 3 they have +1. The X and Y strings change the state and have expected value zero. So the energy is the sum of the identity term, −0.09816, the two g single-Z terms, 2 × 0.17128 × (−1) = −0.34256, the two u single-Z terms, 2 × (−0.22304) × (+1) = −0.44608, the g-g term, +0.16865 × (+1), the u-u term, +0.17437 × (+1), and the four mixed pairs, each with value −1, which give −(2 × 0.12058 + 2 × 0.16589) = −0.57294. The total is −0.09816 − 0.34256 − 0.44608 + 0.16865 + 0.17437 − 0.57294 = −1.11672 hartree. That is the Hartree-Fock energy of the lab, −1.116714, to the rounding of five-digit coefficients, so the Pauli terms and the integrals describe the same state.",
          "The check is worth doing for any mapping. The pairing of strings and qubits depends on the qubit ordering, and a hand sum with a wrong ordering gives a plausible wrong number. Comparing with an independent number such as the Hartree-Fock energy catches it.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting the Z strings that carry the fermion signs.",
          "Mixing qubit orderings between the Hamiltonian and the state.",
          "Assuming the qubit Hamiltonian fixes the number of electrons. It does not.",
          "Counting terms for a larger molecule from H2. The check guide counted terms with OpenFermion for chains of hydrogen atoms in the same basis: 15 for 2 orbitals, 185 for 4 and 919 for 6. Going from 2 to 4 orbitals multiplied the count by 12, and from 4 to 6 by 5. A fourth power would give 16 and 5.1, so the growth is close to the fourth power of the number of orbitals once the molecule is not tiny.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Qubit Hamiltonian tab, R = 1.4, read the 15 terms", href: "/quantum-chemistry-lab" },
      { label: "Lab: slide R and watch which coefficients change sign", href: "/quantum-chemistry-lab" },
      { label: "Guide: The variational principle and a one-angle circuit", href: "/quantum-chemistry-lab#the-variational-principle-and-a-one-angle-circuit" },
    ],
    faq: [
      { q: "What is the Jordan-Wigner mapping?", a: "A way to represent fermion operators as products of Pauli matrices, with Z strings that carry the exchange signs." },
      { q: "How many qubits does H2 need?", a: "Four in the straightforward mapping, one per spin orbital." },
      { q: "How many Pauli terms does the H2 Hamiltonian have?", a: "15 in the lab's basis at any bond length, with coefficients that depend on R." },
      { q: "Does the qubit Hamiltonian fix the number of electrons?", a: "No. It acts on all particle-number sectors, and the ground state of the whole matrix happens to have two electrons here." },
      { q: "Can the problem be reduced to fewer qubits?", a: "Yes, using symmetries. The O'Malley experiment in the sources used two qubits for H2." },
    ],
    related: ["configuration-interaction-the-exact-answer-in-a-small-basis", "the-variational-principle-and-a-one-angle-circuit", "measurement-cost-shots-and-chemical-accuracy"],
  },
  {
    slug: "the-variational-principle-and-a-one-angle-circuit",
    title: "The variational principle and a one-angle circuit",
    summary: "Why any trial state gives an energy at or above the true ground energy, how a parameterised circuit and a classical optimiser exploit it, why one angle is enough for H2, and what the energy landscape looks like.",
    minutes: 8,
    sections: [
      {
        h: "The variational principle",
        p: [
          "Take any state of the electrons, however it was obtained, and compute the average energy of the Hamiltonian in that state. The result can never be lower than the true ground-state energy. The reason is that any state is a mixture of the energy eigenstates, and the average energy of a mixture is a weighted average of the eigenvalues, which cannot fall below the smallest. This is the variational principle. It turns the search for the ground state into a minimisation: adjust the trial state until its average energy is as low as possible, and the result is an upper bound that tightens as the trial state improves.",
          "A variational quantum algorithm uses a quantum computer to prepare the trial state and to estimate its energy, and a classical computer to adjust the parameters. The method is called the variational quantum eigensolver. Peruzzo and coauthors, in the sources, demonstrated it on a two-qubit photonic chip for the helium hydride ion, HeH+, and described it as replacing the long coherent evolution of phase estimation by many short ones. The quantum part is a circuit of a few gates with adjustable angles. The measurement part gives the energy as a sum of the averages of Pauli strings, which the previous guide wrote down.",
        ],
      },
      {
        h: "The circuit for H2",
        p: [
          "The ground state of H2 in the lab's basis is a mixture of two configurations, D1 with both electrons in g and D2 with both in u. A trial state with one angle is cos(theta) D1 − sin(theta) D2. At theta = 0 it is the Hartree-Fock state and at larger angles it mixes in D2. The average energy is cos squared times H11 plus sin squared times H22 minus 2 sin cos times H12, which is the algebra of the 2 by 2 problem from the fourth guide. On hardware the state is made by preparing D1 with two X gates and applying a short sequence of gates that rotates the pair of electrons from g to u by the angle. I describe the idea and do not give a gate-level circuit, which I have not built or run.",
          "At R = 1.4 the numbers are H11 = −1.11671, H22 = +0.46058 and H12 = 0.18126. At theta = 0 the energy is H11 = −1.11671. At theta = 0.05 it is −1.13087, at 0.113 it is −1.13728, the minimum, and at 0.2 it is −1.12504. At 0.4 it is −1.00755, well above the Hartree-Fock value. The best angle is 0.113 radians, which has sin squared of 0.0127, the weight of D2 from before. So one number is enough to reach the exact energy.",
        ],
        table: "vqe",
      },
      {
        h: "Why one angle is enough here, and why it is not enough in general",
        p: [
          "H2 in this basis has a two-dimensional active space, so the ground state is one point on a circle, fixed by one angle. In a bigger molecule the space has many more dimensions, and a circuit with a handful of parameters can reach only a small part of it. The ansatz, the form of the circuit, has to be chosen with care. Too simple and it cannot reach the ground state, so the answer is too high. Too complicated and the optimisation becomes hard, since the landscape of the energy against many angles can have flat regions and false minima. McClean and coauthors, in the sources, showed in 2018 that for a broad class of random circuits the variance of the gradient shrinks exponentially with the number of qubits, and called these flat regions barren plateaus. The lab's one-angle landscape has none of this, and it should not suggest that larger cases are as easy.",
        ],
      },
      {
        h: "Worked example: following the optimiser",
        p: [
          "Start at theta = 0 and take small steps along the slope. The slope of the energy at theta = 0 is −2 H12 = −0.36252 per radian, so the energy falls as theta increases. A step of 0.05 gives −1.13087, an improvement of 14 millihartree. From 0.05 the slope is smaller, and the next steps get shorter until the minimum at 0.113. A classical optimiser needs only a handful of energy evaluations here. With noisy evaluations the picture changes: when the scatter of one estimate is 4 millihartree, as in the next guide, two angles whose true energies differ by less than that cannot be reliably told apart, and a simple optimiser wanders near the minimum instead of settling on it. I describe this from the numbers and have not simulated a particular optimiser.",
        ],
      },
      {
        h: "Hardware-efficient and chemistry-inspired circuits",
        p: [
          "There are two broad ways to choose the circuit. A chemistry-inspired circuit builds the trial state from the excitations that chemistry says should matter, such as moving a pair of electrons from g to u, which is what the lab's one angle does. It has few parameters and a clear meaning, and it can need many gates. A hardware-efficient circuit uses the gates that the device does best, in layers with adjustable angles, with no chemical meaning. It is shorter, but it may not conserve the number of electrons and may have a harder landscape. The choice trades the depth of the circuit against the difficulty of the optimisation, and for larger molecules it is an active research question. The McClean et al. paper on variational algorithms in the sources works with the first kind, unitary coupled cluster, and notes that in practice it is usually cut off at pairs of excitations. The lab implements only the first kind.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Calling the variational energy the ground-state energy. It is an upper bound until the trial state reaches the ground state.",
          "Assuming a few-parameter circuit reaches the ground state of a large molecule.",
          "Reading a smooth one-angle curve as evidence about landscapes in many dimensions.",
          "Ignoring measurement noise when the optimiser compares nearby angles.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Variational circuit tab, R = 1.4, move the angle and watch the energy", href: "/quantum-chemistry-lab" },
      { label: "Lab: set the shots to 100 and press Measure again several times", href: "/quantum-chemistry-lab" },
      { label: "Guide: Measurement cost, shots and chemical accuracy", href: "/quantum-chemistry-lab#measurement-cost-shots-and-chemical-accuracy" },
    ],
    faq: [
      { q: "What is the variational principle?", a: "Any trial state has an average energy at or above the ground-state energy." },
      { q: "What does the circuit do?", a: "It prepares a trial state with adjustable angles, and the angles are tuned to lower the measured energy." },
      { q: "Why does one angle suffice for H2?", a: "Because the active space has two configurations, so the ground state is fixed by one angle." },
      { q: "What is the best angle at R = 1.4?", a: "0.113 radians in the lab's basis." },
      { q: "Does this scale to large molecules?", a: "Not automatically. The choice of circuit and the optimisation both get harder." },
    ],
    related: ["configuration-interaction-the-exact-answer-in-a-small-basis", "measurement-cost-shots-and-chemical-accuracy", "reproduce-the-quantum-chemistry-lab-in-python"],
  },
  {
    slug: "measurement-cost-shots-and-chemical-accuracy",
    title: "Measurement cost, shots and chemical accuracy",
    summary: "Why a quantum computer estimates an energy only to a statistical precision, how the number of shots needed grows as the inverse square of the target error, what the lab's term-by-term estimate costs for H2, and how grouping and other tricks change it.",
    minutes: 8,
    sections: [
      {
        h: "An energy is an average of many measurements",
        p: [
          "A quantum computer does not read out an energy. It prepares the state, measures each qubit, and returns a string of zeros and ones. The value of a Pauli string, which is plus or minus one on each run, is averaged over many runs. The more runs, the closer the average gets to the true expectation. The energy is then a weighted sum of such averages, with the coefficients of the previous guides. Each run is a shot, and the number of shots is the main cost of a variational calculation, since the circuit has to be prepared again for every one.",
          "The error of an average of N independent runs of a variable with variance v is the square root of v divided by N. A single Pauli measurement has outcomes plus and minus one with probabilities (1 + p)/2 and (1 − p)/2, where p is the true expectation, so its variance is 1 − p squared. The lab estimates the energy by measuring each of the 14 non-constant Pauli terms separately, each with the same number of shots, and adding up with the coefficients. The variance of the sum is then the sum of the coefficient squared times 1 − p squared, divided by the number of shots. This is my own simple model.",
        ],
      },
      {
        h: "The numbers for H2",
        p: [
          "At the best angle for each bond length, the expected scatter of an energy estimate is about 3.7 to 4.2 millihartree for 1,000 shots per term. At R = 1.4 it is 3.97 millihartree. With 100,000 shots it is a tenth of that, 0.397. I checked the model in two ways. In the lab's own code, with its random generator seeded at 12345, 400 repeated estimates at 1,000 shots had a standard deviation of 4.06 millihartree and a mean of −1.13719 against the exact −1.13728. In an independent Python script with a different random generator, 300 repeats gave 3.78 millihartree at 1,000 shots and 0.39 at 100,000, and means of −1.13750 and −1.13726. A third run, in the check guide's script, gave 3.72, 1.31 and 0.38 millihartree at 1,000, 10,000 and 100,000 shots. All are within the sampling error of the formula, which for a scatter estimated from 300 to 400 repeats is about 4 percent.",
          "Chemical accuracy is about 1.6 millihartree. The scatter at 1,000 shots is 2.5 times too large. Because the error falls as one over the square root of the shots, getting from 3.97 to 1.6 needs (3.97/1.6) squared = 6.2 times more shots, about 6,200 per term, and getting to 0.16 millihartree, ten times better, needs a hundred times more, 620,000. A single energy estimate for one angle needing 14 terms times 6,200 shots is about 87,000 runs. An optimiser needs many such estimates.",
        ],
        table: "vqe",
      },
      {
        h: "What reduces the cost",
        list: [
          "Grouping. Pauli strings that commute can be measured at the same time, in the same runs. Qiskit's grouping, run in the check guide, puts the 14 non-identity terms of H2 into 5 groups that each need one measurement setting: all 10 terms made of Z gates together, and each of the 4 terms with X and Y gates on its own. Allowing more general commuting groups, which need extra gates before the readout, gives 2. The lab does not group, and its cost is therefore an upper bound for this method.",
          "Smarter allocation. Terms with larger coefficients deserve more shots. The best allocation puts shots in proportion to the size of each coefficient times its standard deviation.",
          "Using the symmetry to reduce the number of terms and the number of qubits.",
          "Better estimators. Classical shadows, from Huang, Kueng and Preskill in the sources, use random measurements so that order log M of them predict M different properties of the state.",
        ],
      },
      {
        h: "Worked example: how long would it take",
        p: [
          "Suppose one shot, including preparation and readout, takes 100 microseconds, a figure I use only for illustration. An estimate with 6,200 shots on each of 14 terms is 86,800 shots, or 8.7 seconds. An optimiser that needs 100 energy evaluations then takes about 15 minutes for H2 at chemical accuracy. That is for the smallest molecule. For a molecule with many orbitals the number of Pauli terms grows close to the fourth power of the number of orbitals, as the hydrogen-chain counts in the Jordan-Wigner guide show, and the coefficients and variances change, so the measurement cost can grow steeply. The McClean et al. paper in the sources writes the expected number of state preparations as the number of terms times the sum of their variances, divided by the square of the target error. That is the same scaling as the lab's model, and it is why the cost grows with both the number of terms and the accuracy wanted.",
        ],
      },
      {
        h: "What the model leaves out",
        list: [
          "Hardware noise. Real gates and readout have errors, and the measured averages are biased, not just scattered.",
          "The cost of finding the best angle, which needs many estimates at different angles.",
          "Correlations between measurements when terms are grouped.",
          "Error mitigation methods, which aim to remove part of the bias at the price of more shots. The lab does not model them.",
        ],
      },
      {
        h: "Shots against circuit runs",
        p: [
          "A subtle point is that a measurement is only as good as the state it measures. If the circuit has errors, the state is not the intended one, and the energy is biased no matter how many shots are taken. The shot count can be made as large as one likes, while the bias stays. This is why the O'Malley experiment in the sources reports its errors against exact values, (8 ± 5) × 10⁻⁴ hartree in the dissociation energy for the variational method and (1 ± 1) × 10⁻² for phase estimation, and why the lab separates the two ideas: the scatter is a statistical matter that more shots cure, and the bias is a hardware matter that more shots do not.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing more shots remove all error. They remove only the statistical part.",
          "Forgetting that halving the error needs four times the shots.",
          "Comparing the lab's separate-term cost with a grouped one as if they were the same method.",
          "Taking the 87,000 runs for H2 as typical. It is the smallest case.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Variational circuit tab, set the shots to 1000 and read the scatter", href: "/quantum-chemistry-lab" },
      { label: "Lab: raise the shots until the line for 1.6 millihartree shows a number near 1", href: "/quantum-chemistry-lab" },
      { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    ],
    faq: [
      { q: "What is a shot?", a: "One run of the circuit followed by one measurement of the qubits." },
      { q: "How does the error scale with shots?", a: "As one over the square root of the number of shots." },
      { q: "What is chemical accuracy in these units?", a: "About 1.6 millihartree." },
      { q: "How many shots does H2 need in the lab's model?", a: "About 6,200 per term for 1.6 millihartree at R = 1.4." },
      { q: "Can the cost be reduced?", a: "Yes, by grouping commuting terms, better allocation and symmetry. The lab does not." },
    ],
    related: ["the-variational-principle-and-a-one-angle-circuit", "from-orbitals-to-qubits-the-jordan-wigner-mapping", "reproduce-the-quantum-chemistry-lab-in-python"],
  },
  {
    slug: "reproduce-the-quantum-chemistry-lab-in-python",
    title: "Reproduce the quantum chemistry lab in Python with NumPy",
    summary: "A script that computes the H2 integrals from Gaussians, the Hartree-Fock and exact energies, the 15-term qubit Hamiltonian and the one-angle energy with sampled measurements, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab computes its integrals, energies and qubit Hamiltonian in TypeScript with closed-form formulas for Gaussian functions. A mistake in a formula, such as a missing factor in one integral, would change the energies a little and would be hard to see by eye. The check is to write the same calculation again, independently, with NumPy and SciPy, and compare. I did that for the six bond lengths in the table. The Hartree-Fock energy, the exact energy, the correlation energy and the six molecular-orbital integrals agree to a largest difference of 3e-14. The 16 by 16 qubit Hamiltonian built in the second implementation has the same lowest eigenvalue, −1.137276, and the same 15 nonzero Pauli strings, with coefficients agreeing to 8e-16.",
          "A second kind of check uses programs written by other people. PySCF, a widely used quantum chemistry package, computes the overlap, the one-electron and repulsion integrals, the Hartree-Fock energy and the exact energy for H2 in the same basis, and OpenFermion builds the qubit Hamiltonian from PySCF's integrals. The check guide compares them with the lab at twelve bond lengths. The largest difference in an energy is about 10⁻⁸ hartree, and OpenFermion gives the same 15 Pauli terms.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "chem_demo.py", code: DEMO, note: "Needs NumPy and SciPy. Runs in under a minute." }],
      },
      {
        h: "Output from one run",
        p: [
          "This is the output from running the script for this guide. The first part has no random numbers. The last two lines use a fixed seed, so a rerun with the same library versions gives the same numbers. The whole script takes under a minute.",
        ],
        code: [{ title: "Output", code: OUT }],
      },
      {
        h: "How to read it",
        list: [
          "Energies: the six bond lengths give the same Hartree-Fock, exact and correlation energies as the lab's table, and the weight of the doubly excited configuration rises from 0.22 percent to 47.35 percent.",
          "Qubit Hamiltonian: 15 Pauli terms and a lowest eigenvalue of −1.137276, equal to the exact energy.",
          "Circuit: the best angle is 0.113 radians, the energy there is −1.137276, and the Hartree-Fock energy at angle zero is −1.116714.",
          "Sampling: 1,000 shots per term give a scatter of 3.78 millihartree over 300 repeats, against the model's 3.97. 100,000 shots give 0.39, against 0.397. The difference at 1,000 shots is about 1.2 standard errors of a scatter estimated from 300 repeats, which is ordinary.",
        ],
      },
      {
        h: "How the blocks fit together",
        p: [
          "The first block computes the integrals over the six-term sums of Gaussians. The function F0 stands for the Boys function. It is the only special function needed and SciPy supplies it through the error function. The transformation to the molecular orbitals uses the symmetric and antisymmetric combinations with the overlap in their normalisation, and einsum applies it to all four indices of the repulsion integrals at once. The second block builds the 2 by 2 matrix and diagonalises it. The third builds the 16 by 16 Hamiltonian from creation and annihilation matrices and expands it in Pauli strings. The fourth makes the one-angle state from two basis vectors of the 16-dimensional space, finds the best angle by scanning, and samples each Pauli term from a binomial distribution with the correct probability.",
          "The blocks use different routes to the same energy: the 2 by 2 matrix and the 16 by 16 matrix. Their agreement, to six decimals, is itself a check on the Jordan-Wigner construction, since the large matrix knows nothing about the simplification by symmetry that the small one uses. A mistake in a sign of one creation operator would show up as a different lowest eigenvalue.",
        ],
      },
      {
        h: "What the script does not show",
        p: [
          "It does not run a circuit. The state is a vector of 16 numbers, and the circuit is only described in words. It does not model noise in gates or readout. It does not go beyond H2 in a minimal basis, because the integrals are hand-coded for s-type Gaussians on a line, and a larger molecule needs a proper integral library, which I did not use. The agreement shows that the lab's arithmetic is right. It says nothing about how a quantum computer would perform on a bigger molecule.",
        ],
      },
      {
        h: "Worked example: changing the script",
        list: [
          "Change the list of bond lengths to a finer grid and plot the exact energy to find the minimum. The check guide does this with PySCF and a minimiser. In the lab's basis the exact curve is lowest at 1.389 bohr, 0.735 angstrom, with an energy of −1.137306, and in the larger cc-pVQZ basis at 1.402 bohr, 0.742 angstrom.",
          "Replace the shot counts by 10,000 and compare the scatter with the model, which predicts about 1.26 millihartree. The check guide's script did this and got 1.31 over 300 repeats.",
          "Change the angle to a few values and compare the energy from the sampled estimate with the exact curve. The sampling error should follow the model at each angle.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Reading agreement as evidence about quantum advantage. It checks the arithmetic only.",
          "Comparing a scatter estimated from 300 repeats with the model to three digits. The estimate itself has a few percent of error.",
          "Using the hand-coded integrals for anything but H2 in this basis.",
          "Forgetting that the basis limits the answer: a larger basis gives a lower energy.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, compare with the first six lines of output", href: "/quantum-chemistry-lab" },
      { label: "Lab: Qubit Hamiltonian tab, check the 15 terms", href: "/quantum-chemistry-lab" },
      { label: "Guide: Measurement cost, shots and chemical accuracy", href: "/quantum-chemistry-lab#measurement-cost-shots-and-chemical-accuracy" },
    ],
    faq: [
      { q: "Do I need a chemistry package?", a: "No. The script uses NumPy and SciPy for the error function only." },
      { q: "How long does it take?", a: "Under a minute." },
      { q: "Will I get the same numbers?", a: "The energies, yes. The sampled lines depend on the seed and library versions." },
      { q: "Why also check with PySCF?", a: "It was written by other people for other purposes, so a mistake in the lab's formulas is unlikely to be repeated there." },
      { q: "Can I use it for other molecules?", a: "No. It is written for H2 in a minimal basis." },
    ],
    related: ["measurement-cost-shots-and-chemical-accuracy", "hydrogen-molecule-from-gaussians-to-integrals", "from-orbitals-to-qubits-the-jordan-wigner-mapping"],
  },
  {
    slug: "check-the-chemistry-lab",
    title: "Checking every number against PySCF, OpenFermion and Qiskit",
    summary: "Two scripts, one that runs the lab's own engine and one that recomputes every integral, energy and Pauli term with established chemistry and quantum libraries, what they agreed on, and which sentences changed as a result.",
    minutes: 11,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number in this lab comes from a short TypeScript engine that runs in your browser. It computes Gaussian integrals from closed-form formulas, builds the 2 by 2 problem for two electrons, turns the Hamiltonian into Pauli strings and samples measurements. A missing factor of two in one integral, an orbital with the wrong sign or a Pauli string read in the wrong qubit order would not crash anything. It would print a slightly wrong table, and the text around it would repeat the mistake. So on 17 December 2026 I ran two scripts.",
          "The first, check_lab.mjs, compiles the lab's own engine with the TypeScript compiler and runs it for every bond length the tables use. It prints the Boys function, the integrals over the atomic functions at 1.4 bohr, the energies along the curve, the integrals over the molecular orbitals, the Pauli terms, the best angle of the one-angle circuit and the scatter of sampled energies, and saves them all to a file called lab.json.",
          "The second, check_python.py, reads that file and recomputes each number with programs written by other people for other purposes. It uses PySCF 2.15 for the basis set, the integrals, Hartree-Fock and the exact energy, OpenFermion 1.8 for the Jordan-Wigner mapping, Qiskit 2.6 for grouping the Pauli terms, and NumPy and SciPy for the rest. None of these shares code with the lab, so a mistake in the lab's formulas is unlikely to be repeated in them.",
        ],
      },
      {
        h: "The lab's engine, run outside the browser",
        p: [
          "The script compiles the engine file by file and imports it as ordinary JavaScript. It does not use the page or the sliders, only the functions they call. The output is short, and every line in it appears somewhere in the tables or the text.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the repository with Node 20 and the TypeScript package installed. Writes lab.json for the second script." },
          { title: "Output of check_lab.mjs", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The second script works through the lab in order. First the Boys function, compared with its closed form in terms of the error function. Then the basis: PySCF's own library entry for hydrogen in STO-3G. Then the integrals over the two atomic functions at 1.4 bohr, from PySCF's integral routines. Then, at each of the twelve bond lengths, a self-consistent Hartree-Fock calculation and a full configuration interaction in PySCF, with the molecular-orbital integrals transformed by PySCF. Then the qubit Hamiltonian, built by OpenFermion from PySCF's integrals, compared term by term with the lab's. Then the grouping of terms in Qiskit, a sampling check with NumPy's random generator, the size counts, the term counts for longer hydrogen chains, three larger basis sets and the position of the minimum.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Needs PySCF, OpenFermion, Qiskit, NumPy and SciPy. Run as python3 check_python.py lab.json. The large-basis calculations take most of the two to three minutes." },
          { title: "Output of check_python.py", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "Basis set: PySCF's STO-3G entry for hydrogen has exactly the lab's exponents, 3.42525091, 0.62391373 and 0.1688554, and weights, 0.15432897, 0.53532814 and 0.44463454.",
          "Boys function: the lab's series agrees with the error-function form to 3 × 10⁻¹⁶.",
          "Integrals at 1.4 bohr: overlap 0.6593, one-electron integrals −1.1204 and −0.9584, repulsion integrals 0.7746, 0.5697, 0.4441 and 0.2970, the same in both programs. The largest difference over all the integrals is 1.4 × 10⁻⁸.",
          "Energies: at all twelve bond lengths, from 0.5 to 10 bohr, the Hartree-Fock and exact energies agree to 10⁻⁸ hartree. At 1.4 bohr both programs give −1.116714 and −1.137276.",
          "The weight of the doubly excited configuration agrees to 2 × 10⁻⁹: 1.27 percent at 1.4 bohr, 47.35 percent at 6 bohr and 49.98 percent at 10 bohr.",
          "Separated atoms: PySCF gives −0.46658 hartree for one hydrogen atom in this basis, so two atoms have −0.93316, which is where the exact curve flattens out. Hartree-Fock instead keeps rising, to −0.5960 at 10 bohr.",
          "Qubit Hamiltonian: OpenFermion produces the same 15 Pauli strings as the lab at six bond lengths, with coefficients that agree to 2 × 10⁻⁷. Its lowest eigenvalue at 1.4 bohr is −1.1373, the exact energy, in the sector with two electrons.",
          "One-angle circuit: the best angle at 1.4 bohr is 0.1130 radians and the energy there equals the exact energy to 10⁻¹⁶.",
          "Sizes: the configuration counts in the size table match the binomial coefficients exactly, and PySCF's STO-3G basis gives the lab's orbital and electron counts for H2, LiH, H2O and N2.",
        ],
      },
      {
        h: "What changed because of the check",
        p: [
          "Before this check, several sentences in the guides compared the lab with textbook values that I had not looked up in the book itself. The comparisons happened to be right, but a comparison with a number nobody looked up is not a check. They now compare with PySCF, and each such sentence says so.",
          "Three statements were sharpened. The size of a 50-orbital, 50-electron problem was given as of order 10^28. The full count is 1.0 × 10^29, and 1.6 × 10^28 is the count with balanced spin, so the text now gives both. The claim that the number of Pauli terms grows as the fourth power of the number of orbitals was something I had not tested. The check builds the qubit Hamiltonian for chains of two, four and six hydrogen atoms and finds 15, 185 and 919 terms. Two of the ratios are 12 and 5, against 16 and 5.1 for a fourth power, which supports the claim once the molecule is not tiny. And the statement that the 15 terms fall into a few commuting groups now has a number: Qiskit finds 5 groups that each need one measurement setting, and 2 if more general groups are allowed.",
          "Two numbers that had been described as untested are now tested. The minimum of the exact curve in the lab's basis is at 1.389 bohr, 0.735 angstrom, with an energy of −1.137306 hartree, and the scatter at 10,000 shots is 1.31 millihartree over 300 repeats, against 1.255 from the model.",
          "One number in the measurement guide was replaced. It reported a scatter of 3.94 millihartree from 400 repeats in the lab's code, from a run whose random seed was not recorded. The run in this check seeds the lab's generator at 12345 and gets 4.06, with a mean of −1.13719, so anyone can reproduce it. Both are within the sampling error of the model's 3.97.",
        ],
      },
      {
        h: "How large is the basis-set error, really",
        p: [
          "The lab warns that its basis is too small for real chemistry. The check puts a number on it. PySCF's correlation-consistent basis sets, cc-pVTZ, cc-pVQZ and cc-pV5Z, have 28, 60 and 110 functions for H2, against the lab's 2. At 1.4 bohr their exact energies are −1.17233, −1.17380 and −1.17422 hartree. The values settle as the basis grows, and the last one is 0.0369 hartree below the lab's −1.13728, about 23 times chemical accuracy.",
          "The minimal basis makes Hartree-Fock look worse than it is, too. In cc-pV5Z the Hartree-Fock energy is −1.13361, so Hartree-Fock in the large basis is already lower than the exact answer in the small one. The correlation energy there is −0.0406 hartree, about twice the lab's −0.0206. The shape of the story the lab tells is right, and its numbers are not the molecule's numbers.",
          "The bond length moves very little. In cc-pVQZ the exact curve is lowest at 1.402 bohr, 0.742 angstrom, against 1.389 bohr in the lab's basis. Minimal bases often get geometries roughly right and energies wrong, and H2 is an example.",
        ],
      },
      {
        h: "What the check cannot show",
        p: [
          "Agreement between programs shows that the arithmetic is right. It does not show that the physics is complete. Both programs make the same physical approximations: fixed nuclei, no relativity, and the same small basis. If the lab's model were wrong in a way that every quantum chemistry program shares, this check would not notice.",
          "It also says nothing about hardware. The sampling model assumes perfect gates and perfect readout, and only counts the statistical scatter from a finite number of shots. Real devices add bias that no number of shots removes, as the measurement guide explains. And none of this is evidence for or against a quantum advantage in chemistry. H2 in this basis is a 2 by 2 matrix, which a pocket calculator diagonalises.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, R = 1.4, compare with the energies above", href: "/quantum-chemistry-lab" },
      { label: "Lab: Qubit Hamiltonian tab, count the terms in each group", href: "/quantum-chemistry-lab" },
      { label: "Guide: Measurement cost, shots and chemical accuracy", href: "/quantum-chemistry-lab#measurement-cost-shots-and-chemical-accuracy" },
    ],
    faq: [
      { q: "Why PySCF?", a: "It is a widely used open-source quantum chemistry package written by other people, so it shares no code with the lab. Its integrals and energies are an independent check." },
      { q: "How close did the two programs agree?", a: "To about 10⁻⁸ hartree for energies and integrals, and 2 × 10⁻⁷ for the Pauli coefficients." },
      { q: "Did the check find a mistake?", a: "No wrong number in the tables. It replaced comparisons with textbook values that had not been looked up, sharpened the 10^28 count, and tested two claims that had been untested." },
      { q: "How wrong is the minimal basis?", a: "At 1.4 bohr the exact energy in cc-pV5Z is 0.037 hartree lower, about 23 times chemical accuracy." },
      { q: "Can I run it myself?", a: "Yes. Both scripts are printed above with their output, and they run in a few minutes." },
    ],
    related: ["reproduce-the-quantum-chemistry-lab-in-python", "hydrogen-molecule-from-gaussians-to-integrals", "measurement-cost-shots-and-chemical-accuracy"],
  },
  {
    slug: "what-the-sources-say-about-chemistry",
    title: "What the sources say about quantum chemistry on quantum computers",
    summary: "The papers and pages behind this lab, opened and read: what each one reports, what the lab borrows from it, and where its results differ from the lab's small example.",
    minutes: 9,
    sections: [
      {
        h: "How this list was made",
        p: [
          "Each source below was opened on 17 December 2026, and the summary says what I read: the abstract, a section or a table. Where I quote, the words are the source's. The list is short on purpose. It covers the claims the lab makes about chemistry, about variational and phase-estimation methods, and about cost, and nothing the lab does not use.",
          "Two works that the earlier version of this page cited without opening them are no longer cited. One is the textbook by Szabo and Ostlund, whose values for H2 the lab had been compared with. That comparison is now made against PySCF, as the check guide explains. The other is the 1928 paper by Jordan and Wigner. The mapping that carries their names is described here through the OpenFermion tutorial and the McClean et al. paper, both of which I opened.",
        ],
      },
      {
        h: "Chemical accuracy and units",
        p: [
          "The O'Malley experiment defines chemical accuracy as an energy error of 1.6 × 10⁻³ hartree, and says this equals 1 kcal/mol and 0.043 eV. NIST's Computational Chemistry Comparison and Benchmark Database gives one hartree as 627.5 kcal/mol, 2625.5 kJ/mol and 27.211 eV. The lab uses 1/627.5095 hartree for one kilocalorie per mole, which is 1.594 millihartree, and rounds it to 1.6 in the text.",
          "Not every paper uses the same target. Reiher and coauthors, in their estimate for nitrogenase, aim for 0.1 millihartree for quantitatively accurate results and 1 millihartree for qualitatively accurate ones. A target ten times tighter costs a hundred times more shots in a sampled estimate, which is why the choice matters.",
        ],
      },
      {
        h: "The basis set",
        p: [
          "The Wikipedia article on STO-nG basis sets records that the family was introduced by Hehre, Stewart and Pople in the Journal of Chemical Physics in 1969, and that n is the number of Gaussian functions fitted to each Slater function. Its table gives the STO-3G weights 0.154329, 0.535328 and 0.444635 with exponents for a Slater function of exponent 1. The lab's hydrogen exponents are those numbers multiplied by 1.24 squared, 1.5376. PySCF's basis library, used in the check guide, has the same hydrogen values as the lab.",
        ],
      },
      {
        h: "The first variational experiments",
        p: [
          "Peruzzo and coauthors introduced the variational eigenvalue solver on a photonic chip that worked on two qubits. Their molecule was the helium hydride ion, HeH+, in a minimal basis, not H2. They measured each Pauli term of the Hamiltonian separately and summed the weighted results on a classical computer, as the lab does, and reported that more than 96 percent of their data were within chemical accuracy of the theoretical values. The paper describes the method as one that \"replaces the long coherent evolution required by QPE by many short coherent evolutions\", which is the reason variational methods are aimed at devices without error correction.",
          "O'Malley and coauthors, at Google with Martinis as senior author, ran both a variational method and phase estimation for H2 on superconducting qubits. They used the STO-6G basis and the Bravyi-Kitaev mapping, in which two of the four qubits never flip for this problem, so the Hamiltonian became six terms on two qubits. Their trial state had one parameter, from unitary coupled cluster, like the lab's one angle. The variational experiment found the dissociation energy with an error of (8 ± 5) × 10⁻⁴ hartree, within chemical accuracy. Phase estimation gave (1 ± 1) × 10⁻² hartree, which the authors attribute mainly to using a single Trotter step.",
        ],
      },
      {
        h: "Theory of the variational method",
        p: [
          "McClean, Romero, Babbush and Aspuru-Guzik set out the framework. They write the trial state as a unitary coupled cluster state and note that in practice one often stops at pairs of excitations. They map fermions to qubits with the Jordan-Wigner transformation and observe that, because the mapping is not local, an operator on one orbital can involve every qubit. And they estimate the number of state preparations as the number of terms times the sum of the variances of the terms, divided by the square of the target error. The lab's measurement model is the same formula, applied to H2.",
          "The OpenFermion tutorial on the Jordan-Wigner and Bravyi-Kitaev transforms gives the mapping explicitly: an annihilation operator on mode p becomes (X + iY)/2 on qubit p times Z on every qubit before it, and each qubit holds the occupation of its orbital. It warns that the last mode's operator acts on all the qubits, and explains that the Bravyi-Kitaev mapping reduces the weight to order log N.",
        ],
      },
      {
        h: "Difficulties: training and measurement",
        p: [
          "McClean, Boixo, Smelyanskiy, Babbush and Neven, in Nature Communications in 2018, showed that for a broad class of random parameterised circuits the gradient of the energy averages to zero and its variance shrinks exponentially with the number of qubits. They called the flat regions barren plateaus, and suggested structured starting points, such as those from chemistry, as a remedy. The lab's one-angle landscape is far too small to show this.",
          "Huang, Kueng and Preskill introduced classical shadows, a way to build a classical description of a state from random measurements. Their abstract says that order log M measurements suffice to predict M different functions of the state, independent of the size of the system. For chemistry this is one of several ways to reduce the measurement cost that the lab's term-by-term model ignores.",
        ],
      },
      {
        h: "Phase estimation and fault-tolerant estimates",
        p: [
          "Aspuru-Guzik, Dutoi, Love and Head-Gordon, in Science in 2005, simulated phase estimation for water and lithium hydride and found that the number of qubits grows linearly with the number of basis functions and the number of gates polynomially with the number of qubits. Their abstract states the motivation plainly: exact energies take exponential time on a classical computer and polynomial time with quantum algorithms.",
          "Reiher, Wiebe, Svore, Wecker and Troyer estimated what phase estimation would need for the FeMoco cluster of nitrogenase, the enzyme that turns nitrogen into ammonia. One of their models has 54 electrons in 54 orbitals, far beyond the 18 electrons in 18 orbitals that they give as the practical limit of exact diagonalisation. For 0.1 millihartree their serial approach needs about 111 logical qubits and about 10¹⁵ T gates, and would take about 130 days. These are logical qubits. With the surface code, their error-correction table puts the total at about 230,000 physical qubits for an error rate of 10⁻⁹ per gate, about 1.2 million for 10⁻⁶, and about 180 million for 10⁻³.",
        ],
      },
      {
        h: "A note of caution",
        p: [
          "Lee, Chan and coauthors, in Nature Communications in 2023, asked whether there is evidence of an exponential quantum advantage for ground-state energies across chemistry, and concluded that such evidence \"has yet to be found\". Two of their reasons bear on this lab. Phase estimation needs a starting state that overlaps well with the true ground state, and the number of repetitions grows as a power of one over that overlap, while simple starting states lose overlap quickly as molecules grow. And classical methods often scale polynomially on the problems they studied. They suggest assuming that exponential speedups are not generally available, while polynomial speedups may be.",
          "The lab's stretched H2 shows the overlap problem in miniature. At 6 bohr the Hartree-Fock configuration has only 52.65 percent of the exact state, and at 10 bohr about half. A phase-estimation run started from Hartree-Fock there would find the ground state only about half the time.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, slide R to 6 and read the weight of the second configuration", href: "/quantum-chemistry-lab" },
      { label: "Lab: Why it gets hard tab, compare the counts with the 54-orbital example", href: "/quantum-chemistry-lab" },
      { label: "Guide: The variational principle and a one-angle circuit", href: "/quantum-chemistry-lab#the-variational-principle-and-a-one-angle-circuit" },
    ],
    faq: [
      { q: "Was the first variational experiment on H2?", a: "No. Peruzzo and coauthors used the helium hydride ion, HeH+, on a two-qubit photonic chip." },
      { q: "What is chemical accuracy?", a: "1.6 × 10⁻³ hartree, which is 1 kcal/mol, as defined in the O'Malley paper." },
      { q: "How many qubits would a hard molecule need?", a: "Reiher and coauthors estimate about 111 logical qubits for one FeMoco model, which means far more physical qubits after error correction." },
      { q: "Is a quantum advantage in chemistry proven?", a: "No. Lee and coauthors found that evidence for an exponential advantage in ground-state chemistry has yet to be found." },
      { q: "Why are some classic works not cited?", a: "Only sources I opened are cited. The textbook values are replaced by a PySCF comparison, and the Jordan-Wigner mapping is cited through sources I read." },
    ],
    related: ["why-chemistry-is-the-natural-quantum-problem", "the-variational-principle-and-a-one-angle-circuit", "check-the-chemistry-lab"],
  },
];

export function getGuide(slug: string): ChGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
