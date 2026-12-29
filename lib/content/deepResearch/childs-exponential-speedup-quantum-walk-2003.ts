import type { DeepProfile } from "../deepTypes";

export const childsExponentialSpeedupQuantumWalk2003Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The oracle model: random names, nine colours and what a query returns",
      body: [
        "Everything in the paper depends on how the graph is handed over, so it is worth being exact. The algorithm never sees G′ₙ. It sees an oracle that accepts a 2n-bit string and, in the classical version of Section IV, returns the names of that vertex’s neighbours together with the colours of the joining edges, or a fixed “no vertex” answer. ENTRANCE’s name is given (the proof takes it to be the all-zero string). Winning means submitting EXIT’s name.",
        "Two choices make the oracle hard to exploit. First, names are 2n bits long although about n + 2 bits would be enough to tell the 2ⁿ⁺² − 2 vertices apart. That makes valid names sparse: a uniformly random string names a vertex with probability (2ⁿ⁺² − 2)/2²ⁿ. Second, the edge colours are random. At every vertex in an even-numbered column the three incident edges get the letters A, B and C in random order, and at every vertex in an odd-numbered column they get the digits 1, 2 and 3 in random order. Each edge joins an even column to an odd one, so it carries one letter and one digit, giving nine colours A1 to C3. No vertex sees the same colour twice, because its three edges already differ in the letter (even column) or the digit (odd column).",
        "The quantum algorithm uses the same oracle in reversible form: for colour c it maps |a, b, r⟩ to |a, b ⊕ v_c(a), r ⊕ f_c(a)⟩, where v_c(a) is the colour-c neighbour and f_c(a) flags a missing edge. The registers hold 2n + 2n + 1 = 4n + 1 qubits. The table shows how sparse the names are at three sizes; the numbers are computed for this page from the paper’s definitions.",
      ],
      table: {
        caption: "Valid vertex names among all 2n-bit strings in G′ₙ, computed for this page on 29 December 2026.",
        headers: ["n", "Vertices 2ⁿ⁺² − 2", "Possible names 2²ⁿ", "Chance a random string is a vertex"],
        rows: [
          ["10", "4,094", "1,048,576", "0.0039"],
          ["20", "4,194,302", "about 1.10 × 10¹²", "3.8 × 10⁻⁶"],
          ["60", "about 4.6 × 10¹⁸", "about 1.33 × 10³⁶", "3.5 × 10⁻¹⁸"],
        ],
      },
      after: [
        "Colours matter only to the quantum algorithm, which needs them to split the Hamiltonian into simple pieces. The authors show they give a classical algorithm nothing, and Appendix B shows that for bipartite graphs such as G′ₙ the colouring can be replaced by a parity bit and an ordering of each vertex’s neighbours.",
      ],
    },
    {
      heading: "Why the leaf-to-leaf graph Gₙ had to be broken",
      body: [
        "The 2001 graph of Childs, Farhi and Gutmann identifies the 2ⁿ leaves of the left tree with those of the right tree. A random walk from the left root needs exponentially many steps to reach the right root, while the quantum walk needs time linear in n. The 2002 paper points out that this is not an algorithmic gap. In Gₙ the shared leaves have degree 2 (one parent on each side) while every other non-root vertex has degree 3, so an explorer can tell when it is standing in the middle column. From there it can walk away from ENTRANCE, and every time it notices that a step has taken it back towards the middle it can retreat and try the other edge. The paper puts the cost of this degree-checking strategy at O(n²) steps.",
        "The random alternating cycle removes the landmark. In G′ₙ each left leaf has one parent and two neighbours on the right, and each right leaf one parent and two neighbours on the left, so leaves have degree 3 like the rest of the interior. Locally the middle looks like any other part of the graph, and the random names carry no direction. A footnote adds a second warning example: the hypercube also has an exponential hitting-time gap for random walks, but Appendix A gives a polynomial classical traversal for it.",
      ],
    },
    {
      heading: "The five games of Section IV, one reduction at a time",
      body: [
        "The lower bound never analyses a classical algorithm directly. It replaces the real problem with easier and easier games until the last one can be bounded by counting. Each lemma says that any algorithm for one game can be turned into an algorithm for the next that wins at least as often, so a bound on Game 5 caps Game 1.",
      ],
      table: {
        caption: "The chain of games in Section IV of Childs et al. (arXiv full text checked 29 December 2026). Wording is ours; t is the number of queries.",
        headers: ["Game", "What changes", "Lemma linking it to the previous game", "Price paid"],
        rows: [
          ["1", "The real problem: random graph, random names, random nine-colouring", "none", "none"],
          ["2", "Only ENTRANCE’s name or names already returned may be queried", "Lemma 4: the new algorithm pretends any unseen name is empty", "At most t(2ⁿ⁺² − 2)/2²ⁿ, the chance of guessing a real name"],
          ["3", "The oracle returns neighbours without colours", "Lemma 5: a connected explorer knows column parity, so it can invent a random colouring itself", "None; the averages over colourings are equal"],
          ["4", "Finding any cycle in the explored subgraph also counts as a win", "Lemma 6: an extra way to win can only help", "None"],
          ["5", "The algorithm outputs a binary tree shape; it is embedded at random and wins if the embedding is improper or reaches EXIT", "Lemma 7: as long as no cycle has appeared, each query just reveals two fresh vertices, which the embedding chooses at random", "None; the success probabilities are equal"],
        ],
      },
      after: [
        "Game 5 is where the classical algorithm loses its intelligence. Until it has closed a cycle, everything it has seen is a tree hanging from ENTRANCE, and the random names mean the two new neighbours of a queried vertex are indistinguishable from any other fresh pair. So all that matters is which vertices it chose to expand, that is, the shape of the tree. The embedding procedure maps the tree’s root to ENTRANCE and, for each internal tree vertex in order, sends its two children to the two graph neighbours other than its parent’s image, in a random order decided by a fair coin. An embedding is improper if two tree vertices land on the same graph vertex, which is exactly the event that the explorer has found a cycle.",
      ],
    },
    {
      heading: "Inside the tree bound: two bad events and where t² comes from",
      body: [
        "The tree lemma (Lemma 8 in the arXiv text) splits columns n + 1 to n + n/2 into 2^(n/2) complete binary subtrees of height n/2 and considers two ways an embedding can win.",
        "Event (i): the embedding reaches column n + n/2. Climbing from the right leaves to that column takes n/2 − 1 consecutive steps away from the middle, and in the right tree each step goes away from the middle only when the coin sends the climbing child to the parent edge, probability 1/2. One climb therefore succeeds with probability 2^(1−n/2). A tree of t vertices has at most t root-to-leaf paths, each with at most t places to start a climb, so a union bound gives t² · 2^(1−n/2).",
        "Event (ii): a cycle closes while the embedding stays left of column n + n/2. Two tree vertices then map to one graph vertex, and their two paths must enter the same height-n/2 subtree. By the way the random cycle is built, the chance of that is at most 2^(n/2)/(2ⁿ − t), which is at most 2 · 2^(−n/2) whenever t ≤ 2^(n−1). There are t(t − 1)/2 pairs, so the cycle probability is below t² · 2^(−n/2). Exiting requires passing column n + n/2 first, so it is covered by event (i).",
        "Adding the two gives 3t² · 2^(−n/2). With t ≤ 2^(n/6), t² ≤ 2^(n/3) and the sum is at most 3 · 2^(n/3 − n/2) = 3 · 2^(−n/6). Theorem 9’s 4 · 2^(−n/6) leaves room for Lemma 4’s guessing term, which is tiny. The table runs this arithmetic at six sizes and shows which term dominates.",
      ],
      table: {
        caption: "The terms of the classical bound at t = 2^(n/6) queries, computed for this page on 29 December 2026 from the formulas in Childs et al.",
        headers: ["n", "Queries t = 2^(n/6)", "Guessing term (Lemma 4)", "Event (i): t² · 2^(1−n/2)", "Event (ii): t² · 2^(−n/2)", "Theorem 9 bound 4 · 2^(−n/6)"],
        rows: [
          ["24", "16", "3.8 × 10⁻⁶", "0.125", "0.0625", "0.25"],
          ["36", "64", "3.7 × 10⁻⁹", "0.0313", "0.0156", "0.0625"],
          ["48", "256", "3.6 × 10⁻¹²", "0.0078", "0.0039", "0.0156"],
          ["60", "1,024", "3.6 × 10⁻¹⁵", "0.00195", "0.00098", "0.0039"],
          ["90", "32,768", "1.1 × 10⁻²²", "6.1 × 10⁻⁵", "3.1 × 10⁻⁵", "1.2 × 10⁻⁴"],
          ["120", "1,048,576", "3.2 × 10⁻³⁰", "1.9 × 10⁻⁶", "9.5 × 10⁻⁷", "3.8 × 10⁻⁶"],
        ],
      },
      after: [
        "Two things stand out. The guessing term is negligible at every size, so the 2n-bit names do their job with huge room to spare. And event (i), reaching deep into the right tree, costs twice as much in the bound as closing a cycle, yet both are union bounds with t² factors. The exponent n/6 comes from requiring t² · 2^(−n/2) to be small; it says nothing about where classical algorithms really start to succeed.",
      ],
    },
    {
      heading: "Worked example 1: one embedded path, column by column",
      body: [
        "Take the simplest tree a classical explorer could build: keep querying one newly revealed vertex at a time, always extending the same route. In Game 5 the route becomes a non-backtracking walk on G′ₙ whose turns are fair coins. Its column position is an exact Markov chain if we remember which way the last step went. In the left half (columns 1 to n) a vertex has one edge back and two forward: arriving from behind, both choices go forward; arriving from ahead, the coin picks forward or back. In the right half (columns n + 1 to 2n) a vertex has two edges back towards the middle and one forward towards EXIT: arriving from behind, the coin picks; arriving from ahead, both choices go back.",
        "Trace it at n = 20. The first 20 steps are forced: the path runs straight down the left tree and reaches a left leaf with certainty, and step 21 takes it to a right leaf. From there EXIT is 20 columns away and each step needs heads, so the earliest arrival, at step 41, has probability 2^(−20) ≈ 9.54 × 10⁻⁷. Any tail turns the path round, and it then slides deterministically back to the right leaves and onto a left leaf, where the next coin decides whether it climbs into the left tree or crosses back. The table gives the exact chain probabilities, computed for this page, next to the single-path version of event (i).",
      ],
      table: {
        caption: "One randomly embedded path in G′₂₀, exact Markov-chain probabilities computed for this page on 29 December 2026. Column 30 is n + n/2. “Back at ENTRANCE” means the path closed a cycle through the root.",
        headers: ["Path length L", "Reached column 30", "Single-path bound L · 2^(1−n/2)", "Reached EXIT", "Back at ENTRANCE"],
        rows: [
          ["50", "0.0076", "0.098", "2.1 × 10⁻⁶", "1.8 × 10⁻⁶"],
          ["100", "0.0237", "0.195", "1.0 × 10⁻⁵", "9.7 × 10⁻⁶"],
          ["1,000", "0.273", "1.95 (says nothing)", "1.53 × 10⁻⁴", "1.53 × 10⁻⁴"],
          ["10,000", "0.961", "19.5 (says nothing)", "1.58 × 10⁻³", "1.58 × 10⁻³"],
        ],
      },
      code: {
        caption: "The column chain for one embedded path. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: 41 P(EXIT) = 9.537e-07 P(back at ENTRANCE) = 0.000e+00 / 100 P(EXIT) = 1.007e-05 P(back at ENTRANCE) = 9.749e-06 / 1000 P(EXIT) = 1.531e-04 P(back at ENTRANCE) = 1.528e-04 / 10000 P(EXIT) = 1.581e-03 P(back at ENTRANCE) = 1.581e-03.",
        lines: [
          "import numpy as np",
          "def path_chain(n):                    # column process of one randomly embedded path in G'_n",
          "    S = {(j, d): k for k, (j, d) in enumerate((j, d) for j in range(1, 2*n+1) for d in (0, 1))}",
          "    ENT, EXIT = len(S), len(S) + 1    # d = 0: arrived moving right, d = 1: arrived moving left",
          "    P = np.zeros((len(S) + 2, len(S) + 2)); P[ENT, ENT] = P[EXIT, EXIT] = 1",
          "    def to(s, j, k, p): P[s, ENT if k == 0 else EXIT if k == 2*n+1 else S[(k, int(k < j))]] += p",
          "    for (j, d), s in S.items():",
          "        if j <= n:                    # left half: one edge back (j-1), two forward (j+1)",
          "            if d == 0: to(s, j, j+1, 1.0)",
          "            else: to(s, j, j+1, 0.5); to(s, j, j-1, 0.5)",
          "        else:                         # right half: two edges back (j-1), one forward (j+1)",
          "            if d == 0: to(s, j, j-1, 0.5); to(s, j, j+1, 0.5)",
          "            else: to(s, j, j-1, 1.0)",
          "    return P, S, ENT, EXIT",
          "n = 20",
          "P, S, ENT, EXIT = path_chain(n)",
          "x = np.zeros(len(P)); x[S[(1, 0)]] = 1.0",
          "for step in range(1, 10001):",
          "    if step in (41, 100, 1000, 10000):",
          "        print(step, f\"P(EXIT) = {x[EXIT]:.3e}\", f\"P(back at ENTRANCE) = {x[ENT]:.3e}\")",
          "    x = x @ P",
        ],
      },
      after: [
        "Three lessons come out of the numbers. Reaching column n + n/2 is not rare for a long path (27% within 1,000 steps), which is why the proof needs t ≤ 2^(n/6) to keep event (i) small; the event is a convenient bad event, not a near-win. Reaching EXIT is far rarer, growing roughly in proportion to L · 2^(−n). And returning to ENTRANCE, which closes a cycle and wins Game 4, is almost exactly as likely as reaching EXIT, because the graph looks the same from both roots. The chain ignores the other ways a path can close a cycle near the middle; the next example puts them back by using real graphs.",
      ],
    },
    {
      heading: "Worked example 2: playing Game 5 on real graphs G′₁₆ and G′₂₀",
      body: [
        "For a full check we built G′₁₆ (262,142 vertices) and G′₂₀ (4,194,302 vertices) with random alternating cycles, exactly as Section II describes, and played Game 5 with a caterpillar tree: q spine vertices are expanded one after another along a single route, each also exposing one side vertex, for 2q + 1 tree vertices in all. This is the tree that a depth-first explorer making q queries produces. For each q we ran 4,000 random embeddings, drawing a new random cycle every 100 embeddings, and counted a win when two tree vertices landed on the same graph vertex or one landed on EXIT. These are illustrative sizes chosen for this page, run with NumPy’s random generator and a fixed seed.",
        "A balanced tree is useless here, for a reason the embedding makes plain: a complete binary tree of depth below n is embedded entirely inside the left tree, where every image is distinct, so it can never win. Depth is what a classical explorer needs, and the caterpillar spends all its queries on depth.",
      ],
      table: {
        caption: "Game 5 with a caterpillar tree, 4,000 random embeddings per row, computed for this page on 29 December 2026. ± is one standard error. Almost every win was a cycle; EXIT was reached 7 times in these 28,000 runs.",
        headers: ["Graph", "Queries q", "Wins (fraction)", "q²/2ⁿ", "Wins ÷ (q²/2ⁿ)", "Lemma 8’s raw bound 3t² · 2^(−n/2), t = 2q + 1"],
        rows: [
          ["G′₁₆", "32", "0.0018 ± 0.0007", "0.0156", "0.12", "49.5"],
          ["G′₁₆", "64", "0.0088 ± 0.0015", "0.0625", "0.14", "195"],
          ["G′₁₆", "128", "0.0435 ± 0.0032", "0.25", "0.17", "774"],
          ["G′₂₀", "64", "0.0008 ± 0.0004", "0.0039", "0.20", "48.8"],
          ["G′₂₀", "128", "0.0027 ± 0.0008", "0.0156", "0.17", "194"],
          ["G′₂₀", "256", "0.0130 ± 0.0018", "0.0625", "0.21", "771"],
          ["G′₂₀", "512", "0.0455 ± 0.0033", "0.25", "0.18", "3,078"],
        ],
      },
      after: [
        "The win rate grows like q² and shrinks like 2ⁿ, with a ratio between 0.12 and 0.21 at both sizes. That is birthday-paradox behaviour: the route spends most of its time among the roughly 2ⁿ vertices near the middle, and a revisit becomes likely once about 2^(n/2) of them have been seen. Read against Theorem 9, the gap is wide. At n = 20 the theorem speaks only about 2^(20/6) ≈ 10 queries and caps success at about 0.40; the caterpillar needs 512 queries to reach a 4.6% win rate in the easiest game of the chain, and the raw tree bound is far above 1 at every row. One strategy is not all strategies, so this does not prove anything about the true threshold, but it matches the Θ̃(2^(n/2)) classical query complexity that Carolan and coauthors state in 2026.",
      ],
    },
    {
      heading: "Sharper exponents since 2002, on both sides",
      body: [
        "The 2002 exponents were never meant to be tight, and later papers moved both of them. On the classical side, Fenner and Zhang’s note doubles the exponent by a more direct count of improper embeddings that does not need the height-n/2 subtrees, and says it also handles some cases the original argument neglected. On the quantum side the question changed from reaching EXIT to recording a route. The table collects the statements, with the query count each one names at n = 60, computed for this page.",
      ],
      table: {
        caption: "Bounds for the welded-trees problem from the sources opened for this page. Θ̃ hides logarithmic factors.",
        headers: ["Year", "Source", "Model and task", "Statement", "At n = 60"],
        rows: [
          ["2002", "Childs et al., Theorem 3", "Quantum, find EXIT", "poly(n) queries; success above (1 − ε)/(2n) per run", "Walk time up to 1.3 × 10⁷ with ε = 1/2"],
          ["2002", "Childs et al., Theorem 9", "Classical, find EXIT", "2^(n/6) queries succeed with probability at most 4 · 2^(−n/6)", "1,024 queries, success at most 0.0039"],
          ["2003", "Fenner and Zhang", "Classical, find EXIT", "2^(n/3) queries succeed with probability at most O(n · 2^(−n/3))", "1,048,576 queries covered"],
          ["2022", "Childs, Coudron and Gilani", "Quantum, find a path", "Algorithms that keep connected label sets containing ENTRANCE cannot do it efficiently", "Restricted class only"],
          ["2026", "Carolan, Childs, Coudron, Gilani, Miloschewsky and Podder", "Quantum, find a path", "Θ̃(2^(n/3)) queries for constant success", "About 10⁶ queries up to log factors"],
          ["2026", "Carolan et al., stating earlier work", "Classical, find EXIT or a path", "Θ̃(2^(n/2)) queries", "About 1.07 × 10⁹ queries up to log factors"],
        ],
      },
      after: [
        "Carolan and coauthors prove that a q-query quantum algorithm outputs an entrance-to-exit path with probability O(q/2^(n/3) + n · q³/2ⁿ), and they match it with an algorithm that finds collisions between paths grown from the two roots. They describe the gap between reaching EXIT and naming a route as an algorithmic analogue of wave–particle duality. Their graphs come from their own sampling distribution, so the statement is about that distribution.",
      ],
    },
    {
      heading: "Reception, and what the paper is often misquoted as saying",
      body: [
        "The paper became the standard reference for exponential speedups by quantum walk. Venegas-Andraca’s 2012 review “Quantum walks: a comprehensive review” calls it the most successful quantum algorithm based on a continuous quantum walk known so far, and describes it as traversing, in polynomial time, trees with exponentially many vertices that a classical algorithm would need exponential time to cross. Its methods travelled further than its problem: the colour-split simulation of an oracle-given Hamiltonian, the reduction of a symmetric walk to a line with a defect, and the chain-of-games lower bound all reappear in later work.",
        "The two clearest descendants change the setting rather than the graph. Childs’s 2008 universality paper turns scattering on graphs into a full model of quantum computation. Babbush, Berry, Kothari, Somma and Wiebe (2023) attach a unit mass to every vertex of a glued-trees network and a unit spring to every edge, with extra springs tying both roots to a wall, and inherit the 2^(Ω(n)) classical lower bound for their coupled-oscillator problem from this paper; they state that finding concrete applications meeting their conditions is a next step.",
      ],
      bullets: [
        "Misquote: “quantum walks search graphs exponentially faster.” The paper solves one traversal problem on one built family; for finding marked vertices walks give at most quadratic gains.",
        "Misquote: “no classical computer can solve it in less than exponential time, proven for 2^(n/6).” The 2^(n/6) is a proof artefact; Theorem 9 is a bound on success probability for a stated query budget, and later work raised the exponent.",
        "Misquote: “the quantum walk finds the route.” It finds EXIT’s name only, and naming a route is exponentially hard even quantumly.",
        "Misquote: “it was shown on hardware.” The 2019 photonic chips of Shi, Tang and coauthors implement the reduced (2n + 2)-site chain for depths up to 16, reporting for depth 2 a measured hitting efficiency of 0.76 against 0.82 in theory and 0.044 for a classical walk; no oracle is involved.",
        "Misquote: “it breaks a practical problem.” It is an oracle separation, which the authors read as a new kind of oracle relative to which BQP differs from BPP.",
      ],
    },
    {
      heading: "Questions the authors left open, and where they stand in December 2026",
      body: [
        "Section V raises three points. The first, whether a quantum computer can output a path and not only the exit, is now answered in the query model by Carolan and coauthors: not efficiently. The second, whether walks on uncoloured graphs can be implemented by other techniques, is partly covered by the paper’s own Appendix B for bipartite graphs. The third, whether quantum walks can solve other hard problems efficiently, remains open, and the version most readers care about is a problem not stated relative to an oracle. Babbush and coauthors’ oscillator result comes closest, because with efficient circuits in place of oracles their problem is BQP-complete, but it does not yet come with an application that meets its conditions.",
        "For a reader judging a new claim of an exponential speedup by quantum walk, this paper supplies the checklist: is the input a black box or written out; is the classical comparison every algorithm or only a random walk; does the answer need a route or only an endpoint; and does a demonstration query an oracle or simulate a chain whose exponential part symmetry has already removed?",
      ],
    },
  ],
  refs: [
    { title: "Exponential algorithmic speedup by quantum walk", url: "https://arxiv.org/abs/quant-ph/0209131", publisher: "arXiv quant-ph/0209131, A. M. Childs, R. Cleve, E. Deotto, E. Farhi, S. Gutmann, D. A. Spielman (v1 24 September 2002, v2 25 October 2002); STOC 2003", note: "Opened 29 December 2026. Abstract page for title, authors, version dates and DOI 10.1145/780542.780552. Also opened the full text at arxiv.org/pdf/quant-ph/0209131 and checked the affiliations, the Section I survey of Fourier-based speedups and earlier walks, the Section II construction of G′ₙ, the 2n-bit names and colour oracle, the O(n²) degree strategy for Gₙ, Section III B (registers, swap in O(n) gates, H as a sum over colours, Lie–Trotter), Section III C (column states, transmission 8 sin²p/(1 + 8 sin²p), Lemma 2, Theorem 3, the n^(−1/3) remark), Section IV (nine colours, Games 1 to 5, Lemmas 4 to 8 with the t² · 2^(1−n/2) and t² · 2^(−n/2) terms, Theorem 9), Section V and the absence of numerical simulations." },
    { title: "An example of the difference between quantum and classical random walks", url: "https://arxiv.org/abs/quant-ph/0103020", publisher: "arXiv quant-ph/0103020, A. M. Childs, E. Farhi, S. Gutmann (6 March 2001)", note: "Opened 29 December 2026. Abstract page: general definition of quantum walks on graphs and a simple graph on which propagation between one pair of nodes is exponentially faster than classically; DOI 10.1023/A:1019609420309." },
    { title: "Quantum computation and decision trees", url: "https://arxiv.org/abs/quant-ph/9706062", publisher: "arXiv quant-ph/9706062, E. Farhi, S. Gutmann; Physical Review A 58, 915 (DOI 10.1103/PhysRevA.58.915)", note: "Opened 29 December 2026. Abstract page: quantum evolution on decision trees, exponential classical random-walk examples that other classical methods solve in polynomial time; submitted 27 June 1997, v2 20 March 1998." },
    { title: "A note on the classical lower bound for a quantum walk algorithm", url: "https://arxiv.org/pdf/quant-ph/0312230", publisher: "arXiv quant-ph/0312230, S. A. Fenner, Y. Zhang (submitted 31 December 2003)", note: "Opened 29 December 2026. Full text: Theorem 1.2, at most 2^(n/3) queries succeed with probability O(n · 2^(−n/3)), compared with Theorem 1.1 of Childs et al.; direct count of improper embeddings without height-n/2 subtrees; statement that some cases the original proof neglected are covered; the original tree lemma cited as Lemma 10 of the conference version." },
    { title: "Universal computation by quantum walk", url: "https://arxiv.org/abs/0806.1972", publisher: "arXiv 0806.1972, A. M. Childs (12 June 2008); Physical Review Letters 102, 180501 (DOI 10.1103/PhysRevLett.102.180501)", note: "Opened 29 December 2026. Abstract page: universality with a sparse 0/1 adjacency Hamiltonian of a low-degree graph, quantum walk as a universal primitive, gates implemented by scattering." },
    { title: "Exponential quantum speedup in simulating coupled classical oscillators (full text)", url: "https://arxiv.org/pdf/2303.13012", publisher: "arXiv 2303.13012, R. Babbush, D. W. Berry, R. Kothari, R. D. Somma, N. Wiebe; Physical Review X 13, 041041 (DOI 10.1103/PhysRevX.13.041041)", note: "Opened 29 December 2026. Abstract page v3 and full text: 2ⁿ coupled oscillators at cost polynomial in n, BQP-completeness with efficient circuit oracles, Section VI A and Appendix B mapping of the glued-trees graph to unit masses and springs with wall springs at both roots, 2^(Ω(n)) classical lower bound from the original glued-trees problem, and the statement that identifying applications is an important next step." },
    { title: "Quantum fast hitting on glued trees mapped on a photonic chip (full text)", url: "https://arxiv.org/pdf/1907.12539", publisher: "arXiv 1907.12539, Z.-Y. Shi, H. Tang, Z. Feng and coauthors (29 July 2019)", note: "Opened 29 December 2026. Abstract page and full text: the reduced (2n + 2)-waveguide column chain rather than the full tree, depths 2 to 16, branching rates 2 to 5, measured 0.76 at 15.5 mm against 0.82 theory and 0.044 classical for depth 2 and branching 2, classical efficiency falling as B⁻ⁿ, no oracle." },
    { title: "Quantum algorithms and the power of forgetting", url: "https://arxiv.org/abs/2211.12447", publisher: "arXiv 2211.12447, A. M. Childs, M. Coudron, A. S. Gilani (22 November 2022); ITCS 2023 (DOI 10.4230/LIPIcs.ITCS.2023.37)", note: "Opened 29 December 2026. Abstract page: algorithms that keep connected sets of labels containing ENTRANCE and query only those cannot find an ENTRANCE-to-EXIT path; the lesson that some quantum algorithms must forget their path." },
    { title: "Algorithmic wave-particle duality: pathfinding in welded trees is hard (full text)", url: "https://arxiv.org/pdf/2611.05912", publisher: "arXiv 2611.05912, J. Carolan, A. M. Childs, M. Coudron, A. S. Gilani, D. Miloschewsky, S. Podder (5 November 2026)", note: "Opened 29 December 2026. Abstract page and full text: quantum query complexity of path finding Θ̃(2^(n/3)), Theorem 1.1 success O(q/2^(n/3) + n · q³/2ⁿ), matching collision-finding algorithm, wave–particle duality framing, and the statement that classical exit finding and path finding both need Θ̃(2^(n/2)) queries, citing Fenner and Zhang and others." },
    { title: "Quantum walks: a comprehensive review", url: "https://arxiv.org/abs/1201.4780", publisher: "arXiv 1201.4780, S. E. Venegas-Andraca (v2 27 July 2012); DOI 10.1007/s11128-012-0432-5", note: "Opened 29 December 2026. Abstract page for scope and dates, and the full text at arxiv.org/pdf/1201.4780, Section 3, where the glued-trees algorithm is called the most successful continuous-walk algorithm known so far and described as a polynomial-time traversal of trees with exponentially many vertices." },
  ],
};
