import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const blochVector: DictionaryTerm = {
  slug: "bloch-vector",
  term: "Bloch Vector",
  shortDefinition: "The three numbers r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩) that fully describe a single-qubit state through ρ = (I + r·σ)/2; its length is 1 for pure states and less than 1 for mixed ones.",
  category: "Math Foundations",
  definition: "The Bloch vector packs a qubit's state into an arrow in ordinary three-dimensional space. Its three components are the expectation values of the Pauli operators X, Y and Z, so each can be measured directly by repeating a circuit and averaging. The arrow's direction says which pure state the qubit is closest to, and its length says how pure the state is: 1 for a pure state on the surface of the Bloch sphere, 0 for the maximally mixed state at the centre. Gates rotate the arrow, noise shrinks or shifts it, and measurement probabilities are read off its projections.",
  technicalDefinition: "Any qubit density matrix can be written ρ = (I + xX + yY + zZ)/2 with r = (x, y, z) ∈ ℝ³ and |r| ≤ 1, where x = Tr(ρX), y = Tr(ρY), z = Tr(ρZ). In matrix entries, z = ρ₀₀ − ρ₁₁ and ρ₀₁ = (x − iy)/2. Purity is Tr(ρ²) = (1 + |r|²)/2; eigenvalues of ρ are (1 ± |r|)/2. A unitary U acts as a rotation R ∈ SO(3) on r. The probability of outcome + when measuring along unit vector n is (1 + r·n)/2. Trace distance between two qubit states is |r − s|/2. For d > 2 the generalised Bloch vector has d² − 1 components and the allowed region is no longer a ball.",
  analogy: "Think of the Bloch vector as a compass needle inside a ball. A sharp, pure state is a needle reaching all the way to the shell. Noise is like a fog that shortens the needle; at full fog it shrinks to a point at the centre, pointing nowhere. Gates turn the ball without changing the needle's length.",
  useCases: [
    "Visualising single-qubit gates as rotations",
    "Reading tomography results: three averages give the whole state",
    "Describing T1 and T2 decay as shrinking and shifting of the vector",
    "Computing measurement probabilities and distances quickly",
  ],
  relatedTerms: [
    { slug: "bloch-sphere", term: "Bloch Sphere" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "pauli-gates", term: "Pauli Gates" },
    { slug: "purity", term: "Purity" },
    { slug: "quantum-state-tomography", term: "Quantum State Tomography" },
    { slug: "rotation-gate", term: "Rotation Gate" },
  ],
  misconceptions: [
    "The Bloch vector is not the state vector. |ψ⟩ has two complex amplitudes; r has three real components and describes ρ, so it also covers mixed states.",
    "Orthogonal states are not at 90° on the sphere. |0⟩ and |1⟩ are orthogonal and their Bloch vectors point in opposite directions, 180° apart.",
    "There is no simple Bloch ball for several qubits. Two qubits need 15 real numbers, and not every point in that 15-dimensional cube is a valid state.",
  ],
  comparison: [
    "Bloch vector versus Bloch sphere: the sphere is the surface of all pure states; the vector is a single state's position, inside the ball if mixed.",
    "Bloch vector versus density matrix: they carry the same information for one qubit. The vector is easier to picture and to update under rotations; the matrix is the form needed for multi-qubit calculations.",
    "Bloch vector versus state vector angles: a pure state cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩ has r = (sin θ cos φ, sin θ sin φ, cos θ). The half-angle explains why orthogonal states are antipodal.",
    "Estimated versus physical vector: an estimate from finite shots can have length greater than 1. Such an estimate must be projected back into the ball before it is used as a state.",
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Components", value: "r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩)" },
    { label: "State", value: "ρ = (I + r·σ)/2" },
    { label: "Purity", value: "(1 + |r|²)/2" },
    { label: "Measurement along n", value: "P(+) = (1 + r·n)/2" },
  ],
  article: [
    {
      h: "Three numbers, three measurements",
      p: [
        "Each component of the Bloch vector is the average of a ±1 measurement. To find z, measure in the computational basis and compute P(0) − P(1). To find x, apply a Hadamard first and do the same. To find y, apply S† and then H before measuring. Three circuits, each repeated enough times, give the full state of a qubit. This is single-qubit tomography in its simplest form.",
        "The same components appear in the matrix directly. The diagonal of ρ is (1 + z)/2 and (1 − z)/2. The off-diagonal entry ρ₀₁ = (x − iy)/2 holds the phase information: its size is the length of the vector's projection onto the equator, and its argument is −φ.",
      ],
      formula: [
        "ρ = ½ [[1 + z, x − iy], [x + iy, 1 − z]]",
        "x = 2 Re ρ₀₁,   y = −2 Im ρ₀₁,   z = ρ₀₀ − ρ₁₁",
        "eigenvalues of ρ:  (1 ± |r|)/2",
        "U ρ U†  ↔  r → R r,  R a rotation",
      ],
    },
    {
      h: "Noise as motion of the vector",
      p: [
        "Single-qubit noise has a clean geometric picture. Pure dephasing shrinks the x and y components by e^(−t/T_φ) and leaves z alone: the vector collapses towards the z axis. Energy relaxation shrinks x and y by e^(−t/2T₁) and pulls z towards +1, the ground state. Depolarising noise shrinks the whole vector uniformly. A general single-qubit channel is an affine map r → M r + c, where M is a 3 × 3 real matrix and c a shift; physical channels must keep the ball inside itself.",
      ],
      table: {
        head: ["Process", "x, y", "z"],
        rows: [
          ["Rotation by a gate", "Rotated", "Rotated"],
          ["Pure dephasing", "× e^(−t/T_φ)", "Unchanged"],
          ["Energy relaxation (T₁)", "× e^(−t/2T₁)", "1 − (1 − z)e^(−t/T₁)"],
          ["Depolarising (p)", "× (1 − p)", "× (1 − p)"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "From a density matrix to its Bloch vector",
      setup: "ρ = [[0.7, 0.2 − 0.1i], [0.2 + 0.1i, 0.3]]. Find r, its length and the purity.",
      steps: [
        "z = 0.7 − 0.3 = 0.4",
        "x = 2 Re ρ₀₁ = 0.4; y = −2 Im ρ₀₁ = 0.2",
        "|r| = √(0.16 + 0.04 + 0.16) = 0.6",
        "Purity: (1 + 0.36)/2 = 0.68; eigenvalues (1 ± 0.6)/2 = 0.8 and 0.2",
      ],
      result: "The state is mixed, sitting 60% of the way from the centre to the surface. Its eigenvalues come straight from the length, without diagonalising the matrix.",
    },
    {
      title: "Measuring along a tilted axis, then applying a Hadamard",
      setup: "Use the same r = (0.4, 0.2, 0.4). Find P(+) along n = (1, 1, 0)/√2, then the Bloch vector after a Hadamard.",
      steps: [
        "r·n = (0.4 + 0.2)/√2 = 0.4243",
        "P(+) = (1 + 0.4243)/2 = 0.712",
        "The Hadamard is a 180° rotation about (x + z)/√2: it swaps x and z and flips y",
        "New vector: (0.4, −0.2, 0.4)",
      ],
      result: "The length stays 0.6: gates move the vector but cannot purify or mix it. Every single-qubit unitary acts this way, as a rotation of the ball.",
    },
    {
      title: "An estimate that falls outside the ball",
      setup: "From 1,000 shots per basis an experiment estimates ⟨X⟩ = 0.72, ⟨Y⟩ = 0.05, ⟨Z⟩ = 0.71.",
      steps: [
        "Length: √(0.5184 + 0.0025 + 0.5041) = 1.012, greater than 1",
        "The matrix (I + r·σ)/2 would have eigenvalue (1 − 1.012)/2 = −0.006, so it is not a valid state",
        "Statistical error per component is about √((1 − 0.72²)/1000) ≈ 0.022, so the excess is within noise",
        "Simplest fix: rescale to length 1, giving (0.711, 0.049, 0.701)",
      ],
      result: "Shot noise easily pushes a near-pure estimate outside the ball. Tomography software therefore fits a physical state (for example by maximum likelihood) instead of using raw averages.",
    },
    {
      "title": "Following a Bloch vector through T1 and T2",
      "setup": "A qubit starts in |+⟩, r = (1, 0, 0). It idles for 40 µs on a device with T₁ = 100 µs and T₂ = 80 µs (illustrative values).",
      "steps": [
        "Transverse decay: x = e^(−40/80) = 0.6065, y stays 0",
        "Longitudinal recovery towards |0⟩: z = 1 − e^(−40/100) = 0.3297",
        "New vector (0.6065, 0, 0.3297), length 0.690",
        "Purity (1 + 0.690²)/2 = 0.738; P(+) in an X measurement = (1 + 0.6065)/2 = 0.803"
      ],
      "result": "The vector both shrinks and tilts upwards: dephasing pulls it towards the z axis and relaxation pulls it towards the north pole. Fitting these two motions in experiments is exactly how T₁ and T₂ are measured."
    },
  ],
  practice: [
    { q: "What is the Bloch vector of |−⟩?", a: "(−1, 0, 0)." },
    { q: "What is the Bloch vector of I/2?", a: "(0, 0, 0)." },
    { q: "A state has r = (0, 0.6, 0.8). Is it pure?", a: "Yes: |r| = 1." },
    { q: "For r = (0, 0, 0.5), what is P(0) in a Z measurement?", a: "(1 + 0.5)/2 = 0.75." },
    { q: "How many real numbers describe a general two-qubit state?", a: "15." },
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" },
    { label: "Dictionary: Bloch sphere", href: "/dictionary/bloch-sphere" },
  ],
  sources: [
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Bloch sphere”", note: "Opened 11 Dec 2026. The parametrisation cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩, the poles and equator points, orthogonal states as antipodal points, mixed states inside the Bloch ball with I/2 at the centre, and the Pauli expansion that gives the Bloch vector.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/bloch-sphere" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
