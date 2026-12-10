import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumMagnetometer: DictionaryTerm = {
  slug: "quantum-magnetometer",
  term: "Quantum Magnetometer",
  shortDefinition: "A magnetic-field sensor that reads the field from a quantum system: the Larmor precession of atomic or electron spins, or the superconducting phase in a SQUID. Optically pumped atomic vapour magnetometers reach sensitivities around 100 aT/√Hz; nitrogen-vacancy centres in diamond trade sensitivity for nanometre-scale resolution at room temperature.",
  category: "Applications",
  definition: "A spin in a magnetic field precesses like a tilted spinning top, at a rate proportional to the field. For an electron spin that rate is about 28 GHz per tesla, so a field of one nanotesla shifts the precession frequency by about 28 Hz. Quantum magnetometers measure that precession. In an optically pumped atomic magnetometer, a laser aligns the spins of alkali atoms in a glass cell, the field makes them precess, and a second laser beam reads the precession angle through polarisation rotation. In a nitrogen-vacancy (NV) magnetometer, a single defect in diamond, or an ensemble of them, is prepared by green light, manipulated with microwaves in a Ramsey or spin-echo sequence, and read out by its fluorescence. SQUIDs work differently: a magnetic flux through a superconducting loop shifts the phase of the superconducting wavefunction, and Josephson junctions turn that phase into a voltage. What all of these share is a quantum phase that accumulates in proportion to the field. Sensitivity improves with more spins and longer coherence; the floor is quantum projection noise, plus photon shot noise in the readout.",
  technicalDefinition: "Budker and Romalis (arXiv:physics/0611246) give the projection-noise-limited sensitivity of N atoms with coherence time τ measured for total time T as δB ≈ (ħ / gμ_B) · 1/√(N τ T), up to factors of order one; it rests on each single-atom measurement of duration τ giving a precession-angle uncertainty of order 1 rad. For a single NV centre in a Ramsey sequence, Taylor et al. (arXiv:0805.1367) write the optimum DC sensitivity η_DC ≈ ħ / (gμ_B C √T₂*), where C ≤ 1 accounts for readout imperfections, and the AC sensitivity with a Hahn echo η_AC ≈ πħ / (2gμ_B C √T₂), improved by about √(T₂/T₂*). Sensitivity is quoted in T/√Hz: the smallest field detectable with signal-to-noise ratio 1 in one second of averaging.",
  analogy: "Measuring wind speed by watching how fast a weather vane spins. A single vane jitters, so you watch a whole field of them and average. The longer each vane keeps spinning smoothly before a gust knocks it off course (coherence time), and the more vanes you watch, the smaller the breeze you can detect.",
  useCases: [
    "Magnetoencephalography: measuring the roughly 100 fT fields from brain currents (SQUIDs are used clinically; Degen et al.)",
    "Geophysical and space magnetometry, including searches for magnetic anomalies",
    "Nanoscale magnetic imaging of materials, spins and currents with NV centres",
    "Tests of fundamental symmetries and searches for new physics with atomic magnetometers",
  ],
  relatedTerms: [
    { slug: "nitrogen-vacancy-center", term: "Nitrogen-Vacancy Center" },
    { slug: "squid", term: "SQUID" },
    { slug: "ramsey-interferometry", term: "Ramsey Interferometry" },
    { slug: "quantum-sensing", term: "Quantum Sensing" },
    { slug: "atomic-clock", term: "Atomic Clock" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "coherence-time", term: "Coherence Time" },
  ],
  misconceptions: [
    "Most quantum magnetometers do not use entanglement. Degen et al. distinguish sensors that use quantised levels or quantum coherence (their definitions I and II) from those that use entanglement to beat classical limits (definition III); today's working magnetometers are mostly I and II.",
    "Higher atom density does not always cause more decoherence. In the SERF regime, Budker and Romalis explain, spin-exchange collisions happen faster than Larmor precession and their relaxation effect is suppressed, allowing densities about 10¹⁴ cm⁻³, four orders of magnitude higher than traditional magnetometers.",
    "The best sensitivity is not available at every field. SERF operation needs fields below about 10 nT (Budker and Romalis), so Earth-field measurements use other modes.",
    "NV magnetometers are not the most sensitive. Degen et al. report the most advanced NV ensemble devices at about 1 pT/√Hz, while atomic vapour cells reach the 100 aT/√Hz range. NV's strength is resolution: a single centre can sit nanometres from a sample.",
  ],
  comparison: [
    "Atomic vapour vs SQUID: Budker and Romalis note atomic magnetometers need no cryogenics, can be miniaturised and measure field directly, whereas SQUIDs measure flux through a pick-up loop. Degen et al. give 10 aT/√Hz for SQUIDs and around 100 aT/√Hz for atomic vapours.",
    "NV single centre vs ensemble: a single centre gives nanoscale resolution; ensembles give more signal, but Degen et al. note coherence times fall 100–1000 times in high-density samples because of nitrogen impurity spins.",
    "DC vs AC sensing: a Ramsey sequence measures static fields but is limited by T₂*; a spin echo extends the time to T₂ but only for fields oscillating near 1/T₂ (Taylor et al.).",
    "Proton precession vs atomic magnetometers: Degen et al. say nuclear-spin devices (about 10 pT/√Hz) are less sensitive but widely used in geology, archaeology and space missions for their simplicity and robustness.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Electron-spin Larmor rate", value: "≈ 28.0 GHz/T, so 1 nT ↔ 28 Hz (QuantumAtlas calculation from g = 2, μ_B, h)" },
    { label: "Atomic vapour (SERF)", value: "≈ 100 aT/√Hz demonstrated, theory limit < 10 aT/√Hz (Degen et al.)" },
    { label: "SQUID", value: "Down to 10 aT/√Hz (Degen et al.)" },
    { label: "Single NV, AC (2008 estimate)", value: "≈ 18 nT/√Hz with current collection, 3 nT/√Hz with C = 0.3 (Taylor et al.)" },
    { label: "NV ensemble devices", value: "≈ 1 pT/√Hz, several orders above theory limit (Degen et al. 2017)" },
  ],
  article: [
    {
      h: "From precession to sensitivity",
      p: [
        "An atom with magnetic moment gμ_B in a field B has two levels split by gμ_B B. Prepared in a superposition, the atom picks up a relative phase φ = gμ_B B τ / ħ in time τ. A measurement turns that phase into a population. For one atom, a single measurement gives the phase only to about one radian, because the outcome is a single yes or no.",
        "Averaging fixes that. N independent atoms improve the estimate by √N, and repeating the measurement T/τ times improves it by √(T/τ). Putting this together gives the Budker–Romalis formula δB ≈ (ħ/gμ_B)/√(NτT). Their conclusion: the magnetic moment, the number of atoms and the coherence time are the three levers, and the last two should be maximised.",
        "Probe light adds its own noise: photon shot noise in the polarisation readout, and AC Stark shifts that act like a fictitious magnetic field. Budker and Romalis note that when a magnetometer is optimised for statistical sensitivity, the spin and photon noise contributions usually come out comparable.",
      ],
      formula: [
        "φ = g μ_B B τ / ħ",
        "δB ≈ (ħ / g μ_B) · 1 / √(N τ T)   (atomic ensemble)",
        "η_AC ≈ π ħ / (2 g μ_B C √T₂)   (single NV, spin echo)",
      ],
    },
    {
      h: "Three families of devices",
      p: [
        "Optically pumped atomic magnetometers use alkali vapour in a cell at or above room temperature. Coatings such as paraffin reduce spin relaxation on the walls, and Degen et al. note coherence times can reach the second-to-minute range. In the spin-exchange-relaxation-free (SERF) regime, high density and near-zero field suppress the dominant relaxation; Budker and Romalis give a fundamental limit for a potassium magnetometer of about 10⁻¹⁷ V^(−1/2) T/√Hz, with V the active volume in cm³.",
        "NV centres in diamond have a spin-triplet ground state with a zero-field splitting of 2π × 2.87 GHz (Taylor et al.). The spin is polarised and read out optically at room temperature and controlled with microwaves. Taylor et al. take natural-abundance diamond, where ¹³C nuclei cause dephasing, with T₂* ≈ 1 µs and T₂ ≈ 300 µs. They estimate about 18 nT/√Hz for AC fields with a single centre and then-current collection efficiency, and 3 nT/√Hz with improved collection (C = 0.3).",
        "SQUIDs, in Degen et al.'s description, are interferometers of superconducting conductors read out with Josephson junctions; the field imprints an Aharonov–Bohm phase on the superconducting wavefunction. They are the most commercially advanced quantum sensors, used for example in clinical magnetoencephalography, and they need cryogenic cooling.",
      ],
      table: {
        head: ["Sensor", "Reported sensitivity", "Notes", "Source"],
        rows: [
          ["SQUID", "down to 10 aT/√Hz", "Needs cryogenics; flux through a loop", "Degen et al."],
          ["Atomic vapour (SERF)", "≈ 100 aT/√Hz", "Theory limit < 10 aT/√Hz; fields < ~10 nT", "Degen et al.; Budker & Romalis"],
          ["Nuclear-spin (proton) magnetometer", "≈ 10 pT/√Hz", "Simple, robust; geology, space", "Degen et al."],
          ["NV ensemble", "≈ 1 pT/√Hz", "Room temperature; limited by nitrogen spins", "Degen et al."],
          ["Single NV (AC, estimate)", "≈ 18 nT/√Hz", "Nanoscale resolution", "Taylor et al. (2008)"],
        ],
        caption: "Values as reported in arXiv:1611.02427, arXiv:physics/0611246 and arXiv:0805.1367. Sensitivity alone does not rank sensors; size, field range, bandwidth and temperature matter.",
      },
    },
    {
      h: "Why spin echo helps NV sensors",
      p: [
        "In diamond, the main dephasing comes from nearby nuclear spins whose fields change slowly. A Ramsey sequence sees their random static fields and loses coherence after T₂*. Taylor et al. add a π pulse in the middle of the free evolution, a Hahn echo, which reverses the phase from any field that stays constant over the sequence. The coherence then lasts close to T₂, which is hundreds of times longer.",
        "The cost is that a static field to be measured is also cancelled. Only a signal that flips sign in step with the pulses survives, so echo-based sensing works for AC fields oscillating near 1/T₂. Taylor et al. find the best response for a signal of known phase at τ = 2π/ν. This is the same filtering idea used in dynamical decoupling of qubits.",
        "The improvement factor is about √(T₂/T₂*). With T₂ ≈ 300 µs and T₂* ≈ 1 µs that is √300 ≈ 17, by our calculation.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How big is the frequency shift from 1 nT?",
      setup: "QuantumAtlas calculation for an electron spin with g = 2, using the CODATA values μ_B = 9.274 × 10⁻²⁴ J/T and h = 6.626 × 10⁻³⁴ J s.",
      steps: [
        "Frequency per tesla: gμ_B/h = 2 × 9.274 × 10⁻²⁴ / 6.626 × 10⁻³⁴ = 2.80 × 10¹⁰ Hz/T.",
        "For 1 nT: 28.0 Hz.",
        "For the ~100 fT brain fields Degen et al. mention: 2.8 × 10⁻³ Hz, a 2.8 mHz shift.",
        "Over τ = 1 ms, 1 nT gives a phase φ = 2π × 28 × 0.001 ≈ 0.18 rad.",
      ],
      result: "A nanotesla shifts an electron spin by tens of hertz; brain fields shift it by millihertz. QuantumAtlas calculation.",
    },
    {
      title: "Checking the projection-noise formula by simulation",
      setup: "QuantumAtlas simulation. N = 10,000 spins, τ = 1 ms, true field 50 pT. Each run measures at mid-fringe with binomial projection noise and inverts the fringe to estimate B. Repeat 4,000 times.",
      steps: [
        "Phase per run: φ = 2μ_B B τ / ħ = 8.8 × 10⁻³ rad.",
        "Formula per run: δB = ħ/(gμ_B τ √N) = 5.69 × 10⁻¹¹ T.",
        "Simulation: mean estimate 4.95 × 10⁻¹¹ T (true 5.0 × 10⁻¹¹), scatter 5.80 × 10⁻¹¹ T per run.",
        "Per √Hz: 5.80 × 10⁻¹¹ × √0.001 = 1.83 pT/√Hz, against the formula's 1.80 pT/√Hz.",
      ],
      result: "The Budker–Romalis scaling reproduces the simulated projection noise within a few per cent. QuantumAtlas simulation.",
    },
    {
      title: "How long to see a field?",
      setup: "QuantumAtlas calculation. With sensitivity η (T/√Hz), the time to detect field B at signal-to-noise 1 is T = (η/B)².",
      steps: [
        "Single NV, η = 18 nT/√Hz (Taylor et al.), B = 1 nT: T = 18² = 324 s.",
        "Same NV with C = 0.3, η = 3 nT/√Hz: T = 9 s. The six-fold sensitivity gain is exactly the ratio 0.3/0.05 of the readout parameter.",
        "NV ensemble at 1 pT/√Hz, B = 100 fT: T = 100 s.",
        "Atomic vapour at 100 aT/√Hz, B = 100 fT: T = 10⁻⁶ s, in principle; bandwidth and other noise set the real limit.",
      ],
      result: "Sensitivity figures translate directly into averaging time, which grows as the square. QuantumAtlas calculation from the reported sensitivities.",
    },
  ],
  practice: [
    {
      q: "If you quadruple the number of atoms, how does δB change?",
      a: "It falls by √4 = 2.",
    },
    {
      q: "Taking an illustrative field of 50 µT, what frequency shift does it produce for an electron spin?",
      a: "28 GHz/T × 5 × 10⁻⁵ T ≈ 1.4 MHz. QuantumAtlas calculation.",
    },
    {
      q: "Why can't a SERF magnetometer operate directly in Earth's field?",
      a: "Budker and Romalis state the SERF regime is reached only for fields below about 10 nT, where spin-exchange collisions outpace Larmor precession.",
    },
    {
      q: "A Ramsey NV sensor has T₂* = 2 µs and the echo version T₂ = 800 µs. By roughly how much does the echo improve AC sensitivity?",
      a: "√(800/2) = 20.",
    },
    {
      q: "Which of Degen et al.'s three definitions of quantum sensing requires entanglement?",
      a: "Definition III: using entanglement to improve sensitivity or precision beyond what is possible classically.",
    },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Dictionary: nitrogen-vacancy center", href: "/dictionary/nitrogen-vacancy-center" },
    { label: "Dictionary: Ramsey interferometry", href: "/dictionary/ramsey-interferometry" },
  ],
  sources: [
    {
      label: "Budker and Romalis, Optical magnetometry, arXiv:physics/0611246",
      note: "arXiv abstract page and PDF opened 9 December 2026. Sensitivity formula, SERF regime, 10¹⁴ cm⁻³ density, < 10 nT range, K limit, comparison with SQUIDs.",
      href: "https://arxiv.org/abs/physics/0611246",
    },
    {
      label: "Taylor et al., High-sensitivity diamond magnetometer with nanoscale resolution, arXiv:0805.1367",
      note: "arXiv abstract page and PDF opened 9 December 2026. DC and AC sensitivity formulas, 2.87 GHz splitting, T₂* ≈ 1 µs, T₂ ≈ 300 µs, 18 and 3 nT/√Hz estimates.",
      href: "https://arxiv.org/abs/0805.1367",
    },
    {
      label: "Degen, Reinhard and Cappellaro, Quantum sensing, arXiv:1611.02427",
      note: "arXiv abstract page and PDF opened 9 December 2026. Three definitions, vapour 100 aT/√Hz, SQUID 10 aT/√Hz, ~100 fT brain fields, NV ensemble ~1 pT/√Hz, nuclear-spin 10 pT/√Hz.",
      href: "https://arxiv.org/abs/1611.02427",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Larmor rates from CODATA constants, projection-noise simulation and averaging times, computed with NumPy on 9 December 2026.",
    },
  ],
};
