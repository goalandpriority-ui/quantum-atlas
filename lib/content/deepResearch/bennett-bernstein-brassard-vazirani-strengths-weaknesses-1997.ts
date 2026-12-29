import type { DeepProfile } from "../deepTypes";

export const bennettBernsteinBrassardVaziraniStrengthsWeaknesses1997Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Theorem 3.5 word by word: random oracle, probability 1, o(2^(n/2))",
      body: [
        "The main theorem has three qualifiers, and each one does work. First, relative to an oracle: every machine in the statement has access to the same black box A, and the language it must decide is defined from A. Second, a random oracle: A is a uniformly random length-preserving function, so for each length n, each of the 2ⁿ strings of that length is sent to a uniformly random string of the same length, independently. Third, with probability 1: the set of oracles for which the conclusion fails has probability zero.",
        "The language is L_A = {y : some x has A(x) = y}, the set of strings that have a preimage. It is in NP relative to A, because a preimage x is a short certificate that anyone can check with one query. The theorem says that no bounded-error quantum machine that runs in time T(n) = o(2^(n/2)) decides L_A, except on a set of oracles of probability zero. The notation o(2^(n/2)) means that T(n)/2^(n/2) tends to zero as n grows, so a machine running in time 2^(n/2)/1000 is covered for large n, while one running in time 2^(n/2)/20 sits right at the edge the proof uses.",
        "The proof only ever looks at one input per length, the all-ones string 1ⁿ. Deciding whether 1ⁿ has a preimage under a random function is the same as searching an unstructured list of 2ⁿ entries for one entry equal to 1ⁿ. That is why the theorem is read as a search lower bound: N = 2ⁿ items, order √N = 2^(n/2) queries needed.",
        "The probability-1 form comes from a standard step. For one fixed machine, the proof shows a failure probability of at least 1/8 on the input 1ⁿ, and the oracle’s values at different lengths are independent, so the chance that the machine is correct at every length is zero. There are only countably many machines, and a countable union of probability-zero sets still has probability zero.",
      ],
    },
    {
      heading: "Query magnitude as a budget: T units of weight spread over 2ⁿ strings",
      body: [
        "Picture a table with one row per time step and one column per string. In row t, column y, write the query magnitude q_y at that step: the total squared amplitude of the configurations that are about to query y. Because the state at each step is a unit vector, each row adds up to at most 1. With T rows, the whole table adds up to at most T. This is the budget.",
        "A string is heavy if its column adds up to at least ε²/(2T). Since the total budget is T, at most T ÷ (ε²/(2T)) = 2T²/ε² strings can be heavy. This is Corollary 3.4. The other strings are light, and Theorem 3.3 says that changing the oracle at a single light string moves the final state by at most ε.",
        "The argument only bites when 2T²/ε² is smaller than the number of strings. A small example shows the boundary. Take N = 16 strings, T = 3 queries and ε = 0.5. The heavy threshold is ε²/(2T) = 0.25/6 ≈ 0.0417. An algorithm that spreads its queries evenly puts 1/16 on each string per step, so 3/16 = 0.1875 per column, above the threshold: every string is heavy. The corollary’s cap is 2 × 9/0.25 = 72 heavy strings, more than the 16 that exist. So the argument forbids nothing here, and rightly so, because Grover’s algorithm does find the marked item among 16 with three queries.",
        "Now scale up. With N = 2³⁰ = 1,073,741,824 strings and the same ε = 0.5, a machine with T = 1,000 queries has at most 2 × 10⁶/0.25 = 8,000,000 heavy strings, about 0.75% of all strings. For more than 99% of hiding places, the machine’s final state with the marked item there is within 0.5 of its final state with no marked item. These numbers were chosen for this page to show the scale; the paper itself proves the asymptotic statement.",
      ],
    },
    {
      heading: "Worked example: sixteen items and how far one query can push the state",
      body: [
        "The hybrid argument says each query can move the state only by an amount tied to the weight it puts on the changed string. Here that is made exact for Grover’s algorithm on N = 16 items, with a sign-flip oracle that multiplies the amplitude of the marked item y by −1.",
        "Compare two runs. In the empty run no item is marked, so the oracle does nothing; the diffusion step 2|s⟩⟨s| − I leaves the uniform state |s⟩ unchanged, and the state never moves. In the marked run, item y is marked. In the empty run the amplitude on y is 1/4 at every step, so the query magnitude on y is 1/16 = 0.0625 per step.",
        "Swapping the empty oracle for the marked one at a step changes the state by the vector −2 × (1/4)|y⟩, whose length is 2 × 1/4 = 0.5. Unitary steps never stretch an error vector, so after T steps the two runs can be at most T × 0.5 apart. For a sign-flip oracle the error per changed query is twice the amplitude on y, a factor of 2 that only changes constants in the paper’s theorem.",
        "Grover’s algorithm turns the state through an angle 2θ per iteration, where sin θ = 1/4, so θ ≈ 0.2527 radians. After T iterations the distance from |s⟩ is the chord 2 sin(Tθ). The table puts the actual distance next to the budget.",
      ],
      table: {
        caption: "Grover on N = 16 with one marked item: distance between the marked run and the empty run, against the hybrid budget T × 2/√N (computed for this page in NumPy)",
        headers: ["Queries T", "Actual distance 2 sin(Tθ)", "Hybrid budget T × 0.5", "Success probability sin²((2T + 1)θ)"],
        rows: [
          ["1", "0.5000", "0.5", "0.4727"],
          ["2", "0.9682", "1.0", "0.9084"],
          ["3", "1.3750", "1.5", "0.9613"],
          ["4", "1.6944", "2.0", "0.5817"],
        ],
      },
      after: [
        "Two facts stand out. Grover uses almost the whole budget: after one query the distance equals the bound exactly, and after three it is 1.375 against 1.5. That is why Grover is close to optimal. The success probability falls after three queries because the rotation overshoots, which matches the usual recommended count of three iterations for N = 16.",
        "To succeed, the marked run must end far from the empty run for every possible position of y, not just one. Summing the squared distances over all 16 positions, Grover reaches 16 × 1.375² = 30.25 after three queries, under the ceiling 4T² = 36 that the per-query budget allows. Zalka writes this ceiling as Σ_y ‖φ_T^y − φ_T‖² ≤ 4T², and it is the form in which the hybrid argument is usually used today.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Prints, for each number of queries, the query magnitude on y in the empty run, the distance between the two runs, the hybrid budget and the success probability.",
        lines: [
          "import numpy as np",
          "N, y = 16, 5                       # 16 items, marked item y = 5",
          "s = np.ones(N) / np.sqrt(N)        # uniform start state",
          "D = 2 * np.outer(s, s) - np.eye(N) # Grover diffusion",
          "O = np.eye(N); O[y, y] = -1        # sign-flip oracle marking y",
          "empty, marked = s.copy(), s.copy() # run with no marked item vs y marked",
          "for T in range(1, 5):",
          "    q = empty[y] ** 2              # query magnitude on y at this step",
          "    marked = D @ (O @ marked)",
          "    empty = D @ empty              # empty oracle: state never moves",
          "    gap = np.linalg.norm(marked - empty)",
          "    bound = T * 2 / np.sqrt(N)     # hybrid bound: 2*sqrt(q) per query",
          "    print(T, f'q_y={q:.4f}', f'distance={gap:.4f}',",
          "          f'bound={bound:.4f}', f'P(y)={marked[y]**2:.4f}')",
          "# output:",
          "# 1 q_y=0.0625 distance=0.5000 bound=0.5000 P(y)=0.4727",
          "# 2 q_y=0.0625 distance=0.9682 bound=1.0000 P(y)=0.9084",
          "# 3 q_y=0.0625 distance=1.3750 bound=1.5000 P(y)=0.9613",
          "# 4 q_y=0.0625 distance=1.6944 bound=2.0000 P(y)=0.5817",
        ],
      },
    },
    {
      heading: "Tracing the constants 1/13, 338 and 1/8 in the proof of Theorem 3.5",
      body: [
        "The proof of Theorem 3.5 fixes concrete constants, and following them shows how the pieces fit. It assumes the machine runs in time T(n) ≤ 2^(n/2)/20, which holds for large n whenever T(n) = o(2^(n/2)). It sets ε = 1/13.",
        "Corollary 3.4 then caps the heavy strings at 2T²/ε² = 2 × 169 × T² = 338T². With T at most 2^(n/2)/20, T² is at most 2ⁿ/400, so the heavy strings number at most 338/400 = 84.5% of all 2ⁿ strings. At least 15.5% of strings are light, and changing the oracle at any light string moves the final state by at most 1/13.",
        "Theorem 3.1 converts distance into probability: states within ε give outcome probabilities within 4ε. Here 4/13 ≈ 0.308. A bounded-error machine must accept members with probability at least 2/3 and reject non-members with probability at least 2/3, so its acceptance probability must jump by more than 1/3 when the answer flips. Because 0.308 is less than 1/3, the machine cannot tell the two oracles apart well enough. The choice of 1/13 is the simple fraction that makes 4ε fall just below 1/3.",
        "The final step is a counting argument over oracles in which 1ⁿ has no preimage, each paired with versions where a single light string is redirected to 1ⁿ. Since each such pair forces an error on one side, the paper concludes that the machine fails on 1ⁿ with probability at least 1/8 over the random oracle.",
      ],
      table: {
        caption: "The proof’s constants at two sizes: largest query count allowed by T ≤ 2^(n/2)/20, the cap 338T² on heavy strings, and that cap as a share of 2ⁿ (computed for this page; the formulas are from the paper)",
        headers: ["n", "Strings 2ⁿ", "Largest T allowed", "Heavy-string cap 338T²", "Cap as share of 2ⁿ"],
        rows: [
          ["30", "1,073,741,824", "1,638", "906,868,872", "84.46%"],
          ["40", "1,099,511,627,776", "52,428", "929,058,972,192", "84.50%"],
        ],
      },
    },
    {
      heading: "From order √N to (π/4)√N: how later papers tightened the budget",
      body: [
        "BBBV prove that order √N queries are necessary but do not try for the best constant. Boyer, Brassard, Høyer and Tapp, in a preprint posted in May 1996 and cited by BBBV, already gave a lower bound which, in their abstract’s words, puts Grover’s algorithm nearly within a factor 2 of optimal in table probes. Zalka then proved that Grover is exactly optimal.",
        "Zalka’s paper starts from the hybrid ceiling Σ_y ‖φ_T^y − φ_T‖² ≤ 4T² and adds an inequality that links this sum to the success probability p. If each of the N runs must reveal its marked item with probability p, the sum must be at least 2N − 2√(Np) − 2√(N(N − 1)(1 − p)). Putting the two together gives a minimum T, and for p = 1 it tends to √(N/2) ≈ 0.707√N, as Zalka notes. Grover uses about (π/4)√N ≈ 0.785√N. Zalka closes that roughly 10% gap with a sharper geometric argument showing that the best algorithm spaces its states evenly along an arc, which Grover does.",
        "The table runs the combined inequality for a few sizes, using Grover’s own success probability at its recommended iteration count, so the comparison is like for like.",
      ],
      table: {
        caption: "Minimum queries implied by the hybrid ceiling 4T² and Zalka’s probability inequality, against Grover’s iteration count at the same success probability (computed for this page)",
        headers: ["N", "Grover iterations ⌊π/(4θ)⌋", "Grover success probability", "Minimum T from the two inequalities", "√(N/2)", "Classical average N/2"],
        rows: [
          ["16", "3", "0.9613", "2.12, so at least 3", "2.8", "8"],
          ["256", "12", "0.99995", "10.91, so at least 11", "11.3", "128"],
          ["4,096", "50", "0.99995", "44.73, so at least 45", "45.3", "2,048"],
          ["65,536", "201", "0.99999", "180.35, so at least 181", "181.0", "32,768"],
          ["16,777,216", "3,216", "above 0.9999999", "2,895.61, so at least 2,896", "2,896.3", "8,388,608"],
        ],
      },
      after: [
        "At N = 16 the simple bound already matches Grover: three queries are needed and three are used. For large N the simple bound settles at about 90% of Grover’s count (√(N/2) divided by (π/4)√N is 0.900), and Zalka’s sharper argument removes the rest.",
        "Zalka also treats parallel machines. With S quantum computers querying side by side for T steps, the ceiling becomes S × 4T², so the time saving is only a factor √S, the same as giving each machine its own 1/S share of the list. For N = 2²⁰ and S = 16 the simple bound drops from about 724 to about 181 rounds of queries, computed for this page.",
      ],
    },
    {
      heading: "The permutation oracle, NP ∩ coNP and the unexplained exponent 1/3",
      body: [
        "Theorem 3.6 asks a harder question. If the oracle is a random permutation, every string has exactly one preimage, so finding a preimage always succeeds classically by brute force, and the language L_A = {y : the first bit of A⁻¹(y) is 1} lies in NP ∩ coNP. Problems in NP ∩ coNP are, in a sense, the most structured part of NP, and factoring sits there, so the authors wanted to know whether quantum machines can invert permutations in general.",
        "The answer they prove is no, below time 2^(n/3). Changing one value of a permutation is not possible on its own, because the result would not be a permutation, so the proof swaps two values at a time and treats the oracle as a random walk of such swaps. Its constants are T(n) ≤ 2^(n/3)/100, an expected distance below 1/50, a Markov-inequality step giving probability at least 3/4 that the distance is at most 2/25, and an acceptance gap at most 8/25 = 0.32, again just under 1/3.",
        "The exponent 1/3 makes the bound weaker in practice. For n = 60 the allowed time T ≤ 2^20/100 is only about 10,486 queries, while 2^(n/2) = 2³⁰ is over a billion. The authors say the 1/3 may not be fundamental and that 1/2 may hold. Ambainis’s 2000 adversary paper later proved an Ω(√N) lower bound for inverting a permutation, the order 2^(n/2) that BBBV suspected, for the closely related inversion task.",
        "The corollary that follows is a cryptographic one. A random permutation is easy to compute, one query, but by Theorem 3.6 exponentially hard to invert even with a quantum computer. So, relative to a random permutation oracle, quantum one-way permutations exist. That is a statement about a model, not evidence that any concrete function used in cryptography is safe.",
      ],
    },
    {
      heading: "Clean subroutines: why a paper about limits also proves BQP^BQP = BQP",
      body: [
        "The title promises strengths as well as weaknesses, and Section 4 supplies one. A quantum subroutine is only useful inside a larger quantum algorithm if its output can interfere with other branches. If the subroutine leaves its scratch work on the tape, branches that differ only in that scratch work no longer interfere, and the outer algorithm breaks.",
        "The authors first boost a bounded-error machine by running it k = b·log(1/ε) times and taking a majority vote, which pushes the error below ε at a cost of a factor polynomial in log(1/ε) and independent of the input length (Theorem 4.13). They then clear the scratch work so that the final state is almost entirely the input and the one-bit answer (Theorem 4.14). The reference list includes Bennett’s 1973 paper on reversible computation, the source of the compute, copy and uncompute pattern for clearing scratch work, and the oracle section of the paper already uses a second query to uncompute an answer bit.",
        "Corollary 4.15, BQP^BQP = BQP, follows: a quantum polynomial-time algorithm that can call any BQP procedure as a free subroutine can be simulated by an ordinary BQP algorithm. It also supports the oracle model the rest of the paper uses, in which a quantum machine queries a black box on a superposition and gets a clean superposition of answers back.",
      ],
    },
    {
      heading: "Quantum query lower bounds after 1997: methods and milestones",
      body: [
        "The hybrid argument was the first general way to prove that a quantum algorithm needs many queries. Later methods extended it to problems where it gives weak or no bounds. The table lists the steps this page draws on, each from the source opened for this page.",
      ],
      table: {
        caption: "Follow-up results on quantum search limits, with what each source states (dates as shown on each opened page)",
        headers: ["Year", "Authors", "Result", "Source"],
        rows: [
          ["1996 (preprint)", "Boyer, Brassard, Høyer, Tapp", "Exact Grover success formula; lower bound putting Grover nearly within a factor 2 of optimal", "arXiv quant-ph/9605034; Fortschritte der Physik 46 (1998)"],
          ["1997", "Bennett, Bernstein, Brassard, Vazirani", "Order 2^(n/2) quantum time needed for NP relative to a random oracle; 2^(n/3) for permutations", "SIAM Journal on Computing 26(5)"],
          ["1997 (preprint)", "Zalka", "Grover optimal for any success probability; about (π/4)√N queries for near-certain success; parallel gain only √S", "arXiv quant-ph/9711070; Physical Review A 60"],
          ["1998 (preprint)", "Beals, Buhrman, Cleve, Mosca, de Wolf", "Polynomial method: T quantum queries for a total function imply an exact classical algorithm with O(T⁶) queries", "arXiv quant-ph/9802049"],
          ["2000 (preprint)", "Ambainis", "Quantum adversary method; Ω(√N) for AND of ORs and for inverting a permutation", "arXiv quant-ph/0002066"],
          ["2017", "Figgatt et al.", "Three-qubit Grover on trapped ions: average success 38.9% (one marked item, Boolean oracle) against 25% classical", "arXiv 1703.10535; DOI 10.1038/s41467-017-01904-7"],
          ["2021", "Babbush et al.", "Quadratic speed-ups estimated not to give advantage on early fault-tolerant hardware", "arXiv 2011.04149; PRX Quantum 2"],
          ["2022", "Raz, Tal", "Oracle relative to which BQP is not contained in the polynomial hierarchy", "Journal of the ACM 69(4)"],
        ],
      },
      after: [
        "The Figgatt experiment shows how far real hardware sits from the clean query picture. For one marked item among 8, one ideal Grover iteration succeeds with probability 78.1% by the authors’ figure; their machine reached 38.9% with Boolean oracles and 43.7% with phase oracles, above the 25% of one classical query plus a guess. With two marked items the ideal is 100% and they measured 67.9% and 75.3%, against a classical 46.4% (13/28). These are the authors’ reported values for a 2017 device.",
        "The Babbush estimate makes the same point at scale. Assuming a surface-code Toffoli gate of about 170 microseconds, an oracle of only 100 Toffolis takes about 17 milliseconds, while a classical processor evaluates a comparable step in tens of nanoseconds. On their assumptions, a quadratic speed-up beats a single classical core only after about 2.4 hours of running, and against a thousand cores only after about 100 days.",
      ],
    },
    {
      heading: "What the paper is often said to show, and what it shows",
      body: [
        "The paper is cited so often that its claim gets stretched in both directions. These are the common versions next to what the text says.",
      ],
      bullets: [
        "Said: quantum computers cannot solve NP-complete problems. Shown: no black-box quantum algorithm can beat order 2^(n/2) relative to a random oracle. The authors state that NP ⊆ BQP is not ruled out.",
        "Said: the paper proves Grover’s algorithm optimal. Shown: optimal up to a constant factor. The exact optimality, including the π/4, is Zalka’s later result.",
        "Said: BBBV came first and Grover matched it. Shown: Grover’s 1996 algorithm came first; BBBV cite it as recent work and use it to show their bound is tight.",
        "Said: quantum computers give at most a quadratic speed-up. Shown: this is about unstructured search. Shor’s algorithms, which the paper discusses in its introduction, give much larger gains by using structure.",
        "Said: the bound means quantum search is useless. Shown: a quadratic gain in queries is proved possible and proved to be the limit; whether it pays off on hardware is a separate engineering question.",
        "Said: the result is about searching a stored database. Shown: the oracle is any black-box function. The database wording comes from the title of Grover’s paper; the bound applies just as well when each query is a circuit that checks a candidate solution.",
      ],
    },
    {
      heading: "Open questions the paper named, and where they stand",
      body: [
        "Does NP ⊆ BQP? The paper leaves this open, and it remains open, since a proof either way in the unrelativised world would settle questions such as P versus NP or need entirely new techniques. What the paper gives is a barrier: any proof that NP ⊆ BQP must use something about the problem beyond black-box access.",
        "Is the 1/3 in Theorem 3.6 needed? The authors guessed 1/2 might hold. Ambainis’s adversary method later gave order √N for inverting a permutation, matching the guess for that task.",
        "Is BQP inside BPP^NP? The authors say it is unclear. Raz and Tal’s 2022 oracle, relative to which BQP is not in the polynomial hierarchy, implies that no relativising proof can put BQP inside BPP^NP, since BPP^NP sits inside that hierarchy. The unrelativised question is still open.",
        "The authors also conjecture that recursive Fourier sampling, a problem from Bernstein and Vazirani’s earlier work, is not in the unrelativised polynomial hierarchy. That conjecture, like the others about real classes, has no proof.",
      ],
    },
  ],
  refs: [
    { title: "Strengths and Weaknesses of Quantum Computing", url: "https://arxiv.org/abs/quant-ph/9701001", publisher: "C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, arXiv:quant-ph/9701001 (1997)", note: "Opened 29 December 2026. Abstract page: title, the four authors, submission date 1 January 1997 (single version), DOI 10.1137/S0097539796300933 and the abstract’s o(2^(n/2)) and o(2^(n/3)) statements. Also read the full text at arxiv.org/pdf/quant-ph/9701001: affiliations, the 12 December 1996 date, the query rule x∘b to x∘(b ⊕ A(x)), Definition 3.2, Theorems 3.1, 3.3, 3.5 and 3.6 with the constants 1/13, 338T², 2^(n/2)/20, 2^(n/3)/100, 1/50, 2/25, 8/25 and 1/8, Corollaries 3.4 and 3.7, Theorems 4.13 and 4.14, Corollary 4.15, the statement that NP ⊆ BQP is not ruled out, the open questions, and the 17 references including Grover (STOC 1996), Bennett (1973) and Bennett and Gill (1981)." },
    { title: "Strengths and Weaknesses of Quantum Computing (publication record)", url: "https://scilit.com/publications/7fca383f4830db8bf4216909b77df9c7", publisher: "Scilit bibliographic record", note: "Opened 29 December 2026. Checked the journal details: SIAM Journal on Computing volume 26, issue 5, pages 1510–1523, published 1 October 1997, and the DOI." },
    { title: "Tight bounds on quantum searching", url: "https://arxiv.org/abs/quant-ph/9605034", publisher: "M. Boyer, G. Brassard, P. Høyer, A. Tapp, arXiv:quant-ph/9605034 (1996)", note: "Opened 29 December 2026. Abstract page: submitted 23 May 1996, DOI pointing to Fortschritte der Physik 46(4–5), 1998, and the abstract’s claims of a closed-form success formula, handling of many solutions and a lower bound putting Grover nearly within a factor 2 of optimal." },
    { title: "Grover’s quantum searching algorithm is optimal", url: "https://arxiv.org/pdf/quant-ph/9711070", publisher: "C. Zalka, arXiv:quant-ph/9711070 (1997, revised 1999); Physical Review A 60", note: "Opened 29 December 2026. Read the full text: the ceiling Σ_y ‖φ_T^y − φ_T‖² ≤ 4T², the success-probability inequality 2N − 2√(Np) − 2√(N(N − 1)(1 − p)), the asymptotic √(N/2) remark, the geometric sharpening, the parallel bound S·4T², and the success formula sin²(Tφ + φ/2). Abstract page details (submitted 26 November 1997, v2 2 December 1999, DOI 10.1103/PhysRevA.60.2746) checked on arxiv.org/abs/quant-ph/9711070." },
    { title: "Quantum Lower Bounds by Polynomials", url: "https://arxiv.org/abs/quant-ph/9802049", publisher: "R. Beals, H. Buhrman, R. Cleve, M. Mosca, R. de Wolf, arXiv:quant-ph/9802049 (1998)", note: "Opened 29 December 2026. Abstract page: authors, submission date 18 February 1998, and the abstract’s statement that a bounded-error T-query quantum algorithm for a total function gives an exact classical algorithm with O(T⁶) queries." },
    { title: "Quantum lower bounds by quantum arguments", url: "https://arxiv.org/abs/quant-ph/0002066", publisher: "A. Ambainis, arXiv:quant-ph/0002066 (2000)", note: "Opened 29 December 2026. Abstract page: submitted 24 February 2000, the quantum adversary idea of running the algorithm on a superposition of inputs, and the new Ω(√N) bounds for AND of ORs and for inverting a permutation." },
    { title: "Complete 3-Qubit Grover Search on a Programmable Quantum Computer", url: "https://arxiv.org/pdf/1703.10535", publisher: "C. Figgatt, D. Maslov, K. A. Landsman, N. M. Linke, S. Debnath, C. Monroe, arXiv:1703.10535 (2017); DOI 10.1038/s41467-017-01904-7", note: "Opened 29 December 2026. Read the full text: five-ion ytterbium machine, one iteration per search, theoretical 78.1% and 100%, measured 38.9% and 43.7% (one marked item) and 67.9% and 75.3% (two marked items), classical comparisons 25% and 46.4%." },
    { title: "Quantum algorithms: an overview", url: "https://arxiv.org/pdf/1511.04206", publisher: "A. Montanaro, arXiv:1511.04206 (2015); npj Quantum Information", note: "Opened 29 December 2026. Read the full text: the O(√N) search speed-up and its application to NP problems with O(2^(m/2) poly(m)) time, the statement attributed to Zalka that Grover cannot be improved by even one query, amplitude amplification, and that the survey does not claim efficient quantum algorithms for NP-complete problems." },
    { title: "Focus beyond quadratic speedups for error-corrected quantum advantage", url: "https://arxiv.org/pdf/2011.04149", publisher: "R. Babbush, J. McClean, M. Newman, C. Gidney, S. Boixo, H. Neven, arXiv:2011.04149 (2020); PRX Quantum 2", note: "Opened 29 December 2026. Read the full text: surface-code assumptions (about 1 µs rounds, Toffoli about 170 µs), the generic break-even estimates of about 2.4 hours for one classical core and about 100 days for a thousand cores, and the conclusion that quadratic speed-ups need large error-correction improvements." },
    { title: "Oracle Separation of BQP and PH", url: "https://collaborate.princeton.edu/en/publications/oracle-separation-of-bqp-and-ph-2/", publisher: "R. Raz and A. Tal, Journal of the ACM 69(4), article 30 (2022); Princeton University publication record", note: "Opened 29 December 2026. Checked the authors, journal, volume, issue and article number, publication date 31 August 2022, DOI 10.1145/3530258, and the abstract’s statement of an oracle relative to which BQP is not contained in PH." },
  ],
};
