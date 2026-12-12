import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const ghzState: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "The Greenberger–Horne–Zeilinger (GHZ) state of n qubits is an equal superposition of all qubits 0 and all qubits 1. For two qubits it is the Bell state Φ⁺; for three or more it is a genuinely multi-party entangled state. Measuring any one qubit in the Z basis instantly fixes all the others to the same value.",
      ],
      formula: [
        "|GHZₙ⟩ = (|00…0⟩ + |11…1⟩)/√2",
        "stabilizers (n = 3):  XXX,  Z₁Z₂,  Z₂Z₃",
      ],
    },
    {
      h: "Preparation",
      p: [
        "Apply H to the first qubit, then CNOTs from it (or along a chain) to every other qubit. A linear chain needs n − 1 CNOTs in depth n − 1; a tree-shaped fan-out reaches depth about log₂ n when connectivity allows. Because it is so simple to write down and so sensitive to errors, GHZ preparation is a standard benchmark of multi-qubit control. When a group reports a large GHZ state, check the reported fidelity: a fidelity above ½ is the usual test that the state is genuinely n-qubit entangled.",
      ],
    },
    {
      h: "Bell's theorem without inequalities",
      p: [
        "For three qubits, GHZ found a contradiction with local hidden variables that needs no statistics. The GHZ state has XXX = +1, while XYY, YXY and YYX each equal −1. If each qubit carried predetermined values x_i, y_i = ±1, multiplying the last three equations would give x₁x₂x₃·(y₁y₂y₃)² = −1, so x₁x₂x₃ = −1, contradicting XXX = +1. A single run in the XXX setting is enough, in principle, to rule out local hidden variables. This is known as the GHZ argument.",
      ],
    },
    {
      h: "Fragility and uses",
      list: [
        "Losing or measuring one qubit destroys all the entanglement: the remaining qubits are left in a classical mixture of 00…0 and 11…1.",
        "Phase errors on any qubit flip the relative sign, and the coherence decays about n times faster than for one qubit under independent dephasing.",
        "That same sensitivity is useful in metrology: an n-qubit GHZ state picks up phase n times faster, reaching the Heisenberg limit in ideal conditions.",
        "Quantum secret sharing and conference key agreement use GHZ states among several parties.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Build a 3-qubit GHZ state",
      setup: "H on qubit 1, CNOT 1→2, CNOT 2→3, starting from |000⟩.",
      steps: [
        "After H: (|000⟩ + |100⟩)/√2",
        "After CNOT 1→2: (|000⟩ + |110⟩)/√2",
        "After CNOT 2→3: (|000⟩ + |111⟩)/√2",
      ],
      result: "Two CNOTs, depth 3. Measurements give only 000 or 111.",
    },
    {
      title: "The four parity values",
      setup: "Compute ⟨XXX⟩, ⟨XYY⟩, ⟨YXY⟩, ⟨YYX⟩ for the 3-qubit GHZ state.",
      steps: [
        "⟨XXX⟩ = +1",
        "⟨XYY⟩ = ⟨YXY⟩ = ⟨YYX⟩ = −1",
        "Local values would need x₁x₂x₃ = (−1)³ / (y₁y₂y₃)² = −1, contradicting +1",
      ],
      result: "Quantum predictions differ from every local hidden-variable model with certainty, not just on average.",
    },
    {
      title: "Losing one qubit",
      setup: "Trace out qubit 3 of the GHZ state and test the remaining pair for entanglement.",
      steps: [
        "Remaining state: ½(|00⟩⟨00| + |11⟩⟨11|), a classical mixture",
        "Concurrence = 0",
      ],
      result: "No entanglement left between qubits 1 and 2. Compare the W state, which keeps some.",
    },
    {
      title: "Phase sensitivity",
      setup: "Each qubit of an n-qubit GHZ state gets a phase φ = 0.01 rad. How big is the relative phase?",
      steps: [
        "|11…1⟩ picks up nφ, |00…0⟩ picks up nothing",
        "n = 10: relative phase 0.1 rad; n = 100: 1 rad",
      ],
      result: "Signal grows with n, which helps sensing, but noise phases also add up, which is why large GHZ states are hard to keep.",
    },
    {
      title: "How fast a GHZ state dephases",
      setup: "Each qubit's coherence decays as e^(−t/T₂) independently. Compare one qubit with a 10-qubit GHZ state at t = 0.1·T₂.",
      steps: [
        "One qubit: e^(−0.1) ≈ 0.905",
        "10-qubit GHZ: the |0…0⟩–|1…1⟩ coherence decays as e^(−10t/T₂) = e^(−1) ≈ 0.368",
      ],
      result: "The GHZ coherence fades 10 times faster. Large GHZ states need very good qubits or error correction.",
    },
    {
      title: "Parity oscillations as a fidelity test",
      setup: "Measure every qubit of an ideal n-qubit GHZ state along the axis cos φ·X + sin φ·Y and multiply the ±1 results. The average parity is cos(nφ).",
      steps: [
        "n = 3, φ = 20°: cos(60°) = 0.5",
        "n = 4, φ = 22.5°: cos(90°) = 0",
        "Scanning φ gives fringes n times faster than for one qubit; their contrast, with the 000/111 populations, gives the fidelity",
      ],
      result: "Experiments use these parity fringes to certify GHZ states. Noise shows up as reduced fringe contrast.",
    },
  ],
  practice: [
    { q: "For an ideal 5-qubit GHZ state, what average parity do you expect at φ = 36°?", a: "cos(5 × 36°) = cos(180°) = −1." },
    { q: "What is the 2-qubit GHZ state?", a: "The Bell state Φ⁺ = (|00⟩ + |11⟩)/√2." },
    { q: "How many CNOTs to prepare an n-qubit GHZ state with a chain?", a: "n − 1." },
    { q: "If qubit 1 of a GHZ state is measured as 1, what is the state of the rest?", a: "All 1s: |11…1⟩." },
    { q: "Is the GHZ state a stabilizer state?", a: "Yes; for 3 qubits it is stabilized by XXX, Z₁Z₂ and Z₂Z₃." },
    { q: "What fidelity is the usual threshold for certifying genuine n-qubit GHZ entanglement?", a: "Above ½." },
  ],
  tryIt: [
    { label: "Circuit Builder: build GHZ states of growing size", href: "/circuit-builder" },
    { label: "Entanglement Lab", href: "/entanglement-visualizer" },
    { label: "Quantum Metrology Lab: GHZ-enhanced phase estimation", href: "/quantum-metrology-lab" },
    { label: "Dictionary: W state", href: "/dictionary/w-state" },
    { label: "Dictionary: Bell inequality", href: "/dictionary/bell-inequality" },
  ],
  sources: [
    { label: "D. M. Greenberger, M. A. Horne and A. Zeilinger, “Going beyond Bell's theorem”, arXiv:0712.0921 (posted 2007)", note: "Opened 12 Dec 2026. Shows that for three or more entangled particles, deterministic local models fail even for outcomes that quantum mechanics predicts with certainty, without inequalities.", href: "https://arxiv.org/abs/0712.0921" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "O. Gühne and G. Tóth, “Entanglement detection”, arXiv:0811.2803 (Physics Reports 474, 1, 2009)", note: "Opened 12 Dec 2026. Section 2.5.1 (Eqs. 28–29): the projector witness W = α·1 − |ψ⟩⟨ψ| detects entanglement when α is the largest squared Schmidt coefficient. For the GHZ state α = ½, so fidelity above ½ certifies entanglement (QuantumAtlas evaluation).", href: "https://arxiv.org/abs/0811.2803" },
    { label: "QuantumAtlas worked-example check", note: "Expectation values and the reduced state recomputed in NumPy on 8 December 2026." },
  ],
};
