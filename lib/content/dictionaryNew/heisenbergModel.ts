import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy/SciPy on 10 Dec 2026.
export const heisenbergModel: DictionaryTerm = {
  slug: "heisenberg-model",
  term: "Heisenberg Model",
  shortDefinition: "A model of quantum spins coupled by the isotropic exchange interaction J Sᵢ·Sⱼ = J(SˣSˣ + SʸSʸ + SᶻSᶻ). Unlike the Ising model, all three spin components interact, so the model has quantum fluctuations even without an external field. Its one-dimensional spin-1/2 version was solved exactly by Bethe in 1931, and it is a standard test problem for quantum simulators and the large-U limit of the Hubbard model.",
  category: "Core Principles",
  definition: "The Heisenberg model describes localised spins, one per lattice site, interacting through H = Σ Jᵢⱼ Sᵢ·Sⱼ. Karbach and Müller's introduction explains its origin: Heisenberg and Dirac found that quantum mechanics produces an effective interaction J Sᵢ·Sⱼ between electron spins on neighbouring atoms with overlapping orbitals, caused by the combination of Coulomb repulsion and the Pauli exclusion principle. With the sign convention H = −J Σ Sᵢ·Sᵢ₊₁ and J > 0, aligned spins have lower energy (a ferromagnet); with the opposite sign, neighbours prefer to anti-align (an antiferromagnet). Because the dot product contains SˣSˣ and SʸSʸ, the interaction can swap a pair of opposite spins, so the eigenstates are generally entangled superpositions. In 1931 Bethe found a way to write the exact eigenstates of the spin-1/2 chain, now called the Bethe ansatz. On a qubit device each spin-1/2 is one qubit, and the two-spin interaction is closely tied to the SWAP gate: Sᵢ·Sⱼ = ½SWAP − ¼. The model also arises from the Hubbard model at half filling and strong repulsion, with J = 4t²/U.",
  technicalDefinition: "H = J Σ_⟨ij⟩ Sᵢ·Sⱼ with Sᵢ = σᵢ/2. Total spin S_T and S_T^z commute with H, so the Hamiltonian block-diagonalises by the number r of down spins. Karbach and Müller use H = −J Σₙ Sₙ·Sₙ₊₁ (periodic, J > 0): the fully polarised state |F⟩ has E₀ = −JN/4; one-flip (magnon) states with wavenumber k = 2πm/N have E − E₀ = J(1 − cos k); two-magnon solutions include scattering states and bound states with E − E₀ = 2J(1 − cos(k/2) cosh v) for complex momenta. For qubits, S₁·S₂ = (X₁X₂ + Y₁Y₂ + Z₁Z₂)/4 = ½SWAP − ¼, with eigenvalue −3/4 for the singlet and +1/4 for the three triplet states. XXZ generalisation: H = J Σ (SˣSˣ + SʸSʸ + Δ SᶻSᶻ).",
  analogy: "Compasses that interact not only by pointing up or down (as in the Ising model) but in every direction. Two compasses can also trade orientations, so instead of settling into one fixed arrangement, the pair can sit in a blend of 'you north, me south' and 'me north, you south'. That blend, the singlet, is lower in energy than either arrangement alone.",
  useCases: [
    "Model of magnetic insulators and the spin physics of Mott insulators",
    "Benchmark for quantum simulators, variational algorithms and tensor-network methods",
    "Source of the exchange interaction used to make SWAP-type gates between spin qubits",
    "Exactly solvable test case (Bethe ansatz) for numerical codes",
  ],
  relatedTerms: [
    { slug: "ising-model", term: "Ising Model" },
    { slug: "hubbard-model", term: "Hubbard Model" },
    { slug: "swap-gate", term: "SWAP Gate" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "spin", term: "Spin" },
    { slug: "quantum-phase-transition", term: "Quantum Phase Transition" },
  ],
  misconceptions: [
    "The antiferromagnetic ground state is not simply up-down-up-down. The Néel arrangement is not an eigenstate; the true ground state is a superposition with strong quantum fluctuations, and its energy is lower than the Néel energy.",
    "Exact solvability does not mean everything is easy. The Bethe ansatz gives eigenstates of the 1D chain, but correlation functions and 2D lattices remain hard.",
    "The exchange interaction is not a magnetic dipole force. It comes from electrostatic repulsion combined with Pauli exclusion, as Karbach and Müller explain.",
    "Sign conventions vary. Some authors write +J with J > 0 for antiferromagnets, others −J with J > 0 for ferromagnets; check before comparing energies.",
  ],
  comparison: [
    "Heisenberg vs Ising: Ising keeps only SᶻSᶻ, so its states are classical configurations; Heisenberg adds SˣSˣ + SʸSʸ, which flip pairs of spins and create quantum fluctuations.",
    "Heisenberg vs Hubbard: Heisenberg has only spins; Hubbard has mobile electrons with both spin and charge and reduces to Heisenberg at half filling and large U.",
    "Isotropic vs XXZ: the XXZ model weights SᶻSᶻ by Δ; Δ = 1 is Heisenberg, Δ = 0 is the XY model.",
    "Ferromagnet vs antiferromagnet: the ferromagnetic ground state (all aligned) is a simple product state; the antiferromagnetic ground state is highly entangled.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Hamiltonian", value: "H = J Σ Sᵢ·Sⱼ = J Σ (SˣSˣ + SʸSʸ + SᶻSᶻ)" },
    { label: "Two spins", value: "Singlet −3J/4, triplet +J/4 (S·S = ½SWAP − ¼)" },
    { label: "Magnon energy", value: "E − E₀ = J(1 − cos k), k = 2πm/N (ferromagnet)" },
    { label: "Exact solution", value: "Bethe ansatz, 1931, spin-1/2 chain" },
    { label: "AF chain energy", value: "−0.4431 J per site (QuantumAtlas extrapolation, N = 10–20)" },
  ],
  article: [
    {
      h: "Two spins: singlet, triplet and the SWAP gate",
      p: [
        "For two spin-1/2 particles the dot product can be written with Pauli matrices: S₁·S₂ = (X₁X₂ + Y₁Y₂ + Z₁Z₂)/4. We built this 4 × 4 matrix in NumPy. Its eigenvalues are −3/4 (once) and +1/4 (three times). The −3/4 eigenvector is the singlet (|01⟩ − |10⟩)/√2, which is maximally entangled; the three +1/4 states form the triplet.",
        "We also checked numerically that S₁·S₂ = ½SWAP − ¼·I. This identity explains why exchange is useful for quantum computing: letting two spins interact under H = J S₁·S₂ for a time t applies e^{−iHt} = e^{iJt/4} e^{−i(Jt/2)SWAP}. When Jt = π this equals −i·SWAP up to a global phase, a full swap; at Jt = π/2 it is a square-root-of-SWAP, an entangling gate.",
        "The same identity shows why the antiferromagnetic Heisenberg model is hard. The ground state of a pair is the entangled singlet, and in a chain every bond wants to form a singlet with both neighbours at once. The compromise is a strongly entangled many-body state.",
      ],
      formula: [
        "S₁·S₂ = (X₁X₂ + Y₁Y₂ + Z₁Z₂)/4 = ½ SWAP − ¼",
        "Singlet: S·S = −3/4;  Triplet: S·S = +1/4",
        "e^{−iJt S₁·S₂} = e^{iJt/4} [cos(Jt/2) − i sin(Jt/2) SWAP]",
      ],
    },
    {
      h: "Magnons and bound states in the ferromagnetic chain",
      p: [
        "Karbach and Müller start with the ferromagnetic chain H = −J Σ Sₙ·Sₙ₊₁ on N sites with periodic boundaries. The all-up state |F⟩ is an exact eigenstate with E₀ = −JN/4. Flipping one spin does not give an eigenstate, because exchange moves the flipped spin along the chain, but a plane-wave superposition of flipped positions does: these are magnons, with energy E − E₀ = J(1 − cos k) for k = 2πm/N.",
        "We diagonalised the one-flip sector for N = 12 and got excitation energies 0, 0.134 (twice), 0.5 (twice), 1 (twice), 1.5 (twice), 1.866 (twice) and 2, which match J(1 − cos(2πm/12)) for m = 0 to 11 exactly.",
        "With two flipped spins the paper shows that magnons either scatter or bind. We checked a bound state for N = 40 by projecting the two-flip sector onto total momentum K = π. The lowest excitation energy was exactly 1.0 J, below the scattering continuum, which starts at 2J(1 − cos(K/2)) = 2J. A bound pair of flipped spins costs less than two separate magnons with the same total momentum, an effect of magnon interaction that the Bethe ansatz captures through complex wavenumbers.",
      ],
      formula: [
        "E₀ = −JN/4 (all spins up)",
        "One magnon: E − E₀ = J(1 − cos k),  k = 2πm/N",
        "Two-magnon bound state: E − E₀ = 2J(1 − cos(k/2) cosh v)",
      ],
    },
    {
      h: "The antiferromagnetic chain: exact diagonalisation and extrapolation",
      p: [
        "For H = +J Σ Sᵢ·Sᵢ₊₁ (J = 1) on periodic rings, we found the ground state in the S_T^z = 0 sector with SciPy's sparse eigensolver. The sector dimension grows as C(N, N/2): 6 for N = 4, 924 for N = 12, 184,756 for N = 20.",
        "The four-site ring has E₀ = −2.0 exactly (−0.5 per site). The energy per site then rises toward a limit: −0.4671 (N = 6), −0.4564 (N = 8), −0.4515 (N = 10), −0.4489 (N = 12), −0.4474 (N = 14), −0.4464 (N = 16), −0.4457 (N = 18) and −0.4452 (N = 20).",
        "Fitting E₀/N = a + b/N² to N = 10–20 gives a = −0.4431. For comparison, a classical Néel arrangement scores −0.25 per site, because only the SᶻSᶻ part contributes. The extra −0.19 comes from quantum fluctuations that the Ising model does not have. The ground-state energy is also the large-U limit of the half-filled Hubbard chain with J = 4t²/U, which links this entry to the Hubbard model.",
      ],
      table: {
        head: ["N", "Sector dimension", "E₀ (J = 1)", "E₀ / N"],
        rows: [
          ["4", "6", "−2.0000", "−0.5000"],
          ["8", "70", "−3.6511", "−0.4564"],
          ["12", "924", "−5.3874", "−0.4489"],
          ["16", "12,870", "−7.1423", "−0.4464"],
          ["20", "184,756", "−8.9044", "−0.4452"],
          ["∞ (fit a + b/N²)", "—", "—", "−0.4431"],
        ],
        caption: "QuantumAtlas exact diagonalisation with NumPy and SciPy (sparse Lanczos), periodic rings, 10 December 2026.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Building a SWAP from exchange",
      setup: "Two spin qubits interact with H = J S₁·S₂, J/h = 10 MHz (illustrative). How long until a full SWAP?",
      steps: [
        "SWAP needs Jt = π in angular units, i.e. t = π/J with J = 2π × 10⁷ s⁻¹.",
        "t = π / (2π × 10⁷) = 5 × 10⁻⁸ s = 50 ns.",
        "A square-root-of-SWAP needs half that: 25 ns.",
      ],
      result: "50 ns for SWAP and 25 ns for √SWAP at this illustrative coupling. The time scales as 1/J.",
    },
    {
      title: "Néel energy vs true energy for four spins",
      setup: "On a four-site antiferromagnetic ring (J = 1), compare the up-down-up-down state's energy with the true ground-state energy.",
      steps: [
        "Néel: each of 4 bonds has SᶻSᶻ = −1/4; the flip terms average to 0. ⟨H⟩ = −1.",
        "Exact ground state from diagonalisation: −2.",
        "Quantum fluctuations lower the energy by a further 1.0.",
      ],
      result: "The true ground state is twice as low as the Néel guess, which shows how large quantum fluctuations are in small antiferromagnets.",
    },
    {
      title: "Magnon energies on a six-site ring",
      setup: "List the one-magnon excitation energies for N = 6, J = 1.",
      steps: [
        "k = 0, π/3, 2π/3, π, 4π/3, 5π/3.",
        "1 − cos k = 0, 0.5, 1.5, 2, 1.5, 0.5.",
        "Distinct values: 0, 0.5 (twice), 1.5 (twice), 2.",
      ],
      result: "The k = 0 magnon has zero energy: it is the all-up state rotated slightly, a symmetry partner of |F⟩ rather than a real excitation.",
    },
  ],
  practice: [
    { q: "What are the eigenvalues of S₁·S₂ for two spin-1/2 particles?", a: "−3/4 (singlet, once) and +1/4 (triplet, three times)." },
    { q: "Write S₁·S₂ in terms of the SWAP gate.", a: "S₁·S₂ = ½SWAP − ¼·I." },
    { q: "What is E₀ for the ferromagnetic ring H = −JΣS·S with N = 8?", a: "−8J/4 = −2J, all spins aligned." },
    { q: "Why is the Néel state not an eigenstate of the Heisenberg antiferromagnet?", a: "The SˣSˣ + SʸSʸ terms flip opposite neighbouring spins, turning it into other configurations." },
    { q: "Which conserved quantity lets the Hamiltonian be split into blocks?", a: "Total S^z (the number of down spins), and also total spin S²." },
  ],
  tryIt: [
    { label: "Hubbard model: where J = 4t²/U comes from", href: "/dictionary/hubbard-model" },
    { label: "Ising model: the ZZ-only cousin", href: "/dictionary/ising-model" },
    { label: "SWAP gate", href: "/dictionary/swap-gate" },
  ],
  sources: [
    {
      label: "Karbach and Müller, Introduction to the Bethe Ansatz I, arXiv:cond-mat/9809162",
      note: "arXiv abstract page and PDF opened 10 December 2026. Origin of exchange (Heisenberg and Dirac), Bethe 1931, ferromagnetic chain Hamiltonian, E₀ = −JN/4, magnon dispersion, two-magnon bound states.",
      href: "https://arxiv.org/abs/cond-mat/9809162",
    },
    {
      label: "Arovas, Berg, Kivelson and Raghu, The Hubbard Model, arXiv:2103.12097",
      note: "arXiv abstract page and PDF opened 10 December 2026. Strong-coupling reduction of the Hubbard model to a Heisenberg model with J = 4t²/U.",
      href: "https://arxiv.org/abs/2103.12097",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Two-spin spectrum and SWAP identity, one-magnon spectrum (N = 12), two-magnon bound state (N = 40, K = π), and antiferromagnetic ring ground states N = 4–20 with an a + b/N² extrapolation, computed with NumPy and SciPy on 10 December 2026.",
    },
  ],
};
