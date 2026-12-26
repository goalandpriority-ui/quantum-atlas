import type { DeepProfile } from "../deepTypes";

export const quantumElementDistinctness: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "The decision problem, the search problem and the classical floor",
      body: [
        "The input is a list x₁, …, x_N of values from a set of size M. A quantum query is the reversible map |i⟩|b⟩ → |i⟩|b ⊕ x_i⟩, applied to any superposition of indices. The decision version asks whether some i ≠ j has x_i = x_j; the search version asks for such a pair. Ambainis’s algorithm solves the search version, which also answers the decision version: if it finds no pair after a few repetitions, it reports that the list is distinct.",
        "Two variants matter for the analysis. With a promise of at most one equal pair, the walk can be analysed in a small invariant subspace, and this is the case simulated on this page. Without any promise, Ambainis’s Algorithm 3 runs the same routine on random sub-lists whose sizes shrink step by step, so that one of them contains close to one equal pair; his Theorem 9 bounds the success probability from below by roughly half of the one-pair success probability.",
        "The classical floor is easy to compute. Suppose the list has exactly one equal pair and a classical algorithm reads q distinct items. Because nothing distinguishes the pair before both members are read, every set of q reads is equally likely to contain it, and the chance is q(q − 1)/(N(N − 1)). A deterministic algorithm can be forced to read all N items when the value set has at least N values: an adversary answers every read with a new value, and until the last item is read it could still equal one already seen. The table gives the exact chances for the 64-item list used throughout this page."
      ],
      table: {
        caption: "Chance that a classical reader of q distinct items out of N = 64 has seen both members of the single equal pair (exact formula q(q − 1)/(64 × 63), computed for this page)",
        headers: ["Items read q", "Fraction of list", "Chance pair found"],
        rows: [
          ["8", "12.5%", "0.0139"],
          ["16", "25%", "0.0595"],
          ["23", "35.9%", "0.1255"],
          ["32", "50%", "0.2460"],
          ["46", "71.9%", "0.5134"],
          ["55", "85.9%", "0.7366"],
          ["61", "95.3%", "0.9077"],
          ["63", "98.4%", "0.9688"],
          ["64", "100%", "1.0000"]
        ]
      },
      after: [
        "Reading half the list finds the pair only a quarter of the time, because both members must be among the reads. The needed q grows in proportion to N: about 0.71N for even odds at any large N. In the comparison model, where values can only be compared, Buhrman and co-authors state that classical algorithms need Θ(N log N) comparisons, the same as sorting."
      ]
    },
    {
      heading: "What Ambainis’s 2003 paper proves, result by result",
      body: [
        "The full text of quant-ph/0311001 states its results for k-distinctness, of which element distinctness is the case k = 2. The table lists the results used on this page, with the paper’s own labels. M is the size of the value set and r the size of the stored set."
      ],
      table: {
        caption: "Results of Ambainis’s element distinctness paper as stated in the arXiv full text (version 9, opened 26 December 2026)",
        headers: ["Result", "Statement", "Case k = 2"],
        rows: [
          ["Theorem 3", "k-distinctness with O(N^(k/(k+1))) queries", "O(N^(2/3)) queries, matching Ω(N^(2/3))"],
          ["Theorem 4", "With r ≥ k, r = o(N): O(max(N^(k/2)/r^((k−1)/2), r)) queries, O(r(log M + log N)) qubits", "O(max(N/√r, r)) queries"],
          ["Lemma 1", "The state stays in a (2k + 1)-dimensional subspace", "5 dimensions"],
          ["Lemma 2", "One walk step has eigenvalues 1 and e^(±iθ_j), θ_j = (2√j + o(1))/√r, j = 1, …, k", "θ₁ ≈ 2/√r, θ₂ ≈ 2√2/√r"],
          ["Section 4.1", "Walk length t₂ = ⌈(π/(3√k))√r⌉", "t₂ = ⌈0.7405√r⌉"],
          ["Section 6.1", "Comparison model: O(N^(k/(k+1)) log N) comparisons", "O(N^(2/3) log N)"],
          ["Section 6.2", "Time O(N^(k/(k+1)) log^c(N + M)); data-structure operations O(log⁴(N + M)); memory O(r log³(N + M))", "Time within polylog factors of the query count"]
        ]
      },
      after: [
        "One walk step contains two queries: step 3 loads x_y and step 5 erases it. Algorithm 2 spends r queries on the initial set and O((N/r)^(k/2)√r) on the rest, the form quoted in Section 4.1. The paper leaves the number of outer rounds as O(1/α) with α = Ω((r/N)^(k/2)), without an explicit constant, which is why this page finds the round count by simulation.",
        "The paper also notes that the memory-limited bound O(N/√r) was previously known only for r ≤ √N, from the Buhrman et al. method, and leaves open whether O(N^(k/(k+1))) is optimal for k ≥ 3. Later work showed it is not."
      ]
    },
    {
      heading: "Ambainis’s walk on 64 items with one equal pair, traced round by round",
      body: [
        "The worked example follows Algorithms 1 and 2 exactly, with N = 64, r = 16 and t₂ = ⌈0.7405 × 4⌉ = 3. The equal pair is at two fixed indices; by symmetry their position does not matter. A basis state is a pair (S, y) with |S| = 16 and y ∉ S, so there are C(64,16) × 48 ≈ 2.34 × 10¹⁶ of them. The stored values do not need to be simulated: each query only loads or erases a value determined by S, and the phase flip depends only on whether S holds both members of the pair.",
        "Lemma 1 of the paper says the state stays in a five-dimensional subspace. The five classes are: S holds neither member and y is ordinary; S holds neither and y is a member; S holds one and y is ordinary; S holds one and y is the other member; S holds both. Every basis state in a class has the same amplitude, so a walk step becomes a 5 × 5 matrix built from two Grover diffusions: one over the 48 indices outside S and one over the 17 indices of S ∪ {y}.",
        "This reduced model was checked against a full state-vector simulation that stores every (S, y) amplitude. For N = 10, r = 4 (1,260 basis states) and N = 12, r = 5 (5,544 basis states), twelve rounds of the full and reduced models agree to 1.3 × 10⁻¹⁵ and 6.9 × 10⁻¹⁵. For N = 12 the success probabilities after rounds 0 to 3 are 0.1515, 0.6353, 0.7866 and 0.2240."
      ],
      table: {
        caption: "Probability that the measured set holds both members of the equal pair, N = 64, r = 16, t₂ = 3 (computed for this page by exact simulation in the five-class model; queries = 16 + 6 per round)",
        headers: ["Round t₁", "Queries so far", "P(set holds pair)", "Classical reads for the same chance"],
        rows: [
          ["0", "16", "0.0595", "16"],
          ["1", "22", "0.2029", "30"],
          ["2", "28", "0.5321", "47"],
          ["3", "34", "0.6412", "52"],
          ["4", "40", "0.7329", "55"],
          ["5", "46", "0.2983", "36"],
          ["6", "52", "0.1556", "26"],
          ["7", "58", "0.00003", "2"],
          ["8", "64", "0.0970", "21"]
        ]
      },
      code: {
        caption: "listing.py: the five-class model of Ambainis’s walk for N = 64, r = 16. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3. Output (round, queries, probability): 1 22 0.2029; 2 28 0.5321; 3 34 0.6412; 4 40 0.7329; 5 46 0.2983.",
        lines: [
          "import numpy as np",
          "from math import comb, ceil, pi, sqrt",
          "N, r = 64, 16                      # 64 items, one equal pair, sets of 16",
          "tot = comb(N, r) * (N - r)         # number of basis states |S, y>",
          "size = np.array([comb(N-2, r)*(N-r-2), 2*comb(N-2, r), 2*comb(N-2, r-1)*(N-r-1),",
          "                 2*comb(N-2, r-1), comb(N-2, r-2)*(N-r)]) / tot",
          "def diffusion(m, p):               # Grover diffusion on p special + (m - p) plain",
          "    q = m - p",
          "    return np.array([[-1 + 2*q/m, 2*p/m], [2*q/m, -1 + 2*p/m]])",
          "D1 = np.eye(5); D2 = np.eye(5)     # classes 0..4, amplitude per basis state",
          "D1[np.ix_([0, 1], [0, 1])] = diffusion(N - r, 2)",
          "D1[np.ix_([2, 3], [2, 3])] = diffusion(N - r, 1)",
          "D2[np.ix_([2, 1], [2, 1])] = diffusion(r + 1, 1)",
          "D2[np.ix_([4, 3], [4, 3])] = diffusion(r + 1, 2)",
          "t2 = ceil(pi / (3 * sqrt(2)) * sqrt(r))",
          "W = np.linalg.matrix_power(D2 @ D1, t2) @ np.diag([1, 1, 1, 1, -1])",
          "a = np.ones(5) / np.sqrt(tot)",
          "for t1 in range(1, 6):",
          "    a = W @ a",
          "    print(t1, r + 2 * t2 * t1, round(float(tot * size[4] * a[4]**2), 4))"
        ]
      },
      after: [
        "The probability rises for four rounds, collapses, and rises again (0.7895 at round 11 with 82 queries), the signature of a rotation in a small subspace that is not exactly two-dimensional. The eigenphases of one walk step, computed from the 5 × 5 matrix, are 0, ±0.5677 and ±0.8077 radians. Lemma 2 predicts 2/√16 = 0.5 and 2√2/√16 = 0.7071 plus corrections that vanish as r grows; at r = 16 those corrections are still about 14%.",
        "The classical column uses the formula from the first section: for example 55 reads give 0.7366, the first value at or above 0.7329. At round 4 the quantum walk has used 40 queries against 55. That saving of 15 queries is small because 64^(2/3) = 16 is not much smaller than 64; the scaling section shows how the gap opens."
      ]
    },
    {
      heading: "Tuning the set size and walk length at N = 64",
      body: [
        "Ambainis’s choices r = N^(2/3) and t₂ = ⌈(π/(3√2))√r⌉ are asymptotic. At small N other choices do better, and the reduced model makes it cheap to try them. The table reports the first peak of the success probability above 0.3 for several settings, with the queries spent to reach it.",
        "The pattern is that the asymptotic recipe is within a modest factor of the best small-N setting, but the constants matter: r = 8 reaches 95% after 44 queries, while r = 16 with t₂ = 3 reaches 73% after 40. With t₂ = 4 instead of 3, r = 16 reaches 93% after 40 queries."
      ],
      table: {
        caption: "First success peak of Ambainis’s walk for N = 64 with one equal pair, for different set sizes r and walk lengths t₂ (computed for this page; queries = r + 2t₂t₁)",
        headers: ["r", "t₂", "Rounds t₁ at first peak", "P at peak", "Queries"],
        rows: [
          ["4", "2", "14", "0.9350", "60"],
          ["8", "3", "6", "0.9512", "44"],
          ["12", "3", "4", "0.8447", "36"],
          ["16", "2", "2", "0.3054", "24"],
          ["16", "3", "4", "0.7329", "40"],
          ["16", "4", "3", "0.9314", "40"],
          ["16", "5", "3", "0.8486", "46"],
          ["24", "4", "2", "0.7504", "40"],
          ["32", "5", "1", "0.7727", "42"]
        ]
      },
      after: [
        "Why r = N^(2/3) asymptotically: with two queries per walk step, about N/r rounds and √r steps per round, the cost is r + 2(N/r)√r = r + 2N/√r. Setting the derivative 1 − N r^(−3/2) to zero gives r = N^(2/3), and the cost there is 3N^(2/3). A numerical scan at N = 10⁶ confirms the minimum at r = 10,000 with value 30,000.",
        "A practical consequence: a quoted N^(2/3) hides a constant that depends on how the walk is tuned and on how success is measured. Comparisons between quantum and classical counts at small N should state those choices."
      ]
    },
    {
      heading: "From 64 items to a million: the simulated query counts",
      body: [
        "The five-class model has the same size for any N, so Ambainis’s recipe can be followed exactly for large lists. For each N the table takes r = N^(2/3) rounded, t₂ from Ambainis’s formula, and the first peak of the success probability. The last column is the number of classical reads that reaches the same success probability with the formula q(q − 1)/(N(N − 1))."
      ],
      table: {
        caption: "Ambainis’s walk with one equal pair, simulated for this page in the five-class model: queries to the first success peak against classical reads for the same success",
        headers: ["N", "r", "t₂", "Rounds t₁ (N/r)", "P at peak", "Quantum queries", "Queries ÷ N^(2/3)", "Classical reads"],
        rows: [
          ["64", "16", "3", "4 (4)", "0.7329", "40", "2.50", "55"],
          ["512", "64", "6", "6 (8)", "0.7152", "136", "2.13", "434"],
          ["4,096", "256", "12", "12 (16)", "0.7253", "544", "2.13", "3,489"],
          ["32,768", "1,024", "24", "24 (32)", "0.7150", "2,176", "2.13", "27,709"],
          ["262,144", "4,096", "48", "46 (64)", "0.6905", "8,512", "2.08", "217,834"],
          ["1,000,000", "10,000", "75", "72 (100)", "0.6902", "20,800", "2.08", "830,775"]
        ]
      },
      after: [
        "Two regularities show up. The quantum count settles at about 2.1 N^(2/3), and the number of rounds at 0.72 to 0.75 times N/r. The classical count stays between 0.83N and 0.86N for these 69% to 73% success targets. At a million items the ratio is 830,775/20,800 ≈ 40; the ratio of the bare scalings N/N^(2/3) is 100, and the difference is the constant factors.",
        "These are query counts only. They assume a perfect, noiseless machine and treat each query as one step, which is the model in which the Θ(N^(2/3)) result is proved."
      ]
    },
    {
      heading: "Element distinctness inside the Szegedy and MNRS cost formulas",
      body: [
        "Szegedy’s 2004 preprint (quant-ph/0401053) considers a symmetric Markov chain P with eigenvalue gap δ, where the marked set is empty or has a fraction at least ε of the states. Its abstract gives a classical cost O(℘₀ + (℘₁ + ℘₂)/(δε)) and a quantum cost O(℘₀ + (℘₁ + ℘₂)/√(δε)), where ℘₀ pays for a random starting state, ℘₁ for a step and ℘₂ for a marked test. Szegedy’s quantum walk detects marked states; Magniez, Nayak, Roland and Santha (quant-ph/0608026) added finding. Their Theorem 3 gives cost of order S + (1/√ε)((1/√δ)U + C) for any reversible ergodic chain, with no promise on the number of marked states beyond the lower bound ε.",
        "For element distinctness the chain is the random walk on the Johnson graph J(N, r), whose vertices are r-subsets and whose edges join subsets that differ in one element. The MNRS paper gives δ = Θ(1/r) for this chain. The exact gap of the walk that removes a random element and adds a random outside element is N/(r(N − r)); this was confirmed for this page by diagonalising the 56-, 210- and 495-state transition matrices of J(8,3), J(10,4) and J(12,4), which gave 0.53333, 0.41667 and 0.37500, equal to the formula. The marked fraction is ε = r(r − 1)/(N(N − 1)), the setup cost is S = r queries, the update cost U = 2 queries and the check C = 0 queries, because the values are already stored."
      ],
      table: {
        caption: "MNRS parameters for element distinctness with r = N^(2/3), U = 2 and C = 0 (computed for this page; constant factors in Theorem 3 set to 1), with the bare N^(3/4) and N scalings for comparison",
        headers: ["N", "r", "ε", "δ", "1/√ε", "1/√δ", "S + 2/√(εδ)", "N^(3/4)", "N"],
        rows: [
          ["64", "16", "0.0595", "0.0833", "4.1", "3.5", "44", "23", "64"],
          ["1,000", "100", "0.00991", "0.0111", "10.0", "9.5", "291", "178", "1,000"],
          ["10⁶", "10,000", "1.0 × 10⁻⁴", "1.0 × 10⁻⁴", "100.0", "99.5", "29,901", "31,623", "10⁶"],
          ["10⁹", "10⁶", "1.0 × 10⁻⁶", "1.0 × 10⁻⁶", "1,000.0", "999.5", "2,999,001", "5,623,413", "10⁹"]
        ]
      },
      after: [
        "Read with constants set to 1, the formula gives close to 3N^(2/3) for large N, in line with the r + 2N/√r count of the previous sections, and because of that factor of 3 it exceeds N^(3/4) until N = 3¹² = 531,441. The simulated walk needed about 2.1N^(2/3); the gap is the 70% target and the exact constants, which the formula hides.",
        "The value of the formula is that the same three numbers S, U and C decide the cost of other walk algorithms. For triangle finding, also listed by Magniez and co-authors, the marked property is harder to check and the stored data is a graph, which the triangle finding page covers."
      ]
    },
    {
      heading: "How the bounds moved from N^(3/4) to N^(2/3)",
      body: [
        "The upper and lower bounds for element distinctness met within about three years. The table lists each step with its source as opened for this page. The Buhrman et al. idea, in query terms, is to read a random block A of ℓ items and Grover-search all N items for one whose value appears in A. A run succeeds with probability about 2ℓ/N, so amplitude amplification needs about √(N/ℓ) runs of cost ℓ + √N each. A sketch made for this page minimises √(N/ℓ)(ℓ + √N) at ℓ = √N, giving 2N^(3/4): 45.3 at N = 64 and 63,246 at N = 10⁶, ignoring Grover’s constants."
      ],
      table: {
        caption: "Published bounds for quantum element distinctness, as stated on the pages opened on 26 December 2026",
        headers: ["Year", "Authors", "Result", "Model"],
        rows: [
          ["2000", "Buhrman, Dürr, Heiligman, Høyer, Magniez, Santha, de Wolf", "O(N^(3/4) log N) upper bound; Ω(√N) bounded-error and Ω(N) exact lower bounds", "Comparisons"],
          ["2001", "Høyer, Neerbek, Shi (as cited by Shi)", "Ω(√n) queries; Ω(√n log n) comparisons", "Queries; comparisons"],
          ["2001", "Shi", "Ω(n^(2/3)) queries, from an Ω((n/r)^(1/3)) collision bound", "Queries"],
          ["2003", "Ambainis", "O(N^(2/3)) queries; O(N^(2/3) log N) comparisons", "Queries; comparisons"],
          ["2004", "Szegedy", "Quantum walk detection at cost ℘₀ + (℘₁ + ℘₂)/√(δε)", "General Markov chains"],
          ["2007", "Magniez, Nayak, Roland, Santha", "Finding at cost S + (1/√ε)(U/√δ + C); same bound for element distinctness", "General reversible chains"]
        ]
      },
      after: [
        "Shi’s abstract presents the element distinctness bound as a consequence of the collision bound, which improved Aaronson’s Ω((n/r)^(1/5)) for r-to-one functions. The reduction runs one way only: a collision lower bound limits element distinctness, but the collision problem’s promise of many equal pairs makes it far easier, with Θ(N^(1/3)) queries as the collision-finding page explains."
      ]
    },
    {
      heading: "k-distinctness after Ambainis: learning graphs, nested updates and dual polynomials",
      body: [
        "k-distinctness asks whether some k indices share one value. Ambainis’s walk extends directly: store sets of size r = N^(k/(k+1)) and mark sets that contain k equal values, for O(N^(k/(k+1))) queries. Unlike k = 2, this is not optimal.",
        "Belovs’s 2012 preprint (arXiv:1205.1534) used a modified learning graph, a combinatorial object whose cost bounds the dual adversary bound, to get O(n^(1 − 2^(k−2)/(2^k − 1))) queries. For k = 3 that is n^(5/7); for every k the exponent stays below 3/4, while Ambainis’s exponent tends to 1. Learning graphs bound queries, not time. Childs, Jeffery, Kothari and Magniez (arXiv:1302.7316, 2013) extended the walk framework with nested updates and solved 3-distinctness in Õ(n^(5/7)) time, matching the learning-graph query bound up to logarithms and improving the previous Õ(n^(3/4)) time.",
        "On the lower side, Bun, Kothari and Thaler (arXiv:1710.09079) proved Ω(n^(3/4 − 1/(2k))) queries for constant k with dual polynomials, which they describe as nearly tight for large k given Belovs’s algorithm. The exponents in the table are computed from those formulas."
      ],
      table: {
        caption: "Query exponents for k-distinctness (cost N^exponent, constants and log factors dropped; computed for this page from the formulas in the cited papers)",
        headers: ["k", "Ambainis k/(k+1)", "Belovs 1 − 2^(k−2)/(2^k − 1)", "Lower bound max(2/3, 3/4 − 1/(2k))", "Gap"],
        rows: [
          ["2", "0.6667", "0.6667", "0.6667", "closed"],
          ["3", "0.7500", "0.7143", "0.6667", "0.0476"],
          ["4", "0.8000", "0.7333", "0.6667", "0.0667"],
          ["5", "0.8333", "0.7419", "0.6667", "0.0753"],
          ["10", "0.9091", "0.7498", "0.7000", "0.0498"]
        ]
      },
      after: [
        "The 2/3 in the lower-bound column is the element distinctness bound, which applies to every k ≥ 2 because a k-distinctness algorithm can be turned into a distinctness algorithm. At N = 10⁶ and k = 3 the gap means the true cost lies somewhere between 10,000 and 19,307 queries, while Ambainis’s walk uses 31,623, before constants."
      ]
    },
    {
      heading: "Memory, time and what a machine would need",
      body: [
        "Theorem 4 of Ambainis’s paper makes the memory cost explicit: with stored sets of size r ≤ N^(2/3), the walk uses O(N/√r) queries and O(r(log M + log N)) qubits. Equivalently T²S stays near N² across that range. The table evaluates the trade-off for a million items.",
        "Time needs more than queries. Ambainis’s Section 6.2 keeps the set in a hash table with r buckets plus a skip list so that each insertion or deletion takes O(log⁴(N + M)) steps, uses O(r log³(N + M)) memory, and argues with a hybrid argument that rare failures of the data structure barely change the final state. Buhrman, Loff, Patro and Speelman (arXiv:2203.05599, 2022) showed that sparse quantum algorithms can be compressed: with quantum random-access gates, a memory of M qubits that stays within Hamming weight m can be simulated with O(m log M) qubits at Õ(T) time. Their Corollary 2 applies this to Ambainis’s algorithm, giving Õ(n^(k/(k+1))) time with Õ(n^(k/(k+1))) memory qubits from a simple data structure."
      ],
      table: {
        caption: "Ambainis’s memory–query trade-off O(max(N/√r, r)) at N = 10⁶, constants set to 1 (computed for this page)",
        headers: ["Stored set r", "Queries max(N/√r, r)", "T² × r", "Speed-up over N"],
        rows: [
          ["10", "316,228", "1.0 × 10¹²", "3.2×"],
          ["100", "100,000", "1.0 × 10¹²", "10×"],
          ["1,000", "31,623", "1.0 × 10¹²", "32×"],
          ["10,000", "10,000", "1.0 × 10¹²", "100×"],
          ["100,000", "100,000", "1.0 × 10¹⁵", "10×"]
        ]
      },
      after: [
        "Whether T²S ≈ N² is the best possible is a lower-bound question. Magniez and Zur’s preprint dated 5 October 2026 (arXiv:2609.10808) proves T = Ω(n^(2/3)) and T²S = Ω(n² log n) for any label-symmetric quantum algorithm for the search version on functions from [n] to [n²], and notes that Ambainis’s walk with 1 ≤ r ≤ n^(2/3) achieves T²S = O(n² log n). Label symmetry means the algorithm behaves the same when the output values are renamed; it covers Ambainis’s walk and any algorithm whose only use of the input is equality tests. The authors name removing that assumption as the main open problem. Classically, they cite an almost tight comparison-model trade-off TS = Ω(N^(2 − o(1))).",
        "No hardware run of the walk was found for this page. A useful instance needs thousands of stored entries in coherent memory with random access, error correction underneath, and an oracle for the list; none of these exists at that scale."
      ]
    },
    {
      heading: "Open questions and how to read claims about element distinctness",
      body: [
        "The query complexity of element distinctness is settled at Θ(N^(2/3)), so new claims tend to be about something else: time, memory, parallelism, a specific instance size, or a variant such as k-distinctness. These checks separate them."
      ],
      bullets: [
        "Queries or time? A query bound counts oracle calls. A time bound also counts the data-structure work and the cost of random access; Ambainis’s time bound carries log factors and assumes fast quantum random access.",
        "Which promise? One equal pair, any number of pairs, or a two-to-one function. The last is the collision problem, with Θ(N^(1/3)) queries, and should not be presented as element distinctness.",
        "How much memory? A claim of N^(2/3) queries implies about N^(2/3) stored entries in quantum memory. With r entries the count is N/√r.",
        "Which constants? The simulation above needs about 2.1N^(2/3) queries for 70% success; quoting N^(2/3) alone hides that factor, which matters at small N.",
        "Simulated or run? Classical simulations of the walk, like the ones on this page, use the symmetry of the problem and say nothing about hardware. A hardware claim should name the device, the list size and the success rate.",
        "Open problems that remain: the exact query exponent of k-distinctness for k ≥ 3; a time–space lower bound without the label-symmetry assumption; and whether a quantum machine with realistic random-access memory can turn the query saving into a time saving against classical sorting."
      ]
    }
  ],
  refs: [
    { title: "Quantum walk algorithm for element distinctness", url: "https://arxiv.org/pdf/quant-ph/0311001", publisher: "arXiv quant-ph/0311001, A. Ambainis (2003, version 9 2014)", note: "Opened 26 December 2026. Full text: checked Algorithm 1 steps 1–6 with the diffusion coefficients and two queries per step, Algorithm 2 (r initial queries, phase flip, t₂ walk steps), t₂ = ⌈(π/(3√k))√r⌉ in Section 4.1, Lemmas 1 and 2 (2k + 1 dimensions, eigenphases (2√j + o(1))/√r), Theorems 3 and 4, Algorithm 3 for many pairs, the comparison-model and time bounds of Section 6, and that reference [1] is Aaronson and Shi in the Journal of the ACM. The abstract page gives submission on 1 November 2003 and version 9 of 30 April 2014." },
    { title: "Quantum algorithms for element distinctness", url: "https://arxiv.org/pdf/quant-ph/0007016", publisher: "arXiv quant-ph/0007016, H. Buhrman, C. Dürr, M. Heiligman, P. Høyer, F. Magniez, M. Santha, R. de Wolf (2000)", note: "Opened 26 December 2026. Full text: checked the author list, the O(N^(3/4) log N) comparison bound for element distinctness and claw finding, the Ω(√N) bounded-error and Ω(N) exact lower bounds, the Θ(N log N) classical comparison bound, and the random-block plus Grover search structure wrapped in amplitude amplification." },
    { title: "Quantum lower bounds for the collision and the element distinctness problems", url: "https://arxiv.org/abs/quant-ph/0112086", publisher: "arXiv quant-ph/0112086, Y. Shi (2001)", note: "Opened 26 December 2026. Abstract page: checked the date of 15 December 2001, the Ω((n/r)^(1/3)) collision bound improving Aaronson’s Ω((n/r)^(1/5)), the implied Ω(n^(2/3)) element distinctness bound, and the earlier Ω(√n) query and Ω(√n log n) comparison bounds credited to Høyer, Neerbek and Shi." },
    { title: "Spectra of quantized walks and a √(δε) rule", url: "https://arxiv.org/abs/quant-ph/0401053", publisher: "arXiv quant-ph/0401053, M. Szegedy (2004)", note: "Opened 26 December 2026. Abstract page: checked the date of 10 January 2004, the promise that the marked set is empty or of size at least εn, the classical cost ℘₀ + (℘₁ + ℘₂)/(δε) against the quantum ℘₀ + (℘₁ + ℘₂)/√(δε), and the statement that the walks generalise the algorithms of Grover and Ambainis." },
    { title: "Search via quantum walk", url: "https://arxiv.org/pdf/quant-ph/0608026", publisher: "arXiv quant-ph/0608026, F. Magniez, A. Nayak, J. Roland, M. Santha (STOC 2007)", note: "Opened 26 December 2026. Full text: checked Theorem 3 (cost of order S + (1/√ε)((1/√δ)U + C) for finding a marked element), the definitions of S, U, C, ε and δ, δ = Θ(1/r) and ε = Ω(r^k/m^k) for the Johnson graph, the list of applications (element distinctness, matrix product verification, triangle finding, group commutativity) and the STOC 2007 preliminary version." },
    { title: "Learning-graph-based quantum algorithm for k-distinctness", url: "https://arxiv.org/abs/1205.1534", publisher: "arXiv:1205.1534, A. Belovs (2012)", note: "Opened 26 December 2026. Abstract page: checked submission on 7 May 2012 and revision on 9 August 2012, the O(n^(1 − 2^(k−2)/(2^k − 1))) query bound and that it improves Ambainis’s O(n^(k/(k+1)))." },
    { title: "A time-efficient quantum walk for 3-distinctness using nested updates", url: "https://arxiv.org/abs/1302.7316", publisher: "arXiv:1302.7316, A. M. Childs, S. Jeffery, R. Kothari, F. Magniez (2013)", note: "Opened 26 December 2026. Abstract page: checked submission on 28 February 2013, the nested-updates extension of the walk framework, Õ(n^(5/7)) queries and time for 3-distinctness, and the improvement over the previous Õ(n^(3/4)) time." },
    { title: "The polynomial method strikes back: tight quantum query bounds via dual polynomials", url: "https://arxiv.org/abs/1710.09079", publisher: "arXiv:1710.09079, M. Bun, R. Kothari, J. Thaler (2017)", note: "Opened 26 December 2026. Abstract page: checked submission on 25 October 2017 (version 3 of 16 August 2019), the Ω(n^(3/4 − 1/(2k))) bound for k-distinctness with constant k and its description as nearly tight for large k given Belovs’s algorithm." },
    { title: "Memory compression with quantum random-access gates", url: "https://arxiv.org/pdf/2203.05599", publisher: "arXiv:2203.05599, H. Buhrman, B. Loff, S. Patro, F. Speelman (2022)", note: "Opened 26 December 2026. Full text: checked Theorem 1 (O(m log M) qubits and Õ(T) time for a memory of Hamming weight at most m), the random-access gate model, and Corollary 2 applying it to Ambainis’s k-distinctness algorithm with Õ(n^(k/(k+1))) time and memory qubits." },
    { title: "Tight time-space lower bounds for collision finding and element distinctness under label symmetry", url: "https://arxiv.org/pdf/2609.10808", publisher: "arXiv:2609.10808, F. Magniez, S. Zur (2026)", note: "Opened 26 December 2026. Full text: checked the date of 5 October 2026, the T = Ω(n^(2/3)) and T²S = Ω(n² log n) bounds for label-symmetric algorithms on [n] → [n²], the statement that Ambainis’s walk with 1 ≤ r ≤ n^(2/3) gives T²S = O(n² log n), the definition of label symmetry, the open problem of removing it, and the cited classical comparison-model trade-off TS = Ω(N^(2 − o(1)))." }
  ],
};
