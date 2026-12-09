import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const rydbergBlockade: DictionaryTerm = {
  slug: "rydberg-blockade",
  term: "Rydberg Blockade",
  shortDefinition: "The effect in which one atom excited to a Rydberg state (a state with a very large outer-electron orbit) shifts the energy levels of nearby atoms so strongly that a laser can no longer excite them to the same state. It turns a weak-interacting gas of atoms into a set of qubits that can be entangled on demand, and is the basis of two-qubit gates in neutral-atom quantum computers.",
  category: "Hardware & Errors",
  definition: "Neutral atoms in their ground states barely interact, which keeps qubits quiet but makes entangling them hard. Rydberg states change this. When the outer electron is excited to a high principal quantum number n, the atom becomes huge and very polarisable, and two such atoms a few micrometres apart interact with energies of megahertz to hundreds of megahertz. If a laser is tuned to excite one atom to a Rydberg state, the doubly excited state of a nearby pair is pushed far off resonance by this interaction. The laser can then excite one atom of the pair but not both. This is the blockade. It works like a conditional switch: whether the second atom can be excited depends on the first. The classic gate built on it applies a π pulse to the control atom, a 2π pulse to the target and another π pulse to the control; the target picks up a sign only if the control was not excited, giving a controlled-phase gate. The blockade also shows up as a collective effect: two atoms inside the blockade radius share one excitation and oscillate √2 times faster than one atom.",
  technicalDefinition: "Saffman, Walker and Mølmer (2010) review the physics. Dipole-dipole interactions between Rydberg atoms scale as n⁴ in the resonant (Förster) regime and the van der Waals interaction ΔE ≈ C₆/R⁶ scales typically as n¹¹; radiative lifetimes scale as n³. For two atoms driven with Rabi frequency Ω and blockade shift B ≫ Ω, the doubly excited state is suppressed, and the controlled-phase gate of their Fig. 2 has intrinsic errors from Rydberg decay (∝ 1/Ωτ) and imperfect blockade (∝ Ω²/B²). In the limit where the qubit splitting is much larger than B and Ω, their Eq. (26) reduces to E ≈ 7π/(4Ωτ) + Ω²/(8B²) for square pulses, with an optimum Ω_opt = (7π)^(1/3) B^(2/3)/τ^(1/3) and minimum E_min = 3(7π)^(2/3)/[8(Bτ)^(2/3)] (Eqs. 27–28). Ebadi et al. (2021) define the blockade radius as R_b ≡ (V₀/Ω)^(1/6), where V₀/R⁶ is the van der Waals interaction.",
  analogy: "A narrow doorway that fits one person at a time. When one person (an excitation) is standing in it, the next person cannot step in, however hard they are pushed. Whether the second person gets through depends entirely on whether the first is already there, which is exactly the conditional behaviour a two-qubit gate needs.",
  useCases: [
    "Controlled-Z gates between neutral-atom qubits",
    "Multi-qubit gates that act on several atoms inside one blockade region",
    "Analog quantum simulation of Ising-type spin models on atom arrays",
    "Preparing entangled collective states, such as the (|rg⟩ + |gr⟩)/√2 state seen by Gaëtan et al.",
    "Light-atom quantum interfaces built from atomic ensembles (Saffman et al.)",
  ],
  relatedTerms: [
    { slug: "neutral-atom-qubit", term: "Neutral-Atom Qubit" },
    { slug: "controlled-z-gate", term: "Controlled-Z Gate" },
    { slug: "atom-rearrangement", term: "Atom Rearrangement" },
    { slug: "hyperfine-qubit", term: "Hyperfine Qubit" },
    { slug: "w-state", term: "W State" },
    { slug: "magneto-optical-trap", term: "Magneto-Optical Trap" },
  ],
  misconceptions: [
    "Blockade is not a hard wall at R_b. The interaction falls smoothly as 1/R⁶; R_b only marks where it equals the Rabi frequency, and gate errors grow continuously as Ω/B grows.",
    "Higher n is not automatically better. Evered et al. (2023) chose n = 53 over n = 70 to gain Rabi frequency, weighing lifetime (∝ n³), interaction (∝ n¹¹), laser matrix element (∝ n^(−3/2)) and electric-field sensitivity (∝ n⁷).",
    "The doubly excited state is not completely forbidden. Urban et al. (2009) observed about 30% double excitation at their blockade strength, consistent with their model.",
    "Atoms are not kept in the Rydberg state. Qubits live in long-lived ground hyperfine states; the Rydberg level is used only briefly during the gate.",
  ],
  comparison: [
    "Trapped ions entangle through shared motion and need no Rydberg levels; gates are slower but very precise.",
    "Superconducting qubits use direct capacitive or inductive coupling that is fixed by the chip layout.",
    "In ensembles, the same blockade lets one excitation be shared among many atoms with a √N-enhanced Rabi frequency (Saffman et al.).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Scalings", value: "Dipole-dipole ∝ n⁴, van der Waals typically ∝ n¹¹, radiative lifetime ∝ n³ (Saffman et al.)" },
    { label: "First two-atom observations", value: "Blockade beyond 10 µm with Rb 79d₅/₂ (Urban et al., 2009); blockade at about 4 µm with √2 collective enhancement (Gaëtan et al., 2009)" },
    { label: "Gate protocol", value: "π on control, 2π on target, π on control (Saffman et al., Fig. 2)" },
    { label: "Error estimate", value: "E_min = 3(7π)^(2/3)/[8(Bτ)^(2/3)] for square pulses (Saffman et al., Eq. 28)" },
    { label: "Large-scale gates", value: "CZ fidelity 99.5% on up to 60 atoms in parallel, ⁸⁷Rb, n = 53 (Evered et al., 2023)" },
    { label: "Blockade radius", value: "R_b ≡ (V₀/Ω)^(1/6) (Ebadi et al., 2021)" },
  ],
  article: [
    {
      h: "Why Rydberg atoms interact so strongly",
      p: [
        "A Rydberg atom's outer electron orbits far from the core, so the atom has a large electric dipole matrix element to neighbouring Rydberg states. Two such atoms interact through dipole-dipole coupling. Saffman et al. explain the two regimes: when the pair state is close to resonance with another pair state (a small Förster defect), the interaction is resonant and falls as 1/R³ with strength ∝ n⁴; otherwise, at large distance, it is a van der Waals shift C₆/R⁶ with C₆ typically ∝ n¹¹. That steep growth with n is why experiments work at n of 50 to 100 or more.",
        "The price is lifetime and fragility. Radiative lifetimes grow as n³, but Evered et al. note that black-body-induced decay scales as n² and that sensitivity to stray electric fields scales as n⁷. Choosing n is a balance.",
      ],
    },
    {
      h: "The experiments that showed it",
      p: [
        "In 2009 two groups published two-atom blockade. Urban et al. excited one Rb atom to the 79d₅/₂ level and showed it blocks excitation of a second atom more than 10 µm away. At 11 µm they estimated a blockade shift of B/2π ≈ 2 MHz, against a measured Rabi frequency of 2π × 0.51 MHz, and observed about 30% probability of double excitation, consistent with their model.",
        "Gaëtan et al. held two atoms 3.6 µm apart (about 4 µm in the abstract) and excited the 58d₃/₂ state. One atom alone oscillated at Ω/2π = 7.0 ± 0.2 MHz. With both atoms present, the probability of exciting exactly one atom oscillated at 9.7 ± 0.2 MHz, a ratio of 1.38 ± 0.03, close to the √2 expected when the pair oscillates between |gg⟩ and the entangled state (|rg⟩ + |gr⟩)/√2.",
      ],
    },
    {
      h: "Gate error and the choice of Rabi frequency",
      p: [
        "In Saffman et al.'s model of the π–2π–π gate with square pulses, two errors compete. Rydberg decay during the gate gives an error proportional to 1/(Ωτ), so faster driving helps. Imperfect blockade gives an error proportional to Ω²/B², so faster driving hurts. Minimising the sum gives Ω_opt and E_min. The table is a QuantumAtlas evaluation of Eqs. (27) and (28) using the ⁸⁷Rb ns lifetimes Saffman et al. list for n = 50 to 200 (70, 180, 340, 570, 860, 1200 and 1600 µs), at two illustrative blockade shifts. Saffman et al. add that pulses with different shapes or phase jumps give different numerical coefficients; only the scaling is general.",
      ],
      formula: ["E ≈ 7π/(4Ωτ) + Ω²/(8B²)   (ω₁₀ ≫ B, Ω; square pulses)", "Ω_opt = (7π)^(1/3) B^(2/3) / τ^(1/3)", "E_min = 3(7π)^(2/3) / [8 (Bτ)^(2/3)]"],
      table: {
        head: ["n", "τ (µs)", "B/2π = 10 MHz: Ω_opt/2π, E_min", "B/2π = 50 MHz: Ω_opt/2π, E_min"],
        rows: [
          ["50", "70", "1.71 MHz, 1.1 × 10⁻²", "5.00 MHz, 3.8 × 10⁻³"],
          ["75", "180", "1.25 MHz, 5.8 × 10⁻³", "3.65 MHz, 2.0 × 10⁻³"],
          ["100", "340", "1.01 MHz, 3.8 × 10⁻³", "2.95 MHz, 1.3 × 10⁻³"],
          ["150", "860", "0.74 MHz, 2.1 × 10⁻³", "2.17 MHz, 7.0 × 10⁻⁴"],
          ["200", "1600", "0.60 MHz, 1.4 × 10⁻³", "1.76 MHz, 4.7 × 10⁻⁴"],
        ],
        caption: "QuantumAtlas calculation from Saffman et al., Eqs. (27)–(28), 9 December 2026. B is in angular units in the formulas. The minimum error falls only as (Bτ)^(−2/3), so large gains need both longer lifetimes and stronger blockade.",
      },
    },
    {
      h: "From two atoms to many",
      p: [
        "Ebadi et al. (2021) used blockade on arrays of 64 to 256 ⁸⁷Rb atoms excited to 70S₁/₂, controlling the effective range R_b/a through the lattice spacing a. Evered et al. (2023) used optimal-control single-pulse gates, atomic dark states to reduce scattering, and improved Rydberg excitation and cooling to reach CZ fidelities of 99.52(4)%, 99.54(2)% and 99.55(3)% by different benchmarks, on up to 60 atoms in parallel. They placed atom pairs 2 µm apart to reach an interaction of V/2π ≈ 450 MHz at n = 53, and estimate that 3× higher Rabi frequency with 2× larger intermediate detuning could, in theory, give 99.9%.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Interaction strengths in the 256-atom array",
      setup: "Ebadi et al. initialised their array at R_b/a = 1.15 with a = 6.7 µm and Ω = 2π × 4.3 MHz. Using R_b = (V₀/Ω)^(1/6), find R_b, the implied V₀, and the interaction at the nearest, diagonal and next-nearest sites.",
      steps: [
        "R_b = 1.15 × 6.7 = 7.705 µm.",
        "V₀/h = 4.3 MHz × (7.705 µm)⁶ = 4.3 × 2.09 × 10⁵ ≈ 9.0 × 10⁵ MHz·µm⁶.",
        "Nearest neighbour (6.7 µm): V/h = 4.3 × 1.15⁶ = 9.9 MHz.",
        "Diagonal (9.48 µm): 9.9/8 = 1.24 MHz. Next-nearest along a row (13.4 µm): 9.9/64 = 0.16 MHz.",
      ],
      result: "Nearest neighbours are blockaded (V ≈ 2.3 Ω) while diagonal neighbours interact weakly (V ≈ 0.29 Ω), which is what makes a checkerboard pattern of excitations favourable. QuantumAtlas arithmetic from the paper's parameters.",
    },
    {
      title: "Checking the n¹¹ scaling against two experiments",
      setup: "Evered et al. report V/2π ≈ 450 MHz at 2 µm for n = 53. Treat it as van der Waals and compare the implied C₆ with the 70S value from the previous example.",
      steps: [
        "C₆(53)/h ≈ 450 MHz × 2⁶ µm⁶ = 28,800 MHz·µm⁶.",
        "C₆(70)/h ≈ 9.0 × 10⁵ MHz·µm⁶ (previous example).",
        "Ratio ≈ 31. The pure n¹¹ scaling predicts (70/53)¹¹ ≈ 21.",
      ],
      result: "Same order of magnitude. Saffman et al. say the n¹¹ law is typical, not exact; the exact C₆ depends on the states and quantum defects. QuantumAtlas arithmetic.",
    },
    {
      title: "Collective √2 oscillation",
      setup: "Gaëtan et al. measured single-atom Ω/2π = 7.0 MHz. What two-atom oscillation frequency does perfect blockade predict, and how close was the measurement of 9.7 MHz?",
      steps: [
        "√2 × 7.0 = 9.90 MHz.",
        "Measured 9.7 ± 0.2 MHz; ratio 9.7/7.0 = 1.39 (paper: 1.38 ± 0.03).",
        "The difference from √2 = 1.414 is about 2%, within about one standard deviation of the ratio.",
      ],
      result: "The data match collective blockade within error.",
    },
    {
      title: "Optimal driving for n = 100",
      setup: "Using Saffman et al.'s formulas, find Ω_opt and E_min for n = 100 (τ = 340 µs) and B/2π = 50 MHz.",
      steps: [
        "B = 2π × 50 MHz = 3.14 × 10⁸ s⁻¹; Bτ = 1.07 × 10⁵.",
        "Ω_opt = (7π)^(1/3) B^(2/3)/τ^(1/3) = 2π × 2.95 MHz.",
        "E_min = 3 × (21.99)^(2/3) / (8 × (1.07 × 10⁵)^(2/3)) = 3 × 7.85/(8 × 2,250) ≈ 1.3 × 10⁻³.",
      ],
      result: "About 0.13% intrinsic error for this square-pulse model; Evered et al.'s optimised pulses reach a measured 0.5% error including all technical sources. QuantumAtlas calculation.",
    },
  ],
  practice: [
    { q: "In the π–2π–π gate, what phase does the target acquire when the control starts in |0⟩?", a: "The control is not excited, so the target's 2π pulse runs freely and returns it to |1⟩ with a phase of π (a sign change); with the control in |1⟩ the target is blocked and gets no phase." },
    { q: "If Ω is doubled with B fixed, how do the two error terms in Saffman et al.'s estimate change?", a: "The decay term 7π/(4Ωτ) halves, and the blockade term Ω²/(8B²) quadruples." },
    { q: "Why did Urban et al. still see about 30% double excitation?", a: "Their blockade shift (about 2 MHz) was only about four times their Rabi frequency (0.51 MHz), so the blockade was incomplete." },
    { q: "By what factor does R_b change if Ω is increased by 64 times?", a: "R_b ∝ Ω^(−1/6), so it shrinks by 64^(1/6) = 2." },
    { q: "Name two quantities Evered et al. list as scaling unfavourably at high n.", a: "Sensitivity to electric fields (∝ n⁷) and the laser matrix element to the Rydberg state (∝ n^(−3/2)), which lowers the Rabi frequency." },
  ],
  tryIt: [
    { label: "Neutral-Atom Lab", href: "/neutral-atom-lab" },
    { label: "Guide: Rydberg atoms and the blockade", href: "/neutral-atom-lab/rydberg-atoms-and-the-blockade" },
    { label: "Guide: blockade error and the decay trade-off", href: "/neutral-atom-lab/blockade-error-and-the-decay-trade-off" },
  ],
  sources: [
    { label: "M. Saffman, T. G. Walker and K. Mølmer, “Quantum information with Rydberg atoms”, Rev. Mod. Phys. 82, 2313 (2010)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the n-scalings, Fig. 2 gate, Eqs. (26)–(28) and the Rb ns lifetimes.", href: "https://arxiv.org/abs/0909.4777" },
    { label: "E. Urban et al., “Observation of Rydberg blockade between two atoms”, Nature Phys. 5, 110 (2009)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/0805.0758" },
    { label: "A. Gaëtan et al., “Observation of collective excitation of two individual atoms in the Rydberg blockade regime”, Nature Phys. 5, 115 (2009)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/0810.2960" },
    { label: "S. Ebadi et al., “Quantum phases of matter on a 256-atom programmable quantum simulator”, Nature 595, 227 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the R_b definition and the a = 6.7 µm, Ω = 2π × 4.3 MHz, R_b/a = 1.15 setting.", href: "https://arxiv.org/abs/2012.12281" },
    { label: "S. J. Evered et al., “High-fidelity parallel entangling gates on a neutral atom quantum computer”, Nature 622, 268 (2023)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2304.05420" },
    { label: "D. Jaksch et al., “Fast quantum gates for neutral atoms” (arXiv:quant-ph/0004038)", note: "arXiv abstract page and PDF opened 9 December 2026. Original Rydberg-gate proposal.", href: "https://arxiv.org/abs/quant-ph/0004038" },
    { label: "M. D. Lukin et al., “Dipole blockade and quantum information processing in mesoscopic atomic ensembles” (arXiv:quant-ph/0011028)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/0011028" },
    { label: "QuantumAtlas calculation", note: "Evaluations of Saffman et al.'s optimum, Ebadi et al.'s interaction strengths and the C₆ scaling check computed with NumPy on 9 December 2026." },
  ],
};
