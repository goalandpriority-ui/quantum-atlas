import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumInspiredAlgorithm: DictionaryTerm = {
  slug: "quantum-inspired-algorithm",
  term: "Quantum-Inspired Algorithm",
  shortDefinition: "A classical algorithm built to match a quantum algorithm by using length-square sampling of the input matrix instead of quantum states. These algorithms run in time polylogarithmic in the matrix dimension for low-rank problems, but their polynomial dependence on rank, condition number and precision is steep.",
  category: "Complexity & Theory",
  definition: "The phrase usually refers to a specific family of classical algorithms for low-rank linear algebra that appeared after 2018: recommendation systems, low-rank linear systems, principal component analysis, regression and similar tasks. They were designed by looking at a quantum machine learning algorithm and asking which classical operation could stand in for each quantum step. The substitute for preparing a quantum state is drawing a sample: choose a row with probability proportional to its squared length, then an entry within it in the same way. With this access, the Frieze–Kannan–Vempala (FKV) method builds a small matrix from a few sampled rows and columns, whose singular value decomposition approximates that of the huge original. The answer is never written out in full. Instead the algorithm returns a way to sample entries of the solution vector, just as a quantum algorithm returns a state that can be measured. The approach is exponentially faster in the dimension than reading the whole matrix, but the guaranteed running times carry high powers of the rank and condition number. When Xanadu and MIT researchers implemented these algorithms, they found them faster than the bounds suggest but accurate only for very large, very low-rank, well-conditioned matrices. The term is sometimes also used loosely for unrelated classical heuristics, such as simulated annealing variants sold as quantum-inspired; this entry is about the sampling-based family.",
  technicalDefinition: "Arrazola, Delgado, Bardhan and Lloyd (arXiv:1905.10415) describe three steps given length-square sampling access to A ∈ ℝ^{m×n}. (1) Approximate SVD via FKV: sample r row indices with probability ‖A_i‖²/‖A‖_F², rescale and stack them into R ∈ ℝ^{r×n}; sample c column indices by picking a row of R uniformly and length-square sampling within it; rescale to C ∈ ℝ^{r×c}. The singular values of C approximate those of A, and the left singular vectors of C give descriptions of approximate right singular vectors ṽ^(ℓ) = Rᵀw^(ℓ)/σ̃_ℓ. (2) Coefficient estimation: the coefficients λ̃_ℓ of the solution, such as ṽ^(ℓ)ᵀAᵀb/σ̃_ℓ² for linear systems, are estimated by Monte Carlo sampling. (3) Rejection sampling from x̃ = Σ_ℓ λ̃_ℓ ṽ^(ℓ). The proven complexity is Õ(κ¹⁶k⁶‖A‖_F⁶/ε⁶) for linear systems and Õ(k¹²/ε¹²) for recommendation systems, with k the rank and κ the condition number.",
  analogy: "Estimating what a city eats by sampling shopping baskets. If you pick households in proportion to how much they spend and then pick items in proportion to price, a few hundred baskets show the main trends. You will never see the rare items, and if the city's tastes are spread over thousands of equally small categories, a few baskets show nothing useful.",
  useCases: [
    "Benchmarks against which quantum machine learning speedup claims are tested",
    "Sampling recommendations from a low-rank approximation of a user–item matrix",
    "Low-rank linear systems and regression when only samples of the solution are needed",
    "Teaching how randomized numerical linear algebra relates to amplitude encoding",
  ],
  relatedTerms: [
    { slug: "dequantization", term: "Dequantization" },
    { slug: "quantum-machine-learning", term: "Quantum Machine Learning" },
    { slug: "block-encoding", term: "Block Encoding" },
    { slug: "amplitude", term: "Amplitude" },
    { slug: "bqp", term: "BQP" },
    { slug: "variational-quantum-algorithm", term: "Variational Quantum Algorithm" },
    { slug: "quantum-phase-estimation", term: "Quantum Phase Estimation" },
  ],
  misconceptions: [
    "Quantum-inspired does not mean the algorithm uses quantum effects or a quantum simulator. It is ordinary randomized linear algebra on a classical computer.",
    "A quantum-inspired algorithm is not automatically better than standard classical methods. Arrazola et al. conclude that the sampling steps only become advantageous for problems of extremely large dimension; for moderate sizes, computing coefficients directly in O(kn) time is faster.",
    "The output is not the full solution vector. Like its quantum counterpart, the algorithm returns samples from the solution, or individual entries on request.",
    "The steep exponents are not only a weakness of the proofs. Arrazola et al. show a k⁶/ε⁶ scaling for the FKV step follows from a matrix Chernoff bound, and call these exponents likely fundamental.",
  ],
  comparison: [
    "Quantum-inspired vs quantum algorithm: both are polylogarithmic in dimension given a sampling data structure; the quantum algorithm has lower powers of k, κ and 1/ε.",
    "Quantum-inspired vs exact SVD: exact SVD reads the whole matrix and costs polynomial time in m and n; FKV reads only r rows and c columns but gives approximate singular values with additive error tied to ‖A‖_F.",
    "Quantum-inspired vs standard sketching: Chia et al. (arXiv:1910.06151) note that a quantum-inspired algorithm taking time T converts to an O(nnz(A) + T) sketching algorithm; the quantum-inspired model is weaker but works without reading the input.",
    "Sampling-based quantum-inspired algorithms vs 'quantum-inspired' optimisation heuristics: the first family has proofs tied to specific quantum algorithms; the second is a marketing label for classical heuristics and is not covered by these results.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Core primitive", value: "Length-square sampling of rows, then of entries within a row" },
    { label: "Low-rank SVD step", value: "Frieze–Kannan–Vempala (FKV) row-and-column subsampling" },
    { label: "Proven cost, linear systems", value: "Õ(κ¹⁶k⁶‖A‖_F⁶/ε⁶), per Arrazola et al., arXiv:1905.10415" },
    { label: "Proven cost, recommendation", value: "Õ(k¹²/ε¹²), per Arrazola et al." },
    { label: "Benchmark finding", value: "Works well only for low rank, low condition number and very large dimension" },
  ],
  article: [
    {
      h: "How the classical algorithm mirrors the quantum one",
      p: [
        "A quantum linear algebra algorithm in the QRAM model has three phases. It prepares states proportional to rows of the matrix, uses phase estimation or a singular value transformation to act on the singular values, and measures the output state to obtain a sample. A quantum-inspired algorithm matches each phase with a classical one.",
        "State preparation becomes length-square sampling. Ewin Tang's 2018 paper (arXiv:1807.04271) introduced this correspondence and called ℓ2-norm samples the classical stand-in for superposition. Acting on singular values becomes the FKV approximate SVD: a few hundred sampled rows and columns form a small matrix whose singular values track the large singular values of the original. Measuring becomes rejection sampling: propose an index from an easy distribution and accept it with a probability chosen so that accepted indices follow the distribution of the solution vector.",
        "Arrazola et al. point out that the genuinely new steps are the second and third: estimating coefficients and sampling the solution in time polynomial in k, κ, 1/ε, log m and log n. FKV itself is an older randomized method (Arrazola et al. cite its 2004 journal version in J. ACM), and the original approach was simply to compute the solution directly from the approximate SVD in O(kn) time. That direct step is linear in dimension and very fast in practice, which is why the sampling steps only pay off for enormous matrices.",
      ],
      table: {
        head: ["Paper", "Problem", "Quantum algorithm matched"],
        rows: [
          ["Tang, arXiv:1807.04271", "Recommendation systems", "Kerenidis–Prakash, arXiv:1603.08675"],
          ["Gilyén, Lloyd, Tang, arXiv:1811.04909", "Low-rank linear systems and regression", "HHL in the low-rank setting"],
          ["Chia et al., arXiv:1910.06151", "Singular value transformation of low-rank matrices", "QSVT with QRAM block-encodings"],
          ["Arrazola et al., arXiv:1905.10415", "Implementation and benchmarks", "Recommendation and linear systems"],
        ],
        caption: "QuantumAtlas table of the papers opened for this entry; each paper's own abstract states the problem and the quantum algorithm it answers.",
      },
    },
    {
      h: "What the benchmarks showed",
      p: [
        "Arrazola, Delgado, Bardhan and Lloyd, working at Xanadu and MIT, implemented the algorithms and published their findings in Quantum in 2020. Their abstract puts the result in two halves: performance was better than the theoretical bounds suggest, but it degraded noticeably as rank and condition number grew.",
        "On the first half: for linear systems the proven bound Õ(κ¹⁶k⁶‖A‖_F⁶/ε⁶), even with ‖A‖_F = 1 and ε = 1, suggests about 10²² operations at k = κ = 10, which they say is inconsistent with their observed run times. They ran synthetic tests on matrices of dimension 2⁵⁰ ≈ 10¹⁵ with r = c = 150 sampled rows and columns and N = 10⁴ samples for coefficient estimation, using k = κ = 3, 5 and 10. Sampling one index from a vector of dimension 40,000 took about 2 × 10⁻³ s on a desktop, and a million samples about 0.2 s.",
        "On the second half: on real data the errors were large. For portfolio optimisation on 474 stocks from the S&P 500 (2013–2018), the matrix is 475 × 475 and full-rank, with σ_max = 40.2, σ_min = 1.8 × 10⁻⁴ and κ = 2.23 × 10⁴. With 340 sampled rows and columns and a rank-10 approximation, the relative error of the solution vector was 0.74. The MovieLens 100K preference matrix, with 611 users, is full-rank with κ = 181.2. Their conclusion is that quantum-inspired algorithms perform well only for large, very low-rank, well-conditioned matrices, and that practical datasets are often sparse and high-rank, the type quantum algorithms can handle.",
      ],
      table: {
        head: ["Test", "Size", "Rank", "Condition number", "Reported outcome"],
        rows: [
          ["Synthetic low-rank", "2⁵⁰ × 2⁵⁰", "3, 5, 10", "3, 5, 10", "Runs; errors grow with k and κ"],
          ["S&P 500 portfolio", "475 × 475", "475 (full)", "2.23 × 10⁴", "Solution error ηx = 0.74"],
          ["MovieLens 100K", "611 users", "611 (full)", "181.2", "Full-rank, sparse input"],
        ],
        caption: "Figures from Arrazola et al., arXiv:1905.10415, Sections 3 and 4.",
      },
    },
    {
      h: "Why rank and condition number matter so much",
      p: [
        "The sampling estimate of a matrix product has error proportional to ‖A‖_F², the sum of all squared singular values. A singular value σ is recoverable only if σ² is large compared with that error. In a low-rank matrix the top few singular values carry nearly all of ‖A‖_F², so they stand out. In a full-rank matrix with many comparable singular values, each one is small relative to ‖A‖_F, and a modest number of samples cannot separate them.",
        "Inverting a matrix divides by singular values, so the smallest ones matter most. A condition number of κ means the smallest singular value is ‖A‖/κ, and estimating it to relative accuracy needs error far below ‖A‖/κ. This is the source of the high power of κ in the bound. QuantumAtlas note: this reasoning is a reading of the bounds above, not a statement from the papers.",
        "The practical lesson is that quantum-inspired algorithms are a test, not a product. They tell a researcher whether a quantum speedup claim depends only on the low-rank, QRAM-input structure. Arrazola et al. add that it remains unclear whether datasets with the needed properties appear in practice.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "FKV singular values from a few sampled rows and columns",
      setup: "QuantumAtlas simulation: a 2,000 × 500 matrix with singular values 10, 5 and 2 plus Gaussian noise of standard deviation 0.01 per entry (NumPy, seed 11). Exact top singular values: 10.016, 5.026, 2.048. ‖A‖_F = 15.13. FKV samples r rows and c = r columns by length-square sampling; results are averaged over 50 runs.",
      steps: [
        "r = c = 20: mean estimates 10.45, 5.95, 4.43 (standard deviations 0.86, 0.88, 0.41).",
        "r = c = 50: 10.28, 5.31, 3.30.",
        "r = c = 200: 10.05, 5.16, 2.34.",
        "The largest singular value is within 5% even at r = 20. The smallest of the three is off by more than a factor of two at r = 20 and still 14% high at r = 200.",
        "The errors are roughly constant in absolute terms across the three values, as the ‖A‖_F-scaled bound predicts, so the relative error is worst for the smallest singular value.",
      ],
      result: "Large singular values are cheap to find by sampling; small ones are expensive. This is why the cost grows with condition number. QuantumAtlas simulation.",
    },
    {
      title: "How large the proven bound is",
      setup: "Arrazola et al. give the linear-systems complexity Õ(κ¹⁶k⁶‖A‖_F⁶/ε⁶). Evaluate it with ‖A‖_F = 1, ignoring logarithmic factors.",
      steps: [
        "k = κ = 10, ε = 1: 10¹⁶ × 10⁶ = 10²², the figure the paper quotes.",
        "k = κ = 10, ε = 0.01: multiply by (1/0.01)⁶ = 10¹² to get 10³⁴.",
        "Recommendation bound Õ(k¹²/ε¹²) at k = 10, ε = 0.1: 10¹² × 10¹² = 10²⁴.",
        "At the measured rate of about 2 × 10⁻³ s per sample from a 40,000-dimensional vector, even 10¹⁰ samples would take about 2 × 10⁷ s, over 200 days.",
        "Yet the paper's runs finished in practical times, so the real behaviour is far below the bound for the cases tested.",
      ],
      result: "The proven bounds are useless as run-time estimates, but they correctly warn that rank, condition number and precision dominate the cost. QuantumAtlas calculation.",
    },
    {
      title: "Rejection sampling from a combination of two vectors",
      setup: "Illustrative example: the solution is x = 0.8 u + 0.6 w for orthonormal u, w ∈ ℝ⁴, with u = (0.5, 0.5, 0.5, 0.5) and w = (0.5, −0.5, 0.5, −0.5). We can sample from u and w and want samples i with probability x_i²/‖x‖².",
      steps: [
        "x = (0.7, 0.1, 0.7, 0.1), ‖x‖² = 0.49 + 0.01 + 0.49 + 0.01 = 1.0.",
        "Propose index i from the mixture: with probability 0.8²/(0.8² + 0.6²) = 0.64 sample from u², otherwise from w². Both u² and w² are uniform here, so the proposal is uniform, 0.25 each.",
        "Accept i with probability x_i²/(M · 0.25), where M bounds the ratio; with M = 2, index 1 is accepted with probability 0.49/0.5 = 0.98 and index 2 with 0.01/0.5 = 0.02.",
        "Overall acceptance rate = Σ_i 0.25 × x_i²/(0.5) = 0.5 × ‖x‖² = 0.5, so on average two proposals give one sample.",
        "Accepted samples are index 1 or 3 with probability 0.49 each and 2 or 4 with 0.01 each, matching x_i².",
      ],
      result: "Rejection sampling turns samples of the basis vectors into samples of the solution, at a cost that grows when the coefficients cancel. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "Which quantum step does length-square sampling replace?",
      a: "Preparing an amplitude-encoded state of a row or vector and measuring it in the computational basis. Both give index i with probability |v_i|²/‖v‖².",
    },
    {
      q: "Why did the S&P 500 test give a large error?",
      a: "The 475 × 475 return matrix is full-rank with condition number 2.23 × 10⁴. A rank-10 approximation from 340 sampled rows and columns cannot capture it, and Arrazola et al. report a solution error of 0.74.",
    },
    {
      q: "Evaluate κ¹⁶k⁶ at k = κ = 5.",
      a: "5²² ≈ 2.4 × 10¹⁵.",
    },
    {
      q: "Why is a direct O(kn) computation often faster than the sampling steps in practice?",
      a: "Because linear time in the dimension is cheap for matrices of ordinary size, while the sampling steps carry large constant and polynomial factors in k, κ and 1/ε. Only for extremely large dimensions does polylogarithmic scaling win.",
    },
    {
      q: "In the FKV simulation, which singular value had the worst relative error, and why?",
      a: "The smallest, 2.048. Sampling error is roughly fixed in absolute size, set by ‖A‖_F, so it is a larger fraction of a small singular value.",
    },
  ],
  tryIt: [
    { label: "HHL Linear Systems Lab: condition number and success probability", href: "/hhl-linear-systems-lab/condition-number-and-success-probability" },
    { label: "Dictionary: dequantization", href: "/dictionary/dequantization" },
    { label: "Quantum PCA (algorithm page)", href: "/algorithms/quantum-pca" },
  ],
  sources: [
    {
      label: "Arrazola, Delgado, Bardhan and Lloyd, Quantum-inspired algorithms in practice, arXiv:1905.10415",
      note: "arXiv abstract page and PDF opened 9 December 2026. Three-step structure, FKV description, complexity bounds, synthetic, S&P 500 and MovieLens results, and conclusions.",
      href: "https://arxiv.org/abs/1905.10415",
    },
    {
      label: "Tang, A quantum-inspired classical algorithm for recommendation systems, arXiv:1807.04271",
      note: "arXiv abstract page and PDF opened 9 December 2026. ℓ2-norm sampling as the classical stand-in for superposition.",
      href: "https://arxiv.org/abs/1807.04271",
    },
    {
      label: "Gilyén, Lloyd and Tang, Quantum-inspired low-rank stochastic regression, arXiv:1811.04909",
      note: "arXiv abstract page and PDF opened 9 December 2026. Approximate SVD by subsampling, then inverting singular values.",
      href: "https://arxiv.org/abs/1811.04909",
    },
    {
      label: "Chia, Gilyén, Li, Lin, Tang and Wang, Sampling-based sublinear low-rank matrix arithmetic framework, arXiv:1910.06151",
      note: "arXiv abstract page and PDF opened 9 December 2026. Comparison with standard sketching and the nnz(A) + T conversion.",
      href: "https://arxiv.org/abs/1910.06151",
    },
    {
      label: "Kerenidis and Prakash, Quantum recommendation systems, arXiv:1603.08675",
      note: "arXiv abstract page and PDF opened 9 December 2026. The quantum algorithm matched by Tang.",
      href: "https://arxiv.org/abs/1603.08675",
    },
    {
      label: "QuantumAtlas calculation",
      note: "FKV simulation (2,000 × 500 matrix, 50 runs per size), bound arithmetic and the rejection-sampling example computed with NumPy on 9 December 2026.",
    },
  ],
};
