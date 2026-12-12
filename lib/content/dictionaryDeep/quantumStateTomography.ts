import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Counts in the examples are illustrative.
export const quantumStateTomography: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Rebuilding a state from its shadows",
      p: [
        "Quantum state tomography reconstructs the density matrix of a state from measurement statistics. One measurement of one copy reveals almost nothing, and measuring disturbs the state, so tomography needs many identically prepared copies, measured in several different bases. Each basis reveals a different projection of the state; together they pin it down.",
        "Tomography is the gold standard for checking small devices: it gives the full state, from which fidelity, purity, entanglement and error types can all be read. Its weakness is scale. An n-qubit density matrix has 4ⁿ − 1 real parameters, so the number of settings, the number of shots and the classical post-processing all grow exponentially. In practice full state tomography is used up to roughly ten qubits; beyond that, experiments measure only the quantities they need.",
      ],
      formula: [
        "one qubit:  ρ = ½ (I + r_x X + r_y Y + r_z Z),   r_k = ⟨σ_k⟩",
        "n qubits:  ρ = 2⁻ⁿ Σ_P ⟨P⟩ P   over all 4ⁿ Pauli strings",
        "estimate from counts:  ⟨Z⟩ ≈ (N₀ − N₁)/N",
        "physical state requires:  |r| ≤ 1 (one qubit); ρ ≥ 0 in general",
      ],
    },
    {
      h: "The procedure",
      list: [
        "Choose measurement settings. The common choice is all 3ⁿ combinations of X, Y and Z on each qubit; each setting also yields every Pauli string made of its letters and I.",
        "Run each setting many times, rotating each qubit before a standard Z measurement (H for X, S†H for Y).",
        "Turn counts into estimates of every Pauli expectation value.",
        "Reconstruct ρ. Linear inversion plugs the estimates into the Pauli expansion directly. Because of shot noise it can return a matrix with small negative eigenvalues, which is not a valid state.",
        "Fix that with maximum-likelihood or least-squares fitting constrained to valid density matrices, or report a Bayesian estimate with error bars.",
        "Correct for readout errors, or the reconstructed state will include measurement imperfections as if they were state errors.",
      ],
    },
    {
      h: "Cost by size",
      table: {
        head: ["Qubits", "Real parameters (4ⁿ − 1)", "Pauli settings (3ⁿ)", "Shots at 1,000 per setting"],
        rows: [
          ["1", "3", "3", "3,000"],
          ["2", "15", "9", "9,000"],
          ["5", "1,023", "243", "243,000"],
          ["10", "1,048,575", "59,049", "about 5.9 × 10⁷"],
          ["20", "about 1.1 × 10¹²", "about 3.5 × 10⁹", "out of reach"],
        ],
        caption: "Shot counts are for a fixed 1,000 shots per setting; keeping the same precision on every parameter as n grows needs more.",
      },
    },
    {
      h: "Alternatives that scale",
      p: [
        "Most experiments do not need the full density matrix. Direct fidelity estimation measures only the overlap with a known target. Classical shadows store a compact record of random measurements from which many chosen properties can be predicted with a number of shots that grows only logarithmically with the number of properties. Matrix-product-state tomography and neural-network tomography assume the state has limited entanglement or other structure. Process tomography, which reconstructs a whole operation rather than a state, is even more expensive, and gate set tomography goes further by also fitting the preparation and measurement errors.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Linear inversion for one qubit",
      setup: "1,000 shots in each basis. Z basis: 870 zeros. X basis: 690 results of +. Y basis: 480 results of +.",
      steps: [
        "r_z = (870 − 130)/1,000 = 0.74; r_x = (690 − 310)/1,000 = 0.38; r_y = (480 − 520)/1,000 = −0.04",
        "|r| = √(0.38² + 0.04² + 0.74²) ≈ 0.833",
        "Purity Tr(ρ²) = (1 + |r|²)/2 ≈ 0.847; eigenvalues (1 ± |r|)/2 ≈ 0.917 and 0.083",
      ],
      result: "The state is mostly |0⟩ tilted towards |+⟩, but with a Bloch vector of length 0.83 it is noticeably mixed. Each component carries a shot-noise error of a few hundredths, so the third digit of the purity is not reliable.",
    },
    {
      title: "When linear inversion gives an unphysical state",
      setup: "1,000 shots each. X: all 1,000 results +. Z: 560 zeros. Y: 520 results of +.",
      steps: [
        "r = (1.00, 0.04, 0.12)",
        "|r| ≈ 1.008, longer than the Bloch sphere allows",
        "Smallest eigenvalue (1 − |r|)/2 ≈ −0.004: a negative probability",
      ],
      result: "A state near the surface of the sphere plus shot noise easily lands outside it. Maximum-likelihood fitting pulls the estimate back to a valid state, here one on or just inside the surface of the sphere.",
    },
    {
      title: "Bell fidelity from three settings",
      setup: "Measuring a two-qubit state gives ⟨XX⟩ = 0.95, ⟨YY⟩ = −0.93 and ⟨ZZ⟩ = 0.97 (illustrative). The target is Φ⁺, whose projector is (II + XX − YY + ZZ)/4.",
      steps: [
        "F = (1 + ⟨XX⟩ − ⟨YY⟩ + ⟨ZZ⟩)/4",
        "F = (1 + 0.95 + 0.93 + 0.97)/4 ≈ 0.963",
      ],
      result: "Three settings suffice for the fidelity, against nine for full two-qubit tomography. The gap grows exponentially with qubit count, which is why targeted measurements replace tomography at scale.",
    },
  ],
  practice: [
    { q: "How many real parameters does a three-qubit density matrix have?", a: "4³ − 1 = 63." },
    { q: "Why can't tomography be done on a single copy?", a: "Measurement disturbs the state and unknown states cannot be cloned, so each copy gives one outcome in one basis." },
    { q: "In the Z basis, 600 of 1,000 shots give 0. Estimate ⟨Z⟩.", a: "(600 − 400)/1,000 = 0.2." },
    { q: "Why can linear inversion produce an invalid state?", a: "Shot noise can push the estimate outside the set of positive matrices." },
    { q: "Name one alternative to full tomography for many qubits.", a: "Classical shadows, direct fidelity estimation, or matrix-product-state tomography." },
  ],
  tryIt: [
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Readout error correction calculator", href: "/calculators/readout-error-correction-calculator" },
    { label: "Dictionary: classical shadow", href: "/dictionary/classical-shadow" },
    { label: "Dictionary: quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
  ],
  sources: [
    { label: "D. F. V. James, P. G. Kwiat, W. J. Munro and A. G. White, “On the measurement of qubits”, arXiv:quant-ph/0103121 (Physical Review A 64, 052312, 2001)", note: "Opened 12 Dec 2026. Tomographic reconstruction and a maximum-likelihood method, which always gives a non-negative density matrix.", href: "https://arxiv.org/abs/quant-ph/0103121" },
    { label: "Z. Hradil, “Quantum state estimation”, arXiv:quant-ph/9609012 (Physical Review A 55, R1561, 1997)", note: "Opened 12 Dec 2026. Proposes state estimation by maximum likelihood.", href: "https://arxiv.org/abs/quant-ph/9609012" },
    { label: "H.-Y. Huang, R. Kueng and J. Preskill, “Predicting many properties of a quantum system from very few measurements” (2020)", note: "", href: "/research/huang-classical-shadows-2020" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
