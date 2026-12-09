import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const dequantization: DictionaryTerm = {
  slug: "dequantization",
  term: "Dequantization",
  shortDefinition: "Showing that a proposed quantum speedup disappears once a classical algorithm is given the same kind of input access as the quantum one. The best-known case is Ewin Tang's 2018 classical recommendation algorithm, which runs only polynomially slower than the quantum algorithm it was compared against.",
  category: "Complexity & Theory",
  definition: "Many quantum machine learning algorithms claim running times that grow only with the logarithm of the data size. To reach that, they assume the data is already stored in a structure that can prepare quantum states quickly, often called QRAM. Dequantization asks a fair question: if a classical computer is given an equally powerful data structure, can it also run in time that is logarithmic in the dimension? For a large family of low-rank problems the answer turned out to be yes. The classical trick is ℓ2-norm sampling, also called length-square sampling: pick row i of a matrix with probability proportional to the squared length of that row. The same tree of partial sums that lets a quantum computer prepare a state with amplitudes proportional to the entries also lets a classical computer draw such samples in O(log n) time. With these samples, a classical algorithm can approximate products of matrices and low-rank decompositions without ever reading the whole matrix. A dequantized algorithm is usually much slower than its quantum counterpart in its polynomial factors, but it removes the exponential gap, which was the reason for interest. Dequantization does not apply to every quantum algorithm: it targets the low-rank, QRAM-input setting, and leaves sparse-matrix algorithms such as HHL, Hamiltonian simulation and Shor's algorithm untouched.",
  technicalDefinition: "Let SQ(v) denote sampling and query access to a vector v ∈ ℂⁿ: query any entry v_i, obtain ‖v‖, and draw an index i with probability |v_i|²/‖v‖². For a matrix A, SQ(A) means SQ access to every row A(i,·) and to the vector of row norms. Tang (arXiv:1807.04271, Lemma 3.1) shows a binary tree stores v with w non-zero entries in O(w log n) space, with O(log n) updates and O(log n) samples. Chia, Gilyén, Li, Lin, Tang and Wang (arXiv:1910.06151) build their framework on one key lemma, credited to Drineas, Kannan and Mahoney: from SQ(X) and SQ(Y), with s = Θ(ε⁻² log(1/δ)) row samples one obtains normalised submatrices X′, Y′ with Pr[‖X′†Y′ − X†Y‖_F ≤ ε‖X‖_F‖Y‖_F] > 1 − δ, in O(s) time independent of the dimension. They use it to give a classical analogue of quantum singular value transformation for matrices given in this input model, which runs in time polynomial in ‖A‖_F, 1/ε and the degree of the transformation, and polylogarithmic in the dimension.",
  analogy: "A pollster does not interview every voter. If the polling company keeps an up-to-date list that lets it pick voters with the right weights, a sample of a thousand people gives a good estimate of the national split. Quantum machine learning had assumed a similar weighted list was available to the quantum computer; dequantization points out that the same list also helps the classical pollster.",
  useCases: [
    "Checking whether a claimed exponential quantum speedup for a data problem survives a fair classical comparison",
    "Building fast classical sampling algorithms for low-rank recommendation, regression and principal component analysis",
    "Separating which input models (QRAM data structure versus sparse oracle) can still give exponential speedups",
    "Guiding research toward quantum algorithms on sparse or high-rank inputs, where dequantization does not apply",
  ],
  relatedTerms: [
    { slug: "quantum-inspired-algorithm", term: "Quantum-Inspired Algorithm" },
    { slug: "quantum-machine-learning", term: "Quantum Machine Learning" },
    { slug: "block-encoding", term: "Block Encoding" },
    { slug: "hamiltonian-simulation", term: "Hamiltonian Simulation" },
    { slug: "bqp", term: "BQP" },
    { slug: "query-complexity", term: "Query Complexity" },
    { slug: "amplitude", term: "Amplitude" },
  ],
  misconceptions: [
    "Dequantization does not show that quantum computers are useless for machine learning. Chia et al. state that their results do not rule out large polynomial speedups, and that sparse, high-rank inputs remain out of reach of their techniques.",
    "A dequantized algorithm is not necessarily practical. The proven running times carry large powers of the rank, condition number and 1/ε; Arrazola et al. found the bound for one linear-systems case suggests about 10²² operations.",
    "The classical algorithm does not read the whole matrix. Like the quantum one, it assumes a pre-built sampling data structure, and its running time does not count building it.",
    "Dequantization is not a claim that BQP = BPP. It shows that specific algorithms, in a specific input model, gain no exponential advantage; problems such as sparse matrix inversion remain BQP-complete.",
  ],
  comparison: [
    "Dequantization vs quantum-inspired algorithm: dequantization is the result (no exponential gap in this model); a quantum-inspired algorithm is the classical procedure that proves it.",
    "QRAM input vs sparse oracle input: in the QRAM data structure model, classical ℓ2 sampling matches the state preparation step; with a sparse oracle, as in HHL, no such classical shortcut is known.",
    "Dequantization vs classical simulation of a circuit: simulation reproduces every amplitude of a specific circuit; dequantization solves the same task as a quantum algorithm by a different classical route, without simulating it.",
    "Dequantization vs an oracle separation: an oracle separation proves a gap relative to a black box; dequantization removes a claimed gap by giving the classical side a matching input model.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Landmark result", value: "Tang, arXiv:1807.04271 (2018): classical recommendation in O(poly(k) log(mn))" },
    { label: "Quantum algorithm it answered", value: "Kerenidis–Prakash recommendation system, arXiv:1603.08675" },
    { label: "Classical tool", value: "ℓ2-norm (length-square) sampling, O(log n) per sample from a binary tree" },
    { label: "Unifying framework", value: "Chia, Gilyén, Li, Lin, Tang, Wang, arXiv:1910.06151: dequantized singular value transformation" },
    { label: "What survives", value: "Sparse, high-rank inputs (HHL setting) remain impervious, per Chia et al." },
  ],
  article: [
    {
      h: "Where the exponential speedup came from",
      p: [
        "The quantum recommendation system of Kerenidis and Prakash (arXiv:1603.08675) takes a partially observed matrix of user preferences, of size m users by n products, and returns a recommended product for a user. Its running time is polynomial in the rank k of a good approximation and polylogarithmic in mn. The authors compared this with classical algorithms that reconstruct the matrix, which take time polynomial in the dimension, and that comparison suggested an exponential speedup.",
        "The quantum algorithm needs to prepare states whose amplitudes are proportional to rows of the matrix. Preparing an arbitrary n-dimensional state from scratch is expensive; Tang notes that even with superposition queries to the entries it takes on the order of √n time, a consequence of search lower bounds. So Kerenidis and Prakash supply a data structure: a binary tree over each row in which every node stores the sum of squared entries below it. With the tree in memory, a state can be prepared by rotating one qubit per level.",
        "Tang's observation was that the same tree hands a classical computer the corresponding probability distribution. Walking from the root and choosing each child with probability proportional to its stored weight produces index i with probability v_i²/‖v‖², in O(log n) steps. That is exactly what measuring the quantum state would give. Tang calls these ℓ2-norm samples and describes them as playing the role of superpositions in the classical setting.",
      ],
      table: {
        head: ["Ingredient", "Quantum algorithm", "Dequantized algorithm"],
        rows: [
          ["Input storage", "Tree of partial sums, read in superposition", "Same tree, read classically"],
          ["Basic step", "Prepare |A(i,·)⟩ in O(polylog n)", "Draw j with prob. |A_ij|²/‖A(i,·)‖² in O(log n)"],
          ["Low-rank step", "Phase estimation on singular values", "Subsample rows and columns, SVD of a small matrix"],
          ["Output", "A measurement sample from a row of the approximation", "An ℓ2 sample from a row of the approximation"],
          ["Dimension dependence", "Polylogarithmic", "Polylogarithmic"],
          ["Other parameters", "Low-degree polynomial in k, 1/ε", "Higher-degree polynomial in k, 1/ε"],
        ],
        caption: "QuantumAtlas comparison table, assembled from the descriptions in Tang (arXiv:1807.04271) and Kerenidis–Prakash (arXiv:1603.08675).",
      },
    },
    {
      h: "The key lemma: approximating a matrix product by sampling rows",
      p: [
        "Chia et al. (arXiv:1910.06151) reduce the whole dequantization programme to one fact about matrix products. Write AᵀA as a sum over rows: AᵀA = Σ_i A(i,·)ᵀA(i,·). Pick s rows independently, row i with probability p_i = ‖A(i,·)‖²/‖A‖_F², and average the terms A(i,·)ᵀA(i,·)/p_i. The average is an unbiased estimator of AᵀA. Rows with large norm, which contribute most, are picked most often.",
        "Their key lemma says that s = Θ(ε⁻² log(1/δ)) samples bring the Frobenius-norm error below ε‖A‖_F² with probability at least 1 − δ. The number of samples does not depend on m or n. That is why the classical algorithm, like the quantum one, can run in time polylogarithmic in the dimension: the dimension appears only in the O(log n) cost of each sample.",
        "From matrix products the authors build approximate singular value decompositions and then apply smooth functions to the singular values. In the quantum world the matching tool is quantum singular value transformation on a block-encoding. The paper's conclusion is that QSVT, when its block-encoding comes from the QRAM data structure, has a classical counterpart with only polynomial overhead. It recovers earlier dequantizations of recommendation systems, principal component analysis, supervised clustering, support vector machines, low-rank regression and semidefinite programme solving, and adds low-rank Hamiltonian simulation and discriminant analysis.",
      ],
      formula: [
        "AᵀA = Σ_{i=1}^{m} A(i,·)ᵀ A(i,·)",
        "p_i = ‖A(i,·)‖² / ‖A‖_F²",
        "Z = (1/s) Σ_{k=1}^{s} A(i_k,·)ᵀ A(i_k,·) / p_{i_k},  E[Z] = AᵀA",
        "s = Θ(ε⁻² log 1/δ)  ⇒  ‖Z − AᵀA‖_F ≤ ε‖A‖_F²  with prob. ≥ 1 − δ",
      ],
    },
    {
      h: "What dequantization does not touch",
      p: [
        "Chia et al. are explicit about the limits. They write that one cannot hope to dequantize all of QSVT, because with sparse block-encodings QSVT can simulate the HHL algorithm, which samples from the solution of a sparse linear system and is BQP-complete. Their results give evidence against exponential speedups in the low-rank approach, where the matrix itself sits in QRAM with Frobenius norm one. They state that high-rank block-encodings, such as those from the sparsity assumptions of HHL, remain impervious to their techniques.",
        "The same paper also says the results do not rule out large polynomial quantum speedups, and leaves sharper classical bounds as an open question. The practical message for a reader is a checklist. When a quantum machine learning paper claims an exponential speedup, ask how the input is loaded, whether the relevant matrix is low-rank, and whether the classical comparison was given the same sampling access. If the input sits in a QRAM-style tree and the matrix is low-rank, a dequantized classical algorithm is likely to exist.",
        "Quantum algorithms whose advantage does not come from loading data are unaffected: Shor's algorithm, simulation of sparse or local Hamiltonians, and the quantum Fourier transform. Chia et al. name sparse inputs and the quantum Fourier transform as the most promising routes to exponential speedups in quantum machine learning.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Sampling an index from the binary tree",
      setup: "Store v = (3, 1, 2, 1) in Tang's tree (arXiv:1807.04271, Figure 1). The leaves hold the squared entries 9, 1, 4, 1. The two interior nodes hold 9 + 1 = 10 and 4 + 1 = 5, and the root holds 15 = ‖v‖².",
      steps: [
        "At the root, go left with probability 10/15 = 2/3 and right with probability 5/15 = 1/3.",
        "In the left subtree, pick leaf 1 with probability 9/10 and leaf 2 with probability 1/10.",
        "So index 1 is drawn with probability (2/3)(9/10) = 0.6, which equals 9/15 = v₁²/‖v‖².",
        "Index 3 is drawn with probability (1/3)(4/5) = 4/15 ≈ 0.267, which equals v₃²/‖v‖².",
        "A tree over n entries has log₂ n levels, so one sample takes log₂ n random choices. For n = 2²⁰ ≈ 10⁶ that is 20 choices.",
        "Changing v₃ from 2 to 0 means updating the leaf (4 → 0), its parent (5 → 1) and the root (15 → 11): one node per level, so O(log n) work.",
      ],
      result: "The sampling probabilities match |v_i|²/‖v‖², the same distribution a measurement of the amplitude-encoded state would give. QuantumAtlas calculation.",
    },
    {
      title: "Approximating AᵀA from a few rows",
      setup: "QuantumAtlas simulation: a random 1,000 × 50 matrix of rank 2 (NumPy, seed 7), with ‖A‖_F² ≈ 1.03 × 10⁵. Rows are drawn with p_i = ‖A(i,·)‖²/‖A‖_F², and Z is the reweighted average of the sampled outer products. The relative error ‖Z − AᵀA‖_F/‖AᵀA‖_F is averaged over 200 repetitions.",
      steps: [
        "s = 10 rows: mean relative error 0.295.",
        "s = 50 rows: 0.119.",
        "s = 200 rows: 0.0585.",
        "s = 1,000 rows: 0.0275.",
        "Going from 50 to 200 rows, four times the samples, cuts the error by a factor 0.119/0.0585 ≈ 2.0, matching the 1/√s behaviour of the key lemma.",
        "With s = 1,000 the estimator uses as many rows as the matrix has, yet the method never needs to know m: the cost is set by s and by the O(log m) cost of one sample.",
      ],
      result: "Error falls as about 1/√s and does not depend on the number of rows. This dimension-free behaviour is the engine of every dequantized algorithm. QuantumAtlas simulation.",
    },
    {
      title: "Reading a speedup claim with the dequantization checklist",
      setup: "A hypothetical paper claims a quantum algorithm that recommends a product in O(k² log(mn)/ε) time, with the matrix stored in a QRAM tree, versus O(mn) for a classical baseline that reads the whole matrix. The numbers in this example are illustrative.",
      steps: [
        "Input model: QRAM tree of partial sums. A classical algorithm can sample from it in O(log mn) per sample, so the O(mn) baseline is not a fair comparison.",
        "Rank: the claim depends on k, so the matrix is assumed close to low-rank. That is the setting covered by Chia et al.",
        "Conclusion: expect a classical algorithm polylogarithmic in mn with a higher polynomial in k and 1/ε. Tang's algorithm is exactly this for the recommendation task.",
        "What could still matter: the polynomial gap. If the classical algorithm needs k¹² where the quantum one needs k², a polynomial speedup can remain large for big k.",
        "What would change the verdict: a sparse, high-rank input given by an efficient oracle, as in HHL, where no dimension-free classical sampler is known.",
      ],
      result: "The exponential part of the claim does not survive; a polynomial advantage might. QuantumAtlas note.",
    },
  ],
  practice: [
    {
      q: "In Tang's tree for v = (1, 2, 2), what is the probability of drawing index 2?",
      a: "‖v‖² = 1 + 4 + 4 = 9, so the probability is 4/9 ≈ 0.444. The tree only changes how fast you can sample, not the distribution.",
    },
    {
      q: "Why does the dequantized algorithm not need time proportional to the number of rows m?",
      a: "Because the number of row samples needed for a given error, Θ(ε⁻² log 1/δ), is independent of m, and each sample costs O(log m) using the tree.",
    },
    {
      q: "Does Tang's result mean the Kerenidis–Prakash algorithm is slower than the classical one?",
      a: "No. Tang states the classical algorithm is only polynomially slower than the quantum one. It removes the exponential gap; the quantum algorithm may still be faster by a polynomial factor.",
    },
    {
      q: "Why can HHL on a sparse matrix not be dequantized by the same method?",
      a: "Sparse matrix inversion in the HHL setting is BQP-complete. A classical dimension-free algorithm for it would put BQP inside classical polynomial time, which is not expected. Chia et al. say sparse, high-rank inputs remain impervious to their techniques.",
    },
    {
      q: "In the AᵀA simulation, roughly what error would you expect with 4,000 samples?",
      a: "About half the error at 1,000 samples, so around 0.014, since error scales as 1/√s.",
    },
  ],
  tryIt: [
    { label: "HHL Linear Systems Lab: HHL versus classical solvers", href: "/hhl-linear-systems-lab/hhl-versus-classical-solvers" },
    { label: "Quantum singular value transformation (algorithm page)", href: "/algorithms/quantum-singular-value-transformation" },
    { label: "Dictionary: quantum-inspired algorithm", href: "/dictionary/quantum-inspired-algorithm" },
  ],
  sources: [
    {
      label: "Tang, A quantum-inspired classical algorithm for recommendation systems, arXiv:1807.04271",
      note: "arXiv abstract page and PDF opened 9 December 2026. Main result, O(poly(k) log(mn)), the √n state preparation remark, and Lemma 3.1 with Figure 1 (the binary tree).",
      href: "https://arxiv.org/abs/1807.04271",
    },
    {
      label: "Kerenidis and Prakash, Quantum recommendation systems, arXiv:1603.08675",
      note: "arXiv abstract page and PDF opened 9 December 2026. Running time polynomial in k and polylogarithmic in mn; comparison with classical reconstruction.",
      href: "https://arxiv.org/abs/1603.08675",
    },
    {
      label: "Chia, Gilyén, Li, Lin, Tang and Wang, Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning, arXiv:1910.06151",
      note: "arXiv abstract page and PDF opened 9 December 2026. Key lemma on approximate matrix products, list of dequantized tasks, and the limits (sparse and high-rank inputs, polynomial speedups not ruled out).",
      href: "https://arxiv.org/abs/1910.06151",
    },
    {
      label: "Gilyén, Lloyd and Tang, Quantum-inspired low-rank stochastic regression with logarithmic dependence on the dimension, arXiv:1811.04909",
      note: "arXiv abstract page and PDF opened 9 December 2026. Classical analogue of HHL for low-rank matrices via length-square sampling.",
      href: "https://arxiv.org/abs/1811.04909",
    },
    {
      label: "Arrazola, Delgado, Bardhan and Lloyd, Quantum-inspired algorithms in practice, arXiv:1905.10415",
      note: "arXiv abstract page and PDF opened 9 December 2026. The 10²² operation estimate from the proven bound.",
      href: "https://arxiv.org/abs/1905.10415",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Tree sampling probabilities and the AᵀA sampling simulation (1,000 × 50 rank-2 matrix, 200 repetitions per sample size) computed with NumPy on 9 December 2026.",
    },
  ],
};
