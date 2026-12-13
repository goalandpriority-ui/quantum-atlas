import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const eulerAngleDecomposition: DictionaryTerm = {
  slug: "euler-angle-decomposition",
  term: "Euler Angle Decomposition",
  shortDefinition: "The fact that any single-qubit gate can be written, up to a global phase, as three rotations about two fixed axes, for example R_z(β) R_y(γ) R_z(δ); compilers use it to turn any single-qubit operation into a short sequence of native pulses.",
  category: "Gates & Circuits",
  definition: "A single qubit's state lives on the Bloch sphere, and every single-qubit gate is a rotation of that sphere. Leonhard Euler showed in the 18th century that any rotation in three dimensions can be built from three rotations about two axes. For qubits this means any gate, whether it is a Hadamard, a T gate or a messy rotation from an optimiser, can be written as R_z(β) R_y(γ) R_z(δ) times a phase that has no physical effect. The three angles are the gate's Euler angles. On real hardware this matters because only some rotations are cheap. Many superconducting and ion platforms implement Z rotations in software (virtual Z) and only a fixed X-type pulse physically, so every single-qubit gate becomes Z–pulse–Z–pulse–Z with at most two physical pulses.",
  technicalDefinition: "For any U ∈ U(2) there exist α, β, γ, δ with U = e^{iα} R_z(β) R_y(γ) R_z(δ), where R_n(θ) = exp(−iθ n·σ/2). Writing U = e^{iα} [[e^{−i(β+δ)/2} cos(γ/2), −e^{−i(β−δ)/2} sin(γ/2)], [e^{i(β−δ)/2} sin(γ/2), e^{i(β+δ)/2} cos(γ/2)]], γ = 2 arctan(|U₁₀|/|U₀₀|), and β, δ follow from the phases of the entries. Any two non-parallel axes work (ZYZ, ZXZ, XYX…). When γ = 0 or π the decomposition is not unique (only β + δ or β − δ is defined), the quantum analogue of gimbal lock. With √X (SX) as the only physical pulse, U = e^{iα} R_z(φ₁) √X R_z(φ₂) √X R_z(φ₃), using R_y(γ) = √X R_z(π − γ) √X R_z(π) up to phase.",
  analogy: "Think of steering a camera on a tripod with two knobs: one pans left–right (Z) and one tilts up–down (Y). Pan, tilt, pan again, and you can point the camera anywhere and set its roll as well. Euler angles are the three knob settings.",
  useCases: [
    "Compiling arbitrary single-qubit gates into native pulses",
    "Merging consecutive single-qubit gates into one",
    "Parametrising single-qubit layers in variational circuits",
    "Converting between rotation conventions in different SDKs",
  ],
  relatedTerms: [
    { slug: "rotation-gate", term: "Rotation Gate" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "kak-decomposition", term: "KAK Decomposition" },
    { slug: "transpilation", term: "Transpilation" },
    { slug: "s-gate", term: "S Gate (Phase Gate)" },
  ],
  misconceptions: [
    "Three rotations about three different axes are not needed; two axes used in a Z–Y–Z pattern are enough.",
    "Euler angles are not unique. Different angle sets, and different axis choices, can give the same gate.",
    "The global phase α is not always ignorable. It matters when the gate is later controlled by another qubit.",
  ],
  comparison: [
    "Euler (ZYZ) versus axis–angle form: Euler uses three angles about fixed axes; axis–angle uses one rotation about a single, gate-specific axis. Both describe the same gate.",
    "Euler decomposition versus KAK: Euler handles one qubit; KAK is the two-qubit analogue, splitting a gate into local parts and a three-parameter entangling core.",
    "ZYZ versus Z–SX–Z–SX–Z: the second form suits hardware where Z is virtual and √X is the only calibrated pulse.",
    "Exact Euler synthesis versus Clifford+T approximation: Euler gives exact continuous angles; fault-tolerant machines must approximate them with discrete gates (Solovay–Kitaev, gridsynth).",
    "Euler angles versus quaternions: quaternions avoid gimbal lock and compose by simple multiplication, which is why simulation code often stores rotations that way and converts to Euler angles only for hardware.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Form", value: "U = e^{iα} R_z(β) R_y(γ) R_z(δ)" },
    { label: "Polar angle", value: "γ = 2 arctan(|U₁₀| / |U₀₀|)" },
    { label: "Physical pulses", value: "At most two √X with virtual Z" },
    { label: "Gimbal lock", value: "γ = 0 or π: only a sum or difference of β, δ is fixed" },
  ],
  article: [
    {
      h: "Reading the angles from a matrix",
      p: [
        "Remove the global phase so the determinant is 1. The magnitude of the off-diagonal entry tells you how far the gate tilts the north pole: γ = 2 arctan(|U₁₀|/|U₀₀|). The phases of U₁₁ and U₁₀ then give β + δ and β − δ. A numerically robust implementation uses arctan2 and handles the cases where cos(γ/2) or sin(γ/2) vanishes. When γ = 0 the gate is a pure Z rotation and any split of the angle between β and δ works; this freedom is why compilers can merge adjacent Z rotations so easily.",
        "Merging gates is the everyday use. A run of single-qubit gates on one qubit, H, T, S, a parametrised R_y and so on, multiplies into one 2 × 2 unitary, which is then rewritten with at most three Euler rotations. A compiler pass of this kind often removes most single-qubit gates from a circuit.",
      ],
      formula: [
        "U = e^{iα} R_z(β) R_y(γ) R_z(δ)",
        "γ = 2 arctan(|U₁₀| / |U₀₀|)",
        "β + δ = 2 arg(U₁₁),  β − δ = 2 arg(U₁₀)  (after det U = 1)",
        "H = e^{iπ/2} R_z(0) R_y(π/2) R_z(π)",
      ],
    },
    {
      h: "ZYZ angles for some common gates (computed)",
      table: {
        head: ["Gate", "β", "γ", "δ"],
        rows: [
          ["H", "0°", "90°", "180°"],
          ["T·H", "45°", "90°", "−180°"],
          ["S·H", "90°", "90°", "−180°"],
          ["R_y(90°) · R_x(90°) (merged)", "—", "single rotation of 120° about (1, 1, −1)/√3", "—"],
        ],
        caption: "Angles from NumPy; each reconstruction matches the gate up to a global phase.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Euler angles of the Hadamard",
      setup: "Find β, γ, δ with H = e^{iα} R_z(β) R_y(γ) R_z(δ).",
      steps: [
        "det H = −1; divide by √(−1) = i to get a determinant-1 matrix",
        "|U₁₀|/|U₀₀| = 1, so γ = 2 arctan 1 = 90°",
        "Phases give β = 0°, δ = 180°",
        "Check: R_z(0) R_y(90°) R_z(180°) = −i H, so α = π/2",
      ],
      result: "The Hadamard is a 90° tilt about Y after a 180° turn about Z. Virtual-Z hardware implements it with one physical π/2 pulse plus frame changes.",
    },
    {
      title: "Merging two rotations into one",
      setup: "A circuit applies R_x(90°) and then R_y(90°). Find the single equivalent rotation.",
      steps: [
        "Multiply: M = R_y(90°) R_x(90°)",
        "Rotation angle: 2 arccos(|Tr M|/2) = 120°",
        "Axis: (0.577, 0.577, −0.577), i.e. (1, 1, −1)/√3",
      ],
      result: "Two quarter turns about different axes combine into a third of a turn about a diagonal axis. Rotations do not add like vectors, which is why compilers multiply matrices rather than adding angles.",
    },
    {
      title: "Two physical pulses are enough",
      setup: "A platform implements R_z for free (virtual Z) and has one calibrated pulse, √X. How many √X pulses does a general single-qubit gate need, and why not one?",
      steps: [
        "R_y(γ) = √X · R_z(π − γ) · √X · R_z(π) up to a global phase (matrix product order; checked numerically for several γ), so ZYZ becomes Z·√X·Z·√X·Z",
        "With one √X, the reachable tilt γ is fixed at 90°, so only gates with γ = 90° (such as H) are possible",
        "With two, γ can be anything from 0° to 180°",
      ],
      result: "Every single-qubit gate costs at most two physical pulses, and gates with γ = 90° cost one. Error per single-qubit gate is therefore close to twice the √X error at worst.",
    },
    {
      title: "Gimbal lock in practice",
      setup: "Decompose R_z(0.3) · R_z(0.5) and explain why the Euler angles are not unique.",
      steps: [
        "Product = R_z(0.8); |U₁₀| = 0, so γ = 0",
        "Then R_z(β) R_y(0) R_z(δ) = R_z(β + δ): any β, δ with β + δ = 0.8 work",
        "A robust compiler chooses β = 0.8, δ = 0 by convention",
      ],
      result: "When the middle rotation vanishes, the outer two collapse into one. Numerical code must handle this case explicitly, or tiny rounding errors produce wild-looking angles.",
    },
    {
      "title": "Euler angles of X, Y and √X",
      "setup": "Find Z–Y–Z angles (α, β, γ) with U = e^{iφ} Rz(α) Ry(β) Rz(γ) for the Pauli X, Pauli Y and √X gates.",
      "steps": [
        "Y: (0°, 180°, 0°), a pure Ry(180°) up to the phase i",
        "X: (−90°, 180°, 90°); the outer Z rotations turn the Y axis into the X axis",
        "√X: (−90°, 90°, 90°), the same frame change around Ry(90°)",
        "Each result was checked by rebuilding the matrix: overlap with the target is 1.000 up to global phase"
      ],
      "result": "Gates that rotate about an axis in the X–Y plane all share the pattern (−φ, β, φ): the outer Z rotations swing the Y axis round to the wanted axis, and β is the rotation angle. On hardware with virtual Z gates this means any such rotation costs one physical pulse."
    },
  ],
  practice: [
    { q: "How many rotations does a ZYZ decomposition use?", a: "Three (plus a global phase)." },
    { q: "Euler angle γ for any pure Z rotation?", a: "0." },
    { q: "Why do compilers merge single-qubit gates?", a: "Any product of single-qubit gates is one unitary, re-expressible with at most three rotations." },
    { q: "Maximum number of √X pulses needed for any single-qubit gate with virtual Z?", a: "Two." },
    { q: "Are Euler angles unique?", a: "No; there are equivalent sets, and at γ = 0 or π there is a continuous family." },
    { q: "Combined rotation angle of R_y(90°)R_x(90°)?", a: "120°." },
    {"q": "Z–Y–Z angles of Pauli Y?", "a": "(0°, 180°, 0°), up to global phase."},
    {"q": "How many real parameters does a single-qubit gate have, ignoring global phase?", "a": "Three."},
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Lesson: quantum gates", href: "/learn/quantum-gates" },
    { label: "Dictionary: rotation gate", href: "/dictionary/rotation-gate" },
    { label: "Dictionary: transpilation", href: "/dictionary/transpilation" },
  ],
  sources: [
    { label: "A. Barenco, C. H. Bennett, R. Cleve et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (Physical Review A 52, 3457, 1995)", note: "Opened 13 Dec 2026. Section 4, Lemma 4.1: every 2 × 2 unitary is a phase times Rz(α)·Ry(θ)·Rz(β) for real angles.", href: "https://arxiv.org/abs/quant-ph/9503016" },
    { label: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow and J. M. Gambetta, “Efficient Z-gates for quantum computing”, arXiv:1612.00858 (Physical Review A 96, 022330, 2017)", note: "Opened 11 Dec 2026. On superconducting qubits, zero-duration virtual Z gates set by the microwave drive phase, combined with two X(π/2) pulses, give any single-qubit gate.", href: "https://arxiv.org/abs/1612.00858" },
    { label: "QuantumAtlas worked-example check", note: "Angles and merged rotations computed in NumPy on 9 December 2026." },
  ],
};
