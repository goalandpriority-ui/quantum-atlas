import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const hyperfineQubit: DictionaryTerm = {
  slug: "hyperfine-qubit",
  term: "Hyperfine Qubit",
  shortDefinition: "A qubit stored in two hyperfine levels of an atom's or ion's electronic ground state, which differ in how the electron's spin is aligned with the nuclear spin. The two levels are separated by microwave frequencies (a few gigahertz) and, chosen well, are nearly insensitive to magnetic-field noise, giving coherence times from seconds to more than an hour.",
  category: "Hardware & Errors",
  definition: "In many atoms and ions, the nucleus has a spin, and its magnetic interaction with the outer electron splits the ground state into hyperfine levels labelled by the total angular momentum F. These levels are part of the ground state, so neither decays by spontaneous emission on any practical timescale. A hyperfine qubit uses two of them as |0⟩ and |1⟩. The splitting is in the microwave range, so the qubit can be driven by microwaves or by a pair of lasers whose frequency difference matches the splitting (a Raman transition). The main source of dephasing is the magnetic field, because most levels shift with the field. The trick is to pick a pair of levels whose difference does not change to first order with the field, often the mF = 0 levels, called clock states because atomic clocks use them. Then only a small, quadratic dependence remains. Hyperfine qubits are used in trapped-ion machines (¹⁷¹Yb⁺, ⁴³Ca⁺, ⁹Be⁺) and in neutral-atom arrays (⁸⁷Rb, Cs). Their coherence times are among the longest of any qubit, but gates must be performed by lasers or microwaves, and readout requires optical cycling transitions.",
  technicalDefinition: "For ¹⁷¹Yb⁺, Olmschenk et al. (2007) define |0⟩ = ²S₁/₂ |F = 0, m_F = 0⟩ and |1⟩ = ²S₁/₂ |F = 1, m_F = 0⟩, separated by 12,642,812,118.5 Hz + δ with δ = 310.8 B² Hz (B in gauss): a second-order Zeeman shift with no linear term. The field sensitivity is dδ/dB = 621.6 B Hz/G, which vanishes at zero field and stays small at the few-gauss fields used to define a quantisation axis. An alternative is to operate at a field-independent point of a transition between levels with different m_F: Harty et al. (2014) use the ⁴³Ca⁺ transition S₁/₂ (4,0) ↔ (3,+1), which is first-order field-independent at B₀ = 146.094 G with curvature d²f/dB² = 2.4 mHz/mG². Readout uses state-dependent fluorescence: the bright state scatters many photons on a cycling transition, the dark state almost none.",
  analogy: "Two settings of a compass needle relative to a tiny bar magnet bolted inside it. Normally any passing magnet would nudge both settings differently and scramble which one you set. A clock-state pair is like two settings that move together when a magnet passes, so the difference between them, which is what you stored, hardly changes.",
  useCases: [
    "Long-lived memory qubits in trapped-ion processors",
    "Qubits in neutral-atom tweezer arrays (Rb, Cs)",
    "Atomic frequency standards, where the same transitions define time",
    "Quantum network nodes that must hold a state while photons travel",
    "Benchmarking control electronics, since the qubit itself contributes little noise",
  ],
  relatedTerms: [
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "neutral-atom-qubit", term: "Neutral-Atom Qubit" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "ion-shuttling", term: "Ion Shuttling" },
    { slug: "laser-cooling", term: "Laser Cooling" },
  ],
  misconceptions: [
    "A hyperfine qubit is not immune to magnetic fields. Clock states remove only the first-order sensitivity; at 5 G the ¹⁷¹Yb⁺ qubit still shifts by about 3 Hz per milligauss.",
    "Long coherence does not come for free. Wang et al. (2021) needed magnetic shielding, a stable local oscillator, suppressed microwave and laser leakage, and dynamical decoupling to pass one hour.",
    "The hyperfine splitting is not the qubit's operating speed. Gates are usually tens of microseconds or less, far slower than the gigahertz splitting suggests, because they are limited by laser power, motion and crosstalk.",
    "Readout does not use the microwave transition. It uses an optical cycling transition from one of the qubit levels; the other level is dark because it is detuned by the hyperfine splitting.",
  ],
  comparison: [
    "Optical qubits store information in a ground state and a long-lived metastable state separated by an optical frequency; gates need narrow lasers, and the metastable state eventually decays.",
    "Zeeman qubits use two sublevels split by a magnetic field; they are simpler to drive but first-order sensitive to field noise.",
    "Superconducting qubits have coherence times of microseconds to milliseconds, much shorter, but gates are nanoseconds long.",
    "Nuclear-spin qubits in solids can also reach very long coherence, but readout and control use different physics.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "¹⁷¹Yb⁺ splitting", value: "12,642,812,118.5 Hz + 310.8 B² Hz, B in gauss (Olmschenk et al., 2007)" },
    { label: "Coherence, 2007", value: "2.5 s for ¹⁷¹Yb⁺ (Olmschenk et al.)" },
    { label: "⁴³Ca⁺ clock qubit", value: "Field-independent at 146.094 G; T₂* = 50 s; single-qubit gate fidelity 99.9999%; SPAM 99.93% (Harty et al., 2014)" },
    { label: "Over one hour", value: "¹⁷¹Yb⁺ memory with fitted T₂ = 4,235 ± 576 s, entanglement preserved after 6,000 s (Wang et al., 2021)" },
    { label: "Neutral atoms", value: "12.6 s hyperfine coherence in a 6,100-atom tweezer array (Manetsch et al.)" },
    { label: "Detection limit", value: "Theoretical ¹⁷¹Yb⁺ detection fidelity 99.51% at ideal collection, 98.55% at collection efficiency 0.001 (Olmschenk et al.)" },
  ],
  article: [
    {
      h: "Why hyperfine levels make good qubits",
      p: [
        "Both qubit levels lie in the electronic ground state, so there is no spontaneous emission between them on any timescale that matters: the qubit's T₁ is effectively set by technical effects such as stray light or collisions. What remains is dephasing from anything that shifts the qubit frequency. The dominant term is the Zeeman effect. For two arbitrary sublevels the shift is linear in the field, on the scale of the Bohr magneton, μ_B/h ≈ 1.4 kHz per milligauss (CODATA 2022). For the m_F = 0 clock pair, the linear terms cancel and only the quadratic second-order Zeeman shift remains.",
        "Olmschenk et al. (2007) give the ¹⁷¹Yb⁺ qubit frequency as 12,642,812,118.5 Hz plus 310.8 B² Hz with B in gauss. At a working field of 5 G, the shift is 7.77 kHz, and its slope is 3.1 Hz per milligauss: about 450 times smaller than the linear Zeeman scale. The same paper reports a coherence time of 2.5 s and state preparation and detection based on optical pumping and fluorescence at 369.53 nm.",
      ],
      formula: ["¹⁷¹Yb⁺: f = 12,642,812,118.5 Hz + 310.8 B² Hz   (B in G)", "df/dB = 621.6 B Hz/G"],
    },
    {
      h: "Field-independent points",
      p: [
        "Another route is to choose a transition whose frequency has a turning point as a function of field and operate exactly there. Harty et al. (2014) use ⁴³Ca⁺ at B₀ = 146.094 G, where the S₁/₂ (4,0) ↔ (3,+1) transition at 3.2 GHz is first-order field-independent, with curvature 2.4 mHz/mG². They report T₂* = 50 s, an average single-qubit gate fidelity of 99.9999% and combined state preparation and readout fidelity of 99.93%, in a room-temperature microfabricated surface trap without magnetic shielding or dynamical decoupling. They list residual field drift, local-oscillator instability and RF trap-voltage fluctuations as possible limits.",
      ],
    },
    {
      h: "Coherence times across experiments",
      p: [
        "The table collects coherence figures from the sources opened for this page. They were measured with different methods (Ramsey, echo, decoupling, process tomography), so they are not a ranking; each row shows what one experiment achieved under its own conditions.",
      ],
      table: {
        head: ["Experiment", "Species and setting", "Reported coherence"],
        rows: [
          ["Olmschenk et al. (2007)", "¹⁷¹Yb⁺, single ion", "2.5 s"],
          ["Pino et al. (2021)", "¹⁷¹Yb⁺ in a QCCD trap, spin echo", "2.0 s Gaussian 1/e"],
          ["Manetsch et al.", "Hyperfine qubits in a 6,100-atom tweezer array", "12.6 s"],
          ["Harty et al. (2014)", "⁴³Ca⁺ at 146 G, no shielding or decoupling", "T₂* = 50 s"],
          ["Wang et al. (2021)", "¹⁷¹Yb⁺ with ¹³⁸Ba⁺ cooling, shielding and decoupling", "T₂ = 4,235 ± 576 s (process tomography)"],
        ],
        caption: "Values as stated in each source. Different definitions and sequences mean the numbers should not be compared as a score.",
      },
    },
    {
      h: "Reaching an hour",
      p: [
        "Wang et al. (2021) improved a ¹⁷¹Yb⁺ memory from about 10 minutes, the previous level with dynamical decoupling, to over an hour. They identified three dominant error sources: magnetic-field fluctuations, phase noise of the microwave local oscillator, and leakage of microwave and laser light. A two-layer µ-metal shield attenuated 50 Hz noise by more than 40 dB, leaving 50 Hz and 150 Hz components below 16 µG and 32 µG. A co-trapped ¹³⁸Ba⁺ ion was laser-cooled continuously so the qubit ion stayed cold without being illuminated. Using KDD-type decoupling pulses and quantum process tomography, they fitted T₁ = 11,902 ± 2,209 s and T₂ = 4,235 ± 576 s, and showed that entanglement could still remain after 6,000 s.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Field sensitivity of the ¹⁷¹Yb⁺ clock qubit",
      setup: "Using δ = 310.8 B² Hz, find the qubit's frequency shift and its slope at B = 1, 5 and 10 G, and the shift caused by a 16 µG fluctuation at 5 G.",
      steps: [
        "Shift: 310.8, 7,770 and 31,080 Hz at 1, 5 and 10 G.",
        "Slope 621.6 B Hz/G: 0.62, 3.11 and 6.22 Hz per mG.",
        "At 5 G, 16 µG = 0.016 mG gives 3.11 × 0.016 = 0.050 Hz.",
      ],
      result: "A 50 Hz ripple of the size Wang et al. measured inside their shield moves the qubit by about 0.05 Hz at 5 G. Lower bias fields make the clock qubit even quieter. QuantumAtlas arithmetic.",
    },
    {
      title: "How much does a clock state help?",
      setup: "Compare a 1 mG field change for the ¹⁷¹Yb⁺ clock qubit at 5 G with a level shifting at the Bohr-magneton scale, μ_B/h ≈ 1.40 MHz/G.",
      steps: [
        "Linear scale: 1.40 MHz/G × 0.001 G = 1.40 kHz.",
        "Clock qubit at 5 G: 3.11 Hz.",
        "Ratio: 1,400/3.11 ≈ 450.",
      ],
      result: "About 450 times less sensitive at 5 G, and more at lower fields. QuantumAtlas arithmetic with CODATA constants.",
    },
    {
      title: "Sitting near a field-independent point",
      setup: "For ⁴³Ca⁺ near B₀, the shift is ½ (d²f/dB²) ΔB² with d²f/dB² = 2.4 mHz/mG². Find the shift for offsets of 1, 10 and 100 mG.",
      steps: [
        "1 mG: 0.5 × 2.4 × 1 = 1.2 mHz.",
        "10 mG: 0.5 × 2.4 × 100 = 120 mHz = 0.12 Hz.",
        "100 mG: 0.5 × 2.4 × 10,000 = 12 Hz.",
      ],
      result: "Staying within about 10 mG of the turning point keeps the shift below 0.12 Hz, which is consistent with Harty et al. operating without magnetic shielding. QuantumAtlas arithmetic.",
    },
    {
      title: "Phase error from an uncorrected 3 Hz offset",
      setup: "If the ¹⁷¹Yb⁺ qubit at 5 G sees a 1 mG step in field that is not tracked, it runs 3.11 Hz off. How much phase accumulates in 10 ms, 100 ms and 1 s?",
      steps: [
        "Phase = 2π × 3.11 Hz × t.",
        "10 ms: 0.195 rad. 100 ms: 1.95 rad. 1 s: 19.5 rad.",
      ],
      result: "Even with clock states, holding a qubit for seconds needs field control at the milligauss level or better, or echo and decoupling sequences that cancel slow drifts. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "Why do hyperfine qubits have essentially no T₁ from spontaneous emission?", a: "Both levels belong to the electronic ground state, so there is no optical decay path between them; any T₁ comes from technical effects such as stray light or collisions." },
    { q: "What makes the ¹⁷¹Yb⁺ m_F = 0 pair a clock-state qubit?", a: "Its frequency depends on the field only quadratically (310.8 B² Hz), with no linear term." },
    { q: "At what field is the ¹⁷¹Yb⁺ clock qubit least sensitive to field noise?", a: "At B = 0, where the slope 621.6 B Hz/G vanishes; in practice a small field is kept to define a quantisation axis." },
    { q: "Name the three dominant error sources Wang et al. suppressed to pass one hour.", a: "Magnetic-field fluctuations, local-oscillator phase noise, and microwave (and laser) leakage." },
    { q: "Why does ¹⁷¹Yb⁺ detection fidelity fall from 99.51% to about 98.55% in Olmschenk et al.'s table?", a: "The paper attributes the detection limit to off-resonant coupling to the ²P₁/₂ F = 1 manifold; with a realistic collection efficiency of 0.001, fewer photons are detected, so separating bright from dark counts is harder and the fidelity drops." },
  ],
  tryIt: [
    { label: "Trapped-Ion Lab", href: "/trapped-ion-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Dictionary: dynamical decoupling", href: "/dictionary/dynamical-decoupling" },
  ],
  sources: [
    { label: "S. Olmschenk et al., “Manipulation and detection of a trapped Yb⁺ hyperfine qubit”, Phys. Rev. A 76, 052314 (2007)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the qubit definition, splitting, 310.8 B² Hz shift, 2.5 s coherence and detection-fidelity limits.", href: "https://arxiv.org/abs/0708.0657" },
    { label: "T. P. Harty et al., “High-fidelity preparation, gates, memory and readout of a trapped-ion quantum bit”, Phys. Rev. Lett. 113, 220501 (2014)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 146.094 G field-independent point, curvature, T₂* and fidelities.", href: "https://arxiv.org/abs/1403.1524" },
    { label: "P. Wang et al., “Single ion-qubit exceeding one hour coherence time”, Nat. Commun. 12, 233 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2008.00251" },
    { label: "H. J. Manetsch et al., “A tweezer array with 6100 highly coherent atomic qubits”, Nature 647, 60 (2025)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2403.12021" },
    { label: "J. M. Pino et al., Nature 592, 209 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Spin-echo coherence of 2.0 s in the QCCD trap.", href: "https://arxiv.org/abs/2003.01293" },
    { label: "CODATA 2022 (Mohr, Newell, Taylor, Tiesinga)", note: "arXiv abstract page and PDF opened 9 December 2026. Bohr magneton and h.", href: "https://arxiv.org/abs/2409.03787" },
    { label: "QuantumAtlas calculation", note: "Field sensitivities, phase errors and ratios computed with NumPy on 9 December 2026." },
  ],
};
