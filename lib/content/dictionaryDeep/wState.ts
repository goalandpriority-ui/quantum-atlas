import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const wState: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "The W state of n qubits is an equal superposition of all the basis states with exactly one qubit in |1⟩. For three qubits it is (|001⟩ + |010⟩ + |100⟩)/√3. Measuring all qubits always finds exactly one 1, at a random position. Wolfgang Dür, Guifré Vidal and Ignacio Cirac showed in 2000 that it is a fundamentally different kind of three-qubit entanglement from the GHZ state.",
      ],
      formula: [
        "|Wₙ⟩ = (|10…0⟩ + |01…0⟩ + … + |00…1⟩)/√n",
      ],
    },
    {
      h: "Two inequivalent kinds of three-qubit entanglement",
      p: [
        "Dür, Vidal and Cirac asked which states can be converted into which using local operations and classical communication, even with only some probability of success (SLOCC). For three qubits, every genuinely entangled pure state falls into exactly one of two classes: GHZ-type or W-type. No local procedure turns a W state into a GHZ state or the other way round, even probabilistically. So 'how entangled' is not a single number for three or more qubits; there are different kinds.",
      ],
    },
    {
      h: "Robust where GHZ is fragile",
      p: [
        "If one qubit of a GHZ state is lost, the others are left unentangled. If one qubit of a W state is lost, the remaining pair is still entangled. For three qubits the leftover pair has concurrence 2/3. This robustness against particle loss makes W states attractive for some networking and memory proposals. The trade-off is that W states do not give the all-or-nothing GHZ contradiction with local hidden variables, and they are not stabilizer states, so they are harder to prepare and verify with Clifford circuits.",
      ],
      table: {
        head: ["Property (3 qubits)", "GHZ", "W"],
        rows: [
          ["Measurement outcomes in Z", "000 or 111", "001, 010 or 100"],
          ["Entanglement left after losing one qubit", "None (concurrence 0)", "Concurrence 2/3"],
          ["Stabilizer state?", "Yes", "No"],
          ["Natural physical source", "Fan-out of CNOTs", "A single excitation shared among several systems"],
        ],
      },
    },
    {
      h: "Where W states appear naturally",
      p: [
        "A single photon spread over several paths, or a single excitation shared among atoms in an ensemble, is naturally in a W-type state. Quantum memories based on atomic ensembles store light as exactly this kind of collective excitation, and the 'Dicke states' with k excitations generalise it.",
      ],
    },
    {
      h: "Preparing a W state",
      p: [
        "A W state is not a stabilizer state, so it cannot be made with Clifford gates alone. A simple three-qubit recipe uses one rotation per 'decision': rotate qubit 1 so that it is 1 with probability 1/3 (Ry by about 70.5°); if qubit 1 is 0, rotate qubit 2 to an even split (a controlled Ry(90°)); finally, set qubit 3 to 1 exactly when neither of the first two is 1, using an X followed by CNOTs from qubits 1 and 2. The same idea extends to n qubits with angles chosen so that each remaining position gets an equal share.",
        "Losing one qubit from an n-qubit W state leaves each remaining pair with concurrence 2/n, so the pairwise entanglement thins out as the state grows, but it never vanishes the way it does for GHZ.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Losing one qubit",
      setup: "Trace out qubit 3 of the 3-qubit W state.",
      steps: [
        "Terms with qubit 3 = 0: (|01⟩ + |10⟩)/√3 → weight 2/3, which is the Bell state Ψ⁺",
        "Term with qubit 3 = 1: |00⟩/√3 → weight 1/3",
        "Reduced state: (2/3)|Ψ⁺⟩⟨Ψ⁺| + (1/3)|00⟩⟨00|",
        "Concurrence = 2/3",
      ],
      result: "Still entangled, unlike GHZ. The same holds whichever qubit is lost.",
    },
    {
      title: "Measuring one qubit",
      setup: "Measure qubit 1 of the 3-qubit W state in Z.",
      steps: [
        "Result 1 with probability 1/3: the others are |00⟩ (no entanglement)",
        "Result 0 with probability 2/3: the others are (|01⟩ + |10⟩)/√2, a Bell state",
      ],
      result: "Two times out of three you are left with a perfect Bell pair.",
    },
    {
      title: "Outcome statistics",
      setup: "List all outcomes for the 4-qubit W state.",
      steps: [
        "Outcomes 1000, 0100, 0010, 0001, each with probability 1/4",
        "Never 0000, never two or more 1s",
      ],
      result: "Hamming weight is always exactly 1: a handy sanity check when testing a W-state circuit on hardware.",
    },
    {
      title: "Check the preparation circuit",
      setup: "Run the three-step recipe above starting from |000⟩.",
      steps: [
        "After Ry(70.5°) on qubit 1: √(2/3)|000⟩ + √(1/3)|100⟩",
        "After controlled-Ry(90°) on qubit 2 (control qubit 1 = 0): √(1/3)|000⟩ + √(1/3)|010⟩ + √(1/3)|100⟩",
        "X on qubit 3, then CNOT 1→3 and CNOT 2→3: qubit 3 ends at 1 only in the |000⟩ branch",
        "Result: (|001⟩ + |010⟩ + |100⟩)/√3",
      ],
      result: "Simulated amplitudes are 0.577 on each of the three states, exactly 1/√3.",
    },
    {
      title: "Pairwise entanglement in a 4-qubit W state",
      setup: "Trace out two qubits of the 4-qubit W state and compute the concurrence of the remaining pair.",
      steps: [
        "Expected from the formula: 2/n = 2/4 = 0.5",
        "Numerical check: concurrence = 0.5",
      ],
      result: "Every pair keeps some entanglement, but less as n grows.",
    },
  ],
  practice: [
    { q: "What is the pairwise concurrence in a 5-qubit W state?", a: "2/5 = 0.4." },
    { q: "Write the 3-qubit W state.", a: "(|001⟩ + |010⟩ + |100⟩)/√3." },
    { q: "Can a W state be turned into a GHZ state by local operations?", a: "No, not even with some probability of success." },
    { q: "Which state keeps entanglement after losing one qubit, GHZ or W?", a: "W." },
    { q: "Is the W state a stabilizer state?", a: "No." },
    { q: "What is P(measured Hamming weight = 1) for any W state?", a: "1." },
  ],
  tryIt: [
    { label: "Circuit Builder: prepare a W state with rotations and CNOTs", href: "/circuit-builder" },
    { label: "Entanglement measures lab", href: "/entanglement-measures-lab" },
    { label: "Two-qubit entanglement calculator: concurrence of the leftover pair", href: "/calculators/two-qubit-entanglement-calculator" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
  ],
  sources: [
    { label: "W. Dür, G. Vidal and J. I. Cirac, “Three qubits can be entangled in two inequivalent ways”, arXiv:quant-ph/0005115 (Physical Review A 62, 062314, 2000)", note: "Opened 12 Dec 2026. Pure three-qubit states have two inequivalent kinds of genuine three-party entanglement, represented by the GHZ and W states (neither can be turned into the other by local operations, even with some probability). The W state keeps maximal two-qubit entanglement when any one qubit is traced out.", href: "https://arxiv.org/abs/quant-ph/0005115" },
    { label: "W. K. Wootters, “Entanglement of formation of an arbitrary state of two qubits”, arXiv:quant-ph/9709029 (Physical Review Letters 80, 2245, 1998)", note: "Opened 11 Dec 2026. Defines the concurrence C(ψ) = |⟨ψ|ψ̃⟩| for pure states and C(ρ) = max{0, λ₁ − λ₂ − λ₃ − λ₄} for mixed states, from 0 for product states to 1 for the singlet. For a pure state it equals 2|ad − bc| (QuantumAtlas derivation, checked in NumPy).", href: "https://arxiv.org/abs/quant-ph/9709029" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "QuantumAtlas worked-example check", note: "Reduced states and concurrence recomputed in NumPy on 8 December 2026." },
  ],
};
