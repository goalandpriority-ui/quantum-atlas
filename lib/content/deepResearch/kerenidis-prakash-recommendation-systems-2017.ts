import type { DeepProfile } from "../deepTypes";

export const kerenidisPrakashRecommendationSystems2017Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim, and the three theorems it is built from",
      body: [
        "Stated plainly, the paper claims this: if a recommendation system stores every observed preference in a particular tree-shaped memory that a quantum computer can query in superposition, then for most users the quantum computer can return one good recommendation in time that grows only like a polynomial in the rank k and a polynomial in log(mn), where m is the number of users and n the number of products. No step reads a whole row or column, and no step depends on how sparse or how well conditioned the matrix is.",
        "That claim is the product of three separate results, each of which can be read and checked on its own. The first is about statistics: sampling from a good low-rank approximation gives good recommendations. The second is about data structures: a tree of squared partial sums lets a quantum computer load rows as states. The third is about linear algebra: phase estimation on a product of two reflections estimates singular values, which in turn allows a projection onto the large-singular-value subspace. The table lists where each sits in the arXiv full text.",
      ],
      table: {
        caption: "The paper’s main results as stated in the arXiv full text (v3, 22 September 2016). Costs are the authors’ bounds.",
        headers: ["Result", "What it says", "Cost or bound"],
        rows: [
          ["Theorem 3.3", "Sampling from the row of any T̃ with ‖T − T̃‖_F ≤ ε‖T‖_F gives few bad recommendations, averaged over typical users", "Bad-sample probability at most (ε(1+ε)/(1−ε))² divided by (1/√(1+γ) − ε/√δ)²(1 − δ − ζ)"],
          ["Theorem 4.1 (Achlioptas–McSherry)", "The top-k part of a randomly subsampled, rescaled matrix is close to the best rank-k approximation", "Error ‖A − A_k‖_F + 3√η·k^(1/4)‖A‖_F, for p = 16nb²/(η‖A‖_F)²"],
          ["Theorems 4.2 and 4.3", "The same holds for projection onto singular values above a threshold σ, with slack κ", "Error at most 9ε‖A‖_F for κ = 1/3 when ‖A‖_F ≥ 36√2·√(nk)/ε³"],
          ["Theorem 5.1", "Tree data structure with insertion and quantum state preparation", "O(log²(mn)) per insertion, O(w log²(mn)) space, polylog(mn) per state"],
          ["Theorem 5.2", "Quantum singular value estimation", "Precision ε‖A‖_F in O(polylog(mn)/ε), success at least 1 − 1/poly(n)"],
          ["Theorem 6.1", "End-to-end recommendation for at least (1 − ξ)(1 − δ − ζ)m users", "O(poly(k) polylog(mn)) expected time"],
        ],
      },
      after: [
        "The word “typical” matters in Theorem 3.3. A typical user is one whose squared row norm, for a 0/1 matrix the number of products they like, is within a factor 1 + γ of the average ‖T‖²_F/m. Users with far more or far fewer preferences than average are not covered by the guarantee, and the analysis allows a fraction ζ of users to be atypical.",
      ],
    },
    {
      heading: "Two trees for a 4 × 4 matrix, and one entry drawn from them",
      body: [
        "The rest of this page works one small example by hand, chosen for this page and different from the 20 × 12 preference matrix on the site’s Quantum Recommendation Systems algorithm page and from the eight-entry vector in the QRAM and Data Loading lesson. It is a 4 × 4 matrix with signed integer entries, so that the sign bits in the tree are visible: rows are users 1 to 4, columns are items 1 to 4, and a negative entry can be read as a stated dislike. The matrix is A = [[2, −1, 0, 2], [1, 1, 1, −1], [0, 3, 0, 4], [2, 2, −2, 0]].",
        "Each row gets its own tree. The leaves hold the squared entries (and, separately, the signs). Each internal node holds the sum of the two nodes below it, so the root holds the squared length of the row. A fifth tree is built the same way over the four squared row norms, and its root is the squared Frobenius norm ‖A‖²_F = 9 + 4 + 25 + 12 = 50, so ‖A‖_F = √50 ≈ 7.071. Dense storage of all five trees takes 4 × 7 + 7 = 35 nodes for 16 entries; the paper’s structure stores only nodes for entries that have arrived, which is where its O(w log²(mn)) space bound comes from.",
      ],
      table: {
        caption: "The five trees for the 4 × 4 example (computed for this page and checked in Python).",
        headers: ["Tree", "Leaves (squared entries)", "Level 1 nodes", "Root"],
        rows: [
          ["Row 1: (2, −1, 0, 2)", "4, 1, 0, 4", "5, 4", "9"],
          ["Row 2: (1, 1, 1, −1)", "1, 1, 1, 1", "2, 2", "4"],
          ["Row 3: (0, 3, 0, 4)", "0, 9, 0, 16", "9, 16", "25"],
          ["Row 4: (2, 2, −2, 0)", "4, 4, 4, 0", "8, 4", "12"],
          ["Row norms", "9, 4, 25, 12", "13, 37", "50"],
        ],
      },
      after: [
        "Drawing one entry with probability A²_ij/‖A‖²_F is a walk from the root of the row-norm tree to a leaf, then from the root of the chosen row’s tree to a leaf. Trace it for row 3, column 4. At the top of the row-norm tree go right with probability 37/50 = 0.74. Below that, go left (to row 3) with probability 25/37 ≈ 0.676. The product is 0.74 × 25/37 = 0.5, which is exactly 25/50, row 3’s share of the total. Inside row 3’s tree go right with probability 16/25 = 0.64, and the right subtree has only one non-zero leaf, so item 4 is reached with probability 1. The joint probability is 0.5 × 0.64 = 0.32, which equals 4²/50 as it should.",
        "Every step is one comparison of a random number with a ratio of two stored node values, so drawing one entry costs four random choices here and log₂ m + log₂ n in general. This is the classical use of the tree, and it is exactly the access Tang’s 2018 algorithm assumes. The paper builds the tree for the quantum use described next; the classical use was available all along.",
      ],
    },
    {
      heading: "From tree to quantum state: the rotations that load user 1",
      body: [
        "For the quantum use, the same node values become rotation angles. The paper’s appendix describes each step as taking a node’s value B and splitting its amplitude between its two children in the ratio √B_left : √B_right, controlled on the qubits already set; one controlled rotation per tree level, two tree queries per rotation (one to fetch the values, one to erase them), and the sign applied at the last level. The convention here is R_y(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩.",
        "User 1’s row (2, −1, 0, 2) has squared norm 9 and tree 9 → (5, 4) → (4, 1, 0, 4). The goal is the state (2|00⟩ − |01⟩ + 0|10⟩ + 2|11⟩)/3.",
      ],
      bullets: [
        "Level 1, no control: cos(θ/2) = √(5/9) ≈ 0.7454, so θ ≈ 83.62°. The first qubit becomes 0.7454|0⟩ + 0.6667|1⟩.",
        "Level 2, controlled on first qubit = 0: the left node 5 splits into 4 and 1, so cos(θ/2) = √(4/5) ≈ 0.8944 and θ ≈ 53.13°.",
        "Level 2, controlled on first qubit = 1: the right node 4 splits into 0 and 4, so θ = 180° and all of that branch goes to |11⟩.",
        "Signs: the leaf for |01⟩ carries a minus sign, applied as a controlled phase on that basis state.",
        "Result: amplitudes 0.7454 × 0.8944 = 0.6667, −(0.7454 × 0.4472) = −0.3333, 0 and 0.6667 × 1 = 0.6667, which is (2, −1, 0, 2)/3 to machine precision in the Python check.",
      ],
      after: [
        "Two levels needed two rotations and four tree queries. At n = 10⁶ products the row tree has ⌈log₂ 10⁶⌉ = 20 levels, so 20 controlled rotations and 40 queries, regardless of how many items the user has rated. The same procedure on the row-norm tree prepares the state with amplitudes (3, 2, 5, √12)/√50 ≈ (0.424, 0.283, 0.707, 0.490), which the paper calls |Ã⟩ and needs for the second isometry below. The count of queries is small only if each query is cheap, and a query here means reading a classical memory with a quantum address, which is the QRAM question that the paper leaves open.",
      ],
    },
    {
      heading: "Singular value estimation on the same matrix: P, Q and two reflections",
      body: [
        "The paper’s Lemma 5.3 defines two isometries out of the trees. P has m columns; column i is eᵢ ⊗ Aᵢ/‖Aᵢ‖, a register holding the user index next to that user’s normalised row, which is what the row trees prepare. Q has n columns; column j is (Ã/‖A‖_F) ⊗ eⱼ, the row-norm state next to the item index, which is what the row-norm tree prepares. A direct multiplication shows that PᵗQ = A/‖A‖_F: entry (i, j) of PᵗQ is (Aᵢⱼ/‖Aᵢ‖) × (‖Aᵢ‖/‖A‖_F).",
        "Because P and Q are isometries, 2PPᵗ − I and 2QQᵗ − I are reflections, and the paper’s W is their product. On the two-dimensional plane spanned by Qvᵢ and Puᵢ, where vᵢ and uᵢ are the i-th right and left singular vectors, W acts as a rotation by an angle θᵢ with cos(θᵢ/2) = σᵢ/‖A‖_F. Phase estimation on W, started from Qvᵢ, therefore reads out θᵢ, and the singular value follows as σᵢ = ‖A‖_F cos(θᵢ/2). This is the same two-reflection picture that underlies Grover’s algorithm and Szegedy’s walks, applied to a matrix rather than a single marked item.",
        "The listing builds P, Q and W as explicit 16 × 16 matrices for the example and compares the eigenphases of W with NumPy’s singular values. A quantum computer never writes W down; the point of the paper is that both reflections can be applied with polylog(mn) tree queries.",
      ],
      code: {
        caption: "Singular values of the 4 × 4 example recovered from the eigenphases of W. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "A = np.array([[2,-1,0,2],[1,1,1,-1],[0,3,0,4],[2,2,-2,0]], float)",
          "m, n = A.shape",
          "F = np.linalg.norm(A)                      # Frobenius norm, sqrt(50)",
          "rows = np.linalg.norm(A, axis=1)",
          "P = np.column_stack([np.kron(np.eye(m)[i], A[i]/rows[i]) for i in range(m)])",
          "Q = np.column_stack([np.kron(rows/F, np.eye(n)[j]) for j in range(n)])",
          "print(\"P^t Q equals A/F:\", np.allclose(P.T @ Q, A/F))",
          "I = np.eye(m*n)",
          "W = (2*P@P.T - I) @ (2*Q@Q.T - I)",
          "phases = np.degrees(np.angle(np.linalg.eigvals(W)))",
          "pos = np.sort(phases[phases > 1e-6])",
          "print(\"positive eigenphases (deg):\", np.round(pos, 1))",
          "print(\"sigma from cos(theta/2)*F:\", np.round(np.cos(np.radians(pos)/2)*F, 4))",
          "print(\"numpy singular values:   \", np.round(np.linalg.svd(A)[1], 4))",
          "# output:",
          "# P^t Q equals A/F: True",
          "# positive eigenphases (deg): [ 81.2 125.6 133.8 151.4]",
          "# sigma from cos(theta/2)*F: [5.3683 3.2325 2.7718 1.7464]",
          "# numpy singular values:    [5.3683 3.2325 2.7718 1.7464]",
        ],
      },
      after: [
        "W has 16 eigenvalues: the pairs e^(±iθ) for the four singular values and eight eigenvalues equal to 1 on the part of the space orthogonal to both P and Q. The largest singular value, 5.368, sits at the smallest phase, 81.2°, because cos(θ/2) falls as θ grows. The gap between the first two phases is 44.4°. Phase estimation with t bits resolves phases on a grid of 360°/2ᵗ, so 3 bits (45°) cannot reliably separate them and 4 bits (22.5°) can; that is the sense in which the cost grows as 1/ε.",
      ],
    },
    {
      heading: "Thresholded projection for user 1, and what gets recommended",
      body: [
        "The recommendation step projects the user’s row onto the right singular vectors whose singular values pass a threshold. For the example, take σ = 5 and the paper’s slack κ = 1/3. The paper runs singular value estimation with precision (κ/2)σ/‖A‖_F, which here is (1/6) × 5/7.071 ≈ 0.118, so each estimate lies within 0.118 × 7.071 ≈ 0.833 of the true value. Components whose estimate is below σ − (κ/2)σ ≈ 4.167 are flagged. The first singular value, 5.368, has an estimate of at least 4.535 and is kept; the second, 3.232, has an estimate of at most 4.066 and is removed. In this instance the projection is cleanly onto the top singular vector.",
        "User 1’s row x = (2, −1, 0, 2) projected onto the top right singular vector is about (0.318, 0.819, −0.189, 1.089). The share of the state that survives the flag measurement is β² = ‖projection‖²/‖x‖² ≈ 0.2215, so on average about 4.5 attempts are needed before the flag reads 0. Measuring the surviving state in the item basis returns item 4 with probability about 0.595, item 2 with about 0.337, item 1 with about 0.051 and item 3 with about 0.018.",
      ],
      table: {
        caption: "User 1 in the 4 × 4 example: observed row, its projections and the resulting sampling probabilities (computed for this page).",
        headers: ["Item", "Observed entry", "Rank-1 projection", "Sample probability (rank 1)", "Sample probability (rank 2)"],
        rows: [
          ["1", "2", "0.318", "0.051", "0.011"],
          ["2", "−1", "0.819", "0.337", "0.243"],
          ["3", "0", "−0.189", "0.018", "0.002"],
          ["4", "2", "1.089", "0.595", "0.744"],
        ],
      },
      after: [
        "Two features of the paper’s model show up even at this size. First, the low-rank projection overrides the user’s own entry for item 2: the observed −1 becomes +0.82 because user 1 resembles user 3, who rates item 2 highly. That is the intended effect of collaborative filtering. Second, sampling is proportional to the squared entry, so a strongly negative projected value would be sampled as often as a strongly positive one. The paper avoids this by working with 0/1 preference matrices, where large projected entries mean likely purchases; applying the algorithm to signed ratings would need a different output rule.",
        "With the threshold raised to include two singular values the success share rises only slightly, to about 0.230 (about 4.3 attempts), and the recommendation concentrates further on item 4. The number of attempts is the factor ‖T̂ᵢ‖²/‖T̂_≥σ⁺T̂_≥σT̂ᵢ‖² that appears in the paper’s running time for Algorithm 6.1; the analysis bounds it for typical users.",
      ],
    },
    {
      heading: "How the tree scales from 4 × 4 to a billion users",
      body: [
        "The polylog(mn) in the paper’s bounds is concrete for the tree part. The table evaluates the depth of each tree, the number of random choices to draw one entry classically, the controlled rotations and tree queries to prepare one row state, and the nodes touched when one new rating arrives, for five sizes. The 10⁸ × 10⁶ row is the scale the paper’s introduction mentions; the other sizes are illustrations chosen for this page.",
      ],
      table: {
        caption: "Tree costs by matrix size (computed for this page; depth is ⌈log₂ n⌉ for a row tree and ⌈log₂ m⌉ for the row-norm tree).",
        headers: ["Users m", "Items n", "Row-tree depth", "Norm-tree depth", "Random choices per classical sample", "Rotations / queries per row state", "Nodes updated per insertion", "Entries in one dense row"],
        rows: [
          ["4", "4", "2", "2", "4", "2 / 4", "6", "4"],
          ["1,000", "1,000", "10", "10", "20", "10 / 20", "22", "1,000"],
          ["10⁶", "10⁵", "17", "20", "37", "17 / 34", "39", "10⁵"],
          ["10⁸", "10⁶", "20", "27", "47", "20 / 40", "49", "10⁶"],
          ["10⁹", "10⁷", "24", "30", "54", "24 / 48", "56", "10⁷"],
        ],
      },
      after: [
        "Two things stand out. The tree costs grow by only a few units when the matrix grows by factors of ten, which is the genuine content of Theorem 5.1; and the classical sampling column grows at the same rate as the quantum query column. The second point is the whole of Tang’s observation in one line of a table: both columns come from the same tree. What separates the quantum and classical algorithms is not loading but the later linear algebra, where the quantum algorithm pays poly(k)/ε-type factors and Tang’s classical algorithm pays much larger polynomials in k and 1/ε.",
        "The table also hides the cost of a single query. In the quantum case each query is a QRAM access over all stored entries. Jaques and Rattew’s survey argues that an active, error-corrected QRAM needs control hardware that grows with the memory size, and that the same hardware could instead run a parallel classical algorithm. The table counts queries; it does not price them.",
      ],
    },
    {
      heading: "The paper’s constants evaluated at the paper’s own sizes",
      body: [
        "Theorems 3.3 and 4.2 come with explicit formulas, so they can be evaluated. Theorem 3.3’s bound on the bad-recommendation probability, for ε = 0.1 with γ = 0.1, δ = 0.1 and ζ = 0.1, is about 0.046, so roughly one sample in twenty could be bad on average over the covered users. At ε = 0.05 the bound falls to about 0.006, and at ε = 0.2 with δ = 0.2 it rises to about 0.50, at which point it says little. For small ε the bound is close to ε² times (1 + γ)/(1 − δ − ζ), which is 1.375 at γ = δ = ζ = 0.1; the paper’s own illustration, with 90 percent of users within a factor 1.1 of the average, states an increase in error of at most a factor 1.5 for typical users.",
        "Theorem 4.2’s sufficient condition, ‖A‖_F ≥ 36√2·√(nk)/ε³, is more telling. For a 0/1 matrix ‖T‖²_F is the number of ones, and a 10⁸ × 10⁶ matrix has at most 10¹⁴ cells, so ‖T‖_F can be at most 10⁷.",
      ],
      table: {
        caption: "Theorem 4.2’s sufficient condition at n = 10⁶ items and m = 10⁸ users (computed for this page from the formula in the arXiv full text).",
        headers: ["Rank k", "ε", "Required ‖T‖_F", "Required number of ones", "As a share of 10¹⁴ cells"],
        rows: [
          ["100", "0.1", "5.09 × 10⁸", "2.59 × 10¹⁷", "2,592 (impossible)"],
          ["100", "0.3", "1.89 × 10⁷", "3.56 × 10¹⁴", "3.6 (impossible)"],
          ["100", "0.4", "7.95 × 10⁶", "6.33 × 10¹³", "0.63"],
          ["100", "0.5", "4.07 × 10⁶", "1.66 × 10¹³", "0.17"],
          ["10", "0.4", "2.52 × 10⁶", "6.33 × 10¹²", "0.063"],
        ],
      },
      after: [
        "Read this table carefully. It does not show that the algorithm fails at these sizes; the condition is sufficient, not necessary, and it comes from a worst-case concentration bound. It does show that the paper’s guarantee, taken literally at the paper’s own example scale and rank, applies only to large errors or very dense preference matrices, and that the result is an asymptotic statement about how cost scales, not a performance estimate. The same reading applies to Tang’s classical bounds, whose constants are worse.",
      ],
    },
    {
      heading: "What later papers kept, improved and overturned",
      body: [
        "Most follow-ups split into two lines: quantum papers that reused the tree and the singular value estimator, and classical papers that reused the tree for sampling. The table lists those opened for this page, with what each reports about itself.",
      ],
      table: {
        caption: "Selected follow-ups, with each paper’s own reported result (from the arXiv pages opened on 30 December 2026).",
        headers: ["Year (arXiv)", "Authors", "Direction", "Reported result"],
        rows: [
          ["2017", "Kerenidis, Prakash", "Quantum, reuses tree", "Quantum gradient descent for affine gradients; a linear-system solver in the data-structure model; later Physical Review A"],
          ["2018", "Tang", "Classical, dequantizes", "ℓ²-norm sample from a rank-k approximation in O(poly(k) log(mn)); no exponential speedup in this model"],
          ["2018", "Chakraborty, Gilyén, Jeffery", "Quantum, generalises", "Block-encoding framework covering the data-structure input; weighted least squares with a sixth-power better condition-number dependence than Kerenidis–Prakash"],
          ["2018", "Gilyén, Lloyd, Tang", "Classical, dequantizes", "Sampling-based low-rank regression with logarithmic dependence on dimension"],
          ["2019", "Chia, Gilyén, Li, Lin, Tang, Wang", "Classical, general framework", "Dimension-independent classical singular value transformation for low-rank matrices; argues QSVT in the QRAM model gives no exponential speedup"],
          ["2019", "Arrazola, Delgado, Bardhan, Lloyd", "Classical, benchmarks", "Quantum-inspired algorithms do better than their bounds but only for low rank, low condition number and very large dimension"],
          ["2023", "Bakshi, Tang", "Classical, improved", "Õ(d¹¹‖A‖⁴_F/(ε²‖A‖⁴)) against the earlier Õ(d²²‖A‖⁶_F/(ε⁶‖A‖⁶)); QSVT stated as Õ(d‖A‖_F/(ε‖A‖))"],
          ["2025", "Shen, Ji, Xiang and others", "Hardware, QRAM", "Bucket-brigade QRAM on a superconducting processor, query fidelity 0.800 (two layers) and 0.604 (three layers)"],
        ],
      },
      after: [
        "The Bakshi–Tang row is the clearest current measure of the gap. Here d is the degree of the polynomial applied to the singular values; at d = 10 the leading factors are 10¹¹ for the 2023 classical method against 10²² for the 2019 framework, before the norm and error terms. The quantum algorithm is linear in d, so a polynomial advantage remains in this model, and whether it survives the cost of building and querying the memory is not settled.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what is still open",
      body: [
        "Because it was widely reported, the paper is often summarised in ways it does not support. These are the corrections that matter when reading a secondary source.",
      ],
      bullets: [
        "“It recommends products exponentially faster than classical computers.” It is exponentially faster than classical reconstruction algorithms. Against classical algorithms with the same tree, Tang showed the gap is polynomial.",
        "“It needs no special memory.” It needs quantum query access to a classical memory of all stored entries. The paper calls this the same model as Grover’s algorithm; building it at scale is unsolved.",
        "“It reconstructs the preference matrix.” It deliberately does not. It returns one sampled product per run.",
        "“It works for every user.” Theorem 6.1 covers at least a (1 − ξ)(1 − δ − ζ) fraction of users, those whose activity is close to average.",
        "“It was tested on data.” The paper has no experiments. Numerical work on this problem came later and on the classical, quantum-inspired side.",
        "“Dequantization made it worthless.” Its data structure and singular value estimation remain standard tools, and a polynomial quantum advantage in the exponents of k and 1/ε is still open.",
      ],
      after: [
        "Three open questions remain. Whether any quantum-accessible memory can be built whose per-query cost, including error correction, is small enough for the polynomial gap with Bakshi and Tang’s classical algorithm to matter at realistic sizes. Whether recommendation tasks with less structure than low rank, where classical sampling methods do not apply, admit real quantum speedups. And whether better lower bounds can pin down the true classical cost of length-squared-sampling algorithms, since the gap is currently measured between upper bounds. For the general framework behind the quantum side, the site’s Quantum Singular Value Transformation lesson and the summary of Gilyén and co-authors’ QSVT paper are the next reading.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Recommendation Systems (arXiv:1603.08675)",
      url: "https://arxiv.org/abs/1603.08675",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the title, the two authors, the first submission on 29 March 2016, v3 of 22 September 2016 and the abstract’s O(poly(k) polylog(mn)) claim. The full text at arxiv.org/pdf/1603.08675 was also opened: checked the affiliations, Definition 3.1, Theorem 3.3 and its 90 percent illustration, Theorems 4.1 to 4.3 and their constants, Theorem 5.1 (O(log²(mn)) insertion, O(w log²(mn)) space), Lemma 5.3 (A/‖A‖_F = PᵗQ), Theorem 5.2, Algorithm 5.2, Theorem 6.1 with σ = √(ε²p/2k)‖T̂‖_F and κ = 1/3, the 10⁸ users and 10⁶ products, k no more than 100, the comparisons in Section 1.2, references [2] and [16], and Figure 1 in Appendix A.",
    },
    {
      title: "Quantum Recommendation Systems, ITCS 2017",
      url: "https://drops.dagstuhl.de/opus/volltexte/2017/8154/",
      publisher: "Schloss Dagstuhl, LIPIcs",
      note: "Opened 30 December 2026. Checked the venue (8th Innovations in Theoretical Computer Science Conference, LIPIcs volume 67), the article number and pages 49:1–49:21, the DOI 10.4230/LIPIcs.ITCS.2017.49, the publication date of 28 November 2017 and the abstract.",
    },
    {
      title: "A quantum-inspired classical algorithm for recommendation systems (arXiv:1807.04271)",
      url: "https://arxiv.org/abs/1807.04271",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the author, the submission on 10 July 2018, v3 of 9 May 2019, the DOI 10.1145/3313276.3316310 and the abstract: an ℓ²-norm sample from a rank-k approximation in O(poly(k) log(mn)) time, matching Kerenidis and Prakash up to polynomial factors.",
    },
    {
      title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning (arXiv:1910.06151)",
      url: "https://arxiv.org/abs/1910.06151",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the six authors, the submission on 14 October 2019, the DOI 10.1145/3357713.3384314 and the abstract: dimension-independent classical singular value transformation under sampling assumptions, the argument that QSVT in the QRAM model gives no exponential speedup, and the list of dequantized tasks.",
    },
    {
      title: "Quantum-inspired low-rank stochastic regression with logarithmic dependence on the dimension (arXiv:1811.04909)",
      url: "https://arxiv.org/abs/1811.04909",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Gilyén, Lloyd and Tang, the submission on 12 November 2018 and the abstract: pseudoinverse of a low-rank matrix by subsampling under length-squared sampling access, with the suggestion that other singular value transformations can be dequantized.",
    },
    {
      title: "Quantum gradient descent for linear systems and least squares (arXiv:1704.04992)",
      url: "https://arxiv.org/abs/1704.04992",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Kerenidis and Prakash, the first submission on 17 April 2017, the DOI 10.1103/PhysRevA.101.022316 and the abstract: gradient descent for affine gradients and a linear-system solver in the QRAM data-structure model.",
    },
    {
      title: "The power of block-encoded matrix powers: improved regression techniques via faster Hamiltonian simulation (arXiv:1804.01973)",
      url: "https://arxiv.org/abs/1804.01973",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Chakraborty, Gilyén and Jeffery, the submission on 5 April 2018, the DOI 10.4230/LIPIcs.ICALP.2019.33 and the abstract: block-encodings covering matrices stored in a data structure, singular value estimation for block-encoded matrices, and the sixth-power improvement in condition-number dependence for weighted least squares over Kerenidis and Prakash.",
    },
    {
      title: "An Improved Classical Singular Value Transformation for Quantum Machine Learning (arXiv:2303.01492)",
      url: "https://arxiv.org/abs/2303.01492",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Bakshi and Tang, the submission on 2 March 2023 and the abstract’s three running times: Õ(d¹¹‖A‖⁴_F/(ε²‖A‖⁴)) for the new classical algorithm, Õ(d²²‖A‖⁶_F/(ε⁶‖A‖⁶)) for the earlier one, and Õ(d‖A‖_F/(ε‖A‖)) for QSVT.",
    },
    {
      title: "Quantum-inspired algorithms in practice (arXiv:1905.10415)",
      url: "https://arxiv.org/abs/1905.10415",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Arrazola, Delgado, Bardhan and Lloyd, the DOI 10.22331/q-2020-08-13-307 and the abstract: benchmarks on movie recommendation and portfolio problems, performance better than the bounds but good only for low rank, low condition number and very large dimension.",
    },
    {
      title: "Experimental realization of the bucket-brigade quantum random access memory (arXiv:2506.16682)",
      url: "https://arxiv.org/abs/2506.16682",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the first authors (Shen, Ji, Xiang, Wang), the submission on 20 June 2025 and the abstract: two- and three-layer bucket-brigade QRAMs on a superconducting processor with reported query fidelities of 0.800 ± 0.026 and 0.604 ± 0.005, and a router decomposition with more than 30 percent lower depth.",
    },
    {
      title: "QRAM: A Survey and Critique (arXiv:2305.10310)",
      url: "https://arxiv.org/abs/2305.10310",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Jaques and Rattew, the submission on 17 May 2023, v2 of 9 November 2025, the DOI 10.22331/q-2025-12-02-1922 and the abstract: the active and passive QRAM distinction, the opportunity-cost argument against active QRAM for quantum linear algebra, and the conclusion that cheap, scalable passive QRAM is unlikely with existing proposals.",
    },
    {
      title: "Quantum Machine Learning Algorithms: Read the Fine Print",
      url: "https://scottaaronson.com/papers/qml.pdf",
      publisher: "Scott Aaronson (author’s copy)",
      note: "Opened 30 December 2026. Checked the four caveats for HHL-type algorithms (loading the input, simulating the matrix, the condition number, reading the output) and the call to compare against the best classical algorithm for the same task, including fast classical sampling.",
    },
  ],
};
