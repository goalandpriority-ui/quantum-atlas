import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const readoutResonator: DictionaryTerm = {
  slug: "readout-resonator",
  term: "Readout Resonator",
  shortDefinition: "A microwave resonator coupled to a superconducting qubit whose resonance frequency shifts slightly depending on the qubit's state, so that probing the resonator with a weak microwave tone reveals whether the qubit is in 0 or 1 without directly absorbing the qubit's energy.",
  category: "Hardware & Errors",
  definition: "A superconducting qubit cannot be looked at directly; its state has to be converted into a signal that room-temperature electronics can record. The standard way is to couple each qubit to its own microwave resonator, usually a short section of superconducting transmission line, tuned well away from the qubit's frequency. Because they are detuned, the two do not exchange energy, but they still push on each other's frequencies, and the push depends on the qubit's state: the resonator sits at one frequency if the qubit is in 0 and at a slightly different one if it is in 1. Sending a microwave pulse to the resonator and measuring the phase or amplitude of the reflected or transmitted signal therefore tells you the qubit's state. This is dispersive readout. Its design involves trade-offs: a strongly damped resonator gives a fast measurement but also lets the qubit itself decay through the resonator (the Purcell effect), and too many photons in the resonator disturb the qubit. Purcell filters, amplifiers and careful parameter choices have brought readout to about 99% fidelity in under 100 ns in an experiment the 2021 circuit-QED review cites as the state of the art.",
  technicalDefinition: "The qubit–resonator system in the dispersive regime |Δ| = |ω_q − ω_r| ≫ g is described by H_disp ≈ ħω_r′ a†a + ħω_q′ σ_z/2 + ħχ a†a σ_z, so the resonator frequency is ω_r′ ± χ depending on the qubit state. For a transmon, Blais et al. (RMP 93, 025005, 2021, Eq. 43 and Appendix B) give χ = −g² E_C / [ħΔ(Δ − E_C/ħ)], i.e. χ = g²α/[Δ(Δ + α)] with α = −E_C/ħ; the two-level Jaynes–Cummings estimate χ = g²/Δ overestimates it for typical transmons. The qubit decays through the resonator at the Purcell rate γ_κ ≈ (g/Δ)² κ, where κ is the resonator's energy decay rate. The approximation holds for photon numbers well below n_crit = (Δ/2g)². With fixed κ and an optimal χ/κ ratio, the steady-state response is reached in a time ∝ 1/χ. Purcell filters suppress γ_κ while keeping κ large, and parametric amplifiers add little noise to the weak output signal.",
  analogy: "A tuning fork placed near a piano string. The fork is tuned well away from the string, so it never makes the string ring. But whether the string is tight or slack changes the fork's pitch by a hair. Tap the fork gently and listen to its pitch, and you know the state of the string without ever plucking it.",
  useCases: [
    "Dispersive measurement of superconducting qubits",
    "Mid-circuit measurement and syndrome extraction in error correction",
    "Frequency-multiplexed readout of several qubits on one line",
    "Removing leakage via a resonator-assisted drive (leakage-reduction units)",
  ],
  relatedTerms: [
    { slug: "transmon", term: "Transmon" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "quantum-non-demolition-measurement", term: "Quantum Non-Demolition Measurement" },
    { slug: "mid-circuit-measurement", term: "Mid-Circuit Measurement" },
    { slug: "measurement-error", term: "Measurement Error" },
    { slug: "leakage-reduction-unit", term: "Leakage-Reduction Unit" },
  ],
  misconceptions: [
    "The resonator does not absorb the qubit's excitation during readout. It is detuned, and the measurement relies on a state-dependent frequency shift.",
    "More readout photons are not always better. Above roughly n_crit the dispersive picture fails and the measurement starts to flip qubits.",
    "A faster resonator (larger κ) is not free. Without a filter it shortens the qubit's T₁ through the Purcell effect.",
    "The two-level formula χ = g²/Δ is not accurate for transmons. The transmon's higher levels reduce χ, and the correct expression involves the anharmonicity.",
  ],
  comparison: [
    "Dispersive readout: resonator detuned from qubit; state read from a frequency shift; quantum non-demolition in the ideal case.",
    "Resonant swap readout: qubit excitation moved into a resonator or detector; not used for repeated QEC measurement.",
    "Readout resonator versus bus resonator: the first measures one qubit; the second couples qubits to each other.",
    "With versus without Purcell filter: the filter blocks qubit-frequency emission while passing the readout frequency.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Proposed architecture", value: "Blais et al., Phys. Rev. A 69, 062320 (2004)" },
    { label: "Dispersive shift (transmon)", value: "χ = g²α / [Δ(Δ + α)]" },
    { label: "Purcell decay rate", value: "γ_κ ≈ (g/Δ)² κ" },
    { label: "Fast readout reported (Walter et al. 2017)", value: "98.25% in 48 ns; 99.2% in 88 ns" },
    { label: "Multiplexed readout (Heinsoo et al. 2018)", value: "5 qubits in a 1.2 GHz channel, 80 ns pulse, 97% average assignment" },
  ],
  article: [
    {
      h: "From cavity QED to circuits",
      p: [
        "Blais, Huang, Wallraff, Girvin and Schoelkopf proposed in 2004 using one-dimensional transmission-line resonators to reach the strong-coupling limit of cavity quantum electrodynamics with superconducting circuits. Their abstract lists three benefits for quantum computing: strong inhibition of spontaneous emission, potentially greatly enhancing qubit lifetimes; high-fidelity quantum non-demolition measurement of the state of multiple qubits; and a natural way to entangle qubits centimetres apart. The readout resonator is the second of these, and it remains the standard way superconducting qubits are measured.",
        "Blais, Grimsmo, Girvin and Wallraff's 2021 review describes the dispersive regime as follows: the cavity frequency is pulled by its interaction with the qubit and takes the qubit-state-dependent value ω_r ± χ. The review also points out that the simple two-level formula χ = g²/Δ gives a poor prediction for transmons, because the shift must vanish as the anharmonicity goes to zero: two coupled harmonic oscillators can shift each other's frequencies, but not in a state-dependent way.",
      ],
      formula: [
        "Resonator frequency: ω_r′ ± χ (qubit in 0 or 1)",
        "χ = g² α / [Δ (Δ + α)],   Δ = ω_q − ω_r",
        "Purcell: γ_κ ≈ (g/Δ)² κ,   n_crit = (Δ / 2g)²",
      ],
    },
    {
      h: "Dispersive shifts computed for this page",
      p: [
        "The table compares the formula with exact diagonalisation of a four-level transmon coupled to a resonator (12 photon states), for illustrative parameters with g/2π = 100 MHz. The exact χ is half the difference in the resonator transition frequency between qubit states 1 and 0. The formula agrees to about 1% at Δ/2π = −2 GHz and slightly worse at −1.5 GHz, where g/|Δ| is larger. Raising the anharmonicity from −200 to −300 MHz increases χ by 44%; moving the resonator 500 MHz closer increases it by 72%, at the cost of a larger Purcell rate.",
        "The last column estimates the Purcell-limited T₁ = 1/[(g/Δ)² κ] for a resonator with κ/2π = 5 MHz and no Purcell filter. Even the better case is only 12.7 µs, far below the coherence of modern transmons, which is why fast readout resonators are combined with Purcell filters.",
      ],
      table: {
        head: ["ω_q, ω_r (GHz)", "α/2π (MHz)", "χ/2π exact (MHz)", "χ/2π formula (MHz)", "(g/Δ)²", "Purcell T₁ at κ/2π = 5 MHz"],
        rows: [
          ["5.0, 7.0", "−200", "−0.450", "−0.455", "0.0025", "12.7 µs"],
          ["5.0, 7.0", "−300", "−0.646", "−0.652", "0.0025", "12.7 µs"],
          ["5.0, 6.5", "−200", "−0.772", "−0.784", "0.0044", "7.2 µs"],
        ],
        caption: "QuantumAtlas calculation (NumPy exact diagonalisation, transmon truncated to 4 levels, resonator to 12 photons; g/2π = 100 MHz). Parameters are illustrative.",
      },
    },
    {
      h: "Fast, high-fidelity and multiplexed readout",
      p: [
        "Walter et al. (Physical Review Applied 7, 054020, 2017) pushed single-qubit dispersive readout by increasing the dispersive interaction, choosing an optimal resonator linewidth, adding a Purcell filter and using phase-sensitive parametric amplification. They report 98.25% readout fidelity in 48 ns when minimising time and 99.2% in 88 ns when maximising fidelity, limited mainly by the qubit lifetime of 7.6 µs. The 2021 review notes that these results used about 2.5 photons in the resonator, well below n_crit, and that with κ fixed and χ/κ optimal the response time scales as 1/χ.",
        "Heinsoo et al. (Physical Review Applied 10, 034040, 2018) read out five qubits in a single 1.2 GHz wide channel, each with its own resonator and individual Purcell filter. With an 80 ns readout pulse and resonators populated for less than 250 ns, the average correct assignment probability was 97%, and individual and simultaneous readout errors differed by less than 1%. Sharing one line among several resonators at different frequencies is what makes readout wiring manageable as qubit counts grow.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Dispersive shift of a transmon",
      setup: "A transmon at 5.0 GHz with α/2π = −200 MHz couples with g/2π = 100 MHz to a resonator at 7.0 GHz. Find χ from the transmon formula and compare the two-level estimate g²/Δ.",
      steps: [
        "Δ = 5.0 − 7.0 = −2.0 GHz; Δ + α = −2.2 GHz",
        "χ = (0.1)² × (−0.2) / [(−2.0)(−2.2)] = −0.002/4.4 = −0.455 MHz",
        "Two-level estimate: g²/Δ = 0.01/(−2.0) = −5.0 MHz",
      ],
      result: "The resonator moves by 2χ ≈ 0.9 MHz between qubit states. The two-level formula would predict about eleven times more, which is why Blais et al. warn against it for transmons. Exact diagonalisation gives −0.450 MHz.",
    },
    {
      title: "Phase contrast of the reflected signal",
      setup: "For an ideal one-port resonator, the reflected phase at detuning δ from resonance is θ = 2 arctan(2δ/κ). Probing midway between ω_r′ − χ and ω_r′ + χ, the two qubit states give phases ±2 arctan(2χ/κ). Compare κ/2π = 5 MHz with κ = 2χ = 0.9 MHz, for χ/2π = 0.45 MHz.",
      steps: [
        "κ/2π = 5 MHz: separation = 4 arctan(0.18) = 40.8°",
        "κ = 2χ: separation = 4 arctan(1) = 180°",
        "Photon lifetime 1/κ: 31.8 ns at 5 MHz, 177 ns at 0.9 MHz",
      ],
      result: "Matching κ to 2χ maximises the phase contrast, but a narrow resonator responds slowly. This is the χ/κ trade-off that Walter et al. optimised; the formula here is the page's own idealised derivation.",
    },
    {
      title: "How many photons are safe?",
      setup: "Estimate n_crit = (Δ/2g)² for Δ/2π = −2.0 GHz and −1.5 GHz with g/2π = 100 MHz, and compare the 2.5 photons quoted for Walter et al.'s experiment.",
      steps: [
        "Δ = 2.0 GHz: (2.0/0.2)² = 100 photons",
        "Δ = 1.5 GHz: (1.5/0.2)² = 56 photons",
        "2.5 photons is 2.5–4.5% of n_crit",
      ],
      result: "Readout is done with a few photons, far below n_crit, because the review warns that n_crit is only a rough guide and spurious qubit flips appear below it.",
    },
    {
      title: "Readout time against qubit lifetime",
      setup: "Walter et al. report 99.2% fidelity in 88 ns with T₁ = 7.6 µs. What is the probability that the qubit decays during an 88 ns window, assuming simple exponential decay?",
      steps: [
        "p = 1 − e^{−88/7600} = 1 − e^{−0.01158}",
        "p ≈ 0.0115, about 1.2%",
      ],
      result: "Decay during the window alone is about 1.2% for a qubit starting in 1 (averaged over the two states, about 0.6%), the same order as the reported 0.8% infidelity, which fits the authors' statement that fidelity was limited mainly by the qubit lifetime.",
    },
    {
      title: "Spacing of multiplexed resonators",
      setup: "Heinsoo et al. fit five readout resonators in a 1.2 GHz channel. If spaced evenly, how far apart are they, and how many resonator linewidths of 5 MHz is that?",
      steps: [
        "1.2 GHz / 5 = 240 MHz per resonator (even spacing, an assumption for this example)",
        "240 / 5 = 48 linewidths",
      ],
      result: "The resonators are far apart compared with their linewidths, so each can be driven and read separately on one line. Individual Purcell filters further reduce unintended driving of neighbours, which the authors characterised through the dephasing of unmeasured qubits.",
    },
  ],
  practice: [
    { q: "What makes dispersive readout non-demolition in the ideal case?", a: "The qubit and resonator are detuned, so no energy is exchanged; the readout only measures a σ_z-dependent frequency shift." },
    { q: "Write the transmon dispersive shift.", a: "χ = g²α / [Δ(Δ + α)] with Δ = ω_q − ω_r." },
    { q: "What is the Purcell rate for g/|Δ| = 0.05 and κ/2π = 2 MHz?", a: "γ_κ = 0.0025 × 2π × 2 MHz ≈ 3.1 × 10⁴ s⁻¹, so T₁ ≈ 32 µs." },
    { q: "What does a Purcell filter do?", a: "It blocks emission at the qubit frequency through the readout line while still letting the readout signal pass." },
    { q: "What readout fidelities did Walter et al. report?", a: "98.25% in 48 ns and 99.2% in 88 ns." },
    { q: "Why must readout photon numbers stay well below n_crit?", a: "Above it the dispersive approximation breaks down, and even below it measurement-induced qubit transitions can occur." },
    { q: "How many qubits did Heinsoo et al. read out on one 1.2 GHz channel?", a: "Five." },
  ],
  tryIt: [
    { label: "Quantum Non-Demolition Measurement", href: "/dictionary/quantum-non-demolition-measurement" },
    { label: "Readout Error", href: "/dictionary/readout-error" },
  ],
  sources: [
    { label: "A. Blais, R.-S. Huang, A. Wallraff, S. M. Girvin and R. J. Schoelkopf, “Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation”, Phys. Rev. A 69, 062320 (2004)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/cond-mat/0402216" },
    { label: "A. Blais, A. L. Grimsmo, S. M. Girvin and A. Wallraff, “Circuit quantum electrodynamics”, Rev. Mod. Phys. 93, 025005 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the transmon χ (Eq. 43, Appendix B), Purcell rate, n_crit and readout discussion.", href: "https://arxiv.org/abs/2005.12667" },
    { label: "T. Walter et al., “Realizing rapid, high-fidelity, single-shot dispersive readout of superconducting qubits”, Phys. Rev. Applied 7, 054020 (2017)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1701.06933" },
    { label: "J. Heinsoo et al., “Rapid high-fidelity multiplexed readout of superconducting qubits”, Phys. Rev. Applied 10, 034040 (2018)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1801.07904" },
    { label: "QuantumAtlas calculation", note: "Transmon–resonator exact diagonalisation and formulas with NumPy, illustrative parameters, 9 December 2026." },
  ],
};
