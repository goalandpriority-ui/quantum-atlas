import type { ResearchLong } from "../researchTypes";

export const blaisCircuitQedReview2021Long: ResearchLong = {
  background: [
    "Circuit quantum electrodynamics, usually shortened to circuit QED, is the idea of building the physics of one atom and one photon in a box out of superconducting wires. The “atom” is a nonlinear circuit with a Josephson junction, the “box” is a microwave resonator patterned on the same chip, and the two exchange energy faster than either loses it. The field took its name and its first design from a 2004 proposal by Blais, Huang, Wallraff, Girvin and Schoelkopf, and its first experiment from Wallraff and colleagues later the same year; both have their own summaries on this site.",
    "The review’s introduction places that start in a longer line. Quantum behaviour of a whole Josephson circuit was first seen in the mid-1980s, in experiments by Devoret, Martinis and Clarke on tunnelling out of a zero-voltage state and on quantised energy levels; the Royal Swedish Academy of Sciences awarded the 2025 Nobel Prize in Physics to Clarke, Devoret and Martinis for that work, which its announcement dates to 1984 and 1985. Coherent oscillations of a single superconducting qubit followed in 1999 (Nakamura and colleagues), coupled qubits in 2003, and the circuit QED proposals and experiments in 2004.",
    "By 2020 the authors could point to about fifteen years of growth: two-qubit algorithms on a resonator bus (DiCarlo and colleagues, 2009), error correction of oscillator-encoded qubits near break-even (Ofek and colleagues, 2016; Hu and colleagues, 2019) and processors with several tens of qubits used for the 2019 quantum-supremacy claim (Arute and colleagues). The tools had spread far beyond the original resonator-and-box picture, into three-dimensional cavities, multimode circuits, quantum-limited amplifiers and propagating microwave photons.",
    "What the field lacked was one place where the theory was built from the circuit up, with the approximations stated. Earlier introductions, such as the 2019 engineering guide by Krantz and colleagues, aim at practitioners and summarise results. Blais, Grimsmo, Girvin and Wallraff, three of whom co-wrote the 2004 proposal and experiment, set out to derive the standard models, show where each one breaks, and connect them to measured devices.",
  ],
  whatTheyDid: [
    "The review is a pedagogical derivation rather than a new result. Section II quantises the LC oscillator, then the coplanar transmission-line resonator and three-dimensional cavities, then the transmon, a Josephson junction shunted by a large capacitor, and its flux-tunable version made from two junctions in a loop. Along the way it fixes the notation the rest of the text uses: the charging energy E_C, the Josephson energy E_J, the plasma frequency √(8E_JE_C)/ħ, and the transmon’s transition frequency ħω_q = √(8E_JE_C) − E_C with anharmonicity about −E_C.",
    "Section III couples the transmon to an oscillator. The authors derive the coupling g from the circuit (their Eq. 31), give the exact Jaynes–Cummings spectrum, and then reach the dispersive regime, where the qubit and resonator are far detuned, by two routes: a Schrieffer–Wolff perturbative transformation and a Bogoliubov approach that first diagonalises the linear part exactly and then treats the junction’s nonlinearity. Both routes give the same answer when the transmon is cut to two levels, and both show that the transmon’s third level changes the dispersive shift. The section then covers junctions in multimode environments (energy-participation and black-box methods), multilevel atoms beyond the transmon, and longitudinal and other coupling schemes.",
    "Section IV connects the circuit to the outside world: transmission lines, input–output theory, the master equation with relaxation and pure dephasing, how resonator loss leaks into the qubit in the dispersive regime (Purcell decay and dressed dephasing), the multimode Purcell problem and Purcell filters, and microwave drives. Section V turns to measurement: field detection, phase-space pictures, and dispersive readout with its intracavity field and signal-to-noise ratio.",
    "The remaining sections, according to the table of contents, cover the coupling regimes as seen in experiments (resonant, dispersive, ultrastrong), quantum computing with single-qubit control, several families of two-qubit gates (exchange, the flux-tuned 11–02 phase gate, all-microwave gates, parametric gates) and qubits encoded in oscillators, then quantum optics on a chip: intracavity states, quantum-limited amplification, itinerant and squeezed photons, remote entanglement, waveguide QED and single-photon detection. Three appendices give the voltage-biased transmon Hamiltonian, the unitary transformations used and input–output theory.",
  ],
  results: [
    "The review’s results are formulas with their limits stated. The coupling is g = ω_r (C_g/C_Σ)(E_J/2E_C)^¼ √(πZ_r/R_K), where Z_r is the resonator impedance and R_K = h/e² ≈ 25.8 kΩ. Written another way it is proportional to √(2πα) with α the fine-structure constant, which shows why the coupling can be large: a qubit with a big effective dipole sits in a field squeezed into a narrow line. The authors note that raising Z_r, for example with junction arrays, is one way to raise g further.",
    "For the dispersive shift the review gives χ = −g²(E_C/ħ)/[Δ(Δ − E_C/ħ)] for a transmon truncated to two levels after the multilevel calculation, with Lamb-shifted frequencies ω′_r = ω_r − g²/(Δ − E_C/ħ) and ω′_q = ω_q + g²/Δ. The authors stress that these involve the bare frequencies, that the dressed ones are what experiments measure, and that the two-level Jaynes–Cummings shift g²/Δ is recovered only when E_C is very large. For the device worked through on this page (Δ/2π = −1.5 GHz, E_C/h = 250 MHz, g/2π ≈ 91.7 MHz), the two formulas differ by a factor of exactly seven.",
    "The dispersive picture holds while the mean photon number stays well below a critical value, n_crit = (Δ/2g)² for the ground state, with a more conservative bound from the first excited level. In the straddling regime 0 < Δ < E_C the self-Kerr and cross-Kerr coefficients are positive, unlike the usual case, and the review advises exact numerics there. Resonator loss enters the qubit in three ways in the dispersive master equation: Purcell decay at rate (g/Δ)²κ, a resonator decay inherited from the qubit at (g/Δ)²γ, and dressed dephasing at 2(g/Δ)²γ_φ. Summed over all resonator modes the Purcell rate diverges, and the review replaces the sum with the environment’s admittance, Re[Y(ω_q)]/C_Σ, which is also the clearest way to see what a Purcell filter does.",
    "The text also carries a snapshot of device numbers as of 2020: aluminium transmons with T₁ and T₂ of about 50–120 μs; transmons with tantalum pads (citing Place and colleagues) with T₁ above 300 μs; heavy fluxonium at about 300 μs; and a 0–π qubit with T₁ of about 1.6 ms but T₂ of only about 25 μs. It quotes internal quality factors of about 10⁵ as routine for planar resonators and above 10⁶ with care, a rectangular aluminium cavity with photon lifetimes above 50 μs, coaxial cavities above a millisecond, and flux tuning of a transmon by about 1 GHz in 10–20 ns.",
  ],
  limitations: [
    "It is a review. Its value is in derivation and organisation; it reports no new measurement, and its device numbers are a 2020 snapshot that has already moved. Several numbers it quotes have since been passed, including transmon lifetimes (Bland and colleagues reported up to 1.68 ms in 2025) and fluxonium coherence (Somoroff and colleagues reported a Ramsey time of 1.48 ms in 2021).",
    "The analytical results rest on perturbation theory in g/Δ, on rotating-wave approximations and on truncating the transmon to a few levels. The review says so and points to exact diagonalisation for the straddling regime and strong drives. The calculation on this page shows how much the truncation matters even in an ordinary design: a full charge-basis model of the same transmon gives a dispersive shift about 30 percent larger than the two-level-truncated formula, mostly because the real ratio of matrix elements between levels is about 1.38 rather than √2.",
    "The review treats noise sources such as two-level defects, quasiparticles and charge noise only briefly, as inputs to the master equation. It does not try to settle which material loss limits coherence, a question that has driven much of the work since 2020. It also says little about large-scale engineering: wiring, packaging, crosstalk across hundreds of qubits, cryogenic electronics and decoding are outside its scope.",
    "This page’s summary of Sections V.C to IX is limited to their titles and structure. The arXiv full text available when this page was written covered Sections I to IV and the opening of Section V in detail, so formulas from the later sections, such as the readout signal-to-noise expression, are not quoted here; the readout optimum discussed on this page is derived for this page.",
  ],
  legacy: [
    "Because it fixes notation and derivations, the review is widely used as a course text and as the reference behind design formulas in later papers. It complements the more practical engineering guide by Krantz and colleagues: that guide tells a reader what to build, while this review shows where the formulas come from.",
    "The experiments it draws on had already gone far, and they kept going. Readout of the kind the review analyses had reached 99.2 percent fidelity in 88 ns at ETH Zurich (Walter and colleagues, 2017) and was multiplexed for five qubits on one line with 80 ns pulses and 97 percent average assignment (Heinsoo and colleagues, 2018), both with Purcell filters. Coherence then rose: tantalum transmons above 0.3 ms (Place and colleagues, published 2021), then tantalum on silicon up to 1.68 ms (Bland and colleagues, 2025).",
    "At processor scale, Google Quantum AI reported in 2024 a 101-qubit distance-7 surface code memory on a superconducting chip with 0.143 percent error per cycle and an error-suppression factor of 2.14 when the distance grows by two (Acharya and colleagues). Chips of that kind are assembled from the transmons, resonators and dispersive readout chain whose physics the review derives. The 2025 Nobel Prize to Clarke, Devoret and Martinis recognised the 1980s experiments that the review’s introduction names as the field’s origin.",
  ],
  keyNumbers: [
    { label: "Length and versions", value: "82 pages, 34 figures; arXiv 26 May 2020 (one version); Reviews of Modern Physics 93, 025005 (2021)" },
    { label: "Typical transmon parameters", value: "E_C/h about 100–400 MHz and E_J/E_C about 20–80 (the review, citing Koch and colleagues 2007)" },
    { label: "Coupling formula", value: "g = ω_r (C_g/C_Σ)(E_J/2E_C)^¼ √(πZ_r/R_K), the review’s Eq. 31; 91.7 MHz for this page’s illustrative circuit" },
    { label: "Dispersive shift", value: "χ = −g²E_C/[Δ(Δ − E_C)]; −0.80 MHz against −5.60 MHz from g²/Δ for this page’s example (computed for this page)" },
    { label: "Critical photon number", value: "n_crit = (Δ/2g)² ≈ 67 for the ground state; about 30 with the first-excited-level bound (computed for this page)" },
    { label: "Purcell limit without a filter", value: "T₁ ≤ about 27 μs for κ/2π = 1.6 MHz, g/Δ ≈ 0.061 (computed for this page with the review’s Eq. 83)" },
    { label: "Coherence snapshot in the review", value: "Aluminium transmons 50–120 μs; tantalum pads above 300 μs; heavy fluxonium about 300 μs; 0–π T₁ about 1.6 ms, T₂ about 25 μs" },
    { label: "Flux tuning speed", value: "About 1 GHz in 10–20 ns for a flux-tunable transmon (the review)" },
    { label: "Later transmon record", value: "T₁ up to 1.68 ms, tantalum on high-resistivity silicon (Bland and colleagues, arXiv 2025), about 14 times the review’s 120 μs" },
  ],
  howToRead: [
    "Readers who know basic quantum mechanics but not circuits should read Section II.A (the LC oscillator) and II.D (the transmon) first, then III.A to III.C (coupling and the dispersive regime). Those subsections carry most of what later device papers use. Section IV.C to IV.E on relaxation, dephasing and Purcell decay is the next most useful block for anyone reading device papers.",
    "The notation to know is the circuit set: flux Φ and charge Q as conjugate variables, the reduced charge n and phase φ, E_C = e²/2C_Σ, E_J, the resonator impedance Z_r and the resistance quantum R_K = h/e². Frequencies are angular unless divided by 2π; Δ is ω_q − ω_r, so a qubit below its resonator has negative Δ. The review writes the transmon with ladder operators b and b† and truncates to two levels only at the end, which is why its formulas carry E_C.",
    "For worked numbers, pair the review with this page’s examples, the summaries of the 2004 proposal and experiment, and the Krantz guide. Appendix B is worth reading in full if you want to see the Schrieffer–Wolff and Bogoliubov steps written out; the later sections on gates and quantum optics are a good map of the primary papers to read next.",
  ],
  faq: [
    {
      q: "Who wrote the circuit QED review and where was it published?",
      a: "Alexandre Blais (Université de Sherbrooke), Arne L. Grimsmo (University of Sydney), S. M. Girvin (Yale) and Andreas Wallraff (ETH Zurich). It appeared in Reviews of Modern Physics 93, 025005 in 2021, after an arXiv preprint (2005.12667) posted on 26 May 2020.",
    },
    {
      q: "What is circuit QED in one sentence?",
      a: "It is the study and use of superconducting circuits that behave as artificial atoms, coupled strongly to single microwave photons in on-chip resonators or waveguides, so that the qubit and the photon exchange energy faster than either is lost.",
    },
    {
      q: "Why is the transmon’s dispersive shift smaller than g²/Δ?",
      a: "A transmon is a weakly anharmonic ladder, so its first and second transitions both couple to the resonator and pull it in opposite directions. The two pulls nearly cancel, leaving χ = −g²E_C/[Δ(Δ − E_C)]. With Δ/2π = −1.5 GHz and E_C/h = 250 MHz this is one seventh of g²/Δ.",
    },
    {
      q: "What is the straddling regime?",
      a: "It is the window where the qubit frequency lies above the resonator but by less than E_C, so the resonator sits between the transmon’s first two transitions. There the dispersive shift and Kerr coefficients become positive; the review recommends exact diagonalisation rather than the perturbative formulas.",
    },
    {
      q: "What does a Purcell filter do, according to the review?",
      a: "The qubit decays into whatever its circuit sees at its own frequency. The review writes the Purcell rate as Re[Y(ω_q)]/C_Σ, with Y the admittance of the environment; a filter, for example an open-circuited stub, makes Y purely reactive at ω_q so little energy leaks out, while the readout resonator still couples to the output line.",
    },
    {
      q: "Is the review a good first text on superconducting qubits?",
      a: "It suits readers comfortable with quantum mechanics who want derivations. For a first, more practical pass, the 2019 guide by Krantz and colleagues is easier; this review is the place to see why the formulas take the form they do and when they fail.",
    },
    {
      q: "Are the coherence times in the review still current?",
      a: "No. The review quotes 50–120 μs for aluminium transmons and above 300 μs for tantalum-pad devices as of 2020. In 2025 Bland and colleagues reported tantalum-on-silicon transmons with T₁ up to 1.68 ms, and Somoroff and colleagues reported a fluxonium with a Ramsey coherence time of 1.48 ms in 2021.",
    },
  ],
  relatedAlgorithms: ["quantum-error-correction-codes", "randomized-benchmarking"],
  relatedHardware: ["google-willow", "ibm-heron", "iqm-garnet"],
  relatedTerms: ["dispersive-readout", "purcell-filter", "transmon", "anharmonicity", "tunable-coupler"],
  relatedIndustries: ["semiconductors-electronics"],
  lessonLinks: [
    { slug: "superconducting-qubits", title: "Superconducting Qubits" },
    { slug: "the-transmon-qubit", title: "The Transmon Qubit" },
    { slug: "readout-and-measurement-errors", title: "Readout and Measurement Errors" },
    { slug: "perturbation-theory", title: "Perturbation Theory" },
  ],
  relatedPapers: [
    "blais-cavity-qed-superconducting-circuits-2004",
    "wallraff-strong-coupling-circuit-qed-2004",
    "koch-transmon-charge-insensitive-qubit-2007",
    "krantz-quantum-engineers-guide-2019",
    "google-below-threshold-2024",
  ],
};
