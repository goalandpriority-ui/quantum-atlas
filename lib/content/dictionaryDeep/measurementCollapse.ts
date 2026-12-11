import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const measurementCollapse: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "The measurement rule in three parts",
      p: [
        "Textbook quantum mechanics describes an ideal (projective) measurement with three statements. First, the possible results are labelled by a set of orthogonal states, the measurement basis. Second, the probability of each result is the squared size of the state's component along that basis state (the Born rule). Third, right after the measurement the system is left in the basis state that matches the result. The third part is what people call collapse.",
      ],
      formula: [
        "|ψ⟩ = Σₖ cₖ |k⟩",
        "P(k) = |cₖ|² = |⟨k|ψ⟩|²",
        "after result k:  |ψ⟩ → |k⟩",
      ],
    },
    {
      h: "Partial measurement: measuring some qubits and not others",
      p: [
        "In a quantum computer you often measure only part of the register, for example an ancilla in error correction or the counting register in phase estimation. The rule then works like this: add up the probabilities of all bit strings that agree with the observed result, keep only those terms in the state, and rescale them so their probabilities sum to one.",
        "This is where collapse becomes a useful tool rather than just a loss. Measuring one half of an entangled state changes what the other half is, without touching it. Measuring a syndrome qubit tells you which error happened while leaving the encoded data in a definite, correctable state. The projection is the mechanism that turns a continuous range of small errors into a discrete set of fixable ones.",
      ],
      formula: [
        "P(first qubit = 0) = Σ_y |c₀ᵧ|²",
        "post-measurement state = (Σ_y c₀ᵧ |0y⟩) / √P(first = 0)",
      ],
    },
    {
      h: "Measurement disturbs: complementary bases",
      p: [
        "Measuring in one basis erases information about a complementary one. If a qubit is |0⟩ and you measure it in the X basis, you get + or − at random, and the qubit is now |+⟩ or |−⟩. A following 0/1 measurement is then a coin toss, even though before the X measurement it would have given 0 every time.",
        "This is not a flaw of clumsy instruments; it follows from the rule above for any ideal measurement. It is what BB84 key distribution relies on: an eavesdropper who measures in the wrong basis leaves a trace that Alice and Bob can detect as an error rate of about 25% on the affected bits.",
      ],
    },
    {
      h: "Collapse, decoherence and the measurement problem",
      p: [
        "Decoherence explains a lot of what collapse describes. When a qubit interacts with a measuring device and its environment, the qubit becomes entangled with them, and from the qubit's point of view the superposition turns into a mixture of the possible outcomes. That happens fast, and it explains why no interference between outcomes is ever seen afterwards.",
        "Decoherence does not by itself pick one outcome. Why a single definite result is experienced, rather than a mixture, is the measurement problem, and the different interpretations of quantum mechanics answer it differently: some add a real collapse process, some say all outcomes occur in branches, some add hidden positions. They all make the same predictions for the experiments a quantum computer runs, which is why engineers can use the three-part rule without settling the debate.",
      ],
    },
    {
      h: "How a real qubit is read out",
      table: {
        head: ["Platform", "How 0 and 1 are told apart", "Typical issue"],
        rows: [
          ["Superconducting", "The qubit shifts the frequency of a coupled microwave resonator; a short microwave probe of the resonator returns a signal whose phase depends on the state", "Readout takes time comparable to many gates and can excite or relax the qubit"],
          ["Trapped ion", "A laser makes one state fluoresce and the other stay dark; a camera or photon counter sees light or no light", "Light scattered into neighbouring ions"],
          ["Neutral atom", "Similar fluorescence imaging, often after pushing one state out of the trap", "Atom loss during imaging"],
          ["Spin qubit", "Spin-dependent tunnelling of an electron, detected by a nearby charge sensor", "Slow compared with gates; thermal tunnelling errors"],
          ["Photonic", "A single-photon detector clicks or does not in a given path or time bin", "Detector efficiency and dark counts"],
        ],
      },
    },
    {
      h: "Readout error and how it is corrected",
      p: [
        "Real measurements sometimes report the wrong bit. The errors are summarised in a confusion matrix: P(read 0 | was 0), P(read 1 | was 0), and so on. When the matrix is known from calibration runs, measured probability vectors can be corrected by inverting it. This works on averages over many shots, not on individual results, and it amplifies statistical noise when the errors are large.",
        "Mid-circuit measurement, where some qubits are measured and the circuit continues with operations conditioned on the result, is a newer capability on several platforms. Error correction needs it, because syndromes must be measured repeatedly while the data qubits keep their state.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Measure one qubit of a two-qubit state",
      setup: "The state is (|00⟩ + |01⟩ + |10⟩)/√3. Measure only the first qubit.",
      steps: [
        "Strings starting with 0: |00⟩ and |01⟩, each with probability 1/3",
        "P(first = 0) = 1/3 + 1/3 = 2/3,  P(first = 1) = 1/3",
        "If 0: keep (|00⟩ + |01⟩)/√3 and rescale by √(2/3)  →  (|00⟩ + |01⟩)/√2 = |0⟩|+⟩",
        "If 1: keep |10⟩  →  |1⟩|0⟩",
      ],
      result: "After the measurement the second qubit is |+⟩ or |0⟩ depending on the first result. The two qubits were entangled, so measuring one changed the other's state.",
    },
    {
      title: "Repeated measurement gives the same answer",
      setup: "A qubit in 0.6|0⟩ + 0.8|1⟩ is measured twice in a row in the 0/1 basis.",
      steps: [
        "First measurement: P(0) = 0.36, P(1) = 0.64",
        "Suppose it gives 1: the state is now |1⟩",
        "Second measurement: P(1) = 1",
      ],
      result: "Collapse makes results repeatable. If repeated readouts on hardware disagree, that is readout error or relaxation between the two measurements, not physics changing its mind.",
    },
    {
      title: "Measuring in X destroys the Z information",
      setup: "Start in |0⟩. Measure in the X basis, then in the Z basis.",
      steps: [
        "|0⟩ = (|+⟩ + |−⟩)/√2, so the X measurement gives + or − with probability ½ each",
        "The state becomes |+⟩ or |−⟩",
        "Either way, a Z measurement now gives 0 or 1 with probability ½",
        "Without the X measurement, Z would have given 0 with probability 1",
      ],
      result: "The middle measurement turned a certain result into a coin toss. This is the effect BB84 uses to detect eavesdroppers.",
    },
    {
      title: "Correct readout error with a confusion matrix",
      setup: "Calibration shows P(read 0 | 0) = 0.98, P(read 1 | 0) = 0.02, P(read 0 | 1) = 0.05, P(read 1 | 1) = 0.95. The true state gives P(0) = 0.2, P(1) = 0.8.",
      steps: [
        "Expected measured P(0) = 0.98 × 0.2 + 0.05 × 0.8 = 0.196 + 0.040 = 0.236",
        "Expected measured P(1) = 0.02 × 0.2 + 0.95 × 0.8 = 0.004 + 0.760 = 0.764",
        "Inverting the matrix on (0.236, 0.764) gives back (0.2, 0.8)",
      ],
      result: "Uncorrected, the qubit looks 3.6 percentage points more likely to be 0 than it is. Correction fixes the average, but with finite shots it also enlarges the error bars.",
    },
  ],
  practice: [
    { q: "A qubit is (|0⟩ + 2i|1⟩)/√5. What is P(1), and what is the state after a measurement that gives 1?", a: "P(1) = |2i|²/5 = 4/5 = 0.8. After the result 1 the state is |1⟩ (any phase on it is global and irrelevant)." },
    { q: "In the Bell state (|00⟩ + |11⟩)/√2, Alice measures and gets 1. What is Bob's state?", a: "|1⟩. Only the |11⟩ term agrees with her result, so the state collapses to |11⟩." },
    { q: "Why does measuring a stabilizer in error correction not destroy the encoded information?", a: "The stabilizer measurement only asks which error subspace the state is in. The encoded logical information has the same value in all those subspaces, so the projection reveals the error and not the data." },
    { q: "Is collapse the same as decoherence?", a: "No. Decoherence is uncontrolled entanglement with the environment that removes interference. Collapse is the update rule after a measurement result is known. Decoherence explains why outcomes stop interfering; it does not by itself select one outcome." },
    { q: "With P(read 1 | 1) = 0.95, what fraction of runs of a qubit truly in |1⟩ will be reported as 0?", a: "5%." },
  ],
  tryIt: [
    { label: "BB84 Quantum Key Lab: see measurement in the wrong basis create errors", href: "/bb84-quantum-key-lab" },
    { label: "Readout error correction calculator", href: "/calculators/readout-error-correction-calculator" },
    { label: "Quantum Tomography Lab: reconstruct a state from measurements in three bases", href: "/tomography-lab" },
    { label: "Error Correction Lab: syndrome measurement in action", href: "/quantum-error-correction-lab" },
    { label: "Lesson: Schrödinger's cat and measurement", href: "/learn/schrodingers-cat-and-measurement" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Limitations on quantum information”", note: "Opened 11 Dec 2026. States that differ by a global phase are equivalent, while relative phase matters; the no-cloning theorem; non-orthogonal states cannot be discriminated perfectly, and a CNOT copies standard basis states.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information" },
    { label: "W. H. Zurek, “Decoherence, einselection, and the quantum origins of the classical”, arXiv:quant-ph/0105127 (Reviews of Modern Physics 75, 715, 2003)", note: "Opened 11 Dec 2026. The environment monitors certain observables of a system and destroys interference between their pointer states (einselection); in a measurement this turns system–apparatus entanglement into classical correlation.", href: "https://arxiv.org/abs/quant-ph/0105127" },
    { label: "QuantumAtlas worked-example check", note: "All numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
