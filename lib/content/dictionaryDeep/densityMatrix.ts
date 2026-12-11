import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const densityMatrix: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "Why state vectors are not enough",
      p: [
        "A state vector |ψ⟩ describes a system whose preparation is known exactly. Real situations often involve uncertainty of an ordinary, classical kind: a source that emits |0⟩ half the time and |+⟩ the other half, a qubit whose phase has been randomised by noise, or one half of an entangled pair. None of these can be written as a single |ψ⟩. The density matrix (or density operator) ρ handles all of them in one object.",
        "For a pure state, ρ = |ψ⟩⟨ψ|. For an ensemble in which state |ψᵢ⟩ is prepared with probability pᵢ, ρ = Σ pᵢ|ψᵢ⟩⟨ψᵢ|. Every measurement probability and expectation value can be computed from ρ alone, so two ensembles with the same ρ cannot be told apart by any experiment.",
      ],
      formula: [
        "ρ = Σᵢ pᵢ |ψᵢ⟩⟨ψᵢ|",
        "P(outcome k) = Tr(Πₖ ρ),   ⟨A⟩ = Tr(A ρ)",
        "ρ ≥ 0,   Tr ρ = 1,   ρ = ρ†",
      ],
    },
    {
      h: "Reading a one-qubit density matrix",
      p: [
        "For a qubit, ρ is a 2 × 2 matrix. The diagonal entries are the probabilities of 0 and 1 in a Z measurement (the 'populations'). The off-diagonal entries (the 'coherences') record how much definite relative phase exists between |0⟩ and |1⟩. Noise that randomises phase (dephasing) shrinks the coherences without touching the populations; relaxation moves population from |1⟩ to |0⟩.",
        "Every qubit density matrix can be written with the Bloch vector r = (x, y, z), where x = ⟨X⟩, y = ⟨Y⟩, z = ⟨Z⟩. Pure states have |r| = 1 and sit on the surface of the Bloch sphere; mixed states sit inside; the maximally mixed state I/2 sits at the centre.",
      ],
      formula: [
        "ρ = ½ (I + xX + yY + zZ)",
        "ρ = [[ (1+z)/2 , (x − iy)/2 ], [ (x + iy)/2 , (1−z)/2 ]]",
      ],
    },
    {
      h: "Purity and entropy",
      p: [
        "Purity Tr(ρ²) equals 1 for a pure state and 1/d for the maximally mixed state in dimension d (½ for a qubit). For a qubit it is (1 + |r|²)/2. The von Neumann entropy S(ρ) = −Tr(ρ log₂ ρ), computed from the eigenvalues, is 0 for pure states and log₂ d for the maximally mixed state. For a part of an entangled pure state it measures how entangled that part is.",
      ],
      formula: [
        "purity = Tr(ρ²)",
        "S(ρ) = −Σ λᵢ log₂ λᵢ   (λᵢ = eigenvalues of ρ)",
      ],
    },
    {
      h: "Mixtures versus superpositions",
      p: [
        "A 50/50 mixture of |0⟩ and |1⟩ and the superposition |+⟩ give identical results in the Z basis, but they are different states. In the X basis |+⟩ always gives +, while the mixture gives + or − at random. The density matrices show the difference: the mixture is I/2, with zero coherences, while |+⟩⟨+| has off-diagonal entries of ½.",
      ],
      table: {
        head: ["State", "ρ", "Purity", "P(+) in X basis"],
        rows: [
          ["|+⟩", "[[½, ½], [½, ½]]", "1", "1"],
          ["50/50 mix of |0⟩, |1⟩", "[[½, 0], [0, ½]]", "0.5", "0.5"],
          ["50/50 mix of |0⟩, |+⟩", "[[0.75, 0.25], [0.25, 0.25]]", "0.75", "0.75"],
        ],
      },
    },
    {
      h: "Partial trace: the state of a part",
      p: [
        "When a system AB is in a state ρ_AB, the state of A alone is found by the partial trace over B: ρ_A = Tr_B(ρ_AB). It is the only rule that gives correct predictions for measurements on A alone. For a Bell pair, ρ_A = I/2 even though the whole pair is pure. This is how density matrices describe decoherence: a qubit that gets entangled with its environment looks mixed when the environment is traced out, even if the global state is pure.",
      ],
    },
    {
      h: "Comparing states",
      list: [
        "Fidelity F(ρ, σ): for a pure target |ψ⟩ it is ⟨ψ|ρ|ψ⟩, the probability that ρ passes a test for |ψ⟩.",
        "Trace distance D(ρ, σ) = ½ Tr|ρ − σ|: the maximum advantage over a coin flip in telling the two states apart with one measurement. For pure states D = √(1 − |⟨ψ|φ⟩|²).",
        "Hardware reports often quote state fidelity from tomography, which reconstructs ρ from many measurements in different bases.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Density matrix of a mixed source",
      setup: "A source emits |0⟩ or |+⟩ with probability ½ each. Find ρ, its Bloch vector, purity, eigenvalues and entropy.",
      steps: [
        "|0⟩⟨0| = [[1, 0], [0, 0]],  |+⟩⟨+| = [[½, ½], [½, ½]]",
        "ρ = ½(sum) = [[0.75, 0.25], [0.25, 0.25]]",
        "Bloch vector: x = 2·0.25 = 0.5, y = 0, z = 0.75 − 0.25 = 0.5",
        "Purity = (1 + 0.25 + 0.25)/2 = 0.75",
        "Eigenvalues ≈ 0.854 and 0.146; entropy ≈ 0.601 bits",
      ],
      result: "The state sits inside the Bloch sphere at length |r| ≈ 0.707. No single pure state reproduces its statistics.",
    },
    {
      title: "One half of a Bell pair",
      setup: "Take Φ⁺ = (|00⟩ + |11⟩)/√2 and trace out the second qubit.",
      steps: [
        "ρ_AB = ½(|00⟩⟨00| + |00⟩⟨11| + |11⟩⟨00| + |11⟩⟨11|)",
        "Tracing out B keeps only terms where B's bra and ket match: ½(|0⟩⟨0| + |1⟩⟨1|)",
        "ρ_A = I/2, entropy 1 bit",
      ],
      result: "The pair is pure, each half is maximally mixed. One bit of entropy means one bit of entanglement.",
    },
    {
      title: "Dephasing in numbers",
      setup: "A qubit starts in |+⟩. Pure dephasing multiplies the coherences by e^(−t/T₂). Find ρ and P(+) after t = T₂.",
      steps: [
        "Coherence = ½ · e^(−1) ≈ 0.184",
        "ρ = [[0.5, 0.184], [0.184, 0.5]]",
        "P(+) = ½ + coherence ≈ 0.684",
      ],
      result: "Z-basis results are unchanged at 50/50, but the X-basis signal has dropped from 1 to 0.684. Dephasing is invisible to Z measurements.",
    },
    {
      title: "How distinguishable are |0⟩ and |+⟩?",
      setup: "Find the trace distance between |0⟩ and |+⟩.",
      steps: [
        "|⟨0|+⟩|² = ½",
        "D = √(1 − ½) ≈ 0.707",
        "Best single-shot success probability = ½(1 + D) ≈ 0.854",
      ],
      result: "Even the best measurement mistakes these two states about 15% of the time.",
    },
  ],
  practice: [
    { q: "Is ρ = [[0.5, 0.5], [0.5, 0.5]] pure or mixed?", a: "Pure. It equals |+⟩⟨+| and has purity 1." },
    { q: "Can a diagonal entry of ρ be negative?", a: "No. Diagonal entries are probabilities, and ρ is positive semidefinite." },
    { q: "A qubit has Bloch vector (0, 0, 0.6). What are ρ and its purity?", a: "ρ = diag(0.8, 0.2), purity = 0.64 + 0.04 = 0.68." },
    { q: "Two different ensembles give the same ρ. Can any measurement tell them apart?", a: "No. All measurement statistics depend only on ρ." },
    { q: "What is the entropy of the maximally mixed state of 3 qubits?", a: "log₂ 8 = 3 bits." },
  ],
  tryIt: [
    { label: "Bloch Sphere: see mixed states inside the sphere", href: "/bloch-sphere" },
    { label: "Decoherence T1/T2 Lab: watch coherences decay under dephasing", href: "/decoherence-t1-t2-lab" },
    { label: "Two-qubit entanglement calculator: reduced states and concurrence", href: "/calculators/two-qubit-entanglement-calculator" },
    { label: "Entanglement Lab: partial trace of a Bell pair", href: "/entanglement-visualizer" },
    { label: "Dictionary: decoherence", href: "/dictionary/decoherence" },
  ],
  sources: [
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Bloch sphere”", note: "Opened 11 Dec 2026. The parametrisation cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩, the poles and equator points, orthogonal states as antipodal points, mixed states inside the Bloch ball with I/2 at the centre, and the Pauli expansion that gives the Bloch vector.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/bloch-sphere" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "QuantumAtlas worked-example check", note: "All matrices, eigenvalues and entropies on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
