import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumHarmonicOscillator: DictionaryTerm = {
  slug: "quantum-harmonic-oscillator",
  term: "Quantum Harmonic Oscillator",
  shortDefinition: "A quantum particle in a quadratic potential, with equally spaced energy levels E_n = ħω(n + ½); it describes light modes, microwave resonators, trapped-ion motion and mechanical vibrations, and is the starting point for bosonic qubits.",
  category: "Core Principles",
  definition: "The harmonic oscillator is the most important exactly solvable model in quantum physics. Anything that oscillates near the bottom of a smooth potential (a mass on a spring, a molecule's vibration, an LC circuit, a mode of the electromagnetic field) behaves like one. Its quantum version has energy levels equally spaced by ħω and a ground state with non-zero energy ħω/2, the zero-point energy. In quantum computing, harmonic oscillators appear everywhere: readout resonators, cavity modes that store bosonic codes, the shared motion that couples trapped ions, and the optical modes of photonic quantum computers. Their equal spacing is also why a plain oscillator cannot be a qubit: a drive at ω climbs all the levels at once.",
  technicalDefinition: "H = p²/(2m) + ½mω²x² = ħω(a†a + ½), with ladder operators a = √(mω/2ħ)(x + ip/(mω)) obeying [a, a†] = 1. Eigenstates are Fock states |n⟩ with E_n = ħω(n + ½), a|n⟩ = √n |n − 1⟩, a†|n⟩ = √(n + 1)|n + 1⟩. The ground state is a Gaussian wave function of width x₀ = √(ħ/(2mω)) (the zero-point spread, ⟨x²⟩ = x₀²) and saturates Δx Δp = ħ/2. Coherent states |α⟩ are eigenstates of a and follow classical trajectories; squeezed states reduce one quadrature's variance below the ground-state value. At temperature T a mode has mean occupation n̄ = 1/(e^{ħω/kT} − 1).",
  analogy: "Picture a ladder with perfectly even rungs. Each rung is one quantum of energy. You can never stand below the first rung (zero-point energy), and stepping up always costs the same amount. That evenness is what makes oscillators easy to describe but awkward as qubits, since a push meant for one step works for every step.",
  useCases: [
    "Microwave resonators for qubit readout and coupling",
    "Bosonic qubits: cat, binomial and GKP codes stored in a cavity mode",
    "Motional modes that mediate gates between trapped ions",
    "Optical modes in photonic and continuous-variable quantum computing",
  ],
  relatedTerms: [
    { slug: "fock-state", term: "Fock State" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "transmon", term: "Transmon" },
    { slug: "gkp-qubit", term: "GKP Qubit" },
    { slug: "uncertainty-principle", term: "Uncertainty Principle" },
  ],
  misconceptions: [
    "The ground state does not have zero energy. It has ħω/2 and a non-zero spread in position and momentum.",
    "A harmonic oscillator is not a qubit by itself. Equal spacing means a resonant drive cannot isolate two levels; a nonlinearity such as the transmon's Josephson junction is needed.",
    "Higher Fock states are not classical. Classical-like behaviour comes from coherent states, not from large n alone.",
  ],
  comparison: [
    "Harmonic oscillator versus transmon: a transmon is an oscillator made slightly anharmonic by a Josephson junction, so the 1→2 transition is a few hundred MHz away from 0→1.",
    "Harmonic oscillator versus particle in a box: box levels grow as n²; oscillator levels are equally spaced.",
    "Quantum versus classical oscillator: same frequency and trajectories (for coherent states), but quantised energy and zero-point fluctuations.",
    "Oscillator versus qubit as memory: an oscillator has infinitely many levels, so one mode can encode a protected qubit (bosonic codes) with a single dominant error type, photon loss.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Energy levels", value: "E_n = ħω(n + ½)" },
    { label: "Zero-point spread", value: "x₀ = √(ħ / 2mω)" },
    { label: "Ladder operators", value: "[a, a†] = 1, a|n⟩ = √n|n−1⟩" },
    { label: "Thermal occupation", value: "n̄ = 1 / (e^{ħω/kT} − 1)" },
  ],
  article: [
    {
      h: "Ladder operators do the work",
      p: [
        "Instead of solving the Schrödinger equation as a differential equation, one writes H = ħω(a†a + ½), where a lowers the energy by one quantum and a† raises it. Because a|0⟩ = 0, the ground state is fixed, and every other eigenstate is (a†)ⁿ|0⟩/√(n!). The number operator a†a counts quanta: photons in a cavity, phonons in a trap. Position and momentum are linear combinations of a and a†, so x and p have zero mean in every Fock state but non-zero variance that grows as 2n + 1.",
        "The same algebra describes radically different hardware. In a superconducting resonator the “position” is the flux and the “momentum” the charge; in light they are the electric-field quadratures measured by homodyne detection; in a trapped ion they are literal position and momentum of the ion.",
      ],
      formula: [
        "H = ħω(a†a + ½)",
        "x = x₀(a + a†),   p = i(ħ/2x₀)(a† − a)",
        "⟨n|x²|n⟩ = x₀²(2n + 1)",
        "E_n = ħω(n + ½)",
      ],
    },
    {
      h: "Oscillators in quantum hardware",
      table: {
        head: ["System", "Frequency", "Quantum per level", "Typical role"],
        rows: [
          ["Readout resonator", "7 GHz", "29 µeV (0.34 K × k)", "Qubit readout"],
          ["Trapped-ion motional mode", "1 MHz", "4.1 neV", "Gate bus between ions"],
          ["Optical mode", "≈ 460 THz (650 nm)", "1.9 eV", "Photonic qubits"],
          ["Mechanical resonator", "1 MHz", "4.1 neV", "Sensing, transduction"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the spectrum numerically",
      setup: "Discretise H = −½ d²/dx² + ½x² (ħ = m = ω = 1) on a grid of 2,000 points between −10 and 10 and diagonalise.",
      steps: [
        "Finite-difference Hamiltonian: 2,000 × 2,000 tridiagonal matrix",
        "Lowest eigenvalues: 0.49999687, 1.49998436, 2.49995933, 3.4999218",
        "Exact: 0.5, 1.5, 2.5, 3.5; error below 10⁻⁴",
      ],
      result: "The equal spacing and the zero-point offset of ½ come out of a plain matrix diagonalisation, with no special algebra. The small errors grow with n because higher states oscillate faster on the grid.",
    },
    {
      title: "A readout resonator's energy scale",
      setup: "A 7 GHz resonator in a dilution refrigerator at 20 mK. Find the level spacing, the zero-point energy and the thermal photon number.",
      steps: [
        "ħω = h × 7 × 10⁹ = 2.89 × 10⁻⁵ eV = 28.9 µeV, equivalent to 0.336 K",
        "Zero-point energy: 14.5 µeV",
        "n̄ = 1/(e^{0.336/0.02} − 1) = 5.1 × 10⁻⁸",
      ],
      result: "At 20 mK the resonator is essentially in its ground state, so stray photons that dephase the qubit come from elsewhere (warm attenuators, leaks), not from the mode's own thermal population.",
    },
    {
      title: "How far a trapped ion wobbles",
      setup: "A ⁴⁰Ca⁺ ion in a motional mode of 1 MHz. Find the ground-state spread x₀ and the Lamb–Dicke parameter η = k x₀ for 729 nm light along the motion.",
      steps: [
        "m = 40 × 1.6605 × 10⁻²⁷ kg; ω = 2π × 10⁶ s⁻¹",
        "x₀ = √(ħ/(2mω)) = 11.2 nm",
        "η = (2π/729 nm) × 11.2 nm = 0.097",
      ],
      result: "The ion's zero-point motion is about 1.5% of the light's wavelength, giving η ≈ 0.1: small enough for the Lamb–Dicke regime, large enough to couple internal states to motion for two-qubit gates.",
    },
    {
      title: "Why mechanical oscillators need extra cooling",
      setup: "A 1 MHz mechanical resonator at 10 mK. Find its thermal occupation.",
      steps: [
        "ħω/kT = h × 10⁶ / (k × 0.01) = 0.0048",
        "n̄ = 1/(e^{0.0048} − 1) = 208",
      ],
      result: "Even at dilution-refrigerator temperatures, a MHz mode holds about 200 thermal phonons. Reaching its ground state needs laser or sideband cooling, which is routine for trapped ions and a landmark achievement for macroscopic resonators.",
    },
    {
      "title": "Thermal motion after laser cooling",
      "setup": "The ⁴⁰Ca⁺ ion above (x₀ = 11.2 nm, η = 0.097) is Doppler cooled to a mean phonon number n̄ = 10. Find its rms position spread and check the Lamb–Dicke condition η√(2n̄ + 1) ≪ 1.",
      "steps": [
        "⟨x²⟩ = x₀²(2n̄ + 1) = x₀² × 21",
        "rms spread = 11.2 nm × √21 = 51.5 nm",
        "η√(2n̄ + 1) = 0.097 × 4.58 = 0.44"
      ],
      "result": "At n̄ = 10 the ion moves almost five times more than at zero-point, and η√(2n̄+1) ≈ 0.44 is no longer small. High-fidelity gates therefore usually follow Doppler cooling with sideband cooling close to the motional ground state."
    },
    {
      "title": "Why the transmon is not a harmonic oscillator",
      "setup": "Compare the transition frequencies of a 6 GHz harmonic oscillator and a 6 GHz transmon with anharmonicity −250 MHz.",
      "steps": [
        "Oscillator: 0→1 at 6.00 GHz, 1→2 at 6.00 GHz, 2→3 at 6.00 GHz",
        "Transmon: 0→1 at 6.00 GHz, 1→2 at 5.75 GHz (and 2→3 lower still)",
        "A 6 GHz pulse on the oscillator climbs the whole ladder; on the transmon it is 250 MHz off resonance for 1→2"
      ],
      "result": "The 250 MHz shift is what lets the lowest two levels act as a qubit. Pulses must still be long or shaped enough that their spectral width stays well below this anharmonicity, which sets a lower limit on single-qubit gate times of a few nanoseconds."
    },
  ],
  practice: [
    { q: "Energy of the n = 3 level in units of ħω?", a: "3.5." },
    { q: "What is a|0⟩?", a: "0." },
    { q: "Variance of x in |n⟩ in units of x₀²?", a: "2n + 1." },
    { q: "Why can't a pure harmonic oscillator be used as a qubit with resonant pulses?", a: "All transitions have the same frequency, so the drive cannot address only 0 ↔ 1." },
    { q: "How does x₀ change if the trap frequency is quadrupled?", a: "It halves, since x₀ ∝ 1/√ω." },
    { q: "Thermal occupation when ħω = kT?", a: "1/(e − 1) ≈ 0.58." },
    {"q": "rms position of a mode with n̄ = 4 in units of x₀?", "a": "√9 = 3."},
  ],
  tryIt: [
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Lesson: quantum tunnelling", href: "/learn/quantum-tunnelling" },
    { label: "Dictionary: GKP qubit", href: "/dictionary/gkp-qubit" },
  ],
  sources: [
    { label: "D. Leibfried, R. Blatt, C. Monroe and D. Wineland, “Quantum dynamics of single trapped ions”, Reviews of Modern Physics 75, 281 (2003), NIST copy", note: "Opened 13 Dec 2026. Sec. III.B.1 defines the Lamb–Dicke parameter η = k x₀ with x₀ = √(ħ/2mν), the ground-state extent of the ion's motion; Sec. III.B.3 states the Lamb–Dicke condition that η times the rms of (a + a†) stays much less than 1.", href: "https://www.nist.gov/document/rmp1pdf" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026 with CODATA constants." },
  ],
};
