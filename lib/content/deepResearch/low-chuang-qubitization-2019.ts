import type { DeepProfile } from "../deepTypes";

export const lowChuangQubitization2019Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Theorems 1 to 3 and the three corollaries, in plain words",
      body: [
        "The paper’s input is unusually general. It does not ask for a list of Pauli strings or a sparse matrix. It asks for two circuits: G, which prepares an ancilla state |G⟩, and U, which acts on ancilla and system. The Hamiltonian is whatever operator appears when U is sandwiched between ⟨G| and |G⟩. Every other input model in the paper is a way of building G and U, and every cost is counted in uses of those two circuits.",
        "Read that way, the results form a short chain. Theorem 2 says when the simplest walk built from G and U is already good. Theorem 3 says how to make any U good with one extra qubit. Theorem 1 then adds quantum signal processing on top to get time evolution, and the corollaries plug in three concrete ways of building G and U. The table collects the statements with the paper’s own numbering, read from the full text of version 2 on 29 December 2026.",
      ],
      table: {
        caption: "What the paper states. H is the block ⟨G|U|G⟩, t is time already rescaled so that ‖H‖ ≤ 1 (for Corollary 8 the time is αt), and ε is the error in trace distance. Authors’ statements; all costs are asymptotic.",
        headers: ["Result", "Statement in plain words", "Cost or condition"],
        rows: [
          ["Theorem 2", "The iterate W = (2|G⟩⟨G| − I)·S·U rotates in one invariant SU(2) plane per eigenvalue, with the same block", "If and only if ⟨G|SU|G⟩ = H and ⟨G|SUSU|G⟩ = I (Eq. 7)"],
          ["Theorem 3", "Any U can be replaced by U′ = |0⟩⟨0| ⊗ U + |1⟩⟨1| ⊗ U†, with |G′⟩ = |+⟩|G⟩ and S a bit flip on the new qubit", "One extra qubit; one query each to controlled U and U†; block becomes (H + H†)/2"],
          ["Lemma 4", "Conjugating W by phase rotations about |G⟩ gives a phased iterate W_φ", "Phase rotations about |G⟩ only; proved by direct computation"],
          ["Theorem 1", "e^(−iHt) with error ε and failure probability O(ε)", "Θ(t + log(1/ε)/log log(1/ε)) queries; q + 2 qubits in total; O(N) extra gates"],
          ["Corollary 7", "Sparse matrix given by entry and column oracles", "O(dt‖H‖_max + log(1/ε)/log log(1/ε)) queries"],
          ["Corollary 8", "H = Σ α_j U_j through PREPARE and SELECT", "O(αt + log(1/ε)/log log(1/ε)) queries; ⌈log₂ d⌉ + 2 ancillas"],
          ["Corollary 9", "A density matrix ρ, given a circuit for its purification, used as the Hamiltonian", "O(t + log(1/ε)/log log(1/ε)) queries to G"],
        ],
      },
      after: [
        "Two features of the table are easy to miss. First, Theorem 1 simulates the Hermitian part of whatever block U holds, so a block that is not Hermitian is not an error; the U and U† trick symmetrises it. Second, the qubit count q + 2 is total, not extra: q already includes the index register and any ancillas the oracle U uses. In the linear-combination case the paper’s Table 1 quotes ⌈log₂ d⌉ + 2 ancillas, which counts the index register but not work qubits inside PREPARE and SELECT.",
      ],
    },
    {
      heading: "Why powers of a block encoding leak, and what two reflections fix",
      body: [
        "Suppose |λ⟩ is an eigenvector of the block H with eigenvalue λ. One application of U to |G⟩|λ⟩ gives λ|G⟩|λ⟩ plus a remainder of length √(1 − λ²) in some state orthogonal to the |G⟩ block (Eq. 3). That much is forced. What U does to the remainder is not forced at all: it depends on parts of the matrix that nobody specified when they said “the top-left block is H.” A second application of U can send the remainder anywhere, so ⟨G|U²|G⟩ is generally not a function of H, and the higher moments that signal processing needs are not available. The paper calls this leakage out of the subspace.",
        "The fix borrows the geometry of Grover search, which the paper cites explicitly: a Grover iterate is the product of two reflections, and two reflections always compose to a rotation in the plane they share. Here one reflection is 2|G⟩⟨G| − I, the reflection about the PREPARE state. The other must be S·U, and that is exactly what the second condition of Theorem 2 demands: (SU)² acts as the identity on the |G⟩ block. When both factors are reflections, the plane spanned by |G⟩|λ⟩ and the remainder is mapped to itself, and in that plane W is the 2 × 2 rotation with cos θ = λ and sin θ = √(1 − λ²) (Eq. 4).",
        "The paper describes the result as a Grover-like search run in parallel over every eigenvalue at once. With all eigenvalues equal and a particular phase choice, the construction reduces to oblivious amplitude amplification. The difference is that qubitization never has to amplify anything to success probability one: it keeps every eigenvalue’s rotation and lets signal processing choose a polynomial of all of them.",
      ],
    },
    {
      heading: "A worked example: a four-site ring whose SELECT is not its own inverse",
      body: [
        "Most explanations of qubitization use Pauli strings, where SELECT squares to the identity and Theorem 2 holds with S = I. That hides the part of the paper that is new. This example, chosen for this page, uses terms that are unitary but not self-inverse, so the naive walk fails and the paper’s two repairs can be checked against each other.",
        "Take a ring of four sites, stored in two system qubits as |0⟩, |1⟩, |2⟩, |3⟩. Let C be the cyclic shift C|j⟩ = |j + 1 mod 4⟩, so C† shifts the other way and C² ≠ I. Let Z be the staggered potential that gives +1 on even sites and −1 on odd sites. The Hamiltonian is H = 0.4 C + 0.4 C† + 0.25 Z: hopping in both directions plus an alternating on-site energy. It is Hermitian because the two hopping terms are each other’s adjoints, and λ = 0.4 + 0.4 + 0.25 = 1.05.",
        "Its four eigenvalues are ±√(0.25² + 0.8²) = ±0.8382 and ±0.25, all distinct. The two smaller ones have eigenvectors that can be written by hand. The state (|0⟩ − |2⟩)/√2 sits on even sites only; C moves it to (|1⟩ − |3⟩)/√2 and C† moves it to the negative of that, so the hopping cancels and only the potential +0.25 remains. In the same way (|1⟩ − |3⟩)/√2 has energy −0.25. The two larger eigenvalues belong to states with a period-two pattern, for example the ground state −0.4188|0⟩ + 0.5697|1⟩ − 0.4188|2⟩ + 0.5697|3⟩, on which C and C† act identically.",
        "The encoding follows the paper’s Section 3.1. A two-qubit index register holds labels 0 (term C), 1 (term C†), 2 (term Z) and 3 (unused, identity). PREPARE makes |G⟩ = 0.6172|0⟩ + 0.6172|1⟩ + 0.4880|2⟩, the square roots of 0.4/1.05, 0.4/1.05 and 0.25/1.05. SELECT applies the matching term. NumPy confirms that 1.05 × ⟨G|SELECT|G⟩ equals H exactly, so this is a valid block encoding, but SELECT² is not the identity. The block ⟨G|SELECT²|G⟩ has 0.2381 on its diagonal and 0.7619 linking each site to the site two steps away, an operator-norm distance of 1.52 from I. The second condition of Theorem 2 with S = I fails.",
      ],
      bullets: [
        "Repair by Theorem 2: let S swap index labels 0 and 1, leaving 2 and 3 alone. Then S·SELECT applies C on label 0 but sends the index to 1, and applies C† on label 1 but sends it to 0. Its square is CC† and C†C on the two branches, both the identity, and Z² = I on label 2. Both conditions of Eq. 7 hold, and no extra qubit is used, because the weights on C and C† are equal so |G⟩ is unchanged by the swap.",
        "Repair by Theorem 3: add a flag qubit, apply SELECT when it reads 0 and SELECT† when it reads 1, start it in |+⟩ and let S flip it. This works for any U, with no need to spot a symmetry, at the price of one qubit and a 32 × 32 walk instead of 16 × 16.",
      ],
    },
    {
      heading: "Three walks for the ring, checked eigenphase by eigenphase",
      body: [
        "The three walks were built as full matrices and diagonalised. The prediction from the paper is that every eigenvalue E of H should appear as a pair of eigenphases ±arccos(E/λ), and that the remaining eigenvalues of W should be +1 or −1, belonging to states that the algorithm never visits from |G⟩ ⊗ |ψ⟩.",
      ],
      table: {
        caption: "Eigenphases in (0, π) for three walks on the four-site ring, λ = 1.05, computed for this page by diagonalisation in NumPy 2.5.3 on 29 December 2026. The negative partners are present in every case. A dash means no eigenphase of that walk equals the prediction.",
        headers: ["Eigenvalue E of H", "Predicted arccos(E/λ)", "Naive walk (S = I)", "Theorem 2 walk (swap S)", "Theorem 3 walk (flag qubit)"],
        rows: [
          ["0.8382", "0.6464", "0.6464", "0.6464", "0.6464"],
          ["0.25", "1.3304", "–", "1.3304", "1.3304"],
          ["−0.25", "1.8112", "–", "1.8112", "1.8112"],
          ["−0.8382", "2.4952", "2.4952", "2.4952", "2.4952"],
          ["(no eigenvalue of H)", "–", "0.7045 and 2.4370", "–", "–"],
        ],
      },
      after: [
        "The naive walk gets two of the four pairs right and invents two phases that correspond to no energy: 1.05 cos θ for them gives ±0.800, and H has no such eigenvalue. The two it gets right are the period-two states, where C and C† act identically and SELECT behaves as if it were self-inverse; NumPy gives ⟨G, ψ|SELECT²|G, ψ⟩ = 1 for both. On the state (|0⟩ − |2⟩)/√2 the same quantity is −0.524, far from 1. Both repairs give all four pairs. The Theorem 2 walk has two eigenvalues +1 and six −1 beyond the eight paired phases; the Theorem 3 walk has 24 such trivial eigenvalues on its larger space.",
      ],
      code: {
        caption: "Building the naive and the Theorem 2 walk for the ring and listing eigenphases in (0, π). Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3; output shown below the code.",
        lines: [
          "import numpy as np",
          "C = np.roll(np.eye(4), 1, axis=0)            # ring shift |j> -> |j+1 mod 4>",
          "Z = np.diag([1., -1, 1, -1])                  # staggered potential",
          "a = np.array([0.4, 0.4, 0.25]); lam = a.sum() # lambda = 1.05",
          "H = a[0]*C + a[1]*C.T + a[2]*Z",
          "g = np.append(np.sqrt(a/lam), 0.0)            # PREPARE state, label 3 unused",
          "blocks = [C, C.T, Z, np.eye(4)]",
          "SEL = sum(np.kron(np.diag(np.eye(4)[j]), B) for j, B in enumerate(blocks))",
          "R = np.kron(2*np.outer(g, g) - np.eye(4), np.eye(4))",
          "S = np.kron(np.eye(4)[[1, 0, 2, 3]], np.eye(4))  # swap labels 0 and 1",
          "for name, W in [(\"naive\", R @ SEL), (\"with S\", R @ S @ SEL)]:",
          "    ph = np.angle(np.linalg.eigvals(W))",
          "    keep = ph[(ph > 1e-9) & (ph < np.pi - 1e-9)]",
          "    print(name, np.round(np.sort(keep), 4))",
          "print(\"arccos(E/lam)\", np.round(np.sort(np.arccos(np.linalg.eigvalsh(H)/lam)), 4))",
          "# output:",
          "# naive [0.6464 0.7045 2.437  2.4952]",
          "# with S [0.6464 1.3304 1.8112 2.4952]",
          "# arccos(E/lam) [0.6464 1.3304 1.8112 2.4952]",
        ],
      },
    },
    {
      heading: "Leakage made visible: moments of the walk against Chebyshev polynomials",
      body: [
        "Eigenphases are one test. A sharper one is the property that signal processing relies on: for a qubitized walk, ⟨G, ψ|W^k|G, ψ⟩ must equal T_k(E/λ), the Chebyshev polynomial cos(k · arccos(E/λ)), for every power k. That is what it means for the walk to stay inside its plane. For the naive walk the first moment is right by construction, since W applied once only uses the block. The question is what happens next.",
        "The table traces the state |G⟩ ⊗ (|0⟩ − |2⟩)/√2, with x = E/λ = 0.25/1.05 = 0.2381. The 2 × 2 block of the Theorem 2 walk in the basis of that start state and its orthogonal partner came out as cos θ = 0.2381 on the diagonal and ±0.9712 = ±√(1 − 0.2381²) off it, the rotation of Eq. 4 with θ = 1.3304 radians (76.2°).",
      ],
      table: {
        caption: "Moments ⟨G, ψ|W^k|G, ψ⟩ for ψ = (|0⟩ − |2⟩)/√2, E = 0.25, λ = 1.05, computed for this page in NumPy 2.5.3. The Theorem 3 walk gave the same values as the Theorem 2 walk to four decimals.",
        headers: ["Power k", "T_k(0.2381)", "Theorem 2 walk", "Naive walk"],
        rows: [
          ["1", "0.2381", "0.2381", "0.2381"],
          ["2", "−0.8866", "−0.8866", "0.6372"],
          ["3", "−0.6603", "−0.6603", "0.7910"],
          ["4", "0.5722", "0.5722", "0.1576"],
          ["5", "0.9328", "0.9328", "0.9690"],
          ["6", "−0.1280", "−0.1280", "0.3659"],
        ],
      },
      after: [
        "The naive walk drifts from the second power on. The orbit of the start state under it spans three dimensions, not two, and after one step only 41 per cent of its weight lies in the plane that the repaired walk uses. That is the leakage the paper describes after Eq. 3, seen in numbers. Any polynomial built from the naive walk would be a polynomial in the wrong variable for this eigenvector, and no choice of signal-processing phases could fix it.",
      ],
    },
    {
      heading: "What the paper’s Table 3 says about additive cost",
      body: [
        "Appendix B lists phase sequences for e^(it sin θ), the function that becomes time evolution once θ is the walk angle. Each row gives the number of iterates N, the target error ε and the longest time t that N iterates can reach at that error. Those ten rows are the most concrete numbers in the paper, and they show the additive structure directly: the extra iterates needed beyond the time grow slowly, while the ratio N/t falls towards a constant.",
        "For each row I also computed the tail Σ_(k≥q) 2|J_k(t)| of the Jacobi–Anger series with q = 1 + N/2, the truncation the paper uses in Eq. 19. At every listed t the tail is between 1.00 and 1.32 times ε/8, the error budget that Theorem 6 assigns to the Fourier approximation. The paper does not say exactly how the listed t values were chosen or rounded, so this check shows they sit near that budget; it does not reproduce them.",
      ],
      table: {
        caption: "Rows of Table 3 of arXiv:1610.06546v2 (N, ε and t as printed by the authors), with N/t, N − 2t and the Bessel tail ratio computed for this page in Python 3.13 with SciPy 1.18.1.",
        headers: ["ε", "N iterates", "t (paper)", "N/t", "N − 2t", "Tail ÷ (ε/8)"],
        rows: [
          ["10⁻²", "2", "0.0707", "28.29", "1.86", "1.011"],
          ["10⁻²", "8", "1.20", "6.67", "5.60", "1.084"],
          ["10⁻²", "16", "3.78", "4.23", "8.44", "1.167"],
          ["10⁻²", "32", "10.1", "3.17", "11.80", "1.324"],
          ["10⁻⁴", "2", "0.0070711", "282.84", "1.99", "1.001"],
          ["10⁻⁴", "8", "0.47498", "16.84", "7.05", "1.039"],
          ["10⁻⁴", "16", "2.2164", "7.22", "11.57", "1.105"],
          ["10⁻⁴", "32", "7.3957", "4.33", "17.21", "1.187"],
        ],
      },
      after: [
        "Compare the same sequence length at the two errors. With N = 8, tightening ε a hundredfold lowers the reachable time from 1.20 to 0.475, a loss of 60 per cent. With N = 32 the same change lowers it from 10.1 to 7.40, a loss of 27 per cent. The precision cost is a roughly fixed number of iterates, so it matters less as the sequence gets longer; under a multiplicative cost the loss would stay a fixed fraction. The paper’s Figure 1 makes the same point at errors down to 10⁻¹⁶ and states that the queries per unit time to U approach 4 as t grows, while for the truncated Taylor series method that ratio keeps growing like log(t/ε)/log log(t/ε). The rows for N = 4 were left out of the table for space; they follow the same pattern.",
      ],
    },
    {
      heading: "From time evolution to energies: how later work used the walk",
      body: [
        "The paper’s target is e^(−iHt), but its most-used legacy is a shortcut it did not take. If the walk already has eigenphases ±arccos(E/λ), phase estimation on the walk itself returns E = λ cos θ with no polynomial and no approximation error from simulation. Three papers in 2017 and 2018 made that step, and the chemistry resource estimates since then are built on it.",
      ],
      table: {
        caption: "Selected follow-up work, with what each took from or added to qubitization. Facts as stated on each paper’s arXiv or publisher page, opened 29 December 2026; resource numbers are the authors’ estimates.",
        headers: ["Year", "Authors", "Venue", "What changed"],
        rows: [
          ["2018", "Berry, Kieferová, Scherer, Sanders, Low, Wiebe, Gidney, Babbush", "npj Quantum Information", "Phase-estimation-based eigenstate preparation using qubitization with exactly zero simulation error"],
          ["2018", "Poulin, Kitaev, Steiger, Hastings, Troyer", "Physical Review Letters 121, 010501", "Any exactly implementable function of H suffices for energy measurement; fewer arbitrary rotations for lattice models"],
          ["2018", "Babbush, Gidney, Berry, Wiebe, McClean, Paler, Fowler, Neven", "Physical Review X 8, 041015", "SELECT and PREPARE built as oracles for the qubitization framework, used with phase estimation; O(λ/ε) queries and T count O(N + log(1/ε)) for N orbitals"],
          ["2018", "Childs, Maslov, Nam, Ross, Su", "Benchmark study (arXiv 1711.10980)", "For a 50-spin Heisenberg chain at ε = 10⁻³, signal processing needed 67 qubits and was cheapest among rigorously bounded methods; empirically bounded product formulas were cheaper still"],
          ["2019", "Gilyén, Su, Low, Wiebe", "ACM conference proceedings, DOI 10.1145/3313276.3316366", "Singular value transformation: the plane-by-plane picture extended from eigenvalues of a Hermitian block to singular values of any block"],
          ["2021", "Lee, Berry, Gidney, Huggins, McClean, Wiebe, Babbush", "PRX Quantum 2, 030305", "Qubitization with tensor hypercontraction; FeMoco in under four days on about four million physical qubits at 0.1 per cent error"],
          ["2021", "Martyn, Rossi, Tan, Chuang", "PRX Quantum 2, 040203", "Review presenting singular value transformation as one framework for search, phase estimation and simulation"],
          ["2023", "Kikuchi, Mc Keever, Coopmans, Lubasch, Benedetti", "arXiv 2303.05533", "Signal-processing simulation of 3- and 4-spin Ising chains on Quantinuum H1-1 with 5 and 7 qubits and up to 408 two-qubit gates"],
        ],
      },
      after: [
        "Childs and coauthors’ 2018 benchmark gives a useful scale for the constant factors that the paper’s asymptotic table hides. At 50 spins they report about 1.8 × 10⁸ CNOT and 2.4 × 10⁹ T gates for segmented signal processing with rigorous bounds, against about 3 × 10⁶ CNOT and 1.8 × 10⁸ T gates for product formulas with empirical bounds. Optimal query scaling and the cheapest circuit at a given size are different claims.",
        "The Quantinuum experiment is the closest hardware test found for this page. Its Figure 5 caption describes a circuit that satisfies the qubitization condition, and the paper cites Low and Chuang, but it is a demonstration of signal processing at small size with error mitigation, not of an advantage.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what is still open",
      body: [
        "Because qubitization now appears in nearly every fault-tolerant chemistry estimate, its result is often stated more broadly than the paper does. The corrections below compare common phrasings with what the text actually proves.",
      ],
      bullets: [
        "“Qubitization is optimal Hamiltonian simulation.” The paper proves optimal query complexity in its oracle model, with optimality inherited from the sparse case and an earlier PARITY-based lower bound. Gate counts depend on PREPARE, SELECT and λ, which the paper does not optimise.",
        "“Qubitization needs no extra qubits.” It needs at most two beyond the oracle, and none for the Hermitian step when U already meets Theorem 2, as Pauli-string SELECT does. Fault-tolerant compilations of PREPARE and SELECT can need many work qubits, which the count excludes.",
        "“The walk is a time step.” Its eigenphases are arccos(E/λ), a nonlinear function of energy. Time evolution needs signal processing on top; energies need phase estimation and the conversion E = λ cos θ.",
        "“The paper introduced phase estimation on the walk.” The paper is about functions of H such as e^(−iHt). Phase estimation within the qubitization framework was developed in the 2018 papers in the table above.",
        "“Any block encoding is automatically qubitized.” The ring example shows it is not. The paper’s contribution is the exact condition and the one-qubit repair.",
      ],
      after: [
        "Open questions remain on the practical side. The cost is linear in λ, and the best way to write a given molecule so that λ and the cost of SELECT are both small is still an active research problem. Phase estimation on the walk returns an energy only with probability equal to the overlap of the input with the eigenvector, so preparing good initial states is a separate problem that qubitization does not touch. Whether the paper’s finite-parameter optimality claim, which is about queries, translates into the lowest gate count for real chemistry at realistic precision is a question the benchmark studies answer case by case rather than in general.",
      ],
    },
  ],
  refs: [
    {
      title: "Hamiltonian Simulation by Qubitization (arXiv abstract page, v3)",
      url: "https://arxiv.org/abs/1610.06546v3",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the title, the two authors, first submission on 20 October 2016, the DOI 10.22331/q-2019-07-12-163, and the abstract’s claims: O(t + log(1/ε)) queries, optimality for all t and ε, at most two ancilla qubits, density matrices as Hamiltonians.",
    },
    {
      title: "Hamiltonian Simulation by Qubitization (full text, v2)",
      url: "https://arxiv.org/pdf/1610.06546v2",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text read. Checked Eqs. 2 to 8, Theorems 1 to 3, Lemma 4, Corollaries 7 to 9, Table 1 (comparison with earlier methods and ancilla counts), Table 3 rows (N, ε, t), Eq. 19, the captions of Figures 1 and 2, the Appendix C estimate N_QSP ≈ 6dαt with the authors’ caution, the Grover analogy and the leakage remark.",
    },
    {
      title: "Hamiltonian Simulation by Qubitization (journal page)",
      url: "https://quantum-journal.org/papers/q-2019-07-12-163/",
      publisher: "Quantum",
      note: "Opened 29 December 2026. Checked the citation Quantum 3, 163, publication on 12 July 2019, the DOI, and the authors’ MIT affiliations as printed.",
    },
    {
      title: "Optimal Hamiltonian Simulation by Quantum Signal Processing",
      url: "https://arxiv.org/abs/1606.02685",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked authors Low and Chuang, submission on 8 June 2016, DOI 10.1103/PhysRevLett.118.010501, and the abstract’s O(td‖H‖_max + log(1/ε)/log log(1/ε)) query count for sparse Hamiltonians, described as matching lower bounds.",
    },
    {
      title: "Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity",
      url: "https://arxiv.org/abs/1805.03662",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the eight authors, submission on 9 May 2018, DOI 10.1103/PhysRevX.8.041015, the O(λ/ε) query count, T complexity O(N + log(1/ε)) for N orbitals, and the estimate of about a million superconducting qubits in hours.",
    },
    {
      title: "Improved Techniques for Preparing Eigenstates of Fermionic Hamiltonians",
      url: "https://arxiv.org/abs/1711.10460",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the eight authors including Low, submission on 28 November 2017, DOI 10.1038/s41534-018-0071-5, and the abstract’s statement that qubitization allows phase-estimation-based eigenstate preparation with exactly zero error.",
    },
    {
      title: "Quantum Algorithm for Spectral Measurement with a Lower Gate Count",
      url: "https://authors.library.caltech.edu/87568",
      publisher: "Caltech Authors repository",
      note: "Opened 29 December 2026. Checked the five authors (Poulin, Kitaev, Steiger, Hastings, Troyer), Physical Review Letters 121, 010501 (2018), the DOI, and the abstract’s point that any exactly implementable unitary function of H serves energy measurement.",
    },
    {
      title: "Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics",
      url: "https://arxiv.org/abs/1806.01838",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked authors Gilyén, Su, Low and Wiebe, submission on 5 June 2018, DOI 10.1145/3313276.3316366, and the abstract’s description as a generalisation of Low and Chuang’s optimal simulation results to singular values of a block.",
    },
    {
      title: "Toward the first quantum simulation with quantum speedup",
      url: "https://arxiv.org/pdf/1711.10980",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text read. Checked the authors, the Heisenberg-chain benchmark with t = n and ε = 10⁻³, qubit counts at n = 50 (171, 67 and 50 for Taylor series, signal processing and product formulas), and the gate counts quoted on this page.",
    },
    {
      title: "Even more efficient quantum computations of chemistry through tensor hypercontraction",
      url: "https://arxiv.org/abs/2011.03494v2",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the seven authors, DOI 10.1103/PRXQuantum.2.030305, the abstract’s FeMoco estimate of about four million physical qubits and under four days at 0.1 per cent error and 1 µs cycles, and its use of qubitization.",
    },
    {
      title: "A Grand Unification of Quantum Algorithms",
      url: "https://arxiv.org/abs/2105.02859v4",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked authors Martyn, Rossi, Tan and Chuang, DOI 10.1103/PRXQuantum.2.040203, and the abstract’s presentation of singular value transformation as one framework for search, phase estimation and Hamiltonian simulation. Used as the current review.",
    },
    {
      title: "Realization of quantum signal processing on a noisy quantum computer",
      url: "https://arxiv.org/pdf/2303.05533",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text read. Checked the authors and Quantinuum and RIKEN affiliations, the H1-1 machine, the two experiments on 5 and 7 qubits, polynomial degrees and two-qubit gate counts up to 408, the role of error mitigation, and the Figure 5 caption mentioning the qubitization condition.",
    },
  ],
};
