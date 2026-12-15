import type { Reference } from "@/lib/content/gatesGuide";

export const TROTTER_REVIEWED = "15 December 2026";

export type TSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "model" | "order" | "error" | "bound" | "cost";
};

export type TrotterGuide = {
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
  { label: "S. Lloyd, “Universal Quantum Simulators”, Science 273, 1073–1077 (23 August 1996)", url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf", note: "Read as the copy posted on an MIT course page. Used for Feynman's 1982 conjecture as Lloyd states it, the claim that any local quantum system can be simulated, the product of short exponentials with commutator error terms that shrink with the number of slices, and the scaling: a number of steps proportional to N for N variables with a local Hamiltonian, against exponential in N classically. The equations in that copy are scanned, so no coefficient is quoted from it." },
  { label: "H. F. Trotter, “On the product of semi-groups of operators”, Proceedings of the American Mathematical Society 10, 545–551 (1959)", url: "https://www.doi.org/10.1090/S0002-9939-1959-0108732-6", note: "Only the bibliographic page was opened. Cited as the paper the formula is named after, not for any statement in it." },
  { label: "N. Hatano and M. Suzuki, “Finding exponential product formulas of higher orders”, arXiv:math-ph/0506007", url: "https://arxiv.org/pdf/math-ph/0506007", note: "Used for the review of the Suzuki–Trotter decomposition, the second-order correction (1/2)x²[A, B] of the plain product, the fourth-order formula S₂(sx)² S₂((1 − 4s)x) S₂(sx)² with 4s³ + (1 − 4s)³ = 0, and its reference list, which gives Suzuki's fractal decomposition papers as Phys. Lett. A 146, 319 (1990) and J. Math. Phys. 32, 400 (1991). Those two papers were not opened." },
  { label: "D. W. Berry, G. Ahokas, R. Cleve and B. C. Sanders, “Efficient quantum algorithms for simulating sparse Hamiltonians”, arXiv:quant-ph/0508139", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0508139", note: "Used for the recursion S₂ₖ(λ) = [S₂ₖ₋₂(pₖλ)]² S₂ₖ₋₂((1 − 4pₖ)λ) [S₂ₖ₋₂(pₖλ)]² with pₖ = (4 − 4^(1/(2k−1)))⁻¹, the count of 2(m − 1)5^(k−1) + 1 exponentials per step of S₂ₖ for m terms, and the bound of 2m5^(2k)(mτ)^(1+1/2k)/ε^(1/2k) exponentials for the whole simulation." },
  { label: "A. M. Childs, Y. Su, M. C. Tran, N. Wiebe and S. Zhu, “Theory of Trotter error with commutator scaling”, arXiv:1912.08854, Phys. Rev. X 11, 011020 (DOI 10.1103/PhysRevX.11.011020)", url: "https://arxiv.org/abs/1912.08854v2", note: "Used for the definition of S₂ and S₂ₖ with uₖ = 1/(4 − 4^(1/(2k−1))) (their Eq. 14), the statement that their bound depends on nested commutators of the summands, the remark that the analysis reproduces known tight bounds for first and second order, the O(‖[B, A]‖t²) error of the Lie–Trotter formula, and the statement that product formulas can nearly optimally simulate lattice systems with geometrically local interactions. The journal volume is taken from the DOI on the arXiv page." },
  { label: "A. M. Childs, D. Maslov, Y. Nam, N. J. Ross and Y. Su, “Toward the first quantum simulation with quantum speedup”, arXiv:1711.10980", url: "https://ar5iv.arxiv.org/html/1711.10980", note: "Used for the benchmark: a Heisenberg chain with a random field along z, periodic boundary, h = 1, t = n and error 10⁻³; the result that segmented quantum signal processing beats product formulas with proven bounds by about an order of magnitude in CNOT count; that product formulas with error bounds found by simulation are cheaper still, by two to three orders of magnitude over the proven bounds, with fourth and sixth order best; and that the proven bounds are far from tight." },
  { label: "E. Campbell, “A random compiler for fast Hamiltonian simulation”, arXiv:1811.08017", url: "https://ar5iv.arxiv.org/html/1811.08017", note: "Used for qDRIFT: H = Σ hⱼHⱼ, λ = Σ hⱼ, each gate exp(iτHⱼ) drawn with probability hⱼ/λ, τ = tλ/N, total error about 2λ²t²/N so N = 2λ²t²/ε, a gate count independent of the number of terms, and the remark that the cost grows like t² while higher-order Trotter grows roughly like t." },
  { label: "G. H. Low and I. L. Chuang, “Optimal Hamiltonian simulation by quantum signal processing”, arXiv:1606.02685, DOI 10.1103/PhysRevLett.118.010501", url: "https://arxiv.org/abs/1606.02685", note: "Used for the query complexity O(td‖H‖max + log(1/ε)/log log(1/ε)) for a d-sparse Hamiltonian, which the abstract says matches lower bounds in all parameters." },
  { label: "G. H. Low and I. L. Chuang, “Hamiltonian simulation by qubitization”, arXiv:1610.06546", url: "https://arxiv.org/pdf/1610.06546v2", note: "Used for H written as the projection of a unitary oracle, the linear combination of unitaries construction with total weight α, the O(αt + log(1/ε)/log log(1/ε)) query count, and the abstract's statement that only 2 additional ancilla qubits are needed." },
  { label: "IBM Quantum documentation, qiskit.synthesis.SuzukiTrotter", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.synthesis.SuzukiTrotter", note: "Used for the second-order form e^(B/2) e^A e^(B/2), the parameters order (must be even) and reps (the number of time steps), and the preserve_order option. The checks on this page ran Qiskit 2.6.3." },
  { label: "R. P. Feynman, “Simulating physics with computers”, International Journal of Theoretical Physics (1982)", url: "/research/feynman-simulating-physics-1982", note: "Not opened for this page. The conjecture is quoted as Lloyd states it in his 1996 paper." },
];

const CHECK_LAB = "// Run the lab's own TypeScript functions (transpiled) and print the values the guides quote.\nimport ts from \"typescript\";\nimport fs from \"fs\";\nconst src = fs.readFileSync(\"lib/quantum/trotter.ts\", \"utf8\");\nconst js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;\nfs.writeFileSync(\"./trotter.mjs\", js);\nconst L = await import(\"./trotter.mjs\");\nconst e = (x) => x.toExponential(3);\nconst m3 = L.buildModel(\"tfim\", 3);\nconst rs = [1, 2, 4, 8, 16, 32, 64, 128];\nconsole.log(\"Ising chain, 3 qubits, t = 1: operator-norm error\");\nconst curves = [1, 2, 4].map((o) => L.errorCurve(m3, 1, rs, o));\nrs.forEach((r, i) => console.log(`r=${r}`.padEnd(6), curves.map((c) => e(c[i])).join(\"  \")));\nconsole.log(\"lab slopes from r=4:\", [0, 1, 2].map((k) => L.slope(rs.slice(2), curves[k].slice(2), 1e-11).toFixed(3)).join(\" \"));\nconst fit = (a, b, k) => L.slope(rs.slice(a, b), curves[k].slice(a, b), 1e-11).toFixed(3);\nconsole.log(\"slopes: first r16-128\", fit(4, 8, 0), \" second r8-64\", fit(3, 7, 1), \" fourth r4-32\", fit(2, 6, 2));\nconst cn = L.opNorm(L.commutator(m3.groups[0].h, m3.groups[1].h));\nconsole.log(\"||[A,B]|| =\", cn.toFixed(6), \" 4*sqrt(2) =\", (4 * Math.SQRT2).toFixed(6));\nconsole.log(\"Bound table: t r bound actual ratio\");\nfor (const [t, r] of [[0.05, 1], [0.2, 2], [1, 1], [1, 400], [4, 400], [8, 50]]) {\n  const b = (t * t / (2 * r)) * cn, a = L.opError(m3, t, r, 1);\n  console.log(t, r, e(b), e(a), (a / b).toFixed(3));\n}\nconsole.log(\"Cost table (target: r/CNOT for orders 1,2,4)\");\nfor (const eps of [1e-1, 1e-2, 1e-3, 1e-4, 1e-6]) {\n  console.log(eps.toExponential(0), [1, 2, 4].map((o) => { const r = L.stepsForError(m3, 1, eps, o, 4096); return r ? `${r}/${L.gateCountTFIM(3, r, o).cnot}` : \"over 4096\"; }).join(\"  \"));\n}\nfor (const [id, n] of [[\"heisenberg\", 2], [\"heisenberg\", 3], [\"xxz\", 3]]) {\n  const m = L.buildModel(id, n, { delta: 0.5 });\n  console.log(id, n, \"r=8 errors:\", [1, 2, 4].map((o) => e(L.opError(m, 1, 8, o))).join(\" \"));\n}\nconst m4 = L.buildModel(\"tfim\", 4);\nconsole.log(\"Ising 4 qubits ||[A,B]|| =\", L.opNorm(L.commutator(m4.groups[0].h, m4.groups[1].h)).toFixed(6));\nconsole.log(\"p =\", (1 / (4 - Math.cbrt(4))).toFixed(6), \" 1-4p =\", (1 - 4 / (4 - Math.cbrt(4))).toFixed(6));";
const CHECK_LAB_OUT = "Ising chain, 3 qubits, t = 1: operator-norm error\nr=1    1.438e+0  1.091e+0  2.234e-1\nr=2    6.165e-1  2.293e-1  3.885e-3\nr=4    2.867e-1  5.427e-2  2.903e-4\nr=8    1.398e-1  1.338e-2  1.896e-5\nr=16   6.926e-2  3.332e-3  1.198e-6\nr=32   3.450e-2  8.323e-4  7.505e-8\nr=64   1.722e-2  2.080e-4  4.694e-9\nr=128  8.602e-3  5.200e-5  2.934e-10\nlab slopes from r=4: -1.010 -2.005 -3.986\nslopes: first r16-128 -1.003  second r8-64 -2.002  fourth r4-32 -3.974\n||[A,B]|| = 5.656854  4*sqrt(2) = 5.656854\nBound table: t r bound actual ratio\n0.05 1 7.071e-3 7.058e-3 0.998\n0.2 2 5.657e-2 5.436e-2 0.961\n1 1 2.828e+0 1.438e+0 0.509\n1 400 7.071e-3 2.752e-3 0.389\n4 400 1.131e-1 5.927e-3 0.052\n8 50 3.620e+0 2.131e-1 0.059\nCost table (target: r/CNOT for orders 1,2,4)\n1e-1 12/48  3/16  2/44\n1e-2 111/444  10/44  2/44\n1e-3 1101/4404  30/124  3/64\n1e-4 over 4096  93/376  6/124\n1e-6 over 4096  924/3700  17/344\nheisenberg 2 r=8 errors: 1.964e-15 2.712e-15 4.549e-15\nheisenberg 3 r=8 errors: 1.518e-1 1.582e-2 2.712e-5\nxxz 3 r=8 errors: 1.678e-1 1.041e-2 1.665e-5\nIsing 4 qubits ||[A,B]|| = 8.944272\np = 0.414491  1-4p = -0.657963";
const CHECK1 = "# Check 1: build the product formulas as Qiskit circuits (PauliEvolutionGate with\n# LieTrotter and SuzukiTrotter), compare their unitaries with exact evolution and\n# with an independent NumPy construction, and count the CNOT gates after transpiling.\nimport numpy as np, scipy.linalg as sla, qiskit\nfrom qiskit import QuantumCircuit, transpile\nfrom qiskit.circuit.library import PauliEvolutionGate\nfrom qiskit.quantum_info import SparsePauliOp, Operator\nfrom qiskit.synthesis import LieTrotter, SuzukiTrotter\n\ndef chain_terms(model, n, J=1.0, h=1.0, delta=0.5):\n    \"\"\"Groups of Pauli labels (qubit 0 leftmost, as in the lab) with coefficients.\"\"\"\n    lab = lambda d: \"\".join(d.get(q, \"I\") for q in range(n))\n    if model == \"tfim\":\n        return [[(lab({i: \"Z\", i + 1: \"Z\"}), -J) for i in range(n - 1)],\n                [(lab({i: \"X\"}), -h) for i in range(n)]]\n    c = {\"X\": J, \"Y\": J, \"Z\": J * (delta if model == \"xxz\" else 1.0)}\n    return [[(lab({i: a, i + 1: a}), c[a]) for i in range(n - 1)] for a in \"XYZ\"]\n\ndef to_op(terms):\n    # Qiskit labels are little-endian (rightmost character is qubit 0), so reverse.\n    return SparsePauliOp([l[::-1] for l, _ in terms], [c for _, c in terms])\n\ndef qiskit_U(groups, t, r, order):\n    H = sum((to_op(g) for g in groups[1:]), to_op(groups[0])).simplify()\n    terms = [to_op(g) for g in groups]\n    # Pass the groups as a list of operators so the synthesis keeps the lab's grouping.\n    synth = LieTrotter(reps=r) if order == 1 else SuzukiTrotter(order=order, reps=r)\n    qc = QuantumCircuit(H.num_qubits)\n    qc.append(PauliEvolutionGate(terms, time=t, synthesis=synth), range(H.num_qubits))\n    # decompose() applies the synthesis; Operator() of the bare gate would give the exact exponential.\n    return qc, Operator(qc.decompose()).data, H\n\ndef dense(groups):\n    return [to_op(g).to_matrix() for g in groups]\n\ndef numpy_U(mats, t, r, order):\n    tau = t / r\n    E = lambda M, s: sla.expm(-1j * M * s)\n    def s2(s):\n        U = np.eye(mats[0].shape[0], dtype=complex)\n        for M in mats: U = E(M, s / 2) @ U\n        for M in reversed(mats): U = E(M, s / 2) @ U\n        return U\n    if order == 1:\n        U = np.eye(mats[0].shape[0], dtype=complex)\n        for M in mats: U = E(M, tau) @ U\n        step = U\n    elif order == 2:\n        step = s2(tau)\n    else:\n        p = 1 / (4 - 4 ** (1 / 3)); a = s2(p * tau)\n        step = a @ a @ s2((1 - 4 * p) * tau) @ a @ a\n    return np.linalg.matrix_power(step, r)\n\nopn = lambda M: np.linalg.norm(M, 2)\nprint(\"qiskit\", qiskit.__version__)\nprint(\"model n order r | err(Qiskit) err(NumPy, A first) err(NumPy, B first) |Qiskit-NumPy|\")\nfor model, n in [(\"tfim\", 3), (\"tfim\", 4), (\"heisenberg\", 3), (\"xxz\", 3), (\"heisenberg\", 2)]:\n    g = chain_terms(model, n)\n    mats = dense(g)\n    for order in (1, 2, 4):\n        for r in (1, 8, 64):\n            qc, Uq, H = qiskit_U(g, 1.0, r, order)\n            Ue = sla.expm(-1j * H.to_matrix())\n            Un = numpy_U(mats, 1.0, r, order)\n            Ub = numpy_U(mats[::-1], 1.0, r, order)\n            print(f\"{model:10s} {n} {order} {r:3d} | {opn(Uq - Ue):.3e} {opn(Un - Ue):.3e} {opn(Ub - Ue):.3e} {opn(Uq - Un):.1e}\")\n\nprint(\"\\nCNOT counts after transpiling to cx, rz, rx, sx, Ising chain, t = 1\")\nfor n in (3, 4):\n    g = chain_terms(\"tfim\", n)\n    for order, r in [(1, 1), (1, 8), (2, 1), (2, 8), (4, 1), (4, 3)]:\n        qc, _, _ = qiskit_U(g, 1.0, r, order)\n        t0 = transpile(qc, basis_gates=[\"cx\", \"rz\", \"rx\", \"sx\", \"x\"], optimization_level=0)\n        t3 = transpile(qc, basis_gates=[\"cx\", \"rz\", \"rx\", \"sx\", \"x\"], optimization_level=3, seed_transpiler=1)\n        layersA = r if order == 1 else (r + 1 if order == 2 else 5 * r + 1)\n        print(f\"n={n} order={order} r={r}: cx level0={t0.count_ops().get('cx', 0)} level3={t3.count_ops().get('cx', 0)}  lab, layers merged: {2 * (n - 1) * layersA}\")";
const CHECK1_OUT = "qiskit 2.6.3\nmodel n order r | err(Qiskit) err(NumPy, A first) err(NumPy, B first) |Qiskit-NumPy|\ntfim       3 1   1 | 1.438e+00 1.438e+00 1.438e+00 5.2e-16\ntfim       3 1   8 | 1.398e-01 1.398e-01 1.398e-01 2.2e-15\ntfim       3 1  64 | 1.722e-02 1.722e-02 1.722e-02 1.1e-14\ntfim       3 2   1 | 1.091e+00 1.091e+00 1.018e+00 6.6e-16\ntfim       3 2   8 | 1.338e-02 1.338e-02 1.105e-02 2.8e-15\ntfim       3 2  64 | 2.080e-04 2.080e-04 1.716e-04 1.7e-14\ntfim       3 4   1 | 2.234e-01 2.234e-01 2.111e-01 1.3e-15\ntfim       3 4   8 | 1.896e-05 1.896e-05 1.431e-05 6.2e-15\ntfim       3 4  64 | 4.694e-09 4.694e-09 3.559e-09 9.7e-14\ntfim       4 1   1 | 1.845e+00 1.845e+00 1.845e+00 8.6e-16\ntfim       4 1   8 | 1.741e-01 1.741e-01 1.741e-01 3.7e-15\ntfim       4 1  64 | 2.159e-02 2.159e-02 2.159e-02 2.3e-14\ntfim       4 2   1 | 1.534e+00 1.534e+00 1.387e+00 7.5e-16\ntfim       4 2   8 | 1.790e-02 1.790e-02 1.624e-02 5.3e-15\ntfim       4 2  64 | 2.778e-04 2.778e-04 2.519e-04 2.2e-14\ntfim       4 4   1 | 3.092e-01 3.092e-01 2.897e-01 1.7e-15\ntfim       4 4   8 | 3.235e-05 3.235e-05 2.808e-05 1.2e-14\ntfim       4 4  64 | 7.983e-09 7.983e-09 6.921e-09 1.1e-13\nheisenberg 3 1   1 | 1.758e+00 1.758e+00 1.758e+00 6.6e-16\nheisenberg 3 1   8 | 1.518e-01 1.518e-01 1.518e-01 2.8e-15\nheisenberg 3 1  64 | 1.831e-02 1.831e-02 1.831e-02 1.4e-14\nheisenberg 3 2   1 | 1.197e+00 1.197e+00 1.197e+00 4.5e-16\nheisenberg 3 2   8 | 1.582e-02 1.582e-02 1.582e-02 4.4e-15\nheisenberg 3 2  64 | 2.461e-04 2.461e-04 2.461e-04 5.1e-14\nheisenberg 3 4   1 | 2.842e-01 2.842e-01 2.842e-01 1.5e-15\nheisenberg 3 4   8 | 2.712e-05 2.712e-05 2.712e-05 1.1e-14\nheisenberg 3 4  64 | 6.825e-09 6.825e-09 6.825e-09 1.7e-13\nxxz        3 1   1 | 1.628e+00 1.628e+00 1.628e+00 6.4e-16\nxxz        3 1   8 | 1.678e-01 1.678e-01 1.678e-01 3.0e-15\nxxz        3 1  64 | 2.073e-02 2.073e-02 2.073e-02 9.2e-15\nxxz        3 2   1 | 9.147e-01 9.147e-01 8.825e-01 5.3e-16\nxxz        3 2   8 | 1.041e-02 1.041e-02 1.158e-02 4.9e-15\nxxz        3 2  64 | 1.617e-04 1.617e-04 1.805e-04 4.9e-14\nxxz        3 4   1 | 1.278e-01 1.278e-01 1.396e-01 1.4e-15\nxxz        3 4   8 | 1.665e-05 1.665e-05 1.055e-05 1.1e-14\nxxz        3 4  64 | 4.076e-09 4.076e-09 2.605e-09 1.4e-13\nheisenberg 2 1   1 | 3.403e-16 4.606e-16 4.242e-16 3.8e-16\nheisenberg 2 1   8 | 1.232e-15 1.024e-15 1.037e-15 7.6e-16\nheisenberg 2 1  64 | 6.048e-15 6.537e-15 3.385e-15 4.0e-15\nheisenberg 2 2   1 | 3.403e-16 5.973e-16 3.651e-16 4.1e-16\nheisenberg 2 2   8 | 1.734e-15 1.971e-15 2.059e-15 3.4e-16\nheisenberg 2 2  64 | 1.605e-14 1.675e-14 2.072e-14 3.1e-15\nheisenberg 2 4   1 | 4.074e-16 5.761e-16 6.006e-16 7.6e-16\nheisenberg 2 4   8 | 1.427e-15 3.802e-15 5.579e-15 2.4e-15\nheisenberg 2 4  64 | 4.064e-14 5.791e-14 6.542e-14 2.1e-14\n\nCNOT counts after transpiling to cx, rz, rx, sx, Ising chain, t = 1\nn=3 order=1 r=1: cx level0=4 level3=4  lab, layers merged: 4\nn=3 order=1 r=8: cx level0=32 level3=32  lab, layers merged: 32\nn=3 order=2 r=1: cx level0=8 level3=8  lab, layers merged: 8\nn=3 order=2 r=8: cx level0=64 level3=64  lab, layers merged: 36\nn=3 order=4 r=1: cx level0=40 level3=40  lab, layers merged: 24\nn=3 order=4 r=3: cx level0=120 level3=120  lab, layers merged: 64\nn=4 order=1 r=1: cx level0=6 level3=6  lab, layers merged: 6\nn=4 order=1 r=8: cx level0=48 level3=48  lab, layers merged: 48\nn=4 order=2 r=1: cx level0=12 level3=12  lab, layers merged: 12\nn=4 order=2 r=8: cx level0=96 level3=96  lab, layers merged: 54\nn=4 order=4 r=1: cx level0=60 level3=60  lab, layers merged: 36\nn=4 order=4 r=3: cx level0=180 level3=180  lab, layers merged: 96";
const CHECK2 = "# Check 2: build the Ising-chain product formulas gate by gate, with neighbouring\n# half layers of ZZ merged, as the lab's gate count assumes. Compare each circuit's\n# unitary with the unmerged formula and count CNOT gates.\nimport numpy as np, scipy.linalg as sla\nfrom qiskit import QuantumCircuit\nfrom qiskit.quantum_info import Operator, SparsePauliOp\n\ndef H_groups(n, J=1.0, h=1.0):\n    # little-endian labels: character k from the right is qubit k\n    zz = SparsePauliOp([\"I\" * (n - i - 2) + \"ZZ\" + \"I\" * i for i in range(n - 1)], [-J] * (n - 1))\n    x = SparsePauliOp([\"I\" * (n - i - 1) + \"X\" + \"I\" * i for i in range(n)], [-h] * n)\n    return zz.to_matrix(), x.to_matrix()\n\ndef zz_layer(qc, n, J, s):\n    # exp(-i s (-J) Z_i Z_{i+1}) = exp(+i J s Z Z): CNOT, Rz(-2 J s) on the target, CNOT\n    for i in range(n - 1):\n        qc.cx(i, i + 1); qc.rz(-2 * J * s, i + 1); qc.cx(i, i + 1)\n\ndef x_layer(qc, n, h, s):\n    for i in range(n):\n        qc.rx(-2 * h * s, i)          # exp(-i s (-h) X) = Rx(-2 h s)\n\ndef merged_circuit(n, t, r, order, J=1.0, h=1.0):\n    \"\"\"Sequence of (kind, time) layers in circuit order, neighbouring ZZ layers merged.\"\"\"\n    tau = t / r\n    if order == 1:\n        seq = [(\"A\", tau), (\"B\", tau)] * r\n    else:\n        if order == 2:\n            steps = [tau] * r\n        else:\n            p = 1 / (4 - 4 ** (1 / 3))\n            steps = [s for _ in range(r) for s in (p * tau, p * tau, (1 - 4 * p) * tau, p * tau, p * tau)]\n        seq = []\n        for s in steps:\n            seq += [(\"A\", s / 2), (\"B\", s), (\"A\", s / 2)]\n    merged = []\n    for kind, s in seq:\n        if merged and merged[-1][0] == kind == \"A\":\n            merged[-1] = (\"A\", merged[-1][1] + s)\n        else:\n            merged.append((kind, s))\n    qc = QuantumCircuit(n)\n    for kind, s in merged:\n        (zz_layer if kind == \"A\" else x_layer)(qc, n, J if kind == \"A\" else h, s)\n    return qc, sum(1 for k, _ in merged if k == \"A\"), sum(1 for k, _ in merged if k == \"B\")\n\ndef formula(A, B, t, r, order):\n    E = lambda M, s: sla.expm(-1j * M * s)\n    S2 = lambda s: E(A, s / 2) @ E(B, s) @ E(A, s / 2)      # rightmost acts first\n    tau = t / r\n    if order == 1: step = E(B, tau) @ E(A, tau)\n    elif order == 2: step = S2(tau)\n    else:\n        p = 1 / (4 - 4 ** (1 / 3)); a = S2(p * tau)\n        step = a @ a @ S2((1 - 4 * p) * tau) @ a @ a\n    return np.linalg.matrix_power(step, r)\n\nprint(\"n order r | ZZ layers  X layers  CNOT  lab 2(n-1)x(layers)  ||circuit - formula||  ||circuit - exact||\")\nfor n in (3, 4):\n    A, B = H_groups(n)\n    Uex = sla.expm(-1j * (A + B))\n    for order, r in [(1, 8), (2, 1), (2, 8), (2, 30), (4, 1), (4, 3), (4, 17)]:\n        qc, la, lb = merged_circuit(n, 1.0, r, order)\n        U = Operator(qc).data\n        lab_layers = r if order == 1 else (r + 1 if order == 2 else 5 * r + 1)\n        print(f\"{n} {order} {r:3d} | {la:4d} {lb:4d} {qc.count_ops().get('cx', 0):6d} {2 * (n - 1) * lab_layers:6d}   \"\n              f\"{np.linalg.norm(U - formula(A, B, 1.0, r, order), 2):.1e}   {np.linalg.norm(U - Uex, 2):.3e}\")";
const CHECK2_OUT = "n order r | ZZ layers  X layers  CNOT  lab 2(n-1)x(layers)  ||circuit - formula||  ||circuit - exact||\n3 1   8 |    8    8     32     32   2.2e-15   1.398e-01\n3 2   1 |    2    1      8      8   5.7e-16   1.091e+00\n3 2   8 |    9    8     36     36   2.5e-15   1.338e-02\n3 2  30 |   31   30    124    124   7.3e-15   9.470e-04\n3 4   1 |    6    5     24     24   1.3e-15   2.234e-01\n3 4   3 |   16   15     64     64   2.8e-15   8.763e-04\n3 4  17 |   86   85    344    344   5.1e-15   9.401e-07\n4 1   8 |    8    8     48     48   4.1e-15   1.741e-01\n4 2   1 |    2    1     12     12   9.3e-16   1.534e+00\n4 2   8 |    9    8     54     54   4.4e-15   1.790e-02\n4 2  30 |   31   30    186    186   1.0e-14   1.265e-03\n4 4   1 |    6    5     36     36   2.0e-15   3.092e-01\n4 4   3 |   16   15     96     96   3.5e-15   1.546e-03\n4 4  17 |   86   85    516    516   8.9e-15   1.600e-06";
const CHECK3 = "# Check 3: (a) test the first-order bound t^2/(2r)\u00b7||[A,B]|| on many random (t, r)\n# for the Ising chain; (b) the effect of swapping the order of the groups;\n# (c) how the commutator norm and the error grow with chain length, n = 2 to 8.\nimport numpy as np, scipy.linalg as sla\nfrom functools import reduce\nI2 = np.eye(2); X = np.array([[0, 1], [1, 0]]); Z = np.diag([1.0, -1.0])\ndef op(n, d): return reduce(np.kron, [d.get(q, I2) for q in range(n)])\ndef tfim(n, J=1.0, h=1.0):\n    A = sum(-J * op(n, {i: Z, i + 1: Z}) for i in range(n - 1))\n    B = sum(-h * op(n, {i: X}) for i in range(n))\n    return A, B\nE = lambda M, s: sla.expm(-1j * M * s)\nnrm = lambda M: np.linalg.norm(M, 2)\ndef err(A, B, t, r, order):\n    tau = t / r\n    step = E(B, tau) @ E(A, tau) if order == 1 else E(A, tau / 2) @ E(B, tau) @ E(A, tau / 2)\n    return nrm(np.linalg.matrix_power(step, r) - E(A + B, t))\n\nrng = np.random.default_rng(2026)\nfor n in (3, 4, 5):\n    A, B = tfim(n); c = nrm(A @ B - B @ A)\n    worst = 0\n    for _ in range(300):\n        t = rng.uniform(0.01, 6); r = int(rng.integers(1, 200))\n        worst = max(worst, err(A, B, t, r, 1) / (t * t / (2 * r) * c))\n    print(f\"n={n}: ||[A,B]|| = {c:.4f}, largest actual/bound over 300 random (t, r): {worst:.4f}\")\n\nprint(\"\\nSwapping the order of the two groups (Ising, n = 3, t = 1): error with ZZ first / X first\")\nA, B = tfim(3)\nfor order in (1, 2):\n    for r in (1, 8, 64):\n        print(f\"order {order} r={r:3d}: {err(A, B, 1, r, order):.4e} / {err(B, A, 1, r, order):.4e}\")\n\nprint(\"\\nChain length: n, ||[A,B]||, ||[A,B]||/(n-1), first-order error and second-order error at t = 1, r = 8\")\nfor n in range(2, 9):\n    A, B = tfim(n); c = nrm(A @ B - B @ A)\n    print(f\"n={n}: {c:.4f}  {c / (n - 1):.4f}  {err(A, B, 1, 8, 1):.4e}  {err(A, B, 1, 8, 2):.4e}\")";
const CHECK3_OUT = "n=3: ||[A,B]|| = 5.6569, largest actual/bound over 300 random (t, r): 0.9976\nn=4: ||[A,B]|| = 8.9443, largest actual/bound over 300 random (t, r): 0.9986\nn=5: ||[A,B]|| = 10.9282, largest actual/bound over 300 random (t, r): 0.9951\n\nSwapping the order of the two groups (Ising, n = 3, t = 1): error with ZZ first / X first\norder 1 r=  1: 1.4383e+00 / 1.4383e+00\norder 1 r=  8: 1.3980e-01 / 1.3980e-01\norder 1 r= 64: 1.7221e-02 / 1.7221e-02\norder 2 r=  1: 1.0912e+00 / 1.0181e+00\norder 2 r=  8: 1.3376e-02 / 1.1048e-02\norder 2 r= 64: 2.0802e-04 / 1.7160e-04\n\nChain length: n, ||[A,B]||, ||[A,B]||/(n-1), first-order error and second-order error at t = 1, r = 8\nn=2: 4.0000  4.0000  8.8707e-02  8.7883e-03\nn=3: 5.6569  2.8284  1.3980e-01  1.3376e-02\nn=4: 8.9443  2.9814  1.7408e-01  1.7895e-02\nn=5: 10.9282  2.7321  2.2281e-01  2.3905e-02\nn=6: 13.9758  2.7952  2.8360e-01  2.9226e-02\nn=7: 16.1094  2.6849  3.2304e-01  3.4606e-02\nn=8: 19.0351  2.7193  3.6335e-01  4.0015e-02";

export const guides: TrotterGuide[] = [
  {
    slug: "what-is-hamiltonian-simulation",
    title: "What is Hamiltonian simulation?",
    summary: "Hamiltonian simulation means building a circuit that makes a quantum system evolve the way a given Hamiltonian says it should. It is the problem Feynman posed, and the one quantum computers were first expected to solve.",
    minutes: 9,
    sections: [
      {
        h: "The task",
        p: [
          "A Hamiltonian H is a matrix that describes the energy of a quantum system. Given a starting state, the system evolves in time by the rule that the state at time t is exp(−iHt) applied to the starting state. Hamiltonian simulation is the task of building a quantum circuit that applies this operator, or a close approximation, using a limited set of gates.",
          "It sounds like the circuit should be easy, because exp(−iHt) is a unitary matrix, and any unitary can in principle be written as gates. The difficulty is size. For n spins the matrix has 2^n rows. A general unitary of this size needs a number of gates that grows exponentially with n. The point of Hamiltonian simulation is that for Hamiltonians of a physical kind, a short circuit exists.",
        ],
        formula: ["state at time t  =  e^(−iHt) · state at time 0"],
      },
      {
        h: "Why it matters",
        p: [
          "Seth Lloyd's 1996 paper in Science starts from Feynman's 1982 conjecture that quantum computers might simulate other quantum systems more efficiently than classical computers, and shows that the conjecture holds for local quantum systems. Simulating N variables with a local Hamiltonian takes a number of steps proportional to N on a quantum computer, where Lloyd says a classical computer needs a number exponential in N. This remains the cleanest example of a task where quantum computers are expected to have an advantage over classical ones, and it is the basis for proposals in chemistry and materials science.",
          "The claim that the advantage will be practical is a separate matter. It depends on the exact molecule or material, on the size of the circuit after error correction, and on the quality of classical methods, which keep improving. See the hype-cycle pages on this site for a sober view. The lab here deals only with the mathematics of the circuit and its error.",
        ],
      },
      {
        h: "What makes a Hamiltonian easy to simulate",
        p: [
          "Most Hamiltonians of interest are a sum of simple pieces: H = H₁ + H₂ + … + H_m. Each piece acts on only a few spins, or the pieces form a few groups where everything inside a group commutes. For such a piece the exponential exp(−iH_j t) is a short circuit. A chain of two-spin interactions is the simplest example, and the three chains in the lab have this shape.",
          "If all pieces commuted with one another, the exponential of the sum would equal the product of the exponentials, and the simulation would be exact. The difficulty comes from pieces that do not commute. Then exp(−i(A + B)t) differs from exp(−iAt)·exp(−iBt), and the whole subject of product formulas is about controlling the gap.",
        ],
        table: "model",
      },
      {
        h: "The two big families of methods",
        list: [
          "Product formulas, also called Trotter or Trotter–Suzuki formulas. Chop the time into r small steps and in each step apply the pieces one after another. Simple, uses no extra qubits, and the error shrinks as r grows. This lab is about them.",
          "Methods based on a different idea, such as qubitization and quantum signal processing, or the random method qDRIFT. They can have a better dependence on the target accuracy, at the price of more complicated circuits and extra qubits. The guide on methods beyond Trotter says more.",
        ],
      },
      {
        h: "What the lab does",
        p: [
          "The lab simulates small chains of 2 to 4 spins exactly, with a full matrix, so it can compute the true evolution and the product-formula evolution side by side and measure the difference. This is only possible because the systems are small. For 40 spins the full matrix would have 2^80, about 1.2 × 10^24, entries, which is the very reason a quantum computer is wanted.",
        ],
        callout: "Hamiltonian simulation is a circuit design problem with a measurable error. The lab measures that error exactly, on systems small enough to check.",
      },
    ],
    tryIt: [
      { label: "Lab, Error against steps tab: change the model and the number of steps", href: "/hamiltonian-simulation-lab" },
      { label: "Algorithm page: Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
      { label: "Dictionary: Hamiltonian", href: "/dictionary/hamiltonian" },
    ],
    faq: [
      { q: "Is Hamiltonian simulation the same as simulating a quantum computer on a classical one?", a: "No. It is the reverse: using a quantum circuit to imitate the time evolution of some other quantum system." },
      { q: "Why not just write the whole unitary as gates?", a: "For n spins the unitary has 2 to the power n rows, and a generic one needs exponentially many gates. Physical Hamiltonians have structure that allows a short circuit." },
      { q: "Who first showed it is efficient?", a: "Lloyd, in a 1996 paper in Science, for local Hamiltonians. That paper credits Feynman with the 1982 conjecture." },
    ],
    related: ["trotter-formula-from-scratch", "simulating-ising-and-heisenberg-chains", "beyond-trotter-other-simulation-methods"],
  },
  {
    slug: "trotter-formula-from-scratch",
    title: "The Trotter formula from scratch",
    summary: "Why exp(A + B) is not exp(A)·exp(B), how slicing time into r pieces repairs the gap, and why the first-order error shrinks like one over r.",
    minutes: 10,
    sections: [
      {
        h: "The problem with adding exponents",
        p: [
          "For ordinary numbers a and b, e^(a+b) = e^a · e^b. For matrices this holds only if the matrices commute: AB = BA. In general it fails. The simplest way to see how it fails is to expand both sides to second order in a small step τ:",
        ],
        formula: [
          "e^(−i(A+B)τ)  =  1 − i(A+B)τ − ½(A+B)²τ² + …",
          "e^(−iAτ) e^(−iBτ)  =  1 − i(A+B)τ − ½(A² + 2AB + B²)τ² + …",
        ],
        list: [
          "The terms of order τ agree: both have −i(A + B)τ.",
          "At order τ² the first has −½(A² + AB + BA + B²) and the second has −½(A² + 2AB + B²). Their difference is −½(AB − BA)τ², with the commutator [A, B] = AB − BA.",
        ],
      },
      {
        h: "The error of one step",
        p: [
          "So one step of the product e^(−iAτ)e^(−iBτ) differs from the true e^(−i(A+B)τ) by an operator of size about ½‖[A, B]‖τ². If the commutator is zero the step is exact. If it is not, the step makes a small error that grows as the square of the step size.",
          "This is the key fact: the error per step is of order τ². It is not of order τ, as it would be if the two sides merely agreed to leading order. The product formula is correct to first order in τ and wrong from the second order on.",
        ],
      },
      {
        h: "Slice the time",
        p: [
          "To simulate a long time t, split it into r equal steps of size τ = t/r and apply the product formula r times. The identity to use is exp(−iHt) = (exp(−iHt/r))^r, which is exact. Replace each factor by the product formula, which has an error of order (t/r)². After r steps the errors add up, at worst, to r times the per-step error: r · (t/r)² = t²/r.",
          "That gives the Trotter formula and its error bound: the error of the first-order formula after r steps is at most t²/(2r) times the norm of the commutator [A, B]. The error shrinks like 1/r. Doubling the number of steps halves the error, which is the straight line of slope −1 on the lab’s Scaling tab.",
        ],
        formula: ["(e^(−iAt/r) e^(−iBt/r))^r  →  e^(−i(A+B)t)  as r → ∞,   error ≤ (t² / 2r) · ‖[A, B]‖"],
      },
      {
        h: "Checking the bound against the lab",
        p: [
          "The table compares the bound with the actual first-order error for the 3-qubit transverse-field Ising chain, where ‖[A, B]‖ = 5.657. For a tiny evolution, t = 0.05 in one step, the ratio is 0.998, so the bound is essentially exact. For t = 1 and r = 400 the actual error is 0.39 of the bound. For t = 4 it is 0.05 of the bound. Over 300 random choices of t and r on chains of 3, 4 and 5 spins, the actual error never went above 0.999 of the bound, as the check guide shows.",
        ],
        table: "bound",
      },
      {
        h: "Why the bound is loose at long times",
        p: [
          "The bound adds up the per-step errors as if every one pointed the same way. In reality each step’s error operator is rotated by the evolution that came before it, so errors from different steps partly cancel. The longer the time, the more they cancel, and the further the actual error falls below the bound. This is a known feature of product formulas, and one reason that modern error analyses work harder than the simple bound above. For the numbers in this table, the cancellation has made the actual error between 2.5 and 20 times smaller than the bound in the cases shown.",
          "None of this makes the bound wrong. It is a guarantee, and a correct guarantee that is not tight is still a guarantee. It does mean that a designer who budgets steps by the bound will use more steps than the error actually needs.",
        ],
        callout: "One step is right to first order and wrong at second order. Slicing the time into r steps turns an error of order 1/r² per step into an error of order 1/r in total.",
      },
    ],
    tryIt: [
      { label: "Lab, Error against steps tab: compare the actual error with the bound", href: "/hamiltonian-simulation-lab" },
      { label: "Calculator: Trotter error and step count", href: "/calculators/trotter-error-step-calculator" },
    ],
    faq: [
      { q: "Why is the commutator what matters?", a: "If A and B commute the product formula is exact. The commutator measures exactly how far the two operators are from commuting." },
      { q: "Is the bound the real error?", a: "It is an upper bound. It is almost exact for very short evolutions and can be loose by a factor of 20 at long times." },
      { q: "What is the name of the formula?", a: "It is usually called the Lie–Trotter formula. H. F. Trotter's 1959 paper on products of semigroups is the standard reference for the operator version, and Lloyd's 1996 paper applied the idea to quantum simulation." },
    ],
    related: ["what-is-hamiltonian-simulation", "second-and-fourth-order-formulas", "how-trotter-error-scales"],
  },
  {
    slug: "second-and-fourth-order-formulas",
    title: "Second-order and fourth-order product formulas",
    summary: "A symmetric arrangement of the same exponentials cancels the first error term and gives error shrinking like 1/r². Suzuki’s recursion gives 1/r⁴. See the formulas and what they cost.",
    minutes: 9,
    sections: [
      {
        h: "Symmetry cancels the leading error",
        p: [
          "The first-order step e^(−iAτ)e^(−iBτ) is lopsided: A comes first and B second. Reverse the order and the commutator term changes sign. Averaging the two orders would cancel the leading error, and a symmetric product does the same job with fewer factors: half a step of A, a full step of B, half a step of A.",
        ],
        formula: ["S₂(τ)  =  e^(−iAτ/2) · e^(−iBτ) · e^(−iAτ/2)"],
      },
      {
        h: "What that buys",
        p: [
          "The second-order step has an error of order τ³ instead of τ². After r steps of size t/r the total error is of order t³/r², so doubling r cuts the error by four. The lab’s first table shows it for the 3-qubit Ising chain at t = 1: the second-order error is 1.09 at r = 1, 5.43e-2 at r = 4, 3.33e-3 at r = 16 and 5.20e-5 at r = 128.",
          "The cost is three exponentials per step instead of two. But the two half-steps of A at the ends of neighbouring steps sit next to each other and can be merged into one full step of A. After merging, the second-order formula costs about one extra layer of A over r steps, not r extra layers. That merge is why the second-order formula is the usual workhorse.",
        ],
        table: "order",
      },
      {
        h: "Suzuki’s recursion to higher order",
        p: [
          "Masuo Suzuki found, in papers of 1990 and 1991 that Hatano and Suzuki review, a way to build a formula of order 2k + 2 out of one of order 2k, by combining five copies with carefully chosen step sizes. For the fourth-order formula, take the second-order step S₂ and form:",
        ],
        formula: ["S₄(τ)  =  S₂(pτ) · S₂(pτ) · S₂((1 − 4p)τ) · S₂(pτ) · S₂(pτ),   p = 1 / (4 − 4^(1/3))"],
        list: [
          "The five step sizes sum to τ: four of size pτ ≈ 0.4145τ and one of size (1 − 4p)τ ≈ −0.6580τ.",
          "The middle factor has a negative step size. It runs that piece of the evolution backwards in time. On a quantum computer a backwards step costs the same as a forward one, because it is just the inverse circuit.",
          "The choice of p makes the second-order error terms cancel, leaving an error of order τ⁵ per step and t⁵/r⁴ in total. Hatano and Suzuki write the condition as 4p³ + (1 − 4p)³ = 0, and its real solution is p = 1/(4 − 4^(1/3)).",
          "The general rule, as Childs and coauthors write it, is S₂ₖ(t) = S₂ₖ₋₂(uₖt)² S₂ₖ₋₂((1 − 4uₖ)t) S₂ₖ₋₂(uₖt)² with uₖ = 1/(4 − 4^(1/(2k−1))). Berry, Ahokas, Cleve and Sanders count the exponentials after merging: 2(m − 1)5^(k−1) + 1 per step for m groups. For two groups and fourth order that is 11, exactly the 6 ZZ layers and 5 X layers of the lab's count for one step.",
        ],
      },
      {
        h: "Reading the numbers",
        p: [
          "The table of errors shows the fourth-order formula at r = 1 with error 0.22, already better than the first-order formula at r = 4. At r = 16 it is 1.2e-6, against 6.9e-2 for first order. By r = 128 the fourth-order error is 2.9e-10, which is several orders of magnitude below the first-order value of 8.6e-3.",
          "Each fourth-order step costs five second-order steps, which is 15 exponentials for two groups before merging. The higher order pays off when the target accuracy is tight, and loses when it is loose. The cost guide shows where the crossover is for the Ising chain.",
        ],
        table: "error",
      },
      {
        h: "Even higher orders",
        p: [
          "The same recursion gives orders 6, 8 and beyond, with a cost per step that grows by a factor of five each time. There is a trade-off: a higher-order formula needs fewer steps but each step costs more, and the best order depends on the accuracy you need. For the very high accuracies used in long simulations, higher orders are worth it. For modest accuracy, second order is hard to beat. The constants also matter, and they depend on the commutators of the particular Hamiltonian, which a general statement cannot capture.",
        ],
        callout: "Order p means the error falls like 1/r^p. A higher order costs more per step, so the best choice depends on how accurate you need to be.",
      },
    ],
    tryIt: [
      { label: "Lab, Scaling of the error tab: three orders on one log-log plot", href: "/hamiltonian-simulation-lab" },
      { label: "Algorithm page: Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
    ],
    faq: [
      { q: "Why is there a negative step in the fourth-order formula?", a: "It is what makes the second-order error terms cancel. Running part of the evolution backwards is allowed, since it uses the inverse circuit." },
      { q: "Can the half steps always be merged?", a: "Yes for the two-group case. Neighbouring half steps of the same group combine into one full step, which saves a layer for every step after the first." },
      { q: "Is higher order always better?", a: "No. At loose accuracy a lower order is cheaper. The crossover depends on the Hamiltonian and the target error." },
    ],
    related: ["trotter-formula-from-scratch", "how-trotter-error-scales", "how-many-steps-and-gates"],
  },
  {
    slug: "how-trotter-error-scales",
    title: "How Trotter error scales: slopes you can measure",
    summary: "On a log-log plot the error of an order-p formula is a straight line of slope −p. Here the slopes are measured, the numerical floor is explained, and the commutator picture is tied to the numbers.",
    minutes: 8,
    sections: [
      {
        h: "What the theory predicts",
        p: [
          "If a formula has order p, then its error after r steps behaves like C/r^p for a constant C that depends on the Hamiltonian and the time. Take logarithms: log(error) = log C − p·log r. On a plot with both axes logarithmic, this is a straight line of slope −p. First order gives −1, second order −2, fourth order −4.",
          "The line only appears once r is large enough that the leading term dominates. For small r the error can be of order 1, because the formula is being used outside the regime where it works.",
        ],
      },
      {
        h: "What the lab measures",
        p: [
          "On the 3-qubit transverse-field Ising chain at t = 1, a straight-line fit to log error against log r gives slopes of −1.003 for first order over r from 16 to 128, −2.002 for second order over r from 8 to 64, and −3.97 for fourth order over r from 4 to 32. These match −1, −2 and −4 to within a few percent. The Scaling tab fits the slope from r = 4 onwards and shows the number for your own choice of model and time.",
          "The values are measured, not derived: they come from the exact simulation and a least-squares line. They confirm the theory for this system, and the lab lets you try the other models.",
        ],
        table: "error",
      },
      {
        h: "The numerical floor",
        p: [
          "The fourth-order curve falls so fast that at large r the true error would drop below what double-precision arithmetic can resolve, about 1e-14 to 1e-16 for these matrices. Beyond that point the numbers are dominated by rounding, and the curve flattens. The lab fits only the part of the curve above 1e-11 and says so when nothing is left to fit. A flat tail at the end of the fourth-order line is a limit of the calculator, and not a property of the formula.",
        ],
      },
      {
        h: "Where commutators enter",
        p: [
          "The constant C is built from commutators. For first order it is governed by ‖[A, B]‖. For second order it involves nested commutators such as [A, [A, B]] and [B, [A, B]], and for fourth order, commutators nested four deep. A Hamiltonian whose groups nearly commute has a small C, so the formula is accurate with few steps. A Hamiltonian with strongly non-commuting groups has a large C.",
          "The 2021 analysis by Childs, Su, Tran, Wiebe and Zhu gives, in their words, a new bound on the Trotter error that depends on nested commutators of the operator summands. It reproduces the known tight bounds for first and second order, and they state that product formulas can nearly optimally simulate lattice systems with geometrically local interactions. This page does not reproduce their proofs. The practical lesson is simple: the cost of a simulation is set by how badly the pieces fail to commute, not by how many there are.",
        ],
      },
      {
        h: "A zero-error case",
        p: [
          "In the lab, choose the Heisenberg chain with 2 qubits. The XX, YY and ZZ groups commute with one another on two sites, so the product formula is exact at r = 1, and the error shown is at the floor. Move to 3 qubits and the groups stop commuting, giving an error of 0.15 for first order at r = 8, 1.6e-2 for second order and 2.7e-5 for fourth order. This contrast is a quick way to see that the error is entirely a commutator effect.",
        ],
        callout: "The error is a measure of non-commutation. Make the pieces commute and it vanishes, whatever the formula.",
      },
    ],
    tryIt: [
      { label: "Lab, Scaling of the error tab: read the fitted slopes", href: "/hamiltonian-simulation-lab" },
      { label: "Lab, Error against steps tab: Heisenberg with 2 qubits, then 3", href: "/hamiltonian-simulation-lab" },
    ],
    faq: [
      { q: "Why does the fourth-order line flatten?", a: "It reaches the limit of double-precision arithmetic, about 1e-14 to 1e-16. That is a calculator limit, not a physical one." },
      { q: "Do the slopes depend on the Hamiltonian?", a: "The slopes do not; they are set by the order. The constant, which sets where the line sits, does depend on the Hamiltonian." },
      { q: "Does the slope hold for very small r?", a: "No. For small r the error is not yet in the regime where the leading term dominates." },
    ],
    related: ["trotter-formula-from-scratch", "second-and-fourth-order-formulas", "how-many-steps-and-gates"],
  },
  {
    slug: "how-many-steps-and-gates",
    title: "How many Trotter steps, and how many gates?",
    summary: "Turn an error target into a step count and a CNOT count, and see exactly where the higher-order formulas start to pay for themselves.",
    minutes: 9,
    sections: [
      {
        h: "From an error target to a circuit",
        p: [
          "The question a designer asks is not how fast the error falls but how many gates are needed to reach a given accuracy. The lab answers it by search. For each formula it finds the fewest steps r whose operator-norm error is at most the target, then counts the gates in the circuit made of r steps.",
          "For the transverse-field Ising chain, a ZZ rotation on a bond costs two CNOT gates and one single-qubit rotation (a CNOT, an Rz rotation on the target, and a second CNOT). An X rotation on one spin is a single-qubit gate. A layer of all ZZ bonds on n spins therefore costs 2(n − 1) CNOT gates, and a layer of X rotations costs n single-qubit gates.",
        ],
      },
      {
        h: "The layer count",
        list: [
          "First order, r steps: r layers of ZZ and r layers of X.",
          "Second order, r steps, with neighbouring half layers merged: r + 1 layers of ZZ and r layers of X.",
          "Fourth order, r steps, with merging: 5r + 1 layers of ZZ and 5r layers of X, because each step is five second-order steps.",
        ],
        p: ["These counts are this page’s own accounting. A circuit built gate by gate in Qiskit with the half layers merged has exactly these CNOT counts and the same unitary as the formula, to 10⁻¹⁴. Qiskit's own SuzukiTrotter synthesis does not merge the half layers, even after transpiling at the highest optimisation level, so it uses 64 CNOT gates where the merged circuit uses 36, for second order at r = 8 on 3 spins. Hardware connectivity might add swap gates."],
      },
      {
        h: "The result for a 3-qubit Ising chain",
        p: [
          "The table shows t = 1, J = h = 1 and a range of targets. Look along the row for 1e-3. First order needs 1,101 steps and 4,404 CNOT gates. Second order needs 30 steps and 124 CNOT gates. Fourth order needs 3 steps and 64 CNOT gates. For 1e-4, the first-order formula needs more than 4,096 steps, which is past the lab’s search limit, while second order needs 93 steps (376 CNOT gates) and fourth order 6 steps (124 CNOT gates).",
          "At the tightest target in the table, 1e-6, second order needs 924 steps and 3,700 CNOT gates. Fourth order needs 17 steps and 344 CNOT gates, about eleven times fewer.",
        ],
        table: "cost",
      },
      {
        h: "Where higher order does not pay",
        p: [
          "The top rows tell the other half of the story. At a target of 0.1, second order uses 3 steps and 16 CNOT gates, while fourth order uses 2 steps and 44. At 1e-2 the two tie at 44. Fourth order only pulls ahead from 1e-3 onward in this example. A fourth-order step is five second-order steps, so unless the accuracy is tight, you pay for the extra factors and gain nothing.",
          "That is the general shape of the trade-off. Higher order wins when the target is tight, the time is long, or both. For a rough simulation, the second-order formula is a sound default.",
        ],
      },
      {
        h: "What this does not include",
        list: [
          "Hardware noise. A real device has an error per gate, so more gates means more error. The error budget has to be shared between the Trotter error and the hardware error, and with noise the best number of steps is smaller than the noiseless search suggests. The Noise Lab shows how errors accumulate.",
          "State-specific accuracy. The operator-norm error is the worst case over all states. For a particular starting state and observable, the useful error is often much smaller. The lab shows both on the Error against steps tab.",
          "System size. These numbers are for 3 qubits. For larger chains the commutator constants grow, though for local Hamiltonians the growth is moderate, a point the literature on commutator scaling develops.",
        ],
        callout: "The right formula depends on the target. For loose accuracy use second order. For tight accuracy the higher orders save a large factor of gates.",
      },
    ],
    tryIt: [
      { label: "Lab, Gate cost tab: change the target error and read the counts", href: "/hamiltonian-simulation-lab" },
      { label: "Calculator: Trotter error and step count", href: "/calculators/trotter-error-step-calculator" },
      { label: "Quantum Noise Lab: how errors add up in a deep circuit", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Why does second order often win at loose accuracy?", a: "A fourth-order step is five second-order steps. If the target is loose, a few second-order steps already suffice and the extra factors only add cost." },
      { q: "Are these gate counts what a compiler would give?", a: "No. They are a simple accounting with merged layers and no hardware connectivity limits." },
      { q: "Does fewer CNOT gates mean less noise?", a: "In general yes, since each two-qubit gate adds error. The best step count with noise is smaller than the noiseless search suggests." },
    ],
    related: ["second-and-fourth-order-formulas", "how-trotter-error-scales", "beyond-trotter-other-simulation-methods"],
  },
  {
    slug: "simulating-ising-and-heisenberg-chains",
    title: "Simulating Ising and Heisenberg chains",
    summary: "How a spin chain Hamiltonian is split into groups of commuting terms, what the circuit for each group looks like, and why a two-site Heisenberg chain has no Trotter error at all.",
    minutes: 9,
    sections: [
      {
        h: "Grouping the terms",
        p: [
          "A product formula works with pieces whose exponentials are easy. Terms that commute can be collected into a group and exponentiated together, since the exponential of a sum of commuting terms is the product of their exponentials. The art of the decomposition is to use as few groups as possible, because the error comes from the commutators between groups.",
          "The transverse-field Ising chain splits naturally into two groups: all the ZZ couplings, which commute with each other because they are all diagonal in the Z basis, and all the X field terms, which commute with each other because each acts on a different spin. Two groups, one commutator ‖[A, B]‖, one error constant.",
        ],
        formula: ["H = −J Σ Z_i Z_{i+1}  −  h Σ X_i      A = ZZ couplings,  B = X field"],
      },
      {
        h: "The circuit for each group",
        list: [
          "X field group: one rotation about the X axis on each spin, by an angle proportional to h·τ. A single-qubit gate per spin, and all in parallel.",
          "ZZ group: for each bond, a CNOT from spin i to spin i + 1, a rotation about Z on spin i + 1, and a second CNOT. This is the standard way to implement the two-spin rotation exp(iθ Z⊗Z). Bonds that do not share a spin can run in parallel, so a chain needs two rounds of ZZ rotations (even bonds, then odd bonds).",
        ],
        p: ["The count for the lab’s cost tab follows from this: each bond costs 2 CNOT gates and 1 rotation, each spin costs 1 rotation. These are exact for the construction shown."],
      },
      {
        h: "The Heisenberg and XXZ chains",
        p: [
          "The Heisenberg chain has three kinds of coupling on every bond: XX, YY and ZZ. A natural split has three groups, with each group containing all the bonds of one type. Within a group the terms commute: XX on one bond and XX on another, for example. Between groups they do not, so the formula has an error.",
          "The XXZ chain is the same with the ZZ strength scaled by an anisotropy Δ. At Δ = 0 it becomes the XY chain. The lab fixes Δ at 0.5, a value between the XY chain and the isotropic Heisenberg chain.",
        ],
      },
      {
        h: "A chain of two sites: error zero",
        p: [
          "On two spins there is just one bond, and the operators X⊗X, Y⊗Y and Z⊗Z commute with one another. For example, X⊗X and Z⊗Z each anticommute on a single spin, and with two spins the two sign flips cancel, so the products commute. So the three groups commute, and the product formula is exact at r = 1. The lab shows an error at the numerical floor, near 1e-14. The same chain with three spins has bonds that share a spin, so a Pauli on the shared spin can anticommute, and the error appears: the lab gives 0.15 for first order at r = 8.",
          "This is the clearest example in the lab of the rule that the error measures non-commutation. It is also a warning that small systems can mislead: a conclusion drawn from two spins may not hold for three.",
        ],
      },
      {
        h: "How the numbers scale with chain length",
        p: [
          "For a chain of n spins, the number of terms grows linearly with n, but the commutator between the ZZ group and the X group grows with the number of bonds that meet a field term, which is also linear in n. The lab stops at 4 spins because the exact matrix has 16 × 16 entries and the browser must exponentiate several of them for each point on a plot. For large chains the exact method fails, and the check has to come from smaller systems or from the theory.",
          "Python can go a little further than the browser. For 2 to 8 spins at J = h = 1, the check guide finds ‖[A, B]‖ = 4.00, 5.66, 8.94, 10.93, 13.98, 16.11 and 19.04, about 2.7 per bond once the chain has a few bonds. The first-order error at t = 1 and r = 8 grows from 0.089 to 0.363 and the second-order error from 0.0088 to 0.040, close to linearly in the chain length.",
        ],
        callout: "The decomposition into groups is a design choice. Fewer groups and groups that nearly commute both reduce the Trotter error.",
      },
    ],
    tryIt: [
      { label: "Lab, Error against steps tab: switch among the three chains", href: "/hamiltonian-simulation-lab" },
      { label: "Learn: Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
      { label: "Dictionary: quantum chemistry simulation", href: "/dictionary/quantum-chemistry-simulation" },
    ],
    faq: [
      { q: "Why do the ZZ terms commute?", a: "They are all diagonal in the Z basis, and diagonal matrices always commute." },
      { q: "How is the two-spin ZZ rotation built?", a: "With two CNOT gates and a Z rotation on the target between them." },
      { q: "Is the lab’s X field a real magnetic field?", a: "It is the transverse field of the standard Ising model. In hardware it corresponds to a rotation of each qubit about the X axis." },
    ],
    related: ["what-is-hamiltonian-simulation", "how-many-steps-and-gates", "simulate-hamiltonian-evolution-in-code"],
  },
  {
    slug: "beyond-trotter-other-simulation-methods",
    title: "Beyond Trotter: qDRIFT, qubitization and quantum signal processing",
    summary: "Product formulas are simple but their cost grows quickly with accuracy. Other methods change the trade-off. This guide sketches three of them and what each gives up.",
    minutes: 8,
    sections: [
      {
        h: "Why look further",
        p: [
          "A product formula of order p needs a number of steps that grows like (1/ε)^(1/p) for target error ε. A fourth-order formula needs about the fourth root of the inverse error. That is a polynomial dependence on the accuracy. The methods below achieve a cost that grows only with the logarithm of the inverse error, which matters when the accuracy needed is high. The statements below come from the papers in the source list, which were opened for this page. The papers give the exact conditions and constants.",
        ],
      },
      {
        h: "Random sampling: qDRIFT",
        p: [
          "Campbell’s qDRIFT method writes H = Σ hⱼHⱼ with λ = Σ hⱼ, picks term j with probability hⱼ/λ, and applies a short evolution of fixed length τ = tλ/N for each pick. It uses no extra qubits and the circuit is very simple. The total error is about 2λ²t²/N, so N = 2λ²t²/ε gates are enough, and the paper stresses that this count does not depend on the number of terms. That makes it attractive for Hamiltonians with a huge number of terms, such as those from chemistry. The price is that the error shrinks only like one over the number of gates, a slope of −1 like the first-order formula, and the paper notes that its cost grows like t² where higher-order Trotter grows roughly like t, so the advantage shrinks for long simulations.",
        ],
      },
      {
        h: "Linear combinations and qubitization",
        p: [
          "Another family writes the Hamiltonian as a linear combination of unitary operators and builds a circuit that applies it using extra helper qubits. A construction called qubitization turns this into a walk-like operator whose eigenvalues are simple functions of the eigenvalues of H. The evolution operator exp(−iHt) can then be built from it with a cost that grows additively in the time and in the logarithm of 1/ε. Low and Chuang’s quantum signal processing paper gives O(td‖H‖max + log(1/ε)/log log(1/ε)) queries for a d-sparse Hamiltonian, which its abstract says matches the lower bounds in all parameters. Their qubitization paper gives O(αt + log(1/ε)/log log(1/ε)) queries for H written as a combination of unitaries with total weight α, using only 2 extra ancilla qubits.",
          "The cost is more qubits, a more complicated circuit, and a prefactor that depends on the sum of the coefficients of the Hamiltonian. For a modest accuracy on a small system, a well-tuned second-order Trotter circuit can be shorter than these methods in practice. The crossover depends on the system, and one should not assume that the better asymptotic scaling gives the smaller circuit.",
        ],
      },
      {
        h: "What this means for the lab",
        list: [
          "The lab measures the Trotter family directly and exactly, so you can see its constants on small systems.",
          "It does not simulate qDRIFT or qubitization. Their advantages show up at accuracies and sizes the lab does not reach.",
          "The honest comparison among methods needs full gate counts. Childs, Maslov, Nam, Ross and Su compiled complete circuits for a Heisenberg chain with a random field, t equal to the number of spins and error 10⁻³. Among methods with proven error bounds, segmented quantum signal processing used about ten times fewer CNOT gates than product formulas. Product formulas with error estimated by simulation, as in this lab, came out cheapest of all, with fourth and sixth order the best.",
        ],
        callout: "Product formulas are the simplest method and the easiest to check. Methods with better scaling exist, and they cost more in complexity.",
      },
      {
        h: "A fair summary",
        p: [
          "For small and medium accuracy, product formulas of second or fourth order are still a standard choice, and they are the right place to learn the subject. For long, high-accuracy simulations on a fault-tolerant machine, the logarithmic methods are expected to win. Where exactly the line falls is an active research question, and the answer changes as new Trotter error analyses and new algorithms appear.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Low and Chuang, optimal Hamiltonian simulation", href: "/research/low-chuang-optimal-hamiltonian-simulation-2017" },
      { label: "People: Seth Lloyd", href: "/people/seth-lloyd" },
      { label: "Hype cycle: fault-tolerant chemistry and materials", href: "/hype-cycle#fault-tolerant-chemistry-and-materials" },
    ],
    faq: [
      { q: "Is Trotter obsolete?", a: "No. It is simple, needs no extra qubits, and is still competitive at modest accuracy. Other methods win at high accuracy." },
      { q: "What is the main appeal of qDRIFT?", a: "Its error depends on the total strength of the terms, not on how they fail to commute, and the circuit is simple." },
      { q: "What does logarithmic in 1/ε mean?", a: "Adding a fixed number of resources divides the error by a constant factor, so very small errors become affordable." },
    ],
    related: ["what-is-hamiltonian-simulation", "how-many-steps-and-gates", "second-and-fourth-order-formulas"],
  },
  {
    slug: "simulate-hamiltonian-evolution-in-code",
    title: "Simulate Hamiltonian evolution in code",
    summary: "A short NumPy program that builds the 3-qubit Ising chain, computes the exact evolution and two product formulas, and reproduces the lab’s error numbers.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The code builds the two groups with Kronecker products, gets the exact evolution from an eigendecomposition, forms the first- and second-order steps, raises them to the r-th power, and measures the difference in the operator norm. Everything uses plain NumPy.",
        ],
        code: [{ title: "trotter_check.py", code: `import numpy as np

I = np.eye(2); X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1])

def op(n, site_ops):
    out = np.array([[1.0]])
    for q in range(n):
        out = np.kron(out, site_ops.get(q, I))
    return out

def tfim_groups(n, J=1.0, h=1.0):
    A = sum(-J * op(n, {i: Z, i + 1: Z}) for i in range(n - 1))   # ZZ couplings
    B = sum(-h * op(n, {i: X}) for i in range(n))                  # transverse field
    return A, B

def expih(H, t):                       # exp(-i H t) for Hermitian H
    w, V = np.linalg.eigh(H)
    return (V * np.exp(-1j * w * t)) @ V.conj().T

def trotter(A, B, t, r, order):
    tau = t / r
    if order == 1:
        step = expih(A, tau) @ expih(B, tau)
    elif order == 2:
        step = expih(A, tau / 2) @ expih(B, tau) @ expih(A, tau / 2)
    return np.linalg.matrix_power(step, r)

A, B = tfim_groups(3)
t = 1.0
exact = expih(A + B, t)
for r in (1, 8, 64):
    e1 = np.linalg.norm(exact - trotter(A, B, t, r, 1), 2)
    e2 = np.linalg.norm(exact - trotter(A, B, t, r, 2), 2)
    print(f"r={r:3d}  first {e1:.3e}  second {e2:.3e}")
comm = A @ B - B @ A
print("||[A,B]|| =", round(float(np.linalg.norm(comm, 2)), 4))
print("bound t^2/(2r)||[A,B]|| at r=8:", f"{t**2 / (2 * 8) * np.linalg.norm(comm, 2):.3e}")` }],
        callout: "This script was run again on 15 December 2026 with NumPy 2.5.3. Output: r=1 first 1.438e+00 second 1.091e+00; r=8 first 1.398e-01 second 1.338e-02; r=64 first 1.722e-02 second 2.080e-04; ‖[A,B]‖ = 5.6569; bound at r=8 is 3.536e-01. The lab’s Error against steps tab gives the same numbers for the Ising chain, 3 qubits, t = 1.",
      },
      {
        h: "What to check in the output",
        list: [
          "First-order error falls from 1.40e-1 at r = 8 to 1.72e-2 at r = 64, which is a factor of 8.1 for an 8-fold increase in r: slope −1.",
          "Second-order error falls from 1.34e-2 to 2.08e-4, a factor of 64: slope −2.",
          "The commutator norm 5.6569 is 4√2, a clean value, which suggests the code is right. The lab shows the same.",
          "At r = 8 the bound is 0.354 and the actual first-order error is 0.140, which is 40 percent of the bound.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Expecting the order of the groups not to matter. For the first-order formula on these chains, swapping A and B gives exactly the same operator-norm error, because the matrices are real and symmetric. For second order it does not: on the 3-spin Ising chain at r = 8 the error is 1.34e-2 with ZZ outside and 1.10e-2 with X outside. Pick one order and use it everywhere.",
          "Using np.exp on the matrix. That exponentiates each entry separately, not the matrix. Use an eigendecomposition or scipy.linalg.expm.",
          "Forgetting the minus sign and the imaginary unit in exp(−iHt). Without them the matrix is not unitary and its norm grows.",
          "Measuring the error with a different norm. The lab uses the largest singular value of the difference, which is np.linalg.norm(…, 2). The Frobenius norm is larger.",
          "Treating the product as a circuit without checking connectivity. These matrices are idealised. A real device needs the CNOT-and-rotation construction from the guide on chains.",
        ],
        p: [
          "To test a circuit-level implementation, build the unitary of your circuit on a small number of qubits, and compare it with trotter(A, B, t, r, order). They should agree to numerical precision. This habit catches bit-order and sign mistakes before they reach hardware.",
        ],
        callout: "Compare any circuit with the dense-matrix reference on three or four qubits before trusting it on a larger system.",
      },
    ],
    tryIt: [
      { label: "Lab: compare your output with the Error against steps tab", href: "/hamiltonian-simulation-lab" },
      { label: "Learn: Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
    ],
    faq: [
      { q: "Why eigendecomposition for the exponential?", a: "The matrices are Hermitian, so eigh gives real eigenvalues and an orthonormal basis, and the exponential follows from them directly and accurately." },
      { q: "Does this scale?", a: "No. The matrices have 2 to the power n rows, so the method works for roughly a dozen or so spins on a laptop and fails after that. That is the reason a quantum computer is wanted." },
      { q: "Why the operator 2-norm?", a: "It is the worst-case error over all input states, the standard measure in the theory of simulation." },
    ],
    related: ["trotter-formula-from-scratch", "check-the-hamiltonian-simulation-lab", "simulating-ising-and-heisenberg-chains"],
  },

  {
    slug: "check-the-hamiltonian-simulation-lab",
    title: "Check the Hamiltonian simulation lab in Python and Qiskit",
    summary: "Four checks with their real output: the lab's own functions, the product formulas built by Qiskit's PauliEvolutionGate, a gate-by-gate circuit with merged layers that confirms the CNOT counts, and tests of the error bound, the order of the groups and longer chains.",
    minutes: 11,
    sections: [
      {
        h: "What is checked",
        p: [
          "Every number in the other guides that is said to be measured comes from one of the four outputs below. They were run on 15 December 2026 with Qiskit 2.6.3, NumPy 2.5.3, SciPy and Node 22. The lab computes everything in the browser with its own matrix code, so the useful checks are the ones that compute the same quantities a different way: Qiskit's circuit synthesis, SciPy's matrix exponential, and a circuit made of real gates.",
        ],
      },
      {
        h: "Check 0: the lab's own functions",
        p: [
          "This script loads the lab's TypeScript file, lib/quantum/trotter.ts, compiles it with the TypeScript compiler and prints the tables the guides quote: the error of each order against the number of steps, the fitted slopes, the commutator norm, the bound table, the cost table and the Heisenberg cases. It confirms that the guides quote what the lab computes. It is not an independent check, which is what the next three are for.",
          "Two small results are worth noting. The commutator norm for the 3-spin Ising chain is 5.656854, equal to 4√2 to all printed digits, and for 4 spins it is 8.944272, which is 4√5. And the slope the lab's Scaling tab fits from r = 4 onward is −1.010, −2.005 and −3.986, slightly different from the narrower fits quoted in the scaling guide.",
        ],
        code: [{ title: "lab.mjs (Node, run from the repository root)", code: CHECK_LAB }, { title: "Output", code: CHECK_LAB_OUT }],
      },
      {
        h: "Check 1: Qiskit's product formulas",
        p: [
          "Qiskit builds product formulas with PauliEvolutionGate and a synthesis class: LieTrotter for first order and SuzukiTrotter for orders 2 and 4. The script passes the Hamiltonian as a list of groups, in the lab's order, so that the synthesis keeps the same grouping. One trap cost a rerun: Operator() of a circuit that still contains the PauliEvolutionGate returns the exact exponential, error 10⁻¹⁶, because the gate's matrix is defined exactly. The circuit has to be decomposed first so that the synthesis is applied.",
          "After that, Qiskit's error equals the lab's on every line, for the Ising chain with 3 and 4 spins, the Heisenberg chain and the XXZ chain at Δ = 0.5, all three orders and r = 1, 8 and 64. The largest gap between Qiskit's unitary and the independent NumPy construction is 1.7 × 10⁻¹³. The column marked B first swaps the groups: the first-order error does not change, the second- and fourth-order errors do.",
          "The last lines count CNOT gates. Qiskit's synthesis uses 2(n − 1) CNOT gates per ZZ layer, the same as the lab, but it does not merge the half layers of neighbouring second-order steps, even at optimisation level 3. Second order at r = 8 on 3 spins costs 64 CNOT gates in Qiskit and 36 after merging.",
        ],
        code: [{ title: "c1.py", code: CHECK1 }, { title: "Output", code: CHECK1_OUT }],
      },
      {
        h: "Check 2: the merged circuit, gate by gate",
        p: [
          "This script writes the circuit the lab's cost tab assumes: each ZZ rotation as a CNOT, a Z rotation on the target and a second CNOT, each X rotation as a single gate, and neighbouring ZZ half layers added together. The unitary of every circuit matches the unmerged formula to 10⁻¹⁴, so the merge changes the gate count and nothing else. The CNOT counts equal the lab's 2(n − 1) times the number of ZZ layers on every line.",
          "The rows with r = 30 for second order and r = 17 for fourth order are the step counts the cost table gives for errors of 10⁻³ and 10⁻⁶. Their measured errors, 9.5 × 10⁻⁴ and 9.4 × 10⁻⁷, are just under the targets, and the CNOT counts, 124 and 344, are those in the table.",
        ],
        code: [{ title: "c2.py", code: CHECK2 }, { title: "Output", code: CHECK2_OUT }],
      },
      {
        h: "Check 3: the bound, the order of the groups, longer chains",
        p: [
          "The first part draws 300 random pairs of time t between 0.01 and 6 and steps r between 1 and 199 for Ising chains of 3, 4 and 5 spins, and compares the first-order error with t²/(2r)·‖[A, B]‖. The largest ratio is 0.9986, so the bound held in every case, and it is nearly reached for short steps. Childs and coauthors state the scaling of this error as O(‖[B, A]‖t²). The factor 1/2 comes from the expansion in the Trotter guide and is consistent with these tests, which is not the same as a proof.",
          "The second part shows the effect of the order of the groups on the 3-spin chain. First order: identical errors either way. Second order: 1.34e-2 with the ZZ group outside and 1.10e-2 with the X group outside at r = 8.",
          "The third part runs chains of 2 to 8 spins. The commutator norm grows by about 2.7 per bond and the errors at fixed t and r grow close to linearly with the length of the chain, which is what one expects from a sum of local terms.",
        ],
        code: [{ title: "c3.py", code: CHECK3 }, { title: "Output", code: CHECK3_OUT }],
      },
      {
        h: "What these checks do not cover",
        list: [
          "No noise. All errors are those of a perfect machine.",
          "No chains longer than 8 spins, and no periodic boundary.",
          "No circuits for qDRIFT, quantum signal processing or qubitization.",
          "No proof of the bound. The random tests can only fail to find a counterexample.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Error against steps tab, Ising chain, 3 qubits, t = 1", href: "/hamiltonian-simulation-lab" },
      { label: "Lab: Gate cost tab, target 1e-3", href: "/hamiltonian-simulation-lab" },
      { label: "Calculator: Trotter error and step count", href: "/calculators/trotter-error-step-calculator" },
    ],
    faq: [
      { q: "Does Qiskit agree with the lab?", a: "Yes, to about 10⁻¹³ in the unitary and to every printed digit in the error, for all three models and orders tested." },
      { q: "Why did the first Qiskit run show zero error?", a: "Operator() of an undecomposed PauliEvolutionGate gives the exact exponential. Decomposing the circuit applies the product formula." },
      { q: "Does Qiskit merge the half steps?", a: "Not in these runs, even at optimisation level 3. A hand-built circuit with merged layers uses 36 CNOT gates where Qiskit uses 64, for the same unitary up to the merge." },
      { q: "Does the order of the groups matter?", a: "Not for the first-order error on these real symmetric Hamiltonians. It does for second and fourth order." },
      { q: "Is the bound proven here?", a: "No. It held in 900 random tests. The analysis by Childs and coauthors gives the rigorous treatment." },
    ],
    related: ["simulate-hamiltonian-evolution-in-code", "how-many-steps-and-gates", "what-the-papers-say-about-hamiltonian-simulation"],
  },
  {
    slug: "what-the-papers-say-about-hamiltonian-simulation",
    title: "What the papers say about Hamiltonian simulation",
    summary: "The sources behind this lab, in the order the ideas appeared: Trotter's product formula, Lloyd's universal simulator, Suzuki's higher orders, the cost of the recursion, the commutator theory of Trotter error, the first full gate counts, qDRIFT, quantum signal processing and qubitization.",
    minutes: 9,
    sections: [
      {
        h: "How this list was made",
        p: [
          "Each source below was opened for this page on 15 December 2026, through arXiv, an MIT course page or the IBM Quantum documentation, except where an entry says otherwise. Each entry says what the source states and what the lab uses from it.",
        ],
      },
      {
        h: "1959: Trotter's product formula",
        p: [
          "H. F. Trotter's paper “On the product of semi-groups of operators” appeared in the Proceedings of the American Mathematical Society, volume 10, pages 545 to 551. Only its bibliographic page was opened, so this page names it as the paper the formula is named after and states nothing else from it.",
        ],
      },
      {
        h: "1996: Lloyd's universal quantum simulators",
        p: [
          "Lloyd's paper in Science, volume 273, pages 1073 to 1077, starts from Feynman's 1982 conjecture that quantum computers might simulate other quantum systems more efficiently than classical computers, and argues that it is correct for any local quantum system. The method is the one in this lab: write the evolution as a product of short exponentials of the local terms, repeated n times, with an error made of commutator terms that shrinks as n grows. Lloyd concludes that a local system of N variables takes a number of steps proportional to N on a quantum computer and exponential in N on a classical one, and that the steps needed for accuracy ε over time t grow like t²/ε. The copy read is a scan, so no coefficient is quoted from it.",
        ],
      },
      {
        h: "1990 to 2005: Suzuki's higher orders",
        p: [
          "Hatano and Suzuki's review, arXiv math-ph/0506007, covers two decades of work on the Suzuki–Trotter decomposition. It shows that the plain product is correct to first order with a second-order term (1/2)x²[A, B], and builds the fourth-order formula as S₂(sx)² S₂((1 − 4s)x) S₂(sx)², with s fixed by 4s³ + (1 − 4s)³ = 0. The real solution is s = 1/(4 − 4^(1/3)) ≈ 0.4145, so the middle factor runs backwards in time. Their reference list dates the fractal decomposition to Suzuki's papers in Physics Letters A 146 (1990) and the Journal of Mathematical Physics 32 (1991), which were not opened.",
        ],
      },
      {
        h: "2005: what the recursion costs",
        p: [
          "Berry, Ahokas, Cleve and Sanders use the recursion with pₖ = (4 − 4^(1/(2k−1)))⁻¹ to simulate sparse Hamiltonians. They count 2(m − 1)5^(k−1) + 1 exponentials in one step of the order-2k formula for m terms, which grows by a factor of 5 with each order. Choosing the number of slices for an error ε, the whole simulation needs at most 2m5^(2k)(mτ)^(1+1/2k)/ε^(1/2k) exponentials, with τ = ‖H‖t. The exponent 1 + 1/2k is the reason higher orders get closer to linear in time, and the factor 5^(2k) is the reason they eventually stop paying.",
        ],
      },
      {
        h: "2018: the first full gate counts",
        p: [
          "Childs, Maslov, Nam, Ross and Su compiled explicit circuits for three simulation algorithms on a Heisenberg chain with a random field along z, periodic boundary, field strength 1, evolution time equal to the number of spins and error 10⁻³. Among the methods with proven error bounds, segmented quantum signal processing needed about an order of magnitude fewer CNOT gates than product formulas. When the product-formula error was instead estimated by simulation, as this lab does, product formulas became the cheapest, two to three orders of magnitude below their proven-bound cost, with fourth- and sixth-order formulas the best. They describe the proven bounds as far from tight.",
        ],
      },
      {
        h: "2019: qDRIFT",
        p: [
          "Campbell's random compiler writes H = Σ hⱼHⱼ with λ = Σ hⱼ and applies N randomly chosen gates exp(iτHⱼ), term j with probability hⱼ/λ and τ = tλ/N. The error is about 2λ²t²/N, so N = 2λ²t²/ε gates suffice, a number independent of how many terms H has. The paper notes that its cost grows like t², against roughly t for higher-order Trotter formulas.",
        ],
      },
      {
        h: "2016 to 2017: quantum signal processing and qubitization",
        p: [
          "Low and Chuang showed that time evolution of a d-sparse Hamiltonian can be implemented with O(td‖H‖max + log(1/ε)/log log(1/ε)) queries, which their abstract says matches lower bounds in all parameters. Their qubitization paper takes H as the projection of a unitary oracle, built for example as a linear combination of unitaries with total weight α, and needs O(αt + log(1/ε)/log log(1/ε)) queries and only 2 extra ancilla qubits. In both, the error enters through a logarithm, where for a product formula it enters through a power.",
        ],
      },
      {
        h: "2021: a theory of Trotter error",
        p: [
          "Childs, Su, Tran, Wiebe and Zhu give a bound on Trotter error that depends on nested commutators of the summands, without truncating the Baker–Campbell–Hausdorff series. It reproduces the known tight bounds for first and second order. They define the higher-order formulas by the same recursion, with uₖ = 1/(4 − 4^(1/(2k−1))), and state that product formulas can nearly optimally simulate lattice systems with geometrically local interactions. For the Lie–Trotter formula they write the error as O(‖[B, A]‖t²).",
        ],
      },
      {
        h: "The software: Qiskit",
        p: [
          "IBM's documentation for qiskit.synthesis.SuzukiTrotter gives the second-order form e^(B/2) e^A e^(B/2), says the order must be even, calls reps the number of time steps, and offers preserve_order to allow reordering terms for a shallower circuit. The check guide uses it with the lab's grouping.",
        ],
      },
      {
        h: "What the sources agree on",
        list: [
          "The error of a product formula comes from commutators between its groups. Groups that commute give an exact formula.",
          "Order p gives an error that falls like 1/r^p, at a cost per step that grows by a factor of 5 per extra order of two.",
          "Proven bounds can be loose by orders of magnitude, so simulated error estimates matter in practice.",
          "Methods with a logarithmic dependence on 1/ε win at high accuracy. At modest accuracy and small sizes, product formulas are often cheaper.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Scaling of the error tab", href: "/hamiltonian-simulation-lab" },
      { label: "Research: Lloyd, universal quantum simulators", href: "/research/lloyd-universal-quantum-simulators-1996" },
      { label: "Research: Low and Chuang, optimal Hamiltonian simulation", href: "/research/low-chuang-optimal-hamiltonian-simulation-2017" },
    ],
    faq: [
      { q: "Who showed Hamiltonian simulation is efficient?", a: "Lloyd, in his 1996 Science paper, for local quantum systems." },
      { q: "Where does p = 1/(4 − 4^(1/3)) come from?", a: "From Suzuki's fractal decomposition. Hatano and Suzuki give the condition 4p³ + (1 − 4p)³ = 0." },
      { q: "How fast does the cost of a higher order grow?", a: "Berry and coauthors count 2(m − 1)5^(k−1) + 1 exponentials per step of the order-2k formula, a factor of 5 per order." },
      { q: "Are product formulas obsolete?", a: "No. In the 2018 benchmark of Childs and coauthors, product formulas with simulated error estimates used the fewest gates." },
      { q: "What does qDRIFT's cost depend on?", a: "On λ = Σ hⱼ, t and ε, as 2λ²t²/ε, not on the number of terms." },
    ],
    related: ["beyond-trotter-other-simulation-methods", "second-and-fourth-order-formulas", "check-the-hamiltonian-simulation-lab"],
  },
];
