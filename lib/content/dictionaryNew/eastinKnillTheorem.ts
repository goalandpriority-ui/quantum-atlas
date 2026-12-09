import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const eastinKnillTheorem: DictionaryTerm = {
  slug: "eastin-knill-theorem",
  term: "Eastin–Knill Theorem",
  shortDefinition: "The theorem (Eastin and Knill, 2009) that no quantum error-correcting code able to detect an arbitrary error on any single qubit can have a universal set of transversal logical gates; some non-transversal ingredient is always needed.",
  category: "Error Correction",
  definition: "Transversal gates are the easiest way to compute on encoded data safely: each physical qubit is acted on separately, so errors cannot spread inside a code block. It would be ideal if every logical gate could be done this way. The Eastin–Knill theorem says this is impossible for any useful code. If a code can detect an arbitrary error on any one qubit, which every code that corrects errors must, then its transversal gates form only a limited, discrete set, never a universal one. The intuition is that a universal set lets you build gates arbitrarily close to the identity. Such a nearly trivial gate, done transversally, would be a product of tiny single-qubit rotations, and tiny single-qubit rotations are exactly the kind of error the code is built to detect, so they cannot also be a meaningful logical operation. In practice this is why every fault-tolerant architecture adds an extra ingredient: magic states, code switching, gauge fixing or something similar.",
  technicalDefinition: "Let a code with code-space projector P detect arbitrary errors on any single subsystem: P E P ∝ P for every operator E acting on one subsystem. Suppose the transversal logical gates form a group G that is universal, hence dense in the logical unitary group. Then G contains a one-parameter family, and its generator H = Σ_i h_i is a sum of single-subsystem operators. By error detection, P h_i P = c_i P, so P H P ∝ P: to first order, the family acts trivially on the code space, contradicting a non-trivial continuous logical action. Hence the transversal logical group is finite. Eastin and Knill state the result as: the ability of a code to detect an arbitrary error on any single physical subsystem is incompatible with a universal, transversal encoded gate set. Zeng, Cross and Chuang earlier proved the same restriction for GF(4)-additive (stabilizer) codes.",
  analogy: "A lock that sounds an alarm whenever any single tumbler moves even slightly. You cannot then open it with a key that nudges every tumbler a tiny bit at a time; the first nudge sets off the alarm. Only large, all-at-once moves that the lock is designed to accept can get through.",
  useCases: [
    "Explaining why magic states or code switching are necessary",
    "Guiding code design: choosing which gates should be transversal",
    "Bounding what transversal gate sets a code family can have",
    "Motivating alternatives such as gauge fixing and lattice surgery",
  ],
  relatedTerms: [
    { slug: "transversal-gate", term: "Transversal Gate" },
    { slug: "magic-state", term: "Magic State" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "gottesman-knill-theorem", term: "Gottesman–Knill Theorem" },
    { slug: "t-gate", term: "T Gate" },
  ],
  misconceptions: [
    "Eastin–Knill does not forbid fault-tolerant universal computation. It only forbids doing all of it transversally.",
    "It does not say codes have no transversal non-Clifford gates. The 15-qubit Reed–Muller code has a transversal T; it then lacks a transversal H.",
    "It does not apply to codes that cannot detect all single-qubit errors. The bit-flip code, which misses Z errors, has a continuous family of transversal rotations.",
    "It is not the same as Gottesman–Knill. Gottesman–Knill says Clifford circuits are classically simulable; Eastin–Knill says transversal gates are not universal. Together they explain why non-Clifford resources are both necessary and valuable.",
  ],
  comparison: [
    "Eastin–Knill versus Gottesman–Knill: one limits transversal gates, the other limits the computational power of Clifford circuits.",
    "Eastin–Knill versus Zeng–Cross–Chuang: Zeng et al. proved the restriction for stabilizer (GF(4)-additive) codes; Eastin and Knill proved it for any code that detects single-subsystem errors.",
    "Magic states versus code switching: both work around Eastin–Knill; magic states inject a resource state, code switching moves data to a code where the missing gate is transversal.",
    "Transversal versus 'fault-tolerant': transversal is one way to be fault tolerant, not the only one.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Published", value: "Phys. Rev. Lett. 102, 110502 (2009); arXiv Nov 2008" },
    { label: "Authors", value: "Bryan Eastin, Emanuel Knill" },
    { label: "Assumption", value: "Code detects arbitrary single-subsystem errors" },
    { label: "Conclusion", value: "Transversal logical gates form a finite, non-universal group" },
  ],
  article: [
    {
      h: "The argument in one paragraph",
      p: [
        "A universal gate set can approximate any logical unitary, including ones arbitrarily close to the identity. If all of them were transversal, there would be transversal gates U(θ) = ⊗ u_i(θ) with U(θ) → I as θ → 0, whose derivative at θ = 0 is a sum of single-qubit generators h_i. But a code that detects every single-qubit error satisfies P h_i P ∝ P, so on the code space the sum acts as a multiple of the identity. The family therefore does nothing logical to first order, so the logical gates reachable transversally cannot fill a continuous neighbourhood. A finite group cannot be universal.",
        "The theorem is a statement about structure, not about noise. It does not say how expensive the workarounds are. In practice, the extra ingredient (usually magic-state distillation for the T gate) is often a large share of the cost in fault-tolerant resource estimates, which is why so much research targets it.",
      ],
      formula: [
        "Detection: P E_i P = c(E_i) P for every single-qubit E_i",
        "U(θ) = ⊗_i e^{−iθ h_i}  ⇒  P (Σ h_i) P = (Σ c_i) P",
        "⇒ transversal logical group is finite",
      ],
    },
    {
      h: "Ways around the theorem",
      table: {
        head: ["Approach", "Idea", "Example"],
        rows: [
          ["Magic states", "Prepare a special state, then use it to teleport a non-Clifford gate", "T gate via |T⟩ states (Bravyi–Kitaev)"],
          ["Code switching", "Move data between codes with complementary transversal gates", "Steane (H) ↔ Reed–Muller (T)"],
          ["Gauge fixing", "Use a subsystem code whose gauge choice changes which gates are transversal", "Subsystem codes with a switchable gauge"],
          ["Non-transversal fault-tolerant circuits", "Design a circuit that limits error spread by other means", "Flag-based gadgets"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "The Clifford group is finite",
      setup: "The Steane code's transversal gates give the logical Clifford group. Count the distinct single-qubit Clifford operations (ignoring global phase) by repeatedly multiplying H and S.",
      steps: [
        "Start from I and multiply by H or S until no new unitaries appear (up to phase)",
        "The search closes after 24 distinct operations",
        "These map the six states |0⟩, |1⟩, |±⟩, |±i⟩ among themselves",
      ],
      result: "A group with 24 elements cannot approximate an arbitrary rotation, so the Steane code's transversal set is not universal, exactly as Eastin–Knill requires. Adding T, which is not transversal on Steane, makes the set universal.",
    },
    {
      title: "A code that escapes the theorem",
      setup: "The three-qubit bit-flip code detects X errors but not Z errors. Apply the transversal rotation exp(−iθ(Z₁ + Z₂ + Z₃)/2) with θ = 0.2.",
      steps: [
        "|000⟩ picks up e^{−3iθ/2}; |111⟩ picks up e^{+3iθ/2}",
        "Relative logical phase: 3θ = 0.6 rad, a logical Z rotation by 0.6",
        "θ can be any value, so this is a continuous family of transversal logical gates",
      ],
      result: "There is no contradiction: the bit-flip code cannot detect a Z error on one qubit, so it does not meet the theorem's assumption. As soon as a code detects all single-qubit errors, such families disappear.",
    },
    {
      title: "What a small transversal rotation does to the Steane code",
      setup: "Apply exp(−iθ Σ Z_i / 2) to all 7 Steane qubits with θ = 0.1, starting from |0̄⟩ or |+̄⟩. Compute how much stays in the code space and what logical action it has.",
      steps: [
        "On the code space, Σ Z_i has expectation 0 in both |0̄⟩ and |1̄⟩, with no off-diagonal element: it acts as 0, as the theorem predicts",
        "Probability of staying in the code space: 98.27% (for both input states); at θ = 0.3, 86.05%",
        "The part that stays acquires a relative logical phase of only about 0.0017 rad, a second-order effect",
      ],
      result: "Instead of a logical rotation by roughly θ, the code sees mostly a detectable error (1.7% leaves the code space) and almost no logical action. Small transversal rotations look like noise to a code that detects single-qubit errors.",
    },
    {
      title: "Code switching to fill the gap",
      setup: "The Steane code has transversal H but not T; the 15-qubit Reed–Muller code has transversal T but not H. Plan a logical H then T.",
      steps: [
        "Apply H transversally on the Steane block (7 single-qubit gates)",
        "Switch the logical qubit to the Reed–Muller code by a fault-tolerant conversion circuit",
        "Apply T† to every qubit of the Reed–Muller block (15 gates), giving logical T",
        "Switch back when the next H is needed",
      ],
      result: "Each code supplies the gate the other lacks, so together they are universal. The cost moves into the switching circuits, which is the general pattern: Eastin–Knill does not stop universality, it decides where the expensive step goes.",
    },
  ],
  practice: [
    { q: "Who proved the theorem, and when was it published?", a: "Bryan Eastin and Emanuel Knill, Phys. Rev. Lett. 2009." },
    { q: "What assumption does the code need to satisfy?", a: "It detects an arbitrary error on any single subsystem." },
    { q: "How many single-qubit Clifford operations are there up to phase?", a: "24." },
    { q: "Does the theorem forbid a transversal T gate?", a: "No. It forbids a universal transversal set; the Reed–Muller code has transversal T but not H." },
    { q: "Name two ways around the theorem.", a: "Magic states and code switching (also gauge fixing)." },
    { q: "Why does the bit-flip code have continuous transversal gates?", a: "It does not detect Z errors, so it fails the theorem's assumption." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: transversal gate", href: "/dictionary/transversal-gate" },
    { label: "Dictionary: magic state", href: "/dictionary/magic-state" },
  ],
  sources: [
    { label: "B. Eastin and E. Knill, “Restrictions on transversal encoded quantum gate sets”, Phys. Rev. Lett. 102, 110502 (2009)", note: "arXiv abstract page opened 9 December 2026; statement of the theorem quoted from the abstract.", href: "https://arxiv.org/abs/0811.4262" },
    { label: "B. Zeng, A. Cross and I. L. Chuang, “Transversality versus universality for additive quantum codes”, arXiv:0706.1382 (2007)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0706.1382" },
    { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas”, Phys. Rev. A 71, 022316 (2005)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/0403025" },
    { label: "QuantumAtlas worked-example check", note: "Clifford group count, bit-flip-code phases and Steane leakage computed in NumPy on 9 December 2026." },
  ],
};
