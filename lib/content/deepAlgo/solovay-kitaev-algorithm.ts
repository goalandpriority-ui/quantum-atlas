import type { DeepProfile } from "../deepTypes";

export const solovayKitaevAlgorithm: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "Dawson and Nielsen’s statement, its constants and the 1/32 condition",
      body: [
        "Dawson and Nielsen (arXiv:quant-ph/0505030, full text opened) define an instruction set G for SU(d) as a finite set of gates in SU(d) that is closed under inverses and generates a dense subgroup. Their theorem: for every such G and every ε > 0 there is a constant c such that each U in SU(d) has a word S over G with length O(log^c(1/ε)) and distance below ε from U. Their proof gives c ≈ 3.97. The distance is the operator norm, and since gates in SU(d) are only defined up to a phase in practice, compilers compare targets and words with the phase removed. For one qubit that phase-free distance has the closed form 2·sin(Δ/4), where Δ is the gap between the two eigenphases of U†S; our script confirms it against a scan over 20,001 phases for 50 random pairs to within the scan’s resolution (1.3 × 10⁻⁴).",
        "The qubit algorithm is a function of a gate U and a depth n. At depth 0 it returns the nearest word from a precomputed table of all words up to length l₀. At depth n it calls itself on U at depth n − 1, decomposes the residual U·U_(n−1)† into a balanced group commutator V·W·V†·W† with a routine the paper calls GC-Decompose, calls itself on V and W at depth n − 1, and returns V_(n−1)·W_(n−1)·V_(n−1)†·W_(n−1)†·U_(n−1). For qudits the exact decomposition is replaced by GC-Approx-Decompose, which only needs a commutator close to the residual.",
        "The analysis gives three recurrences. Accuracy: ε_n = c_approx·ε_(n−1)^(3/2) with c_approx ≈ 8·c_gc ≈ 4√2. Length: l_n = 5·l_(n−1). Time: t_n ≤ 3·t_(n−1) + const, provided inverse words are passed by pointer instead of being rebuilt. The error shrinks at every level only if c_approx·ε₀^(1/2) < 1, which with c_approx ≈ 4√2 = 5.66 means ε₀ < 1/32 = 0.031. The paper calls this bound possibly loose and reports that, for H, T and T†, ε₀ ≈ 0.14 with l₀ = 16 is enough in practice.",
      ],
      table: {
        caption: "The constants in Dawson and Nielsen’s analysis, and what we measured. Paper values from the opened full text; measured values are QuantumAtlas calculations in Python 3.13, NumPy 2.5.3 and Qiskit 2.6.3 on 28 December 2026.",
        headers: ["Quantity", "Role", "Dawson–Nielsen", "Measured here"],
        rows: [
          ["c_gc", "size of V and W relative to √(distance of Δ from I)", "≈ 1/√2, so d(V, I) ≈ √(d(Δ, I)/2)", "0.2229 against √(0.0981/2) = 0.2215 at level 1 of our trace"],
          ["c_approx", "constant in ε_n = c·ε_(n−1)^(3/2)", "≈ 4√2 = 5.66 (worst-case bound)", "0.85 to 2.82 per level in Qiskit on Rz(π/16); 1.21 to 1.84 on means over 20 random angles"],
          ["ε₀", "accuracy of the base table", "< 1/32 guaranteed; ≈ 0.14 with l₀ = 16 in practice", "0.0981 for Rz(π/16); mean 0.0945 over 20 random angles (Qiskit default table)"],
          ["Length factor per level", "five sub-words", "5", "mean ratios 6.65, 5.71, 5.25, 4.98, 5.02 for depths 1 to 5"],
          ["Time factor per level", "three recursive calls", "3", "not measured (each Qiskit call took under 30 ms)"],
          ["Length exponent", "ln 5 / ln 1.5", "3.97", "3.969"],
          ["Time exponent", "ln 3 / ln 1.5", "2.71", "2.710"],
        ],
      },
      after: [
        "Kitaev, Shen and Vyalyi’s textbook, as summarized by Dawson and Nielsen, contains two other routes: one with time and length O(log^(3+δ)(1/ε)) for any δ > 0, and one that uses ancilla qubits, phase estimation and a restricted gate set to reach O(log²(1/ε)·log log(1/ε)). Dawson and Nielsen also note that the lookup table needs O(1/ε₀^(d² − 1)) words for SU(d), which grows badly with d.",
      ],
    },
    {
      heading: "Three levels of the recursion on Rz(π/16), traced in NumPy",
      body: [
        "To see each quantity in the recursion rather than only the output, we wrote a minimal implementation in NumPy: a table of the 1,680 distinct gates (up to phase) reachable by words of length at most 12 in H, T and T†, a balanced commutator built from x and y rotations and then rotated onto the residual’s axis, and the five-part return word. The target is Rz(π/16) = diag(e^(−iπ/32), e^(iπ/32)), which the identity already approximates to 2·sin(π/64) = 0.0981. That is the level-0 answer: no short word beats doing nothing.",
        "For the commutator we used V = Rx(φ) and W = Ry(φ), whose commutator is a rotation by θ with sin(θ/2) = 2·sin²(φ/2)·√(1 − sin⁴(φ/2)). We checked this relation directly: at φ = 0.2, 0.44673 and 1.0 the commutator’s sin(θ/2) equals the formula to six decimals. At level 1 the residual is Rz(π/16) itself, a rotation by 0.19635, and solving gives φ = 0.44673; the resulting commutator reproduces the residual to 4.4 × 10⁻¹⁶.",
      ],
      table: {
        caption: "Our own three-level Solovay–Kitaev trace for Rz(π/16) with a depth-12 H/T/T† table. Distances are phase-free operator norms; c = new error / (old error)^1.5. QuantumAtlas calculation, Python 3.13 and NumPy 2.5.3, 28 December 2026.",
        headers: ["Level", "Residual before", "Residual angle", "φ", "d(V, I)", "Error of V and W approximations (gates)", "Word length", "Error after", "c"],
        rows: [
          ["1", "0.09814", "0.19635", "0.44673", "0.22290", "0.11923 (10) and 0.11923 (8)", "36", "0.05913", "1.92"],
          ["2", "0.05913", "0.11828", "0.34562", "0.17259", "0.08961 (50) and 0.03840 (30)", "196", "0.02395", "1.67"],
          ["3", "0.02395", "0.04790", "0.21930", "0.10959", "0.02646 (230) and 0.00468 (246)", "1,148", "0.00629", "1.70"],
        ],
      },
      after: [
        "The first row shows the effect that makes the method work. The table approximates V and W only to 0.119 each, worse than the 0.098 residual we are trying to fix, yet the corrected word lands at 0.059. Errors in V and W enter the commutator multiplied by the size of V and W (about 0.22 here), so a level can improve on its inputs.",
        "The lengths follow the five-part rule exactly: 0 + 10 + 8 + 10 + 8 = 36 at level 1, and 36 + 50 + 30 + 50 + 30 = 196 at level 2. The T-counts are 20, 104 and 618. The constant c stays between 1.67 and 1.92, well inside Dawson and Nielsen’s worst-case 5.66, so even the 0.098 starting error (three times their guaranteed 1/32) contracts.",
        "Qiskit’s pass with its own depth-12 table gives exactly the same level-1 error, 0.05913, but then differs (0.0406 at depth 2 and 0.0070 at depth 3, against our 0.0240 and 0.0063), because the choice of commutator axes is not unique and small differences change which table entries are nearest. Any implementation’s numbers depend on such choices; only the scaling is universal.",
      ],
    },
    {
      heading: "Qiskit’s SolovayKitaev pass against gridsynth on the same rotation",
      body: [
        "Qiskit 2.6.3 has both methods. The SolovayKitaev transpiler pass, whose documentation says it is based on Dawson and Nielsen, defaults in the installed version to recursion_degree = 5 and a table built from H, T and T† words with depth = 12 (the documentation text describes a default table up to depth 16; we report what the installed code’s signature shows). The function gridsynth_rz implements Ross and Selinger’s algorithm. We ran the pass on Rz(π/16) at depths 1 to 5, measured each output’s phase-free distance from the target, and then asked gridsynth_rz for a circuit with that same ε.",
      ],
      table: {
        caption: "Rz(π/16) compiled two ways at matched accuracy. Gate counts include H, T, T† (and S, X for gridsynth). QuantumAtlas calculation, Python 3.13, NumPy 2.5.3, Qiskit 2.6.3, 28 December 2026.",
        headers: ["SK depth", "SK gates", "SK T-count", "SK error ε", "gridsynth T-count at ε", "gridsynth gates", "gridsynth error", "3·log₂(1/ε)", "T ratio SK / gridsynth"],
        rows: [
          ["1", "34", "18", "5.91 × 10⁻²", "10", "30", "2.45 × 10⁻²", "12.2", "1.8"],
          ["2", "210", "118", "4.06 × 10⁻²", "13", "32", "1.43 × 10⁻²", "13.9", "9.1"],
          ["3", "856", "472", "6.96 × 10⁻³", "22", "62", "5.55 × 10⁻⁴", "21.5", "21.5"],
          ["4", "4,980", "2,728", "9.50 × 10⁻⁴", "34", "79", "4.74 × 10⁻⁴", "30.1", "80.2"],
          ["5", "24,972", "13,750", "2.62 × 10⁻⁵", "49", "127", "1.20 × 10⁻⁵", "45.7", "280.6"],
        ],
      },
      code: {
        caption: "Run on 28 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3. Output columns: depth, SK gate count, SK T-count, SK error, gridsynth T-count at that error. Output: 1 34 18 5.91e-02 10 / 2 210 118 4.06e-02 13 / 3 856 472 6.96e-03 22 / 4 4980 2728 9.50e-04 34 / 5 24972 13750 2.62e-05 49",
        lines: [
          "import numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit.quantum_info import Operator",
          "from qiskit.transpiler.passes import SolovayKitaev",
          "from qiskit.synthesis import gridsynth_rz",
          "",
          "def dist(U, V):  # phase-free operator-norm distance",
          "    ev = np.angle(np.linalg.eigvals(U.conj().T @ V))",
          "    d = abs(ev[0] - ev[1]) % (2 * np.pi)",
          "    return 2 * np.sin(min(d, 2 * np.pi - d) / 4)",
          "",
          "def tcount(c):",
          "    ops = c.count_ops()",
          "    return ops.get(\"t\", 0) + ops.get(\"tdg\", 0)",
          "",
          "qc = QuantumCircuit(1); qc.rz(np.pi / 16, 0)",
          "U = Operator(qc).data",
          "for n in range(1, 6):",
          "    sk = SolovayKitaev(recursion_degree=n)(qc)",
          "    err = dist(U, Operator(sk).data)",
          "    gs = gridsynth_rz(np.pi / 16, err)",
          "    print(n, sk.size(), tcount(sk), f\"{err:.2e}\", tcount(gs))",
        ],
      },
      after: [
        "Three things stand out. First, the ratio grows with accuracy, from under 2 at depth 1 to about 281 at depth 5, which is the exponent 3.97 against 1 showing through. Second, gridsynth lands within about 4 T gates of 3·log₂(1/ε) at every row, and always beats the requested ε in our metric (Ross and Selinger measure the error without phase freedom, which is stricter). Third, the Solovay–Kitaev error does not fall steadily: depth 2 bought only a factor 1.5, while depth 5 bought a factor 36.",
        "Fitting T-count against log(1/ε) between depths 2 and 5 gives a local exponent of 3.99, close to the asymptotic 3.97; between depths 3 and 5 it is 4.48. At these small depths the constants still move the fit around. Running gridsynth_rz alone on the same angle gave 20, 33, 42, 64, 83 and 104 T gates at ε = 10⁻², 10⁻³, 10⁻⁴, 10⁻⁶, 10⁻⁸ and 10⁻¹⁰, against 19.9, 29.9, 39.9, 59.8, 79.7 and 99.7 from the leading term. Each gridsynth call took 1 to 11 ms on our machine and each Solovay–Kitaev call under 30 ms; timings are illustrations, not benchmarks.",
      ],
    },
    {
      heading: "Twenty random angles and one generic gate: is the π/16 run typical?",
      body: [
        "A single target can be lucky or unlucky with the table. We repeated the Qiskit run on 20 z-rotation angles drawn uniformly from [0, 2π) with NumPy’s generator seeded at 2026, and on one Haar-random gate (Qiskit random_unitary with seed 7), which is not a z-rotation and so is the case Solovay–Kitaev was designed for.",
      ],
      table: {
        caption: "Qiskit SolovayKitaev on 20 random z-rotation angles (seed 2026), means over the 20 targets. c is computed from the mean errors. QuantumAtlas calculation, Qiskit 2.6.3, 28 December 2026.",
        headers: ["Depth", "Mean gates", "Mean T-count", "Mean error", "Median error", "Worst error", "Length ratio to previous depth", "c on means"],
        rows: [
          ["0", "5", "3", "9.45 × 10⁻²", "9.87 × 10⁻²", "1.50 × 10⁻¹", "–", "–"],
          ["1", "32", "18", "5.03 × 10⁻²", "5.22 × 10⁻²", "7.38 × 10⁻²", "6.65", "1.73"],
          ["2", "182", "101", "2.07 × 10⁻²", "1.94 × 10⁻²", "4.16 × 10⁻²", "5.71", "1.84"],
          ["3", "956", "528", "4.70 × 10⁻³", "4.33 × 10⁻³", "1.31 × 10⁻²", "5.25", "1.57"],
          ["4", "4,762", "2,632", "3.91 × 10⁻⁴", "3.32 × 10⁻⁴", "9.46 × 10⁻⁴", "4.98", "1.21"],
          ["5", "23,917", "13,194", "1.35 × 10⁻⁵", "1.41 × 10⁻⁵", "3.04 × 10⁻⁵", "5.02", "1.75"],
        ],
      },
      after: [
        "The π/16 run is typical: its depth-4 and depth-5 errors (9.5 × 10⁻⁴ and 2.6 × 10⁻⁵) sit inside the spread of the random angles, and at depths 4 and 5 its gate counts are within 5% of the means. The length ratio settles at 5 after the first level, as the five-part rule predicts, and the ε^(3/2) law holds with c between 1.2 and 1.9 on average. The worst error is 1.5 to 2.8 times the mean at every depth, so a compiler that must guarantee ε for every rotation has to budget for the tail.",
        "For the generic gate, the pass at depths 3, 4 and 5 gave 549, 2,659 and 12,793 T gates at errors 2.6 × 10⁻³, 3.3 × 10⁻⁴ and 1.9 × 10⁻⁵. Qiskit’s gridsynth_unitary at the same errors gave 84, 106 and 149 T gates, ratios of 6.5, 25 and 86. A general single-qubit gate is three z-rotations between Cliffords, and three times 3·log₂(1/ε) is 77, 104 and 141, close to what gridsynth_unitary returned. The ratios are smaller than for a single z-rotation because the generic gate costs gridsynth about three rotations’ worth of T gates while costing Solovay–Kitaev no more than any other target.",
      ],
    },
    {
      heading: "Compiling the rotations of a five-qubit Fourier transform",
      body: [
        "The quantum Fourier transform on five qubits uses ten controlled-phase gates: four by π/2, three by π/4, two by π/8 and one by π/16 (see the Quantum Fourier Transform entry for the circuit). Each controlled phase CP(θ) can be written as a phase P(θ/2) on both qubits, a CNOT, P(−θ/2) on the target and a second CNOT; our script confirms this identity to 10⁻¹⁶ for all four angles. Each P(φ) is a z-rotation Rz(φ) up to global phase.",
        "CP(π/2) needs rotations by ±π/4, which are T and T† exactly, so the four controlled-S gates cost 3 T gates each, 12 in all. The other six controlled phases need 18 rotations by ±π/8, ±π/16 and ±π/32 that Clifford+T cannot express exactly. We set an illustrative total error budget of 10⁻³ in operator norm. Because errors add at most linearly, each rotation gets 10⁻³/18 = 5.56 × 10⁻⁵. We compiled every angle with gridsynth_rz at that ε and with the Solovay–Kitaev pass at depth 5, which met it for all six angles (depth 4 leaves Rz(π/16) at 9.5 × 10⁻⁴), then rebuilt the whole five-qubit circuit and compared it with the exact transform (our exact circuit matches Qiskit’s QFTGate plus final swaps to 10⁻¹⁴).",
      ],
      table: {
        caption: "Per-angle costs for the 18 non-exact rotations of a five-qubit QFT at ε = 5.56 × 10⁻⁵ each. QuantumAtlas calculation, Qiskit 2.6.3, 28 December 2026; the 10⁻³ budget is our illustration.",
        headers: ["Rotation", "Count in circuit", "gridsynth T-count", "gridsynth error", "SK depth-5 T-count", "SK depth-5 error"],
        rows: [
          ["Rz(+π/8)", "6", "47", "1.67 × 10⁻⁵", "13,060", "2.03 × 10⁻⁵"],
          ["Rz(−π/8)", "3", "47", "1.67 × 10⁻⁵", "12,814", "1.57 × 10⁻⁵"],
          ["Rz(+π/16)", "4", "43", "1.74 × 10⁻⁵", "13,750", "2.62 × 10⁻⁵"],
          ["Rz(−π/16)", "2", "43", "1.74 × 10⁻⁵", "12,358", "3.62 × 10⁻⁶"],
          ["Rz(+π/32)", "2", "36", "2.54 × 10⁻⁵", "13,076", "7.38 × 10⁻⁶"],
          ["Rz(−π/32)", "1", "36", "2.54 × 10⁻⁵", "12,340", "2.18 × 10⁻⁶"],
          ["Total incl. 12 T for controlled-S", "18 + 4 CS", "801", "whole circuit 2.3 × 10⁻⁴", "235,022", "whole circuit 1.0 × 10⁻⁴"],
        ],
      },
      after: [
        "With gridsynth the transform costs 801 T gates, close to the estimate 18 × 3·log₂(18,000) + 12 = 775. With Solovay–Kitaev it costs 235,022, about 293 times more. Both compiled circuits meet the budget comfortably (whole-circuit errors 2.3 × 10⁻⁴ and 1.0 × 10⁻⁴ against 10⁻³), because the linear error bound is a worst case and because each rotation came in under its share.",
        "Two lessons carry over to larger circuits. The rotations, not the controlled-S gates, dominate the T budget even in a five-qubit transform: 789 of 801 T gates. And because the smallest QFT angles can often be dropped altogether (the approximate QFT), the cheapest rotation is sometimes the one you remove rather than the one you synthesize well.",
      ],
    },
    {
      heading: "After the commutator: exact synthesis, gridsynth, repeat-until-success and mixing",
      body: [
        "For Clifford+T the commutator recursion has been replaced by methods that use the arithmetic of the gate set. Kliuchnikov, Maslov and Mosca (arXiv:1206.5236; Quantum Information and Computation 13, 2013) proved that a single-qubit unitary can be built exactly from Clifford and T gates if and only if its entries lie in the ring ℤ[1/√2, i], and gave an efficient exact synthesis algorithm with optimal Hadamard and T counts. Approximation then becomes a number-theory problem: find a nearby unitary with entries in that ring and the smallest possible denominator exponent.",
        "Ross and Selinger (full text of arXiv:1403.2975 opened, v3 of June 2016) solve this for z-rotations without ancillas. They measure error as ‖Rz(θ) − U‖ in operator norm, give an algorithm that is optimal when a factoring oracle is available and otherwise finds a T-count within O(log log(1/ε)) of the second-best solution under a number-theoretic hypothesis, and report typical T-counts of 3·log₂(1/ε) + O(log log(1/ε)). Their own benchmark on Rz(π/128), run on one 3.4 GHz core, gives the numbers in the table below. Their Table 2 shows that for some special angles the count tracks 4·log₂(1/ε) instead of 3·log₂(1/ε).",
      ],
      table: {
        caption: "Synthesis methods after Solovay–Kitaev, with the cost each source reports. Rows quote the authors’ reported values; the last column is QuantumAtlas arithmetic at ε = 10⁻¹⁰ from those formulas.",
        headers: ["Method", "Source", "Extra resources", "Reported non-Clifford cost", "At ε = 10⁻¹⁰"],
        rows: [
          ["Solovay–Kitaev recursion", "Dawson and Nielsen, 2005", "none", "length O(log^3.97(1/ε))", "constants unknown; bound grows about 600-fold between 10⁻² and 10⁻¹⁰"],
          ["Exact synthesis", "Kliuchnikov, Maslov, Mosca, 2013", "none", "optimal H and T counts for gates over ℤ[1/√2, i]", "not applicable to generic angles"],
          ["gridsynth, z-rotations", "Ross and Selinger, 2014–2016", "none", "T-count 3·log₂(1/ε) + O(log log(1/ε)), typical case", "99.7 leading term; 102 reported for Rz(π/128)"],
          ["Repeat-until-success", "Bocharov, Roetteler, Svore, 2014", "one ancilla, measurement", "expected T-count fit 3.817·log₁₀(1/ε) + 9.2 for random axial rotations", "47.4 expected, about 2.1 times below 99.7"],
          ["Mixed fallback, Clifford+√T", "Kliuchnikov, Lauter, Minko, Paetznick, Petit, 2023", "probabilistic mixing; diamond-norm accuracy", "T-count 0.56·log₂(1/ε) + 5.3; non-Clifford count 0.23·log₂(1/ε) + 2.13", "23.9 T gates, in a different gate set and norm"],
        ],
      },
      after: [
        "Ross and Selinger’s Table 1 reports T-count 102 at ε = 10⁻¹⁰ (lower bound above 102), 200 at 10⁻²⁰, 1,000 at 10⁻¹⁰⁰ and 9,974 at 10⁻¹⁰⁰⁰, the last in 47.93 seconds; for comparison they state that Selinger’s earlier algorithm gave a T-count of 13,300 in 504.8 seconds at 10⁻¹⁰⁰⁰. Against 3·log₂(1/ε) these are 99.7, 199.3, 996.6 and 9,966: the leading term is almost the whole cost.",
        "Bocharov, Roetteler and Svore’s repeat-until-success (RUS) circuits use one ancilla and a measurement; when the measurement fails, a known Clifford correction undoes the damage and the circuit is repeated. Their abstract states an expected T-count on average 2.5 times lower than the 3·log₂(1/ε) ancilla-free bound, and their full text gives fits of 3.817·log₁₀(1/ε) + 9.2 for random axial rotations and 3.59·log₁₀(1/ε) + 17.5 for Fourier angles π/2^k, that is about 1.15·log₂(1/ε) and 1.08·log₂(1/ε) plus constants. The cost is a variable runtime. Kliuchnikov and co-authors (Quantum, December 2023) report that random mixtures of approximations save a factor of two in approximation cost and that their procedure for general single-qubit unitaries shortens sequences by a factor of 7/9; their headline formulas are for the Clifford+√T gate set with diamond-norm accuracy, so they are not directly comparable to Clifford+T operator-norm counts.",
      ],
    },
    {
      heading: "What logical-qubit hardware has run, and what that does and does not test",
      body: [
        "Solovay–Kitaev runs on a classical computer, so no hardware experiment tests the algorithm itself. What hardware can test is whether the long Clifford+T words that any synthesis method produces survive on error-corrected qubits. The clearest recent example we opened is Fault-tolerant execution of error-corrected quantum algorithms by Perlin and co-authors from JPMorganChase and Quantinuum (arXiv:2603.04584, posted March 2026).",
        "According to the paper, the team ran QAOA and HHL circuits encoded in the [[7,1,3]] Steane code on Quantinuum’s H2 and Helios trapped-ion processors. They decomposed every Rz(θ) into Clifford+T with a synthesis tool called trasyn (Hao, Xu and Tannu, 2025), not with Solovay–Kitaev or gridsynth, and tuned the T-gate infidelity target given to trasyn by hand to reach their chosen T counts. They report a logical T gate with Ramsey fidelity 0.960(6) after 16 T gates, which they convert to an infidelity of 2.6(4) × 10⁻³ per T gate, against 14 × 10⁻³ for an earlier non-fault-tolerant method. In the HHL circuit a controlled-Ry(2π/3) was approximated with two T gates to a channel fidelity of about 0.966, the compiled circuit needed 14 magic states, and they report fidelity up to 0.97 ± 0.02. They describe the Steane code as near, but not below, break-even for these algorithms. These are the authors’ reported values.",
      ],
      bullets: [
        "What it shows: synthesized rotations, each a short Clifford+T word, can be executed fault-tolerantly on logical qubits today, with synthesis accuracy deliberately traded against T count.",
        "What it does not show: any benefit of a particular synthesis algorithm, any run of Solovay–Kitaev output, or rotations at the 10⁻⁵ to 10⁻¹⁰ accuracies that fault-tolerant cost estimates assume.",
        "What the numbers imply, as an illustration only: if each logical T gate failed independently with probability 2.6 × 10⁻³, a 49-T gridsynth word for Rz(π/16) would run without a T failure with probability 0.88, the 801-T compiled QFT with probability 0.12, and the 13,750-T Solovay–Kitaev word with probability about 3 × 10⁻¹⁶.",
      ],
      after: [
        "The last point is the practical verdict on the algorithm. At current logical error rates the number of T gates per rotation must be counted in tens, not thousands, and synthesis tools are now tuned to stop at the accuracy the algorithm actually needs.",
      ],
    },
    {
      heading: "Open questions and how to read claims about gate synthesis",
      body: [
        "Dawson and Nielsen note that Harrow, Recht and Chuang’s argument shows O(log(1/ε)) length is possible for suitable gate sets, but that it is not well understood which instruction sets achieve this rate, and the argument gives no fast way to find the words. For Clifford+T and a few related sets, number theory closed the gap for single qubits. For a general dense gate set, and for direct synthesis of multi-qubit gates, the general-purpose method remains Solovay–Kitaev style recursion with a table that grows as 1/ε₀^(d² − 1).",
        "When a paper, a library or a news story quotes a gate count for a rotation, these questions decide whether the number means what it seems to:",
      ],
      bullets: [
        "Which distance? Operator norm with or without global phase, trace distance, or diamond norm. Ross and Selinger use the operator norm without phase freedom; Kliuchnikov and co-authors use the diamond norm. Numbers quoted under different conventions are not directly comparable.",
        "Which gate set? Clifford+T, Clifford+√T and H/T/T† words count different things. A T-count is not a gate count: our depth-5 word had 13,750 T gates among 24,972 gates.",
        "Deterministic or expected? Repeat-until-success and fallback circuits quote expected counts and need ancillas or measurement; the worst case can be longer.",
        "Typical or worst case? Ross and Selinger give the typical case; special angles track 4·log₂(1/ε). Our random-angle runs show worst errors 1.5 to 2.8 times the mean.",
        "Per rotation or per algorithm? The useful number is the total T-count after the error budget has been split over all rotations, as in the Fourier-transform example above.",
        "Asymptotic or measured? An exponent such as 3.97 says how cost grows, not what it is; our measured local exponents between depths 2 and 5 were 3.99 for π/16 and 4.58 on the random-angle means.",
      ],
      after: [
        "A good default reading: treat a Solovay–Kitaev count as an upper bound that shows a finite gate set is affordable in principle, and use a number-theoretic or measurement-assisted count, with its norm and gate set stated, for any real cost estimate.",
      ],
    },
  ],
  refs: [
    { title: "The Solovay-Kitaev algorithm", url: "https://arxiv.org/pdf/quant-ph/0505030", publisher: "C. M. Dawson and M. A. Nielsen, arXiv:quant-ph/0505030 (2005)", note: "Opened 28 December 2026. Full text: theorem statement and instruction-set conditions; the recursive pseudocode with GC-Decompose and the qudit GC-Approx-Decompose; ε_n = c_approx·ε_(n−1)^(3/2) with c_approx ≈ 4√2 and the condition ε₀ < 1/32; ε₀ ≈ 0.14 with l₀ = 16 for H, T, T†; l_n = 5·l_(n−1), t_n ≤ 3·t_(n−1) + const; exponents 3.97 and 2.71; history of Solovay’s 1995 announcement and Kitaev’s 1997 proof; the Kitaev–Shen–Vyalyi variants; table size O(1/ε₀^(d² − 1))." },
    { title: "Quantum computations: algorithms and error correction (record page)", url: "https://geodesic.mathdoc.fr/item/RM_1997_52_6_a1", publisher: "A. Yu. Kitaev, 1997, vol. 52 no. 6, pp. 1191–1249 (Math-Net.Ru record mirrored by Geodesic)", note: "Opened 28 December 2026. Checked the author, title, year, volume 52 issue 6 and pages 1191–1249; the record page gives no abstract, and its journal label differs from the series code RM in its address, so only these bibliographic details were taken from it." },
    { title: "Classical and Quantum Computation (Graduate Studies in Mathematics, vol. 47)", url: "https://bookstore.ams.org/GSM/47", publisher: "A. Yu. Kitaev, A. H. Shen, M. N. Vyalyi, American Mathematical Society (2002)", note: "Opened 28 December 2026. Checked authors, series volume 47, year 2002, 257 pages, and that the description promises a complete proof of the Solovay–Kitaev theorem with complexity bounds." },
    { title: "Efficient discrete approximations of quantum gates", url: "https://arxiv.org/abs/quant-ph/0111031", publisher: "A. W. Harrow, B. Recht, I. L. Chuang, arXiv:quant-ph/0111031 (2001–2002)", note: "Opened 28 December 2026. Abstract page only: for certain base gate sets the string length needed is linear in log(1/ε), matching a volume-counting lower bound up to a constant factor; earlier results gave polynomial in log(1/ε)." },
    { title: "Fast and efficient exact synthesis of single qubit unitaries generated by Clifford and T gates", url: "https://arxiv.org/abs/1206.5236?context=cs", publisher: "V. Kliuchnikov, D. Maslov, M. Mosca, Quantum Information and Computation 13(7–8), 607–630 (2013), arXiv:1206.5236", note: "Opened 28 December 2026. Abstract page only: single-qubit Clifford+T circuits give exactly the unitaries over the ring ℤ[1/√2, i]; efficient exact synthesis with optimal Hadamard and T counts; journal reference as listed on the page." },
    { title: "Optimal ancilla-free Clifford+T approximation of z-rotations", url: "https://www.arxiv.org/pdf/1403.2975", publisher: "N. J. Ross and P. Selinger, arXiv:1403.2975 (2014, v3 June 2016)", note: "Opened 28 December 2026. Full text: Rz(θ) = e^(−iθZ/2) and error measured as ‖Rz(θ) − U‖ in operator norm; optimal with a factoring oracle, near-optimal otherwise; typical T-count 3·log₂(1/ε) + O(log log(1/ε)); Table 1 for Rz(π/128) (102 at 10⁻¹⁰, 200 at 10⁻²⁰, 1,000 at 10⁻¹⁰⁰, 9,974 at 10⁻¹⁰⁰⁰ in 47.93 s, against 13,300 in 504.8 s for the earlier method); Table 2 showing 4·log₂(1/ε) for special angles." },
    { title: "Efficient synthesis of universal repeat-until-success circuits", url: "https://www.arxiv.org/pdf/1404.5320", publisher: "A. Bocharov, M. Roetteler, K. M. Svore, arXiv:1404.5320 (2014)", note: "Opened 28 December 2026. Full text: RUS synthesis with one ancilla and measurement in probabilistically polynomial classical time; expected T-count on average 2.5 times below 3·log₂(1/ε); fits 3.817·log₁₀(1/ε) + 9.2 for random axial rotations and 3.59·log₁₀(1/ε) + 17.5 for Fourier angles." },
    { title: "Shorter quantum circuits via single-qubit gate approximation", url: "https://quantum-journal.org/papers/q-2023-12-18-1208/", publisher: "V. Kliuchnikov, K. Lauter, R. Minko, A. Paetznick, C. Petit, Quantum 7, 1208 (2023)", note: "Opened 28 December 2026. Abstract on the journal page: sequence length improved by a factor 7/9 for general single-qubit unitaries; mixtures save a factor of two in approximation cost; over Clifford+√T, average non-Clifford count 0.23·log₂(1/ε) + 2.13 and T-count 0.56·log₂(1/ε) + 5.3 for diamond-norm accuracy ε." },
    { title: "SolovayKitaev (Qiskit transpiler pass)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.transpiler.passes.SolovayKitaev.md", publisher: "IBM Quantum, Qiskit API documentation (2.6 source)", note: "Opened 28 December 2026. Checked that the pass is based on Dawson and Nielsen; basis_gates default h, t, tdg; description of a default table up to depth 16; recursion_degree trades accuracy for length; the rx(0.8) example. Defaults of the installed Qiskit 2.6.3 (recursion_degree 5, depth 12) were read from the installed code." },
    { title: "Fault-tolerant execution of error-corrected quantum algorithms", url: "https://arxiv.org/html/2603.04584v1", publisher: "M. A. Perlin and co-authors (JPMorganChase and Quantinuum), arXiv:2603.04584 (2026)", note: "Opened 28 December 2026. Full HTML text (first 100,000 characters): Steane-code QAOA and HHL on Quantinuum H2 and Helios; every Rz decomposed into Clifford+T with trasyn and a hand-tuned infidelity target; logical T Ramsey fidelity 0.960(6) at 16 T gates, 2.6(4) × 10⁻³ per T gate; HHL controlled-Ry(2π/3) with two T gates at channel fidelity about 0.966, 14 magic states, fidelity up to 0.97 ± 0.02; near-break-even statement." },
  ],
};
