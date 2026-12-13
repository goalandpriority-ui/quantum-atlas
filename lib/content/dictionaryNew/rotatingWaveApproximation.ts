import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const rotatingWaveApproximation: DictionaryTerm = {
  slug: "rotating-wave-approximation",
  term: "Rotating-Wave Approximation",
  shortDefinition: "The approximation that drops rapidly oscillating terms from a driven or coupled quantum system's Hamiltonian, keeping only near-resonant ones; valid when the drive or coupling is weak compared with the transition frequency.",
  category: "Core Principles",
  definition: "A real oscillating drive, such as a microwave field cos(ωt), can be written as the sum of two counter-rotating parts, e^{iωt} and e^{−iωt}. Seen from a frame rotating with the qubit, one part is nearly stationary and does all the work; the other spins at about twice the qubit frequency and averages out. The rotating-wave approximation (RWA) throws the fast part away. It turns a time-dependent Hamiltonian into a time-independent one, which is why Rabi oscillations, the Jaynes–Cummings model of a qubit in a cavity, and most gate-design calculations are simple. The price is small errors, such as the Bloch–Siegert shift of the resonance, that grow when the drive or coupling becomes a noticeable fraction of the transition frequency.",
  technicalDefinition: "For a qubit H = (ω₀/2)Z + Ω cos(ωt + φ) X (ħ = 1), write X = σ⁺ + σ⁻ and cos(ωt + φ) = (e^{i(ωt+φ)} + e^{−i(ωt+φ)})/2. In the frame rotating at ω (U = e^{iωtZ/2}), the terms σ⁺e^{−iωt} and σ⁻e^{iωt} become static, while σ⁺e^{iωt} and σ⁻e^{−iωt} oscillate at 2ω. Dropping the latter gives H_RWA = (Δ/2)Z + (Ω/2)(cos φ X + sin φ Y) with Δ = ω₀ − ω. The leading correction is the Bloch–Siegert shift of the resonance, δω ≈ Ω²/(4ω₀). For a qubit coupled to a mode, the RWA turns the Rabi model g(a + a†)X into the Jaynes–Cummings model g(aσ⁺ + a†σ⁻), valid for g ≪ ω and |ω − ω₀| ≪ ω + ω₀.",
  analogy: "Picture pushing a child on a swing with a helper who sometimes pushes in step and sometimes against. Over many swings, the in-step pushes add up while the out-of-step ones mostly cancel. The RWA keeps the in-step pushes and ignores the rest, which works well unless the pushes are so strong that even the cancelling ones leave a mark.",
  useCases: [
    "Deriving the Rabi formula and designing single-qubit pulses",
    "The Jaynes–Cummings model of circuit and cavity QED",
    "Laser–atom interactions and trapped-ion gate Hamiltonians",
    "Estimating when strong drives need corrections (Bloch–Siegert, counter-rotating terms)",
  ],
  relatedTerms: [
    { slug: "rabi-oscillation", term: "Rabi Oscillation" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "heisenberg-picture", term: "Heisenberg Picture" },
    { slug: "pulse-level-control", term: "Pulse-Level Control" },
    { slug: "transmon", term: "Transmon" },
    { slug: "quantum-harmonic-oscillator", term: "Quantum Harmonic Oscillator" },
  ],
  misconceptions: [
    "The RWA is not exact even on resonance. It shifts the resonance slightly (Bloch–Siegert) and misses fast wiggles in the dynamics.",
    "It is not just about weak drives. It also needs the detuning to be small compared with the transition frequency.",
    "The counter-rotating terms are not unphysical. They become essential in the ultrastrong-coupling regime, where the RWA fails.",
  ],
  comparison: [
    "RWA versus exact dynamics: the RWA gives smooth Rabi oscillations; exact dynamics adds small oscillations at 2ω and a resonance shift of about Ω²/(4ω₀).",
    "Jaynes–Cummings versus Rabi model: Jaynes–Cummings (RWA) conserves the total number of excitations; the full Rabi model does not.",
    "RWA versus secular approximation: in open-system theory, the secular approximation drops fast-rotating terms in the master equation, the same idea applied to dissipators.",
    "RWA versus averaging and Magnus expansion: the RWA is the lowest order of a systematic average-Hamiltonian expansion; higher orders give the Bloch–Siegert shift and similar corrections.",
    "RWA versus the lab frame in simulators: pulse-level simulators often work in the rotating frame with the RWA for speed, and switch to the lab frame only when drive strengths or detunings approach the qubit frequency.",
    "RWA versus dispersive approximation: when a qubit and resonator are far detuned, a further approximation on top of the RWA gives a dispersive shift χ that is used for qubit readout.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Validity", value: "Ω, g, |Δ| ≪ ω₀" },
    { label: "RWA Hamiltonian", value: "(Δ/2)Z + (Ω/2)(cos φ X + sin φ Y)" },
    { label: "Bloch–Siegert shift", value: "δω ≈ Ω²/(4ω₀)" },
    { label: "Cavity QED result", value: "Jaynes–Cummings model" },
  ],
  article: [
    {
      h: "Two rotating halves of a real drive",
      p: [
        "A linearly polarised drive can be split into two circular components rotating in opposite directions. In the frame that rotates with the qubit, one component stands almost still and tilts the effective field, producing Rabi oscillations. The other rotates at roughly 2ω, so its effect averages to nearly zero over a Rabi period. The approximation is excellent when the Rabi frequency is small compared with the qubit frequency. For transmons, Rabi frequencies of tens of MHz against qubit frequencies of several GHz give ratios around 0.01, and the RWA errors are far below other error sources.",
        "Choosing the drive's phase φ selects the rotation axis in the RWA Hamiltonian: φ = 0 gives X rotations, φ = π/2 gives Y rotations. Phase shifts in software therefore act like Z rotations of the frame, which is the basis of “virtual Z” gates that cost no time.",
      ],
      formula: [
        "Ω cos(ωt) X = (Ω/2)(σ⁺e^{−iωt} + σ⁻e^{iωt}) + (Ω/2)(σ⁺e^{iωt} + σ⁻e^{−iωt})",
        "H_RWA = (Δ/2) Z + (Ω/2)(cos φ X + sin φ Y)",
        "Bloch–Siegert:  ω_res ≈ ω₀ + Ω²/(4ω₀)",
      ],
    },
    {
      h: "Size of the Bloch–Siegert shift",
      table: {
        head: ["Drive Ω / ω₀", "Predicted shift / ω₀", "Floquet calculation / ω₀"],
        rows: [
          ["0.1", "0.0025", "0.0025"],
          ["0.2", "0.010", "0.0098"],
          ["0.01 (50 MHz on 5 GHz)", "2.5 × 10⁻⁵ (125 kHz)", "—"],
        ],
        caption: "Floquet values are the drive frequencies at which the full (non-RWA) Hamiltonian is resonant, computed from one-period propagators.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Finding the true resonance with a strong drive",
      setup: "A qubit with ω₀ = 1 is driven by Ω cos(ωt) X with Ω = 0.2 (a very strong drive). Find the drive frequency that gives resonance in the full Hamiltonian and compare with the RWA prediction.",
      steps: [
        "RWA: resonance at ω = ω₀ = 1",
        "Leading correction: ω ≈ 1 + Ω²/(4ω₀) = 1.010",
        "Floquet calculation over one drive period, scanning ω: resonance (minimum effective Rabi frequency) at ω = 1.0098, with Rabi frequency 0.1995",
      ],
      result: "The RWA misplaces the resonance by about 1% at this extreme drive strength; the Bloch–Siegert formula captures almost all of it. At Ω = 0.1 the shift drops to 0.25%, matching Ω²/(4ω₀) exactly to the scan's resolution.",
    },
    {
      title: "Does it matter for a transmon?",
      setup: "A 5 GHz qubit is driven at a Rabi frequency of 50 MHz. Estimate the Bloch–Siegert shift.",
      steps: [
        "Ω/ω₀ = 0.01",
        "δω/2π ≈ (50 MHz)² / (4 × 5,000 MHz) = 0.125 MHz",
      ],
      result: "A 125 kHz shift is tiny compared with the Rabi frequency but not zero; uncorrected, it would add a small phase error to long pulses. In practice it is absorbed by calibration, because the qubit frequency is measured with the actual drive settings.",
    },
    {
      title: "Jaynes–Cummings from the Rabi model",
      setup: "A qubit at 6 GHz couples to a 6 GHz resonator with g/2π = 100 MHz. Judge whether the RWA is safe, and give the vacuum Rabi splitting.",
      steps: [
        "g/ω = 100/6,000 = 0.017, far below 1",
        "Counter-rotating terms (aσ⁻, a†σ⁺) change energy by about 2ω = 12 GHz and are strongly suppressed",
        "Jaynes–Cummings: the single-excitation states split by 2g, i.e. 200 MHz",
      ],
      result: "Typical circuit QED sits comfortably in the RWA regime. Experiments that deliberately push g to a sizeable fraction of ω (ultrastrong coupling) must keep the counter-rotating terms.",
    },
    {
      title: "Phase of the drive as a rotation axis",
      setup: "In the RWA frame, a resonant drive with phase φ gives H = (Ω/2)(cos φ X + sin φ Y). Which phases implement X and Y rotations, and what does shifting all later drive phases by θ do?",
      steps: [
        "φ = 0: rotation about X; φ = π/2: rotation about Y",
        "Shifting later phases by θ rotates all later axes by θ about Z",
        "That is equivalent to a Z rotation by θ applied to the qubit, with zero duration",
      ],
      result: "This is the RWA view of virtual Z gates. Phase bookkeeping in the control software replaces a physical pulse, which is why Z rotations are effectively free on many platforms.",
    },
  ],
  practice: [
    { q: "What frequency do the dropped terms oscillate at?", a: "About 2ω, twice the drive frequency." },
    { q: "Bloch–Siegert shift for Ω/ω₀ = 0.05?", a: "Ω²/(4ω₀) = 0.000625 ω₀." },
    { q: "Which model does the RWA turn the Rabi model into?", a: "The Jaynes–Cummings model." },
    { q: "Name a regime where the RWA fails.", a: "Ultrastrong coupling or very strong driving, where g or Ω is a sizeable fraction of ω." },
    { q: "In the RWA frame, which drive phase gives Y rotations?", a: "φ = π/2." },
    { q: "Does Jaynes–Cummings conserve excitation number?", a: "Yes." },
    {"q": "Vacuum Rabi splitting for g/2π = 50 MHz?", "a": "2g/2π = 100 MHz."},
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Dictionary: Rabi oscillation", href: "/dictionary/rabi-oscillation" },
    { label: "Dictionary: pulse-level control", href: "/dictionary/pulse-level-control" },
  ],
  sources: [
    { label: "A. Blais, A. L. Grimsmo, S. M. Girvin and A. Wallraff, “Circuit quantum electrodynamics”, arXiv:2005.12667 (2020)", note: "Opened 13 Dec 2026. Section III.A, Eqs. (30)–(34): when the coupling is much smaller than the qubit and resonator frequencies, the rotating-wave approximation drops the counter-rotating terms and the two-level truncation gives the Jaynes–Cummings Hamiltonian.", href: "https://arxiv.org/abs/2005.12667" },
    { label: "P. Forn-Díaz, J. Lisenfeld, D. Marcos et al., “Observation of the Bloch–Siegert shift in a qubit-oscillator system in the ultrastrong coupling regime”, arXiv:1005.1559 (DOI 10.1103/PhysRevLett.105.237001)", note: "Opened 13 Dec 2026. With a coupling of about 0.82 GHz, counter-rotating terms must be added to the Jaynes–Cummings model, and a 50 MHz Bloch–Siegert shift is measured.", href: "https://arxiv.org/abs/1005.1559" },
    { label: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow and J. M. Gambetta, “Efficient Z-gates for quantum computing”, arXiv:1612.00858 (Physical Review A 96, 022330, 2017)", note: "Opened 11 Dec 2026. On superconducting qubits, zero-duration virtual Z gates set by the microwave drive phase, combined with two X(π/2) pulses, give any single-qubit gate.", href: "https://arxiv.org/abs/1612.00858" },
    { label: "QuantumAtlas worked-example check", note: "Floquet resonance scan computed in NumPy on 9 December 2026." },
  ],
};
