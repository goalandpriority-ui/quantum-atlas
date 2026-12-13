import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const noDeletingTheorem: DictionaryTerm = {
  slug: "no-deleting-theorem",
  term: "No-Deleting Theorem",
  shortDefinition: "The result that no physical process can take two copies of an unknown quantum state and delete one of them, leaving a blank, without the information ending up somewhere else; it is the time-reverse partner of the no-cloning theorem.",
  category: "Core Principles",
  definition: "The no-deleting theorem says that quantum information cannot be destroyed by a reversible process that works on unknown states. Suppose you hold two identical copies of an unknown qubit and want to turn one of them into a standard blank state while keeping the other. Pati and Braunstein showed in 2000 that this is impossible: any unitary process that seems to do it must have moved a copy of the information into some other system, such as an ancilla or the environment. Together with the no-cloning theorem, it says quantum information can be neither copied nor erased, only moved. In practice, resetting qubits is possible because reset is not unitary on the qubit alone: it dumps the information, and some heat, into the environment.",
  technicalDefinition: "Suppose a unitary U on two copies plus an ancilla satisfies U|ψ⟩|ψ⟩|A⟩ = |ψ⟩|0⟩|A_ψ⟩ for all |ψ⟩ in some set. Unitarity preserves inner products, so for two states ψ and φ: ⟨ψ|φ⟩² ⟨A|A⟩ = ⟨ψ|φ⟩ ⟨A_ψ|A_φ⟩, giving ⟨A_ψ|A_φ⟩ = ⟨ψ|φ⟩ whenever ⟨ψ|φ⟩ ≠ 0. Linearity then shows that the ancilla state A_ψ must contain the full information of ψ: there is a unitary on the ancilla that recovers |ψ⟩ from |A_ψ⟩ (Pati and Braunstein, 2000). Deletion is possible only for orthogonal sets of states, where ⟨ψ|φ⟩ = 0 and the ancilla can stay uninformative. The theorem complements no-cloning (no U with U|ψ⟩|0⟩ = |ψ⟩|ψ⟩) and is consistent with conservation of quantum information under unitary dynamics.",
  analogy: "Think of two identical sealed letters in a language you cannot read. You want to burn one and keep the other, but every “fire” you have is reversible: it only rearranges ink. The theorem says the ink of the burnt letter always reappears somewhere, perhaps scattered across the room, still holding the full message.",
  useCases: [
    "Foundations: conservation of quantum information",
    "Understanding why qubit reset dissipates energy (with Landauer's principle)",
    "Black-hole information discussions",
    "Teaching the pair of no-go theorems: no-cloning and no-deleting",
  ],
  relatedTerms: [
    { slug: "no-cloning-theorem", term: "No-Cloning Theorem" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "inner-product", term: "Inner Product" },
    { slug: "stinespring-dilation", term: "Stinespring Dilation" },
    { slug: "no-signalling-theorem", term: "No-Signalling Theorem" },
    { slug: "decoherence", term: "Decoherence" },
  ],
  misconceptions: [
    "It does not say qubits cannot be reset. Reset works by moving the information into an environment, which is a non-unitary operation on the qubit alone.",
    "It does not forbid deleting known states. If you know the state, you can rotate it to |0⟩ with a unitary.",
    "It is not the same as no-cloning, although the proofs are similar. No-cloning forbids making a copy; no-deleting forbids removing one of two copies without leaving a trace.",
  ],
  comparison: [
    "No-deleting versus no-cloning: no-cloning stops information being multiplied; no-deleting stops it being destroyed. Together they say unknown quantum information can only be moved, as in teleportation or swapping.",
    "Deletion versus erasure: deleting one of two copies leaves the other; erasing a single copy (reset) is allowed but irreversible, and moves information to the environment.",
    "Quantum versus classical deletion: two copies of an unknown classical bit can be reduced to one with a reversible operation (CNOT the copy against the original); this works because classical states are orthogonal.",
    "No-deleting versus Landauer's principle: no-deleting is a statement about unitary dynamics; Landauer's principle says that erasing information into a thermal environment costs at least kT ln 2 of heat per bit.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Authors", value: "A. K. Pati and S. L. Braunstein, Nature 404 (2000)" },
    { label: "Key step", value: "⟨A_ψ|A_φ⟩ = ⟨ψ|φ⟩: the ancilla keeps a copy" },
    { label: "Allowed for", value: "Orthogonal (classical) sets of states" },
    { label: "Landauer cost at 300 K", value: "kT ln 2 ≈ 2.87 × 10⁻²¹ J per bit" },
  ],
  article: [
    {
      h: "The proof in one inner product",
      p: [
        "Unitary operations preserve inner products. Take two inputs to a hypothetical deleter: |ψ⟩|ψ⟩|A⟩ and |φ⟩|φ⟩|A⟩. Their inner product is ⟨ψ|φ⟩². The outputs are |ψ⟩|0⟩|A_ψ⟩ and |φ⟩|0⟩|A_φ⟩, with inner product ⟨ψ|φ⟩⟨A_ψ|A_φ⟩. Setting the two equal gives ⟨A_ψ|A_φ⟩ = ⟨ψ|φ⟩. The ancilla states have exactly the same overlaps as the original states, which means there is a unitary that turns the ancilla into a copy of ψ. The deleted copy has not disappeared; it has been moved into the ancilla.",
        "For orthogonal states, ⟨ψ|φ⟩ = 0, and the equation becomes 0 = 0, which places no constraint. That is why classical bits, which correspond to orthogonal states, can be deleted reversibly: a CNOT from the first copy to the second turns |b⟩|b⟩ into |b⟩|0⟩.",
      ],
      formula: [
        "U|ψ⟩|ψ⟩|A⟩ = |ψ⟩|0⟩|A_ψ⟩  (hypothetical)",
        "⟨ψ|φ⟩² = ⟨ψ|φ⟩⟨A_ψ|A_φ⟩",
        "⇒  ⟨A_ψ|A_φ⟩ = ⟨ψ|φ⟩  (ancilla holds a copy)",
        "Landauer:  Q ≥ kT ln 2  per erased bit",
      ],
    },
    {
      h: "Reset, heat and the environment",
      p: [
        "Every quantum computer resets qubits between circuits, and many reset ancillas in the middle of circuits. Reset is not unitary on the qubit: it maps every state to |0⟩, which loses information. Physically it works by coupling the qubit to a cold reservoir, for example by driving it into a lossy resonator or by measurement followed by a conditional flip. The information, and an energy of at least kT ln 2 per bit, goes into the environment. At 20 mK that minimum is about 1.9 × 10⁻²⁵ J per bit, tiny compared with the energy of a microwave control pulse, but it is the reason reset can never be a closed, reversible process.",
      ],
    },
    {
      h: "The quantum no-go family",
      table: {
        head: ["Theorem", "Forbids", "Allowed alternative"],
        rows: [
          ["No-cloning", "|ψ⟩|0⟩ → |ψ⟩|ψ⟩ for unknown ψ", "Moving ψ (teleportation, SWAP), approximate cloning"],
          ["No-deleting", "|ψ⟩|ψ⟩ → |ψ⟩|0⟩ without a trace", "Moving one copy into an ancilla or environment"],
          ["No-signalling", "Sending information with entanglement alone", "Entanglement plus classical communication"],
          ["No-broadcasting", "Copying unknown mixed states, even with correlations", "Broadcasting commuting families only"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Where does the deleted copy go?",
      setup: "Test a would-be deleter on ψ = |0⟩ and φ = |+⟩.",
      steps: [
        "Input overlap: ⟨0|+⟩² = (1/√2)² = 0.5",
        "Output overlap: ⟨0|+⟩ × ⟨A₀|A₊⟩ = 0.7071 × ⟨A₀|A₊⟩",
        "Unitarity needs 0.5 = 0.7071 × ⟨A₀|A₊⟩, so ⟨A₀|A₊⟩ = 0.7071 = ⟨0|+⟩",
      ],
      result: "The ancilla's two possible states overlap exactly as much as |0⟩ and |+⟩ do, so the ancilla is a faithful copy up to a unitary. The deleted information has moved, not vanished.",
    },
    {
      title: "Deleting classical copies is fine",
      setup: "Two copies of a classical bit, |b⟩|b⟩ with b ∈ {0, 1}. Apply a CNOT with the first qubit as control.",
      steps: [
        "|0⟩|0⟩ → |0⟩|0⟩",
        "|1⟩|1⟩ → |1⟩|0⟩",
        "The second qubit is blank in both cases; no ancilla is needed",
        "On |+⟩|+⟩ the same CNOT gives |+⟩|+⟩, unchanged, so it fails for superpositions",
      ],
      result: "The trick works only because |0⟩ and |1⟩ are orthogonal. It is the reason classical computers can discard redundant copies freely, and quantum ones cannot.",
    },
    {
      title: "The minimum heat of a reset",
      setup: "Compare the Landauer limit kT ln 2 at room temperature (300 K) and at a mixing-chamber temperature of 20 mK.",
      steps: [
        "300 K: 1.381 × 10⁻²³ × 300 × 0.693 = 2.87 × 10⁻²¹ J (about 0.018 eV)",
        "20 mK: 1.381 × 10⁻²³ × 0.02 × 0.693 = 1.91 × 10⁻²⁵ J",
        "Resetting 1,000 qubits once at 20 mK: at least 1.9 × 10⁻²² J",
      ],
      result: "The fundamental cost is negligible next to real cooling budgets, where control wiring and amplifiers dominate. The point of the limit is conceptual: erasure always has a thermodynamic footprint, and no-deleting shows that it cannot be avoided by clever unitaries.",
    },
    {
      "title": "Erasure cost of a thermal qubit",
      "setup": "A transmon left to thermalise has excited population 1.8%. What is the minimum Landauer heat to reset it to |0⟩ at 20 mK, compared with a qubit in a 50/50 mixture?",
      "steps": [
        "Entropy of the thermal qubit: h(0.018) = 0.130 bits",
        "Minimum heat: 0.130 × kT ln 2 = 0.130 × 1.91 × 10⁻²⁵ J = 2.5 × 10⁻²⁶ J",
        "A 50/50 mixed qubit has 1 bit of entropy, so its minimum is 1.91 × 10⁻²⁵ J",
        "A pure but unknown state such as one copy of |ψ⟩ still needs the information moved out, since no unitary can reset all inputs"
      ],
      "result": "Landauer's bound scales with the entropy being removed: a nearly pure thermal qubit costs about 13% of a full bit. The no-deleting theorem adds that, for unknown pure states, the information cannot just vanish inside a closed system either."
    },
  ],
  practice: [
    { q: "Can a known qubit state be reset to |0⟩ with a unitary?", a: "Yes: rotate it, since the state is known." },
    { q: "Why can classical copies be deleted reversibly?", a: "Classical states are orthogonal, so the inner-product constraint is trivially satisfied." },
    { q: "What must the ancilla overlaps be in any deletion attempt?", a: "⟨A_ψ|A_φ⟩ = ⟨ψ|φ⟩." },
    { q: "Which theorem is the time-reverse partner of no-deleting?", a: "No-cloning." },
    { q: "Landauer limit at 1 K?", a: "kT ln 2 ≈ 9.6 × 10⁻²⁴ J." },
    {"q": "Minimum reset heat of a qubit with entropy 0.5 bits at 20 mK?", "a": "About 9.6 × 10⁻²⁶ J."},
  ],
  tryIt: [
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: no-cloning theorem", href: "/dictionary/no-cloning-theorem" },
    { label: "Dictionary: inner product", href: "/dictionary/inner-product" },
    { label: "Dictionary: Stinespring dilation", href: "/dictionary/stinespring-dilation" },
  ],
  sources: [
    { label: "A. K. Pati and S. L. Braunstein, “Impossibility of deleting an unknown quantum state”, arXiv:quant-ph/9911090 (Nature 404, 164, 2000)", note: "Opened 11 Dec 2026. Linearity forbids deleting one of two copies of an arbitrary unknown state against a blank.", href: "https://arxiv.org/abs/quant-ph/9911090" },
    { label: "A. Bérut, A. Petrosyan and S. Ciliberto, “Information and thermodynamics: experimental verification of Landauer's erasure principle”, arXiv:1503.06537 (DOI 10.1088/1742-5468/2015/06/P06015)", note: "Opened 13 Dec 2026. Section 1 states Landauer's bound: a logically irreversible operation dissipates at least k_B T ln 2 per bit; the experiment erases a bit stored by a colloidal particle in a double-well optical trap.", href: "https://arxiv.org/abs/1503.06537" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
