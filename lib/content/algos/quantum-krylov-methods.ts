import type { Algorithm } from "../algorithmTypes";

export const quantumKrylovMethodsAlgorithm: Algorithm = {
  slug: "quantum-krylov-methods",
  name: "Quantum Krylov Subspace Diagonalization (QKSD, KQD)",
  year: "2019",
  inventor: "Robert M. Parrish and Peter L. McMahon (quantum filter diagonalization); Nicholas H. Stair, Renke Huang and Francesco A. Evangelista (multireference quantum Krylov); Mario Motta, Garnet Kin-Lic Chan and co-authors (quantum Lanczos)",
  category: "simulation",
  speedupType: "none-proven",
  difficulty: 4,
  lastUpdated: "December 26, 2026",
  summary:
    "Quantum Krylov subspace diagonalization estimates the lowest energies of a Hamiltonian by preparing a handful of time-evolved copies of a reference state on a quantum computer, measuring their overlaps and energy matrix elements, and solving a small generalized eigenvalue problem on a classical computer. It needs no parameter optimisation, but the small matrices are badly conditioned, so shot noise must be filtered out with a threshold.",
  problem:
    "Given a Hamiltonian H on n qubits, written as a sum of Pauli terms, and a preparable reference state |ψ₀⟩ with non-negligible ground-state overlap, estimate the ground-state energy E₀ (sometimes also a few excited energies). The full matrix of H has 2ⁿ rows, and dense classical diagonalisation costs on the order of (2ⁿ)³ = 8ⁿ operations, so it ends at small n. A quantum Krylov method replaces that 2ⁿ-dimensional problem with a D-dimensional one, where D is about 5 to 30 in published work, and asks the quantum computer only for the D × D matrices that define it.",
  howItWorks:
    "Pick a time step Δt and build the states |ψₖ⟩ = e^(−iHkΔt)|ψ₀⟩ for k = 0, 1, …, D − 1. Their span contains good approximations to low-energy eigenstates because it is spanned by functions of H applied to |ψ₀⟩. The quantum computer estimates the overlap matrix Sⱼₖ = ⟨ψⱼ|ψₖ⟩ and the projected Hamiltonian Hⱼₖ = ⟨ψⱼ|H|ψₖ⟩, usually with Hadamard-test circuits that need one ancilla and controlled time evolution. With exact evolution both matrices are Toeplitz, so only about D distinct complex numbers per matrix have to be measured. A classical computer then solves Hc = ESc; its lowest eigenvalue is the energy estimate. Because the time-evolved states become nearly linearly dependent, the solve is stabilised by discarding directions whose S-eigenvalue falls below a threshold ε (thresholding, or canonical orthogonalisation).",
  realWorldImpact:
    "The largest published run, by IBM Quantum and the University of Tokyo (Yoshioka et al., Nature Communications 2025), used Krylov dimension 10 and up to 57 qubits of an IBM Heron processor for a 56-site Heisenberg model; the authors reported agreement with noiseless simulations of the same circuits in two of three symmetry sectors and explicitly made no claim of quantum advantage. A sampling-based offshoot has been run with up to 77 qubits on chemistry problems (Robledo-Moreno et al., arXiv 2024). None of these runs has produced an energy that classical methods could not also obtain.",
  overview: [
    "Classical Lanczos finds extreme eigenvalues of huge matrices by diagonalising H inside the span of |ψ₀⟩, H|ψ₀⟩, H²|ψ₀⟩, …. Quantum Krylov subspace diagonalization (QKSD; IBM calls it Krylov quantum diagonalization, KQD) keeps that idea but uses a basis a quantum computer can make: time-evolved states e^(−iHkΔt)|ψ₀⟩ rather than powers of H, which are not unitary and cannot be applied directly.",
    "The quantum part is a set of independent, fairly shallow circuits, one per matrix element; the classical part is a D × D generalized eigenvalue problem. There is no optimisation loop, which separates the method from VQE, and no long coherent phase-estimation circuit, which separates it from quantum phase estimation.",
    "The price is numerical. The Krylov vectors quickly become almost parallel, so S is ill-conditioned (its condition number reaches about 4.7 × 10¹¹ at D = 10 in the worked example below), and statistical noise in S and H can create energies far below the true ground state. Every practical implementation therefore regularises the solve.",
    "This page covers the real-time-evolution family. Quantum Lanczos, built from imaginary-time evolution, is treated on the quantum imaginary time evolution page, and Trotter circuits for e^(−iHt) on the Trotter–Suzuki page.",
  ],
  history: [
    "Motta, Chan and co-authors’ January 2019 quantum imaginary time evolution paper (Nature Physics, 2020) included a quantum Lanczos method built from states along the imaginary-time path.",
    "Parrish and McMahon posted “Quantum Filter Diagonalization” on 19 September 2019. They expanded eigenstates in time-propagated guess states, measured matrix elements with a one-ancilla circuit and stabilised the solve by canonical orthogonalisation, testing it in classical simulation of an 8-qubit exciton model.",
    "Stair, Huang and Evangelista posted the multireference selected quantum Krylov method (MRSQK) on 12 November 2019. Several reference determinants, each generating a few time-evolved states, kept the overlap matrix far better conditioned.",
    "Klymko and co-authors (arXiv March 2021; PRX Quantum, 2022) analysed the construction as variational quantum phase estimation, cut the number of measured elements to linear in the basis size, and ran a 2-qubit Ising model on IBM’s Paris processor.",
    "Epperly, Lin and Nakatsukasa (SIAM Journal on Matrix Analysis and Applications, 2022) proved noiseless convergence and explained why thresholding works; Kirby (Quantum, 2024) made the noisy bound linear in the error rate. In 2024 and 2025 IBM groups ran KQD at 42 to 56 sites and introduced sample-based variants.",
  ],
  intuition: [
    "Expand the reference state in eigenstates: |ψ₀⟩ = Σⱼ cⱼ|Eⱼ⟩. A combination of time-evolved states Σₖ aₖ e^(−iHkΔt)|ψ₀⟩ equals Σⱼ cⱼ f(Eⱼ)|Eⱼ⟩ with f(E) = Σₖ aₖ e^(−iEkΔt), a trigonometric polynomial of degree D − 1 in the energy. Diagonalising in the subspace picks the polynomial that best suppresses everything but the lowest eigenstate, hence the name filter diagonalisation.",
    "The overlap |c₀|² sets how much ground state there is to filter out; Epperly, Lin and Nakatsukasa’s bound needs a reasonably large one, such as at least 0.1. The ratio of the gap E₁ − E₀ to the spectral width sets how sharp the filter must be; with D terms the filter can separate energies only if the total time (D − 1)Δt is comparable to π divided by the gap. The time step itself must keep the eigenphases EΔt within one turn of 2π, otherwise distant energies alias onto each other.",
    "Ill-conditioning follows from the same picture: consecutive Krylov vectors differ only by phases e^(−iEⱼΔt), so they overlap almost completely. Tiny eigenvalues of S belong to combinations that are mostly noise, and thresholding throws them away, trading a small bias for stability.",
  ],
  steps: [
    "Write H as a sum of Pauli terms; choose a reference state |ψ₀⟩ (Hartree–Fock, a Néel state, a symmetric product state) and a Krylov dimension D.",
    "Choose Δt ≈ π/ΔE, with the spectral width ΔE estimated from the sum of absolute Pauli coefficients or a Gershgorin bound.",
    "For k = 0, …, D − 1, estimate sₖ = ⟨ψ₀|e^(−iHkΔt)|ψ₀⟩ and hₖ = ⟨ψ₀|H e^(−iHkΔt)|ψ₀⟩. A Hadamard test does this with one ancilla, controlled Trotter steps and two measurement bases, once per Pauli term of H for hₖ.",
    "Assemble the Hermitian Toeplitz matrices Sⱼₖ = s₍ₖ₋ⱼ₎ and Hⱼₖ = h₍ₖ₋ⱼ₎ (conjugates below the diagonal); with Trotterized evolution H is only approximately Toeplitz.",
    "Diagonalise S, discard eigenvectors with eigenvalue below ε, transform H into the remaining orthonormal basis and diagonalise. The lowest eigenvalue is the energy estimate.",
    "Repeat for increasing D and several ε; roughly exponential convergence that is stable under small changes of ε is the practical sign of a trustworthy result.",
  ],
  workedExample: [
    "Model, chosen for this page: an open chain of eight spins with H = −Σᵢ ZᵢZᵢ₊₁ − Σᵢ Xᵢ, the transverse-field Ising model at J = h = 1, which has 7 + 8 = 15 Pauli terms. Exact diagonalisation of the 256 × 256 matrix gives E₀ = −9.837951 and a spectral width of 19.675903. The reference state is |++++++++⟩, the ground state of the field term alone, with energy −8 and ground-state overlap |c₀|² = 0.565256.",
    "The reference is even under spin flip and reflection, so only 70 of the 256 eigenstates carry weight in it; E₁ = −9.468878 is not among them, and the nearest state that is sits at −8.374226, an effective gap of 1.463725.",
    "With Δt = π/30 ≈ 0.1047 (π divided by twice the coefficient bound ‖H‖ ≤ 15), exact time evolution and a threshold of 10⁻¹² on S, the energy error falls from 1.838 at D = 1 to 0.532 at D = 2, 0.0848 at D = 4, 0.0166 at D = 6, 2.23 × 10⁻³ at D = 8 and 1.45 × 10⁻⁴ at D = 10, while the condition number of S rises from 53 to 4.7 × 10¹¹. Classical Lanczos from the same start vector reaches 7.8 × 10⁻⁵ at D = 10.",
    "With simulated shot noise (M shots per Hadamard test, 318 circuits at D = 10, 1,000 repetitions), the unthresholded solve lands more than 0.05 below E₀ in 46 % to 57 % of runs for every M from 10³ to 10⁶. Thresholding at ε = 10/√M removes almost all of these: at M = 10⁵ the median error is 0.108 and no run falls below E₀ − 0.05. The price is bias: noiseless data thresholded at ε = 0.01 already has error 0.105. These are this page’s own NumPy and SciPy simulations, run on 26 December 2026; tables follow below.",
  ],
  complexity: [
    { label: "Quantum circuits per Krylov dimension D", value: "2(D − 1) Hadamard tests for S and 2D per Pauli term for H when both matrices are Toeplitz; 318 circuits for D = 10 in the worked example. Without Toeplitz structure the count grows as D²." },
    { label: "Circuit depth", value: "Up to D − 1 time steps of controlled evolution. For the 8-spin example one hand-built controlled first-order Trotter step costs 44 CNOTs against 14 uncontrolled (checked with Qiskit 2.6.3), so k = 9 steps cost 396 CNOTs plus the state preparation." },
    { label: "Ancilla qubits", value: "One for the Hadamard test; zero when a symmetry trick removes the control, as in IBM’s tutorial for particle-number-conserving models." },
    { label: "Classical post-processing", value: "O(D³) for the generalized eigenvalue problem, negligible next to the measurements." },
    { label: "Noiseless convergence", value: "Error decays exponentially in D at a rate set by the ratio of the gap to the spectral width (Epperly, Lin and Nakatsukasa 2022), assuming a reasonable initial overlap; the observed decay is usually faster than the bound." },
    { label: "Noise sensitivity", value: "With threshold ε matched to the noise level η, the upper bound on the energy error is linear in η (Kirby 2024), with a prefactor that grows as the initial overlap shrinks." },
    { label: "Proven speedup", value: "None. No paper proves that the method beats classical algorithms for a practical ground-state problem; any advantage would have to come from time evolution that classical computers cannot simulate." },
  ],
  hardwareNeeds: [
    "Hamiltonian simulation circuits for e^(−iHkΔt) at several k, usually Trotterized. Trotter error enters as a slightly wrong Krylov basis: in the worked example one first-order step per Δt gives an error of 1.03 × 10⁻² at D = 10, against 2.45 × 10⁻⁴ for one second-order step.",
    "Many shots: because the solve amplifies noise in near-null directions, the shot budget, not circuit width, usually limits accuracy.",
    "Error mitigation beyond toy sizes: Yoshioka et al. combined Pauli twirling, dynamical decoupling, readout mitigation and probabilistic error amplification on a Heron processor.",
  ],
  applications: [
    "Ground and low-lying excited energies of lattice spin models (Ising, Heisenberg, XXZ), used as benchmarks for hardware runs.",
    "Molecular electronic structure, where multireference variants start from several determinants (Stair, Huang and Evangelista studied hydrogen chains and BeH₂).",
    "Excitation energies and transition properties, as in Parrish and McMahon’s exciton model of chromophore stacks.",
    "Impurity models, studied with the sample-based Krylov variant by Yu and co-authors (2025 preprint).",
  ],
  limitations: [
    "The reference state must overlap the ground state well. In the worked example an overlap of 0.116 with a nearby competing state left a D = 10 error about 700 times larger than an overlap of 0.565.",
    "Thresholding prevents collapse but adds a bias that shrinks only with the noise, and choosing ε is a judgement call.",
    "The measurement cost scales with the number of Pauli terms in H, which is large for molecular Hamiltonians, unless the unitary formulation, term grouping or a symmetry trick is used.",
    "Controlled time evolution roughly triples the two-qubit gate count of a Trotter step (14 to 44 CNOTs in the worked example) unless symmetry removes the control.",
    "Rigorous bounds are loose: in Kirby’s 2024 numerical test the bound sat about six orders of magnitude above the actual errors.",
  ],
  misconceptions: [
    "“It is variational, so the answer is always above E₀.” Only in exact arithmetic. With noisy S and H the generalized eigenproblem can return energies far below E₀; in the worked example’s unthresholded runs this happened about half the time.",
    "“It is phase estimation with the same guarantees.” It shares the time-evolution primitive, but its precision is limited by overlap, gap and shot budget rather than improving as 1/T.",
    "“A larger Krylov dimension is always better.” In the noisy simulations at 10⁵ shots per circuit without a threshold, D = 12 produced energies more than 0.05 below E₀ in 54 % of runs, against 33 % for D = 6; with a threshold, extra dimensions help only once their S-eigenvalues rise above the noise.",
    "“The 56-qubit IBM run showed a quantum advantage.” Its authors say tensor-network methods remain feasible for that problem and make no advantage claim.",
  ],
  howItCompares: [
    "Against VQE: no optimisation and no barren-plateau risk, but many more circuits, deepening with k, and a fragile classical solve.",
    "Against quantum phase estimation: much shorter circuits and no long coherent register, but no 1/T precision scaling and an accuracy floor set by thresholding and shots.",
    "Against quantum imaginary time evolution: QITE fits an update from many measurements at every step; real-time Krylov needs only matrix elements but ends with an ill-conditioned solve.",
    "Against classical Lanczos and DMRG: for the sizes run so far, classical methods give the same or better energies. A quantum Krylov method could matter only where e^(−iHt)|ψ₀⟩ itself is hard to represent classically.",
  ],
  whyItMatters: [
    "Quantum Krylov methods are the clearest example of splitting an eigenvalue problem so that the quantum computer does only the part it is suited for, preparing time-evolved states, while a classical computer does the linear algebra. IBM’s sample-based variants, which it describes as quantum-centric supercomputing, push the same split further.",
    "They also force an honest accounting of noise: because the classical solve amplifies small errors, a credible result must say how the threshold was chosen and how stable the answer is.",
  ],
  faq: [
    { q: "What is the difference between quantum Krylov diagonalization and VQE?", a: "VQE optimises circuit parameters to lower a measured energy. Krylov diagonalization fixes the circuits in advance (time evolution for k steps) and finds the best combination of their states by a small classical eigenvalue solve: no optimiser or ansatz, but more circuits and an ill-conditioned solve." },
    { q: "Why use real-time evolution instead of powers of H?", a: "Powers of H are not unitary, while e^(−iHt) can be built from Trotter steps, and trigonometric polynomials of H filter almost as well as ordinary ones: in this page’s 8-spin example the D = 10 error was 1.45 × 10⁻⁴ for time evolution and 7.8 × 10⁻⁵ for classical Lanczos." },
    { q: "How do I choose the time step Δt?", a: "Keep the spectral width times Δt below 2π so eigenphases do not wrap, but not far below it. In the worked example Δt = π/30 converged well, while Δt = 0.5 (spectral width times Δt ≈ 9.8, more than 2π) stalled at an error of 0.063 at D = 10." },
    { q: "What does thresholding do and how is ε chosen?", a: "It keeps only eigenvectors of S with eigenvalue above ε, removing nearly linearly dependent directions. ε should exceed the noise in S; Kirby’s 2024 analysis takes ε equal to the size of the error in S, and Epperly, Lin and Nakatsukasa’s experiments used about 25 times the noise standard deviation times ‖S‖." },
    { q: "How many qubits has quantum Krylov diagonalization been run on?", a: "Yoshioka et al. (Nature Communications 2025) used 57 qubits of the 133-qubit IBM Heron processor ibm_montecarlo for a 56-site Heisenberg model in its one-particle sector, and 45 and 43 qubits for the three- and five-particle sectors, all with Krylov dimension 10." },
    { q: "Does it give excited states too?", a: "Yes, for excited states the reference overlaps; Parrish and McMahon targeted nine states at once. Klymko and co-authors note that they converge more slowly, and Epperly, Lin and Nakatsukasa analyse only the lowest eigenvalue." },
    { q: "What is sample-based quantum diagonalization and how is it related?", a: "SQD uses bitstrings measured from a quantum circuit to choose a subspace of configurations and diagonalises H classically there. The sample-based Krylov variant samples from Krylov circuits. Neither estimates S and H on the quantum computer; both assume the ground state is concentrated on relatively few configurations." },
  ],
  related: ["vqe", "quantum-imaginary-time-evolution", "quantum-phase-estimation", "trotter-suzuki-decomposition", "quantum-subspace-expansion", "robust-phase-estimation"],
  relatedLearnSlug: "quantum-simulation-deep-dive",
  lessonLinks: [
    { slug: "quantum-simulation-deep-dive", title: "Quantum Simulation Deep Dive" },
    { slug: "eigenvalues-and-eigenvectors", title: "Eigenvalues and Eigenvectors" },
    { slug: "variational-quantum-eigensolver", title: "The Variational Quantum Eigensolver (VQE): Finding Lowest Energies on Noisy Machines" },
    { slug: "error-mitigation-methods", title: "Error Mitigation Methods" },
  ],
  termLinks: [
    { slug: "ground-state", title: "Ground State" },
    { slug: "time-evolution-operator", title: "Time-Evolution Operator" },
    { slug: "ising-model", title: "Ising Model" },
    { slug: "shot-noise", title: "Shot Noise" },
    { slug: "eigenvalue", title: "Eigenvalue" },
  ],
};
