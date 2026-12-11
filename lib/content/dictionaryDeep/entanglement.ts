import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const entanglement: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "The precise definition",
      p: [
        "Two qubits A and B are entangled when their joint state cannot be written as a state of A times a state of B. A product state |a⟩⊗|b⟩ lets you describe each qubit on its own. An entangled state does not: the full description exists only for the pair.",
        "For a two-qubit pure state with amplitudes a, b, c and d on |00⟩, |01⟩, |10⟩ and |11⟩, there is a one-line test. The state is a product exactly when ad − bc = 0. Twice the size of that number, C = 2|ad − bc|, is the concurrence, a standard measure that runs from 0 (product) to 1 (maximally entangled).",
      ],
      formula: [
        "|ψ⟩ = a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩",
        "product  ⇔  ad − bc = 0",
        "concurrence C = 2|ad − bc|,  0 ≤ C ≤ 1",
        "|Φ⁺⟩ = (|00⟩ + |11⟩)/√2:  a = d = 1/√2, b = c = 0  →  C = 1",
      ],
    },
    {
      h: "The four Bell states",
      p: [
        "The best-known entangled states are the four Bell states. Each is maximally entangled, and together they form a basis for two qubits, so any two-qubit state can be written in them and a 'Bell measurement' can tell them apart.",
      ],
      table: {
        head: ["Name", "State", "Outcomes in Z on both", "Outcomes in X on both"],
        rows: [
          ["Φ⁺", "(|00⟩ + |11⟩)/√2", "always equal", "always equal"],
          ["Φ⁻", "(|00⟩ − |11⟩)/√2", "always equal", "always opposite"],
          ["Ψ⁺", "(|01⟩ + |10⟩)/√2", "always opposite", "always equal"],
          ["Ψ⁻", "(|01⟩ − |10⟩)/√2", "always opposite", "always opposite"],
        ],
      },
    },
    {
      h: "Why the correlations are not just shared randomness",
      p: [
        "Two people given matching sealed coins also see perfectly correlated results. What makes entanglement different is that the correlation holds in every basis at once, as the table shows for X and Z, and that the pattern of correlations across several measurement settings is stronger than any shared list of pre-agreed answers can produce.",
        "John Bell made this precise in 1964. In the CHSH form, each side picks one of two settings, and a combination S of four correlations is computed. Any local hidden-variable model, meaning any scheme in which the outcomes were fixed in advance and do not depend on the distant setting, gives |S| ≤ 2. Quantum mechanics with a Bell state reaches 2√2 ≈ 2.83, the Tsirelson bound. Experiments that closed the main loopholes in 2015 measured values above 2, and the 2022 Nobel Prize in Physics went to Aspect, Clauser and Zeilinger for this line of experiments.",
      ],
      formula: [
        "S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′)",
        "local hidden variables:  |S| ≤ 2",
        "quantum, best settings:  |S| = 2√2 ≈ 2.828",
      ],
    },
    {
      h: "What entanglement cannot do",
      list: [
        "It cannot send a message. Whatever Alice does to her qubit, Bob's own measurement statistics stay the same. He only sees the correlation after comparing notes over an ordinary channel. This is the no-signalling property.",
        "It cannot be copied. The no-cloning theorem forbids making an independent copy of an unknown entangled half.",
        "It is not shared freely. Entanglement between A and B limits how entangled either can be with a third system C (monogamy). This is what makes entanglement-based key distribution secure: if Alice and Bob are maximally entangled, an eavesdropper cannot be entangled with them.",
        "It is not by itself a speed-up. Clifford circuits can create large entangled states and still be simulated efficiently on a classical computer.",
      ],
    },
    {
      h: "Entanglement as a resource",
      p: [
        "Quantum information treats a Bell pair as a unit of resource, sometimes called an ebit. Protocols spend it:",
      ],
      list: [
        "Teleportation: one Bell pair plus two classical bits moves an unknown qubit state from Alice to Bob.",
        "Superdense coding: one Bell pair plus one sent qubit carries two classical bits.",
        "Entanglement-based key distribution (E91, BBM92): shared Bell pairs and a Bell test give a secret key.",
        "Entanglement swapping: two pairs A–B and C–D become one pair A–D by a Bell measurement on B and C. Quantum repeaters chain this to cover long distances.",
        "Sensing: GHZ states can beat the standard quantum limit on phase estimation, at the cost of more fragility to noise.",
        "Computing: entangling gates such as CNOT are required for universality; without them each qubit evolves alone and the circuit is easy to simulate.",
      ],
    },
    {
      h: "Measuring how much entanglement there is",
      p: [
        "For a two-qubit pure state the standard measure is the entanglement entropy: take the reduced state of one qubit (the partial trace) and compute its von Neumann entropy. It is 0 bits for a product state and 1 bit for a Bell state. For mixed states the picture is harder; concurrence, negativity and the PPT test are the common tools, and the Entanglement Measures Lab computes them.",
      ],
      formula: [
        "ρ_A = Tr_B |ψ⟩⟨ψ|",
        "E(ψ) = S(ρ_A) = −Σ λᵢ log₂ λᵢ   (λᵢ = eigenvalues of ρ_A)",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Make a Bell state with two gates",
      setup: "Start in |00⟩. Apply H to qubit A, then CNOT with A as control and B as target.",
      steps: [
        "H on A: (|0⟩ + |1⟩)/√2 ⊗ |0⟩ = (|00⟩ + |10⟩)/√2",
        "CNOT flips B only where A is 1: |10⟩ → |11⟩",
        "Result: (|00⟩ + |11⟩)/√2 = |Φ⁺⟩",
        "Check: a = d = 0.7071, b = c = 0, so ad − bc = 0.5 ≠ 0  →  entangled, C = 1",
      ],
      result: "Two gates are enough. Measured in Z, the pair gives 00 or 11 with probability ½ each and never 01 or 10.",
    },
    {
      title: "A state that looks entangled but is not",
      setup: "Is (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 entangled?",
      steps: [
        "a = b = c = d = 1/2",
        "ad − bc = 1/4 − 1/4 = 0",
        "It factors as ((|0⟩ + |1⟩)/√2) ⊗ ((|0⟩ + |1⟩)/√2) = |+⟩|+⟩",
      ],
      result: "A superposition over all four strings is not automatically entangled. Use the ad − bc test, not intuition.",
    },
    {
      title: "Partly entangled: (|00⟩ + |01⟩ + |10⟩)/√3",
      setup: "Find the concurrence and the entanglement entropy.",
      steps: [
        "a = b = c = 1/√3, d = 0, so ad − bc = −1/3",
        "C = 2 × 1/3 ≈ 0.667",
        "Reduced state of A: ρ_A = [[2/3, 1/3], [1/3, 1/3]]",
        "Eigenvalues ≈ 0.873 and 0.127",
        "Entropy = −(0.873·log₂0.873 + 0.127·log₂0.127) ≈ 0.550 bits",
      ],
      result: "Entangled, but about half as much as a Bell pair by this measure.",
    },
    {
      title: "Tunable entanglement: cos θ|00⟩ + sin θ|11⟩",
      setup: "Take θ = π/8 (22.5°).",
      steps: [
        "Schmidt weights: cos²θ ≈ 0.854 and sin²θ ≈ 0.146",
        "Entropy = −(0.854·log₂0.854 + 0.146·log₂0.146) ≈ 0.601 bits",
        "Concurrence = 2·cos θ·sin θ = sin 2θ = sin 45° ≈ 0.707",
      ],
      result: "At θ = 0 the state is a product; at θ = π/4 it is a Bell state. The two measures rise together but not linearly.",
    },
    {
      title: "The CHSH number",
      setup: "For |Φ⁺⟩ the correlation between measurements at angles x and y in the X–Z plane is E = cos(x − y). Choose a = 0°, a′ = 90°, b = 45°, b′ = −45°.",
      steps: [
        "E(a,b) = cos(−45°) ≈ 0.707",
        "E(a,b′) = cos(45°) ≈ 0.707",
        "E(a′,b) = cos(45°) ≈ 0.707",
        "E(a′,b′) = cos(135°) ≈ −0.707",
        "S = 0.707 + 0.707 + 0.707 + 0.707 ≈ 2.828",
      ],
      result: "2.828 exceeds the local bound of 2 by about 41%. Real experiments see less because of noise and detector losses.",
    },
  ],
  practice: [
    { q: "Is (|01⟩ − |10⟩)/√2 entangled?", a: "Yes. a = d = 0, b = 1/√2, c = −1/√2, so ad − bc = 1/2 ≠ 0 and C = 1. It is the Bell state Ψ⁻, the singlet." },
    { q: "Alice measures her half of a Bell pair. Can Bob tell, by measuring his half, whether she did?", a: "No. Bob's qubit alone is maximally mixed before and after; his outcomes are 50/50 either way. He sees the correlation only after they compare results by ordinary communication." },
    { q: "Why does CHSH > 2 rule out pre-agreed answers?", a: "If every outcome were fixed in advance for every setting, S would be a sum of ±1 products that can be shown never to exceed 2 in size. Quantum states reach 2√2, so no such list exists." },
    { q: "How many Bell pairs does it cost to teleport three qubits?", a: "Three, one per qubit, plus two classical bits per qubit (six bits in total)." },
    { q: "For cos θ|00⟩ + sin θ|11⟩, which θ in [0, π/4] gives concurrence 0.5?", a: "sin 2θ = 0.5, so 2θ = 30° and θ = 15°." },
  ],
  tryIt: [
    { label: "Entanglement Lab: Bell tests, the CHSH game, GHZ and W states", href: "/entanglement-visualizer" },
    { label: "Entanglement Measures Lab: concurrence, negativity and the PPT test", href: "/entanglement-measures-lab" },
    { label: "Bell Inequality Lab: CHSH and detection loopholes", href: "/bell-inequality-lab" },
    { label: "Two-qubit entanglement calculator", href: "/calculators/two-qubit-entanglement-calculator" },
    { label: "CHSH Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
    { label: "Lesson: entanglement", href: "/learn/entanglement" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Entanglement in action, “CHSH game”", note: "Opened 11 Dec 2026. CHSH stands for Clauser, Horne, Shimony and Holt (1969). Classical strategies win at most 3/4 of the time; the entangled strategy wins with probability cos²(π/8) = (2+√2)/4 ≈ 0.85, the quantum optimum first proved by Tsirelson. With S = 8p − 4 (a QuantumAtlas conversion), these are S = 2 and S = 2√2.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/chsh-game" },
    { label: "A. Fine, “The Einstein–Podolsky–Rosen argument in quantum theory”, Stanford Encyclopedia of Philosophy (Spring 2021 archive)", note: "Opened 11 Dec 2026. EPR, Physical Review 47, 777–780 (1935), argued the quantum description is incomplete; Schrödinger introduced the term entanglement in his response; Bell (1964) derived inequalities that quantum theory violates.", href: "https://plato.stanford.edu/archives/spr2021/entries/qt-epr/" },
    { label: "B. Hensen et al., “Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km”, arXiv:1508.05949 (Nature, 2015)", note: "Opened 11 Dec 2026. Closes the detection and locality loopholes and measures S = 2.42 ± 0.20 against the local bound S ≤ 2 over 245 trials.", href: "https://arxiv.org/abs/1508.05949" },
    { label: "Nobel Prize in Physics 2022, press release", note: "Opened 11 Dec 2026. Aspect, Clauser and Zeilinger, “for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science”.", href: "https://www.nobelprize.org/prizes/physics/2022/press-release/" },
    { label: "W. K. Wootters, “Entanglement of formation of an arbitrary state of two qubits”, arXiv:quant-ph/9709029 (Physical Review Letters 80, 2245, 1998)", note: "Opened 11 Dec 2026. Defines the concurrence C(ψ) = |⟨ψ|ψ̃⟩| for pure states and C(ρ) = max{0, λ₁ − λ₂ − λ₃ − λ₄} for mixed states, from 0 for product states to 1 for the singlet. For a pure state it equals 2|ad − bc| (QuantumAtlas derivation, checked in NumPy).", href: "https://arxiv.org/abs/quant-ph/9709029" },
    { label: "IBM Quantum Learning, Basics of quantum information: Entanglement in action, “Quantum teleportation”", note: "Opened 11 Dec 2026. Teleportation uses one e-bit (a shared Bell pair) and two bits of classical communication, and the e-bit is used up.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation" },
    { label: "R. de Wolf, “Quantum Computing: Lecture Notes”, arXiv:1907.09415", note: "Opened 11 Dec 2026. Chapter 1, Exercise 9: with a shared EPR pair, sending one qubit carries two classical bits (superdense coding); without entanglement one qubit gives at most one bit, a special case of Holevo's theorem.", href: "https://arxiv.org/abs/1907.09415" },
    { label: "QuantumAtlas worked-example check", note: "All numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
