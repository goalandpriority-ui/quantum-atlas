import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Experimental values in the examples are illustrative.
export const quantumStateFidelity: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "One number for “how close”",
      p: [
        "State fidelity compares two quantum states and returns a number from 0 to 1. It is 1 when the states are identical and 0 when some measurement can tell them apart perfectly. Experiments use it to report how well they prepared a target state, such as a Bell pair or a GHZ state; communication protocols use it to say how well a state survived a channel; and theorists use it to measure how far an algorithm's output is from the ideal.",
        "For pure states the definition is simple: fidelity is the squared overlap, the probability that the actual state would pass a test that asks “are you the target?”. For mixed states the formula is more involved, but the same reading holds when the target is pure: fidelity is the probability that the actual (noisy) state passes the target's test.",
      ],
      formula: [
        "pure states:  F = |⟨ψ|φ⟩|²",
        "mixed ρ, pure target:  F = ⟨ψ|ρ|ψ⟩",
        "general (Uhlmann):  F(ρ, σ) = (Tr √(√ρ σ √ρ))²",
        "commuting (diagonal) states:  F = (Σ_i √(p_i q_i))²",
        "trace-distance bounds:  1 − √F ≤ D ≤ √(1 − F)",
      ],
    },
    {
      h: "Reading the number",
      list: [
        "Two conventions exist. Many papers, and this site, use the squared form above. Some use its square root, √F. A reported 0.9 under the root convention is 0.81 under the squared one, so check which form a paper uses before comparing.",
        "Fidelity is symmetric: F(ρ, σ) = F(σ, ρ). It does not change if the same unitary is applied to both states.",
        "Fidelity is not a distance, but 1 − F and the trace distance are closely linked by the bounds above, and trace distance has a direct meaning: it is the best possible advantage in guessing which of the two states you hold.",
        "State fidelity is not gate fidelity. Gate (or process) fidelity averages state fidelity over inputs to a gate; the QuantumAtlas entry on gate fidelity covers the conversion.",
        "Thresholds give fidelity numbers their meaning: a two-qubit state with fidelity above 0.5 to a Bell state is certainly entangled, and teleportation above 2/3 average fidelity beats any classical strategy.",
      ],
    },
    {
      h: "Measuring fidelity without full tomography",
      p: [
        "Computing F = ⟨ψ|ρ|ψ⟩ seems to require knowing ρ, which full tomography provides at a cost that grows as 4ⁿ. For structured targets there are shortcuts. A Bell or GHZ state's fidelity depends only on its populations in |0…0⟩ and |1…1⟩ and on one off-diagonal element, which shows up as the amplitude of a parity oscillation when all qubits are rotated by a common phase before measurement. For a stabilizer state, the target projector is an average of its stabilizers, so measuring a random sample of stabilizers gives an unbiased estimate (direct fidelity estimation). Cross-entropy benchmarking plays a similar role for random circuits, where the output state has no simple structure.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A small tilt on the Bloch sphere",
      setup: "The target is |0⟩. The prepared state is tilted 10° away from the north pole: cos(5°)|0⟩ + e^(iφ) sin(5°)|1⟩.",
      steps: [
        "F = |⟨0|ψ⟩|² = cos²(5°) ≈ 0.9924",
        "In general a tilt of θ gives F = cos²(θ/2), independent of the azimuth φ",
      ],
      result: "A 10° error, which looks large on a diagram, costs less than 1% in fidelity. Fidelity is quadratic in small angles, which is why small coherent errors can hide behind high single-step fidelities and then add up.",
    },
    {
      title: "A noisy Bell pair",
      setup: "The state is a Werner mixture ρ = p|Φ⁺⟩⟨Φ⁺| + (1 − p) I/4 with p = 0.9.",
      steps: [
        "⟨Φ⁺|ρ|Φ⁺⟩ = p + (1 − p)/4",
        "F = 0.9 + 0.025 = 0.925",
        "Entangled whenever F > 0.5, that is p > 1/3",
      ],
      result: "Even 10% white noise leaves the pair well above the entanglement threshold. Pairs for entanglement distillation are often specified this way.",
    },
    {
      title: "GHZ fidelity from two measurements",
      setup: "A GHZ experiment finds the combined population of |000…⟩ and |111…⟩ to be P = 0.95 and a parity-oscillation amplitude C = 0.85 (illustrative numbers).",
      steps: [
        "F = (P + C)/2",
        "F = (0.95 + 0.85)/2 = 0.90",
      ],
      result: "Two kinds of data, populations and one coherence, are enough for a GHZ state of any size. Full tomography of a 10-qubit state would need about a million parameters instead.",
    },
    {
      title: "Two mixed states that commute",
      setup: "ρ = diag(0.9, 0.1) and σ = diag(0.8, 0.2).",
      steps: [
        "F = (√(0.9 × 0.8) + √(0.1 × 0.2))²",
        "= (0.8485 + 0.1414)² ≈ 0.980",
        "Root convention: √F ≈ 0.990",
      ],
      result: "For diagonal states, fidelity reduces to the classical Bhattacharyya overlap of the two probability lists. The 0.980 versus 0.990 gap shows why the convention must be stated.",
    },
    {
      title: "From fidelity to distinguishability",
      setup: "Two states have F = 0.99. Bound their trace distance D.",
      steps: [
        "Lower bound: 1 − √0.99 ≈ 0.005",
        "Upper bound: √(1 − 0.99) = 0.1",
      ],
      result: "With one copy, the best test tells them apart with probability at most (1 + D)/2 ≤ 0.55. A fidelity of 99% can still mean a 10% distinguishability gap, which matters for cryptographic security claims.",
    },
  ],
  practice: [
    { q: "What is the fidelity between |+⟩ and |0⟩?", a: "|⟨+|0⟩|² = 0.5." },
    { q: "A paper reports fidelity 0.95 using the square-root convention. What is the squared value?", a: "0.9025." },
    { q: "What fidelity to a Bell state guarantees entanglement?", a: "Any value above 0.5." },
    { q: "For a Werner state with p = 0.6, what is F?", a: "0.6 + 0.4/4 = 0.7." },
    { q: "Why can a GHZ fidelity be measured without full tomography?", a: "It depends only on two populations and one coherence, which parity oscillations reveal." },
  ],
  tryIt: [
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Teleportation fidelity calculator", href: "/calculators/teleportation-fidelity-calculator" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
  ],
  sources: [
    { label: "J. L. Dodd and M. A. Nielsen, “A simple operational interpretation of the fidelity”, arXiv:quant-ph/0111053 (Physical Review A 66, 044301)", note: "Opened 12 Dec 2026. Uses the fidelity F(ρ, σ) = tr√(√ρ σ √ρ) (the square-root convention) and relies on Uhlmann's theorem, citing A. Uhlmann (Reports on Mathematical Physics 9, 273, 1976) and R. Jozsa (Journal of Modern Optics 41, 2315, 1994).", href: "https://www.arxiv.org/abs/quant-ph/0111053" },
    { label: "C. A. Fuchs and J. van de Graaf, “Cryptographic distinguishability measures for quantum-mechanical states”, arXiv:quant-ph/9712042 (1997)", note: "Opened 12 Dec 2026. Theorem 1 (Eq. 46) bounds the trace distance K by the root fidelity B: 1 − B ≤ K ≤ √(1 − B²). Writing F = B² gives the squared-form bounds used here (QuantumAtlas conversion).", href: "https://arxiv.org/abs/quant-ph/9712042" },
    { label: "S. T. Flammia and Y.-K. Liu, “Direct fidelity estimation from few Pauli measurements”, arXiv:1104.4695 (Physical Review Letters 106, 230501, 2011)", note: "Opened 12 Dec 2026. Estimates the fidelity of a prepared state to a pure target from a small, importance-weighted sample of Pauli expectation values, without full tomography.", href: "https://arxiv.org/abs/1104.4695" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
