import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumIllumination: DictionaryTerm = {
  slug: "quantum-illumination",
  term: "Quantum Illumination",
  shortDefinition: "A target-detection scheme that sends one half of an entangled light beam toward a possible object, keeps the other half, and makes a joint measurement on what returns. Even though loss and noise destroy the entanglement, the scheme can beat every classical light source: Tan et al. (2008) found a 6 dB (factor 4) better error exponent than coherent light in the low-brightness, high-noise regime.",
  category: "Applications",
  definition: "Imagine trying to see a dim, weakly reflecting object surrounded by bright thermal noise, the situation of radar or lidar in a hot, cluttered environment. You send out light and look for a faint echo hidden in the background. Quantum illumination, proposed by Seth Lloyd in 2008, changes one thing: each outgoing signal photon is entangled with an idler photon that stays at home. When light comes back, it is measured jointly with the stored idler. A returning signal photon is correlated with its idler; a background photon is not. That correlation lets the receiver reject noise more effectively than any receiver could with unentangled light. The surprising part is that the advantage survives exactly the conditions that kill entanglement. The noise and loss are so heavy that the returned light and the idler are no longer entangled at all, yet the correlations left over are still stronger than any classical source could produce. This makes quantum illumination one of the few quantum sensing ideas whose benefit grows rather than vanishes in noisy settings. The cost is complexity: the idler must be stored without loss for the round-trip time, and the optimal joint measurement is hard to build.",
  technicalDefinition: "Lloyd (arXiv:0803.2022) models a single signal photon spread over d modes and entangled with an ancilla, |ψ⟩_SA = d^{−1/2} Σ_k |k⟩_S |k⟩_A, returning with reflectivity η amid thermal noise with b ≪ 1 photons per mode. Entanglement reduces the effective noise from b to b/d, an enhancement of 2^e in effective signal-to-noise ratio for e = log₂ d ebits. Tan et al. (arXiv:0810.0534) treat Gaussian states: M signal–idler mode pairs from spontaneous parametric down-conversion with N_S ≪ 1 photons per mode, target reflectivity κ ≪ 1 and background N_B ≫ 1. The optimal coherent-state transmitter has quantum Chernoff bound Pr(e) ≤ ½ exp[−Mκ N_S(√(N_B+1) − √N_B)²] ≈ ½ exp(−Mκ N_S/4N_B). Quantum illumination's bound is Pr(e) ≤ ½ exp(−Mκ N_S/N_B), a factor of 4 (6 dB) larger exponent; no classical-state transmitter does better than 3 dB below it.",
  analogy: "Finding your own echo in a stadium full of shouting fans. If you shout a random word, it is lost in the noise. If you shout a long random sequence that you also wrote down, you can compare everything you hear against your notebook and pick out the faint echo, because nothing else in the stadium matches your list. Quantum illumination's 'notebook' is the stored idler photon, and its match is stronger than any written list could be.",
  useCases: [
    "Detecting low-reflectivity targets in bright thermal background (quantum radar or lidar concepts)",
    "Sensing in lossy, noisy optical channels where squeezed light loses its advantage",
    "Defeating eavesdropping on a communication link, an application Zhang et al. cite for the same signal–idler correlations",
    "A test case showing that entanglement can help even when it does not survive to the receiver",
  ],
  relatedTerms: [
    { slug: "entanglement", term: "Entanglement" },
    { slug: "quantum-sensing", term: "Quantum Sensing" },
    { slug: "quantum-imaging", term: "Quantum Imaging" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "trace-distance", term: "Trace Distance" },
    { slug: "shot-noise", term: "Shot Noise" },
  ],
  misconceptions: [
    "The advantage does not need entanglement to survive. Tan et al. stress that there is no entanglement between the returned light and the idler, yet the 6 dB advantage remains.",
    "The 2^e factor from Lloyd's first paper is not the Gaussian-state result. Tan et al. call Lloyd's single-photon model restrictive; for realistic thermal noise and SPDC sources the advantage is 6 dB in the error exponent.",
    "Quantum illumination is not a ready-made 'quantum radar'. Zhang et al.'s experiment was optical, used a sub-optimal receiver, and reports a 20% signal-to-noise gain; the paper says no receiver structure is known that realises the optimum measurement.",
    "It does not help when the background is weak. The analysed advantage holds for N_S ≪ 1 and N_B ≫ 1; in Lloyd's 'good regime', where returned photons outnumber noise photons, simply counting photons is already optimal.",
  ],
  comparison: [
    "Quantum illumination vs coherent-state illumination: same mean photon number per mode, but the joint measurement with the idler gives a 4× larger error exponent in the high-noise, low-brightness limit (Tan et al.).",
    "Quantum illumination vs squeezed-light sensing: Zhang et al. note squeezed light is fragile, with a 10 dB lossless advantage dropping to 1 dB at 6 dB loss; quantum illumination keeps its advantage through 14 dB loss and heavy noise.",
    "Quantum illumination vs NOON-state metrology: NOON states give Heisenberg scaling for phase estimation but are destroyed by loss; illumination asks a yes/no detection question and is built for loss.",
    "Optimal vs practical receivers: the OPA receiver used by Zhang et al. is 3 dB below the optimum quantum measurement but still 3 dB above the best classical system in the ideal case, according to the paper.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Proposed", value: "Seth Lloyd, arXiv:0803.2022 (2008)" },
    { label: "Gaussian-state analysis", value: "Tan et al., arXiv:0810.0534 (2008)" },
    { label: "Advantage (ideal, Gaussian)", value: "6 dB in error-probability exponent over coherent states" },
    { label: "Regime", value: "N_S ≪ 1 signal photons per mode, N_B ≫ 1 background, κ ≪ 1" },
    { label: "Experiment", value: "Zhang et al. 2015 (arXiv:1411.5969): 20% SNR gain with 14 dB loss, background 75 dB above the returned probe" },
  ],
  article: [
    {
      h: "Lloyd's single-photon picture",
      p: [
        "Lloyd starts with the simplest case. Send one photon; if the object is there, it returns with probability η, otherwise only thermal noise with b photons per mode arrives. When η > b (his 'good regime'), you simply wait for a photon. When η < b (the 'bad regime'), returned photons are mostly noise, and he estimates that about 8b/η² photons must be sent to decide whether the object is there.",
        "Now entangle the signal photon with an ancilla across d modes, so that the signal's mode is perfectly correlated with the ancilla's mode. A thermal noise photon lands in a random mode and matches the stored ancilla only with probability 1/d. Lloyd shows that the effective noise falls from b to b/d. With e = log₂ d ebits of entanglement, that is the 2^e enhancement in effective signal-to-noise ratio claimed in his abstract.",
        "The model is idealised: one photon at a time, very low noise per detection window (db ≪ 1), and a measurement that projects onto the original entangled state. Lloyd notes in the paper that a treatment with Gaussian states would follow.",
      ],
      formula: [
        "Unentangled, bad regime: ~ 8b / η² photons needed",
        "Entangled: effective noise b → b / d,   d = 2^e",
      ],
    },
    {
      h: "The Gaussian-state result: 6 dB",
      p: [
        "Tan, Erkmen, Giovannetti, Guha, Lloyd, Maccone, Pirandola and Shapiro analysed the realistic version. The transmitter is the signal beam of spontaneous parametric down-conversion, M modes with N_S photons each; the idler is kept. The target has reflectivity κ, and the background is thermal light with N_B photons per mode. They compare it with the best coherent-state (laser) transmitter of the same total energy M N_S.",
        "Using the quantum Chernoff bound, the error probability for deciding 'present' or 'absent' falls exponentially with M. For the coherent state the exponent is κ N_S(√(N_B+1) − √N_B)², about κ N_S/4N_B for large N_B. For quantum illumination it is about κ N_S/N_B: four times larger, which is 6 dB.",
        "They also prove that no classical-state transmitter, including correlated classical signal–idler pairs, can beat the coherent-state bound when N_B ≫ 1, so all classical schemes are at least 3 dB worse than quantum illumination. Their explanation: when N_S ≪ 1, the signal and idler have a cross-correlation far above what classical light allows, and enough of that excess survives the noisy round trip.",
      ],
      formula: [
        "Coherent state: Pr(e) ≤ ½ exp[−M κ N_S (√(N_B+1) − √N_B)²] ≈ ½ exp(−M κ N_S / 4N_B)",
        "Quantum illumination: Pr(e) ≤ ½ exp(−M κ N_S / N_B)",
      ],
      table: {
        head: ["Quantity", "Coherent state", "Quantum illumination"],
        rows: [
          ["Exponent per mode (κ = 0.01, N_S = 0.01, N_B = 20)", "1.22 × 10⁻⁶", "5.0 × 10⁻⁶"],
          ["Modes M for Pr(e) ≤ 10⁻⁶", "≈ 1.08 × 10⁷", "≈ 2.6 × 10⁶"],
          ["Ratio of exponents", "1", "4.10"],
        ],
        caption: "QuantumAtlas calculation from the bounds in Tan et al. The coherent-state exponent uses the exact (√(N_B+1) − √N_B)² form, so the ratio is slightly above 4.",
      },
    },
    {
      h: "An experiment in a noisy, lossy channel",
      p: [
        "Zhang, Mouradian, Wong and Shapiro (arXiv:1411.5969) built an optical version. A broadband SPDC source produced signal and idler beams. The signal passed through a channel with 14 dB of loss into which a strong noise background was injected, 75 dB stronger than the returned probe light, enough to break the entanglement. The idler was stored, and the two were combined in an optical parametric amplifier (OPA) receiver.",
        "They report a 20% signal-to-noise ratio improvement over the optimum classical scheme. The paper is careful about the receiver: the OPA receiver is 3 dB short of the optimum quantum measurement, and no receiver is known that reaches that optimum. With ideal components it would still be 3 dB better than the best classical system of the same probe energy.",
        "The paper contrasts this with squeezed light, whose advantage collapses with loss. A 10 dB enhancement without loss falls to 1 dB with 6 dB of loss. Quantum illumination's resilience is what makes it interesting, even if the absolute gain in this experiment was modest.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How many modes to reach a 10⁻⁶ error probability?",
      setup: "QuantumAtlas calculation from Tan et al.'s bounds. Target reflectivity κ = 0.01, signal N_S = 0.01 photons per mode, background N_B = 20 photons per mode (illustrative values in the regime of the paper).",
      steps: [
        "Coherent-state exponent per mode: κ N_S(√21 − √20)² = 10⁻⁴ × 0.01220 = 1.22 × 10⁻⁶.",
        "Quantum illumination exponent per mode: κ N_S/N_B = 10⁻⁴/20 = 5.0 × 10⁻⁶.",
        "For Pr(e) = 10⁻⁶ we need exponent × M = ln(0.5/10⁻⁶) = 13.1.",
        "Coherent state: M ≈ 1.08 × 10⁷ modes. Quantum illumination: M ≈ 2.6 × 10⁶ modes, about 4.1 times fewer.",
      ],
      result: "Quantum illumination reaches the same confidence with about a quarter of the transmitted modes. QuantumAtlas calculation.",
    },
    {
      title: "Lloyd's noise reduction with numbers",
      setup: "Illustrative QuantumAtlas calculation in Lloyd's model. Reflectivity η = 0.01, thermal noise b = 0.1 photons per detection mode, entanglement over d = 1,024 modes (e = 10 ebits).",
      steps: [
        "Unentangled: η < b, the bad regime. Photons needed ≈ 8b/η² = 8 × 0.1 / 10⁻⁴ = 8,000.",
        "Entangled: effective noise b/d = 0.1/1024 ≈ 9.8 × 10⁻⁵, now below η = 0.01: the good regime.",
        "In the good regime you need about 1/η = 100 photons to see a return.",
        "Ratio ≈ 80. The 2^e = 1,024 factor applies to the effective signal-to-noise ratio, not directly to the photon count.",
      ],
      result: "In this idealised model, entanglement moves detection from the noisy to the clean regime. Illustrative QuantumAtlas calculation.",
    },
    {
      title: "Reading the experiment's decibels",
      setup: "QuantumAtlas calculation from figures in Zhang et al.",
      steps: [
        "14 dB of loss: transmission 10^(−1.4) ≈ 0.040, so 4% of the probe light returns.",
        "Background 75 dB stronger than returned light: a ratio of 10^7.5 ≈ 3.2 × 10⁷.",
        "20% SNR improvement: 10 log₁₀(1.2) ≈ 0.79 dB.",
        "The theoretical gain with the ideal OPA receiver is 3 dB (factor 2); the ideal optimum receiver would give 6 dB (factor 4).",
      ],
      result: "The experiment demonstrated a real but small fraction of the theoretical advantage. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "Convert a 6 dB improvement into a factor.",
      a: "10^0.6 ≈ 3.98, i.e. about 4.",
    },
    {
      q: "In Lloyd's model, entanglement over d = 256 modes reduces the effective noise by what factor? How many ebits is that?",
      a: "By 256, which is e = log₂ 256 = 8 ebits.",
    },
    {
      q: "Why does the idler need to be stored without loss?",
      a: "The joint measurement compares the returned light with the idler; loss in the idler arm reduces the correlation that gives the advantage.",
    },
    {
      q: "For N_B = 100, compute (√(N_B+1) − √N_B)² and compare it with 1/(4N_B).",
      a: "(√101 − 10)² = 0.002488 versus 0.0025: the approximation is good to 0.5%. QuantumAtlas calculation.",
    },
    {
      q: "What is the main practical obstacle named by Zhang et al.?",
      a: "No receiver is known that realises the optimum quantum measurement; their OPA receiver is 3 dB short of it.",
    },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Dictionary: quantum sensing", href: "/dictionary/quantum-sensing" },
  ],
  sources: [
    {
      label: "Lloyd, Quantum illumination, arXiv:0803.2022",
      note: "arXiv abstract page and PDF opened 9 December 2026. Single-photon model, good and bad regimes, 8b/η², noise reduction b → b/d, 2^e enhancement.",
      href: "https://arxiv.org/abs/0803.2022",
    },
    {
      label: "Tan et al., Quantum illumination with Gaussian states, arXiv:0810.0534",
      note: "arXiv abstract page and PDF opened 9 December 2026. Chernoff bounds for coherent-state and QI transmitters, 6 dB advantage, 3 dB classical bound, no entanglement at the receiver.",
      href: "https://arxiv.org/abs/0810.0534",
    },
    {
      label: "Zhang, Mouradian, Wong and Shapiro, Entanglement-enhanced sensing in a lossy and noisy environment, arXiv:1411.5969",
      note: "arXiv abstract page and PDF opened 9 December 2026. 20% SNR gain, 14 dB loss, 75 dB background, OPA receiver 3 dB from optimum, squeezed-light comparison.",
      href: "https://arxiv.org/abs/1411.5969",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Chernoff exponents and mode counts, Lloyd-model photon counts and decibel conversions, computed with NumPy on 9 December 2026.",
    },
  ],
};
