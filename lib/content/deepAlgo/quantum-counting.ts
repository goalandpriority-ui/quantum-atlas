import type { DeepProfile } from "../deepTypes";

export const quantumCounting: DeepProfile = {
  "checkedOn": "December 23, 2026",
  "sections": [
    {
      "heading": "What the 1998 and 2000 counting theorems actually guarantee",
      "body": [
        "Two papers carry the formal results, and they state them in slightly different notation. Brassard, Høyer and Tapp’s 1998 paper (arXiv quant-ph/9805082, full text opened) defines Count(F, P): put a P-dimensional counting register and the search register in uniform superposition, apply G^m to the search register controlled on the value m in the counting register, apply the P-point Fourier transform to the counting register, measure an integer f̃, fold it with f̃ ← P − f̃ if f̃ > P/2, and output N sin²(f̃π/P). The Grover iteration used is G = −W S₀ W S_F, with W the Walsh–Hadamard transform, S_F flipping the sign of marked items and S₀ flipping the sign of the all-zero state.",
        "The 2000 paper by Brassard, Høyer, Mosca and Tapp (arXiv quant-ph/0005055, full text opened) generalises the same procedure to any state-preparation circuit A and proves a sharper error term. It also handles the two ends of the range exactly: if no item is marked the output is 0 with certainty, and if every item is marked and the number of evaluations M is even the output is N with certainty. On this page N is the number of items, M the number of marked items, t the number of counting qubits and P = 2^t; the papers use other letters, and the table translates them."
      ],
      "table": {
        "caption": "Counting results as stated in the two papers, rewritten with N items, M marked items and P = 2^t evaluations. Probabilities are the papers’ worst-case guarantees.",
        "headers": [
          "Result",
          "Guarantee",
          "Cost in oracle calls",
          "Success probability"
        ],
        "rows": [
          [
            "Brassard–Høyer–Tapp 1998, Theorem 5 (needs M ≤ N/2, P ≥ 4)",
            "|M̃ − M| < (2π/P)√(MN) + π²N/P²",
            "P",
            "at least 8/π² ≈ 0.81"
          ],
          [
            "Same paper, Corollary 2 (P = c√N)",
            "|M̃ − M| < (2π/c)√M + π²/c²",
            "exactly c√N",
            "at least 8/π²"
          ],
          [
            "Same paper, Corollary 3 (CountRel)",
            "|M̃ − M| < M/c",
            "expected Θ((c + log log N)√(N/M))",
            "at least 3/4"
          ],
          [
            "Same paper, Corollary 4 (exact)",
            "M̃ = M",
            "expected Θ(√(MN))",
            "at least 3/4"
          ],
          [
            "Brassard–Høyer–Mosca–Tapp 2000, Theorem 13",
            "|M̃ − M| ≤ 2πk√(M(N − M))/P + π²k²N/P²",
            "P",
            "8/π² for k = 1; more than 1 − 1/(2(k − 1)) for k ≥ 2"
          ],
          [
            "Same paper, Theorem 15 (Basic Approx Count)",
            "|M̃ − M| ≤ εM",
            "expected Θ((1/ε)√(N/M))",
            "at least 2/3"
          ],
          [
            "Same paper, Theorem 17 (exact, no prior knowledge)",
            "M̃ = M",
            "expected Θ(√((M + 1)(N − M + 1)))",
            "at least 2/3"
          ],
          [
            "Same paper, Theorem 18 (appendix, 1/(3N) < ε ≤ 1)",
            "|M̃ − M| ≤ εM",
            "expected order √(N/(⌊εM⌋+1)) + √(M(N − M))/(⌊εM⌋+1)",
            "at least 2/3"
          ]
        ]
      },
      "after": [
        "For the worked example (N = 2,048, M = 55, P = 256) the 1998 bound evaluates to 8.546 and the 2000 bound to 8.434. The difference is the factor √(N − M) in place of √N, which matters only when M is a sizeable fraction of N. Brassard, Høyer and Tapp noted in their 1998 text that part of the proof of Theorem 5 relied on algebra whose details were left for a final version; the 2000 paper contains the full analysis.",
        "The paper also states that Basic Approx Count is optimal for any fixed ε but not in general, which is why the appendix adds Theorem 18. For ε = 0.153 and the example’s numbers, the Theorem 18 expression is about 52, against the 255 calls the plain t = 8 circuit uses. The Θ notation hides constant factors, so that gap says nothing about which would be cheaper in practice."
      ]
    },
    {
      "heading": "Counting the 55 weight-two strings among 2,048: the full counting register",
      "body": [
        "The example is chosen so the oracle is easy to describe and the count is easy to check by hand: mark every 11-bit string with exactly two 1s. There are C(11, 2) = 55 such strings, so the marked fraction is 55/2048 = 0.026855 and θ = arcsin√0.026855 = 0.164619 rad. With t = 8 counting qubits the target point on the 256-step grid is 256 × 0.164619/π = 13.414. Because 13.414 is not an integer, the counting register cannot return the exact angle and the probability spreads over neighbouring outcomes, peaked at 13 and 14.",
        "For an eigenphase φ (here φ = θ/π for one eigenvector and 1 − θ/π for the other), the probability of outcome y is |sin(πPδ)/(P sin(πδ))|² with δ = φ − y/P. Averaging the two eigenvectors with weight one half each and merging y with its mirror 256 − y gives the table. The probabilities sum to 1 to within rounding."
      ],
      "table": {
        "caption": "Merged counting-register distribution for N = 2,048, M = 55, t = 8. M̃ = 2048 sin²(πy/256). QuantumAtlas calculation in NumPy, checked against the full state-vector program below.",
        "headers": [
          "y (and mirror)",
          "M̃",
          "Probability",
          "Inside 55 ± 8.434?"
        ],
        "rows": [
          [
            "8 (248)",
            "19.676",
            "0.0034",
            "no"
          ],
          [
            "9 (247)",
            "24.881",
            "0.0050",
            "no"
          ],
          [
            "10 (246)",
            "30.688",
            "0.0083",
            "no"
          ],
          [
            "11 (245)",
            "37.093",
            "0.0163",
            "no"
          ],
          [
            "12 (244)",
            "44.093",
            "0.0472",
            "no"
          ],
          [
            "13 (243)",
            "51.683",
            "0.5486",
            "yes"
          ],
          [
            "14 (242)",
            "59.859",
            "0.2747",
            "yes"
          ],
          [
            "15 (241)",
            "68.615",
            "0.0376",
            "no"
          ],
          [
            "16 (240)",
            "77.947",
            "0.0142",
            "no"
          ],
          [
            "17 (239)",
            "87.849",
            "0.0074",
            "no"
          ],
          [
            "18 (238)",
            "98.315",
            "0.0046",
            "no"
          ],
          [
            "all other y",
            "below 19.7 or above 98.3",
            "0.0361",
            "no"
          ]
        ]
      },
      "code": {
        "caption": "Full state-vector check of the same distribution, without the two-dimensional shortcut: build G on all 2,048 basis states, form G^y|s⟩ for every y, and apply the inverse QFT to the counting index. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3.",
        "lines": [
          "import numpy as np",
          "from itertools import combinations",
          "n, t = 11, 8",
          "N, P = 2**n, 2**t",
          "good = np.zeros(N, bool)",
          "for c in combinations(range(n), 2):          # 11-bit strings with exactly two 1s",
          "    good[sum(1 << i for i in c)] = True",
          "s = np.full(N, 1 / np.sqrt(N))                 # uniform superposition",
          "def G(v):                                      # Grover iteration: oracle, then diffusion",
          "    v = np.where(good, -v, v)",
          "    return 2 * s * (s @ v) - v",
          "cols = [s]                                     # G^y |s> for y = 0 .. P-1",
          "for _ in range(P - 1):",
          "    cols.append(G(cols[-1]))",
          "Y = np.array(cols)                             # row y holds G^y |s>",
          "F = np.exp(-2j * np.pi * np.outer(np.arange(P), np.arange(P)) / P) / P",
          "prob = np.sum(np.abs(F @ Y) ** 2, axis=1)      # inverse QFT on the counting register",
          "est = N * np.sin(np.pi * np.arange(P) / P) ** 2",
          "print('marked:', good.sum(), ' total probability:', round(prob.sum(), 10))",
          "for y in np.argsort(prob)[::-1][:6]:",
          "    print(f'y = {y:3d}  M_est = {est[y]:7.3f}  P = {prob[y]:.4f}')",
          "print('P(|M_est - 55| <= 8.434):', round(prob[np.abs(est - 55) <= 8.434].sum(), 4))"
        ]
      },
      "after": [
        "Output of that run: “marked: 55, total probability: 1.0”; the six most likely raw outcomes were y = 243 and 13 (M̃ = 51.683, probability 0.2743 each), y = 14 and 242 (59.859, 0.1373 each) and y = 12 and 244 (44.093, 0.0236 each); the probability of landing within 8.434 of 55 was 0.8233. The pairs confirm that the two eigenvectors contribute equally, and the merged values match the table to four decimals.",
        "Three features of the distribution are worth stating. First, the two grid points that straddle 13.414 carry 0.8233 between them, just above the 8/π² = 0.8106 guarantee. Second, the tail is lopsided: because sin² curves upward, outcomes above the peak map to larger errors than outcomes below it, and the mean of M̃ over the whole distribution is 61.37 rather than 55. Third, the probability that M̃ is 55 or less is 0.640, so the median of repeated runs behaves better than the mean; in a simulation of 200,000 trials, the median of three runs fell inside 55 ± 8.434 with probability 0.955 and the median of five with 0.988."
      ]
    },
    {
      "heading": "Sweeping the number of counting qubits from 5 to 11",
      "body": [
        "Each extra counting qubit doubles the number of controlled Grover iterations and roughly halves the guaranteed error, but the chance of a good single answer moves up and down depending on how close Pθ/π lands to an integer. The table keeps N = 2,048 and M = 55 and varies t."
      ],
      "table": {
        "caption": "Same instance, t = 5 to 11. Bound from Theorem 13 with k = 1. “Inside bound” is the exact probability that |M̃ − 55| is within it. QuantumAtlas calculation in NumPy.",
        "headers": [
          "t",
          "Controlled-G calls",
          "Qubits (no workspace)",
          "Most likely M̃ (probability)",
          "Bound",
          "Bound / M",
          "P(inside bound)",
          "Mean |M̃ − 55|"
        ],
        "rows": [
          [
            "5",
            "31",
            "16",
            "77.947 (0.7061)",
            "84.747",
            "1.541",
            "0.9028",
            "67.920"
          ],
          [
            "6",
            "63",
            "17",
            "44.093 (0.6529)",
            "37.439",
            "0.681",
            "0.8966",
            "40.503"
          ],
          [
            "7",
            "127",
            "18",
            "59.859 (0.7483)",
            "17.486",
            "0.318",
            "0.8769",
            "17.974"
          ],
          [
            "8",
            "255",
            "19",
            "51.683 (0.5486)",
            "8.434",
            "0.153",
            "0.8233",
            "13.664"
          ],
          [
            "9",
            "511",
            "20",
            "55.698 (0.9071)",
            "4.140",
            "0.075",
            "0.9459",
            "2.409"
          ],
          [
            "10",
            "1,023",
            "21",
            "55.698 (0.6688)",
            "2.051",
            "0.037",
            "0.8505",
            "3.345"
          ],
          [
            "11",
            "2,047",
            "22",
            "54.681 (0.7136)",
            "1.021",
            "0.019",
            "0.8643",
            "1.621"
          ]
        ]
      },
      "after": [
        "At t = 9 the grid point y = 27 sits only 0.17 steps from 512θ/π = 26.83, so a single run returns 55.698 with probability 0.907. At t = 10 the target 53.66 sits between grid points, and the same value has probability 0.669. Every row meets the 0.8106 guarantee, but the margin varies from 0.012 to 0.135.",
        "The ratio Bound/M depends only on the marked fraction p = M/N: dividing the bound by M gives 2π√((1 − p)/p)/P + π²/(pP²). For p = 0.026855 and P = 256 that is 0.1478 + 0.0056 = 0.1534, matching the table. A search space a million times larger with the same marked fraction would need the same t for the same relative error. The saving shows up in 1/ε and in 1/p, not in N directly."
      ]
    },
    {
      "heading": "Random sampling against the counting circuit on the same instance",
      "body": [
        "The fair classical baseline for an unstructured test is random sampling: draw s items uniformly with replacement, test each, and report N × (hits/s). The number of hits is binomial with parameters s and p = 55/2048. Instead of the normal approximation, the table uses the exact binomial distribution and finds the smallest s at which the estimate lands within the quantum bound with at least the stated probability."
      ],
      "table": {
        "caption": "Classical samples needed to match the quantum error bound at the same confidence, N = 2,048, M = 55. Exact binomial calculation in SciPy; the quantum column counts controlled-G calls of one run.",
        "headers": [
          "t",
          "Quantum calls",
          "Error bound (absolute)",
          "Classical samples, 81.06% confidence",
          "Classical samples, 95% confidence",
          "Exhaustive classical check"
        ],
        "rows": [
          [
            "7",
            "127",
            "± 17.486",
            "537",
            "1,300",
            "2,048 (exact)"
          ],
          [
            "8",
            "255",
            "± 8.434",
            "2,583",
            "5,715",
            "2,048 (exact)"
          ],
          [
            "9",
            "511",
            "± 4.140",
            "10,666",
            "24,241",
            "2,048 (exact)"
          ],
          [
            "10",
            "1,023",
            "± 2.051",
            "43,975",
            "99,402",
            "2,048 (exact)"
          ]
        ]
      },
      "after": [
        "Each halving of the error multiplies the quantum cost by 2 and the classical sampling cost by about 4, which is the quadratic gap in 1/ε. At t = 7 the quantum circuit uses 127 calls against 537 samples at the same confidence, a factor of 4.2. From t = 8 onwards the sampling cost exceeds N itself, and the sensible classical method is to test all 2,048 items, which returns M = 55 exactly. On an instance this small the quantum method wins only against sampling, and only by single-digit factors.",
        "Two further differences are not visible in the table. Classical samples are independent, so 2,583 tests can run on 2,583 machines at once; the 255 quantum calls in the t = 8 circuit are sequential, because the controlled powers G, G², …, G¹²⁸ must be applied one after another. And the quantum guarantee holds per run with probability 0.81; to reach 95% you would repeat the circuit three times and take the median (0.955 in the simulation above), so the fairer quantum figure for the 95% column is 765 calls."
      ]
    },
    {
      "heading": "Count first, then search: using the estimate to set Grover’s iteration count",
      "body": [
        "One practical use of counting is to pick the number of Grover iterations before searching. With M = 55 known exactly, the recommended count is ⌊π/(4θ)⌋ = 4 iterations, which finds a marked item with probability 0.9921. With an estimate M̃ instead, you compute θ̃ from M̃, run ⌊π/(4θ̃)⌋ iterations and measure. The table averages the success probability of that second stage over the counting-register distribution for each t."
      ],
      "table": {
        "caption": "Counting with t qubits, then one Grover search with k = ⌊π/(4θ̃)⌋ iterations, on N = 2,048 and M = 55. Averages over the exact counting distribution. QuantumAtlas calculation.",
        "headers": [
          "t",
          "Counting calls",
          "Average Grover iterations",
          "Average success of the search",
          "P(count returns 0)"
        ],
        "rows": [
          [
            "3",
            "7",
            "0.74",
            "0.213",
            "0.5451"
          ],
          [
            "4",
            "15",
            "3.75",
            "0.933",
            "0.0344"
          ],
          [
            "5",
            "31",
            "4.33",
            "0.759",
            "0.0263"
          ],
          [
            "6",
            "63",
            "4.89",
            "0.870",
            "0.0073"
          ],
          [
            "7",
            "127",
            "4.30",
            "0.948",
            "0.0014"
          ],
          [
            "8",
            "255",
            "4.22",
            "0.962",
            "0.0005"
          ]
        ]
      },
      "after": [
        "A coarse count is enough. With t = 4, about 19 oracle calls in total (15 for counting, 3.75 on average for searching) give a success probability of 0.933. Spending 255 calls on counting raises it only to 0.962. The dip at t = 5 comes from the grid: the outcome y = 1, with probability 0.17, gives M̃ = 2048 sin²(π/32) = 19.7 and suggests 8 iterations, which overshoot and succeed with probability only 0.113. Where an estimate lands exactly on an iteration boundary (θ̃ = π/16 gives π/(4θ̃) = 4), the calculation uses the exact value 4. For comparison, a classical searcher needs 100 random tests to find a marked item with probability 0.933, so at this density the quantum route saves a factor of about 5 in oracle calls, not more. Brassard, Høyer and Tapp’s 1998 Corollary 1 search, which needs no count, is another option when only one item is wanted.",
        "The last column bears on the existence question. With M = 0 the output is 0 with certainty. With M = 1 among 2,048 items the output is still 0 with probability 0.8442 at t = 5, 0.4879 at t = 6 and 0.0107 at t = 8; with M = 4 the corresponding values are 0.4879, 0.0118 and 0.0070. A zero from a short counting run is therefore weak evidence that no solution exists. Here log₂√N ≈ 5.5, and t has to exceed it by two or three qubits before a zero becomes strong evidence."
      ]
    },
    {
      "heading": "Lower bounds: why approximate counting cannot be cheaper and exact counting can cost order N",
      "body": [
        "Beals, Buhrman, Cleve, Mosca and de Wolf’s “Quantum Lower Bounds by Polynomials” (arXiv quant-ph/9802049, full text opened) turns any T-query quantum algorithm into a polynomial of degree at most 2T in the input bits, and then bounds how low that degree can be. For symmetric functions, whose value depends only on the number of 1s, their Theorem 4.10 states that a bounded-error algorithm for a non-constant symmetric f needs Θ(√(N(N − Γ(f)))) queries, where Γ(f) measures how close to N/2 the Hamming weight is at which f changes value. They state that this makes the counting algorithm of Brassard, Høyer, Mosca and Tapp optimal. Deciding whether at least M items are marked (the threshold function) costs Θ(√(M(N − M + 1))) in their bounded-error discussion.",
        "For exact algorithms the same paper gives Corollary 4.7: a non-constant symmetric function needs at least N/2 − O(N^0.548) queries, and at least N/2 when N + 1 is prime. Parity needs exactly N/2 queries in every model, and majority needs Θ(N) even with bounded error. The paper does not state a separate theorem for outputting the full count exactly with certainty, but any algorithm that did so could compute parity or majority, so it inherits these bounds. In the worked example’s terms, an algorithm guaranteed to return the exact count for every possible marking of 2,048 items would need close to N/2 = 1,024 queries, up to the lower-order correction in Corollary 4.7.",
        "Nayak and Wu (arXiv quant-ph/9804066, 1998) proved the approximate-counting lower bounds. Their Theorem 1.11 states that estimating the number of 1s to within additive error Δ needs Ω(√(N/Δ) + √(M(N − M))/Δ) queries on inputs with M ones, assuming Δ ≤ N/6. Their Theorem 1.13 gives the relative version, Ω(√(N/⌈ε(M + 1)⌉) + √(M(N − M))/⌈ε(M + 1)⌉), which has the same form as the upper bound in Theorem 18 of Brassard, Høyer, Mosca and Tapp. The same paper derives Ω(1/ε) for estimating a mean and for an approximate median."
      ],
      "bullets": [
        "Approximate counting to relative error ε: upper and lower bounds match up to constants, so no black-box quantum algorithm can do better than order (1/ε)√(N/M) for constant ε.",
        "Exact counting with bounded error: Θ(√((M + 1)(N − M + 1))), which ranges from order √N when M is tiny to order N when M is near N/2.",
        "Exact counting with certainty: at least about N/2 queries, the same order as testing every item."
      ]
    },
    {
      "heading": "Counting without the Fourier transform",
      "body": [
        "The textbook circuit is hard to run because every oracle call must be controlled and the circuit depth grows as 2^t. Since 2019 several papers have shown that the same information can be gathered from uncontrolled Grover circuits G^k|s⟩ of different lengths k, measured directly, with the angle recovered by classical post-processing. The probability that such a circuit returns a marked item is sin²((2k + 1)θ), so circuits with large k sample the angle at high resolution, much like the high-order bits of phase estimation."
      ],
      "table": {
        "caption": "QFT-free counting and amplitude-estimation methods, as described on the pages opened for this entry.",
        "headers": [
          "Method (year)",
          "What it runs",
          "What its authors state about cost",
          "Source"
        ],
        "rows": [
          [
            "Maximum-likelihood amplitude estimation (2019)",
            "Grover circuits with several amplification counts, combined by maximum likelihood",
            "Abstract claims it asymptotically achieves nearly the optimal quantum speed-up with a reasonable circuit length; simulation only",
            "Suzuki et al., arXiv:1904.10246"
          ],
          [
            "Quantum approximate counting, simplified (2019)",
            "Grover circuits with odd lengths chosen adaptively; first a rough bracket, then a binary-search-like refinement",
            "Proves O(√(N/M) · (1/ε) · log(1/δ)) queries for (1 ± ε) relative error with probability 1 − δ, using O(log N) qubits",
            "Aaronson and Rall, arXiv:1908.10846"
          ],
          [
            "Iterative amplitude estimation (2019)",
            "Grover circuits chosen iteratively from confidence intervals",
            "Abstract claims a proven quadratic speed-up over classical Monte Carlo up to a double-logarithmic factor, and fewer samples than other QPE-free variants in their tests",
            "Grinko et al., arXiv:1912.05559"
          ]
        ]
      },
      "after": [
        "The Aaronson–Rall paper is the one that matters most for counting, because it proves the optimal relative-error cost without any Fourier transform. Its constants are large as written: the first phase grows the circuit length by a factor of 1.05 per step and repeats each circuit at least 5000 ln(5/δ) times, and the analysis assumes θ ≤ 0.001, which the authors justify by padding the list with 10⁶N unmarked items. The authors suggest the method may be easier to run on near-term machines than the original algorithm; that is a stated possibility, not a demonstrated result.",
        "What these methods do not remove is the need for long Grover circuits. To reach relative error ε they still need circuits with about (1/ε)√(N/M) iterations at the high end, so the depth problem is reduced by avoiding controlled operations and the QFT, not eliminated."
      ]
    },
    {
      "heading": "Hardware runs and what they did and did not show",
      "body": [
        "Only one published experiment ran quantum counting under that name, and it was very small. The later hardware runs listed here estimated amplitudes in general, which is the same mathematics with a different state-preparation step, using the QFT-free methods above. All figures are the authors’ reported values."
      ],
      "table": {
        "caption": "Published hardware runs of counting and its QFT-free amplitude-estimation relatives, with the authors’ reported values.",
        "headers": [
          "Year",
          "Group and platform",
          "Qubits used",
          "Task",
          "Reported result"
        ],
        "rows": [
          [
            "1998 (arXiv), PRL 83, 1050",
            "Jones and Mosca; NMR on the two ¹H nuclei of cytosine, 500 MHz spectrometer",
            "2",
            "Counting over N = 2 for all four possible functions (M = 0, 1, 1, 2), one control qubit, controlled-G repeated r times",
            "Signal oscillated at the predicted frequencies (0, π/2, π for M = 0, 1, 2) with damping; for M = 2 the oscillation stayed visible after 60 or more iterations; comparison qualitative"
          ],
          [
            "2020 (arXiv), published 2021",
            "Tanaka, Suzuki, Uno, Raymond, Onodera, Yamamoto; IBM ibmq_valencia superconducting device",
            "2 and 3",
            "Monte Carlo integral of sin²(bx) by maximum-likelihood amplitude estimation, up to 32 amplification steps",
            "2-qubit case: error about 0.65 × 10⁻² at about 3.5 × 10³ queries, some estimates beating the classical bound; error then saturated because of noise. 3-qubit case: no advantage observed"
          ],
          [
            "2021 (arXiv)",
            "Giurgica-Tiron and co-authors with IonQ; trapped ytterbium ions",
            "4 for the oracle",
            "Squared inner product of random 4-dimensional vectors, low-depth amplitude estimation",
            "Lowest error 0.0138 with maximum-likelihood estimation at depth 6 (up to 15 sequential oracle calls at depth 7); direct sampling saturated near 0.053"
          ]
        ]
      },
      "after": [
        "Jones and Mosca did not run multi-qubit phase estimation. They used a single control qubit, applied the controlled Grover iteration r times, and read the count from the frequency at which the control qubit’s signal oscillated as r increased. With a search space of two items, the classical answer takes two tests. The experiment showed that the controlled operations behaved as predicted on real spins, not that counting is faster in practice.",
        "The IBM and IonQ runs show the general pattern for this family: estimates improve as amplification rounds are added, up to a point set by gate errors, and then stop improving. Tanaka and co-authors modelled this with a depolarising-noise parameter and reported that the plateau matched their model. Neither run counted the marked items of a large search space, and neither had a size at which testing every item classically would be costly."
      ]
    },
    {
      "heading": "Questions to ask of a quantum counting claim",
      "body": [
        "Counting appears in proposals for model counting, cryptanalysis and Monte Carlo estimation. The worked example and the hardware record suggest a short checklist for reading such claims."
      ],
      "bullets": [
        "Is the claim about queries or about time? The Θ((1/ε)√(N/M)) results count oracle calls. A fault-tolerant oracle call may take far longer than a classical test, and the quantum calls are sequential.",
        "What error and what probability? A bound that holds with probability 8/π² is not a 99% guarantee; check whether the claim includes repetitions and how many.",
        "Is the problem really unstructured? The worked example’s count, C(11, 2) = 55, follows from a formula. Many counting problems have classical methods far better than sampling, and the quantum comparison should be against those.",
        "Exact or approximate? Exact counting can need order N queries; any claim of exact counts at √N cost for general inputs contradicts the lower bounds of Beals et al.",
        "Was it counting on hardware, and at what size? As of the sources opened for this entry, the only hardware run of counting by name used N = 2; amplitude-estimation runs used two to four qubits.",
        "Is phase estimation required? If a proposal budgets for controlled powers of G and a QFT, the QFT-free algorithms of Aaronson and Rall or Grinko and co-authors may reach the same query cost with shallower, uncontrolled circuits."
      ]
    }
  ],
  "refs": [
    {
      "title": "Quantum Counting (full text)",
      "url": "https://arxiv.org/pdf/quant-ph/9805082",
      "publisher": "arXiv quant-ph/9805082, G. Brassard, P. Høyer, A. Tapp (submitted 27 May 1998; DOI 10.1007/BFb0055105)",
      "note": "Opened 23 December 2026. Read the full text: the Count(F, P) steps (uniform superposition, controlled G^m, Fourier transform F_P, fold f̃ > P/2, output N sin²(f̃π/P)), G = Q(W, F, −1, −1), Theorem 5 (|t − t̃| < (2π/P)√(tN) + (π²/P²)N with probability at least 8/π² for t ≤ N/2 and P ≥ 4, with the remark that some details are left to a final version), Corollaries 1–4 and the optimality remark citing Beals et al. Checked the submission date on the abstract page."
    },
    {
      "title": "Quantum Amplitude Amplification and Estimation (full text)",
      "url": "https://arxiv.org/pdf/quant-ph/0005055",
      "publisher": "arXiv quant-ph/0005055, G. Brassard, P. Høyer, M. Mosca, A. Tapp (dated 2 May 2000)",
      "note": "Opened 23 December 2026. Read the full text: Theorem 12 (amplitude estimation with exactly M evaluations), Theorem 13 (counting bound 2πk√(t(N − t))/M + π²k²N/M², probability 8/π² for k = 1 and more than 1 − 1/(2(k − 1)) for k ≥ 2, exact outputs for t = 0 and for t = N with M even), Theorem 15 (relative error ε, probability 2/3, expected Θ((1/ε)√(N/t)), optimal for fixed ε), Theorem 17 (exact count, expected Θ(√((t + 1)(N − t + 1)))), Appendix A Theorem 18 and its citation of Nayak and Wu."
    },
    {
      "title": "Quantum Lower Bounds by Polynomials (full text)",
      "url": "https://arxiv.org/pdf/quant-ph/9802049",
      "publisher": "arXiv quant-ph/9802049, R. Beals, H. Buhrman, R. Cleve, M. Mosca, R. de Wolf (1998)",
      "note": "Opened 23 December 2026. Read the full text: Theorem 4.9 (counting in expected Θ(√((t + 1)(N − t + 1))) with probability 3/4), Theorem 4.10 (bounded-error Θ(√(N(N − Γ(f)))) for non-constant symmetric f, stated to make counting optimal), threshold Θ(√(M(N − M + 1))), Corollary 4.7 (exact: N/2 − O(N^0.548)), Proposition 6.4 (parity N/2) and Table 1 (majority Θ(N)). Found no separate theorem on outputting the exact count with certainty."
    },
    {
      "title": "The quantum query complexity of approximating the median and related statistics",
      "url": "https://arxiv.org/pdf/quant-ph/9804066",
      "publisher": "arXiv quant-ph/9804066, A. Nayak, F. Wu (1998)",
      "note": "Opened 23 December 2026. Opened the full text and the ar5iv rendering of it: Theorem 1.11 (additive error Δ needs Ω(√(n/Δ) + √(t(n − t))/Δ) queries, Δ ≤ n/6), Theorem 1.13 (relative-error lower bound with ⌈ε(t + 1)⌉ in the denominators), Corollary 1.6 (approximate median Ω(1/ε)) and Corollary 1.12 (approximate mean Ω(1/ε))."
    },
    {
      "title": "Quantum Approximate Counting, Simplified (full text)",
      "url": "https://arxiv.org/pdf/1908.10846",
      "publisher": "arXiv:1908.10846, S. Aaronson, P. Rall (submitted 28 August 2019; DOI 10.1137/1.9781611976014.5)",
      "note": "Opened 23 December 2026. Read the full text: Theorem 1 (estimate within (1 ± ε)K with probability 1 − δ using O(√(N/K) ε⁻¹ log(1/δ)) queries and O(log N) qubits), the two phases (growth factor 1.05, at least 5000 ln(5/δ) repetitions, refinement until θmax ≤ (1 + ε/5)θmin), the θ ≤ 0.001 assumption with 10⁶N padding, and the remark that the method might be easier to implement on near-term machines."
    },
    {
      "title": "Amplitude estimation without phase estimation",
      "url": "https://arxiv.org/abs/1904.10246",
      "publisher": "arXiv:1904.10246, Y. Suzuki, S. Uno, R. Raymond, T. Tanaka, T. Onodera, N. Yamamoto (submitted 23 April 2019; DOI 10.1007/s11128-019-2565-2)",
      "note": "Opened 23 December 2026. Abstract page only: checked that the method replaces controlled amplification and the QFT with maximum-likelihood estimation over circuits with different numbers of amplification steps, the claim of nearly optimal speed-up with reasonable circuit length, and that the reported results are numerical simulations."
    },
    {
      "title": "Iterative Quantum Amplitude Estimation",
      "url": "https://arxiv.org/abs/1912.05559",
      "publisher": "arXiv:1912.05559, D. Grinko, J. Gacon, C. Zoufal, S. Woerner (submitted 11 December 2019; DOI 10.1038/s41534-021-00379-1)",
      "note": "Opened 23 December 2026. Abstract page only: checked that the method relies only on Grover iterations and not on phase estimation, the claimed quadratic speed-up over classical Monte Carlo up to a double-logarithmic factor, and the empirical claim of fewer samples than other QPE-free variants."
    },
    {
      "title": "Approximate quantum counting on an NMR ensemble quantum computer (full text)",
      "url": "https://arxiv.org/pdf/quant-ph/9808056",
      "publisher": "arXiv quant-ph/9808056, J. A. Jones, M. Mosca (submitted 26 August 1998; Physical Review Letters 83, 1050)",
      "note": "Opened 23 December 2026. Read the full text: two qubits (the ¹H nuclei of cytosine, 500 MHz spectrometer), N = 2 with all four functions, one control qubit with controlled-G applied r times, predicted modulation frequencies 0, π/2 and π, damping fastest for k = 1, oscillation for f₁₁ visible after 60 or more iterations, curves drawn to guide the eye rather than fitted. Checked the date and DOI on the abstract page."
    },
    {
      "title": "Amplitude estimation via maximum likelihood on noisy quantum computer (full text)",
      "url": "https://arxiv.org/pdf/2006.16223",
      "publisher": "arXiv:2006.16223, T. Tanaka, Y. Suzuki, S. Uno, R. Raymond, T. Onodera, N. Yamamoto (submitted 29 June 2020; DOI 10.1007/s11128-021-03215-9)",
      "note": "Opened 23 December 2026. Read the full text: runs on IBM ibmq_valencia with 2 and 3 qubits, the integral of sin²(bx), amplification counts m_k = ⌊2^(k−1)⌋ up to 32, 2-qubit error about 0.65 × 10⁻² at about 3.5 × 10³ queries with noise level 0.067, no advantage in the 3-qubit case (noise level 0.331), and the abstract’s statement that the error saturates in line with the noise model."
    },
    {
      "title": "Low depth amplitude estimation on a trapped ion quantum computer (full text)",
      "url": "https://arxiv.org/pdf/2109.09685",
      "publisher": "arXiv:2109.09685, T. Giurgica-Tiron, S. Johri, I. Kerenidis, J. Nguyen, N. Pisenti, A. Prakash, K. Sosnova, K. Wright, W. Zeng (2021)",
      "note": "Opened 23 December 2026. Read the full text: IonQ trapped-ytterbium hardware, four oracle qubits, squared inner products of random 4-dimensional vectors, depth up to 7 (15 sequential oracle calls, 92 two-qubit gates), minimum MLE error 0.0138 at depth 6 against about 0.053 for direct sampling, and 500 shots per point."
    }
  ]
};
