import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const processFidelity: DictionaryTerm = {
  slug: "process-fidelity",
  term: "Process Fidelity",
  shortDefinition: "A number between 0 and 1 that says how closely an actual quantum operation matches an ideal one, computed as the overlap of their Choi states (equivalently, the entanglement fidelity). For a d-dimensional gate it converts to the average gate fidelity reported by randomized benchmarking via F_avg = (d·F_pro + 1)/(d + 1).",
  category: "Benchmarks & Metrics",
  definition: "When an experiment reports '99% fidelity' for a gate, it may mean one of two related numbers. The average gate fidelity is the overlap between the actual and ideal output state, averaged over all pure input states. The process fidelity (also called entanglement fidelity, or J fidelity in the terminology of Gilchrist, Langford and Nielsen) instead imagines the gate acting on half of a maximally entangled pair and asks how close the resulting two-system state is to the ideal one. The two are linked by a simple formula, so either can be quoted, but the process fidelity is always the smaller of the two, which matters when comparing numbers from different papers. Process fidelity is easy to compute from a process matrix or Choi matrix, can be estimated without full tomography, and bounds the average error probability of a computation. Its main weakness, pointed out by Gilchrist and colleagues, is that it says nothing about the worst-case error.",
  technicalDefinition: "For a channel E and a target unitary U on dimension d, let |φ⟩ = Σ_i |ii⟩/√d. The process (entanglement) fidelity is F_pro(E, U) = ⟨φ_U|(I ⊗ E)(|φ⟩⟨φ|)|φ_U⟩ with |φ_U⟩ = (I ⊗ U)|φ⟩; equivalently F_pro = tr(χ_U χ_E) for process matrices in a common basis. Gilchrist et al. (quant-ph/0408063) give an experimental formula F_pro = (1/d³) Σ_k tr(σ_k E(ρ_k)) for a suitable spanning set of inputs ρ_k and observables σ_k, needing between d² and 2d² measurement settings. The average gate fidelity is F_avg = (d·F_pro + 1)/(d + 1) (Horodecki et al.; simplified proof in Nielsen, quant-ph/0205035), and Gilchrist et al. show the average error probability of a function computation satisfies p_e ≤ 1 − F_pro.",
  analogy: "Testing a postal service by sending one half of a pair of matching tickets and checking whether it still matches the half you kept. If the two halves still match perfectly, every possible letter would have arrived intact. The fraction of mismatches is a summary of how well the service treats letters on average, but it will not reveal that one particular address always gets lost.",
  useCases: [
    "Reporting the quality of a gate reconstructed by process tomography",
    "Converting between process fidelity and the average gate fidelity measured by randomized benchmarking",
    "Estimating gate quality from a reduced set of input states and measurements without full tomography",
    "Comparing a simulated noise model with an ideal gate during design",
  ],
  relatedTerms: [
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "quantum-state-fidelity", term: "Quantum State Fidelity" },
    { slug: "diamond-norm", term: "Diamond Norm" },
    { slug: "choi-matrix", term: "Choi Matrix" },
    { slug: "quantum-process-tomography", term: "Quantum Process Tomography" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
  ],
  misconceptions: [
    "Process fidelity and average gate fidelity are not the same number. For one qubit a process fidelity of 0.99 corresponds to an average fidelity of 0.9933.",
    "A high process fidelity does not bound the worst-case error well. Gilchrist et al. note it relates only to average-case error probability; worst-case measures such as the diamond norm can be much larger for coherent errors.",
    "Process fidelity does not need full process tomography. Gilchrist et al.'s formula uses d² to 2d² measurement settings instead of the d⁴ averages needed in general.",
    "Some papers use 'gate fidelity' loosely for either quantity. Check which one, and the dimension, before comparing two reported numbers.",
  ],
  comparison: [
    "Process fidelity vs average gate fidelity: F_avg = (dF_pro + 1)/(d + 1); process infidelity is (d + 1)/d times the average infidelity.",
    "Process fidelity vs diamond distance: process fidelity is an average-case overlap; the diamond distance is a worst case that can be far larger for unitary errors.",
    "Process fidelity vs state fidelity: state fidelity compares two states; process fidelity is the state fidelity of the Choi states of two channels.",
    "J fidelity vs S fidelity (Gilchrist et al.): the S (stabilized) fidelity minimises over inputs and bounds worst-case errors; it needs numerical optimisation and full tomography.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Definition", value: "Overlap of the Choi states of the actual and ideal operation (entanglement fidelity)" },
    { label: "Link to average fidelity", value: "F_avg = (d·F_pro + 1)/(d + 1)" },
    { label: "Operational meaning", value: "Average error probability p_e ≤ 1 − F_pro (Gilchrist et al.)" },
    { label: "Measurement cost", value: "Between d² and 2d² settings with the simplified formula" },
    { label: "Recommendation", value: "Gilchrist et al. prefer the S distance and S fidelity for worst-case guarantees" },
  ],
  article: [
    {
      h: "Two fidelities and how they relate",
      p: [
        "Average gate fidelity averages the overlap ⟨ψ|U†E(ψ)U|ψ⟩ over all pure inputs ψ. Process fidelity instead prepares the maximally entangled state of the system and an equal-sized partner, applies E to the system only, and measures the overlap with the ideal entangled output. Horodecki and colleagues showed that the two are related by F_avg = (dF_pro + 1)/(d + 1); Nielsen gave a short proof and a formula for F_avg in terms of how E acts on a unitary operator basis, F_avg = [Σ_j tr(U U_j† U† E(U_j)) + d²]/[d²(d + 1)].",
        "Because of the formula, process infidelity is always larger: 1 − F_pro = (d + 1)/d × (1 − F_avg), a factor 1.5 for one qubit and 1.25 for two qubits. Reporting the larger fidelity is not dishonest, but a comparison across papers must use the same one.",
      ],
      formula: ["F_pro = ⟨φ_U| (I ⊗ E)(|φ⟩⟨φ|) |φ_U⟩", "F_avg = (d·F_pro + 1)/(d + 1)", "Qubit: F_avg = ½ + (1/12) Σ_(j=x,y,z) tr(Uσ_jU† E(σ_j))"],
    },
    {
      h: "Gilchrist, Langford and Nielsen's criteria",
      p: [
        "Gilchrist, Langford and Nielsen asked which single number experimenters should report when comparing a real process with an ideal one. They proposed six criteria: it should be a metric (or give rise to one), be easy to calculate, be easy to measure, have a physical interpretation, be stable when an unaffected system is added, and obey a chaining rule so that the error of a sequence is at most the sum of the errors. They examined four measures that pass the stability and chaining tests: the J distance and J fidelity, built on the Jamiołkowski (Choi) state, and the S distance and S fidelity, stabilized by optimising over inputs with an ancilla.",
        "The J fidelity, which is the process fidelity, is the simplest to calculate and measure but has the weakest interpretation: it bounds only the average error probability of a computation, and only when the ideal computation never errs. The authors judged it of particular interest for early, proof-of-principle experiments and expected better-behaved measures to supersede it; they recommended the S distance and S fidelity, which bound worst-case error probabilities, as the best basis for comparison.",
      ],
      table: {
        head: ["Measure", "Formula", "Measurement", "Bounds"],
        rows: [
          ["J fidelity (process fidelity)", "Simple closed form", "d² to 2d² settings", "Average error probability"],
          ["J distance", "From process matrix", "Full tomography", "Average error probability"],
          ["S fidelity", "Convex optimisation", "Full tomography", "Worst-case error probability"],
          ["S distance", "Convex optimisation", "Full tomography", "Worst-case error probability"],
        ],
        caption: "Summary of the four measures in Gilchrist, Langford and Nielsen, quant-ph/0408063, Section VI.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Amplitude damping during a gate",
      setup: "A qubit with T₁ = 100 µs undergoes a 50 ns gate. Treat the decay as amplitude damping with γ = 1 − e^(−t/T₁), and compute process and average fidelity. Repeat for a much stronger γ = 0.01.",
      steps: [
        "γ = 1 − e^(−0.05/100) = 5.0 × 10⁻⁴.",
        "With Kraus operators K₀ = diag(1, √(1 − γ)) and K₁ = √γ|0⟩⟨1|, F_pro = Σ|tr K_i|²/d² = ¼(1 + √(1 − γ))², since tr K₁ = 0. This gives F_pro = 0.99975.",
        "F_avg = (2 × 0.99975 + 1)/3 = 0.99983.",
        "For γ = 0.01: F_pro = 0.99499 and F_avg = 0.99666.",
      ],
      result: "Process infidelity 2.5 × 10⁻⁴ corresponds to average infidelity 1.7 × 10⁻⁴, a factor of 1.5. The T₁ and gate time are illustrative; QuantumAtlas calculation, checked by computing the Choi state numerically.",
    },
    {
      title: "Depolarizing vs coherent error",
      setup: "Compare a depolarizing channel E(ρ) = (1 − p)ρ + p·I/2 with p = 0.01, and a Z rotation error of θ = 0.05 rad.",
      steps: [
        "Depolarizing: F_pro = 1 − 3p/4 = 0.9925; F_avg = 0.9950.",
        "Rotation: F_pro = cos²(θ/2) = 0.99938; F_avg = 0.99958.",
        "Diamond distances: depolarizing 3p/4 = 0.0075; rotation sin(θ/2) = 0.025.",
      ],
      result: "The rotation has the higher process fidelity but the larger worst-case error, which is the weakness Gilchrist et al. point out. QuantumAtlas calculation; noise strengths are illustrative.",
    },
    {
      title: "Converting a reported number",
      setup: "Paper A reports a two-qubit gate with process fidelity 0.99; paper B reports average gate fidelity 0.992 for a similar gate. Which is better?",
      steps: [
        "Convert A to average fidelity with d = 4: (4 × 0.99 + 1)/5 = 0.992.",
        "Both gates have average fidelity 0.992.",
        "Average infidelity 0.008 corresponds to process infidelity (5/4)(0.008) = 0.010.",
      ],
      result: "The two reports describe the same quality; without conversion A would look worse. Illustrative values; QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "A single-qubit gate has process fidelity 0.997. What is its average gate fidelity?", a: "(2 × 0.997 + 1)/3 = 0.998." },
    { q: "For two qubits, average fidelity 0.995. What is the process fidelity?", a: "F_pro = ((d + 1)F_avg − 1)/d = (5 × 0.995 − 1)/4 = 0.99375." },
    { q: "What does Gilchrist et al.'s inequality p_e ≤ 1 − F_pro say?", a: "The average probability of error in a function computation that is error-free in the ideal case is at most the process infidelity." },
    { q: "Why might a process fidelity of 0.999 still be worrying for fault tolerance?", a: "It only constrains the average case; a coherent error can give a worst-case error far larger than 0.001." },
    { q: "Which measures did Gilchrist et al. consider best, and why?", a: "The S distance and S fidelity, because they bound worst-case error probabilities." },
  ],
  tryIt: [
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
  ],
  sources: [
    { label: "A. Gilchrist, N. K. Langford, M. A. Nielsen, “Distance measures to compare real and ideal quantum processes”, arXiv:quant-ph/0408063", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the six criteria, the four measures, the simplified F_pro formula and measurement counts, the inequality p_e ≤ 1 − F_pro and the recommendation.", href: "https://arxiv.org/abs/quant-ph/0408063" },
    { label: "M. A. Nielsen, “A simple formula for the average gate fidelity of a quantum dynamical operation”, arXiv:quant-ph/0205035", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the average-fidelity formula, the qubit form and the simplified proof of the Horodecki relation.", href: "https://arxiv.org/abs/quant-ph/0205035" },
    { label: "QuantumAtlas calculation", note: "Choi-state fidelities for amplitude damping, depolarizing and rotation channels computed with NumPy on 9 December 2026; T₁, gate time and noise strengths are illustrative." },
  ],
};
