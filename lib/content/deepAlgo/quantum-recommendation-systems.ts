import type { DeepProfile } from "../deepTypes";

export const quantumRecommendationSystems: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "The 2016 model: a hidden 0/1 matrix, a random subsample and a bound on bad recommendations",
      body: [
        "Kerenidis and Prakash (arXiv:1603.08675, read here in its full PDF) start from a hidden m × n matrix T whose entry Tᵢⱼ is 1 if product j is a good recommendation for user i and 0 otherwise (their Definition 3.1). Good could mean a rating above a threshold or membership in a user’s top 100. The system never sees T. It sees a subsample T̂ in which each entry is kept with probability p and then divided by p, so that every entry of T̂ has the right expected value.",
        "The paper then reduces recommending to sampling. Its Lemma 3.2 says that if a matrix T̃ satisfies ‖T − T̃‖_F ≤ ε‖T‖_F, a sample from T̃ is a bad recommendation with probability at most (ε/(1 − ε))². That bound is 0.0123 at ε = 0.1 and 0.184 at ε = 0.3, values computed for this page. Theorem 3.3 turns the average guarantee into a per-user one for a subset of typical users whose row norms lie close to the average; the authors note that if 90% of users lie between 1/1.1 and 1.1 times the average, the error grows by at most a factor of 1.5.",
        "What T̃ to sample from comes from Achlioptas and McSherry’s matrix reconstruction, which the paper extends in Theorems 4.1 to 4.3. Instead of a fixed rank k, it projects onto all singular directions of T̂ above a threshold σ, with a band [(1 − κ)σ, σ) where directions may be kept or not. Theorem 4.3 gives ‖A − Â_{≥σ,κ}‖_F ≤ 9ε‖A‖_F for κ = 1/3 and μ = ε²p/2, provided p ≥ 36√2·√(nk)/(‖A‖_F ε³). That last condition is a large-matrix requirement: for a constant p, ‖A‖_F must be at least of order √(nk)/ε³.",
      ],
      bullets: [
        "Low-rank assumption: ‖T − T_k‖_F ≤ ε‖T‖_F for small ε and small k; the paper mentions k ≤ 100.",
        "Constant sampling probability p, which the proof of the main theorem needs for its running time.",
        "Typical users: the guarantee covers at least (1 − ξ)(1 − δ − ζ)m users, not all of them.",
      ],
    },
    {
      heading: "Inside the quantum routine: tree access, singular value estimation and thresholded projection",
      body: [
        "Theorem 5.1 of the paper describes the memory. Observed entries arrive one at a time and are stored in O(w log²(mn)) space for w entries, each insertion costing O(log²(mn)). A quantum algorithm with access to the structure performs |i⟩|0⟩ → |i⟩|Aᵢ⟩, the normalised row, and |0⟩|j⟩ → |Ã⟩|j⟩, a state whose amplitudes are the row norms, in polylog(mn) time. Lemma 5.3 combines the two maps into isometries P and Q with A/‖A‖_F = PᵀQ and a unitary W whose eigenvalues e^(iθᵢ) satisfy cos(θᵢ/2) = σᵢ/‖A‖_F.",
        "Phase estimation on W is the singular value estimation of Theorem 5.2: it maps Σαᵢ|vᵢ⟩ to Σαᵢ|vᵢ⟩|σ̄ᵢ⟩ with σ̄ᵢ within ±ε‖A‖_F of σᵢ, in O(polylog(mn)/ε) time, with failure probability 1/poly(n). Theorem 5.4 adds a threshold test, uncomputation and post-selection to output the state proportional to the projection of x onto singular directions above σ, in expected time O(polylog(mn)·‖A‖_F·‖x‖²/(σ·‖projection of x‖²)). The cost depends on σ, not on the condition number.",
        "Algorithm 6.1 applies this to row i of T̂ with σ = √(ε²p/(2k))·‖T̂‖_F and κ = 1/3, giving expected time O(polylog(mn)·√k·‖T̂ᵢ‖²/(√p·‖projected row‖²)), and then measures. Theorem 6.1 shows that for most typical users this is O(polylog(mn)·poly(k)). In the notation K = ‖A‖_F²/σ² used by later papers, the paper’s threshold gives K = 2k/(ε²p): 55.6 for k = 2, ε = 0.3, p = 0.8, and 4,000 for k = 10, ε = 0.1, p = 0.5, both computed for this page. Those values matter because every classical bound below is a power of K.",
        "The paper’s classical comparison is preprocessing polynomial in the dimensions, O(nk) memory, then O(nk) time per recommendation, and it states that the data structure does not change the complexity of classical reconstruction. That sentence is the one Tang’s work overturned: the tree does help a classical algorithm, if the algorithm samples instead of reconstructing.",
      ],
    },
    {
      heading: "Worked example: a 20 × 12 rank-2 preference matrix with 48 hidden ratings",
      body: [
        "The example is an illustration built for this page; the existing pages on dequantization use a 4-entry vector, a 1,000 × 50 matrix product and a 2,000 × 500 matrix, and none uses a preference matrix with missing entries. Twenty users each have two taste weights, integers from 0 to 3 drawn with NumPy seed 2026. Twelve items each have two genre weights from 0 to 2; items 0 to 5 lean mostly towards the first genre and items 6 to 11 mostly towards the second. The true score Tᵢⱼ is the dot product of the two weight pairs, so T has rank exactly 2, entries from 0 to 9, ‖T‖_F² = 2,908 and singular values 51.50 and 15.99.",
        "Each entry is observed independently with p = 0.8 (seed 2), which left 192 of 240 entries visible; one user, number 19, has no hidden entries. The observed matrix T̂ holds Tᵢⱼ/0.8 where seen and 0 elsewhere. Its singular values are 54.13, 20.76, 10.59, 9.97 and 7.55: the missing entries turn a rank-2 matrix into a full-rank one, but the top two stand out. ‖T̂‖_F² = 3,770.31. A threshold halfway between the second and third singular values, σ = 15.68, gives K = ‖T̂‖_F²/σ² = 15.34.",
        "Projecting T̂ onto its top two right singular vectors brings the relative Frobenius error against the true T down from 0.471 to 0.310. That is far from the paper’s 9ε guarantee, and Theorem 4.3 explains why: with n = 12, k = 2 and ‖T‖_F = 53.93, its condition on p evaluates to 4.6 at ε = 1 and 171 at ε = 0.3, impossible values for a probability. A 20 × 12 matrix is simply too small for the theorem. The projection still helps, as user 4 shows.",
        "User 4 has tastes (2, 1). The true row is (4, 4, 2, 5, 2, 4, 2, 1, 4, 2, 1, 3); items 4, 5 and 7 are hidden, with true scores 2, 4 and 1, so the right recommendation among unseen items is item 5. The observed row, rescaled, is (5, 5, 2.5, 6.25, 0, 0, 2.5, 0, 5, 2.5, 1.25, 3.75). Its projection onto the top two singular directions is (3.72, 3.73, 1.59, 5.65, 1.53, 2.93, 3.08, 1.81, 4.81, 2.77, 1.12, 3.33), 21.4% away from the true row. Squaring and normalising gives the distribution an ideal quantum run samples from: item 3 with probability 0.247, item 8 with 0.179, items 1 and 0 with about 0.107 each.",
        "A recommender would discard samples of items the user has already rated. Restricted to the hidden items 4, 5 and 7, the squared projections give probabilities 0.165, 0.604 and 0.231, so an ideal run followed by that filter recommends the correct item 5 about six times in ten, and item 7, the worst of the three, about one time in four. That is the benchmark the classical runs below are compared with.",
      ],
      table: {
        caption: "The partial-sum tree for user 4’s observed row, padded to 16 leaves (QuantumAtlas calculation). Each node holds the sum of squared entries below it; the path to item 3 multiplies the ratios 101.5625/148.4375, 95.3125/101.5625, 45.3125/95.3125 and 39.0625/45.3125.",
        headers: ["Level", "Node values (left to right)", "Step to item 3", "Ratio taken"],
        rows: [
          ["Root", "148.4375", "Start", "—"],
          ["1", "101.5625, 46.875", "Go left", "0.6842"],
          ["2", "95.3125, 6.25, 46.875, 0", "Go left", "0.9385"],
          ["3", "50, 45.3125, 0, 6.25, 31.25, 15.625, 0, 0", "Go right", "0.4754"],
          ["Leaves", "25, 25, 6.25, 39.0625, 0, 0, 6.25, 0, 25, 6.25, 1.5625, 14.0625, then four zeros", "Pick leaf 3", "0.8621"],
          ["Result", "Product of the four ratios", "Item 3 drawn", "0.2632 = 39.0625/148.4375"],
        ],
      },
      after: [
        "Four random choices draw one item, because 12 items need a tree with 16 leaves and log₂ 16 = 4 levels. Exactly the same ratios are the rotation angles a quantum computer would use to load the row as amplitudes, which is the point Tang’s paper makes: the structure that loads |T̂₄⟩ also samples from its squared entries.",
      ],
    },
    {
      heading: "The same matrix through Tang’s classical pipeline",
      body: [
        "Tang’s algorithm (arXiv:1807.04271, read here in its full PDF, v3 of 9 May 2019) has three stages, which this page ran on the example. First, a modified Frieze–Kannan–Vempala step (ModFKV, her Algorithm 2) samples r rows of T̂ with probability proportional to their squared norms, rescales each sampled row so the stack R estimates T̂ᵀT̂, then samples c columns of R the same way to get a small r × c matrix W. The SVD of W gives approximate singular values and left vectors; the approximate right singular vectors are V̂ = RᵀÛΣ̂⁻¹, which the algorithm never writes out in full.",
        "Second, the coefficients λₗ = ⟨T̂₄, v̂ₗ⟩ of user 4’s row along each approximate singular vector are estimated by sampling (her Proposition 4.2): draw item j with probability T̂₄ⱼ²/‖T̂₄‖² and average ‖T̂₄‖²·v̂ₗ(j)/T̂₄ⱼ, which has the right mean and error of order ‖T̂₄‖‖v̂ₗ‖/√N. Third, rejection sampling (Proposition 4.3) draws items from the vector x̂ = V̂λ̂ by proposing from the sampled rows of R and accepting with a probability that corrects for cancellation between them.",
        "One run with r = c = 8 and NumPy seed 11 shows each stage. The sampled rows were users 4, 8, 11, 0, 4, 16, 0 and 4: user 4 three times, because rows are drawn in proportion to their squared norms with replacement. The SVD of the 8 × 8 matrix W gave σ̂ = 56.62 and 20.87 against the exact 54.13 and 20.76. The two columns of V̂ had squared lengths 0.984 and 0.774 and overlap 0.243, so they are only roughly orthonormal, as Tang’s Proposition 4.6 allows. With 200 samples split into five groups and a median of means, λ̂ came out as (−11.17, −6.07) against (−11.28, −6.34) computed exactly with the same V̂.",
        "The rejection sampler accepted 2,000 items in 4,885 proposals, an acceptance rate of 0.409 against a predicted ‖x̂‖²/(r·Σ wₛ²‖Rₛ‖²) = 0.395. The empirical distribution of those items was 0.153 in total variation distance from the exact projected distribution. But this particular run would have recommended the wrong item: its x̂ at items 4, 5 and 7 was 0.07, 0.14 and 0.31, because x̂ is a combination of sampled rows and three of the eight were user 4’s own row, with zeros at exactly those items. Small r makes such runs common, which the next table quantifies.",
      ],
      table: {
        caption: "Accuracy of the classical pipeline on the 20 × 12 example against sample size, 300 runs per row, r = c, 200 samples per coefficient (QuantumAtlas simulation, NumPy seed 12). Singular value error is max|σ̂ − σ|/σ₁; row error is ‖x̂ − x‖/‖x‖ against the exact projection; failures are runs with row error above 1; TV is the total variation distance to the exact sampling distribution.",
        headers: ["r = c", "Singular value error (mean)", "Row error (median)", "Failures of 300", "TV distance (mean)", "Runs ranking item 5 first"],
        rows: [
          ["4", "0.126", "0.456", "55", "0.272", "0.553"],
          ["8", "0.0725", "0.268", "3", "0.187", "0.680"],
          ["16", "0.0535", "0.199", "0", "0.156", "0.703"],
          ["32", "0.0411", "0.148", "0", "0.124", "0.810"],
          ["64", "0.0302", "0.109", "0", "0.097", "0.877"],
          ["128", "0.0193", "0.094", "0", "0.082", "0.900"],
        ],
      },
      after: [
        "Each fourfold increase in r cut the median row error by a factor of about 1.8 (0.268 to 0.148, and 0.199 to 0.109), close to the 1/√r behaviour expected from sampling. At r = 4 the 4 × 4 matrix W sometimes had a near-zero second singular value, and dividing by it blew 55 runs up. A random guess among the three would score 0.333. The work is set by r and the r × r SVD, while the accuracy depends on K and the rank; the number of rows enters only through the O(log m) cost of each sample from the tree.",
      ],
      code: {
        caption: "A compact version of the first and third stages, with exact inner products for clarity. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Printed output: [54.13 20.76] [1.53 2.93 1.81] (exact top singular values, and user 4’s projected scores for items 4, 5, 7), then [55.04 20.55] [1.59 2.22 1.97] (the sampled versions from a 32 × 32 matrix), which still ranks item 5 first.",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(2026)",
          "U = rng.integers(0, 4, size=(20, 2)); U[U.sum(1) == 0] = [1, 1]",
          "V = np.array([[2,0],[2,0],[1,0],[2,1],[1,0],[2,0],[0,2],[0,1],[1,2],[0,2],[0,1],[1,1]])",
          "T = U @ V.T                                    # true 20 x 12 scores, rank 2",
          "mask = np.random.default_rng(2).random(T.shape) < 0.8",
          "A = np.where(mask, T / 0.8, 0.0)               # observed, rescaled by 1/p",
          "_, s, Vt = np.linalg.svd(A); P = Vt[:2].T @ Vt[:2]",
          "rng = np.random.default_rng(5); r = c = 32",
          "rn2 = (A**2).sum(1); F2 = rn2.sum()",
          "rows = rng.choice(20, r, p=rn2 / F2)           # length-squared row sampling",
          "R = A[rows] * np.sqrt(F2 / (r * rn2[rows]))[:, None]",
          "cn2 = (R**2).sum(0); cols = rng.choice(12, c, p=cn2 / cn2.sum())",
          "W = R[:, cols] * np.sqrt(cn2.sum() / (c * cn2[cols]))[None, :]",
          "Uw, sw, _ = np.linalg.svd(W)                   # SVD of a 32 x 32 matrix only",
          "Vh = R.T @ Uw[:, :2] / sw[:2]                  # approximate right singular vectors",
          "x = Vh @ (Vh.T @ A[4])                         # user 4, exact inner products",
          "print(s[:2].round(2), (A[4] @ P)[[4, 5, 7]].round(2))",
          "print(sw[:2].round(2), x[[4, 5, 7]].round(2))",
        ],
      },
    },
    {
      heading: "What Tang’s 2018 theorem proves, and what it costs",
      body: [
        "Tang’s Theorem 1 takes a matrix with the sampling access of her Proposition 3.2, a row index i, a threshold σ, a band parameter η ∈ (0, 1] and accuracy ε, and outputs a sample whose distribution is within ε in total variation of the distribution of row i of some matrix D with ‖D − A_{σ,η}‖_F ≤ ε‖A‖_F. Her η plays the role of the quantum paper’s κ. The formal costs are Õ(‖A‖_F¹⁸/(σ¹⁸ε⁸η⁴)) queries and Õ(‖A‖_F²⁴/(σ²⁴ε¹²η⁶)) time, roughly Õ(k¹²/(ε¹²η⁶)) when σ is about ‖A‖_F/√k, times an O(log(mn)) factor per access to the data structure.",
        "The data structure is her Lemma 3.1: a vector with w nonzero entries stored in O(w log n) space, with O(log n) reads and updates, O(1) access to the squared norm and O(log n) sampling. It is the tree traced above, used classically. Tang points out why the comparison has to grant it: preparing a state for an arbitrary length-n vector takes Ω(√n) time without it, by the search lower bound, so the quantum algorithm’s polylogarithmic cost already depends on the same structure.",
        "Her own reading of the result is measured. The paper calls the exponents a large slowdown against the quantum algorithm in some parameters, notes that the only difference in the theorem’s form is the quantum algorithm’s logarithmic dependence on ε, and says the model’s assumptions are somewhat constrictive. It also notes that the recommendation model needs a constant fraction of the full preference matrix, which it calls impractical. The conclusion is narrow: the Kerenidis–Prakash algorithm is not provably exponentially faster than classical algorithms, because one classical algorithm is only polynomially slower.",
        "How large is only polynomially? For k = 10 and ε = 0.1, k¹²/ε¹² is 10²⁴. That is an upper bound with unknown constants, not a run time; the next sections show it is pessimistic and has since been reduced.",
      ],
    },
    {
      heading: "Narrowing the gap: Chia et al., Le Gall, and Bakshi and Tang",
      body: [
        "Chia, Gilyén, Li, Lin, Tang and Wang (arXiv:1910.06151, read here in its full PDF) rebuilt the method around one observation stated in their abstract: length-squared sampling approximates matrix products in time independent of their dimension. Their Definition 2.6 names the access model SQ(v): query an entry, query the norm, sample an index by squared magnitude. For recommendation systems their Corollary 4.3 gives Õ(‖A‖_F⁶‖A‖¹⁰/(σ¹⁶ε⁶)·log³(1/δ)), against Tang’s Õ(‖A‖_F²⁴/(σ²⁴ε¹²)·log³(1/δ)) as they restate it.",
        "Le Gall (arXiv:2304.04932, read here in its full PDF) asked whether any of this survives if samples are only approximately length-squared, from a distribution within total variation ε of the ideal one. His Theorem 10 keeps the recommendation bound at Õ(K⁸) under that weaker access, for small enough ε. His Table 1 summarises the field in one parameter K = ‖A‖_F²/σ²: Õ(√K) quantum, Õ(K¹²) for Tang, Õ(K⁸) for Chia et al., Õ(K⁸) for his robust version. His introduction quotes K¹⁶ for Chia et al. while the table says K⁸; the K⁸ value agrees with Corollary 4.3 above once ‖A‖ ≤ ‖A‖_F is used.",
        "Bakshi and Tang (arXiv:2303.01492, submitted 2 March 2023, v4 of 28 July 2024, read here in its full PDF) combined the Clenshaw recurrence for evaluating polynomials with sketching. With the matrix scaled to ‖A‖ = 1 and a data structure built in O(nnz(A)) time, their Corollary 1.2 describes the thresholded row of user i in Õ(‖A‖_F⁴/(σ¹¹ε²)) time and samples from it in Õ(‖A‖_F⁴‖Aᵢ‖²/(σ⁸ε²‖y‖²)) time; they state an improvement on Chia et al. in every parameter. They give the quantum algorithm as Õ(‖A‖_F/σ). For singular value transformation in general they summarise the remaining gap as 1-to-4 in ‖A‖_F and 1-to-2 in ε, call the quadratic gap in ε seemingly inherent, and liken the quartic gap to quartic speedups seen for other spectral problems.",
      ],
      table: {
        caption: "Published running-time bounds for one recommendation, and their size for this page’s example. Bounds as stated in the cited papers; the last column evaluates each leading expression with the example scaled to ‖A‖ = 1 (‖A‖_F = 1.134, σ = 0.290, K = 15.34), ignoring ε, logarithms and constants (QuantumAtlas calculation, illustrative only).",
        headers: ["Algorithm", "Bound as published", "Access assumed", "Example value"],
        rows: [
          ["Kerenidis–Prakash 2016 (quantum)", "Õ(√K), Õ(‖A‖_F/σ) as restated by Le Gall and by Bakshi–Tang", "Quantum access to the tree", "3.9"],
          ["Tang 2018", "Õ(‖A‖_F²⁴/(σ²⁴ε¹²η⁶)), i.e. K¹²", "Exact length-squared sampling", "1.7 × 10¹⁴"],
          ["Chia et al. 2019", "Õ(‖A‖_F⁶‖A‖¹⁰/(σ¹⁶ε⁶))", "Exact length-squared sampling", "8.7 × 10⁸"],
          ["Le Gall 2023", "Õ(K⁸)", "Approximate length-squared sampling", "3.1 × 10⁹"],
          ["Bakshi–Tang 2023", "Õ(‖A‖_F⁴/(σ¹¹ε²)) for the description", "Data structure built in O(nnz(A))", "1.4 × 10⁶"],
        ],
      },
      after: [
        "The example values are not run times; they only show how fast the exponents shrink. Even the best classical expression is about 3.5 × 10⁵ times the quantum one for a matrix whose K is only 15, which is why the remaining polynomial gap is still discussed as a possible source of advantage, provided the quantum memory and error correction could be paid for.",
      ],
    },
    {
      heading: "Benchmarks: quantum-inspired recommendation on MovieLens and synthetic matrices",
      body: [
        "Arrazola, Delgado, Bardhan and Lloyd (arXiv:1905.10415, Quantum 4, 307, published 13 August 2020, read here in its full PDF) implemented the quantum-inspired algorithms and timed them. They split the work into the same three stages traced above: the FKV approximate SVD, Monte Carlo estimation of coefficients with N samples, and rejection sampling of output entries. They derive a k⁶/ε⁶ scaling for the SVD stage, using a matrix Chernoff bound for its error, and argue that such exponents are likely tight.",
        "Their recommendation test used MovieLens 100K: 611 users and 9,724 movies in their text (Table 6 prints n = 9274), a full-rank matrix with condition number 181.2, approximated at rank 10 with r = 450 rows, c = 4,500 columns and N = 10⁴ samples. The task was the recommendation algorithm, predicting missing ratings through the rank-10 approximation, but the paper reports error and timing figures rather than how often sampled movies were good ones.",
      ],
      table: {
        caption: "Selected results from Arrazola et al. (Quantum, 2020), the authors’ reported values. η_σ is the singular value error, η_A the relative error of the reconstructed matrix, η_x the median relative error of the output vector’s entries. Speed ratios computed by QuantumAtlas from their timings.",
        headers: ["Test", "Size and rank", "Samples", "Errors reported", "Quantum-inspired time", "Direct calculation"],
        rows: [
          ["MovieLens 100K recommendation", "611 × 9,724, full rank, k = 10 used", "r = 450, c = 4,500, N = 10⁴", "η_σ 0.06, η_A 0.32, η_x 0.71", "155.7 s", "2.00 s (78× faster)"],
          ["Random low-rank linear system", "40,000 × 20,000, k = 5, κ = 5", "r = c = 4,250, N = 10⁴", "η_σ 0.010, η_x 0.087", "2,470.4 s", "5,192.5 s (2.1× slower)"],
          ["Linear system, extreme dimension, k = 3", "2⁵⁰ ≈ 10¹⁵ per side", "r = c = 150, N = 10⁴", "η_x 0.414", "4.3 h", "Not reported"],
          ["Linear system, extreme dimension, k = 10", "2⁵⁰ per side", "r = c = 150, N = 10⁴", "η_x 4.138", "29.0 h", "Not reported"],
          ["S&P 500 portfolio (linear system)", "475 × 475, κ = 2.23 × 10⁴, k = 10 used", "r = c = 340, N = 10⁴", "η_x 0.74", "114.15 s", "0.15 s (761× faster)"],
        ],
      },
      after: [
        "The authors draw two conclusions. Performance is far better than the proven bounds suggest, which they say should not be used to judge the algorithms. But accuracy degrades as rank and condition number grow, and the algorithms are competitive only for very large matrices with very low rank and condition number; they add that it remains unclear whether such data sets occur in practice. They also note that quantum algorithms’ costs do not depend on rank, and that sparse, high-rank matrices are where quantum methods could still matter.",
      ],
    },
    {
      heading: "Hardware record and the QRAM question",
      body: [
        "No experiment running the Kerenidis–Prakash recommendation algorithm on a quantum processor was found for this page, in searches made on 27 December 2026. The obstacle is the input: the algorithm needs quantum access to a tree over every observed rating, and Ciliberto, Herbster, Ialongo, Pontil, Rocchetto, Severini and Wossnig’s review (arXiv:1707.08561, Proceedings of the Royal Society A, DOI 10.1098/rspa.2017.0551, read here in its full PDF) notes that a QRAM for N d-dimensional vectors needs physical resources of order Nd, that it is unclear experimentally whether only logarithmically many components need be active, and that QRAM is no longer efficient for non-uniform data. The same review warns that singular values come out in superposition, so reading all of them would need repeated runs.",
        "The nearest hardware work located involves the same authors on a different task. Johri, Debnath, Mocherla, Singh, Prakash, Kim and Kerenidis (arXiv:2012.04145, v2 of 9 December 2020, read here in its full PDF) ran a nearest-centroid classifier on IonQ’s 11-qubit trapped-ion processor, loading 4- and 8-dimensional vectors into 4 and 8 qubits with 12 and 30 two-qubit gates. They report, for example, about 84% accuracy on the Iris data with 500 shots and error mitigation, against about 92.7% for the classical classifier. The experiment cites the recommendation paper as the source of its data structure, but it processes single short vectors, not a matrix, and performs no singular value estimation.",
      ],
      bullets: [
        "Shown: small amplitude-loading circuits of the kind the algorithm needs can run on current hardware for vectors of length 8.",
        "Not shown: quantum access to a stored matrix, singular value estimation on hardware for this problem, or any recommendation output.",
        "Not shown: any measured speed advantage, quantum or quantum-inspired, on a real recommendation data set.",
      ],
    },
    {
      heading: "Open questions, and how to read a quantum recommendation claim",
      body: [
        "The theoretical question left open is the size of the true gap. Upper bounds have fallen from K¹² to K⁸ and, in Bakshi and Tang’s parameters, lower still, while the quantum side sits at √K. No classical lower bound shows that a polynomial gap must remain. The practical question is whether any real data set combines the large dimension, low rank and fast-access memory under which either algorithm beats ordinary sparse linear algebra.",
      ],
      bullets: [
        "Ask how the data get into the machine. A cost quoted after the memory is loaded leaves out the step that costs at least one operation per rating.",
        "Ask what the classical baseline was allowed. A comparison with a classical method that reads the whole matrix, instead of one that samples from the same tree, repeats the comparison Tang overturned.",
        "Ask for K = ‖A‖_F²/σ², or the rank and threshold, and the accuracy. A polynomial gap such as √K against K⁸ only means something once those numbers are fixed.",
        "Ask whether the output is a sample or a list. The quantum algorithm gives one sampled item per run; a ranked list of ten items needs many runs.",
        "Ask whether hardware was used. As of December 2026 no recommendation output has come from a quantum processor running this algorithm.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Recommendation Systems",
      url: "https://arxiv.org/pdf/1603.08675",
      publisher: "arXiv:1603.08675, I. Kerenidis and A. Prakash (full text)",
      note: "Opened 27 December 2026. Full-text PDF: Definition 3.1 of the 0/1 preference matrix, Lemma 3.2 bound (ε/(1 − ε))², Theorem 3.3 on typical users, Theorems 4.1 to 4.3 and the sampling condition on p, Theorem 5.1 data structure costs, Theorem 5.2 singular value estimation, Lemma 5.3, Theorem 5.4 projection cost, Algorithm 6.1 threshold and Theorem 6.1, and the classical poly(mn) preprocessing and O(nk) comparison. The abstract page, also opened, gave the 29 March 2016 submission and the v3 date of 22 September 2016.",
    },
    {
      title: "Quantum Recommendation Systems (ITCS 2017)",
      url: "https://drops.dagstuhl.de/opus/volltexte/2017/8154/",
      publisher: "Dagstuhl, LIPIcs volume 67, 8th Innovations in Theoretical Computer Science Conference",
      note: "Opened 27 December 2026. Checked the conference, volume 67, pages 49:1–49:21, DOI 10.4230/LIPIcs.ITCS.2017.49 and the publication date of 28 November 2017.",
    },
    {
      title: "A quantum-inspired classical algorithm for recommendation systems",
      url: "https://arxiv.org/pdf/1807.04271",
      publisher: "arXiv:1807.04271, E. Tang (full text, v3); DOI 10.1145/3313276.3316310",
      note: "Opened 27 December 2026. Full-text PDF (v3, 9 May 2019): abstract, Theorem 1 with its query and time bounds, Lemma 3.1 and Proposition 3.2 data structure, ModFKV (Algorithm 2), Propositions 4.2, 4.3 and 4.6, the Ω(√n) state preparation remark and the author’s statements on practicality. The abstract page, also opened, gave the 10 July 2018 submission date and the DOI.",
    },
    {
      title: "Major Quantum Computing Advance Made Obsolete by Teenager",
      url: "https://quantamagazine.org/teenager-finds-classical-alternative-to-quantum-recommendation-algorithm-20180731",
      publisher: "Quanta Magazine (Kevin Hartnett)",
      note: "Opened 27 December 2026. Checked the 31 July 2018 date, Tang’s age and University of Texas at Austin background, Scott Aaronson’s role in assigning the problem, the Berkeley workshop talks of 18 and 19 June 2018, and Tang’s quoted description of the speedup as one of the most definitive examples.",
    },
    {
      title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning",
      url: "https://arxiv.org/pdf/1910.06151",
      publisher: "arXiv:1910.06151, N.-H. Chia, A. Gilyén, T. Li, H.-H. Lin, E. Tang, C. Wang (full text)",
      note: "Opened 27 December 2026. Full-text PDF: the abstract’s statement on dimension-independent matrix products, Definitions 2.6 and 2.8 of sampling and oversampling access, Corollary 4.3 for recommendation systems with its comparison to Tang’s bound, and the statements that sparse, HHL-type block encodings remain out of reach.",
    },
    {
      title: "Robust Dequantization of the Quantum Singular Value Transformation and Quantum Machine Learning Algorithms",
      url: "https://arxiv.org/pdf/2304.04932",
      publisher: "arXiv:2304.04932, F. Le Gall (full text)",
      note: "Opened 27 December 2026. Full-text PDF: the approximate length-squared sampling model, Theorem 10 for recommendation systems, Table 1 listing Õ(√K), Õ(K¹²), Õ(K⁸) and Õ(K⁸) with K = ‖A‖_F²/σ², and the K¹⁶ figure in Section 1.3 that differs from the table.",
    },
    {
      title: "An Improved Classical Singular Value Transformation for Quantum Machine Learning",
      url: "https://arxiv.org/pdf/2303.01492",
      publisher: "arXiv:2303.01492, A. Bakshi and E. Tang (full text)",
      note: "Opened 27 December 2026. Full-text PDF: Corollary 1.2 for recommendation systems with the ‖A‖ = 1 normalisation and O(nnz(A)) data structure, the comparison with Chia et al.’s Õ(‖A‖_F⁶/(σ¹⁶ε⁶)), the quantum Õ(‖A‖_F/σ), and the 1-to-4 and 1-to-2 gap summary. The abstract page, also opened, gave the 2 March 2023 submission and v4 of 28 July 2024.",
    },
    {
      title: "Quantum-inspired algorithms in practice",
      url: "https://arxiv.org/pdf/1905.10415",
      publisher: "arXiv:1905.10415, J. M. Arrazola, A. Delgado, B. R. Bardhan, S. Lloyd; Quantum 4, 307 (2020)",
      note: "Opened 27 December 2026. Full-text PDF: the three-stage description, the k⁶/ε⁶ argument, the MovieLens 100K setup and Tables 6 and 7, the random 40,000 × 20,000 and 2⁵⁰-dimension tests, the S&P 500 test, the 10²² operations remark and the conclusions. The Quantum journal page, also opened, gave volume 4, article 307, 13 August 2020 and DOI 10.22331/q-2020-08-13-307.",
    },
    {
      title: "Quantum machine learning: a classical perspective",
      url: "https://arxiv.org/pdf/1707.08561",
      publisher: "arXiv:1707.08561, C. Ciliberto et al.; Proceedings of the Royal Society A, DOI 10.1098/rspa.2017.0551",
      note: "Opened 27 December 2026. Full-text PDF: the description of the Kerenidis–Prakash system, QRAM resources of order Nd, the doubt about logarithmically many active elements, inefficiency for non-uniform data, latency, and the readout caveat for singular values. The abstract page, also opened, gave the 26 July 2017 submission, v3 of 13 February 2018 and the DOI.",
    },
    {
      title: "Nearest Centroid Classification on a Trapped Ion Quantum Computer",
      url: "https://arxiv.org/pdf/2012.04145",
      publisher: "arXiv:2012.04145, S. Johri, S. Debnath, A. Mocherla, A. Singh, A. Prakash, J. Kim, I. Kerenidis (full text)",
      note: "Opened 27 December 2026. Full-text PDF (v2, 9 December 2020): IonQ 11-qubit trapped-ion device, 4- and 8-qubit circuits with 12 and 30 two-qubit gates, Iris accuracy about 84% against about 92.7% classical, and the citation of the recommendation paper for the data structure; no matrix or recommendation task was run.",
    },
  ],
};
