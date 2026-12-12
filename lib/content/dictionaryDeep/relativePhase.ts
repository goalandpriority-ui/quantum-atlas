import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const relativePhase: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "In a superposition α|0⟩ + β|1⟩ each amplitude is a complex number with a size and an angle. The relative phase is the difference between the angles of β and α. Multiplying the whole state by a common factor changes both angles together (a global phase) and leaves the relative phase alone. The relative phase is physical: it changes what you see in some measurements, even though it never shows up in the probabilities of the basis you wrote the state in.",
      ],
      formula: [
        "|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩",
        "φ = relative phase = azimuthal angle on the Bloch sphere",
        "equal weights:  P(+) = cos²(φ/2),  P(+i) = (1 + sin φ)/2",
      ],
    },
    {
      h: "Invisible in one basis, decisive in another",
      p: [
        "States |+⟩ = (|0⟩ + |1⟩)/√2 and |−⟩ = (|0⟩ − |1⟩)/√2 differ only in relative phase (0 versus π). Measured in the Z basis they give identical 50/50 statistics. Measured in the X basis, |+⟩ always gives + and |−⟩ always gives −. They are as different as two qubit states can be (orthogonal), even though no Z-basis experiment can tell them apart.",
        "Quantum algorithms work by putting information into relative phases (oracles mark answers with a minus sign, phase estimation encodes an eigenvalue as a phase) and then converting phases into probabilities with Hadamards or a quantum Fourier transform. Dephasing noise attacks exactly this: it randomises φ, so the X- and Y-basis information fades while Z-basis populations look perfectly healthy.",
      ],
    },
    {
      h: "Gates that change it",
      table: {
        head: ["Gate", "Change in φ", "Bloch-sphere picture"],
        rows: [
          ["Z", "+π", "Half turn about z"],
          ["S", "+π/2", "Quarter turn about z"],
          ["T", "+π/4", "Eighth turn about z"],
          ["Rz(λ) or phase gate P(λ)", "+λ", "Turn by λ about z"],
          ["H", "Not a pure phase change: swaps the roles of Z and X", "Half turn about the x+z diagonal"],
        ],
      },
    },
    {
      h: "Relative phases between many-qubit terms",
      p: [
        "With several qubits, relative phases sit between whole basis states, and they can carry entanglement. The Bell states Φ⁺ = (|00⟩ + |11⟩)/√2 and Φ⁻ = (|00⟩ − |11⟩)/√2 differ only in the relative phase of |11⟩, yet they are orthogonal. A controlled-Z gate does nothing but put a −1 on |11⟩, and that one sign is enough to turn the product state |+⟩|+⟩ into a maximally entangled state.",
        "Some relative phases can be removed by gates on single qubits (a phase only on terms where qubit 2 is 1 is just a Z-type rotation of qubit 2), while others, like the CZ sign, cannot. Whether a phase pattern can be undone locally is one way to tell whether it encodes entanglement.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Same Z statistics, different X statistics",
      setup: "Compare |+⟩ and (|0⟩ + i|1⟩)/√2 (φ = π/2).",
      steps: [
        "Z basis: both give P(0) = P(1) = 0.5",
        "X basis: |+⟩ gives P(+) = 1; the φ = π/2 state gives P(+) = cos²(π/4) = 0.5",
        "Y basis: |+⟩ gives P(+i) = 0.5; the φ = π/2 state gives P(+i) = 1",
      ],
      result: "Three measurement bases are needed to pin down a qubit state; tomography relies on this.",
    },
    {
      title: "Converting phase into probability",
      setup: "Prepare |+⟩, apply Rz-type phase φ = π/3, then H, then measure Z.",
      steps: [
        "State before H: (|0⟩ + e^(iπ/3)|1⟩)/√2",
        "After H: P(0) = cos²(π/6) = 0.75",
      ],
      result: "A Ramsey sequence: phase becomes a measurable bias. Scanning φ traces out interference fringes.",
    },
    {
      title: "Dephasing in numbers",
      setup: "A qubit in |+⟩ has its relative phase randomised so that the average of e^(iφ) is 0.6. What is P(+)?",
      steps: [
        "P(+) = (1 + Re⟨e^(iφ)⟩)/2 = (1 + 0.6)/2 = 0.8",
        "Z-basis probabilities remain 0.5 / 0.5",
      ],
      result: "Only X- and Y-basis measurements reveal the loss of coherence; this is how T₂ is measured.",
    },
    {
      title: "One sign creates entanglement",
      setup: "Apply CZ to |+⟩|+⟩.",
      steps: [
        "|+⟩|+⟩ = ½(|00⟩ + |01⟩ + |10⟩ + |11⟩)",
        "CZ flips the sign of |11⟩: ½(|00⟩ + |01⟩ + |10⟩ − |11⟩)",
        "c₀₀c₁₁ − c₀₁c₁₀ = −¼ − ¼ = −½, concurrence 1",
      ],
      result: "Z-basis statistics are still uniform (25% each), but the pair is now maximally entangled. The relative phase holds all of it.",
    },
    {
      title: "Recovering φ from two measurements",
      setup: "An equal-weight qubit state has unknown φ. Measurements give P(+) = 0.75 in the X basis and P(+i) ≈ 0.933 in the Y basis.",
      steps: [
        "P(+) = (1 + cos φ)/2 ⇒ cos φ = 0.5",
        "P(+i) = (1 + sin φ)/2 ⇒ sin φ ≈ 0.866",
        "Both together give φ = 60°. The X result alone would also allow φ = −60°",
      ],
      result: "Two bases are needed to fix the sign of the relative phase. This is the reasoning behind qubit tomography.",
    },
  ],
  practice: [
    { q: "What do Φ⁺ and Φ⁻ differ in?", a: "Only the relative phase of |11⟩ (+ versus −)." },
    { q: "What relative phase does |−⟩ have?", a: "π (a minus sign on |1⟩)." },
    { q: "Do Z gates change Z-basis probabilities?", a: "No; they only change the relative phase." },
    { q: "Are |0⟩ + |1⟩ and −|0⟩ − |1⟩ (normalised) different states?", a: "No. They differ by a global phase of −1; the relative phase is the same." },
    { q: "What is P(+) for equal weights and φ = π/2?", a: "cos²(π/4) = 0.5." },
    { q: "Which noise process attacks relative phase specifically?", a: "Dephasing (characterised by T₂)." },
  ],
  tryIt: [
    { label: "Bloch Sphere: rotate φ and watch the state circle the equator", href: "/bloch-sphere" },
    { label: "Circuit Builder: H, phase gate, H", href: "/circuit-builder" },
    { label: "Decoherence T1/T2 Lab: phase loss over time", href: "/decoherence-t1-t2-lab" },
    { label: "Dictionary: global phase", href: "/dictionary/global-phase" },
    { label: "Dictionary: quantum interference", href: "/dictionary/quantum-interference" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Limitations on quantum information”", note: "Opened 11 Dec 2026. States that differ by a global phase are equivalent, while relative phase matters; the no-cloning theorem; non-orthogonal states cannot be discriminated perfectly, and a CNOT copies standard basis states.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "The Nobel Prize in Physics 1989, summary page (nobelprize.org)", note: "Opened 12 Dec 2026. Norman F. Ramsey received half the prize “for the invention of the separated oscillatory fields method and its use in the hydrogen maser and other atomic clocks”.", href: "https://www.nobelprize.org/prizes/physics/1989/summary/" },
    { label: "QuantumAtlas worked-example check", note: "Probabilities recomputed in NumPy on 8 December 2026." },
  ],
};
