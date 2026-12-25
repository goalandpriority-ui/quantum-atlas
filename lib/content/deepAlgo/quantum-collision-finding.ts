import type { DeepProfile } from "../deepTypes";

export const quantumCollisionFinding: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What the 1997 Brassard–Høyer–Tapp preprint proves, theorem by theorem",
      body: [
        "The preprint (arXiv quant-ph/9705002, version 1 of 1 May 1997, full text opened for this entry) contains five results. It works in the black-box model: F is given as an oracle, and the cost is the expected number of times F is evaluated. A function F: X → Y is r-to-one when every element of its image has exactly r preimages, and N = |X| is the size of the domain.",
        "The core algorithm, which the paper calls Collision(F, k), has six steps: pick k inputs, tabulate (x, F(x)), sort by value, stop if the table already holds a collision, run Grover’s search for an input outside the table whose value is in the table, and read the partner from the table. The paper charges one evaluation of F per evaluation of the marking function H, and gets k + O(√(N/k)) + 1 evaluations for a two-to-one function.",
        "Two practical remarks in the paper are easy to miss. The running time, as opposed to the evaluation count, is O((k + √(N/(rk)))(T + log k)) when one evaluation of F takes time T, so the table look-up is assumed to cost only log k, the depth of a binary search. And the paper notes that the table must be held in “quantum memory, a rather scarce resource with current technology”, adding that because the table is written classically and only read, large read-only quantum memories may be easier to build. Both remarks are exactly where the later cost analyses press.",
      ],
      table: {
        caption: "The results of Brassard, Høyer and Tapp (1997) as stated in the arXiv full text; k is the table size, N the domain size",
        headers: ["Result", "Setting", "Evaluations of F", "Space", "Optimal choice"],
        rows: [
          ["Theorem 1", "Two-to-one F", "O(k + √(N/k)) expected", "Θ(k)", "k = N^(1/3) gives O(N^(1/3)) evaluations and Θ(N^(1/3)) space"],
          ["Theorem 2", "r-to-one F, r ≥ 2", "O(k + √(N/(rk))) expected", "Θ(k)", "k = (N/r)^(1/3) gives O((N/r)^(1/3))"],
          ["Generalisation", "Any F with |X| ≥ r|Y|", "Same order", "Θ(k)", "Table chosen at random; generalised Grover search needed"],
          ["Corollary 3", "r-to-one F", "Expected O(T)", "S", "Any 1 ≤ S ≤ T with S·T² ≥ |F(X)|"],
          ["Theorem 4", "Claw: one-to-one F and G, |X| = |Y| = |Z| = N", "k of F, O(√(N/k)) of G", "Θ(k)", "k = N^(1/3)"],
          ["Theorem 5", "Claw: r-to-one F and G", "Θ(k) of F, O(√(N/(rk))) of G", "Θ(k)", "k = (N/r)^(1/3)"],
        ],
      },
      after: [
        "For comparison the same paper recalls the classical facts: for a two-to-one function the best classical algorithm needs an expected Θ(√N) evaluations, sampling about 1.18√N points gives success at least 1/2, and the classical method stores Θ(√N) pairs. It also mentions a simple quantum method with O(√N) evaluations and constant space, which is Grover’s search for the partner of one fixed input. Collision(F, k) interpolates between that method (k = 1) and the birthday method (k near √N), and Corollary 3 is the formal version of the interpolation.",
      ],
    },
    {
      heading: "Tracing BHT on F(x) = ⌊x/2⌋ with 4,096 inputs",
      body: [
        "The function for this page’s example is F(x) = ⌊x/2⌋ on the 12-bit inputs 0 to 4,095. Its structure is obvious when you can read the formula, but the algorithm is only allowed to evaluate it, so it behaves as an unknown two-to-one function with N = 4,096 inputs and 2,048 outputs. The examples elsewhere on the site use different settings: the Simon’s algorithm lesson computes the classical 50% collision point for n = 10 and n = 20 bits, and the Grover pages search for a single marked item. Nothing here repeats those numbers.",
        "Because every table entry has exactly one partner, a table of k distinct values (with no collision inside it) leaves exactly k marked inputs among the N − k outside it. Grover’s search then has a known number of solutions, so its rotation angle θ = arcsin √(k/(N − k)) and the best iteration count ⌊π/(4θ)⌋ can be computed exactly, with success probability sin²((2j + 1)θ) after j iterations. The table below scans k and reports two accountings: the paper’s (one evaluation of F per oracle call) and a reversible one (two evaluations per call, because the oracle must compute F(x) into a work register and then uncompute it).",
      ],
      table: {
        caption: "BHT on a two-to-one function with N = 4,096 inputs: table size k, Grover iterations j, total evaluations in two accountings, success probability and the chance that the table itself holds no collision (exact computation for this page, 25 December 2026; the final checking evaluation is not included)",
        headers: ["Table size k", "Iterations j", "k + j (paper)", "k + 2j (reversible)", "Success after j", "P(no collision in table)"],
        rows: [
          ["5", "22", "27", "49", "0.99999", "0.9976"],
          ["7", "18", "25", "43", "0.9984", "0.9949"],
          ["8", "17", "25", "42", "0.9995", "0.9932"],
          ["10", "15", "25", "40", "0.9987", "0.9890"],
          ["13", "13", "26", "39", "0.9978", "0.9811"],
          ["16 = N^(1/3)", "12", "28", "40", "0.99998", "0.9710"],
          ["20", "11", "31", "42", "0.9983", "0.9545"],
          ["32", "8", "40", "48", "0.9964", "0.8851"],
          ["64", "6", "70", "76", "0.9949", "0.6066"],
        ],
      },
      after: [
        "The paper’s accounting has a flat minimum of 25 evaluations for k between 7 and 10. Treating k as continuous and minimising k + (π/4)√(N/k) gives k = (π/8)^(2/3) N^(1/3) ≈ 8.6 and a cost of about 25.7, which agrees. The reversible accounting moves the optimum to k = 13 with 39 evaluations, because doubling the price of the Grover phase makes a bigger table worth it. The textbook choice k = N^(1/3) = 16 is close to optimal in both.",
        "For k = 8 the trace is: 8 classical evaluations fill the table (with probability 0.9932 no two of them collide; otherwise the algorithm is already done). Then θ = arcsin √(8/4,088) ≈ 0.04425 rad and π/(4θ) ≈ 17.75, so j = 17. The probability of measuring a marked input rises as 0.0020 at j = 0, 0.0175 at j = 1, 0.150 at j = 4, 0.467 at j = 8, 0.799 at j = 12, 0.988 at j = 16 and 0.9995 at j = 17, then falls to 0.996 at j = 18 and 0.942 at j = 20: overshooting costs probability, which is why the count must be fixed in advance or the randomised schedule used. A measured x₁ is checked with one evaluation and paired with the table entry holding F(x₁). Expected evaluations including the rare repeat: 25.0 in the paper’s accounting.",
      ],
    },
    {
      heading: "The classical birthday statistic for the same function, computed and simulated",
      body: [
        "The classical comparison is a learner that queries distinct inputs in random order and stops at the first query whose partner it has already seen. After q − 1 distinct queries with no collision, q − 1 partners remain unqueried among the N − q + 1 unqueried inputs, so the q-th query collides with probability (q − 1)/(N − q + 1). Multiplying the chances of missing gives the exact distribution. For any two-to-one function this distribution is the same, because a learner that knows nothing cannot tell which two-to-one function it faces.",
        "The exact mean is 80.22 queries, against √(πN/2) = 80.21; the median is 76 (close to √(2 ln 2 · N) = 75.3) and the 90th and 99th percentiles are 136 and 191. The table compares this with the query budgets that BHT uses, to show how unlikely a classical success is at the quantum cost.",
      ],
      table: {
        caption: "Chance that the classical birthday learner has found a collision within q queries, N = 4,096, two-to-one function (exact computation for this page)",
        headers: ["Queries q", "Why this q", "P(collision within q)"],
        rows: [
          ["8", "BHT table size", "0.0068"],
          ["16", "N^(1/3)", "0.029"],
          ["26", "BHT total, paper accounting with check", "0.077"],
          ["40", "BHT total, reversible accounting with check", "0.175"],
          ["64", "√N", "0.393"],
          ["76", "Median", "0.50"],
          ["136", "90th percentile", "0.90"],
          ["191", "99th percentile", "0.99"],
        ],
      },
      code: {
        caption: "Simulation of the birthday statistic and a state-vector check of the BHT Grover phase for k = 8. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(2026)",
          "N, trials = 4096, 100_000",
          "partner = np.arange(N) ^ 1             # f(x) = x // 2: x and x XOR 1 collide",
          "counts = np.empty(trials, dtype=int)",
          "for t in range(trials):",
          "    order = rng.permutation(N)          # query distinct inputs in random order",
          "    pos = np.empty(N, dtype=int); pos[order] = np.arange(N)",
          "    hit = pos[partner[order]] < np.arange(N)   # partner already queried?",
          "    counts[t] = np.argmax(hit) + 1",
          "print(\"mean queries\", counts.mean().round(2))",
          "print(\"median\", np.median(counts), \" 90th pct\", np.percentile(counts, 90))",
          "print(\"P(collision within 26 queries)\", (counts <= 26).mean().round(4))",
          "k = 8; table = order[:k]; marked = np.zeros(N, bool); marked[partner[table]] = True",
          "outside = np.ones(N, bool); outside[table] = False",
          "psi = outside / np.sqrt(outside.sum())",
          "for _ in range(17):",
          "    psi = np.where(marked, -psi, psi)                          # oracle: F(x) in table",
          "    psi = np.where(outside, 2 * psi[outside].mean() - psi, 0)  # diffusion on X minus K",
          "print(\"BHT k=8, 17 iterations, P(marked) =\", (psi[marked] ** 2).sum().round(4))",
        ],
      },
      after: [
        "Output: mean queries 80.21; median 76.0, 90th percentile 136.0; P(collision within 26 queries) 0.0762; BHT k=8, 17 iterations, P(marked) = 0.9995. The simulated mean, median and tail match the exact figures, and the state-vector run reproduces the closed-form success probability. In words: at the 26 evaluations BHT spends, a classical learner succeeds about 8% of the time; it needs about three times as many evaluations for even odds.",
      ],
    },
    {
      heading: "Pricing the table: evaluations against area–time at N = 4,096",
      body: [
        "Bernstein’s 2009 paper “Cost analysis of hash collisions: will quantum computers make SHARCS obsolete?” (full text opened for this entry) argues that the evaluation count is the wrong cost. It measures machine size and time, assumes a two-dimensional mesh in which random access to an M-element table takes about M^(1/2) time, and assumes qubits are no smaller or faster than bits. In that model each BHT oracle call must compare the computed value against all M table entries, so the √M speedup of Grover over a table of size M is cancelled by the √M cost of access. Its abstract states that BHT has “fundamentally worse price-performance ratio than the classical van Oorschot–Wiener hash-collision circuits”.",
        "The same idea can be applied, crudely, to the 4,096-input example. The table below uses one simple product, entries held × sequential steps, and labels its assumptions. It is an illustration of how the comparison changes when memory is counted, not a hardware estimate: at N = 4,096 every method is trivial, and constants such as Floyd’s three evaluations per step are of the same size as the effect being measured.",
      ],
      table: {
        caption: "Illustrative costs for collision finding on a two-to-one function with N = 4,096 (computed for this page; entries × steps is a toy version of Bernstein’s machine-size × time measure)",
        headers: ["Method", "Evaluations", "Entries held", "Sequential steps", "Entries × steps"],
        rows: [
          ["BHT, k = 8, look-up free", "25", "8", "25", "200"],
          ["BHT, k = 8, table scanned on each call", "25", "8", "8 + 17 × 8 = 144", "1,152"],
          ["Classical birthday table", "80 (mean)", "about 80", "about 80", "about 6,400"],
          ["Floyd rho, one processor", "274 (mean of 20,000 simulated runs)", "2", "274", "about 550"],
        ],
      },
      after: [
        "Floyd’s cycle-finding rho method walks x → F(x) → F(F(x)) and detects the collision where the walk joins its cycle, storing only the two walkers. It needs F’s outputs to be valid inputs, so the simulation used random two-to-one maps from 12-bit strings to 12-bit strings (2,048 distinct outputs) rather than ⌊x/2⌋; about 2% of starts landed on a cycle with no tail and were restarted. Rho costs more evaluations than BHT but almost no memory, and that trade is what scales: the van Oorschot–Wiener version runs it on m processors with a shared list of distinguished points and keeps processors × time roughly constant.",
      ],
    },
    {
      heading: "From 4,096 inputs to 256-bit digests: exponents with and without memory",
      body: [
        "For an n-bit hash modelled as a random function, the classical birthday attack needs about 2^(n/2) evaluations. van Oorschot and Wiener’s “Parallel Collision Search with Cryptanalytic Applications” (full text of the 23 September 1996 version opened for this entry) gives the expected time to detect a collision with m processors as (√(πn/(2q))/m + 1/θ)·t, where n is the size of the space, q the fraction of collisions that are useful, θ the fraction of distinguished points and t the time per evaluation; locating the colliding inputs raises 1/θ to 2.5/θ. The √(πn/2) term is the same birthday constant seen in the 4,096-input example, divided linearly among processors.",
        "Their worked design, reported by the authors, was a $10 million machine for MD5 with a 2^128 search space and q = 1/2: 2.7 × 10^7 processors at 1.28 µs per iteration, about 8.6 × 10^8 stored triples (about 18 GB) and θ = 0.66 × 2^(−35), for an expected 21 days. Re-doing the arithmetic for this page, the main term gives about 18 days and the 2.5/θ term about 1.9 days, consistent with their total once the memory limit is included. That 1990s design, not BHT, is the yardstick Bernstein uses.",
      ],
      table: {
        caption: "Base-2 exponents for collision search on an n-bit hash (computed for this page from the formulas in the cited sources; Õ factors dropped)",
        headers: ["n", "Birthday evaluations", "BHT evaluations (= table size)", "BHT area–time, Bernstein", "CNS time", "CNS classical memory", "CNS area–time, Bernstein 2017", "Parallel rho area–time"],
        rows: [
          ["128", "64", "42.7", "85.3", "51.2", "25.6", "66.6", "64"],
          ["256", "128", "85.3", "170.7", "102.4", "51.2", "133.1", "128"],
          ["384", "192", "128", "256", "153.6", "76.8", "199.7", "192"],
        ],
      },
      after: [
        "Reading across a row: BHT wins on evaluations by a factor 2^(n/6), and loses on area–time by the same kind of factor, because a table of 2^(n/3) entries held for 2^(n/3) steps costs 2^(2n/3). The 2017 algorithm of Chailloux, Naya-Plasencia and Schrottenloher (ePrint 2017/847, abstract opened) uses O(n) qubits of quantum memory, Õ(2^(n/5)) classical memory and Õ(2^(2n/5)) time; its abstract calls this the first proven actual quantum time speedup for collision search. Bernstein’s blog post of 17 October 2017 recomputes its hardware as about 2^(n/5) quantum cores plus a shift register of about 2^(6n/25) classical cores running for about 2^(7n/25) time, an area–time of 2^(13n/25), and concludes that no known quantum algorithm beats parallel rho’s 2^(n/2). The two sides measure different things: CNS minimise time with little quantum memory, Bernstein minimises hardware × time.",
      ],
    },
    {
      heading: "Why N^(1/3) cannot be beaten: Aaronson, Shi and Zhandry",
      body: [
        "For four years after the 1997 preprint nobody could prove that collision finding needs more than a constant number of quantum queries. Aaronson’s preprint of 20 November 2001 (quant-ph/0111102, abstract opened) settled the qualitative question with Ω(n^(1/5)) queries for deciding whether a function on n points is one-to-one or two-to-one, and Ω(n^(1/7)) for telling whether two sets are equal or disjoint on a constant fraction of elements. The method is the polynomial method, which writes the acceptance probability of a few-query algorithm as a low-degree polynomial in the input and then shows that no low-degree polynomial separates the two cases.",
        "Shi’s preprint of 15 December 2001 (quant-ph/0112086, abstract opened) improved the collision bound to Ω((n/r)^(1/3)) for r-to-one functions with r dividing n, which matches BHT up to a constant, and used the same technique for Ω(n^(2/3)) on element distinctness, replacing the previous Ω(√n). Earlier bounds of this kind needed the range to be no larger than the domain. Zhandry’s 2013 note (arXiv:1312.1027, abstract opened) proves Θ(N^(1/3)) for random functions at all interesting domain and range sizes, which covers a hash function with long inputs and short outputs, and gives an optimal Ω(N^(1/3)) bound for set equality.",
      ],
      bullets: [
        "Collision (r-to-one promise): upper O((N/r)^(1/3)), BHT 1997; lower Ω((N/r)^(1/3)), Shi 2001 after Aaronson’s Ω(N^(1/5)).",
        "Collision (random function, any interesting sizes): Θ(N^(1/3)), Zhandry 2013.",
        "Element distinctness (N items, maybe one equal pair): upper O(N^(2/3)), Ambainis 2003, improving the O(N^(3/4)) of Buhrman and co-authors; lower Ω(N^(2/3)), Shi 2001.",
        "k-distinctness (k equal items): O(N^(k/(k+1))) from Ambainis’s walk, per the abstract of quant-ph/0311001.",
      ],
      after: [
        "The gap between N^(1/3) and N^(2/3) is the difference between a promise of many collisions and a promise of at most one. With N/2 colliding pairs, any small table already has partners waiting to be found, so one Grover search suffices. With a single equal pair, a table of k items contains half of that pair with probability only about 2k/N, which is why Ambainis needed a quantum walk that updates the table one item at a time. The quantum walk search page covers that framework; this page only uses its query count.",
      ],
    },
    {
      heading: "Depth limits, parallel machines and NIST’s security categories",
      body: [
        "NIST’s page on security evaluation criteria for post-quantum candidates (created 3 January 2017, updated 14 December 2026, opened for this entry) defines five categories. Categories 1, 3 and 5 are key search on AES-128, AES-192 and AES-256; categories 2 and 4 are collision search on SHA-256/SHA3-256 and SHA-384/SHA3-384. Its table gives classical gate estimates of 2^146 for SHA3-256 and 2^210 for SHA3-384 collisions, and lists quantum gate counts only for the AES rows, as 2^170/MAXDEPTH, 2^233/MAXDEPTH and 2^298/MAXDEPTH. MAXDEPTH bounds the serial depth of a quantum attack, with suggested values 2^40 (about a year for envisioned quantum architectures), 2^64 (about a decade for current classical ones) and 2^96. A footnote says the estimates may understate the security of SHA for very small MAXDEPTH.",
        "A depth limit hurts BHT because Grover iterations are serial. Suppose P machines each run D iterations on a 1/P share of the inputs, all reading one table of k entries. Each share needs √(2^n/(Pk)) iterations, so P = 2^n/(kD²), and the total number of evaluations is about P·D + k = 2^n/(kD) + k, which is smallest at k = √(2^n/D), giving about 2·2^(n/2)/√D. The table applies this to n = 256 and counts one Grover iteration as one unit of depth, which flatters the attacker by ignoring the gates of SHA-256 inside each iteration.",
      ],
      table: {
        caption: "BHT on a 256-bit hash under a depth limit D, measured in Grover iterations (computed for this page; a shared table of k entries is assumed, which is optimistic)",
        headers: ["Depth limit D", "Best table k", "Machines P", "Total evaluations", "Compared with classical 2^128"],
        rows: [
          ["None", "2^85.3", "1", "2^85.3 (+ table)", "2^42.7 times fewer evaluations"],
          ["2^96", "2^85.3", "1", "2^85.3", "Not binding: 2^85.3 < 2^96"],
          ["2^64", "2^96", "2^32", "2^97", "2^31 times fewer evaluations"],
          ["2^40", "2^108", "2^68", "2^109", "2^19 times fewer evaluations"],
        ],
      },
      after: [
        "So a realistic depth limit pushes BHT towards a table of 2^96 to 2^108 entries, about 8 × 10^28 to 3 × 10^32 entries, while the evaluation saving over classical shrinks from 2^42.7 to 2^19. Classical rho is unaffected by depth limits, because its processors do not need to coordinate except through a list of rare distinguished points. This arithmetic is consistent with NIST treating collision search on SHA-256 as a security level between AES-128 and AES-192 key search, though the NIST page itself gives the classical estimate only.",
      ],
    },
    {
      heading: "Reading claims about quantum hash collisions",
      body: [
        "Statements that a quantum computer “reduces SHA-256 collision security to 85 bits” are correct only as statements about evaluation counts in the black-box model. A careful claim says which cost it counts, what it assumes about memory, and how it handles depth.",
      ],
      bullets: [
        "Ask what is counted: evaluations, quantum gates, or hardware × time. BHT’s 2^(n/3) is the first; Bernstein’s 2^(2n/3) is the third.",
        "Ask about memory: an attack with a 2^(n/3)-entry table read in superposition assumes quantum random access to that table, which has not been demonstrated at any useful size.",
        "Ask about depth: 2^85 serial iterations far exceed the MAXDEPTH values NIST suggests, and parallelising Grover costs total work.",
        "Ask about structure: the lower bounds cover generic attacks only. A claim about a specific hash should say whether it uses that hash’s internals.",
        "Ask about hardware: as of 25 December 2026 this page found no published run of BHT at a size where a classical computer would struggle; few-qubit circuits demonstrate structure, not speed.",
      ],
      after: [
        "Open questions remain. Bernstein’s 2009 paper conjectures that no combination of quantum search with rho improves on rho in a suitable generic cost model, and says plainly that this is not proved. Whether cheap quantum read-only memory can be built, which the 1997 preprint hoped for, decides whether BHT-style algorithms ever matter in practice. Until either changes, the honest summary is that BHT is optimal in queries, and not known to be cheaper than classical machines in cost.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Algorithm for the Collision Problem", url: "https://www.arxiv.org/pdf/quant-ph/9705002", publisher: "arXiv (Brassard, Høyer and Tapp, 1997)", note: "Opened 25 December 2026. Full text, version 1 of 1 May 1997: checked the algorithm Collision(F, k), Theorems 1 and 2 (O(k + √(N/(rk))) evaluations, space Θ(k)), Corollary 3 (S·T² ≥ |F(X)|), claw Theorems 4 and 5, the 1.18√N classical figure, the running-time formula with log k and the remark on quantum memory." },
    { title: "Quantum Lower Bound for the Collision Problem", url: "https://arxiv.org/abs/quant-ph/0111102", publisher: "arXiv (Aaronson, 2001)", note: "Opened 25 December 2026. Abstract page: checked the date (20 November 2001), the Ω(n^(1/5)) bound for one-to-one versus two-to-one, the Ω(n^(1/7)) set bound, the polynomial method and that the question had been open since 1997." },
    { title: "Quantum lower bounds for the collision and the element distinctness problems", url: "https://arxiv.org/abs/quant-ph/0112086", publisher: "arXiv (Shi, 2001)", note: "Opened 25 December 2026. Abstract page: checked the date (15 December 2001), the Ω((n/r)^(1/3)) bound for r-to-one functions described as tight, the improvement over Aaronson’s Ω((n/r)^(1/5)) and the Ω(n^(2/3)) element distinctness bound." },
    { title: "Quantum walk algorithm for element distinctness", url: "https://arxiv.org/abs/quant-ph/0311001", publisher: "arXiv (Ambainis, 2003)", note: "Opened 25 December 2026. Abstract page: checked submission on 1 November 2003 (v9 of 30 April 2014), the O(N^(2/3)) algorithm improving O(N^(3/4)), the O(N^(k/(k+1))) k-distinctness bound and the statement that it matches Shi’s lower bound." },
    { title: "A Note on the Quantum Collision and Set Equality Problems", url: "https://arxiv.org/abs/1312.1027?context=cs", publisher: "arXiv (Zhandry, 2013)", note: "Opened 25 December 2026. Abstract page: checked that earlier Ω(N^(1/3)) bounds needed range no larger than domain, that the paper proves Θ(N^(1/3)) for random functions at all interesting sizes, and the optimal set equality bound." },
    { title: "Cost analysis of hash collisions: Will quantum computers make SHARCS obsolete?", url: "https://cr.yp.to/hash/collisioncost-20090823.pdf", publisher: "D. J. Bernstein, cr.yp.to (2009)", note: "Opened 25 December 2026. Full text dated 23 August 2009: checked the two-dimensional mesh model with M^(1/2) access time, the critique of BHT’s cost, parallel rho time 2^(b/2)/M, the abstract’s price–performance statement and the conjecture stated as unproved." },
    { title: "Quantum algorithms to find collisions", url: "https://blog.cr.yp.to/20171017-collisions.html", publisher: "The cr.yp.to blog (Bernstein, 2017)", note: "Opened 25 December 2026. Blog post of 17 October 2017 (version 2022.01.09): checked BHT hardware and time both about 2^(n/3), the recomputed CNS area–time 2^(13n/25) against the claimed 2^(12n/25), and the conclusion that no known quantum algorithm beats parallel rho’s 2^(n/2)." },
    { title: "An Efficient Quantum Collision Search Algorithm and Implications on Symmetric Cryptography", url: "https://eprint.iacr.org/2017/847", publisher: "IACR Cryptology ePrint Archive (Chailloux, Naya-Plasencia and Schrottenloher, 2017)", note: "Opened 25 December 2026. Abstract page: checked Õ(2^(2n/5)) time, O(n) quantum memory and Õ(2^(n/5)) classical memory for collisions, the multi-target preimage figures, acceptance at ASIACRYPT 2017 and the “first proven actual quantum time speedup” wording." },
    { title: "Security (Evaluation Criteria), Post-Quantum Cryptography Standardization", url: "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/evaluation-criteria/security-(evaluation-criteria)", publisher: "NIST Computer Security Resource Center", note: "Opened 25 December 2026. Checked the five categories (2 and 4 are collision search on SHA-256/SHA3-256 and SHA-384/SHA3-384), classical estimates 2^146 and 2^210 for SHA3-256 and SHA3-384, quantum counts given only for AES, MAXDEPTH values 2^40, 2^64, 2^96, the SHA footnote and the page dates." },
    { title: "Parallel Collision Search with Cryptanalytic Applications", url: "https://people.scs.carleton.ca/%7Epaulv/papers/JoC97.pdf", publisher: "P. C. van Oorschot and M. J. Wiener (Carleton University copy)", note: "Opened 25 December 2026. Full text dated 23 September 1996: checked the distinguished-point method, the run-time formula (√(πn/(2q))/m + 2.5/θ)·t, the √(πn/2) expectation and the MD5 design ($10 million, 2.7 × 10^7 processors, 1.28 µs, about 18 GB, 21 days)." },
  ],
};
