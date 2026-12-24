import type { DeepProfile } from "../deepTypes";

export const trotterSuzukiDecomposition: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "Three contributions: Trotter’s limit, Suzuki’s orderings, Lloyd’s circuit count",
      body: [
        "The method has three layers, and it helps to keep them apart. The first is a limit theorem. Trotter’s 1959 paper in the Proceedings of the American Mathematical Society (volume 10, pages 545 to 551) concerns products of semigroups of operators, and the result named after him is the statement that alternating short exponentials of A and B, repeated n times, converge to the exponential of A + B. Hatano and Suzuki’s 2005 review writes the leading correction explicitly: e^(xA) e^(xB) = e^(x(A+B) + (1/2)x²[A, B] + O(x³)), so after cutting x into n slices the error term is (1/2)(x²/n)[A, B] plus terms of order x³/n². A limit theorem does not say how many slices a given accuracy needs; that question mattered only once the slices were gates.",
        "The second layer is Suzuki’s. From his 1976 Progress of Theoretical Physics paper (the Suzuki-Trotter transformation behind world-line quantum Monte Carlo) onwards, Suzuki studied orderings that cancel more error terms. The review by Hatano and Suzuki credits his 1990 Physics Letters A paper with building a fourth-order formula out of the symmetric second-order one, and lists the 1991 Journal of Mathematical Physics paper among those that develop the recursive, or fractal, construction. The review gives two fourth-order recipes. A three-stage one, S₂(sx) S₂((1 − 2s)x) S₂(sx) with 2s³ + (1 − 2s)³ = 0, has s ≈ 1.3512, so its middle stage runs backwards by 1.7024 times the step. The five-stage one used on this page, S₂(sx)² S₂((1 − 4s)x) S₂(sx)² with 4s³ + (1 − 4s)³ = 0, has s ≈ 0.4145 and a backward middle stage of only 0.658 of the step. Hatano and Suzuki recommend the five-stage version for general use, because large backward steps cause trouble in problems such as diffusion from a sharp initial peak, where there is no “past” to step back into. Negative coefficients can also create a sign problem in quantum Monte Carlo.",
        "The third layer is Lloyd’s. His 1996 Science paper, “Universal Quantum Simulators”, turned the slices into a gate count. For H = Σ H_j with each H_j local, he applies e^(−iH₁t/n) … e^(−iH_k t/n) and repeats it n times, notes that the error comes from commutator terms of order [H_i, H_j]t²/2n, and concludes that the number of steps needed for accuracy ε grows as t²/ε. For a lattice of N spins with p neighbours each he estimates about 2pN/ε steps, linear in N, against the 2^N amplitudes a classical computer must store. He notes that commuting terms can be applied in parallel, and uses only the first-order formula.",
      ],
    },
    {
      heading: "The leading error term, computed from the matrix logarithm",
      body: [
        "A product formula is exactly the exponential of some other Hamiltonian. If one step of length s equals e^(−isH_eff), the error is the difference between H_eff and H, and the Baker-Campbell-Hausdorff expansion gives that difference as a series of nested commutators. For the first-order step e^(−iBs) e^(−iAs), with A applied first, the leading correction to −isH is −(s²/2)[B, A], so one step is off by about (s²/2)‖[A, B]‖ in operator norm. For the symmetric step S₂(s) = e^(−iAs/2) e^(−iBs) e^(−iAs/2), the s² term cancels and the leading correction is (−is)³ E₃ with E₃ = (1/12)[B, [B, A]] − (1/24)[A, [A, B]].",
        "Both statements can be checked on the six-site XXZ chain of the worked example (H = Σ (X_j X_{j+1} + Y_j Y_{j+1} + 0.5 Z_j Z_{j+1}) over five bonds, A = bonds (1,2), (3,4), (5,6), B = bonds (2,3), (4,5)). Taking the matrix logarithm of S₂(0.02), subtracting −isH and dividing by (−is)³ gives a matrix that agrees with the E₃ above to a relative difference of 5.1 × 10⁻⁴. With the 1/12 and 1/24 swapped it is off by 163 per cent.",
        "The operator norm of E₃ is 5.641, while the triangle-inequality bound ‖[B, [B, A]]‖/12 + ‖[A, [A, B]]‖/24 is 73.92/12 + 90.52/24 = 9.932. That ratio, about 1.76, is the whole gap between the second-order bound and the true one-step error here: the two nested commutators partly cancel inside E₃, and the bound cannot see that. At first order there is a single commutator and no cancellation, so the bound is tight for one short step, as the table shows.",
      ],
      table: {
        caption: "One-step error divided by the predicted power of s, six-site XXZ chain (Δ = 0.5), computed with NumPy 2.5.3 and SciPy 1.18.1 on 24 December 2026",
        headers: ["Quantity", "s = 0.01", "s = 0.005", "Prediction"],
        rows: [
          ["First order: ‖S₁(s) − e^(−isH)‖ / s²", "7.5641", "7.5648", "‖[A, B]‖/2 = 7.5650"],
          ["Second order: ‖S₂(s) − e^(−isH)‖ / s³", "5.6400", "5.6405", "‖E₃‖ = 5.6407"],
          ["Second-order bound coefficient", "9.932", "9.932", "‖[B,[B,A]]‖/12 + ‖[A,[A,B]]‖/24"],
          ["Ratio bound / actual, second order", "1.76", "1.76", "Gap from cancellation inside E₃"],
        ],
      },
      after: [
        "Over r steps the per-step errors add at most linearly, so the first-order total is at most (t²/2r)‖[A, B]‖ and the second-order total at most (t³/r²) times the coefficient 9.932. Childs, Su, Tran, Wiebe and Zhu’s paper “A Theory of Trotter Error” (Physical Review X, 2021) states that its general analysis reproduces the known tight bounds for first- and second-order formulas. The interesting losses come from the addition over steps, which the next section measures.",
      ],
    },
    {
      heading: "Worked example: error against step count on the six-site XXZ chain",
      body: [
        "The model is an open chain of six spins-½ with nearest-neighbour XXZ coupling, J = 1 and Δ = 0.5. The site’s Trotter lab uses two- and three-site chains with the couplings grouped by Pauli type, and the Quantum Simulation Deep Dive lesson uses a two-spin model; this page uses six sites and an even-odd split instead, the splitting used for long chains in practice. The 64 × 64 Hamiltonian has ground energy −8.3916 and top energy 5.8136. The two groups have operator norms 7.5 and 5.0: each is a sum of commuting bonds, and one bond’s operator X⊗X + Y⊗Y + 0.5 Z⊗Z has eigenvalues −2.5, 1.5 and 0.5 (twice), so three bonds give 3 × 2.5 = 7.5 and two give 5.0.",
        "The evolution time is t = 4, long enough that ‖H‖t ≈ 33.6 radians and a single step is useless. For each r the code below forms the r-th power of one step and compares it with the exact e^(−iHt) in the spectral norm, the largest singular value of the difference.",
      ],
      table: {
        caption: "Operator-norm error ‖S(t/r)^r − e^(−iHt)‖ at t = 4, with the commutator bounds; six-site XXZ chain, computed 24 December 2026",
        headers: ["Steps r", "First order", "Bound, first", "Second order", "Bound, second", "Fourth order (Suzuki)"],
        rows: [
          ["8", "2.000", "15.13", "1.982", "9.93", "3.46 × 10⁻²"],
          ["16", "0.845", "7.57", "0.648", "2.48", "4.32 × 10⁻³"],
          ["32", "0.303", "3.78", "0.161", "0.621", "3.12 × 10⁻⁴"],
          ["64", "0.129", "1.89", "4.01 × 10⁻²", "0.155", "2.02 × 10⁻⁵"],
          ["128", "6.07 × 10⁻²", "0.946", "1.00 × 10⁻²", "3.88 × 10⁻²", "1.27 × 10⁻⁶"],
          ["256", "2.96 × 10⁻²", "0.473", "2.50 × 10⁻³", "9.70 × 10⁻³", "7.97 × 10⁻⁸"],
        ],
      },
      code: {
        caption: "Run on 24 December 2026 with Python 3.13, NumPy 2.5.3. Prints r and the first-, second- and fourth-order errors at t = 4.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "P = {\"I\": np.eye(2), \"X\": np.array([[0, 1], [1, 0]]),",
          "     \"Y\": np.array([[0, -1j], [1j, 0]]), \"Z\": np.diag([1, -1])}",
          "def pauli(s): return reduce(np.kron, [P[c] for c in s])",
          "def bond(j, n=6, d=0.5):",
          "    s = lambda a: \"I\"*j + a*2 + \"I\"*(n-j-2)",
          "    return pauli(s(\"X\")) + pauli(s(\"Y\")) + d*pauli(s(\"Z\"))",
          "A = sum(bond(j) for j in (0, 2, 4)); B = sum(bond(j) for j in (1, 3))",
          "def ex(M, s):",
          "    w, V = np.linalg.eigh(M); return (V*np.exp(-1j*s*w)) @ V.conj().T",
          "S2 = lambda s: ex(A, s/2) @ ex(B, s) @ ex(A, s/2)",
          "p = 1/(4 - 4**(1/3))",
          "S4 = lambda s: S2(p*s) @ S2(p*s) @ S2((1-4*p)*s) @ S2(p*s) @ S2(p*s)",
          "S1 = lambda s: ex(B, s) @ ex(A, s)",
          "t = 4.0; U = ex(A + B, t)",
          "for r in (16, 64, 256):",
          "    e = [np.linalg.norm(np.linalg.matrix_power(f(t/r), r) - U, 2)",
          "         for f in (S1, S2, S4)]",
          "    print(r, \" \".join(f\"{x:.2e}\" for x in e))",
          "# output:",
          "# 16 8.45e-01 6.48e-01 4.32e-03",
          "# 64 1.29e-01 4.01e-02 2.02e-05",
          "# 256 2.96e-02 2.50e-03 7.97e-08",
        ],
      },
      after: [
        "Three things stand out. First, the slopes: from r = 64 to 128 the errors fall by factors of 2.13, 4.01 and 15.9, so the local slopes are 1.09, 2.00 and 3.99 on a log-log plot, matching orders 1, 2 and 4. The first-order slope is still settling at these step counts and reaches a factor of 2.05 between 128 and 256. Second, the bounds: at r = 256 the first-order bound is 16.0 times the true error and the second-order bound 3.9 times. The one-step first-order bound was tight, so the factor of 16 comes almost entirely from adding step errors in norm when in reality they partly cancel over a long run. Third, for r ≤ 8 the first two formulas sit at an error of 2, the largest possible distance between two unitaries.",
        "At fixed step length the error grows roughly linearly with time. With s = t/r held at 0.125 (r = 8t), the second-order error is 0.0453 at t = 1, 0.0841 at t = 2, 0.161 at t = 4 and 0.321 at t = 8, or 0.045, 0.042, 0.040 and 0.040 per unit time. That linear growth is what makes the step count scale as t^(1+1/p) for order p rather than as t.",
      ],
    },
    {
      heading: "Step counts and CNOT budgets at a target error",
      body: [
        "For a target ε the minimal step count was found by doubling r until the error fell below ε and then bisecting. CNOT counts assume each bond exponential e^(−iθ(XX + YY + 0.5 ZZ)) costs 3 CNOTs, the number Qiskit 2.6.3’s TwoQubitBasisDecomposer reported for θ = 0.01, 0.1 and 0.3 (a pure ZZ rotation needs 2). One first-order step has five bonds, 15 CNOTs. For second order the outer half layers of A in consecutive steps merge, so r steps contain r + 1 layers of A and r of B, 5r + 3 bond exponentials and 15r + 9 CNOTs. Fourth order has 5r second-order stages, so 25r + 3 bond exponentials and 75r + 9 CNOTs. Each fourth-order step therefore costs almost exactly five second-order steps (4.998 times for long runs).",
      ],
      table: {
        caption: "Minimal steps r and CNOT count to reach operator-norm error ε at t = 4, six-site XXZ chain; computed 24 December 2026",
        headers: ["Target ε", "First order r (CNOTs)", "First-order bound r", "Second order r (CNOTs)", "Second-order bound r", "Fourth order r (CNOTs)"],
        rows: [
          ["10⁻²", "746 (11,190)", "12,105", "128 (1,929)", "253", "13 (984)"],
          ["10⁻³", "7,412 (111,180)", "121,041", "405 (6,084)", "798", "24 (1,809)"],
          ["10⁻⁴", "74,074 (1,111,110)", "1,210,404", "1,280 (19,209)", "2,522", "43 (3,234)"],
          ["10⁻⁶", "not computed", "121,040,317", "12,797 (191,964)", "25,213", "136 (10,209)"],
        ],
      },
      after: [
        "Fourth order is cheapest at every target in this table, even at ε = 10⁻², where its 13 steps cost 984 CNOTs against 1,929 for second order. Tightening ε a thousandfold from 10⁻³ to 10⁻⁶ multiplies the fourth-order step count by 5.7, close to the 1000^(1/4) ≈ 5.6 the order predicts, and the second-order count by 31.6, close to 1000^(1/2) ≈ 31.6. The bounds overestimate second-order steps by a factor of about 2 and first-order steps by about 16, consistent with the per-step analysis above.",
        "Grouping matters as much as order. Splitting the same Hamiltonian into three groups by Pauli type (all XX terms, all YY terms, all ZZ terms) gives second-order errors of 0.111 at r = 32 and 6.84 × 10⁻³ at r = 128 and reaches ε = 10⁻³ in 335 steps against 405. But a step in that grouping needs X layers, Y layers on both sides of the Z layer and one Z layer, 4r + 1 layers of five two-CNOT rotations, so 335 steps cost 13,410 CNOTs, more than twice the even-odd figure of 6,084. Fewer steps did not mean a cheaper circuit.",
        "The operator norm is the strictest measure. Starting from the Néel state |010101⟩ and tracking the staggered magnetisation (1/6) Σ (−1)^j Z_j, which falls from 1 to −0.297 by t = 4, the errors at r = 32 are: first order 0.303 (operator), 0.131 (state), 0.025 (observable); second order 0.161, 0.079 and 0.022; fourth order 3.1 × 10⁻⁴, 1.9 × 10⁻⁴ and 2.3 × 10⁻⁵. The operator norm covers every state and observable; one observable often needs fewer steps.",
      ],
    },
    {
      heading: "Suzuki’s recursion: stage counts and the backward step at each order",
      body: [
        "Suzuki’s recursion builds the formula of order 2k from five copies of order 2k − 2 with time fractions u_k, u_k, 1 − 4u_k, u_k, u_k, where u_k = 1/(4 − 4^(1/(2k − 1))). The condition that fixes u_k is that the leading error terms of the five stages cancel: 4u_k^(2k − 1) + (1 − 4u_k)^(2k − 1) = 0. At fourth order this is 4u³ + (1 − 4u)³ = 0, which the computed u = 0.414491 satisfies to 5.6 × 10⁻¹⁷. Each level multiplies the number of second-order stages by five, and every level has a backward middle stage.",
      ],
      table: {
        caption: "Suzuki’s fractal product formulas; u_k and stage counts computed 24 December 2026",
        headers: ["Order", "u_k", "Middle fraction 1 − 4u_k", "Second-order stages per step", "Exponential layers per step for two groups, before merging"],
        rows: [
          ["2", "not used", "not used", "1", "3"],
          ["4", "0.4145", "−0.6580", "5", "15"],
          ["6", "0.3731", "−0.4923", "25", "75"],
          ["8", "0.3596", "−0.4383", "125", "375"],
        ],
      },
      after: [
        "The fivefold growth is why orders above six are rare in practice. Going from order 4 to order 6 multiplies the stages per step by five and lowers the step count by changing the exponent from ε^(−1/4) to ε^(−1/6). Childs, Maslov, Nam, Ross and Su’s 2017 benchmark (arXiv:1711.10980) found that with error bounds estimated by simulation, sixth order beat fourth from about 30 qubits upward on their Heisenberg chain, while with rigorous commutator bounds fourth order was their best product formula. On the six-site chain here fourth order already reaches 10⁻⁶ in 136 steps, so a sixth-order formula, five times longer per step, would need fewer than about 27 steps to win.",
        "Backward stages are harmless on a quantum computer: e^(+iAs) is the same gate as e^(−iAs) with the angle negated. They matter for irreversible processes such as imaginary-time evolution e^(−τH), where a negative τ amplifies high-energy components instead of damping them.",
      ],
    },
    {
      heading: "Randomised orderings and qDRIFT: what changes and by how much",
      body: [
        "Two later ideas use randomness. Childs, Ostrander and Su (arXiv:1805.08385, accepted in Quantum in 2019) keep the product formula but choose the order of the terms at random in each step. They prove bounds for the randomised formulas that can be asymptotically better than earlier commutator bounds. Their numerical test is a one-dimensional Heisenberg chain with a random field, periodic boundaries, t = n, field strength 1 and target 10⁻³. They fitted the step count r needed against n, from five random instances per size, and the fits below are theirs; the evaluations at chosen n are this page’s arithmetic on those fits.",
      ],
      table: {
        caption: "Childs, Ostrander and Su’s fitted step counts r (authors’ empirical fits), evaluated at chosen n for this page",
        headers: ["Formula", "Fit reported by the authors", "r at n = 10", "r at n = 50", "r at n = 100"],
        rows: [
          ["First order, fixed ordering", "4143 n^2.066", "482,297", "13,408,709", "56,145,497"],
          ["First order, random ordering", "300.0 n^1.806", "19,192", "351,124", "1,227,782"],
          ["Fourth order, fixed ordering", "5.821 n^1.471", "172", "1,837", "5,093"],
          ["Fourth order, random ordering", "5.458 n^1.439", "150", "1,520", "4,121"],
          ["Sixth order, fixed ordering", "2.719 n^1.160", "39", "254", "568"],
          ["Sixth order, random ordering", "2.804 n^1.152", "40", "254", "565"],
        ],
      },
      after: [
        "Randomisation is worth a factor of 25 at n = 10 and 46 at n = 100 for first order, about 1.2 for fourth order and nothing measurable at sixth order.",
        "Campbell’s qDRIFT (arXiv:1811.08017) goes further and abandons the fixed sequence. With H = Σ h_j H_j and λ = Σ h_j, it applies N gates e^(−iτH_j), each term chosen with probability h_j/λ and τ = tλ/N,. The paper gives the error as about 2λ²t²/N, so N = ⌈2λ²t²/ε⌉ gates suffice, with no dependence on the number of terms. For molecular Hamiltonians, which have many small terms, Campbell reported gate counts lower than the best of the first four Suzuki orders by 591 times for propane, 306 times for carbon dioxide and 1,006 times for ethane at t = 6,000 and ε = 10⁻³, and a range of 306 to 1,591 times in the abstract; those comparisons used rigorous gate-count bounds for both methods.",
        "The six-site chain shows the other side. It has 15 Pauli terms of weights 1, 1 and 0.5 per bond, so λ = 12.5, and at t = 4 and ε = 10⁻³ qDRIFT needs 2 × 12.5² × 4² / 10⁻³ = 5,000,000 rotations. Fourth-order Trotter, sized by exact error, needs 603 bond exponentials, which is 1,809 two-qubit Pauli rotations. qDRIFT’s cost grows as t² and ignores commutators, so it suits many uneven terms, not a small lattice run for long.",
      ],
    },
    {
      heading: "Hardware runs from six ions to 127 superconducting qubits",
      body: [
        "Lanyon and co-workers at Innsbruck (arXiv:1109.1512, 2011) ran an early systematic set of digital simulations with product formulas, using up to six ⁴⁰Ca⁺ ions. For a two-spin Ising model with J = 2B, the process fidelity of the whole simulation rose from 61 per cent with one Trotter step to 91 per cent with four, against ideal values of 61 and 98 per cent: adding steps reduced Trotter error faster than it added gate error, up to four steps. They also ran XY and XYZ models for up to 12 steps (up to 24, 48 and 84 gates at θ/n = π/16) and a second-order test, and named the trade-off between finer digital resolution and extra operations.",
        "Kim and co-workers at IBM (Nature 618, 500 to 505, 2023) ran the first-order formula for a two-dimensional transverse-field Ising model H = −J Σ Z_i Z_j + h Σ X_i on the 127-qubit ibm_kyiv Eagle processor, laid out on its heavy-hex lattice. They fixed θ_J = −2J δt = −π/2, so each ZZ rotation is one CNOT up to single-qubit gates, and swept θ_h from 0 to π/2. Their deepest circuits had 20 Trotter steps, 60 layers of two-qubit gates and 2,880 CNOTs, 144 per step. Results were corrected by zero-noise extrapolation with noise gains of 1, 1.2 and 1.6, using probabilistic error amplification, and compared with matrix-product-state simulations at bond dimensions up to 3,072 and with two-dimensional isometric tensor networks.",
      ],
      table: {
        caption: "Product-formula experiments discussed on this page (authors’ reported values)",
        headers: ["Year and source", "Platform", "Qubits", "Model and formula", "Largest run", "Reported quality"],
        rows: [
          ["2011, Lanyon et al., arXiv:1109.1512", "Trapped ⁴⁰Ca⁺ ions", "2 to 6", "Ising, XY, XYZ, many-body terms; first order, one second-order test", "12 steps; sequences of up to 100 gates", "Ising process fidelity 91% after 4 steps; XY 85%, XYZ 79% after 4 steps"],
          ["2023, Kim et al., Nature 618, 500", "IBM Eagle, ibm_kyiv (superconducting)", "127", "2D transverse-field Ising, first order, θ_J = −π/2", "20 steps, 60 two-qubit layers, 2,880 CNOTs", "Error-mitigated expectation values compared with tensor-network results"],
        ],
      },
      after: [
        "What these runs did not show is as important. Kim and co-authors wrote that they were not concerned with the model error from Trotterization and treated the Trotter circuit itself as the target; their claim concerns computing the expectation values of those circuits accurately at a scale beyond brute-force simulation, and they state that they did not aim at problems with proven speed-ups. At θ_h = 0 and π/2 the circuits are Clifford and classically easy. Neither experiment demonstrated a quantum advantage for simulating a physical system.",
      ],
    },
    {
      heading: "Against qubitization, signal processing and classical solvers",
      body: [
        "The main asymptotic objection to product formulas is the ε^(−1/p) factor in their cost. Methods based on a linear combination of unitaries, quantum signal processing and qubitization reach a cost that grows only like log(1/ε), at the price of ancilla qubits and a block encoding of H.",
        "Childs, Maslov, Nam, Ross and Su answered it for one benchmark by compiling complete circuits: a Heisenberg chain with random z fields, periodic boundary, h = 1, t = n and ε = 10⁻³. At n = 50 they report about 1.8 × 10⁸ CNOTs for segmented quantum signal processing, their best rigorously analysed method, on 67 qubits, against about 3 × 10⁶ CNOTs for product formulas with error bounds estimated by simulation, on 50 qubits, a factor of 60 in favour of the product formula when guarantees are given up. The Taylor-series method needed 171 qubits. They give O(n³ log n) for quantum signal processing and about n^3.14 for the segmented variant.",
      ],
      table: {
        caption: "Proven costs of product formulas from the papers opened for this page (constants not shown; fixed ε unless stated)",
        headers: ["Setting", "Result", "Source"],
        rows: [
          ["Any H, order p", "r = O(α̃_comm^(1/p) t^(1+1/p) / ε^(1/p)) with α̃_comm the sum of (p+1)-fold nested commutator norms; prefactor not evaluated", "Childs, Su, Tran, Wiebe, Zhu 2021"],
          ["n-qubit nearest-neighbour lattice, time t", "Gate complexity (nt)^(1+o(1)), nearly optimal given an earlier lower bound", "Childs and Su 2019"],
          ["Plane-wave electronic structure, n orbitals", "n^(2+o(1)) t^(1+o(1)) with a high-order formula, compared with Õ(n²t) for the interaction-picture method", "Childs, Su, Tran, Wiebe, Zhu 2021"],
          ["1D Heisenberg chain, even-odd ordering, higher order", "Bound overestimates the empirical cost by about a factor of 5; an earlier fourth-order bound was off by about 17", "Childs, Su, Tran, Wiebe, Zhu 2021"],
          ["Heisenberg chain with random field, t = n, ε = 10⁻³", "First order O(n⁵); order 2k O(n^(3 + 2/(2k+1))) with commutator bounds", "Childs, Maslov, Nam, Ross, Su 2017"],
        ],
      },
      after: [
        "Childs and Su’s 2019 result closes a gap for lattices: Jordan, Lee and Preskill had claimed a gate cost of about nt without a rigorous proof, and Childs and Su proved (nt)^(1+o(1)) for product formulas using the local error structure, so on lattices the method is within a subpolynomial factor of optimal in both size and time. The remaining weakness is the ε dependence, which matters most inside phase estimation.",
        "On the classical side, the six-site chain is a 64 × 64 matrix and its exact evolution takes milliseconds. For long one-dimensional chains with modest entanglement, time-evolving block decimation runs the same even-odd Trotter splitting on a matrix product state, and the Tensor Networks lesson explains why its cost is set by entanglement rather than by the number of spins. Claims of a quantum edge need the strongest classical method of the day as the baseline, not exact diagonalisation.",
      ],
    },
    {
      heading: "Open questions, and how to read a Trotter result",
      body: [
        "Several questions remain open or only partly settled. Tight bounds for orders above two that are cheap to evaluate are still a research topic; the 2021 commutator theory gives the right scaling, but its constants are not evaluated in general, and the six-site example shows a factor of 16 loss for first order from adding errors over steps. Error that grows like t at fixed step length, as measured above, is the worst case, but for specific observables and initial states step errors often partly cancel, and how much of that can be proven is unsettled. On noisy hardware, the step count that balances Trotter error against gate error depends on the device and on the error mitigation used.",
      ],
      bullets: [
        "Ask which order and how many steps were used, and whether the step count was set by a proven bound, by simulation of smaller sizes, or by the hardware budget.",
        "Ask whether the reported accuracy is against the physical model’s continuous-time evolution or against the Trotter circuit itself; the IBM 2023 experiment explicitly chose the second.",
        "Check the error measure: operator norm, state distance and single-observable error can differ by an order of magnitude, as in the six-site figures (0.303, 0.131 and 0.025 for first order at 32 steps).",
        "Look for the CNOT count per step and the total, not just the qubit count; 127 qubits with 2,880 CNOTs and 50 qubits with 3 × 10⁶ CNOTs describe very different machines.",
        "Check which classical baseline was used. Kim and co-authors used brute-force state vectors only up to 30 qubits; tensor networks reach further for low-entanglement dynamics.",
      ],
    },
  ],
  refs: [
    { title: "Universal Quantum Simulators (S. Lloyd, Science 273, 1073–1078, 1996)", url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf", publisher: "Science, copy posted on an MIT course page", note: "Opened 24 December 2026. Read the copy of the article: checked the product (e^(−iH₁t/n) … e^(−iH_k t/n))ⁿ, the commutator error of order [H_i, H_j]t²/2n, the step count growing as t²/ε, the estimate of about 2pN/ε steps for a lattice of N spins with p neighbours, the remark on grouping commuting terms, and that only the first-order formula is used." },
    { title: "On the product of semi-groups of operators (H. F. Trotter, 1959)", url: "https://www.doi.org/10.1090/S0002-9939-1959-0108732-6", publisher: "Proceedings of the American Mathematical Society", note: "Opened 24 December 2026. Bibliographic page only: checked title, author, volume 10, pages 545–551, year 1959 and DOI. No abstract is shown, so the formula itself is quoted on this page from the Hatano and Suzuki review." },
    { title: "Finding Exponential Product Formulas of Higher Orders (N. Hatano and M. Suzuki, 2005)", url: "https://arxiv.org/pdf/math-ph/0506007", publisher: "arXiv (review, Springer proceedings Quantum Annealing and Other Optimization Methods)", note: "Opened 24 December 2026. Full text: checked the correction (1/2)x²[A, B] of the plain product, the three-stage fourth-order formula with s ≈ 1.3512 and the five-stage one with 4s³ + (1 − 4s)³ = 0, the remarks on negative steps for diffusion and the sign problem in quantum Monte Carlo, and its citations of Suzuki 1976 (Prog. Theor. Phys. 56, 1454), 1990 (Phys. Lett. A 146, 319) and 1991 (J. Math. Phys. 32, 400)." },
    { title: "A Theory of Trotter Error (Childs, Su, Tran, Wiebe, Zhu)", url: "https://arxiv.org/pdf/1912.08854", publisher: "arXiv (Childs, Su, Tran, Wiebe, Zhu); Physical Review X 11, 011020 (2021)", note: "Opened 24 December 2026. Full text (first part) and abstract page: checked the step count r = O(α̃_comm^(1/p) t^(1+1/p)/ε^(1/p)) and the statement that its prefactor was not evaluated, the n^(2+o(1)) t^(1+o(1)) plane-wave electronic-structure result against Õ(n²t), the factor-of-5 overestimate for the even-odd Heisenberg chain against about 17 for an earlier bound, and the claim of reproducing tight first- and second-order bounds." },
    { title: "Toward the first quantum simulation with quantum speedup (Childs, Maslov, Nam, Ross, Su)", url: "https://ar5iv.arxiv.org/html/1711.10980", publisher: "arXiv:1711.10980", note: "Opened 24 December 2026. HTML full text: checked the benchmark (Heisenberg chain, random z field, periodic boundary, h = 1, t = n, ε = 10⁻³), the n = 50 figures of about 1.8 × 10⁸ CNOTs and 67 qubits for segmented QSP against about 3 × 10⁶ CNOTs and 50 qubits for empirically bounded product formulas, 171 qubits for Taylor series, sixth order beating fourth from about 30 qubits, and the asymptotic exponents." },
    { title: "Faster quantum simulation by randomization (Childs, Ostrander, Su)", url: "https://arxiv.org/pdf/1805.08385", publisher: "arXiv:1805.08385, accepted in Quantum (2019)", note: "Opened 24 December 2026. Full text: checked the main claim that random orderings give stronger bounds, the benchmark model and parameters, and the six fitted step counts 4143 n^2.066, 300.0 n^1.806, 5.821 n^1.471, 5.458 n^1.439, 2.719 n^1.160 and 2.804 n^1.152 for target 10⁻³." },
    { title: "A random compiler for fast Hamiltonian simulation (E. Campbell)", url: "https://ar5iv.arxiv.org/html/1811.08017", publisher: "arXiv:1811.08017", note: "Opened 24 December 2026. HTML full text: checked the qDRIFT sampling rule, N = ⌈2λ²t²/ε⌉, the 306× to 1,591× range in the abstract, the 591× (propane), 306× (carbon dioxide) and 1,006× (ethane) figures at t = 6,000 and ε = 10⁻³, and that the baseline was the best of the first four Suzuki orders with rigorous bounds." },
    { title: "Nearly optimal lattice simulation by product formulas (A. M. Childs and Y. Su)", url: "https://arxiv.org/abs/1901.00564v2", publisher: "arXiv:1901.00564; Physical Review Letters 123, 050503 (2019)", note: "Opened 24 December 2026. Abstract page: checked the (nt)^(1+o(1)) gate complexity for n-qubit nearest-neighbour Hamiltonians, the remark that Jordan, Lee and Preskill had claimed it without rigorous justification, and the near-optimality from an earlier lower bound." },
    { title: "Universal digital quantum simulation with trapped ions (Lanyon et al.)", url: "https://arxiv.org/pdf/1109.1512", publisher: "arXiv:1109.1512 (2011)", note: "Opened 24 December 2026. Full text: checked up to six ⁴⁰Ca⁺ qubits, the two-spin Ising process fidelity of 61% at one step and 91% at four (ideal 61% and 98%), 85% and 79% for XY and XYZ after four steps, up to 12 steps with 24, 48 and 84 gates, sequences of up to 100 gates, the second-order test and the stated resolution-versus-error trade-off." },
    { title: "Evidence for the utility of quantum computing before fault tolerance (Kim et al.)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970/", publisher: "Nature 618, 500–505 (2023), PubMed Central copy", note: "Opened 24 December 2026. Full text: checked ibm_kyiv with 127 qubits, the 2D transverse-field Ising model, first-order Trotter with θ_J = −π/2, up to 20 steps, 60 two-qubit layers and 2,880 CNOTs, zero-noise extrapolation with gains 1, 1.2 and 1.6, MPS and isoTNS comparisons, brute-force state vectors up to 30 qubits, and the statements that Trotter model error was not their concern and that they did not aim at proven speed-ups." },
  ],
};
