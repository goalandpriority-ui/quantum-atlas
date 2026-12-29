import type { DeepProfile } from "../deepTypes";

export const berryAhokasCleveSandersSparseHamiltonians2007Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What Theorem 1 pays for: the factor 5^(2k) against the exponent 1 + 1/2k",
      body: [
        "Theorem 1 is easiest to read as a product of two choices. The first is how many exponentials one step of the formula contains. The second-order step S₂ runs through the m terms forwards and backwards with half weights; the paper counts 2(m − 1) + 1 exponentials once the two middle half-steps of the last term are merged. Each level of Suzuki’s recursion strings five copies of the level below together, so S_2k contains 5^(k−1) second-order blocks and 2(m − 1) · 5^(k−1) + 1 exponentials, which the paper rounds up to 2m · 5^(k−1).",
        "The second choice is how many steps r are needed. Lemma 1 says that r repetitions of S_2k(−it/r) miss the exact evolution by at most 5(2 · 5^(k−1) mτ)^(2k+1) / r^(2k). The numerator grows very fast with k because the norm estimate charges every one of the 2m · 5^(k−1) exponentials its full share of ‖H‖. The denominator is where the higher order helps: the error falls as r^(−2k), so asking for error ε needs r of order (mτ)^(1+1/2k) / ε^(1/2k) times a constant 4 · 5^(k−1/2). Multiplying r by the exponentials per step gives the stated N_exp ≤ 2m · 5^(2k) · (mτ)^(1+1/2k) / ε^(1/2k).",
        "Writing L = ln(mτ/ε), the same bound becomes 2m²τ · exp(2k ln 5 + L/(2k)). This form, which the paper uses and which was checked numerically for this page to agree with the original to 14 significant figures, shows the trade-off at once: the first term in the exponent grows linearly in k, the second falls as 1/k, and their sum is smallest at k* = ½√(L / ln 5) = ½√(log₅(mτ/ε)). At that point the exponent equals 2√(L ln 5), which is the e^(2√(ln 5 · ln(mτ/ε))) in the paper’s k-free Eq. (2). Because k must be an integer, the paper adds 1 and rounds to get its working choice of k.",
      ],
      bullets: [
        "5^(2k): the price of the fivefold recursion, 25 at order 2, 625 at order 4, 15,625 at order 6.",
        "(mτ)^(1+1/2k): the near-linear time dependence; the excess exponent 1/2k is 0.5, 0.25 and about 0.167 for k = 1, 2, 3.",
        "ε^(−1/2k): the precision cost; ten times more accuracy costs a factor 10^(1/2k), about 3.16, 1.78 and 1.47 for k = 1, 2, 3.",
        "m² overall: one factor m from the exponentials per step and one from the m inside (mτ), so a decomposition with fewer terms pays off quadratically.",
      ],
    },
    {
      heading: "Worked example: Theorem 1 evaluated over k for a 2-sparse Hamiltonian",
      body: [
        "Take a Hamiltonian with at most d = 2 nonzero entries per row. Lemma 2 splits it into m = 6d² = 24 one-sparse terms. Choose, as an illustration, a scaled time τ = ‖H‖t = 100 and a target error ε = 10⁻³. Then mτ = 2,400, mτ/ε = 2.4 × 10⁶, L = ln(2.4 × 10⁶) ≈ 14.69 and log₅(mτ/ε) ≈ 9.13. The continuous optimum is k* = ½√9.13 ≈ 1.51, between the second- and fourth-order formulas.",
        "The table below evaluates every quantity in Theorem 1 for k = 1 to 5. The step count r is the paper’s own choice ⌈4 · 5^(k−1/2) (mτ)^(1+1/2k) / ε^(1/2k)⌉; the last column repeats the bound for a harder instance, τ = 10⁴ and ε = 10⁻⁶. The side condition ε ≤ 1 ≤ 2m · 5^(k−1) τ holds in every row.",
      ],
      table: {
        caption: "Theorem 1 of Berry, Ahokas, Cleve and Sanders evaluated for m = 24 one-sparse terms; computed for this page on 29 December 2026",
        headers: ["k (order 2k)", "Exponentials per step, 2(m − 1)5^(k−1) + 1", "Steps r for τ = 100, ε = 10⁻³", "Bound N_exp for τ = 100, ε = 10⁻³", "Bound N_exp for τ = 10⁴, ε = 10⁻⁶"],
        rows: [
          ["1 (order 2)", "47", "33,255,376", "4.46 × 10⁹", "1.41 × 10¹⁴"],
          ["2 (order 4)", "231", "4,224,537", "2.83 × 10⁹", "5.04 × 10¹²"],
          ["3 (order 6)", "1,151", "6,209,617", "2.08 × 10¹⁰", "1.42 × 10¹³"],
          ["4 (order 8)", "5,751", "16,834,207", "2.82 × 10¹¹", "1.19 × 10¹⁴"],
          ["5 (order 10)", "28,751", "58,298,500", "4.89 × 10¹²", "1.55 × 10¹⁵"],
        ],
      },
      after: [
        "Three things stand out. First, the fourth-order formula gives the smallest bound in both columns, even though at τ = 100 the step count r for order 4 is only about 7.9 times smaller than for order 2 while each step is about 4.9 times longer. Second, beyond the best k the bound climbs steeply: going from order 4 to order 10 multiplies it by about 1,700 at τ = 100, because 5^(2k) grows far faster than (mτ/ε)^(1/2k) shrinks. Third, the paper’s integer rule, round(½√(log₅(mτ/ε)) + 1), gives k = 3 for both instances, while the table shows Eq. (1) itself is smallest at k = 2 here; for a given problem it is worth evaluating Eq. (1) at a few k rather than relying on the rounded rule.",
        "The k-free Eq. (2), 4m²τ · e^(2√(ln 5 · ln(mτ/ε))), gives 3.86 × 10⁹ for the first instance and 1.01 × 10¹³ for the second, each within a factor of about 2 of the best table entry and above it. Dividing the best bound by m²τ = 57,600 leaves a factor of about 49,000 at τ = 100. That factor is the e^(2√(...)) term, which grows more slowly than any power of τ but is far from a small constant at practical sizes.",
      ],
    },
    {
      heading: "Testing the bound on a 16-dimensional sparse model with four colours",
      body: [
        "Upper bounds with explicit constants invite a direct test: how many exponentials does a Suzuki formula really need on a sparse matrix that has already been split into 1-sparse pieces? The model chosen for this page is a weighted four-dimensional hypercube. The 16 basis states are the 4-bit strings, and colour c (c = 0, 1, 2, 3) joins each string to the one that differs in bit c, with a weight drawn uniformly from 0.5 to 1.5 (random seed 2007). Each colour class is a perfect matching, so each piece H_c is exactly 1-sparse, the kind of term Lemma 2 produces, and H = H₀ + H₁ + H₂ + H₃ is 4-sparse. Because the weights differ edge by edge the pieces do not commute; the largest commutator norm between two of them is 1.03.",
        "The computed operator norm is ‖H‖ = 4.10, so τ = 10 means t = 2.438. For each order the smallest number of steps r with operator-norm error at most 10⁻³ was found by trying r = 1, 2, 3, and so on. The operator norm bounds the trace-distance error the paper uses for every input state, so the test is at least as strict as the paper’s criterion.",
      ],
      code: {
        caption: "Smallest step count and exponential count for error 10⁻³ on the four-colour hypercube model. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for expm). Output: order 2: r = 47, exponentials = 329; order 4: r = 7, exponentials = 217; order 6: r = 3, exponentials = 453.",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "rng = np.random.default_rng(2007)",
          "n, D, pieces = 4, 16, []",
          "for c in range(n):                           # colour c: flip bit c (1-sparse)",
          "    P = np.zeros((D, D))",
          "    for x in range(D):",
          "        y = x ^ (1 << c)",
          "        if x < y: P[x, y] = P[y, x] = rng.uniform(0.5, 1.5)",
          "    pieces.append(P)",
          "H = sum(pieces); t = 10.0 / np.linalg.norm(H, 2)     # tau = ||H|| t = 10",
          "U = expm(-1j * H * t)",
          "def S(k, s):                                 # Suzuki S_2k(-i s)",
          "    if k == 1:",
          "        h = [expm(-1j * P * s / 2) for P in pieces]",
          "        U = np.eye(D)",
          "        for e in h + h[::-1]: U = e @ U",
          "        return U",
          "    p = 1 / (4 - 4 ** (1 / (2 * k - 1)))",
          "    A, B = S(k - 1, p * s), S(k - 1, (1 - 4 * p) * s)",
          "    return A @ A @ B @ A @ A",
          "for k in (1, 2, 3):",
          "    r = next(r for r in range(1, 400) if np.linalg.norm(",
          "        np.linalg.matrix_power(S(k, t / r), r) - U, 2) <= 1e-3)",
          "    print(f'order {2*k}: r = {r}, exponentials = {r * (6 * 5**(k-1) + 1)}')",
        ],
      },
      table: {
        caption: "Actual cost against the Theorem 1 bound, four 1-sparse terms, τ = 10, ε = 10⁻³; computed for this page on 29 December 2026",
        headers: ["Order", "Smallest r", "Error at that r", "Exponentials used", "Paper’s r", "Theorem 1 bound", "Bound ÷ actual"],
        rows: [
          ["2", "47", "9.93 × 10⁻⁴", "329", "71,555", "1.60 × 10⁶", "about 4,900"],
          ["4", "7", "7.69 × 10⁻⁴", "217", "25,299", "2.83 × 10⁶", "about 13,000"],
          ["6", "3", "9.97 × 10⁻⁴", "453", "52,307", "2.92 × 10⁷", "about 65,000"],
        ],
      },
      after: [
        "The ranking of orders agrees with the worked example above: fourth order is the cheapest in exponentials, second order needs about 1.5 times more, and sixth order, despite needing only 3 steps, costs about 2.1 times more because each of its steps holds 151 exponentials. The size of the gap does not agree at all. The bound overestimates by four to five orders of magnitude, and the overestimate grows with k because the factor 5^(2k) in the bound is charged in full while the actual errors of the higher-order formulas are tiny: at r = 8 the computed errors are 3.5 × 10⁻² for order 2, 4.4 × 10⁻⁴ for order 4 and 9.5 × 10⁻⁷ for order 6.",
        "None of this contradicts the paper, which set out to prove scaling rather than to give tight counts. It does explain why later resource estimates for product formulas switched to commutator-based bounds or to direct numerical estimates of the error, as the follow-up sections describe. The site’s Trotter-Suzuki algorithm page runs a separate test on a six-site XXZ spin chain split into two groups; this hypercube model is different in having four non-commuting 1-sparse groups.",
      ],
    },
    {
      heading: "How six colours come out of a chain of bit comparisons",
      body: [
        "Lemma 2 needs every edge of the graph of H to get a colour that the endpoints can compute locally, using only a few queries, such that edges of the same colour never share an endpoint. Then each colour class is a matching and its Hamiltonian is 1-sparse. The labels i and j, which neighbour each endpoint sees the edge as, already separate most edges, giving d² classes. The trouble is that inside one (i, j) class edges can still form long paths, so a further colour ν is needed to break those paths into pieces that do not touch.",
        "The paper’s idea follows deterministic coin tossing. Walk a short way along the (i, j) path in both directions from an edge. Compare the n-bit names of neighbouring vertices and replace each name by the position of the first bit where they differ, together with that bit’s value. Two neighbours on the path can never end up with the same new value, and the new value takes at most 2n possibilities instead of 2ⁿ. Repeating the step maps a range of size l to one of size 2⌈log₂ l⌉. The paper’s example with n = 18 (its Tables I and II) runs 2¹⁸ → 36 → 12 → 8 → 6, so z₁₈ = 4 rounds reach six values, and those six values of ν times the d² values of (i, j) give 6d² colours.",
        "Each evaluation of ν costs 2(z_n + 2) black-box queries, because the procedure has to read the names of a chain of neighbouring vertices whose length grows with the number of rounds. The table counts rounds by repeating the map l → 2⌈log₂ l⌉ from the paper and reproduces its n = 18 example.",
      ],
      table: {
        caption: "Rounds z_n of the colour reduction and queries per colour evaluation 2(z_n + 2); computed for this page on 29 December 2026 from the map l → 2⌈log₂ l⌉",
        headers: ["Number of qubits n", "Range after first round, 2n", "Rounds z_n", "Queries per colour evaluation"],
        rows: [
          ["3", "6", "1", "6"],
          ["4", "8", "2", "8"],
          ["5 to 8", "10 to 16", "3", "10"],
          ["9 to 128 (includes the paper’s n = 18)", "18 to 256", "4", "12"],
          ["129 to 2^127 (about 1.7 × 10³⁸)", "258 to 2^128", "5", "14"],
          ["above 2^127, up to 2^(2^127 − 1)", "beyond 2^128", "6", "16"],
        ],
      },
      after: [
        "The paper states that z_n is at most 6 for any realistic n, and its footnote puts the first n with z_n > 6 at an absurd size. The counting above agrees: the threshold is a number with about 5 × 10³⁷ decimal digits. For every quantum computer anyone can imagine, the n-dependence of Theorem 2 is a constant between 6 and 16 queries per colour lookup. The log* n in the theorem is therefore a statement about asymptotics rather than about practice, and it is why the authors could say the n-dependence was nearly removed.",
      ],
    },
    {
      heading: "The parity chain behind no-fast-forwarding, traced for N = 8",
      body: [
        "Theorem 3 converts a query lower bound for a classical function into one for Hamiltonian simulation. The function is parity: given N hidden bits x₁, …, x_N accessed by queries, output x₁ ⊕ … ⊕ x_N. Beals and coauthors, in a result the paper cites, showed that a quantum algorithm needs N/2 queries to get parity right with error at most 1/4. If a Hamiltonian simulation could reveal the parity with fewer queries, that bound would break.",
        "The construction, traced here for N = 8: take states |j, a⟩ for positions j = 0, …, 8 and an ancilla bit a. Couple |j, a⟩ to |j + 1, a ⊕ x_(j+1)⟩ with strength ½√((8 − j)(j + 1)), the matrix element of the spin operator J_x for spin 4. Each row of this matrix has at most two nonzero entries, so H is 2-sparse, and each entry depends on one hidden bit, so one Hamiltonian query costs at most two bit queries. The graph splits into two separate paths, and along each path the ancilla records the running parity. For spin S, evolving under J_x for time π rotates the lowest state |m = −S⟩ into the highest |m = +S⟩, so starting at |0, 0⟩ the state arrives at |8, x₁ ⊕ … ⊕ x₈⟩ with certainty.",
        "A computation for this page confirms each step. The transfer amplitude |⟨N|e^(−iπH)|0⟩| came out as 1 to within 10⁻¹⁵ for N = 4, 8 and 12, and the computed norms were ‖H‖ = 2, 4 and 6, that is N/2. For N = 8 and four random bit strings (for example 11111110 with parity 1 and 01001000 with parity 0) the final ancilla equalled the parity with probability 1.000000 in every case. So τ = ‖H‖ · π = 4π ≈ 12.57, and the theorem’s bound τ/2π gives 2 Hamiltonian queries, equal to N/4.",
      ],
      bullets: [
        "Parity of N bits needs N/2 bit queries for error 1/4 (Beals and coauthors).",
        "One query to this H uses at most two bit queries, so at least N/4 Hamiltonian queries are needed.",
        "The evolution time is π and ‖H‖ = N/2, so τ = πN/2 and N/4 = τ/2π.",
        "Hence any black-box simulation to error 1/4 needs at least τ/2π queries: cost linear in τ is unavoidable in general.",
      ],
      after: [
        "Corollary 1 draws the same conclusion for product formulas: if a fixed sequence of exponentials of H₁ and H₂, chosen knowing only τ, could simulate every H₁ + H₂ with fewer than τ/2π exponentials, applying it to this construction would compute parity too cheaply. Berry, Childs and Kothari’s 2015 paper later replaced each vertex of the path with d copies joined completely, raising the bound to Ω(td) for 2d-sparse Hamiltonians with entries of size Θ(1).",
      ],
    },
    {
      heading: "From d⁴ and ε^(−1/2k) to optimal: the paper’s cost beside its successors",
      body: [
        "Each later paper below states its cost in its own conventions, so they are copied as each source states them rather than converted to one form. Berry, Childs and Kothari write τ = d‖H‖_max t, where ‖H‖_max is the largest entry; this paper uses τ = ‖H‖t with the operator norm. For a d-sparse matrix the operator norm is at most d‖H‖_max, so the two τ’s agree up to that factor.",
      ],
      table: {
        caption: "Query costs for sparse Hamiltonian simulation as stated by each source; every row from a page opened on 29 December 2026",
        headers: ["Year (preprint)", "Work", "Stated cost or bound", "Where stated"],
        rows: [
          ["2003", "Aharonov and Ta-Shma", "time dependence t^(3/2); decomposition cost about n⁹", "introduction of this paper"],
          ["2005", "Berry, Ahokas, Cleve and Sanders", "O((log* n) d² 5^(2k) (d²τ)^(1+1/2k) / ε^(1/2k))", "Theorem 2 of this paper"],
          ["2005", "Berry, Ahokas, Cleve and Sanders", "lower bound τ/2π queries, error 1/4", "Theorem 3 of this paper"],
          ["2009", "Berry and Childs; quantum-walk methods", "linear in d and t at constant precision; O(τ/√ε) for quantum-walk methods in the 2015 comparison", "Berry–Childs abstract; Berry–Childs–Kothari table"],
          ["2010", "Childs and Kothari", "(d²(d + log* N)‖Ht‖)^(1+o(1)), against (d⁴ (log* N) ‖Ht‖)^(1+o(1)) for this paper", "Childs–Kothari abstract"],
          ["by 2014", "fractional queries; truncated Taylor series", "O(dτ log(τ/ε) / log log(τ/ε)); logarithmic in 1/ε", "Berry–Childs–Kothari table; Taylor-series abstract"],
          ["2015", "Berry, Childs and Kothari", "O(τ log(τ/ε) / log log(τ/ε)); lower bound Ω(τ + log(1/ε) / log log(1/ε))", "Theorems 1 and 2 of that paper"],
          ["2016", "Low and Chuang", "O(td‖H‖_max + log(1/ε) / log log(1/ε)), matching lower bounds", "Low–Chuang abstract"],
        ],
      },
      after: [
        "Read down the table and the paper’s two weaknesses disappear in turn. The d⁴ factor fell to d² times (d + log* N) in 2010 and to linear in d with quantum walks; the ε^(−1/2k) factor fell to logarithmic in 1/ε by 2014; and in 2016 the product of a time term and a precision term became a sum, which Berry, Childs and Kothari had noted as the remaining gap between their upper and lower bounds. The lower bound column tells the other half of the story: the linear-in-time floor proved in this paper was never broken, only strengthened from Ω(t) to Ω(td).",
      ],
    },
    {
      heading: "Common misreadings of the 2007 result",
      body: [
        "The paper is cited so often for one line, sublinear time scaling is not possible, that its content gets flattened. The points below compare frequent shorthand with what the text says.",
      ],
      bullets: [
        "Shorthand: no Hamiltonian can be fast-forwarded. The paper: there exist Hamiltonians, here a 2-sparse parity chain, for which no black-box method is sublinear, and individual Hamiltonians with special structure may be simulated faster. Atia and Aharonov’s 2017 paper gives commuting local Hamiltonians and quadratic fermionic Hamiltonians as examples that can be fast-forwarded.",
        "Shorthand: the algorithm is linear in time. The paper: τ^(1+1/2k) for each fixed k, or τ times e^(2√(ln 5 · ln(mτ/ε))) with k optimised. Close to linear, never exactly linear.",
        "Shorthand: the cost does not depend on the number of qubits. The paper: it depends on n through log* n, which is at most 6 for realistic sizes, plus the cost of the gates that handle n-bit labels, which the query count does not include.",
        "Shorthand: this paper introduced Trotter-Suzuki simulation. Lloyd’s 1996 method, which the paper’s introduction summarises, already used a product formula, and the higher-order recursion is Suzuki’s; this paper made the constants explicit and combined them with a sparse decomposition.",
        "Shorthand: Theorem 1 tells you how many gates to budget. The worked test on this page found Theorem 1 above the real count by factors of about 4,900 to 65,000; it is a proof device, not a circuit budget.",
      ],
    },
    {
      heading: "Questions this paper left open, and where they stand",
      body: [
        "Some questions raised or sharpened by this paper were closed by the follow-ups above; others are still being worked on.",
        "Optimal sparsity dependence. Childs and Kothari wrote in 2010 that their d-dependence was not optimal and left improving it open. Quantum-walk methods and, in 2016, Low and Chuang brought the cost to linear in d‖H‖_max t, which the Ω(td) bound of Berry, Childs and Kothari shows cannot be beaten in that model.",
        "Which Hamiltonians can be fast-forwarded. The no-fast-forwarding theorem is worst case. Atia and Aharonov connected fast-forwarding with violations of a time-energy uncertainty principle and showed that a general fast-forwarding method for all physically realisable Hamiltonians would imply BQP = PSPACE; they listed many-body localised systems as an open case.",
        "Tight error bounds for product formulas. This paper’s norm-based analysis is far from tight, as the test above shows. Childs, Su, Tran, Wiebe and Zhu’s 2021 theory of Trotter error reports bounds that reproduce known tight results at first and second order and, for higher-order formulas on a one-dimensional Heisenberg chain with even-odd ordering, overestimate by only a factor of 5.",
        "Which method to use in practice. Childs, Maslov, Nam, Ross and Su found in 2017 that higher-order product formulas, the formulas analysed here, were preferred when empirical error estimates are acceptable. Dalzell and coauthors’ survey of end-to-end complexities, first posted in 2023 and revised in August 2025, counts the cost of each algorithm together with its oracles, error correction and the best classical competitor, a broader question than the query counts this paper studied.",
      ],
    },
  ],
  refs: [
    { title: "Efficient quantum algorithms for simulating sparse Hamiltonians", url: "https://arxiv.org/abs/quant-ph/0508139", publisher: "arXiv quant-ph/0508139, D. W. Berry, G. Ahokas, R. Cleve, B. C. Sanders; Communications in Mathematical Physics 270, 359 (2007), DOI 10.1007/s00220-006-0150-x", note: "Opened 29 December 2026. Abstract page: title, four authors, v1 18 August 2005 and v2 8 February 2006 with substantial revisions, 9 pages and 2 figures, journal reference and DOI, and the abstract’s (log* n) t^(1+1/2k) scaling and sublinear-time impossibility. Also opened the full text at arxiv.org/pdf/quant-ph/0508139 for affiliations, Theorems 1 to 3, Lemma 1 with its conditions, the choice of r, Eq. (2), Lemma 2 with 6d² colours and 2(z_n + 2) queries, the n = 18 colouring example, the J_x parity construction, the precision condition on n′, and the prior n⁹ and n² dependences quoted in the introduction." },
    { title: "Adiabatic Quantum State Generation and Statistical Zero Knowledge", url: "https://arxiv.org/abs/quant-ph/0301023", publisher: "arXiv quant-ph/0301023, D. Aharonov and A. Ta-Shma (7 January 2003)", note: "Opened 29 December 2026. Abstract page: authors, date, the adiabatic state generation paradigm, methods for implementing very general Hamiltonians, and the equivalence of adiabatic state generation with standard state generation. The t^(3/2) and n⁹ figures on this page are as reported by Berry and coauthors, not from this abstract." },
    { title: "Black-box Hamiltonian simulation and unitary implementation", url: "https://arxiv.org/abs/0910.4157", publisher: "arXiv 0910.4157, D. W. Berry and A. M. Childs (22 October 2009, v4 2 November 2011); DOI 10.26421/QIC12.1-2", note: "Opened 29 December 2026. Abstract page: complexity linear in sparseness and time, contrasted with earlier methods scaling as D⁴ and superlinear in t, the claim of the best known constant-precision sparse simulation, and the quantum-walk basis of the method." },
    { title: "Simulating sparse Hamiltonians with star decompositions", url: "https://arxiv.org/pdf/1003.3683", publisher: "arXiv 1003.3683, A. M. Childs and R. Kothari (18 March 2010, v2 5 November 2010); DOI 10.1007/978-3-642-18073-6_8", note: "Opened 29 December 2026. Abstract page and full text: (d²(d + log* N)‖Ht‖)^(1+o(1)) against (d⁴(log* N)‖Ht‖)^(1+o(1)) for Berry and coauthors, the 6d²-piece decomposition replaced by 6d galaxies, the deterministic coin-tossing origin of log* N, the citation of the no-fast-forwarding theorem, and the statement that the d-dependence is not optimal." },
    { title: "Simulating Hamiltonian dynamics with a truncated Taylor series", url: "https://arxiv.org/abs/1412.4687", publisher: "arXiv 1412.4687, D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma (15 December 2014); Physical Review Letters 114, 090502 (DOI 10.1103/PhysRevLett.114.090502)", note: "Opened 29 December 2026. Abstract page: cost logarithmic in the inverse precision, described as optimal, shared with another recent algorithm, and the use of a linear combination of unitaries to apply the truncated Taylor series directly." },
    { title: "Hamiltonian simulation with nearly optimal dependence on all parameters", url: "https://arxiv.org/pdf/1501.01715", publisher: "arXiv 1501.01715, D. W. Berry, A. M. Childs, R. Kothari (8 January 2015, v3 7 December 2015); FOCS 2015 (DOI 10.1109/FOCS.2015.54)", note: "Opened 29 December 2026. Abstract page and full text: Theorem 1 cost O(τ log(τ/ε) / log log(τ/ε)) with τ = d‖H‖_max t, Theorem 2 lower bound Ω(τ + log(1/ε) / log log(1/ε)), Lemma 12 extending the Berry–Ahokas–Cleve–Sanders parity construction to Ω(td), and the comparison table listing quantum-walk and fractional-query costs." },
    { title: "Optimal Hamiltonian Simulation by Quantum Signal Processing", url: "https://arxiv.org/abs/1606.02685", publisher: "arXiv 1606.02685, G. H. Low and I. L. Chuang (8 June 2016, v2 20 December 2016); Physical Review Letters 118, 010501 (DOI 10.1103/PhysRevLett.118.010501)", note: "Opened 29 December 2026. Abstract page: query complexity O(td‖H‖_max + log(1/ε) / log log(1/ε)) for d-sparse H, the claim that it matches lower bounds in all parameters, and the three-step signal-processing method." },
    { title: "Toward the first quantum simulation with quantum speedup", url: "https://arxiv.org/abs/1711.10980", publisher: "arXiv 1711.10980, A. M. Childs, D. Maslov, Y. Nam, N. J. Ross, Y. Su (29 November 2017); DOI 10.1073/pnas.1801723115", note: "Opened 29 December 2026. Abstract page: explicit circuits for three simulation algorithms for spin systems, quantum signal processing preferred among rigorous methods, higher-order product formulas preferred with empirical error estimates." },
    { title: "A Theory of Trotter Error", url: "https://arxiv.org/abs/1912.08854", publisher: "arXiv 1912.08854, A. M. Childs, Y. Su, M. C. Tran, N. Wiebe, S. Zhu (18 December 2019, v3 3 February 2021); Physical Review X 11, 011020 (DOI 10.1103/PhysRevX.11.011020)", note: "Opened 29 December 2026. Abstract page: error analysis that exploits commutativity of the summands, applications listed, reproduction of tight first- and second-order bounds, and the factor-5 overestimate for higher-order formulas on a 1D Heisenberg model with even-odd ordering." },
    { title: "Universal digital quantum simulation with trapped ions", url: "https://arxiv.org/abs/1109.1512", publisher: "arXiv 1109.1512, B. P. Lanyon, C. Hempel, D. Nigg and 11 others (7 September 2011, v2 7 October 2011); DOI 10.1126/science.1208001", note: "Opened 29 December 2026. Abstract page: digital simulation of spin-system dynamics on up to 6 qubits with sequences of up to 100 gates, and quantitative bounds on simulation quality. The abstract does not state which product-formula order was used." },
    { title: "Fast-forwarding of Hamiltonians and Exponentially Precise Measurements", url: "https://arxiv.org/abs/1610.09619", publisher: "arXiv 1610.09619, Y. Atia and D. Aharonov (30 October 2016, v2 18 February 2017); DOI 10.1038/s41467-017-01637-7", note: "Opened 29 December 2026. Abstract page: definition of fast-forwarding, link with time-energy uncertainty violations, examples that can be fast-forwarded (commuting local and quadratic fermionic Hamiltonians), the BQP = PSPACE condition for general fast-forwarding, and the open question for many-body localisation." },
    { title: "Quantum algorithms: A survey of applications and end-to-end complexities", url: "https://arxiv.org/abs/2310.03011", publisher: "arXiv 2310.03011, A. M. Dalzell, S. McArdle, M. Berta and 10 others (4 October 2023, v2 5 August 2025); DOI 10.1017/9781009639651", note: "Opened 29 December 2026. Abstract page: scope of the survey, its accounting of oracles, error correction and fault tolerance, comparison with classical methods, and its modular structure of standalone sections." },
  ],
};
