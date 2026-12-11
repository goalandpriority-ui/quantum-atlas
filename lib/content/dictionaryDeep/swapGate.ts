import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const swapGate: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "SWAP exchanges the states of two qubits: |ab⟩ becomes |ba⟩. On basis states it leaves |00⟩ and |11⟩ alone and exchanges |01⟩ with |10⟩. It is linear, so it also swaps arbitrary superpositions and entangled parts: whatever state qubit A had, qubit B now has, and vice versa.",
      ],
      formula: [
        "SWAP |a, b⟩ = |b, a⟩",
        "matrix (00, 01, 10, 11) = [[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]]",
        "SWAP = CNOT₁₂ · CNOT₂₁ · CNOT₁₂",
        "SWAP = ½(I⊗I + X⊗X + Y⊗Y + Z⊗Z)",
      ],
    },
    {
      h: "Why SWAP matters: connectivity",
      p: [
        "Most hardware cannot apply a two-qubit gate between any pair of qubits. Superconducting chips connect each qubit to a few neighbours on a grid or heavy-hex lattice; neutral-atom and ion systems have different limits. When an algorithm needs a gate between qubits that are not connected, the compiler moves states next to each other with SWAPs, applies the gate, and may move them back.",
        "Since each SWAP usually costs three native two-qubit gates, routing can multiply a circuit's two-qubit gate count. Choosing which logical qubit sits on which physical qubit (the initial layout) and which SWAPs to insert (routing) is a hard optimisation problem, and good compilers save a large fraction of the error budget here. Trapped-ion and neutral-atom machines that can physically move qubits trade SWAP gates for transport time.",
      ],
    },
    {
      h: "Square root of SWAP and iSWAP",
      p: [
        "SWAP itself cannot create entanglement: it only relabels qubits. Its square root can. √SWAP applied twice is SWAP, and applied once it turns |01⟩ into an equal-weight entangled combination of |01⟩ and |10⟩. It arises naturally in spin qubits, where the exchange interaction between two electrons produces √SWAP when switched on for the right time, as proposed by Loss and DiVincenzo in 1998.",
        "iSWAP swaps |01⟩ and |10⟩ and adds a phase of i to each. It and its square root appear naturally in superconducting qubits coupled through an exchange-type interaction. Both are entangling, and either one with single-qubit gates is universal.",
      ],
    },
    {
      h: "The SWAP test",
      p: [
        "A controlled-SWAP (Fredkin gate) gives a way to compare two unknown states without learning them. Put an ancilla in |+⟩, apply a SWAP of the two states controlled by the ancilla, apply H to the ancilla, and measure it. The probability of 0 is (1 + |⟨a|b⟩|²)/2: it is 1 for identical states and ½ for orthogonal states. The test is used in quantum fingerprinting and in some quantum machine learning proposals to estimate overlaps.",
      ],
      formula: [
        "P(ancilla = 0) = (1 + |⟨a|b⟩|²) / 2",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Check SWAP = three CNOTs",
      setup: "Apply CNOT₁₂ (control 1, target 2), CNOT₂₁, CNOT₁₂ to |10⟩.",
      steps: [
        "CNOT₁₂: |10⟩ → |11⟩",
        "CNOT₂₁: |11⟩ → |01⟩",
        "CNOT₁₂: |01⟩ → |01⟩ (control is 0)",
        "Result |01⟩: the two qubits swapped",
      ],
      result: "The full 4 × 4 product was also checked numerically and equals the SWAP matrix.",
    },
    {
      title: "Routing cost on a line",
      setup: "Six qubits in a line, numbered 1 to 6. A CNOT is needed between qubits 1 and 6. Native CNOT fidelity is 0.99.",
      steps: [
        "Move qubit 1's state to position 5 to sit next to 6: 4 SWAPs",
        "4 SWAPs × 3 CNOTs = 12 CNOTs, plus the 1 CNOT wanted",
        "Estimated fidelity ≈ 0.99¹³ ≈ 0.878",
      ],
      result: "One long-range CNOT cost about 12% error instead of 1%. Placing interacting qubits close together pays off immediately.",
    },
    {
      title: "√SWAP entangles",
      setup: "Apply √SWAP to |01⟩.",
      steps: [
        "√SWAP|01⟩ = ((1 + i)/2)|01⟩ + ((1 − i)/2)|10⟩",
        "a = d = 0, b = (1 + i)/2, c = (1 − i)/2",
        "Concurrence = 2|ad − bc| = 2·|b|·|c| = 2 × 0.5 = 1",
      ],
      result: "Half a SWAP makes a maximally entangled state; a full SWAP makes none.",
    },
    {
      title: "SWAP test on |0⟩ and |+⟩",
      setup: "Compare |a⟩ = |0⟩ and |b⟩ = |+⟩ with the SWAP test.",
      steps: [
        "|⟨0|+⟩|² = ½",
        "P(0) = (1 + ½)/2 = 0.75",
      ],
      result: "A result of 0.75 tells you the overlap is ½ without measuring either state directly. Estimating it to ±0.01 needs on the order of thousands of runs.",
    },
  ],
  practice: [
    { q: "What does SWAP do to (|01⟩ + |10⟩)/√2?", a: "Nothing: swapping turns |01⟩ into |10⟩ and back, so the symmetric state is unchanged." },
    { q: "What does SWAP do to (|01⟩ − |10⟩)/√2?", a: "Multiplies it by −1. The singlet is antisymmetric under exchange." },
    { q: "Can SWAP create entanglement from a product state?", a: "No. SWAP|a⟩|b⟩ = |b⟩|a⟩, still a product state." },
    { q: "In a SWAP test, P(0) = 0.5. What does that tell you?", a: "The overlap |⟨a|b⟩|² = 0, so the states are orthogonal." },
    { q: "A SWAP costs 3 CNOTs at 99.5% fidelity. Estimate the SWAP fidelity.", a: "0.995³ ≈ 0.985." },
  ],
  tryIt: [
    { label: "Circuit Builder gate page for SWAP", href: "/circuit-builder/gates#swap" },
    { label: "Quantum Compiler Lab: routing and SWAP insertion", href: "/compiler-lab" },
    { label: "Spin Qubit Lab: exchange and square-root-of-SWAP", href: "/spin-qubit-lab" },
    { label: "Quantum Kernel Lab: overlaps between states", href: "/quantum-kernel-lab" },
    { label: "Dictionary: qubit connectivity", href: "/dictionary/qubit-connectivity" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "H. Buhrman, R. Cleve, J. Watrous and R. de Wolf, “Quantum fingerprinting”, arXiv:quant-ph/0102001 (Physical Review Letters 87, 167902, 2001)", note: "Opened 11 Dec 2026. Quantum fingerprints exponentially shorter than the strings, with a test that tells any two unknown fingerprints apart with high probability.", href: "https://arxiv.org/abs/quant-ph/0102001" },
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Limitations on quantum information”", note: "Opened 11 Dec 2026. States that differ by a global phase are equivalent, while relative phase matters; the no-cloning theorem; non-orthogonal states cannot be discriminated perfectly, and a CNOT copies standard basis states.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information" },
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots” (1998)", note: "√SWAP from the exchange interaction.", href: "/research/loss-divincenzo-spin-qubits-quantum-dots-1998" },
    { label: "QuantumAtlas worked-example check", note: "All matrices and numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
