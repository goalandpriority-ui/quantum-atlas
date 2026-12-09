import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const qma: DictionaryTerm = {
  slug: "qma",
  term: "QMA (Quantum Merlin-Arthur)",
  shortDefinition: "The quantum analogue of NP: problems where a 'yes' answer can be confirmed by a polynomial-time quantum verifier that receives a quantum state as proof, accepting with probability at least 2/3 on yes-instances and at most 1/3 for any proof on no-instances. Its standard complete problem is the local Hamiltonian problem: deciding whether a physical system's lowest energy is below or above given thresholds.",
  category: "Complexity & Theory",
  definition: "In NP, an all-powerful prover hands a short classical certificate to a fast, deterministic checker. QMA (Quantum Merlin-Arthur) changes three things: the prover Merlin sends a quantum state of polynomially many qubits, the verifier Arthur runs a polynomial-size quantum circuit on it, and Arthur may make mistakes with bounded probability. Watrous notes that the name follows the classical class MA, not NP, because the verifier is probabilistic. NP sits inside QMA, since a classical certificate is a special quantum state. The central QMA-complete problem is the k-local Hamiltonian problem: given a sum of interaction terms that each act on k qubits, is the ground-state energy below a or above b? It is a quantum version of MAX-k-SAT, and its completeness proof is a quantum analogue of the Cook–Levin theorem. Kempe, Kitaev and Regev showed in 2004 that the problem is already QMA-complete for two-body interactions. This is the main reason physicists care about QMA: it says that finding ground-state energies of realistic quantum systems is, in the worst case, hard even for quantum computers.",
  technicalDefinition: "Watrous (arXiv:0804.3401) defines A ∈ QMA_p(a, b) iff there is a polynomial-time generated circuit family {Q_n} on n + p(n) input qubits with one output qubit such that (completeness) for x ∈ A_yes there is a p(|x|)-qubit state ρ with Pr[Q accepts (x, ρ)] ≥ a(|x|), and (soundness) for x ∈ A_no every ρ gives Pr[Q accepts (x, ρ)] ≤ b(|x|). QMA = ∪_p QMA_p(2/3, 1/3). The k-local Hamiltonian problem, with H = Σ_j H_j, ‖H_j‖ ≤ 1, asks whether min ⟨ψ|H|ψ⟩ ≤ −1 or ≥ 1 (after scaling), and is QMA-complete under Karp reductions for k = 2 (Kempe, Kitaev, Regev, arXiv:quant-ph/0406180). Marriott and Watrous (arXiv:cs/0506068) reduce errors exponentially without lengthening the proof and give a simple proof that QMA ⊆ PP.",
  analogy: "A referee checking a claimed record. In NP the claimant hands over a printed log the referee can read line by line. In QMA the claimant hands over a sealed physical sample, such as a crystal said to have a particular property; the referee can test it once with a quick experiment, but the test is a little noisy and the sample may change when tested. A good test accepts a genuine sample usually and rejects every fake usually.",
  useCases: [
    "Classifying the worst-case difficulty of finding ground-state energies of many-body Hamiltonians",
    "Explaining why quantum computers are not expected to solve all of quantum chemistry or condensed-matter physics efficiently",
    "Studying the power of quantum proofs and verification, and related classes such as QCMA and QMA(2)",
    "Connecting adiabatic quantum computation with standard circuits (Kempe, Kitaev and Regev's equivalence result)",
  ],
  relatedTerms: [
    { slug: "np-complete", term: "NP-Complete" },
    { slug: "bqp", term: "BQP" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "ground-state", term: "Ground State" },
    { slug: "adiabatic-theorem", term: "Adiabatic Theorem" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "postbqp", term: "PostBQP" },
  ],
  misconceptions: [
    "QMA is not 'what quantum computers can solve'. That is BQP. QMA is what a quantum computer can verify with help from an untrusted quantum proof.",
    "QMA-completeness of the local Hamiltonian problem does not make every chemistry calculation intractable. It is a worst-case statement over all Hamiltonians in the class; specific molecules may be easy.",
    "Repeating a QMA verification is not as simple as repeating a BPP algorithm, because measuring the proof can destroy it. Weak error reduction needs many copies of the proof; Marriott–Watrous strong error reduction avoids that.",
    "The one-local Hamiltonian problem is not hard. Kempe, Kitaev and Regev note it is in P; hardness starts at two-body terms.",
  ],
  comparison: [
    "QMA vs NP: NP has a classical certificate and a deterministic checker; QMA has a quantum proof and a bounded-error quantum checker. NP ⊆ QMA trivially.",
    "QMA vs MA: MA has a classical proof and a probabilistic classical verifier; Watrous notes MA, not NP, is the true classical analogue.",
    "QMA vs QCMA: QCMA requires the proof to be classical while the verifier stays quantum; Aharonov and Naveh define it, show MA ⊆ QCMA ⊆ QMA, and list QCMA = QMA as an open question.",
    "Local Hamiltonian vs MAX-k-SAT: the classical problem minimises violated clauses over bit strings; the quantum one minimises energy over all quantum states, including entangled ones.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Definition", value: "Quantum proof of polynomially many qubits, quantum verifier, accept ≥ 2/3 on yes, ≤ 1/3 for every proof on no" },
    { label: "Complete problem", value: "k-local Hamiltonian, QMA-complete for k = 2 (Kempe, Kitaev, Regev, 2004)" },
    { label: "Not hard", value: "1-local Hamiltonian is in P" },
    { label: "Error reduction", value: "Exponential, without lengthening the proof (Marriott & Watrous)" },
    { label: "Upper bound", value: "QMA ⊆ PP" },
  ],
  article: [
    {
      h: "From certificates to quantum proofs",
      p: [
        "Watrous builds the definition of QMA from the verifier definition of NP. The verifier treats each possible string as a potential proof; completeness means true statements have proofs the verifier accepts, and soundness means false statements have none. For QMA the possible proofs are extended to quantum states and the verifier to a quantum circuit, and because quantum computations are probabilistic both conditions are allowed a bounded error. Formally the threshold is 2/3 for completeness and 1/3 for soundness, and soundness must hold against every possible proof state, including entangled ones crafted by a cheating Merlin.",
        "Thousands of combinatorial problems are in QMA simply because NP ⊆ QMA. The interesting ones are those in QMA but not known to be in NP. Watrous lists the local Hamiltonian problem and its variants, a density-matrix consistency problem, a quantum clique problem studied by Beigi and Shor, several problems about quantum circuits, and group non-membership, which is in QMA for every group oracle.",
      ],
      formula: [
        "Completeness: x ∈ A_yes ⇒ ∃ρ: Pr[Q accepts (x, ρ)] ≥ 2/3",
        "Soundness: x ∈ A_no ⇒ ∀ρ: Pr[Q accepts (x, ρ)] ≤ 1/3",
      ],
    },
    {
      h: "The local Hamiltonian problem",
      p: [
        "A k-local term is a Hermitian matrix acting nontrivially on at most k qubits, like a gate described by a Hermitian rather than a unitary matrix. The input is a list of such terms H_1, …, H_m, each of norm at most 1. In Watrous's scaled form, the instance is a yes-instance if some n-qubit state has energy ⟨ψ|H_1 + … + H_m|ψ⟩ ≤ −1 and a no-instance if every state has energy ≥ 1. The verifier's job is easy to picture: given a claimed low-energy state, estimate its energy.",
        "Watrous credits the first completeness proof to Kitaev, and to Kitaev, Shen and Vyalyi's textbook; Kempe, Kitaev and Regev note that completeness was known for every k ≥ 3. Kempe, Kitaev and Regev settled the two-local case, giving two proofs, one by elementary linear algebra and one by a perturbation-theory technique for sums of Hamiltonians, and used it to show that adiabatic computation with two-local interactions on qubits is equivalent to standard quantum computation. Watrous adds that the two-local problem stays QMA-complete with nearest-neighbour interactions on a two-dimensional array, and that a one-dimensional version is QMA-complete for 12-dimensional particles.",
      ],
      formula: ["H = Σ_j H_j,   ‖H_j‖ ≤ 1,   each H_j acts on ≤ k qubits", "Yes: ∃|ψ⟩ ⟨ψ|H|ψ⟩ ≤ −1      No: ∀|ψ⟩ ⟨ψ|H|ψ⟩ ≥ 1"],
    },
    {
      h: "Error reduction when the proof is fragile",
      p: [
        "For BPP or BQP one lowers the error by repeating and taking a majority. For QMA each run of the verifier may destroy the quantum proof, so the obvious fix is to ask Merlin for many copies, one per run. Watrous calls this weak error reduction: the proof length grows with the number of repetitions, and a cheating Merlin could send an entangled state across the copies, although one can show a product state is always among the best strategies. Marriott and Watrous found strong error reduction, which reduces the error exponentially with the original proof length, by running the verifier forwards and backwards on the same state. Consequences include that logarithmic-length quantum proofs add nothing beyond BQP, and a short proof that QMA ⊆ PP.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "An entangled witness beats every product state",
      setup: "Take the 2-local Hamiltonian H = Z⊗Z + X⊗X on two qubits. Find the ground energy, and compare with the best energy any product state can reach.",
      steps: [
        "On Bell states: |Φ⁺⟩ gives ZZ = +1, XX = +1, energy 2; |Φ⁻⟩ gives +1, −1, energy 0; |Ψ⁺⟩ gives −1, +1, energy 0; |Ψ⁻⟩ gives −1, −1, energy −2.",
        "Numerical diagonalisation confirms eigenvalues −2, 0, 0, 2, with ground state the singlet (|01⟩ − |10⟩)/√2.",
        "For a product state, ⟨ZZ⟩ + ⟨XX⟩ = z₁z₂ + x₁x₂, the dot product of two vectors of length at most 1, so it is at least −1. A grid search over Bloch angles confirms the minimum −1.",
      ],
      result: "Only an entangled proof reaches energy −2. A verifier for local-Hamiltonian problems must therefore accept quantum states, not just bit strings. QuantumAtlas calculation; the Hamiltonian is an illustrative toy.",
    },
    {
      title: "Cost of weak error reduction",
      setup: "A QMA verifier uses a 100-qubit proof and has completeness 2/3, soundness 1/3. With weak error reduction, how many proof qubits are needed to get error below 10⁻⁶ by majority vote over k independent copies (treating runs as independent)?",
      steps: [
        "Majority-vote error with success 2/3 per run: k = 11 gives 0.122; k = 51 gives 0.0069; k = 193 gives 9.0 × 10⁻⁷.",
        "So k = 193 copies, or 193 × 100 = 19,300 proof qubits.",
        "Strong error reduction keeps the proof at 100 qubits and pays instead in circuit size.",
      ],
      result: "A 193-fold longer proof for weak reduction, against no growth for strong reduction. QuantumAtlas calculation with illustrative parameters.",
    },
    {
      title: "Why the 1-local case is easy",
      setup: "Take a 1-local Hamiltonian on three qubits, H = Σ_i (h_i Z_i + g_i X_i) with (h, g) = (0.5, 0.6), (−0.8, 0.2), (0.3, −0.4). Find the ground energy.",
      steps: [
        "With no interactions each qubit can be minimised separately: the lowest eigenvalue of hZ + gX is −√(h² + g²).",
        "Per-qubit minima: −0.781, −0.825, −0.500.",
        "Sum: −2.106. Diagonalising the full 8 × 8 matrix gives the same −2.1056.",
        "The work grows linearly with the number of qubits, which is why Kempe, Kitaev and Regev note 1-local Hamiltonian is in P.",
      ],
      result: "Without interaction terms there is no entanglement to exploit and the ground state is a product state; hardness needs at least two-body terms. QuantumAtlas calculation with illustrative coefficients.",
    },
  ],
  practice: [
    { q: "Why is QMA named after MA rather than NP?", a: "Its verifier is probabilistic (bounded error), like MA's, whereas NP's checker is deterministic." },
    { q: "What does soundness require in QMA?", a: "For every no-instance, every proof state, including entangled ones, is accepted with probability at most 1/3." },
    { q: "What is the smallest k for which the k-local Hamiltonian problem is QMA-complete?", a: "k = 2 (Kempe, Kitaev, Regev); the 1-local problem is in P." },
    { q: "What is the ground energy of Z⊗Z + X⊗X, and which state reaches it?", a: "−2, reached by the singlet (|01⟩ − |10⟩)/√2." },
    { q: "Name one consequence of Marriott–Watrous strong error reduction.", a: "QMA with logarithmic-length proofs equals BQP; also a simple proof that QMA ⊆ PP." },
  ],
  tryIt: [
    { label: "Ising and QUBO Lab", href: "/ising-qubo-lab" },
    { label: "Quantum Chemistry Lab", href: "/quantum-chemistry-lab" },
  ],
  sources: [
    { label: "J. Watrous, “Quantum Computational Complexity”, arXiv:0804.3401", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the QMA definition and its MA naming, the list of QMA problems, the local Hamiltonian problem statement, the 2D and 1D results, and weak vs strong error reduction.", href: "https://arxiv.org/abs/0804.3401" },
    { label: "J. Kempe, A. Kitaev, O. Regev, “The Complexity of the Local Hamiltonian Problem”, arXiv:quant-ph/0406180", note: "arXiv abstract page and PDF opened 9 December 2026. Source of QMA-completeness for k = 2, the k ≥ 3 and 1-local facts, the two proofs, and the adiabatic equivalence.", href: "https://arxiv.org/abs/quant-ph/0406180" },
    { label: "C. Marriott, J. Watrous, “Quantum Arthur-Merlin Games”, arXiv:cs/0506068", note: "arXiv abstract page and PDF opened 9 December 2026. Source of strong error reduction, logarithmic-length proofs and QMA ⊆ PP.", href: "https://arxiv.org/abs/cs/0506068" },
    { label: "D. Aharonov, T. Naveh, “Quantum NP - A Survey”, arXiv:quant-ph/0210077", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the QCMA definition, MA ⊆ QCMA ⊆ QMA and the open question QCMA = QMA.", href: "https://arxiv.org/abs/quant-ph/0210077" },
    { label: "QuantumAtlas calculation", note: "Eigenvalues of Z⊗Z + X⊗X, product-state minimum by grid search, and majority-vote errors computed with NumPy on 9 December 2026; the Hamiltonian and proof sizes are illustrative." },
  ],
};
