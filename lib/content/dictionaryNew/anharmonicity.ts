import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const anharmonicity: DictionaryTerm = {
  slug: "anharmonicity",
  term: "Anharmonicity",
  shortDefinition: "The difference between the energy needed to go from a qubit's first excited level to its second and the energy needed to go from the ground level to the first excited level. A non-zero anharmonicity is what lets a multi-level circuit behave as a qubit, because a drive tuned to one transition then misses the next one.",
  category: "Hardware & Errors",
  definition: "A plain LC circuit is a harmonic oscillator: its energy levels are evenly spaced, so a microwave tone that lifts the circuit from level 0 to level 1 lifts it equally well from 1 to 2, from 2 to 3 and so on. Such a circuit cannot be used as a qubit, because there is no way to drive only the lowest two levels. Superconducting qubits add a Josephson junction, which acts as a non-linear inductor and makes the level spacings unequal. The anharmonicity α is the size of that inequality, written α = ω₁₂ − ω₀₁, where ω₀₁ is the 0→1 transition frequency and ω₁₂ is the 1→2 transition frequency. In a transmon α is negative, a few hundred megahertz below a qubit frequency of several gigahertz. In some other circuits, such as the capacitively shunted flux qubit, α is positive. The anharmonicity sets a speed limit: a control pulse has a spread of frequencies roughly the inverse of its length, and if that spread reaches the 1→2 transition, some population leaks out of the qubit subspace. Larger |α| therefore allows shorter gates, while designs that reduce charge noise, like the transmon, pay for it with a smaller α.",
  technicalDefinition: "For a weakly anharmonic qubit the lowest levels are described by the Duffing oscillator Hamiltonian H/ħ = ω_q a†a + (α/2) a†a†aa (Krantz et al., Eq. 18). Its energies are E_n/ħ = ω_q n + (α/2) n(n − 1), so ω₀₁ = ω_q, ω₁₂ = ω_q + α, ω₂₃ = ω_q + 2α, and the two-photon 0→2 transition sits at ω₀₂/2 = ω_q + α/2. For the transmon, Koch et al. (2007) define the absolute and relative anharmonicities α ≡ E₁₂ − E₀₁ and α_r ≡ α/E₀₁ and show from perturbation theory in (E_J/E_C)⁻¹ that α ≃ −E_C and α_r ≃ −(8E_J/E_C)^(−1/2). The relative anharmonicity falls only as a weak power law in E_J/E_C, while the charge dispersion falls exponentially; this difference is the reason the transmon regime is useful. In the opposite limit, at the charge degeneracy point, α_r scales as 9(E_J/E_C)⁻¹ and changes sign near E_J/E_C ≈ 9. Krantz et al. state that the transmon is typically designed with α between 100 and 300 MHz in magnitude.",
  analogy: "A staircase whose steps get slightly shorter as you go up. If you train your legs to lift exactly one step height, you climb the first step cleanly, but your next stride overshoots the shorter second step and does not land on it. The difference in step height is the anharmonicity; if all steps were the same height, every stride would carry you further up the stairs.",
  useCases: [
    "Choosing E_J/E_C when designing a transmon: trading charge-noise protection against anharmonicity",
    "Setting the minimum length of single-qubit gate pulses before leakage becomes significant",
    "Scaling the DRAG correction term, which is divided by α",
    "Placing qubit frequencies on a chip so that 0→1 and 1→2 transitions of neighbours do not collide",
  ],
  relatedTerms: [
    { slug: "transmon", term: "Transmon" },
    { slug: "drag-pulse", term: "DRAG Pulse" },
    { slug: "leakage-error", term: "Leakage Error" },
    { slug: "frequency-collision", term: "Frequency Collision" },
    { slug: "josephson-junction", term: "Josephson Junction" },
    { slug: "fluxonium", term: "Fluxonium" },
    { slug: "charge-noise", term: "Charge Noise" },
  ],
  misconceptions: [
    "Anharmonicity is not the same as qubit frequency. A 5 GHz transmon and a 7 GHz transmon can have almost the same α, because in the transmon limit α depends mostly on the charging energy E_C, not on E_J.",
    "Negative anharmonicity is not a defect. It only means the 1→2 transition is below the 0→1 transition. Some designs have positive α; what matters for control is |α| compared with the pulse bandwidth.",
    "The transmon's anharmonicity is not exactly −E_C. That is the leading term of an expansion. At E_C/h = 250 MHz and E_J/E_C = 50, an exact diagonalisation gives α/2π ≈ −287 MHz, not −250 MHz.",
  ],
  comparison: [
    "Harmonic oscillator: α = 0, every transition at the same frequency, not usable as a qubit on its own.",
    "Transmon: α ≈ −E_C, usually a few hundred MHz in magnitude, small compared with the qubit frequency.",
    "Capacitively shunted flux qubit: positive α (Krantz et al.).",
    "Fluxonium: the 1→2 transition can be several gigahertz away from a sub-gigahertz 0→1 transition, so α is large compared with the qubit frequency (see the fluxonium entry).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Definition", value: "α = ω₁₂ − ω₀₁ (Krantz et al.; Koch et al. Eq. 2.10)" },
    { label: "Transmon limit", value: "α ≃ −E_C, α_r ≃ −(8E_J/E_C)^(−1/2) (Koch et al. Eq. 2.12)" },
    { label: "Typical transmon design", value: "|α| of 100–300 MHz (Krantz et al.)" },
    { label: "Sign change", value: "α_r changes sign near E_J/E_C ≈ 9 at the charge degeneracy point (Koch et al.)" },
    { label: "Duffing model", value: "H/ħ = ω_q a†a + (α/2)a†a†aa" },
    { label: "Example device", value: "Laser-annealed IBM-style transmons with α ≈ −330 MHz (Hertzberg et al.)" },
  ],
  article: [
    {
      h: "Why a qubit needs unequal level spacing",
      p: [
        "Any superconducting circuit has many energy levels. Calling it a qubit means we only intend to use the lowest two, labelled |0⟩ and |1⟩. A control pulse is a microwave tone at the 0→1 frequency, shaped in time. If the 1→2 transition had the same frequency, the same pulse would drive population from |1⟩ up to |2⟩ and onward, and the circuit would behave like a classical oscillator being pumped. Anharmonicity is the frequency gap between these transitions. It lets the pulse address 0→1 while staying, at least approximately, off resonance with 1→2.",
        "The Josephson junction provides this non-linearity. Its potential energy is −E_J cos φ rather than a parabola. Expanding the cosine, the quadratic term gives an oscillator and the quartic term bends the levels. Krantz et al. describe this as the quadratic part setting the harmonic behaviour and the quartic part setting the anharmonicity. The quartic term lowers the higher levels in a transmon, which is why α is negative there.",
      ],
      formula: ["α = ω₁₂ − ω₀₁", "E_n/ħ = ω_q n + (α/2) n(n − 1)   (Duffing model)", "ω₀₂ / 2 = ω_q + α/2"],
    },
    {
      h: "The transmon trade-off: anharmonicity against charge noise",
      p: [
        "The Cooper-pair box, the transmon's ancestor, had large anharmonicity but its frequency depended strongly on stray charges on the island. Koch et al. showed that increasing the ratio E_J/E_C flattens the energy bands against offset charge exponentially, while the relative anharmonicity shrinks only as a power law. In the transmon limit α ≃ −E_C and α_r ≃ −(8E_J/E_C)^(−1/2). That asymmetry is the whole design idea: give up some anharmonicity, gain an exponential reduction in charge sensitivity.",
        "Koch et al. also follow the full crossover. At the charge degeneracy point the relative anharmonicity scales as 9(E_J/E_C)⁻¹ for small E_J/E_C, passes through zero near E_J/E_C ≈ 9, and then settles to the small negative values of the transmon regime. Near the zero crossing the circuit is nearly harmonic and gates would have to be very slow; the paper calls this the anharmonicity barrier.",
        "The table below is a QuantumAtlas calculation, not a measurement. It diagonalises the transmon Hamiltonian H = 4E_C(n − n_g)² − E_J cos φ in the charge basis with 51 charge states, E_C/h = 250 MHz and n_g = 0, and compares the result with the leading-order formula.",
      ],
      table: {
        head: ["E_J/E_C", "f₀₁ (GHz)", "α/2π exact (MHz)", "−E_C/h (MHz)", "α_r exact", "−(8E_J/E_C)^(−1/2)"],
        rows: [
          ["20", "2.889", "−364", "−250", "−0.126", "−0.079"],
          ["50", "4.736", "−287", "−250", "−0.061", "−0.050"],
          ["100", "6.811", "−274", "−250", "−0.040", "−0.035"],
        ],
        caption: "QuantumAtlas calculation (NumPy diagonalisation, 9 December 2026). The leading-order formulas approach the exact values as E_J/E_C grows, but undershoot |α| by roughly 10–30% at typical ratios.",
      },
    },
    {
      h: "How anharmonicity limits gate speed",
      p: [
        "A pulse of duration τ contains frequencies spread over roughly 1/τ around its carrier. If that spread reaches the 1→2 transition at a distance |α| away, the pulse drives leakage into |2⟩ and also shifts the phase of |1⟩. A crude scale is 1/|α|: 5 ns for |α|/2π = 200 MHz, 3.3 ns for 300 MHz. Real gates are several times longer than this scale because the leakage has to be pushed far below the error budget.",
        "For a Gaussian envelope with standard deviation σ in time, the Fourier amplitude at a detuning Δ from the carrier, relative to its peak, is exp(−(Δσ)²/2) with Δ in angular units. The numbers below show how fast this falls once σ is a few nanoseconds. They are only an indicator of spectral overlap, not a full leakage simulation; the DRAG entry gives a simulated leakage comparison.",
      ],
      table: {
        head: ["Gaussian σ", "Relative amplitude at 200 MHz", "Relative amplitude at 300 MHz"],
        rows: [
          ["1 ns", "0.454", "0.169"],
          ["2 ns", "0.0425", "8.2 × 10⁻⁴"],
          ["5 ns", "2.7 × 10⁻⁹", "5 × 10⁻²⁰"],
        ],
        caption: "QuantumAtlas calculation, exp(−(2π·α·σ)²/2). Krantz et al. (Fig. 14) show Gaussian pulses with σ = 1, 2 and 5 ns against a transmon spectrum to make the same point graphically.",
      },
    },
    {
      h: "DRAG: working around a small anharmonicity",
      p: [
        "Motzoi et al. (2009) proposed adding a second control quadrature proportional to the time derivative of the main pulse. Their abstract reports that this reduces errors by an order of magnitude and that even weak anharmonicity is enough for fast, accurate control. In the form given by Krantz et al. (Eq. 101), the in-phase drive is s(t) and the quadrature drive is (λ/α)ṡ(t). Because the correction is divided by α, a smaller anharmonicity needs a larger quadrature amplitude for the same pulse.",
        "Krantz et al. note that λ = 0.5 is the choice that cancels the phase error, while λ = 1 is the choice that minimises leakage, so in practice λ is calibrated experimentally. The DRAG Pulse entry covers the method in detail; here the point is only that the anharmonicity sets the scale of the correction.",
      ],
      formula: ["Ω_x(t) = s(t),   Ω_y(t) = (λ/α) ṡ(t)   (Krantz et al., Eq. 101)"],
    },
    {
      h: "Anharmonicity in multi-qubit chips",
      p: [
        "On a chip, α appears in every frequency-planning rule. The 1→2 transition of one qubit must not sit on the 0→1 transition of a neighbour, and the two-photon 0→2 transition at ω₀₁ + α/2 must not line up with neighbouring frequencies. Hertzberg et al. (2021) list such conditions for fixed-frequency transmons with cross-resonance gates and α ≈ −330 MHz; the Frequency Collision entry works through them. The same 1→2 transition is also used on purpose: tunable-coupler CZ gates rely on the |11⟩ level approaching |20⟩ or |02⟩, which is only possible because the levels are unevenly spaced.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Reading off a Duffing ladder",
      setup: "A qubit has f₀₁ = 5.000 GHz and α/2π = −250 MHz. Predict f₁₂, f₂₃ and the frequency where the two-photon 0→2 line appears in spectroscopy.",
      steps: [
        "Use E_n/h = f_q n + (α/2π)(n(n − 1)/2).",
        "f₁₂ = f_q + α/2π = 5.000 − 0.250 = 4.750 GHz.",
        "f₂₃ = f_q + 2α/2π = 4.500 GHz.",
        "The two-photon 0→2 line is at (E₂ − E₀)/2h = f_q + α/4π = 5.000 − 0.125 = 4.875 GHz.",
      ],
      result: "Lines at 5.000, 4.875 (two-photon), 4.750 and 4.500 GHz. Measuring the two-photon line gives α without driving 1→2 directly: double the distance between it and f₀₁.",
    },
    {
      title: "Estimating α from E_C, and checking the error",
      setup: "A transmon has E_C/h = 250 MHz and E_J/E_C = 50. Estimate α with the leading-order formula, then compare with an exact diagonalisation.",
      steps: [
        "Leading order: α/2π ≃ −E_C/h = −250 MHz.",
        "Relative: α_r ≃ −(8 × 50)^(−1/2) = −1/20 = −0.050.",
        "QuantumAtlas diagonalisation (51 charge states): f₀₁ = 4.736 GHz, f₁₂ = 4.448 GHz, so α/2π = −287 MHz and α_r = −0.061.",
        "The leading-order estimate is about 13% low in magnitude. The rest comes from higher-order terms that the leading-order formula drops.",
      ],
      result: "Use −E_C as a quick estimate; use a numerical model when α feeds into a pulse or frequency plan.",
    },
    {
      title: "Spectral overlap of a short Gaussian",
      setup: "A Gaussian pulse with σ = 2 ns drives a transmon with α/2π = −200 MHz. How large is the pulse spectrum at the 1→2 transition relative to its peak? What changes at α/2π = −300 MHz?",
      steps: [
        "Angular detuning Δ = 2π × 0.2 GHz = 1.257 rad/ns.",
        "Δσ = 2.51; (Δσ)²/2 = 3.16; exp(−3.16) = 0.0425.",
        "At 300 MHz: Δσ = 3.77; (Δσ)²/2 = 7.11; exp(−7.11) = 8.2 × 10⁻⁴.",
      ],
      result: "Increasing |α| by 50% cuts the overlap about 50-fold for this pulse. Overlap is not yet a leakage probability, but it shows why |α| controls how short a gate can be.",
    },
  ],
  practice: [
    { q: "A qubit has f₀₁ = 6.2 GHz and f₁₂ = 5.9 GHz. What is α/2π?", a: "α/2π = f₁₂ − f₀₁ = −300 MHz." },
    { q: "In spectroscopy, a two-photon line appears 160 MHz below f₀₁. Assuming a Duffing ladder, what is α/2π?", a: "The two-photon line is at f₀₁ + α/4π, so α/4π = −160 MHz and α/2π = −320 MHz." },
    { q: "In the DRAG formula of Krantz et al., the quadrature is (λ/α)ṡ(t). If α is halved, how must the quadrature amplitude change for the same s(t) and λ?", a: "It doubles, because it is inversely proportional to α." },
    { q: "Koch et al. say α_r changes sign near E_J/E_C ≈ 9. What happens to gate speed near that point?", a: "The circuit becomes nearly harmonic, so pulses must be very long to avoid driving the next transition. The paper calls this the anharmonicity barrier." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Dictionary: DRAG pulse", href: "/dictionary/drag-pulse" },
  ],
  sources: [
    { label: "J. Koch et al., “Charge-insensitive qubit design derived from the Cooper pair box”, Phys. Rev. A 76, 042319 (2007)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of Eqs. (2.10)–(2.12), the 9(E_J/E_C)⁻¹ small-ratio scaling, the sign change near E_J/E_C ≈ 9 and the anharmonicity barrier.", href: "https://arxiv.org/abs/cond-mat/0703002" },
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the Duffing Hamiltonian (Eq. 18), the 100–300 MHz design range, positive α of the CSFQ, DRAG Eq. (101) and the λ = 0.5 / λ = 1 choices.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "F. Motzoi, J. M. Gambetta, P. Rebentrost and F. K. Wilhelm, “Simple pulses for elimination of leakage in weakly nonlinear qubits”, Phys. Rev. Lett. 103, 110501 (2009)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/0901.0534" },
    { label: "J. B. Hertzberg et al., “Laser-annealing Josephson junctions for yielding scaled-up superconducting quantum processors”, npj Quantum Inf. 7, 129 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of α ≈ −330 MHz for the devices studied.", href: "https://arxiv.org/abs/2009.00781" },
    { label: "QuantumAtlas calculation", note: "Transmon diagonalisation, Duffing ladder and Gaussian spectral overlaps computed with NumPy on 9 December 2026, illustrative parameters." },
  ],
};
