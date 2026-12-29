import type { DeepProfile } from "../deepTypes";

export const warmStartQaoa: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The Egger–Mareček–Woerner construction, term by term",
      body: [
        "Egger, Mareček and Woerner start from a QUBO, minimise f(x) = xᵀΣx + μᵀx over x ∈ {0, 1}ⁿ, and drop the integrality: the same function is minimised over the box [0, 1]ⁿ. When Σ is positive semidefinite this is a convex quadratic program, so a solver returns the global optimum c* in polynomial time; when Σ is not, they use the semidefinite relaxation instead.",
        "Each relaxed value becomes one qubit. The rotation RY(θᵢ)|0⟩ with θᵢ = 2 arcsin √cᵢ gives cos(θᵢ/2)|0⟩ + sin(θᵢ/2)|1⟩, so qubit i reads 1 with probability cᵢ and the n qubits together sample each string x with probability Πᵢ cᵢ^xᵢ (1 − cᵢ)^(1 − xᵢ). The mixer for qubit i is the 2 × 2 matrix with diagonal (2cᵢ − 1, 1 − 2cᵢ) and both off-diagonal entries −2√(cᵢ(1 − cᵢ)). Written with Pauli matrices it is Hᵢ = −sin θᵢ X − cos θᵢ Z, its eigenvalues are ±1, and its eigenvalue −1 eigenvector is exactly the warm-start qubit. The gate e^(−iβHᵢ) equals RY(θᵢ)·RZ(−2β)·RY(−θᵢ) as a matrix product; all three facts were checked numerically for this page.",
        "Regularisation clips each cᵢ to [ε, 1 − ε] before the angles are computed. At ε = 0.5 every cᵢ becomes 0.5, every θᵢ is 90°, every Hᵢ is −X and the method is standard QAOA. The paper’s reason for ε is the pole problem: at cᵢ = 0 the mixer is −Z, at cᵢ = 1 it is +Z, and since the cost contains only Z and ZZ terms the qubit never leaves its basis state.",
      ],
      table: {
        caption: "From relaxed value to qubit and mixer (computed for this page; θ = 2 arcsin √c)",
        headers: ["Relaxed value c", "θ", "P(read 1)", "Mixer Hᵢ", "Can the mixer move the qubit?"],
        rows: [
          ["0", "0°", "0", "−Z", "No: frozen at |0⟩"],
          ["0.0708", "30.86°", "0.0708", "−0.513X − 0.858Z", "Yes"],
          ["0.25", "60.00°", "0.25", "−0.866X − 0.5Z", "Yes"],
          ["0.3315", "70.31°", "0.3315", "−0.941X − 0.337Z", "Yes"],
          ["0.5", "90.00°", "0.5", "−X (standard QAOA)", "Yes"],
          ["1", "180°", "1", "+Z", "No: frozen at |1⟩"],
        ],
      },
      after: [
        "The guarantee in the paper is a construction, not a theorem about improvement. Flip the sign of the mixer’s off-diagonal entries, set ε = 0.25, γ₁ = 0 and β₁ = π/2: a qubit prepared at c = 0.25 is sent to |1⟩ and one at c = 0.75 to |0⟩, up to a phase. Starting from a GW cut regularised to 0.25 and 0.75, a depth-1 circuit can therefore output the complement of that cut, which has the same value, with certainty. Recomputed for this page, the same move gives P(1) = 0.676 at ε = 0.1 and 0.968 at ε = 0.2, so it works only at ε = 0.25. The authors add that the convergence argument of the original QAOA paper does not carry over to the warm-start mixer and check behaviour numerically instead.",
        "Their simulations used Qiskit’s state-vector simulator. Over 250 random portfolio instances at depth 1 the warm start came closer to the ground-state energy, more so when the relaxation overlapped well with the optimum, and on ten fully connected 30-node Max-Cut graphs a GW start gave a median normalised energy of 0.929 at ε = 0.25 against 0.907 at ε = 0.",
      ],
    },
    {
      heading: "Seven assets, budget three: the relaxation and the starting state",
      body: [
        "This example was built for this page. Seven assets have illustrative expected returns μ, volatilities σ and market sensitivities b. The covariance comes from a one-factor model with a 15% market volatility, Σ = 0.15²·bbᵀ + diag(σ²), whose smallest eigenvalue is 0.0108, so Σ is positive definite. The cost to minimise is f(x) = 100(xᵀΣx − μᵀx) + 10(Σxᵢ − 3)², risk minus return in percentage units plus a budget penalty. Strings list asset 0 first.",
        "Enumerating all 128 strings gives the best portfolio 0010110, assets {2, 4, 5}, with risk 13.11, return 34.0 and f = −20.89. Next come {4, 5, 6} at −20.21, {3, 4, 5} at −19.87, {1, 4, 5} at −17.66 and {2, 3, 4} at −16.89. The best string that breaks the budget scores −11.99, so the penalty of 10 keeps infeasible strings out of the top.",
        "The relaxation keeps the budget as an equality, Σcᵢ = 3, with cᵢ ∈ [0, 1], and is solved with SciPy’s SLSQP. Its optimum is −23.77, 2.88 below the integer optimum. Assets 4 and 5, which pair low volatility with mid-to-high returns, sit at 1; asset 1, the lowest-return asset, sits at 0. At the optimum every fractional asset has the same gradient (−3.3235) while assets 4 and 5 have a lower one and asset 1 a higher one, which is the optimality condition for this problem. Relaxing the penalised QUBO instead, as Qiskit’s converter does, gives a slightly different point, c = (0.0847, 0, 0.3884, 0.2648, 1, 1, 0.3981), whose entries sum to 3.136; the rest of this page uses the budget-constrained version.",
      ],
      table: {
        caption: "Asset data (illustrative), relaxed solution and warm-start angles at ε = 0 (computed for this page with NumPy and SciPy)",
        headers: ["Asset", "Return μ", "Volatility σ", "Sensitivity b", "Variance Σᵢᵢ", "Relaxed cᵢ", "θᵢ"],
        rows: [
          ["0", "13%", "0.28", "1.0", "0.1009", "0.0708", "30.86°"],
          ["1", "7%", "0.11", "0.8", "0.0265", "0", "0°"],
          ["2", "10%", "0.19", "0.5", "0.0417", "0.3315", "70.30°"],
          ["3", "12%", "0.20", "0.8", "0.0544", "0.2279", "57.03°"],
          ["4", "11%", "0.11", "0.5", "0.0177", "1", "180°"],
          ["5", "13%", "0.10", "0.8", "0.0244", "1", "180°"],
          ["6", "13%", "0.27", "0.5", "0.0785", "0.3699", "74.92°"],
        ],
      },
      after: [
        "Rounding the relaxation in the obvious way, keeping the three largest cᵢ, gives {4, 5, 6} at −20.21: the second-best portfolio. The relaxation knows that assets 4 and 5 belong in the answer but ranks asset 6 (0.3699) above asset 2 (0.3315), while the integer optimum picks asset 2 because its lower volatility matters more once only whole positions are allowed.",
        "Before any layer the warm state already helps. With ε = 0 the probability that one shot returns {2, 4, 5} is 0.1498, nineteen times the uniform 1/128 = 0.0078, and 44% of shots meet the budget against 27% for the uniform state. Larger ε weakens the bias: 0.1058 at ε = 0.1 and 0.0496 at ε = 0.25.",
      ],
    },
    {
      heading: "Depths 1 and 2 on the portfolio: what ε does",
      body: [
        "For each ε the depth-1 angles were found by a 401 × 61 grid over γ and β followed by Nelder–Mead from the eight best grid points, and the depth-2 angles by Nelder–Mead from 30 random starts plus two starts built from the depth-1 angles; depth-2 values are therefore the best found, not proven optima. The objective was the expected cost ⟨f⟩, as a variational run would use. The best depth-1 angles were (γ, β) = (0.0522, 0.3049) at ε = 0, (0.0361, 0.2844) at ε = 0.1, (0.0313, 0.2626) at ε = 0.25 and (−0.0272, −0.2596) for standard QAOA.",
      ],
      table: {
        caption: "Warm-start QAOA on the 7-asset example, exact state-vector simulation run on 29 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1 (optimum f = −20.89; ε = 0.5 is standard QAOA)",
        headers: ["ε", "Depth 0 ⟨f⟩", "Depth 0 P(opt)", "Depth 1 ⟨f⟩", "Depth 1 P(opt)", "Depth 1 P(feasible)", "Depth 2 ⟨f⟩", "Depth 2 P(opt)", "Shots for 99% at depth 1"],
        rows: [
          ["0", "−12.43", "0.1498", "−16.72", "0.2609", "0.7564", "−19.70", "0.3347", "16"],
          ["0.1", "−7.80", "0.1058", "−15.20", "0.1862", "0.6863", "−18.37", "0.2620", "23"],
          ["0.25", "−0.99", "0.0496", "−12.64", "0.0997", "0.6632", "−16.16", "0.1496", "44"],
          ["0.5", "+9.15", "0.0078", "−7.88", "0.0198", "0.6126", "−11.37", "0.0334", "230"],
        ],
      },
      after: [
        "At depth 1 the ε = 0 warm start samples the optimum 13.2 times as often as standard QAOA, and at depth 2 10.0 times as often, the same direction as the more-than-fivefold gain Egger and co-authors report for their six-asset instance. The shot column uses ln(0.01)/ln(1 − P), the number of shots for a 99% chance of seeing the optimum at least once.",
        "Two details are worth noticing. First, at ε = 0 the qubits for assets 1, 4 and 5 are frozen: the simulation gives P(x₁ = 0) = 1 and P(x₄ = x₅ = 1) = 1 to ten decimal places at the optimised angles, as it must at any angles. Here that costs nothing, because the optimum agrees with all three frozen values; in 400 random six-asset instances of the same kind generated for this page, no relaxed 0 or 1 disagreed with the integer optimum, which is reassuring for this model but proves nothing in general. Second, the single most likely string at depth 1 and ε = 0 is the rounded answer {4, 5, 6} (probability 0.2963), just ahead of the optimum (0.2609): the circuit has not fully corrected the relaxation’s ranking, but it samples both, and the best of 16 shots is very likely to be the true optimum.",
        "How much of the gain comes from the mixer? Keeping the ε = 0.25 warm state but using the standard X mixer gives ⟨f⟩ = −12.39 and P(opt) = 0.0925 at depth 1, against −12.64 and 0.0997 with the warm-start mixer. On this instance at depth 1 the starting state does almost all of the work.",
      ],
    },
    {
      heading: "An 8-node Max-Cut where the warm start hurts",
      body: [
        "The second example is a random weighted graph generated for this page (NumPy seed 21, each pair joined with probability 0.5, integer weights 1 to 9). Its 16 edges, written i–j:w, are 0–4:3, 0–6:6, 0–7:7, 1–3:9, 1–6:9, 2–3:8, 2–4:5, 2–5:9, 2–6:1, 2–7:6, 3–4:8, 3–5:3, 4–5:1, 4–7:2, 5–7:7 and 6–7:5, total weight 89. Exhaustive search gives a maximum cut of 67, reached only by 10010110 and its complement; a uniformly random cut averages 44.5.",
        "The Max-Cut SDP, solved here by a Burer–Monteiro factorisation and confirmed by a matching dual certificate, has value 69.2256 and its solution matrix has rank 2: the eight unit vectors all lie in one plane. Goemans–Williamson rounding cuts the vectors with a random line through the origin, and with eight vectors in a plane only eight different cuts can come out. Their values are 56, 58, 63, 64, 65 and 66; the optimum cannot be produced, because vertices 0 and 1, which the optimum puts on opposite sides, have vectors only 1.11° apart. Over 200,000 sampled roundings the cut was 66 with probability 0.4135 and the average was 63.36, matching the exact GW expectation of 63.3613, which is 0.9153 of the SDP bound and 0.9457 of the true optimum.",
        "The best GW cut, 11101100 with value 66, differs from the optimum 01101001 in three bits, and no single flip or pair of flips improves it, so simple local search from it does not find 67 either.",
      ],
      table: {
        caption: "Expected cut and probability of the optimum (67) on the 8-node graph, exact state-vector simulation run on 29 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; depth-2 values are the best found",
        headers: ["Starting state and mixer", "Depth 0 ⟨cut⟩", "Depth 0 P(opt)", "Depth 1 ⟨cut⟩", "Depth 1 P(opt)", "Depth 2 ⟨cut⟩", "Depth 2 P(opt)"],
        rows: [
          ["Standard QAOA (ε = 0.5)", "44.50", "0.0078", "57.56", "0.0515", "60.72", "0.0910"],
          ["GW cut, ε = 0, warm-start mixer", "66.00", "0", "66.00", "0", "66.00", "0"],
          ["GW cut, ε = 0.1, warm-start mixer", "58.26", "0.0006", "64.19", "0.0020", "65.32", "0.0008"],
          ["GW cut, ε = 0.25, warm-start mixer", "49.875", "0.0041", "60.57", "0.0211", "63.29", "0.0225"],
          ["GW cut, ε = 0.25, sign-flipped mixer", "49.875", "0.0041", "66.00", "0", "66.00", "0"],
          ["GW cut as a basis state, standard X mixer", "66.00", "0", "66.00", "0", "66.00", "0"],
          ["SDP vectors on the Bloch circle, aligned mixer", "62.57", "0.00005", "65.03", "0.0001", "65.43", "0.0001"],
        ],
      },
      after: [
        "Read across the rows. Every warm start raises the expected cut above standard QAOA, and at ε = 0.1 and depth 2 the expectation (65.32) is above GW’s own expectation (63.36). But none of them finds the optimum more often than standard QAOA does, because the starting state concentrates probability around a string three flips away from it. Maximising ⟨cut⟩ even lowers P(opt) from depth 1 to depth 2 at ε = 0.1 (0.0020 to 0.0008).",
        "The ε = 0 row is the stuck state in its purest form: a GW cut is integral, every qubit sits at a pole, the warm-start mixer is ±Z on every qubit, and the output is the starting cut with probability 1 at any angles; three random angle sets were checked to twelve decimal places. The basis-state row, the setting Cain and co-authors studied, behaves the same way: the best angles found simply return the starting cut or its complement. The sign-flipped row confirms Egger and co-authors’ construction: the optimiser settles at γ = 0, β = −π/2 and returns the GW cut with certainty, so the expectation equals 66 but nothing better is ever sampled.",
        "The last row follows the idea of Tate and co-authors: the rank-2 SDP vectors are placed on a great circle of the Bloch sphere, rotated by the angle (144.5°, chosen for this page) that maximises the depth-0 expected cut, and each qubit’s mixer is aligned with its own Bloch vector. It starts at 62.57 and reaches 65.43 at depth 2, yet it inherits the SDP’s blind spot: vertices 0 and 1 point almost the same way, so cuts separating them stay improbable.",
      ],
    },
    {
      heading: "Tate and co-authors: SDP vectors, aligned mixers and convergence",
      body: [
        "Tate, Farhadi, Herold, Mohler and Gupta (arXiv, October 2020) solve a low-rank Burer–Monteiro version of the Max-Cut SDP with rank 2 or 3, keeping the best of five local optima, rotate the vectors either uniformly at random or so that a chosen vertex points to the top, and map each vector to a qubit on the Bloch sphere: rank-2 vectors to the yz-plane, rank-3 vectors by spherical angles. They keep the standard mixer ΣXᵢ and start the angles near zero. Their QAOA-Warm beat standard QAOA’s average ratio on 96.8%, 90.0%, 72.8% and 53.6% of 1,264 graphs at p = 1, 2, 4 and 8, with an average ratio of about 0.958 at p = 1 for rank 2. Their Theorem 3 shows that for some initial states this version does not converge to the maximum cut as p → ∞, and they give a single edge started in |+−⟩ as a state that stalls at half the cut.",
        "The 2023 Quantum paper by Tate, Moondra, Gard, Mohler and Gupta replaces the mixer. For a qubit whose initial Bloch vector is (xⱼ, yⱼ, zⱼ) the mixer term is xⱼX + yⱼY + zⱼZ, so each qubit rotates about its own starting direction and the warm start is the mixer’s top eigenstate; for qubits in the xz-plane with x > 0 this is Egger and co-authors’ mixer. Their Theorem 1 states that if the initial state is a product state with no qubit at a pole, the best expected cut converges to the maximum cut as p → ∞. Qubits at a pole are excluded for the reason this page’s ε = 0 rows show.",
        "Projected GW warm starts guarantee 0.658 (rank 2) and 0.585 (rank 3) of the maximum cut at depth 0 for non-negative weights, against 0.5 for the uniform state. On 1,148 graphs the method came within 0.01 of the best competing method on 99.6% of graphs at p = 4. On a 20-node unweighted graph built after Karloff, where GW reaches 0.912, ideal simulation had it beat GW from p = 2, while standard QAOA needed p > 4. They also tested single-cut starts perturbed by a small angle: at θ* = 0.1 only 0.7% of instances reached a 99% ratio by p = 8, against 98.1% for rank-2 SDP starts, which matches the 8-node example above.",
      ],
    },
    {
      heading: "Variants side by side",
      body: [
        "The table lists the main published versions with what each tested and found. All numbers are the authors’ reported values from the sources opened for this page; none of the works claims a speed-up over classical solvers.",
      ],
      table: {
        caption: "Published warm-start QAOA variants (authors’ reported values)",
        headers: ["Year", "Authors", "Initial state and mixer", "Tested on", "Reported finding"],
        rows: [
          ["2020 (Quantum 2021)", "Egger, Mareček, Woerner", "RY angles from a QP relaxation or a GW cut, clipped by ε; rotated mixer", "Simulation: 6-asset portfolios, Max-Cut up to 30 nodes", "Optimum sampled over 5× as often as standard QAOA at p = 1 to 5; warm-started recursive QAOA beats recursive QAOA"],
          ["2020", "Tate, Farhadi, Herold, Mohler, Gupta", "Rank-2 or rank-3 SDP vectors on the Bloch sphere; standard X mixer", "Simulation, 1,264 graphs with 2 to 12 nodes, p up to 8", "Better than standard QAOA on 96.8% of instances at p = 1, 53.6% at p = 8; some starts never converge"],
          ["2022", "Cain, Farhi, Gutmann, Ranard, Tang", "Basis state of a good classical string; standard mixer", "Numerics and analytical arguments", "Little or no improvement over the starting string"],
          ["2023", "Tate, Moondra, Gard, Mohler, Gupta", "Projected GW or rank-2/3 SDP vectors; mixer aligned to each Bloch vector", "Simulation of 1,148 graphs up to 11 nodes; IBM Guadalupe (16 qubits); Quantinuum H1-1 (20 qubits)", "Converges as p → ∞ when no qubit is at a pole; beats GW on all but 3 graphs at p = 8"],
          ["2024", "Augustino, Cain, Farhi, Gupta, Gutmann, Ranard, Tang, Van Kirk", "GW vectors projected to a random plane, axes optimised at p = 0; aligned mixer; fixed tree angles", "Simulation of 3-regular graphs, 20 to 28 vertices exactly and 64 to 512 by tensor networks", "At p ≳ 3 the expected cut is at least comparable to GW"],
          ["2025", "Bhattacharyya, Capriotti, Tate", "QUBO mapped to Max-Cut on n + 1 vertices, then SDP warm starts", "Simulation of 16-variable QUBOs of five kinds", "Projected GW best on some classes, the QP-relaxed start on others"],
        ],
      },
      after: [
        "Two threads run through the table. With the standard X mixer a biased start can stall, and aligning the mixer with the start restores convergence in the infinite-depth limit. And every reported gain is at small p; the papers that track larger p see standard QAOA catch up.",
      ],
    },
    {
      heading: "What has run on quantum hardware",
      body: [
        "Egger and co-authors report no hardware runs. Tate and co-authors (2023) ran their method on two devices. On IBM’s 16-qubit Guadalupe processor they used a weighted graph matching the device’s heavy-hex layout, with weights drawn from [−10, 10] and a maximum cut of about 33.96, at depths 0, 1 and 2. Angles were found in simulation and refined with 20 COBYLA steps of 8,192 shots each, with state-preparation-and-measurement error mitigation, and the warm-start version found larger cuts than standard QAOA both in simulation and on the device; they note a drop in solution quality for standard QAOA on hardware at higher depth. On Quantinuum’s 20-qubit H1-1 trapped-ion system they ran the 20-node Karloff graph from a GW start at p ≤ 2, with one evaluation of 1,000 shots per depth at angles from noiseless simulation, and report that it outperformed GW’s average performance.",
        "IBM’s Quantum Platform tutorial on warm-start QAOA runs a 40-node random 3-regular graph with 60 edges on ibm_pittsburgh at depth 1. Its reported numbers: SDP bound 55.73, best GW cut 54, best sampled WS-QAOA cut 54, mean sampled cut 47.06, and 726 of 8,192 shots (8.9%) at the best cut, after 28 optimiser iterations; the transpiled circuit had 354 two-qubit gates and depth 208.",
      ],
      bullets: [
        "Shown: at small depth, warm starts sample better cuts than standard QAOA on the same device, and a 40-qubit circuit can return the GW cut it was given in 8.9% of shots.",
        "Not shown: any hardware run that samples a better cut than the classical warm start itself on an instance where the optimum is unknown, or any timing advantage. The 20-node H1-1 result is compared with GW’s average, not its best of many roundings, which a classical computer gets almost free.",
      ],
    },
    {
      heading: "Resource count for the two worked examples",
      body: [
        "A warm start changes the single-qubit part of the circuit and adds a classical pre-processing step; the expensive two-qubit layer is untouched. The counts below assume all-to-all connectivity, before any SWAP routing, and count one gate per rotation.",
      ],
      table: {
        caption: "Resources per QAOA run, standard against warm-start, for this page’s examples (counts computed for this page)",
        headers: ["Quantity", "Standard QAOA", "Warm-start QAOA", "7-asset portfolio", "8-node Max-Cut"],
        rows: [
          ["Qubits", "n", "n", "7", "8"],
          ["Initial-state gates", "n Hadamards", "n RY rotations", "7", "8"],
          ["RZZ gates per layer", "one per coupling", "same", "21 (dense after the penalty)", "16"],
          ["Mixer gates per layer", "n RX", "3n (RY, RZ, RY)", "7 against 21", "8 against 24"],
          ["Classical pre-processing", "none", "one relaxation, plus rounding for Max-Cut", "7-variable quadratic program", "8 × 8 SDP and GW rounding"],
          ["Shots for a 99% chance of the optimum, depth 1", "ln(100)/P(opt)", "ln(100)/P(opt)", "230 against 16 (ε = 0)", "88 against 216 (ε = 0.25)"],
        ],
      },
    },
    {
      heading: "Code: from relaxation to warm-start angles",
      body: [
        "The listing solves the portfolio relaxation and computes, for four values of ε, the RY angles and the depth-0 probability of the optimal portfolio, a product of per-qubit probabilities.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: c* = [0.0708 0. 0.3315 0.2279 1. 1. 0.3699], relaxed cost = −23.7721; P(best) = 0.1498, 0.1058, 0.0496 and 0.0078 for ε = 0, 0.1, 0.25 and 0.5, with θ for asset 0 of 30.9°, 36.9°, 60.0° and 90.0°.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import minimize",
          "mu = np.array([13, 7, 10, 12, 11, 13, 13]) / 100",
          "vol = np.array([0.28, 0.11, 0.19, 0.20, 0.11, 0.10, 0.27])",
          "beta = np.array([1.0, 0.8, 0.5, 0.8, 0.5, 0.8, 0.5])",
          "Sig = 0.15**2 * np.outer(beta, beta) + np.diag(vol**2)",
          "g = lambda x: 100 * (x @ Sig @ x - mu @ x)",
          "n, B = 7, 3",
          "res = minimize(g, np.full(n, B / n), bounds=[(0, 1)] * n, method='SLSQP',",
          "               constraints=[{'type': 'eq', 'fun': lambda x: x.sum() - B}],",
          "               options={'ftol': 1e-15, 'maxiter': 1000})",
          "c = np.clip(res.x, 0, 1)",
          "print('c* =', np.round(c, 4), ' relaxed cost =', round(res.fun, 4))",
          "best = np.array([0, 0, 1, 0, 1, 1, 0])        # assets 2, 4, 5",
          "for eps in [0.0, 0.1, 0.25, 0.5]:",
          "    ce = np.clip(c, eps, 1 - eps)",
          "    theta = 2 * np.arcsin(np.sqrt(ce))         # RY angle per qubit",
          "    p_opt = np.prod(np.where(best == 1, ce, 1 - ce))",
          "    print(f'eps={eps:<4}  theta(deg)={np.round(np.degrees(theta), 1)}  P(best)={p_opt:.4f}')",
        ],
      },
    },
    {
      heading: "Open questions and how to read warm-start claims",
      body: [
        "Truger and co-authors’ mapping study in ACM Computing Surveys counted 80 publications on warm-starting quantum algorithms from 2018 to mid-2022, with QAOA the most frequent algorithm (35 mentions). Most of that literature is simulation.",
      ],
      bullets: [
        "Does depth help at scale? Simulations up to 512 vertices (Augustino and co-authors) put warm-start QAOA level with GW at p ≳ 3; whether larger p beats the best classical heuristics, not just GW’s guarantee, is open.",
        "How to choose ε or the rotation: this page’s examples prefer ε = 0 for one problem and make it fatal for the other. A rule that adapts ε to how trustworthy each relaxed value is has not been established.",
        "Reading a claim: check whether the comparison is with standard QAOA (easy to beat at low depth) or with the classical warm start itself, whether GW is represented by its average or by its best of many roundings, whether the depth-2 angles were optimised on hardware or copied from simulation, and whether the instance’s optimum is known.",
        "Watch the metric: a higher expected cost and a higher chance of the optimum are different targets, and in the 8-node example they move apart.",
      ],
    },
  ],
  refs: [
    { title: "Warm-starting quantum optimization", url: "https://arxiv.org/pdf/2009.10095v2", publisher: "arXiv PDF (D. J. Egger, J. Mareček, S. Woerner); published in Quantum 5, 479 (2021), DOI 10.22331/q-2021-06-17-479", note: "Opened 29 December 2026. Full text: QP relaxation for PSD QUBOs and SDP otherwise, θ = 2 arcsin √c*, the mixer matrix with ground state |φ*⟩ and eigenvalue −1, the RY·RZ·RY gate form, the ε clipping rule and ε = 0.5 giving standard QAOA, the sign-flipped GW recovery at ε = 0.25, β = π/2, γ = 0, the 6-asset portfolio (B = 3, penalty 3, q = 2) with the more-than-fivefold gain at p = 1 to 5, the 250-instance study, the 30-node median energies 0.907 and 0.929, warm-started recursive QAOA on 20 and 30 nodes, and that no hardware runs are reported." },
    { title: "Bridging Classical and Quantum with SDP initialized warm-starts for QAOA", url: "https://arxiv.org/pdf/2010.14021", publisher: "arXiv PDF (R. Tate, M. Farhadi, C. Herold, G. Mohler, S. Gupta), v1 27 October 2020", note: "Opened 29 December 2026. Full text and the arXiv abstract page: rank-2 and rank-3 Burer–Monteiro solutions, vertex-at-top and uniform rotations, mapping to the Bloch sphere, standard X mixer with near-zero starting angles, 1,264 graphs of 2 to 12 nodes, the 96.8, 90.0, 72.8 and 53.6% figures at p = 1, 2, 4, 8, average ratio about 0.958 at p = 1, Theorem 3 on non-convergence and the stalled |+−⟩ example; no hardware runs." },
    { title: "Warm-Started QAOA with Custom Mixers Provably Converges and Computationally Beats Goemans-Williamson's Max-Cut at Low Circuit Depths", url: "https://arxiv.org/pdf/2112.11354", publisher: "arXiv PDF (R. Tate, J. Moondra, B. Gard, G. Mohler, S. Gupta); published in Quantum 7, 1121 (26 September 2023)", note: "Opened 29 December 2026. Full text and the Quantum journal page: the aligned mixer xX + yY + zZ, Theorem 1 (convergence when no qubit is at a pole), depth-0 guarantees 0.658 and 0.585, 1,148 graphs up to 11 nodes, 99.6% within 0.01 at p = 4, all but three beating GW at p = 8, the 20-node Karloff graph with GW ratio 0.912, perturbed single-cut starts (0.7% against 98.1%), and the IBM Guadalupe and Quantinuum H1-1 experiments with their shot counts." },
    { title: "The QAOA gets stuck starting from a good classical string", url: "https://arxiv.org/abs/2207.05089v1", publisher: "arXiv (M. Cain, E. Farhi, S. Gutmann, D. Ranard, E. Tang), 11 July 2022", note: "Opened 29 December 2026. Abstract page only: QAOA started from the basis state of a good classical string shows little to no improvement in numerical experiments, with analytical arguments in some regimes, and the authors limit the claim to their version of warm-starting." },
    { title: "Strategies for running the QAOA at hundreds of qubits", url: "https://arxiv.org/html/2410.03015v1", publisher: "arXiv HTML (B. Augustino, M. Cain, E. Farhi, S. Gupta, S. Gutmann, D. Ranard, E. Tang, K. Van Kirk), October 2024", note: "Opened 29 December 2026. Full HTML text: GW warm starts projected to a random plane with aligned mixer and axes optimised at p = 0, fixed tree angles, 3-regular graphs simulated exactly at 20 to 28 vertices and by tensor networks at 64 to 512, expected cut at least comparable to GW for p ≳ 3, no hardware used." },
    { title: "Solving General QUBOs with Warm-Start QAOA via a Reduction to Max-Cut", url: "https://arxiv.org/html/2504.06253v2", publisher: "arXiv HTML (B. Bhattacharyya, M. Capriotti, R. Tate), 2025", note: "Opened 29 December 2026. Full HTML text: QUBO mapped to Max-Cut on n + 1 vertices, SDP warm starts compared with the QP-relaxed start of Egger et al., 16-variable benchmarks (random, portfolio, 5-city TSP, independent set), depths 0 to 5, problem-dependent winner, simulation only; also its reference list for the Egger et al. Quantum citation." },
    { title: "Warm-Starting and Quantum Computing: A Systematic Mapping Study", url: "https://arxiv.org/pdf/2303.06133", publisher: "arXiv PDF (F. Truger, J. Barzen, M. Bechtold, M. Beisel, F. Leymann, A. Mandl, V. Yussupov); ACM Computing Surveys", note: "Opened 29 December 2026. Full text: 80 publications from 2018 to mid-2022, 88 techniques, the class of biased initial states, QAOA as the most frequent algorithm with 35 mentions, and its summary of Egger et al. as retaining the GW approximation ratio." },
    { title: "Warm-starting quantum optimization (Qiskit Optimization tutorial 10)", url: "https://qiskit-community.github.io/qiskit-optimization/tutorials/10_warm_start_qaoa.html", publisher: "Qiskit Optimization documentation (Qiskit community)", note: "Opened 29 December 2026. Checked the six-variable problem with an exactly-three constraint, the relaxed solution c* ≈ (0.175, 0, 0.971, 0.738, 1.000, 0.144), the RY initial state and Ry(−θ)·Rz(−2β)·Ry(θ) mixer circuit, WarmStartQAOAOptimizer with ε = 0, and the optimum’s probability of 50.1% against 0.8% for standard QAOA." },
    { title: "qiskit_optimization.algorithms.WarmStartQAOAOptimizer", url: "https://qiskit-community.github.io/qiskit-optimization/stubs/qiskit_optimization.algorithms.WarmStartQAOAOptimizer.html", publisher: "Qiskit Optimization API reference (Qiskit community)", note: "Opened 29 December 2026. Checked the constructor parameters (pre_solver, relax_for_pre_solver, qaoa, epsilon default 0.25, num_initial_solutions default 1, warm_start_factory, aggregator, penalty, converters), the ε range 0 to 0.5 with 0.5 meaning standard QAOA, the clipping rule and the two-step solve." },
    { title: "Warm-start QAOA (tutorial)", url: "https://quantum.cloud.ibm.com/docs/tutorials/warm-start-qaoa", publisher: "IBM Quantum Platform documentation", note: "Opened 29 December 2026. Checked the SDP plus GW rounding warm start with ε = 0.25 and custom mixer, the remark that the Max-Cut QUBO is not PSD, the 4-node simulated result (ratio 1.0 against 0.3906), and the 40-node 3-regular run on ibm_pittsburgh: SDP bound 55.73, GW cut 54, best sampled 54, mean 47.06, 726 of 8,192 shots, 28 iterations, 354 two-qubit gates, depth 208, 6-minute Heron r3 estimate." },
  ],
};
