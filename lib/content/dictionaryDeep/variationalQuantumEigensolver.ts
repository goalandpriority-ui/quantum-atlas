import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed in Python on 8 Dec 2026. The Hamiltonians in the examples are toy models.
export const variationalQuantumEigensolver: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Guess, measure, adjust",
      p: [
        "The variational quantum eigensolver (VQE) estimates the lowest eigenvalue of a Hamiltonian H, usually a ground-state energy, by tuning a parameterised quantum circuit. The quantum computer prepares a trial state |ψ(θ)⟩ and measures the energy ⟨ψ(θ)|H|ψ(θ)⟩. A classical optimiser looks at the result and proposes new parameters. The loop repeats until the energy stops falling. Peruzzo and colleagues introduced it in 2014 on a photonic chip, and it became the standard algorithm for chemistry experiments on noisy hardware.",
        "VQE rests on the variational principle: no trial state can have an energy below the true ground energy. Every measured energy is therefore an upper bound, and a lower measured value is, noise aside, always a better answer. The quality of the result depends on three things that are easy to separate in principle and hard to separate in practice: whether the circuit family (the ansatz) can represent the ground state, whether the optimiser can find the best parameters, and whether the energy can be measured precisely enough.",
        "The QuantumAtlas algorithm page and lesson work through molecular hydrogen. This entry uses a one-qubit toy model to show the energy landscape and the parameter-shift gradient, and then counts the shots that the measure–adjust loop consumes.",
      ],
      formula: [
        "variational principle:  E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩ ≥ E₀",
        "Pauli decomposition:  H = Σ_j c_j P_j,   E(θ) = Σ_j c_j ⟨P_j⟩_θ",
        "parameter-shift rule (gates e^(−iθP/2)):  ∂E/∂θ = [E(θ + π/2) − E(θ − π/2)] / 2",
        "shot estimate:  N ≈ (Σ_j |c_j| / ε)²  for precision ε (a common upper bound)",
      ],
    },
    {
      h: "The loop in practice",
      list: [
        "Map the problem to qubits: for chemistry, compute integrals classically, pick an active space and apply a fermion-to-qubit mapping.",
        "Choose an ansatz: chemistry-inspired (unitary coupled cluster), hardware-efficient (layers of native gates), or adaptive (grown one operator at a time, as in ADAPT-VQE).",
        "Group the Pauli terms into sets that can be measured together, to reduce the number of distinct circuits.",
        "Estimate the energy with enough shots, applying readout and gate-error mitigation.",
        "Update the parameters with a classical optimiser; gradient-free methods such as COBYLA or SPSA tolerate shot noise, gradient methods use the parameter-shift rule.",
        "Stop when the energy is stable to the target precision; report it with an error bar and compare with a classical method on the same active space.",
      ],
    },
    {
      h: "Known difficulties",
      table: {
        head: ["Difficulty", "Why it matters"],
        rows: [
          ["Measurement cost", "Molecular Hamiltonians have thousands of Pauli terms; reaching chemical accuracy can take millions of shots per energy evaluation"],
          ["Barren plateaus", "For deep or random-like ansätze, gradients vanish exponentially with qubit count"],
          ["Local minima", "The energy landscape can trap the optimiser far from the ground state"],
          ["Noise", "Errors bias the energy; mitigation reduces the bias at the cost of more shots"],
          ["Classical competition", "Coupled-cluster, DMRG and selected-CI methods handle the small molecules that VQE can reach today"],
        ],
        caption: "No VQE experiment has yet computed a chemically useful energy beyond the reach of classical methods (as of the review date).",
      },
    },
  ],
  workedExamples: [
    {
      title: "A one-qubit energy landscape",
      setup: "Toy Hamiltonian H = 0.5 Z + 0.8 X. Ansatz: R_y(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩.",
      steps: [
        "⟨Z⟩ = cos θ and ⟨X⟩ = sin θ, so E(θ) = 0.5 cos θ + 0.8 sin θ",
        "Minimum: −√(0.5² + 0.8²) = −√0.89 ≈ −0.943, at θ ≈ −122°",
        "Exact eigenvalues of H: ±0.943, so this ansatz reaches the true ground energy",
      ],
      result: "Every other θ gives a higher energy, as the variational principle requires. With a poorer ansatz, for example R_x(θ)|0⟩, which has ⟨X⟩ = 0 for every θ, the best reachable energy would be −0.5.",
    },
    {
      title: "Parameter-shift gradient",
      setup: "Same model at θ = 0, where E = 0.5.",
      steps: [
        "E(+π/2) = 0.8, E(−π/2) = −0.8",
        "∂E/∂θ = (0.8 − (−0.8))/2 = 0.8",
        "Analytic derivative: −0.5 sin 0 + 0.8 cos 0 = 0.8",
      ],
      result: "Two energy evaluations at shifted angles give the exact gradient, not a finite-difference approximation. On hardware each evaluation carries shot noise, so the gradient is only as precise as those two estimates.",
    },
    {
      title: "Shots for one optimisation",
      setup: "An ansatz with 20 parameters, parameter-shift gradients, 10,000 shots per energy evaluation and 200 optimiser steps.",
      steps: [
        "Energy evaluations per step: 20 × 2 = 40",
        "Shots per step: 40 × 10,000 = 400,000",
        "Total: 200 × 400,000 = 8 × 10⁷ shots",
      ],
      result: "At a few thousand shots per second that is several hours of device time, before repeats or error mitigation. Measurement cost, not qubit count, is often what limits VQE experiments.",
    },
    {
      title: "Precision target and shot bound",
      setup: "A molecular Hamiltonian has Σ|c_j| = 5 Hartree. Target precision: 1.6 mHa (chemical accuracy).",
      steps: [
        "N ≈ (5 / 0.0016)² ≈ 9.8 × 10⁶ shots per energy estimate",
        "For the toy model above, Σ|c_j| = 1.3, and a precision of 0.01 needs about 16,900 shots",
      ],
      result: "The bound is pessimistic; grouping and better estimators reduce it, but the scaling with (Σ|c_j|/ε)² remains.",
    },
  ],
  practice: [
    { q: "Why is every VQE energy an upper bound on the ground energy?", a: "By the variational principle, no normalised state has energy below the lowest eigenvalue." },
    { q: "What two roles do the quantum and classical computers play in VQE?", a: "The quantum computer prepares states and measures energies; the classical computer updates the parameters." },
    { q: "For E(θ) = cos θ, what does the parameter-shift rule give at θ = π/2?", a: "(cos π − cos 0)/2 = −1, matching −sin(π/2)." },
    { q: "Name two ansatz families.", a: "Unitary coupled cluster and hardware-efficient ansätze (also ADAPT-VQE)." },
    { q: "What is a barren plateau?", a: "A region where gradients vanish exponentially with qubit count, stalling optimisation." },
  ],
  tryIt: [
    { label: "Algorithm: VQE", href: "/algorithms/vqe" },
    { label: "Lesson: variational quantum eigensolver", href: "/learn/variational-quantum-eigensolver" },
    { label: "Quantum Chemistry Lab", href: "/quantum-chemistry-lab" },
    { label: "Dictionary: ansatz", href: "/dictionary/ansatz" },
    { label: "Dictionary: barren plateau", href: "/dictionary/barren-plateau" },
  ],
  sources: [
    { label: "K. Mitarai, M. Negoro, M. Kitagawa and K. Fujii, “Quantum circuit learning”, arXiv:1803.00745 (Physical Review A 98, 032309, 2018)", note: "Opened 12 Dec 2026. Eq. (3) obtains the gradient with respect to a rotation angle from the expectation values at shifts of ±π/2, as (⟨B⟩⁺ − ⟨B⟩⁻)/2.", href: "https://arxiv.org/abs/1803.00745" },
    { label: "M. Schuld, V. Bergholm, C. Gogolin, J. Izaac and N. Killoran, “Evaluating analytic gradients on quantum hardware”, arXiv:1811.11184 (Physical Review A 99, 032331, 2019)", note: "Opened 12 Dec 2026. Gives exact gradients by running the same circuit twice with a single gate parameter shifted, and extends the rule to more gate types.", href: "https://arxiv.org/abs/1811.11184" },
    { label: "A. Peruzzo et al., “A variational eigenvalue solver on a photonic quantum processor” (2014)", note: "", href: "/research/peruzzo-variational-eigensolver-2014" },
    { label: "A. Kandala et al., “Hardware-efficient variational quantum eigensolver for small molecules and quantum magnets” (2017)", note: "", href: "/research/kandala-hardware-efficient-vqe-2017" },
    { label: "QuantumAtlas worked-example check", note: "Energies, gradients and shot counts recomputed in Python on 8 December 2026." },
  ],
};
