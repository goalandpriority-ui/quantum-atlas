import type { DeepProfile } from "../deepTypes";

export const quantumMatrixProductVerification: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Freivalds’ test on an 8 × 8 example, and why classical verifiers need about n² steps",
      body: [
        "The running example on this page uses two 8 × 8 integer matrices A and B with entries from −3 to 3, drawn with NumPy seed 2912. The claimed product C equals AB except at row 5, column 2 (counting from 0), where AB has −20 and C has −13. The difference matrix D = AB − C is therefore zero except for one entry, −7.",
        "Freivalds’ test picks r, computes Br, then A(Br), then Cr, and compares. Each product is n² = 64 multiplications, so one test costs 192, against 512 for computing AB by the schoolbook method. The test can only see D through Dr, and with one wrong entry Dr is nonzero exactly when r₂ ≠ 0. That is why 0/1 vectors give exactly one half, and why a larger set of values helps: with entries from {0, 1, 2}, r₂ is nonzero two times in three.",
        "The table below was computed for this page by enumerating every vector, not by sampling. It also shows the two-sided form p·D·q that Buhrman and Špalek use. Its detection rate for a single wrong entry is the product of two one-sided rates, 1/2 × 1/2 = 1/4, which matches the bound (1 − 1/g)² with g = 2 in Lemma 14 of their paper.",
      ],
      table: {
        caption: "Exact detection rates on the 8 × 8 example, over all random vectors (computed for this page; the wrong entries other than (5, 2) were added only for these rows)",
        headers: ["Error pattern in C", "Test", "Vectors enumerated", "Fraction that detects"],
        rows: [
          ["One wrong entry at (5, 2)", "One-sided, r ∈ {0,1}⁸", "256", "0.5"],
          ["One wrong entry at (5, 2)", "One-sided, r ∈ {0,1,2}⁸", "6,561", "0.6667 (= 2/3)"],
          ["Wrong entries at (5, 2) and (1, 6)", "One-sided, r ∈ {0,1}⁸", "256", "0.75"],
          ["Row 5 off by −7 at column 2 and +7 at column 6", "One-sided, r ∈ {0,1}⁸", "256", "0.5 (the two errors cancel when r₂ = r₆)"],
          ["One wrong entry at (5, 2)", "Two-sided p·D·q, p, q ∈ {0,1}⁸", "65,536 pairs", "0.25"],
          ["Wrong entries at (5, 2) and (1, 6)", "Two-sided p·D·q, p, q ∈ {0,1}⁸", "65,536 pairs", "0.4375"],
        ],
      },
      after: [
        "The worst case for any classical verifier is the single wrong entry. A verifier that never reads C₅₂ cannot tell C from the corrected matrix, so it must read a constant fraction of the n² entries of C to succeed with constant probability on every input, and Freivalds’ O(n²) is optimal up to the constant. Repeating the 0/1 test k times costs 192k multiplications here and lowers the miss probability to 2^(−k): 10 repetitions cost 1,920 multiplications for a miss probability of about 0.001.",
      ],
    },
    {
      heading: "What Buhrman and Špalek proved, result by result",
      body: [
        "The arXiv number dates the first version to September 2004, the full text read for this page is version 2 of 6 July 2005, and Le Gall’s 2012 abstract cites the paper as SODA 2006. Its main algorithm, called Product Verification, is one-sided: it always answers “equal” when AB = C, and otherwise answers “not equal” with probability at least 2/3.",
        "Two quantities drive the analysis. The first is the fraction ε of marked block pairs; Lemma 3 shows ε(W, k) = Ω(k²q(W)/n²) for k up to n^(2/3)/q(W)^(1/3), where W is the set of wrong entries and q(W) = max(|W′|, min(|W|, √n)) with W′ the largest set of wrong entries sharing no row or column. The second is the spectral gap δ of the walk graph, the product of two Johnson graphs J(n, k) × J(n, k), which Lemma 4 puts at Θ(1/k) for k ≤ n/2 (the gap of one Johnson graph is n/((n − k)k), and a product takes the smaller gap of its factors).",
        "The cost accounting in the paper is concrete: initialising a_R, b_S and c takes 2kn + k² operations, a phase flip takes n operations with no queries, and one diffusion step takes 4n + 4k operations with 2n queries to A, 2n to B and 4k to C. With the walk length set to k, one run costs O(kn), and k = n^(2/3) gives the worst case.",
      ],
      table: {
        caption: "Results stated in Buhrman and Špalek, “Quantum verification of matrix products” (arXiv quant-ph/0409035 v2, full text opened 29 December 2026)",
        headers: ["Result", "Statement as given in the paper", "What it means"],
        rows: [
          ["Theorem 6", "Worst-case time O(n^(5/3)), expected time O(n^(5/3)/q(W)^(1/3)), space O(n), one-sided bounded error", "Verification over an integral domain in fewer than n² operations"],
          ["Lemma 4", "Spectral gap Θ(1/k) for J(n, k) × J(n, k), 1 ≤ k ≤ n/2", "The walk mixes in about k steps"],
          ["Lemma 14", "A marked pair is revealing with probability ≥ (1 − 1/g)² ≥ 1/4 for random p, q over a domain with g elements", "The random-vector compression costs at most a constant factor"],
          ["Theorem 11", "Ω(n^(3/2)) queries to tell a correct product from one with a single wrong row", "Lower bound by reduction from the OR of n parities, over GF(2)"],
          ["Theorem 12", "Expected time about m log n · n^(2/3)w^(2/3) for 1 ≤ w ≤ √n, m log n · √n·w for √n ≤ w ≤ n, m log n · n√w above n (m ≥ n^(2/3)), w nonzero entries of C", "Output-sensitive multiplication; the paper says it beats O(n^2.376) when w = o(n^0.876)"],
          ["Theorem 13", "Boolean product verification in time O(n√m) and space O(log n + log m) for an n × m times m × n product", "n^(3/2) for square Boolean matrices"],
          ["Earlier result", "O(n^(7/4)) by Ambainis, Buhrman, Høyer, Karpinski and Kurur, never published", "Grover over rows inside amplitude amplification over √n column blocks"],
        ],
      },
      after: [
        "The paper calls the Ω(n^(3/2)) bound the only known tight lower bound for its algorithm: it is met when there are √n wrong entries, for example a whole wrong row, because then q(W) = √n and the expected time n^(5/3)/n^(1/6) is exactly n^(3/2). For a single wrong entry the gap between n^(3/2) and n^(5/3) remains, and the paper asks whether a better lower bound can be proved.",
      ],
    },
    {
      heading: "The same 8 × 8 matrices through the block test",
      body: [
        "With n = 8, the paper’s block size n^(2/3) is exactly 4. A block pair (R, S) is a choice of 4 rows and 4 columns, and there are C(8,4)² = 4,900 of them. The pair contains the wrong cell (5, 2) when 5 ∈ R and 2 ∈ S, which happens for C(7,3)² = 1,225 pairs, exactly (k/n)² = 1/4 of them; a brute-force count over all 4,900 pairs gives the same 1,225.",
        "For one marked pair, R = {1,3,5,6} and S = {0,2,4,7}, the stored data are the length-8 vector a_R = p·A over those rows, the length-8 vector b_S = B·q over those columns, and the scalar c from the 4 × 4 block of C. Whether the pair is revealed depends on p₅ and q₂, as the trace shows.",
      ],
      table: {
        caption: "The block test on R = {1,3,5,6}, S = {0,2,4,7} for three choices of p and q on those indices (computed for this page with NumPy)",
        headers: ["p on R (rows 1,3,5,6)", "q on S (columns 0,2,4,7)", "a_R · b_S", "c", "Difference", "Revealed?"],
        rows: [
          ["(1,1,1,1)", "(1,1,1,1)", "59", "66", "−7", "Yes: p₅ = q₂ = 1"],
          ["(1,0,0,1)", "(1,1,0,1)", "25", "25", "0", "No: p₅ = 0"],
          ["(0,1,1,0)", "(1,0,1,1)", "33", "33", "0", "No: q₂ = 0"],
        ],
      },
      after: [
        "Averaged over 0/1 vectors, the revealing fraction is 1/4 × 1/4 = 1/16 of all pairs. A Grover search that recomputed each pair from scratch would start at 1/16 and reach 0.4727, 0.9084 and 0.9613 after one, two and three iterations (sin²((2t + 1)θ) with θ = arcsin(1/4) = 0.2527), but every iteration would pay the 80-operation setup again. At n = 10⁶ the same plan needs 78 iterations of about 2 × 10¹⁰ operations each, roughly 1.6 × 10¹², which is no better than Freivalds. The walk exists to remove that repeated setup.",
      ],
    },
    {
      heading: "Simulating the walk: four classes instead of thousands of block pairs",
      body: [
        "Buhrman and Špalek’s Theorem 1 is Szegedy’s detection result: if the marked set is empty or has fraction at least ε, a walk of length m = Ω(1/√(δε)) with phase flips on marked elements decides which case holds. To see the numbers behind that statement, this page simulated Szegedy’s walk on J(n, k) × J(n, k) with one wrong cell, in the absorbing form where marked pairs stop moving, and measured the chance that a Hadamard test on W^t reports a change from the uniform start, (1 − ⟨π|W^t|π⟩)/2. With nothing marked this chance stays exactly 0, which is the one-sided error of the real algorithm. The random vectors are left out here; with them, each run sees the wrong cell only with probability 1/4.",
        "Every block pair falls into one of four classes, according to whether 5 ∈ R and whether 2 ∈ S, and the walk treats all pairs in a class alike. A swap removes the wrong row from R with probability 1/k and adds it with probability 1/(n − k), and the same holds for the column. The walk’s state space then shrinks to 17 dimensions: 16 for transitions between classes and one for the absorbing marked class. Full state-vector runs over every pair, for (n, k) = (6, 2), (6, 3) and (7, 3), agree with the 17-dimensional model to within 3.3 × 10⁻¹⁵ over 12 steps.",
        "For n = 8 and k = 4 the detection chance is 0.219, 0.617, 0.800, 0.581, 0.164 and 0.015 after steps 1 to 6: a rise and fall like Grover’s, which is why the paper picks the number of steps at random. The table follows the first peak as n grows with k = n^(2/3).",
      ],
      table: {
        caption: "Szegedy detection walk on J(n, k) × J(n, k) with one wrong cell, k = n^(2/3) rounded (simulated for this page in the validated 17-dimensional model; δ = n/(k(n − k)) and ε = (k/n)² are exact)",
        headers: ["n", "k", "Marked fraction ε", "Spectral gap δ", "1/√(δε)", "First peak step t", "Detection chance at t", "n/√k"],
        rows: [
          ["8", "4", "0.25", "0.5", "2.83", "3", "0.7995", "4.0"],
          ["64", "16", "0.0625", "0.0833", "13.86", "13", "0.9337", "16.0"],
          ["512", "64", "0.0156", "0.0179", "59.87", "52", "0.9846", "64.0"],
          ["4,096", "256", "0.0039", "0.0042", "247.87", "206", "0.9960", "256.0"],
          ["32,768", "1,024", "0.00098", "0.0010", "1,007.87", "815", "0.9990", "1,024.0"],
        ],
      },
      code: {
        caption: "listing.py: the 17-dimensional detection walk. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3. Output: n=8,k=4: [0. 0.2188 0.6167 0.7995 0.5808 0.1643 0.0147]; 64 16 first peak t = 13 P = 0.9337; 512 64 first peak t = 52 P = 0.9846; 4096 256 first peak t = 206 P = 0.996",
        lines: [
          "import numpy as np",
          "def detect(n, k, T):",
          "    r = np.array([[1-1/(n-k), 1/(n-k)], [1/k, 1-1/k]])  # is i in R? (and j in S)",
          "    P = np.kron(r, r)                                    # 4 classes",
          "    pa = np.array([1-k/n, k/n]); pi = np.kron(pa, pa)",
          "    psi = np.zeros((4, 17))",
          "    for c in range(4): psi[c, 4*c:4*c+4] = np.sqrt(P[c])",
          "    start = np.sqrt(pi) @ psi                            # uniform over all edges",
          "    psi[3] = 0; psi[3, 16] = 1                           # class (1,1) holds the wrong entry",
          "    RA = 2*psi.T @ psi - np.eye(17)",
          "    Sw = np.eye(17)[[4*(e % 4) + e//4 for e in range(16)] + [16]]",
          "    W = Sw @ RA @ Sw @ RA",
          "    v, out = start.copy(), []",
          "    for t in range(T+1):",
          "        out.append((1 - start @ v)/2); v = W @ v       # Hadamard-test detection chance",
          "    return np.array(out)",
          "p = detect(8, 4, 6); print('n=8,k=4:', np.round(p, 4))",
          "for n, k in [(64, 16), (512, 64), (4096, 256)]:",
          "    p = detect(n, k, 2*n); t = int(np.argmax(p[:int(1.2*n/np.sqrt(k))]))",
          "    print(n, k, 'first peak t =', t, 'P =', round(float(p[t]), 4))",
        ],
      },
      after: [
        "The peak step tracks n/√k with a ratio that settles near 0.8 (13/16, 52/64, 206/256, 815/1,024), and 1/√(δε) predicts it to within 20% (ratios from 1.06 at n = 8 to 0.81 at n = 32,768). The detection chance at the peak approaches 1, so the constant-factor repetitions in the paper are mostly there to cover the random vectors and the unknown number of wrong entries.",
      ],
    },
    {
      heading: "Choosing the block size: the setup against walk-length balance at n = 512",
      body: [
        "Small blocks are cheap to set up but rarely contain the wrong cell, so the walk must run longer; large blocks cost more to load but are found in fewer steps. To see the trade-off with real numbers, the table counts operations with the paper’s unit costs: 2kn + k² to set up, and 4n + 4k per diffusion, two diffusions per walk step W (one per reflection). The step count is the first detection peak from the simulation above. These unit costs are the paper’s; combining them with the simulated peak is an illustration built for this page, not a figure from the paper.",
      ],
      table: {
        caption: "One detection run at n = 512 with one wrong cell, for different block sizes k (computed for this page; operations = 2kn + k² + 2t(4n + 4k), with t the simulated first peak)",
        headers: ["k", "First peak step t", "Detection chance", "Setup operations", "Walk operations", "Total"],
        rows: [
          ["8", "148", "0.9998", "8,256", "615,680", "623,936"],
          ["16", "103", "0.9990", "16,640", "435,072", "451,712"],
          ["32", "73", "0.9961", "33,792", "317,696", "351,488"],
          ["64", "52", "0.9846", "69,632", "239,616", "309,248"],
          ["128", "37", "0.9297", "147,456", "189,440", "336,896"],
          ["256", "24", "0.7380", "327,680", "147,456", "475,136"],
        ],
      },
      after: [
        "The minimum falls at k = 64 = 512^(2/3), where setup and walk are of the same order, as the analysis predicts. One Freivalds test at n = 512 costs 3 × 512² = 786,432 multiplications, so a single walk run at the best k is already about 2.5 times cheaper; the next section compares at equal success probability, which is the fair test.",
      ],
    },
    {
      heading: "Costs from n = 100 to n = 10⁶",
      body: [
        "The first table on this page counted exact detection rates at n = 8; here the bounds are evaluated at large n. Columns three to six evaluate the leading terms with every constant set to 1, which shows the exponents but not real running times. The last two columns use the simulation and unit costs above: one walk run at k = n^(2/3), and the ratio of 7 Freivalds tests (success 1 − 2^(−7) ≈ 0.992) to 16 walk runs with fresh 0/1 vectors, which succeed with probability about 0.99 when the per-run detection chance is multiplied by the 1/4 revealing rate.",
      ],
      table: {
        caption: "Leading-term costs for verifying AB = C with one wrong entry (computed for this page; columns 3–6 are scalings with constants set to 1, columns 7–8 use the walk simulation and the paper’s unit costs)",
        headers: ["n", "Freivalds, one test (3n²)", "Grover over entries ((π/4)·n·(2n + 1))", "Grover verifier n^(7/4)", "Buhrman–Špalek n^(5/3)", "Lower bound n^(3/2)", "One walk run (simulated)", "Freivalds ÷ walk at ≈ 99% success"],
        rows: [
          ["100", "3.0 × 10⁴", "1.6 × 10⁴", "3.2 × 10³", "2.2 × 10³", "1.0 × 10³", "2.2 × 10⁴", "0.59"],
          ["1,000", "3.0 × 10⁶", "1.6 × 10⁶", "1.8 × 10⁵", "1.0 × 10⁵", "3.2 × 10⁴", "9.2 × 10⁵", "1.42"],
          ["10,000", "3.0 × 10⁸", "1.6 × 10⁸", "1.0 × 10⁷", "4.6 × 10⁶", "1.0 × 10⁶", "4.1 × 10⁷", "3.23"],
          ["100,000", "3.0 × 10¹⁰", "1.6 × 10¹⁰", "5.6 × 10⁸", "2.2 × 10⁸", "3.2 × 10⁷", "1.8 × 10⁹", "7.16"],
          ["1,000,000", "3.0 × 10¹²", "1.6 × 10¹²", "3.2 × 10¹⁰", "1.0 × 10¹⁰", "1.0 × 10⁹", "8.4 × 10¹⁰", "15.65"],
        ],
      },
      after: [
        "Three readings follow. Grover search over entries stays at order n², so a naive quantum search gains only a constant. With the operation counts used here the walk overtakes Freivalds at matched success between n = 300 (ratio 0.90) and n = 1,000 (ratio 1.42). And the advantage grows only as n^(1/3): from 1.42 at n = 1,000 to 15.65 at n = 10⁶. These ratios leave out the paper’s outer loop over k, which is needed when the number of wrong entries is unknown, and all costs of a fault-tolerant quantum machine.",
        "With more wrong entries the expected time drops. At n = 10⁶, n^(5/3)/min(w, √n)^(1/3) is 1.0 × 10¹⁰ for w = 1, 4.6 × 10⁹ for w = 10, 2.2 × 10⁹ for w = 100, and 1.0 × 10⁹ = n^(3/2) for every w from 1,000 = √n upward, where it meets the lower bound.",
      ],
    },
    {
      heading: "Boolean products, sparse outputs and the bounds that followed",
      body: [
        "Over the Boolean semiring (AND for multiplication, OR for addition) the random-vector trick does not carry over directly, because OR has no subtraction. Buhrman and Špalek’s Theorem 13 instead treats AB = C as an AND of n² equalities, each an OR of m products, and gets O(n√m) time, n^(3/2) for square matrices. Childs, Kimmel and Kothari, in “The quantum query complexity of read-many formulas” (arXiv 1112.0548), describe the same O(n^(3/2)) upper bound and raise the lower bound from Ω(n) to Ω̃(n^(19/18)) through a matrix–vector verification problem that needs Ω̃(n^(5/9)) queries, combined by their Lemma 5 with a factor √n; 5/9 + 1/2 = 19/18.",
        "Computing Boolean products whose output has ℓ ones became the next target. Jeffery, Kothari and Magniez reduce it to graph collision and give O(n√ℓ) queries for every ℓ, with a matching Ω(n√ℓ) lower bound for ℓ ≤ εn². Le Gall gives a time bound of Õ(n√ℓ + ℓ√n) and argues that improving it significantly would give a quantum-search-based Boolean multiplication algorithm in O(n^(5/2 − ε)) time. Le Gall and Nishimura (arXiv 1310.3898) went beyond Boolean products to semirings.",
      ],
      table: {
        caption: "Published bounds related to quantum matrix product verification, as stated on the pages opened on 29 December 2026 (years from the arXiv identifiers)",
        headers: ["Problem", "Source", "Year", "Bound", "Kind"],
        rows: [
          ["Verification over an integral domain", "Buhrman–Špalek", "2004", "O(n^(5/3)) time; Ω(n^(3/2)) queries", "Upper and lower"],
          ["Boolean verification", "Buhrman–Špalek", "2004", "O(n√m), so O(n^(3/2)) for square matrices", "Time"],
          ["Boolean verification", "Childs–Kimmel–Kothari", "2011", "Ω̃(n^(19/18)), about Ω(n^1.055)", "Query lower bound"],
          ["Boolean multiplication, ℓ ones in output", "Jeffery–Kothari–Magniez", "2011", "O(n√ℓ); Ω(n√ℓ) for ℓ ≤ εn²", "Queries, tight"],
          ["Boolean multiplication, ℓ ones in output", "Le Gall", "2012", "Õ(n√ℓ + ℓ√n)", "Time"],
          ["(max, min) product", "Le Gall–Nishimura", "2013", "O(n^2.473) quantum, against O(n^2.687) classical (Duan–Pettie, as quoted)", "Time"],
          ["Sparse integer matrices, bit queries", "Xu (preprint)", "2026", "Expected Õ(n√d + nd/√h(W)), worst case Õ(nd), d = bit length", "Time and bit queries"],
        ],
      },
      after: [
        "Xu’s December 2026 preprint works in a different model (entries read bit by bit, constant nonzeros per row of A and column of B) and says its bounds are not directly comparable with Buhrman and Špalek’s. Its survey table also cites a 2026 preprint by Gilani and co-authors reporting Õ(n^(17/12)) queries and an Ω(n^(5/4)) lower bound for Boolean verification; that preprint was not checked for this page, so those two numbers rest on Xu’s citation alone.",
      ],
    },
    {
      heading: "What has been run: one simulation of the older Grover verifier",
      body: [
        "No experiment on quantum hardware for matrix product verification was found. The one implementation located is Elton Pinto’s “An Implementation of the Quantum Verification of Matrix Products Algorithm” (arXiv 2208.09914, 2022), whose full text was read for this page. Despite the title, it implements the Grover-based verifier attributed to Ambainis and co-authors, not the walk; Buhrman and Špalek are mentioned only for their O(n^(5/3)) bound.",
        "The circuits load A and a vector with a quantum read-only memory, compute an inner product out of place, mark mismatching rows with a Z gate and apply Grover diffusion. Inputs are binary matrices only. Everything ran on Qiskit Aer, with the state-vector method (the author reports memory limits above about 32 qubits, and the reported state-vector table stops at 23) and the matrix product state method. The author’s Table 1 reports, for a 4 × 4 instance, 11 qubits and depth 44, and for 64 × 64, 135 qubits, depth 3,843,672 and 4,684,828 gates; the author notes that the matrix product state route produced two to three orders of magnitude more gates and depth, mostly CNOTs.",
      ],
      bullets: [
        "What it showed: an 8 × 8 instance with mismatches in rows 2, 5 and 7 returned those rows in simulation, and an instance with no mismatch gave a flat distribution (reported as histograms, without numeric success rates).",
        "What failed: a 16 × 16 instance failed when the iteration count was off the optimum, and an 8 × 8 instance failed when the optimal count rounded to zero.",
        "What it did not show: any hardware run, any run of the walk algorithm, or any advantage; the author concludes that the method cannot, with current hardware, scale to where an advantage could be observed.",
      ],
    },
    {
      heading: "Open questions, and how to read a claim about faster matrix verification",
      body: [
        "The central open question is the exponent. Buhrman and Špalek ask whether a lower bound better than Ω(n^(3/2)) can be proved, and whether one wrong entry is harder than √n wrong entries. They also ask whether time can be traded against space. On the algorithm side, no paper opened for this page improves the n^(5/3) bound for general integral domains in the entry-query model; the newer results change the model (Boolean entries, sparse outputs, bit queries) rather than the exponent.",
      ],
      bullets: [
        "Check the model. A bound in queries, in unit-cost arithmetic time, or in bit operations are three different claims; Xu’s 2026 bounds and Buhrman–Špalek’s cannot be compared directly.",
        "Check the domain. Integral domains, finite fields, Boolean matrices and semirings have different best bounds, and the random-vector compression does not carry over directly to the Boolean semiring.",
        "Check whether it verifies or computes. Verification at n^(5/3) does not imply multiplication below the classical exponent.",
        "Check the input access. Every quantum bound here assumes coherent access to all 3n² entries; loading them costs at least order n² operations once.",
        "Check what was run. The only implementation found is a simulator run of the older Grover verifier on binary matrices; a hardware claim needs the device, the matrix size and the measured success rate.",
      ],
    },
  ],
  refs: [
    { title: "Quantum verification of matrix products", url: "https://arxiv.org/pdf/quant-ph/0409035", publisher: "arXiv quant-ph/0409035 v2, H. Buhrman and R. Špalek", note: "Opened 29 December 2026. Full text: checked Theorem 6 (worst-case O(n^(5/3)), expected O(n^(5/3)/q(W)^(1/3)), space O(n)), Lemmas 3, 4 and 14, the cost counts 2kn + k² and 4n + 4k, the k schedule and 16 repetitions, Theorem 11 (Ω(n^(3/2))), Theorems 12 and 13, the sketch of the unpublished n^(7/4) algorithm, the comparison with O(n^2.376) for w = o(n^0.876), the version 2 date of 6 July 2005 and the open problems." },
    { title: "Quantum algorithms for matrix multiplication verification under sparsity assumptions", url: "https://arxiv.org/pdf/2612.16272", publisher: "arXiv 2612.16272, L. Xu (preprint)", note: "Opened 29 December 2026. Full text: checked the bit-query model with constant nonzeros per row or column, the expected Õ(n√d + nd/√h(W)) and worst-case Õ(nd) bounds, the statement that the bounds are not directly comparable with Buhrman–Špalek, and the survey table citing a 2026 Boolean verification preprint by Gilani and co-authors." },
    { title: "CS 473 Lecture 12: Freivalds trick and Schwartz–Zippel lemma", url: "https://courses.grainger.illinois.edu/cs473/fa2019/lectures/lecture12.pdf", publisher: "University of Illinois Urbana-Champaign, Fall 2019", note: "Opened 29 December 2026. Checked the statement of Freivalds’ test with a random 0/1 vector, the O(n²) cost per test, the one-sided error of at most 1/2, the 2^(−k) bound for k repetitions and the proof idea." },
    { title: "Quantum walk algorithm for element distinctness", url: "https://arxiv.org/abs/quant-ph/0311001", publisher: "arXiv quant-ph/0311001, A. Ambainis", note: "Opened 29 December 2026. Abstract page: checked the O(N^(2/3)) query bound, the improvement over O(N^(3/4)), the k-element extension and the dates (1 November 2003 to version 9, 30 April 2014)." },
    { title: "Spectra of quantized walks and a √(δε) rule", url: "https://arxiv.org/abs/quant-ph/0401053", publisher: "arXiv quant-ph/0401053, M. Szegedy", note: "Opened 29 December 2026. Abstract page: checked the promise problem (marked set empty or of fraction at least ε), the classical cost O(℘₀ + (℘₁ + ℘₂)/δε) against the quantum O(℘₀ + (℘₁ + ℘₂)/√(δε)), and the submission date 10 January 2004." },
    { title: "The quantum query complexity of read-many formulas", url: "https://arxiv.org/pdf/1112.0548", publisher: "arXiv 1112.0548, A. M. Childs, S. Kimmel and R. Kothari", note: "Opened 29 December 2026. Full text: checked the definition of Boolean matrix product verification, the O(n^(3/2)) upper bound attributed to Buhrman and Špalek, the improvement of the lower bound from Ω(n) to Ω̃(n^(19/18)) in Theorem 7, and the Ω̃(n^(5/9)) matrix–vector step with Lemma 5." },
    { title: "Improving quantum query complexity of Boolean matrix multiplication using graph collision", url: "https://arxiv.org/abs/1112.5855", publisher: "arXiv 1112.5855, S. Jeffery, R. Kothari and F. Magniez", note: "Opened 29 December 2026. Abstract page: checked the O(n√ℓ) query bound for all ℓ, the Ω(n√ℓ) lower bound for ℓ ≤ εn², the reduction to graph collision, and the dates (26 December 2011, version 2 on 23 January 2012)." },
    { title: "A time-efficient output-sensitive quantum algorithm for Boolean matrix multiplication", url: "https://arxiv.org/abs/1201.6174v2", publisher: "arXiv 1201.6174, F. Le Gall", note: "Opened 29 December 2026. Abstract page: checked the Õ(n√ℓ + ℓ√n) time bound, the citation of Buhrman and Špalek as SODA’06, and the argument that a significant improvement would give an O(n^(5/2 − ε)) search-based Boolean multiplication." },
    { title: "Quantum algorithms for matrix products over semirings", url: "https://arxiv.org/abs/1310.3898", publisher: "arXiv 1310.3898, F. Le Gall and H. Nishimura", note: "Opened 29 December 2026. Abstract page: checked the O(n^2.473) quantum (max, min) product against the O(n^2.687) classical bound quoted, and the Õ(n^(5/2)) cost given for the straightforward quantum-search approach." },
    { title: "An implementation of the quantum verification of matrix products algorithm", url: "https://arxiv.org/pdf/2208.09914", publisher: "arXiv 2208.09914, E. Pinto", note: "Opened 29 December 2026. Full text: checked that the Grover-based verifier (not the walk) was implemented in Qiskit Aer for binary matrices, Table 1 (4 × 4: 11 qubits, depth 44; 64 × 64: 135 qubits, depth 3,843,672, 4,684,828 gates), the reported failure cases and the conclusion that no advantage is observable on current hardware." },
  ],
};
