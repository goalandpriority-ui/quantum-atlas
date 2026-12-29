import type { DeepProfile } from "../deepTypes";

export const bealsLowerBoundsByPolynomials1998Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The theorems that carry the paper, and how they connect",
      body: [
        "The paper is short on machinery and long on consequences. One lemma turns algorithms into polynomials; two theorems turn polynomial degree into query lower bounds; one theorem turns block sensitivity into a lower bound; and a chain of classical inequalities turns all of that into the polynomial relation between quantum and classical decision trees. The table lists the pieces in the order the argument uses them, with the paper’s numbering from the arXiv full text.",
        "Two things are easy to miss on a first read. First, the lower bounds are stated for every Boolean function at once, so a reader who knows the degree of a function gets its quantum lower bound for free. Second, the paper uses three error models, and a statement that is true for one can be false for another. The exact cost of OR is N, the zero-error cost is N, but the bounded-error cost is only Θ(√N). Most misreadings of the paper come from mixing these.",
      ],
      table: {
        caption: "Main results of Beals, Buhrman, Cleve, Mosca and de Wolf, as numbered in the arXiv full text (opened 29 December 2026).",
        headers: ["Result", "Statement in plain words", "Used for"],
        rows: [
          ["Lemma 4.1", "After T queries every amplitude is a multilinear polynomial in the input bits of degree at most T", "Everything below"],
          ["Lemma 4.2", "The probability of any set of outcomes is a real multilinear polynomial of degree at most 2T", "Theorems 4.3 and 4.8"],
          ["Theorem 4.3", "Q_E(f) ≥ deg(f)/2", "Exact lower bounds, PARITY"],
          ["Theorem 4.8", "Q₂(f) ≥ deg̃(f)/2", "Bounded-error lower bounds, OR, symmetric functions"],
          ["Theorem 4.10", "Q₂(f) = Θ(√(N(N − Γ(f)))) for non-constant symmetric f", "OR, AND, MAJORITY, threshold functions"],
          ["Theorem 4.13", "Q_E(f) ≥ √(bs(f)/8) and Q₂(f) ≥ √(bs(f)/16)", "Theorem 5.4"],
          ["Theorem 5.4", "D(f) ≤ 4096·Q₂(f)⁶ for every total f", "No exponential query speed-up for total functions"],
          ["Proposition 6.1", "Q₀(OR) = N", "Exact and zero-error search need every query"],
          ["Proposition 6.4", "Q_E = Q₀ = Q₂ = N/2 for PARITY", "Factor-2 limit for parity"],
        ],
      },
    },
    {
      heading: "Why one query adds at most one degree, and why squaring doubles it",
      body: [
        "It helps to see the proof of Lemma 4.1 on concrete numbers rather than symbols. Take one basis pair inside the algorithm’s state, |i, 0, z⟩ and |i, 1, z⟩, with amplitudes α and β just before a query, and suppose for illustration that α = 0.6 and β = 0.8 do not depend on the input. The oracle swaps the two when xᵢ = 1 and leaves them alone when xᵢ = 0. Written as one formula valid for both cases, the new amplitudes are (1 − xᵢ)α + xᵢβ = 0.6 + 0.2xᵢ and xᵢα + (1 − xᵢ)β = 0.8 − 0.2xᵢ. Both are degree-1 polynomials in xᵢ, and plugging in xᵢ = 0 or 1 gives back the unswapped or swapped values.",
        "If α and β had already been degree-1 polynomials in other bits, say α = 0.6 − 0.3x₂, the products xᵢα would be degree 2. That is the whole induction: each query multiplies by a degree-1 factor, and the unitary that follows only adds up scaled copies of existing amplitudes, which never raises a degree. The paper remarks that the proof uses only linearity, not unitarity.",
        "Measurement is where the doubling happens. The probability of seeing a basis state is |p(X)|², the product of a degree-T polynomial and its complex conjugate, which has degree up to 2T. The doubling is real, not an artefact of the proof: the worked example below has a one-query algorithm whose acceptance probability has degree exactly 2.",
        "The zero-error argument for OR shows how the paper sometimes avoids the doubling. A zero-error algorithm for OR may never say “OR = 1” on the all-zero input. The paper extracts from such an algorithm a real polynomial of degree at most T, not 2T, that represents OR, and since OR has degree N this forces T ≥ N. With the generic bound alone one would only get N/2. The extra factor of 2 for exact search comes entirely from this sharper extraction.",
      ],
    },
    {
      heading: "Worked example: a one-query algorithm for OR on four bits, as a polynomial",
      body: [
        "This example was built for this page; it is not in the paper. Take N = 4 and ask for the OR of x₀, x₁, x₂, x₃ using a single phase query, which multiplies the amplitude of index i by (−1)^xᵢ. Add a fifth basis state that is not queried, the standard way of letting an algorithm make a “partial” query. The algorithm prepares a state with amplitude cos(φ)/2 on each of the four indices and sin(φ) on the fifth, makes the query, and then rejects if the state is found along a fixed unit vector with components cos(θ)/2 on each index and sin(θ) on the fifth.",
        "Because both vectors treat the four indices alike, the rejection amplitude depends only on the Hamming weight w = |X|. Each index with xᵢ = 1 flips one of four equal terms, so the indexed part contributes cos θ cos φ × (4 − 2w)/4 and the fifth state adds sin θ sin φ. Call these A(1 − w/2) + B. Choosing A = 4s/3 and B = s/3 with s = √(9/34) makes the rejection amplitude (5 − 2w)/√34, so the acceptance probability is P(w) = 1 − (5 − 2w)²/34. Angles that realise these A and B exist: θ = π/4 ≈ 0.785 and φ ≈ 0.245 radians, found by solving cos(θ − φ) = A + B and cos(θ + φ) = A − B.",
        "Trace the five possible weights. At w = 0 the acceptance probability is 1 − 25/34 = 9/34 ≈ 0.265, so the algorithm wrongly says “some bit is 1” with probability 0.265. At w = 1 it is 1 − 9/34 = 25/34 ≈ 0.735. At w = 2 and w = 3 it is 1 − 1/34 = 33/34 ≈ 0.971. At w = 4 it is again 25/34. The worst-case error is 9/34 ≈ 0.265, below the 1/3 allowed for bounded error. So one quantum query suffices to compute OR on four bits with error 1/3, where a classical algorithm with one query reads one bit and must guess on the rest.",
        "Now expand the polynomial. P(w) = (9 + 20w − 4w²)/34. On bits, w² = w + 2(sum of xᵢxⱼ over pairs i < j), so P = 9/34 + (16/34)·(x₀ + x₁ + x₂ + x₃) − (8/34)·(sum of the six pairwise products). The coefficients are 9/34, 8/17 for each single bit and −4/17 for each pair, with no terms of degree 3 or 4. This is Lemma 4.2 in action: one query, degree exactly 2. The code below simulates the five-dimensional state directly and recovers the same coefficients by Möbius inversion, which reads off a multilinear polynomial from its 16 values.",
        "What does the polynomial method say about this algorithm? Symmetrisation, the Minsky–Papert step the paper uses for parity, averages any acceptance polynomial over all orderings of the inputs, which cannot increase the worst error and leaves a polynomial in w of the same or lower degree. So the best error any one-query algorithm can reach on OR₄ is at least the best error of a degree-2 polynomial q(w) with values in [0, 1]. A linear program computed for this page gives that value as exactly 1/4, achieved by q(w) = 1/4 + w(5 − w)/8, which takes the values 1/4, 3/4, 1, 1, 3/4. No one-query algorithm, of any design, can have error below 1/4 on OR₄. The simple algorithm above reaches 9/34 ≈ 0.265; whether some cleverer one-query algorithm closes the remaining gap of about 0.015 was not settled here.",
      ],
      code: {
        caption: "One-query OR on four bits: simulate the algorithm and read off its acceptance polynomial. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import itertools, numpy as np",
          "s = np.sqrt(9/34); A, B = 4*s/3, s/3",
          "d, m = np.arccos(A + B), np.arccos(A - B)",
          "t, p = (d + m)/2, (m - d)/2",
          "psi = np.array([np.cos(p)/2]*4 + [np.sin(p)])  # 4 indices + unqueried state",
          "u = np.array([np.cos(t)/2]*4 + [np.sin(t)])    # reject along u",
          "acc = {}",
          "for x in itertools.product([0, 1], repeat=4):",
          "    ph = np.array([(-1)**b for b in x] + [1])",
          "    acc[x] = 1 - abs(u @ (ph*psi))**2",
          "worst = max(acc[x] if sum(x) == 0 else 1 - acc[x] for x in acc)",
          "print(\"worst-case error =\", round(worst, 4))",
          "for S in [(), (0,), (0, 1), (0, 1, 2), (0, 1, 2, 3)]:",
          "    c = sum((-1)**(len(S)-len(T)) * acc[tuple(int(i in T) for i in range(4))]",
          "            for r in range(len(S)+1) for T in itertools.combinations(S, r))",
          "    print(\"coefficient of x\", S, \"=\", round(c, 4))",
          "# Output:",
          "# worst-case error = 0.2647",
          "# coefficient of x () = 0.2647",
          "# coefficient of x (0,) = 0.4706",
          "# coefficient of x (0, 1) = -0.2353",
          "# coefficient of x (0, 1, 2) = 0.0",
          "# coefficient of x (0, 1, 2, 3) = -0.0",
        ],
      },
      table: {
        caption: "The one-query OR₄ algorithm above against the best degree-2 polynomial, by Hamming weight w (computed for this page; exact fractions checked with Python’s fractions module).",
        headers: ["Weight w", "OR value", "Algorithm P(accept) = 1 − (5 − 2w)²/34", "Error of algorithm", "Best degree-2 bound q(w) = 1/4 + w(5 − w)/8"],
        rows: [
          ["0", "0", "9/34 ≈ 0.265", "0.265", "1/4"],
          ["1", "1", "25/34 ≈ 0.735", "0.265", "3/4"],
          ["2", "1", "33/34 ≈ 0.971", "0.029", "1"],
          ["3", "1", "33/34 ≈ 0.971", "0.029", "1"],
          ["4", "1", "25/34 ≈ 0.735", "0.265", "3/4"],
        ],
      },
      after: [
        "The same linear program gives the best error for every degree on OR₄: 1/2 at degree 0, 3/7 ≈ 0.429 at degree 1, 1/4 at degree 2, 1/9 ≈ 0.111 at degree 3 and 0 at degree 4. Degree 4 represents OR exactly, so Theorem 4.3 on its own would only say an exact algorithm needs 4/2 = 2 queries. The paper’s answer for exact and zero-error OR on four bits is all 4, from the sharper degree-T argument described in the previous section. Two queries are the generic bound; four are the truth.",
      ],
    },
    {
      heading: "Approximate degree of OR, computed, against Grover’s query count",
      body: [
        "The paper uses Paturi’s theorem to say that the approximate degree of OR on N bits is Θ(√N). A Θ statement hides the constant, so for this page the approximate degree was computed exactly for several N with a linear program over symmetric polynomials, with error bound 1/3 and values kept between 0 and 1. Halving and rounding up gives the lower bound on queries that Theorem 4.8 guarantees. The last column is the number of Grover iterations, each one query, that maximises the chance of finding a single marked item; it is an upper-bound reference point, not the cost of OR with an unknown number of marked items, which needs a little more.",
      ],
      table: {
        caption: "Approximate degree of OR_N at error 1/3, the resulting quantum lower bound, and Grover iterations for one marked item (all computed for this page with SciPy’s HiGHS solver and NumPy).",
        headers: ["N", "√N", "Approximate degree of OR", "Lower bound on Q₂ (degree/2, rounded up)", "Grover iterations, one marked item", "Success probability of that run"],
        rows: [
          ["4", "2", "2", "1", "1", "1.0000"],
          ["16", "4", "4", "2", "3", "0.9613"],
          ["64", "8", "8", "4", "6", "0.9966"],
          ["100", "10", "9", "5", "7", "0.9953"],
          ["256", "16", "15", "8", "12", "0.9999"],
          ["400", "20", "18", "9", "15", "0.9996"],
        ],
      },
      after: [
        "Two things show up. The approximate degree tracks √N closely, slightly below it once N is large, which is the Θ(√N) of the paper with a constant near 1 at this error level. And the polynomial lower bound sits within a factor of about 1.7 of the Grover count across the table: at N = 400, at least 9 queries are needed and 15 iterations suffice for one marked item. The polynomial method proves the square-root shape; it does not by itself pin the constant π/4 that appears in Grover’s analysis.",
      ],
    },
    {
      heading: "Symmetric functions and the curious role of N + 1 being prime",
      body: [
        "For a symmetric function, the exact degree is the largest k for which the alternating sum c_k = Σⱼ (−1)^(k−j) C(k, j) f_j is non-zero, where f_j is the value of f at Hamming weight j. The paper quotes a theorem of von zur Gathen and Roche: every non-constant symmetric function on N bits has degree N − O(N^0.548), and degree exactly N when N + 1 is prime. With Theorem 4.3 this gives Corollary 4.7, Q_E(f) ≥ N/2 for every non-constant symmetric f when N + 1 is prime.",
        "The prime condition looks odd, so for this page every non-constant symmetric function on N bits, all 2^(N+1) − 2 of them, was checked for N from 2 to 16, and the smallest degree found was recorded. The table shows the result and one function that attains it, written as the weights at which it equals 1.",
      ],
      table: {
        caption: "Lowest exact degree of any non-constant symmetric Boolean function on N bits, by brute force over all such functions (computed for this page).",
        headers: ["N", "N + 1 prime?", "Lowest degree", "Exact quantum lower bound deg/2", "A function with that degree (f = 1 at these weights)"],
        rows: [
          ["3", "No", "2", "1", "1, 2 (not all equal)"],
          ["4", "Yes", "4", "2", "Every non-constant one has degree 4"],
          ["5", "No", "4", "2", "2, 3"],
          ["7", "No", "6", "3", "3, 4"],
          ["8", "No", "7", "4 (rounded up)", "2, 3, 6"],
          ["10", "Yes", "10", "5", "Every non-constant one has degree 10"],
          ["12", "Yes", "12", "6", "Every non-constant one has degree 12"],
          ["14", "No", "12", "6", "4, 5, 8, 9"],
          ["15", "No", "12", "6", "5, 6, 9, 10"],
          ["16", "Yes", "16", "8", "Every non-constant one has degree 16"],
        ],
      },
      after: [
        "The computation agrees with the theorem the paper quotes: whenever N + 1 is prime, no symmetric function escapes full degree. When N + 1 is composite the degree can drop, by two at N = 14 and three at N = 15, but only slightly, which is why the paper can still conclude that exact and zero-error costs of symmetric functions are Θ(N). Theorem 4.5 makes the zero-error part explicit with Q₀(f) ≥ (N + 1)/4.",
      ],
    },
    {
      heading: "From quantum queries to a classical decision tree: where 4096 comes from",
      body: [
        "Theorem 5.4 is assembled from three inequalities. Theorem 4.13 says Q₂(f) ≥ √(bs(f)/16), which rearranges to bs(f) ≤ 16·Q₂(f)². Lemma 5.2, credited to Nisan, says the certificate complexity C(f) is at most bs(f)², and Lemma 5.3 says a deterministic decision tree can run at most bs(f) rounds, each querying a 1-certificate of size at most C(f), so D(f) ≤ C(f)·bs(f) ≤ bs(f)³. Substituting: D(f) ≤ (16·Q₂(f)²)³ = 4096·Q₂(f)⁶.",
        "The classical algorithm behind the bound is easy to describe. Repeatedly pick an input consistent with what has been read so far on which f = 1, and query the bits of a smallest certificate for it. Either the answers agree with the certificate, and f = 1 is proved, or at least one bit disagrees, which the paper shows can happen in at most bs(f) rounds before f is determined. Nothing quantum appears in the algorithm; the quantum algorithm only enters through the bound on block sensitivity.",
        "Numbers show how far from tight the constant is on simple functions. For OR on N = 10⁶ bits, block sensitivity is N, so Theorem 4.13 says any bounded-error quantum algorithm needs at least √(10⁶/16) = 250 queries. Grover’s algorithm for one marked item uses 785 iterations at this size. Feeding 785 into the theorem gives a classical bound of 4096 × 785⁶ ≈ 9.6 × 10²⁰ queries, against a true classical cost of 10⁶ (computed for this page). The bound is meant for the worst function, not for OR.",
        "The exponent is what later work improved. At a quantum cost of Q = 100 queries, Q⁶ is 10¹² and Q⁴ is 10⁸, so the 2020 relation D = O(Q⁴) of Aaronson, Ben-David, Kothari, Rao and Tal shrinks the room for a hidden total-function speed-up by a factor of ten thousand at that size, ignoring the constants, which their abstract does not give.",
      ],
    },
    {
      heading: "What later work confirmed, sharpened or overturned",
      body: [
        "The table collects the main follow-ups checked for this page. Each entry is described from the abstract or full text opened on 29 December 2026; the dates are arXiv submission dates.",
      ],
      table: {
        caption: "Selected follow-ups to the polynomial method (sources listed in the references).",
        headers: ["Year", "Authors", "Result", "Relation to the 1998 paper"],
        rows: [
          ["2001", "Yaoyun Shi", "Collision in an r-to-one function needs Ω((n/r)^(1/3)) quantum queries, tight up to a constant; element distinctness needs Ω(n^(2/3))", "Polynomial method with symmetrisation and Paturi’s theorem; improves Aaronson’s Ω((n/r)^(1/5))"],
          ["2002", "Buhrman and de Wolf", "Survey of decision-tree measures; lists deg ≤ 2·Q_E and deg̃ ≤ 2·Q₂, both tight for PARITY", "Places the 1998 bounds among classical relations and lists open problems"],
          ["2003", "Andris Ambainis", "A function of degree M with quantum query complexity Ω(M^1.321…)", "First superlinear gap: degree is not always a tight lower bound"],
          ["2017", "Arunachalam, Briët and Palazuelos", "T-query algorithms correspond to degree-2T polynomials in the unit ball of the completely bounded norm", "A converse: a refined degree equals quantum query complexity"],
          ["2019", "Hao Huang", "Any induced subgraph of the n-cube on 2^(n−1) + 1 vertices has a vertex of degree at least √n", "Proves the sensitivity conjecture, relating sensitivity to degree"],
          ["2020", "Aaronson, Ben-David, Kothari, Rao and Tal", "deg(f) = O(deg̃(f)²) and D(f) = O(Q(f)⁴) for total f", "Replaces the 1998 sixth power by a fourth power, optimal up to log factors"],
        ],
      },
      after: [
        "Shi’s collision bound is the method’s most quoted success, and the paper by Shi says it builds on a “derived polynomial” idea introduced by Aaronson. Ambainis’s 2003 result cuts the other way: it shows the method’s answer can be far from the truth, and the stronger adversary method used to prove it became the second standard tool, as described in the site’s summary of Ambainis’s 2000 adversary paper.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying, and what it says",
      body: [
        "The result is short enough to be repeated without its conditions. The list pairs common paraphrases with what the paper and its follow-ups actually support.",
      ],
      bullets: [
        "“Quantum computers can only give polynomial speed-ups.” The paper says this only for query complexity of total functions. Promise problems, where Simon’s and Shor’s exponential gaps sit, are untouched, and running time outside the query model is not addressed.",
        "“Grover search cannot be beaten.” With bounded error, its √N scaling cannot be beaten in queries. With zero error the paper shows something stronger and less known: nothing beats reading all N bits.",
        "“The polynomial method gives the exact query complexity.” It gives a lower bound, half the degree or approximate degree. Ambainis showed in 2003 that the true cost can exceed the degree by a power.",
        "“D(f) ≤ 4096·Q₂(f)⁶ is how you simulate a quantum algorithm classically.” It is an existence result for decision trees with a deliberately crude constant, not a practical simulation method; it also ignores the cost of computing which bit to query next.",
        "“Quantum algorithms save at most a factor of 2 on parity.” True in queries for computing the parity of N bits, as Proposition 6.4 shows; it says nothing about circuits that compute parity of data already in memory.",
      ],
    },
    {
      heading: "A query experiment, read through the lower bounds",
      body: [
        "Lower bounds cannot be broken by an experiment, but experiments show what the counted queries look like on hardware. Figgatt, Maslov, Landsman, Linke, Debnath and Monroe reported in Nature Communications in 2017 a complete three-qubit Grover search, N = 8, on a five-ion chain of ytterbium-171 ions, using one Grover iteration in every run. For one marked item the ideal success probability after one iteration is sin²(3θ) with sin²θ = 1/8, which works out to 25/32 = 78.125% (computed for this page), matching the 78.1% the authors list as theoretical.",
        "The authors report average measured success of 38.9% with a Boolean oracle and 43.7% with a phase oracle, against a classical benchmark of 25%. That figure equals the success of querying one item and, if it is not marked, guessing among the other seven: 1/8 + 7/8 × 1/7 = 1/4 (computed for this page). For two marked items the ideal is 100%, the measured averages 67.9% and 75.3%, and the classical benchmark 46.4%. These are the authors’ reported values. They show a one-query quantum advantage in success probability at fixed query count, the kind of quantity the polynomial method bounds; they do not test asymptotic scaling, which an eight-item search cannot do.",
      ],
    },
    {
      heading: "Questions still open after a quarter-century",
      body: [
        "The Buhrman–de Wolf survey listed, among its open problems, whether Q_E(f) = O(deg(f)) and Q₂(f) = O(deg̃(f)) hold for all total functions, and how large the gaps between classical and quantum query costs can be. The second has an answer now: Aaronson, Ben-David, Kothari, Rao and Tal’s D = O(Q⁴) matches the known quartic separation up to logarithmic factors. The first was answered negatively by Ambainis’s 2003 separation: exact cost is never below bounded-error cost, so a function of degree M whose quantum query complexity is Ω(M^1.321…) cannot satisfy Q_E = O(deg).",
        "Two questions about the method itself remain active. One is how to compute approximate degree for functions that are not symmetric, where no linear program as small as the one used above is available. The other is how far the norm-based converse of Arunachalam, Briët and Palazuelos can be turned into a practical lower-bound tool; the revised version of their paper notes a mistake in one degree-4 example and points to later corrected work, a reminder that this part of the theory is still being settled.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Lower Bounds by Polynomials (arXiv:quant-ph/9802049)",
      url: "https://arxiv.org/abs/quant-ph/9802049",
      publisher: "arXiv, R. Beals, H. Buhrman, R. Cleve, M. Mosca, R. de Wolf (1998)",
      note: "Opened 29 December 2026. Checked the title, the five authors, the submission date of 18 February 1998, the v3 date of 30 September 1998 and the abstract (partial versus total functions, the O(T⁶) relation, symmetric functions, AND, OR and PARITY). The full text at arxiv.org/pdf/quant-ph/9802049 was also opened that day: checked the affiliations, the December 1997 CWI visit footnote, the three error models, Lemmas 4.1 and 4.2 with the proof of 4.1, Theorems 4.3, 4.5, 4.8, 4.10 and 4.13, Corollaries 4.4, 4.7 and 5.5, Lemmas 5.2 and 5.3, Theorem 5.4 and the 4096, 32 and 256 constants, Table 1, Propositions 6.1 and 6.4, the MAJORITY results and the remark that tightness of the sixth power is open.",
    },
    {
      title: "Quantum Lower Bounds by Polynomials (journal record)",
      url: "https://dare.uva.nl/id/1b1efef9-4717-441e-ae1a-84ff2a2942cc",
      publisher: "University of Amsterdam Digital Academic Repository",
      note: "Opened 29 December 2026. Checked the journal version: Journal of the ACM, volume 48, issue 4, pages 778–797, 2001, DOI 10.1145/502090.502097, and the five authors.",
    },
    {
      title: "Quantum Lower Bounds by Polynomials (journal version, author copy)",
      url: "https://homepages.cwi.nl/~rdewolf/publ/qc/polynomials.pdf",
      publisher: "Ronald de Wolf’s home page, CWI",
      note: "Opened 29 December 2026. Checked the first-page statement that a preliminary version was presented at FOCS’98 and the bibliography entry giving Proceedings of the 39th IEEE FOCS (1998), pages 352–361.",
    },
    {
      title: "Complexity Measures and Decision Tree Complexity: A Survey",
      url: "https://homepages.cwi.nl/~rdewolf/publ/qc/dectree.pdf",
      publisher: "H. Buhrman and R. de Wolf, CWI (preprint dated 10 October 2002)",
      note: "Opened 29 December 2026. Checked the relations D ≤ 27·R₂³, bs ≤ 6·deg̃², D ≤ 2·deg⁴ (Nisan–Smolensky), deg ≤ 2·Q_E and deg̃ ≤ 2·Q₂ with tightness for PARITY, the symmetric-function theorem, the OR and PARITY entries and the list of open problems, including whether Q_E = O(deg) and Q₂ = O(deg̃).",
    },
    {
      title: "Quantum lower bounds for the collision and the element distinctness problems",
      url: "https://arxiv.org/abs/quant-ph/0112086",
      publisher: "arXiv, Y. Shi (2001)",
      note: "Opened 29 December 2026. Checked the submission date of 15 December 2001, the Ω((n/r)^(1/3)) collision bound described as tight up to a constant, the Ω(n^(2/3)) element distinctness bound and the improvement over Aaronson’s Ω((n/r)^(1/5)). The full text at arxiv.org/pdf/quant-ph/0112086 was also opened: checked that the proof outline symmetrises the algorithm, applies the Beals et al. lemma and uses Paturi’s theorem, and credits Aaronson’s derived polynomial method.",
    },
    {
      title: "Polynomial degree vs. quantum query complexity",
      url: "https://arxiv.org/abs/quant-ph/0305028",
      publisher: "arXiv, A. Ambainis (2003)",
      note: "Opened 29 December 2026. Checked the submission date of 6 May 2003, the function with degree M and quantum query complexity Ω(M^1.321…), its description as the first superlinear separation, and that it uses a more general quantum adversary method.",
    },
    {
      title: "Quantum Query Algorithms are Completely Bounded Forms",
      url: "https://arxiv.org/abs/1711.07285v2",
      publisher: "arXiv, S. Arunachalam, J. Briët, C. Palazuelos (2017)",
      note: "Opened 29 December 2026. Checked the submission date of 20 November 2017, the characterisation of t-query algorithms by the unit ball of a space of degree-2t polynomials, the refined approximate degree equal to quantum query complexity, the simpler proof that one-query algorithms match bounded quadratic polynomials, and the revision note on a mistake in the degree-4 example.",
    },
    {
      title: "Induced subgraphs of hypercubes and a proof of the Sensitivity Conjecture",
      url: "https://arxiv.org/abs/1907.00847",
      publisher: "arXiv, H. Huang (2019)",
      note: "Opened 29 December 2026. Checked the submission date of 1 July 2019, the statement that any induced subgraph of the n-cube with 2^(n−1) + 1 vertices has a vertex of degree at least √n, and that this resolves the Nisan–Szegedy sensitivity conjecture.",
    },
    {
      title: "Degree vs. Approximate Degree and Quantum Implications of Huang’s Sensitivity Theorem",
      url: "https://arxiv.org/abs/2010.12629",
      publisher: "arXiv, S. Aaronson, S. Ben-David, R. Kothari, S. Rao, A. Tal (2020)",
      note: "Opened 29 December 2026. Checked the submission date of 23 October 2020, deg(f) = O(deg̃(f)²) with OR showing optimality, D(f) = O(Q(f)⁴) matching a known separation up to log factors, and the results on monotone graph properties and read-once formulas.",
    },
    {
      title: "Complete 3-Qubit Grover search on a programmable quantum computer",
      url: "https://www.nature.com/articles/s41467-017-01904-7",
      publisher: "Nature Communications 8, 1918 (2017), C. Figgatt, D. Maslov, K. A. Landsman, N. M. Linke, S. Debnath, C. Monroe",
      note: "Opened 29 December 2026. Checked the five-ion ytterbium-171 platform, N = 8 with one Grover iteration, the theoretical success of 78.1% and 100% for one and two marked items, the measured averages 38.9% and 43.7% (one marked item, Boolean and phase oracles) and 67.9% and 75.3% (two marked items), and the classical benchmarks of 25% and 46.4%.",
    },
  ],
};
