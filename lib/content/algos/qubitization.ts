import type { Algorithm } from "../algorithmTypes";

export const qubitizationAlgorithm: Algorithm = {
  slug: "qubitization",
  name: "Qubitization",
  year: "2016",
  inventor: "Guang Hao Low and Isaac L. Chuang",
  category: "simulation",
  speedupType: "none-proven",
  difficulty: 4,
  lastUpdated: "December 26, 2026",
  summary:
    "Qubitization turns a block encoding of a Hamiltonian H (a PREPARE circuit that loads the coefficients and a SELECT circuit that applies the terms) into a quantum walk W whose eigenphases are ±arccos(E/λ), one pair for each energy E. Low and Chuang used it to simulate e^(−iHt) with O(λt + log(1/ε)) oracle queries, and the fault-tolerant chemistry estimates on this page since 2018 all run phase estimation directly on W.",
  problem:
    "The input is a Hamiltonian written as H = Σ_j α_j U_j, where each U_j is a unitary that is easy to apply (usually a Pauli string) and λ = Σ_j |α_j| is the one-norm of the coefficients. Two tasks are wanted. The first is time evolution: a circuit within error ε of e^(−iHt). The second is spectroscopy: an estimate of an eigenvalue E of H, usually the ground-state energy, to within a target error ΔE. Qubitization asks for the smallest possible number of calls to the two circuits that describe H, with only a constant number of extra qubits.",
  howItWorks:
    "PREPARE maps |0⟩ on an index register to |G⟩ = Σ_j √(α_j/λ)|j⟩, and SELECT applies U_j to the system when the index reads j (signs are moved into the U_j). Together they satisfy ⟨G|SELECT|G⟩ = H/λ, which is the block encoding. Qubitization multiplies SELECT by the reflection 2|G⟩⟨G| − I about the PREPARE state. The product W leaves a two-dimensional subspace invariant for every eigenvector of H and acts on it as a rotation by θ = arccos(E/λ). Phase estimation on W therefore reads out θ, and E = λ cos θ, with no time step and no truncation of a series. For time evolution, quantum signal processing interleaves W with phase rotations, at a cost of about λt walk steps plus a log(1/ε) term.",
  realWorldImpact:
    "No quantum computer has run qubitized phase estimation on a chemistry problem that classical computers find hard, and no such run is close: the qubitization-based FeMoco estimates collected in Lee and co-authors’ 2021 and Low and co-authors’ 2025 comparison tables need between about 1,100 and 6,400 error-corrected logical qubits and between 3.4 × 10⁸ and 1.2 × 10¹¹ Toffoli gates. The impact so far is on planning: since Babbush and co-authors’ 2018 paper, the leading chemistry estimates use a qubitized walk and compete on λ and the cost per walk step. The published Toffoli count for FeMoco fell from 5.0 × 10¹³ for a 2017 Trotter-based estimate to 3.41 × 10⁸ in a 2025 estimate, as tabulated by Low and co-authors in 2025.",
  overview: [
    "Qubitization is a way of using the two circuits that define a linear combination of unitaries, PREPARE and SELECT, many times over without ever measuring the ancilla. Guang Hao Low and Isaac Chuang introduced it in a paper posted to arXiv on 20 October 2016 and published in the journal Quantum in July 2019. The key fact is geometric: a reflection about the PREPARE state times the SELECT operator (itself a reflection when the U_j are Hermitian, such as signed Pauli strings) is a rotation, and it rotates by a different angle in a separate two-dimensional plane for every eigenvalue of H.",
    "That one fact gives two algorithms. For energies, run phase estimation on the walk W and convert each measured phase θ to E = λ cos θ. For dynamics, add quantum signal processing, which turns θ into a polynomial close to e^(−iλt cos θ) = e^(−iEt). Low and Chuang prove that the second costs O(t + log(1/ε)) queries after scaling H by λ, which they show is optimal, and needs at most two qubits beyond the oracles.",
    "This page gives what the 2016 paper proves, a fresh worked example, qubitized against Trotter-based phase estimation, the FeMoco estimates by year and the one small hardware experiment I found. The derivation with Chebyshev polynomials and walk-step counts for time evolution is in the lesson Qubitization and Hamiltonian Simulation.",
  ],
  history: [
    "Linear combinations of unitaries, with PREPARE and SELECT circuits, were used for Hamiltonian simulation before 2016, most prominently in the truncated Taylor series method; that history is on the linear combination of unitaries page. Those methods apply the combination once and succeed with some probability, then boost the success with amplitude amplification.",
    "Low and Chuang’s October 2016 qubitization paper (arXiv 1610.06546) supplies a rotation that their quantum signal processing method can act on. For any H that is the projection of a unitary oracle onto a state made by a second oracle, the iterate W = (2|G⟩⟨G| − I)·S·U acts as an SU(2) rotation in an invariant subspace for each eigenvalue. A non-Hermitian projection costs one extra qubit (Theorem 3), and a density matrix can serve as the Hamiltonian (Corollary 9).",
    "In 2018 Babbush, Gidney, Berry, Wiebe, McClean, Paler, Fowler and Neven (Physical Review X 8, 041015) dropped the signal-processing step for spectroscopy and ran phase estimation on the walk itself, with O(λ/ε) queries and encoding circuits whose T-gate cost grows linearly in the number of orbitals. Later papers changed how H is written: sparsity and low-rank factorisation (Berry et al., Quantum, 2019), double factorisation (von Burg et al., Physical Review Research, 2021), tensor hypercontraction (Lee et al., PRX Quantum, 2021) and spectrum amplification (Low et al., 2025).",
  ],
  intuition: [
    "Two mirror reflections make a rotation by twice the angle between the mirrors. SELECT and the reflection about |G⟩ are the two mirrors. In the plane belonging to an eigenvector with energy E, the mirrors meet at half of arccos(E/λ), so each walk step turns the state by arccos(E/λ). A high energy close to +λ gives a small angle; a low energy close to −λ gives an angle close to π.",
    "Because each energy lives in its own plane, the walk never mixes eigenvectors. A state that starts as |G⟩ ⊗ |eigenvector⟩ stays in a two-dimensional space no matter how many steps are taken. That is why the method is called qubitization: the large walk behaves, plane by plane, like a single qubit being rotated, and single-qubit tools such as phase estimation and quantum signal processing apply directly.",
  ],
  steps: [
    "Write H = Σ_j α_j U_j with every α_j > 0 (signs go into the U_j), drop any identity term, and compute λ = Σ_j α_j.",
    "Build PREPARE on ⌈log₂ L⌉ index qubits for L terms, mapping |0⟩ to |G⟩ = Σ_j √(α_j/λ)|j⟩. Unused index labels get amplitude zero.",
    "Build SELECT = Σ_j |j⟩⟨j| ⊗ U_j, applying the identity on unused labels. If the U_j are Hermitian (Pauli strings with signs), SELECT² = I and SELECT is itself a reflection.",
    "Form the walk W = ((2|G⟩⟨G| − I) ⊗ I)·SELECT. The reflection costs PREPARE†, a reflection about |0…0⟩ on the index register, and PREPARE.",
    "For energies: prepare a trial state with good overlap with the target eigenvector, run phase estimation on controlled powers of W, read a phase θ and report E = λ cos θ.",
    "For time evolution: interleave W with signal-processing phase rotations so the block encodes a polynomial close to e^(−iλt x), x = E/λ, of degree about λt plus a log(1/ε) margin.",
  ],
  workedExample: [
    "Model, chosen for this page: H = −0.4 Z⊗I − 0.2 I⊗Z + 0.25 Z⊗Z + 0.2 X⊗X + 0.1 Y⊗Y on two qubits. It has five terms, two with negative signs, so λ = 0.4 + 0.2 + 0.25 + 0.2 + 0.1 = 1.15. Its eigenvalues follow from two 2 × 2 blocks: −0.25 ± √0.13 gives −0.6106 and 0.1106, and 0.25 ± √0.37 gives −0.3583 and 0.8583. The ground state is entangled: −0.8817|01⟩ + 0.4719|10⟩.",
    "PREPARE needs three index qubits (eight labels, three unused) and produces amplitudes √(α_j/λ) = 0.5898, 0.4170, 0.4663, 0.4170 and 0.2949. SELECT applies the signed Paulis on labels 0 to 4 and the identity on 5 to 7. NumPy confirmed SELECT² = I and ⟨G|SELECT|G⟩ × 1.15 = H.",
    "The walk is a 32 × 32 matrix. Exactly eight of its eigenphases are not 0 or π, and they are ±0.7283, ±1.4745, ±1.8876 and ±2.1305 radians: the arccos of 0.8583/1.15, 0.1106/1.15, −0.3583/1.15 and −0.6106/1.15. The other 24 eigenvalues are +1 (six of them) or −1 (eighteen), belonging to states never reached from |G⟩ ⊗ |ψ⟩.",
    "Phase estimation on W with the ground state as input: with 8 phase bits (255 controlled walk steps) the most likely outcomes are grid points 87 and 169 out of 256, together with probability 0.879, and both give E = 1.15 cos(2π × 87/256) = −0.6153, an error of 0.0047 against the exact −0.6106.",
  ],
  complexity: [
    { label: "Time evolution (Low and Chuang, Theorem 1)", value: "Θ(t + log(1/ε)/log log(1/ε)) queries to controlled PREPARE, SELECT and their inverses, for H already normalised by λ; for H = Σ α_j U_j unnormalised, O(λt + log(1/ε)/log log(1/ε)) (Corollary 8)." },
    { label: "Extra qubits for time evolution", value: "At most two beyond the oracles’ own qubits (q + 2 in Theorem 1); the index register belongs to the oracle." },
    { label: "Energy estimation by phase estimation on W", value: "About πλ/ΔE walk steps with textbook phase estimation (my convention, assuming the input is the eigenvector); Babbush and co-authors state O(λ/ε) queries." },
    { label: "Cost of one walk step", value: "One SELECT plus one reflection (PREPARE†, a multi-controlled Z, PREPARE); linear in the number of orbitals in T gates for Babbush and co-authors’ chemistry circuits." },
    { label: "Worked example on this page", value: "λ = 1.15, five Pauli terms, 3 index qubits: 4,095 controlled walk steps for ΔE = 10⁻³ with 12-bit textbook phase estimation (computed in NumPy)." },
    { label: "FeMoco-54 (Lee et al., 2021)", value: "2,142 logical qubits, 5.3 × 10⁹ Toffolis, tensor hypercontraction, 0.0016 Hartree target (authors’ values)." },
    { label: "FeMoco-54 (Low et al., 2025)", value: "1,137 logical qubits, 3.41 × 10⁸ Toffolis, spectrum amplification (authors’ values)." },
  ],
  hardwareNeeds: [
    "Qubitization is a fault-tolerant method. Every chemistry estimate on this page assumes error-corrected logical qubits, with cost set by Toffoli or T counts. Lee and co-authors’ 2021 FeMoco estimate assumes physical gate error rates of 0.1 per cent and a 1 µs surface-code cycle, and reports about four million physical qubits for under four days; at 0.01 per cent, about one million physical qubits for under two days.",
    "Small demonstrations fit on present machines only because they skip error correction. Kikuchi and co-authors (2023) ran block-encoding and signal-processing circuits of up to 408 two-qubit gates on 5 and 7 qubits of Quantinuum’s H1-1, with error mitigation.",
  ],
  applications: [
    "Ground-state and excited-state energies of molecules for chemistry and catalysis, the use behind all of the FeMoco and ruthenium-catalyst estimates on this page.",
    "Energies of lattice models such as the Hubbard model (Babbush and co-authors, 2018).",
    "Time evolution e^(−iHt) with optimal query complexity, combined with quantum signal processing; this is the route to correlation functions and dynamics once fault-tolerant machines exist.",
    "A starting point for the quantum singular value transformation, which extends the same invariant-subspace idea from Hermitian matrices to general block-encoded matrices.",
  ],
  limitations: [
    "The cost scales with λ, not with the spread of energies. In the worked example λ = 1.15 while the largest |E| is 0.8583, so about a quarter of the walk’s range is unused; for FeMoco, Berry and co-authors report λ = 9,863 atomic units for the sparse Reiher Hamiltonian.",
    "Phase estimation finds an eigenvalue only with probability equal to the overlap of the input with that eigenvector. In the example, the product state |01⟩ has overlap 0.777 with the ground state, and about 22 per cent of runs report the excited energy 0.1106 instead. For large molecules good initial states are an open problem that qubitization does not address.",
    "Each walk step is expensive: of order 10⁴ Toffolis for FeMoco by the rough division in the deep section below.",
    "For Hamiltonians whose terms nearly commute, product formulas can need fewer steps at modest precision; in the worked example the two methods are level at ΔE = 10⁻². The comparison depends on the model, the precision and whether rigorous or empirical error bounds are used.",
  ],
  misconceptions: [
    "Qubitization is not a speedup over classical computers on its own. It is a quantum subroutine that is optimal among query algorithms for its task; whether a chemistry problem gains an advantage depends on the best classical methods for that problem, which is a separate and debated question.",
    "The walk does not evolve the system in time. Its eigenphases are arccos(E/λ), a nonlinear function of energy, not Et for some time t. Phase estimation on W gives E through E = λ cos θ, and time evolution needs signal processing on top.",
    "Qubitized phase estimation has no Trotter error, but it still has finite phase resolution, rotation-synthesis error and factorisation error (Lee and co-authors budget 0.0006 of their 0.0016 Hartree to factorisation).",
  ],
  howItCompares: [
    "Against Trotter–Suzuki product formulas: no ancillas and cheap steps, but the step count grows as a power of 1/ε. In the worked example, second-order Trotter phase estimation needs about the same number of steps as the walk at ΔE = 10⁻², 3.2 times as many at 10⁻³ and 10 times as many at 10⁻⁴, because the Trotter error forces a smaller step as the target tightens.",
    "Against qDRIFT: random sampling of terms scales badly with precision. Lee and co-authors’ 2021 table lists qDRIFT for FeMoco at 5.2 × 10²⁷ Toffolis under rigorous bounds (1.9 × 10¹⁶ at 95 per cent confidence), against 5.3 × 10⁹ for their qubitized method.",
    "Against the truncated Taylor series: same oracles, but its time and precision factors multiply; qubitization makes them add.",
    "Against quantum signal processing and QSVT: these are not competitors but the transformation layer that sits on top of the walk. Qubitization supplies the rotation; signal processing chooses the function applied to it.",
  ],
  whyItMatters: [
    "Qubitization made the cost of chemistry simulation on a fault-tolerant machine a question of two numbers, λ and the cost of one walk step, and that turned resource estimation into an engineering problem with clear targets. The published FeMoco Toffoli count dropped by a factor of about 147,000 between the 2017 Trotter estimate and the 2025 spectrum-amplification estimate.",
    "Low and Chuang write that their approach generalises earlier methods for d-sparse Hamiltonians and linear combinations of unitaries, and the same invariant-subspace picture underlies the quantum singular value transformation.",
  ],
  faq: [
    {
      q: "What does the word qubitization mean?",
      a: "It refers to the way the walk operator splits the large Hilbert space into two-dimensional invariant subspaces, one per eigenvalue of H, so that the walk acts on each like a rotation of a single qubit. Low and Chuang describe it as embedding H in an invariant SU(2) subspace.",
    },
    {
      q: "What are the eigenvalues of the qubitization walk operator?",
      a: "For every eigenvalue E of H that is not ±λ, the walk has eigenvalues e^(±i arccos(E/λ)). In the worked example with λ = 1.15, the ground energy −0.6106 gives phases ±2.1305 radians (±122.07°). The remaining eigenvalues of the full walk are ±1 and belong to states the algorithm never visits.",
    },
    {
      q: "How is qubitization different from a linear combination of unitaries?",
      a: "Both use the same PREPARE and SELECT circuits. A plain linear combination applies them once and post-selects the ancilla, succeeding with a probability that can be small. Qubitization adds a reflection, never measures the ancilla, and repeats the resulting unitary walk.",
    },
    {
      q: "Why does λ matter so much?",
      a: "The walk only knows H/λ, and phase estimation needs walk steps proportional to λ/ΔE, so halving λ halves the run time. For FeMoco, the λ values reported in the papers on this page for the same Reiher active space range from 306.3 (tensor hypercontraction, Lee et al. 2021) to 36,042 (low-rank factorisation, Berry et al. 2019).",
    },
    {
      q: "Is qubitized phase estimation better than Trotter-based phase estimation?",
      a: "Asymptotically yes: walk steps grow as 1/ΔE, second-order Trotter steps as ΔE^(−3/2). In the example here the two are level at ΔE = 10⁻², and the walk needs ten times fewer steps at 10⁻⁴; the gate cost per step differs between the two, so step counts are not gate counts.",
    },
    {
      q: "Has qubitization been run on a real quantum computer?",
      a: "Only in small form. Kikuchi and co-authors (2023) ran block-encoding and quantum signal processing circuits on 5 and 7 qubits of Quantinuum’s H1-1 for small transverse-field Ising chains, with error mitigation. I found no hardware run of qubitized phase estimation on a molecule.",
    },
  ],
  related: [
    "linear-combination-of-unitaries",
    "quantum-signal-processing",
    "quantum-singular-value-transformation",
    "quantum-phase-estimation",
    "trotter-suzuki-decomposition",
    "qdrift",
  ],
  relatedLearnSlug: "qubitization-and-hamiltonian-simulation",
  lessonLinks: [
    { slug: "qubitization-and-hamiltonian-simulation", title: "Qubitization and Hamiltonian Simulation" },
    { slug: "linear-combination-of-unitaries", title: "Linear Combination of Unitaries (LCU)" },
    { slug: "quantum-singular-value-transformation", title: "Quantum Singular Value Transformation (QSVT)" },
    { slug: "resource-estimation", title: "Resource Estimation" },
    { slug: "quantum-chemistry-introduction", title: "Quantum Chemistry on a Quantum Computer: An Introduction with a Worked Toy Model" },
  ],
  termLinks: [
    { slug: "qubitization", title: "Qubitization" },
    { slug: "block-encoding", title: "Block Encoding" },
    { slug: "hamiltonian-simulation", title: "Hamiltonian Simulation" },
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
    { slug: "toffoli-gate", title: "Toffoli Gate" },
  ],
};
