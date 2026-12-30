import type { DeepProfile } from "../deepTypes";

export const kempeKitaevRegevLocalHamiltonian2006Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The exact promise problem behind Theorem 1",
      body: [
        "Statements such as “finding ground states is QMA-complete” lose the details that make the theorem true. Kempe, Kitaev and Regev define QMA (their Definition 1) with an error ε = 2^(−Ω(|x|)): on a yes-instance some proof of p(|x|) qubits is accepted with probability at least 1 − ε, and on a no-instance every proof is accepted with probability at most ε. They note that the original definition allowed any ε between 2^(−Ω(|x|)) and 1/3 and that the classes coincide, citing Marriott and Watrous for reaching exponentially small error without the usual repetition-based amplification.",
        "The k-local Hamiltonian problem (Definition 3) takes H = H₁ + … + H_r on n qubits with r polynomial in n, each H_j Hermitian, acting on at most k qubits, with norm at most polynomial in n and entries given by polynomially many bits. Two constants a < b are fixed. The promise is that the smallest eigenvalue is at most a or larger than b. The table collects the numerical facts the paper states, from the arXiv full text.",
      ],
      table: {
        caption: "Constants and conditions stated in arXiv:quant-ph/0406180 (full text read on 30 December 2026). ε is the verifier’s error; Δ and δ are the gadget parameters of Section 6.2.",
        headers: ["Item", "Value in the paper", "Where"],
        rows: [
          ["QMA error", "ε = 2^(−Ω(|x|)); any ε up to 1/3 gives the same class", "Definition 1"],
          ["Terms and norms", "r = poly(n) terms, each ‖H_j‖ ≤ poly(n), on at most k qubits", "Definition 3"],
          ["Projection lemma condition", "J > 2‖H₁‖; loss at most ‖H₁‖²/(J − 2‖H₁‖)", "Lemma 1"],
          ["Weight for a loss of 1/8", "J ≥ 8‖H₁‖² + 2‖H₁‖", "Lemma 1"],
          ["Kitaev construction, rederived", "Yes below ε, no above 3/4 − ε; terms on O(log n) qubits", "Section 4, Lemma 2"],
          ["2-local construction", "Yes below ε, no above 1/2 − ε", "Section 5, Lemma 3"],
          ["Gadget penalty", "Δ = δ⁻³ on three mediators; error O(δ)", "Section 6.2"],
          ["Full reduction", "M = O(n³) three-body pieces, n + 3M qubits", "Section 6.3"],
        ],
      },
      after: [
        "Two consequences follow from the table. First, the gap between a and b is a constant only in absolute terms: since term norms may grow polynomially, the gap is a vanishing fraction of the total energy scale. Second, the 2-local construction ends with a no-instance floor of 1/2 − ε rather than the 3/4 − ε of the rederived Kitaev construction, because it pays four 1/8 losses instead of two.",
      ],
    },
    {
      heading: "From five-body to two-body: the locality timeline",
      body: [
        "The paper sits in the middle of a sequence of results that each shaved locality or geometry off the hard instances. Its own introduction lists what came before; the later rows come from the abstracts of the follow-up papers opened for this page.",
      ],
      table: {
        caption: "Hardness and universality results for local Hamiltonians, with the source each row was taken from. “QMA-complete” refers to the ground energy decision problem.",
        headers: ["Year", "Setting", "Result", "Source"],
        rows: [
          ["Cited as 2002", "5-local terms on qubits", "QMA-complete", "Kitaev, as cited by Kempe, Kitaev and Regev and by Kempe and Regev"],
          ["2003", "3-local terms on qubits", "QMA-complete", "Kempe and Regev, arXiv February 2003"],
          ["2004", "3-local adiabatic evolution; 2-local with six-state particles on a 2D grid", "Equivalent to circuits", "Aharonov and co-authors, as cited in this paper"],
          ["2004", "2-local terms on qubits, any pairs", "QMA-complete; 2-local qubit adiabatic computation universal", "This paper"],
          ["2005", "2-local nearest-neighbour terms on a 2D square lattice", "QMA-complete; lattice adiabatic computation universal", "Oliveira and Terhal"],
          ["2007", "1D chain of 12-state particles (9 states for adiabatic computation)", "QMA-complete", "Aharonov, Gottesman, Irani and Kempe"],
          ["2013 to 2016", "Any fixed set of 2-local qubit interactions", "P, NP-complete, StoqMA-complete or QMA-complete", "Cubitt and Montanaro"],
        ],
      },
      after: [
        "Each step reused something from the step before. Kempe and Regev’s 3-local proof is the starting point for the gadget reduction here. Oliveira and Terhal used perturbation gadgets with mediator qubits to fit everything onto a lattice. The 1D result needed larger particles in exchange for the restricted geometry, which shows that locality, geometry and local dimension trade against each other.",
      ],
    },
    {
      heading: "The projection lemma on a three-qubit example",
      body: [
        "Lemma 1 is the engine of the first proof, so it helps to see the bound against an exact calculation. Take three qubits and H₁ = 0.5X₁ + 0.3X₂ + 0.4Z₂Z₃ + 0.2X₃, an illustrative choice with ‖H₁‖ = 1.14031. Let the penalty be H₂ = J(I − Z₁Z₂)/2, which is zero when qubits 1 and 2 agree and J when they differ. The allowed subspace S is four-dimensional.",
        "Inside S, the single flips X₁ and X₂ always leave the subspace, so they contribute nothing, and H₁ restricted to S acts like 0.4Z₂Z₃ + 0.2X₃. Its lowest energy is −√(0.4² + 0.2²) = −√0.2 = −0.44721. Without the penalty, H₁ alone reaches −1.14031. The lemma promises that adding the penalty puts the ground energy between −0.44721 minus ‖H₁‖²/(J − 2‖H₁‖) and −0.44721.",
      ],
      table: {
        caption: "Exact ground energy of H₁ + H₂ against the Lemma 1 bounds for the illustrative example above. Computed for this page on 30 December 2026 with NumPy 2.5.3.",
        headers: ["Penalty J", "Exact λ(H)", "Lemma 1 lower bound", "Actual loss", "Loss allowed by the lemma"],
        rows: [
          ["3", "−0.59880", "−2.25477", "0.15159", "1.80756"],
          ["5", "−0.54080", "−0.92538", "0.09359", "0.47817"],
          ["10", "−0.49455", "−0.61566", "0.04733", "0.16845"],
          ["30", "−0.46303", "−0.49412", "0.01581", "0.04691"],
          ["100", "−0.45196", "−0.46052", "0.00474", "0.01331"],
          ["300", "−0.44879", "−0.45158", "0.00158", "0.00437"],
        ],
      },
      after: [
        "The bound always holds, and the actual loss falls roughly as 1/J, about 0.47/J at large J here, while the lemma’s allowance behaves like ‖H₁‖²/J ≈ 1.3/J. The lemma’s rule J ≥ 8‖H₁‖² + 2‖H₁‖ gives J ≥ 12.68 for this H₁; at J = 30 the true loss of 0.016 is far below the promised 1/8. In the reduction, the weights are stacked: J_clock is much larger than J₁, which is much larger than J₂, which is much larger than J_in, so each stage can be treated as a small perturbation of the stage above it. That is why all the weights end up polynomially large but unequal.",
      ],
    },
    {
      heading: "Unary clocks, history states and the 1/T² gap",
      body: [
        "Kitaev’s idea is to make the ground state of the Hamiltonian a record of the whole computation. If the verifier applies gates U₁, …, U_T, the history state is the equal superposition over t = 0, …, T of (U_t ⋯ U₁|ξ, 0⟩) ⊗ |t⟩, with |t⟩ a clock state. Input terms penalise wrong ancilla values at t = 0, an output term penalises rejection at t = T, and propagation terms penalise any mismatch between consecutive time steps.",
        "Section 5 writes time in unary: |t⟩ is t ones followed by T − t zeros on T clock qubits. A pattern with a 0 to the left of a 1 is illegal, and the term |01⟩⟨01| on every pair of clock qubits i < j penalises it. Counting gives T + 1 legal strings out of 2^T: 4 of 8 for T = 3, 6 of 32 for T = 5 and 9 of 256 for T = 8 (247 illegal). Every illegal string costs at least 1, which is what lets the projection lemma remove them. On legal strings, moving from t − 1 to t flips only clock qubit t, so the paper’s one-qubit propagation term is one half of (|10⟩⟨10| on clock qubits t, t + 1, plus |10⟩⟨10| on t − 1, t, minus U_t ⊗ |1⟩⟨0|_t, minus its adjoint), all two-body.",
        "After a basis change that undoes the gates, the propagation terms act like a walk on a line of T + 1 time steps. The smallest non-zero energy of that walk sets how strongly wrong histories are penalised. The paper states it is at least c/T² for a constant c. For the line with weight one half per step, the exact value is 1 − cos(π/(T + 1)).",
      ],
      table: {
        caption: "Smallest non-zero eigenvalue of the propagation term written as a weight-1/2 walk on T + 1 time steps. Computed for this page on 30 December 2026 by diagonalising the (T + 1) × (T + 1) matrix; it matches 1 − cos(π/(T + 1)).",
        headers: ["Steps T", "Gap", "Gap × (T + 1)²", "π²/2 for comparison"],
        rows: [
          ["10", "4.0507 × 10⁻²", "4.9014", "4.9348"],
          ["100", "4.8372 × 10⁻⁴", "4.9344", "4.9348"],
          ["1,000", "4.9249 × 10⁻⁶", "4.9348", "4.9348"],
        ],
      },
      after: [
        "The 1/T² fall is why the penalty weights must be polynomially large. To apply the projection lemma to a subspace whose excluded states cost only about 5/T², the weight in front has to grow like T² times the square of the norm of whatever comes below it. A verifier with a thousand steps already needs a factor of about 200,000 just to cancel the 1/T² gap.",
      ],
    },
    {
      heading: "How three mediator qubits imitate a three-body term",
      body: [
        "The gadget of Section 6.2 targets a term Y − 6B₁B₂B₃, where Y is 2-local and each B_i is a positive semidefinite operator on a different system qubit. Three mediator qubits are added. The strong part H = −(δ⁻³/4)(Z₁Z₂ + Z₁Z₃ + Z₂Z₃ − 3I) acts on the mediators only: the strings 000 and 111 give Z-products summing to 3 and energy 0, while every string with one or two flipped mediators gives a sum of −1 and energy δ⁻³ = Δ. The low space is a two-state code space, a single effective qubit.",
        "The weak part is V = X ⊗ I − δ⁻²(B₁ ⊗ σˣ₁ + B₂ ⊗ σˣ₂ + B₃ ⊗ σˣ₃), with X = Y + δ⁻¹(B₁² + B₂² + B₃²). Each σˣ flips one mediator and so leaves the code space at a cost of Δ. The effective Hamiltonian is read off the self-energy expansion Σ(z) = V₋₋ + V₋₊G₊V₊₋ + V₋₊G₊V₊₊G₊V₊₋ + …, where G₊ = (z − Δ)⁻¹ ≈ −δ³ for energies z of order 1.",
      ],
      bullets: [
        "First order: V₋₋ = X, because the σˣ couplings have no matrix elements inside the code space.",
        "Second order: flip mediator i and flip it back. The amplitude is δ⁻⁴B_i², times −δ³, giving −δ⁻¹B_i². This large shift exactly cancels the +δ⁻¹B_i² that was put into X on purpose.",
        "Third order, useful part: flip mediators i, j and k in turn, all different, which carries |000⟩ to |111⟩. The amplitude is (−δ⁻²)³ = −δ⁻⁶ times G₊² ≈ δ⁶, for each of the 3! = 6 orders, giving −6B₁B₂B₃ ⊗ σˣ_eff.",
        "Third order, negligible part: flip one mediator, apply X, flip it back. This scales as δ⁻⁴ × δ⁶ = δ² and vanishes as δ shrinks.",
        "Remainder: fourth and higher orders scale as ‖V‖⁴/Δ³ ≈ δ⁻⁸ × δ⁹ = δ, so the effective Hamiltonian is Y ⊗ I − 6B₁B₂B₃ ⊗ σˣ_eff + O(δ).",
      ],
      after: [
        "In the σˣ_eff basis this effective Hamiltonian splits into Y − 6B₁B₂B₃ (mediators in (|000⟩ + |111⟩)/√2) and Y + 6B₁B₂B₃ (the minus combination). Because the product of the B_i is positive semidefinite, the first block is always the lower one, so the gadget’s ground energy approaches the ground energy of the target. Theorem 3 of the paper turns this formal expansion into a rigorous statement about eigenvalues.",
      ],
    },
    {
      heading: "A six-qubit gadget computed for this page",
      body: [
        "To see the gadget work, this page uses an illustrative target on three system qubits: Y = 0.4(X₁X₂ + X₂X₃) + 0.3Z₁ − 0.2Z₃ and B_i = 0.5|1⟩⟨1| on qubit i, so 6B₁B₂B₃ = 0.75|111⟩⟨111|. The target Y − 6B₁B₂B₃ has ground energy −1.24614. Y alone has ground energy −0.94721, shared by one state of each parity (Y conserves the parity Z₁Z₂Z₃). The three-body term acts only on the odd-parity state |111⟩, so it lowers the odd sector and moves the ground state there. A gadget that ignored the three-body part would therefore be wrong by about 0.30.",
        "The gadget adds three mediators, for 6 qubits and a 64 × 64 matrix, built exactly as in the previous section and diagonalised for several δ.",
      ],
      table: {
        caption: "Gadget ground energy against the target −1.24614. Computed for this page on 30 December 2026 with NumPy 2.5.3. The last column drops the δ⁻¹ΣB_i² correction from X.",
        headers: ["δ", "Δ = δ⁻³", "‖V‖", "Gadget ground energy", "Error", "Worst error, 16 lowest levels", "Ground energy without correction"],
        rows: [
          ["0.2", "125", "41.2", "−1.22499", "+0.02114", "0.0259", "−4.681"],
          ["0.1", "1,000", "157.4", "−1.24651", "−0.00038", "0.0100", "−8.412"],
          ["0.05", "8,000", "614.9", "−1.24862", "−0.00248", "0.0039", "−15.886"],
          ["0.02", "125,000", "3,787.4", "−1.24761", "−0.00148", "0.0015", "−38.366"],
          ["0.01", "1,000,000", "15,074.9", "−1.24695", "−0.00081", "0.0008", "−75.858"],
          ["0.005", "8,000,000", "60,149.9", "−1.24656", "−0.00042", "0.0004", "−150.854"],
        ],
      },
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output (δ, Δ, ground energy, error): 0.1 1000 −1.24651 −0.00038 / 0.05 8000 −1.24862 −0.00248 / 0.02 125000 −1.24761 −0.00148 / 0.01 1000000 −1.24695 −0.00081.",
        lines: [
          "import numpy as np",
          "I, X, Z, P1 = np.eye(2), np.array([[0., 1], [1, 0]]), np.diag([1., -1]), np.diag([0., 1])",
          "def op(d):  # qubits 0-2 system, 3-5 mediators",
          "    m = np.eye(1)",
          "    for q in range(6): m = np.kron(m, d.get(q, I))",
          "    return m",
          "B = [op({i: 0.5 * P1}) for i in range(3)]",
          "Y = 0.4 * (op({0: X, 1: X}) + op({1: X, 2: X})) + 0.3 * op({0: Z}) - 0.2 * op({2: Z})",
          "target = -1.246137  # lowest eigenvalue of Y - 6 B1 B2 B3 on 3 qubits",
          "ZZ = op({3: Z, 4: Z}) + op({3: Z, 5: Z}) + op({4: Z, 5: Z})",
          "for d in [0.1, 0.05, 0.02, 0.01]:",
          "    H = -(d**-3 / 4) * (ZZ - 3 * np.eye(64))",
          "    V = Y + sum(b @ b for b in B) / d - sum(B[i] @ op({3 + i: X}) for i in range(3)) / d**2",
          "    e = np.linalg.eigvalsh(H + V)[0]",
          "    print(f\"{d:<5} {d**-3:>9.0f} {e:.5f} {e - target:+.5f}\")",
        ],
      },
      after: [
        "Three things show up. First, for δ at or below 0.05 the error shrinks in proportion to δ, with error/δ settling near −0.085, as the O(δ) bound predicts; at δ = 0.1 the error happens to pass close to zero on its way to changing sign, so a single small error is not evidence of convergence. Second, all 16 lowest levels of the gadget track the 16 levels of the effective Hamiltonian (8 from Y − 6B₁B₂B₃ and 8 from Y + 6B₁B₂B₃). At δ = 0.01 the ground state has weight 0.99994 in the mediator code space and its effective σˣ equals +1 to machine precision. Third, without the δ⁻¹ΣB_i² term the energy runs away like −0.75/δ, the second-order shift Σw_i²/δ with w_i = 0.5, which is why the correction is part of the construction.",
      ],
    },
    {
      heading: "What the gadget costs: field strengths and extra qubits",
      body: [
        "The table above makes the price concrete. An error near 10⁻³ on a target whose energies are of order 1 needed a mediator penalty of 10⁶ and couplings near 10⁴. In the reduction the target is itself rescaled by a factor c_r of up to polynomial size, and δ is set to a small constant over c_r, so the penalties grow polynomially in n. For a complexity proof that is fine; for a physical device it means couplings that differ in size by several orders of magnitude, as the table shows.",
        "The qubit count also grows. The paper replaces all M three-body pieces at once, with three fresh mediators each, on n + 3M qubits, and Lemma 8 gives M = O(n³). The table below is only an illustration of that cubic growth: it counts every product of three non-identity Pauli operators on three distinct qubits, C(n, 3) × 27, which is the most a 3-local Hamiltonian written in the Pauli basis can contain.",
      ],
      table: {
        caption: "Illustrative mediator count if every 3-qubit Pauli product appeared once and received its own gadget. Computed for this page on 30 December 2026; the paper’s own Lemma 8 form may use a different number of pieces.",
        headers: ["System qubits n", "Three-body Pauli products C(n, 3) × 27", "Mediators 3M", "Total qubits n + 3M"],
        rows: [
          ["10", "3,240", "9,720", "9,730"],
          ["20", "30,780", "92,340", "92,360"],
          ["50", "529,200", "1,587,600", "1,587,650"],
          ["100", "4,365,900", "13,097,700", "13,097,800"],
        ],
      },
      after: [
        "Later work attacked both costs. Bravyi, DiVincenzo, Loss and Terhal (2008) gave a two-body simulator whose interaction strengths depend on the error tolerance and on k but not on n, with ground energy error at most linear in n. Cao, Babbush, Biamonte and Kais (2015) improved how the required control parameters scale with the spectral error for subdivision, 3-to-2-body and k-body gadgets, and checked their bounds numerically. A different route is to build the interaction in hardware: Menke and co-authors reported in 2022 a coupler giving three superconducting flux qubits a tunable three-body term reaching −6.5 MHz, measured with Ramsey-type pulse sequences, without perturbative mediators.",
      ],
    },
    {
      heading: "Two-local adiabatic computation, and claims the paper does not make",
      body: [
        "Section 7 uses the gadget along a path. Aharonov and co-authors had shown that a circuit can be simulated adiabatically by a time-dependent 3-local Hamiltonian. Kempe, Kitaev and Regev apply the three-qubit gadget at every point of that path to get a 2-local Hamiltonian H⁽²⁾(s) on qubits whose norm, derivatives and spectral gap stay polynomially bounded, which gives Theorem 5. The paper is careful to separate this from the six-state-particle result of Aharonov and co-authors on a 2D grid. The 2D qubit version came from Oliveira and Terhal.",
        "The result is often stretched. The list below sets common readings against what the paper says.",
      ],
      bullets: [
        "Claimed: nature’s ground states are intractable. Paper: some 2-local Hamiltonians, built from verifier circuits, are QMA-hard to decide at inverse-polynomial relative precision; nothing about typical or physical instances.",
        "Claimed: quantum computers cannot help with ground states. Paper: no efficient algorithm is expected for every instance, quantum or classical; specific families can still be easy, and the class of instances matters.",
        "Claimed: 2-local hardness needs a lattice. Paper: no geometry is imposed; any two qubits may interact. Lattices came in 2005.",
        "Claimed: gadgets are how annealers get many-body terms. Paper: the gadget is a proof device with a penalty Δ = δ⁻³; the paper proposes no hardware implementation.",
        "Claimed: the 1-local case is also hard. Paper: 1-local is in P, as its introduction states.",
      ],
    },
    {
      heading: "Questions the paper left open and where they went",
      body: [
        "The conclusion lists three questions. The first is whether perturbation theory, used here to reduce one QMA-complete problem to another, can settle other problems. It did: Oliveira and Terhal’s lattice gadgets, Jordan and Farhi’s order-k gadgets, the bounded-strength construction of Bravyi, DiVincenzo, Loss and Terhal all build on perturbative arguments. Cubitt and Montanaro give a full picture for 2-local qubit interaction sets: depending on the set, the problem is in P, NP-complete, StoqMA-complete (as hard as the transverse-field Ising model, following Bravyi and Hastings), or QMA-complete, with the Heisenberg and XY interactions in the last group even without one-qubit terms.",
        "The second question is whether QMA equals QCMA, the class where the proof is a classical bit string but the verifier is quantum. The third asks whether a 3-local or 2-local construction can make the hard instances have low-energy states in which each local term is close to its own minimum, a property the authors attribute to Kitaev’s 5-local construction and a 4-local variant. None of the sources opened for this page reports either question settled.",
        "Survey treatments now present the result as a foundation. Gharibian, Huang, Landau and Shin’s Quantum Hamiltonian Complexity describes the field as the study of quantum constraint satisfaction problems and highlights the quantum Cook–Levin theorem among its main advances; on this site, the Quantum Max-Cut algorithm page shows what approximation questions look like once exact solution is known to be QMA-hard.",
      ],
    },
  ],
  refs: [
    {
      title: "The Complexity of the Local Hamiltonian Problem",
      url: "https://arxiv.org/abs/quant-ph/0406180",
      publisher: "arXiv (J. Kempe, A. Kitaev, O. Regev)",
      note: "Opened 30 December 2026. Abstract page: confirmed title, the three authors, submission on 24 June 2004 and revision v2 on 2 October 2005, and the abstract’s claims (QMA-complete for k ≥ 3, 1-local in P, 2-local settled with two proofs, 2-local adiabatic computation on qubits equivalent to circuits).",
    },
    {
      title: "The Complexity of the Local Hamiltonian Problem (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0406180",
      publisher: "arXiv PDF",
      note: "Opened 30 December 2026. Full text read: affiliations, Definitions 1 and 3, Lemma 1 with its J conditions, Section 4 bounds (ε and 3/4 − ε), the Section 5 terms and weights and Lemma 3 (ε and 1/2 − ε), Theorem 3, the Section 6.2 gadget (H, V, Δ = δ⁻³, effective Hamiltonian), Lemma 8 and n + 3M qubits, Theorem 5 and the three open questions.",
    },
    {
      title: "The Complexity of the Local Hamiltonian Problem (CaltechAUTHORS record)",
      url: "https://authors.library.caltech.edu/3919",
      publisher: "Caltech Library",
      note: "Opened 30 December 2026. Checked SIAM Journal on Computing 35(5), 1070–1097, DOI 10.1137/S0097539704445226, received 20 July 2004, accepted 23 June 2005, published 3 March 2006, and the preliminary version at FSTTCS 2004.",
    },
    {
      title: "3-Local Hamiltonian is QMA-complete",
      url: "https://arxiv.org/abs/quant-ph/0302079",
      publisher: "arXiv (J. Kempe, O. Regev)",
      note: "Opened 30 December 2026. Checked the authors, submission on 10 February 2003 and the abstract’s statement that Kitaev had shown 5-local Hamiltonian QMA-complete and that 3-local is already QMA-complete.",
    },
    {
      title: "The complexity of quantum spin systems on a two-dimensional square lattice",
      url: "https://arxiv.org/abs/quant-ph/0504050",
      publisher: "arXiv (R. Oliveira, B. M. Terhal)",
      note: "Opened 30 December 2026. Checked submission on 7 April 2005, QMA-completeness for two-qubit interactions on a 2D square lattice via perturbation gadgets with mediator qubits, the lattice adiabatic equivalence and the stabilizer code side result.",
    },
    {
      title: "The power of quantum systems on a line",
      url: "https://arxiv.org/abs/0705.4077",
      publisher: "arXiv (D. Aharonov, D. Gottesman, S. Irani, J. Kempe), DOI 10.1007/s00220-008-0710-3",
      note: "Opened 30 December 2026. Checked submission on 28 May 2007 and the abstract’s 9 states per particle for universal adiabatic computation and 12 states per particle for QMA-completeness in 1D.",
    },
    {
      title: "Perturbative Gadgets at Arbitrary Orders",
      url: "https://arxiv.org/abs/0802.1874",
      publisher: "arXiv (S. P. Jordan, E. Farhi), DOI 10.1103/PhysRevA.77.062329",
      note: "Opened 30 December 2026. Checked submission on 13 February 2008, the abstract’s description of the Kempe–Kitaev–Regev third-order gadget as widely used, and its generalisation to k-body effective terms at order k.",
    },
    {
      title: "Simulation of Many-Body Hamiltonians using Perturbation Theory with Bounded-Strength Interactions",
      url: "https://arxiv.org/abs/0803.2686",
      publisher: "arXiv (S. Bravyi, D. P. DiVincenzo, D. Loss, B. M. Terhal), DOI 10.1103/PhysRevLett.101.070503",
      note: "Opened 30 December 2026. Checked submission on 18 March 2008, the two-body simulator with strengths independent of n, the error at most linear in n and the use of the Schrieffer–Wolff transformation.",
    },
    {
      title: "Hamiltonian gadgets with reduced resource requirements",
      url: "https://arxiv.org/abs/1311.2555",
      publisher: "arXiv (Y. Cao, R. Babbush, J. Biamonte, S. Kais), DOI 10.1103/PhysRevA.91.012315",
      note: "Opened 30 December 2026. Checked the 2013 submission and 2015 revision, the reduced scaling of resources with spectral error for subdivision, 3-to-2-body and k-body gadgets, and the numerical tests of the bounds.",
    },
    {
      title: "Complexity classification of local Hamiltonian problems",
      url: "https://arxiv.org/abs/1311.3161",
      publisher: "arXiv (T. Cubitt, A. Montanaro)",
      note: "Opened 30 December 2026. Checked submission on 13 November 2013 and revision on 27 March 2016, the four classes for 2-local qubit interaction sets (P, NP-complete, StoqMA-complete via Bravyi and Hastings, QMA-complete), and first QMA-completeness proofs for Heisenberg and XY interactions.",
    },
    {
      title: "Quantum Hamiltonian Complexity",
      url: "https://arxiv.org/abs/1401.3916",
      publisher: "arXiv (S. Gharibian, Y. Huang, Z. Landau, S. W. Shin), DOI 10.1561/0400000066",
      note: "Opened 30 December 2026. Checked the January 2014 submission and April 2016 revision and the abstract’s framing of the field as quantum constraint satisfaction, with the quantum Cook–Levin theorem and area laws as highlights.",
    },
    {
      title: "Demonstration of tunable three-body interactions between superconducting qubits",
      url: "https://arxiv.org/pdf/2205.04542",
      publisher: "arXiv PDF (T. Menke and co-authors), DOI 10.1103/PhysRevLett.129.220501",
      note: "Opened 30 December 2026. Full text read: three flux qubits with one coupler, Ramsey-type pulse sequences to estimate the Hamiltonian, a three-body coefficient tunable to a maximum of −6.5 MHz and switchable off; the introduction does not cite perturbative gadgets.",
    },
  ],
};
