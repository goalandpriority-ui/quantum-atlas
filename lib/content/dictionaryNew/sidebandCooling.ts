import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const sidebandCooling: DictionaryTerm = {
  slug: "sideband-cooling",
  term: "Sideband Cooling",
  shortDefinition: "A laser-cooling method for a tightly trapped particle whose motional energy levels are resolved in its spectrum. Light tuned to the red sideband removes one quantum of motion per cycle, and an optical-pumping step resets the internal state, until the particle is pumped into its motional ground state.",
  category: "Hardware & Errors",
  definition: "A trapped ion oscillates in its trap at a frequency ω_z, and the energy of that motion comes in quanta ħω_z. If the ion is probed with a narrow laser, its spectrum shows a central line (the carrier, where internal state changes and motion does not) flanked by sidebands spaced by ω_z: the red sideband changes the internal state while removing one motional quantum, the blue sideband while adding one. Sideband cooling tunes the laser to the red sideband. Each excitation takes away one quantum of motion. A second step returns the ion to its starting internal state by optical pumping, through spontaneous emission that, in tight traps, usually leaves the motion unchanged. Repeating the cycle drives the ion down the ladder of motional states until it reaches n = 0, where there is no lower state and the red sideband can no longer be driven. The method needs the sidebands to be resolved, which means the transition linewidth must be narrower than the trap frequency. It is the step that takes a trapped ion from roughly ten quanta after Doppler cooling to near the ground state, which high-fidelity motional gates rely on.",
  technicalDefinition: "Wineland et al. (1998) describe resolved-sideband cooling for a transition of radiative linewidth γ_rad ≪ ω_z. Tuning to ω = ω₀ − ω_z, each scattering event removes ħω_z of motional energy provided ω_z ≫ R/ħ, where R = (ħk)²/2m is the recoil energy; since R/ħω_z = η² with Lamb-Dicke parameter η = kz₀, the method requires small η. Cooling proceeds until n̄_min ≈ (γ/2ω_z)². In practice, two-photon stimulated Raman transitions drive the red sideband (n → n−1) and a separate spontaneous-Raman step repumps the internal state. In the Lamb-Dicke regime, the carrier, red-sideband and blue-sideband Rabi frequencies are Ω, ηΩ√n and ηΩ√(n+1). Because the red-sideband rate depends on n, a pulse that is a π pulse for one n can be a 2π pulse for another and leave that population stuck; Wineland et al. note this is avoided by varying pulse intensities from cycle to cycle.",
  analogy: "Walking down a staircase in the dark by stepping only when your foot feels the next step below. Each step takes you down exactly one stair. When you reach the floor there is no step below, so you stop. The narrow laser is the careful foot: it only acts when a lower step exists.",
  useCases: [
    "Preparing trapped ions near the motional ground state before entangling gates",
    "Re-cooling ion crystals after shuttling, often through a coolant ion",
    "Thermometry: comparing red and blue sideband strengths to measure n̄",
  ],
  relatedTerms: [
    { slug: "laser-cooling", term: "Laser Cooling" },
    { slug: "ion-shuttling", term: "Ion Shuttling" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "molmer-sorensen-gate", term: "Mølmer–Sørensen Gate" },
    { slug: "quantum-harmonic-oscillator", term: "Quantum Harmonic Oscillator" },
    { slug: "paul-trap", term: "Paul Trap" },
  ],
  misconceptions: [
    "Sideband cooling does not replace Doppler cooling. It starts from a Doppler-cooled ion; Wineland et al. describe Doppler cooling to about 1 mK as the preceding stage.",
    "It does not reach exactly n = 0. The steady state is limited by off-resonant excitation of the carrier and blue sideband, giving n̄_min ≈ (γ/2ω_z)² in the simple model, and by heating during the cycle.",
    "A single repeated pulse length is not enough. Because the red-sideband Rabi frequency scales as √n, a fixed pulse can be a 2π rotation for some n and leave that population behind.",
    "Each motional mode must be cooled. A crystal of L ions has 3L modes, and Wineland et al. note that sideband cooling must address all modes that matter for the gate.",
  ],
  comparison: [
    "Doppler cooling: broad transition, no resolved sidebands, limit set by the linewidth; ends at several to tens of quanta in typical ion traps.",
    "Sideband cooling: narrow transition or Raman pair, resolved sidebands, can reach n̄ well below 1.",
    "Electromagnetically-induced-transparency and other interference-based schemes, such as the one proposed by Cerrillo et al. (2010), aim to cool faster or more robustly than plain sideband cooling.",
    "Sympathetic cooling applies any of these methods to a coolant ion so the qubit ions are not illuminated.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Condition", value: "Resolved sidebands: γ_rad ≪ ω_z (Wineland et al.)" },
    { label: "Limit (simple model)", value: "n̄_min ≈ (γ/2ω_z)² (Wineland et al.)" },
    { label: "Recoil condition", value: "R/ħω_z = η² must be small (Wineland et al.)" },
    { label: "⁹Be⁺ example", value: "Recoil R/h ≈ 230 kHz on the 313 nm line, against trap frequencies around 10 MHz (Wineland et al.)" },
    { label: "Sideband Rabi frequencies", value: "ηΩ√n (red), ηΩ√(n+1) (blue) in the Lamb-Dicke regime" },
    { label: "In a QCCD machine", value: "Sideband stages of 850 µs and 650 µs, against a 25 µs gate (Pino et al., 2021)" },
  ],
  article: [
    {
      h: "Sidebands in the spectrum of a trapped ion",
      p: [
        "The ion's motion modulates the phase of the light it sees, through the Doppler effect, so its absorption spectrum acquires sidebands at multiples of the trap frequency. Wineland et al. compare this to vibrational structure in a molecular spectrum. When the natural linewidth of the transition is smaller than ω_z, the sidebands are separate lines and a laser can address one alone.",
        "On the red sideband the ion absorbs a photon of energy ħ(ω₀ − ω_z) and later emits, on average, ħω₀ plus a recoil energy. The difference, ħω_z, comes from the motion. This only works cleanly if the recoil energy R is small compared with ħω_z, which is the same as requiring a small Lamb-Dicke parameter, since R/ħω_z = η².",
      ],
      formula: ["red sideband: |↓, n⟩ → |↑, n − 1⟩,   Rabi frequency ηΩ√n", "blue sideband: |↓, n⟩ → |↑, n + 1⟩,   Rabi frequency ηΩ√(n + 1)", "n̄_min ≈ (γ / 2ω_z)²"],
    },
    {
      h: "Raman sideband cooling in practice",
      p: [
        "For hyperfine qubits the two internal states are split by gigahertz, not by an optical frequency, so the red sideband is driven with two laser beams whose frequency difference matches the qubit splitting minus ω_z: a stimulated Raman transition. Wineland et al. describe the cycle in two steps: (a) a stimulated-Raman pulse on the red sideband takes |↓, n⟩ to |↑, n − 1⟩; (b) a third beam optically pumps |↑⟩ back to |↓⟩ through spontaneous Raman scattering, which in the Lamb-Dicke regime rarely changes n. When the ion reaches |↓, 0⟩, neither step acts and the process stops.",
        "The resolved-sideband condition is now met easily, because the effective linewidth of a Raman transition is set by the pulse length, not by an excited-state lifetime. The limiting factors become the pulse sequence and heating during the many cycles.",
      ],
    },
    {
      h: "The trap-state problem: a QuantumAtlas illustration",
      p: [
        "Because the red-sideband Rabi frequency is ηΩ√n, a pulse whose area is exactly π for n = 1 is a rotation of π√n for higher n. The probability of moving down one step is sin²(π√n/2). The table is a QuantumAtlas calculation of that formula. At n = 4 the pulse is a full 2π rotation and moves nothing, so population at n = 4 would never be cooled by this pulse alone. Wineland et al. note this danger and avoid it by varying the pulse intensities from cycle to cycle.",
      ],
      table: {
        head: ["Starting n", "Pulse area (units of π)", "Probability of n → n − 1"],
        rows: [
          ["1", "1.00", "1.000"],
          ["2", "1.41", "0.633"],
          ["3", "1.73", "0.167"],
          ["4", "2.00", "0.000"],
          ["5", "2.24", "0.131"],
          ["8", "2.83", "0.929"],
          ["9", "3.00", "1.000"],
        ],
        caption: "QuantumAtlas calculation, 9 December 2026, Lamb-Dicke regime, pulse calibrated as a π pulse on the n = 1 red sideband.",
      },
    },
    {
      h: "Cost in a working machine",
      p: [
        "Sideband cooling is slow compared with gates. In the trapped-ion QCCD machine of Pino et al. (2021), the cooling stages used during transport and before gates were a 550 µs Doppler stage, an 850 µs axial and radial sideband stage and a 650 µs axial sideband stage, while a two-qubit gate took 25 µs. Cooling was performed on ¹³⁸Ba⁺ coolant ions so that the ¹⁷¹Yb⁺ qubits kept their states, and the authors identify cooling as the machine's runtime bottleneck. Faster schemes, such as the interference-based cooling proposed by Cerrillo, Retzker and Plenio (2010), are one route to shorten it.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Lamb-Dicke parameter from Wineland's recoil number",
      setup: "For ⁹Be⁺ on the 313 nm line, Wineland et al. give R/h ≈ 230 kHz. Since η² = R/ħω_z, find η for trap frequencies of 2, 5 and 10 MHz.",
      steps: [
        "η² = (230 kHz)/(ω_z/2π).",
        "2 MHz: η² = 0.115, η = 0.34.",
        "5 MHz: η² = 0.046, η = 0.21.",
        "10 MHz: η² = 0.023, η = 0.15.",
      ],
      result: "Tighter traps give smaller η, which makes each spontaneous emission less likely to heat the ion and makes sideband cooling cleaner. QuantumAtlas arithmetic.",
    },
    {
      title: "Measuring n̄ from sideband asymmetry",
      setup: "For a thermal state and weak, short probe pulses, the red sideband strength is proportional to Σ pₙ n and the blue to Σ pₙ(n + 1), so their ratio is n̄/(n̄ + 1). An experiment measures a red/blue ratio of 0.091. Find n̄ and the ground-state probability.",
      steps: [
        "n̄/(n̄ + 1) = 0.091 gives n̄ = 0.091/(1 − 0.091) = 0.10.",
        "For a thermal state, P(n = 0) = 1/(n̄ + 1) = 0.909.",
        "Compare: a ratio of 0.5 means n̄ = 1 and only 50% ground-state probability.",
      ],
      result: "n̄ ≈ 0.1 and about 91% of the population in the ground state. This derivation assumes weak pulses in the Lamb-Dicke regime.",
    },
    {
      title: "The steady-state limit",
      setup: "Use n̄_min ≈ (γ/2ω_z)² with ω_z/2π = 1 MHz for effective linewidths γ/2π of 20 MHz, 1 MHz and 0.1 MHz.",
      steps: [
        "20 MHz: (20/2)² = 100. No cooling to the ground state; this is the Doppler regime, where the formula does not apply.",
        "1 MHz: (1/2)² = 0.25.",
        "0.1 MHz: (0.1/2)² = 0.0025.",
      ],
      result: "Only when the effective linewidth is well below the trap frequency does sideband cooling approach the ground state, which is why narrow Raman transitions are used. QuantumAtlas arithmetic.",
    },
    {
      title: "Starting point after Doppler cooling",
      setup: "After Doppler cooling to about 1 mK, an ion in a 2 MHz trap has n̄ ≈ 10 (QuantumAtlas estimate from k_B T/ħω). If each ideal cycle removes one quantum from every ion not yet in n = 0, at least how many cycles are needed to empty n = 10?",
      steps: [
        "Population at n = 10 needs 10 red-sideband steps to reach n = 0.",
        "A thermal state with n̄ = 10 has significant population well above n = 10 (the probability of n ≥ 30 is (10/11)³⁰ ≈ 0.06).",
        "So tens of cycles are needed, and the pulse sequence must handle a wide range of n.",
      ],
      result: "Tens of cycles, each with a Raman pulse and a repump, which is why sideband stages take hundreds of microseconds.",
    },
  ],
  practice: [
    { q: "What condition on the linewidth separates sideband cooling from Doppler cooling?", a: "Sideband cooling needs γ ≪ ω_z so the motional sidebands are resolved; Doppler cooling applies when γ is comparable to or larger than ω_z." },
    { q: "Why does sideband cooling stop at n = 0?", a: "There is no lower motional state, so the red sideband |↓,0⟩ → |↑,−1⟩ does not exist and the ion becomes dark to the cooling light." },
    { q: "For a red-sideband pulse calibrated as π for n = 1, which n is completely unaffected?", a: "n = 4, where the pulse area is 2π." },
    { q: "A red/blue sideband ratio of 1/3 is measured. What is n̄?", a: "n̄/(n̄ + 1) = 1/3 gives n̄ = 0.5." },
    { q: "Why do multi-species QCCD machines sideband-cool a coolant ion rather than the qubit ions?", a: "The cooling light would scatter photons from the qubit ions and destroy their stored states; the coolant shares the motion and can be cooled without touching the qubits." },
  ],
  tryIt: [
    { label: "Trapped-Ion Lab", href: "/trapped-ion-lab" },
    { label: "Guide: error sources in trapped-ion systems", href: "/trapped-ion-lab/error-sources-in-trapped-ion-systems" },
    { label: "Dictionary: laser cooling", href: "/dictionary/laser-cooling" },
  ],
  sources: [
    { label: "D. J. Wineland et al., J. Res. Natl. Inst. Stand. Technol. 103, 259 (1998)", note: "arXiv abstract page and PDF opened 9 December 2026. Section 3.1 (resolved-sideband and Raman cooling, n̄_min, R/ħω_z = η², the ⁹Be⁺ 230 kHz recoil) and Eq. (24) region for sideband Rabi frequencies.", href: "https://arxiv.org/abs/quant-ph/9710025" },
    { label: "J. M. Pino et al., Nature 592, 209 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Table III cooling-stage durations and the cooling bottleneck.", href: "https://arxiv.org/abs/2003.01293" },
    { label: "J. Cerrillo, A. Retzker and M. B. Plenio, “Robust and optimal laser cooling of trapped ions”, Phys. Rev. Lett. 104, 043003 (2010)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0907.5586" },
    { label: "QuantumAtlas calculation", note: "Lamb-Dicke parameters, trap-state transfer probabilities and sideband-ratio thermometry computed with NumPy on 9 December 2026." },
  ],
};
