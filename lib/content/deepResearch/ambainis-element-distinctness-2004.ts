import type { DeepProfile } from "../deepTypes";

export const ambainisElementDistinctness2004Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What Theorems 3 and 4 promise, and in which model",
      body: [
        "Stated without symbols, Theorem 3 says: there is a quantum algorithm that, for any list of N values, finds two equal values if any exist, and that reads the list a number of times that grows no faster than a constant times N^(2/3). It errs with probability bounded below 1/2, which repetition can make as small as wanted. The same theorem covers the search for k equal values, at a cost growing like N^(k/(k+1)): N^(3/4) for k = 3 and N^(4/5) for k = 4.",
        "The model matters for reading the claim. Section 2.1 defines a query as a fixed unitary that adds x_i into a value register, modulo M, for an index i held in another register. A T-query algorithm alternates arbitrary input-independent unitaries with T such queries and measures at the end. Everything that does not touch the input is free. This is the same query model in which Grover’s √N bound for search and the polynomial-method lower bounds are stated, so N^(2/3) can be compared directly with them. The paper also defines a comparison oracle, which only says whether x_i < x_j, and Section 6.1 shows the algorithm adapts to it at the price of a log N factor.",
        "Theorem 4 is the version with limited memory. If the algorithm may hold only r values, with k ≤ r and r small compared with N, the cost becomes the larger of r and N/√r for element distinctness. Put r = N^(2/3) and both terms equal N^(2/3), which recovers Theorem 3. Put r = √N and the cost is N^(3/4), the earlier Buhrman et al. figure. Put r = 100 and the cost is N/10. The memory itself is O(r(log M + log N)) qubits: each stored item needs its index and its value.",
        "Two more statements fill in the guarantee. Theorem 5 says that with exactly one k-collision the final measurement returns a set containing it with constant probability. Theorem 9 removes the promise: Algorithm 3, which runs the routine on a nested sequence of random sub-lists, finds a k-collision with probability at least (1 − o(1))p/2, where p is the success probability of the one-collision routine, using O(r + N^(k/2)/r^((k−1)/2)) queries.",
      ],
    },
    {
      heading: "The accounting trick: why one new value per step is enough",
      body: [
        "Ambainis’s Section 3.1 makes the central point with a failed attempt. Suppose we pick sets of r = N^(2/3) indices and Grover-search for a set that contains both members of an equal pair. A random set contains the pair with probability about (r/N)², so Grover needs about N/r = N^(1/3) checks. But each check, done naively, reads all r values of a new set: N^(1/3) × N^(2/3) = N queries, no saving at all.",
        "The rescue is that the search does not have to jump between unrelated sets. If consecutive sets differ in one index, the stored values of the old set are reused and only one value has to be read and one forgotten. The walk is therefore on the Johnson graph: vertices are r-element subsets, and edges join sets that differ by swapping one element. Checking a vertex is free because its values are in memory; moving along an edge costs two queries, one to load and one to erase.",
        "The remaining question is how many moves replace one Grover check. A classical random walk on this graph forgets where it started after about r swaps, because that many swaps are needed to replace most of the set. The quantum walk needs only about √r moves for the same effect. This is the quadratic gain that Szegedy later turned into a general rule, and it is the subject of the next section. With √r moves of two queries each per round, and about N/r rounds, the search costs about 2N/√r, plus the r queries spent loading the first set.",
        "The bookkeeping in Algorithm 1 deserves a careful look because it is easy to get wrong. The state holds a set S, its values, and an extra index y outside S. One step spreads y over the N − r indices outside S, adds y to S and queries its value, then spreads amplitude over which of the r + 1 indices to remove, and queries again to erase the removed value. The two diffusions play the role of a coin, and the two queries are the whole query cost of the step.",
      ],
    },
    {
      heading: "Gaps and eigenphases: the spectral reason √r steps suffice",
      body: [
        "For a classical walk the relevant number is the spectral gap δ: one minus the second-largest eigenvalue of the transition matrix. On the Johnson graph with sets of size r drawn from N, where each step swaps a uniformly random element of S for a uniformly random element outside it, the eigenvalues are ((r − j)(N − r − j) − j)/(r(N − r)) for j = 0, 1, …, r. The gap is therefore N/(r(N − r)), which is very close to 1/r when r is much smaller than N. Magniez, Nayak, Roland and Santha state the same fact in their 2007 paper: the gap of Ambainis’s Johnson graph is Θ(1/r).",
        "We checked the formula by building the transition matrix for three small Johnson graphs and computing all its eigenvalues numerically. In each case the second eigenvalue agrees with the formula to ten decimal places; the table gives the gaps. For the size used in the worked example below, N = 10⁹ and r = 912,984, the formula gives δ = 1.0963 × 10⁻⁶, while 1/r = 1.0953 × 10⁻⁶.",
      ],
      table: {
        caption: "Spectral gap of the swap walk on r-element subsets of N items: numerical eigenvalues against the formula N/(r(N − r)) (computed for this page)",
        headers: ["N", "Set size r", "Number of sets", "Gap computed", "N/(r(N − r))", "1/r"],
        rows: [
          ["9", "3", "84", "0.5000", "0.5000", "0.3333"],
          ["10", "4", "210", "0.4167", "0.4167", "0.2500"],
          ["12", "5", "792", "0.3429", "0.3429", "0.2000"],
          ["10⁹", "912,984", "too many to list", "not computed", "1.0963 × 10⁻⁶", "1.0953 × 10⁻⁶"],
        ],
      },
      code: {
        caption: "listing.py: spectral gap of the Johnson-graph walk and the query cost r + (π²/(4√2))·N/√r at N = 10⁹. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: 9 3 84 0.5 0.5; 10 4 210 0.4167 0.4167; 12 5 792 0.3429 0.3429; then 10000 17457160; 31623 9842848; 100000 5617277; 912984 2738952; 1000000 2744716; 10000000 10551728.",
        lines: [
          "import numpy as np",
          "from itertools import combinations",
          "from math import pi, sqrt",
          "def johnson_gap(n, k):                 # walk on k-subsets of n: swap one element",
          "    subs = [frozenset(s) for s in combinations(range(n), k)]",
          "    idx = {s: i for i, s in enumerate(subs)}",
          "    P = np.zeros((len(subs), len(subs)))",
          "    for s in subs:",
          "        for a in s:",
          "            for b in set(range(n)) - s:",
          "                P[idx[s], idx[(s - {a}) | {b}]] = 1 / (k * (n - k))",
          "    ev = np.sort(np.linalg.eigvalsh(P))[::-1]",
          "    return len(subs), 1 - ev[1]",
          "for n, k in [(9, 3), (10, 4), (12, 5)]:",
          "    size, gap = johnson_gap(n, k)",
          "    print(n, k, size, round(gap, 4), round(n / (k * (n - k)), 4))",
          "N, c = 10**9, pi**2 / (4 * sqrt(2))   # Portugal’s constants, extended to any r",
          "for r in [10**4, 31623, 10**5, 912984, 10**6, 10**7]:",
          "    print(r, round(r + c * N / sqrt(r)))",
        ],
      },
      after: [
        "Ambainis’s own walk is not literally this classical chain, but Lemma 2 shows the quantum version of the same idea. In the small invariant subspace, one walk step has eigenvalue 1 and pairs e^(±iθ_j) with θ_j = (2√j + o(1))/√r. A phase of about 2/√r means that about √r steps rotate the state by a fixed angle, whereas the classical chain, with gap about 1/r, needs about r steps to mix. At r = 912,984 that is θ₁ ≈ 0.00209 radians and θ₂ ≈ 0.00296 radians, so roughly a thousand steps per round rather than roughly a million.",
        "This is the content of the √(δε) rule. Szegedy’s 2004 abstract gives a classical cost of order (update + check)/(δε) and a quantum cost of order (update + check)/√(δε). At N = 10⁹ and r = 912,984, the fraction of marked sets is ε = r(r − 1)/(N(N − 1)) = 8.34 × 10⁻⁷, so 1/(δε) ≈ 1.09 × 10¹² while 1/√(δε) ≈ 1.05 × 10⁶, close to N/√r = 1.05 × 10⁶.",
      ],
    },
    {
      heading: "Worked example: choosing the set size for a billion items",
      body: [
        "The paper gives its cost only up to constants. To trace the choice of r with real numbers we use the constants that Renato Portugal derived in 2018 for k = 2: t₁ = (π/4)√r outer rounds and t₂ = π√r/(2√2) walk steps per round, at r close to N^(2/3), with two queries per walk step. Extending these to other r, which is our own step and an illustration rather than a theorem, gives t₁ = (π/4)(N/r), because at r = N^(2/3) the ratio N/r equals √r. The total is then r + 2t₁t₂ = r + (π²/(4√2))·N/√r ≈ r + 1.745·N/√r.",
        "Where the round count comes from can be checked by hand. At N = 10⁹ and r = 10⁶, a random set holds both members of the single equal pair with probability r(r − 1)/(N(N − 1)) ≈ 1.0 × 10⁻⁶, so the marked part of the starting state has amplitude about 0.001. A Grover-type rotation needs about (π/4)/0.001 ≈ 785 rounds to turn that amplitude to near 1, which is exactly t₁ = (π/4)(N/r) = 785.",
      ],
      bullets: [
        "Step 1, set r = N^(2/3) = 10⁶. Loading costs 10⁶ queries. Rounds t₁ = 785, steps per round t₂ = π × 1000/(2√2) ≈ 1,111, so the search costs 2 × 785 × 1,111 ≈ 1.745 × 10⁶ queries. Total 2,744,716.",
        "Step 2, try a smaller set, r = 10⁵. Loading drops to 10⁵, but rounds rise to 7,854 at 351 steps each, and the total rises to 5,617,277.",
        "Step 3, try a larger set, r = 3 × 10⁶. Rounds fall to 262 at 1,924 steps, but loading alone is now 3 × 10⁶, and the total is 4,007,312.",
        "Step 4, find the minimum. Setting the derivative 1 − 0.872·N·r^(−3/2) to zero gives r* = (0.872)^(2/3)·N^(2/3) ≈ 0.913 × 10⁶ = 912,984. There t₁ ≈ 860 and t₂ ≈ 1,061, and the total is 3r* = 2,738,952. A numerical scan over 200,001 values of r between 10² and 10⁸ finds the same minimum.",
        "Step 5, read the result. The textbook choice r = N^(2/3) costs only 0.2% more than the true optimum: the cost curve is flat near its bottom, so the exact constant in r hardly matters, while getting the exponent wrong costs a factor of 2 or more.",
      ],
      table: {
        caption: "Query cost at N = 10⁹ as the set size r varies: Ambainis’s walk with Portugal’s 2018 constants extended to any r (r + 1.745·N/√r), and the block-and-Grover idea of Buhrman et al. with all constants set to 1 (√(N/r)·(r + √N)). Computed for this page; both models are illustrations.",
        headers: ["Set size r", "Rounds t₁", "Steps per round t₂", "Walk total", "Block-and-Grover, constants 1"],
        rows: [
          ["1,000", "785,398", "35", "55,173,766", "32,622,777"],
          ["10,000", "78,540", "111", "17,457,160", "13,162,278"],
          ["31,623 (√N)", "24,836", "198", "9,842,848", "11,246,827"],
          ["100,000", "7,854", "351", "5,617,277", "13,162,278"],
          ["300,000", "2,618", "608", "3,485,401", "19,146,250"],
          ["912,984 (optimum)", "860", "1,061", "2,738,952", "31,262,195"],
          ["1,000,000 (N^(2/3))", "785", "1,111", "2,744,716", "32,622,777"],
          ["3,000,000", "262", "1,924", "4,007,312", "55,349,606"],
          ["10,000,000", "79", "3,512", "10,551,728", "100,316,228"],
        ],
      },
      after: [
        "The last column explains why the earlier algorithm stopped at N^(3/4). In the block-and-Grover idea, a block of r items is read and the rest of the list is Grover-searched for a partner of something in the block, which costs about √N regardless of r. That inner search does not get cheaper as the block grows, so the best block size is √N, here 31,623, giving 2N^(3/4) ≈ 11.2 million with constants set to 1. At that same r = √N the walk costs about 9.8 million, the same order: this is the paper’s remark that the N/√r curve was already reachable up to r = √N. Only the walk keeps improving past √N, because its per-round cost √r grows more slowly than the loading cost r.",
        "The memory at the optimum is not small. Storing 912,984 entries, each with a 30-bit index and, if values range up to 10⁹, a 30-bit value, takes about 5.5 × 10⁷ qubits before any data-structure overhead. This is an illustration computed for this page from Theorem 4’s r(log M + log N) count.",
      ],
    },
    {
      heading: "The exponent gap at different list sizes",
      body: [
        "The table puts the bare scalings side by side for list sizes from a thousand to a trillion. The N^(3/4) and N^(2/3) columns carry no constants, so comparing them with each other shows growth only. The column with Portugal’s constants shows what a concrete count looks like. All values are computed for this page.",
      ],
      table: {
        caption: "Element distinctness costs by list size N: classical reads, Grover search over all pairs, the earlier N^(3/4) scaling, Ambainis’s N^(2/3) scaling, and Ambainis’s count with Portugal’s constants at r nearest N^(2/3) (computed for this page)",
        headers: ["N", "Classical, about N", "Grover over pairs, √(N(N − 1)/2)", "N^(3/4)", "N^(2/3)", "2.745·r, r ≈ N^(2/3)", "N^(3/4) ÷ N^(2/3)"],
        rows: [
          ["1,000", "1,000", "707", "178", "100", "274", "1.78"],
          ["100,000", "100,000", "70,710", "5,623", "2,154", "5,912", "2.61"],
          ["10⁷", "10⁷", "7,071,067", "177,828", "46,416", "127,399", "3.83"],
          ["10⁹", "10⁹", "7.07 × 10⁸", "5,623,413", "1,000,000", "2,744,716", "5.62"],
          ["10¹²", "10¹²", "7.07 × 10¹¹", "10⁹", "10⁸", "2.74 × 10⁸", "10.0"],
        ],
      },
      after: [
        "Three things stand out. Grover over pairs never beats the classical count by more than a factor of √2, which is why a smarter design was needed. The gain of N^(2/3) over classical N is a factor of N^(1/3): 10 at a thousand items, 1,000 at a billion. The gain over the earlier quantum exponent is only N^(1/12), so the paper’s improvement over Buhrman et al. is a factor of 10 only at a trillion items. Its importance is that it reached the lower bound and introduced a method, not that it changed what a machine could do.",
        "With Portugal’s constants, a billion-item list needs about 2.7 million queries against a billion classical reads, a ratio of about 364. That ratio ignores the cost of each query and of quantum memory, discussed below.",
      ],
    },
    {
      heading: "What grew out of the paper, with the bounds each follow-up states",
      body: [
        "The table lists the results this page checked that build on or bound Ambainis’s algorithm, with the figures as their own pages state them. The exponent column for k = 3 is computed for this page from the published formulas.",
      ],
      table: {
        caption: "Follow-ups to Ambainis’s element distinctness walk, as stated on the pages opened on 29 December 2026 (k = 3 exponents computed for this page)",
        headers: ["Year", "Authors", "Contribution", "Stated bound"],
        rows: [
          ["2000", "Buhrman, Dürr, Heiligman, Høyer, Magniez, Santha, de Wolf", "Block plus Grover, the algorithm Ambainis improved", "O(N^(3/4) log N) comparisons; classical Θ(N log N)"],
          ["2003", "Magniez, Santha, Szegedy", "Triangle finding with a walk inside Grover search, credited to Ambainis’s design", "Õ(n^(13/10)) queries with O(n) qubits"],
          ["2004", "Szegedy", "Quantised walks for any symmetric Markov chain", "Cost of order ℘₀ + (℘₁ + ℘₂)/√(δε)"],
          ["2007", "Magniez, Nayak, Roland, Santha", "Search via quantum walk, the MNRS framework", "S + (1/√ε)((1/√δ)U + C); Johnson graph gap Θ(1/r)"],
          ["2012", "Belovs", "Learning-graph algorithm for k-distinctness", "O(n^(1 − 2^(k−2)/(2^k − 1))) queries; n^0.714 for k = 3"],
          ["2018", "Bun, Kothari, Thaler (as cited by Jeffery and Zur)", "Lower bound for k-distinctness", "Ω(n^(3/4 − 1/(2k))); n^0.583 for k = 3"],
          ["2018", "Portugal", "Optimal walk parameters", "Success 1 − O(r^(−1/k)); about 2.745·N^(2/3) queries for k = 2"],
          ["2020", "Jaques, Schrottenloher", "Gate cost when memory access is linear in memory size", "Ambainis-type walk about N^(4/3) gates, re-tunable to about N"],
          ["2024", "Jeffery, Zur", "Multidimensional quantum walks: time, not just queries", "k-distinctness in time Õ(n^(3/4 − 1/(4(2^k − 1)))); n^(5/7) for k = 3"],
        ],
      },
      after: [
        "Two patterns are visible. For k = 2 nothing has moved since 2003 except constants: the exponent was optimal from the start. For k ≥ 3, the paper’s exponent k/(k + 1), 0.75 for k = 3, was beaten by Belovs’s 5/7 ≈ 0.714, and the lower bound sits at 7/12 ≈ 0.583, so the true answer lies somewhere in between. Jeffery and Zur’s 2024 contribution is not a new query count but a running time that matches Belovs’s query count up to logarithmic factors, which they describe as having been open for about ten years.",
      ],
    },
    {
      heading: "Memory, gates and the quantum RAM assumption",
      body: [
        "Section 6.2 is the paper’s answer to “but how long does it take?”. Ambainis stores S in a hash table with r buckets, using the hash h(i) = ⌊i·r/N⌋ + 1, each bucket holding up to ⌈log N⌉ entries, and pairs it with a skip list ordered by value so that a new value can be compared with its neighbours to detect a collision. The skip-list levels are set by d-wise independent hash functions with d = ⌈4 log₂ N + 1⌉, built from the constructions quoted as Theorems 1 and 2. Each insert or delete takes O(log⁴(N + M)) steps and the memory is O(r log³(N + M)).",
        "These operations must run in superposition and must not leave traces that distinguish two layouts of the same set; that is the uniqueness requirement. They must also be able to address any of the stored cells in one step, which is what “random access quantum memory gates” means in the paper. Under that assumption the total running time is the query count times a polylogarithmic factor.",
        "Without cheap random access the picture changes. Jaques and Schrottenloher’s 2020 analysis of golden collision finding, aimed at the SIKE cryptosystem, assumes that a memory access to R qubits costs Θ(R) gates even with a bucket-brigade layout. In that model they state that an Ambainis-type walk costs about N^(4/3) gates, which re-tuning brings back to about N, and their own low-gate walks reach about N^(6/7) gates with about N^(2/7) memory. They also note that these walks keep Ambainis’s trade-off T² × R = N² between time and memory. Their conclusion is a lowered security estimate for SIKE, not a demonstration that any walk is practical.",
      ],
      bullets: [
        "Queries: what Theorem 3 counts; about 2.7 million at a billion items with Portugal’s constants.",
        "Memory: about r(log M + log N) qubits, about 5.5 × 10⁷ at the same size (computed for this page).",
        "Time with quantum RAM: queries times polylog(N + M) (Section 6.2).",
        "Gates without quantum RAM: much higher, about N^(4/3) for an untuned walk in Jaques and Schrottenloher’s model.",
      ],
    },
    {
      heading: "Common misreadings of the element distinctness result",
      body: [
        "Because the headline number is short, it is often quoted out of context. The points below compare frequent phrasings with what the paper and its follow-ups actually say.",
      ],
      bullets: [
        "“Quantum computers find duplicates in N^(2/3) time.” The paper proves N^(2/3) queries. Time is N^(2/3) only up to polylogarithmic factors and only with fast quantum random-access memory.",
        "“It is a faster form of Grover’s algorithm.” It uses Grover-style rotations, but the speed-up comes from the walk on stored sets. Grover search alone gives about N for this problem.",
        "“The exponent 2/3 holds for finding k equal items.” For k equal items the paper gives k/(k + 1), and for k ≥ 3 that is not optimal.",
        "“The algorithm succeeds with high probability.” The paper proves constant success probability. Portugal’s 2018 reanalysis states that Ambainis’s exact choice of walk length gives about 3/4 asymptotically and that other choices reach close to 1.",
        "“The 2003 preprint, the 2004 FOCS paper and the 2007 journal paper are different results.” They are versions of one result, and the arXiv record was revised up to version 9 in April 2014.",
        "“It was the first quantum walk algorithm.” Walk-based search on the hypercube and on lattices came first, as the paper’s related-work section says. Its novelty was a walk whose vertices carry data read from the input.",
      ],
    },
    {
      heading: "Questions the paper left open, and where they stand",
      body: [
        "The paper closes with three open problems. The first is the time–space trade-off. With memory for r items, the best algorithm uses O(N/√r) queries, but the only lower bound known then was Ω(N^(2/3)) regardless of memory, against a classical picture where Yao’s bound for comparison-based branching programs shows time Ω(N^(2−o(1))/S) for space S. Whether a quantum algorithm with little memory can do better than N/√r was left open, and the site’s element distinctness page tracks the later work on it.",
        "The second is whether N^(k/(k+1)) is optimal for k-distinctness, with only the Ω(N^(2/3)) bound inherited from k = 2, a reduction the acknowledgments credit to Scott Aaronson. The answer is no, by Belovs’s 2012 algorithm, but the exact exponent remains unknown: the table above shows a gap from 0.583 to 0.714 for k = 3. The third asks which graphs a quantum walk can search quickly, and what graph property decides it. Szegedy’s spectral rule and the MNRS framework answered much of this in terms of the gap δ and the marked fraction ε, and later frameworks, such as the electric-network approach and Jeffery and Zur’s multidimensional walks, refine the answer.",
        "One question the paper does not pose, but readers should, is experimental. The 2024 review of quantum walk computing by Qiang, Ma and Song describes implementations on photonic chips, superconducting processors, trapped ions, atoms and NMR, including walks on graphs of hundreds of vertices, and cites Ambainis’s result only as a theoretical algorithm. It describes no experiment on element distinctness, and running one would need a walker that carries stored input data, the feature that makes the algorithm work.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum walk algorithm for element distinctness (Ambainis)",
      url: "https://arxiv.org/abs/quant-ph/0311001",
      publisher: "arXiv (published in SIAM Journal on Computing 37(1), 210–239, 2007)",
      note: "Opened 29 December 2026. Abstract page: title, single author, submitted 1 November 2003, version 9 of 30 April 2014, O(N^(2/3)) against Buhrman et al.’s O(N^(3/4)) and Shi’s lower bound, O(N^(k/(k+1))) for k equal items. The full text at arxiv.org/pdf/quant-ph/0311001 was also read: Waterloo affiliation, Theorems 1–5 and 9, Algorithms 1–3, Lemmas 1–3 with θ_j = (2√j + o(1))/√r, t₂ = ⌈π√r/(3√k)⌉, Section 6 data structures and O(log⁴(N + M)) operations, the uniqueness issue, the open problems and the acknowledgments.",
    },
    {
      title: "Quantum Algorithms for Element Distinctness (Buhrman, Dürr, Heiligman, Høyer, Magniez, Santha, de Wolf)",
      url: "https://arxiv.org/abs/quant-ph/0007016",
      publisher: "arXiv (DOI 10.1137/S0097539702402780)",
      note: "Opened 29 December 2026. Checked the seven authors, submission on 6 July 2000, the O(N^(3/4) log N) comparison bound, the classical Θ(N log N) and the Ω(N^(1/2)) quantum comparison lower bound, and the DOI.",
    },
    {
      title: "Quantum Algorithms for the Triangle Problem (Magniez, Santha, Szegedy)",
      url: "https://arxiv.org/abs/quant-ph/0310134",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked submission on 21 October 2003, the Õ(n^(10/7)) algorithm with O(log n) qubits, the Õ(n^(13/10)) algorithm with O(n) qubits, and its description as using Ambainis’s idea of quantum walks within Grover search.",
    },
    {
      title: "Spectra of Quantized Walks and a √(δε) rule (Szegedy)",
      url: "https://arxiv.org/abs/quant-ph/0401053",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked submission on 10 January 2004, the classical cost O(℘₀ + (℘₁ + ℘₂)/(δε)), the quantum cost O(℘₀ + (℘₁ + ℘₂)/√(δε)), and the reinterpretation of Grover’s and Ambainis’s algorithms as walks with memory.",
    },
    {
      title: "Search via Quantum Walk (Magniez, Nayak, Roland, Santha)",
      url: "https://arxiv.org/pdf/quant-ph/0608026",
      publisher: "arXiv (DOI 10.1137/090745854; preliminary version at STOC 2007)",
      note: "Opened 29 December 2026. Full text read; checked the cost S + (1/√ε)((1/√δ)U + C) of Theorem 3, the statement that Ambainis’s Johnson graph has gap Θ(1/r), the STOC 2007 pages 575–584, and the citations of Ambainis and Szegedy as FOCS 2004, pages 22–31 and 32–41.",
    },
    {
      title: "Learning-Graph-Based Quantum Algorithm for k-distinctness (Belovs)",
      url: "https://arxiv.org/abs/1205.1534",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked submission on 7 May 2012, the bound O(n^(1 − 2^(k−2)/(2^k − 1))) as an improvement on Ambainis’s O(n^(k/(k+1))), and the learning-graph method needing no prior information about the input.",
    },
    {
      title: "Element Distinctness Revisited (Portugal)",
      url: "https://arxiv.org/pdf/1711.11336",
      publisher: "arXiv (LNCC, Brazil)",
      note: "Opened 29 December 2026. Full text read; checked t₁ = (π/4)√r and t₂ = π√r/(2√k) in Theorem 3.1, the total (π²/(4√k) + 1)r + O(r^((k−1)/k)) queries, the statement that Ambainis’s t₂ gives success 3/4 asymptotically, and the reference list entries for SIAM J. Comput. 37(1):210–239 (2007) and J. ACM 51(4):595–605 (2004).",
    },
    {
      title: "Low-gate Quantum Golden Collision Finding (Jaques, Schrottenloher)",
      url: "https://eprint.iacr.org/2020/424",
      publisher: "IACR Cryptology ePrint Archive (Selected Areas in Cryptography 2020)",
      note: "Opened 29 December 2026. Checked the abstract and SAC 2020 listing; the full text at core.ac.uk/download/362229124.pdf was also read for the Θ(R)-gate memory access model, the N^(4/3) gate estimate for an Ambainis-type walk, the N^(6/7) gates with N^(2/7) memory for their walks, the T² × R = N² trade-off and the SIKE conclusion.",
    },
    {
      title: "Multidimensional Quantum Walks, with Application to k-Distinctness (Jeffery, Zur)",
      url: "https://arxiv.org/pdf/2208.13492v3",
      publisher: "arXiv (CWI and QuSoft)",
      note: "Opened 29 December 2026. Full text read; checked the time bound Õ(n^(3/4 − 1/(4(2^k − 1)))) and n^(5/7) for k = 3, Belovs’s query bound, the lower bounds Ω(n^(3/4 − 1/(2k))) of Bun, Kothari and Thaler and Ω(n^(3/4 − 1/(4k))) of Mande, Thaler and Zhu, and the version date 28 August 2024.",
    },
    {
      title: "Review on Quantum Walk Computing: Theory, Implementation, and Application (Qiang, Ma, Song)",
      url: "https://arxiv.org/html/2404.04178v1",
      publisher: "arXiv (2024 review)",
      note: "Opened 29 December 2026. HTML full text read; checked the authors and affiliation, the description of Ambainis’s algorithm as optimal with Θ(N^(2/3)) queries, the platforms covered (photonic, superconducting, trapped ions, atoms, NMR), walks on graphs of up to 400 vertices on a silicon photonic chip, and that no experiment on element distinctness is described.",
    },
  ],
};
