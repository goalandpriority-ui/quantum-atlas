import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const projector: DictionaryTerm = {
  slug: "projector",
  term: "Projector",
  shortDefinition: "An operator P with P² = P = P† that picks out the part of a state lying in a chosen subspace; measurement outcomes, code spaces and parity checks are projectors.",
  category: "Math Foundations",
  definition: "A projector, or projection operator, keeps the part of a state that lies in a particular subspace and removes the rest. Applying it twice does nothing more than applying it once. In quantum mechanics each measurement outcome corresponds to a projector: the probability of the outcome is the squared length of the projected state, and the state after the measurement is the projected state, renormalised.",
  technicalDefinition: "An orthogonal projector satisfies P² = P and P† = P. Its eigenvalues are 0 and 1, and Tr(P) equals the dimension of the subspace it projects onto (its rank). For an orthonormal set {|k⟩} spanning the subspace, P = Σ_k |k⟩⟨k|. A projective measurement is a set {P_m} with Σ_m P_m = I and P_m P_m′ = 0 for m ≠ m′; outcome m occurs with probability ⟨ψ|P_m|ψ⟩, leaving P_m|ψ⟩/√⟨ψ|P_m|ψ⟩. If S is a Pauli operator, (I ± S)/2 projects onto its ±1 eigenspace.",
  analogy: "A projector is like the shadow a stick casts on the floor at noon. The floor is the subspace; the shadow keeps only the horizontal part of the stick. Shining the light again on the shadow changes nothing, which is the rule P² = P.",
  useCases: [
    "Describing measurement outcomes and their probabilities",
    "Defining code spaces in quantum error correction",
    "Writing parity checks and stabilizer measurements",
    "Post-selection, symmetry verification and state preparation by measurement",
  ],
  relatedTerms: [
    { slug: "measurement-collapse", term: "Measurement Collapse" },
    { slug: "born-rule", term: "Born Rule" },
    { slug: "outer-product", term: "Outer Product" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
    { slug: "spectral-theorem", term: "Spectral Theorem" },
  ],
  misconceptions: [
    "A projector is not a unitary gate. It shrinks states and cannot be undone, which is why measurement is irreversible.",
    "Projecting onto a subspace does not pick one basis state within it. Projecting onto the two-dimensional even-parity space keeps any superposition of |00⟩ and |11⟩ intact.",
    "Not every measurement is projective. General measurements (POVMs) use positive operators that need not be projectors.",
  ],
  comparison: [
      "Projector versus unitary: a unitary preserves length and can be undone; a projector shortens most states and cannot be undone. Measurement is described by projectors for this reason.",
      "Orthogonal projector versus oblique projection: in quantum mechanics “projector” means orthogonal projection (P = P†). Oblique projections satisfy P² = P but not P = P†, and do not correspond to measurements.",
      "Projective measurement versus POVM: a projective measurement uses orthogonal projectors that add to the identity; a POVM uses positive operators that add to the identity and may overlap. Every POVM can be realised as a projective measurement on a larger system.",
      "Projecting versus post-selecting: projecting describes what happens in one run given an outcome; post-selecting means discarding runs with other outcomes, which costs repetitions in proportion to 1/P(outcome)."
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Defining rules", value: "P² = P and P† = P" },
    { label: "Eigenvalues", value: "0 and 1" },
    { label: "Rank", value: "Tr(P) = dimension of the subspace" },
    { label: "From a Pauli S", value: "(I + S)/2 projects onto the +1 eigenspace" },
  ],
  article: [
    {
      h: "Keeping one part of a state",
      p: [
        "Any state can be split into a part inside a chosen subspace and a part perpendicular to it. A projector returns the first part. For one qubit, |0⟩⟨0| keeps the |0⟩ component and discards the |1⟩ component. For several qubits, a projector can keep a larger subspace: all states with even parity, all states with exactly two excitations, or all states of an error-correcting code.",
        "Projectors are the mathematical core of measurement. The measurement postulate says: for each possible outcome m there is a projector P_m, the projectors add up to the identity and do not overlap, the outcome occurs with probability ⟨ψ|P_m|ψ⟩, and afterwards the state is P_m|ψ⟩ rescaled to length 1. Measuring every qubit in the computational basis is the special case where each P_m projects onto a single bit string. Measuring only a parity is a coarser case where each projector covers half the space, and the state inside that half is left undisturbed.",
      ],
      formula: [
        "P² = P,   P† = P",
        "P(m) = ⟨ψ|P_m|ψ⟩ = ‖P_m|ψ⟩‖²",
        "post-measurement:  |ψ_m⟩ = P_m|ψ⟩ / √P(m)",
        "Pauli eigenspaces:  P_± = (I ± S)/2,   S² = I",
        "code space of commuting stabilizers:  Π = Π_i (I + S_i)/2",
      ],
    },
    {
      h: "Projectors in error correction",
      p: [
        "A stabilizer code is defined by commuting Pauli operators S_i, and the code space is the set of states with S_i = +1 for every i. Its projector is the product of (I + S_i)/2. Measuring a stabilizer projects the state onto one of its two eigenspaces without measuring the encoded information, because the encoded logical states all lie in the same eigenspace. An error that anticommutes with S_i moves the state into the −1 eigenspace, and the projection makes that move definite: this is how syndrome measurement turns continuous errors into discrete ones.",
      ],
    },
    {
      h: "Projective measurement versus other operations",
      table: {
        head: ["Operation", "Mathematical form", "Reversible?"],
        rows: [
          ["Unitary gate", "|ψ⟩ → U|ψ⟩", "Yes"],
          ["Projective measurement", "|ψ⟩ → P_m|ψ⟩/√P(m), with probability P(m)", "No"],
          ["Post-selection", "Keep only runs with outcome m", "No, and costs 1/P(m) repetitions"],
          ["General measurement (POVM)", "Outcome probabilities Tr(E_m ρ), E_m ≥ 0", "No"],
        ],
      },
    },
    {"h": "Projectors beyond single bit strings", "p": ["Many useful projectors are not diagonal in the computational basis. The projector onto the symmetric subspace of two qubits, (I + SWAP)/2, keeps states that are unchanged when the qubits are exchanged; it has rank 3, covering |00⟩, |11⟩ and (|01⟩ + |10⟩)/√2. Its complement, (I − SWAP)/2, has rank 1 and projects onto the singlet (|01⟩ − |10⟩)/√2.", "The swap test is a measurement of exactly this pair of projectors on two registers: the probability of the symmetric outcome is (1 + |⟨a|b⟩|²)/2. Projectors onto symmetry sectors such as fixed particle number or fixed spin are likewise used in symmetry verification for chemistry experiments."]},
  ],
  workedExamples: [
    {
      "title": "A projector onto a tilted state",
      "setup": "Let |ψ⟩ = cos(π/8)|0⟩ + sin(π/8)|1⟩, a state 45° of the way from |0⟩ to |+⟩ on the Bloch sphere. Its projector is P = |ψ⟩⟨ψ|.",
      "steps": [
        "P = [[0.8536, 0.3536], [0.3536, 0.1464]]",
        "Tr P = 0.8536 + 0.1464 = 1, so P projects onto a one-dimensional space",
        "P² = P holds to machine precision",
        "Probability that |+⟩ passes the test: ⟨+|P|+⟩ = (1 + sin(π/4))/2 = 0.8536",
        "Probability that |0⟩ passes: ⟨0|P|0⟩ = cos²(π/8) = 0.8536, the same, because |ψ⟩ sits halfway between |0⟩ and |+⟩"
      ],
      "result": "A projector's diagonal entries are the pass probabilities for the basis states, and its trace counts the dimension it keeps. Both |0⟩ and |+⟩ pass with 85.36%, which is the same number that appears in the optimal CHSH strategy (cos²(π/8))."
    },
    {
      title: "Measuring parity without measuring the bits",
      setup: "Two qubits in (|00⟩ + |01⟩ + |10⟩)/√3. Measure the parity Z⊗Z, with even projector P_even = (I + Z⊗Z)/2.",
      steps: [
        "P_even keeps |00⟩ and |11⟩ and removes |01⟩ and |10⟩",
        "P(even) = ⟨ψ|P_even|ψ⟩ = 1/3",
        "Post-measurement state for “even”: |00⟩; for “odd” (probability 2/3): (|01⟩ + |10⟩)/√2",
      ],
      result: "The odd outcome leaves an entangled state: the projector learned only “the bits differ” and kept the superposition of which way they differ. A full measurement of both bits would have destroyed it.",
    },
    {
      title: "Projector of the three-qubit repetition code",
      setup: "Stabilizers Z₁Z₂ and Z₂Z₃. Code-space projector Π = (I + Z₁Z₂)(I + Z₂Z₃)/4.",
      steps: [
        "Π is diagonal; its non-zero entries are at |000⟩ and |111⟩ (both equal to 1)",
        "Tr(Π) = 2, so the code space is two-dimensional: one logical qubit",
      ],
      result: "Three physical qubits, a two-dimensional code space. The trace of the projector counts encoded dimensions, which is how code parameters are checked in practice.",
    },
    {
      title: "The cost of post-selection",
      setup: "An experiment keeps only runs where a parity check reads “even”, which happens with probability 0.25. 10,000 kept runs are needed.",
      steps: [
        "Expected total runs: 10,000 / 0.25 = 40,000",
        "If the kept fraction falls as 0.9ⁿ with n checks, 20 checks keep about 12%, needing about 8 times as many runs",
      ],
      result: "Projecting by post-selection is cheap per run but costs repetitions that grow exponentially with the number of checks.",
    },
    {"title": "Symmetric projection of |01⟩", "setup": "P_sym = (I + SWAP)/2 on two qubits. Apply it to |01⟩.", "steps": ["SWAP|01⟩ = |10⟩, so P_sym|01⟩ = (|01⟩ + |10⟩)/2", "P(symmetric) = ⟨01|P_sym|01⟩ = ½", "Tr(P_sym) = 3: the symmetric subspace is three-dimensional"], "result": "A product state of two different basis states is half symmetric and half antisymmetric. If the two qubits held identical states, the symmetric outcome would occur with certainty."},
  ],
  practice: [
    { q: "What are the eigenvalues of any projector?", a: "0 and 1." },
    { q: "Is (I + X)/2 a projector, and onto what?", a: "Yes, onto |+⟩." },
    { q: "What is Tr(|0⟩⟨0| ⊗ I) for two qubits?", a: "2: it projects onto the two-dimensional subspace where qubit 1 is 0." },
    { q: "Why is measurement irreversible?", a: "Projectors are not invertible: different states can project to the same result." },
    { q: "For |+⟩, what is the probability of the outcome |0⟩⟨0|?", a: "½." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Lesson: Schrödinger's cat and measurement", href: "/learn/schrodingers-cat-and-measurement" },
    { label: "Dictionary: measurement collapse", href: "/dictionary/measurement-collapse" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
  ],
  sources: [
    { label: "R. de Wolf, “Quantum Computing: Lecture Notes”, arXiv:1907.09415", note: "Opened 12 Dec 2026. Section 1.2.2: an observable M = Σ λᵢPᵢ is a Hermitian matrix; outcome λᵢ has probability ‖Pᵢ|φ⟩‖², and the expected value is Tr(M|φ⟩⟨φ|).", href: "https://arxiv.org/abs/1907.09415" },
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "D. Gottesman, “Stabilizer codes and quantum error correction” (1997)", note: "", href: "/research/gottesman-stabilizer-codes-thesis-1997" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
