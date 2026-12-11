import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const noCloningTheorem: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "The statement",
      p: [
        "No physical process can take an unknown quantum state |ψ⟩ and a blank register and produce two independent copies, |ψ⟩|ψ⟩, for every possible |ψ⟩. The theorem was published in 1982 by Wootters and Zurek and independently by Dieks. It needs nothing beyond the linearity (and unitarity) of quantum mechanics.",
      ],
      formula: [
        "No unitary U satisfies  U(|ψ⟩|0⟩) = |ψ⟩|ψ⟩  for all |ψ⟩",
      ],
    },
    {
      h: "The proof in two lines",
      p: [
        "Suppose such a U existed and cloned two states |ψ⟩ and |φ⟩. Unitary operations preserve inner products. Taking the inner product of the two input states gives ⟨ψ|φ⟩·⟨0|0⟩ = ⟨ψ|φ⟩. Taking it of the two outputs gives ⟨ψ|φ⟩². So ⟨ψ|φ⟩ = ⟨ψ|φ⟩², which forces the overlap to be 0 or 1: the states are either identical or orthogonal.",
        "So a cloner can exist for a set of mutually orthogonal states, such as |0⟩ and |1⟩ (a CNOT copies those), but not for any set that contains two different, non-orthogonal states. Since a general unknown qubit could be any state, it cannot be cloned.",
      ],
      formula: [
        "⟨ψ|φ⟩ = ⟨ψ|φ⟩²   ⇒   ⟨ψ|φ⟩ ∈ {0, 1}",
      ],
    },
    {
      h: "What it does not forbid",
      list: [
        "Copying known states: if you know the preparation recipe, you can make as many copies as you like.",
        "Copying classical information: basis states 0 and 1 copy fine with CNOT; that is why classical data in a quantum computer is not protected by no-cloning.",
        "Moving a state: teleportation transfers a state from A to B, but destroys the original at A in the process, so there are never two copies.",
        "Approximate copies: imperfect cloning is allowed. The best universal cloner for a qubit gives two copies, each with fidelity 5/6 ≈ 0.833 to the original (Bužek and Hillery, 1996).",
        "Probabilistic exact copies of states from a known, linearly independent set: possible, but the process sometimes fails and tells you so.",
      ],
    },
    {
      h: "Consequences",
      list: [
        "Security of quantum key distribution: an eavesdropper cannot copy the photons and measure the copies at leisure. Any attempt to learn the state disturbs it, which shows up as errors.",
        "No faster-than-light signalling: if cloning were possible, Bob could copy his half of an entangled pair many times and tell which basis Alice measured in. No-cloning closes that loophole.",
        "Error correction must be indirect: you cannot back up a qubit by copying it, the way classical codes copy bits. Quantum codes spread the information over entangled qubits and measure only parities (syndromes), never the data.",
        "No quantum RAM backups and no simple repeaters: optical signals cannot be amplified like classical ones without adding noise, which is why quantum repeaters use entanglement swapping and purification instead.",
        "Quantum money and copy-protection schemes are built on it: a banknote made of unknown quantum states cannot be forged by copying.",
      ],
    },
    {
      h: "Related no-go theorems",
      list: [
        "No-deleting (Pati and Braunstein, 2000): you cannot delete one of two copies of an unknown state against a blank.",
        "No-broadcasting: the mixed-state version; non-commuting mixed states cannot be broadcast.",
        "No-signalling: local operations cannot send information through entanglement.",
        "Monogamy of entanglement: a qubit maximally entangled with one partner cannot be entangled with a third.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Why CNOT fails as a cloner",
      setup: "Feed |+⟩ = (|0⟩ + |1⟩)/√2 into a CNOT with target |0⟩.",
      steps: [
        "CNOT copies basis states: |0⟩|0⟩ → |0⟩|0⟩ and |1⟩|0⟩ → |1⟩|1⟩",
        "By linearity: (|00⟩ + |11⟩)/√2",
        "A true clone would be |+⟩|+⟩ = (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2",
        "The output is a Bell state instead, and each qubit alone is maximally mixed",
      ],
      result: "CNOT copies 0 and 1 but turns any superposition into entanglement. That is exactly the gap the theorem describes.",
    },
    {
      title: "The inner-product argument with numbers",
      setup: "Could a machine clone both |0⟩ and |+⟩?",
      steps: [
        "⟨0|+⟩ = 1/√2 ≈ 0.707",
        "After cloning the overlap would be (1/√2)² = 0.5",
        "A unitary cannot change 0.707 into 0.5",
      ],
      result: "No device copies both |0⟩ and |+⟩. BB84 uses exactly these two kinds of states.",
    },
    {
      title: "How good can an approximate clone be?",
      setup: "The optimal universal 1 → 2 qubit cloner gives each copy fidelity 5/6. Compare with just guessing.",
      steps: [
        "Optimal cloner: each copy has fidelity 5/6 ≈ 0.833",
        "Measure the original in a random basis and prepare two copies of the result: average fidelity 2/3 ≈ 0.667",
        "Perfect cloning would give 1",
      ],
      result: "Quantum cloning beats measure-and-prepare, but cannot reach perfect copies.",
    },
  ],
  practice: [
    { q: "Can you clone the state |1⟩ if you know it is |1⟩?", a: "Yes. Known states can be prepared again. No-cloning applies to unknown states." },
    { q: "Can a single machine clone both |0⟩ and |1⟩?", a: "Yes. They are orthogonal (overlap 0), so the theorem allows it; CNOT does it." },
    { q: "Does teleportation violate no-cloning?", a: "No. The original is destroyed by Alice's Bell measurement before Bob reconstructs it." },
    { q: "Why can't classical error correction (store three copies) be applied directly to qubits?", a: "Making three copies of an unknown qubit is cloning. Quantum codes instead entangle the qubit with others, for example α|000⟩ + β|111⟩, which is not three copies of α|0⟩ + β|1⟩." },
    { q: "Could cloning be used to send a message faster than light?", a: "Yes, which is one reason it cannot exist. Bob could copy his half of entangled pairs and tell which basis Alice measured in." },
  ],
  tryIt: [
    { label: "BB84 Quantum Key Lab: what an eavesdropper's measurement does", href: "/bb84-quantum-key-lab" },
    { label: "Teleportation Lab: move a state without copying it", href: "/quantum-teleportation-lab" },
    { label: "Error Correction Lab: protect a qubit without copying it", href: "/quantum-error-correction-lab" },
    { label: "Circuit Builder: try to copy |+⟩ with a CNOT", href: "/circuit-builder" },
    { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" },
  ],
  sources: [
    { label: "V. Scarani, S. Iblisdir, N. Gisin and A. Acín, “Quantum cloning”, arXiv:quant-ph/0511088 (Reviews of Modern Physics 77, 1225, 2005)", note: "Opened 11 Dec 2026. Section I.C.1: the papers of Wootters and Zurek (1982) and Dieks (1982) established no-cloning as a consequence of linearity. The Bužek–Hillery 1 → 2 cloner reaches the optimal fidelity 5/6; measuring in a random basis gives 2/3. Probabilistic exact cloning (Duan and Guo) works only with some probability.", href: "https://arxiv.org/abs/quant-ph/0511088" },
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Limitations on quantum information”", note: "Opened 11 Dec 2026. States that differ by a global phase are equivalent, while relative phase matters; the no-cloning theorem; non-orthogonal states cannot be discriminated perfectly, and a CNOT copies standard basis states.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information" },
    { label: "A. K. Pati and S. L. Braunstein, “Impossibility of deleting an unknown quantum state”, arXiv:quant-ph/9911090 (Nature 404, 164, 2000)", note: "Opened 11 Dec 2026. Linearity forbids deleting one of two copies of an arbitrary unknown state against a blank.", href: "https://arxiv.org/abs/quant-ph/9911090" },
    { label: "QuantumAtlas worked-example check", note: "All states and numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
