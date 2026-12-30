import type { DeepProfile } from "../deepTypes";

export const liuArunachalamTemmeRigorousSpeedup2021Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The concept class: a secret half-circle of exponents",
      body: [
        "Everything in the paper lives in the group Z_p*, the numbers 1, 2, …, p − 1 under multiplication modulo a prime p. A generator g is a number whose powers g⁰, g¹, …, g^(p − 2) run through every element exactly once, so each x in the group has a unique exponent y with gʸ = x mod p. That exponent is the discrete logarithm, log_g x. The exponents behave like positions on a clock with p − 1 marks, wrapping around after p − 2.",
        "A concept in the paper’s class is fixed by a secret mark s on that clock. The concept f_s gives x the label +1 if log_g x lies in the stretch of marks s, s + 1, …, s + (p − 3)/2, and −1 otherwise. That stretch contains (p − 1)/2 marks, exactly half of the clock, so every concept splits the group into two equal halves. The learner sees labelled pairs (x, f_s(x)) with x drawn uniformly, and must predict labels of fresh points. It is not told s.",
        "Two facts make this useful. First, the data are cheap to generate classically: choose a random exponent y, publish x = gʸ mod p and read the label off y. The paper’s Lemma 7 states this, and it is what lets a classical verifier challenge a quantum prover later in the paper. Second, labelling a new x requires knowing roughly where log_g x sits on the clock. If the secret were s = 0, the label would essentially be the most significant bit of the discrete logarithm, which Blum and Micali showed is as hard to guess with a small advantage as the discrete logarithm itself.",
        "Liu, Arunachalam and Temme turn this into their Theorem 1. Any efficient classical learner that reached test accuracy 1/2 + 1/poly(n), where n is the number of bits of p, could be converted into a predictor for that hard bit, so under the assumption that discrete logs are classically hard, no such learner exists. The assumption is stated in Appendix B for a fixed prime and generator, a detail that matters for the later debate described below.",
      ],
    },
    {
      heading: "Worked example: p = 47, where the labels hide an arc",
      body: [
        "To see the structure, this page rebuilds the class on a prime small enough to tabulate: p = 47, generator g = 5 and secret s = 10. The number 5 is a generator because its order divides 46 = 2 × 23, 5² = 25 is not 1, and 5²³ ≡ 46 ≡ −1 mod 47, so its order is the full 46. The positive stretch is exponents 10 to 32, which is 23 of the 46 marks. A prime this small gives no hardness at all, since a table of all 46 powers settles every discrete log; the example shows geometry, not difficulty.",
        "The table lists the first ten group elements with their discrete logarithms and labels. The offset column is (log x − s) mod 46; the label is +1 exactly when the offset is at most 22.",
      ],
      table: {
        caption: "The concept f_10 for p = 47, g = 5, for x = 1 to 10. Computed for this page with Python 3.13 and NumPy 2.5.3 on 30 December 2026.",
        headers: ["x", "log₅ x mod 47", "Offset from s = 10", "Label"],
        rows: [
          ["1", "0", "36", "−1"],
          ["2", "18", "8", "+1"],
          ["3", "20", "10", "+1"],
          ["4", "36", "26", "−1"],
          ["5", "1", "37", "−1"],
          ["6", "38", "28", "−1"],
          ["7", "32", "22", "+1"],
          ["8", "8", "44", "−1"],
          ["9", "40", "30", "−1"],
          ["10", "19", "9", "+1"],
        ],
      },
      after: [
        "Reading the labels for x = 1, 2, …, 46 in numerical order, they change sign 25 times; the 23 positive points are 2, 3, 7, 10, 12, 13, 15, 16, 17, 18, 22, 24, 26, 27, 28, 33, 36, 38, 39, 41, 42, 43 and 46. Reading the same labels in exponent order, they form one block of 23 minus signs and one block of 23 plus signs on the cycle, so there are only 2 changes. That contrast, 25 against 2, is Figure 1 of the paper in miniature: random-looking in the input space, a single arc in log space.",
        "Lemma 7’s sampling trick also checks out here. Choosing y = 25 gives x = 5²⁵ mod 47 = 22 with label +1, since 25 lies between 10 and 32; choosing y = 40 gives x = 9 with label −1. Nobody computed a discrete log to produce these examples.",
      ],
    },
    {
      heading: "The feature map on the same prime: intervals of eight exponents",
      body: [
        "The paper’s feature state for x is an equal superposition of the 2ᵏ group elements x, xg, xg², …, xg^(2ᵏ − 1). In exponent language it is a window of 2ᵏ consecutive marks starting at log_g x. For p = 47 this page takes k = 3, so each state covers 8 marks and is a vector with eight entries equal to 1/√8. For x = 2, whose log is 18, the window is exponents 18 to 25 and the state is spread over the elements 2, 3, 10, 15, 22, 28, 42 and 46. For x = 3, log 20, it covers 3, 15, 16, 22, 28, 33, 42 and 46. The two share six elements.",
        "The kernel K₀(x, x′) = |⟨φ(x)|φ(x′)⟩|² therefore equals (c/8)², where c is the number of shared marks. If the logs differ by d marks around the cycle, c = 8 − d for d below 8 and c = 0 otherwise. The table gives the values, each computed both from the vectors and from the formula. For x = 2 and x = 3, d = 2 and K₀ = (6/8)² = 0.5625.",
      ],
      table: {
        caption: "Ideal kernel values for p = 47, g = 5, k = 3, as a function of the exponent distance d between two inputs. Computed for this page; the pairs use x = 31 (log 3) and x′ = 5^(3 + d) mod 47.",
        headers: ["Distance d", "Example pair (x, x′)", "Shared marks c", "K₀ = (c/8)²"],
        rows: [
          ["0", "(31, 31)", "8", "1"],
          ["1", "(31, 14)", "7", "0.765625"],
          ["2", "(31, 23)", "6", "0.5625"],
          ["4", "(31, 11)", "4", "0.25"],
          ["5", "(31, 8)", "3", "0.140625"],
          ["7", "(31, 12)", "1", "0.015625"],
          ["8", "(31, 13)", "0", "0"],
          ["20", "(31, 46)", "0", "0"],
        ],
      },
      code: {
        caption: "Labels and ideal kernel values for the p = 47 example. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: labels of x = 1..12: [-1, 1, 1, -1, -1, -1, 1, -1, -1, 1, -1, 1]; labels in log order: ----------+++++++++++++++++++++++-------------; K0(5, 25) = 0.765625, K0(2, 3) = 0.5625, K0(2, 46) = 0.140625.",
        lines: [
          "import numpy as np",
          "p, g, k, s = 47, 5, 3, 10                 # prime, generator, 2^k = 8, secret start",
          "N, half = p - 1, (p - 3) // 2             # group order 46, interval offset 22",
          "log = {pow(g, e, p): e for e in range(N)}  # discrete-log table (only possible for tiny p)",
          "label = lambda x: 1 if (log[x] - s) % N <= half else -1",
          "def phi(x):                               # |phi(x)> = 2^(-k/2) sum_i |x g^i>",
          "    v = np.zeros(p)",
          "    for i in range(2 ** k):",
          "        v[x * pow(g, i, p) % p] = 1",
          "    return v / np.sqrt(2 ** k)",
          "K0 = lambda a, b: float(phi(a) @ phi(b)) ** 2",
          "print(\"labels of x = 1..12:\", [label(x) for x in range(1, 13)])",
          "print(\"labels in log order:\", \"\".join(\"+\" if label(pow(g, e, p)) > 0 else \"-\" for e in range(N)))",
          "print(\"K0(5, 25) =\", round(K0(5, 25), 6), \" K0(2, 3) =\", round(K0(2, 3), 6), \" K0(2, 46) =\", round(K0(2, 46), 6))",
        ],
      },
      after: [
        "Note what the kernel never needs: the secret s. It compares two inputs by how close their discrete logarithms are, which is exactly the quantity a classical computer cannot get at for large p. The paper’s Lemma 12 makes this precise: estimating K₀ to within 0.01 for arbitrary inputs would solve a version of the discrete log problem, so for large p the kernel is classically hard to estimate, not merely believed to be.",
      ],
    },
    {
      heading: "Why a separating hyperplane exists: the halfspace state and Δ",
      body: [
        "Linear separability comes from one more state, which the paper calls the halfspace state: an equal superposition over all group elements whose exponents lie in the secret stretch. Its overlap with a feature state measures how much of the feature window falls inside the positive stretch. If the whole window of 2ᵏ marks lies inside, the squared overlap is 2ᵏ divided by (p − 1)/2; if the window lies entirely outside, it is 0. A hyperplane at half the maximum then separates the two cases, and only points whose windows straddle a boundary of the stretch can land on the wrong side.",
        "On the toy example the maximum is 8/23 ≈ 0.348. Counting windows over all 46 inputs: 16 lie fully inside the positive stretch, 16 lie fully outside, and 14 straddle a boundary, two for each partial count from 1 to 7. A threshold between counts 4 and 5 misclassifies 7 of the straddling points, giving 39 of 46 correct, about 84.8%. The paper’s quantity Δ = 2^(k+1)/p is 16/47 ≈ 0.340 here, close to the straddling fraction 14/46 ≈ 0.304, and the error rate 7/46 ≈ 0.152 is close to Δ/2 ≈ 0.170.",
      ],
      table: {
        caption: "Where the p = 47 windows sit relative to the secret stretch (offsets 0 to 22 are labelled +1). Computed for this page.",
        headers: ["Offset of log x from s", "Shared marks with positive stretch", "Squared overlap with halfspace state", "True label", "Hyperplane at c = 4.5 says"],
        rows: [
          ["0 to 15 (16 points)", "8", "8/23 ≈ 0.348", "+1", "+1"],
          ["16 to 18 (3 points)", "7, 6, 5", "0.266 to 0.136", "+1", "+1"],
          ["19 to 22 (4 points)", "4, 3, 2, 1", "0.087 to 0.005", "+1", "−1 (errors)"],
          ["23 to 38 (16 points)", "0", "0", "−1", "−1"],
          ["39 to 42 (4 points)", "1, 2, 3, 4", "0.005 to 0.087", "−1", "−1"],
          ["43 to 45 (3 points)", "5, 6, 7", "0.136 to 0.266", "−1", "+1 (errors)"],
        ],
      },
      after: [
        "In the paper the window length is not 8 out of 46 but 2ᵏ with k = n − t·log n, which makes Δ of order n^(−t). The fraction of awkward points then shrinks polynomially as p grows, and Lemmas 13 and 14 show that all other points sit at distance of order Δ from the hyperplane, with the paper giving the margin as Δ/√(8 + 2Δ²). The trade-off is visible: a longer window makes more points ambiguous, a shorter one makes the margin thinner and the kernel values harder to resolve with finite shots.",
      ],
    },
    {
      heading: "Training a toy SVM on the p = 47 data",
      body: [
        "The paper’s learner never sees the halfspace state; it only sees kernel values between training points. To check that an ordinary SVM finds the arc from those values alone, this page drew 24 of the 46 inputs at random (13 of them positive), used the paper’s shifted kernel K = (K₀ + 1)/2, which absorbs the bias term, and solved the dual problem of an L2 soft-margin SVM with regularisation C = 10 using SciPy’s bounded L-BFGS-B optimiser. The fitted model labelled all 24 training points correctly and 20 of the 22 unseen points.",
        "The two errors were x = 35 and x = 34, at offsets 23 and 24, the first two marks just past the end of the positive stretch. They are exactly the kind of boundary points the margin argument expects to be hard, because their windows overlap with those of positive training points. For contrast, a nearest-neighbour rule that copies the label of the numerically closest training x got 8 of 22 test points right, which on 22 points is consistent with guessing.",
        "This shows only that the geometry works. It shows no classical hardness: at p = 47 a classical learner can tabulate all 46 logarithms and learn s perfectly. The paper’s separation is about primes with hundreds or thousands of bits, where no such table can be built.",
      ],
    },
    {
      heading: "The chain of lemmas behind Theorems 1 and 2",
      body: [
        "The proofs are spread across five appendices. The table maps the main steps, as read in the full text of the arXiv version, with the role each one plays.",
      ],
      table: {
        caption: "Main steps of the proof in Liu, Arunachalam and Temme (arXiv 2010.02174v2), paraphrased for this page.",
        headers: ["Step", "Statement in plain words", "Role"],
        rows: [
          ["Lemmas 4 and 5", "Deciding the top half of the discrete log on a 1/2 + 1/poly(n) fraction of inputs, or under a promise, is as hard as discrete log (via Blum–Micali)", "Hardness source for Theorem 1"],
          ["Lemma 7", "Labelled examples can be generated classically from random exponents", "Classical data access only; enables the verifier corollary"],
          ["Theorem 8", "The class is learnable in BQP by computing discrete logs directly", "Shows the class is quantum-easy at all"],
          ["Lemma 12", "Estimating the kernel to ±0.01 would solve a discrete-log variant", "Kernel is classically hard to estimate"],
          ["Lemmas 13 and 14", "The halfspace state gives a hyperplane with margin of order Δ for all but about a Δ fraction of points", "Large-margin separability"],
          ["Lemmas 16 to 19", "With R = O(m⁴) shots per entry, noisy and exact SVM decision values differ by at most 0.01", "Robustness to sampling noise"],
          ["Lemmas 20 and 21", "Margin-based generalisation bound, strengthened so test points also avoid the boundary", "Turns training margin into test accuracy"],
          ["Theorem 2", "Test accuracy at least 0.99 with probability at least 2/3", "Quantum learnability with a generic SVM"],
        ],
      },
      after: [
        "The strengthened bound in Lemma 21 is the subtle step. Noise can flip the sign of a decision value that is close to zero, so it is not enough to know that test points are classified correctly; the proof needs most of them classified correctly by a clear margin, here 0.1, so that a perturbation of 0.01 cannot flip them. The paper obtains this by mapping the soft-margin problem to a hard-margin one in a larger space and using fat-shattering dimension bounds.",
      ],
    },
    {
      heading: "What the robustness guarantee costs in shots",
      body: [
        "The noise model treats each estimated kernel entry as the true value plus an independent error with mean zero, variance at most 1/R and magnitude at most 1/2. Lemma 19 then gives a perturbation of order m^(11/6)/√R in the decision function, which falls below 0.01 once R grows like m⁴. These are big-O statements with unstated constants, so the table below shows only how the counts scale, not actual run times.",
      ],
      table: {
        caption: "Scaling of the kernel-estimation workload under R = m⁴ shots per entry, ignoring the unstated constants. Computed for this page.",
        headers: ["Training points m", "Kernel entries m²", "Shots per entry m⁴", "Total shots m⁶", "Paper’s error rate scale m^(−1/3)"],
        rows: [
          ["100", "1.0 × 10⁴", "1.0 × 10⁸", "1.0 × 10¹²", "0.215"],
          ["1,000", "1.0 × 10⁶", "1.0 × 10¹²", "1.0 × 10¹⁸", "0.100"],
          ["10,000", "1.0 × 10⁸", "1.0 × 10¹⁶", "1.0 × 10²⁴", "0.046"],
        ],
      },
      after: [
        "The table shows why the paper calls the result polynomial and why it is still demanding. Every number grows only polynomially in m, which is all complexity theory asks, but the total shot count grows like the sixth power of the training set size, and each shot runs a fault-tolerant discrete-log circuit. A single estimate of a kernel value q = 0.5 has spread √(q(1 − q)/R), 0.005 with 10,000 shots; the m⁴ requirement comes from the combined effect of m² such errors on the SVM’s solution.",
      ],
    },
    {
      heading: "How Δ shrinks at sizes where discrete logs are hard",
      body: [
        "Because p is about 2ⁿ and the window has 2ᵏ = 2ⁿ/nᵗ elements, Δ = 2^(k+1)/p is about 2·n^(−t). The table evaluates this for three bit lengths and three choices of t. The choice of t is the designer’s, so these rows are illustrations of the formula rather than values from the paper.",
      ],
      table: {
        caption: "Δ ≈ 2·n^(−t) and the window exponent k = n − t·log₂ n for illustrative sizes. Computed for this page.",
        headers: ["Bits n", "t", "k (rounded)", "Δ ≈ 2·n^(−t)"],
        rows: [
          ["64", "1", "58", "3.1 × 10⁻²"],
          ["64", "3", "46", "7.6 × 10⁻⁶"],
          ["256", "1", "248", "7.8 × 10⁻³"],
          ["256", "3", "232", "1.2 × 10⁻⁷"],
          ["2048", "2", "2026", "4.8 × 10⁻⁷"],
          ["2048", "3", "2015", "2.3 × 10⁻¹⁰"],
        ],
      },
      after: [
        "Small Δ means few ambiguous points but also a thin margin, which is why the analysis ties t to the polynomial number of training points (the paper sets Δ of order n^(−t) with t = c/3 when m = n^c). It also shows why the kernel does not suffer from exponential concentration: a random pair of inputs overlaps with probability of order Δ, which is polynomially small, and when they do overlap the kernel value is a sizeable fraction, not an exponentially small number.",
      ],
    },
    {
      heading: "Later work: extensions, limits and a disputed step",
      body: [
        "The paper sits at the centre of a small literature on provable quantum learning separations. The table summarises the follow-ups this page checked, in order of first posting.",
      ],
      table: {
        caption: "Selected follow-ups, with dates from their arXiv or journal pages opened on 30 December 2026.",
        headers: ["First posted", "Authors", "What they showed", "Relation to this paper"],
        rows: [
          ["Nov 2020", "Huang, Broughton, Mohseni, Babbush, Boixo, Neven, McClean", "Classical learners with data can predict some classically hard functions; prediction-error bounds as a test; numerics up to 30 qubits", "Complementary warning: hardness to compute is not hardness to learn"],
          ["May 2021", "Glick, Gujarati, Córcoles, Kim, Kandala, Gambetta, Temme", "Covariant quantum kernels for group-structured data, fiducial state tuned by kernel alignment, run on 27 superconducting qubits (Nature Physics 2024)", "Generalises the group-based kernel idea toward hardware"],
          ["Jun 2021", "Kübler, Buchholz, Schölkopf", "Quantum kernels help only with problem knowledge built into the circuit; evaluation may need exponentially many measurements", "Explains why the discrete-log kernel works and generic ones may not"],
          ["Jul 2022", "Jäger, Krems", "Variational classifiers and kernel SVMs can solve a k-Forrelation task, which is PromiseBQP-complete", "Argues the discrete-log task lies in NP and cannot cover all of BQP"],
          ["Aug 2022", "Thanasilp, Wang, Cerezo, Holmes", "Expressive, global, entangling or noisy embeddings make kernel values concentrate exponentially", "Sets a condition the discrete-log kernel happens to meet"],
          ["Jun 2023", "Gyurik, Dunjko", "Separation holds under a stronger fixed-family assumption, or for a modified class; hardness here is in evaluating, not identifying", "Questions whether the standard assumption suffices"],
        ],
      },
      after: [
        "The Gyurik and Dunjko point deserves care. In Section 3.1 of their 2023 paper they write that they could not obtain a learning separation for the discrete-log class from the standard Blum–Micali assumption using the original proof ideas, and call the result not directly supported by the provided proof. They then prove the separation for the unchanged class under an assumption they name DLP-fixed, that some fixed sequence of primes and generators is classically hard, and for a modified class under the standard assumption, at the cost of kernel compatibility. The quantum side of the paper is not in question, and Liu and coauthors had stated their assumption for a fixed p and g.",
        "A 2026 review of non-variational quantum kernel methods by Tanner, Kam and Wang describes provable advantages as demonstrated for specific constructions while dequantisation results rule out exponential advantages under realistic data structures, and treats exponential concentration as the kernel analogue of barren plateaus.",
      ],
    },
    {
      heading: "Common misreadings and open questions",
      body: [
        "The paper is often cited in one line that is wider than the theorem.",
      ],
      bullets: [
        "Misreading: quantum kernels have been proven better than classical machine learning. The proof covers one constructed class, under one cryptographic assumption, on fault-tolerant hardware.",
        "Misreading: the advantage comes from a large Hilbert space. It comes from the discrete-log structure built into the feature map; Kübler and coauthors argue a large feature space alone hurts generalisation.",
        "Misreading: the speed-up was demonstrated. The paper is a proof with no experiment, and the later 27-qubit covariant-kernel run is described in its abstract as a demonstration of a kernel family on a coset problem, not as a test of this separation.",
        "Misreading: the quantum computer trains the model. Only kernel estimation is quantum; the SVM is solved classically as a convex problem.",
        "Open: a feature map that is both classically hard and useful on data people care about, which the authors themselves list as future work.",
        "Open: shallow versions of such maps that error mitigation could handle; the paper suggests its noise analysis may help here but does not show it.",
        "Open: the weakest hardness assumption under which the original kernel-compatible class keeps its separation, the gap Gyurik and Dunjko identified.",
      ],
    },
  ],
  refs: [
    {
      title: "A rigorous and robust quantum speed-up in supervised machine learning (arXiv 2010.02174)",
      url: "https://arxiv.org/abs/2010.02174v2",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the title, the three authors, v1 of 5 October 2020 and v2 of 30 November 2020, the DOI 10.1038/s41567-021-01287-z and the abstract. Also opened the full text at arxiv.org/pdf/2010.02174 and read the Berkeley and IBM affiliations, the concept class f_s with interval length (p − 3)/2, Theorems 1, 2 and 8, Lemmas 4, 5, 7, 12 to 14 and 16 to 21, the feature state over 2ᵏ powers with k = n − t log n and Δ = 2^(k+1)/p, the Õ(n³) gate count, the all-zeros kernel-estimation circuit of Figure 2, the noise model and R = O(m⁴), the fixed p, g assumption in Appendix B, the appendix titles and the statement that the problem is not practically motivated.",
    },
    {
      title: "A rigorous and robust quantum speed-up in supervised machine learning (journal page)",
      url: "https://www.nature.com/articles/s41567-021-01287-z",
      publisher: "Nature Physics",
      note: "Opened 30 December 2026. Checked the title, the three authors, the journal, volume 17 and pages 1013–1017, year 2021.",
    },
    {
      title: "Quantum kernels can solve machine learning problems that are hard for all classical methods",
      url: "https://research.ibm.com/blog/quantum-kernels",
      publisher: "IBM Research blog",
      note: "Opened 30 December 2026. IBM’s own account, read as the company’s claims: the visible date of 12 July 2021, the description of an end-to-end provable speed-up with classical data access, and the caveats that many real problems lack the needed cyclic structure and that such kernels may be beyond the hardware then available.",
    },
    {
      title: "Power of data in quantum machine learning",
      url: "https://arxiv.org/abs/2011.01938",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the seven authors, submission on 3 November 2020 (v2 10 February 2021), the DOI 10.1038/s41467-021-22539-9 and the abstract’s points: classical models with data can predict some hard functions, prediction-error bounds, a projected quantum model, engineered data sets and experiments up to 30 qubits.",
    },
    {
      title: "Covariant quantum kernels for data with group structure (arXiv 2105.03406)",
      url: "https://arxiv.org/abs/2105.03406",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the seven authors including Temme, submission on 7 May 2021 (v2 21 March 2022), the abstract’s kernels defined by a group representation and a fiducial state tuned by kernel alignment, the coset learning problem, and the run on 27 qubits of a superconducting processor.",
    },
    {
      title: "Covariant quantum kernels for data with group structure (journal page)",
      url: "https://www.nature.com/articles/s41567-023-02340-9",
      publisher: "Nature Physics",
      note: "Opened 30 December 2026. Checked the journal, volume 20, pages 479–483 (2024), the 27-qubit experiment and that the reference list cites Liu, Arunachalam and Temme; the page reports no classification accuracies.",
    },
    {
      title: "The inductive bias of quantum kernels",
      url: "https://arxiv.org/abs/2106.03747v1",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Kübler, Buchholz and Schölkopf, the date of 7 June 2021 and the abstract’s arguments: large feature spaces hinder generalisation, efficient evaluation alone is no advantage, possible advantage for low-dimensional RKHSs with classically hard functions, and the possible need for exponentially many measurements.",
    },
    {
      title: "Exponential concentration in quantum kernel methods",
      url: "https://arxiv.org/abs/2208.11060v2",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the four authors, submission on 23 August 2022 (v2 14 April 2024) and the abstract: four sources of concentration (expressivity, global measurements, entanglement, noise) and the result that polynomially many shots give input-independent predictions.",
    },
    {
      title: "Universal expressiveness of variational quantum classifiers and quantum kernels for support vector machines",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9895068",
      publisher: "PubMed Central",
      note: "Opened 30 December 2026. Full text of Jäger and Krems, published 2 February 2023 (DOI 10.1038/s41467-023-36144-5). Checked the k-Forrelation classification problem, the PromiseBQP-completeness argument and the passage on Liu and coauthors: DLP_1/2 is presumed to be in NP, so it cannot be BQP-complete and their result does not generalise to all BQP problems. Also opened the arXiv page 2207.05865 for the dates.",
    },
    {
      title: "Exponential separations between classical and quantum learners",
      url: "https://arxiv.org/html/2306.16028v2",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full HTML text of Gyurik and Dunjko (v1 28 June 2023, v2 13 November 2024). Read Section 3.1: the description of the discrete-log class as a CC/QQ separation, the statement that it is not directly supported by the provided proof under the Blum–Micali assumption, the DLP-fixed assumption for the unchanged class, the modified classes under the standard assumption, and the point that the hardness lies in evaluating rather than identifying the concept.",
    },
    {
      title: "Challenges and opportunities in quantum machine learning",
      url: "https://arxiv.org/pdf/2303.09491v1.pdf",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Review by Cerezo, Verdon, Huang, Cincio and Coles. Checked that it cites Liu, Arunachalam and Temme in its reference list without discussing the construction, and its statements that no exponential advantage is known for purely classical data and that polynomial advantages remain plausible.",
    },
    {
      title: "Non-variational supervised quantum kernel methods: a review",
      url: "https://arxiv.org/pdf/2604.07896",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Review by Tanner, Kam and Wang dated 10 April 2026. Checked its treatment of exponential concentration as a parallel to barren plateaus with four sources, its account of tensor-network dequantisation reducing claimed exponential advantages, and its summary that provable advantages exist for specific constructions.",
    },
  ],
};
