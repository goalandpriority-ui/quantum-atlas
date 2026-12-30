import type { DeepProfile } from "../deepTypes";

export const tillichZemorHypergraphProductCodes2014Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What Theorem 1, Proposition 14 and Theorem 15 promise, and on what inputs",
      body: [
        "The paper has one construction and three guarantees about it, and each guarantee has its own conditions. It helps to keep them apart, because most loose statements about hypergraph product codes come from merging them. The construction takes any two binary check matrices, H₁ of size r₁ × n₁ and H₂ of size r₂ × n₂. Nothing is assumed about them: they may be sparse or dense, full rank or redundant, good codes or bad ones. The output is always a CSS code on n₁n₂ + r₁r₂ qubits.",
        "The guarantees then depend on four classical numbers per input rather than two. Besides the usual code C = ker H with dimension k and distance d, each matrix defines a transpose code Cᵀ = ker Hᵀ, made of the combinations of checks that add up to zero. Its dimension kᵀ = r − rank H counts redundant checks, and its distance dᵀ is the smallest number of checks whose sum vanishes. When H has full row rank, kᵀ = 0 and the paper treats dᵀ as infinite. The table lists each statement as the full text gives it, together with what this page recomputed.",
      ],
      table: {
        caption: "The paper’s main statements (full text of arXiv:0903.0566v2, read on 30 December 2026) and the checks run for this page in Python on 30 December 2026.",
        headers: ["Statement", "Where in the paper", "What it says", "Checked on this page"],
        rows: [
          ["Validity", "Proposition 4", "H_X H_Zᵀ = 0 for any H₁, H₂", "Every product built here passed the commutation test"],
          ["Degrees", "Proposition 5", "Check weight = row weight of one code + column weight of the other", "[[11, 2, 2]] checks of weight 4, 5, 4 and 3; (3,4) seeds give weight 7"],
          ["Dimension", "Proposition 14", "K = k₁k₂ + k₁ᵀk₂ᵀ", "Formula matched n − rank H_X − rank H_Z in 40 random pairs"],
          ["Distance, lower bound", "Theorem 15, Lemma 16", "D ≥ min(d₁, d₂, d₁ᵀ, d₂ᵀ)", "Held in all 40 random pairs, by exhaustive search"],
          ["Distance, upper bound", "Lemma 17", "Explicit logicals of weight d₁ or d₂ when the other code is non-trivial", "Weight-d logicals built directly for four (3,4)-regular seeds"],
          ["Square case", "Theorem 1", "[n, k, d] full rank with itself gives [[n² + (n − k)², k², d]]", "Reproduced for seven seed parameter sets"],
          ["Toric code", "Section 3", "Two length-m cycles give 2m² qubits, 2 logical qubits, distance m", "m = 2 gives [[8, 2, 2]], m = 3 gives [[18, 2, 3]]"],
        ],
      },
      after: [
        "Read this way, the headline result is a corollary: the positive-rate, √n-distance family exists because good classical LDPC families exist and Theorem 1 transfers their parameters. The paper does not construct new classical codes; it gives a machine that turns classical quality into quantum quality at the cost of squaring the length.",
      ],
    },
    {
      heading: "A hypergraph product small enough to draw: the [[11, 2, 2]] code",
      body: [
        "The usual worked examples, the toric code and the product of the Hamming code with itself, are covered on this site’s qLDPC Codes lesson. This page uses a smaller and lopsided pair, chosen so that every qubit and every check can be written out and so that the two error types end up with different distances.",
        "Step 1, the inputs. Code 1 is the single parity check on three bits, H₁ = (1 1 1): n₁ = 3, r₁ = 1, k₁ = 2, d₁ = 2. Code 2 is the open repetition code on three bits, with checks b₀ + b₁ and b₁ + b₂: n₂ = 3, r₂ = 2, k₂ = 1, d₂ = 3. Both matrices have full rank, so k₁ᵀ = k₂ᵀ = 0.",
        "Step 2, the qubits. There is one qubit for each (bit of code 1, bit of code 2) pair, a 3 × 3 grid numbered 3i + j with i the bit of code 1 and j the bit of code 2, so qubits 0 to 8. There is one more qubit for each (check of code 1, check of code 2) pair: 1 × 2 = 2 extra qubits, numbered 9 and 10. Total n = 9 + 2 = 11.",
        "Step 3, the X checks. They are indexed by (check of code 1, bit j of code 2), so there are 1 × 3 = 3 of them. X check j covers grid column j, qubits j, 3 + j and 6 + j, because code 1’s only check touches all three of its bits. It also covers the extra qubits for the code-2 checks that contain bit j: bit 0 lies only in the first check, bit 1 in both, bit 2 only in the second. So the X checks are {0, 3, 6, 9}, {1, 4, 7, 9, 10} and {2, 5, 8, 10}, of weights 4, 5 and 4. Each weight is 3, the row weight of H₁, plus 1 or 2, a column weight of H₂, exactly as Proposition 5 predicts.",
        "Step 4, the Z checks. They are indexed by (bit i of code 1, check a of code 2), so 3 × 2 = 6 of them. Z check (i, 0) covers qubits 3i and 3i + 1 along grid row i plus extra qubit 9, and Z check (i, 1) covers 3i + 1, 3i + 2 and extra qubit 10. All six have weight 3, which is 1, a column weight of H₁, plus 2, the row weight of H₂.",
        "Step 5, the commutation check. Take X check 1, {1, 4, 7, 9, 10}, and Z check (1, 0), {3, 4, 9}. They share qubits 4 and 9, two qubits, so the operators commute. Every pair behaves the same way, because any shared grid qubit is always matched by a shared extra qubit, which is the content of Proposition 4. The 3 + 6 = 9 checks are independent, so the code keeps 11 − 9 = 2 logical qubits, matching k₁k₂ + k₁ᵀk₂ᵀ = 2 × 1 + 0 = 2.",
        "Step 6, the logical operators and the distance. A Z operator on qubits 0 and 3 places the code-1 codeword 110 down grid column 0. It overlaps X check 0 in two qubits and the other X checks in none, so no X check detects it, yet it is not a product of Z checks: it is a logical Z of weight 2. An X operator on qubits 0, 1 and 2 places the code-2 codeword 111 along grid row 0. It overlaps Z checks (0, 0) and (0, 1) in two qubits each and is a logical X of weight 3. The two overlap on qubit 0 only, an odd overlap, so they anticommute as a logical pair should. An exhaustive search over every vector in the two kernels found nine weight-2 logical Z operators, the three weight-2 codewords of code 1 in each of the three columns, and no logical X below weight 3. So the distance is min(d₁, d₂) = min(2, 3) = 2, with Z-type errors limited by code 1 and X-type errors by code 2.",
      ],
      code: {
        caption: "Building the [[11, 2, 2]] hypergraph product. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "def rank2(M):",
          "    M = M.copy() % 2; r = 0",
          "    for c in range(M.shape[1]):",
          "        p = [i for i in range(r, M.shape[0]) if M[i, c]]",
          "        if not p: continue",
          "        M[[r, p[0]]] = M[[p[0], r]]",
          "        for i in range(M.shape[0]):",
          "            if i != r and M[i, c]: M[i] ^= M[r]",
          "        r += 1",
          "    return r",
          "def hgp(H1, H2):",
          "    (r1, n1), (r2, n2) = H1.shape, H2.shape",
          "    I = lambda m: np.eye(m, dtype=np.uint8)",
          "    HX = np.hstack([np.kron(H1, I(n2)), np.kron(I(r1), H2.T)])",
          "    HZ = np.hstack([np.kron(I(n1), H2), np.kron(H1.T, I(r2))])",
          "    return HX % 2, HZ % 2",
          "H1 = np.array([[1, 1, 1]], dtype=np.uint8)            # parity check [3,2,2]",
          "H2 = np.array([[1, 1, 0], [0, 1, 1]], dtype=np.uint8)  # repetition [3,1,3]",
          "HX, HZ = hgp(H1, H2)",
          "n = HX.shape[1]",
          "print('commute:', not ((HX.astype(int) @ HZ.T) % 2).any())",
          "print('n =', n, ' k =', n - rank2(HX) - rank2(HZ))",
          "print('X-check weights:', HX.sum(1), ' Z-check weights:', HZ.sum(1))",
        ],
      },
      after: [
        "Output of the listing: “commute: True”, then “n = 11  k = 2”, then “X-check weights: [4 5 4]  Z-check weights: [3 3 3 3 3 3]”. The distance search is a longer script kept with this page’s working files; it reports minimum logical weights of 3 for X-type and 2 for Z-type operators.",
        "The example is deliberately poor as a code: a rate of 2/11 ≈ 0.18 and distance 2 mean it can detect any single error but cannot correct a single Z error. Its value is that every claim of the paper can be seen in it, including the asymmetry that the formula min(d₁, d₂) hides.",
      ],
    },
    {
      heading: "Why the grid picture makes commutation and the logical count automatic",
      body: [
        "The algebra behind Step 5 is one line. Writing the matrices in block form, H_X H_Zᵀ = (H₁ ⊗ I)(I ⊗ H₂ᵀ) + (I ⊗ H₂ᵀ)(H₁ ⊗ I) = H₁ ⊗ H₂ᵀ + H₁ ⊗ H₂ᵀ, and any binary matrix added to itself is zero. The same calculation explains why random sparse matrices fail: for unrelated H_X and H_Z the product has no reason to cancel, while the tensor structure forces every term to appear twice.",
        "The logical count has an equally concrete reading. Logical operators of the first kind are a codeword of one classical code laid along a line of the grid, as in Step 6, and there are k₁k₂ independent ways to combine them. Logical operators of the second kind live on the extra (check, check) qubits and come from pairs of redundant check combinations, one from each transpose code, giving k₁ᵀk₂ᵀ more. This is why the toric code, built from cycle codes whose m checks have one redundancy each, has 1 × 1 + 1 × 1 = 2 logical qubits, while the planar surface code built from open repetition codes, which have no redundant checks, has only 1.",
        "The distance bounds have the same shape. Lemma 16 shows that no logical operator is lighter than the lightest of the four classical codes; the intuition, as this page reads the proof, is that a logical operator has to carry a non-zero classical codeword along some line of the grid or of the extra block. Lemma 17 gives the matching upper bound, and the row and column codewords of Step 6 are examples of the operators that reach it. This also explains the asymmetry seen above: X-type logicals are built from one pair of classical codes and Z-type logicals from the other pair, so the two distances can differ.",
      ],
    },
    {
      heading: "Putting the bounds to a brute-force test",
      body: [
        "To check the formulas on cases the paper does not print, this page generated random pairs of small binary matrices with up to 3 rows and 3 or 4 columns, using a fixed random seed, kept those whose product encodes at least one logical qubit and is small enough for exhaustive search, and stopped at 40 pairs. For each pair the script computed k from the ranks of H_X and H_Z, compared it with Proposition 14, and found the true distance by listing every vector in the relevant kernels.",
        "All 40 pairs agreed with Proposition 14, all 40 respected the lower bound of Lemma 16, and all 40 stayed within the upper bound of Lemma 17. In 27 of the 40 the distance equalled min(d₁, d₂, d₁ᵀ, d₂ᵀ) exactly. In the other 13 it was larger. That is consistent with the paper, whose Theorem 15 states equality only under conditions: a small distance in one classical code contributes a light logical operator only when the partner code supplies a non-trivial codeword to pair it with.",
      ],
      table: {
        caption: "Small hypergraph products computed for this page on 30 December 2026 by exhaustive search in Python. The cycle codes are the m × m circulants with rows 1100… shifted.",
        headers: ["Inputs", "Qubits", "Logical qubits", "Distance", "Note"],
        rows: [
          ["Two length-2 cycle codes", "8", "2", "2", "Toric code, m = 2"],
          ["Two length-3 cycle codes", "18", "2", "3", "Toric code, m = 3; 2m² = 18"],
          ["[3, 2, 2] parity check × [3, 1, 3] repetition", "11", "2", "2", "This page’s worked example"],
          ["40 random small pairs", "up to 25", "1 or more", "27 at the four-way minimum, 13 above it", "No exception to Proposition 14 or Lemmas 16 and 17"],
        ],
      },
    },
    {
      heading: "Where the square root comes from, with real seed codes",
      body: [
        "Theorem 1 makes the √N scaling easy to quantify. Suppose the classical seed has length n, rate R = k/n and relative distance δ = d/n. Then N = n² + (n − k)² = n²(1 + (1 − R)²), so √N = n√(1 + (1 − R)²), and the quantum distance D = d = δn equals δ√N divided by √(1 + (1 − R)²). At classical rate 1/4, the rate of a full-rank (3,4)-regular code, the divisor is √(1 + 0.5625) = 1.25, so D = 0.8δ√N. The constant in front of √N is fixed by the quality of the classical code.",
        "The table checks this against seed codes that later papers actually used, and against seeds drawn for this page. For Roffe and co-authors’ [16, 4, 6] seed, δ = 0.375 and 0.8 × 0.375 = 0.30, which is exactly 6/√400. For this page’s own seeds, random (3,4)-regular matrices were drawn 300 times per length with a fixed random seed, and the draw with the largest distance was kept. No girth condition was imposed, unlike the selections in the two papers.",
      ],
      table: {
        caption: "Seed codes and their hypergraph products with themselves. N, K and D follow from Theorem 1; D/√N was computed for this page on 30 December 2026. Seed parameters for Roffe and product parameters for Roffe and Xu are the authors’ reported values, and Xu seed lengths were inferred from N = n² + (3n/4)²; the last four rows are this page’s own random draws, with distances found by exhaustive search over each seed’s codewords.",
        headers: ["Source", "Classical seed [n, k, d]", "Quantum code", "D/√N"],
        rows: [
          ["Roffe and co-authors, 2020", "[16, 4, 6]", "[[400, 16, 6]]", "0.300"],
          ["Roffe and co-authors, 2020", "[20, 5, 8]", "[[625, 25, 8]]", "0.320"],
          ["Roffe and co-authors, 2020", "[24, 6, 10]", "[[900, 36, 10]]", "0.333"],
          ["Xu and co-authors, 2023", "length 12 (from Theorem 1)", "[[225, 9, 4]]", "0.267"],
          ["Xu and co-authors, 2023", "length 20 (from Theorem 1)", "[[625, 25, 6]]", "0.240"],
          ["Xu and co-authors, 2023", "length 40 (from Theorem 1)", "[[2500, 100, 12]]", "0.240"],
          ["This page, best of 300 draws", "[8, 2, 4]", "[[100, 4, 4]]", "0.400"],
          ["This page, best of 300 draws", "[12, 3, 6]", "[[225, 9, 6]]", "0.400"],
          ["This page, best of 300 draws", "[16, 4, 6]", "[[400, 16, 6]]", "0.300"],
          ["This page, best of 300 draws", "[20, 5, 6]", "[[625, 25, 6]]", "0.240"],
        ],
      },
      after: [
        "Two things stand out. First, every quantum code in the table has rate exactly 0.04, the 1/25 of the full-rank (3,4)-regular case, whatever its size. Second, the distance at a given length depends on the seed: at length 20, Roffe and co-authors report a seed of distance 8 while this page’s best draw reached 6. For each of this page’s four seeds the script also built a weight-d logical operator explicitly, a minimum-weight codeword along one grid row or column, and confirmed that it commutes with the opposite checks without being a product of them. It also confirmed that the 2n(n − k) checks are linearly independent, so their number equals N − K.",
      ],
    },
    {
      heading: "Qubit bills next to the surface code",
      body: [
        "One block stores many logical qubits at a given distance, whereas the surface code needs a patch for each. A rotated surface-code patch of distance d uses d² data qubits and d² − 1 measurement qubits. A hypergraph-product block [[N, K, D]] built from full-rank seeds uses N data qubits and, with one measurement qubit per check, N − K more.",
        "The table compares K surface-code patches at distance D with one hypergraph-product block of the same K and D. These are counts of qubits only, computed for this page; they say nothing about logical error rates, check-measurement circuits or connectivity.",
      ],
      table: {
        caption: "Qubit counts computed for this page on 30 December 2026: K rotated surface-code patches of distance D (K(2D² − 1) qubits) against one hypergraph-product block (2N − K qubits). The block parameters are those reported by Roffe and co-authors (2020) and Xu and co-authors (2023).",
        headers: ["Block [[N, K, D]]", "Surface code data qubits", "Surface code total", "Block data qubits", "Block total", "Ratio of totals"],
        rows: [
          ["[[400, 16, 6]]", "576", "1,136", "400", "784", "1.45"],
          ["[[625, 25, 8]]", "1,600", "3,175", "625", "1,225", "2.59"],
          ["[[900, 36, 10]]", "3,600", "7,164", "900", "1,764", "4.06"],
          ["[[2500, 100, 12]]", "14,400", "28,700", "2,500", "4,900", "5.86"],
        ],
      },
      after: [
        "The ratio grows with size because the surface code’s cost per logical qubit grows like D², while a block of rate 0.04 pays 2N − K qubits for K logical qubits, which is 49 per logical qubit whatever D is. Equal distance does not mean equal protection, though. In Roffe and co-authors’ code-capacity simulations the BP+OSD-CS threshold for random hypergraph-product codes was 7.1 ± 0.1%, against 9.9 ± 0.2% for toric codes, about 0.72 of the toric value. Hardware studies therefore compare at a target logical error rate, not at equal distance.",
        "Xu and co-authors did exactly that for a neutral-atom architecture at a physical error rate of 10⁻³. In their Table I, counting data and ancilla qubits, hypergraph-product codes need 1,235 physical qubits for 25 logical qubits at a target logical failure rate of 10⁻³, no saving over the surface code (1×), and 19,600 physical qubits for 400 logical qubits at 6 × 10⁻⁶, a 6.9× saving. These are the authors’ simulated estimates for a proposed architecture, not measurements.",
      ],
    },
    {
      heading: "Seventeen years of follow-ups, in one table",
      body: [
        "The paper’s open ends, decoding, rate constants, the √n ceiling and hardware, each became a line of research. The table lists the follow-ups this page opened, with each source’s own claim stated as the source states it.",
      ],
      table: {
        caption: "Selected work building on the hypergraph product. Every row is from the source’s arXiv page or full text, opened on 30 December 2026.",
        headers: ["Year", "Authors", "What they showed or reported", "Relation to Tillich–Zémor"],
        rows: [
          ["2009", "Tillich, Zémor", "Fixed-rate quantum LDPC codes with distance proportional to √n", "The paper (ISIT 2009, journal version 2014)"],
          ["2012", "Kovalev, Pryadko", "Rotated toric layouts with n = t² + (t + 1)², d = 2t + 1; product codes with nearly four times the rate", "Better constants at the same √n scaling"],
          ["2012", "Kovalev, Pryadko", "LDPC families with distance growing as a power of n correct all errors below some error rate", "Applied to hypergraph-product codes"],
          ["2015", "Leverrier, Tillich, Zémor", "Linear-time decoder correcting adversarial errors of weight of order √n", "Efficient decoder with a proven guarantee"],
          ["2018", "Fawzi, Grospellier, Leverrier", "Constant-overhead fault tolerance with a single-shot, noise-robust decoder", "Uses quantum expander codes, a hypergraph-product family"],
          ["2020", "Roffe, White, Burton, Campbell", "BP+OSD decodes random products such as [[400, 16, 6]]; threshold 7.1 ± 0.1%", "General-purpose numerical decoder"],
          ["2020", "Hastings, Haah, O’Donnell", "Fiber bundle codes with distance about N^{3/5}", "First to pass the N^{1/2} polylog N barrier"],
          ["2021", "Panteleev, Kalachev", "Lifted product codes with constant rate and linear distance", "Settles the qLDPC conjecture"],
          ["2023", "Xu and co-authors", "Atom-array architecture; circuit-level threshold 0.63 ± 0.01% without idling errors", "Hypergraph products as a hardware target"],
          ["2026", "IonQ team (Tham and co-authors)", "Trapped-ion memory experiments including the [[18, 2, 3]] toric code", "Smallest-scale hardware run of a cycle-code product"],
        ],
      },
      after: [
        "The Kovalev–Pryadko formula has a neat check: t² + (t + 1)² equals (d² + 1)/2 for d = 2t + 1, so their minimal toric codes need about half the qubits of a d × d layout. For t = 1 to 5 this gives 5, 13, 25, 41 and 61 qubits at distances 3, 5, 7, 9 and 11, computed for this page. The t = 1 member has the same parameters, [[5, 1, 3]], as the five-qubit code.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what it says",
      body: [
        "Several shortcuts about the construction circulate; each can be checked against the full text.",
      ],
      bullets: [
        "“The hypergraph product needs two good codes.” It needs nothing for validity. Any two matrices give a valid CSS code; good inputs are needed only for good parameters.",
        "“k = k₁k₂.” Only for full-rank inputs. Redundant checks add k₁ᵀk₂ᵀ more logical qubits, which is how the toric code gets its second one.",
        "“d = min(d₁, d₂).” That is the full-rank case of Section 6. In general the paper gives a lower bound over four distances, and equality needs the conditions of Theorem 15.",
        "“The paper gives quantum LDPC codes with a threshold.” It sets decoding aside and only cites Kovalev and Pryadko for the link between growing distance and a non-zero threshold.",
        "“Hypergraph product codes are asymptotically good.” They are not: the distance is of order √N. Good quantum LDPC codes came in 2021 from lifted products.",
        "“The quantum rate equals the classical rate.” It is lower: R² divided by 1 + (1 − R)², which is 1/25 for a full-rank code of rate 1/4.",
      ],
      after: [
        "A further subtlety is the title. The arXiv preprint says “minimum distance proportional to n^{1/2}”. Here n is the quantum block length, while the classical seeds have length about √n, which is easy to mix up when reading Theorem 1, whose n is the classical length.",
      ],
    },
    {
      heading: "Questions the construction still leaves open",
      body: [
        "Some questions the paper raised are now settled, as the table above shows. Others remain open for the hypergraph product itself, and they decide whether it is used in hardware.",
        "The first is constants at small sizes. The distances in this page’s seed table vary with the random draw, and which seeds give the best logical error rate under circuit noise at a few hundred qubits is an empirical question that Xu and co-authors, among others, answer by search rather than by formula. The second is logical operations: the paper says nothing about how to apply gates to the k² logical qubits of one block without decoding, and the sources opened for this page do not settle a standard method.",
        "The third is layout. A product of expander-like codes has checks that reach across the qubit grid, so it suits hardware that can move qubits or couple distant ones, such as the neutral-atom arrays in Xu and co-authors’ proposal and the trapped-ion chain in IonQ’s 2026 experiment, more than fixed nearest-neighbour chips.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum LDPC codes with positive rate and minimum distance proportional to n^{1/2} (arXiv:0903.0566)",
      url: "https://arxiv.org/abs/0903.0566",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the title, the two authors Jean-Pierre Tillich and Gilles Zémor, submission on 3 March 2009 and v2 on 11 January 2013, the DOI 10.1109/TIT.2013.2292061, and the abstract’s statements that the earlier best lower bound at fixed rate was logarithmic and that the new distance grows as the square root of the block length.",
    },
    {
      title: "Quantum LDPC codes with positive rate and minimum distance proportional to n^{1/2} (full text, v2)",
      url: "https://arxiv.org/pdf/0903.0566",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read: affiliations (INRIA Projet Secret; Institut de Mathématiques de Bordeaux, Université Bordeaux 1); the section structure; Theorem 1 with N = n² + (n − k)², dimension k² and distance d; Propositions 4, 5 and 14; Theorem 15 with Lemmas 16 and 17; the toric code as two cycles with 2m² qubits; the Section 6 parameters; the remark that random constructions do not help; decoding left for later work; references to Kovalev–Pryadko and to the ISIT 2009 preliminary version.",
    },
    {
      title: "Improved quantum hypergraph-product LDPC codes (arXiv:1202.0928)",
      url: "https://arxiv.org/abs/1202.0928",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Alexey A. Kovalev and Leonid P. Pryadko, submission on 5 February 2012, the ISIT 2012 DOI, and the abstract’s rotated toric family with n = t² + (t + 1)² and d = 2t + 1 and its claim to nearly quadruple the rate of existing hypergraph-product codes.",
    },
    {
      title: "Fault-tolerance of “bad” quantum low-density parity check codes (arXiv:1208.2317)",
      url: "https://arxiv.org/abs/1208.2317",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Kovalev and Pryadko, submission on 11 August 2012, DOI 10.1103/PhysRevA.87.020304, and the abstract’s result that LDPC families with distance growing as a power of the block length correct all errors below some error rate, applied to Tillich–Zémor hypergraph-product codes.",
    },
    {
      title: "Quantum expander codes (arXiv:1504.00822)",
      url: "https://arxiv.org/abs/1504.00822",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Leverrier, Tillich and Zémor, submission on 3 April 2015, the FOCS 2015 DOI, and the abstract’s claims of a decoder for constant-rate hypergraph-product codes that corrects adversarial errors of weight Ω(√n) in time linear in the number of qubits, relying on expansion of the classical factor graph.",
    },
    {
      title: "Constant overhead quantum fault-tolerance with quantum expander codes (arXiv:1808.03821)",
      url: "https://arxiv.org/abs/1808.03821",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Fawzi, Grospellier and Leverrier, submission on 11 August 2018, the FOCS 2018 DOI, and the abstract’s claims: constant overhead using quantum expander codes in Gottesman’s framework, a decoder robust to noisy syndrome measurements, logarithmic-depth parallel decoding and single-shot operation.",
    },
    {
      title: "Decoding across the quantum LDPC code landscape (arXiv:2005.07016, full text)",
      url: "https://arxiv.org/pdf/2005.07016",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read: authors Roffe, White, Burton and Campbell; random (3,4)-LDPC seeds [16, 4, 6], [20, 5, 8] and [24, 6, 10] giving [[400, 16, 6]], [[625, 25, 8]] and [[900, 36, 10]] at rate 0.04, described as (8,7)-QLDPC; BP+OSD-CS with depth 60; code-capacity thresholds 7.1 ± 0.1% for random codes and 9.9 ± 0.2% for toric codes; noiseless syndromes throughout.",
    },
    {
      title: "Fiber bundle codes: breaking the N^{1/2} polylog(N) barrier for quantum LDPC codes (arXiv:2009.03921)",
      url: "https://arxiv.org/abs/2009.03921",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Hastings, Haah and O’Donnell, submission on 8 September 2020, publication in the STOC 2021 proceedings, and the abstract’s claim of distance Ω(N^{3/5}/polylog N) as the first construction above N^{1/2} polylog N.",
    },
    {
      title: "Quantum low-density parity-check codes (arXiv:2103.06309, full text)",
      url: "https://arxiv.org/pdf/2103.06309",
      publisher: "arXiv (PRX Quantum Perspective)",
      note: "Opened 30 December 2026. Full text read: Breuckmann and Eberhardt’s statement of hypergraph-product parameters [[n₁n₂ + r₁r₂, k₁k₂, min(d₁, d₂)]], the description of Tillich–Zémor codes as the first with constant rate and distance Θ(√n), Table I rows for fiber bundle, lifted product and balanced product codes, and reference [63] giving IEEE Transactions on Information Theory volume 60, page 1193.",
    },
    {
      title: "Asymptotically good quantum and locally testable classical LDPC codes (arXiv:2111.03654)",
      url: "https://arxiv.org/abs/2111.03654",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Panteleev and Kalachev, submission on 5 November 2021, and the abstract’s claim that lifted product codes over non-abelian groups give asymptotically good quantum LDPC codes, proving the qLDPC conjecture.",
    },
    {
      title: "Constant-overhead fault-tolerant quantum computation with reconfigurable atom arrays (arXiv:2308.08648, full text)",
      url: "https://arxiv.org/pdf/2308.08648",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read: Xu and nine co-authors; random (3,4)-regular seeds with girth at least 6; rate at least 1/25; supplementary codes [[225, 9, 4]], [[625, 25, 6]], [[1225, 49, 8]] and [[2500, 100, 12]]; circuit-level threshold 0.63 ± 0.01% without idling errors; Table I counts of 1,235 qubits for 25 logical qubits (1×) and 19,600 for 400 logical qubits (6.9×) at physical error rate 10⁻³, including ancillas.",
    },
    {
      title: "Breakeven demonstration of quantum low-density parity-check codes (arXiv:2606.06455)",
      url: "https://arxiv.org/html/2606.06455",
      publisher: "arXiv (IonQ)",
      note: "Opened 30 December 2026. Checked the IonQ author list led by Edwin Tham, v2 dated 14 September 2026, the 40-ion barium chain, the codes run (bivariate bicycle, generalised bicycle, the [[18, 2, 3]] and [[16, 2, 4]] toric codes and a concatenated code), per-cycle logical error rates for [[18, 2, 3]], and the introduction’s mention of hypergraph product codes as promising.",
    },
  ],
};
