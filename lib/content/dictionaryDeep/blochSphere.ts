import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const blochSphere: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "From two amplitudes to one point",
      p: [
        "A qubit state α|0⟩ + β|1⟩ has four real numbers in it, but normalisation removes one and the unobservable global phase removes another. Two angles remain, and two angles are exactly what you need to name a point on the surface of a sphere. That sphere, with radius one, is the Bloch sphere.",
        "The polar angle θ is measured down from the north pole and the azimuth φ is measured around the equator from the +x direction. The state and the point are related by the formulas below.",
      ],
      formula: [
        "|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩",
        "r = (sin θ cos φ,  sin θ sin φ,  cos θ)",
        "r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩)",
      ],
    },
    {
      h: "Why the angle is halved",
      p: [
        "The state uses θ/2 while the sphere uses θ. This is what makes orthogonal states land on opposite points. |0⟩ is at θ = 0 and |1⟩ at θ = π; in the state formula the angle θ/2 goes only from 0 to π/2, from cos = 1 to sin = 1. So a 180° separation on the sphere is a 90° separation between state vectors, which is what orthogonal means.",
        "A consequence is that a full 360° rotation on the sphere multiplies the state by −1. That is a global phase and is invisible for a lone qubit, but it becomes visible when the rotation is controlled by another qubit, which is why controlled rotations need care when compiled.",
      ],
    },
    {
      h: "Landmarks on the sphere",
      table: {
        head: ["State", "Amplitudes", "Bloch vector (x, y, z)", "Where"],
        rows: [
          ["|0⟩", "1, 0", "(0, 0, 1)", "north pole"],
          ["|1⟩", "0, 1", "(0, 0, −1)", "south pole"],
          ["|+⟩", "1/√2, 1/√2", "(1, 0, 0)", "+x on the equator"],
          ["|−⟩", "1/√2, −1/√2", "(−1, 0, 0)", "−x on the equator"],
          ["|+i⟩", "1/√2, i/√2", "(0, 1, 0)", "+y on the equator"],
          ["|−i⟩", "1/√2, −i/√2", "(0, −1, 0)", "−y on the equator"],
          ["maximally mixed", "(not a pure state)", "(0, 0, 0)", "centre"],
        ],
      },
    },
    {
      h: "Gates are rotations",
      p: [
        "Every single-qubit gate, up to a global phase, is a rotation of the sphere about some axis by some angle. This gives a quick way to reason about circuits without matrices.",
      ],
      list: [
        "X, Y and Z are half turns (180°) about the x, y and z axes.",
        "H is a half turn about the axis halfway between x and z. It swaps the x and z axes, so it moves |0⟩ to |+⟩ and |+⟩ back to |0⟩.",
        "S is a quarter turn (90°) about z and T is an eighth turn (45°) about z. They change φ and leave θ alone, so they change no 0/1 probability.",
        "Rx(θ), Ry(θ) and Rz(θ) are rotations by θ about each axis. Any single-qubit gate can be written as Rz·Ry·Rz with three angles (the Euler decomposition).",
        "Rotations do not commute. H then S and S then H send |0⟩ to different places, as the worked example shows.",
      ],
    },
    {
      h: "Inside the ball: mixed states and noise",
      p: [
        "The surface holds the pure states. Points inside hold mixed states, described by a density matrix ρ = (I + r·σ)/2 with |r| ≤ 1. The length of the vector says how pure the state is: the purity Tr(ρ²) equals (1 + |r|²)/2, which is 1 on the surface and ½ at the centre.",
        "Noise has simple pictures here. Dephasing (T2 processes) shrinks the x and y components toward the z axis. Energy relaxation (T1) pulls the vector toward the north pole |0⟩. Depolarising noise shrinks the whole vector toward the centre. Seeing noise as a shape change of the sphere is often the fastest way to predict what an experiment will show.",
      ],
      formula: [
        "ρ = ½ (I + x·X + y·Y + z·Z)",
        "purity Tr(ρ²) = (1 + x² + y² + z²)/2",
        "dephasing:  (x, y, z) → (x·e^(−t/T2), y·e^(−t/T2), z)  (relaxation of z ignored)",
      ],
    },
    {
      h: "Distances on the sphere and fidelity",
      p: [
        "For two pure states, the overlap |⟨ψ|χ⟩|², called the fidelity, depends only on the angle Θ between their points: fidelity = cos²(Θ/2). Neighbouring points are nearly the same state, points 90° apart overlap by one half, and opposite points do not overlap at all.",
      ],
    },
    {
      h: "Limits of the picture",
      list: [
        "It works for one qubit only. Two qubits need 15 real parameters for a general mixed state, and entanglement cannot be drawn as two separate spheres: the reduced state of each half of a Bell pair sits at the centre of its own sphere even though the pair is pure.",
        "The global phase is lost. That is fine for one qubit but matters inside controlled operations.",
        "It is a map of states, not of physical space. The 'north pole' is not up in the laboratory, although for a spin-½ particle in a magnetic field the two pictures do line up, which is where Bloch's original use came from.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Bloch vector of |−⟩ and |+i⟩",
      setup: "Use x = 2·Re(α*β), y = 2·Im(α*β), z = |α|² − |β|².",
      steps: [
        "|−⟩: α = 1/√2, β = −1/√2  →  α*β = −1/2  →  (−1, 0, 0)",
        "|+i⟩: α = 1/√2, β = i/√2  →  α*β = i/2  →  (0, 1, 0)",
      ],
      result: "Both sit on the equator, 90° apart. They have identical 0/1 probabilities and differ only in φ.",
    },
    {
      title: "A rotation about z moves around the equator",
      setup: "Apply Rz(π/2) to |+⟩.",
      steps: [
        "|+⟩ is at (1, 0, 0)",
        "Rz(π/2) turns the sphere 90° about z, counter-clockwise seen from above",
        "(1, 0, 0) → (0, 1, 0), which is |+i⟩ (up to a global phase)",
        "z did not change, so P(0) = P(1) = 0.5 before and after",
      ],
      result: "Z-type rotations are invisible to a 0/1 measurement but change what a later H or X-basis measurement sees.",
    },
    {
      title: "Order matters: HS|0⟩ versus SH|0⟩",
      setup: "Apply S then H, and separately H then S, to |0⟩.",
      steps: [
        "S|0⟩ = |0⟩ (a z rotation leaves the north pole fixed), then H → |+⟩ at (1, 0, 0)",
        "H|0⟩ = |+⟩ at (1, 0, 0), then S turns 90° about z → |+i⟩ at (0, 1, 0)",
      ],
      result: "The same two gates in the opposite order end 90° apart. Rotations about different axes do not commute.",
    },
    {
      title: "Purity of a mixed state",
      setup: "A qubit is |0⟩ with probability 0.9 and |1⟩ with probability 0.1 (no coherence between them).",
      steps: [
        "z = 0.9 − 0.1 = 0.8, x = y = 0",
        "|r| = 0.8, so the point is inside the ball",
        "purity = (1 + 0.8²)/2 = (1 + 0.64)/2 = 0.82",
      ],
      result: "A purity of 0.82 means the state is noticeably mixed. A pure state would give 1.",
    },
    {
      title: "Fidelity from the angle",
      setup: "Find |⟨ψ|χ⟩|² for |0⟩ and |+⟩, and for two states 60° apart on the sphere.",
      steps: [
        "|0⟩ at the pole and |+⟩ on the equator are 90° apart: cos²(45°) = 0.5",
        "Direct check: |⟨0|+⟩|² = (1/√2)² = 0.5",
        "60° apart: cos²(30°) = 0.75",
      ],
      result: "An over-rotation of a few degrees gives a fidelity loss of only about (Θ/2)², which is why small calibration errors look tiny per gate and add up over long circuits.",
    },
  ],
  practice: [
    { q: "Where is the state (√3/2)|0⟩ + (1/2)|1⟩?", a: "cos(θ/2) = √3/2 so θ = 60°, and φ = 0. The vector is (sin 60°, 0, cos 60°) ≈ (0.866, 0, 0.5)." },
    { q: "Which gate maps |+⟩ to |−⟩, and what rotation is it?", a: "Z. It is a 180° turn about the z axis, which sends (1, 0, 0) to (−1, 0, 0)." },
    { q: "A Bloch vector has length 0.6. What is the purity?", a: "(1 + 0.36)/2 = 0.68." },
    { q: "Why do |0⟩ and |1⟩ appear opposite each other when the angle between the vectors is 90°?", a: "Because the state uses θ/2. The sphere doubles every angle, so orthogonal states (90° in the state space) are 180° apart on the sphere." },
    { q: "Can you draw the state of one qubit from a Bell pair on its own sphere?", a: "Yes, but it sits at the centre: its reduced state is maximally mixed. The correlations that make the pair pure are not visible on either single sphere." },
  ],
  tryIt: [
    { label: "Bloch Sphere Lab: rotate a qubit and read the coordinates", href: "/bloch-sphere" },
    { label: "Bloch Sphere Lab guide: rotation gates Rx, Ry, Rz", href: "/bloch-sphere/rotation-gates-rx-ry-rz" },
    { label: "Bloch Sphere Lab guide: why gate order matters", href: "/bloch-sphere/why-gate-order-matters" },
    { label: "Quantum Channels Lab: see noise reshape the Bloch ball", href: "/quantum-channels-lab" },
    { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" },
  ],
  sources: [
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Bloch sphere”", note: "Opened 11 Dec 2026. The parametrisation cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩, the poles and equator points, orthogonal states as antipodal points, mixed states inside the Bloch ball with I/2 at the centre, and the Pauli expansion that gives the Bloch vector.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/bloch-sphere" },
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Limitations on quantum information”", note: "Opened 11 Dec 2026. States that differ by a global phase are equivalent, while relative phase matters; the no-cloning theorem; non-orthogonal states cannot be discriminated perfectly, and a CNOT copies standard basis states.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "QuantumAtlas worked-example check", note: "All vectors and numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
