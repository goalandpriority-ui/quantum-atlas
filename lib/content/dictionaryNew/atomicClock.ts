import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const atomicClock: DictionaryTerm = {
  slug: "atomic-clock",
  term: "Atomic Clock",
  shortDefinition: "A clock that steers an oscillator (a microwave source or a laser) to the frequency of a transition between two energy levels of an atom or ion. The SI second is defined by a caesium transition near 9.2 GHz; optical clocks use transitions near 10¹⁵ Hz and now reach systematic uncertainties below 10⁻¹⁸, enough to see a height change of about a centimetre through gravitational redshift.",
  category: "Applications",
  definition: "Every clock counts the ticks of something that oscillates. A pendulum or quartz crystal drifts with temperature and age; an atom of a given isotope does not, because its energy levels are set by physics. An atomic clock shines radiation on atoms, checks how many of them changed state, and nudges the radiation's frequency until it sits on the centre of the atomic resonance. The steered oscillator then is the clock. Two things make a clock good. Stability: how quickly averaging beats down random noise, which improves with a higher transition frequency, more atoms and longer probe times. Accuracy (systematic uncertainty): how well every shift of the atomic frequency, from fields, motion, collisions and gravity, is known. Optical clocks, using lasers locked to narrow optical transitions in trapped ions or lattice-trapped neutral atoms, have pushed both by orders of magnitude beyond caesium. They are quantum devices in a precise sense: the measurement is a projective measurement on many two-level systems, and its noise floor, quantum projection noise, sets the best possible stability for unentangled atoms.",
  technicalDefinition: "For Ramsey interrogation with free-precession time T_m, N uncorrelated atoms, negligible dead time and noise dominated by quantum projection noise, the fractional frequency instability is σ_y(τ) = 1/(2π f₀ √(N T_m τ)) (Itano et al., as given in Ludlow et al., arXiv:1407.3493). Projection noise arises because each atom is found in the upper state with probability p, with variance p(1 − p). The figure of merit Q = f₀/Δf is the line quality factor. Accuracy is limited by systematic shifts: blackbody radiation, Zeeman, trap light shifts, motional (time-dilation) shifts and the gravitational redshift, Δf/f = gΔh/c² ≈ 1.09 × 10⁻¹⁶ per metre near Earth's surface. Brewer et al. (arXiv:1902.07694) report a ²⁷Al⁺ quantum-logic clock with systematic uncertainty 9.4 × 10⁻¹⁹ and stability 1.2 × 10⁻¹⁵/√τ.",
  analogy: "Tuning a guitar string against a perfect tuning fork that never goes out of tune. You can't use the fork's hum directly as a clock, but you keep adjusting the string until it matches, then count the string's vibrations. A finer, higher-pitched fork lets you notice smaller mismatches, which is why optical clocks beat microwave ones.",
  useCases: [
    "Defining and realising the SI second, and computing international time scales",
    "Satellite navigation, whose positioning depends on precise timing",
    "Relativistic geodesy: measuring height differences through gravitational redshift",
    "Tests of fundamental physics, such as searches for changes in fundamental constants and probes of general relativity",
  ],
  relatedTerms: [
    { slug: "ramsey-interferometry", term: "Ramsey Interferometry" },
    { slug: "quantum-sensing", term: "Quantum Sensing" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "hyperfine-qubit", term: "Hyperfine Qubit" },
    { slug: "laser-cooling", term: "Laser Cooling" },
    { slug: "quantum-magnetometer", term: "Quantum Magnetometer" },
    { slug: "quantum-gravimeter", term: "Quantum Gravimeter" },
  ],
  misconceptions: [
    "Atomic clocks are not radioactive. They use transitions between electronic or hyperfine energy levels of stable atoms; nothing decays.",
    "Stability and accuracy are different. Brewer et al.'s Al⁺ clock has very small systematic uncertainty (9.4 × 10⁻¹⁹), but its stability of 1.2 × 10⁻¹⁵/√τ means about 19 days of averaging, by our calculation, to reach that level statistically.",
    "A better clock does not just 'keep better time'. At the 10⁻¹⁸ level the clock's rate depends on its height by about a centimetre's worth of redshift, so the clock becomes a gravity sensor whose readings must be interpreted.",
    "More atoms are not automatically better. Projection noise falls as 1/√N, but Bothwell et al. note that high atom numbers in deep lattices bring atomic-interaction and AC Stark effects; they used about 100,000 Sr atoms in a shallow lattice at a 'magic' depth that effectively removes collisional shifts.",
  ],
  comparison: [
    "Caesium vs optical: caesium uses a hyperfine transition near 9.2 GHz; strontium lattice clocks use 429 THz. Ludlow et al. note the projection-noise-limited instability improves in proportion to f₀ for fixed N and T_m, so the frequency ratio of about 47,000 is a direct gain.",
    "Single-ion vs lattice clocks: a single trapped ion such as Al⁺ is very well isolated and has small systematic shifts, but N = 1 limits stability; lattice clocks interrogate thousands of atoms at once for better stability.",
    "Quantum-logic clocks vs direct readout: in Brewer et al.'s clock the Al⁺ ion is not read out by its own fluorescence; a co-trapped ²⁵Mg⁺ ion provides sympathetic cooling and state readout through quantum-logic spectroscopy.",
    "Atomic clock vs quartz oscillator: a quartz crystal's frequency depends on its cut, temperature and ageing; an atomic transition is the same for every atom of that isotope, which is why the second is defined by one.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "SI second", value: "Defined by the caesium ground-state hyperfine transition (≈ 9.2 GHz) (Ludlow et al.)" },
    { label: "Optical clock frequencies", value: "Sr 429 THz, Yb 518 THz (Ludlow et al.); Al⁺ 1.121 × 10¹⁵ Hz" },
    { label: "Al⁺ quantum-logic clock", value: "Systematic uncertainty 9.4 × 10⁻¹⁹, stability 1.2 × 10⁻¹⁵/√τ (Brewer et al. 2019)" },
    { label: "Redshift within one sample", value: "Gradient −9.8(2.3) × 10⁻²⁰/mm measured in a mm-scale Sr sample (Bothwell et al., arXiv 2021)" },
    { label: "Record comparison", value: "Fractional uncertainty 7.6 × 10⁻²¹ between two regions of one sample (Bothwell et al.)" },
  ],
  article: [
    {
      h: "How an atomic clock measures frequency",
      p: [
        "The atoms are prepared in the lower clock state and probed near the resonance. In Ramsey's method, a first π/2 pulse puts each atom in an equal superposition, the atoms evolve freely for a time T_m, and a second π/2 pulse turns any phase difference between the atom and the probe into a population difference. Each atom is then measured, usually by electron shelving: a strong cycling transition makes atoms in one clock state fluoresce and leaves the other dark, so the state can be read with nearly 100% efficiency.",
        "If the probe is slightly detuned, the fraction found in the upper state shifts. The clock probes both sides of the resonance alternately and feeds the difference back to the laser frequency, so the mean probe frequency sits on the atomic line.",
        "The measurement is projective: each atom ends in one state or the other with probabilities set by its superposition. Ludlow et al. describe the resulting noise, quantum projection noise, as the standard quantum noise limit for these measurements; it appears in the servo as white frequency noise falling as τ^(−1/2). Correlated (spin-squeezed) atoms can do better than this limit.",
      ],
      formula: [
        "σ_y(τ) = 1 / (2π f₀ √(N T_m τ))",
        "Projection-noise variance per atom: p(1 − p)",
        "Gravitational redshift: Δf / f = g Δh / c²",
      ],
    },
    {
      h: "Where the best clocks are",
      p: [
        "Brewer et al. (arXiv:1902.07694) built a clock on the ¹S₀ ↔ ³P₀ transition of a single ²⁷Al⁺ ion, with a ²⁵Mg⁺ ion trapped alongside for sympathetic cooling and readout. A new trap reduced motional heating and excess micromotion, which lowered the time-dilation shift uncertainty; blackbody and second-order Zeeman uncertainties were also reduced. The total systematic uncertainty was 9.4 × 10⁻¹⁹, which the paper calls the lowest systematic uncertainty reported for a clock at that time, with stability 1.2 × 10⁻¹⁵/√τ.",
        "Bothwell et al. (arXiv:2109.12238) loaded about 100,000 ⁸⁷Sr atoms at about 100 nK into a shallow one-dimensional optical lattice and imaged the clock frequency across the millimetre-sized cloud. Comparing two regions of the same sample over 92 hours, they reached a fractional instability of 4.4 × 10⁻¹⁸/√τ and a fractional uncertainty of 7.6 × 10⁻²¹, nearly two orders of magnitude below the previous record. They measured a frequency gradient of −9.8(2.3) × 10⁻²⁰/mm across the sample, consistent with the expected gravitational redshift of −1.09 × 10⁻¹⁹/mm.",
        "Earlier redshift tests, as summarised in Bothwell et al.: Hafele and Keating flew caesium clocks on airliners in 1971; Chou et al. in 2010 measured the redshift of lifting an Al⁺ clock by 30 cm in 40 hours; and RIKEN compared two Sr clocks 450 m apart in the Tokyo Skytree.",
      ],
      table: {
        head: ["Clock", "Transition frequency", "Reported figure", "Source"],
        rows: [
          ["Caesium (SI second)", "≈ 9.2 GHz", "Defines the second", "Ludlow et al. review"],
          ["Sr lattice", "429 THz", "Line Q approaching 10¹⁵ (review); 7.6 × 10⁻²¹ comparison (2022)", "Ludlow et al.; Bothwell et al."],
          ["Yb lattice", "518 THz", "Line Q approaching 10¹⁵", "Ludlow et al. review"],
          ["Al⁺ quantum logic", "1.121 × 10¹⁵ Hz", "9.4 × 10⁻¹⁹ systematic", "Ludlow et al.; Brewer et al."],
        ],
        caption: "Values as reported in arXiv:1407.3493, arXiv:1902.07694 and arXiv:2109.12238.",
      },
    },
    {
      h: "Clocks as gravity sensors",
      p: [
        "General relativity says a clock higher in a gravitational field runs faster. Near Earth's surface the fractional shift is gΔh/c². With standard gravity g = 9.80665 m/s² and c = 299,792,458 m/s, our calculation gives 1.09 × 10⁻¹⁶ per metre, matching the 10⁻¹⁶ per metre quoted in the Ludlow review and the −1.09 × 10⁻¹⁹/mm used by Bothwell et al.",
        "Turned around, a clock with uncertainty 10⁻¹⁸ resolves a height difference of about 0.9 cm. Brewer et al. note that height differences of a few centimetres give redshifts of a few times 10⁻¹⁸, so clock comparisons at that level are sensitive to geodesy. Bothwell et al. write that their result signals a regime where clock operation needs corrections for gravity within a single atomic sample.",
        "This is why the Ludlow review mentions the possibility of redefining the second with an optical transition: optical clocks already outperform the caesium standard that defines the unit.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Projection-noise limit for Sr vs Cs",
      setup: "QuantumAtlas calculation with σ_y = 1/(2π f₀ √(N T_m τ)). Take N = 10⁵ atoms, T_m = 1 s, τ = 1 s, for f₀ = 429 THz (Sr) and f₀ = 9.2 GHz (Cs).",
      steps: [
        "Sr: 2π × 4.29 × 10¹⁴ × √(10⁵) = 2.70 × 10¹⁵ × 316 → σ_y ≈ 1.17 × 10⁻¹⁸.",
        "Cs with the same N and T_m: σ_y ≈ 5.5 × 10⁻¹⁴.",
        "Ratio: 429 THz / 9.2 GHz ≈ 46,600.",
        "Check by simulation: 2,000 Ramsey cycles with N = 1,000 Sr atoms, T_m = 0.5 s and binomial projection noise give a per-cycle scatter of 2.38 × 10⁻¹⁷, against the formula's 2.35 × 10⁻¹⁷.",
      ],
      result: "Moving from microwave to optical frequencies improves the projection-noise limit by the frequency ratio. QuantumAtlas calculation and simulation.",
    },
    {
      title: "How long to average down to 9.4 × 10⁻¹⁹?",
      setup: "Brewer et al.: stability 1.2 × 10⁻¹⁵/√τ and systematic uncertainty 9.4 × 10⁻¹⁹. Find τ when the statistical uncertainty equals the systematic one.",
      steps: [
        "1.2 × 10⁻¹⁵ / √τ = 9.4 × 10⁻¹⁹.",
        "√τ = 1,277, so τ ≈ 1.63 × 10⁶ s.",
        "That is about 18.9 days of continuous operation.",
        "Cross-check with Bothwell et al.: 4.4 × 10⁻¹⁸/√τ over 92 hours (331,200 s) gives 7.6 × 10⁻²¹, exactly the uncertainty they report.",
      ],
      result: "Single-ion clocks need weeks of averaging to reach their own accuracy; stability matters as much as accuracy. QuantumAtlas calculation.",
    },
    {
      title: "The redshift across a 1 mm atom cloud",
      setup: "QuantumAtlas calculation. Gradient 1.09 × 10⁻¹⁹ per mm; Sr clock frequency 429 THz.",
      steps: [
        "Frequency difference across 1 mm: 4.29 × 10¹⁴ × 1.09 × 10⁻¹⁹ ≈ 4.7 × 10⁻⁵ Hz.",
        "For a 30 cm lift (Chou et al. 2010): 3.3 × 10⁻¹⁷ fractional.",
        "For 450 m (Tokyo Skytree): 4.9 × 10⁻¹⁴ fractional.",
        "Bothwell et al. measured −9.8(2.3) × 10⁻²⁰/mm, within about half a standard error of −1.09 × 10⁻¹⁹/mm.",
      ],
      result: "A tens-of-microhertz shift across one millimetre is now measurable. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "If you double the number of atoms, by what factor does the projection-noise-limited instability change?",
      a: "It scales as 1/√N, so by 1/√2 ≈ 0.71.",
    },
    {
      q: "What fractional redshift does a 10 m height difference give?",
      a: "About 1.09 × 10⁻¹⁵. QuantumAtlas calculation.",
    },
    {
      q: "Why does the Al⁺ clock need a Mg⁺ ion?",
      a: "In Brewer et al.'s design the co-trapped ²⁵Mg⁺ ion provides sympathetic cooling and quantum-logic state readout for the Al⁺ clock ion.",
    },
    {
      q: "What is the variance of a single projective measurement with p = 0.5?",
      a: "p(1 − p) = 0.25, the maximum.",
    },
    {
      q: "A clock reaches 3 × 10⁻¹⁷ in 1 s. How long until it reaches 3 × 10⁻¹⁹, if white frequency noise dominates?",
      a: "100 times smaller needs 10,000 times longer: 10⁴ s, about 2.8 hours.",
    },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Dictionary: Ramsey interferometry", href: "/dictionary/ramsey-interferometry" },
  ],
  sources: [
    {
      label: "Ludlow, Boyd, Ye, Peik and Schmidt, Optical atomic clocks, arXiv:1407.3493",
      note: "arXiv abstract page and PDF opened 9 December 2026. Instability formula, projection noise, electron shelving, caesium 9.2 GHz and the SI second, Sr 429 THz, Yb 518 THz, Al⁺ frequency, 10⁻¹⁶ per metre redshift.",
      href: "https://arxiv.org/abs/1407.3493",
    },
    {
      label: "Brewer et al., An ²⁷Al⁺ quantum-logic clock with systematic uncertainty below 10⁻¹⁸, arXiv:1902.07694",
      note: "arXiv abstract page and PDF opened 9 December 2026. 9.4 × 10⁻¹⁹, 1.2 × 10⁻¹⁵/√τ, Mg⁺ logic ion, reduced micromotion and time-dilation shift.",
      href: "https://arxiv.org/abs/1902.07694",
    },
    {
      label: "Bothwell et al., Resolving the gravitational redshift within a millimeter atomic sample, arXiv:2109.12238",
      note: "arXiv abstract page and PDF opened 9 December 2026. 100,000 Sr atoms, 4.4 × 10⁻¹⁸/√τ, 7.6 × 10⁻²¹, redshift gradients, history of redshift tests.",
      href: "https://arxiv.org/abs/2109.12238",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Projection-noise limits, Ramsey simulation, averaging times and redshift values (with standard g and exact c), computed with NumPy on 9 December 2026.",
    },
  ],
};
