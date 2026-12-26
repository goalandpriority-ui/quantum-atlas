import type { DeepProfile } from "../deepTypes";

export const quantumBacktracking: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "What Montanaro’s backtracking paper actually proves",
      body: [
        "Montanaro’s paper works in a black-box model. The input is a predicate P that maps a partial assignment to true, false or indeterminate, and a heuristic h that names the next variable to branch on. A partial assignment is valid if P does not return false. The tree has the empty assignment as its root; each valid, indeterminate node has one child for each value of the variable h chooses; nodes where P is true or false are leaves. A node is marked if P is true there. Cost is counted in evaluations of P and h, and the paper shows each walk step needs O(1) of them plus O(1) auxiliary operations.",
        "The walk lives on the vertices of the tree. With A the nodes at even distance from the root and B those at odd distance, the diffusion at an unmarked non-root node x is D_x = I − 2|ψ_x⟩⟨ψ_x| with |ψ_x⟩ proportional to |x⟩ plus the sum of its children; at a marked node D_x = I; at the root |ψ_r⟩ is proportional to |r⟩ + √n times the sum of its children. Then R_A is the direct sum of D_x over A, and R_B is |r⟩⟨r| plus the direct sum over B. The full text states that this is the special case of Belovs’s electrical-network walk where the graph is a tree.",
        "Two lemmas carry the proof. If a marked node x₀ exists, the vector √n|r⟩ plus the alternating-sign sum of the nodes on the path to x₀ is left unchanged by R_B·R_A. Its squared length is n + ℓ(x₀) ≤ 2n, so the root’s normalised overlap with it is at least 1/√2 and phase estimation returns eigenvalue 1 with probability at least 1/2. If no node is marked, an effective-spectral-gap argument shows that the part of |r⟩ on eigenphases below χ has length at most χ·√(T·n), so with precision of order 1/√(T·n) phase estimation returns 1 with probability at most 1/4.",
      ],
      table: {
        caption: "Main statements in Montanaro’s arXiv 1509.02374 (full text dated 5 January 2016, opened 26 December 2026); T is a bound on the tree size, n on its depth, δ the failure probability",
        headers: ["Task", "Bound stated in the paper", "Condition"],
        rows: [
          ["Detect whether a marked node exists", "Phase estimation to precision β/√(T·n), repeated ⌈γ log(1/δ)⌉ times, accept if at least 3K/8 runs read 1", "β and γ universal constants"],
          ["Find a marked node (Theorem 2)", "O(√T·n^(3/2)·log n·log(1/δ)) evaluations of P and h", "O(1) children per node, poly(n) space"],
          ["Find a unique marked node (Theorem 2)", "O(√(T·n)·log³ n·log(1/δ)) evaluations", "Exactly one solution promised"],
          ["Find all k marked nodes", "O(k·√T·n^(3/2)·log n·log(k/δ))", "Repeated search"],
          ["Unknown T", "Double a guess from T = 1 for O(n) rounds, adding a log n factor", "Per-round failure O(1/n²)"],
          ["Lower bound (Section 5)", "Ω(√T) queries to find a marked node", "General trees"],
        ],
      },
      after: [
        "Section 4 of the paper adds an average-case result: for random 3-SAT drawn from a specially weighted distribution over clause counts, the quantum algorithm’s expected cost is polynomial in n while the classical backtracker’s expected cost is Ω(2^(0.094n)). The gap comes from rare instances with huge trees, whose cost the square root tames; it is a statement about the same backtracking algorithm, not about all classical solvers.",
      ],
    },
    {
      heading: "The 4-queens search tree, counted node by node",
      body: [
        "The worked example uses the 4-queens puzzle because its tree is small enough to write down yet has the features that matter: pruning at several depths, failing leaves at every level from 2 to 4, and more than one solution. The backtracking rule places a queen in row 1, then row 2, and so on, always trying columns 1 to 4; P is false as soon as two placed queens share a column or a diagonal and true when four non-attacking queens are placed. A full brute-force list would have 4⁴ = 256 placements; the tree has 61 nodes. The counts below were computed for this page by enumeration.",
      ],
      table: {
        caption: "Nodes of the 4-queens backtracking tree by depth (computed for this page on 26 December 2026 with Python 3.13 and NumPy 2.5.3)",
        headers: ["Depth (queens placed)", "Undecided nodes (P indeterminate)", "Failing leaves (P false)", "Solutions (P true)", "Total"],
        rows: [
          ["0", "1", "0", "0", "1"],
          ["1", "4", "0", "0", "4"],
          ["2", "6", "10", "0", "16"],
          ["3", "4", "20", "0", "24"],
          ["4", "0", "14", "2", "16"],
          ["All", "15", "44", "2", "61"],
        ],
      },
      after: [
        "Every undecided node has exactly 4 children, so the tree size follows from the 15 undecided nodes: 1 + 4 × 15 = 61. The solutions are (2, 4, 1, 3) and (3, 1, 4, 2), where the k-th number is the column of the queen in row k. A depth-first classical search that tries columns in order evaluates P on 27 nodes before it reaches (2, 4, 1, 3), which is 44.3% of the tree; to count all solutions or to prove that none exist it must evaluate all 61. The basic quantum algorithm is priced against the second figure, because its √(T·n) cost does not shrink when a solution happens to sit early in the classical search order.",
      ],
    },
    {
      heading: "Eigenvalue signature of the 61-node walk, with and without solutions",
      body: [
        "The walk operator R_B·R_A was built as a 61 × 61 orthogonal matrix exactly as in Montanaro’s definition, with weight √4 = 2 on the root’s four children. The root state was then expanded in an orthonormal eigenbasis (a complex Schur decomposition, since the eigenvalue 1 is repeated when two nodes are marked) and the probability that ideal m-bit phase estimation reads the all-zero outcome was computed from the standard Fejér kernel, sin²(2^m·θ/2)/(4^m·sin²(θ/2)) for an eigenphase θ.",
        "Three cases were run: no node marked, as for a variant of the puzzle with no solutions; only (2, 4, 1, 3) marked; and both solutions marked. The first is a control on the same tree, so the only difference between the rows below is the marking.",
      ],
      table: {
        caption: "Root-state weight on eigenvalue 1 and probability of reading phase 0 for m-bit phase estimation on the 4-queens walk (computed for this page on 26 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1)",
        headers: ["Marked nodes", "Weight on eigenvalue 1", "Nearest other eigenphase with weight", "m = 4", "m = 5", "m = 6", "m = 7", "m = 8"],
        rows: [
          ["None", "0.0000", "0.1236 rad (weight 0.459)", "0.6566", "0.1985", "0.0311", "0.0147", "0.00005"],
          ["(2, 4, 1, 3) only", "0.5000", "0.1802 rad (weight 0.207)", "0.6967", "0.5035", "0.5031", "0.5023", "0.5006"],
          ["Both solutions", "0.6667", "0.2283 rad (weight 0.120)", "0.7354", "0.6712", "0.6700", "0.6676", "0.6669"],
        ],
      },
      code: {
        caption: "walk4q.py: builds the 4-queens walk and prints the eigenvalue-1 weight and the 6-bit acceptance probability. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3, SciPy 1.18.1. Output: T=61 no marks: weight on eigenvalue 1 = 0.0000, P(read 0) = 0.0311; T=61 both solutions marked: weight on eigenvalue 1 = 0.6667, P(read 0) = 0.6700",
        lines: [
          "import numpy as np, math",
          "from scipy.linalg import schur",
          "n = 4",
          "ok = lambda x: all(x[i] != x[j] and abs(x[i]-x[j]) != j-i for i in range(len(x)) for j in range(i+1, len(x)))",
          "nodes, kids, q = [], {}, [()]",
          "while q:                                   # breadth-first list of the backtracking tree",
          "    x = q.pop(0); nodes.append(x)",
          "    kids[x] = [] if (not ok(x) or len(x) == n) else [x + (c,) for c in range(1, n+1)]",
          "    q += kids[x]",
          "ix = {x: i for i, x in enumerate(nodes)}; N = len(nodes)",
          "def walk(marked):",
          "    RA, RB = np.eye(N), np.zeros((N, N)); RB[0, 0] = 1",
          "    for x in nodes:",
          "        blk = [x] + kids[x]; R = RA if len(x) % 2 == 0 else RB",
          "        psi = np.array([1.0] + [math.sqrt(n) if x == () else 1.0] * len(kids[x]))",
          "        D = np.eye(len(blk)) if x in marked else np.eye(len(blk)) - 2*np.outer(psi, psi)/(psi @ psi)",
          "        R[np.ix_([ix[y] for y in blk], [ix[y] for y in blk])] = D",
          "    return RB @ RA",
          "sols = {x for x in nodes if len(x) == n and ok(x)}",
          "for name, mk in [(\"no marks\", set()), (\"both solutions marked\", sols)]:",
          "    S, Z = schur(walk(mk).astype(complex), output=\"complex\")  # orthonormal eigenbasis",
          "    c = np.abs(Z.conj()[0])**2; th = np.angle(np.diag(S)); M = 64                # 6-bit phase estimation",
          "    acc = sum(ci if abs(t) < 1e-9 else ci*math.sin(M*t/2)**2/(M*math.sin(t/2))**2 for t, ci in zip(th, c))",
          "    print(f\"T={N} {name}: weight on eigenvalue 1 = {c[abs(th) < 1e-9].sum():.4f}, P(read 0) = {acc:.4f}\")",
        ],
      },
      after: [
        "Three things can be read off. First, the single-solution weight is exactly 4/8 = 0.5, Montanaro’s n/(n + ℓ) with n = 4 and the solution at depth ℓ = 4; a check that the path vector is a fixed point of R_B·R_A returned true. Second, the weights follow n/(n + R), where R is the effective resistance from the root to the marked set with every edge a unit resistor: one path of length 4 gives R = 4, two parallel paths give R = 2 and 4/6 = 0.6667, and marking the depth-3 node (2, 4, 1) instead gives R = 3 and 4/7 = 0.5714, which the computation also returned. This is the quantity Jarret and Wan later put in place of n.",
        "Third, too little precision fails. At m = 4 the bins are 2π/16 ≈ 0.39 radians wide and the unmarked tree reads 0 with probability 0.66, almost as often as the marked one. From m = 6 on, the bin width 0.098 radians is below the 0.1236-radian gap and the false-acceptance rate drops to 3%. At this size Montanaro’s bound χ·√(T·n) exceeds 1 for every χ ≥ 1/√244 ≈ 0.064, so the useful gap here comes from the actual spectrum, not from the lemma, which only becomes informative for larger trees.",
      ],
    },
    {
      heading: "Finding a placement: the descent from root to solution",
      body: [
        "Detection only says yes or no. To produce a placement, Montanaro’s search runs detection on the subtree below each child of the current node, moves into a child that reports a solution, and repeats. A child that is a failing leaf needs no walk: one evaluation of P settles it. The table traces one descent on the 4-queens tree, with the 6-bit acceptance probability computed for each subtree’s own walk, using its own depth bound in the root weight.",
      ],
      table: {
        caption: "Subtree-by-subtree descent to (2, 4, 1, 3), computed for this page on 26 December 2026 (ideal phase estimation, m = 6; a failing leaf is checked with one call to P)",
        headers: ["Level", "Subtree root", "Subtree size", "Remaining depth", "Contains a solution", "P(read 0), m = 6"],
        rows: [
          ["1", "(1)", "17", "3", "No", "0.0071"],
          ["1", "(2)", "13", "3", "Yes", "0.5004"],
          ["2", "(2, 1), (2, 2), (2, 3)", "1 each", "2", "No (P false)", "not needed"],
          ["2", "(2, 4)", "9", "2", "Yes", "0.5004"],
          ["3", "(2, 4, 1)", "5", "1", "Yes", "0.5000"],
          ["4", "(2, 4, 1, 3)", "1", "0", "Is the solution", "P true"],
        ],
      },
      after: [
        "Every subtree that contains a single solution at its full remaining depth shows the same weight 1/2 on eigenvalue 1, because the ratio n/(n + ℓ) is 1/2 whenever the solution sits at depth ℓ = n. The empty subtree under (1) is rejected even more clearly than the full unmarked tree, because it is smaller and its gap is wider. In general each level costs up to (number of children − 1) detections, each repeated O(log n) times to keep the overall failure probability bounded across n levels, which is where the extra n and log n in Theorem 2 come from.",
      ],
    },
    {
      heading: "When the square root beats the tree: overheads on n-queens trees",
      body: [
        "The headline √T hides polynomial factors that dominate at small sizes. The table below counts exact n-queens backtracking trees (same rule as above, computed for this page) and compares T with two quantum cost proxies: Montanaro’s search bound with constants dropped, √T·n^(3/2)·log₂ n, and the explicit detection bound of at most 2528·√(T·n) controlled uses of R_B·R_A that Campbell, Khurana and Montanaro derived (constants K = 79 and b = 1/32 in their analysis). Both proxies are illustrations of scaling, not run times.",
      ],
      table: {
        caption: "n-queens backtracking trees against quantum cost proxies (tree sizes and solution counts computed for this page on 26 December 2026; the constant 2528 is from Campbell, Khurana and Montanaro, 2019)",
        headers: ["n", "Tree size T", "Solutions", "√T", "√T·n^(3/2)·log₂ n", "2528·√(T·n)", "T divided by the search proxy"],
        rows: [
          ["4", "61", "2", "7.8", "125", "3.95 × 10⁴", "0.49"],
          ["5", "221", "10", "14.9", "386", "8.40 × 10⁴", "0.57"],
          ["6", "895", "4", "29.9", "1,137", "1.85 × 10⁵", "0.79"],
          ["7", "3,585", "40", "59.9", "3,113", "4.00 × 10⁵", "1.15"],
          ["8", "15,721", "92", "125.4", "8,511", "8.97 × 10⁵", "1.85"],
          ["9", "72,379", "352", "269.0", "23,026", "2.04 × 10⁶", "3.14"],
          ["10", "348,151", "724", "590.0", "61,983", "4.72 × 10⁶", "5.62"],
        ],
      },
      after: [
        "Setting the proxies equal to T gives the break-even sizes. The search proxy beats T only when T > n³·(log₂ n)², which is 256 nodes at depth 4, about 4.6 × 10³ at depth 8 and about 4.4 × 10⁷ at depth 100. The explicit detection constant needs T > 2528²·n, about 2.6 × 10⁷ nodes at depth 4 and 6.4 × 10⁸ at depth 100, before even counting the cost of one walk step against one classical node evaluation. This is why the published estimates only find speedups for trees of 10¹¹ nodes and more.",
      ],
    },
    {
      heading: "Improvements: unknown tree size, effective resistance and branch-and-bound",
      body: [
        "Ambainis and Kokainis (arXiv 1704.06774, April 2017) attacked the need to know T. Their quantum algorithm estimates the size of a tree of depth at most n to within a factor 1 ± δ in Õ(√(n·T)) steps, and the same idea extends to directed acyclic graphs. With it, a classical backtracking algorithm that examines T nodes, possibly stopping early, becomes a quantum algorithm running in Õ(√T·n^(3/2)) time. They also obtain O(T^(1/2 + o(1))) for evaluating AND-OR formulas of size T discovered by local exploration, which connects backtracking to the game-tree evaluation covered on the NAND-tree page.",
        "Jarret and Wan (arXiv 1711.05295) tuned the walk to the tree’s effective resistance R instead of its depth. Their detection bound is O(√(T·R)·log(1/δ)), with R between max(1/k, 1/d_root) and n for k marked nodes, and their search finds a solution in Õ(√(T·R_max)). When there are polynomially many solutions they report a gain over Montanaro of roughly a factor n, and about n^(3/2) when every subtree has resistance O(log n); in the Grover-like case of a root joined directly to N leaves they recover O(√(N/k)). They do not claim an exponential improvement.",
        "Montanaro’s 2019 branch-and-bound paper generalises the walk from yes/no leaves to costs. Nodes carry integer lower bounds that never decrease down the tree; T_min is the size of the tree cut at the optimal cost. Using Ambainis–Kokainis size estimation inside a binary search over cost thresholds, the quantum algorithm finds an optimal solution with about √T_min times polynomial factors in the depth and log c_max. For the Sherrington–Kirkpatrick spin glass he proves that a classical branch-and-bound tree exceeds 2^(0.451n) nodes with probability at most 0.01 for large n, giving a quantum bound of O(2^(0.226n)) on those instances, against 2^(n/2) for Grover over all spin configurations.",
      ],
      table: {
        caption: "Scaling of the Sherrington–Kirkpatrick bounds in Montanaro’s branch-and-bound paper, evaluated at sample sizes for this page (exponents from the paper; values computed on 26 December 2026, constants and polynomial factors omitted)",
        headers: ["Spins n", "Classical bound 2^(0.451n)", "Quantum bound 2^(0.226n)", "Grover 2^(n/2)"],
        rows: [
          ["50", "6.1 × 10⁶", "2.5 × 10³", "3.4 × 10⁷"],
          ["100", "3.8 × 10¹³", "6.4 × 10⁶", "1.1 × 10¹⁵"],
          ["200", "1.4 × 10²⁷", "4.0 × 10¹³", "1.3 × 10³⁰"],
        ],
      },
      after: [
        "Montanaro is explicit that the 0.451 exponent is a proven upper bound that may not be tight, that depth-first runs up to n = 50 suggest a tree closer to 2^(0.371n), and that a detailed overhead analysis would be needed to show a practical advantage.",
      ],
    },
    {
      heading: "Fault-tolerant cost: the Campbell, Khurana and Montanaro estimates",
      body: [
        "Campbell, Khurana and Montanaro (Quantum 3, 167, 2019) costed Grover search and quantum backtracking for random k-SAT and random graph colouring, compiled to the surface code with magic-state factories. They defined three hardware regimes and asked how large an instance a quantum computer could solve in one day, and how that compares with a classical desktop running a leading solver: DSATUR for colouring (random graphs with edge probability 0.5) and Maple LCM Dist for SAT. Their backtracking analysis uses the detection algorithm, which needs an upper bound on T; finding a solution would add further overhead.",
      ],
      table: {
        caption: "Backtracking for graph colouring in Campbell, Khurana and Montanaro’s Tables 1 and 6 (authors’ reported values; full text of arXiv 1810.05582 opened 26 December 2026)",
        headers: ["Regime", "Gate error", "Surface-code cycle", "Largest n in one day", "Total T-depth", "Factory qubits", "Speedup over desktop DSATUR"],
        rows: [
          ["Realistic", "10⁻³", "200 ns", "113", "1.70 × 10¹²", "6.29 × 10¹³", "7.25"],
          ["Plausible", "10⁻⁴", "20 ns", "128", "1.53 × 10¹³", "9.26 × 10¹²", "5.17 × 10²"],
          ["Optimistic", "10⁻⁵", "2 ns", "144", "1.62 × 10¹⁴", "3.59 × 10¹²", "4.16 × 10⁴"],
        ],
      },
      after: [
        "For 12-SAT the same paper reports largest sizes of 55, 63 and 72 variables and backtracking speedups of 15, 392 and 1.16 × 10⁴ over Maple LCM Dist; for 14-SAT, plain Grover search reaches speedups of 1.62 × 10³, 1.73 × 10⁴ and 1.83 × 10⁵, beating backtracking at one-day sizes because backtracking’s lower-order terms are heavier. Their fitted median DSATUR tree is 2^(0.40n − 7.43) nodes, which this page evaluates at 2.3 × 10¹¹ nodes for n = 113 and 1.3 × 10¹⁵ for n = 144, and the authors fit about 2.5 microseconds of desktop time per node.",
        "The decisive caveat is decoding. Assuming a near-linear-time surface-code decoder taking 440 microseconds per 5,000-qubit round on a CPU, the authors estimate that one CPU can keep up with only about 2 qubits at a 200 ns cycle, and they conclude that the classical processing needed for decoding removes the quantum advantage in every regime, even with ASIC decoders. They also note physical qubit counts of over 10¹² and in some cases over 10¹³.",
      ],
    },
    {
      heading: "Structured SAT and a modern solver: Brehm and Weggemans (2024)",
      body: [
        "Brehm and Weggemans (arXiv 2412.13274, December 2024) repeated the comparison with two changes: random k-SAT instances with a tunable amount of community structure β, closer to industrial instances, and the 2023 SAT competition winner SBVA-CaDiCaL (CaDiCaL alone for k ≥ 4) as the classical baseline. They tightened the detection constant from 2528 to 26 at failure probability 1/10, set δ = 1/1000, and counted T-count and T-depth for detection, search and Grover.",
      ],
      table: {
        caption: "Scaling exponents of cost for 11-SAT reported by Brehm and Weggemans in their Table 3 (T-count; smaller is better; authors’ reported values)",
        headers: ["Structure β", "Classical CaDiCaL", "Quantum detection", "Quantum search", "Grover"],
        rows: [
          ["0.5 (high structure)", "0.0804", "0.282", "0.366", "0.509"],
          ["2", "0.432", "0.368", "0.461", "0.511"],
          ["3", "0.507", "0.394", "0.46", "0.513"],
          ["∞ (no structure)", "0.563", "0.424", "0.514", "0.509"],
        ],
      },
      after: [
        "With strong structure the classical solver scales far better than any quantum method. With little structure the detection exponent is lower than the classical one, but the crossover is remote: at β = 2 and a quantum T-gate time of 10⁻⁷ seconds they report a crossover after about three millennia. Within one day, classical wins almost everywhere, Grover wins only on the least structured instances when T-depth is the cost, and no quantum method wins when T-count is the cost. They state that quantum backtracking search achieves no relevant speedup in any regime they considered, and that the later Jarret–Wan, Ambainis–Kokainis and Piddock improvements are unlikely to change this.",
      ],
    },
    {
      heading: "Implementations so far: compiled circuits on simulators",
      body: [
        "Martiel and Remaud of Atos Quantum R&D (arXiv 1908.11291, August 2019) gave a space-efficient circuit for Montanaro’s walk, with a predicate that uses a quantum counter of about log(m + 1) qubits instead of one work qubit per constraint, and circuits for R_A and R_B. They emulated graph colouring on the Atos Quantum Learning Machine for random graphs of 10 to 20 vertices, compared three static variable orders (maximum degree did best), and reported that low phase-estimation precision made the algorithm likely to fail, the same effect as the m = 4 column above. They report no hardware run and no concrete total gate counts.",
        "Seidel and co-authors at Fraunhofer FOKUS, with a Purdue co-author, implemented the algorithm in the Qrisp framework (arXiv 2402.10060, February 2024, revised September 2024) and applied it to 4 × 4 Sudoku encoded as graph colouring. Their abstract states that a controlled diffuser for a binary tree of depth n needs 6n + 14 CX gates. They ran phase estimation at precision 2⁻³ on IBM’s matrix-product-state simulator and recovered valid solutions for every puzzle with up to 9 empty cells using 10,000 shots.",
      ],
      table: {
        caption: "Circuit sizes for one phase-estimation run on 4 × 4 Sudoku, transpiled to U3 and CX gates (Seidel et al., arXiv 2402.10060; authors’ reported values, simulator only)",
        headers: ["Empty cells", "Qubits", "CX gates", "Depth"],
        rows: [
          ["1", "15", "1,157", "1,396"],
          ["3", "29", "2,977", "1,979"],
          ["5", "46", "4,629", "2,266"],
          ["7", "66", "7,303", "2,980"],
          ["9", "91", "10,901", "3,968"],
        ],
      },
      after: [
        "None of the sources opened for this page reports quantum backtracking on physical quantum hardware. Circuits with thousands of CX gates in sequence are beyond what current devices run without error correction, so these works test correctness and compilation, not speed.",
      ],
    },
    {
      heading: "Open problems and how to judge a quantum backtracking claim",
      body: [
        "Several questions remain open in the sources reviewed. The depth factor between √(T·n) for detection and √T·n^(3/2) for search may be reducible; Montanaro’s branch-and-bound paper notes it might shrink by up to a factor of the depth. Practical classical solvers learn clauses and restart, which changes the tree as they go, and no quantum version of conflict-driven clause learning with a matching speedup is known from these sources. And the constant factors, a few thousand in the 2019 analysis and 26 to about 172 in the 2024 one, still leave break-even far away.",
      ],
      bullets: [
        "Ask what is being sped up: the same backtracking algorithm, a modern CDCL solver, or brute force. Montanaro’s exponential average-case gap is against the same backtracker on a special distribution.",
        "Check detection against search: published cost tables usually price detection, and search adds a factor of order n.",
        "Look for constants and decoding: a √T bound with constants dropped says nothing about break-even; the 2019 estimates lose their advantage once decoding is priced.",
        "Distinguish simulation from hardware: a compiled circuit on an emulator, such as the 91-qubit Sudoku run, shows correctness, not speed.",
        "Watch the instance family: random unstructured instances favour quantum methods far more than structured ones, as Brehm and Weggemans’s β = 0.5 row shows.",
      ],
    },
  ],
  refs: [
    { title: "Quantum walk speedup of backtracking algorithms", url: "https://arxiv.org/pdf/1509.02374", publisher: "arXiv PDF (A. Montanaro, University of Bristol)", note: "Opened 26 December 2026. Full text dated 5 January 2016: the definitions of P, h, R_A, R_B and the √n root weight, the marked-case path vector with squared norm n + ℓ, the effective-spectral-gap bound χ·√(T·n), Algorithm 2 with the 3K/8 rule, Theorem 2 search and unique-solution bounds, unknown T by doubling, the Ω(√T) lower bound, the 3-SAT average-case separation and the statement that the walk is Belovs’s walk on a tree. The arXiv abstract page (v2) gave the 8 September 2015 submission and 4 January 2016 revision dates." },
    { title: "Quantum-Walk Speedup of Backtracking Algorithms", url: "https://toc.cs.uchicago.edu/articles/v014a015/", publisher: "Theory of Computing, volume 14, article 15 (2018)", note: "Opened 26 December 2026. Journal page: published 3 December 2018 (received 2 December 2016), pages 1–24, DOI 10.4086/toc.2018.v014a015, and the abstract’s O(√T·n^(3/2)·log n) bound and DPLL application." },
    { title: "Quantum walks and electric networks", url: "https://www.arxiv.org/abs/1302.3143", publisher: "arXiv (A. Belovs)", note: "Opened 26 December 2026. Abstract page: submitted 13 February 2013; detection of a marked vertex in O(√(W·R)) steps for total weight W and effective resistance R, for any initial distribution, generalising Szegedy; application to 3-distinctness." },
    { title: "Quantum algorithm for tree size estimation, with applications to backtracking and 2-player games", url: "https://arxiv.org/abs/1704.06774v3", publisher: "arXiv (A. Ambainis, M. Kokainis); conference version DOI 10.1145/3055399.3055444", note: "Opened 26 December 2026. Abstract page: submitted 22 April 2017; tree size within 1 ± δ in Õ(√(n·T)) steps, backtracking in Õ(√T·n^(3/2)) with T the nodes examined classically, AND-OR formulas in O(T^(1/2 + o(1)))." },
    { title: "Improved quantum backtracking algorithms using effective resistance estimates", url: "https://arxiv.org/pdf/1711.05295", publisher: "arXiv PDF (M. Jarret, K. Wan, Perimeter Institute and University of Waterloo)", note: "Opened 26 December 2026. Full text dated 9 May 2018: detection O(√(T·η̄)·log(1/δ)) with effective resistance between max(1/k, 1/d_r) and n, search Õ(√(T·R_max)), their restatement of Montanaro’s bounds, the factor-n gain for polynomially many solutions and the O(√(N/k)) Grover-like case." },
    { title: "Quantum speedup of branch-and-bound algorithms", url: "https://arxiv.org/abs/1906.10375", publisher: "arXiv (A. Montanaro); Physical Review Research, DOI 10.1103/PhysRevResearch.2.013056", note: "Opened 26 December 2026. Abstract page (submitted 25 June 2019, DOI) and full text at arxiv.org/pdf/1906.10375: the cost and branch model, T_min, use of Ambainis–Kokainis estimation, the S-K bounds 2^(0.451n) classical with probability 0.99 and 2^(0.226n) quantum, the 2^(0.371n) numerical fit up to n = 50, and the stated limits." },
    { title: "Applying quantum algorithms to constraint satisfaction problems", url: "https://arxiv.org/pdf/1810.05582", publisher: "arXiv PDF (E. Campbell, A. Khurana, A. Montanaro); Quantum 3, 167 (2019)", note: "Opened 26 December 2026. Full text (v2, 17 July 2019): hardware regimes in Table 1, backtracking Tables 5 and 6, Grover Table 4, the 2528·√(T·n) detection bound with K = 79 and b = 1/32, the DSATUR tree fit 2^(0.40n − 7.43), the R_A cost for n = 71 12-SAT, the factor-4 tree penalty, the decoding analysis and conclusions. The journal page at quantum-journal.org gave Quantum 3, 167, published 18 July 2019." },
    { title: "Assessing fault-tolerant quantum advantage for k-SAT with structure", url: "https://arxiv.org/pdf/2412.13274", publisher: "arXiv PDF (M. Brehm, J. Weggemans, University of Amsterdam, QuSoft and CWI)", note: "Opened 26 December 2026. Full text dated 24 December 2024: SBVA-CaDiCaL and CaDiCaL baselines, the structure parameter β, the tightened 26·√(RW) constant, Table 3 exponents for 11-SAT, the crossover times, the one-day comparison and the conclusion that quantum backtracking search gives no relevant speedup." },
    { title: "Practical implementation of a quantum backtracking algorithm", url: "https://web3.arxiv.org/pdf/1908.11291", publisher: "arXiv PDF (S. Martiel, M. Remaud, Atos Quantum R&D)", note: "Opened 26 December 2026. Full text (29 August 2019): the counter-based predicate, R_A and R_B circuits, graph-colouring emulation on the Atos Quantum Learning Machine for 10 to 20 vertices, the three static orderings, the effect of low phase-estimation precision, and that no hardware run or concrete total gate count is reported." },
    { title: "Quantum Backtracking in Qrisp Applied to Sudoku Problems", url: "https://arxiv.org/html/2402.10060v3", publisher: "arXiv HTML (R. Seidel et al., Fraunhofer FOKUS and Purdue University)", note: "Opened 26 December 2026. Full text (v3): the Qrisp implementation, the 6n + 14 CX controlled diffuser, the benchmark table of qubits, U3 and CX counts and depth for 1 to 9 empty cells, the IBM matrix-product-state simulator and 10,000-shot solution recovery. The abstract page at web3.arxiv.org gave the 15 February 2024 submission and 4 September 2024 revision dates." },
  ],
};
