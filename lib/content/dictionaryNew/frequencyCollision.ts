import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const frequencyCollision: DictionaryTerm = {
  slug: "frequency-collision",
  term: "Frequency Collision",
  shortDefinition: "A situation on a multi-qubit chip where two transitions that should be well separated in frequency end up close enough to interact, for example two neighbouring qubits at nearly the same frequency, so that gates on one qubit disturb the other or leak population out of the qubit subspace.",
  category: "Hardware & Errors",
  definition: "Superconducting qubits are controlled by microwave tones, and a tone affects any transition close to its frequency. On a chip with many coupled qubits, the designer chooses a frequency for each qubit so that the transitions that must stay apart really do stay apart: the 0→1 lines of neighbours, the 1→2 line of one qubit and the 0→1 line of another, two-photon lines, and so on. A frequency collision is any of these coincidences happening within a window narrow enough to spoil a gate. The problem is sharpest for fixed-frequency transmons, whose frequency is fixed by the junction made during fabrication and cannot be tuned afterwards. Junction fabrication has a spread, so a chip designed to be collision-free can come out of the fab with several collisions. Remedies include frequency patterns with wide margins, lattices with fewer neighbours per qubit, tunable qubits or couplers, and post-fabrication trimming of junctions, for example by laser annealing.",
  technicalDefinition: "Hertzberg et al. (npj Quantum Inf. 7, 129, 2021) list seven collision types for bus-coupled fixed-frequency transmons with cross-resonance (CR) gates and anharmonicity α ≈ −330 MHz. For a control qubit Q_j and target Q_k: type 1, f_j,01 = f_k,01 within ±17 MHz; type 2, f_j,02 = 2f_k,01 within ±4 MHz; type 3, f_j,01 = f_k,12 within ±30 MHz; type 4, the forbidden regions f_k,01 < f_j,12 or f_j,01 < f_k,01, where the ZX coupling is too weak. Types 5–7 involve a third qubit Q_i that shares the control Q_j: f_i,01 = f_k,01 (±17 MHz), f_i,01 = f_k,12 or f_i,12 = f_k,01 (±25 MHz), and f_j,02 = f_k,01 + f_i,01 (±17 MHz). Bounds for types 1–3 are where the modelled gate error from the collision exceeds about 1%; bounds for 5–7 are set by analogy. Yield is then the probability that a chip, with frequencies scattered by the fabrication spread σ_f, avoids every window.",
  analogy: "Radio stations in one city. Each station gets a frequency with a gap to its neighbours. If a transmitter is built slightly off its assigned frequency, it can land on top of another station, and listeners hear both. Assigning frequencies with wide gaps, putting fewer stations near each other, or being able to retune transmitters after building them all reduce the chance of that happening.",
  useCases: [
    "Setting the frequency pattern of a fixed-frequency transmon processor",
    "Choosing a lattice (square, heavy-square, heavy-hexagon) by its tolerance to fabrication spread",
    "Setting a fabrication target for junction resistance precision",
    "Deciding which junctions to trim after measuring room-temperature resistance",
    "Planning idle and interaction frequencies of flux-tunable qubits so trajectories avoid neighbours",
  ],
  relatedTerms: [
    { slug: "anharmonicity", term: "Anharmonicity" },
    { slug: "cross-resonance-gate", term: "Cross-Resonance Gate" },
    { slug: "transmon", term: "Transmon" },
    { slug: "josephson-junction", term: "Josephson Junction" },
    { slug: "tunable-coupler", term: "Tunable Coupler" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "leakage-error", term: "Leakage Error" },
  ],
  misconceptions: [
    "Collisions are not only between identical 0→1 frequencies. Several of the seven types involve the 1→2 or the two-photon 0→2 transition, which sit at frequencies set by the anharmonicity.",
    "A design that looks collision-free on paper is not collision-free on the chip. The fabrication spread moves every qubit randomly, and yield has to be calculated statistically.",
    "Spreading the design frequencies further apart is not always better. Wider detuning can move a pair onto another collision line; in the QuantumAtlas Monte Carlo below, a 150 MHz design detuning is worse than 100 MHz because it sits near the type-2 line.",
    "Collision avoidance is not only a transmon issue, but it is most severe for fixed-frequency qubits, which cannot be moved after fabrication.",
  ],
  comparison: [
    "Crosstalk is the broad name for any unwanted influence of one control or qubit on another; a frequency collision is one specific cause, where transitions line up in frequency.",
    "Leakage is one consequence of some collision types (6 and 7 in Hertzberg et al. drive a qubit to |2⟩).",
    "A tunable coupler or flux-tunable qubit addresses collisions by moving frequencies or switching coupling off, at the cost of flux lines and flux noise.",
    "Laser annealing addresses them by narrowing the fabrication spread instead.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Seven collision types", value: "For CR-gate transmons with α ≈ −330 MHz (Hertzberg et al., Table I)" },
    { label: "Tightest window", value: "Type 2, f_j,02 = 2f_k,01, ±4 MHz" },
    { label: "As-fabricated spread", value: "σ_f = 132.3 MHz, 2.3% of the median frequency (Hertzberg et al.)" },
    { label: "After laser annealing", value: "σ_f = 14.0 MHz, 0.25% (Hertzberg et al.)" },
    { label: "Precision needed", value: "Fractional σ_f of 0.25–0.5% even for the most robust designs (Hertzberg et al.)" },
    { label: "d = 5 yield at σ_f = 10 MHz", value: "Square 0.8%, heavy-square 90%, heavy-hexagon 92% (Hertzberg et al.)" },
  ],
  article: [
    {
      h: "Which transitions can collide",
      p: [
        "Each transmon has a 0→1 transition at f₀₁, a 1→2 transition at f₁₂ = f₀₁ + α, and a two-photon 0→2 transition whose total energy is 2f₀₁ + α. With α negative, the 1→2 and 0→2 lines sit below their harmonic positions. In a cross-resonance gate the control qubit is driven at the target's frequency, so anything near the target frequency, or near frequencies the drive mixes in, can be excited.",
        "Hertzberg et al. group the dangerous coincidences into seven types. The table restates them in words; the symbols follow the paper, with j the control, k its target and i a second qubit coupled to j.",
      ],
      table: {
        head: ["Type", "Condition", "Window", "What goes wrong"],
        rows: [
          ["1", "f_j,01 = f_k,01", "±17 MHz", "Neighbours on resonance exchange excitations"],
          ["2", "f_j,02 = 2f_k,01", "±4 MHz", "Two-photon transition of the control matches two drive photons"],
          ["3", "f_j,01 = f_k,12", "±30 MHz", "One qubit's 0→1 matches the other's 1→2"],
          ["4", "f_k,01 < f_j,12 or f_j,01 < f_k,01", "forbidden region", "ZX coupling too weak for the CR gate"],
          ["5", "f_i,01 = f_k,01", "±17 MHz", "Drive on j also addresses the second neighbour"],
          ["6", "f_i,01 = f_k,12 or f_i,12 = f_k,01", "±25 MHz", "Next-nearest neighbour leaks to |2⟩ during a CR gate"],
          ["7", "f_j,02 = f_k,01 + f_i,01", "±17 MHz", "Control leaks to |2⟩ during a CR gate"],
        ],
        caption: "From Hertzberg et al., Table I, and their text. Windows for types 1–3 are where the modelled collision error exceeds about 1%; windows for 5–7 are based on those for 1 and 3.",
      },
    },
    {
      h: "Why fabrication spread is the core problem",
      p: [
        "A fixed-frequency transmon's f₀₁ is set mostly by its junction's critical current, which is set by the junction's normal-state resistance R_n. Hertzberg et al. note that R_n can be measured at room temperature to better than 0.1%, that the best demonstrated fabrication precision in R_n is 2%, and that a 2% spread in R_n corresponds to a fractional frequency spread of 1%. On their as-fabricated qubits they measured σ_f = 132.3 MHz, or 2.3% of the median frequency.",
        "The collision windows are tens of megahertz, so a spread above 100 MHz places most pairs in the wrong order or on a collision line. The authors' answer was a laser annealing tool that adjusts individual junctions: after trimming, the combined spread was 14.0 MHz, or 0.25%. That is a factor of about 9.5 narrower than before.",
      ],
    },
    {
      h: "Lattices and frequency patterns",
      p: [
        "The second lever is the layout. Hertzberg et al. compare three lattices. On a square lattice, five distinct frequencies are needed to avoid all forbidden regions, and type 4 fixes which qubit in each pair must be the control. On the heavy-hexagon lattice, three frequencies f₃ > f₂ > f₁ suffice, with all control qubits on degree-two vertices at f₃. The paper gives f₁ = 5.00, f₂ = 5.07, f₃ = 5.14 GHz as one working set.",
        "Fewer neighbours per qubit means fewer conditions per qubit and wider margins, so heavy lattices tolerate more spread. The paper's Monte Carlo results for a distance-5 device make this concrete.",
      ],
      table: {
        head: ["Lattice (d = 5)", "Collision-free yield at σ_f = 10 MHz", "σ_f needed for 10% yield"],
        rows: [
          ["Square, 5 frequencies", "0.8%", "< 8 MHz"],
          ["Heavy-square, 3 frequencies", "90%", "16 MHz"],
          ["Heavy-hexagon, 3 frequencies", "92%", "17 MHz"],
        ],
        caption: "Hertzberg et al., discussion of their Fig. 4. They also report that the square lattice needs 10–20% fewer qubits at each distance but far better frequency precision.",
      },
    },
    {
      h: "A QuantumAtlas Monte Carlo for one control–target pair",
      p: [
        "To see how margins and spread interact, QuantumAtlas simulated a single control–target pair. This is our own simulation, not a result from the paper. Both qubits get Gaussian frequency errors of standard deviation σ around a design in which the control sits a chosen detuning above the target. A sample counts as a collision if it violates type 1, 2, 3 or 4 with the windows of Table I and α = −330 MHz. Each point uses 200,000 samples with NumPy seed 2026.",
      ],
      table: {
        head: ["Design detuning (MHz)", "P(collision), σ = 14 MHz", "P(collision), σ = 50 MHz"],
        rows: [
          ["50", "0.048", "0.33"],
          ["80", "0.0008", "0.198"],
          ["100", "0.0004", "0.138"],
          ["120", "0.0059", "0.095"],
          ["150", "0.059", "0.070"],
          ["200", "0.017", "0.103"],
          ["250", "0.0056", "0.253"],
        ],
        caption: "QuantumAtlas simulation, 9 December 2026. With α = −330 MHz the type-2 line sits at a detuning of 165 MHz, which is why 150 MHz is a bad choice at small σ. At large σ the type-4 condition (control above target, target above the control's 1→2 line) dominates.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the paper's three-frequency set against every collision type",
      setup: "Take f_i = 5.00 GHz, f_k = 5.07 GHz (targets) and f_j = 5.14 GHz (control), α = −330 MHz. Check types 1–7.",
      steps: [
        "Type 1: f_j − f_k = 70 MHz, outside ±17 MHz.",
        "Type 2: f_j,02 = 2(5.14) − 0.33 = 9.95 GHz; 2f_k = 10.14 GHz; difference 190 MHz, outside ±4 MHz.",
        "Type 3: f_j,12 = 4.81 GHz is 260 MHz below f_k; f_k,12 = 4.74 GHz is 400 MHz below f_j. Both outside ±30 MHz.",
        "Type 4: f_k = 5.07 is above f_j,12 = 4.81 and below f_j = 5.14, so the pair is in the allowed region.",
        "Type 5: f_i − f_k = −70 MHz, outside ±17 MHz. Type 6: f_k,12 = 4.74 vs f_i = 5.00 (260 MHz), f_i,12 = 4.67 vs f_k = 5.07 (400 MHz).",
        "Type 7: f_j,02 = 9.95 GHz vs f_i + f_k = 10.07 GHz, 120 MHz apart, outside ±17 MHz.",
      ],
      result: "No collisions at the design point. The smallest margin is type 1 (70 − 17 = 53 MHz) and the type-4 condition that the control stays above the target (70 MHz).",
    },
    {
      title: "How often does the control end up below its target?",
      setup: "In the design above, the control is 70 MHz above the target. Each qubit's frequency has a Gaussian spread σ. What is the probability that the control lands below the target, violating type 4?",
      steps: [
        "The difference of two independent Gaussians has standard deviation σ√2.",
        "σ = 14.0 MHz: σ√2 = 19.8 MHz. 70/19.8 = 3.54 standard deviations. One-sided tail = 2.0 × 10⁻⁴.",
        "σ = 132.3 MHz: σ√2 = 187 MHz. 70/187 = 0.37 standard deviations. Tail = 0.354.",
      ],
      result: "Before trimming, about one pair in three would have the wrong order; after trimming, about one in five thousand. QuantumAtlas calculation.",
    },
    {
      title: "A simple window model for a whole chip",
      setup: "Hertzberg et al. propose a simplified yield model: every qubit must land within a window ±Δf of its set point, and yield is the single-qubit probability raised to the number of qubits N. Use Δf = 30 MHz (an illustrative value, not taken from the paper) and N = 65, the qubit count of their d = 5 heavy-hexagon lattice.",
      steps: [
        "Single-qubit probability = erf(Δf / (σ√2)).",
        "σ = 14.0 MHz: erf(1.515) = 0.968; 0.968⁶⁵ = 0.12.",
        "σ = 132.3 MHz: erf(0.160) = 0.179; 0.179⁶⁵ ≈ 3 × 10⁻⁴⁹.",
      ],
      result: "With this illustrative window, trimming moves a 65-qubit chip from essentially never collision-free to about one in eight. The paper fits Δf to its full Monte Carlo instead of choosing it by hand.",
    },
    {
      title: "From pair probability to chip yield",
      setup: "In the QuantumAtlas pair Monte Carlo, a 100 MHz design detuning gives P(collision) = 0.0004 at σ = 14 MHz and 0.478 at σ = 132 MHz. Treat 50 and 100 pairs as independent.",
      steps: [
        "σ = 14 MHz: (1 − 0.0004)⁵⁰ = 0.978; (1 − 0.0004)¹⁰⁰ = 0.957.",
        "σ = 132 MHz: (0.522)⁵⁰ = 8 × 10⁻¹⁵; (0.522)¹⁰⁰ = 6 × 10⁻²⁹.",
      ],
      result: "The pairs in a real lattice share qubits and are not independent, and this pair model ignores types 5–7, so these are rough figures. The trend agrees with the paper's statement that without trimming, yield of larger lattices is negligible.",
    },
  ],
  practice: [
    { q: "A control transmon has f₀₁ = 5.20 GHz and α = −330 MHz. At what target frequency does the type-2 collision occur?", a: "f_j,02 = 2(5.20) − 0.33 = 10.07 GHz, so 2f_k = 10.07 GHz and f_k = 5.035 GHz, with a window of ±4 MHz on 2f_k." },
    { q: "Why does type 4 make the CR gate direction part of the frequency plan?", a: "Type 4 forbids the control being below the target (and the target being below the control's 1→2 line). Once the pattern is chosen, the higher-frequency qubit of each pair must act as control." },
    { q: "A fab improves R_n precision from 2% to 1%. Using Hertzberg et al.'s relation, what fractional frequency spread do you expect?", a: "A 2% R_n spread gives a 1% frequency spread, so a 1% R_n spread gives about 0.5%. That is at the edge of the 0.25–0.5% range the paper says robust designs need." },
    { q: "Why can a larger design detuning increase the collision probability?", a: "Because other collision lines exist at larger detunings, such as type 2 at −α/2 ≈ 165 MHz for α = −330 MHz, and type 4 when the target drops below the control's 1→2 line." },
    { q: "Name two ways other than trimming to reduce frequency collisions.", a: "Use a lattice with fewer neighbours per qubit (heavy-hexagon or heavy-square), or use tunable qubits or couplers so frequencies or couplings can be changed after fabrication." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Dictionary: anharmonicity", href: "/dictionary/anharmonicity" },
    { label: "Dictionary: cross-resonance gate", href: "/dictionary/cross-resonance-gate" },
  ],
  sources: [
    { label: "J. B. Hertzberg et al., “Laser-annealing Josephson junctions for yielding scaled-up superconducting quantum processors”, npj Quantum Inf. 7, 129 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of Table I, σ_f = 132.3 and 14.0 MHz, the R_n relations, the lattice comparison, the three-frequency example and the window yield model.", href: "https://arxiv.org/abs/2009.00781" },
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Background on transmon levels and anharmonicity.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "QuantumAtlas simulation and calculation", note: "Pair Monte Carlo (200,000 samples, seed 2026), Gaussian tail probabilities and window-model yields computed with NumPy on 9 December 2026. Illustrative parameters as stated." },
  ],
};
