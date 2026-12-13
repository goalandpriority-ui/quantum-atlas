import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const stinespringDilation: DictionaryTerm = {
  slug: "stinespring-dilation",
  term: "Stinespring Dilation",
  shortDefinition: "The theorem that every quantum channel can be realised by attaching an environment in a fixed state, applying one unitary to system and environment together, and discarding the environment: E(ρ) = Tr_env[U(ρ ⊗ |0⟩⟨0|)U†].",
  category: "Math Foundations",
  definition: "Stinespring dilation says that noise is never fundamental: every noisy process is a perfectly reversible unitary on a larger system, seen from inside a smaller one. To build any quantum channel, attach an environment that starts in a known state, let it interact with the system through some unitary, and then ignore it. What remains on the system is the channel. This is the formal version of the picture behind decoherence, and it is also a practical recipe: on a quantum computer, any channel can be implemented with ancilla qubits, a unitary circuit and a reset.",
  technicalDefinition: "For every completely positive, trace-preserving map E: L(H_A) → L(H_B) there is an environment H_E and an isometry V: H_A → H_B ⊗ H_E with E(ρ) = Tr_E(VρV†). The minimal environment dimension equals the Kraus rank, at most d_A d_B. In terms of Kraus operators, V = Σ_i K_i ⊗ |i⟩_E. Equivalently, with an environment initialised in |0⟩_E, there is a unitary U on A ⊗ E with E(ρ) = Tr_E[U(ρ ⊗ |0⟩⟨0|)U†] (for d_A = d_B). Dilations are unique up to an isometry on the environment. The complementary channel E^c(ρ) = Tr_B(VρV†) describes what the environment receives.",
  analogy: "Imagine a conversation in a busy café. From the point of view of the two people talking, words get lost and garbled: a noisy channel. From the point of view of the whole café, including every passing sound wave and every listener, nothing is lost; information just spreads around. Stinespring dilation says every quantum noise process can be viewed this second way.",
  useCases: [
    "Implementing non-unitary channels on hardware with ancillas and reset",
    "Explaining decoherence as entanglement with the environment",
    "Analysing what an eavesdropper or environment learns (the complementary channel)",
    "Proving properties of channels, such as monotonicity of fidelity and entropy",
  ],
  relatedTerms: [
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "purification", term: "Purification" },
    { slug: "decoherence", term: "Decoherence" },
    { slug: "ancilla-qubit", term: "Ancilla Qubit" },
    { slug: "unitary-operator", term: "Unitary Operator" },
  ],
  misconceptions: [
    "The environment in a dilation is not necessarily the physical environment. It is the smallest system that reproduces the channel; the real environment may be vastly larger.",
    "Dilation does not make noise reversible in practice. The information goes into the environment, and recovering it would require control over the environment.",
    "The dilation is not unique. Any unitary acting on the environment afterwards gives another valid dilation of the same channel.",
  ],
  comparison: [
    "Stinespring dilation versus Kraus representation: the Kraus operators are the blocks of the dilation isometry, K_i = ⟨i|_E V. Measuring the environment in its basis picks out one Kraus branch.",
    "Stinespring dilation versus purification: purification extends a mixed state to a pure state; Stinespring extends a channel to an isometry. Applied together, a purified input passing through a dilated channel stays pure overall.",
    "Stinespring dilation versus Naimark dilation: Naimark realises a POVM as a projective measurement on a larger system; Stinespring realises a channel as a unitary on a larger system. Both are ways of adding an ancilla to make things ideal.",
    "Channel versus complementary channel: the channel is what the receiver gets; the complementary channel is what the environment gets. If the complementary channel is nearly useless, the main channel keeps quantum information well.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Form", value: "E(ρ) = Tr_E[U(ρ ⊗ |0⟩⟨0|)U†]" },
    { label: "Isometry from Kraus", value: "V = Σ K_i ⊗ |i⟩_E" },
    { label: "Environment size", value: "Kraus rank; at most d² for a d-dimensional channel" },
    { label: "Qubit channel", value: "At most 2 environment qubits" },
  ],
  article: [
    {
      h: "From Kraus operators to a unitary",
      p: [
        "Given Kraus operators K₁ … K_m, define V|ψ⟩ = Σ_i K_i|ψ⟩ ⊗ |i⟩_E. The completeness condition Σ K_i†K_i = I says exactly that V preserves inner products, so V is an isometry. Tracing out the environment removes the cross terms between different |i⟩_E and leaves Σ K_i ρ K_i†, the channel. Any isometry can be extended to a unitary on the system plus an environment that starts in |0⟩_E, so the channel is a unitary circuit followed by discarding the environment.",
        "For a qubit, at most four Kraus operators are needed, so two environment qubits always suffice. Many common channels need only one: amplitude damping and dephasing each have two Kraus operators.",
      ],
      formula: [
        "V = Σ_i K_i ⊗ |i⟩_E,   V†V = Σ K_i†K_i = I",
        "E(ρ) = Tr_E(VρV†) = Σ_i K_i ρ K_i†",
        "E^c(ρ) = Tr_B(VρV†) = Σ_ij Tr(K_i ρ K_j†) |i⟩⟨j|_E",
      ],
    },
    {
      h: "Channels on a quantum computer",
      p: [
        "Simulating noise or implementing a deliberately non-unitary step on a device follows the dilation directly: add an ancilla in |0⟩, apply a two-qubit unitary circuit, then reset or ignore the ancilla. Dissipative state preparation and algorithmic cooling use this idea to push a system towards a target state, which no unitary on the system alone can do for all inputs. Mid-circuit reset is what makes the step repeatable: once the ancilla is reset, its entanglement with the system has been discarded and it can be used again.",
      ],
    },
    {
      h: "What the environment learns",
      p: [
        "The complementary channel tells how much information leaks into the environment. There is a trade-off: the more the environment learns about the input, the more the main channel is disturbed. A channel whose complementary channel carries no information about the input is reversible on its range, while one whose complementary channel carries everything is entanglement-breaking for the receiver. Quantum capacity results are phrased in terms of this competition between receiver and environment.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Amplitude damping as a two-qubit circuit",
      setup: "Build a dilation of amplitude damping with γ = 0.3 using one environment qubit in |0⟩.",
      steps: [
        "Required action: |0⟩|0⟩ → |0⟩|0⟩ and |1⟩|0⟩ → √0.7|1⟩|0⟩ + √0.3|0⟩|1⟩",
        "Step 1: a controlled-RY(θ) with the system as control and the environment as target, θ = 2 arcsin √0.3 = 66.42°",
        "Step 2: a CNOT with the environment as control, flipping the system",
        "Check: |1⟩|0⟩ → 0.8367|1⟩|0⟩ + 0.5477|0⟩|1⟩, and |0⟩|0⟩ is unchanged (verified numerically)",
      ],
      result: "Two gates and one ancilla reproduce T1 decay exactly. Tracing out the environment for the input |+⟩ gives [[0.65, 0.4183], [0.4183, 0.35]], the same output the Kraus operators give.",
    },
    {
      title: "Dephasing through a partial measurement",
      setup: "The system controls an RY(θ) rotation on an environment qubit in |0⟩. Choose θ so that the coherence of |+⟩ shrinks by 0.8.",
      steps: [
        "After the gate: (|0⟩|e₀⟩ + |1⟩|e₁⟩)/√2 with |e₀⟩ = |0⟩, |e₁⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩",
        "System coherence after tracing out: ½⟨e₁|e₀⟩ = ½ cos(θ/2)",
        "For a factor 0.8: θ = 2 arccos 0.8 = 73.74°",
        "θ = 180° would make |e₀⟩ and |e₁⟩ orthogonal and remove all coherence",
      ],
      result: "Dephasing is the environment partly learning whether the qubit is 0 or 1. The more distinguishable the environment's two states, the more coherence is lost, which is the dilation view of decoherence.",
    },
    {
      title: "What the environment receives",
      setup: "In the amplitude-damping dilation above, input |+⟩. Find the environment's reduced state.",
      steps: [
        "Joint state: (|0⟩|0⟩ + 0.8367|1⟩|0⟩ + 0.5477|0⟩|1⟩)/√2",
        "Environment populations: P(env = 1) = 0.3/2 = 0.15, P(env = 0) = 0.85",
        "Environment coherence: 0.2739",
        "ρ_E = [[0.85, 0.2739], [0.2739, 0.15]]",
      ],
      result: "The environment ends up with partial information about the input, including some phase information. This is the complementary channel; the information it holds is exactly what is missing from the system's output.",
    },
    {
      "title": "A CNOT as the dilation of complete dephasing",
      "setup": "Use the environment qubit in |0⟩ and a CNOT with the system as control. Input 0.6|0⟩ + 0.8|1⟩.",
      "steps": [
        "Joint state after the CNOT: 0.6|00⟩ + 0.8|11⟩",
        "System alone: diag(0.36, 0.64); the coherence 0.48 has disappeared",
        "Environment alone: also diag(0.36, 0.64), a perfect classical copy of the Z value",
        "Measuring the environment gives the system's Z value without touching the system again"
      ],
      "result": "Complete dephasing is the same as the environment making a perfect record of the computational-basis value. A CNOT onto an ancilla followed by reading the ancilla is also how many mid-circuit measurements are implemented, which shows that measurement and dephasing are two views of one process."
    },
  ],
  practice: [
    { q: "What is the Stinespring dilation of a unitary channel?", a: "The unitary itself, with a one-dimensional (trivial) environment." },
    { q: "How many environment qubits suffice for any single-qubit channel?", a: "Two." },
    { q: "If a channel has Kraus operators K₀, K₁, what is the isometry V?", a: "V = K₀ ⊗ |0⟩_E + K₁ ⊗ |1⟩_E." },
    { q: "What does measuring the environment in the |i⟩ basis do?", a: "It selects Kraus branch i, leaving K_iρK_i† (renormalised) on the system." },
    { q: "Why is mid-circuit reset needed to reuse an ancilla?", a: "The ancilla is entangled with the system after the dilation; reset discards it and returns it to |0⟩." },
  ],
  tryIt: [
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: decoherence", href: "/dictionary/decoherence" },
    { label: "Dictionary: ancilla qubit", href: "/dictionary/ancilla-qubit" },
  ],
  sources: [
    { label: "D. Kretschmann, D. Schlingemann and R. F. Werner, “The information-disturbance tradeoff and the continuity of Stinespring's representation”, arXiv:quant-ph/0605009 (2006)", note: "Opened 13 Dec 2026. The abstract calls Stinespring's dilation theorem the basic structure theorem for quantum channels: any channel arises from a unitary evolution on a larger system. The paper proves that channels close in cb-norm have unitary dilations close in operator norm.", href: "https://arxiv.org/abs/quant-ph/0605009" },
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
