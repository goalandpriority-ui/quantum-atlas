import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const timeCrystal: DictionaryTerm = {
  slug: "time-crystal",
  term: "Time Crystal (Discrete Time Crystal)",
  shortDefinition: "A phase of matter that breaks time-translation symmetry. Wilczek proposed time crystals in 2012; versions in equilibrium were later shown to be impossible, but periodically driven ('Floquet') many-body systems can respond at a multiple of the drive period, most often flipping every two drive cycles, in a way that stays locked even when the drive is imperfect. Such discrete time crystals have been observed with trapped ions and on superconducting quantum processors.",
  category: "Core Principles",
  definition: "An ordinary crystal breaks the continuous symmetry of space: its atoms sit at regular positions even though the laws of physics are the same everywhere. Wilczek's 2012 paper asked whether a closed quantum system could analogously break time-translation symmetry, producing 'spontaneous emergence of a clock within a time-invariant dynamical system'. Later work, cited by Zhang et al., showed that such order cannot exist in the ground state or any thermal-equilibrium state. The idea survived in a different form: the discrete time crystal (DTC). Here a many-body system is driven periodically with period T, for example by a pulse that nearly flips every spin, and the spins respond with period 2T. The key property is robustness. If the flip angle is slightly off, single spins drift out of step, but with strong interactions and disorder (many-body localisation) the response stays locked at exactly 2T. Zhang et al. (2017) observed this in a chain of 10 trapped ytterbium ions over 100 drive periods. Google Quantum AI and collaborators (2021) observed it in 20 superconducting qubits, showed the order holds for generic initial states (eigenstate order), and located the transition to a thermal phase near g_c ≈ 0.84.",
  technicalDefinition: "Floquet unitary of Zhang et al.: U(T) = e^{−iH₃t₃}e^{−iH₂t₂}e^{−iH₁t₁} with H₁ = g(1 − ε)Σσʸᵢ (a π-rotation perturbed by επ), H₂ = Σ Jᵢⱼσˣᵢσˣⱼ (long-range Ising, Jᵢⱼ ∝ J₀/|i − j|^α, α = 1.51), H₃ = Σ Dᵢσˣᵢ (disorder, Dᵢ ∈ [0, W]). Google's circuit: Û_F = e^{−(i/2)πg ΣXᵢ} e^{−(i/4)Σφᵢ ZᵢZᵢ₊₁} e^{−(i/2)Σhᵢ Zᵢ} with φᵢ ∈ [−1.5π, −0.5π] and hᵢ ∈ [−π, π] random; the MBL-DTC phase is g > g_c ≈ 0.84 (their finite-size data give 0.83 ≲ g_c ≲ 0.88). Signature: the autocorrelator A(t) = ⟨Z(0)Z(t)⟩ alternates sign every period with a stable non-zero magnitude, and its Fourier spectrum shows a single sharp peak at half the drive frequency instead of a peak split by 2ε.",
  analogy: "A crowd told to clap on every second beat of a drum. If the drummer's tempo wavers slightly, a single person loses the pattern, but a crowd that listens to each other keeps clapping on every second beat. The crowd's rhythm is a property of the group, not of any one person or of the drum.",
  useCases: [
    "Demonstrating non-equilibrium phases of matter on programmable quantum hardware",
    "Benchmark for quantum processors: long, structured circuits whose ideal output is known",
    "Studying many-body localisation and the transition to thermal behaviour",
    "Testing protocols that separate hardware decoherence from intrinsic thermalisation",
  ],
  relatedTerms: [
    { slug: "eigenstate-thermalization", term: "Eigenstate Thermalization" },
    { slug: "ising-model", term: "Ising Model" },
    { slug: "quantum-phase-transition", term: "Quantum Phase Transition" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "transmon", term: "Transmon" },
    { slug: "quantum-scrambling", term: "Quantum Scrambling" },
    { slug: "decoherence", term: "Decoherence" },
  ],
  misconceptions: [
    "A time crystal is not a perpetual-motion machine. It is driven by an external periodic pulse and does no useful work; the claim is about the pattern of its response.",
    "Equilibrium time crystals are ruled out. What has been observed are discrete time crystals in driven, non-equilibrium systems.",
    "Period doubling alone is not enough. A perfect π-pulse flips any spin every period; the time-crystal property is that the 2T response persists when the pulse is imperfect and the system interacts.",
    "Observations on noisy hardware do not last forever. Decoherence eventually erases the signal; Google's experiment used a time-reversal protocol to separate this decay from intrinsic thermalisation.",
  ],
  comparison: [
    "Time crystal vs spatial crystal: a spatial crystal breaks continuous translation symmetry in space; a DTC breaks the discrete time-translation symmetry of its drive (period T becomes 2T).",
    "DTC vs non-interacting driven spins: without interactions, an imperfect flip makes the response beat with a frequency split by 2ε (Zhang et al.); with interactions and disorder the response locks at exactly 2T.",
    "Eigenstate-ordered DTC vs transient period doubling: Google's paper separates a stable phase, with order in every eigenstate, from transient signals that come from slow or prethermal dynamics starting from special initial states; testing many generic initial states tells them apart.",
    "DTC phase vs thermal phase: in Google's model, for g > g_c ≈ 0.84 the order persists; for g < g_c the system heats up and the autocorrelator decays to zero.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Proposed", value: "Wilczek, 2012 (quantum time crystals)" },
    { label: "First observation", value: "Zhang et al., 10 ¹⁷¹Yb⁺ ions, 100 Floquet periods of ≈ 74–75 µs" },
    { label: "Google 2021", value: "20 transmon qubits; DTC for g > g_c ≈ 0.84 (0.83 ≲ g_c ≲ 0.88)" },
    { label: "Signature", value: "Response at period 2T, robust to pulse errors ε" },
    { label: "Ingredients", value: "Strong periodic drive, interactions, disorder" },
  ],
  article: [
    {
      h: "From Wilczek's question to discrete time crystals",
      p: [
        "Wilczek started from symmetry: time-translation symmetry underlies the conservation of energy, so could it be spontaneously broken, the way crystals break spatial symmetry? His paper argued yes and gave a model. Zhang et al.'s paper summarises what happened next: later analyses concluded that such structures cannot exist in the ground state or any thermal equilibrium state, because equilibrium observables do not change in time.",
        "The way out was to drive the system. A Floquet system has a Hamiltonian that repeats with period T, so its symmetry is discrete: shifting time by T changes nothing. A discrete time crystal breaks this down to 2T (or another multiple): observables repeat only every two drive periods, and the pattern is stable.",
        "Zhang et al. list three required ingredients: a strong drive, interactions and disorder. The drive provides the near-flip; the interactions lock spins together so that errors do not accumulate independently; the disorder, through many-body localisation, stops the drive from heating the system into a featureless state.",
      ],
    },
    {
      h: "Two experiments in numbers",
      p: [
        "Zhang et al. used 10 ytterbium-171 ions in a Paul trap, with qubits in hyperfine clock states separated by 12.642831 GHz. Each Floquet period, of about 74–75 µs, applied a global rotation of π(1 − ε) with ε < 0.15, an Ising interaction with J₀t₂ < 0.04 rad of phase and couplings falling off as 1/|i − j|^1.51, and random fields with Wt₃ = π. Without interactions the Fourier spectrum split into two peaks separated by 2ε; with interactions it merged into one peak at half the drive frequency. At ε = 0.11 the order broke down.",
        "Google's experiment used a chain of 20 transmon qubits on a two-dimensional chip. Their circuit kicks the qubits by πg about x each cycle, with random Ising phases φᵢ and random fields hᵢ realised with continuously tunable CPHASE gates. They tuned g between 0.5 and 1.0, showed period doubling from many different initial bitstrings rather than one special state, and estimated the transition to the thermal phase at 0.83 ≲ g_c ≲ 0.88 from a finite-size analysis.",
        "The two experiments differ in a subtle way that Google's paper stresses: for an MBL DTC near g ≈ 1 the disorder must be in the Ising couplings φᵢ (which are even under the global flip), a condition some earlier experiments did not meet.",
      ],
      table: {
        head: ["", "Zhang et al. (2017)", "Google Quantum AI et al. (2021)"],
        rows: [
          ["Platform", "10 trapped ¹⁷¹Yb⁺ ions", "20 superconducting transmon qubits"],
          ["Drive", "y-rotation by π(1 − ε), ε < 0.15", "x-rotation by πg, g ∈ [0.5, 1.0]"],
          ["Interaction", "Long-range Ising, α = 1.51", "Nearest-neighbour ZZ, random φᵢ ∈ [−1.5π, −0.5π]"],
          ["Disorder", "Random fields, Wt₃ = π", "Random φᵢ and hᵢ ∈ [−π, π]"],
          ["Periods shown", "100", "Long circuits with a time-reversal (echo) protocol"],
          ["Phase boundary", "Order lost by ε = 0.11", "g_c ≈ 0.84 (0.83–0.88)"],
        ],
        caption: "Parameters taken from the two papers (arXiv:1609.08684 and arXiv:2107.13571), opened 10 December 2026.",
      },
    },
    {
      h: "A ten-qubit simulation of Google's circuit",
      p: [
        "We simulated Google's Floquet circuit exactly for a chain of 10 qubits, starting from |0000000000⟩, with φᵢ and hᵢ drawn from the ranges in their paper, and averaged the middle qubit's autocorrelator A(t) = ⟨Z(0)Z(t)⟩ over 40 random instances for 100 cycles. This is a noiseless state-vector simulation, not hardware.",
        "At g = 1 the qubits flip perfectly: A alternates −1, +1 exactly. At g = 0.97 with interactions, A at cycles 1, 2, 10, 33, 34 and 100 was −0.996, 0.991, 0.913, −0.811, 0.813 and 0.863, and the mean |A| over cycles 81–100 was 0.847: the signal still flips every cycle and stays large. With the same g = 0.97 but the Ising interaction switched off (φ = 0), A had dropped to 0.245 at cycle 33 and −0.101 at cycle 100, with mean |A| over the last 20 cycles of 0.117: individual qubits drift out of step. In the thermal regime g = 0.60, A was below 0.01 in magnitude from cycle 10 onwards.",
        "Ten qubits is too few to show a sharp phase transition, and at this size the locked signal would eventually decay over much longer times, but the contrast between the interacting and non-interacting runs at the same g is the core of the time-crystal idea.",
      ],
      table: {
        head: ["Case", "A(10)", "A(33)", "A(100)", "Mean |A|, cycles 81–100"],
        rows: [
          ["g = 1.00, interacting", "1.000", "−1.000", "1.000", "1.000"],
          ["g = 0.97, interacting", "0.913", "−0.811", "0.863", "0.847"],
          ["g = 0.97, no interaction", "0.808", "0.245", "−0.101", "0.117"],
          ["g = 0.60, interacting", "0.004", "−0.005", "−0.003", "0.004"],
        ],
        caption: "QuantumAtlas NumPy state-vector simulation, L = 10, 40 random instances, 10 December 2026. Simulation, not hardware.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Beat period of an imperfect flip without interactions",
      setup: "A single spin is rotated by π(1 − ε) each period with ε = 0.03 and nothing else. How long until its response is out of phase with perfect period doubling?",
      steps: [
        "After n periods the total rotation is nπ(1 − ε) = nπ − nπε.",
        "The error angle nπε reaches π (fully out of phase) when n = 1/ε.",
        "n = 1/0.03 ≈ 33 periods; a full beat cycle takes 2/ε ≈ 67 periods.",
      ],
      result: "About 33 periods. Zhang et al. see this as a Fourier peak split by 2ε; interactions remove the splitting.",
    },
    {
      title: "Total duration of the ion experiment",
      setup: "Zhang et al. ran 100 Floquet periods of about 74.5 µs each. How long is one run?",
      steps: [
        "100 × 74.5 µs = 7,450 µs.",
        "= 7.45 ms.",
      ],
      result: "About 7.5 ms per run, long enough that laser intensity noise (1% rms in the paper) had to be suppressed with a BB1 composite pulse sequence.",
    },
    {
      title: "Reading the phase from g",
      setup: "Google's model has g_c ≈ 0.84. Classify g = 0.97, 0.90, 0.80 and 0.60.",
      steps: [
        "g = 0.97 > 0.84: MBL-DTC.",
        "g = 0.90 > 0.88 (upper estimate): DTC.",
        "g = 0.80 < 0.83 (lower estimate): thermal.",
        "g = 0.60: deep in the thermal phase.",
      ],
      result: "0.97 and 0.90 are time-crystalline; 0.80 and 0.60 thermalise. Values between 0.83 and 0.88 are within the paper's uncertainty.",
    },
  ],
  practice: [
    { q: "What symmetry does a discrete time crystal break?", a: "The discrete time-translation symmetry of its periodic drive: the response repeats every 2T (or nT) instead of every T." },
    { q: "Why are interactions essential?", a: "They lock spins together so that pulse errors do not make each spin drift at its own rate; without them the response beats." },
    { q: "What role does disorder play?", a: "Through many-body localisation it prevents the drive from heating the system to a featureless state." },
    { q: "How many ions did Zhang et al. use?", a: "10 ytterbium-171 ions." },
    { q: "What is the estimated critical value in Google's experiment?", a: "g_c ≈ 0.84, with finite-size data giving 0.83 ≲ g_c ≲ 0.88." },
  ],
  tryIt: [
    { label: "Eigenstate thermalization: why most systems heat up", href: "/dictionary/eigenstate-thermalization" },
    { label: "Ising model", href: "/dictionary/ising-model" },
    { label: "Trapped-ion qubits", href: "/dictionary/trapped-ion-qubit" },
  ],
  sources: [
    {
      label: "Wilczek, Quantum Time Crystals, arXiv:1202.2539",
      note: "arXiv abstract page and PDF opened 10 December 2026. Original proposal and motivation from time-translation symmetry.",
      href: "https://arxiv.org/abs/1202.2539",
    },
    {
      label: "Zhang et al., Observation of a Discrete Time Crystal, arXiv:1609.08684",
      note: "arXiv abstract page and PDF opened 10 December 2026. Floquet Hamiltonian, 10 Yb⁺ ions, 12.642831 GHz, period 74–75 µs, 100 periods, ε < 0.15, α = 1.51, Wt₃ = π, breakdown at ε = 0.11, equilibrium no-go statement.",
      href: "https://arxiv.org/abs/1609.08684",
    },
    {
      label: "Google Quantum AI and collaborators, Observation of Time-Crystalline Eigenstate Order on a Quantum Processor, arXiv:2107.13571",
      note: "arXiv abstract page and PDF opened 10 December 2026. Floquet circuit (Eq. 1), L = 20, parameter ranges, g_c ≈ 0.84 and 0.83 ≲ g_c ≲ 0.88, φ-disorder requirement.",
      href: "https://arxiv.org/abs/2107.13571",
    },
    {
      label: "QuantumAtlas calculation",
      note: "10-qubit state-vector simulation of Google's Floquet circuit (40 instances, 100 cycles) and beat-period arithmetic, computed with NumPy on 10 December 2026. Simulation, not hardware.",
    },
  ],
};
