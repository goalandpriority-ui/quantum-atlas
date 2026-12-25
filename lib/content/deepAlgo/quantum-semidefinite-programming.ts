import type { DeepProfile } from "../deepTypes";

export const quantumSemidefiniteProgramming: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "The normalised SDP in Brandão and Svore’s 2017 paper",
      body: [
        "Brandão and Svore work with the primal problem max Tr(CX) subject to Tr(AⱼX) ≤ bⱼ for j = 1 to m and X ⪰ 0, and its dual min b·y subject to Σ yⱼAⱼ ⪰ C and y ≥ 0. They assume ‖Aⱼ‖ ≤ 1 and ‖C‖ ≤ 1, which they note is without loss of generality after rescaling b and the solution, and they fix A₁ = I with b₁ = R, so every feasible X has trace at most R. They also assume bⱼ ≥ 1 for all j. Dividing X by R turns the unknown into a density matrix, which is what lets a quantum state stand in for it.",
        "The input model is a quantum oracle: given a matrix index j, a row k and a position l, it returns the column index and value of the l-th non-zero entry in row k of Aⱼ, written into a register by an XOR. Each row has at most s non-zero entries. Whether such an oracle can be built cheaply is outside the analysis.",
        "The full text gives the general result as a sum of two terms. One counts the Gibbs-sampler calls, with a factor R²¹δ⁻¹¹. The other counts expectation-value estimates, with a factor R¹³δ⁻⁵. Plugging in the Poulin–Wocjan Gibbs sampler, whose cost grows roughly as the square root of the dimension once amplitude amplification is applied, gives Corollary 5: Õ(n^(1/2) m^(1/2) s² R³²/δ¹⁸), where δ is a multiplicative error on the optimal value. The abstract states the speed-up as square-root in both n and m and calls it unconditional over any classical method.",
        "The lower bound is a reduction from unstructured search: telling apart two families of SDP instances would locate a marked index in a list of n elements and another in a list of m elements. With s, R, r and δ held constant, solving SDPs then needs Ω(n + m) classical oracle calls and Ω(√n + √m) quantum calls. They mention quantum Metropolis sampling as a possibly faster sampler but note that it has no rigorous running-time bound.",
      ],
    },
    {
      heading: "Why the multiplicative weights iterate is a Gibbs state",
      body: [
        "Kale’s 2007 thesis states the matrix multiplicative weights rule in loss form. Start from W⁽¹⁾ = I, play the density matrix P⁽ᵗ⁾ = W⁽ᵗ⁾/Tr W⁽ᵗ⁾, see a loss matrix M⁽ᵗ⁾, and set W⁽ᵗ⁺¹⁾ = exp(−ε Σ_{τ≤t} M⁽τ⁾). His Theorem 10 bounds the total loss of the played matrices against the best fixed direction, up to an additive (ln n)/ε. If losses are replaced by gains G = −M, the played matrix is exp(εΣG)/Tr exp(εΣG). That is the Gibbs state of the Hamiltonian ΣG at inverse temperature ε, with the sign chosen so that high-gain directions get more weight.",
        "For this page we use a simplified consequence of that kind of bound, for gains with ‖G‖ ≤ 1 and step η ≤ 1/2: λ_max(Σ Gₜ) ≤ Σ Tr(Gₜρₜ) + ηT + (ln n)/η. In the feasibility loop each Gₜ is a violated condition Mⱼ/w, so Tr(Gₜρₜ) < −δ/w in every round. Dividing by T gives λ_max(ΣG)/T < −δ/w + η + (ln n)/(ηT). With η = δ/(2w) and T ≥ 4w² ln n/δ², the last two terms are each at most δ/(2w), so the right side is below zero. The average of the chosen conditions is then negative definite.",
        "Negative definite means a certificate. Write the average as p₀(C − αI) + Σ pⱼMⱼ with weights pⱼ ≥ 0 that sum to 1. Every exactly feasible ρ has Tr(Mⱼρ) ≥ 0 for j ≥ 1, so a negative-definite combination forces p₀(Tr(Cρ) − α) < 0, which means Tr(Cρ) < α. If p₀ > 0, the ratios pⱼ/p₀ are a dual solution, and the dual objective gives a numerical upper bound on the optimum. The list of chosen indices rebuilds both the final Gibbs state and this certificate.",
      ],
      after: [
        "On the worked example at α = 0.93 and δ = 0.02, the chosen gains give λ_max(ΣG) = −609.6 against a right-hand side of −333.2, so the bound holds; the code also checks the certificate’s eigenvalue directly.",
      ],
    },
    {
      heading: "Worked example: a two-qubit SDP with one binding constraint",
      body: [
        "The example was chosen for this page and is different from the Goemans–Williamson Max-Cut relaxation used in the Max-Cut project lesson and the density-matrix examples in the Density Matrices lesson. Maximise ⟨C⟩ = Tr(Cρ) with C = (X⊗X + Z⊗Z)/2 over two-qubit density matrices ρ, subject to ⟨Z⊗I⟩ ≥ 0.6 and ⟨I⊗X⟩ ≤ 0.2. The eigenvalues of C are −1, 0, 0 and 1, so ‖C‖ = 1 and the unconstrained maximum is 1, reached by the Bell state (|00⟩ + |11⟩)/√2, which has ⟨Z⊗I⟩ = 0 and breaks the first constraint.",
        "The exact answer has a closed form. Restrict to states cos θ|00⟩ + sin θ|11⟩. Then ⟨Z⊗Z⟩ = 1, ⟨X⊗X⟩ = sin 2θ and ⟨Z⊗I⟩ = cos 2θ. The first constraint is tight at cos 2θ = 0.6, giving sin 2θ = 0.8 and ⟨C⟩ = (0.8 + 1)/2 = 0.9. The state is √0.8|00⟩ + √0.2|11⟩, which has ⟨I⊗X⟩ = 0, so the second constraint is slack.",
        "The dual is min over y ≥ 0 of λ_max(C + y₁ Z⊗I − y₂ I⊗X) − 0.6y₁ + 0.2y₂. With y₂ = 0, the relevant block of C + y₁ Z⊗I on |00⟩ and |11⟩ is [[0.5 + y₁, 0.5], [0.5, 0.5 − y₁]], with top eigenvalue 0.5 + √(y₁² + 0.25). Setting the derivative of 0.5 + √(y₁² + 0.25) − 0.6y₁ to zero gives y₁ = 0.375 and a dual value of 0.5 + 0.625 − 0.225 = 0.9, equal to the primal value. A SciPy SLSQP primal search over ρ = VVᵀ/Tr(VVᵀ) from 20 random starts and a Nelder–Mead search over the dual both returned 0.9 to about 12 digits, with y = (0.375, 0).",
        "For the loop, the three conditions are M₀ = C − αI, M₁ = Z⊗I − 0.6I and M₂ = 0.2I − I⊗X. Their operator norms are 1 + α (1.85 at α = 0.85), 1.6 and 1.2, so w = 2 is a safe common width. With δ = 0.1 the step is η = 0.025 and the budget is ⌈4 × 4 × ln 4 / 0.01⌉ = 2,219 rounds. In each round the most violated condition is chosen, which is what a quantum minimum-finding routine over estimated expectation values would return.",
      ],
      table: {
        caption: "Selected rounds of the loop at α = 0.85, δ = 0.1, w = 2, η = 0.025. Counts are the times each condition had been added before that round; “picked” is the condition added in that round. Fidelity is with the exact optimum √0.8|00⟩ + √0.2|11⟩. Computed for this page with NumPy 2.5.3.",
        headers: ["Round", "Counts (M₀, M₁, M₂)", "⟨C⟩", "⟨Z⊗I⟩", "⟨I⊗X⟩", "Picked", "Fidelity"],
        rows: [
          ["1", "0, 0, 0", "0.0000", "0.0000", "0.0000", "M₀ (−0.85)", "0.250"],
          ["2", "1, 0, 0", "0.0062", "0.0000", "0.0000", "M₀", "0.253"],
          ["25", "24, 0, 0", "0.1489", "0.0000", "0.0000", "M₀", "0.321"],
          ["50", "46, 3, 0", "0.2798", "0.0365", "0.0000", "M₀", "0.399"],
          ["100", "80, 19, 0", "0.4583", "0.2159", "0.0000", "M₀", "0.546"],
          ["150", "115, 34, 0", "0.6021", "0.3477", "0.0000", "M₁", "0.678"],
          ["200", "149, 50, 0", "0.7011", "0.4503", "0.0000", "M₁", "0.782"],
          ["235", "173, 61, 0", "0.7513", "0.5000", "0.0000", "M₁ (−0.1000)", "0.837"],
          ["236", "173, 62, 0", "0.7501", "0.5064", "0.0000", "none: stop", "0.838"],
        ],
      },
      after: [
        "The first 41 rounds all add the objective, pulling weight towards the Bell-like top eigenvector of C. From round 42 the loop also adds M₁, tilting the state towards |00⟩, at roughly one constraint step per three objective steps. The final Gibbs state has eigenvalues 0.838, 0.096, 0.059 and 0.007: a mixed state near the pure optimum, as expected from a high-temperature iterate.",
      ],
    },
    {
      heading: "Sweeping the threshold: feasible answers, certificates and binary search",
      body: [
        "At the tighter tolerance δ = 0.02 the budget becomes ⌈16 ln 4 / 0.0004⌉ = 55,452 rounds. A δ-feasible answer may break each condition by up to 0.02, so the loop can accept any α up to the optimum of the relaxed problem plus δ. With ⟨Z⊗I⟩ ≥ 0.58 the relaxed optimum is (1 + √(1 − 0.58²))/2 ≈ 0.9073, so thresholds up to about 0.9273 can come back feasible. Thresholds up to 0.9 must come back feasible, thresholds above about 0.9273 must come back infeasible, and between the two either answer is allowed. The sweep below lands where the theory says.",
      ],
      table: {
        caption: "Threshold sweep at δ = 0.02 (budget 55,452 rounds). For feasible runs the last columns give the output state’s values; for infeasible runs, the largest eigenvalue of the averaged chosen conditions and the upper bound on the optimum implied by the dual weight p₁/p₀. Computed for this page with NumPy 2.5.3.",
        headers: ["α", "Outcome", "Rounds", "Counts (M₀, M₁, M₂)", "Result"],
        rows: [
          ["0.80", "feasible", "1,394", "991, 402, 0", "⟨C⟩ = 0.7801, ⟨Z⊗I⟩ = 0.5802, fidelity 0.886"],
          ["0.88", "feasible", "1,896", "1,382, 513, 0", "⟨C⟩ = 0.8601, ⟨Z⊗I⟩ = 0.5802, fidelity 0.956"],
          ["0.90", "feasible", "2,174", "1,593, 580, 0", "⟨C⟩ = 0.8801, ⟨Z⊗I⟩ = 0.5802, fidelity 0.975"],
          ["0.92", "feasible", "2,847", "2,096, 750, 0", "⟨C⟩ = 0.9000, ⟨Z⊗I⟩ = 0.5801, fidelity 0.993"],
          ["0.93", "infeasible", "55,452", "40,949, 14,503, 0", "λ_max = −0.0220; y₁ = 0.3542 gives OPT ≤ 0.90023"],
          ["1.00", "infeasible", "55,452", "42,369, 13,083, 0", "λ_max = −0.0746; y₁ = 0.3088 gives OPT ≤ 0.90239"],
        ],
      },
      code: {
        caption: "The feasibility loop used for the sweep. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3; the printed output follows the listing.",
        lines: [
          "import numpy as np",
          "I, X, Z = np.eye(2), np.array([[0., 1], [1, 0]]), np.diag([1., -1])",
          "C = (np.kron(X, X) + np.kron(Z, Z)) / 2               # objective, norm 1",
          "M1 = np.kron(Z, I) - 0.6 * np.eye(4)                   # ⟨Z⊗I⟩ ≥ 0.6",
          "M2 = 0.2 * np.eye(4) - np.kron(I, X)                   # ⟨I⊗X⟩ ≤ 0.2",
          "def gibbs(H, eta):                                     # ρ = exp(ηH)/Tr exp(ηH)",
          "    lam, U = np.linalg.eigh(eta * H)",
          "    p = np.exp(lam - lam.max()); return (U * (p / p.sum())) @ U.T",
          "def mmw(alpha, delta, w=2.0):",
          "    Ms = [C - alpha * np.eye(4), M1, M2]               # want Tr(M ρ) ≥ 0 for all",
          "    eta, H, counts = delta / (2 * w), np.zeros((4, 4)), [0, 0, 0]",
          "    T = int(np.ceil(4 * np.log(4) * w**2 / delta**2))  # round budget",
          "    for t in range(1, T + 1):",
          "        rho = gibbs(H, eta)",
          "        v = [np.trace(M @ rho) for M in Ms]; j = int(np.argmin(v))",
          "        if v[j] >= -delta: return \"feasible\", t, rho, counts",
          "        H += Ms[j] / w; counts[j] += 1                 # add the violated constraint",
          "    lam = np.linalg.eigvalsh(sum(c * M for c, M in zip(counts, Ms)) / T).max()",
          "    return \"infeasible\", T, lam, counts                # lam < 0 certifies it",
          "for a in [0.90, 0.92, 0.93, 0.95]:",
          "    out, t, r, cnt = mmw(a, 0.02)",
          "    x = np.trace(C @ r) if out == \"feasible\" else r",
          "    print(a, out, t, cnt, round(float(x), 4))",
        ],
      },
      after: [
        "Output: “0.9 feasible 2174 [1593, 580, 0] 0.8801”, “0.92 feasible 2847 [2096, 750, 0] 0.9”, “0.93 infeasible 55452 [40949, 14503, 0] -0.022” and “0.95 infeasible 55452 [41358, 14094, 0] -0.0368”.",
        "Infeasible answers cost the whole budget, 20 to 40 times the feasible runs in the sweep, so a binary search spends most of its time proving negatives. From [−1, 1], stopping below width 0.01, it made 8 calls (0, 0.5, 0.75, 0.875, 0.9375, 0.90625, 0.921875, 0.9296875), two infeasible, for 120,293 rounds, ending on [0.9219, 0.9297]. The counts of an infeasible run are a near-optimal dual solution: 0.354 against the exact 0.375.",
        "The round count is the part a quantum computer does not shrink, as the next table shows.",
      ],
    },
    {
      heading: "Rounds against tolerance on the example",
      body: [
        "At α = 0.85 the budget grows as 1/δ², 400 times from δ = 0.2 to 0.01, while the rounds used grew about 40 times, close to δ^−1.23 on this instance. Each output ends with ⟨C⟩ just above α − δ. In the quantum algorithms each round also needs expectation values estimated to precision about δ, one source of the high powers of 1/δ in Brandão and Svore’s bound.",
      ],
      table: {
        caption: "Round budget and rounds used at α = 0.85. Computed for this page with NumPy 2.5.3 using the listing above.",
        headers: ["δ", "Budget ⌈16 ln 4/δ²⌉", "Rounds used", "Counts (M₀, M₁, M₂)", "⟨C⟩ of output"],
        rows: [
          ["0.20", "555", "88", "66, 21, 0", "0.6562"],
          ["0.10", "2,219", "236", "173, 62, 0", "0.7501"],
          ["0.05", "8,873", "569", "414, 154, 0", "0.8005"],
          ["0.02", "55,452", "1,647", "1,190, 456, 0", "0.8300"],
          ["0.01", "221,808", "3,504", "2,525, 978, 0", "0.8401"],
        ],
      },
    },
    {
      heading: "Published cost bounds side by side",
      body: [
        "The quantum rows count oracle queries (van Apeldoorn and co-authors state that other gates are of the same order); the classical rows count arithmetic operations. Tildes hide polylogarithmic factors, and each row is the authors’ claim under their own input model.",
      ],
      table: {
        caption: "Quantum and classical SDP bounds as stated in the papers opened for this page. n = matrix dimension, m = number of constraints, s = row sparsity, ε = additive error, δ = multiplicative error, B = trace-norm bound in the quantum state model.",
        headers: ["Method", "Year (posted)", "Bound", "Source opened"],
        rows: [
          ["Brandão–Svore, sparse oracle", "2016", "Õ(√(nm) s² R³²/δ¹⁸)", "Brandão–Svore full text, Corollary 5"],
          ["Van Apeldoorn–Gilyén–Gribling–de Wolf", "2017", "Õ(√(nm) s² (Rr/ε)⁸); LPs Õ(√(nm)(Rr/ε)⁵)", "Their full text"],
          ["Brandão–Kalev–Li–Lin–Svore–Wu, sparse oracle", "2017", "Õ(s²(√m/ε¹⁰ + √n/ε¹²))", "Their full text"],
          ["Brandão et al., quantum state input", "2017", "(√m + poly(r))·poly(log m, log n, B, 1/ε)", "Their full text"],
          ["Van Apeldoorn–Gilyén, sparse oracle", "2018", "Õ((√m + √n γ) s γ⁴)", "Their abstract and full text"],
          ["Van Apeldoorn–Gilyén, quantum state input", "2018", "Õ((√m + B^2.5 γ^3.5) B γ⁴)", "Their abstract and full text"],
          ["Quantum lower bound, constant parameters", "2016", "Ω(√n + √m)", "Brandão–Svore"],
          ["Quantum lower bound, growing R and r", "2017", "Ω(√max(n, m) · min(n, m)^(3/2)), so Ω(mn) at m ≈ n", "Van Apeldoorn et al."],
          ["Quantum state model lower bound", "2018", "Ω̃(√m B/ε)", "Van Apeldoorn–Gilyén"],
          ["Classical Arora–Kale MMW", "as stated 2017", "Õ(nms γ⁴ + ns γ⁷)", "Van Apeldoorn et al."],
          ["Classical Lee–Sidford–Wong", "as stated 2017", "O(m(m² + n^ω + mns)·polylog(m, n, R, 1/ε))", "Van Apeldoorn et al."],
        ],
      },
      after: [
        "To see what the exponents do, the next table plugs illustrative sizes into the leading terms, ignoring constants and logarithms. For the Brandão–Svore row it uses the summary form √(mn) s² γ³² that Brandão and co-authors give for it. For the Brandão et al. sparse row it treats R and r as 1 so that 1/ε = γ. For Lee–Sidford–Wong it uses ω = 2.373. The sizes are illustrations chosen for this page, not instances from any paper.",
      ],
    },
    {
      heading: "What the exponents do at illustrative sizes",
      body: [
        "Each cell is log₁₀ of the leading term; with units mixed and constants dropped, only large gaps mean anything.",
      ],
      table: {
        caption: "log₁₀ of leading-term costs at sizes chosen for this page (n = m in every row, s = 10). Computed for this page; constants and logarithmic factors omitted.",
        headers: ["n = m", "γ", "Arora–Kale", "Lee–Sidford–Wong", "Brandão–Svore", "Van Apeldoorn et al.", "Brandão et al. sparse", "Van Apeldoorn–Gilyén"],
        rows: [
          ["10³", "10", "11.3", "10.4", "37.0", "13.0", "15.5", "7.5"],
          ["10⁶", "10", "17.0", "20.3", "40.0", "16.0", "17.0", "9.0"],
          ["10⁶", "100", "21.3", "20.3", "72.0", "24.0", "29.0", "14.0"],
          ["10⁶", "10⁷ (Max-Cut-like)", "near-linear for this SDP", "20.3", "—", "64.0", "—", "39.0"],
        ],
      },
      after: [
        "Three readings follow. The original 2017 exponent of 32 put Brandão and Svore’s bound far above every classical method at every size shown, and the later papers closed most of that gap. The 2017 van Apeldoorn bound beats Arora–Kale by about one order of magnitude at γ = 10 and loses by about three at γ = 100: ignoring the smaller ns γ⁷ term, the ratio between them is s γ⁴/√(mn), so the quantum query count wins only while s γ⁴ < √(mn). The van Apeldoorn–Gilyén bound has the smallest numbers, but in the last row, where γ grows with the instance as van Apeldoorn and Gilyén say it does for Max-Cut, its 10³⁹ is about 19 orders of magnitude above the Lee–Sidford–Wong figure, and Arora–Kale is near-linear on that relaxation anyway.",
      ],
    },
    {
      heading: "Quantum interior point methods and the convergence gap",
      body: [
        "Kerenidis and Prakash’s 2018 paper takes a classical primal-dual interior point method, which needs Õ(√n) Newton iterations, and solves each Newton linear system with a quantum linear-system algorithm on block-encoded data. Because the next iteration needs the Newton direction as classical numbers, each solve ends with vector-state tomography in time Õ(d/δ²) for dimension d = O(n²). Their SDP bound is Õ(n^2.5 ξ⁻² μ κ³ log(1/ε)), where κ bounds the condition numbers of the iterates, μ ≤ √2·n is a matrix-norm parameter and ξ is the approximation error. For well-conditioned iterates the authors give a worst case of Õ(n^3.5), against O(n^6.5) for the classical interior point method they cite for dense SDPs and O(n⁶) for the best general solver they cite.",
        "Augustino, Nannicini, Terlaky and Zuluaga revisited this in 2021, published in Quantum in 2023. Their full text identifies three problems. The Newton solution is not guaranteed to stay symmetric, so the method may not converge for SDPs. The analysis assumes exact Newton solves, while tomography errors break the orthogonality of the primal and dual directions that a lemma in the original proof relies on. And the feasibility tolerance ξ does not correspond to the usual notion of primal feasibility, so the output is not ε-optimal in the usual sense.",
        "Their remedy keeps iterates feasible despite inexact directions by using a null-space representation of the Newton system.",
      ],
      table: {
        caption: "Interior point bounds as stated by Kerenidis–Prakash (2018) and Augustino et al. (2021, Quantum 2023). κ = condition-number bound, κ_A = condition number of the constraint matrix, ρ = initial-point scale; m = O(n²) for the last three rows.",
        headers: ["Method", "Iterations", "Stated cost", "Authors’ comparison"],
        rows: [
          ["Kerenidis–Prakash QIPM", "Õ(√n)", "Õ(n^2.5 ξ⁻² μ κ³ log(1/ε))", "Õ(n^3.5) when well conditioned, against O(n^6.5) classical dense IPM"],
          ["Inexact-infeasible QIPM (Augustino et al.)", "O(n² log(1/ε))", "O(n^5.5 κ κ_A ρ(‖A‖_F + ρn^1.5)/ε · polylog)", "No advantage in any parameter"],
          ["Inexact-feasible QIPM (Augustino et al.)", "O(√n log(1/ε))", "O(n^3.5 κ²/ε · polylog) QRAM accesses plus O(n^4.5 · polylog) arithmetic", "Better in n, worse in κ and 1/ε"],
          ["Classical inexact-feasible IPM (same paper)", "O(√n log(1/ε))", "O(n^4.5 κ · polylog(κ, 1/ε))", "Classical counterpart of the row above"],
        ],
      },
      after: [
        "At n = 100 the gap between n^3.5 and n^4.5 is a factor of 100, paid for with κ² instead of κ and 1/ε instead of polylog(1/ε).",
      ],
    },
    {
      heading: "Dequantization and the quantum state input model",
      body: [
        "Brandão, Kalev, Li, Lin, Svore and Wu proposed a second input model in which the constraint matrices are supplied as quantum states, with oracles for their traces and preparations. Their solver’s cost there is (√m + poly(r)) times a polynomial in log m, log n, the trace-norm bound B and 1/ε, so it depends on n only polylogarithmically. The key tool is a Gibbs sampler for Hamiltonians of low rank r_K costing poly(log n, r_K, B, 1/ε). They prove that the √m factor is optimal in that model, and they apply the solver to learning a low-rank quantum state from m measured expectation values: the output is a circuit for a maximum-entropy Gibbs state matching the data to within ε. Van Apeldoorn and Gilyén later removed the explicit dependence on rank in that model.",
        "An exponential gap in n invites a classical answer, and one came quickly. Chia, Li, Lin and Wang, posted on 10 January 2019, combine the Arora–Kale method with Tang’s length-squared sampling framework to solve SDPs whose m constraint matrices have rank r. With a sampling data structure for the inputs, they can compute any entry of the solution and describe its spectral decomposition in time O(m·poly(log n, r, 1/ε)). Under comparable access assumptions, low rank alone does not give the quantum algorithm an exponential edge in n. The polynomial √m against m difference in the number of constraints remains.",
      ],
    },
    {
      heading: "What has been run, and what the end-to-end estimate found",
      body: [
        "No hardware run of the Brandão–Svore family or of a QIPM on any SDP was found for this page. The nearest work is variational. Bharti, Haug, Vedral and Kwek (posted June 2021, published in Physical Review A according to its DOI) proposed a noisy-device SDP algorithm whose classical outer problem is convex. Its abstract reports numerical evidence, including largest-eigenvalue problems on matrices of dimension up to 2¹⁰⁰⁰, and does not mention a hardware run. Such variational methods have no proven speed-up over classical SDP solvers.",
        "The most complete cost study is by Dalzell, Clader, Salton, Berta, Lin, Bader, Stamatopoulos, Schuetz, Brandão, Katzgraber and Zeng, posted on 22 November 2022 and published in PRX Quantum in 2023. They took a quantum interior point method for second-order cone programs, a class the paper notes is a subset of SDP, applied it to portfolio optimisation, wrote out the circuits down to logical qubits and T gates, and ran numerical simulations of small instances up to 120 assets to estimate the condition numbers and tomography precision the algorithm would meet. The authors’ reported values for 100 assets at ε = 10⁻⁷ are below.",
      ],
      table: {
        caption: "Resource estimates for a QIPM on portfolio optimisation with n = 100 assets, as reported by Dalzell et al. (arXiv 2022; PRX Quantum 4, 040325, 2023). Authors’ values, except the last row, which is computed for this page from their T-depth.",
        headers: ["Quantity", "Value", "Leading-term form or comment"],
        rows: [
          ["Logical qubits", "8 × 10⁶", "800n²"],
          ["T-depth", "2 × 10²⁴", "about 10¹⁰ κ_F n^1.5 ξ⁻² times logarithms"],
          ["T-count", "7 × 10²⁹", "about 5 × 10¹¹ κ_F n^3.5 ξ⁻² times logarithms"],
          ["Separate quantum circuits", "about 6 × 10¹²", "individual circuits, as reported"],
          ["Tomography queries for an L-dimensional state", "at most 115 L ln L/ξ²", "leading order"],
          ["Classical solve of the same problem", "seconds on a laptop", "authors’ statement"],
          ["Time for 2 × 10²⁴ T-layers at 10⁹ layers per second", "about 6.3 × 10⁷ years", "computed for this page"],
        ],
      },
      after: [
        "The authors conclude that the counts would have to fall by many orders of magnitude, that large constant factors, poorly conditioned linear systems and costly tomography are the causes, and that fundamental improvements to the QIPM are needed before it could give a practical advantage. Their simulations suggest the condition number and the needed precision grow with n, although the instances are too small to settle the asymptotic scaling. A newer tomography method with 1/ξ instead of 1/ξ² would, by their estimate, save only about two orders of magnitude.",
      ],
    },
    {
      heading: "Open questions and how to read a quantum SDP claim",
      body: [
        "The open theoretical questions are narrow and precise. The √m factor is settled in the models above, but the right powers of γ are not: van Apeldoorn and co-authors prove only that the dependence on Rr/ε must be at least (Rr/ε)^(1/4) when m ≈ n, far below the γ⁵ of the best upper bound. Whether natural SDPs from applications have small R and r after normalisation is an empirical question that few papers test. For interior point methods, how κ behaves on real problems decides everything. And no input model has yet been costed end to end with its QRAM or oracle construction included, apart from the portfolio study above.",
      ],
      bullets: [
        "Which method is it? A multiplicative weights solver pays polynomially in 1/ε, while an interior point method pays in condition numbers and tomography.",
        "Which input model? A sparse oracle, QRAM and quantum state inputs give different bounds, and the state model invites dequantization for low-rank data.",
        "What are R, r and γ for the instance? Against Arora–Kale, the 2017 van Apeldoorn bound needs s γ⁴ below √(mn), which in the table above held at γ = 10 for n = m = 10⁶ but not at γ = 100.",
        "Queries or gates? A query count leaves out the oracle, and a T-count leaves out error-correction overhead and clock speed.",
        "Against which classical solver? A comparison with a textbook O(n^6.5) interior point bound is not a comparison with Arora–Kale, Lee–Sidford–Wong or a tuned commercial solver.",
        "Hardware? As of this check, every published result is a proof or a numerical simulation, and the only full resource count found lands near 10²⁴ T-layers for a 100-asset problem.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Speed-ups for Semidefinite Programming", url: "https://arxiv.org/pdf/1609.05537", publisher: "arXiv:1609.05537, F. G. S. L. Brandão and K. M. Svore (FOCS 2017)", note: "Opened 25 December 2026. Full text and abstract page. Checked the five versions (v1 18 September 2016, v5 24 September 2017 marked as the FOCS 2017 version), the primal and dual forms, the normalisation ‖Aⱼ‖ ≤ 1, A₁ = I, b₁ = R and bⱼ ≥ 1, the sparse-entry oracle, the two-term Theorem 4, the Corollary 5 bound Õ(n^(1/2) m^(1/2) s² R³²/δ¹⁸) with the Poulin–Wocjan sampler, the Ω(√n + √m) lower bound by reduction from search, and the remark that quantum Metropolis has no rigorous bounds." },
    { title: "Quantum SDP-Solvers: Better upper and lower bounds", url: "https://arxiv.org/pdf/1705.01843", publisher: "arXiv:1705.01843, J. van Apeldoorn, A. Gilyén, S. Gribling, R. de Wolf; Quantum 4, 230 (2020)", note: "Opened 25 December 2026. Full text and abstract page (posted 4 May 2017, v4 12 February 2020, DOI 10.22331/q-2020-02-14-230). Checked Õ(√(nms²)(Rr/ε)⁸) for SDPs and Õ(√(nm)(Rr/ε)⁵) for LPs, their summary of Brandão–Svore, the lower bounds Ω(√max(n,m)·min(n,m)^(3/2)) and (Rr/ε)^(1/4), and the classical Arora–Kale and Lee–Sidford–Wong bounds they quote." },
    { title: "Quantum SDP Solvers: Large Speed-ups, Optimality, and Applications to Quantum Learning", url: "https://arxiv.org/pdf/1710.02581", publisher: "arXiv:1710.02581, F. G. S. L. Brandão, A. Kalev, T. Li, C. Y.-Y. Lin, K. M. Svore, X. Wu", note: "Opened 25 December 2026. Full text and abstract page (posted 6 October 2017, v3 22 April 2019). Checked the sparse-model bound Õ(s²(√m/ε¹⁰ + √n/ε¹²)), the quantum state model bound (√m + poly(r))·poly(log m, log n, B, 1/ε), the Ω(√m) optimality result, the low-rank Gibbs sampler, the state-learning application, the remark on Max-Cut and the fast quantum OR lemma." },
    { title: "Improvements in Quantum SDP-Solving with Applications", url: "https://arxiv.org/pdf/1804.05058", publisher: "arXiv:1804.05058, J. van Apeldoorn and A. Gilyén; ICALP 2019 (LIPIcs, DOI 10.4230/LIPIcs.ICALP.2019.99)", note: "Opened 25 December 2026. Full text and v1 abstract page (13 April 2018). Checked γ = Rr/ε, the bounds Õ((√m + √n γ) s γ⁴) and Õ((√m + B^2.5 γ^3.5) B γ⁴), the Ω̃(√m B/ε) lower bound, the applications to shadow tomography, state discrimination and E-optimal design, and the statement that R and r grow linearly with n and m for Max-Cut." },
    { title: "Efficient Algorithms Using The Multiplicative Weights Update Method", url: "https://www.cs.princeton.edu/techreports/2007/804.pdf", publisher: "S. Kale, PhD thesis, Princeton University (November 2007)", note: "Opened 25 December 2026. Checked the matrix multiplicative weights rule W⁽¹⁾ = I, P = W/Tr W, W⁽ᵗ⁺¹⁾ = exp(−ε Σ M), the regret bound of Theorem 10 with its (ln n)/ε term, and the description of the oracle-based approach to SDPs and its dependence on the width." },
    { title: "A Quantum Interior Point Method for LPs and SDPs", url: "https://arxiv.org/pdf/1808.09266", publisher: "arXiv:1808.09266, I. Kerenidis and A. Prakash (2018)", note: "Opened 25 December 2026. Full text (29 August 2018). Checked the SDP bound Õ(n^2.5 ξ⁻² μ κ³ log(1/ε)), the Õ(√n) iteration count, the vector-state tomography cost Õ(d/δ²), and the authors’ comparison of Õ(n^3.5) for well-conditioned iterates with O(n^6.5) and O(n⁶) classical bounds." },
    { title: "Quantum Interior Point Methods for Semidefinite Optimization", url: "https://arxiv.org/abs/2112.06025", publisher: "arXiv:2112.06025, B. Augustino, G. Nannicini, T. Terlaky, L. F. Zuluaga; Quantum 7, 1110 (2023)", note: "Opened 25 December 2026. Abstract page (posted 11 December 2021, v3 7 September 2023) and the full text on quantum-journal.org. Checked the three problems identified in the Kerenidis–Prakash analysis, the costs of the inexact-infeasible and inexact-feasible QIPMs and their iteration counts, the classical inexact-feasible counterpart, and the conclusion that the method is better in n but worse in κ and 1/ε." },
    { title: "Quantum-inspired sublinear algorithm for solving low-rank semidefinite programming", url: "https://arxiv.org/abs/1901.03254v2", publisher: "arXiv:1901.03254, N.-H. Chia, T. Li, H.-H. Lin, C. Wang", note: "Opened 25 December 2026. Abstract page (posted 10 January 2019, v2 5 August 2020). Checked the O(m·poly(log n, r, 1/ε)) running time for SDPs with m constraint matrices of rank r under sampling access, the use of Arora–Kale with Tang’s sampling framework, and the state-learning application." },
    { title: "End-to-end resource analysis for quantum interior point methods and portfolio optimization", url: "https://arxiv.org/pdf/2211.12489", publisher: "arXiv:2211.12489, A. M. Dalzell et al.; PRX Quantum 4, 040325 (November 2023)", note: "Opened 25 December 2026. Full text and abstract page; the DOAJ record, also opened, gives PRX Quantum volume 4, article 040325, November 2023 (posted 22 November 2022, v2 23 May 2024). Checked the n = 100, ε = 10⁻⁷ figures of 8 × 10⁶ logical qubits, T-depth 2 × 10²⁴, T-count 7 × 10²⁹ and about 6 × 10¹² circuits, the 115 L ln L/ξ² tomography count, simulations up to 120 assets, the remark that SOCP is a subset of SDP, the laptop comparison and the authors’ conclusions." },
    { title: "Noisy intermediate-scale quantum algorithm for semidefinite programming", url: "https://arxiv.org/abs/2106.03891", publisher: "arXiv:2106.03891, K. Bharti, T. Haug, V. Vedral, L.-C. Kwek; Physical Review A 105, 052445", note: "Opened 25 December 2026. Abstract page (posted 7 June 2021, v3 28 January 2023, DOI 10.1103/PhysRevA.105.052445). Checked the convex classical outer problem, the applications listed, the numerical evidence up to matrices of dimension 2¹⁰⁰⁰, and that the abstract reports no hardware run." },
  ],
};
