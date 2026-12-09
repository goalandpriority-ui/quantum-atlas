import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const spamErrors: DictionaryTerm = {
  slug: "spam-errors",
  term: "SPAM Errors",
  shortDefinition: "State-preparation and measurement errors: the qubit does not start in exactly the state you asked for, or the readout reports the wrong outcome. They sit at the two ends of every circuit, so they bias every experiment, including the experiments used to measure gate quality.",
  category: "Hardware & Errors",
  definition: "Every quantum experiment starts by preparing a state, usually |0⟩, and ends by measuring. SPAM is the shorthand for errors in those two steps. A preparation error leaves some population in the wrong state, for example because the qubit was not fully reset or was thermally excited. A measurement error reports 1 when the qubit was 0, or the other way round, for example because the two readout signals overlap or the qubit decays during the measurement. SPAM errors matter twice. They reduce the quality of any computation's output, and they contaminate characterisation: if you try to measure a gate's error with a method that assumes perfect preparation and readout, the SPAM error is wrongly charged to the gate. Much of the design of randomized benchmarking and gate set tomography is about separating SPAM from gate errors.",
  technicalDefinition: "Bravyi et al. (arXiv:2006.14044) describe noisy n-qubit readout by a 2ⁿ × 2ⁿ matrix A with A_(y,x) the probability of reporting y when the true outcome is x. In the tensor-product model A = ⊗_j [[1 − ε_j, η_j], [ε_j, 1 − η_j]], with ε_j the 0 → 1 and η_j the 1 → 0 error of qubit j; a correlated model based on continuous-time Markov processes (CTMP) adds two-qubit terms. Mitigation applies A⁻¹ to the observed distribution, implemented by quasi-probability sampling; the variance grows by Γ², where Γ = max_y Σ_x |⟨x|A⁻¹|y⟩| ≈ e^(2γ) and γ = Σ_j max(ε_j, η_j). In randomized benchmarking, Magesan, Gambetta and Emerson fit F(m) = A₀p^m + B₀, where A₀ and B₀ absorb SPAM and the decay p carries the gate error.",
  analogy: "Weighing ingredients with a scale that is slightly off zero and a recipe card that is smudged. Even if you cook perfectly, the cake comes out wrong; and if you judge your cooking only by the finished cake, you will blame the oven for what was really the scale.",
  useCases: [
    "Correcting measured probability distributions with an assignment (confusion) matrix",
    "Designing benchmarks, such as randomized benchmarking, whose decay rate is insensitive to SPAM",
    "Deciding whether a reported gate error is really a gate error or a readout problem",
    "Estimating the extra shots needed when readout errors are mitigated in post-processing",
  ],
  relatedTerms: [
    { slug: "readout-error", term: "Readout Error" },
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "gate-set-tomography", term: "Gate Set Tomography" },
    { slug: "quantum-process-tomography", term: "Quantum Process Tomography" },
    { slug: "quantum-error-mitigation", term: "Quantum Error Mitigation" },
    { slug: "dispersive-readout", term: "Dispersive Readout" },
    { slug: "qubit-calibration", term: "Qubit Calibration" },
  ],
  misconceptions: [
    "SPAM is not only readout. Preparation errors, such as residual excited population after reset, are part of it and look similar in the data.",
    "Inverting the assignment matrix does not make results exact. It removes bias on average but increases statistical noise, and with finite shots it can give 'probabilities' outside 0–1.",
    "A high-fidelity gate cannot be certified by preparing |0⟩, applying the gate once and measuring. The result is dominated by SPAM unless SPAM is much smaller than the gate error.",
    "Randomized benchmarking does not ignore SPAM; it moves SPAM into the constants A₀ and B₀ of its fit, so the decay rate p can be read off separately.",
  ],
  comparison: [
    "SPAM error vs gate error: SPAM happens once per circuit at the ends; gate errors accumulate with every layer. Repeating a gate many times separates them because only the gate error grows.",
    "Tensor-product vs correlated readout models: the tensor-product model needs only 2n error rates; Bravyi et al. found the CTMP model, which includes two-qubit readout correlations, described their device more accurately for n ≤ 7.",
    "Process tomography vs gate set tomography: process tomography assumes the preparations and measurements are known; GST estimates them together with the gates.",
    "Readout-error mitigation vs better readout: mitigation is classical post-processing with a shot-count cost; better hardware readout removes the error without that cost.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Readout model (Bravyi et al.)", value: "A = ⊗ [[1 − ε, η], [ε, 1 − η]] per qubit; ε: 0→1, η: 1→0" },
    { label: "Mitigation cost", value: "Shots grow by Γ² ≈ e^(4γ), γ = Σ max(ε_j, η_j)" },
    { label: "Demonstration (Bravyi et al.)", value: "20-qubit IBM device with few-percent readout error; graph states up to 12 qubits" },
    { label: "RB fit (Magesan et al.)", value: "F(m) = A₀p^m + B₀; SPAM sits in A₀ and B₀" },
    { label: "QPT weakness (Magesan et al.)", value: "Assumes preparations and measurements have much lower error than the process" },
  ],
  article: [
    {
      h: "Preparation and measurement as noisy channels",
      p: [
        "A preparation error means the starting state is ρ = (1 − q)|0⟩⟨0| + q|1⟩⟨1| (or something more complicated) instead of |0⟩⟨0|. A measurement error means the classical outcome is a noisy function of the quantum outcome. For one qubit both can be summarised by how often a perfectly prepared 0 reads 1 and how often a perfectly prepared 1 reads 0, but those two numbers mix preparation and readout: you cannot tell from them alone whether the qubit started in the wrong state or was read wrongly.",
        "Bravyi et al. at IBM write the readout of n qubits as a 2ⁿ × 2ⁿ stochastic matrix A. Measuring A fully needs 2ⁿ calibration circuits, so they simplify. In the tensor-product model each qubit j has its own pair (ε_j, η_j) for 0 → 1 and 1 → 0 errors, and A is the tensor product of 2 × 2 blocks. Their correlated CTMP model adds two-qubit error processes such as 01 → 10 and 11 → 00. For up to seven qubits they compared both models with the full matrix on a 20-qubit device and found the CTMP model more accurate.",
      ],
      formula: [
        "A_j = [[1 − ε_j, η_j], [ε_j, 1 − η_j]],   A = A_1 ⊗ A_2 ⊗ … ⊗ A_n",
        "p_observed = A · p_true   ⇒   p_mitigated = A⁻¹ · p_observed",
      ],
    },
    {
      h: "Mitigating readout errors, and what it costs",
      p: [
        "If A is known, the observed distribution can be corrected by applying A⁻¹. Bravyi et al. avoid building the 2ⁿ × 2ⁿ inverse by writing it as a quasi-probability mixture of simple matrices and sampling from that mixture shot by shot. The estimator is unbiased, but its standard deviation grows by a factor Γ, the largest column 1-norm of A⁻¹. The number of measurements for precision δ grows from about δ⁻² to 4δ⁻²Γ². For weak noise Γ ≈ e^(2γ), where γ is the sum of max(ε_j, η_j) over qubits, so the overhead Γ² ≈ e^(4γ) grows exponentially with the total readout error.",
        "For one qubit the column norms of A⁻¹ give Γ₁ = (1 + |ε − η|)/(1 − ε − η), and in the tensor-product model the per-qubit factors multiply. This is a QuantumAtlas derivation from the 2 × 2 inverse; it matches the paper's approximation e^(2γ) for small rates.",
      ],
      formula: ["Γ = ∏_j (1 + |ε_j − η_j|) / (1 − ε_j − η_j)   (tensor-product model)", "M ≈ 4 Γ² / δ²"],
    },
    {
      h: "Keeping SPAM out of gate benchmarks",
      p: [
        "Magesan, Gambetta and Emerson point out two weaknesses of process tomography: it assumes the preparations and measurements are much better than the process being measured, which is often unrealistic, and its cost grows exponentially with qubit number. Their randomized benchmarking fit, F(m) = A₀p^m + B₀ for sequences of m random Clifford gates, puts SPAM and the effect of the final gate into the constants A₀ and B₀. The decay p, which gives the average error r = (1 − p)(d − 1)/d, does not depend on them, because SPAM happens once per sequence while gate errors compound m times.",
        "Gate set tomography takes the other route: instead of hiding SPAM in fit constants, it estimates preparations, measurements and gates together, self-consistently. The price is gauge freedom, discussed in the gate set tomography entry.",
      ],
      table: {
        head: ["Method", "How SPAM is handled", "What you get"],
        rows: [
          ["Single-shot check (prepare, gate, measure)", "Not separated", "Gate error + SPAM, mixed"],
          ["Readout-error mitigation", "Measured A applied in post-processing", "Less biased outcomes, more shots"],
          ["Randomized benchmarking", "Absorbed into A₀, B₀", "Average gate error from p"],
          ["Process tomography", "Assumed negligible", "Full process, biased by SPAM"],
          ["Gate set tomography", "Estimated with the gates", "Gates, states and measurement, up to gauge"],
        ],
        caption: "QuantumAtlas summary of the approaches in Bravyi et al. (arXiv:2006.14044), Magesan et al. (arXiv:1009.3639) and Nielsen et al. (arXiv:2009.07301).",
      },
    },
  ],
  workedExamples: [
    {
      title: "Correcting a single-qubit readout",
      setup: "A qubit has ε = 0.02 (0 read as 1) and η = 0.05 (1 read as 0). The true state gives P(0) = 0.70. Find the observed distribution and correct it; then correct an observed P(0) = 0.985 measured on a qubit prepared in |0⟩ with finite shots. Illustrative error rates.",
      steps: [
        "A = [[0.98, 0.05], [0.02, 0.95]].",
        "Observed: A·(0.70, 0.30) = (0.701, 0.299). The asymmetric errors nearly cancel here.",
        "Inverse applied to (0.701, 0.299) returns (0.700, 0.300) exactly.",
        "Finite-shot case: A⁻¹·(0.985, 0.015) = (1.0054, −0.0054).",
      ],
      result: "Inversion removes the bias on average, but statistical fluctuations push the corrected values outside the physical range. In practice the corrected vector is projected back onto valid probabilities or the expectation value is estimated directly, as in Bravyi et al.'s sampling method. Illustrative numbers; QuantumAtlas calculation.",
    },
    {
      title: "How many extra shots does readout mitigation cost?",
      setup: "Use Γ = ∏(1 + |ε − η|)/(1 − ε − η) for n identical qubits, with (ε, η) = (0.02, 0.02) and (0.02, 0.05).",
      steps: [
        "(0.02, 0.02): Γ₁ = 1/0.96 = 1.042. n = 20 → Γ = 2.26, Γ² = 5.1. n = 50 → Γ² = 59. n = 100 → Γ² ≈ 3.5 × 10³.",
        "(0.02, 0.05): Γ₁ = 1.07/0.93 = 1.108. n = 5 → Γ² = 2.8. n = 20 → Γ² = 59. n = 50 → Γ² ≈ 2.7 × 10⁴.",
      ],
      result: "At 2% symmetric error, mitigating 20 qubits costs about 5 times the shots; at 100 qubits it costs thousands of times. A few extra percent of 1 → 0 error makes the growth much steeper. This is the exponential overhead Bravyi et al. describe. Illustrative error rates; QuantumAtlas calculation.",
    },
    {
      title: "Randomized benchmarking with and without SPAM",
      setup: "Take p = 0.998 for one qubit (illustrative). Generate RB data with ideal constants A₀ = B₀ = 0.5 and with SPAM-affected constants A₀ = 0.40, B₀ = 0.52, at m = 1, 10, 100, 500, 1000. Fit p from the second set.",
      steps: [
        "Ideal: F = 0.999, 0.990, 0.909, 0.684, 0.568.",
        "With SPAM: F = 0.919, 0.912, 0.847, 0.667, 0.574.",
        "A least-squares fit of A₀p^m + B₀ to the second set returns p = 0.998, A₀ = 0.40, B₀ = 0.52.",
        "r = (1 − p)(d − 1)/d = 0.002 × 1/2 = 1.0 × 10⁻³ in both cases.",
      ],
      result: "SPAM lowers the whole curve by about 8% at short lengths but leaves the decay rate and the gate error unchanged. Reading the error from F(1) alone would have suggested an 8% error instead of 0.1%. Illustrative parameters; QuantumAtlas simulation of the fit model, not device data.",
    },
  ],
  practice: [
    { q: "What do ε_j and η_j mean in Bravyi et al.'s readout model?", a: "ε_j is the probability that qubit j reads 1 when the true outcome is 0; η_j is the probability that it reads 0 when the true outcome is 1." },
    { q: "Why does readout-error mitigation need more shots?", a: "Applying A⁻¹ amplifies statistical fluctuations; the standard deviation grows by Γ, so the shot count for fixed precision grows by Γ²." },
    { q: "Compute Γ for one qubit with ε = 0.01 and η = 0.03.", a: "(1 + 0.02)/(1 − 0.04) = 1.0625." },
    { q: "Why is the RB decay rate insensitive to SPAM?", a: "SPAM happens once per sequence and only rescales or offsets the curve (A₀, B₀); gate errors compound with sequence length and set p." },
    { q: "What assumption of process tomography do Magesan et al. call often unrealistic?", a: "That the preparations and measurements have much lower error than the process being characterised." },
  ],
  tryIt: [
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Process tomography and readout error (guide)", href: "/tomography-lab/process-tomography-and-readout-error" },
  ],
  sources: [
    { label: "S. Bravyi, S. Sheldon, A. Kandala, D. C. Mckay, J. M. Gambetta, “Mitigating measurement errors in multi-qubit experiments”, arXiv:2006.14044", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the readout matrix A, the tensor-product and CTMP models, Γ, γ and the M = 4δ⁻²Γ² shot count, and the 20-qubit IBM demonstration with few-percent readout error.", href: "https://arxiv.org/abs/2006.14044" },
    { label: "E. Magesan, J. M. Gambetta, J. Emerson, “Robust randomized benchmarking of quantum processes”, arXiv:1009.3639", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the fit F = A₀p^m + B₀ with SPAM in A₀ and B₀, and of the two stated shortcomings of process tomography.", href: "https://arxiv.org/abs/1009.3639" },
    { label: "E. Nielsen et al., “Gate Set Tomography”, arXiv:2009.07301", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the statement that GST characterises gates, preparations and measurements self-consistently.", href: "https://arxiv.org/abs/2009.07301" },
    { label: "QuantumAtlas calculation", note: "Assignment-matrix inversions, Γ overheads and the RB fit computed with NumPy on 9 December 2026. Error rates and p are illustrative; the single-qubit Γ formula is a QuantumAtlas derivation from the 2 × 2 inverse." },
  ],
};
