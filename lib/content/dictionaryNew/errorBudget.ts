import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy, Stim and PyMatching on 9 Dec 2026.
export const errorBudget: DictionaryTerm = {
  slug: "error-budget",
  term: "Error Budget",
  shortDefinition: "A breakdown of a quantum device's total error, or a logical qubit's error rate, into the contributions of each error source (two-qubit gates, measurement, idling, leakage and so on), used to decide which improvement pays off most.",
  category: "Error Correction",
  definition: "A logical qubit fails because of many small physical imperfections acting together. An error budget asks how much each of them contributes. The answer guides engineering: if two-qubit gates cause most of the logical errors, improving readout will barely help. Budgets come in two flavours. A bottom-up budget lists measured physical error rates for each operation and counts how often each operation occurs. A model-based budget goes further: it simulates the error-correction circuit with a noise model fitted to the device, then turns each error source off or up in turn and watches how the logical error rate responds. Large experiments now publish such budgets alongside their headline results. At the algorithm level the same word is used for the opposite task, dividing an allowed overall failure probability among logical qubits, magic-state factories and decoding, which then sets the code distance.",
  technicalDefinition: "For small physical error rates the logical error per round ε_L can be written approximately as a function of component error rates p_i (CZ or CNOT, single-qubit gates, measurement, reset, idle, leakage). A linearised budget assigns each component a share ∂ε_L/∂p_i · p_i / ε_L, but because ε_L ∝ (Σ w_i p_i)^{(d+1)/2} near the leading order, contributions are not additive: removing two sources at once reduces ε_L by more than the sum of separate removals predicts. Model-based budgets therefore use simulations, often with Stim and a matching decoder, in which each source is varied with the others held fixed. Experimental budgets also attribute residual error to effects outside the model, such as leakage, crosstalk or rare correlated events. At the algorithm level, an error budget fixes the total failure probability δ and allocates δ_mem + δ_fact + δ_dec = δ, which with the logical error scaling ε_L(d) determines the distance d.",
  analogy: "A household budget: you list where the money goes each month. Cutting a small expense by half saves little; the big line item, rent or a loan, is where change matters. An error budget shows which line item is the rent.",
  useCases: [
    "Deciding which hardware improvement to prioritise",
    "Checking that a noise model explains an experiment's logical error rate",
    "Spotting error sources outside the model (leakage, correlated events)",
    "Setting code distance for an algorithm with a target failure probability",
  ],
  relatedTerms: [
    { slug: "circuit-level-noise", term: "Circuit-Level Noise" },
    { slug: "logical-error-rate", term: "Logical Error Rate" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "measurement-error", term: "Measurement Error" },
    { slug: "correlated-errors", term: "Correlated Errors" },
    { slug: "pseudo-threshold", term: "Pseudo-Threshold" },
  ],
  misconceptions: [
    "A budget's percentages need not add up to 100%. Error contributions interact, so 'removing' each source separately over-counts.",
    "The largest physical error rate is not always the largest contribution. What matters is rate × number of occurrences × how badly each fault propagates.",
    "A budget is not just bookkeeping. Without a matching model, an unexplained remainder may hide a missing error mechanism.",
    "Algorithm budgets are not the same as device budgets. One divides an allowed failure among parts of a computation; the other attributes measured errors to physical causes.",
  ],
  comparison: [
    "Error budget versus gate fidelity: fidelity measures one operation; the budget weighs all operations by how they affect the logical qubit.",
    "Bottom-up versus model-based budgets: bottom-up counts operations and rates; model-based simulates the full circuit and decoder.",
    "Device versus algorithm budget: the device budget explains ε_L; the algorithm budget chooses the ε_L needed.",
    "Error budget versus Λ: Λ summarises how fast errors fall with distance; the budget explains why Λ has its value.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Main tool", value: "Simulate, vary one source at a time, compare" },
    { label: "Interaction", value: "Contributions are not additive" },
    { label: "Reported d = 7 result (Google, 2024)", value: "0.143% error per cycle, Λ = 2.14" },
    { label: "Typical dominant term", value: "Two-qubit gates (in uniform-noise simulations)" },
  ],
  article: [
    {
      h: "One knob at a time",
      p: [
        "The cleanest way to build a budget is to simulate. Start with a noise model in which every component has its measured rate, compute the logical error rate, then change one component and recompute. The table below does this for a distance-5 rotated surface code with every component at 0.2%. Turning off gate errors removes 96% of the logical error, turning off idling removes 55%, reset 28% and measurement 24%. These add up to more than 200%, which is not a mistake: the logical error grows faster than linearly in the total physical error, so every source makes the others worse.",
        "Budgets are also a test of understanding. Google Quantum AI reported in 2022 that it could model its surface-code experiment accurately and extract error budgets that highlight the biggest challenges for future systems. When a model's prediction falls short of the measured logical error rate, the gap points to something missing, such as leakage or correlated events.",
      ],
      formula: [
        "Share_i ≈ (∂ε_L/∂p_i) · p_i / ε_L  (linearised; not additive)",
        "ε_L ∝ (Σ_i w_i p_i)^{(d+1)/2} at leading order",
        "Algorithm: δ_mem + δ_fact + δ_dec ≤ δ_total",
      ],
    },
    {
      h: "Distance-5 surface code budget (QuantumAtlas simulation)",
      table: {
        head: ["Change from baseline (all sources 0.2%)", "Logical error per round", "Change"],
        rows: [
          ["Baseline", "2.20 × 10⁻⁴", "—"],
          ["Gate errors doubled", "8.46 × 10⁻⁴", "+285%"],
          ["Idle errors doubled", "3.67 × 10⁻⁴", "+67%"],
          ["Reset errors doubled", "2.58 × 10⁻⁴", "+17%"],
          ["Measurement errors doubled", "2.46 × 10⁻⁴", "+12%"],
          ["Gate errors removed", "8.4 × 10⁻⁶", "−96%"],
          ["Idle errors removed", "9.9 × 10⁻⁵", "−55%"],
          ["Reset errors removed", "1.59 × 10⁻⁴", "−28%"],
          ["Measurement errors removed", "1.67 × 10⁻⁴", "−24%"],
        ],
        caption: "Rotated memory-Z experiment, 5 rounds, uniform depolarising gate noise, Stim 1.16 + PyMatching 2.4, 1,000,000 shots per row, seed 2026. Real devices have non-uniform rates, so their budgets differ.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Which improvement buys the most?",
      setup: "From the table, an engineering team can either halve gate errors or halve measurement errors. Use the 'doubled' rows as a guide to sensitivity at the baseline.",
      steps: [
        "Doubling gate errors multiplies ε_L by 3.85; doubling measurement errors by 1.12",
        "By the same sensitivity, halving gate errors should cut ε_L by roughly a factor of 3 to 4, halving measurement errors by about 10%",
        "Each round has 80 CNOTs and 24 Hadamards (all gate locations) but only 24 ancilla measurements, and a CNOT fault can spread to two qubits",
      ],
      result: "In this model, gate quality is the lever. The ranking can flip on real hardware where measurement error is several times the gate error, which is why budgets are built from measured rates, not uniform guesses.",
    },
    {
      title: "Why the shares exceed 100%",
      setup: "Removing gate, idle, reset and measurement errors one at a time cuts ε_L by 96%, 55%, 28% and 24%. Explain why these do not add up to 100%.",
      steps: [
        "At leading order ε_L ∝ (Σ w_i p_i)³ for d = 5",
        "Removing a source with weight share f lowers ε_L by 1 − (1 − f)³, which exceeds f",
        "Example: a source with 25% of the weighted total gives 1 − 0.75³ = 58% reduction on its own",
      ],
      result: "Because the logical error depends on a power of the total, each source amplifies the others. Budgets should be read as 'what happens if we change this', not as slices of a pie.",
    },
    {
      title: "From budget to distance",
      setup: "Google Quantum AI reported 0.143% logical error per cycle at d = 7 and Λ = 2.14 per distance step of 2. Assuming Λ stays constant (an extrapolation, not a result of the paper), find the distance for 10⁻⁶ per cycle and the rotated-surface-code qubit count 2d² − 1.",
      steps: [
        "ε_L(d) = 0.00143 / 2.14^{(d − 7)/2}",
        "d = 25: 1.5 × 10⁻⁶; d = 27: 7.1 × 10⁻⁷",
        "So d = 27, with 2 × 27² − 1 = 1,457 physical qubits per logical qubit",
      ],
      result: "With Λ ≈ 2, every factor of 10 in logical error costs about six more distance steps. An error budget that shows how to double Λ, by cutting the dominant source, would roughly halve the required distance.",
    },
    {
      title: "An algorithm-level budget",
      setup: "A computation may fail with total probability 1%. Allocate 0.5% to logical memory errors, 0.4% to magic-state errors and 0.1% to decoder failures. With 10⁸ logical qubit-rounds and 10⁶ T states, find the per-unit targets.",
      steps: [
        "Memory: 0.005 / 10⁸ = 5 × 10⁻¹¹ per logical qubit-round",
        "Magic states: 0.004 / 10⁶ = 4 × 10⁻⁹ per T state",
        "Decoder: 0.001 spread over the whole run, a separate engineering requirement",
      ],
      result: "Different parts of the machine get different targets. The memory target sets the code distance, the magic-state target sets the factory or cultivation protocol, and moving budget between them is a design trade-off.",
    },
  ],
  practice: [
    { q: "Why can budget shares add up to more than 100%?", a: "The logical error grows faster than linearly in the total physical error, so sources interact." },
    { q: "Dominant contributor in the simulated d = 5 surface code?", a: "Gate errors." },
    { q: "What does a gap between modelled and measured logical error suggest?", a: "A missing error mechanism, such as leakage or correlated events." },
    { q: "Qubits in a d = 27 rotated surface code?", a: "2 × 27² − 1 = 1,457." },
    { q: "Per-T-state target if 0.4% failure is shared over 10⁶ T states?", a: "4 × 10⁻⁹." },
    { q: "If Λ = 2.14, how much does each distance step of 2 reduce ε_L?", a: "By a factor of 2.14." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Dictionary: logical error rate", href: "/dictionary/logical-error-rate" },
    { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
  ],
  sources: [
    { label: "Google Quantum AI (R. Acharya et al.), “Suppressing quantum errors by scaling a surface code logical qubit”, Nature 614, 678 (2023)", note: "arXiv abstract page and PDF author line opened 9 December 2026. Error budgets extracted from a device model.", href: "https://arxiv.org/abs/2207.06431" },
    { label: "Google Quantum AI (R. Acharya et al.), “Quantum error correction below the surface code threshold”, Nature 638, 920 (2025)", note: "arXiv abstract page and PDF author line opened 9 December 2026. Source of 0.143% per cycle and Λ = 2.14.", href: "https://arxiv.org/abs/2408.13687" },
    { label: "C. Gidney, “Stim: a fast stabilizer circuit simulator”, Quantum 5, 497 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2103.02202" },
    { label: "QuantumAtlas simulation", note: "Stim 1.16 and PyMatching 2.4, distance-5 rotated surface code, 1,000,000 shots per setting, seed 2026, run 9 December 2026." },
  ],
};
