import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const pauliFrame: DictionaryTerm = {
  slug: "pauli-frame",
  term: "Pauli Frame",
  shortDefinition: "A classical record, two bits per qubit, of Pauli corrections that are owed but have not been applied physically; the controller updates it through Clifford gates and uses it to reinterpret measurement results, so most corrections never need a real gate.",
  category: "Error Correction",
  definition: "Error correction and teleportation keep producing instructions of the form 'apply X to qubit 7' or 'apply Z to qubit 3'. Applying each one as a physical gate would cost time, add errors and require the controller to react quickly. A Pauli frame avoids that. The controller simply writes the correction down and carries on. When the circuit later applies a Clifford gate, the controller updates its notes using the rule for how that gate transforms Paulis (for example, a Hadamard turns an owed X into an owed Z). When a qubit is finally measured in the Z basis, an owed X means the result should be flipped; an owed Z changes nothing. The physical qubits never see the correction, yet every output comes out right. The frame only breaks down at non-Clifford gates such as T, where an owed X turns into a non-Pauli correction that has to be applied for real.",
  technicalDefinition: "The frame is an element F of the Pauli group modulo phases, stored as bit vectors (x, z) ∈ {0,1}^{2n}, such that the true state is F|ψ_phys⟩. A Clifford gate C maps F to C F C†, which is again a Pauli, so the frame update is a linear map on (x, z): H swaps x_i and z_i; S sets z_i ← z_i ⊕ x_i; CNOT from a to b sets x_b ← x_b ⊕ x_a and z_a ← z_a ⊕ z_b. A measurement of a Pauli P returns the physical result flipped if F anticommutes with P. New corrections (from decoders or teleportation outcomes) are multiplied into F by XOR. For a non-Clifford gate such as T, T X T† = e^{−iπ/4} S X, so an X component in the frame must be resolved, typically by a physical S correction, before or after the gate. Pauli frames are the standard way surface-code decoders deliver their output: the logical computation is never physically corrected, only reinterpreted.",
  analogy: "A shop that records small debts in a ledger instead of exchanging coins after every sale. As long as everyone trusts the ledger, the books balance at the end. Only when an unusual transaction arrives, one the ledger's rules cannot handle (a T gate), must real money change hands.",
  useCases: [
    "Applying surface-code decoder corrections without physical gates",
    "Teleportation and entanglement-swapping corrections in networks",
    "Measurement-based computing with Pauli byproducts",
    "Randomised compiling (Pauli twirling), where random Paulis are tracked and undone classically",
  ],
  relatedTerms: [
    { slug: "classical-feedforward", term: "Classical Feed-Forward" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "pauli-group", term: "Pauli Group" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "gate-teleportation", term: "Gate Teleportation" },
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
  ],
  misconceptions: [
    "A Pauli frame does not fix errors physically. It changes how results are interpreted; the qubits still carry the uncorrected state.",
    "The frame cannot absorb every correction. Non-Pauli corrections, such as the S needed after T injection, must be applied as gates.",
    "Phases are not lost in a harmful way. Global phases of Pauli products do not affect measurement statistics, so the frame can drop them.",
    "The frame is not tied to error correction alone. Any circuit with Pauli byproducts and later Clifford gates can use it.",
  ],
  comparison: [
    "Pauli frame versus real-time correction: the frame costs only classical bit operations; real-time correction costs gate time, error and feed-forward latency.",
    "Pauli frame versus stabilizer tableau: a tableau tracks the full stabilizer state (about 2n² bits); a frame tracks one Pauli (2n bits) on top of an unknown state.",
    "Pauli frame versus Clifford frame: a Clifford frame tracks a whole Clifford correction; it can absorb more but needs n² bits and more complex updates.",
    "Pauli frame versus post-selection: post-selection discards runs with unwanted outcomes; the frame keeps every run and corrects its interpretation.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Storage", value: "2 bits per qubit (x and z)" },
    { label: "H rule", value: "Swap x and z" },
    { label: "CNOT rule", value: "x_t ⊕= x_c, z_c ⊕= z_t" },
    { label: "Breaks at", value: "Non-Clifford gates (T needs a real S)" },
  ],
  article: [
    {
      h: "Updating the frame",
      p: [
        "Each qubit carries two bits: x (an X is owed) and z (a Z is owed); both set means Y. The update rules follow from how Clifford gates conjugate Paulis. A Hadamard swaps X and Z, so it swaps the two bits. An S gate maps X to Y and keeps Z, so it XORs x into z. A CNOT copies an X on the control to the target, and a Z on the target back to the control. Every rule is an XOR or a swap, which takes nanoseconds on a classical controller.",
        "Measurements are where the frame pays off. If qubit i is measured in the Z basis and x_i = 1, the controller flips the bit it reports. If z_i = 1, nothing changes, because Z does not affect Z-basis outcomes. In the surface code, the decoder's corrections are added to the frame after each round and the logical measurement at the end is read through it. No correction pulse is ever played.",
      ],
      formula: [
        "H: (x, z) → (z, x)",
        "S: (x, z) → (x, z ⊕ x)",
        "CNOT_{c→t}: x_t ← x_t ⊕ x_c,  z_c ← z_c ⊕ z_t",
        "T X T† = e^{−iπ/4} S X   (not a Pauli)",
      ],
    },
    {
      h: "Frame update table for one owed Pauli",
      table: {
        head: ["Owed before", "Gate", "Owed after"],
        rows: [
          ["X", "H", "Z"],
          ["X", "S", "Y"],
          ["Z", "S", "Z"],
          ["X on control", "CNOT", "X on control and target"],
          ["Z on target", "CNOT", "Z on control and target"],
          ["X", "T", "S X (not a Pauli: must be applied)"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Following an owed X through a small circuit",
      setup: "An X is owed on qubit 1. The circuit applies CNOT (1 → 2), then S on qubit 2. What is owed at the end? Separately, an X is owed on a qubit that then passes through H and S.",
      steps: [
        "CNOT copies the X: X₁X₂",
        "S on qubit 2 turns X₂ into Y₂: X₁Y₂ (checked by conjugating the matrices in NumPy)",
        "Second case: H turns X into Z, then S leaves Z unchanged: Z owed",
      ],
      result: "Two XORs and a swap replace what would have been three physical gates. At measurement time, an owed X₁ means qubit 1's Z-basis result is flipped, and the owed Y₂ also flips qubit 2's Z-basis result.",
    },
    {
      title: "Corrections that cancel along a teleportation chain",
      setup: "A qubit is teleported through three hops. The Bell measurements give (m₁, m₂) = (1, 0), (1, 1) and (0, 1). Each hop owes Z^{m₁}X^{m₂}. What must the last node do?",
      steps: [
        "Z part: 1 ⊕ 1 ⊕ 0 = 0",
        "X part: 0 ⊕ 1 ⊕ 1 = 0",
        "The combined correction is the identity",
      ],
      result: "With a frame, intermediate nodes never apply corrections; only the parity of all outcomes matters, and here no gate is needed at all. Without a frame, each node would have applied gates that cancel later, adding error for nothing.",
    },
    {
      title: "Where the frame must give way",
      setup: "An X is owed on a qubit that is about to receive a T gate. What happens?",
      steps: [
        "T X = (T X T†) T, and T X T† = e^{−iπ/4} S X",
        "So after the T, an S X is owed: the X part can stay in the frame, but the S must be applied physically",
        "In magic-state injection this S arrives with probability 0.5 per T gate",
      ],
      result: "This is why T gates, not Clifford gates, set the pace of real-time decoding: before each T, the decoder must have decided whether an X is owed, so the controller knows whether to apply S.",
    },
    {
      title: "How small is the frame?",
      setup: "A machine has 10⁶ physical qubits. How much memory does a Pauli frame need, compared with a stabilizer tableau for the same qubits?",
      steps: [
        "Frame: 2 bits × 10⁶ = 2 × 10⁶ bits = 250 kB",
        "Tableau: about 2n² = 2 × 10¹² bits = 250 GB",
        "A frame update per two-qubit gate touches at most 4 bits",
      ],
      result: "The frame fits in the on-chip memory of a controller; a tableau does not. That is why real machines track corrections, not states, and why decoders only need to output Pauli corrections.",
    },
  ],
  practice: [
    { q: "How many bits per qubit does a Pauli frame use?", a: "Two." },
    { q: "What does H do to an owed X?", a: "Turns it into an owed Z." },
    { q: "An X is owed and the qubit is measured in Z. What changes?", a: "The reported result is flipped." },
    { q: "A Z is owed and the qubit is measured in Z. What changes?", a: "Nothing." },
    { q: "Owed after CNOT (1 → 2) if Z₂ was owed?", a: "Z₁Z₂." },
    { q: "Why can't T gates be handled by the frame alone?", a: "They turn an owed X into S X, which is not a Pauli." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
    { label: "Dictionary: classical feed-forward", href: "/dictionary/classical-feedforward" },
  ],
  sources: [
    { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: towards practical large-scale quantum computation”, arXiv:1208.0928 (2012)", note: "Opened 13 Dec 2026. Section V handles a detected phase flip in software by recording which qubit it hit and flipping the signs of later measurements, instead of applying a correcting gate; Section IX does logical X and Z entirely in the classical control software.", href: "https://arxiv.org/abs/1208.0928" },
    { label: "QuantumAtlas worked-example check", note: "Conjugation rules and frame updates checked against matrices in NumPy on 9 December 2026." },
  ],
};
