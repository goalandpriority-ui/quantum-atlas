import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026; constants checked against the NIST CODATA 2022 wallet card on 11 Dec 2026.
export const hamiltonian: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "The energy operator, and the generator of time evolution",
      p: [
        "The Hamiltonian H of a quantum system is the observable for its total energy. It plays two roles at once. Its eigenvalues are the allowed energies and its eigenstates are the states of definite energy. And through the Schrödinger equation it fixes how every state changes in time: a closed system evolves by the unitary U(t) = e^(−iHt/ħ). Knowing H means knowing the system's dynamics.",
        "In quantum computing H appears in three places: the physics of the hardware (the qubit plus the control fields that implement gates), the problem being solved (a molecule's electronic Hamiltonian, or an optimisation cost written as a Hamiltonian), and the analysis of noise (coupling terms between the qubit and its environment).",
      ],
      formula: [
        "iħ d|ψ⟩/dt = H|ψ⟩",
        "U(t) = e^(−iHt/ħ)   (time-independent H)",
        "single qubit:  H = −(ħω/2) Z",
        "driven qubit (rotating frame):  H = (ħΔ/2) Z + (ħΩ/2) X",
      ],
    },
    {
      h: "Writing Hamiltonians as sums of Pauli strings",
      p: [
        "Any Hamiltonian on n qubits can be written as a weighted sum of Pauli strings, such as 0.5·Z⊗Z − 0.3·X⊗I. This form is what quantum software works with. A chemistry Hamiltonian for a small molecule mapped to qubits may have hundreds or thousands of such terms; the number of terms sets how many measurements VQE needs and how many gates a Trotter step costs.",
        "Common model Hamiltonians are compact in this form. The transverse-field Ising model, H = −J Σ ZᵢZᵢ₊₁ − h Σ Xᵢ, is a standard test case for simulation and annealing. Optimisation problems such as MaxCut map to Hamiltonians with only Z terms, so the ground state is a single bitstring: the best solution.",
      ],
    },
    {
      h: "Energy scales in real hardware",
      p: [
        "A superconducting qubit with a transition frequency of 5 GHz has an energy gap of hf ≈ 3.3 × 10⁻²⁴ J, about 20.7 µeV. At a dilution-refrigerator temperature of 10 mK, thermal energy kT is about 24 times smaller, so the chance of finding the qubit thermally excited is roughly e^(−24) in equilibrium. In practice measured excited-state populations are higher, because of stray radiation and imperfect thermalisation, which is one reason qubits are actively reset.",
      ],
      table: {
        head: ["Platform (typical)", "Qubit energy gap expressed as frequency"],
        rows: [
          ["Superconducting transmon", "about 3–6 GHz"],
          ["Electron spin in silicon (in a magnetic field)", "set by the field: about 28 GHz per tesla"],
          ["Trapped-ion hyperfine qubit", "about 1–10 GHz, set by the atom"],
          ["Trapped-ion optical qubit", "about 100–1000 THz"],
        ],
        caption: "Transmon range from Krantz et al.; trapped-ion ranges from Bruzewicz et al.; the silicon row is a QuantumAtlas calculation, f = gμB·B/h with g = 2 and the CODATA Bohr magneton. Specific devices vary.",
      },
    },
    {
      h: "Simulating Hamiltonians",
      p: [
        "Simulating a quantum system on a quantum computer means implementing e^(−iHt) for a given H. When H is a sum of terms that do not commute, the exponential of the sum is not the product of exponentials. Trotterisation approximates it by alternating short steps of each term; the error shrinks as the steps get shorter, at the cost of more gates. Newer methods such as qubitisation and quantum signal processing reach better scaling for long simulations.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Ground state of a two-spin Ising model",
      setup: "H = −J Z₁Z₂ − h(X₁ + X₂) with J = 1 and h = 0.5. Find the ground energy and outcome probabilities.",
      steps: [
        "Diagonalising the 4 × 4 matrix gives energies −1.414, −1, +1, +1.414",
        "Ground energy = −√(J² + 4h²) = −√2 ≈ −1.414",
        "Ground state ≈ 0.653(|00⟩ + |11⟩) + 0.271(|01⟩ + |10⟩)",
        "P(00) = P(11) ≈ 0.427, P(01) = P(10) ≈ 0.073",
      ],
      result: "The ZZ term favours aligned spins; the transverse field mixes in a little of the anti-aligned states.",
    },
    {
      title: "Thermal excitation of a 5 GHz qubit",
      setup: "Compare hf with kT at 10 mK.",
      steps: [
        "hf = 6.626 × 10⁻³⁴ × 5 × 10⁹ ≈ 3.31 × 10⁻²⁴ J",
        "kT = 1.381 × 10⁻²³ × 0.01 ≈ 1.38 × 10⁻²⁵ J",
        "hf/kT ≈ 24; equilibrium excited population ≈ e^(−24) ≈ 3.8 × 10⁻¹¹",
      ],
      result: "Cold enough in principle. At 100 mK the ratio drops to 2.4 and the population to about 9%.",
    },
    {
      title: "Rabi oscillation from a drive Hamiltonian",
      setup: "On resonance (Δ = 0) the drive gives H = (ħΩ/2)X. Start in |0⟩.",
      steps: [
        "U(t) = e^(−iΩtX/2) = Rx(Ωt)",
        "P(1) = sin²(Ωt/2)",
        "A π pulse (Ωt = π) flips |0⟩ to |1⟩; a π/2 pulse makes an equal superposition",
      ],
      result: "A gate is a Hamiltonian switched on for the right time. Calibration is finding that time and amplitude.",
    },
  ],
  practice: [
    { q: "What are the eigenvalues of H = −(ħω/2)Z?", a: "−ħω/2 for |0⟩ and +ħω/2 for |1⟩. The gap is ħω." },
    { q: "Why is e^(−iHt) unitary?", a: "Because H is Hermitian, (e^(−iHt))† = e^(iHt), its inverse." },
    { q: "Write MaxCut on a single edge between qubits 1 and 2 as a Hamiltonian whose ground states are the cuts.", a: "H = Z₁Z₂. Its lowest energy, −1, belongs to |01⟩ and |10⟩, where the two nodes are on different sides." },
    { q: "Why does Trotterisation introduce error?", a: "e^(−i(A+B)t) ≠ e^(−iAt)e^(−iBt) when A and B do not commute. The error falls as the time steps get shorter." },
    { q: "If the qubit were at 50 mK, what would hf/kT be for a 5 GHz qubit?", a: "About 4.8, giving an equilibrium excited population of roughly e^(−4.8) ≈ 0.8%." },
  ],
  tryIt: [
    { label: "Hamiltonian Simulation Lab: Trotter steps and error", href: "/hamiltonian-simulation-lab" },
    { label: "Trotter error step calculator", href: "/calculators/trotter-error-step-calculator" },
    { label: "VQE and QAOA Playground: ground states of small Hamiltonians", href: "/vqe-qaoa-playground" },
    { label: "Quantum Annealing Lab: an Ising Hamiltonian changing over time", href: "/quantum-annealing-lab" },
    { label: "Dictionary: eigenstate", href: "/dictionary/eigenstate" },
  ],
  sources: [
    { label: "NIST, CODATA internationally recommended 2022 values of the fundamental physical constants (wallet card)", note: "Opened 11 Dec 2026. Planck constant h = 6.626 070 15 × 10⁻³⁴ J Hz⁻¹ and Boltzmann constant k = 1.380 649 × 10⁻²³ J K⁻¹, both exact defining constants of the SI; Bohr magneton μB = 9.274 010 0657 × 10⁻²⁴ J T⁻¹.", href: "https://pml.nist.gov/cuu/pdf/wallet_2022.pdf" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section II.A gives transmon qubit frequencies of about 3–6 GHz, and Section III.B.2 says typical qubits are designed near 5 GHz and run at about 20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "C. D. Bruzewicz, J. Chiaverini, R. McConnell and J. M. Sage, “Trapped-ion quantum computing: progress and challenges”, arXiv:1904.04178 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Hyperfine qubits are split by an energy of order gigahertz (Fig. 3: about 1–10 GHz); optical qubits by an optical transition, typically hundreds of terahertz (Fig. 3: 100–1000 THz).", href: "https://arxiv.org/abs/1904.04178" },
    { label: "G. H. Low and I. L. Chuang, “Hamiltonian simulation by qubitization”, arXiv:1610.06546 (Quantum 3, 163, 2019)", note: "Opened 11 Dec 2026. Approximates e^(−iHt) with a query complexity the authors show is optimal in all parameters, using at most two extra ancilla qubits.", href: "https://arxiv.org/abs/1610.06546" },
    { label: "QuantumAtlas worked-example check", note: "All eigenvalues and numbers recomputed in NumPy on 8 December 2026." },
  ],
};
