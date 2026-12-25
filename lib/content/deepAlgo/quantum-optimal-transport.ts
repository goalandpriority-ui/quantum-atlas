import type { DeepProfile } from "../deepTypes";

export const quantumOptimalTransport: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "Three research lines that share the name “quantum optimal transport”",
      body: [
        "A search for the phrase returns papers with little in common. Some define distances between density matrices and prove inequalities, with no quantum computer involved. Some propose quantum algorithms for the ordinary transport linear program. Some train quantum circuits with a transport-type loss. Reading any claim starts with knowing which line it belongs to.",
        "The table sorts the sources opened for this page by line. A true distance is zero only for identical inputs, symmetric, and obeys the triangle inequality.",
      ],
      table: {
        caption: "The three lines, with the papers opened for this page",
        headers: ["Line", "Inputs and output", "Key papers (year)", "Status"],
        rows: [
          ["Quantum transport distances", "Two density matrices in, one number out", "Golse, Mouhot, Paul (2015); De Palma, Marvian, Trevisan, Lloyd (2021); Friedland, Eckstein, Cole, Życzkowski (2021); review by Beatty (2025)", "Proven definitions and inequalities; several are not true distances"],
          ["Quantum algorithms for classical transport", "Cost matrix and marginals in, plan or cost out", "Kerenidis, Prakash interior point method (2018); Mirsohi, Irani, Goodrich weighted matching (2026)", "Conditional asymptotic bounds; no instance where they beat classical solvers"],
          ["Transport losses for quantum learning", "Target states in, trained circuit out", "Chakrabarti, Huang, Li, Feizi, Wu (2019); Kiani, De Palma, Marvian, Liu, Lloyd (2021)", "Classical simulations on a few qubits"],
          ["Classical baseline", "Cost matrix and marginals in, plan out", "Cuturi’s Sinkhorn distances (2013)", "In everyday use"],
        ],
      },
      after: [
        "The lines meet in one place: computing a quantum transport distance is itself an optimisation problem, a semidefinite program for the De Palma distance that grows exponentially with the number of qubits.",
      ],
    },
    {
      heading: "The order-1 distance of De Palma, Marvian, Trevisan and Lloyd: definition and what is proven",
      body: [
        "The paper (IEEE Transactions on Information Theory, accepted April 2021) works on n qudits of dimension d. Two states ρ and σ are called neighbouring if Tr_i ρ = Tr_i σ for some qudit i, that is, if they look identical once qudit i is discarded. The quantum W₁ norm of a traceless self-adjoint operator X is defined by taking the convex hull of all differences of neighbouring states as its unit ball. The paper gives an equivalent formula: ‖X‖_W₁ is the minimum of ½ Σᵢ ‖X⁽ⁱ⁾‖₁ over all ways of writing X = Σᵢ X⁽ⁱ⁾ with each X⁽ⁱ⁾ traceless and Tr_i X⁽ⁱ⁾ = 0. The distance is W₁(ρ, σ) = ‖ρ − σ‖_W₁.",
        "The proven properties, as stated in the paper’s propositions: (1) T ≤ W₁ ≤ n·T, where T = ½‖ρ − σ‖₁ is the trace distance; (2) for n = 1, and more generally whenever ρ and σ agree after tracing out one qudit, W₁ equals T; (3) for computational basis states, W₁(|x⟩, |y⟩) is the Hamming distance h(x, y), and for states diagonal in that basis W₁ equals the classical W₁ distance with Hamming cost; (4) W₁ is additive on product states, W₁(ρ′ ⊗ ρ″, σ′ ⊗ σ″) = W₁(ρ′, σ′) + W₁(ρ″, σ″).",
        "The dual side defines a quantum Lipschitz constant, ‖H‖_L = 2 maxᵢ min over H⁽ⁱ⁾ of ‖H − 𝕀ᵢ ⊗ H⁽ⁱ⁾‖_∞, the largest change in ⟨H⟩ that a one-qudit change can cause. Then W₁(ρ, σ) is the maximum of Tr[H(ρ − σ)] over observables with ‖H‖_L ≤ 1, the quantum version of the Kantorovich–Rubinstein duality. The paper notes that the minimisation is a semidefinite program with this dual, and gives the quick estimate (d²/(d² − 1))·maxᵢ ‖H − ℰᵢ(H)‖_∞ ≤ ‖H‖_L ≤ 2 maxᵢ ‖H − ℰᵢ(H)‖_∞, where ℰᵢ replaces qudit i by the maximally mixed state.",
        "Three results use the distance. Theorem 1 is an entropy continuity bound: |S(ρ) − S(σ)| ≤ g(W) + W·ln(d²n) with W = W₁(ρ, σ) and g(t) = (t + 1) ln(t + 1) − t ln t. Theorem 2 is a quantum Marton inequality: for a product state σ, W₁(ρ, σ) ≤ √((n/2)·S(ρ‖σ)), where S(ρ‖σ) is the relative entropy. Theorem 3 is a Gaussian concentration inequality for observables with small Lipschitz constant.",
      ],
    },
    {
      heading: "Worked example, part 1: a 6-by-6 transport problem solved exactly",
      body: [
        "All numbers in this and the next two sections were computed for this page with NumPy 2.5.3 and SciPy 1.18.1 and checked in a separate script. Six sources stand at x = 0, 1, 2, 3, 4, 5 with supplies a = (0.30, 0.25, 0.15, 0.10, 0.10, 0.10). Six sinks stand at y = 0.5, 1.5, 2.5, 3.5, 4.5, 6.0 with demands b = (0.05, 0.10, 0.15, 0.20, 0.20, 0.30). Supply is piled on the left and demand on the right. The unit cost is the squared distance (x − y)², from 0.25 to 36.",
        "As a linear program there are 36 unknowns P(i, j) ≥ 0 and 12 equality constraints (six row sums, six column sums). The constraint matrix has rank 11, because the row sums and column sums share one total. SciPy’s HiGHS solver returns an optimal cost of exactly 5.375 with 9 nonzero entries, below the 11 a vertex solution may have. For a convex cost on a line the optimal plan is the monotone one, which ships the leftmost remaining supply to the leftmost remaining demand; building that plan by hand (the “north-west corner” rule) gives the same 9 entries, to within 3 × 10⁻¹⁷.",
        "The independent plan P = a·bᵀ, which ignores costs, would cost 10.5, nearly twice the optimum. The table lists every move.",
      ],
      table: {
        caption: "Trace of the optimal plan for the 6-by-6 example (computed for this page)",
        headers: ["From x", "To y", "Mass moved", "Unit cost (x − y)²", "Contribution"],
        rows: [
          ["0", "0.5", "0.05", "0.25", "0.0125"],
          ["0", "1.5", "0.10", "2.25", "0.2250"],
          ["0", "2.5", "0.15", "6.25", "0.9375"],
          ["1", "3.5", "0.20", "6.25", "1.2500"],
          ["1", "4.5", "0.05", "12.25", "0.6125"],
          ["2", "4.5", "0.15", "6.25", "0.9375"],
          ["3", "6.0", "0.10", "9.00", "0.9000"],
          ["4", "6.0", "0.10", "4.00", "0.4000"],
          ["5", "6.0", "0.10", "1.00", "0.1000"],
          ["Total", "", "1.00", "", "5.3750"],
        ],
      },
      after: [
        "The most expensive unit move, 1 to 4.5 at 12.25, carries only 0.05 of mass. A 36-variable problem is far below the size at which solver choice matters; the quantum proposals below could matter, if at all, only where n² is in the billions.",
      ],
    },
    {
      heading: "Worked example, part 2: Sinkhorn’s accuracy against speed on the same data",
      body: [
        "Cuturi’s 2013 paper adds an entropy term to the objective. The regularised optimum has the form P = diag(u)·K·diag(v), with K(i, j) = exp(−C(i, j)/ε), and Sinkhorn’s method finds u and v by rescaling rows to match a, then columns to match b, and repeating. Each sweep costs O(n²) operations. Cuturi’s paper reports Sinkhorn distances more than 100,000 times faster than earth mover’s solvers on the same CPU in his test setting with tolerance 0.01, and notes that the dual-Sinkhorn divergence is not provably a distance.",
        "The code runs the iteration in the log domain: with ε = 0.01, exp(−36/ε) underflows to exactly zero in double precision. Runs stop when the row sums are within 10⁻⁹ of a in ℓ₁ norm.",
      ],
      code: {
        caption: "Exact LP and log-domain Sinkhorn for the 6-by-6 example. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3, SciPy 1.18.1. It printed cost 5.375 with 9 nonzeros, then the sweeps, costs and entry counts in the first four rows of the table below.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import linprog",
          "from scipy.special import logsumexp",
          "x = np.arange(6.0); y = np.array([0.5, 1.5, 2.5, 3.5, 4.5, 6.0])",
          "a = np.array([.30, .25, .15, .10, .10, .10]); b = np.array([.05, .10, .15, .20, .20, .30])",
          "C = (x[:, None] - y[None, :]) ** 2                    # squared-distance cost",
          "A = np.vstack([np.kron(np.eye(6), np.ones(6)), np.kron(np.ones(6), np.eye(6))])",
          "lp = linprog(C.ravel(), A_eq=A, b_eq=np.r_[a, b], bounds=(0, None), method=\"highs\")",
          "print(\"exact LP cost\", round(lp.fun, 6), \"nonzeros\", int((lp.x > 1e-9).sum()))",
          "def sinkhorn(eps, tol=1e-9, maxit=50000):           # log-domain updates",
          "    f, g = np.zeros(6), np.zeros(6)",
          "    for it in range(1, maxit + 1):",
          "        f = eps * (np.log(a) - logsumexp((g[None, :] - C) / eps, axis=1))",
          "        g = eps * (np.log(b) - logsumexp((f[:, None] - C) / eps, axis=0))",
          "        P = np.exp((f[:, None] + g[None, :] - C) / eps)",
          "        if np.abs(P.sum(1) - a).sum() < tol: break",
          "    return P, it",
          "for eps in [2.0, 1.0, 0.5, 0.25]:",
          "    P, it = sinkhorn(eps)",
          "    print(f\"eps={eps:<5} iters={it:<5} cost={(P * C).sum():.4f} entries>1e-4: {(P > 1e-4).sum()}\")",
        ],
      },
      table: {
        caption: "Sinkhorn on the 6-by-6 example against the exact cost 5.375 (computed for this page)",
        headers: ["ε", "Sweeps to 10⁻⁹", "Transport cost ⟨P, C⟩", "Excess over exact", "Entries above 10⁻⁴", "Largest entry error"],
        rows: [
          ["2.0", "70", "5.9572", "10.83%", "26 of 36", "0.1033"],
          ["1.0", "148", "5.6178", "4.52%", "21 of 36", "0.0705"],
          ["0.5", "434", "5.4489", "1.38%", "16 of 36", "0.0278"],
          ["0.25", "5,372", "5.3825", "0.14%", "14 of 36", "0.0033"],
          ["0.1", "not reached in 50,000 (row error 1.1 × 10⁻⁵)", "5.3749", "below exact because marginals are still off", "9 of 36", "under 0.0001"],
        ],
      },
      after: [
        "The entropic plan is blurred: at ε = 2 it spreads mass over 26 of 36 cells, against 9 in the exact plan. Sharpening it is expensive: halving ε from 0.5 to 0.25 multiplied the sweep count by about 12. Beatty’s 2025 review quotes O(n² log(n) ε⁻³) for Sinkhorn against O(n³ log n) for network simplex or interior point methods, the trade this table shows in miniature.",
        "A larger snapshot, computed for this page on one CPU core: random clouds of n = 50, 100, 200 and 400 points with equal masses and squared-distance cost, solved by HiGHS and by log-domain Sinkhorn with tolerance 10⁻⁶. The exact solves took from about 0.01 seconds (n = 50) to 3.5 seconds (n = 400) over two runs. Sinkhorn with ε = 0.002 took about 0.6 to 4 seconds and was still 1.8 to 5.3 percent above the exact cost; with ε = 0.01 it took 0.06 to 0.8 seconds and was 18 to 38 percent above. These timings are a one-machine snapshot, not a benchmark; they show why “Sinkhorn is faster” needs its conditions attached: GPUs, batches, and tolerance for a regularised answer.",
      ],
    },
    {
      heading: "Worked example, part 3: quantum W₁ against trace distance for eight three-qubit pairs",
      body: [
        "This page solved the De Palma semidefinite program numerically for three-qubit pairs, from both sides. For an upper bound, ρ − σ was written in the Pauli basis and each coefficient was split among the qubits on which its Pauli string acts non-trivially, because an operator has zero partial trace on qubit i exactly when it is a combination of strings that act non-trivially on qubit i; half the sum of the trace norms of the three parts was minimised with SciPy’s BFGS method on a smoothed objective. For a lower bound, an observable H and three partial operators H⁽ⁱ⁾ were optimised so that Tr[H(ρ − σ)] divided by 2 maxᵢ ‖H − 𝕀ᵢ ⊗ H⁽ⁱ⁾‖_∞ was as large as possible; by the duality in the paper, any such ratio is a valid lower bound.",
      ],
      table: {
        caption: "Trace distance T and quantum W₁ distance for three-qubit pairs (computed for this page; W₁ given as the lower and upper bounds found)",
        headers: ["Pair", "T", "W₁ (lower to upper bound)", "Reading"],
        rows: [
          ["|000⟩ and |001⟩", "1", "1.00000 to 1.00000", "One bit flipped: Hamming distance 1"],
          ["|000⟩ and |111⟩", "1", "3.00000 to 3.00000", "Three bits flipped: Hamming distance 3, same T"],
          ["(|000⟩ + |111⟩)/√2 and (|000⟩ − |111⟩)/√2", "1", "1.00000 to 1.00000", "Orthogonal, but a Z on one qubit maps one to the other"],
          ["(|000⟩ + |111⟩)/√2 and |000⟩", "0.70711", "1.70711 to 1.70711", "Equals 1 + 1/√2 to five decimals"],
          ["W state (|001⟩ + |010⟩ + |100⟩)/√3 and |000⟩", "1", "1.36592 to 1.36603", "Close to (1 + √3)/2 = 1.36603; a numerical observation, not a proof"],
          ["|000⟩ and the maximally mixed state 𝕀/8", "0.875", "1.50000 to 1.50000", "Diagonal pair: classical W₁ with Hamming cost, the mean Hamming weight 1.5"],
          ["|000⟩ and (cos(π/6)|0⟩ + sin(π/6)|1⟩)⊗3", "0.76035", "1.49975 to 1.50000", "Additivity: 3 × sin(π/6) = 1.5"],
          ["(|000⟩ + |111⟩)/√2 and 𝕀/8", "0.875", "0.87500 to 0.87500", "Equal to T, the smallest value W₁ allows"],
        ],
      },
      after: [
        "The first two rows summarise the idea. Trace distance says both pairs are perfectly distinguishable, which is true. W₁ adds that the second pair is three times further apart in the sense that matters for an optimiser: three qubits must change, not one. The third row shows the reverse: orthogonal entangled states can be one local move apart.",
        "T ≤ W₁ ≤ 3T holds in every row, as the paper proves. The entangled rows have no formula on this page, which is why the two-sided solve was needed. Each pair took 8 seconds to 9 minutes on one CPU core, and the matrices quadruple with each added qubit, so this direct approach stops being practical after a handful of qubits.",
        "Additivity turns the last-but-one row into a law for any number of qubits. Take |0⟩ on every qubit against a slightly rotated qubit q = cos(θ/2)|0⟩ + sin(θ/2)|1⟩ on every qubit. For one qubit, W₁ = T = sin(θ/2). By additivity, W₁ for n copies is n·sin(θ/2). The trace distance between the two pure product states is √(1 − cos²ⁿ(θ/2)), because their overlap is cos ⁿ(θ/2). With θ = π/3, sin(θ/2) = 0.5 and cos²(θ/2) = 0.75.",
        "For n = 2, 3, 5, 10 and 20 this gives W₁ = 1, 1.5, 2.5, 5 and 10 against T = 0.6614, 0.7603, 0.8733, 0.9714 and 0.9984: by 20 qubits the trace distance is within 0.002 of its maximum, while W₁ still grows by 0.5 per qubit. A loss built on trace distance gives an optimiser almost no signal there, the motivation the quantum Wasserstein GAN papers give for transport losses.",
      ],
    },
    {
      heading: "Quadratic quantum costs: Golse–Mouhot–Paul and the SWAP-based Monge–Kantorovich problem",
      body: [
        "Golse, Mouhot and Paul (arXiv:1502.06143, 2015) work with particles in continuous space. For two density operators they take couplings, two-particle density operators R with the given marginals, and minimise Tr((Q*Q + P*P)R), where Q multiplies by x₁ − x₂ and P = −iε(∇₁ − ∇₂). The square root of the minimum, MK₂^ε, is the analogue of the classical quadratic Wasserstein distance. The paper says plainly that it is not a distance on density operators: by an uncertainty-principle argument, MK₂^ε(ρ, ρ̄)² ≥ 2dε for every pair, including a state with itself. It serves to prove that N-body quantum dynamics stays close to the mean-field (Hartree) equation, uniformly as ε, the stand-in for Planck’s constant, goes to zero.",
        "Friedland, Eckstein, Cole and Życzkowski (arXiv:2102.07787, 2021) stay in finite dimensions and use the cost operator C = ½(𝕀 − S), the projector onto the antisymmetric subspace, where S is the SWAP operator. The minimal cost over couplings ρᴬᴮ with marginals ρᴬ and ρᴮ is T = (1 − F_S)/2, with F_S the largest value of Tr(S ρᴬᴮ), and they call W = √T a quantum analogue of the order-2 Wasserstein distance. They show it vanishes only for equal states, prove that for qubits the order-p version obeys the triangle inequality exactly when p ≥ 2 (conjectured from numerics for every dimension), and bound W between half and 1/√2 times the Bures distance.",
        "Their qubit closed forms give fresh numbers. For diag(0.8, 0.2) against diag(0.5, 0.5), W = (1/√2)·max{|√0.8 − √0.5|, |√0.2 − √0.5|} = 0.1838, while the trace distance is 0.3 and the Bures distance is 0.3204, so the sandwich 0.1602 ≤ 0.1838 ≤ 0.2265 holds. For 𝕀/2 against a qubit with eigenvalue 0.9, W = ½·max{|1 − √1.8|, |1 − √0.2|} = 0.2764. For two pure qubit states any coupling must be the product state, so T = (1 − |⟨ψ|φ⟩|²)/2 and W = sin(θ/2)/√2 for states θ apart on the Bloch sphere: 0.3536 at 60°, 0.5 at 90° and 0.7071 for orthogonal states.",
      ],
      bullets: [
        "Golse–Mouhot–Paul: continuous variables, quadratic, never zero, built for semiclassical limits.",
        "Friedland–Eckstein–Cole–Życzkowski: finite dimension, SWAP-based, zero only for equal states, triangle inequality proven for qubits.",
        "De Palma–Marvian–Trevisan–Lloyd: n qudits, order 1, true distance, reduces to Hamming distance, additive.",
        "Beatty’s review adds dynamical and spectral constructions and records that several coupling-based proposals are not faithful.",
      ],
    },
    {
      heading: "Quantum algorithms aimed at the classical transport problem, with the real sizes substituted",
      body: [
        "A transport problem between n and n points is a linear program with N = n² variables and 2n constraints, or, when all masses are equal, an n-by-n assignment problem, which is a maximum-weight perfect matching on a complete bipartite graph with V = 2n vertices and E = n² edges. None of the papers opened for this page states a bound for optimal transport itself, so the substitutions below are this page’s arithmetic, constants and log factors dropped.",
        "Kerenidis and Prakash (arXiv:1808.09266, 2018) give a quantum interior point method whose run time for an LP with N variables is Õ(N^1.5 μ κ³ log(1/ε)/ξ²). Here μ ≤ √(2N) is a data-structure parameter, κ bounds the ratio of largest to smallest entries of the intermediate solutions, ξ is the tomography error and ε the duality gap; for well-conditioned steps they summarise it as Õ(N²). Each Newton step is solved on the quantum computer and read out by tomography, giving a classical estimate with an ℓ₂ guarantee; inputs sit in QRAM data structures, and the problem must be strictly feasible with a known starting point.",
        "With N = n², the well-conditioned bound Õ(N²) becomes Õ(n⁴). For n = 1,000, N^1.5·√(2N) ≈ 1.4 × 10¹², against n³ log n ≈ 6.9 × 10⁹ for the classical exact bound in Beatty’s review. The general quantum LP solver is not a route to faster transport without further structure.",
        "Mirsohi, Irani and Goodrich (arXiv:2609.39457, 2026) give a quantum scaling algorithm for maximum-weight perfect matching in general graphs with integer weights up to W, in time Õ(V·E^(2/3)·log W), and compare it with the best classical combinatorial bound they cite, Õ(E·√V·log W) by Duan, Pettie and Su. It uses Grover-type search over adjacency lists in the QRAM model, counts the time to load the graph, and gains only for dense graphs, E above V^1.5. The complete bipartite graph of an assignment problem is dense once n ≥ 8. Substituting gives Õ(n^(7/3)) against Õ(n^(5/2)).",
      ],
      table: {
        caption: "Leading terms for an n-by-n assignment problem (this page’s substitution into the published bounds; constants and log factors dropped)",
        headers: ["n", "Quantum V·E^(2/3)", "Classical E·√V", "Ratio classical/quantum", "Entries to read, n²"],
        rows: [
          ["10", "431", "447", "1.04", "100"],
          ["100", "9.28 × 10⁴", "1.41 × 10⁵", "1.52", "10⁴"],
          ["1,000", "2.00 × 10⁷", "4.47 × 10⁷", "2.24", "10⁶"],
          ["10,000", "4.31 × 10⁹", "1.41 × 10¹⁰", "3.28", "10⁸"],
        ],
      },
      after: [
        "The advantage in the leading term grows only as n^(1/6), about 3 at n = 10,000, before error-correction overhead. Both bounds sit above n², the time a classical method needs just to read the costs. Real costs must also be rounded to integers, with log W growing as the grid gets finer. The paper notes that bipartite and unweighted matching variants are generally easier than the general case it treats, so the classical comparator for assignment specifically may be stronger than the one in the table.",
      ],
    },
    {
      heading: "Resource estimates, data loading and the dequantization question",
      body: [
        "The most detailed cost study of a quantum interior point method is by Dalzell, Clader, Salton and eight co-authors (arXiv:2211.12489, 2022; PRX Quantum volume 4). They carried out an end-to-end resource analysis of a quantum interior point method applied to portfolio optimisation, noted that the resource counts depend on instance-specific parameters such as the condition numbers of the linear systems, ran numerical simulations of small instances, and identified three obstacles: large constant prefactors, poorly conditioned linear systems, and a fundamental reliance on costly quantum state tomography. Their abstract concludes that fundamental improvements to the method are required for it to lead to practical quantum advantage, a conclusion they say holds even at small instance sizes.",
        "Tomography is the step summaries skip. An ℓ₂ error ξ in a vector read from a quantum state costs on the order of 1/ξ² preparations: 100 for ξ = 0.1, 10,000 for ξ = 0.01 and 1,000,000 for ξ = 0.001. A transport plan for n points has n² entries, so reading even a coarse plan is expensive, and the interior point method must do it at every one of its roughly √N iterations.",
        "Data loading is the second assumption. Both algorithms assume a quantum random access memory that answers superposed queries in polylogarithmic or constant time. This site’s lesson on QRAM and data loading explains why no such device exists at useful size.",
        "Dequantization is the third. When a quantum speed-up depends on sampling access to low-rank data, classical algorithms given the same access have often matched it up to polynomial factors, as this site’s dictionary entry on dequantization describes. This page found no dequantization paper specific to optimal transport. It also found no claim of an exponential quantum speed-up for transport that would need one: the published bounds are polynomial, and for fixed ε the Sinkhorn bound in Beatty’s review is within a log factor of the n² input size.",
      ],
    },
    {
      heading: "Quantum Wasserstein GANs: what the simulations showed and what they did not",
      body: [
        "Chakrabarti, Huang, Li, Feizi and Wu (arXiv:1911.00111, NeurIPS 2019) define a quantum Wasserstein semimetric, turn it into a training objective, and report from classical simulation that training is more robust and scalable than earlier quantum GAN proposals. Their headline application: the trained model produced a 3-qubit circuit of about 50 gates that approximates a 3-qubit one-dimensional Hamiltonian-simulation circuit needing more than 10,000 gates with standard techniques. The abstract also claims robustness “even on noisy quantum hardware” without describing the test on the abstract page, so this page does not say whether that refers to a device run or to simulated noise.",
        "Kiani, De Palma, Marvian, Liu and Lloyd (arXiv:2101.03037, revised 2022) use the De Palma W₁ distance, which they call the quantum earth mover’s distance, as the loss. Their abstract argues that common quantum distances often give poor local minima and exponentially vanishing gradients in training, claims that the earth mover’s distance makes learning more stable and efficient, and reports examples where their quantum Wasserstein GAN learns diverse quantum data with resources polynomial in the number of qubits. These are claims about their examples, not a theorem about trainability.",
        "Beatty’s 2025 review adds a caution. It records that the Hamming-based W₁ norm has been used to build quantum Wasserstein GANs that avoid barren plateaus, including one that learned a GHZ state through low-weight Pauli observables and a version using classical shadows, but it cites later work showing that this norm does not reflect the local distinguishability of states, so a small loss need not mean the learned state looks right locally. Whether quantitative convergence in this loss reflects qualitative convergence is listed in the review as open.",
        "None of the ten sources opened for this page reports a hardware run of a transport algorithm for classical data, or a device result for a quantum Wasserstein GAN with a measured advantage.",
      ],
    },
    {
      heading: "Open questions and how to read a headline about quantum optimal transport",
      body: [
        "Three questions recur. Whether a quantum algorithm can beat the best classical solver on a transport problem of practical size, once data loading, error correction and readout are counted, has no positive answer. Which quantum Wasserstein distance is the right one depends on the use, and Beatty’s review notes that comparing the definitions is itself difficult. Whether transport losses fix trainability at scale is unsettled.",
      ],
      bullets: [
        "Ask which line the claim is in. A theorem about distances says nothing about speed for classical data.",
        "For an algorithm, ask for the bound with the transport sizes substituted: N = n² variables, E = n² edges. A bound that looks fast in N can be slow in n.",
        "Ask what is output: the full plan, its cost, or a quantum state. Reading n² numbers out by tomography costs about n²/ξ² repetitions or more.",
        "Ask about data access: QRAM is assumed by both published algorithm families, and no QRAM of useful size has been built.",
        "Ask what the classical baseline was: an exact solver, or Sinkhorn with which ε, tolerance and hardware.",
        "For a learning result, ask how many qubits, simulation or device, and which quantum Wasserstein definition.",
      ],
    },
  ],
  refs: [
    { title: "The Quantum Wasserstein Distance of Order 1", url: "https://arxiv.org/pdf/2009.04469v2", publisher: "arXiv:2009.04469; IEEE Transactions on Information Theory (2021), DOI 10.1109/TIT.2021.3076442; G. De Palma, M. Marvian, D. Trevisan, S. Lloyd", note: "Opened 25 December 2026. Full text: Definitions 5 to 8 (neighbouring states, W₁ norm, distance, Lipschitz constant), Proposition 2 (T ≤ W₁ ≤ nT and equality for n = 1), Proposition 4 (additivity), Proposition 6 (Hamming distance for basis states), Propositions 8, 9 and 15 (SDP dual and the Lipschitz estimate), Theorems 1 to 3, and the DOI and April 2021 acceptance." },
    { title: "On the Mean Field and Classical Limits of Quantum Mechanics", url: "https://arxiv.org/pdf/1502.06143", publisher: "arXiv:1502.06143 (2015); F. Golse, C. Mouhot, T. Paul", note: "Opened 25 December 2026. Full text: the definition of MK₂^ε through couplings and the operators Q and P, the statement that it is not a distance, the lower bound MK₂^ε(ρ, ρ̄)² ≥ 2dε, and Theorem 2.4 on the mean-field limit uniform in ε." },
    { title: "Quantum Monge–Kantorovich problem and transport distance between density matrices", url: "https://ar5iv.labs.arxiv.org/html/2102.07787", publisher: "arXiv:2102.07787 (2021), HTML rendering on ar5iv; S. Friedland, M. Eckstein, S. Cole, K. Życzkowski", note: "Opened 25 December 2026. Full text (first part of the HTML rendering): the antisymmetric-projector cost, T = (1 − F_S)/2 and W = √T, the semidistance properties, the Bures sandwich, the qubit triangle-inequality theorem for p ≥ 2 and the conjecture for dimensions 3 and 4, and the closed forms for diagonal states and for the maximally mixed state." },
    { title: "Wasserstein Distances on Quantum Structures: an Overview", url: "https://arxiv.org/pdf/2506.09794", publisher: "arXiv:2506.09794 (June 2025); E. Beatty", note: "Opened 25 December 2026. Full text: the coupling, dynamical and Lipschitz groupings, the non-faithfulness of several coupling-based proposals and the 2dε bound for the Golse et al. quantity, Monge’s 1781 memoir, the Sinkhorn O(n² log(n) ε⁻³) and linear-programming O(n³ log n) complexities, and Section 8 on quantum Wasserstein GANs and the local-distinguishability caveat." },
    { title: "Sinkhorn Distances: Lightspeed Computation of Optimal Transport", url: "https://arxiv.org/pdf/1306.0895", publisher: "NeurIPS 2013; arXiv:1306.0895; M. Cuturi", note: "Opened 25 December 2026. Full text: the entropic regularisation, the diag(u)·exp(−λM)·diag(v) form and Sinkhorn–Knopp iteration, the O(d³ log d) worst case quoted for exact solvers, the speed comparison against EMD solvers with tolerance 0.01, and the caveat that the dual-Sinkhorn divergence is not provably a distance." },
    { title: "A Quantum Interior Point Method for LPs and SDPs", url: "https://arxiv.org/pdf/1808.09266", publisher: "arXiv:1808.09266 (2018); I. Kerenidis, A. Prakash", note: "Opened 25 December 2026. Full text: the LP bound Õ(n^1.5 μ κ³ log(1/ε)/ξ²) with μ ≤ √(2n), the well-conditioned Õ(n²) summary, the SDP bound, the QRAM data-structure assumption, strict feasibility, and the tomographic readout with an ℓ₂ guarantee." },
    { title: "End-to-end resource analysis for quantum interior point methods and portfolio optimization", url: "https://arxiv.org/abs/2211.12489", publisher: "arXiv:2211.12489 (2022); PRX Quantum, DOI 10.1103/PRXQuantum.4.040325; A. M. Dalzell, B. D. Clader, G. Salton and eight co-authors", note: "Opened 25 December 2026. Abstract page: the end-to-end analysis, the small simulated instances, the three bottlenecks (constant prefactors, poorly conditioned systems, tomography), the conclusion that fundamental improvements are required, and the DOI." },
    { title: "A Quantum Scaling Algorithm for Maximum-Weight Perfect Matching in General Graphs", url: "https://arxiv.org/pdf/2609.39457", publisher: "arXiv:2609.39457 (2026); K. Mirsohi, S. Irani, M. T. Goodrich", note: "Opened 25 December 2026. Full text (first part): the Õ(n·m^(2/3)·log W) quantum bound, the classical Õ(m√n·log W) comparator attributed to Duan, Pettie and Su, the dense-graph condition m above n^1.5, the QRAM model with loading time counted, the Grover-type search, and the remark that bipartite variants are generally easier. Submission and version dates checked on the abstract page the same day." },
    { title: "Quantum Wasserstein Generative Adversarial Networks", url: "https://arxiv.org/abs/1911.00111", publisher: "NeurIPS 2019; arXiv:1911.00111; S. Chakrabarti, Y. Huang, T. Li, S. Feizi, X. Wu", note: "Opened 25 December 2026. Abstract page: the quantum Wasserstein semimetric, the classical-simulation numerical study, the robustness wording, and the 3-qubit circuit of about 50 gates against more than 10,000 gates with standard techniques." },
    { title: "Learning quantum data with the quantum Earth Mover’s distance", url: "https://arxiv.org/abs/2101.03037v2", publisher: "arXiv:2101.03037 (2021, revised May 2022), DOI 10.1088/2058-9565/ac79c9; B. T. Kiani, G. De Palma, M. Marvian, Z.-W. Liu, S. Lloyd", note: "Opened 25 December 2026. Abstract page: the quantum earth mover’s (W₁) distance as the loss, the claims about poor local minima and vanishing gradients of common metrics, the quantum Wasserstein GAN, and the examples learned with resources polynomial in the number of qubits." },
  ],
};
