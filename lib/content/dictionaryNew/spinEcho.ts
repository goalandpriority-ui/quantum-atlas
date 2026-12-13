import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const spinEcho: DictionaryTerm = {
  slug: "spin-echo",
  term: "Spin Echo",
  shortDefinition: "A refocusing technique in which a π pulse halfway through a free evolution reverses accumulated phase errors, so static frequency offsets cancel and coherence reappears; it measures T2 and is the simplest form of dynamical decoupling.",
  category: "Core Principles",
  definition: "Erwin Hahn discovered the spin echo in 1950 while working with nuclear spins. Spins in a sample precess at slightly different rates, so after a superposition is created their phases fan out and the total signal disappears. Hahn found that a strong pulse applied after a time τ flips every spin's phase, so the fast ones are now behind and the slow ones ahead. After another time τ they all line up again and the signal comes back: the echo. For a single qubit, the same trick removes the effect of a frequency error that stays constant during a run. Spin echoes are used to measure T2, to protect idle qubits, and as the building block of CPMG and other dynamical-decoupling sequences. They are also the basis of MRI contrast.",
  technicalDefinition: "The Hahn echo sequence is π/2 – τ – π – τ – π/2. For a frequency offset δ(t), the phase at the end is φ = ∫₀^τ δ(t)dt − ∫_τ^{2τ} δ(t)dt. A constant δ cancels exactly. For a slow linear drift δ(t) = δ₀ + at, the residual is φ = −aτ². More generally, the echo acts as a filter on the noise spectrum S(ω), with filter function |F(ωt)|² that suppresses low frequencies; coherence decays as exp(−χ) with χ = ∫ S(ω)|F(ω)|²dω/ω² (up to convention-dependent factors). The CPMG sequence with N equally spaced π pulses moves the filter passband to higher frequency, suppressing slow noise more strongly. The decay time of the echo signal defines T2 (echo).",
  analogy: "Runners of different speeds start together and spread out around a track. At the halfway time a whistle tells everyone to turn round and run back at the same speed. The fastest runners, who went furthest, have the furthest to come back, and everyone arrives at the start line together. The whistle is the π pulse; the regrouping is the echo.",
  useCases: [
    "Measuring T2 separately from static inhomogeneity (T2*)",
    "Protecting idle qubits in algorithms (dynamical decoupling)",
    "NMR and MRI signal acquisition",
    "Noise spectroscopy: mapping the frequency content of qubit noise",
  ],
  relatedTerms: [
    { slug: "ramsey-interferometry", term: "Ramsey Interferometry" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "coherence-time", term: "Coherence Time" },
    { slug: "rabi-oscillation", term: "Rabi Oscillation" },
    { slug: "spin-qubit", term: "Spin Qubit" },
  ],
  misconceptions: [
    "An echo does not remove all dephasing. Noise that changes during the sequence is only partly cancelled, and T1 decay is not refocused at all.",
    "An echo does not reverse time. It reverses the sign of the accumulated phase for static errors; random fast fluctuations remain.",
    "More π pulses are not always better. Each pulse adds its own error, and pulse errors can accumulate in long sequences unless the sequence is designed to be robust.",
  ],
  comparison: [
    "Spin echo versus Ramsey: Ramsey keeps static offsets (measures T2*); echo cancels them (measures T2).",
    "Hahn echo versus CPMG: Hahn has one π pulse; CPMG has many, filtering slower noise more strongly and usually giving longer coherence.",
    "Spin echo versus error correction: echoes suppress slow, correlated noise without extra qubits; error correction handles arbitrary errors but needs redundancy.",
    "Spin echo versus composite pulses: echoes fix errors from free evolution; composite pulses fix errors in the pulses themselves.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Sequence", value: "π/2 — τ — π — τ — π/2" },
    { label: "Cancels", value: "Frequency offsets constant during the run" },
    { label: "Linear-drift residual", value: "φ = aτ² (in magnitude)" },
    { label: "Discovered", value: "E. L. Hahn, 1950" },
  ],
  article: [
    {
      h: "Why the phase cancels",
      p: [
        "During the first wait, a spin with offset δ gains phase δτ. The π pulse maps the Bloch vector's phase φ to −φ. During the second wait the spin gains δτ again, so the total is −δτ + δτ = 0. Every spin, whatever its δ, ends with zero phase at 2τ, so an ensemble refocuses completely, and a single qubit with an unknown but constant offset ends exactly where it would with δ = 0.",
        "The cancellation is exact only for noise that is constant over the sequence. Noise that fluctuates on the timescale of τ leaves a residual random phase. This makes the echo a frequency filter: it blocks slow noise and passes noise near 1/(2τ). Repeating the idea with N pulses (CPMG) narrows and shifts that window. By varying τ and N, experiments reconstruct the noise spectrum of the qubit's environment, a technique known as noise spectroscopy.",
      ],
      formula: [
        "φ = ∫₀^τ δ(t) dt − ∫_τ^{2τ} δ(t) dt",
        "Constant δ:  φ = 0",
        "Linear drift δ = δ₀ + at:  |φ| = aτ²",
      ],
    },
    {
      h: "Simulated coherence after 40 µs of correlated noise",
      table: {
        head: ["Sequence", "π pulses", "Remaining coherence"],
        rows: [
          ["Ramsey", "0", "< 0.01"],
          ["Hahn echo", "1", "0.48"],
          ["CPMG-4", "4", "0.95"],
          ["CPMG-8", "8", "0.99"],
        ],
        caption: "QuantumAtlas simulation (20,000 noise runs): Ornstein–Uhlenbeck frequency noise with standard deviation 20 kHz and correlation time 100 µs, ideal instantaneous pulses.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Echo versus Ramsey under slow correlated noise",
      setup: "A qubit's frequency wanders as Ornstein–Uhlenbeck noise with standard deviation 20 kHz and correlation time 100 µs. Compare Ramsey, Hahn echo and CPMG with 4 and 8 pulses over a total time of 40 µs (simulation with 20,000 noise runs).",
      steps: [
        "Ramsey: the phase spread is about 2π × 20 kHz × 40 µs ≈ 5 rad, so coherence falls below 0.01 (the simulation's noise floor)",
        "Hahn echo: the slow part cancels; coherence 0.48",
        "CPMG-4: 0.95",
        "CPMG-8: 0.99",
      ],
      result: "For noise that changes slowly compared with the pulse spacing, each extra refocusing pulse removes more of it. The numbers come from the site's own simulation with ideal pulses; real pulses add errors that limit how many are useful.",
    },
    {
      title: "Residual phase from a drifting frequency",
      setup: "A qubit's frequency drifts linearly at a rate of 2π × 1 kHz per millisecond (a = 2π × 10⁶ rad/s²). Find the residual phase after a Hahn echo with τ = 50 µs.",
      steps: [
        "Phase in first half: δ₀τ + aτ²/2; in second half: δ₀τ + 3aτ²/2",
        "Difference: aτ² = 2π × 10⁶ × (50 × 10⁻⁶)² = 0.0157 rad",
        "Without the echo, the δ₀ part (which could be many radians) would remain",
      ],
      result: "The echo removes the constant offset completely and leaves only 0.016 rad from the drift: about 0.006% population error. Linear drift is the first thing a single echo cannot cancel; adding a second π pulse can remove it too.",
    },
    {
      title: "Refocusing an inhomogeneous ensemble",
      setup: "An ensemble of spins has a Gaussian spread of frequencies with σ_f = 50 kHz (static). Find the Ramsey signal after 10 µs and the echo signal at 2τ = 10 µs.",
      steps: [
        "Ramsey: exp(−(2π × 50 × 10³ × 10 × 10⁻⁶)²/2) = exp(−4.93) = 0.0072",
        "Echo: every spin's phase cancels exactly, so the signal returns to 1 (ignoring other decay)",
      ],
      result: "The ensemble signal vanishes within microseconds and comes back in full at the echo. This is what Hahn saw in 1950 and why NMR and MRI measure echoes rather than free-induction decay alone.",
    },
    {
      title: "Echo as a protective gate in a circuit",
      setup: "A qubit must idle for 2 µs while others are being operated. Its frequency has a static offset of 30 kHz, unknown from run to run. Compare doing nothing with inserting X – idle – X (an echo).",
      steps: [
        "No echo: phase error up to 2π × 30 kHz × 2 µs = 0.377 rad, i.e. a Z-rotation error",
        "Echo: an X gate at the 1 µs midpoint and another X at the end; the static phase cancels and the qubit ends in its original frame",
        "Cost: two extra single-qubit gates, each with error perhaps 10⁻⁴ to 10⁻³",
      ],
      result: "A 0.38 rad coherent phase error is far worse than two extra gates. Compilers on several platforms insert such echoes automatically into idle periods, a simple form of dynamical decoupling.",
    },
  ],
  practice: [
    { q: "What does a Hahn echo measure?", a: "T2 (echo), with static offsets removed." },
    { q: "Residual echo phase for a perfectly constant offset?", a: "Zero." },
    { q: "Residual phase for a linear drift with rate a?", a: "aτ² in magnitude." },
    { q: "Does an echo undo T1 relaxation?", a: "No." },
    { q: "What does CPMG add to a Hahn echo?", a: "More equally spaced π pulses, filtering slow noise more strongly." },
    { q: "Who discovered the spin echo?", a: "Erwin Hahn, in 1950." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: coherence time", href: "/dictionary/coherence-time" },
  ],
  sources: [
    { label: "E. L. Hahn, “Spin echoes”, Physical Review 80, 580 (1950)", note: "Opened 12 Dec 2026. Abstract page: pulses applied to spins produce spontaneous echo signals at times set by the pulse sequence.", href: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.80.580" },
    { label: "A. M. Souza, G. A. Álvarez and D. Suter, “Robust dynamical decoupling”, arXiv:1110.6334 (DOI 10.1098/rsta.2011.0355)", note: "Opened 13 Dec 2026. Section III: CPMG protects states along its pulse axis but pulse errors build up quickly for perpendicular states, while XY-4 cancels pulse errors partly for any initial state; Section IV: UDD uses uneven spacings, and the 20-pulse KDD cycle performed best.", href: "https://arxiv.org/abs/1110.6334" },
    { label: "L. Viola, E. Knill and S. Lloyd, “Dynamical decoupling of open quantum systems”, arXiv:quant-ph/9809071 (DOI 10.1103/PhysRevLett.82.2417)", note: "Opened 13 Dec 2026. Proposes a dynamical method that filters out unwanted system–environment interactions, even when they are not fully known.", href: "https://arxiv.org/abs/quant-ph/9809071" },
    { label: "QuantumAtlas simulation", note: "Ornstein–Uhlenbeck noise simulation (20,000 runs, ideal pulses) and other numbers computed in NumPy on 9 December 2026. This is a simulation, not hardware data." },
  ],
};
