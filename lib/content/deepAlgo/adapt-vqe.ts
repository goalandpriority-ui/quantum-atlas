import type { DeepProfile } from "../deepTypes";

export const adaptVqe: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "The selection rule, its gradient formula and the 2019 results",
      body: [
        "Write the current trial state as |ψ⟩ and a pool operator as A, with A† = −A so that e^(θA) is unitary. If e^(θA) is appended, the energy becomes E(θ) = ⟨ψ|e^(−θA) H e^(θA)|ψ⟩. Differentiating at θ = 0 gives dE/dθ = ⟨ψ|(HA − AH)|ψ⟩ = ⟨ψ|[H, A]|ψ⟩. Because H is Hermitian and A anti-Hermitian, the commutator is Hermitian, so this slope is a real observable that a quantum computer can estimate. Equivalently it equals 2 Re⟨Hψ|Aψ⟩, which is how this page’s simulations compute it.",
        "Grimsley, Economou, Barnes and Mayhall’s paper lists the algorithm as seven steps, from mapping the Hamiltonian to adding the operator with the largest gradient. Their pool was “the set of all unique spin-complemented one- and two-body operators”, generalised in the sense that excitations were not restricted to go from occupied to virtual orbitals.",
        "The convergence test is the L2 norm of the whole gradient vector, with ε₁ = 10⁻¹, ε₂ = 10⁻² and ε₃ = 10⁻³. It states that UCCSD has 92 parameters, reducible to 64 by combining spin complements. That 92 matches a direct count for LiH with 4 electrons in 12 spin orbitals: 16 spin-conserving singles and 76 doubles.",
        "The headline comparison is the paper’s Table 1, average errors relative to the exact (full configuration-interaction) energies over each bond-stretching curve, reproduced below as the authors report them. ADAPT with the loosest threshold is worse than UCCSD for LiH and H₆, and better for BeH₂; with ε₃ it is better than UCCSD by factors of about 240 (LiH), 546 (BeH₂) and 795 (H₆), ratios computed for this page from the table. The paper states that in all three cases ADAPT needed fewer than half of UCCSD’s parameters, but it gives no single operator count per molecule.",
      ],
      table: {
        caption: "Average absolute error over the potential-energy curves in kcal/mol, as reported in Grimsley et al. (2019), Table 1. Chemical accuracy is about 1 kcal/mol.",
        headers: ["Molecule (STO-3G)", "UCCSD", "ADAPT ε = 10⁻¹", "ADAPT ε = 10⁻²", "ADAPT ε = 10⁻³"],
        rows: [
          ["LiH", "0.0480", "0.3000", "0.0058", "0.0002"],
          ["BeH₂", "2.2384", "0.8023", "0.0907", "0.0041"],
          ["Linear H₆", "3.7387", "4.5297", "0.3023", "0.0047"],
        ],
      },
      after: [
        "All entries are noiseless simulations, so they measure what the ansatz can represent, not what a device would return. The paper itself warns that ADAPT will likely need more measurements than UCCSD-VQE because of the gradient step, a cost with “a rather large prefactor” that grows with system size; the table says nothing about that cost.",
      ],
    },
    {
      heading: "A six-site spinless fermion chain built for this page",
      body: [
        "The worked example avoids the H₂ molecule used in the Project: VQE for H2 lesson, the Hubbard dimer in the quantum chemistry lesson, the two-qubit models on the VQE page and lesson, and the transverse-field Ising chain on the quantum imaginary-time evolution page. It is a model of spinless fermions on an open chain of six sites, three particles, hopping t = 1 and nearest-neighbour repulsion V = 2: H = −Σᵢ (c†ᵢcᵢ₊₁ + h.c.) + V Σᵢ (nᵢ − ½)(nᵢ₊₁ − ½), with i running over the five bonds. Every number in this and the next three sections was computed for this page with NumPy 2.5.3 and SciPy 1.18.1 on 26 December 2026; energies are in units of t.",
        "Without the repulsion, the single-particle orbitals of an open chain of L sites have energies −2 cos(kπ/(L + 1)), k = 1 … L, which for L = 6 are −1.8019, −1.2470, −0.4450, 0.4450, 1.2470 and 1.8019. Qubit p stores the occupation of orbital p (lowest energy first), and the Jordan–Wigner mapping turns the orbital creation and annihilation operators into Pauli strings with Z chains. In this basis the reference |111000⟩ fills the three lowest orbitals; like Hartree–Fock in chemistry, it is a single computational basis state, prepared with three X gates. The qubit Hamiltonian has 111 Pauli strings with coefficient 1-norm 12.99.",
        "The particle–hole symmetric form (nᵢ − ½)(nᵢ₊₁ − ½) is chosen on purpose. Qubit-pool operators, unlike fermionic excitations, do not individually conserve particle number, so the lowest energy reachable in principle is the lowest eigenvalue in any particle-number sector. With this form the lowest energies by particle number N are 2.5, −1.232051, −4.003991, −4.987154, −4.003991, −1.232051 and 2.5 for N = 0 to 6, so the global ground state lies in the three-particle sector, as it should for a fair comparison. The ground energy is E₀ = −4.987154, the next three-particle level is −4.003991 (a gap of 0.983164), and the reference energy is −4.794513, leaving a correlation energy of −0.192641.",
        "The fermionic pool contains the 9 single excitations a†_a a_i − a†_i a_a from orbitals i ∈ {0, 1, 2} to a ∈ {3, 4, 5} and the 9 doubles a†_a a†_b a_j a_i − h.c. The table gives each operator’s gradient at the reference and its naive CNOT cost: every Pauli exponential of weight w is built from a CNOT ladder of 2(w − 1) gates, Jordan–Wigner Z chains included, with no circuit optimisation. Treat these as a consistent yardstick, not a hardware count.",
      ],
      table: {
        caption: "Gradient ⟨ψ₀|[H, A]|ψ₀⟩ of each fermionic pool operator at the reference |111000⟩, with naive CNOT cost (computed for this page; signs depend on orbital phase conventions). Orbitals 0–5 run from lowest to highest energy.",
        headers: ["Operator", "Gradient at reference", "Flips reflection parity?", "Naive CNOTs"],
        rows: [
          ["single 0→3", "0", "yes", "12"],
          ["single 0→4", "0.229125", "no", "16"],
          ["single 1→3", "0.387685", "no", "8"],
          ["single 1→5", "0.229125", "no", "16"],
          ["single 2→4", "−0.387685", "no", "8"],
          ["singles 0→5, 1→4, 2→3, 2→5", "0", "yes", "20, 12, 4, 12"],
          ["double 01→34", "0.641994", "no", "48"],
          ["double 01→45", "−0.500863", "no", "48"],
          ["double 02→35", "−0.913732", "no", "80"],
          ["double 12→34", "0.984298", "no", "48"],
          ["double 12→45", "−0.641994", "no", "48"],
          ["doubles 01→35, 02→34, 02→45, 12→35", "0", "yes", "64 each"],
        ],
      },
      after: [
        "The zeros are not accidents. The orbitals alternate between even and odd under the chain’s left–right reflection, so every determinant has a definite reflection parity; H conserves it, the reference and the ground state share it, and an operator that flips it has zero gradient on any state of definite parity. Here the 9 zero-gradient operators are exactly the 9 parity-changing ones, so a symmetry-aware chemist would drop them in advance; ADAPT discovers the same thing by measurement. In the 90-string qubit pool built from the same excitations, 48 strings have nonzero gradient at the reference.",
      ],
    },
    {
      heading: "Round-by-round trace on the six-site chain",
      body: [
        "The run uses the threshold ε = 10⁻³ on the gradient norm, BFGS with analytic gradients for each re-optimisation, and exact (shot-free) expectation values. In the tables, “largest |g|” and “pool norm” are measured on the state before the operator is added; “error” is E − E₀ after re-optimising all parameters.",
      ],
      table: {
        caption: "Fermionic ADAPT-VQE on the six-site chain (V = 2), noiseless simulation for this page. CNOTs are cumulative naive counts.",
        headers: ["Round", "Operator added", "Largest |g|", "Pool norm", "Energy", "Error", "CNOTs"],
        rows: [
          ["1", "double 12→34", "0.984298", "1.812325", "−4.850693", "1.36 × 10⁻¹", "48"],
          ["2", "double 02→35", "1.103102", "1.575446", "−4.909371", "7.78 × 10⁻²", "128"],
          ["3", "double 01→45", "0.800462", "1.211980", "−4.935009", "5.21 × 10⁻²", "176"],
          ["4", "double 01→34", "0.529464", "0.875849", "−4.947463", "3.97 × 10⁻²", "224"],
          ["5", "double 12→45", "0.554496", "0.717066", "−4.961127", "2.60 × 10⁻²", "272"],
          ["6", "single 1→3", "0.273283", "0.450384", "−4.968579", "1.86 × 10⁻²", "280"],
          ["7", "single 2→4", "0.332071", "0.442501", "−4.979782", "7.37 × 10⁻³", "288"],
          ["8", "single 1→5", "0.245907", "0.348664", "−4.983611", "3.54 × 10⁻³", "304"],
          ["9", "single 0→4", "0.236167", "0.236812", "−4.987154", "below 10⁻¹²", "320"],
          ["10", "stop", "7.1 × 10⁻¹³", "1.3 × 10⁻¹²", "", "", "320"],
        ],
      },
      after: [
        "Three features show the method at work. First, the largest gradient in round 2 (1.103) is larger than the largest at the reference (0.984): after the first double is in place, the double 02→35 has become more useful than it was. Second, all five doubles come before any single, because at the reference the doubles carry the larger gradients; the singles only become worth adding once the doubles have shifted the orbital occupations. Third, after round 5 the energy equals the best a doubles-only fixed circuit (UCCD) can reach, −4.961127, and only the singles finish the job. The final angles are −0.1173, 0.1144, 0.0588, −0.0481, 0.0481, −0.0755, 0.0755, −0.0300 and −0.0300 in the order the operators were added; all are small because the reference is already a fair approximation (its squared overlap with the ground state is 0.9547).",
        "The nine operators ADAPT chose are exactly the nine parity-preserving ones. A fixed product of those nine operators, in the pool’s order, also reaches the exact energy with the same 320 naive CNOTs, and the full UCCSD product of all 18 operators reaches it with 636. On this small chain ADAPT’s gain over a symmetry-pruned UCCSD is therefore nothing; its gain is over the unpruned circuit and over UCCD.",
        "Qubit-ADAPT, run on the same chain with the 90 Pauli strings that make up the excitations, behaves differently. Its first choice, the string X on qubits 1, 2, 3 and Y on qubit 4, reproduces the first fermionic round’s energy exactly (−4.850693), because acting on a single basis state the string and the full double connect the same two determinants. From round 6 it adds two-qubit strings, the counterparts of single excitations, and it needs 13 parameters to stop.",
      ],
      bullets: [
        "Qubit-ADAPT errors after rounds 1–13: 1.36 × 10⁻¹, 6.65 × 10⁻², 5.21 × 10⁻², 3.69 × 10⁻², 2.65 × 10⁻², 1.46 × 10⁻², 9.37 × 10⁻³, 3.12 × 10⁻³, 6.77 × 10⁻⁴, 2.73 × 10⁻⁴, 1.04 × 10⁻⁴, 4.70 × 10⁻⁶ and 2.06 × 10⁻⁷; the next pool norm, 8.9 × 10⁻⁴, ends the run.",
        "Cumulative naive CNOTs: 6 per four-qubit string and 2 per two-qubit string, 58 in total, against 320 for fermionic ADAPT and 636 for UCCSD.",
        "Parameters to get below an error of 10⁻³: 9 for both pools; cost at that point 38 CNOTs (qubit) against 320 (fermionic).",
        "Particle number of the final qubit-ADAPT state: 2.99999998, a leak of about 2 × 10⁻⁸ out of the three-particle sector, because single Pauli strings do not conserve particle number.",
      ],
      code: {
        caption: "Fermionic ADAPT-VQE on the six-site chain in 25 lines. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; it printed the nine lines shown after the listing.",
        lines: [
          "import numpy as np, itertools as it",
          "from functools import reduce",
          "from scipy.optimize import minimize",
          "from scipy.linalg import expm",
          "L, V = 6, 2.0",
          "Z, I, a1 = np.diag([1., -1]), np.eye(2), np.array([[0., 1], [0, 0]])",
          "a = [reduce(np.kron, [Z]*p + [a1] + [I]*(L-p-1)) for p in range(L)]",
          "h = -np.eye(L, k=1) - np.eye(L, k=-1)",
          "U = np.linalg.eigh(h)[1]                      # free-fermion orbitals",
          "c = [sum(U[i, p]*a[p] for p in range(L)) for i in range(L)]",
          "n = [ci.T @ ci - np.eye(2**L)/2 for ci in c]",
          "H = sum(-(c[i].T @ c[i+1] + c[i+1].T @ c[i]) + V*n[i] @ n[i+1] for i in range(L-1))",
          "ref = np.zeros(2**L); ref[0b111000] = 1",
          "T = [a[x].T @ a[i] for i in range(3) for x in range(3, 6)]",
          "T += [a[x].T @ a[y].T @ a[j] @ a[i] for i, j in it.combinations(range(3), 2)",
          "      for x, y in it.combinations(range(3, 6), 2)]",
          "pool = [t - t.T for t in T]                   # 9 singles + 9 doubles",
          "E = lambda th, ops: (lambda s: s @ H @ s)(reduce(lambda s, g: expm(g[1]*g[0]) @ s, zip(ops, th), ref))",
          "ops, th, psi = [], [], ref",
          "while True:",
          "    g = np.array([2 * (H @ psi) @ (A @ psi) for A in pool])",
          "    if np.linalg.norm(g) < 1e-3: break",
          "    ops.append(pool[np.argmax(abs(g))]); th = minimize(E, list(th) + [0], args=(ops,)).x",
          "    psi = reduce(lambda s, q: expm(q[1]*q[0]) @ s, zip(ops, th), ref)",
          "    print(len(ops), round(abs(g).max(), 4), round(E(th, ops) - np.linalg.eigvalsh(H)[0], 7))",
        ],
      },
    },
    {
      heading: "Eight sites: where the fixed UCCSD circuit falls short",
      body: [
        "Six sites are small enough that every reasonable ansatz succeeds. The same model on eight sites with four particles (V = 2) is harder: E₀ = −6.749865, the reference gives −6.461320, the correlation energy is −0.288545 (4.3% of the total), the qubit Hamiltonian has 312 Pauli strings with 1-norm 23.59, and the pools grow to 52 fermionic excitations and 320 Pauli strings. Again 26 of the 52 fermionic operators have zero gradient at the reference: the 24 that are odd under reflection, plus two even doubles, 03→45 and 23→47, whose gradients vanish there but which ADAPT adds in rounds 27 and 28 once the state has changed.",
        "A single product of all 52 UCCSD exponentials, optimised from zero, now stops at an error of 7.50 × 10⁻⁴, and a product of only the 26 operators with nonzero gradient at the reference stops at 1.19 × 10⁻³. Fermionic ADAPT passes UCCSD’s error after 28 parameters and stops at ε = 10⁻³ with 37 parameters and an error of 5.7 × 10⁻⁷. It does so partly by reusing operators: 9 of its 37 additions repeat an operator already in the circuit, each with a new angle, something a one-step UCCSD product cannot do. At 26 parameters ADAPT’s error, 1.12 × 10⁻³, and naive CNOT count, 1,312, are close to those of that 26-operator product; the advantage appears in the later rounds.",
      ],
      table: {
        caption: "Eight-site chain (V = 2): parameters, naive CNOT counts and energy errors for fixed and adaptive ansätze, noiseless simulation for this page.",
        headers: ["Ansatz", "Parameters", "Naive CNOTs", "Error E − E₀"],
        rows: [
          ["UCCD (all 36 doubles, one product)", "36", "2,496", "3.26 × 10⁻²"],
          ["The 26 operators with nonzero gradient at the reference", "26", "1,312", "1.19 × 10⁻³"],
          ["UCCSD (all 52, one product)", "52", "2,752", "7.50 × 10⁻⁴"],
          ["Fermionic ADAPT, after 19 rounds", "19", "936", "8.30 × 10⁻³"],
          ["Fermionic ADAPT, after 28 rounds", "28", "1,472", "7.29 × 10⁻⁴"],
          ["Fermionic ADAPT, converged (ε = 10⁻³)", "37", "1,928", "5.7 × 10⁻⁷"],
          ["Qubit-ADAPT, after 30 rounds", "30", "148", "9.62 × 10⁻⁴"],
          ["Qubit-ADAPT, after 33 rounds", "33", "158", "7.01 × 10⁻⁴"],
          ["Qubit-ADAPT, converged (ε = 10⁻³)", "62", "308", "3.1 × 10⁻⁸"],
        ],
      },
      after: [
        "Two lessons carry over to molecules. The qubit pool again trades parameters for gates: 62 parameters but 308 naive CNOTs, about one-sixth of the fermionic circuit, matching the direction Tang and co-authors report for molecules. And the gradient norm is an unreliable progress meter. After 28 fermionic rounds the pool norm had fallen from 0.063 to 0.0020 in one step while the error was still 7.3 × 10⁻⁴; one round later it was back up to 0.0047. A run stopped at ε = 2.5 × 10⁻³ would have ended there, at roughly UCCSD’s accuracy, and the norm alone would not have warned that 30% more parameters could cut the error by three orders of magnitude.",
      ],
    },
    {
      heading: "The measurement bill of the gradient step",
      body: [
        "Each round needs one expectation value per pool operator, and each commutator [H, Aₖ] is a sum of Pauli strings. On the six-site chain the 18 fermionic commutators contain 2,490 Pauli strings in total (738 distinct, up to 204 in one commutator); the 90 qubit-pool commutators contain 5,132 (588 distinct, at most 62 each). On eight sites the totals are 30,504 strings (4,894 distinct) for the fermionic pool and 50,112 (7,148 distinct) for the qubit pool, against 312 strings in H itself. Over the whole run, the six-site fermionic search evaluated 180 pool gradients and the qubit search 1,260; on eight sites the figures were 1,976 and 20,160. These are counts of observables, not shots: each still needs enough repetitions to resolve gradients that, near convergence, are 10⁻³ or smaller.",
        "Three lines of work attack this bill. Tang and co-authors proved that complete pools of 2n − 2 operators exist (10 for n = 6, 14 for n = 8, 22 for n = 12), so the number of gradients per round can grow linearly in qubits instead of as n⁴. Shkolnikov, Mayhall, Economou and Barnes showed that such pools must obey the problem’s symmetries and contain enough “starter” operators: a random minimal complete pool for H₄ gave zero gradients in the first step, and a symmetry-violating one stalled before the error dropped below about 2 × 10⁻³ hartree. Their symmetry-adapted pools (11 operators for H₄ on 8 qubits, 14 for LiH on 10, 17 for BeH₂ on 12) converged to errors below 10⁻⁸ hartree, and their conclusion puts the measurement cost for molecules at O(n⁵) instead of O(n⁸).",
        "Anastasiou, Mayhall, Barnes and Economou (arXiv 2306.03227) instead regroup the observables: for qubit, QEB and CEO pools they partition the O(N⁸) commutator terms into O(N⁵) commuting sets, each diagonalisable with at most N − 3 CNOTs, and estimate that a full pool-gradient measurement costs about 4N times one energy measurement. Their simulated shot counts for H₆ on 12 qubits with an 85-operator pool are about 10.9 billion for naive measurement, 967 million with term-by-term partitioning and 298 million with their grouping, reductions of 97% and 69% (a factor of 36.6 over naive, computed from their figures).",
      ],
    },
    {
      heading: "Variants that change the pool, the batch or the target",
      body: [
        "Most named variants change one step of the 2019 loop. The table gives each paper’s own reported results; all except the GGA-VQE hardware run are simulations.",
      ],
      table: {
        caption: "Selected ADAPT-VQE variants and their reported results (authors’ figures from the papers cited in the references).",
        headers: ["Variant (first posted)", "What changes", "Reported result"],
        rows: [
          ["qubit-ADAPT (Tang et al., 2019)", "Pool of single Pauli strings with odd numbers of Y, Z chains removed; proof that 2n − 2 operators can be complete", "Circuit depth cut by about an order of magnitude for H₆; more parameters (30 for H₄ in one of its comparisons); fermionic ADAPT used 2,208, 6,824 and 28,632 counted CNOTs for H₄, LiH and H₆"],
          ["Symmetry-adapted minimal pools (Shkolnikov et al., 2021)", "Minimal complete pools that conserve spin-resolved particle number and spatial symmetry", "Convergence to errors below 10⁻⁸ hartree for H₄, LiH and BeH₂ with 11 to 17 pool operators"],
          ["TETRIS-ADAPT (Anastasiou et al., 2022)", "Several operators on disjoint qubits added per round from one gradient measurement", "Depth ratios to ADAPT of 1.64 (H₄) to 2.73 (BeH₂) with the qubit pool; 53% to 70% fewer gradient measurements"],
          ["Overlap-ADAPT (Feniou et al., 2023)", "Operators chosen to maximise overlap with a classical target wavefunction, then refined by ADAPT", "Chemical accuracy for stretched H₆ with 40 parameters from a CIPSI target, where the authors cite over 150 for standard ADAPT"],
          ["CEO-ADAPT (Ramôa et al., 2024)", "Coupled exchange operators plus improved measurement and optimisation subroutines", "Up to 88% fewer CNOTs, 96% lower CNOT depth and 99.6% lower measurement cost than early ADAPT for LiH, H₆ and BeH₂ (12–14 qubits)"],
          ["GGA-VQE (Feniou et al., 2023; Sci. Rep. 2025)", "Gradient-free: each round picks an operator and its angle together, without re-optimising earlier angles", "Circuit for a 25-qubit Ising model built on IonQ Aria hardware; over 98% ground-state fidelity when that circuit was evaluated noiselessly"],
        ],
      },
      after: [
        "TETRIS-ADAPT’s measurement savings follow a simple estimate given by its authors: about ⌊Q/4⌋ operators fit on Q qubits when doubles dominate, which is 2 for 8 qubits and 3 for 12 or 14, close to their reported ratios of 2.1 (H₄), 2.5 (LiH), 3 (H₆) and 3.3 (BeH₂). The paper also reports a case, H₄ at 3.0 Å with the qubit pool, where TETRIS converged to the exact ground state in 13 iterations while the original qubit-ADAPT stopped at an excited state.",
      ],
    },
    {
      heading: "What hardware runs have and have not shown",
      body: [
        "Among the sources opened for this page, the largest experiment is Feniou, Hassan, Claudon, Courtat, Adjoua, Maday and Piquemal’s greedy gradient-free variant, published in Scientific Reports in May 2025 (arXiv 2306.17159). They ran GGA-VQE on an IonQ Aria 25-qubit trapped-ion computer, which the paper says includes built-in error mitigation, with 2,500 shots per observable, for the ground state of a 25-qubit open-boundary transverse-field Ising model. The operator choices were made on the hardware, but the authors then evaluated the resulting circuit by noiseless emulation on their own HPC emulator, because, in their words, hardware noise produced inaccurate energies. The emulated circuit gave a ground-state fidelity above 98%, as the authors report.",
        "That result shows that a greedy selection loop can make useful choices from noisy hardware data at 25 qubits. It does not show a hardware-measured energy of chemical quality, a molecule, or a problem beyond classical reach: the transverse-field Ising chain is solvable classically, and the final energy came from a classical emulator.",
        "Dalton and co-authors explain why chemistry on hardware is harder. Their density-matrix simulations of fermionic-, qubit- and QEB-ADAPT, UCCSD and k-UpCCGSD on H₂, H₄, LiH, HF and BeH₂ (4 to 14 orbitals) found that the best VQEs need gate-error probabilities between 10⁻⁶ and 10⁻⁴ for chemically accurate energies without mitigation, or 10⁻⁴ to 10⁻² if linear zero-noise extrapolation is viable, with the tolerable error scaling roughly as the inverse of the number of noisy two-qubit gates. Qubit- and QEB-ADAPT tolerated more noise than fermionic ADAPT, and ADAPT variants about an order of magnitude more than the fixed ansätze. With hundreds of CNOTs even for this page’s eight-qubit toy, that scaling explains why hardware ADAPT chemistry has stayed small.",
      ],
    },
    {
      heading: "Local traps, barren plateaus and the burrowing argument",
      body: [
        "McClean and co-authors’ barren-plateau result, discussed on the VQE page, concerns circuits that behave like random 2-designs. ADAPT circuits are not random: each operator is chosen because its gradient is large where the state currently is. Grimsley, Mayhall, Barron, Barnes and Economou (arXiv 2204.07179, published in npj Quantum Information in 2023) tested how the resulting landscapes look. For linear H₄ and H₆ at 1 Å and 3 Å, LiH at 1.62 Å and BeH₂ at 1.33 Å, they optimised each ADAPT ansatz from 300 random starting points plus the recycled ADAPT parameters and the Hartree–Fock point, 302 starts per ansatz, and found many high-energy local traps for random starts that the recycled start avoided.",
        "They give two mechanisms. Recycling parameters keeps the optimisation local, so “the vast majority of parameter traps are entirely avoided”. And adding operators deepens the current well rather than stabilising all minima, which they call burrowing. When they shuffled the order of the selected operators, the advantage of recycled over random starts largely disappeared, so the gain comes from how the ansatz is built, not merely from which operators it contains.",
        "The authors are explicit about limits: their argument does not suggest that ADAPT ansätze are free of barren plateaus; gradient troughs near nearly degenerate excited states can still stall operator selection, especially with noise; noise was not modelled; and the over-parameterised variant that removes traps entirely is expected to scale poorly. This page’s eight-site trough, a pool norm of 0.0020 at an error of 7.3 × 10⁻⁴, is a small noiseless instance of the second point.",
      ],
    },
    {
      heading: "Open questions and how to read claims about adaptive VQE",
      body: [
        "The unresolved questions are about scaling. Nobody has shown how the number of ADAPT rounds grows for molecules beyond exact classical reach, how many shots the gradient step needs when gradients near convergence are 10⁻³ or smaller, or whether noisy re-optimisation over hundreds of parameters converges. There is no proof that ADAPT’s stopping criterion vanishes only at an eigenstate, a gap Grimsley and co-authors acknowledge. And the gate-error requirements estimated by Dalton and co-authors sit below what current two-qubit gates achieve, so useful chemistry would likely need error correction, at which point phase estimation becomes the natural competitor.",
      ],
      bullets: [
        "Simulation or hardware? Most ADAPT results are noiseless simulations; check whether energies were measured on a device or computed by emulating the circuit afterwards.",
        "Against what reference? Errors quoted in kcal/mol or hartree are usually relative to full configuration interaction computed classically; a system small enough for that is not evidence of quantum advantage.",
        "Which cost went down? A paper may cut CNOTs while raising parameters, rounds or measurements; this page’s qubit-ADAPT runs used about one-fifth to one-sixth of the fermionic CNOTs but 7 to 10 times more pool-gradient evaluations.",
        "Was the stopping rule fair? A loose ε can stop in a gradient trough; ask what error the final circuit has, not only the gradient norm.",
        "Who reports the figure? Hardware performance numbers in papers are the authors’ measurements on a specific device at a specific time, and vendor statements are claims, not independent checks.",
      ],
    },
  ],
  refs: [
    { title: "An adaptive variational algorithm for exact molecular simulations on a quantum computer", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6614426/", publisher: "Nature Communications 10, 3007 (2019), full text on PubMed Central (Grimsley, Economou, Barnes, Mayhall)", note: "Opened 26 December 2026. Full text: the seven algorithm steps, the generalised spin-complemented singles and doubles pool, the L2-norm stopping test with ε = 10⁻¹ to 10⁻³, the 92 UCCSD parameters, the “fewer than half” parameter statement, Table 1 average errors and the measurement-overhead caveat." },
    { title: "An adaptive variational algorithm for exact molecular simulations on a quantum computer (arXiv version)", url: "https://arxiv.org/abs/1812.11173v2", publisher: "arXiv 1812.11173 (Grimsley, Economou, Barnes, Mayhall)", note: "Opened 26 December 2026. Abstract page: submission history (v1 28 December 2018, v2 13 July 2019) and the DOI linking it to the Nature Communications article." },
    { title: "qubit-ADAPT-VQE: An adaptive algorithm for constructing hardware-efficient ansätze on a quantum processor", url: "https://arxiv.org/pdf/1911.10205", publisher: "arXiv 1911.10205 (Tang, Shkolnikov, Barron, Grimsley, Mayhall, Barnes, Economou); PRX Quantum 2, 020310 (2021)", note: "Opened 26 December 2026. Full text: the Pauli-string pool with Z chains removed and odd numbers of Y, the proof that complete pools of 2n − 2 operators exist (V and G pools), tests on H₄, LiH and H₆, the 6-CNOT per-operator estimate, the fermionic-ADAPT CNOT table and the order-of-magnitude depth reduction for H₆." },
    { title: "Avoiding symmetry roadblocks and minimizing the measurement overhead of adaptive variational quantum eigensolvers", url: "https://arxiv.org/pdf/2109.05340", publisher: "arXiv 2109.05340 (Shkolnikov, Mayhall, Economou, Barnes)", note: "Opened 26 December 2026. Full text: the H₄ failures of random and symmetry-violating minimal pools, the four symmetry-adapted pool conditions including starters, pool sizes for H₄, LiH and BeH₂, convergence below 10⁻⁸ Ha, and the O(n⁸) to O(n⁵) measurement statement." },
    { title: "TETRIS-ADAPT-VQE: An adaptive algorithm that yields shallower, denser circuit ansätze", url: "https://arxiv.org/pdf/2209.10562", publisher: "arXiv 2209.10562 (Anastasiou, Chen, Mayhall, Barnes, Economou)", note: "Opened 26 December 2026. Full text: the disjoint-support batching rule, depth ratios for H₄, LiH, H₆ and BeH₂ with qubit and QE pools, the 53% to 70% gradient-measurement reductions, the ⌊Q/4⌋ estimate and the H₄ 3.0 Å case." },
    { title: "How to really measure operator gradients in ADAPT-VQE", url: "https://arxiv.org/pdf/2306.03227", publisher: "arXiv 2306.03227 (Anastasiou, Mayhall, Barnes, Economou)", note: "Opened 26 December 2026. Full text: grouping O(N⁸) commutator terms into O(N⁵) commuting sets, at most N − 3 CNOTs per set, the 4N-energy-measurements estimate and the H₄ and H₆ shot comparisons (10.9 billion, 967 million, 298 million for H₆)." },
    { title: "Overlap-ADAPT-VQE: practical quantum chemistry on quantum computers via overlap-guided compact Ansätze", url: "https://arxiv.org/pdf/2301.10196", publisher: "arXiv 2301.10196 (Feniou, Hassan, Traoré, Giner, Maday, Piquemal)", note: "Opened 26 December 2026. Full text: overlap-gradient operator selection with FCI, QEB-ADAPT and CIPSI targets, that all results are classical simulations, the BeH₂, N₂ CAS(6,6) and stretched H₆ tests, the CNOT table, and the 40-parameter chemical-accuracy result for H₆." },
    { title: "Greedy gradient-free adaptive variational quantum algorithms on a noisy intermediate scale quantum computer", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12120033/", publisher: "Scientific Reports 15, 18689 (2025), full text on PubMed Central (Feniou, Hassan, Claudon, Courtat, Adjoua, Maday, Piquemal)", note: "Opened 26 December 2026. Full text: the GGA-VQE selection rule, the IonQ Aria 25-qubit run with 2,500 shots per observable on a 25-qubit open-boundary transverse-field Ising model, the noiseless emulation of the hardware-built circuit, and the reported fidelity above 98%." },
    { title: "ADAPT-VQE is insensitive to rough parameter landscapes and barren plateaus", url: "https://arxiv.org/pdf/2204.07179", publisher: "arXiv 2204.07179 (Grimsley, Mayhall, Barron, Barnes, Economou); npj Quantum Information 9, 19 (2023)", note: "Opened 26 December 2026. Full text: the systems studied, 302 starting points per ansatz, the recycling and burrowing arguments, the operator-shuffling test, and the authors’ caveats on barren plateaus, gradient troughs and noise. The journal page (volume 9, article 19) was also opened." },
    { title: "Quantifying the effect of gate errors on variational quantum eigensolvers for quantum chemistry", url: "https://arxiv.org/pdf/2211.04505", publisher: "arXiv 2211.04505 v2, 2024 (Dalton, Long, Yordanov, Smith, Barnes, Mertig, Arvidsson-Shukur)", note: "Opened 26 December 2026. Full text: gate-error thresholds of 10⁻⁶ to 10⁻⁴ (10⁻⁴ to 10⁻² with zero-noise extrapolation), the VQEs and molecules simulated, the comparison of ADAPT pools and fixed ansätze, and the inverse scaling with the number of two-qubit gates." },
  ],
};
