import type { DeepProfile } from "../deepTypes";

export const qdrift: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "Campbell’s sampling rule, his bound and his cost table",
      body: [
        "Campbell’s paper (arXiv:1811.08017; Physical Review Letters 123, 2019) starts from H = Σ h_j H_j with every H_j Hermitian and normalized so that its largest singular value is 1, and every h_j a positive real number, which can always be arranged by moving signs into H_j. With λ = Σ h_j, the protocol draws N indices independently from p_j = h_j/λ and applies e^(iτH_j) for each, with the fixed strength τ = tλ/N. The paper uses the sign convention e^(iHt) for the target; this page writes e^(−iHt), which changes nothing in the analysis.",
        "The error measure is the diamond distance d◇(E, F) = ½‖E − F‖◇, defined in the paper’s appendix A with the factor ½. The paper calls this the appropriate measure for a random circuit, since many runs realize the average channel. Appendix B bounds one averaged step by (2λ²t²/N²) e^(2λt/N) and the whole sequence by (2λ²t²/N) e^(2λt/N), which is close to 2λ²t²/N once N is much larger than λt. The pseudocode then sets N = ⌈2λ²t²/ε⌉.",
        "The comparison that made the paper’s case is its Table I, reproduced below with Λ = max h_j. Since λ ≤ ΛL, qDRIFT’s worst case is λ = ΛL, where it still beats deterministic first-order Trotter by a factor L but is expected to lose to higher orders; its best case is weight concentrated in few terms.",
      ],
      table: {
        caption: "Gate-count scalings in Campbell’s Table I (Λ = max h_j, L terms, time t, error ε), with the randomized first-order result of Childs, Ostrander and Su added from their paper",
        headers: ["Method", "Gate count", "Source"],
        rows: [
          ["First-order Trotter, deterministic", "O(L³(Λt)²/ε)", "Campbell 2019, Table I"],
          ["First-order Trotter, random forward or reverse order", "O(t^1.5 L^2.5/ε^0.5) for Λ = O(1)", "Childs, Ostrander, Su 2019"],
          ["Second-order Trotter, deterministic", "O(L^(5/2)(Λt)^(3/2)/ε^(1/2))", "Campbell 2019, Table I"],
          ["Order 2k Trotter, random ordering", "O(L²(Λt)^(1+1/2k)/ε^(1/2k))", "Campbell 2019, Table I"],
          ["qDRIFT, general", "O((λt)²/ε)", "Campbell 2019, Table I"],
          ["qDRIFT, λ = ΛL (all terms equal)", "O(L²(Λt)²/ε)", "Campbell 2019, Table I"],
          ["qDRIFT, λ = Λ√L", "O(L(Λt)²/ε)", "Campbell 2019, Table I"],
        ],
      },
      after: [
        "For molecules Campbell used Hamiltonians generated with OpenFermion for propane in the STO-3G basis and carbon dioxide and ethane in the 6-31G basis, and described ethane as a 60-qubit system. At precision 10⁻³ and time t = 6,000 he reported qDRIFT gate counts lower than the best of the first four Suzuki orders by 591 times for propane, 306 times for carbon dioxide and 1,006 times for ethane. The abstract quotes 306 to 1,591 times; the 1,591 figure is not repeated in the body, so the per-molecule values at t = 6,000 are the ones to cite.",
      ],
    },
    {
      heading: "Why the error is second order and grows as λ²t²/N",
      body: [
        "Write each unitary channel as an exponential of a superoperator: conjugation by e^(−iτH_j) is e^(τℒ_j), where ℒ_j(ρ) = −i[H_j, ρ]. Because ‖H_j‖ = 1, the superoperator ℒ_j has diamond norm at most 2. The averaged qDRIFT step is E = Σ p_j e^(τℒ_j), and the ideal step is e^((t/N)ℒ), where ℒ = Σ h_j ℒ_j.",
        "Expand both to second order. The averaged step is 1 + τ Σ p_j ℒ_j + (τ²/2) Σ p_j ℒ_j² + …, and the first-order term equals (t/N)ℒ exactly because τ p_j = h_j t/N. The ideal step is 1 + (t/N)ℒ + (t²/2N²)ℒ² + …. The difference starts at second order, with (τ²/2) Σ p_j ℒ_j² bounded by 2τ² = 2λ²t²/N² and (t²/2N²)ℒ² bounded by 2λ²t²/N², which is where the λ² comes from. Halving the diamond norm, as d◇ does, and summing the whole tail of the series gives Campbell’s per-step bound; errors of successive channels add at most linearly, so N steps give at most N times that.",
        "Nothing in this argument looks at commutators. That is both the strength and the weakness: the bound holds for any set of terms, however badly they fail to commute, but it cannot become smaller when terms nearly commute, which is where Trotter formulas gain.",
      ],
      bullets: [
        "The factor e^(2λt/N) matters only when N is comparable to λt; at N = 1,000 in the example below it is 1.0033.",
      ],
    },
    {
      heading: "A 255-term Hamiltonian with weights 1/k², and one sampled sequence",
      body: [
        "The model for this page is an illustration, chosen to have many terms of very uneven size, as molecular Hamiltonians do, while staying small enough for exact checks. It uses four qubits and all 255 Pauli strings other than the identity. The strings are put in a fixed pseudo-random order (NumPy’s default generator with seed 7), and the string of rank k gets weight h_k = 1/k². So L = 255, Λ = 1 and λ = 1.6410, and the spectrum runs from −1.2836 to 1.2929.",
        "The strings have Pauli weight 1 (12 strings), 2 (54), 3 (108) and 4 (81). Of the 32,385 pairs of terms, 16,320 anticommute, so this is not a nearly commuting model. The ten largest terms carry weight 1.5498 and the remaining 245 only 0.0913, and 231 terms have selection probability below 10⁻³.",
        "For t = 1 and N = 2,198, the gate count that reaches ε = 10⁻³ below, every gate has angle τ = λt/N = 7.466 × 10⁻⁴. The table follows one sequence drawn with seed 1. Its first twelve picks, by rank, were 1, 12, 1, 11, 1, 1, 3, 1, 1, 1, 2, 1. The total angle given to a term is its count times τ, which should average h_k t.",
      ],
      table: {
        caption: "The five heaviest terms and one qDRIFT sequence of N = 2,198 gates at t = 1 (computed 26 December 2026; counts are from one random draw)",
        headers: ["Rank k", "Pauli string", "h_k", "p_k = h_k/λ", "Expected count N p_k", "Observed count", "Observed total angle", "Target h_k t"],
        rows: [
          ["1", "Z I X Y", "1", "0.6094", "1,339.4", "1,361", "1.0161", "1"],
          ["2", "Z I I Y", "0.25", "0.1523", "334.9", "318", "0.2374", "0.25"],
          ["3", "Z I I X", "0.1111", "0.0677", "148.8", "154", "0.1150", "0.1111"],
          ["4", "Y X Y X", "0.0625", "0.0381", "83.7", "76", "0.0567", "0.0625"],
          ["5", "I X X X", "0.04", "0.0244", "53.6", "52", "0.0388", "0.04"],
          ["11 to 255", "245 strings", "0.0913 in total", "0.0556 in total", "122.2", "131", "0.0978", "0.0913"],
        ],
      },
      code: {
        caption: "qDRIFT on the 255-term model for one input state. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: lambda = 1.6410, tau = 7.466e-04; first picks (rank): [1, 12, 1, 11, 1, 1, 3, 1]; trace distance, this one sequence: 0.0284",
        lines: [
          "import itertools, numpy as np, scipy.linalg as sla",
          "from functools import reduce",
          "P = {\"I\": np.eye(2), \"X\": np.array([[0, 1], [1, 0]]),",
          "     \"Y\": np.array([[0, -1j], [1j, 0]]), \"Z\": np.diag([1, -1])}",
          "names = [\"\".join(c) for c in itertools.product(\"IXYZ\", repeat=4)][1:]",
          "order = np.random.default_rng(7).permutation(255)",
          "terms = [(names[order[k]], 1 / (k + 1) ** 2) for k in range(255)]",
          "mats = [reduce(np.kron, [P[c] for c in s]) for s, _ in terms]",
          "h = np.array([w for _, w in terms]); lam = h.sum(); p = h / lam",
          "H = sum(w * M for w, M in zip(h, mats))",
          "t, N = 1.0, 2198",
          "tau = lam * t / N                       # every gate has the same angle",
          "seq = np.random.default_rng(1).choice(255, size=N, p=p)",
          "psi = np.zeros(16, complex); psi[0] = 1  # input |0000>",
          "for j in seq:                           # e^(-i tau P_j) = cos(tau) I - i sin(tau) P_j",
          "    psi = np.cos(tau) * psi - 1j * np.sin(tau) * (mats[j] @ psi)",
          "exact = sla.expm(-1j * t * H)[:, 0]",
          "print(\"lambda = %.4f, tau = %.3e\" % (lam, tau))",
          "print(\"first picks (rank):\", (seq[:8] + 1).tolist())",
          "print(\"trace distance, this one sequence: %.4f\" % np.sqrt(1 - abs(np.vdot(exact, psi)) ** 2))",
        ],
      },
      after: [
        "Only 54 of the 255 terms appeared in this sequence at all. The tail was over-sampled by 9 draws and the second term under-sampled by 17; such fluctuations average out across runs, not within one circuit.",
      ],
    },
    {
      heading: "The averaged channel’s error against N, bracketed from both sides",
      body: [
        "For a four-qubit model the averaged channel can be built exactly: the one-step channel E = Σ p_j (conjugation by e^(−iτP_j)) is a 256 × 256 matrix, and its N-th power is the average over all 255^N sequences. Rather than solve the semidefinite program for the diamond distance, this page brackets it. The lower value is the largest output trace distance found by alternating optimization over input states entangled with a four-qubit reference, from three random starts; on unitary channels, where an exact formula exists, the procedure reproduced the exact value to nine digits. The upper value is the largest eigenvalue of the partial trace, over the output, of the absolute value of the Choi matrix, halved; this is a valid upper bound because the diamond norm is attained on inputs of the form (√ρ ⊗ I)|Ω⟩ and the trace norm of X(P − Q)X is at most the trace of X(P + Q)X.",
        "The fixed-input column is the trace distance for the single input |0000⟩, the quantity Chen, Huang, Kueng and Tropp call the fixed-input error. Campbell’s bound uses the exponential factor from his appendix.",
      ],
      table: {
        caption: "Averaged qDRIFT error at t = 1 on the 255-term model, d◇ = ½‖·‖◇ (computed 26 December 2026 with NumPy 2.5.3 and SciPy 1.18.1)",
        headers: ["N", "d◇ lower", "d◇ upper", "Fixed input |0000⟩", "Campbell bound (2λ²t²/N)e^(2λt/N)", "Upper ÷ bound"],
        rows: [
          ["10", "0.1842", "0.1908", "0.1403", "0.7478", "0.255"],
          ["30", "0.06770", "0.06973", "0.05019", "0.2003", "0.348"],
          ["100", "0.02107", "0.02165", "0.01546", "0.05566", "0.389"],
          ["300", "0.007101", "0.007291", "0.005191", "0.01815", "0.402"],
          ["1,000", "0.002138", "0.002195", "0.001561", "0.005404", "0.406"],
          ["3,000", "7.136 × 10⁻⁴", "7.325 × 10⁻⁴", "5.209 × 10⁻⁴", "0.001797", "0.408"],
          ["10,000", "2.142 × 10⁻⁴", "2.198 × 10⁻⁴", "1.563 × 10⁻⁴", "5.388 × 10⁻⁴", "0.408"],
        ],
      },
      after: [
        "Three things stand out. The two brackets differ by at most 4 percent, so the true diamond distance is pinned down. From N = 300 on, N times the error is constant at about 2.20, against 2λ²t² = 5.386 in Campbell’s bound: the 1/N law is exact in practice and the bound is cautious by a factor of about 2.45 for this model. And the fixed input |0000⟩ sees about 71 percent of the worst-case error, so in this small model the input-independent guarantee costs little; Chen and co-authors show that the gap between the two grows with the number of qubits.",
      ],
    },
    {
      heading: "Gate counts at fixed accuracy: qDRIFT against first- and second-order Trotter at t = 1",
      body: [
        "For each target the qDRIFT column is the smallest N whose upper bracket is at most ε, so it is guaranteed; at N − 1 the lower bracket already exceeded 0.97ε for every target, so it is also nearly tight. The Trotter columns use the exact diamond distance between the ideal and the Trotter unitary, found from the eigenphases of their product, and count one rotation per term per step. First order costs 255r rotations for r steps. Second order, with the terms run forwards with half angles and then backwards, costs 2L − 1 = 509 rotations per step, and merging the half rotations where steps meet gives 508r + 1. The commutator-bound column sizes first order by the standard guarantee (t²/2r) Σ_{j<k} ‖[H_j, H_k]‖, which for this model is 0.7597 t²/(2r) in operator norm.",
      ],
      table: {
        caption: "Rotations needed for d◇ ≤ ε at t = 1 on the 255-term model (computed 26 December 2026)",
        headers: ["ε", "qDRIFT, exact", "qDRIFT, Campbell rule", "First-order Trotter, exact (steps)", "First-order, commutator bound", "Second-order Trotter, exact (steps)", "Second order ÷ qDRIFT"],
        rows: [
          ["0.1", "21", "54", "510 (2)", "1,020", "509 (1)", "24.2"],
          ["0.03", "72", "180", "1,530 (6)", "3,315", "1,017 (2)", "14.1"],
          ["0.01", "219", "539", "4,335 (17)", "9,690", "1,017 (2)", "4.6"],
          ["0.003", "732", "1,796", "14,025 (55)", "32,385", "2,033 (4)", "2.8"],
          ["0.001", "2,198", "5,386", "42,075 (165)", "96,900", "3,049 (6)", "1.4"],
        ],
      },
      after: [
        "Against first order qDRIFT wins by a factor of 19 to 24 at every target, the L-dependence Campbell’s table predicts. Against second order the story is a floor effect: one Trotter step already costs 509 rotations, so at loose accuracy qDRIFT is 24 times cheaper, but second order’s error falls as 1/r² while qDRIFT’s falls as 1/N, and the ratio shrinks to 1.4 at ε = 10⁻³. Extrapolating the two laws, second order would pass qDRIFT near ε ≈ 5 × 10⁻⁴ at this time. With rigorous bounds on both sides, as in Campbell’s paper, the picture shifts toward qDRIFT: its bound is only 2.45 times its true cost, while the first-order commutator bound is 2.3 times the true first-order cost.",
      ],
    },
    {
      heading: "The t² penalty: a time sweep at ε = 10⁻³",
      body: [
        "Holding ε at 10⁻³ and varying the evolution time shows the crossover Campbell warned about. qDRIFT’s count grows by almost exactly 4 for each doubling of t, from 138 at t = 0.25 to 35,153 at t = 4. Second-order Trotter grows more slowly, about as t^1.2 over this range (from 509 to 13,209 rotations as t grows 16-fold).",
      ],
      table: {
        caption: "Rotations needed for d◇ ≤ 10⁻³ against time on the 255-term model (computed 26 December 2026)",
        headers: ["t", "qDRIFT, exact", "qDRIFT, Campbell rule", "First-order Trotter (steps)", "Second-order Trotter (steps)", "Cheapest of the three"],
        rows: [
          ["0.25", "138", "337", "3,315 (13)", "509 (1)", "qDRIFT, by 3.7×"],
          ["0.5", "550", "1,347", "12,750 (50)", "1,525 (3)", "qDRIFT, by 2.8×"],
          ["1", "2,198", "5,386", "42,075 (165)", "3,049 (6)", "qDRIFT, by 1.4×"],
          ["2", "8,789", "21,544", "88,485 (347)", "5,589 (11)", "Second order, by 1.6×"],
          ["4", "35,153", "86,175", "169,575 (665)", "13,209 (26)", "Second order, by 2.7×"],
        ],
      },
      after: [
        "For real molecules the crossover sits far later because L is far larger. Campbell reported that against higher-order Trotter it arrives around t ≈ 10⁷ to 10⁸, where the circuits would need roughly 10²³ to 10²⁵ gates, beyond any planned machine. For phase estimation he works with chemical precision δ_E of about 10⁻⁴, which needs times of at least π/δ_E, and gives an upper-bound count N ≈ 133λ²/(δ_E² P_f³) for qDRIFT, where P_f is the allowed failure probability of one run. He reports two to three orders of magnitude improvement at P_f = 5 percent and states that the advantage vanishes around P_f of 10⁻⁴ to 10⁻⁵, because of the steep P_f³ dependence in that bound.",
        "Günther and co-authors (arXiv 2025) revisited phase estimation with qDRIFT and report numerically that r_tot ≤ 8λ²ε⁻² Pauli rotations suffice in total for an exact ground-state input, using single-ancilla statistical phase estimation rather than the textbook circuit.",
      ],
    },
    {
      heading: "One circuit is not the average: concentration for single sequences",
      body: [
        "An experiment that compiles one random sequence and reuses it for every shot is not running the averaged channel. Chen, Huang, Kueng and Tropp (arXiv:2008.11751) proved what such a single realization achieves. Their Theorem 1 states that for an n-qubit Hamiltonian, N ≥ Ω((n + log(1/δ)) t²λ²/ε²) gates make one random product formula ε-close in diamond distance with probability at least 1 − δ, and their Corollary 1.1 gives an expected error of order √(n t²λ²/N). For one fixed input state the factor n disappears: Theorem 2 needs N ≥ Ω(t²λ² log(1/δ)/ε²) for trace distance ε. In both cases the dependence on ε is 1/ε², against 1/ε for the average, which they explain as the price of losing the cancellation that averaging provides. Their numerics on a Heisenberg chain with λ = 3, t = 2 and N = 160, averaged over 50 runs, show the all-input error growing about as √n while the fixed-input error stays flat.",
        "The 255-term model shows the gap directly. With N = 2,198 and t = 1, this page drew 2,000 independent sequences, applied each to |0000⟩ and compared with the exact state.",
      ],
      bullets: [
        "Mean trace distance of a single sequence: 0.0247; median 0.0229; 90th percentile 0.0370; worst of 2,000: 0.0609.",
        "Exact averaged channel on the same input: 7.1 × 10⁻⁴, about 35 times smaller than the typical single sequence.",
        "Average of the 2,000 sampled output states: 9.0 × 10⁻⁴ from the exact state, close to the exact channel value, with the remainder from finite sampling.",
        "Reference scale √(λ²t²/N) = 0.0350, the size suggested by Corollary 2.1 with its constant set to 1.",
      ],
      after: [
        "So: averaging over fresh sequences, as SqDRIFT and randomized phase estimation do, gets the 1/ε cost; a fixed circuit needs the 1/ε² budget or a check of the realized sequence.",
      ],
    },
    {
      heading: "Keeping the sampling, changing the split: SparSto, composite channels, qSWIFT and partial randomization",
      body: [
        "SparSto, by Ouyang, White and Campbell (Quantum, 2020), keeps each term h_j P_j with probability p_j, rescaled to h_j P_j/p_j so that the random Hamiltonian averages to H, and then applies one randomized first-order Trotter step to the sparse Hamiltonian; terms with p_j = 1 are always kept and the rest get p_j proportional to h_j. The expected gate count per step is Σ p_j. At small budgets it behaves like qDRIFT and at large budgets like randomized first-order Trotter. On carbon dioxide, ethane and propane in STO-3G, each with over a hundred thousand terms, at t = 6,000, the authors report about an order of magnitude improvement over both for intermediate gate budgets.",
        "Hagan and Wiebe’s composite channels (Quantum 7, 1181, 2023) split H = A + B, simulate A with a high-order Trotter–Suzuki formula and B with qDRIFT, and prove diamond-distance bounds. Terms can be assigned at random, a term going to the qDRIFT part with probability min{χ/h_i, 1}, or deterministically by optimized weights, with a spectral-norm cutoff suggested as a starting heuristic. They give conditions under which the composite cost is asymptotically below both pure methods; the text read for this page states these as analytic results. Rajput, Roggero and Wiebe (arXiv 2021, Quantum 2022) hybridized methods in the interaction picture and report a gate complexity scaling as log² of the electric cutoff for the Schwinger model and independent of the electron density for collective neutrino oscillations.",
        "This page tested a composite of its own on the 255-term model, in the spirit of Hagan and Wiebe: per step, a symmetric second-order sweep over the K largest terms, with a qDRIFT block of n samples for the remaining tail inserted at its centre. Each step costs 2K − 1 deterministic rotations after merging plus n random ones. The table gives the cheapest setting found over K ∈ {5, 10, 20, 40} and n ∈ {1, 2, …, 32}, with the error certified by the upper bracket.",
      ],
      table: {
        caption: "Composite (deterministic large terms, qDRIFT tail) against pure methods for d◇ ≤ 10⁻³ on the 255-term model (computed 26 December 2026)",
        headers: ["t", "Best composite: K, n, steps", "Composite rotations (deterministic + random)", "Pure qDRIFT", "Pure second-order Trotter", "Tail weight λ_B"],
        rows: [
          ["1", "5, 4, 10", "131 (91 + 40)", "2,198", "3,049", "0.1774"],
          ["2", "5, 8, 18", "307 (163 + 144)", "8,789", "5,589", "0.1774"],
          ["4", "10, 8, 33", "892 (628 + 264)", "35,153", "13,209", "0.0913"],
        ],
      },
      after: [
        "The saving, 15 to 18 times against the cheaper pure method at each time, comes from two places: the five heaviest terms carry 89 percent of λ and no longer have to be chopped into hundreds of tiny rotations, and the tail weight that qDRIFT must pay for, λ_B = 0.1774 when K = 5, is 11 percent of λ, which cuts its λ² cost by a factor of 86. How much a split saves depends on how concentrated the weights are.",
        "Günther, Witteveen, Schmidhuber, Miller, Christandl and Harrow (arXiv:2503.05647) apply the idea to phase estimation for chemistry, with a second-order formula on the large terms and the randomized Taylor expansion of Wan, Berta and Campbell on the small ones. They report that for hydrogen chains partial randomization improves on fully randomized formulas by more than an order of magnitude, that its cost scales as O(N²ε^(−1.7)) in system size N against O(N^2.5 ε⁻²) fully randomized and O(N^2.1 ε⁻¹) for qubitization with tensor hypercontraction, and, for FeMoco at ε = 0.0016, an estimate of 4,741 circuits with at most 6.4 × 10⁸ Pauli rotations each.",
        "qSWIFT, from Nakaji, Bagherimehrab and Aspuru-Guzik (arXiv:2302.14811), raises the order instead. It adds correction circuits that use one ancilla qubit, so the systematic error falls as ((λt)²/N)^K and the gate count as (λt)²/ε^(1/K). The corrected object is not a physical channel, so it serves to estimate expectation values. For molecular Hamiltonians of about 50 qubits the authors report about 10 times fewer gates than qDRIFT at ε = 10⁻³ with third order, about 1,000 times fewer at 10⁻⁶ with third order and about 10,000 times fewer with sixth order; for an 8-qubit hydrogen Hamiltonian with 184 terms, third order needed about 10 times fewer gates than qDRIFT at about 10⁻³.",
      ],
    },
    {
      heading: "SqDRIFT on IBM Heron processors: what the hardware runs showed",
      body: [
        "The clearest hardware use of qDRIFT so far is as a circuit generator rather than a precise simulator. Piccinelli and co-authors from IBM Quantum, the Hartree Centre, Cambridge and the Max Planck Institute for Solid State Research (arXiv:2508.02578, first posted August 2025, version 3 in October 2026) combine sample-based Krylov quantum diagonalization with qDRIFT. The processor samples bitstrings from qDRIFT circuits for several evolution times, and a classical computer diagonalizes the Hamiltonian in the subspace spanned by those bitstrings. The authors extend the convergence guarantees to cover qDRIFT compilation error and finite sampling.",
        "They write the electronic Hamiltonian as one- and two-body fermionic excitation terms, implement each sampled term as Pauli rotations, and call the qDRIFT sequence length the number of excitations. Hardware runs used 1,000 randomizations per group, 3,000 circuits, with 1,024 shots per circuit. The values below are the authors’ reported ones.",
      ],
      table: {
        caption: "SqDRIFT experiments as reported by Piccinelli et al. (arXiv:2508.02578, opened 26 December 2026)",
        headers: ["System", "Active space and qubits", "Processor", "Circuit size reported", "Result as reported"],
        rows: [
          ["Naphthalene", "10 electrons in 10 orbitals", "IBM Heron r3, ibm_boston", "Two-qubit gate count 113 ± 116, 246 ± 217 and 692 ± 467 for 10, 15 and 25 excitations (LUCJ ansatz: 324)", "Hardware trend follows noiseless simulation; chemical accuracy reported with 25 excitations in simulation"],
          ["Coronene", "24 electrons in 24 π orbitals, 48 qubits", "IBM Heron (ibm_boston named; a Heron r2 is also mentioned)", "Not given in the text read", "Below CISD with a subspace smaller than CISD’s 29,737 determinants; 15-excitation extended SqDRIFT reaches the CCSD reference of −916.282 Ha; FCIQMC best estimate −916.290 Ha"],
        ],
      },
      after: [
        "What this did show: qDRIFT circuits are shallow and varied enough to produce useful samples on a present-day processor at 48 qubits, and a method with a convergence proof can absorb their compilation error. What it did not show: the coronene reference is FCIQMC, itself approximate; hardware noise made accuracy saturate at 20 excitations; the convergence bounds are worst-case and assume good ground-state overlap; and the authors state that an advantage over classical selected configuration interaction remains an open question. The large ± values reflect that each circuit is a different random sequence.",
      ],
    },
    {
      heading: "Open questions, and how to read a qDRIFT claim",
      body: [
        "Several questions are open in the sources read for this page. How to choose the split between deterministic and random terms well is unresolved; Hagan and Wiebe give conditions and heuristics, and Günther and co-authors call the assignment a nontrivial optimization problem. Whether randomized methods can match qubitization’s dependence on precision without its ancilla overhead is open; qSWIFT improves the order but gives up a physical channel. Chen and co-authors leave commutator-based refinements of their random-ordering bounds to future work. And for SqDRIFT, whether sampling-based diagonalization beats classical selected configuration interaction on strongly correlated molecules is, in the authors’ words, not established.",
        "A checklist for news and papers:",
      ],
      bullets: [
        "Which error is quoted: the averaged channel (1/ε cost) or a single fixed circuit (1/ε² cost)?",
        "What is λ, and what is L? A large speed-up over Trotter usually means λ is far below ΛL; on a lattice model the comparison may reverse.",
        "Are both sides sized the same way? Bound against bound, or exact error against exact error. In this page’s example the qDRIFT bound is 2.45 times cautious, and the first-order Trotter bound 2.3 times.",
        "What evolution time? qDRIFT’s cost grows as t², so a speed-up at one time is not a speed-up at all times.",
        "Is the comparison against first-order Trotter only? In the example qDRIFT beat first order by about 20 times but second order only up to t = 1.",
        "For hardware: precise dynamics, or samples for classical post-processing, and against which classical reference?",
      ],
    },
  ],
  refs: [
    { title: "A random compiler for fast Hamiltonian simulation (E. Campbell)", url: "https://arxiv.org/pdf/1811.08017", publisher: "arXiv:1811.08017", note: "Opened 26 December 2026. Full text: checked the sampling rule p_j = h_j/λ with τ = tλ/N, the normalization ‖H_j‖ = 1 and h_j > 0, the definition d◇ = ½‖·‖◇ in appendix A, the per-step and total bounds (2λ²t²/N²)e^(2λt/N) and (2λ²t²/N)e^(2λt/N), N = ⌈2λ²t²/ε⌉, Table I scalings, the O(L²) barrier sentence, the name quantum stochastic drift protocol, the molecules and the 591×, 306× and 1,006× figures at t = 6,000 and ε = 10⁻³, the 306× to 1,591× range in the abstract, the crossover at t ≈ 10⁷ to 10⁸, and the phase-estimation count 133λ²/(δ_E²P_f³)." },
    { title: "Random compiler for fast Hamiltonian simulation: publication record (White Rose Research Online)", url: "https://eprints.whiterose.ac.uk/150026", publisher: "University of Sheffield repository", note: "Opened 26 December 2026. Checked the journal record: Physical Review Letters volume 123, issue 7, 2019, DOI 10.1103/physrevlett.123.070503, published 14 August 2019, author affiliation University of Sheffield." },
    { title: "Faster quantum simulation by randomization (A. M. Childs, A. Ostrander, Y. Su)", url: "https://arxiv.org/pdf/1805.08385", publisher: "arXiv:1805.08385, accepted in Quantum (2019)", note: "Opened 26 December 2026. Full text: checked the randomization (forward or reverse order at first order, uniformly random permutations at higher order), the first-order gate counts O(t^1.5 L^2.5/ε^0.5) randomized against O(t²L³/ε) deterministic, the higher-order counts, and the acceptance in Quantum on 26 August 2019." },
    { title: "Compilation by stochastic Hamiltonian sparsification (Y. Ouyang, D. R. White, E. T. Campbell)", url: "https://quantum-journal.org/papers/q-2020-02-27-235/", publisher: "Quantum (2020)", note: "Opened 26 December 2026. Journal page and abstract: checked the authors and affiliations, that weaker terms are dropped at random to make a sparser Hamiltonian, the quadratic error reduction relative to deterministic sparsification, the interpolation between qDRIFT and randomized first-order Trotter, and the claim of outperforming both at intermediate budgets. Method details (keep probability p_j, rescaling to h_j/p_j, expected gates Σ p_j, molecules with over 100,000 terms at t = 6,000) were checked in the arXiv HTML version, arXiv:1910.06255, the same day." },
    { title: "Concentration for random product formulas (C.-F. Chen, H.-Y. Huang, R. Kueng, J. A. Tropp)", url: "https://arxiv.org/pdf/2008.11751", publisher: "arXiv:2008.11751", note: "Opened 26 December 2026. Full text: checked Theorem 1, N ≥ Ω((n + log(1/δ))t²λ²/ε²) for diamond distance, Corollary 1.1 with expected error of order √(nt²λ²/N), Theorem 2 for a fixed input, N ≥ Ω(t²λ²log(1/δ)/ε²), Corollary 2.1, the comparison with the averaged channel’s O(λ²t²/ε), and the Heisenberg-chain numerics with λ = 3, t = 2, N = 160 and 50 runs." },
    { title: "Composite Quantum Simulations (M. Hagan, N. Wiebe)", url: "https://quantum-journal.org/papers/q-2023-11-14-1181/", publisher: "Quantum 7, 1181 (2023)", note: "Opened 26 December 2026. Journal page: checked the citation Quantum 7, 1181, published 14 November 2023, and the abstract’s claims: Trotter–Suzuki for large terms and QDrift for small numerous terms, diamond-distance bounds, and asymptotic cost below the component methods under stated conditions. The term-assignment rule 1 − p_i = min{χ/h_i, 1} and the deterministic weighting were checked in the arXiv full text, arXiv:2206.06409, the same day." },
    { title: "Hybridized Methods for Quantum Simulation in the Interaction Picture (A. Rajput, A. Roggero, N. Wiebe)", url: "https://arxiv.org/abs/2109.03308v3", publisher: "arXiv:2109.03308", note: "Opened 26 December 2026. Abstract page: checked the authors, submission on 7 September 2021 and version 3 of 10 August 2022, the DOI 10.22331/q-2022-08-17-780, and the abstract’s claims: log² scaling in the electric cutoff for the Schwinger model, independence of electron density for collective neutrino oscillations, and query complexity independent of the penalty parameter for dynamical constraints." },
    { title: "qSWIFT: High-order randomized compiler for Hamiltonian simulation (K. Nakaji, M. Bagherimehrab, A. Aspuru-Guzik)", url: "https://arxiv.org/pdf/2302.14811", publisher: "arXiv:2302.14811", note: "Opened 26 December 2026. Full text: checked the single ancilla, the error scaling ((λt)²/N)^K and gate count O((λt)²/ε^(1/K)), that the qSWIFT channel is not completely positive and is used for expectation values, the roughly 10× (ε = 10⁻³, third order), 1,000× (10⁻⁶, third order) and 10,000× (10⁻⁶, sixth order) reductions for molecules of about 50 qubits, and the 8-qubit hydrogen test with 184 terms." },
    { title: "Phase estimation with partially randomized time evolution (J. Günther, F. Witteveen, A. Schmidhuber, M. Miller, M. Christandl, A. W. Harrow)", url: "https://arxiv.org/pdf/2503.05647", publisher: "arXiv:2503.05647", note: "Opened 26 December 2026. Full text: checked the split into deterministic large terms (second-order Trotter) and randomized small terms (randomized Taylor expansion), r_tot ≤ 8λ²ε⁻² for qDRIFT with an exact input, the scalings O(N^2.5 ε⁻²), O(N²ε^(−1.7)) and O(N^2.1 ε⁻¹), the more-than-tenfold gain over fully randomized formulas for hydrogen chains, and the FeMoco estimate of 4,741 circuits with at most 6.4 × 10⁸ Pauli rotations each at ε = 0.0016." },
    { title: "Quantum chemistry with provable convergence via randomized sample-based Krylov quantum diagonalization (S. Piccinelli et al.)", url: "https://arxiv.org/html/2508.02578", publisher: "arXiv:2508.02578", note: "Opened 26 December 2026. HTML full text: checked the SqDRIFT method, the use of ibm_boston (Heron r3), coronene with 48 qubits and naphthalene with 10 electrons in 10 orbitals, the two-qubit gate counts for 10, 15 and 25 excitations, 3,000 circuits with 1,024 shots, the reference energies, the comparison with CISD’s 29,737 determinants, noise saturation at 20 excitations, and the authors’ statement that advantage over selected CI is open. The abstract page gave first submission on 4 August 2025 and version 3 on 5 October 2026." },
  ],
};
