import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const entanglementSwapping: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Entangling particles that never met",
      p: [
        "Entanglement swapping takes two entangled pairs, A–B and C–D, and leaves A and D entangled even though A and D never interacted. The trick is a Bell-state measurement on B and C, the two particles in the middle. After the measurement, B and C are used up, and A and D are in one of the four Bell states; which one depends on the measurement result, which is sent to A or D as two classical bits so the state can be corrected with a Pauli gate.",
        "It is quantum teleportation applied to half of an entangled pair. Teleportation moves the state of one qubit onto another using a shared pair; in swapping, the 'state' being teleported is B's share of the entanglement with A, and it lands on D.",
      ],
    },
    {
      h: "The algebra in one line",
      p: [
        "Write the two pairs as |Φ⁺⟩_AB ⊗ |Φ⁺⟩_CD and regroup the four-qubit state in the Bell basis of B and C. Each of the four Bell outcomes for BC appears with probability 1/4, and in each case AD is left in the matching Bell state. Applying X, Z or both on D turns every outcome into |Φ⁺⟩_AD.",
      ],
      formula: [
        "|Φ⁺⟩_AB |Φ⁺⟩_CD = ½ Σ_k |β_k⟩_AD |β_k⟩_BC",
        "Bell outcome on BC: Φ⁺, Φ⁻, Ψ⁺ or Ψ⁻ (probability ¼ each)",
        "correction on D: I, Z, X or XZ",
      ],
    },
    {
      h: "Why networks need it",
      p: [
        "A photon cannot be sent across a continent through fibre: the loss is exponential in distance. Entanglement swapping lets a network build long-distance entanglement from short links that each succeed with reasonable probability. In a repeater chain, neighbouring nodes create pairs on short links, store them in memory, and middle nodes perform swaps. With two links, one swap; with 2ⁿ links, n rounds of swaps in a nested scheme.",
      ],
    },
    {
      h: "Noise compounds",
      p: [
        "Swapping does not clean entanglement; it multiplies the imperfections. For Werner states, which are a perfect Bell pair mixed with white noise, the visibility parameters multiply: swapping two Werner states with parameters p₁ and p₂ gives a Werner state with p₁p₂. Fidelity with the ideal Bell state is F = (1 + 3p)/4, and the CHSH value is 2√2·p, so a Bell violation needs p > 1/√2 ≈ 0.707. Long chains therefore need entanglement purification between rounds of swapping.",
      ],
      formula: [
        "ρ_W(p) = p |Φ⁺⟩⟨Φ⁺| + (1 − p) I/4",
        "swap:  p_AD = p_AB · p_CD",
        "F = (1 + 3p)/4,   CHSH = 2√2 p",
      ],
    },
    {
      h: "Experiments",
      list: [
        "First demonstration with photons: J.-W. Pan, D. Bouwmeester, H. Weinfurter and A. Zeilinger (1998), using two pairs from parametric down-conversion and a partial Bell measurement (cited from memory).",
        "Loophole-free Bell test (Delft, 2015) used entanglement swapping between two electron spins 1.3 km apart, heralded by a photon measurement in the middle (cited from memory).",
        "A three-node network in Delft (2021) used swapping between NV-centre nodes to entangle the two outer nodes (cited from memory).",
      ],
    },
    {
      h: "Practical limits with photons",
      p: [
        "With linear optics alone, a Bell measurement can distinguish only two of the four Bell states, so a photonic swap succeeds at most 50% of the time unless extra resources are added. Matter qubits in memories (ions, atoms, NV centres) can do a complete Bell measurement with local gates, which is one reason repeater designs combine photons for transport with matter qubits for storage and processing.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Two noisy links",
      setup: "Each link delivers a Werner state with p = 0.9. Swap once.",
      steps: [
        "Each link: F = (1 + 2.7)/4 = 0.925",
        "After swapping: p = 0.9 × 0.9 = 0.81",
        "F = (1 + 3 × 0.81)/4 = 0.8575",
      ],
      result: "Fidelity drops from 0.925 to about 0.86 after one swap.",
    },
    {
      title: "Five links in a row",
      setup: "Five Werner links with p = 0.9, joined by four swaps.",
      steps: [
        "p = 0.9⁵ ≈ 0.590",
        "F = (1 + 3 × 0.590)/4 ≈ 0.693",
        "CHSH = 2√2 × 0.590 ≈ 1.67",
      ],
      result: "The CHSH value is below 2, so the end-to-end state can no longer violate a Bell inequality. Purification is needed long before this point.",
    },
    {
      title: "How many links can you afford?",
      setup: "For a Bell violation, p must exceed 1/√2. Each link has p = 0.95.",
      steps: [
        "0.95ⁿ > 0.7071 → n < ln(0.7071)/ln(0.95) ≈ 6.76",
        "So up to 6 links (5 swaps)",
      ],
      result: "Even with good links, a plain swapping chain is short. Purification or error correction resets the budget.",
    },
    {
      title: "Success probability with linear optics",
      setup: "A two-link photonic chain where each swap is a linear-optics Bell measurement with 50% success.",
      steps: [
        "One swap: probability 0.5",
        "Four links in a nested scheme: three swaps, probability 0.5³ = 0.125 if all must succeed in one go",
      ],
      result: "Memories that can hold pairs while a failed swap is retried make the difference between workable and hopeless rates.",
    },
  ],
  practice: [
    { q: "What measurement is made in entanglement swapping?", a: "A Bell-state measurement on the two middle particles." },
    { q: "How many classical bits must be sent for the correction?", a: "Two." },
    { q: "Does swapping improve fidelity?", a: "No. For Werner states the noise parameters multiply, so fidelity falls." },
    { q: "Two Werner links with p = 0.8 are swapped. What is p for the result?", a: "0.64." },
    { q: "Why can't a linear-optics swap always succeed?", a: "Linear optics can identify only two of the four Bell states." },
  ],
  tryIt: [
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "Teleportation fidelity calculator", href: "/calculators/teleportation-fidelity-calculator" },
    { label: "CHSH Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
    { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Protocol: quantum teleportation", href: "/algorithms/quantum-teleportation-protocol" },
  ],
  sources: [
    { label: "M. Żukowski, A. Zeilinger, M. A. Horne and A. K. Ekert, “Event-ready-detectors Bell experiment via entanglement swapping” (1993)", note: "Proposal. Cited from memory." },
    { label: "J.-W. Pan, D. Bouwmeester, H. Weinfurter and A. Zeilinger, “Experimental entanglement swapping” (1998)", note: "Cited from memory." },
    { label: "M. Pompili et al., “Realization of a multinode quantum network of remote solid-state qubits” (2021)", note: "Delft three-node network. Cited from memory." },
    { label: "S. Wehner, D. Elkouss and R. Hanson, “Quantum internet: A vision for the road ahead” (2018)", note: "", href: "/research/wehner-quantum-internet-vision-2018" },
    { label: "QuantumAtlas worked-example check", note: "Werner-state numbers recomputed in NumPy on 8 December 2026." },
  ],
};
