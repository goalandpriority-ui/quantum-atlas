import type { Algorithm } from "../algorithmTypes";

export const quantumSubspaceExpansionAlgorithm: Algorithm = {
  slug: "quantum-subspace-expansion",
  name: "Quantum Subspace Expansion (QSE)",
  year: "2016",
  inventor: "Jarrod R. McClean, Mollie E. Schwartz (later Kimchi-Schwartz), Jonathan Carter and Wibe A. de Jong",
  category: "simulation",
  speedupType: "none-proven",
  difficulty: 4,
  lastUpdated: "December 26, 2026",
  summary:
    "Quantum subspace expansion takes a state already prepared on a quantum computer, applies a short list of chosen operators to it in post-processing, and diagonalises the Hamiltonian inside the small space those operators reach. It returns a corrected ground-state energy, estimates of excited states and some protection against noise, at the price of many more measurements and a numerically delicate eigenvalue problem.",
  problem:
    "A variational eigensolver gives one approximate ground state |ψ⟩, and on real hardware that state is mixed with noise. Chemistry also needs excited states, and a separate optimisation for every level is expensive. QSE asks how to get a better ground-state energy, plus a set of excited-state energies, from the one reference state the device can already make, without longer circuits or extra qubits.",
  howItWorks:
    "Pick K operators O₀ = I, O₁, …, O_(K−1), for example single-qubit Pauli operators, fermionic excitation operators or the terms of the Hamiltonian itself. Trial states are combinations Σⱼ cⱼ Oⱼ|ψ⟩. Measure on the device the K × K matrices Hᵢⱼ = ⟨ψ|Oᵢ† H Oⱼ|ψ⟩ and Sᵢⱼ = ⟨ψ|Oᵢ† Oⱼ|ψ⟩ (for a noisy state, Tr(ρ Oᵢ† H Oⱼ) and Tr(ρ Oᵢ† Oⱼ)). A classical computer then solves the generalised eigenvalue problem H c = E S c after discarding the directions in which S is nearly singular. The lowest eigenvalue is the refined ground energy and the others approximate excited states. The circuit never changes; only measurements and classical algebra grow.",
  realWorldImpact:
    "QSE is mainly a tool for small, noisy experiments. Colless and co-authors at Berkeley used it in 2018 on two superconducting qubits to compute the low-energy spectrum of the hydrogen molecule in a minimal basis and reported ground-state errors more than ten times smaller than plain VQE over most bond lengths. Its framework runs through later methods, including IBM’s quantum equation of motion, Pauli expansions on 5- and 16-qubit IBM devices and Google’s code-based error decoding. None of these runs computed something a classical computer could not; the matrices QSE produces are small enough to diagonalise on a laptop by design.",
  overview: [
    "Quantum subspace expansion (QSE) is a post-processing method for near-term simulation. Given one approximate ground state, usually from the variational quantum eigensolver (VQE), it measures more observables and does linear algebra afterwards. There are three gains. First, the ground-state energy can be lowered toward the exact value by mixing the reference with nearby states Oⱼ|ψ⟩. Second, the other roots of the same small eigenvalue problem estimate excited-state energies, with no extra optimisation. Third, because the coefficients are chosen after the noisy state has been measured, the expansion can partly undo errors, especially errors that move the state out of a symmetry sector or a code space.",
    "There are also three costs: the measurement count grows with K² times the number of Hamiltonian terms, the overlap matrix S is often close to singular, and finite-shot noise can push the energy far below the true ground state unless unstable directions are discarded. This page works through all six on one fresh four-qubit example.",
  ],
  history: [
    "McClean, Schwartz, Carter and de Jong posted “Hybrid quantum-classical hierarchy for mitigation of decoherence and determination of excited states” to arXiv in March 2016; it appeared in Physical Review A (volume 95, article 042308). It builds a hierarchy of expansions from fermionic excitation operators, from single excitations a†ᵢaⱼ (linear response) up to the full N-electron space, tests it on H₂ on four qubits under simulated decoherence, and defines a qubit version built from Pauli operators in its supplement.",
    "Colless, Ramasesh, Dahlen, Blok, Kimchi-Schwartz, McClean, Carter, de Jong and Siddiqi ran the method on two transmon qubits. Their paper, posted in July 2017 and published in Physical Review X on 12 February 2018, used the identity plus the six single-qubit Pauli operators as the expansion and reported chemical accuracy (1.6 × 10⁻³ hartree) for the ground state and the highest excited state over a wide range of bond lengths.",
    "Later work added virtual-orbital expansions (Takeshita et al., Physical Review X, 2020), stabilizer and symmetry expansions for decoding errors (McClean et al., Nature Communications, 2020), the quantum equation of motion (Ollitrault et al., Physical Review Research, 2020) and the generalised subspace expansion built from powers of the noisy state (Yoshioka et al., Physical Review Letters, 2022). The deep sections below take each in turn.",
  ],
  intuition: [
    "Think of the reference state as a point in a huge space of possible states. The true ground state is nearby but not at the point. QSE draws a small flat patch around the point, spanned by the vectors O₁|ψ⟩, O₂|ψ⟩ and so on, and finds the lowest-energy direction in that patch exactly. Because the patch includes |ψ⟩ itself, the answer can never be worse than the reference when the matrices are exact.",
    "Excited states come free because the patch also contains states orthogonal to the reference: in the example, Yᵢ and Zᵢ flip the reference’s spin-flip parity and reach the odd sector, where the first excited state lives.",
    "Errors that push part of the state out of a symmetry sector can be undone if the list includes the symmetry itself, because the span then contains the projector onto the right sector. This is why the two-element list {I, Π}, with Π the parity operator, already cuts the total error by a third in the noisy example.",
  ],
  steps: [
    "Prepare a reference state ρ on the device, typically the output of a VQE circuit at its optimised angles.",
    "Choose the expansion operators O₀ = I, …, O_(K−1): single-qubit Paulis (linear response), fermionic excitations, Hamiltonian terms, symmetry operators or stabilizers.",
    "Expand every product Oᵢ† H Oⱼ and Oᵢ† Oⱼ into Pauli strings, remove duplicates and group strings that can share one measurement setting.",
    "Measure each setting with enough shots and assemble the estimates into the Hermitian matrices H and S.",
    "Diagonalise S, drop eigenvectors whose eigenvalues fall below a threshold ε (canonical orthogonalisation), and transform H into the remaining basis.",
    "Diagonalise the reduced matrix: its lowest eigenvalue is the refined ground energy and the rest are excited-state estimates.",
    "Repeat with other thresholds and operator lists, check symmetry labels, and discard roots that move erratically.",
  ],
  workedExample: [
    "The model, chosen for this page, is a four-spin open chain H = Σᵢ (XᵢXᵢ₊₁ + YᵢYᵢ₊₁ + 0.5 ZᵢZᵢ₊₁) + 0.6 Σᵢ Xᵢ, with 13 Pauli terms. Exact diagonalisation gives E₀ = −5.426719, E₁ = −4.357500 and E₂ = −3.500000. The global flip Π = XXXX commutes with H, splitting the 16 states into two sectors of 8; the ground state is even and E₁ is odd.",
    "The reference is a VQE circuit with three layers of RY rotations and two CNOT ladders (12 angles, 6 CNOTs), optimised noise-free by BFGS from 40 random starts. It reaches −5.306271, an error of 0.1204, with 98.28 % overlap with the ground state. Depolarising noise is then added after every gate, with two-qubit rate p₂ and one-qubit rate p₂/10.",
    "At p₂ = 0.01 the raw energy error is 0.3763. Expanding with {I, Π} lowers it to 0.2493; with I plus the 12 single-qubit Paulis it is 0.3721; with I plus the 13 Hamiltonian terms it is 0.0285; adding the parity copies of those operators (26 in all) gives 0.0108, a factor of 35 below the raw value. With exact matrices no result falls below E₀, as theory requires.",
    "Shot noise reverses the picture unless the solver thresholds S. For the 26-operator set (119 distinct Pauli strings), 10⁴ shots per string and no threshold give a median energy 0.18 below E₀, and 55 % of 400 runs land more than 0.01 below it; a threshold of 0.01 cuts that to 6 %. These are this page’s own NumPy simulations (26 December 2026), traced in the deep sections.",
  ],
  complexity: [
    { label: "Extra qubits and circuit depth", value: "None: every matrix element is an expectation value of a Pauli string on the same reference circuit." },
    { label: "Matrix elements", value: "K(K + 1)/2 independent complex entries in each of H and S for K operators: 91 + 91 = 182 for K = 13 and 1,640 in total for K = 40 in the worked example." },
    { label: "Distinct Pauli strings to measure", value: "At most K² times (number of Hamiltonian terms + 1), capped at 4ⁿ − 1: 231 for the 13-operator single-Pauli set at n = 4, growing to 17,787 at n = 12 for the example chain (QuantumAtlas count)." },
    { label: "Measurement settings", value: "After greedy grouping of qubit-wise commuting strings: 57 settings at n = 4 and 359 at n = 12 for the single-Pauli set; greedy grouping is a heuristic, not the minimum." },
    { label: "Fermionic expansions", value: "Level-k excitations need the (2 + k)-body reduced density matrix, whose measurement scales as N_A^(2(2+k)) in the number of active orbitals N_A, so N_A⁸ for the 4-RDM (Takeshita et al. 2020)." },
    { label: "Shots", value: "Grow with the conditioning of S (Yoshioka et al. 2022 give the bound 16γ²D⁴‖S₀⁻¹‖²/ε² for their variant). In the worked example the 26-operator set needed 10⁶ shots per string (1.19 × 10⁸ in all) before no unthresholded run fell more than 0.01 below E₀." },
    { label: "Accuracy guarantee", value: "With exact matrices the lowest root is at least E₀ even for a mixed reference; with finite shots there is no such bound, and thresholding trades variance for bias." },
  ],
  hardwareNeeds: [
    "QSE adds nothing to the circuit, so any device that can run the reference ansatz can run it. The demand moves to measurement, and each string must be estimated precisely because the eigenproblem amplifies errors in S.",
    "Stable calibration matters: Colless and co-authors report that after a restart of data collection, which they link to gate drift, the linear-response expansion lost chemical accuracy until a two-qubit XX operator was added.",
  ],
  applications: [
    "Excited states of small molecules from a single VQE ground state: Colless et al. computed the levels of minimal-basis H₂ at 45 bond lengths from 0.05 Å to 3.85 Å.",
    "Correcting a VQE energy for decoherence without changing the circuit, especially when errors break a symmetry.",
    "Recovering orbitals left out of an active space from measured reduced density matrices (Takeshita et al.).",
    "Decoding errors in encoded or symmetric states by expanding with stabilizers or symmetry operators, as in McClean et al. 2020.",
  ],
  limitations: [
    "Measurement cost: K operators and T Hamiltonian terms can require up to K²(T + 1) distinct Pauli strings. In the example chain the single-Pauli set needs 231 strings at four qubits and 17,787 at twelve.",
    "Ill-conditioning: the vectors Oⱼ|ψ⟩ are rarely orthogonal and are often linearly dependent. Without thresholding, finite-shot noise in S produces energies far below E₀: in the worked example the median result sat between 0.18 and 7.9 below E₀ for the 26- and 40-operator sets at 10³ to 10⁴ shots per string.",
    "Threshold bias: at 10⁶ shots per string, raising the threshold from 0 to 0.1 raised the 26-operator error from 0.0107 to 0.0130.",
    "Spurious roots: with a mixed reference, higher roots are not bounded below by the true excited energies. In the example at p₂ = 0.01, the 40-operator set returns a second root at −4.7175, below E₁ = −4.3575. Colless et al. also saw a spurious state at intermediate bond lengths.",
    "Operator choice decides almost everything and has no general rule: in the example, the 12 single-qubit Paulis barely move the ground energy (0.3763 to 0.3721 at p₂ = 0.01) while the 13 Hamiltonian terms cut it to 0.0285.",
    "Mitigation is partial: one set of shared coefficients cannot repair every noisy component at once, so the residual error still grows roughly in proportion to the noise rate (0.0053 at p₂ = 0.005 up to 0.1224 at p₂ = 0.1 for the best set in the example).",
  ],
  misconceptions: [
    "“QSE makes the noisy state pure.” It does not. The lowest root is a weighted average over the mixed state’s components, all acted on by one operator combination, so noise is reduced, not removed; the best set in the example still has error 0.0108 at p₂ = 0.01.",
    "“More operators always help.” With exact data a larger list never hurts the ground energy, but with finite shots it can: at 10⁵ shots per string and no threshold, the 40-operator set fell more than 0.01 below E₀ in 40 % of runs, against 11 % for the 26-operator set.",
    "“The excited states are upper bounds.” Only for a pure reference and exact data; with a mixed reference or shot noise, higher roots can sit below the true levels.",
    "“QSE is error correction.” Even the stabilizer version of McClean et al. 2020 is described by its authors as a near-term mitigation tool, not scalable fault tolerance.",
    "“QSE gives a quantum speedup.” No speedup is claimed or proven; the small eigenproblem is classical by design.",
  ],
  howItCompares: [
    "Against plain VQE, QSE adds measurements but no optimisation and no depth. It returns excited states that VQE alone does not, and its lowest root can only improve on the VQE energy when the matrices are exact.",
    "Against variational quantum deflation, which optimises each excited state afresh with penalty terms, QSE needs only the ground-state circuit but is limited by its operator list and its one reference.",
    "Against the quantum equation of motion (qEOM), QSE solves for absolute energies with the identity in its basis, while qEOM solves directly for excitation energies using commutators and includes de-excitations. Ollitrault et al. describe qEOM as size-intensive and report that in their H₂ simulations it was more robust to noise in the ground-state preparation than QSE.",
    "Against quantum Krylov methods, which build the subspace from powers of H or time evolutions e^(−iHt), QSE uses fixed operators chosen in advance. Krylov bases have convergence results but need deeper circuits; both share the ill-conditioning problem.",
    "Against zero-noise extrapolation, QSE needs no noise amplification and also gives excited states, but removes only the error its operators can reach.",
  ],
  whyItMatters: [
    "QSE was one of the first demonstrations that classical post-processing of extra measurements can reduce incoherent errors on real hardware, and it set up the H c = E S c framework that most later quantum subspace methods reuse.",
    "It also makes plain the central near-term trade-off: improvements are bought with measurements, so the real constraint is how fast the measurement count and its noise grow with size.",
  ],
  faq: [
    { q: "What is the difference between quantum subspace expansion and VQE?", a: "VQE finds one approximate ground state by optimising circuit angles. QSE starts from that state, applies a list of operators in post-processing and diagonalises H in the space they span, giving a lower ground-state energy and excited-state estimates from the same circuit." },
    { q: "Which operators should I use for the expansion?", a: "Common choices are single-qubit Paulis (the linear-response set used by Colless et al.), fermionic single and double excitations, the terms of the Hamiltonian, and symmetry or stabilizer operators. In the four-qubit example on this page, the Hamiltonian terms plus their parity copies brought the error 35 times below the raw value at p₂ = 0.01, while single-qubit Paulis did almost nothing for the ground state." },
    { q: "Why does QSE sometimes give an energy below the exact ground state?", a: "With exact matrices it cannot, even for a mixed state. Shot noise breaks this: small errors in a nearly singular overlap matrix S are amplified. Discard eigenvalues of S below a threshold before solving; in the example a threshold of 0.01 cut the fraction of bad runs at 10⁴ shots per string from 55 % to 6 %." },
    { q: "How many extra measurements does QSE need?", a: "For the example chain, the 13-operator single-Pauli set needs 231 distinct Pauli strings (57 grouped settings) at four qubits and 17,787 strings (359 settings) at twelve, against 13 strings in 3 settings for the plain energy." },
    { q: "Has QSE been run on a real quantum computer?", a: "Yes. Colless et al. (Physical Review X, 2018) ran it on two superconducting qubits for H₂. Related expansions ran on IBM hardware: qEOM for LiH on four qubits (Ollitrault et al. 2020) and a Krylov-type Pauli expansion on 5 and 16 qubits (Getelina et al. 2024)." },
    { q: "Is quantum subspace expansion an error-mitigation method?", a: "Partly. It reduces incoherent errors, and with symmetry or stabilizer operators it acts like post-selection without throwing shots away, but it cannot remove errors its operator list cannot reach." },
    { q: "How does QSE relate to quantum Krylov methods?", a: "Both solve H c = E S c from measured matrices. Krylov bases come from powers of H or time evolution, which need deeper circuits; QSE uses fixed operators. Using the Hamiltonian terms as QSE operators puts H|ψ⟩ in the span, so that choice contains one Krylov step." },
  ],
  related: ["vqe", "quantum-krylov-methods", "variational-quantum-deflation", "quantum-error-mitigation", "quantum-error-correction-codes", "quantum-phase-estimation"],
  relatedLearnSlug: "variational-quantum-eigensolver",
  lessonLinks: [
    { slug: "variational-quantum-eigensolver", title: "The Variational Quantum Eigensolver (VQE): Finding Lowest Energies on Noisy Machines" },
    { slug: "error-mitigation-methods", title: "Error Mitigation Methods" },
    { slug: "eigenvalues-and-eigenvectors", title: "Eigenvalues and Eigenvectors" },
    { slug: "quantum-chemistry-introduction", title: "Quantum Chemistry on a Quantum Computer: An Introduction with a Worked Toy Model" },
  ],
  termLinks: [
    { slug: "quantum-error-mitigation", title: "Quantum Error Mitigation" },
    { slug: "density-matrix", title: "Density Matrix" },
    { slug: "hamiltonian", title: "Hamiltonian" },
    { slug: "stabilizer-code", title: "Stabilizer Code" },
  ],
};
