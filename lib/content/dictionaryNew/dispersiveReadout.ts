import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const dispersiveReadout: DictionaryTerm = {
  slug: "dispersive-readout",
  term: "Dispersive Readout",
  shortDefinition: "The standard way of measuring superconducting qubits: a microwave pulse probes a resonator whose frequency depends on the qubit state, and the phase and amplitude of the returning signal, integrated over a short window, are compared with a threshold to decide 0 or 1.",
  category: "Hardware & Errors",
  definition: "Dispersive readout turns a qubit state into a classical bit in three steps. First, a short microwave tone is sent to the qubit's readout resonator. Because the resonator's frequency is pulled slightly up or down by the qubit, the tone comes back with a phase and amplitude that depend on whether the qubit is in 0 or 1. Second, the weak returning signal is amplified, ideally by a near quantum-limited amplifier, and digitised as two numbers, the in-phase (I) and quadrature (Q) components, summed over an integration window. Third, the point in the I–Q plane is compared with a threshold: on one side it is called 0, on the other 1. Repeating the measurement many times on prepared states gives two clouds of points, and the overlap between the clouds, plus any qubit decay during the window, sets the readout error. The design problem is a balance. A longer window averages away more noise but gives the qubit more time to decay. More photons in the resonator give more signal but also dephase the qubit faster and, beyond a point, disturb it. Fast, accurate readout matters most for error correction, where every syndrome round ends with a measurement.",
  technicalDefinition: "In the dispersive regime the qubit–resonator Hamiltonian is H ≈ ħ(ω_r + χσ_z) a†a + ħω_q σ_z/2, so the resonator responds at ω_r ± χ. Driving it produces qubit-state-dependent coherent states α_g(t), α_e(t) (pointer states). A heterodyne record is weighted and integrated to give M(τ_m); with Gaussian noise, SNR² = |⟨M⟩_e − ⟨M⟩_g|² / (⟨M_N²⟩_e + ⟨M_N²⟩_g), and the measurement error E_m = P(e|g) + P(g|e) = erfc(SNR/2), so F_m = 1 − erfc(SNR/2) (Blais et al., RMP 93, 025005, 2021, Eqs. 115–116). In the long-time limit SNR ∝ √τ_m |sin 2φ| with tan φ = 2χ/κ, maximised at χ/κ = 1/2. The measurement also dephases the qubit at γ_m = κχ²(n̄_g + n̄_e)/(δ_r² + χ² + κ²/4), which reduces to γ_m ≈ 8χ²n̄/κ for small χ/κ, and shifts its frequency by 2χn̄ (ac Stark shift). Qubit decay during τ_m and non-Gaussian distortions add to the error beyond the erfc formula.",
  analogy: "Telling two bells apart by striking a third. The third bell, the resonator, rings at a pitch nudged slightly by whichever bell it stands next to. You strike it gently, listen for a fraction of a second, and decide which pitch you heard. Listen too briefly and noise confuses you; listen too long and the bell beside it may have changed while you were listening.",
  useCases: [
    "Single-shot measurement of superconducting qubits",
    "Syndrome measurement in every round of surface-code error correction",
    "Mid-circuit measurement with feed-forward",
    "Measuring qubit populations for calibration and benchmarking",
  ],
  relatedTerms: [
    { slug: "readout-resonator", term: "Readout Resonator" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "quantum-non-demolition-measurement", term: "Quantum Non-Demolition Measurement" },
    { slug: "measurement-error", term: "Measurement Error" },
    { slug: "josephson-parametric-amplifier", term: "Josephson Parametric Amplifier" },
    { slug: "purcell-filter", term: "Purcell Filter" },
  ],
  misconceptions: [
    "Longer integration is not always better. Beyond a point, qubit decay during the window adds more error than averaging removes.",
    "A dispersive measurement is not free of back-action. It dephases the qubit and shifts its frequency in proportion to the photon number.",
    "Readout fidelity is not one number. P(0|1) and P(1|0) are usually different, because decay during the window only affects the excited state.",
    "The erfc relation between SNR and error assumes Gaussian clouds. Decay, leakage and nonlinear distortion make the real error larger.",
  ],
  comparison: [
    "Dispersive readout versus resonant readout: dispersive keeps the qubit and resonator detuned, so the measurement can be repeated (QND); resonant schemes swap the excitation out.",
    "Assignment fidelity versus measurement fidelity: 1 − ½[P(e|g) + P(g|e)] versus 1 − [P(e|g) + P(g|e)]; quote which one.",
    "Readout resonator (the hardware) versus dispersive readout (the measurement procedure, from pulse to threshold).",
    "With and without a parametric amplifier: the amplifier lowers the added noise, so the same SNR is reached in a shorter window.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Error from SNR (Gaussian clouds)", value: "E_m = erfc(SNR/2)" },
    { label: "Optimal ratio (long-time SNR)", value: "χ/κ = 1/2" },
    { label: "Measurement-induced dephasing, small χ/κ", value: "γ_m ≈ 8χ²n̄/κ" },
    { label: "Reported fast readout (Swiadek et al. 2024)", value: "Two-state readout error 0.25% in 100 ns integration" },
    { label: "Reported multiplexed readout (Sank, Jeffrey et al.)", value: "Fastest of four qubits 99.8% accurate in 140 ns" },
  ],
  article: [
    {
      h: "From I–Q clouds to an error rate",
      p: [
        "Blais, Grimsmo, Girvin and Wallraff's review of circuit QED defines the signal-to-noise ratio of a dispersive measurement as the separation of the average integrated signals for the two qubit states divided by their combined noise. If the two clouds of single-shot results are Gaussian, the measurement error, the overlap of the two distributions after choosing the best threshold, is E_m = erfc(SNR/2), and the measurement fidelity is 1 − E_m. The review stresses that this holds only for Gaussian marginals; qubit relaxation and nonlinear effects distort the clouds.",
        "The same review gives the long-time behaviour of the SNR, which grows as the square root of the integration time and as |sin 2φ| with tan φ = 2χ/κ. The maximum is at χ/κ = 1/2, the ratio often chosen in experiments; at finite times other ratios can do better. It also gives the quantum efficiency of the whole chain as η = SNR²/(4β_m), linking the information gained to the dephasing caused, a reminder that information and back-action come together.",
      ],
      formula: [
        "E_m = P(e|g) + P(g|e) = erfc(SNR/2)",
        "SNR(τ_m → ∞) ∝ √τ_m · |sin 2φ|,   tan φ = 2χ/κ",
        "γ_m = κχ²(n̄_g + n̄_e) / (δ_r² + χ² + κ²/4) ≈ 8χ²n̄/κ",
      ],
      table: {
        head: ["SNR", "E_m = erfc(SNR/2)", "Measurement fidelity"],
        rows: [
          ["2", "0.157", "84.3%"],
          ["3", "0.0339", "96.6%"],
          ["4", "4.68 × 10⁻³", "99.53%"],
          ["5", "4.07 × 10⁻⁴", "99.96%"],
          ["6", "2.21 × 10⁻⁵", "99.998%"],
        ],
        caption: "Computed for this page from E_m = erfc(SNR/2), Gaussian clouds and no qubit decay. Every unit of SNR between 3 and 6 lowers the error by roughly an order of magnitude.",
      },
    },
    {
      h: "The integration-time trade-off (QuantumAtlas simulation)",
      p: [
        "Real readout errors stop falling at some point because the qubit decays while it is being measured. To show this, this page simulated 400,000 single shots per setting with NumPy: the separation of the clouds grows as √t, normalised so that SNR = 4 at 200 ns, the noise has unit width, and a qubit prepared in 1 decays at a random time drawn from an exponential distribution with T₁ = 20 µs, after which it contributes the 0 signal for the rest of the window. Both the midpoint threshold and the best threshold were tried. The parameters are illustrative, not those of any device.",
        "With these numbers the total error falls from 16% at 100 ns to a minimum of about 1.4% near 400–600 ns, and then rises again: at 1 µs it is 1.8% even with the best threshold, almost all of it P(0|1) from decay. Without decay the same SNR would give errors below 10⁻⁵. The lesson carries over to real devices: fast readout needs large SNR per unit time, which is what larger χ, faster resonators, Purcell filters and parametric amplifiers buy.",
      ],
      table: {
        head: ["Window", "SNR", "P(0|1)", "P(1|0)", "Total error (best threshold)", "Gaussian-only erfc(SNR/2)"],
        rows: [
          ["100 ns", "2.83", "0.081", "0.079", "0.160", "0.046"],
          ["200 ns", "4.00", "0.028", "0.023", "0.050", "0.0047"],
          ["300 ns", "4.90", "0.015", "0.007", "0.022", "0.0005"],
          ["400 ns", "5.66", "0.012", "0.002", "0.014", "0.0001"],
          ["600 ns", "6.93", "0.015", "0.0003", "0.014", "< 10⁻⁵"],
          ["1 µs", "8.94", "0.025", "< 10⁻⁵", "0.018", "< 10⁻⁵"],
        ],
        caption: "QuantumAtlas simulation, NumPy, seed 2026, 400,000 shots per row. Uniform integration weights; illustrative T₁ = 20 µs and SNR scaling. Note that the 'Gaussian-only' column assumes a midpoint threshold and no decay.",
      },
    },
    {
      h: "What experiments report",
      p: [
        "Sank, Jeffrey and co-authors (published as Jeffrey et al., Phys. Rev. Lett. 112, 190504, 2014) designed a multiplexed measurement system with a bandpass filter that allows fast measurement without increasing the qubits' environmental damping. They measured four qubits on one chip simultaneously, the fastest to 99.8% accuracy in 140 ns, and described this as suitable for surface-code error correction.",
        "Swiadek et al. (PRX Quantum 5, 040326, 2024) dynamically reduced the qubit–resonator detuning during readout to increase the dispersive shift, and report a two-state readout error of 0.25% in 100 ns of integration. Keeping the drive weak, they nearly quadrupled the SNR by doubling the readout mode's linewidth, which they analysed by including the hybridisation of the readout resonator with its dedicated Purcell filter.",
        "Gambetta and co-authors' 2006 theory paper explains a key back-action effect: the strong qubit–resonator coupling produces an ac-Stark shift of the qubit, so quantum fluctuations in the photon number dephase the qubit. In the strong dispersive limit, where the shift per photon exceeds the linewidths, they predicted the qubit spectrum splits into separate peaks for each photon number.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "What SNR do you need for 99.9%?",
      setup: "With Gaussian clouds, find the SNR that gives a measurement error E_m = 10⁻³.",
      steps: [
        "Solve erfc(SNR/2) = 10⁻³",
        "erfc(2.33) ≈ 10⁻³, so SNR/2 ≈ 2.33",
        "SNR ≈ 4.65",
      ],
      result: "An SNR of about 4.7 gives 99.9% measurement fidelity if nothing else goes wrong. Since SNR grows as √τ, going from SNR 4 to 4.65 needs 35% more integration time.",
    },
    {
      title: "Measurement-induced dephasing",
      setup: "A readout has χ/2π = 0.5 MHz, κ/2π = 1 MHz (χ/κ = 1/2) and the drive is centred (δ_r = 0). Find γ_m for n̄ = 2.5 using the full formula and the small-χ/κ approximation.",
      steps: [
        "Full: γ_m = κχ²(2n̄) / (χ² + κ²/4). With χ = κ/2, χ²/(χ² + κ²/4) = 1/2, so γ_m = κ × 5 × 1/2 = 2.5κ",
        "κ = 2π × 10⁶ s⁻¹, so γ_m = 1.57 × 10⁷ s⁻¹",
        "Approximation: 8χ²n̄/κ = 3.14 × 10⁷ s⁻¹",
        "1/γ_m: 64 ns (full) versus 32 ns (approximation)",
      ],
      result: "During readout, a superposition loses its coherence in tens of nanoseconds, which is the point of a measurement. But stray photons left in the resonator afterwards keep dephasing the qubit, so the resonator must empty before the next gate. At χ/κ = 1/2 the small-χ formula is off by a factor of two.",
    },
    {
      title: "Ac-Stark shift during the pulse",
      setup: "With χ/2π = 0.5 MHz, how far does the qubit frequency move with n̄ = 1, 2.5 and 10 photons?",
      steps: [
        "Shift = 2χn̄",
        "n̄ = 1: 1.0 MHz; n̄ = 2.5: 2.5 MHz; n̄ = 10: 10 MHz",
      ],
      result: "A qubit driven while photons are still in its resonator sees a shifted frequency. This is why gates wait for the resonator to ring down, and why photon number can be calibrated from the Stark shift.",
    },
    {
      title: "Why χ/κ = 1/2?",
      setup: "The long-time SNR is proportional to |sin 2φ| with tan φ = 2χ/κ. Evaluate it for χ/κ = 0.1, 0.25, 0.5, 1 and 2.",
      steps: [
        "χ/κ = 0.1: φ = 11.3°, |sin 2φ| = 0.38",
        "0.25: 0.80; 0.5: 1.00; 1: 0.80; 2: 0.47",
      ],
      result: "The optimum is broad: anywhere from χ/κ ≈ 0.25 to 1 keeps 80% of the best SNR. That leaves room to trade a little SNR for a faster resonator.",
    },
  ],
  practice: [
    { q: "What is the measurement error for SNR = 3, assuming Gaussian clouds?", a: "erfc(1.5) ≈ 0.034." },
    { q: "Why does P(0|1) usually exceed P(1|0)?", a: "A qubit prepared in 1 can decay to 0 during the integration window; a qubit in 0 rarely gets excited." },
    { q: "At what χ/κ is the long-time SNR maximised?", a: "χ/κ = 1/2." },
    { q: "What sets the minimum readout error in the simulation on this page?", a: "The balance between noise averaging (better with longer windows) and T₁ decay during the window (worse with longer windows)." },
    { q: "What readout error did Swiadek et al. report?", a: "0.25% two-state error in 100 ns of integration." },
    { q: "Give the small-χ/κ formula for measurement-induced dephasing.", a: "γ_m ≈ 8χ²n̄/κ." },
    { q: "What two numbers are recorded per shot before thresholding?", a: "The integrated in-phase (I) and quadrature (Q) components." },
  ],
  tryIt: [
    { label: "Readout Resonator", href: "/dictionary/readout-resonator" },
    { label: "Readout Error", href: "/dictionary/readout-error" },
  ],
  sources: [
    { label: "A. Blais, A. L. Grimsmo, S. M. Girvin and A. Wallraff, “Circuit quantum electrodynamics”, Rev. Mod. Phys. 93, 025005 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of Eqs. 115–118, the χ/κ = 1/2 optimum and the measurement-induced dephasing formula (Eq. 128).", href: "https://arxiv.org/abs/2005.12667" },
    { label: "J. Gambetta et al., “Qubit-photon interactions in a cavity: Measurement-induced dephasing and number splitting”, Phys. Rev. A 74, 042318 (2006)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/cond-mat/0602322" },
    { label: "F. Swiadek et al., “Enhancing dispersive readout of superconducting qubits through dynamic control of the dispersive shift: experiment and theory”, PRX Quantum 5, 040326 (2024)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2307.07765" },
    { label: "D. Sank, E. Jeffrey et al., “Fast scalable state measurement with superconducting qubits”, Phys. Rev. Lett. 112, 190504 (2014)", note: "arXiv abstract page opened 9 December 2026. Journal citation from the DOI on the arXiv record.", href: "https://arxiv.org/abs/1401.0257" },
    { label: "QuantumAtlas simulation", note: "NumPy single-shot readout model with T₁ decay, seed 2026, 400,000 shots per setting, run 9 December 2026. Illustrative parameters." },
  ],
};
