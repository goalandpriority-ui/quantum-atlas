import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const virtualZGate: DictionaryTerm = {
  slug: "virtual-z-gate",
  term: "Virtual Z Gate",
  shortDefinition: "A Z rotation implemented with no pulse at all, by shifting the phase of every later drive pulse on that qubit in software; it takes zero time and has essentially zero error, which is why Rz gates are 'free' on superconducting and many other platforms.",
  category: "Gates & Circuits",
  definition: "On most qubit platforms, X and Y rotations are made by driving the qubit with a microwave or laser pulse, and the phase of that drive sets the rotation axis in the equatorial plane of the Bloch sphere. A Z rotation, by contrast, just changes the qubit's phase relative to the drive. Instead of physically rotating the qubit, the controller can rotate its own reference frame: it adds the angle to a running phase offset and shifts the phase of every subsequent pulse on that qubit. The qubit never notices a gate; the next pulses are simply aimed along a different axis. Because nothing is played, the 'gate' takes no time and adds no error. This trick, described for transmons by McKay and co-authors in 2017, is why compilers rewrite circuits so that as many operations as possible become Z rotations, and why native gate sets such as {Rz, √X, CNOT} treat Rz as costless.",
  technicalDefinition: "A drive pulse with phase φ implements R_φ(θ) = R_z(φ) R_x(θ) R_z(−φ), a rotation by θ about the axis (cos φ, sin φ, 0). Hence R_x(θ) R_z(λ) = R_z(λ) R_{−λ}(θ): a Z rotation can be pushed through later pulses by changing their phases, until it reaches the end of the circuit, where a Z-basis measurement ignores it. Two-qubit gates must commute with the frame change or be adjusted: diagonal gates such as CZ commute with Z rotations on either qubit; for cross-resonance-type gates the target-qubit frame must also be updated on the drives that address it. Frames must also track the qubit's frequency: a calibration error δf shows up as a phase drift 2πδf·t that virtual Z cannot remove because it is not known. The approach applies whenever every operation on the qubit is defined relative to a controllable phase reference.",
  analogy: "Instead of turning a heavy statue to face north, you turn the map and the compass in your hand. Everyone using your directions afterwards walks the right way, and the statue never had to move.",
  useCases: [
    "Zero-cost Rz, S, T (on NISQ hardware) and phase gates",
    "Reducing single-qubit gates to at most two physical pulses",
    "Implementing the phase corrections of two-qubit gate calibrations",
    "Frame tracking for frequency changes and Stark shifts",
  ],
  relatedTerms: [
    { slug: "rotation-gate", term: "Rotation Gate" },
    { slug: "euler-angle-decomposition", term: "Euler-Angle Decomposition" },
    { slug: "pulse-level-control", term: "Pulse-Level Control" },
    { slug: "s-gate", term: "S Gate" },
    { slug: "native-gate-set", term: "Native Gate Set" },
    { slug: "transpilation", term: "Transpilation" },
  ],
  misconceptions: [
    "A virtual Z is not an approximation. It is exact as long as every later operation is defined relative to the tracked phase.",
    "Virtual Z does not mean phase errors are free. Unknown frequency drifts still cause phase errors; virtual Z only implements intended rotations.",
    "On error-corrected hardware a logical T gate is not virtual. Physical Z rotations are free, but logical non-Clifford gates need magic states.",
    "It is not limited to superconducting qubits. Trapped ions and other platforms with phase-controlled drives use the same idea.",
  ],
  comparison: [
    "Virtual Z versus physical Z pulse: a physical Z (for example by briefly detuning the qubit) costs time and adds error; virtual Z costs neither.",
    "Virtual Z versus a Pauli frame: both are classical bookkeeping; a Pauli frame tracks owed Pauli corrections, a virtual-Z frame tracks continuous phase angles.",
    "Rz versus √X in a native set: Rz is virtual; √X is a real pulse with real error, so compilers count √X and two-qubit gates as the costs.",
    "Virtual Z versus Z errors from crosstalk: intended phases are free; unintended ones from ZZ coupling or drift must be calibrated or echoed away.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Duration", value: "0 ns" },
    { label: "Error", value: "Essentially zero (bookkeeping)" },
    { label: "Identity", value: "R_x(θ) R_z(λ) = R_z(λ) R_{−λ}(θ)" },
    { label: "Described for transmons", value: "McKay et al., 2017" },
  ],
  article: [
    {
      h: "Pushing Z rotations through pulses",
      p: [
        "Suppose a circuit has R_z(λ) followed by a physical X-type pulse. Rewrite the pair as R_z(λ) followed by the same pulse with its phase shifted by −λ. The R_z(λ) has now moved past the pulse. Repeat for every later pulse, and the accumulated Z rotation reaches the end of the circuit, where it is followed by a Z-basis measurement that cannot see it. The controller only needs one number per qubit, the running frame angle, and subtracts it from the phase of each pulse it plays.",
        "Two-qubit gates need care. A CZ is diagonal, so Z rotations pass through it on both qubits. A cross-resonance gate drives the control qubit at the target's frequency, so the target's frame must be applied to that drive too; control stacks handle this by giving each drive channel the frame of the qubit whose frequency it uses.",
      ],
      formula: [
        "R_φ(θ) = R_z(φ) R_x(θ) R_z(−φ)",
        "R_x(θ) R_z(λ) = R_z(λ) R_{−λ}(θ)",
        "Any U = R_z(a) √X R_z(b) √X R_z(c) up to phase: 2 physical pulses",
      ],
    },
    {
      h: "What costs what in an {Rz, √X, CNOT} circuit",
      table: {
        head: ["Gate", "Physical pulses", "Typical duration"],
        rows: [
          ["Rz(θ), S, T, Z", "0", "0 ns"],
          ["√X, X", "1", "Tens of ns"],
          ["H", "1 (√X with two virtual Z)", "One √X"],
          ["General U", "2", "Two √X"],
          ["CNOT / ECR", "1 two-qubit gate + single-qubit pulses", "Hundreds of ns"],
        ],
        caption: "Durations are typical orders of magnitude for transmon devices, not a specific device.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A phase-shifted pulse is a rotated axis",
      setup: "Check numerically that R_z(0.9) R_x(1.3) R_z(−0.9) equals a rotation by 1.3 rad about the axis (cos 0.9, sin 0.9, 0).",
      steps: [
        "Axis: (0.622, 0.783, 0)",
        "Both matrices agree to machine precision",
        "So shifting the drive phase by 0.9 rad is the same as sandwiching the pulse between Z rotations",
      ],
      result: "This identity is the whole trick: a Z rotation and a drive-phase shift are interchangeable, so Z rotations can be absorbed into the phases of pulses that are played anyway.",
    },
    {
      title: "Compiling S, √X, T, √X with virtual Z",
      setup: "A qubit starts in |0⟩ and receives S, then √X, then T, then √X, then a Z-basis measurement. Find the drive phases of the two physical pulses, and check the outcome probabilities.",
      steps: [
        "S adds π/2 to the frame, so the first √X is played with phase −π/2",
        "T adds π/4, so the second √X is played with phase −3π/4",
        "The leftover R_z(3π/4) at the end is dropped before the Z measurement",
        "Probabilities: P(0) = 0.1464, P(1) = 0.8536 for both the original and the compiled circuit",
      ],
      result: "Four gates became two pulses with shifted phases, and the result is identical. Every Rz in a circuit can be removed this way, which is why single-qubit gate counts on such hardware only count √X pulses.",
    },
    {
      title: "Time saved in a typical circuit",
      setup: "A compiled circuit has 120 Rz gates, 80 √X pulses of 35 ns and 30 CNOTs of 300 ns on a critical path where all are sequential. If Rz were a physical 35 ns pulse, how much longer would the circuit run?",
      steps: [
        "With virtual Z: 80 × 35 + 30 × 300 = 2,800 + 9,000 = 11,800 ns",
        "With physical Z: add 120 × 35 = 4,200 ns, giving 16,000 ns",
        "That is 36% longer, with 120 extra chances for error",
      ],
      result: "Making Z rotations free removes a large share of single-qubit gate time and error. It also changes compiler strategy: an optimiser will happily add Z rotations if that removes a √X or a CNOT.",
    },
    {
      title: "What virtual Z cannot fix",
      setup: "A qubit's drive frequency is miscalibrated by 20 kHz. How much phase error builds up over a 10 µs circuit, and why can't virtual Z remove it?",
      steps: [
        "Phase drift = 2π × 20 × 10³ × 10 × 10⁻⁶ = 1.26 rad",
        "Virtual Z implements rotations the controller knows about; this drift is unknown until measured",
        "Once measured (for example by a Ramsey experiment), the frequency is corrected and the error disappears",
      ],
      result: "Frame tracking is only as good as the frequency calibration. A 20 kHz error is a 72° phase error after 10 µs, which is why qubit frequencies are recalibrated regularly.",
    },
  ],
  practice: [
    { q: "How long does a virtual Z gate take?", a: "Zero time." },
    { q: "How many physical √X pulses does a general single-qubit gate need?", a: "Two." },
    { q: "Does R_z commute with CZ?", a: "Yes, on either qubit." },
    { q: "What happens to the final frame before a Z-basis measurement?", a: "It is dropped; it does not affect the outcome." },
    { q: "Phase drift from a 5 kHz error over 20 µs?", a: "2π × 5 × 10³ × 20 × 10⁻⁶ ≈ 0.63 rad." },
    { q: "Is a logical T gate in the surface code virtual?", a: "No; it needs a magic state." },
  ],
  tryIt: [
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: rotation gate", href: "/dictionary/rotation-gate" },
    { label: "Dictionary: Euler-angle decomposition", href: "/dictionary/euler-angle-decomposition" },
  ],
  sources: [
    { label: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow and J. M. Gambetta, “Efficient Z-gates for quantum computing”, arXiv:1612.00858 (Physical Review A 96, 022330, 2017)", note: "Opened 11 Dec 2026. On superconducting qubits, zero-duration virtual Z gates set by the microwave drive phase, combined with two X(π/2) pulses, give any single-qubit gate.", href: "https://arxiv.org/abs/1612.00858" },
    { label: "QuantumAtlas worked-example check", note: "Rotation identities and the compiled sequence checked in NumPy on 9 December 2026; durations are illustrative." },
  ],
};
