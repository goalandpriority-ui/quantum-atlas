import type { DeepProfile } from "../deepTypes";

export const biamonteQuantumMachineLearning2017Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What Box 1 says, cell by cell",
      body: [
        "Most citations of this review point at the table in Box 1. Reading it in full corrects two common impressions. The first is that the review claimed exponential speedups for machine learning in general. It did not. Half the rows claim a square-root gain, the kind Grover search gives, and the other half claim a logarithmic running time with an asterisk. The second is that the asterisk was an afterthought. The caption ties it to Scott Aaronson’s 2015 Nature Physics commentary “Read the fine print” and says it marks important caveats that can limit where the method applies.",
        "The four tick columns say which tool each row leans on. AA is amplitude amplification. HHL is the Harrow–Hassidim–Lloyd linear-systems method. Adiabatic covers annealing and adiabatic state preparation. qRAM is quantum random access memory, a device that answers a query in superposition over many stored addresses. The table below gives the cells as printed in the arXiv full text (version 2), with the source paper named where the row’s citation is one this page discusses.",
      ],
      table: {
        caption: "Box 1 of Biamonte et al. as printed in the arXiv full text, version 2 (opened 30 December 2026). An asterisk marks the caveated rows.",
        headers: ["Method (cited paper)", "Speedup", "AA", "HHL", "Adiabatic", "qRAM"],
        rows: [
          ["Bayesian inference", "O(√N)", "Yes", "Yes", "No", "No"],
          ["Online perceptron", "O(√N)", "Yes", "No", "No", "Optional"],
          ["Least-squares fitting (Wiebe, Braun, Lloyd 2012)", "O(log N) *", "Yes", "Yes", "No", "Yes"],
          ["Classical Boltzmann machine", "O(√N)", "Yes/No", "Optional/No", "No/Yes", "Optional"],
          ["Quantum Boltzmann machine", "O(log N) *", "Optional/No", "No", "No/Yes", "No"],
          ["Quantum PCA (Lloyd, Mohseni, Rebentrost 2014)", "O(log N) *", "No", "Yes", "No", "Optional"],
          ["Quantum SVM (Rebentrost, Mohseni, Lloyd 2014)", "O(log N) *", "No", "Yes", "No", "Yes"],
          ["Quantum reinforcement learning", "O(√N)", "Yes", "No", "No", "No"],
        ],
      },
      after: [
        "Two patterns stand out. Every logarithmic row except the quantum Boltzmann machine uses HHL, and every row that requires qRAM outright is a logarithmic row. So the exponential half of the table stands or falls on two things: whether data can be loaded into amplitudes cheaply, and whether the user can live with a quantum state as the answer. The square-root half mostly avoids qRAM and stands or falls on gate cost instead. Later work tested these two failure modes separately.",
        "N also changes meaning between rows (data points, matrix dimension, training vectors), so the table maps where speedups were claimed rather than comparing them on one axis.",
      ],
    },
    {
      heading: "Where the logarithm comes from, and the three places it leaks",
      body: [
        "The logarithmic claims share one idea. A list of N numbers x₁, …, x_N, scaled so their squares add to 1, can be stored as the amplitudes of a state on log₂ N qubits: |x⟩ = Σ x_i |i⟩. A million numbers fit in 20 qubits. Linear-algebra steps such as multiplying by a sparse matrix, inverting through HHL, or projecting onto top eigenvectors through phase estimation act on all amplitudes at once, with gate counts that grow with log N, with sparsity, with the condition number κ and with 1/precision. If nothing else costs more than that, the whole pipeline runs in time polylogarithmic in N.",
        "The review itself names the three places where something else does cost more. Reading the text with those three places in mind is the most useful way to read it.",
      ],
      bullets: [
        "Input. Box 2 says that preparing the input state may be expensive, and the closing section says that loading large classical data can take exponential time unless the data has structure. The qRAM section gives the hardware picture: a branching tree of 2N quantum switches answers a query in O(log₂ N) time, but the authors also write that its operation needs O(d) operations for a d-dimensional vector, spread over O(log d) parallel steps. The time is logarithmic only because the hardware is linear.",
        "Conditioning. Box 2 states that HHL’s repetition count is of order ‖A‖/Λ, the condition number, and that e^(−iA) must be efficient to simulate. A matrix whose condition number grows polynomially with N gives back a polynomial cost.",
        "Output. Box 2 says that recovering the full vector x from |x⟩ needs O(N) repetitions, and the closing section calls this the output problem: the full answer contains an exponential number of bits. The next section puts numbers on this.",
      ],
      after: [
        "A fourth leak, the classical baseline, is not in the review’s mechanics but in its framing. The introduction compares the quantum basic linear-algebra subroutines with their “best known classical counterparts”. For the logarithmic rows, those counterparts read the whole input, while the quantum algorithm was handed a state-preparation oracle. That asymmetry is what dequantization later exploited.",
      ],
    },
    {
      heading: "Worked example: reading one number out of a 2²⁰-entry answer",
      body: [
        "Suppose an HHL-style routine has produced |x⟩ for a system with N = 2²⁰ = 1,048,576 unknowns, and suppose the answer is spread out, so that one entry of interest has squared amplitude p = 1/N ≈ 9.54 × 10⁻⁷. This is an illustration chosen for this page, not a case from the review. The user wants that entry’s squared size to within 10 percent of its value. Each run of the routine ends with one measurement that returns index i with probability x_i², so the only information per run is one index.",
        "Step 1, plain repetition. Over n runs the entry appears about np times. The standard error of the estimate is √(p(1−p)/n), and a 10 percent relative error at 81 percent two-sided confidence needs a z-value of 1.311. Solving n = z²(1−p)/(p · 0.1²) gives n ≈ 1.80 × 10⁸ runs. In that many runs the entry turns up about 172 times. An exact binomial calculation at this n gives 0.806 probability of landing within 10 percent, matching the normal approximation. The 81 percent figure is chosen to match the next step.",
        "Step 2, amplitude estimation. The canonical amplitude-estimation circuit of Brassard, Høyer, Mosca and Tapp uses M − 1 applications of a Grover-type operator, each of which calls the state preparation once forward and once in reverse, so 2M − 1 calls in all. Its textbook guarantee holds with probability at least 8/π² ≈ 0.81. Computing the exact output distribution for this p, the listing below finds that M = 2¹⁴ gives 0.972 probability of landing within 10 percent, for 32,767 calls. That is about 5,500 times fewer runs than plain sampling.",
        "Step 3, the caveat inside the gain. The probability is not monotone in M: 0.972 at 2¹⁴, then 0.891 at 2¹⁵ and 0.838 at 2¹⁶, because the result depends on where the true phase falls relative to the grid of possible outcomes. The guaranteed error bound 2π√(p(1−p))/M + π²/M² is 43 percent of p at M = 2¹⁴ and only drops to about 10 percent at M = 2¹⁶ (131,071 calls) and 5 percent at M = 2¹⁷. Either way, the cost scales like √N/ε, so the run count grows with the size of the problem.",
        "Step 4, the whole vector. Just seeing every index once with uniform amplitudes takes N·H_N ≈ 1.51 × 10⁷ runs, where H_N is the N-th harmonic number (the coupon-collector count). Getting every entry within 10 percent at once, with 81 percent overall confidence, needs about 2.85 × 10⁹ runs by a normal approximation with a union bound. Both numbers are larger than N itself, which is the output problem in concrete form: a routine that runs in time polylogarithmic in N has to be repeated more than N times to give back what a classical solver returns directly.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for the normal quantile). Exact amplitude-estimation outcome distribution for p = 2⁻²⁰; printed output shown as comments.",
        lines: [
          "import numpy as np",
          "from scipy import stats",
          "N = 2**20; p = 1/N; r = 0.1          # one entry of a uniform-looking |x>",
          "z = stats.norm.ppf(0.905)             # two-sided 81% interval",
          "shots = z**2 * (1 - p) / (p * r**2)   # plain repeated measurement",
          "print(f\"direct sampling: {shots:.3e} runs\")",
          "ph = np.arcsin(np.sqrt(p)) / np.pi    # amplitude-estimation phase",
          "def fejer(d, M):",
          "    s = np.sin(np.pi * d)",
          "    return (np.sin(M * np.pi * d) / (M * s))**2",
          "for m in (13, 14, 15, 16):",
          "    M = 2**m; y = np.arange(1, M)     # y = 0 never lands within 10% here",
          "    prob = 0.5 * fejer(ph - y / M, M) + 0.5 * fejer(-ph - y / M, M)",
          "    ok = np.abs(np.sin(np.pi * y / M)**2 - p) <= r * p",
          "    print(f\"M = {M:6d}: P(within 10%) = {prob[ok].sum():.3f}, \"",
          "          f\"state-prep calls = {2*M - 1}\")",
          "# direct sampling: 1.801e+08 runs",
          "# M =   8192: P(within 10%) = 0.000, state-prep calls = 16383",
          "# M =  16384: P(within 10%) = 0.972, state-prep calls = 32767",
          "# M =  32768: P(within 10%) = 0.891, state-prep calls = 65535",
          "# M =  65536: P(within 10%) = 0.838, state-prep calls = 131071",
        ],
      },
      after: [
        "The example uses a spread-out answer on purpose. If the answer were concentrated on a few entries, those entries would be cheap to read, but then the vector would be nearly sparse and a classical method could often find it directly. The output problem is worst exactly where the amplitude encoding is most compressed.",
      ],
    },
    {
      heading: "The review’s way round the output problem, and why it invited dequantization",
      body: [
        "The review does not stop at the bad news. Box 2 and the closing section both say that the speedup survives when the user needs only a few summary numbers, such as the overlap of |x⟩ with a fixed vector or the expectation value of an observable. For a measurement with outcomes ±1, estimating the mean to an additive error ε takes about 1/ε² runs by repetition: 100 runs for ε = 0.1, 10,000 for ε = 0.01. Amplitude estimation brings this to order π/ε, about 31 and 314 calls. Neither count depends on N, so the logarithmic running time of each call is preserved.",
        "This is the right move for the quantum algorithm, but it also changes the comparison. Once the task is “estimate a summary statistic of x to additive error ε”, a classical algorithm no longer has to write down x either. Aaronson made this point in his 2015 commentary for the Lloyd–Mohseni–Rebentrost clustering algorithm: if the data are uniform enough that the states are easy to prepare, random sampling estimates the same quantity in about log(mn)/ε² steps against the quantum log(mn)/ε. With mn = 2⁴⁰ and ε = 0.01, an illustration chosen for this page, that is 400,000 classical steps against 4,000 quantum ones: a factor of 100, quadratic in 1/ε, with no exponential gap.",
        "Ewin Tang’s work from 2018 turned this observation into a general method. Her classical input model allows ℓ²-norm sampling: drawing index i with probability proportional to the square of the i-th entry, plus reading entries and norms. That is exactly what one measurement of an amplitude-encoded state gives. Her recommendation-systems algorithm, which has its own page on this site, came first. Her PCA paper, published in Physical Review Letters in 2021, states its conclusion in its title: quantum PCA reaches an exponential speedup only because of its state-preparation assumptions. Chia, Gilyén, Li, Lin, Tang and Wang then gave one sampling framework that covers recommendation, PCA, supervised clustering, support vector machines, low-rank regression, semidefinite programs, low-rank Hamiltonian simulation and discriminant analysis.",
      ],
    },
    {
      heading: "Each row of Box 1 against what came later",
      body: [
        "The table below takes the eight rows in order and records the most relevant later result among the sources opened for this page. “Dequantized” here means that a classical algorithm with ℓ²-sampling access matches the quantum running time up to polynomial factors for the stated class of inputs; it does not mean the classical algorithm is fast in practice. The quadratic rows were not dequantized in that sense and were judged by error-corrected cost instead.",
      ],
      table: {
        caption: "Box 1 re-examined, compiled for this page from the sources listed (status as of December 2026; a snapshot, not a verdict on every variant of each method).",
        headers: ["Row", "Review’s claim", "Later result", "Source", "Status"],
        rows: [
          ["Bayesian inference", "O(√N)", "Quadratic gains break even after 2.4 hours at best on one classical core, about 280 years against 10⁶ cores", "Babbush et al., PRX Quantum 2021", "Gain stands, cost questioned"],
          ["Online perceptron", "O(√N)", "Same cost argument for amplitude-amplification speedups", "Babbush et al. 2021", "Gain stands, cost questioned"],
          ["Least-squares fitting", "O(log N) *", "Low-rank regression matched classically up to polynomial factors", "Chia et al., STOC 2020", "Dequantized for low-rank inputs"],
          ["Classical Boltzmann machine", "O(√N)", "Quadratic sampling and thermalisation gains face the same breakeven cost", "Babbush et al. 2021", "Gain stands, cost questioned"],
          ["Quantum Boltzmann machine", "O(log N) *", "Not covered by the ℓ²-sampling results; the review called general-coupling versions “in the design stage”", "Biamonte et al. 2017; Cerezo et al. 2022 on trainability", "Open"],
          ["Quantum PCA", "O(log N) *", "For classical data, classical PCA with ℓ²-sampling is only polynomially slower; on quantum data, exponential advantage reported for PCA of noisy states", "Tang, PRL 2021; Huang et al., Science 2022", "Dequantized for classical data; survives on quantum data"],
          ["Quantum SVM", "O(log N) *", "SVMs included in the sampling framework; Aaronson had flagged a quadratic-only gap for a related classifier", "Chia et al. 2020; Aaronson 2015", "Dequantized for low-rank inputs"],
          ["Quantum reinforcement learning", "O(√N)", "Quadratic gain; same breakeven argument", "Babbush et al. 2021", "Gain stands, cost questioned"],
        ],
      },
      after: [
        "Two limits of this table matter. First, the dequantization results cover low-rank or similarly structured inputs. For a sparse, full-rank, well-conditioned matrix, HHL and its descendants have no known classical match, so the least-squares row survives for that class. Second, “polynomially slower” can be very slow. Tang’s classical PCA theorem has a leading term of order K¹²/ε⁶, where K is the squared ratio of the Frobenius norm to the smallest kept singular value and ε is the smallest of three accuracy terms, one of which is ε_v²η. With K = 10 and every accuracy parameter set to 0.1, an illustration for this page with logarithms ignored, ε is 0.001 and the leading term is about 10³⁰, against about 10⁴ for the quantum bound Tang quotes. Dequantization moved the argument from “exponential versus polynomial” to “which polynomial, on which inputs”.",
      ],
    },
    {
      heading: "The four problems, then and now",
      body: [
        "The closing section of the review lists four problems by name: input, output, costing and benchmarking. They are the part of the paper that has aged best, because each one became a research line of its own. The table pairs the review’s statement with the main later result from the sources opened for this page.",
      ],
      table: {
        caption: "The review’s four problems and what later work found (compiled for this page; sources as named).",
        headers: ["Problem", "How the review put it (paraphrased)", "Later result", "Source and year"],
        rows: [
          ["Input", "Loading data can cost more than the algorithm; qRAM may be prohibitively expensive for big data", "Most asymptotic advantage in quantum linear algebra disappears with active qRAM; cheap passive qRAM is unlikely with existing proposals", "Jaques and Rattew, Quantum 2025"],
          ["Output", "The full solution holds exponentially many bits", "On quantum data, predicting all Pauli expectations needs 2^Ω(n) copies classically but O(n) with a quantum learner", "Huang, Kueng and Preskill, PRL 2021"],
          ["Costing", "Gate counts largely unknown; one HHL estimate reaches about 10²⁵", "Quadratic speedups need hours to many years of runtime to break even; quartic speedups are much more practical", "Babbush et al., PRX Quantum 2021"],
          ["Benchmarking", "Beating all classical methods needs comparison with modern heuristics", "Classical learners given data can match quantum models on problems tailored to quantum hardware; numerics up to 30 qubits", "Huang et al., Nature Communications 2021"],
        ],
      },
      after: [
        "For the costing row, Babbush and co-authors’ most favourable timings, 17 milliseconds per quantum step against 33 nanoseconds per classical step, give 2.4 hours of runtime before a quadratic speedup breaks even on one classical core, against 1.4 seconds for a quartic one. All four square-root rows of Box 1 sit on the expensive side of that comparison.",
      ],
    },
    {
      heading: "The annealing and Boltzmann-machine half, read in 2026",
      body: [
        "The second half of the review is often skipped, but it makes a different kind of claim. A Boltzmann machine is a network of binary units with an energy function; training it needs samples from the corresponding thermal distribution, and getting good samples is the slow part. The review observes that the D-Wave annealer is a tunable transverse Ising model, so its hardware already looks like the model, and it cites a D-Wave study on more than a thousand spins. It lists three hoped-for quadratic gains: faster thermalisation, fewer samples to estimate performance, and fewer accesses to the training data.",
        "Read closely, the claims are modest. The D-Wave study it cites, by Benedetti and co-authors, is about estimating the effective temperature of the device’s samples, a prerequisite for using them in training, not a demonstration that annealer-trained models beat classical training. Quantum Boltzmann machines with general couplings are described as being in the design stage. The three gains are all quadratic, which puts them under the same costing problem as the other square-root rows once error correction is needed.",
        "Box 3 is the one place where the review shows a computation of its own. It trains a quantum Boltzmann machine, the state σ = e^(−Σ w_j H_j) divided by its trace, to reproduce a target formed as an equal mixture of four Haar-random states, and reports that fewer than ten gradient steps suffice when the model has a complete set of Hamiltonian terms H_j. That shows expressiveness on a small, fully specified model, not speed or scaling. The 2022 review by Cerezo, Verdon, Huang, Cincio and Coles names trainability as a central open challenge, which is what governs larger models with fewer terms.",
      ],
    },
    {
      heading: "Quantum data: the part of the bet that paid off",
      body: [
        "The review’s most durable idea is that the input problem disappears when the data is already quantum. If a sensor or a quantum simulation produces copies of a state ρ, nothing has to be loaded. The paper compares quantum PCA on such a state, O((log₂ N)²) time, with the O(N²) measurements classical tomography needs. For N = 2²⁰ those expressions evaluate to 400 and about 1.1 × 10¹²; they are scaling expressions, not run counts, and constants are omitted, but the gap is the point.",
        "Later theorems made this precise in a way the review could not. Huang, Kueng and Preskill proved in 2021 that predicting the expectation values of all Pauli observables of an n-qubit state needs 2^Ω(n) copies for a conventional learner, but only O(n) copies for a learner that can process copies together in a quantum memory. For n = 20 that is the difference between a count that grows like 2²⁰ = 1,048,576 (up to the constant hidden in Ω) and one that grows like 20. In 2022, in Science, Huang and co-workers reported exponential advantages for learning from experiments, including PCA of noisy states, and ran experiments with up to 40 superconducting qubits and 1,300 gates. These are the authors’ reported values.",
        "The same group also supplied the strongest caution. In “Power of data in quantum machine learning” (Nature Communications 2021), Huang and co-authors showed that classical models trained on data can be competitive with quantum models even on problems built around quantum circuits, and they gave a method for judging when a quantum model can help at all. So the review’s quantum-data bet holds for data that is quantum when it arrives, and is weaker for classical data processed by quantum circuits.",
      ],
    },
    {
      heading: "Common misreadings, and questions still open",
      body: [
        "A few sentences about the review circulate in forms the paper does not support.",
      ],
      bullets: [
        "“Nature showed that quantum computers speed up machine learning exponentially.” The review reports claimed speedups from other papers and marks every exponential claim with a caveat. It proves nothing new.",
        "“The speedup table has been debunked.” Half of it is quadratic and was never dequantized; the logarithmic rows were matched classically for low-rank inputs, not for every input.",
        "“Quantum annealers train Boltzmann machines faster.” The review lists hoped-for gains and cites a temperature-estimation study; it reports no measured training advantage.",
        "“qRAM solves the input problem.” The review itself says qRAM may be prohibitively costly for big data, and the 2025 survey by Jaques and Rattew argues that active qRAM removes most asymptotic advantage.",
      ],
      after: [
        "Several questions the review raised are still open at the end of 2026. Whether sparse, full-rank, well-conditioned linear systems give a useful end-to-end advantage once input and output are costed is not settled. Whether any passive qRAM can be built cheaply is open, with Jaques and Rattew finding that every non-circuit proposal they examined falls short somewhere, while noting that the obstacles are not proven unavoidable. Whether quantum Boltzmann machines are trainable at scale has no clear answer. And Schuld and Killoran asked in PRX Quantum in 2022 whether beating classical machine learning should be the field’s main goal at all, arguing that current theory tools make practical power hard to judge and pointing to research aims that complement the search for advantage.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Machine Learning (arXiv:1611.09347)",
      url: "https://arxiv.org/abs/1611.09347",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Confirmed title, the six authors, first submission 28 November 2016, version 2 on 10 May 2018, and DOI 10.1038/nature23474.",
    },
    {
      title: "Quantum Machine Learning, full text (arXiv version 2)",
      url: "https://arxiv.org/pdf/1611.09347",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Read the full text: Box 1 cells and caption, affiliations, qRAM with 2N switches and O(log₂ N) query time, O(d) operations over O(log d) steps, Box 2 caveats and the 10²⁵ HHL estimate, the 2,000-qubit annealer and D-Wave citation, Box 3, the four named problems, the reference to Wiebe, Braun and Lloyd (PRL 109, 050505, 2012), and 110 references in all.",
    },
    {
      title: "Read the fine print (S. Aaronson, author’s copy)",
      url: "https://scottaaronson.com/papers/qml.pdf",
      publisher: "Scott Aaronson / Nature Physics 11, 291 (2015)",
      note: "Opened 30 December 2026. Checked the four HHL caveats (loading b, applying e^(−iAt), conditioning, state output) and the statement that random sampling is at most quadratically slower for the Lloyd–Mohseni–Rebentrost clustering task, log(mn)/ε² against log(mn)/ε.",
    },
    {
      title: "Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions (E. Tang)",
      url: "https://arxiv.org/pdf/1811.00414",
      publisher: "arXiv / Physical Review Letters 127, 060503 (2021)",
      note: "Opened 30 December 2026. Read the full text for Theorem 9 (classical PCA, leading term K¹²/ε⁶ with ε = min(ε_σK^1.5, ε_v²η, ¼K^(−1/2))) and the quoted quantum bound Õ(TK·min(ε_σ, δ)^(−3)); journal reference checked on the abstract page.",
    },
    {
      title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning (Chia, Gilyén, Li, Lin, Tang, Wang)",
      url: "https://arxiv.org/abs/1910.06151",
      publisher: "arXiv / STOC 2020",
      note: "Opened 30 December 2026. Checked the author list, October 2019 submission, DOI 10.1145/3357713.3384314, and the applications listed in the abstract, including SVMs and low-rank regression.",
    },
    {
      title: "Focus beyond quadratic speedups for error-corrected quantum advantage (Babbush et al.)",
      url: "https://arxiv.org/pdf/2011.04149",
      publisher: "arXiv / PRX Quantum 2, 010103 (2021)",
      note: "Opened 30 December 2026. Read the full text for the breakeven formula and Table I: 17 ms and 33 ns per step giving 2.4 hours (quadratic, one core) and 280 years (10⁶ cores); 440 ms and 7 ns giving 320 days; quartic cases from seconds to hours.",
    },
    {
      title: "Information-theoretic bounds on quantum advantage in machine learning (Huang, Kueng, Preskill)",
      url: "https://arxiv.org/abs/2101.02464",
      publisher: "arXiv / Physical Review Letters 126, 190505 (2021)",
      note: "Opened 30 December 2026. Checked the abstract’s result that predicting all Pauli expectations of an n-qubit state needs 2^Ω(n) copies for classical models and O(n) copies for the quantum model.",
    },
    {
      title: "Power of data in quantum machine learning (Huang et al.)",
      url: "https://arxiv.org/abs/2011.01938",
      publisher: "arXiv / Nature Communications (2021), DOI 10.1038/s41467-021-22539-9",
      note: "Opened 30 December 2026. Checked the seven authors, the claim that classical models with data can be competitive with quantum models, the projected quantum model, and numerics up to 30 qubits.",
    },
    {
      title: "Quantum advantage in learning from experiments (Huang et al.)",
      url: "https://arxiv.org/abs/2112.00778",
      publisher: "arXiv / Science (2022), DOI 10.1126/science.abn7293",
      note: "Opened 30 December 2026. Checked the eleven authors, the claimed exponential advantages including PCA of noisy states, and experiments with up to 40 superconducting qubits and 1,300 gates.",
    },
    {
      title: "Is quantum advantage the right goal for quantum machine learning? (Schuld, Killoran)",
      url: "https://arxiv.org/abs/2203.01340",
      publisher: "arXiv / PRX Quantum 3, 030101 (2022)",
      note: "Opened 30 December 2026. Checked authors, March 2022 submission, DOI, and the argument that current theory makes practical power hard to judge and that the focus on advantage should be debated.",
    },
    {
      title: "Challenges and Opportunities in Quantum Machine Learning (Cerezo, Verdon, Huang, Cincio, Coles)",
      url: "https://arxiv.org/abs/2303.09491",
      publisher: "arXiv / Nature Computational Science (2022), DOI 10.1038/s43588-022-00311-3",
      note: "Opened 30 December 2026. Checked the five authors, the DOI, and the abstract’s points that QML may help most with quantum data and that trainability remains a significant challenge.",
    },
    {
      title: "QRAM: A Survey and Critique (Jaques, Rattew)",
      url: "https://quantum-journal.org/papers/q-2025-12-02-1922/",
      publisher: "Quantum 9, 1922 (2025)",
      note: "Opened 30 December 2026. Checked publication on 2 December 2025 and the conclusions that most asymptotic advantage disappears with active QRAM and that cheap passive QRAM is unlikely with existing proposals, though not proven impossible.",
    },
  ],
};
