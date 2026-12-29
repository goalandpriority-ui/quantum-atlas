import type { ResearchLong } from "../researchTypes";

export const lowChuangQubitization2019Long: ResearchLong = {
  background: [
    "Hamiltonian simulation means building a circuit that applies e^(−iHt) to whatever state it is given, within an error ε. By 2016 there were three families of methods. Product formulas need no extra qubits, but their step count grows as a power of 1/ε. The truncated Taylor series method of Berry, Childs, Cleve, Kothari and Somma (2015) brought the precision cost down to a logarithm, but for a Hamiltonian H = Σ α_j U_j its query count multiplies the two parameters: about αt · log(αt/ε)/log log(αt/ε), where α = Σ |α_j|. Low and Chuang’s own quantum signal processing paper, posted in June 2016 and published in Physical Review Letters in 2017, reached an additive count, O(td‖H‖_max + log(1/ε)/log log(1/ε)), but only for d-sparse Hamiltonians given by entry oracles.",
    "The sparse result leaned on a quantum walk built from the matrix entries, the construction the qubitization paper credits to Childs, which has a special structure: for each eigenvalue of H it leaves a two-dimensional subspace invariant and acts there as a rotation. Quantum signal processing is a recipe for turning a sequence of such rotations, interleaved with chosen phase shifts, into almost any polynomial of the rotation angle. With a walk in hand, the polynomial can approximate e^(−iEt) for every eigenvalue E at once, and the number of walk steps equals the polynomial degree, which is t plus a small precision margin.",
    "The open question was whether the additive cost held for other input models, above all the linear-combination-of-unitaries form used for chemistry, where H is a weighted sum of Pauli strings. In that setting one has a PREPARE circuit that loads the weights and a SELECT circuit that applies the j-th term when an index register reads j. Their product gives what is now called a block encoding: H/α sits in the top-left block of a bigger unitary. Nothing guaranteed that repeated use of such a block encoding stayed inside a two-dimensional subspace, and the paper points out that in general it does not: higher powers leak into parts of the unitary that nobody specified.",
    "A lower bound already constrained what was possible. Earlier work cited by the paper, based on a Hamiltonian whose simulation would solve the PARITY problem, shows that no method can beat order t + log(1/ε)/log log(1/ε) queries for sparse Hamiltonians. The task was to reach that bound for a Hamiltonian given only as a block of an arbitrary unitary, with few extra qubits.",
  ],
  whatTheyDid: [
    "The authors set up an abstract model they call a quantum signal processor. An oracle G prepares a state |G⟩ = G|0⟩ on an ancilla register, a second oracle U acts on ancilla and system, and the Hamiltonian is defined as the block ⟨G|U|G⟩ (Eq. 2). For each eigenvector |λ⟩ of that block, U sends |G⟩|λ⟩ to λ times itself plus a component of size √(1 − λ²) along some orthogonal state (Eq. 3).",
    "They then look for an iterate of the form W = (2|G⟩⟨G| − I) · S · U (Eq. 6), where S is any unitary that acts on the ancilla only. Theorem 2 gives the exact condition for W to rotate inside one invariant SU(2) plane per eigenvalue with the same block: ⟨G|SU|G⟩ must still equal H, and ⟨G|SUSU|G⟩ must equal the identity. In words, S·U has to be a reflection when seen from the |G⟩ block. Appendix C notes that when the terms of a linear combination are Pauli strings, both conditions already hold with no S at all, so SELECT is qubitized as it stands; this is the case most later chemistry papers rely on.",
    "Theorem 3 handles every other case. Given any U with block H, add one qubit, apply U when it reads 0 and U† when it reads 1, start that qubit in |+⟩, and let S be a bit flip on it (Eq. 8). The new oracle satisfies both conditions of Theorem 2, and its block is the Hermitian part (H + H†)/2. The cost is one extra qubit and one query each to controlled U and controlled U†. This embedding in invariant SU(2) subspaces is what the paper calls qubitization.",
    "With a qubitized W in hand, Lemma 4 shows how to sandwich W between phase rotations about |G⟩ to get a phased iterate, and Theorems 5 and 6 import the authors’ earlier results on which polynomials such phased sequences can reach. For time evolution they choose the target function h(θ) = t sin θ (Eq. 18), expand e^(it sin θ) with the Jacobi–Anger identity into Bessel functions, and cut the series where the tail Σ 2|J_k(t)| falls below the error budget (Eq. 19). The number of iterates N follows from that cutoff, and a further qubit is used to project out the unwanted part of the signal-processing output.",
    "The paper then applies the framework to three input models. Corollary 7 covers sparse matrices given by entry and column oracles. Corollary 8 covers H = Σ α_j U_j through PREPARE and SELECT, with the time effectively rescaled by α. Corollary 9 treats a density matrix ρ as the Hamiltonian, when a circuit prepares a purification of ρ, by using a swap between the system and part of the ancilla as U. Appendices B and C list signal-processing phases and sketch gate counts for a small hydrogen Hamiltonian.",
  ],
  results: [
    "Theorem 1 states the main result. For a unitary U on q qubits and a preparation oracle with block C, the evolution e^(−iHt) with H = (C + C†)/2 can be applied with error ε in trace distance and failure probability O(ε), using q + 2 qubits in total, Θ(N) queries to controlled G, controlled U and their inverses, and O(N) further one- and two-qubit gates, where N = t + log(1/ε)/log log(1/ε). The two extra qubits are the one from Theorem 3 and the one used by signal processing; when U already satisfies Theorem 2, the first is not needed.",
    "Table 1 of the paper sets the result against earlier methods. For a linear combination of d unitaries, the truncated Taylor series method needs O(log d · log(αt/ε)/log log(αt/ε)) ancilla qubits and about αt · log(αt/ε)/log log(αt/ε) queries; Corollary 8 needs ⌈log₂ d⌉ + 2 ancillas and αt + log(1/ε)/log log(1/ε) queries. For the density-matrix model, the earlier sample-based method that the paper labels LMR needed of order t²/ε queries, against t + log(1/ε)/log log(1/ε) queries to the preparation circuit in Corollary 9, which the authors describe as a quadratic improvement in time and an exponential one in error.",
    "The authors claim more than asymptotic optimality. The abstract and Section 5 say the query count is optimal for all values of t and ε, because the sparse case matches the PARITY-based lower bound at every parameter value and the general case contains the sparse case. They contrast this with the truncated Taylor series method, which they say is known to be optimal only when t is of order log(1/ε)/log log(1/ε).",
    "The paper’s numbers are mostly formulas, not measurements. Its Appendix C estimate for the hydrogen Hamiltonian assumes each oracle costs about d gates, one iterate about 3d, and about two iterates per unit of rescaled time, giving N_QSP ≈ 6dαt gates at a target of 1.6 × 10⁻³ Hartree; the authors call this estimate quite optimistic and say that even a twentyfold overhead would keep it competitive with a best-case first-order Trotter count.",
  ],
  limitations: [
    "Every cost in the paper counts queries to oracles, not gates on hardware. The total gate count is the number of queries times the cost of one PREPARE and one SELECT, and for chemistry those circuits dominate. The paper’s linear-combination costs, O(d) gates for G and O(dC) for U with C the cost of one term, are asymptotic.",
    "The time that enters the count is the rescaled time αt, and α = Σ |α_j| can be much larger than the true spread of the spectrum. Qubitization does not reduce α; it only makes the cost linear in it. For molecules, most of the later progress came from rewriting the Hamiltonian so that α is smaller and SELECT is cheaper, which the paper does not address.",
    "The optimality claim is about query complexity in this oracle model and rests on the reduction to the sparse case and on the earlier PARITY lower bound. It does not rule out cheaper circuits for a Hamiltonian whose structure the oracle model hides, and it leaves out the classical cost of finding the phases, which the paper calls efficient but does not price.",
    "The algorithm succeeds with probability 1 − O(ε) because it projects one qubit, and it needs controlled versions of both oracles. The ancilla count of ⌈log₂ d⌉ + 2 excludes any work qubits that PREPARE and SELECT need internally, which in fault-tolerant compilations can be the larger number. The paper’s own treatment of molecular energies, in Appendix C, goes through time evolution; using phase estimation within the qubitization framework came later.",
  ],
  legacy: [
    "The first large change was to stop doing time evolution at all. Babbush, Gidney, Berry, Wiebe, McClean, Paler, Fowler and Neven (Physical Review X, 2018) used their circuits as oracles in the qubitization framework and ran phase estimation within it; the walk’s eigenphases ±arccos(E/α) give the energy without any polynomial approximation. They reported O(λ/ε) queries and SELECT and PREPARE circuits with T counts that grow linearly in the number of orbitals. Berry, Kieferová, Scherer, Sanders, Low, Wiebe, Gidney and Babbush (npj Quantum Information, 2018) described this as eigenstate preparation with exactly zero simulation error, and Poulin, Kitaev, Steiger, Hastings and Troyer (Physical Review Letters, 2018) noted that any exactly implementable function of H serves phase estimation.",
    "The second change was conceptual. Gilyén, Su, Low and Wiebe’s quantum singular value transformation (posted in June 2018) generalised the qubitized picture from eigenvalues of a Hermitian block to singular values of any block, which turned the paper’s idea into a single toolkit for search, linear systems, phase estimation and simulation. Martyn, Rossi, Tan and Chuang’s 2021 review in PRX Quantum presents that toolkit as a grand unification of quantum algorithms.",
    "The third change was in resource estimation. The fault-tolerant chemistry estimates that followed all use a qubitized walk and compete on λ and the cost per step. Lee, Berry, Gidney, Huggins, McClean, Wiebe and Babbush (PRX Quantum, 2021) used qubitization with a tensor-hypercontraction representation and reported that FeMoco could be handled with about four million physical qubits in under four days at a 0.1 per cent physical error rate and 1 µs cycle time. These are the authors’ estimates.",
  ],
  keyNumbers: [
    { label: "Queries for time evolution (Theorem 1)", value: "Θ(t + log(1/ε)/log log(1/ε)) to controlled G, controlled U and inverses, for H already normalised" },
    { label: "Qubits (Theorem 1)", value: "q + 2 in total, where q is the size of the oracle U; one extra qubit for Hermitian qubitization, one for signal processing" },
    { label: "Linear combination of d unitaries (Corollary 8)", value: "O(αt + log(1/ε)/log log(1/ε)) queries with ⌈log₂ d⌉ + 2 ancillas, α = Σ |α_j|" },
    { label: "Truncated Taylor series, same input (paper’s Table 1)", value: "αt · log(αt/ε)/log log(αt/ε) queries and O(log d · log(αt/ε)/log log(αt/ε)) ancillas" },
    { label: "Density matrix as Hamiltonian (Corollary 9 vs earlier sample method)", value: "t + log(1/ε)/log log(1/ε) queries, against of order t²/ε for the sample-based method labelled LMR in the paper’s Table 1" },
    { label: "Hydrogen gate estimate (Appendix C)", value: "N_QSP ≈ 6dαt at 1.6 × 10⁻³ Hartree, called quite optimistic by the authors" },
    { label: "Longest phase sequence listed (Table 3)", value: "N = 32 iterates for t = 7.3957 at ε = 10⁻⁴, and for t = 10.1 at ε = 10⁻²" },
    { label: "Worked example on this page", value: "Ring of 4 sites, λ = 1.05: naive walk gives 2 of 4 correct phase pairs; with the Theorem 2 swap all 4 pairs match ±arccos(E/λ) (computed for this page)" },
  ],
  howToRead: [
    "Start with Section 3, which is short and carries the main idea: Eqs. 2 to 8, Theorem 2 and Theorem 3. Read the paragraph after Eq. 3 slowly; it explains why naive powers of U leak out of the plane, which is the whole reason for the iterate. Then jump to Corollary 8 in Section 5, the case most readers care about, and the comparison in Table 1. Section 4 reuses the authors’ earlier signal processing results and can be skimmed.",
    "The notation needs care. The paper writes the Hamiltonian as the block ⟨G|U|G⟩ with a hat on every operator, uses λ for an eigenvalue of that block (later papers use λ for the one-norm α instead), and writes t for time already rescaled so that ‖H‖ ≤ 1. Trace distance is the error measure. The symbol N counts iterates, and q = 1 + N/2 is the truncation order in the Jacobi–Anger step.",
    "Figure 1, in Appendix B, is the one that shows the additive cost: its left panel plots the error of Bessel truncations for N = 2 to 64 iterates, and its right panel plots queries per unit time against the truncated Taylor series method at target errors from 10⁻² to 10⁻¹⁶. Figure 2 compares gate estimates for the hydrogen example across bond lengths and should be read together with the authors’ own caution that their estimate is optimistic. Appendix A is optional.",
  ],
  faq: [
    {
      q: "What does qubitization actually mean?",
      a: "It is the step that turns a block encoding, a unitary whose top-left block is H/α, into a walk operator W that acts on a separate two-dimensional plane for each eigenvalue of H, rotating by arccos(E/α) there. Each plane behaves like one qubit, hence the name. Theorem 2 gives the condition for this to work and Theorem 3 shows that one extra qubit always makes it work.",
    },
    {
      q: "Is this the same paper as Low and Chuang’s quantum signal processing paper?",
      a: "No. The signal processing paper (Physical Review Letters 118, 010501, 2017) proved the additive cost for sparse Hamiltonians, where the walk came for free. This paper, posted in October 2016 and published in Quantum in 2019, shows how to build such a walk from any block encoding, which extends the result to linear combinations of unitaries and density matrices.",
    },
    {
      q: "Why is the cost additive rather than multiplicative?",
      a: "The walk already encodes every eigenvalue exactly as a rotation angle, so the only approximation is a single polynomial that approximates e^(−iEt) on the whole interval at once. A polynomial of degree about t plus a log(1/ε)/log log(1/ε) margin is enough, and each degree costs one walk step. The Taylor series method instead repeats an approximate segment about αt times, and each segment carries its own logarithmic precision cost.",
    },
    {
      q: "How many extra qubits does qubitization need?",
      a: "At most two beyond the oracle U: one for the U and U† trick of Theorem 3, and one for signal processing. For a sum of Pauli strings SELECT is already self-inverse, so the first is not needed. In the linear-combination case the paper counts ⌈log₂ d⌉ + 2 ancillas including the index register, but not any work qubits inside PREPARE and SELECT.",
    },
    {
      q: "Does the paper use qubitization for phase estimation of energies?",
      a: "Not as its main result. The paper is about time evolution and other functions of H. Using phase estimation within the qubitization framework, and reading E = α cos θ from the walk’s phase, became standard through 2018 papers by Babbush and coauthors, Berry and coauthors, and Poulin and coauthors.",
    },
    {
      q: "Has qubitization been run on a quantum computer?",
      a: "Only in small tests. Kikuchi and coauthors at Quantinuum (2023) ran signal-processing time evolution on 3- and 4-spin Ising chains with five and seven trapped-ion qubits and needed error mitigation. Chemistry estimates such as Lee and coauthors’ 2021 FeMoco study assume millions of error-corrected physical qubits.",
    },
  ],
  relatedAlgorithms: ["qubitization", "quantum-signal-processing", "quantum-singular-value-transformation", "linear-combination-of-unitaries"],
  relatedHardware: [],
  relatedTerms: ["qubitization", "block-encoding", "hamiltonian-simulation", "time-evolution-operator", "quantum-phase-estimation"],
  relatedIndustries: ["chemicals", "pharmaceuticals"],
  lessonLinks: [
    { slug: "qubitization-and-hamiltonian-simulation", title: "Qubitization and Hamiltonian Simulation" },
    { slug: "linear-combination-of-unitaries", title: "Linear Combination of Unitaries (LCU)" },
    { slug: "quantum-singular-value-transformation", title: "Quantum Singular Value Transformation (QSVT)" },
    { slug: "resource-estimation", title: "Resource Estimation" },
  ],
  relatedPapers: [
    "low-chuang-optimal-hamiltonian-simulation-2017",
    "berry-truncated-taylor-series-2015",
    "childs-wiebe-linear-combinations-of-unitaries-2012",
    "gilyen-quantum-singular-value-transformation-2019",
    "lee-tensor-hypercontraction-chemistry-2021",
  ],
};
