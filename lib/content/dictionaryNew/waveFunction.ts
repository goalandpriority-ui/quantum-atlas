import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const waveFunction: DictionaryTerm = {
  slug: "wave-function",
  term: "Wave Function",
  shortDefinition: "The complex-valued function ψ(x) that describes a quantum system's state in a chosen basis, most often position; |ψ(x)|² is the probability density of finding the particle at x. A qubit's two amplitudes are a wave function on just two points.",
  category: "Core Principles",
  definition: "The wave function is the mathematical object that holds everything quantum mechanics can predict about an isolated system. For a particle moving along a line, it assigns a complex number ψ(x) to every position x. The squared magnitude |ψ(x)|² gives the probability density of finding the particle near x, and the phases of ψ decide how different parts of the wave interfere. In quantum computing the same idea appears in a discrete form: a register of n qubits has a wave function with one complex amplitude per bit string, 2ⁿ numbers in total. The language of “wave functions” comes from early quantum mechanics; “state vector” is the same thing written in Dirac notation.",
  technicalDefinition: "For a system with Hilbert space L²(ℝ), a pure state |ψ⟩ has position-space wave function ψ(x) = ⟨x|ψ⟩, normalised by ∫|ψ(x)|² dx = 1. The momentum-space wave function is its Fourier transform, φ(p) = (2πħ)^(−1/2) ∫ e^(−ipx/ħ) ψ(x) dx. Expectation values are ⟨A⟩ = ∫ ψ*(x) (Aψ)(x) dx, with x̂ acting by multiplication and p̂ = −iħ d/dx. Time evolution follows the Schrödinger equation iħ ∂ψ/∂t = Ĥψ. For a finite system with basis {|k⟩}, the wave function is the list of amplitudes ψ_k = ⟨k|ψ⟩, with Σ|ψ_k|² = 1. Wave functions differing by a global phase describe the same state.",
  analogy: "Think of the wave function as a weather map of where a storm might be, drawn not in probabilities but in “amplitudes” that can be positive, negative or complex. Where two routes for the storm arrive with opposite signs, they cancel and the map shows a calm patch; where they agree, they add up. Only after squaring do you get the probability of rain at each place.",
  useCases: [
    "Predicting probabilities of measurement outcomes in position, momentum or energy",
    "Describing electrons in atoms, molecules and materials (quantum chemistry)",
    "Designing qubit hardware: transmon, spin and ion qubits are energy levels of a wave equation",
    "State-vector simulation of quantum circuits, which stores the discrete wave function",
  ],
  relatedTerms: [
    { slug: "schrodinger-equation", term: "Schrödinger Equation" },
    { slug: "superposition", term: "Superposition" },
    { slug: "born-rule", term: "Born Rule" },
    { slug: "hilbert-space", term: "Hilbert Space" },
    { slug: "pure-state", term: "Pure State" },
    { slug: "quantum-interference", term: "Quantum Interference" },
  ],
  misconceptions: [
    "ψ(x) itself is not a probability. It can be negative or complex; only |ψ(x)|² is a probability density, and it can exceed 1 as long as it integrates to 1.",
    "The wave function of many particles is not a wave in ordinary space. For N particles it is a function of 3N coordinates, which is why it cannot be stored for large N.",
    "A wave function does not describe a mixed state. Systems with classical uncertainty or entanglement with an outside system need a density matrix.",
  ],
  comparison: [
    "Wave function versus state vector: the same state, in different notation. |ψ⟩ is basis-free; ψ(x) is its list of components in the position basis.",
    "Position versus momentum wave function: they are Fourier transforms of each other. A narrow ψ(x) means a broad φ(p), which is the uncertainty principle in action.",
    "Wave function versus classical wave: a water wave's height is directly observable; a wave function's value is not. Only probabilities and expectation values from it are measured.",
    "Continuous versus discrete wave function: a particle on a line needs infinitely many amplitudes; n qubits need 2ⁿ. Both obey the same rules of normalisation, phase and interference.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Probability", value: "|ψ(x)|² dx" },
    { label: "Normalisation", value: "∫|ψ(x)|² dx = 1" },
    { label: "Evolution", value: "iħ ∂ψ/∂t = Ĥψ" },
    { label: "n-qubit register", value: "2ⁿ complex amplitudes" },
  ],
  article: [
    {
      h: "Amplitudes, not probabilities",
      p: [
        "A wave function stores amplitudes. To get a probability, take the squared magnitude. This extra layer is what allows interference: two contributions to the amplitude at a point can cancel, giving zero probability even though each contribution alone would give a positive one. The double-slit dark fringes come from this, and so does every quantum algorithm that uses interference to suppress wrong answers.",
        "The phase of ψ also carries physical information. A plane wave e^(ikx) has uniform probability density, but its phase winds at a rate k, which encodes momentum p = ħk. Two wave functions with the same |ψ(x)|² can have very different momentum distributions because of their phases.",
      ],
      formula: [
        "P(a ≤ x ≤ b) = ∫_a^b |ψ(x)|² dx",
        "⟨x⟩ = ∫ x |ψ(x)|² dx,   ⟨p⟩ = ∫ ψ* (−iħ ∂ψ/∂x) dx",
        "φ(p) = (2πħ)^(−1/2) ∫ e^(−ipx/ħ) ψ(x) dx",
        "qubits:  |ψ⟩ = Σ_k ψ_k |k⟩,   Σ |ψ_k|² = 1",
      ],
    },
    {
      h: "From atoms to qubits",
      p: [
        "Every qubit platform is built on a wave function problem. A transmon is a superconducting circuit whose phase variable has a wave function in a cosine-shaped potential; its lowest two energy levels form the qubit. A trapped-ion qubit uses two electronic levels of an atom, whose wave functions are solutions of the Schrödinger equation for the electron in the atom. A spin qubit in silicon uses the spin of an electron whose spatial wave function is confined in a quantum dot. Engineering these devices is largely the job of shaping wave functions: making levels well separated, insensitive to noise and easy to couple.",
        "Once the two levels are chosen, the continuous wave function is no longer needed for most purposes. The qubit's state is a two-component wave function (α, β), and the same rules apply to it as to ψ(x): amplitudes, normalisation and interference.",
      ],
    },
    {
      h: "Discrete and continuous wave functions",
      table: {
        head: ["System", "Wave function", "Numbers to store"],
        rows: [
          ["One qubit", "(α, β)", "2 complex"],
          ["n qubits", "ψ_k for k = 0 … 2ⁿ − 1", "2ⁿ complex"],
          ["Particle on a line, grid of 1,000 points", "ψ(x_j)", "1,000 complex"],
          ["Three particles in 3D, 100 points per axis", "ψ(r₁, r₂, r₃)", "100⁹ = 10¹⁸ complex"],
        ],
        caption: "The exponential growth with the number of particles or qubits is the reason wave functions of large systems cannot be stored classically.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Where is the particle in the ground state of a box?",
      setup: "A particle is in a box of width L in its ground state ψ₁(x) = √(2/L) sin(πx/L). Find the probability of finding it in the middle third.",
      steps: [
        "P = ∫ from L/3 to 2L/3 of (2/L) sin²(πx/L) dx",
        "Exact value: 1/3 + √3/(2π) = 0.3333 + 0.2757 = 0.6090",
        "Numerical integration gives the same 0.6090",
      ],
      result: "61% of the probability sits in the middle third, compared with 33% for a classical particle bouncing at constant speed. The quantum ground state piles up away from the walls.",
    },
    {
      title: "A sloshing superposition",
      setup: "The same box, now in (ψ₁ + ψ₂)/√2. Find how the probability of being in the left half changes with time. For an electron in a 1 nm box, E₂ − E₁ = 1.128 eV.",
      steps: [
        "Cross term: ∫ from 0 to L/2 of ψ₁ψ₂ dx = 4/(3π) = 0.4244",
        "P_left(t) = ½ + 0.4244 cos(ωt), with ω = (E₂ − E₁)/ħ",
        "P_left swings between 0.0756 and 0.9244",
        "Period: h/(E₂ − E₁) = 4.136 × 10⁻¹⁵ eV·s / 1.128 eV = 3.67 fs",
      ],
      result: "Neither energy state moves on its own, but their superposition oscillates back and forth, because the relative phase between the two parts winds at the frequency set by the energy difference. The same mechanism makes a qubit's superposition precess.",
    },
    {
      title: "The hydrogen ground state",
      setup: "The 1s wave function of hydrogen is ψ(r) = e^(−r/a₀)/√(π a₀³). Find the probability of finding the electron within one Bohr radius a₀ of the nucleus.",
      steps: [
        "Radial probability density: 4πr²|ψ|² = (4r²/a₀³) e^(−2r/a₀)",
        "Integrate from 0 to a₀: 1 − 5e^(−2) = 0.3233",
        "The most likely radius (peak of the radial density) is exactly a₀",
      ],
      result: "Only 32% of the probability is inside the most likely radius; the rest lies further out. “The radius of an atom” is really a statement about a wave function that has no sharp edge.",
    },
  ],
  practice: [
    { q: "Normalise ψ(x) = A e^(−|x|/a).", a: "∫ A² e^(−2|x|/a) dx = A² a = 1, so A = 1/√a." },
    { q: "For that ψ, what is P(|x| < a)?", a: "1 − e^(−2) = 0.865." },
    { q: "Can |ψ(x)|² be greater than 1?", a: "Yes. It is a density; only its integral must equal 1." },
    { q: "How many amplitudes does the wave function of 20 qubits have?", a: "2²⁰ = 1,048,576." },
    { q: "Do e^(iπ/4)ψ(x) and ψ(x) describe different states?", a: "No. A global phase has no physical effect." },
  ],
  tryIt: [
    { label: "Lesson: wave–particle duality and the double slit", href: "/learn/wave-particle-duality-double-slit" },
    { label: "Lesson: what is quantum mechanics", href: "/learn/what-is-quantum-mechanics" },
    { label: "Lesson: quantum tunnelling", href: "/learn/quantum-tunnelling" },
    { label: "Dictionary: Schrödinger equation", href: "/dictionary/schrodinger-equation" },
    { label: "Dictionary: Born rule", href: "/dictionary/born-rule" },
  ],
  sources: [
    { label: "E. Schrödinger, “Quantisierung als Eigenwertproblem” (1926), scan at the Internet Archive", note: "Opened 12 Dec 2026. Item record lists the title, the author and the date 21 April 1926; the scan comes from Annalen der Physik volume 79.", href: "https://archive.org/details/quantisierung-als-eigenwertproblem" },
    { label: "The Nobel Prize in Physics 1954, Max Born, facts page, nobelprize.org", note: "Opened 13 Dec 2026. Born shared the 1954 prize “for his fundamental research in quantum mechanics, especially for his statistical interpretation of the wavefunction”.", href: "https://www.nobelprize.org/prizes/physics/1954/born/facts/" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026, using CODATA values for h, m_e and e." },
  ],
};
