import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const rotationGate: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "Rotations about the three axes",
      p: [
        "Rotation gates turn the Bloch sphere by a chosen angle θ about the x, y or z axis. Unlike fixed gates such as H or T, they take a continuous parameter, which is why they are the basic building block of variational circuits and of hardware pulses. Each is the exponential of a Pauli matrix.",
      ],
      formula: [
        "Rx(θ) = e^(−iθX/2) = cos(θ/2)·I − i·sin(θ/2)·X",
        "Ry(θ) = e^(−iθY/2) = [[cos(θ/2), −sin(θ/2)], [sin(θ/2), cos(θ/2)]]",
        "Rz(θ) = e^(−iθZ/2) = diag(e^(−iθ/2), e^(iθ/2))",
        "Rn(θ) = cos(θ/2)·I − i·sin(θ/2)·(n_x X + n_y Y + n_z Z)",
      ],
    },
    {
      h: "Why the formula has θ/2",
      p: [
        "A rotation by θ on the sphere uses θ/2 in the matrix for the same reason the Bloch sphere uses θ/2 in the state: the sphere doubles angles. A consequence that surprises people is that a full 360° turn gives Rz(2π) = −I, not I. The −1 is a global phase on a single qubit and has no effect, but in a controlled rotation it becomes a relative phase between the control's branches and does matter.",
      ],
    },
    {
      h: "Relation to the fixed gates",
      table: {
        head: ["Fixed gate", "As a rotation (up to global phase)"],
        rows: [
          ["X", "Rx(π)"],
          ["Y", "Ry(π)"],
          ["Z", "Rz(π)"],
          ["S", "Rz(π/2)"],
          ["T", "Rz(π/4)"],
          ["H", "rotation by π about (x + z)/√2"],
          ["√X (SX)", "Rx(π/2)"],
        ],
      },
    },
    {
      h: "Any single-qubit gate from three rotations",
      p: [
        "Every single-qubit unitary U can be written as a product of rotations about two fixed axes, for example U = e^(iα)·Rz(β)·Ry(γ)·Rz(δ). This Euler decomposition is how compilers turn arbitrary one-qubit gates into hardware operations. Many superconducting devices use the form Rz·SX·Rz·SX·Rz, because Rz is virtual (a phase change in later pulses) and SX is the one calibrated physical pulse.",
      ],
      formula: [
        "U = e^(iα) · Rz(β) · Ry(γ) · Rz(δ)",
      ],
    },
    {
      h: "Rotations on hardware",
      p: [
        "Physically, a rotation about an axis in the x–y plane is a resonant pulse: a microwave pulse for superconducting and spin qubits, a laser or Raman pulse for ions and atoms. The rotation angle is set by the pulse area (amplitude × duration) and the axis by the pulse phase. Calibrating these is a routine task: a Rabi experiment finds the amplitude for a π rotation, and a Ramsey experiment finds the exact frequency so that unwanted z rotations do not build up.",
        "Errors in the angle are coherent errors: the same small over- or under-rotation every time. Coherent errors add up in amplitude rather than in probability, so over N gates the error probability can grow like N² instead of N. That is why a 1% angle error that looks harmless per gate can wreck a deep circuit, as the worked example shows, and why techniques such as randomized compiling convert coherent errors into less harmful random ones.",
      ],
    },
    {
      h: "Rotations in algorithms",
      list: [
        "Variational algorithms (VQE, QAOA, quantum machine learning) use rotation angles as the trainable parameters.",
        "State preparation: Ry(θ) with θ = 2·arcsin(√p) sets P(1) = p exactly.",
        "Hamiltonian simulation: e^(−iθ Z⊗Z/2) and similar multi-qubit rotations appear in every Trotter step; they compile to CNOT, Rz, CNOT.",
        "Phase estimation and the QFT use controlled rotations by angles 2π/2ᵏ.",
        "On fault-tolerant machines an arbitrary Rz(θ) must be approximated by Clifford + T gates, at a cost of roughly 3·log₂(1/ε) T gates for accuracy ε.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Prepare a qubit with P(1) = 0.3",
      setup: "Find θ so that Ry(θ)|0⟩ gives 1 with probability 0.3.",
      steps: [
        "Ry(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩",
        "sin²(θ/2) = 0.3  →  θ/2 = arcsin(√0.3) ≈ 33.2°",
        "θ ≈ 66.4°",
      ],
      result: "Ry(66.4°) followed by measurement gives a biased coin with exactly 30% ones.",
    },
    {
      title: "A full turn is −1",
      setup: "Compute Rz(2π).",
      steps: [
        "Rz(2π) = diag(e^(−iπ), e^(iπ)) = diag(−1, −1)",
        "= −I",
      ],
      result: "Harmless on one qubit. As a controlled-Rz(2π), the −1 appears only on the control's |1⟩ branch and acts as a Z gate on the control.",
    },
    {
      title: "How a 1% over-rotation grows",
      setup: "An X gate is implemented as Rx(π + ε) with ε = 1% of π. Start in |0⟩.",
      steps: [
        "One gate: leftover P(0) = sin²(ε/2) ≈ 2.5 × 10⁻⁴",
        "Ten gates in a row (should equal Rx(10π)): total extra angle 10ε, error = sin²(10ε/2) ≈ 0.024",
        "If errors added incoherently: 10 × 2.5 × 10⁻⁴ = 0.0025",
        "Hundred gates: extra angle 100ε = π, so the qubit ends fully flipped",
      ],
      result: "Coherent errors grew about ten times faster than the naive estimate after ten gates. Calibration and randomized compiling matter because of this.",
    },
    {
      title: "Ry(π/2) makes |+⟩",
      setup: "Apply Ry(π/2) to |0⟩.",
      steps: [
        "cos(π/4)|0⟩ + sin(π/4)|1⟩ = (|0⟩ + |1⟩)/√2",
      ],
      result: "Same state as H|0⟩, by a different gate. The two gates are not the same: Ry(π/2)|+⟩ = |1⟩, while H|+⟩ = |0⟩.",
    },
  ],
  practice: [
    { q: "What is Rx(π)|0⟩?", a: "−i|1⟩. Up to the global phase −i, it is X|0⟩ = |1⟩." },
    { q: "Which angle θ in Ry(θ)|0⟩ gives an equal superposition?", a: "θ = π/2 (90°)." },
    { q: "Does Rz(θ) change P(0) for any input state?", a: "No. It only changes the relative phase. It can change later results if gates in other bases follow." },
    { q: "Why do superconducting compilers love Rz?", a: "Rz is often a virtual gate: a change in the phase reference for later pulses, with no time and almost no error." },
    { q: "If a gate's angle error is coherent and the error after 1 gate is 10⁻⁴, roughly what is it after 20 identical gates?", a: "About 20² × 10⁻⁴ = 0.04 in the worst coherent case, versus 20 × 10⁻⁴ = 0.002 if the errors were random." },
  ],
  tryIt: [
    { label: "Bloch Sphere Lab guide: rotation gates Rx, Ry, Rz", href: "/bloch-sphere/rotation-gates-rx-ry-rz" },
    { label: "Pulse Calibration Lab: Rabi amplitude and over-rotation", href: "/pulse-calibration-lab" },
    { label: "VQE and QAOA Playground: train rotation angles", href: "/vqe-qaoa-playground" },
    { label: "Quantum Compiler Lab: Euler decomposition into native gates", href: "/compiler-lab" },
    { label: "Circuit Builder gate page for RY", href: "/circuit-builder/gates#ry" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Bloch sphere”", note: "Opened 11 Dec 2026. The parametrisation cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩, the poles and equator points, orthogonal states as antipodal points, mixed states inside the Bloch ball with I/2 at the centre, and the Pauli expansion that gives the Bloch vector.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/bloch-sphere" },
    { label: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow and J. M. Gambetta, “Efficient Z-gates for quantum computing”, arXiv:1612.00858 (Physical Review A 96, 022330, 2017)", note: "Opened 11 Dec 2026. On superconducting qubits, zero-duration virtual Z gates set by the microwave drive phase, combined with two X(π/2) pulses, give any single-qubit gate.", href: "https://arxiv.org/abs/1612.00858" },
    { label: "J. J. Wallman and J. Emerson, “Noise tailoring for scalable quantum computation via randomized compiling”, arXiv:1512.01098 (Physical Review A 94, 052325, 2016)", note: "Opened 11 Dec 2026. Inserting random single-qubit gates that cancel logically turns coherent errors into stochastic Pauli errors and sharply lowers worst-case error.", href: "https://arxiv.org/abs/1512.01098" },
    { label: "QuantumAtlas worked-example check", note: "All matrices and numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
