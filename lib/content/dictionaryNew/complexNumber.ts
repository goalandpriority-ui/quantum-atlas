import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const complexNumber: DictionaryTerm = {
  slug: "complex-number",
  term: "Complex Number",
  shortDefinition: "A number of the form a + bi, with i² = −1; quantum amplitudes are complex numbers, and their angles (phases) drive interference.",
  category: "Math Foundations",
  definition: "A complex number has a real part and an imaginary part, written a + bi, where i is a number whose square is −1. Each complex number can also be described by a length and an angle. Quantum mechanics describes states with complex numbers, and the angles are what allow quantum amplitudes to cancel or reinforce each other.",
  technicalDefinition: "A complex number z = a + bi can be written in polar form z = r e^(iφ), with modulus r = √(a² + b²) and argument φ = atan2(b, a). Euler's formula e^(iφ) = cos φ + i sin φ links the two forms. The conjugate is z* = a − bi, and |z|² = z* z = a² + b². Multiplying complex numbers multiplies their moduli and adds their arguments.",
  analogy: "A complex number is like an instruction on a map: walk this far, in this direction. Adding two instructions means walking one after the other, so two walks in opposite directions can bring you back to where you started. Quantum amplitudes combine the same way.",
  useCases: [
    "Writing qubit states, where each amplitude is a complex number",
    "Describing phase gates such as S, T and R_z as multiplication by e^(iφ)",
    "Explaining interference, where amplitudes with opposite angles cancel",
    "Working with the roots of unity that appear in the quantum Fourier transform",
  ],
  relatedTerms: [
    { slug: "amplitude", term: "Probability Amplitude" },
    { slug: "relative-phase", term: "Relative Phase" },
    { slug: "global-phase", term: "Global Phase" },
    { slug: "quantum-interference", term: "Quantum Interference" },
    { slug: "inner-product", term: "Inner Product" },
    { slug: "quantum-fourier-transform", term: "Quantum Fourier Transform" },
  ],
  misconceptions: [
    "“Imaginary” does not mean unreal or unphysical. The imaginary part is as much a part of the number as the real part, and measurable effects depend on it.",
    "The probability of an outcome is not the square of the amplitude, z², but the squared modulus, |z|² = z* z. For complex z these differ.",
    "Quantum mechanics could not simply drop the imaginary parts. Experiments reported in 2022 tested and ruled out formulations based only on real numbers in a network setting.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Defining rule", value: "i² = −1" },
    { label: "Polar form", value: "z = r e^(iφ)" },
    { label: "Euler's formula", value: "e^(iφ) = cos φ + i sin φ" },
    { label: "Modulus squared", value: "|z|² = z* z = a² + b²" },
  ],
  article: [
    {
      h: "Two ways to write the same number",
      p: [
        "A complex number can be written in Cartesian form, a + bi, as a point on a plane with a real axis and an imaginary axis. It can equally be written in polar form, r e^(iφ), as a distance r from the origin and an angle φ measured from the positive real axis. Both describe the same point. Cartesian form is convenient for adding; polar form is convenient for multiplying, because multiplication multiplies the lengths and adds the angles.",
        "Quantum computing uses both forms constantly. A state such as (√3/2)|0⟩ + (i/2)|1⟩ is written in Cartesian form, but the amplitude i/2 is easier to think about as length ½ at angle 90°. A phase gate such as T multiplies the |1⟩ amplitude by e^(iπ/4): in polar form that is simply a 45° turn with no change in length, which is why phase gates never change measurement probabilities in the computational basis.",
      ],
      formula: [
        "z = a + bi = r e^(iφ),   r = √(a² + b²),   φ = atan2(b, a)",
        "z₁ z₂ = r₁ r₂ e^(i(φ₁ + φ₂))",
        "z* = a − bi = r e^(−iφ),   z* z = r²",
        "|z₁ + z₂|² = |z₁|² + |z₂|² + 2 Re(z₁* z₂)",
      ],
    },
    {
      h: "Why quantum mechanics needs them",
      p: [
        "Quantum states change in time by rotating their amplitudes. A state with definite energy E picks up the factor e^(−iEt/ħ): its length stays fixed and its angle turns at a rate set by the energy. Real numbers cannot turn smoothly while keeping their length; the only real numbers of length 1 are +1 and −1. Complex numbers give a continuous circle of possible phases, which is what continuous time evolution needs.",
        "The same circle of phases explains interference. When two routes lead to one outcome, their amplitudes add as complex numbers, and the probability is the squared length of the sum. The cross term 2 Re(z₁* z₂) depends on the angle between the two amplitudes: zero difference gives the largest probability, 180° gives cancellation. Quantum algorithms are, at bottom, careful arrangements of these angles.",
      ],
    },
    {
      h: "Where complex numbers appear in quantum computing",
      table: {
        head: ["Place", "Complex numbers used"],
        rows: [
          ["State vectors", "Each of the 2ⁿ amplitudes is complex"],
          ["Pauli Y", "Entries −i and i; Y = iXZ"],
          ["Phase gates", "S = diag(1, i), T = diag(1, e^(iπ/4)), R_z(θ) = diag(e^(−iθ/2), e^(iθ/2))"],
          ["Quantum Fourier transform", "Powers of ω = e^(2πi/2ⁿ), the roots of unity"],
          ["Inner products", "The bra conjugates its amplitudes: ⟨a|b⟩ = Σ a_k* b_k"],
          ["Simulation memory", "A complex number in double precision takes 16 bytes (two 8-byte floats)"],
        ],
      },
    },
    {"h": "Complex numbers in simulation code", "p": ["Simulators store each amplitude as two floating-point numbers. In double precision (complex128, 16 bytes) each part carries about 16 significant digits; in single precision (complex64, 8 bytes) about 7. Single precision halves memory, which matters when a state vector fills a GPU, but phases and probabilities are then only good to about one part in ten million, and very small amplitudes can be lost entirely.", "Rounding also means that exact identities hold only approximately. Python's cmath.exp(1j*math.pi) returns −1 + 1.2 × 10⁻¹⁶ i, not −1. Code that tests amplitudes with == instead of a tolerance will report spurious differences, and a probability computed as |z|² can come out as 1.0000000000000002. Comparing with numpy.isclose or an explicit tolerance, and renormalising states after long sequences of operations, are routine habits in simulation code."]},
  ],
  workedExamples: [
    {
      title: "Multiplying in polar form",
      setup: "Compute (1 + i)(1 − i) both ways.",
      steps: [
        "Cartesian: 1 − i + i − i² = 1 + 1 = 2",
        "Polar: 1 + i = √2 e^(iπ/4) and 1 − i = √2 e^(−iπ/4)",
        "Product: √2 × √2 × e^(i(π/4 − π/4)) = 2 e⁰ = 2",
      ],
      result: "The angles cancel and the lengths multiply. A number times its conjugate is always real and equal to the squared length.",
    },
    {
      title: "Squared modulus is not the square",
      setup: "An amplitude is z = 0.3 + 0.4i. Find the probability it gives, and compare with z².",
      steps: [
        "|z|² = 0.3² + 0.4² = 0.25",
        "z² = 0.09 + 2(0.3)(0.4)i + (0.4i)² = −0.07 + 0.24i",
      ],
      result: "The probability is 0.25. The square z² is a complex number and not a probability at all; forgetting the conjugate is one of the commonest slips in hand calculations.",
    },
    {
      title: "Eighth roots of unity cancel",
      setup: "Add the eight numbers e^(2πik/8) for k = 0 … 7, the phases used by a 3-qubit QFT.",
      steps: [
        "They sit at 45° steps around the unit circle, for example e^(2πi·3/8) ≈ −0.707 + 0.707i",
        "Opposite pairs cancel: k and k + 4 differ by 180°",
        "Sum = 0 (NumPy gives about 3 × 10⁻¹⁶, rounding error)",
      ],
      result: "This is why the QFT sends most amplitudes to zero: equally spaced phases add to nothing, except at outcomes where they all line up.",
    },
    {
      title: "A phase gate in polar form",
      setup: "Apply T = diag(1, e^(iπ/4)) to (√3/2)|0⟩ + (i/2)|1⟩.",
      steps: [
        "i/2 = ½ e^(iπ/2)",
        "After T: ½ e^(i(π/2 + π/4)) = ½ e^(i3π/4) ≈ −0.354 + 0.354i",
        "Probabilities: |√3/2|² = 0.75 and |½|² = 0.25, unchanged",
      ],
      result: "The gate turned the |1⟩ amplitude by 45° and left its length alone. The effect shows up only after a later gate mixes |0⟩ and |1⟩.",
    },
    {"title": "Checking a phase identity in single precision", "setup": "Apply T = diag(1, e^(iπ/4)) eight times in complex64 arithmetic. Exactly, T⁸ = I.", "steps": ["Largest entry of T⁸ − I in complex64: about 1.2 × 10⁻⁷", "The same product in complex128: below 10⁻¹⁵", "e^(iπ) in double precision: −1 + 1.2 × 10⁻¹⁶ i"], "result": "Identities hold to the precision of the number format, not exactly. Tests on simulated amplitudes should allow errors of roughly 10⁻⁶ in single precision and 10⁻¹² in double precision."},
  ],
  practice: [
    { q: "What is |3 − 4i|?", a: "5." },
    { q: "Write i in polar form.", a: "e^(iπ/2)." },
    { q: "What is (e^(iπ/4))⁸?", a: "e^(2πi) = 1." },
    { q: "An amplitude is (1 − i)/2. What probability does it give?", a: "(1 + 1)/4 = 0.5." },
    { q: "Does multiplying an amplitude by e^(iφ) change its probability?", a: "No. It changes the angle, not the length." },
  ],
  tryIt: [
    { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" },
    { label: "Lesson: linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: probability amplitude", href: "/dictionary/amplitude" },
    { label: "Dictionary: relative phase", href: "/dictionary/relative-phase" },
  ],
  sources: [
    { label: "M.-O. Renou, D. Trillo, M. Weilenmann et al., “Quantum theory based on real numbers can be experimentally falsified”, arXiv:2101.10873 (DOI 10.1038/s41586-021-04160-4)", note: "Opened 13 Dec 2026. Real and complex quantum theory make different predictions in network scenarios, and the paper proposes a Bell-like experiment that could rule out the real version.", href: "https://arxiv.org/abs/2101.10873" },
    { label: "M.-C. Chen, C. Wang, F.-M. Liu et al., “Ruling out real-valued standard formalism of quantum theory”, arXiv:2103.08123 (Physical Review Letters 128, 040403, 2022)", note: "Opened 13 Dec 2026. An entanglement-swapping experiment with superconducting qubits beat the real-number bound by 43 standard deviations, disproving the real-number formulation.", href: "https://arxiv.org/abs/2103.08123" },
    { label: "S. Axler, Linear Algebra Done Right, fourth edition (Springer, 2024; open access)", note: "Opened 12 Dec 2026. The book's site describes it as open access under a Creative Commons licence and says its treatment of inner product spaces leads to the finite-dimensional spectral theorem and its consequences, such as the singular value decomposition.", href: "https://linear.axler.net/" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
