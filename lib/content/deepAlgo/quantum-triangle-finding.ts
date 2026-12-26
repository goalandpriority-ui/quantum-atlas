import type { DeepProfile } from "../deepTypes";

export const quantumTriangleFinding: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "The adjacency-matrix oracle and the bipartite family that fixes both lower bounds",
      body: [
        "Every bound on this page lives in one model. The graph has vertices 0 to n − 1. The oracle takes a pair (u, v) and answers the bit A[u][v], which is 1 for an edge and 0 otherwise; a quantum oracle does the same on a superposition of pairs and writes the answer into a target qubit reversibly. An algorithm’s cost is the number of oracle calls in the worst case, with error at most 1/3 on every input. Magniez, Santha and Szegedy define the problem, which they call TRIANGLE, this way: output a triangle if one exists, reject otherwise.",
        "Both the classical Θ(n²) and the quantum Ω(n) come from one family of inputs. Split the vertices into two halves of n/2 and connect every vertex in one half to every vertex in the other. This complete bipartite graph has (n/2)² edges and no triangle, because any three vertices include two on the same side and those two are not connected. Now add one edge inside a side. Its two ends share all n/2 vertices of the other side as common neighbours, so the single new edge creates n/2 triangles. For n = 8 NumPy gives 0 triangles before and 4 after.",
        "An algorithm that detects triangles therefore distinguishes the bipartite graph from the same graph with one of its n(n − 2)/4 missing inside pairs filled in. That is unstructured search for one marked position among n(n − 2)/4. A classical algorithm, even a randomized one, must look at a constant fraction of those positions, so it needs order n² queries. A quantum algorithm needs order √(n(n − 2)/4), about n/2, by the optimality of Grover search. Magniez, Santha and Szegedy call the Ω(n) bound trivial and add that the adversary method cannot do better for this problem, because its general limit √(NK), with N = n² input bits and certificates of K = 3 bits, is itself order n.",
      ],
      table: {
        caption: "The bipartite-plus-one-edge family at three sizes (computed for this page). The last two columns are the scale of classical and quantum search over the inside pairs, ignoring constants.",
        headers: ["n", "Edges of the bipartite graph", "Inside pairs that could hold the extra edge", "Triangles created by one extra edge", "√(inside pairs)"],
        rows: [
          ["8", "16", "12", "4", "3.46"],
          ["100", "2,500", "2,450", "50", "49.5"],
          ["1,000", "250,000", "249,500", "500", "499.5"],
        ],
      },
      after: [
        "Upper bound for comparison: reading all n(n − 1)/2 entries and checking classically always works, so the classical query complexity is exactly of order n². The Quantum Algorithm Zoo states the classical Ω(n²) bound in its entry on graph properties in the adjacency matrix model. The quantum question is where between n and n^(5/4) the truth lies.",
      ],
    },
    {
      heading: "Worked example: one triangle hidden in an 8-vertex graph",
      body: [
        "The graph for this page has vertices 0 to 7 and the 11 edges 01, 03, 14, 16, 23, 25, 26, 37, 46, 47 and 57. Degrees are 2, 3, 3, 3, 3, 2, 3 and 3. The triangle is {1, 4, 6}; the rest of the graph was chosen to contain only longer cycles, such as the 4-cycle 2–3–7–5. The lessons and the Grover’s algorithm page use search spaces of 4 to 512 items with no graph behind them, so this example is new to the site.",
        "Classical checks first. The number of closed walks of length 3 is the trace of A³, and NumPy returns 6, which is 6 × 1 triangle because each triangle is walked from 3 starting points in 2 directions. The matrix A² counts paths of length 2: for example A²[2][7] = 2 because 2–3–7 and 2–5–7 are both paths. Multiplying entrywise by A keeps only pairs that are also edges; the result is 1 at 14, 16 and 46 and 0 elsewhere, summing to 6. This is exactly the matrix-multiplication method for triangle detection.",
        "Quantum search over unordered triples. There are 56 triples. Preparing their equal superposition needs a state over combinations, which takes 6 qubits as an index (2⁶ = 64 ≥ 56) or 9 qubits if three 3-bit vertex labels are used. With 9 qubits and ordered labels the triangle appears 6 times among 512 labels; this page uses the 56 unordered triples so that exactly one item is marked. The angle is θ = arcsin(1/√56) = 0.13403 rad, the predicted probability after k iterations is sin²((2k + 1)θ), and a direct statevector simulation matches it to every digit printed below.",
      ],
      table: {
        caption: "Probability of measuring the triangle {1, 4, 6} after k Grover iterations over the 56 vertex triples (NumPy statevector simulation, equal to sin²((2k + 1)θ) with θ = 0.13403). Lookups count 6 per iteration plus 3 to check the result.",
        headers: ["Iterations k", "P(triangle)", "Lookups used"],
        rows: [
          ["0", "1.79%", "3"],
          ["1", "15.32%", "9"],
          ["2", "38.58%", "15"],
          ["3", "65.05%", "21"],
          ["4", "87.29%", "27"],
          ["5", "99.07%", "33"],
          ["6", "97.08%", "39"],
          ["7", "81.88%", "45"],
          ["9", "31.42%", "57"],
          ["11", "0.35%", "69"],
        ],
      },
      code: {
        caption: "Grover search over the 56 vertex triples of the example graph. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3. Output: triangles from trace(A^3)/6: 1, then P(triangle) = 0.0179, 0.1532, 0.3858, 0.6505, 0.8729, 0.9907, 0.9708, 0.8188 for 0 to 7 iterations.",
        lines: [
          "import itertools, math",
          "import numpy as np",
          "E = [(1,4),(1,6),(4,6),(0,1),(0,3),(2,3),(2,5),(3,7),(5,7),(4,7),(2,6)]",
          "A = np.zeros((8, 8), dtype=int)",
          "for u, v in E:",
          "    A[u, v] = A[v, u] = 1",
          "print(\"triangles from trace(A^3)/6:\", np.trace(A @ A @ A) // 6)",
          "triples = list(itertools.combinations(range(8), 3))",
          "marked = np.array([A[a,b] * A[b,c] * A[a,c] for a, b, c in triples])",
          "N = len(triples)",
          "s = np.ones(N) / math.sqrt(N)",
          "psi = s.copy()",
          "for k in range(8):",
          "    p = np.sum(psi[marked == 1] ** 2)",
          "    print(f\"iterations {k}: P(triangle) = {p:.4f}\")",
          "    psi = np.where(marked == 1, -psi, psi)   # oracle: 3 lookups + 3 to undo",
          "    psi = 2 * s * (s @ psi) - psi            # inversion about the mean",
        ],
      },
      after: [
        "Two lessons from the trace. First, the peak at 5 iterations is followed by a fall, as in every Grover search: 11 iterations leave only 0.35%. Second, the 33 lookups at the peak exceed the 28 needed to read the whole upper triangle of the matrix. At this size the classical reader wins outright.",
        "A nested variant shows the structure that Buhrman and co-authors used, as cited by Magniez, Santha and Szegedy: search over the 28 vertex pairs for an edge that lies in a triangle, and inside each check search over the 6 remaining vertices for a common neighbour. Three of the 28 pairs are good, so the outer search peaks after 2 rounds at 99.07%; the inner search over 6 vertices with one good answer reaches 90.74% after 1 round (both computed for this page). The cost still scales as √(n²) × √n = n^1.5, the same as searching triples, which is why the faster algorithms needed new ideas rather than better nesting.",
      ],
    },
    {
      heading: "When the n^1.5 baseline overtakes reading the whole matrix",
      body: [
        "The table below applies the same accounting to larger graphs with exactly one triangle: the best whole number of iterations, floor(π/(4θ)) with θ = arcsin(1/√C(n, 3)), times 6 lookups, plus 3 to check. The classical column reads every pair once. The values are exact for this cost model and were computed for this page; a real algorithm would also have to handle an unknown number of triangles, which adds a constant factor through the standard randomized schedule.",
      ],
      table: {
        caption: "Lookups for Grover over triples (one triangle, 6 lookups per iteration plus a 3-lookup check) against reading all n(n − 1)/2 adjacency bits. Computed for this page.",
        headers: ["n", "Triples C(n, 3)", "Iterations", "Quantum lookups", "Classical lookups", "Ratio classical/quantum"],
        rows: [
          ["8", "56", "5", "33", "28", "0.85"],
          ["16", "560", "18", "111", "120", "1.08"],
          ["32", "4,960", "55", "333", "496", "1.49"],
          ["64", "41,664", "160", "963", "2,016", "2.09"],
          ["100", "161,700", "315", "1,893", "4,950", "2.61"],
          ["1,000", "166,167,000", "10,124", "60,747", "499,500", "8.22"],
        ],
      },
      after: [
        "The ratio grows like √n, as the exponents 2 and 1.5 predict: √C(n, 3) is close to n^1.5/√6 (402.1 against 408.2 at n = 100). At n = 10⁶ the iteration count would be about 3.2 × 10⁸, with each iteration needing coherent access to an adjacency matrix of about 5 × 10¹¹ bits. That memory requirement, not the iteration count, is what keeps the problem theoretical.",
      ],
    },
    {
      heading: "Magniez–Santha–Szegedy: a walk over vertex subsets, term by term",
      body: [
        "The walk algorithm in the 2003 paper uses the generic framework that Ambainis built for element distinctness, generalized to what the authors call a dynamic collision problem. The state is a superposition over sets U of r vertices, each stored with its induced subgraph. Opening the PDF of quant-ph/0310134, the proof of Theorem 4 gives three costs: set-up s(r) = O(r²) to query the subgraph on U, update u(r) = r to add or remove one vertex, and check c(r) = Õ(√n · r^(2/3)), which runs graph collision on U (Õ(r^(2/3)) queries by their Theorem 3) inside amplitude amplification over the n possible third vertices.",
        "A set U is marked when it contains two vertices of some triangle, which happens for a fraction of order (r/n)² of sets. The schedule runs about n/r outer rounds, each made of √r walk steps and one check. Multiplying out, the paper’s total is Õ(r² + (n/r)(√n · r^(2/3) + √r · r)). With r = n^(3/5) the three terms have exponents 2 × 3/5 = 6/5 for set-up, 1 + 3/10 = 13/10 for updates, and 1/2 + 1 − 3/5 + 2/5 = 13/10 for checks, so the total is Õ(n^(13/10)). The opening line of that proof mentions r = n^(2/3), which would make the set-up term n^(4/3) and exceed the claimed bound; the statement of the bound and the arithmetic both need r = n^(3/5).",
        "The update term is the bottleneck. Adding a vertex to U means learning its r adjacency bits to the rest of U, and the walk does this n/√r times. The later improvements can be read as ways of not paying r for every update: learning graphs and nested walks store only some of the edges and search for the rest when needed.",
      ],
      table: {
        caption: "The three terms of r² + (n/r)(√r · r + √n · r^(2/3)) with every constant set to 1 and logarithms dropped, an illustration of the exponents only (computed for this page). “Best r” is the numerical minimum of the same expression.",
        headers: ["n", "r = n^(3/5)", "Set-up r²", "Update term n√r", "Check term n^(3/2) r^(−1/3)", "Total", "Best r and its total"],
        rows: [
          ["10⁴", "251", "63,096", "158,489", "158,489", "380,074", "r ≈ 102, total 325,425"],
          ["10⁶", "3,981", "15,848,932", "63,095,734", "63,095,734", "142,040,401", "r ≈ 1,784, total 127,872,179"],
        ],
      },
      after: [
        "The last column is a reminder that an asymptotic choice is not a finite-size optimum. With all constants equal to 1, the best subset at n = 10⁶ has about n^0.54 vertices, not n^0.6, and saves 10% of the queries, because at r = n^(3/5) two terms of equal size add. Real constants are unknown, so neither column is a prediction of an actual query count.",
        "Magniez, Santha and Szegedy also give Theorem 5: any fixed subgraph H with k > 3 vertices can be found with Õ(n^(2 − 2/k)) queries, by the same walk with collisions among k − 1 vertices.",
      ],
    },
    {
      heading: "Learning graphs and the n^(9/7) plateau",
      body: [
        "Belovs’s 2011 paper starts from span programs, a model that converts into quantum query algorithms, and shows how to build them for functions with constant-size 1-certificates, meaning yes-instances that can be proved by showing a few input bits (for triangles, three edge bits). His learning graph is a directed acyclic graph whose vertices are sets of input positions; an arc adds one position and carries a weight. The graph must reach, for every yes-instance, a vertex that contains a certificate. Its cost combines a negative part, the total arc weight, and a positive part defined through a flow to the accepting vertices, and Theorem 3 of the paper turns a learning graph of complexity C into an algorithm with O(C log m) queries for inputs over an alphabet of size m. As warm-ups the paper rebuilds Grover’s O(√n) and the optimal O(n^(2/3)) for element distinctness, then gives O(n^(35/27)) for triangles.",
        "Lee, Magniez and Santha’s 2012 paper turned this into a language for constant-size subgraph detection, allowing unbalanced bipartite structures with variable degrees in the stored part of the graph. Their triangle learning graph costs O(n^(9/7)). Jeffery, Kothari and Magniez, the same month, gave a nested quantum walk for Õ(n^(9/7)) and also one for Õ(n^(35/27)). In a nested walk, the check of the outer walk is itself a walk, and its starting state is stored as quantum data attached to each outer state, so the inner set-up is paid once inside the outer set-up rather than at every check. Expensive updates go in the outer walk and cheaper ones in the inner walk.",
        "Then the plateau. Le Gall’s 2014 paper reports that Belovs and Rosmanis proved a lower bound of Ω(n^(9/7)/√(log n)) for edge-weighted triangle finding, and that the same bound holds for any non-adaptive learning graph for the unweighted problem. Non-adaptive means the order in which the learning graph queries edges does not depend on the answers already seen. So 9/7 was the best possible exponent for that whole method, and a further improvement had to adapt to the input.",
      ],
      bullets: [
        "What learning graphs gave: simpler proofs, bounds for every constant-size subgraph, and a reason to believe 9/7 might be the truth.",
        "What they could not give: running time (Belovs writes that the method can be used only for query complexity) and anything below n^(9/7)/√(log n) without adaptivity.",
        "What nested walks gave: explicit algorithms matching the learning graph bounds, in a framework the authors say applies to time and space too, though they illustrate it only for queries.",
      ],
    },
    {
      heading: "Le Gall’s n^(5/4): using what a triangle-free sample reveals",
      body: [
        "Le Gall’s algorithm is adaptive in an essential way. Reading the PDF of arXiv 1407.0085, its outline is: pick a random set X of about √n · log n vertices and use Grover search to look for a triangle with a vertex in X. If none is found, any two vertices that are both neighbours of the same vertex of X cannot be joined by an edge, since that edge would close a triangle through X; such pairs drop out of the search, and the paper turns this into a sparsity condition on what remains. On what is left, a quantum walk over Johnson graphs searches for a set A of n^(3/4) vertices; inside the walk, a vertex w and a set B of about √n vertices are searched with Ambainis’s variable-cost search and Grover search; the final candidate is checked in O(n^(1/4)) queries. The paper calls this a four-level recursive procedure.",
        "Theorem 1.1 of the paper states the result: a triangle is output with probability at least 2/3 if one exists, with Õ(n^(5/4)) queries. The paper also argues that unweighted triangle finding is easier for quantum algorithms than the edge-weighted version, because the weighted version is subject to the n^(9/7)/√(log n) bound. Carette, Laurière and Magniez’s 2016 paper rebuilt the result as an extended learning graph, with separate weights for yes- and no-instances and arcs whose weights may depend on bits already learned, and obtained O(n^(5/4)) without logarithmic factors. They describe their algorithms as simpler to design and analyse than the walk-based ones, and the result as the first natural separation between non-adaptive and adaptive learning graphs.",
        "For sparse graphs the same paper gives O(n^(11/12) m^(1/6) √(log n)) queries when the number of edges m is at least n^(5/4), which it says beats Le Gall and Nakajima’s sparse-graph algorithm once m ≥ n^(3/2), and a bound depending on the variance of the degree distribution.",
      ],
      table: {
        caption: "The query-complexity record for dense graphs. Years are those of the arXiv posting, read from each identifier; the last column evaluates n^exponent at n = 10⁶ as an illustration, ignoring constants and logarithms.",
        headers: ["Year", "Authors", "Method", "Queries", "Exponent", "n^exponent at n = 10⁶"],
        rows: [
          ["—", "Folklore (listed by Le Gall 2014)", "Grover over triples", "O(n^(3/2))", "1.5", "1.0 × 10⁹"],
          ["2003", "Magniez, Santha, Szegedy (Le Gall credits Szegedy)", "Amplitude amplification with combinatorial sampling", "Õ(n^(10/7))", "1.4286", "3.7 × 10⁸"],
          ["2003", "Magniez, Santha, Szegedy", "Quantum walk over vertex subsets", "Õ(n^(13/10))", "1.3", "6.3 × 10⁷"],
          ["2011", "Belovs", "Learning graph", "O(n^(35/27))", "1.2963", "6.0 × 10⁷"],
          ["2012", "Lee, Magniez, Santha", "Non-adaptive learning graph", "O(n^(9/7))", "1.2857", "5.2 × 10⁷"],
          ["2012", "Jeffery, Kothari, Magniez", "Nested walks with quantum data", "Õ(n^(9/7))", "1.2857", "5.2 × 10⁷"],
          ["2014", "Le Gall", "Adaptive walk with combinatorial arguments", "Õ(n^(5/4))", "1.25", "3.2 × 10⁷"],
          ["2016", "Carette, Laurière, Magniez", "Extended (adaptive) learning graph", "O(n^(5/4))", "1.25", "3.2 × 10⁷"],
          ["—", "Lower bound", "Search over the bipartite family", "Ω(n)", "1", "1.0 × 10⁶"],
        ],
      },
    },
    {
      heading: "Queries versus running time, and the link to Boolean matrix multiplication",
      body: [
        "Classically, triangle detection is a matrix problem. Vassilevska Williams and Williams credit Itai and Rodeh with first showing that it reduces to Boolean matrix multiplication: compute A², then look for an edge uv with A²[u][v] > 0, as in the worked example. With fast matrix multiplication this runs in O(n^ω) time, and Le Gall’s 2014 paper quotes ω < 2.3729. Vassilevska Williams and Williams also proved the converse for combinatorial algorithms: Boolean matrix multiplication, triangle detection, triangle listing and Boolean product verification either all have truly subcubic combinatorial algorithms or none do, and their reductions have low overhead.",
        "On the quantum side the query bounds are clear and the time bounds are not. The Grover baseline is easy to cost: each iteration does three lookups, a few logical gates on about 3 log₂ n index qubits and the three uncomputing lookups, so if a lookup costs unit time the running time is n^1.5 times logarithmic factors. For the faster algorithms, the papers opened for this page state query complexities. Belovs says his method applies only to query complexity; Jeffery, Kothari and Magniez say their framework covers time and space but illustrate only queries; Carette, Laurière and Magniez note that the electrical-network view of learning graphs leads to a generic implementation they describe as time efficient, without stating a time bound for triangle finding. Le Gall adds that his combinatorial ideas do not seem to give efficient classical algorithms.",
        "Quantum Boolean matrix multiplication is a neighbouring problem with its own limits. Le Gall’s 2012 paper gives a quantum algorithm with time Õ(n√ℓ + ℓ√n), where ℓ is the number of nonzero entries in the product, and argues that a significant improvement would imply a quantum-search-based algorithm for general Boolean matrix multiplication in O(n^(5/2 − ε)) time. The Quantum Algorithm Zoo states that no quantum algorithm is known for Boolean matrix multiplication in the general case that beats the best classical algorithm, which it puts at n^2.373. So a quantum computer helps triangle finding mainly in the query model, where the graph is accessed through an oracle rather than read in full.",
      ],
      table: {
        caption: "Queries and time for triangle detection on dense graphs. Time entries for quantum algorithms assume unit-cost coherent lookups into the adjacency matrix; “not stated” means the sources opened for this page give no time bound.",
        headers: ["Approach", "Queries", "Running time", "Memory"],
        rows: [
          ["Classical, read all entries, then matrix multiplication", "n(n − 1)/2", "O(n^ω), ω < 2.3729 (as quoted by Le Gall 2014)", "Order n² bits"],
          ["Classical combinatorial", "n(n − 1)/2", "Subcubic only if Boolean matrix multiplication is (Vassilevska Williams and Williams)", "Order n² bits"],
          ["Quantum Grover over triples", "O(n^1.5)", "About n^1.5 times logarithmic factors", "O(log n) qubits plus coherent access to the matrix"],
          ["Quantum walk (Magniez–Santha–Szegedy)", "Õ(n^1.3)", "Not stated", "O(n) qubits (paper’s abstract)"],
          ["Learning graphs and nested walks", "O(n^(9/7))", "Not stated", "Not stated"],
          ["Le Gall; Carette–Laurière–Magniez", "O(n^(5/4))", "Not stated", "Not stated"],
        ],
      },
    },
    {
      heading: "The 2020 IBM runs on a four-vertex graph",
      body: [
        "Metwalli (Keio University), Le Gall (Nagoya University) and Van Meter (Keio University) studied how to find k-cliques, with triangles (k = 3) as the simplest case, and ran their circuits on six IBM devices, ibmq_melbourne, ibmq_poughkeepsie, ibmq_singapore, ibmq_paris, ibmq_cambridge and ibmq_rochester, between 15 and 25 April 2020, using Qiskit 0.15.0. The hardware graph had 4 vertices with a triangle on vertices 0, 1 and 2.",
        "They compared a full search over all 2⁴ = 16 vertex subsets, which needs 3 Grover iterations, with versions that prepare only subsets of the right size using a W state or a Dicke state and then need 1 iteration. Grover arithmetic explains the iteration counts: with 16 candidates and one marked, 3 iterations give sin²(7 × arcsin(1/4)) = 96.13%; with the 4 three-vertex subsets and one marked, a single iteration gives exactly 100% because sin²(3 × π/6) = 1 (both computed for this page). The paper reports an ideal amplitude of 1 for the three circuits it ran on hardware.",
      ],
      table: {
        caption: "Circuit sizes reported by Metwalli, Le Gall and Van Meter (2020) for triangle finding on a 4-vertex graph, after compilation (authors’ reported values, their Table I).",
        headers: ["Approach", "Qubits", "Gates (size)", "Depth"],
        rows: [
          ["Checking, full search", "13", "214", "165"],
          ["Checking, W state", "9", "97", "79"],
          ["Checking, Dicke state", "9", "259", "237"],
          ["Incremental, full search", "15", "1,000", "837"],
          ["Incremental, W state", "10", "215", "131"],
          ["Incremental, Dicke state", "10", "281", "200"],
        ],
      },
      after: [
        "On the real devices the authors report error rates from 93% to 96% for the three best circuits, and say that simulations with each device’s error model came out very close to the hardware results. Among the devices, ibmq_singapore had the lowest error in their memory-error simulations, followed by ibmq_paris. They estimate that running the smallest checking circuit with the W state correctly would need a quantum volume of 2⁹ = 512. What the experiment showed is the size of the gap: even 4 vertices, a problem a person solves by looking, needed circuits of depth 79 or more, and noise dominated the output. It says nothing about the asymptotic algorithms on this page, none of which has been run.",
      ],
    },
    {
      heading: "Open problems, and how to check a claim about faster triangle finding",
      body: [
        "The central open question is the exponent. Upper bound n^(5/4), lower bound n, and Magniez, Santha and Szegedy’s observation that adversary methods cannot prove more than order n for this problem. Closing the gap would need either a new algorithmic idea beyond adaptive learning graphs, or a lower-bound technique that goes past the adversary limit for problems with small certificates. Neither has appeared in the sources reviewed here.",
        "The second question is time. A time-efficient algorithm matching n^(5/4), or even n^1.3, with an explicit gate count and a stated memory model would turn the query results into algorithmic ones; the sources opened for this page do not report one. The third is the oracle itself: every bound assumes coherent access to the adjacency matrix, which for an arbitrary graph is quantum random-access memory over n² bits.",
      ],
      bullets: [
        "Check the model. A bound in queries is not a running time, and a running time that assumes free quantum memory is not a hardware cost.",
        "Check the graph family. Results for sparse graphs (stated in terms of m edges) or for graphs with a promise, such as at most one triangle, are not improvements on the dense, general case.",
        "Check weighted versus unweighted. Edge-weighted triangle problems have the n^(9/7)/√(log n) lower bound for non-adaptive methods and behave differently.",
        "Check the comparison. Against classical query complexity the gain is from n² to n^(5/4); against classical time it is against O(n^ω), and the classical algorithm reads its input in full.",
        "Check hardware claims for size. A demonstration on 4 vertices shows a working circuit, not a speedup; ask for the number of vertices, the circuit depth and the success rate against random guessing.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Algorithms for the Triangle Problem",
      url: "https://arxiv.org/pdf/quant-ph/0310134",
      publisher: "arXiv (Magniez, Santha and Szegedy); preliminary version at the 16th ACM-SIAM SODA, 2005",
      note: "Opened 26 December 2026. Read the full PDF: problem definition in the query model, Theorem 1 (combinatorial algorithm, Õ(n^(10/7)), O(log n) qubits), Theorem 3 (graph collision in Õ(n^(2/3))), Theorem 4 and its proof (set-up O(r²), update r, check Õ(√n r^(2/3)), total with r = n^(3/5) giving Õ(n^(13/10)), O(n) qubits), Theorem 5 for k-vertex subgraphs, the Ω(n) lower bound and the adversary limit, the O(n + √(nm)) bound of Buhrman and co-authors.",
    },
    {
      title: "Span Programs for Functions with Constant-Sized 1-certificates",
      url: "https://arxiv.org/pdf/1105.4024",
      publisher: "arXiv (Aleksandrs Belovs, University of Latvia)",
      note: "Opened 26 December 2026. Read the PDF: definition of learning graphs and their negative and positive complexity, Theorem 3 (O(C log m) queries), the rebuilt O(√n) search and O(n^(2/3)) distinctness bounds, the O(n^(35/27)) triangle algorithm improving n^(13/10), and the statement that the method applies only to query complexity.",
    },
    {
      title: "Improved Quantum Query Algorithms for Triangle Finding and Associativity Testing",
      url: "https://arxiv.org/pdf/1210.1014",
      publisher: "arXiv (Troy Lee, Frédéric Magniez and Miklos Santha)",
      note: "Opened 26 December 2026. Read the PDF: O(n^(9/7)) triangle detection, O(|S|^(10/7)) associativity testing, the learning-graph language for constant-size subgraphs with unbalanced bipartite structures, and the listed earlier bounds of Belovs and Magniez, Santha and Szegedy; no time bound is given.",
    },
    {
      title: "Nested Quantum Walks with Quantum Data Structures",
      url: "https://arxiv.org/pdf/1210.1199",
      publisher: "arXiv (Stacey Jeffery, Robin Kothari and Frédéric Magniez)",
      note: "Opened 26 December 2026. Read the PDF: Theorem 3.5 (nested walk for triangle finding with Õ(n^(9/7)) queries), the Õ(n^(35/27)) nested walk, how inner walks store their starting state as quantum data, and the remark that the framework is illustrated only for query complexity.",
    },
    {
      title: "Improved Quantum Algorithm for Triangle Finding via Combinatorial Arguments",
      url: "https://arxiv.org/pdf/1407.0085",
      publisher: "arXiv (François Le Gall, University of Tokyo)",
      note: "Opened 26 December 2026. Read the PDF: Theorem 1.1 (Õ(n^(5/4)) queries, success at least 2/3), the list of earlier bounds including Szegedy’s Õ(n^(10/7)), the Belovs–Rosmanis lower bound for weighted and non-adaptive cases, the algorithm outline (√n log n sample, walk over sets of n^(3/4) vertices, variable-cost search, O(n^(1/4)) final check), and the classical background on matrix multiplication with ω < 2.3729.",
    },
    {
      title: "Extended Learning Graphs for Triangle Finding",
      url: "https://arxiv.org/pdf/1609.07786",
      publisher: "arXiv (Titouan Carette, Mathieu Laurière and Frédéric Magniez)",
      note: "Opened 26 December 2026. Read the PDF: O(n^(5/4)) for dense graphs without Le Gall’s logarithmic factors, the sparse bound O(n^(11/12) m^(1/6) √(log n)) for m ≥ n^(5/4), the definition of extended and adaptive learning graphs, the history table, and the remark on a generic time-efficient implementation.",
    },
    {
      title: "Finding Small and Large k-Clique Instances on a Quantum Computer",
      url: "https://arxiv.org/pdf/2008.12525",
      publisher: "arXiv (Sara Ayman Metwalli, François Le Gall and Rodney Van Meter)",
      note: "Opened 26 December 2026. Read the PDF: triangle finding on a 4-vertex graph, runs on six named IBM devices between 15 and 25 April 2020 with Qiskit 0.15.0, Table I qubit counts, sizes and depths, iteration counts, error rates of 93% to 96% on hardware, agreement with device noise models, and the quantum volume 2⁹ estimate.",
    },
    {
      title: "Subcubic Equivalences Between Path, Matrix, and Triangle Problems",
      url: "https://people.csail.mit.edu/virgi/tria-mmult-conf.pdf",
      publisher: "Virginia Vassilevska Williams and Ryan Williams (author copy, MIT CSAIL)",
      note: "Opened 26 December 2026. Checked the combinatorial equivalence of Boolean matrix multiplication, triangle detection, triangle listing and Boolean product verification (Theorems G.1 and G.2), the remark that the reductions have low overhead, and the credit to Itai and Rodeh for reducing triangle detection to matrix multiplication.",
    },
    {
      title: "A Time-Efficient Output-Sensitive Quantum Algorithm for Boolean Matrix Multiplication",
      url: "https://www.arxiv.org/abs/1201.6174",
      publisher: "arXiv (François Le Gall); ISAAC 2012",
      note: "Opened 26 December 2026. Abstract page only: time Õ(n√ℓ + ℓ√n) for ℓ nonzero entries in the product, and the argument that a significant improvement would give an O(n^(5/2 − ε)) quantum-search-based algorithm for Boolean matrix multiplication.",
    },
    {
      title: "Quantum Algorithm Zoo",
      url: "https://quantumalgorithmzoo.org/",
      publisher: "quantumalgorithmzoo.org",
      note: "Opened 26 December 2026. Read the entries on graph properties in the adjacency matrix model (triangle finding in O(n^(5/4)) queries, classical Ω(n²), sparse-graph remark) and on matrix multiplication over semirings (no general quantum speedup over the classical n^2.373 for Boolean matrix multiplication).",
    },
  ],
};
