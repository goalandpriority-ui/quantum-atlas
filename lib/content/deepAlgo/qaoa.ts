import type { DeepProfile } from "../deepTypes";

export const qaoa: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What the 2014 paper proved, and what it left open",
      body: [
        "Farhi, Goldstone and Gutmann (arXiv:1411.4028, 14 November 2014) define |γ, β⟩ = U(B, βₚ)U(C, γₚ)…U(B, β₁)U(C, γ₁)|s⟩ for a cost C made of m clauses, with |s⟩ the uniform superposition, U(C, γ) = e^(−iγC), U(B, β) = e^(−iβB) and B the sum of X on every qubit. Fₚ is the expectation of C and Mₚ its maximum over the 2p angles.",
        "The full text has four general results. The circuit depth is at most mp + p for m clauses. Mₚ never decreases with p and tends to the true maximum as p → ∞, because a Trotterised slow sweep H(t) = (1 − t/T)B + (t/T)C is one choice of angles; the authors add that the p needed may be exponential in n. For fixed p and bounded degree, Fₚ is a sum over small subgraph types, so evaluating it classically does not grow with n, though it can grow doubly exponentially with p. And the variance of C is at most a constant times m, so order m log m repetitions give a string scoring at least Fₚ − 1 with probability 1 − 1/m.",
        "The two Max-Cut cases are the paper’s concrete content. On the ring (2-regular graphs) the authors computed Mₚ for p = 1 to 6 numerically to 13 decimal places, found 3/4, 5/6, 7/8, 9/10, 11/12 and 13/14 of the edges, and conjectured n(2p + 1)/(2p + 2) for every p; this is numerical evidence, not a proof. On 3-regular graphs at p = 1 they classified edges by neighbourhood shape (isolated triangles, crossed squares, the rest), bounded the ratio for every mix, and found the worst case, 0.6924, with neither present; they state that known classical algorithms do better.",
        "The paper claims no speed-up and no advantage over a classical algorithm, and it warns, using the ring, that a large expected value need not mean a large overlap with the optimal strings.",
      ],
    },
    {
      heading: "A weighted independent set on the house graph, written as an Ising cost",
      body: [
        "The site’s lessons use Max-Cut, whose costs have only ZZ terms. This page uses a constrained problem with single-qubit fields, which changes the landscape’s symmetry and adds a penalty weight to choose.",
        "The graph is the house: vertices 0, 1, 2, 3 form a square (edges 0–1, 1–2, 2–3, 3–0) and vertex 4 is a roof joined to 0 and 1, giving six edges and one triangle (0, 1, 4). The weights are w = (5, 4, 1, 4, 3), chosen for this page so that the heaviest vertex is not in the best set. An independent set uses no two adjacent vertices. Listing all 32 subsets gives 10 independent ones: the empty set, the five single vertices, and {0, 2} (weight 6), {1, 3} (8), {2, 4} (4) and {3, 4} (7). The maximum is {1, 3}, weight 8, and it is unique. Taking vertices greedily by weight picks 0 (weight 5), which rules out 1, 3 and 4, then picks 2, ending at {0, 2} with weight 6, a ratio of 0.75.",
        "As one function to maximise, f(x) = Σ wᵢxᵢ − P Σ₍ᵢⱼ₎ xᵢxⱼ. If P exceeds every weight, dropping one endpoint of a broken edge always raises f, so the maximum is an independent set; P = 6 is the smallest integer that guarantees this here. At P = 3 the guarantee fails: the invalid set {1, 3, 4} scores 4 + 4 + 3 − 3 = 8 and ties with the true answer.",
        "Substituting xᵢ = (1 − Zᵢ)/2 gives f = c + Σ hᵢZᵢ + Σ JᵢⱼZᵢZⱼ with Jᵢⱼ = −P/4 on every edge, hᵢ = −wᵢ/2 + P·deg(i)/4 and c = Σwᵢ/2 − P·|E|/4. With P = 6 the degrees are (3, 3, 2, 2, 2), so J = −1.5, h = (2.0, 2.5, 2.5, 1.0, 1.5) and c = 8.5 − 9 = −0.5. We checked that this expression equals f on all 32 strings. The positive fields push each Zᵢ towards +1, that is towards leaving vertices out, so the circuit must find the specific pairs that are allowed.",
        "Across the 32 strings f runs from −19 (all five vertices) to 8 and averages −0.5, so random guessing has ratio ⟨f⟩/f_max = −0.0625: with penalties, ratios need care.",
      ],
    },
    {
      heading: "One layer traced: the field formula and the sampled distribution",
      body: [
        "For a cost with fields and couplings, one term of the p = 1 expectation has a short closed form that we derived for this page and checked numerically. The mixer turns Z into Z cos 2β + Y sin 2β; the Z part averages to zero because the cost layer is diagonal. Writing the terms touching qubit u as Zᵤ·K with K = hᵤ + Σᵥ JᵤᵥZᵥ, using that Y anticommutes with Zᵤ and averaging the neighbours over ±1 gives ⟨Zᵤ⟩ = sin 2β · sin(2γhᵤ) · Πᵥ cos(2γJᵤᵥ).",
        "At the optimum (γ, β) = (0.1544, 0.4118) this gives ⟨Z⟩ = (0.304, 0.366, 0.410, 0.178, 0.262) for vertices 0 to 4, matching the state-vector values to about 15 digits; the formula also held at 20 random angle pairs. The coupling terms ⟨ZᵢZⱼ⟩ involve triangles and are longer, so we evaluated them numerically: they range from −0.083 (edges 0–1 and 1–2) to −0.267 (edge 3–0). The expectation then splits as −0.5 (constant) + 3.121 (fields) + 1.430 (couplings) = 4.0505.",
        "The table lists every independent set’s probability in that state. All rise above the uniform 1/32, the optimum most, but {3, 4} is almost as likely, and invalid strings still take 26.9% of the shots.",
      ],
      table: {
        caption: "Probabilities of the ten independent sets at the optimal p = 1 angles, P = 6 (exact state-vector values computed for this page)",
        headers: ["Set", "Bit string x₀…x₄", "Weight f", "Probability at p = 1", "Ratio to 1/32"],
        rows: [
          ["{1, 3}", "01010", "8", "0.1145", "3.66"],
          ["{3, 4}", "00011", "7", "0.1086", "3.47"],
          ["{0, 2}", "10100", "6", "0.0910", "2.91"],
          ["{0}", "10000", "5", "0.0954", "3.05"],
          ["{1}", "01000", "4", "0.0688", "2.20"],
          ["{3}", "00010", "4", "0.0598", "1.91"],
          ["{2, 4}", "00101", "4", "0.0686", "2.19"],
          ["{4}", "00001", "3", "0.0529", "1.69"],
          ["{2}", "00100", "1", "0.0377", "1.21"],
          ["{ } (empty)", "00000", "0", "0.0334", "1.07"],
        ],
      },
      code: {
        caption: "Exact p = 1 QAOA for the house-graph independent set. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: “gamma=0.1545 beta=0.4118 <f>=4.0505 ratio=0.5063” and “best set [1, 3] P(best)=0.1145 vs 1/32=0.0312”. A separate Qiskit 2.6.3 circuit built from RZ(2γhᵢ), RZZ(2γJ) and RX(2β) gave the same 32 probabilities; transpiled to CX, RZ and SX at optimisation level 1 it used 12 CX gates and had depth 26.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import minimize",
          "edges = [(0, 1), (1, 2), (2, 3), (3, 0), (0, 4), (1, 4)]",
          "w, P, n = np.array([5, 4, 1, 4, 3]), 6, 5",
          "x = (np.arange(2**n)[:, None] >> np.arange(n)) & 1   # bit i = vertex i",
          "f = x @ w - P * sum(x[:, i] * x[:, j] for i, j in edges)",
          "",
          "def probs(gamma, beta):",
          "    psi = np.exp(-1j * gamma * f) / np.sqrt(2**n)       # H on all, then cost layer",
          "    rx = np.array([[np.cos(beta), -1j * np.sin(beta)],",
          "                   [-1j * np.sin(beta), np.cos(beta)]])",
          "    psi = psi.reshape([2] * n)",
          "    for q in range(n):                                   # mixer e^(-i beta X) on each qubit",
          "        psi = np.moveaxis(np.tensordot(rx, psi, axes=([1], [q])), 0, q)",
          "    return np.abs(psi.reshape(-1))**2",
          "",
          "res = minimize(lambda t: -probs(*t) @ f, [0.16, 0.42], method='Nelder-Mead')",
          "g, b = res.x; p = probs(g, b); best = np.argmax(f)",
          "print(f'gamma={g:.4f} beta={b:.4f} <f>={p @ f:.4f} ratio={p @ f / f.max():.4f}')",
          "print(f'best set {sorted(int(i) for i in np.flatnonzero(x[best]))} P(best)={p[best]:.4f} vs 1/32={1/32:.4f}')",
        ],
      },
      after: [
        "With P(best) = 0.1145 the chance of missing the optimum in k shots is 0.8855ᵏ, so 38 shots give 99% confidence of seeing it, against 145 for uniform guessing. Invalid samples can be repaired classically by dropping, one at a time, the vertex that breaks the most edges (lowest weight first on ties). Here the result is sobering: repaired uniform samples average weight 5.50, repaired p = 1 QAOA samples only 5.18, because the circuit was tuned for the penalised average. The metric optimised and the metric reported must be the same one.",
      ],
    },
    {
      heading: "The p = 1 landscape: symmetries, false peaks and the penalty dial",
      body: [
        "Because f is integer-valued the landscape repeats when γ grows by 2π; because e^(−iπX) = −I it repeats when β grows by π; and (γ, β) → (−γ, −β) leaves every probability unchanged. Max-Cut costs have an extra symmetry from flipping all bits, which halves the β period to π/2. The fields here break it: shifting β by π/2 at (γ, β) = (0.3, 0.2) changes ⟨f⟩ from 1.280 to −0.809. Angle ranges copied from a Max-Cut tutorial would miss half of this landscape.",
        "A scan of one full period on a 1° grid found 31 grid points higher than all eight of their neighbours. They come in mirror pairs, and the global maximum, ⟨f⟩ = 4.05 near (0.154, 0.412), has a mirror at (2π − 0.154, π − 0.412). The next-best peak sits near (2.11, 2.39) with ⟨f⟩ = 2.97, and a third near (2.95, 0.70) gives 2.66, so a local optimiser started at random has several chances to settle on a worse answer even with only two parameters.",
        "The table repeats the exact p = 1 optimisation for five penalty weights; the optimum string is the same in every case.",
      ],
      table: {
        caption: "Effect of the penalty weight P on exact p = 1 QAOA for the house-graph independent set (computed for this page; the ratio is ⟨f⟩/8 and depends on P through f itself)",
        headers: ["P", "Optimal (γ, β)", "⟨f⟩ (random guess)", "⟨f⟩/8", "P(best)", "Share of valid sets"],
        rows: [
          ["3", "(0.390, 0.394)", "6.003 (4.0)", "0.750", "0.1088", "0.352"],
          ["5", "(0.199, 0.399)", "4.508 (1.0)", "0.564", "0.1245", "0.670"],
          ["6", "(0.154, 0.412)", "4.050 (−0.5)", "0.506", "0.1145", "0.731"],
          ["8", "(0.107, 0.434)", "3.394 (−3.5)", "0.424", "0.0996", "0.797"],
          ["12", "(0.066, 0.463)", "2.514 (−9.5)", "0.314", "0.0832", "0.853"],
        ],
      },
      after: [
        "At P = 3 the ratio looks best, but that number is misleading: the penalty is too weak to rule out the tie with the invalid set {1, 3, 4}, and only 35% of samples are valid. From P = 5 upward, a heavier penalty buys more valid samples at the cost of a lower chance of the optimum, because the cost spectrum spreads out and the best γ shrinks to keep the large negative values from scrambling the phases. P(best) peaks at P = 5, the boundary value where ties are possible but did not occur for these weights. Constraint-preserving mixers remove this dial altogether.",
      ],
    },
    {
      heading: "More layers on the same instance, and why the angle search dominates",
      body: [
        "At p = 2, 3 and 4 we ran BFGS from 1,000 random starts, and separately a warm start that keeps the depth p − 1 angles and tries 169 initial values for the new pair. Values at p ≥ 2 are the best found, lower bounds on the true optimum.",
      ],
      table: {
        caption: "Best p-layer QAOA found for the house-graph independent set, P = 6 (exact state-vector simulation for this page)",
        headers: ["p", "Search", "⟨f⟩/8", "P(best)", "Share of valid sets", "Starts reaching this value"],
        rows: [
          ["1", "grid then Nelder–Mead", "0.506", "0.1145", "0.731", "global optimum on the 1° grid"],
          ["2", "1,000 random starts", "0.872", "0.769", "0.927", "11 of 1,000"],
          ["2", "warm start from p = 1", "0.643", "0.195", "0.765", "not applicable"],
          ["3", "1,000 random starts", "0.941", "0.908", "0.961", "1 of 1,000"],
          ["3", "warm start from the p = 2 warm result", "0.709", "0.243", "0.860", "not applicable"],
          ["4", "1,000 random starts", "0.966", "0.948", "0.980", "1 of 1,000"],
          ["4", "warm start from the p = 3 warm result", "0.765", "0.297", "0.898", "not applicable"],
        ],
      },
      after: [
        "At p = 4 almost 95% of ideal shots are the optimum. But the median random start at p = 2 ended at ⟨f⟩ = 3.34, below the p = 1 optimum, and the best p = 3 and p = 4 values were each reached by a single start. The warm-started chain stayed in the small-angle basin that resembles a discretised anneal and fell far short; the best p = 2 angles found, γ ≈ (−2.96, −0.18) and β ≈ (1.52, 0.81), have a first cost angle near −π, which multiplies each string by roughly (−1) raised to its integer cost, a trick available only because the spectrum is integer. Growing the circuit one layer at a time from good shallower angles is a common heuristic; on this small weighted instance with penalties it misled.",
        "This simulation has no shot noise or gate errors, and listing all 32 strings is cheaper than any of these searches, so the table shows how the algorithm behaves, not whether it is useful.",
      ],
    },
    {
      heading: "Variants that change the mixer, the parameters or the locality",
      body: [
        "The alternating operator ansatz of Hadfield, Wang, O’Gorman, Rieffel, Venturelli and Biswas (arXiv:1709.03489, 2017; DOI 10.3390/a12020034, 2019) treats the cost and mixer as general parameterised unitaries rather than exponentials of fixed Hamiltonians. Its abstract emphasises mixers that keep the state inside a feasible subspace when the problem has hard constraints, and it gives mappings for eight problems. On the house graph such a mixer would never choose both ends of an edge, at the price of more complex controlled gates.",
        "Recursive QAOA, from Bravyi, Kliesch, Koenig and Tang (arXiv:1910.08980; Physical Review Letters 125, 260505), uses QAOA only to pick which variables to eliminate. After each run it measures Mⱼₖ = ⟨ZⱼZₖ⟩ on every edge, takes the pair with the largest |M|, imposes Zⱼ = sign(M)·Zₖ, substitutes, and repeats on the smaller problem until a threshold size, which is solved by brute force. Their numerics used Ising instances with ±1 couplings on random 3-regular graphs, 16 instances each at n = 32 and n = 100, and found level-1 RQAOA significantly better than level-1 QAOA. Because elimination couples distant variables, the locality arguments below do not apply to it.",
        "Parameter concentration removes much of the outer loop for random instance families. Brandão, Broughton, Farhi, Gutmann and Neven (arXiv:1812.04170) proved that for Max-Cut on large 3-regular graphs at low depth the value at fixed angles is nearly the same for typical instances, everywhere in the landscape, and reported that angles good at about 10 bits stay good at about 24 bits. Linear-ramp QAOA fixes γₖ and βₖ to a straight-line schedule with no optimisation at all, which is why Montañez-Barrera and co-authors use it as a benchmark.",
        "Exact analysis at higher depth became possible for some families. Basso, Farhi, Marwaha, Villalonga and Zhou (arXiv:2110.14206; TQC 2022) derived an iteration that gives QAOA’s Max-Cut performance on large-girth D-regular graphs at any p, with cost O(p²4ᵖ), proved that it also gives the averaged Sherrington–Kirkpatrick result, and evaluated it up to p = 20. They report that at p = 11, in the limit of large degree, QAOA beats every classical algorithm they knew of that does not rely on unproven conjectures.",
      ],
    },
    {
      heading: "Where shallow QAOA provably loses, and to which classical method",
      body: [
        "The usual classical yardstick is Goemans–Williamson: a semidefinite relaxation followed by rounding with a random hyperplane, which guarantees about 0.878 of the maximum cut on every graph. Bravyi and co-authors quote it in exactly that form and prove that constant-depth QAOA cannot match it on some graphs. Their Corollary 1 gives, for every degree D ≥ 3, a family of bipartite D-regular graphs on which level-p QAOA’s ratio is at most 5/6 + √(D − 1)/(3D), provided p·D < (1/3)log₂ n − 4 (we read the garbled exponent in the PDF as 1/D, which their appendix supports). Evaluating the bound for this page: it is 0.990 at D = 3, 0.880 at D = 50, and first drops below 0.878 at D = 55 (0.8779). At p = 1 and D = 55 the depth condition needs log₂ n > 177. The theorem concerns asymptotics, not graphs anyone will store.",
        "Hastings (arXiv:1905.07047, 2019) compared one step of QAOA with one step of classical local algorithms on triangle-free D-regular Max-Cut, measuring each by how far its cut fraction exceeds 1/2. One-step QAOA achieves 1/2 + (1/(2√D))(1 − 1/D)^((D−1)/2), which is at least 0.3032/√D above 1/2. A threshold algorithm, in which each vertex starts random and flips if too many neighbours agree with it, beats QAOA for every D from 3 to 1,000 except 3, 4, 6 and 11, and for those four he gave modified local algorithms that win. At D = 2 the two tie. The table shows his values next to the QAOA formula evaluated for this page.",
      ],
      table: {
        caption: "Excess over 1/2 of the expected cut fraction, triangle-free D-regular Max-Cut, one step each (classical columns are Hastings’s 2019 reported values; the QAOA column is his formula recomputed for this page)",
        headers: ["Degree D", "One-step QAOA", "Threshold algorithm", "Generalised local algorithm", "Winner"],
        rows: [
          ["2", "0.2500", "equal to QAOA", "not needed", "tie"],
          ["3", "0.1925", "0.1875", "0.1980 (continuous spins)", "classical"],
          ["4", "0.1624", "0.1406", "0.1693 (continuous spins)", "classical"],
          ["5", "0.1431", "0.1562", "not needed", "classical"],
          ["6", "0.1294", "0.1221", "0.13018 (soft threshold)", "classical"],
          ["8", "0.1108", "0.1166", "not needed", "classical"],
          ["11", "0.0936", "0.0925", "0.09868 (soft threshold)", "classical"],
          ["19", "0.0705", "0.0778", "not needed", "classical"],
        ],
      },
      after: [
        "Farhi, Gamarnik and Gutmann (arXiv:2004.09002, 2020) turned locality into a typical-case result for independent sets, the problem family of this page’s worked example. On random graphs with dn/2 edges, QAOA with p below a d-dependent constant times log n cannot find an independent set larger than about 0.854 of the optimum for large d. The proof uses the overlap gap property: near-optimal independent sets of such graphs form clusters separated by gaps, and a local algorithm cannot jump between them. Their abstract notes that even a million qubits only rules out p in single digits, and that above that depth they see no sign of a cap.",
        "Together these say that fixed-depth QAOA is a local algorithm with provable ceilings on some families; they say nothing about depths that grow with n.",
      ],
    },
    {
      heading: "Hardware runs: what was measured and what it does not show",
      body: [
        "Harrigan, Sung and co-authors at Google Quantum AI, about 80 authors in all (arXiv:2004.04197, posted April 2020; Nature Physics, DOI 10.1038/s41567-020-01105-y), ran QAOA on the Sycamore processor with three problem families. Hardware-grid problems matched the chip’s connectivity and went up to 23 qubits at p = 1 to 5; 3-regular Max-Cut (n = 4 to 22, even n only) and the fully connected Sherrington–Kirkpatrick model (n = 3 to 17, limited by the swap network) needed compilation and ran at p = 1 to 3. Their ratio is ⟨C⟩ divided by the minimum energy, so 1 is perfect and 0 is random guessing. They report average two-qubit gate fidelity of 99.4%, readout fidelity of 95.9% and 50,000 repetitions per landscape point. Grid problems kept a roughly size-independent ratio and, averaged over 130 instances with n > 10, performed best at p = 3; compiled problems approached random guessing as n grew, though still above it at n = 17 and p = 3.",
        "Shaydulin and co-authors ran p = 1 QAOA for the LABS problem (next section) on Quantinuum’s H1-1 and H2 trapped-ion systems at up to 18 qubits, with up to three parity checks on six extra qubits for error detection. Post-selection closed the gap to noiseless simulation by 54% on average and up to 65%, with about 10³ two-qubit gates at N = 18; quality fell towards random guessing as N grew.",
        "Montañez-Barrera, Michielsen and Bernal Neira (arXiv:2502.06471, 2025) ran linear-ramp QAOA for weighted Max-Cut on 24 processors from six vendors, up to 156 qubits and 10,000 layers, judging each run against a random sampler at 99.73% confidence. A random string already cuts half the total positive weight on average, so their ratios are not on the 0-is-random scale of the Google paper.",
      ],
      table: {
        caption: "Selected QAOA hardware results (authors’ reported values; ratios use each paper’s own definition)",
        headers: ["Year", "Authors and device", "Problem and size", "Depth", "Reported outcome"],
        rows: [
          ["2020", "Harrigan et al., Google Sycamore (superconducting)", "Hardware-grid Ising, up to 23 qubits", "p = 1 to 5", "Ratio roughly independent of size; best mean at p = 3"],
          ["2020", "Harrigan et al., Google Sycamore", "3-regular Max-Cut n ≤ 22; SK model n ≤ 17", "p = 1 to 3", "Decays towards random guessing with n; above random at n = 17, p = 3"],
          ["2023", "Shaydulin et al., Quantinuum H1-1 and H2 (trapped ion)", "LABS, up to 18 qubits plus 6 check qubits", "p = 1", "Error detection closed 54% (mean) of the gap to noiseless simulation"],
          ["2025", "Montañez-Barrera et al., ibm_fez", "Weighted Max-Cut, 100-qubit chain", "up to p = 10,000", "Coherent behaviour until about p = 300 (990,000 ZZ gates at the deepest)"],
          ["2025", "Montañez-Barrera et al., quantinuum_H2-1", "Fully connected weighted Max-Cut, 56 qubits", "p = 3 (4,620 ZZ gates)", "r = 0.872, passed the random-sampler test"],
        ],
      },
      after: [
        "Two 2025 gate counts check by hand: 56 × 55/2 = 1,540 edges times three layers is 4,620, and 99 chain edges times 10,000 layers is 990,000. None of these runs beats a classical computer: a chain has no cycles, so its maximum cut takes every edge and is read off directly, and the other instances are within reach of classical solvers. They measure how much coherent computation a device sustains, a hardware result.",
      ],
    },
    {
      heading: "The 2023 LABS scaling evidence, read closely",
      body: [
        "The low autocorrelation binary sequences (LABS) problem asks for a sequence of N spins sᵢ = ±1 that minimises the sidelobe energy, the sum of squared autocorrelations at every nonzero lag; the paper notes that this energy has terms of degree 2 and 4, so the cost layer needs four-body phase gates. Shaydulin and co-authors simulated QAOA without noise up to N = 40. They used one set of angles per depth for every size, found by optimising small instances (N from 24 to 31), averaging, and rescaling γ by N. For QAOA, time to solution is 1/p_opt, the expected number of measurements before an optimal sequence appears; for the classical solvers it is mean CPU time in seconds. Fitting N from 28 to 39 gave the exponents in the table. The right-hand column, computed for this page, shows what each base implies for ten more variables.",
      ],
      table: {
        caption: "Fitted time-to-solution scaling for LABS (authors’ reported fits, Shaydulin et al. 2023/2024; the last column is the base raised to the 10th power, computed for this page)",
        headers: ["Method", "Fitted scaling", "95% interval", "Factor for 10 more variables"],
        rows: [
          ["QAOA, p = 12, fixed angles", "1.46ᴺ", "1.42 to 1.50", "≈ 44"],
          ["QAOA + quantum minimum finding", "1.21ᴺ", "1.19 to 1.23", "≈ 6.7"],
          ["Memetic tabu search (classical heuristic)", "1.34ᴺ (1.35ᴺ in Methods)", "1.33 to 1.38", "≈ 19 to 20"],
          ["Gurobi branch and bound, first optimum", "1.615ᴺ", "1.571 to 1.659", "≈ 121"],
          ["Branch and bound, optimality certified", "1.76ᴺ", "not given", "≈ 285"],
        ],
      },
      after: [
        "The headline, better scaling than branch and bound, is in the table, and so are its limits. Because the quantum side counts measurements and the classical side counts seconds, only the exponents are compared, not the absolute times. QAOA alone scales worse than memetic tabu search; only the combination with quantum minimum finding, a Grover-type routine that the authors say needs further advances in error correction and hardware, beats it. The fits use N ≤ 39 and assume the trend continues. The authors themselves note that QAOA may not be the best possible algorithm, that memetic tabu search might gain a quadratic quantum speed-up, that better angle schedules could change the numbers, and that the Θ(N²) cost of the phase operator is left out of the scaling. They estimate about 7.5 × 10⁵ two-qubit gates for N = 67 at p = 12.",
      ],
      bullets: [
        "Which classical method is the baseline, and is it the best known heuristic or an exact solver that also proves optimality?",
        "Is the reported metric the average cost, the best sample, or time to solution, and is the same metric used for the classical side?",
        "Over what range of sizes is a scaling fitted, and could a different range change the exponent?",
        "Were the angles optimised per instance, transferred, or fixed by a schedule, and is the cost of finding them counted?",
      ],
    },
  ],
  refs: [
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/pdf/1411.4028", publisher: "arXiv PDF (Farhi, Goldstone, Gutmann), MIT-CTP/4610", note: "Opened 23 December 2026. Full text: definitions of Fₚ and Mₚ, depth at most mp + p, the Trotterised adiabatic argument for p → ∞ with the warning that p may be exponential, ring values 3/4 to 13/14 for p = 1 to 6 and the conjectured (2p + 1)/(2p + 2), the 0.6924 bound from triangle and crossed-square counting, the variance bound and the m log m repetition count. The abstract page (14 November 2014, single version) was also opened." },
    { title: "From the Quantum Approximate Optimization Algorithm to a Quantum Alternating Operator Ansatz", url: "https://arxiv.org/abs/1709.03489", publisher: "arXiv (Hadfield, Wang, O’Gorman, Rieffel, Venturelli, Biswas); DOI 10.3390/a12020034", note: "Opened 23 December 2026. Abstract page: generalisation to parameterised unitaries, mixers that stay within a feasible subspace for hard constraints, mappings for eight problems; v1 September 2017, v2 February 2019." },
    { title: "For Fixed Control Parameters the Quantum Approximate Optimization Algorithm’s Objective Function Value Concentrates for Typical Instances", url: "https://arxiv.org/abs/1812.04170", publisher: "arXiv (Brandão, Broughton, Farhi, Gutmann, Neven)", note: "Opened 23 December 2026. Abstract page: concentration at fixed angles across typical instances, proved for low depth on large 3-regular Max-Cut, and angles good at about 10 bits remaining good at about 24 bits." },
    { title: "Classical and Quantum Bounded Depth Approximation Algorithms", url: "https://arxiv.org/pdf/1905.07047", publisher: "arXiv PDF (M. B. Hastings), v2 August 2019", note: "Opened 23 December 2026. Full text: the one-step QAOA formula and the 0.3032/√D bound, the threshold algorithm beating one-step QAOA for 3 ≤ D ≤ 1000 except D = 3, 4, 6, 11, the generalised algorithms and their values for those four degrees, and the MAX-3-LIN-2 comparison." },
    { title: "Obstacles to State Preparation and Variational Optimization from Symmetry Protection", url: "https://arxiv.org/pdf/1910.08980", publisher: "arXiv PDF (Bravyi, Kliesch, Koenig, Tang); DOI 10.1103/PhysRevLett.125.260505", note: "Opened 23 December 2026. Full text: Goemans–Williamson quoted at about 0.878, Corollary 1 bound 5/6 + √(D − 1)/(3D) on bipartite D-regular families with its depth condition, the recursive QAOA procedure, and the numerics with 16 instances at n = 32 and 100. The abstract page was also opened." },
    { title: "The Quantum Approximate Optimization Algorithm Needs to See the Whole Graph: A Typical Case", url: "https://arxiv.org/abs/2004.09002", publisher: "arXiv (Farhi, Gamarnik, Gutmann)", note: "Opened 23 December 2026. Abstract page: independent sets on random graphs with dn/2 edges, the bound of about 0.854 of optimal for p below a constant times log n at large d, the overlap gap property, and the remark that a million qubits only rules out single-digit p." },
    { title: "Quantum Approximate Optimization of Non-Planar Graph Problems on a Planar Superconducting Processor", url: "https://arxiv.org/pdf/2004.04197", publisher: "arXiv PDF (Harrigan, Sung and co-authors, Google Quantum AI); DOI 10.1038/s41567-020-01105-y", note: "Opened 23 December 2026. Full text: 23-qubit hardware-grid runs at p = 1 to 5, Max-Cut n = 4 to 22 and SK n = 3 to 17 at p = 1 to 3, the ratio defined against the minimum energy, 99.4% two-qubit and 95.9% readout fidelity, shot counts, and the peak at p = 3 over 130 instances. The abstract page was also opened." },
    { title: "The Quantum Approximate Optimization Algorithm at High Depth for MaxCut on Large-Girth Regular Graphs and the Sherrington-Kirkpatrick Model", url: "https://arxiv.org/abs/2110.14206", publisher: "arXiv (Basso, Farhi, Marwaha, Villalonga, Zhou); DOI 10.4230/LIPIcs.TQC.2022.7", note: "Opened 23 December 2026. Abstract page: iterative formula costing O(p²4ᵖ), its equivalence to the SK ensemble average, evaluation to p = 20, and the statement that at p = 11 QAOA beats all assumption-free classical algorithms known to the authors for large D." },
    { title: "Evidence of Scaling Advantage for the Quantum Approximate Optimization Algorithm on a Classically Intractable Problem", url: "https://arxiv.org/pdf/2308.02342", publisher: "arXiv PDF (Shaydulin and 28 co-authors); DOI 10.1126/sciadv.adm6761", note: "Opened 23 December 2026. Full text: the LABS sidelobe energy with degree-2 and degree-4 terms, TTS defined as 1/p_opt for QAOA and mean CPU time for classical solvers, the fixed angles averaged over N = 24 to 31 with γ rescaled by N, fitted exponents and intervals for QAOA, QAOA with minimum finding, memetic tabu and Gurobi, the N ≥ 28 fit range, p = 12, hardware runs on H1-1 and H2 at up to 18 qubits with error detection and the 54% and 65% figures, the 7.5 × 10⁵ gate estimate, and the authors’ caveats. The abstract page was also opened." },
    { title: "Evaluating the performance of quantum processing units at large width and depth", url: "https://arxiv.org/html/2502.06471v2", publisher: "arXiv HTML (Montañez-Barrera, Michielsen, Bernal Neira), version of 28 May 2025", note: "Opened 23 December 2026. Full HTML text (first 100,000 characters): linear-ramp QAOA on weighted Max-Cut, 24 processors from six vendors, up to 156 qubits and 10,000 layers, the 99.73% random-sampler test, and the reported values for ibm_fez and quantinuum_H2-1 quoted in the table." },
  ],
};
