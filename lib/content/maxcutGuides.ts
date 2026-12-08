export const MAXCUT_REVIEWED = "December 2026";

export type McSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "graph" | "classical" | "qaoa" | "samples";
};

export type McGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: McSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "R. M. Karp, “Reducibility among combinatorial problems” (1972)", note: "As I recall, the paper that listed Max-Cut among the problems shown to be NP-complete. Cited from memory." },
  { label: "M. X. Goemans and D. P. Williamson, “Improved approximation algorithms for maximum cut and satisfiability problems using semidefinite programming,” Journal of the ACM (1995)", note: "As I recall, the polynomial-time method that guarantees an expected cut of about 0.878 of the best. Cited from memory; check the paper for the exact constant." },
  { label: "J. Håstad, “Some optimal inapproximability results,” Journal of the ACM (2001)", note: "As I recall, a proof that no polynomial-time method can guarantee more than about 16/17 of the best cut unless P equals NP. Cited from memory." },
  { label: "E. Farhi, J. Goldstone and S. Gutmann, “A quantum approximate optimization algorithm” (2014)", note: "As I recall, the paper that introduced QAOA and analysed it on rings and on three-regular graphs. Cited from memory." },
  { label: "Z. Wang, S. Hadfield, Z. Jiang and E. Rieffel, “Quantum approximate optimization algorithm for MaxCut: a fermionic view,” Physical Review A (2018)", note: "As I recall, a derivation of the one-layer expectation on triangle-free graphs and of the ring result for more layers. Cited from memory." },
  { label: "M. B. Hastings, “Classical and quantum bounded depth approximation algorithms” (2019)", note: "As I recall, a comparison of low-depth QAOA with simple classical local algorithms on Max-Cut. Cited from memory; I do not rely on its details." },
];
const DEMO = `import itertools
import numpy as np
from scipy.optimize import minimize

def cube_edges():
    return [(i, i ^ (1 << b)) for i in range(8) for b in range(3) if i < i ^ (1 << b)]

def cut_table(n, edges):
    t = np.zeros(1 << n)
    for k in range(1 << n):
        t[k] = sum(((k >> i) ^ (k >> j)) & 1 for i, j in edges)
    return t

def qaoa_probs(n, t, gammas, betas):
    N = 1 << n
    psi = np.ones(N, complex) / np.sqrt(N)
    for g, b in zip(gammas, betas):
        psi = np.exp(-1j * g * t) * psi
        c, s = np.cos(b), np.sin(b)
        U = np.array([[c, -1j * s], [-1j * s, c]])
        psi = psi.reshape([2] * n)
        for ax in range(n):
            psi = np.moveaxis(np.tensordot(U, psi, axes=([1], [ax])), 0, ax)
        psi = psi.reshape(N)
    return np.abs(psi) ** 2

def best_expected(n, t, layers, tries=30, seed=0):
    rng = np.random.default_rng(seed)
    best = -1.0
    for _ in range(tries):
        x0 = np.concatenate([rng.uniform(0, np.pi, layers), rng.uniform(0, np.pi / 2, layers)])
        f = lambda x: -(qaoa_probs(n, t, x[:layers], x[layers:]) * t).sum()
        r = minimize(f, x0, method="Nelder-Mead", options={"xatol": 1e-6, "fatol": 1e-10, "maxiter": 2000})
        best = max(best, -r.fun)
    return best

graphs = {
    "ring of 6": (6, [(i, (i + 1) % 6) for i in range(6)]),
    "cube": (8, cube_edges()),
}
for name, (n, edges) in graphs.items():
    t = cut_table(n, edges)
    m = len(edges)
    best = t.max()
    # Max-Cut as an Ising energy: E(s) = sum over edges of s_i s_j = m - 2 * cut
    worst = 0.0
    for k in range(1 << n):
        s = np.array([1 - 2 * ((k >> i) & 1) for i in range(n)])
        e = sum(s[i] * s[j] for i, j in edges)
        worst = max(worst, abs(e - (m - 2 * t[k])))
    print(name, "edges", m, "best cut", int(best), "random split", m / 2, "Ising check", worst)
    for layers in (1, 2):
        e = best_expected(n, t, layers)
        print("  QAOA layers", layers, "best expected cut", round(e, 4), "ratio", round(e / best, 4))`;

const OUT = `ring of 6 edges 6 best cut 6 random split 3.0 Ising check 0.0
  QAOA layers 1 best expected cut 4.5 ratio 0.75
  QAOA layers 2 best expected cut 5.0 ratio 0.8333
cube edges 12 best cut 12 random split 6.0 Ising check 0.0
  QAOA layers 1 best expected cut 8.3094 ratio 0.6925
  QAOA layers 2 best expected cut 9.6953 ratio 0.8079`;

export const guides: McGuide[] = [
  {
    slug: "what-max-cut-is-and-why-it-is-hard",
    title: "What Max-Cut is and why it is hard",
    summary: "The problem, a worked count on small graphs, why odd cycles cost an edge, what is easy and what is hard about it, and why it is the standard test case for quantum optimisation.",
    minutes: 7,
    sections: [
      {
        h: "The problem",
        p: [
          "A graph is a set of nodes joined by edges. A cut splits the nodes into two groups, and an edge is said to be cut when its two ends lie in different groups. The Max-Cut problem asks for the split that cuts as many edges as possible. For a graph with m edges the answer is a whole number between 0 and m, and the lab computes it for each of its graphs by trying every one of the 2^n ways to assign the n nodes to the two sides.",
          "Many practical questions have this shape. Dividing a network of components across two circuit layers so that few connections stay on one layer, arranging a set of people into two teams so that many pairs who clash are separated, and finding the lowest-energy arrangement of magnets that prefer to oppose their neighbours are all Max-Cut in different clothes. In each case the nodes are the objects and the edges are the pairs that you want to separate.",
        ],
      },
      {
        h: "Worked example: rings",
        p: [
          "Take a ring of six nodes, numbered 0 to 5, with edges between neighbours, six edges in all. Put the even-numbered nodes on one side and the odd-numbered nodes on the other. Every edge joins an even node to an odd one, so all six edges are cut. That is the maximum possible, and only two splits do it: this one and its mirror image with the sides swapped. The lab reports exactly this, a best cut of 6 reached by 2 splits.",
          "Now take a ring of five. Try the same alternating pattern around the ring: node 0 on side A, node 1 on side B, node 2 on A, node 3 on B, and now node 4 must differ from node 3, so it goes on A. But node 4 is also joined to node 0, which is on A. That edge is uncut. Some edge must be left uncut, whichever way you start, so the best cut is 4 of 5. The lab agrees: a best cut of 4, reached by 10 splits, which is five choices of the uncut edge, each with its mirror image. The rule is general. A graph can have every edge cut exactly when it can be split into two sides with no edge inside a side, which is called a bipartite graph, and a graph is bipartite exactly when it has no cycle of odd length. The graph table below marks each lab graph.",
        ],
        table: "graph",
      },
      {
        h: "What is easy and what is not",
        p: [
          "Deciding whether every edge can be cut, that is, whether a graph is bipartite, is easy: a simple traversal that colours the nodes alternately settles it quickly. The difficulty begins when the graph is not bipartite and the question is how many edges must be sacrificed. As I recall, Karp's 1972 list of NP-complete problems includes Max-Cut, so no method is known that finds the best cut in time that grows only polynomially with the graph size, and none exists unless P equals NP. The lab can only check this at tiny sizes, where 2^n splits are few enough to try.",
          "Hardness has caveats. It is a statement about the worst case over all graphs. Particular families are easy: bipartite graphs, and, as I recall, planar graphs, for which Max-Cut can be solved in polynomial time by a method that exploits their structure. Cited from memory. And even for hard families, good approximate answers are cheap. The third guide shows that a split chosen at random already cuts half of the edges on average, and that there are polynomial-time methods guaranteeing a larger share than that, which the guide describes with the constants cited from memory.",
        ],
      },
      {
        h: "Why Max-Cut is the standard quantum test case",
        p: [
          "Max-Cut is simple to state, its answer is easy to check for any proposed split, and it maps directly to an Ising energy, as the next guide shows. These features make it the usual first test for both quantum annealing and the variational algorithm QAOA. It also has a fair classical comparison: there are well-studied classical methods with proven guarantees, so a quantum result can be compared with something meaningful.",
          "It is not a reason to expect an advantage. A problem being hard in the worst case says nothing about whether a quantum method does better on the instances anyone cares about. The lab's graphs have 5 to 10 nodes, and every one of them is solved exactly by trying every split in a fraction of a second. They show the mechanics of the methods and not their power.",
        ],
      },
      {
        h: "Reading the graph table",
        list: [
          "The ring of six and the cube are bipartite, so their best cut equals their number of edges, and they have exactly two best splits.",
          "The ring of five, the two triangles and the complete graph on five nodes are not bipartite, so some edges stay uncut.",
          "The complete graph on five nodes has 10 edges and a best cut of 6: with two sides of sizes 2 and 3 there are 6 edges between them, and that is the best that any split can do.",
          "The Petersen graph has 15 edges and a best cut of 12. I did not derive this by hand. The lab found it by trying every split, and the independent NumPy check agreed.",
          "The last column shows what a random split would score as a share of the best. It ranges from 50 percent on the bipartite graphs to over 80 percent on the complete graph, where nearly any split is already close to best.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Counting a split and its mirror image as one. The lab counts them separately, so counts are always even.",
          "Treating hardness as a fact about every graph. It is a worst-case statement.",
          "Assuming the best cut is m minus a small number on any graph. On a complete graph it is far less.",
          "Using unweighted results for a weighted problem. The lab has only unweighted edges.",
          "Believing that an optimal cut is unique. Many graphs have several.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Graph and best cut tab, select the ring of five and then the ring of six", href: "/max-cut-lab" },
      { label: "Guide: Max-Cut as an Ising energy", href: "/max-cut-lab/max-cut-as-an-ising-energy" },
      { label: "Quantum Annealing Lab: the Ising and Max-Cut encoding guide", href: "/quantum-annealing-lab/ising-and-max-cut-encoding" },
    ],
    faq: [
      { q: "Is Max-Cut the same as finding the minimum cut?", a: "No, they are different problems. The minimum cut separates two chosen nodes with as few edges as possible and is easy to solve. Max-Cut asks for as many edges as possible across a split and is hard." },
      { q: "Why is the ring of five only cut to 4?", a: "It has an odd cycle. Alternating sides around an odd cycle must leave one edge with both ends on the same side." },
      { q: "How many splits does a graph with n nodes have?", a: "2^n assignments, counting a split and its mirror image separately. The lab handles up to 10 nodes, which is 1,024." },
      { q: "Can Max-Cut have weights?", a: "Yes, each edge can carry a weight and the goal is the largest total weight of cut edges. The lab uses weights of one." },
      { q: "Does the lab prove that Max-Cut is hard?", a: "No. It shows small cases. The hardness result is a published theorem that I cite from memory." },
    ],
    related: ["max-cut-as-an-ising-energy", "random-cuts-and-the-one-half-guarantee", "qaoa-with-one-layer-on-max-cut"],
  },
  {
    slug: "max-cut-as-an-ising-energy",
    title: "Max-Cut as an Ising energy",
    summary: "Derive the Ising and QUBO forms of Max-Cut from the definition of a cut, check them on the ring of five, and see why the model has no fields and why the ground energy is the number of edges minus twice the best cut.",
    minutes: 7,
    sections: [
      {
        h: "From a cut to a spin",
        p: [
          "Label the two sides of a split by a spin that is plus one for the first side and minus one for the second. For an edge between nodes i and j, the product s_i s_j is plus one when both ends are on the same side and minus one when they are on opposite sides. So the quantity (1 − s_i s_j)/2 is 0 when the edge is uncut and 1 when it is cut. Summing over all edges gives the number of cut edges.",
          "The Max-Cut problem is to make that sum as large as possible. Maximising the sum of (1 − s_i s_j)/2 is the same as minimising the sum of s_i s_j, since the m ones and the factor of one half are constants. The energy E(s) = sum over edges of s_i s_j therefore has its lowest value at a best cut. This is an Ising model with a coupling of plus one on every edge, no fields, and a constant of zero. A positive coupling favours opposite spins, which is what a cut needs.",
        ],
        formula: [
          "cut(s) = sum over edges of (1 - s_i s_j) / 2",
          "E(s)   = sum over edges of s_i s_j  =  m - 2 * cut(s)",
          "lowest energy = m - 2 * (best cut)",
        ],
      },
      {
        h: "Worked example: the ring of five",
        p: [
          "The ring of five has m = 5 edges. A split that cuts all but one edge has a cut of 4, so the energy is 5 − 8 = −3. A split that puts all five nodes on the same side has a cut of 0 and an energy of +5. A split that puts one node alone on one side cuts its two edges, so its cut is 2 and its energy is 5 − 4 = 1. The lowest energy is therefore −3, reached by the 10 splits that leave exactly one edge uncut. These are the lab's numbers for this graph.",
          "The same ring of six has m = 6 and a best cut of 6, so its lowest energy is 6 − 12 = −6, reached when the spins alternate around the ring. The Python script in the last guide checks the identity E = m − 2 cut on every one of the 64 splits of the ring of six and every one of the 256 splits of the cube, and prints a mismatch of exactly 0 for each.",
        ],
      },
      {
        h: "The QUBO form",
        p: [
          "With bits instead of spins, let x_i be 1 for one side and 0 for the other. An edge is cut when x_i and x_j differ, which happens exactly when x_i + x_j − 2 x_i x_j equals 1. That expression is 0 when the bits agree. So the number of cut edges is the sum over edges of x_i + x_j − 2 x_i x_j. Collecting terms, each node i contributes its degree d_i times x_i, and each edge subtracts twice the product. To turn the maximisation into the minimum that a QUBO expects, negate: the diagonal entry for node i is minus d_i, and the entry for each edge is plus 2.",
          "The conversion rules from the Ising and QUBO Lab take this to the spin form. The coupling is 2/4 = 0.5 per edge. The field on node i is minus d_i/2 plus the sum of 2/4 over its d_i edges, which is zero. The constant is minus m/2. So the QUBO energy is minus m/2 plus one half of the sum of s_i s_j over edges, which is the Ising model above scaled by one half and shifted, and its lowest value is minus the best cut. Check on the ring of five: the Ising energy is −3, half of that is −1.5, and shifting by −2.5 gives −4, the negative of the best cut. The fields vanish because every node's linear terms cancel exactly, which is true for any graph.",
        ],
      },
      {
        h: "Consequences of the form",
        p: [
          "No fields means that reversing every spin leaves the energy unchanged, so every best cut has a mirror image and the count of best splits is always even. The lab's graph table shows this: the counts 2, 10, 18, 20 and 2, and so on, are all even.",
          "The model has a coupling only on the edges of the graph. A sparse graph gives a sparse Ising model, which matters for hardware: a graph that matches the connections of a device needs no chains, while a dense one does. Max-Cut on the complete graph is the densest case, with a coupling between every pair of nodes. The Ising and QUBO Lab and the annealing lab's hardware guide discuss the consequences.",
          "The size of the numbers is also benign. Every coupling is the same size, so the ratio of largest to smallest coefficient is exactly 1, a contrast with number partitioning, where it can be in the thousands. This is one reason Max-Cut is a favourable test for hardware and for algorithms that are sensitive to precision. It also means that benchmark results on unweighted Max-Cut say little about problems with a wide range of coefficients.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting that the lowest energy is m − 2 times the best cut, and reading an energy of −3 as a cut of 3.",
          "Mixing the sign convention. Some papers define the energy as minus the sum of s_i s_j and maximise it, which gives the same cut.",
          "Writing x_i x_j instead of x_i + x_j − 2 x_i x_j for a cut. The product is 1 only when both bits are 1, which is a different condition.",
          "Adding fields that are not needed. The model has none.",
          "Counting mirror images as distinct when reporting the number of best cuts, or the reverse, without saying which.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Graph and best cut tab, pick the ring of five and compare the best cut with the energy formula", href: "/max-cut-lab" },
      { label: "Ising and QUBO Lab: convert a QUBO to Ising form", href: "/ising-qubo-lab" },
      { label: "Guide: Reproduce the Max-Cut lab in Python", href: "/max-cut-lab/reproduce-the-max-cut-lab-in-python" },
    ],
    faq: [
      { q: "Why are there no fields?", a: "Each node's linear terms cancel exactly when the QUBO is converted, for every graph. The only terms left are the couplings on the edges." },
      { q: "Does the sign of the coupling matter?", a: "Yes. A positive coupling favours opposite spins, which cuts the edge. A negative one would favour agreement and give a different problem." },
      { q: "How does weighted Max-Cut change this?", a: "Each edge gets a coupling equal to its weight. The lowest energy is then the total weight minus twice the best cut weight." },
      { q: "Is the QUBO form unique?", a: "No. Adding a constant, or rescaling every entry, gives an equivalent problem with the same minimum assignments." },
      { q: "Where is this derivation in the literature?", a: "It is standard and appears in many papers, including the survey by Lucas on Ising formulations, which I cite from memory." },
    ],
    related: ["what-max-cut-is-and-why-it-is-hard", "random-cuts-and-the-one-half-guarantee", "reproduce-the-max-cut-lab-in-python"],
  },
  {
    slug: "random-cuts-and-the-one-half-guarantee",
    title: "Random cuts and the one-half guarantee",
    summary: "Why a random split cuts half the edges on average, how that gives a baseline for every claim, what the best polynomial-time guarantees are, and what the lab's graphs show.",
    minutes: 8,
    sections: [
      {
        h: "The random baseline",
        p: [
          "Flip a fair coin for every node to decide its side. Take any one edge. Its two ends are on different sides in two of the four equally likely outcomes, so the edge is cut with probability one half. The expected number of cut edges is the sum of those probabilities over all edges, which is m/2. This holds for every graph, bipartite or not, and it needs no computation beyond counting edges.",
          "The consequence is a baseline that any method must beat to be of interest. A method that returns a cut of m/2 on average has done nothing that a coin cannot do. The lab prints this value for every graph. It is the share of the best cut that a random split achieves: 50 percent on the bipartite graphs, where the best is m, and larger on graphs whose best cut is well below m, such as 83 percent for the complete graph on five nodes.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Take the ring of six. Its best cut is 6, and the expected random cut is 3, which is half of the best. Of the 64 splits, going around the ring the number of changes of side must be even, so the cut is 0, 2, 4 or 6. A cut of c edges can be made by choosing which c of the 6 edges are cut, then choosing the side of the first node, which gives 2 times the number of ways to choose c edges from 6. That is 2 splits for c = 0, 2 times 15 = 30 for c = 2, 2 times 15 = 30 for c = 4 and 2 for c = 6, and 2 + 30 + 30 + 2 = 64 as it should. The average cut is (0·2 + 2·30 + 4·30 + 6·2)/64 = 192/64 = 3, which confirms m/2 = 3.",
          "The same calculation shows how rarely a random split is best. The chance that a random split of the ring of six is perfect is 2/64, about 3.1 percent. For the cube it is 2/256, about 0.8 percent. These are the figures against which the lab's QAOA probabilities of getting a best cut are compared.",
        ],
      },
      {
        h: "Better than one half, and how much better",
        p: [
          "Several simple methods always cut at least half of the edges, not just on average. A greedy method places the nodes one at a time on the side that cuts more of the edges to nodes already placed. When a node is placed, at least half of its edges to earlier nodes are cut, and every edge is counted once, when its later end is placed, so the total is at least m/2. Local search, which moves any node whose move cuts more edges, ends when every node has at least half of its edges cut, and adding that up over all nodes gives a cut of at least m/2. The fourth guide returns to both.",
          "To guarantee more than half, one needs an idea. As I recall, Goemans and Williamson showed in 1995 that a method based on semidefinite programming, followed by a random rounding, returns a cut with expected size at least about 0.878 of the best, in polynomial time. As I also recall, Håstad's work shows that no polynomial-time method can guarantee more than about 16/17, roughly 0.941, unless P equals NP, and later work under another unproven assumption suggests that 0.878 is the best possible. Cited from memory. I mention these because they set the bar for any claim about a quantum method: a method that guarantees less than 0.878 on a family of graphs is not competitive in the worst case with a classical method that is known and fast.",
          "The lab does not implement semidefinite programming. The numbers above are literature results, not lab results.",
        ],
        table: "classical",
      },
      {
        h: "What the table shows",
        p: [
          "Look at the average columns of the table. The averages for greedy and local search range from about 84 percent of the best cut on the ring of six to 100 percent on the ring of five and the complete graph, and they are far above the 50 percent baseline. On the ring of six, greedy averages 5.255 and local search 5.045 against a best of 6, with a worst run of 4, which is above the guaranteed 3 but well short of 6.",
          "The worst-run columns matter as much as the averages. On the cube, both methods have a worst run of 8 against a best of 12, which is two thirds of the best, though both average above 11. A single run of a heuristic can fall well short of its average. Quoting only the average hides that. Running the method several times and keeping the best, as the sixth guide discusses, repairs most of it.",
        ],
      },
      {
        h: "Using the baseline when reading a claim",
        list: [
          "Ask for the ratio against the best cut, not the cut itself. A cut of 8.3 sounds large but is 69 percent of 12 on the cube.",
          "Ask what a random split would give on the same graph. If the claimed value is close to m/2, there is little to report.",
          "Ask whether the best cut is known exactly or only estimated. For graphs larger than a few dozen nodes it is usually estimated.",
          "Ask what classical method was used for comparison, and whether it was the polynomial-time method with the 0.878 guarantee or a plain local search.",
          "Check whether the graph family favours a method. A ring is easy for local methods and a dense random graph is not.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Confusing the expected cut m/2 with a guarantee for every split. Individual splits can cut none of the edges.",
          "Citing 0.878 as a result of the lab. It is a literature result that I recall from memory.",
          "Comparing an approximation ratio on one graph with a worst-case guarantee over all graphs.",
          "Calling a method good because its average is high, when its worst run is poor.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical heuristics tab, compare the guarantee row with the averages on each graph", href: "/max-cut-lab" },
      { label: "Guide: Greedy and local search and where they stall", href: "/max-cut-lab/greedy-and-local-search-and-where-they-stall" },
      { label: "Ising and QUBO Lab: simulated annealing on random Ising problems", href: "/ising-qubo-lab" },
    ],
    faq: [
      { q: "Why is the expected random cut exactly m over 2?", a: "Each edge is cut with probability one half, and the expectation of a sum is the sum of the expectations." },
      { q: "Is 0.878 achievable in practice?", a: "It is a guarantee for a specific method as I recall it. Practical heuristics often do better on the graphs people try, and the guarantee says nothing about those." },
      { q: "Does a method that beats the baseline prove anything?", a: "Only that it does something beyond coin flipping. The question is how it compares with the best classical method of similar cost." },
      { q: "What is an approximation ratio?", a: "The cut found divided by the best cut, for a given graph, or the worst or average of that over a family." },
      { q: "Can a method guarantee a ratio of 1?", a: "Not in polynomial time unless P equals NP, since that would solve Max-Cut exactly." },
    ],
    related: ["greedy-and-local-search-and-where-they-stall", "what-max-cut-is-and-why-it-is-hard", "qaoa-with-one-layer-on-max-cut"],
  },
  {
    slug: "greedy-and-local-search-and-where-they-stall",
    title: "Greedy and local search, and where they stall",
    summary: "Two classical heuristics with a built-in guarantee, an explicit local optimum on the cube that cuts only 8 of 12 edges, and why restarts and larger moves matter.",
    minutes: 8,
    sections: [
      {
        h: "Two methods",
        p: [
          "Greedy construction visits the nodes in some order and puts each on the side that cuts more of the edges to nodes already placed. With no placed neighbours the choice is arbitrary. It makes one pass and never changes a decision. Local search starts from a complete split, often random, and repeatedly moves one node to the other side if that cuts more edges. It stops when no single move helps. The lab runs each method 400 times: greedy with random orders and local search from random starts.",
          "Both are cheap. Greedy takes a number of steps proportional to the number of edges, and each local move costs only the degree of the node. Both carry the guarantee of the third guide, a cut of at least m/2. The question the table answers is how much more they deliver in practice, and the answer depends strongly on the graph.",
        ],
        table: "classical",
      },
      {
        h: "Worked example: a trap on the cube",
        p: [
          "The cube has 8 nodes, numbered 0 to 7 so that two nodes are joined when their numbers differ in exactly one binary digit, and 12 edges. It is bipartite: put the nodes with an even number of ones in their binary form on one side and the rest on the other, and all 12 edges are cut. Now consider the split with nodes 2, 3, 4 and 5 on one side and 0, 1, 6 and 7 on the other. In binary, 2 is 010, 3 is 011, 4 is 100 and 5 is 101.",
          "Count the cut edges. Node 2 is joined to 3, 0 and 6. Node 3 is on its own side, and 0 and 6 are on the other, so two of its three edges are cut. Node 3 is joined to 2, 1 and 7: again one neighbour on its side and two on the other. Node 4 is joined to 5, 6 and 0: 5 is on its side, 6 and 0 on the other. Node 5 is joined to 4, 7 and 1: the same pattern. The nodes 0, 1, 6 and 7 follow by symmetry. Every node has exactly two of its three edges cut, so the cut is 8 times 2 divided by 2, which is 8, and every node is content with its side, since moving it would turn its two cut edges into uncut ones and its one uncut edge into a cut one, which loses. Local search stops here, with a cut of 8 of 12, two thirds of the best.",
          "I enumerated all 256 splits of the cube in Python and found 6 local optima with a cut of less than 12, all with a cut of 8, along with the 2 perfect splits. This one is an example. The lab's worst run of 8 for both methods on the cube is such a trap. The chance of landing in a trap is modest, since the averages are about 11.1 to 11.2 of 12, but the traps are there, and a single run cannot know it is stuck.",
        ],
      },
      {
        h: "Reading the table",
        p: [
          "The ring of five and the complete graph on five nodes are solved by both methods in every run, and so is the two-triangle graph by greedy. The Petersen graph shows a contrast: greedy averages 11.58 with a worst of 10, while local search found the best cut of 12 in every one of its 400 runs. So local search was better here, and greedy's average of 96.5 percent of the best hides a worst case of 83 percent. On the cube the two are about equal, and on the ring of six greedy averages slightly higher than local search, 5.255 against 5.045.",
          "No general ranking follows. These are seven graphs of 5 to 10 nodes, and the ordering depends on the graph. What does follow is that single runs vary a lot more than the averages suggest, and that the worst cases are where the guarantee of m/2 is visible: on the ring of six the worst run is 4, which exceeds 3 but is far from 6.",
        ],
      },
      {
        h: "Escaping a trap",
        p: [
          "Three standard remedies exist. Restarts: run the method from many random starts and keep the best result. On the cube, if a single run falls into a trap with probability p, then k independent runs all fail with probability p to the power k. I did not measure p for the cube separately. The average cut and the worst cut in the table suggest that p is well below one half, so a handful of restarts would almost always find 12, but this is an inference from the table and I did not run it.",
          "Larger moves: allow a pair of nodes to move together, or accept a worse split for a while. Simulated annealing, which the Ising and QUBO Lab demonstrates on random Ising models, does the second. In the trap above, moving any single node loses one edge, so a method that tolerates one step downhill and then continues could escape.",
          "Better starting points: begin from a split produced by a different method, such as an eigenvector of the graph, which I recall as a standard spectral idea and cite from memory. The lab does not implement it.",
        ],
      },
      {
        h: "What this means for comparisons",
        p: [
          "A fair comparison of any method, quantum or not, with local search must give local search restarts and a time budget equal to the method's total cost, including preparation and repeated sampling. The lab's classical rows use 400 runs only to estimate averages and worst cases, not as a solver budget. In the sixth guide the same point appears from the quantum side: a method's expected best of k samples must be set against a classical method's best of k runs.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Judging a heuristic by its average alone. Look at the worst run too.",
          "Assuming local search finds the best cut on a bipartite graph. The cube shows that it need not.",
          "Giving a quantum method many samples and a classical one a single run.",
          "Treating the order of the nodes in greedy as irrelevant. It changes the result.",
          "Generalising from seven small graphs.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical heuristics tab, select the cube and compare the average with the worst run", href: "/max-cut-lab" },
      { label: "Guide: Random cuts and the one-half guarantee", href: "/max-cut-lab/random-cuts-and-the-one-half-guarantee" },
      { label: "Guide: Samples, best of k and fair comparison", href: "/max-cut-lab/samples-best-of-k-and-fair-comparison" },
    ],
    faq: [
      { q: "Why does local search stop at 8 on the cube?", a: "Every node has two of its three edges cut, so no single move helps. The split is a local optimum but not a global one." },
      { q: "Does the order of nodes matter in greedy?", a: "Yes. The lab uses random orders and reports the average and the worst of 400." },
      { q: "Are the guarantees tight?", a: "Not on these graphs. The worst runs are above m/2. Tight examples exist in general, and I do not construct them here." },
      { q: "Is local search used in practice?", a: "Yes, usually with restarts or other moves. The plain version is a baseline." },
      { q: "Could a quantum method escape such traps?", a: "That is the hope for annealing and QAOA, but the lab does not show it. Classical methods with restarts already solve the lab's graphs." },
    ],
    related: ["random-cuts-and-the-one-half-guarantee", "samples-best-of-k-and-fair-comparison", "qaoa-with-one-layer-on-max-cut"],
  },
  {
    slug: "qaoa-with-one-layer-on-max-cut",
    title: "QAOA with one layer on Max-Cut",
    summary: "The circuit in words, the exact result on a ring and on the cube checked against a closed formula, the lab's table of expected cuts and chances of a best cut, and what the numbers do and do not say.",
    minutes: 9,
    sections: [
      {
        h: "The circuit",
        p: [
          "The quantum approximate optimisation algorithm, QAOA, uses one qubit per node. It starts from an equal superposition of all 2^n splits, so every split has the same amplitude. A layer then does two things. First a phase is applied to each split that is proportional to its cut value: the split z gets the phase e^(−i γ C(z)), where C(z) is the number of cut edges and γ is an adjustable angle. In circuit terms this is one two-qubit phase gate per edge. Second, every qubit is rotated about the X axis by an angle β, which mixes amplitude between splits that differ in one node. The state after one layer depends on γ and β. Measuring all qubits returns one split, and the quantity of interest is the expected cut over many measurements.",
          "The classical part is choosing the two angles. The lab searches a grid of 24 values of γ in (0, π) and 24 of β in (0, π/2) and reports the best. The exact state of all n qubits is simulated, which needs 2^n complex numbers and is why the lab stops at 10 nodes. No noise is modelled. Any claim about hardware must add the effect of errors, which the lab does not.",
        ],
      },
      {
        h: "A closed formula, and what it predicts",
        p: [
          "For graphs with no triangles, as I recall from the literature on the MaxCut one-layer result, the expected value of one edge has a closed form: one half plus one quarter of sin(4β) sin γ times the sum of cos γ raised to the power d_u − 1 and cos γ raised to the power d_v − 1, where d_u and d_v are the degrees of the two ends. Cited from memory. I checked it against the lab on two graphs instead of trusting it.",
          "For the ring, every degree is 2, so the bracket is 2 cos γ and the edge value is one half plus one half sin(4β) sin γ cos γ. At β = π/8 and γ = π/4, sin(4β) = 1 and sin γ cos γ = 1/2, so the edge value is 1/2 + 1/4 = 3/4. With six edges the expected cut is 4.5, a ratio of 0.75 against the best of 6. The NumPy script in the last guide optimised the two angles without using the formula and printed a best expected cut of 4.5 and a ratio of 0.75. The lab's grid gives 4.4941, a ratio of 0.749, slightly under because 24 grid steps do not land exactly on π/4 and π/8.",
          "For the cube every degree is 3, so the bracket is 2 cos² γ and the edge value is one half plus one half sin(4β) sin γ cos² γ. With sin(4β) = 1, maximise sin γ cos² γ: setting the derivative to zero gives tan² γ = 1/2, so sin γ = 1/√3 and cos² γ = 2/3, and the product is 2/(3√3) = 0.3849. The edge value is 1/2 + 0.1925 = 0.6925. With 12 edges the expected cut is 8.3094, a ratio of 0.6925. The script printed 8.3094 and 0.6925. The lab's grid gives 8.3037 and 0.692. These agree with the 0.6924 that I recall from the original QAOA paper for three-regular graphs, cited from memory.",
        ],
        formula: [
          "<C_edge> = 1/2 + (1/4) sin(4 beta) sin(gamma) ( cos^(d_u - 1)(gamma) + cos^(d_v - 1)(gamma) )",
          "ring:  best 3/4 per edge        cube:  best 1/2 + 1/(3 sqrt 3) = 0.6925 per edge",
        ],
      },
      {
        h: "The lab's results",
        p: [
          "The table lists the best grid angles for each graph, the expected cut, the ratio to the best cut and the probability that one measurement returns a best cut. Four things stand out. The ratio is above the random baseline of 0.5 on every graph, and ranges from 0.692 on the cube to 0.982 on the complete graph on five nodes. The ratio is lowest on the sparse bipartite graphs, where the best cut is as large as it can be and a local method has no trouble, and highest on the dense graph, where almost every split is already good. The chance of measuring a best cut is large on small graphs, 87.6 percent on the ring of five and 96.2 percent on the complete graph, and falls to 18.1 percent on the cube and 16.6 percent on the Petersen graph. And that chance is far above uniform guessing: on the cube, a best cut is 2 of 256 splits, 0.8 percent, so 18.1 percent is 23 times higher.",
        ],
        table: "qaoa",
      },
      {
        h: "What the numbers say and do not say",
        p: [
          "They say that one layer of QAOA concentrates probability on good cuts, and by an amount that matches theory on the two graphs where the theory applies. They do not say that QAOA beats classical methods. On the cube a single run of greedy or local search averages above 11 of 12, a ratio above 0.92, while one QAOA measurement averages 8.3, a ratio of 0.69, and the classical run costs a handful of operations. The comparison that favours QAOA is on the probability of a best cut per sample against uniform sampling, which is not the right classical baseline.",
          "Two further cautions. The grid optimum depends on the graph, so on a real device the angles must be found by running the circuit, which costs additional samples. And the lab's graphs are small enough that the whole state is simulated exactly. At sizes where exact simulation is impossible, the angles must be found some other way, and the expected cut must be estimated from measurements.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting the ratio of the expected cut as if a single run returned it. A measurement returns one split, which can be better or worse.",
          "Comparing one-layer QAOA with random sampling and calling it an advantage.",
          "Applying the closed formula to graphs with triangles. It does not hold there. The lab's two-triangle and complete graphs are not covered by it.",
          "Forgetting that the angles are tuned per graph. A fixed pair gives a lower ratio.",
          "Reading the lab's noiseless results as hardware results.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QAOA tab on the ring of six, move gamma to 0.79 and beta to 0.39", href: "/max-cut-lab" },
      { label: "Lab: QAOA tab on the cube, find the angles that give 8.3", href: "/max-cut-lab" },
      { label: "Guide: More layers and what changes at scale", href: "/max-cut-lab/more-layers-and-what-changes-at-scale" },
    ],
    faq: [
      { q: "What do gamma and beta do?", a: "Gamma sets how strongly the cut value shapes the phase of each split. Beta sets how strongly amplitude moves between neighbouring splits." },
      { q: "Why does the grid stop at gamma of pi and beta of pi over 2?", a: "It is a practical choice. Cut values are whole numbers, so the phase repeats with period 2 pi in gamma. I did not prove that this range contains every best pair of angles, but it contains the optimum for the ring and the cube." },
      { q: "Is one layer enough?", a: "Not to match the best classical guarantees. More layers raise the ratio, as the seventh guide shows with two runs I did outside the lab." },
      { q: "Why is the formula only for triangle-free graphs?", a: "A triangle adds paths that the simple expression leaves out. For such graphs the lab's exact simulation is the reliable tool." },
      { q: "Does the lab simulate noise?", a: "No. The state is exact and noiseless." },
    ],
    related: ["more-layers-and-what-changes-at-scale", "samples-best-of-k-and-fair-comparison", "greedy-and-local-search-and-where-they-stall"],
  },
  {
    slug: "samples-best-of-k-and-fair-comparison",
    title: "Samples, best of k and fair comparison",
    summary: "Why a solver reports the best of many runs, how to compute the expected best of k samples exactly from a distribution, what the lab's table shows for random and QAOA samples, and what a fair comparison needs.",
    minutes: 8,
    sections: [
      {
        h: "Best of k",
        p: [
          "A randomised method returns a different answer each time. The practical response is to run it several times and keep the best. The quantity that matters is then the expected value of the largest of k independent results, not the average of one. For Max-Cut this is easy to compute exactly when the distribution of cut values is known. Let F(v) be the probability that one sample cuts at most v edges. The probability that the best of k samples cuts at most v is F(v) to the power k, because all k must be at most v. The expected best is the sum over v of v times the difference between F(v)^k and F(v − 1)^k.",
          "The lab uses exactly this. For a graph it computes the probability of each cut value in two ways: for a uniformly random split, by counting how many of the 2^n splits have each value, and for the one-layer QAOA state at its best grid angles, by summing the measured probability over all splits with that value. Then it evaluates the formula for any k. The independent NumPy check agreed with the lab's numbers to better than 10^−12 for k of 1, 3 and 10 on all seven graphs.",
        ],
        formula: [
          "F(v) = probability that one sample has cut at most v",
          "E[best of k] = sum over v of  v * ( F(v)^k - F(v-1)^k )",
        ],
      },
      {
        h: "Worked example: the ring of six",
        p: [
          "For uniform random splits of the ring of six the probabilities of cuts 0, 2, 4 and 6 are 2/64, 30/64, 30/64 and 2/64, from the third guide. The cumulative values are F(0) = 2/64 = 0.03125, F(2) = 32/64 = 0.5, F(4) = 62/64 = 0.96875 and F(6) = 1. For k = 3 the cubes are 0.0000305, 0.125, 0.9092 and 1. The expected best is 0 times 0.0000305 plus 2 times (0.125 − 0.0000305) plus 4 times (0.9092 − 0.125) plus 6 times (1 − 0.9092). That is 0.25 + 3.137 + 0.545 = 3.932. The lab's table says 3.93.",
          "For the QAOA state the table gives 5.239 for k = 3. So three measurements of the QAOA state return, on average, a best cut of 5.24, against 3.93 for three random splits. With ten samples the figures are 5.920 for QAOA and 4.542 for random splits, out of a best of 6.",
        ],
        table: "samples",
      },
      {
        h: "What the table shows",
        p: [
          "In every row QAOA samples beat random samples, and the gap shrinks with k as both approach the best. On the cube, with ten samples, QAOA gives 11.547 of 12 against 8.609 for random splits. On the Petersen graph the figures are 11.836 of 12 against 10.443. The advantage over random is large for small k and for the graphs where the best cut is rare, and vanishes where nearly every split is good, as on the complete graph, where ten samples of either source reach 6.0.",
          "This confirms that the QAOA state is concentrated on good cuts, which the previous guide established. It does not show that QAOA is a good solver, because random sampling is a weak baseline.",
        ],
      },
      {
        h: "How many samples to see a best cut",
        p: [
          "A second view of the same distributions asks how many samples are needed before a best cut has appeared with 95 percent confidence. If one sample is a best cut with probability p, then k samples contain at least one with probability 1 − (1 − p)^k, and this reaches 0.95 when k is at least ln(0.05)/ln(1 − p). For the ring of six, a random split is best with p = 2/64 = 0.031, which needs 95 samples, while the QAOA state has p = 0.275 and needs 10. For the cube a random split is best with p = 2/256 = 0.0078, which needs about 382 samples, and the QAOA state has p = 0.181 and needs 15.",
          "These are counts of samples, and the earlier caution applies: they ignore the cost of making each sample, and a local search on the cube finds a best cut in most of its runs at a cost of a few dozen operations each. The figures still show how strongly the one-layer state is concentrated, and why the lab's best-of-k gap is large for small k.",
        ],
      },
      {
        h: "What a fair comparison needs",
        list: [
          "A strong classical baseline run with the same total cost. For Max-Cut this means local search with restarts, not a single run, and where possible the polynomial-time method with the best known guarantee.",
          "An honest count of cost. One QAOA sample requires preparing the state and measuring it. On hardware that cost includes the gates, the repetitions and the classical optimisation of the angles. The lab's table counts samples, not cost.",
          "Graphs at a size where the classical method struggles. On 5 to 10 nodes every method finds the best cut, as the table shows for k = 10.",
          "More than one graph family, and the worst case as well as the average.",
          "A statement of whether the best cut is known. At larger sizes it is usually not, and results are quoted against the best known cut.",
        ],
      },
      {
        h: "A note on the classical side",
        p: [
          "I did not compute the expected best of k runs of local search in the lab. It could be done by simulation, and the averages in the classical table give a hint: on the cube a single run of local search averages 11.12, which already exceeds the expected best of three QAOA samples, 9.92. Taking the best of 10 local-search runs would be higher still. So on this graph, per sample, the classical method wins by a wide margin. The comparison per unit of computing cost is not available from the lab.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing the best of k quantum samples with a single classical run.",
          "Quoting the average of k samples when the solver reports the best.",
          "Ignoring the cost of finding the angles.",
          "Using random sampling as the only baseline.",
          "Extrapolating from graphs of 10 nodes to graphs of 1,000.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Best of many samples tab, move k from 1 to 10 on the cube", href: "/max-cut-lab" },
      { label: "Guide: Greedy and local search and where they stall", href: "/max-cut-lab/greedy-and-local-search-and-where-they-stall" },
      { label: "Quantum Annealing Lab: guide on simulated annealing and fair comparison", href: "/quantum-annealing-lab/simulated-annealing-and-fair-comparison" },
    ],
    faq: [
      { q: "Why is the expected best of k not k times the average?", a: "The best of several draws is larger than a single draw, and it saturates at the best cut, so it grows much more slowly than k." },
      { q: "Does the formula need independent samples?", a: "Yes. The measured QAOA samples are independent, since each run starts from a fresh state." },
      { q: "Why do both sources reach 6 on the complete graph?", a: "Because 20 of its 32 splits are best cuts, so a few draws almost surely contain one. The lab counts 20 best splits, a split and its mirror image counted separately." },
      { q: "Is best of k the right figure of merit?", a: "For a solver that reports its best result, yes. Other settings, such as sampling many good solutions, need other measures." },
      { q: "Where can I see the classical comparison done properly?", a: "In published benchmarking papers on annealers and QAOA. I do not rely on any specific one here." },
    ],
    related: ["qaoa-with-one-layer-on-max-cut", "greedy-and-local-search-and-where-they-stall", "more-layers-and-what-changes-at-scale"],
  },
  {
    slug: "more-layers-and-what-changes-at-scale",
    title: "More layers and what changes at scale",
    summary: "What a second layer buys on the ring and the cube, in two runs done outside the lab, and the costs that grow with layers and with graph size: parameters, circuit depth, simulation and measurement.",
    minutes: 8,
    sections: [
      {
        h: "Adding layers",
        p: [
          "A QAOA circuit with p layers repeats the phase step and the mixing step p times, each with its own pair of angles. The total number of angles is 2p. More layers give the circuit more freedom, and the best expected cut cannot get worse as layers are added, since the extra layers can be set to do nothing. In the limit of very many layers, as I recall from the original paper, the method can approach the exact answer, because it then resembles a slow adiabatic change. Cited from memory.",
          "The price is paid on three fronts. The circuit has more gates, since each layer applies one two-qubit phase gate per edge and one rotation per qubit. The classical search for angles has more dimensions. And on real hardware, every added gate adds error, so beyond some depth the noise erases the gain. The lab simulates one layer only. The numbers in this guide for two layers are from a separate Python run that I describe below, and the lab does not reproduce them.",
        ],
      },
      {
        h: "What two layers do: two runs",
        p: [
          "The script in the last guide also optimises two layers, using 30 random starting points for the four angles and a Nelder-Mead search from each, and keeping the best. For the ring of six it printed a best expected cut of 5.0, a ratio of 0.8333, against 4.5 and 0.75 for one layer. For the cube it printed 9.6953 and 0.8079, against 8.3094 and 0.6925 for one layer.",
          "The ring result has a clean form that I recall from the literature: for a ring, p layers give a ratio of (2p + 1)/(2p + 2), which is 3/4 at p = 1 and 5/6 at p = 2. Cited from memory. The printed values match it, 0.75 and 0.8333. I checked this on only one ring and two values of p, so I do not claim to have verified the formula in general. For the cube, there is no such formula that I recall, and the figure 0.8079 is simply the best of 30 searches. A larger number of starting points could find a better value, and I did not try. So 0.8079 is a lower bound on the best two-layer ratio for the cube in the sense that the true optimum is at least that, and I do not know how much higher it is.",
          "Both runs were done once, with a fixed seed. They show the direction, that two layers improve on one by about eight percentage points on the ring and about 12 on the cube, but not more.",
        ],
      },
      {
        h: "What grows with graph size",
        list: [
          "Classical simulation. The exact state has 2^n amplitudes. At 10 nodes that is 1,024. At 30 nodes it is over a billion, and at 50 it is far beyond any memory. This is why the lab stops at 10, and why published simulations of larger problems use approximate methods or a restricted structure, which I do not describe.",
          "Gate count. Each layer needs one two-qubit gate per edge. The cube has 12 edges and the Petersen graph 15, so one layer of the second needs 15 phase gates and 10 rotations. A graph with a million edges needs a million two-qubit gates per layer.",
          "Connectivity. The graph's edges must be mapped onto the connections of the device. A graph that does not match needs extra swap gates. The Ising and QUBO Lab and the annealing lab describe the analogous embedding overhead.",
          "Angle search. Each evaluation of the expected cut on hardware needs many measurements, and finding the angles needs many evaluations. I recall that the optimisation can be hard, and that for some problems the landscape of angles becomes very flat as the system grows. This is reported in the literature as barren plateaus. Cited from memory, and I do not rely on it.",
          "Measurement. Estimating an expected cut to a given accuracy needs a number of samples that grows as the inverse square of the accuracy.",
        ],
      },
      {
        h: "Worked example: counting gates",
        p: [
          "Count the gates for the two graphs above. One layer on the ring of six uses 6 two-qubit phase gates, one per edge, and 6 single-qubit rotations, 12 gates in all. Two layers use 24. One layer on the cube uses 12 phase gates and 8 rotations, 20 gates, and two layers use 40. The angle search grows too: one layer has 2 parameters, two layers have 4, and the Nelder-Mead search for the cube in the script used 30 starting points each needing many evaluations of the 256-amplitude state, which is trivial here and would be a large number of hardware runs on a device.",
          "This counting ignores the extra swap gates that a device with limited connections would need, and the cost of compiling each phase gate into the device's native operations. It gives only the lower bound set by the graph.",
        ],
      },
      {
        h: "What this means for claims",
        p: [
          "A claim that QAOA reaches a given ratio should state the number of layers, the graph family, the size, whether the angles were optimised on the same instance or transferred from another, and whether the expected cut or the best of many samples is quoted. A ratio of 0.8 at two layers on a ten-node cube says little about a thousand-node random graph.",
          "It should also be set against the classical guarantee of about 0.878 that I recall for the semidefinite method. A one-layer ratio of 0.69 on three-regular graphs is well below it, and the ring's 5/6 at two layers is also below it. Whether more layers close the gap on large graphs, at costs that classical methods cannot match, is an open research question as far as I know, and the lab cannot answer it.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the two-layer numbers as lab results. They come from a separate script and are best of 30 starts.",
          "Assuming that more layers always help on hardware. Noise grows with depth.",
          "Comparing ratios at different layer counts without stating them.",
          "Quoting the ring formula for other graphs.",
          "Forgetting the cost of the classical optimisation loop.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QAOA tab on the ring of six, find the one-layer optimum near 4.5", href: "/max-cut-lab" },
      { label: "Guide: Reproduce the Max-Cut lab in Python, which also prints the two-layer values", href: "/max-cut-lab/reproduce-the-max-cut-lab-in-python" },
      { label: "Quantum Annealing Lab: a different route to the same Ising problems", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Can QAOA ever get worse with more layers?", a: "Not in the best expected cut, since extra layers can be set to the identity. A given search may still find a worse local optimum." },
      { q: "Why does the lab stop at one layer?", a: "Because finding the best angles for more layers needs a search in four or more dimensions, which would slow the page. I did it offline for two layers." },
      { q: "Is the ring formula exact?", a: "I recall it as an exact result for rings from the literature, and my two values agree. I did not verify it further." },
      { q: "How many layers does a useful run need?", a: "I do not know and the lab cannot say. It depends on the graph, the size and the target ratio." },
      { q: "Do the angles transfer between graphs?", a: "Some work reports that angles found on one graph work reasonably on similar graphs. I cite this from memory and the lab does not test it." },
    ],
    related: ["qaoa-with-one-layer-on-max-cut", "samples-best-of-k-and-fair-comparison", "reproduce-the-max-cut-lab-in-python"],
  },
  {
    slug: "reproduce-the-max-cut-lab-in-python",
    title: "Reproduce the Max-Cut lab in Python",
    summary: "A NumPy and SciPy script that checks the Ising form of Max-Cut, simulates QAOA exactly on the ring of six and the cube, and optimises one and two layers, with the real output of one run explained line by line.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script uses NumPy and the optimiser in SciPy, and nothing else. It builds two graphs, the ring of six and the cube, and for each it does three things. It builds the table of cut values for all 2^n splits. It checks, on every split, that the Ising energy, the sum over edges of s_i s_j, equals m minus twice the cut. And it simulates the QAOA state exactly, optimises the angles for one layer and for two layers by starting a Nelder-Mead search from 30 random points and keeping the best, and prints the best expected cut and its ratio to the best cut.",
          "I ran the script exactly as printed and copied its output without editing. The state simulation is written independently of the lab's TypeScript: it applies the phase as a vector multiplication and each single-qubit rotation as a small tensor contraction, while the lab loops over amplitude pairs. The two agreed to 1.6 times 10^−13 on all seven graphs of the lab for the one-layer expected cut, the probability of a best cut and the expected best of 1, 3 and 10 samples, which is the check described in the sixth guide.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "What I got",
        code: OUT,
        p: [
          "The first line for each graph shows its number of edges, its best cut, the random-split expectation m/2 and the maximum mismatch of the Ising identity over all splits, which is exactly 0. That confirms the identity E = m − 2 cut on 64 splits for the ring and 256 for the cube.",
          "The one-layer lines print 4.5 and 0.75 for the ring and 8.3094 and 0.6925 for the cube. These match the closed formula in the fifth guide: three quarters per edge for the ring, and one half plus 1/(3 times the square root of 3), which is 0.6925, per edge for the cube. The lab's coarse grid gives 4.4941 and 8.3037, slightly lower because it does not land exactly on the optimal angles. The two-layer lines print 5.0 and 0.8333 for the ring and 9.6953 and 0.8079 for the cube. These are the values used in the seventh guide.",
        ],
      },
      {
        h: "How each part works",
        p: [
          "The cut table loops over every integer from 0 to 2^n − 1, reads node i's side as bit i, and counts the edges whose end bits differ with an exclusive-or. The simulation starts every amplitude at 1/sqrt(N). A layer multiplies each amplitude by e^(−iγ C), where C is the cut table, and then applies the rotation exp(−iβX) to each qubit by reshaping the vector into an array with one axis of length 2 per qubit and contracting a two-by-two matrix with one axis at a time. The probability of each split is the squared magnitude of its amplitude, and the expected cut is the dot product of the probabilities with the cut table.",
          "The optimiser minimises the negative of the expected cut. Nelder-Mead needs no gradients and is fine for two to four parameters, though it can stop at a local optimum, which is why the script starts it from 30 random points. The random generator is seeded, so a rerun gives the same starting points. I ran the script once with this seed and did not test other seeds, so the later decimals of the two-layer values may move.",
        ],
      },
      {
        h: "Checks you can run",
        p: [
          "Add the ring of five to the dictionary of graphs, with edges (i, (i + 1) mod 5), and compare your one-layer expected cut with the lab's 3.7451, which is the grid value. Your optimiser should find a slightly higher value. I did not run this variant, so I cannot give you the number.",
          "Add a third layer for the ring of six. The formula for rings that I recall predicts 0.875 for three layers. I did not run it. If your search returns less, the likely cause is a poor local optimum, and more random starts should fix it. If it returns more, check the script for an error, since the cited formula would then be wrong or misapplied.",
          "Compute the expected best of k samples by passing the probabilities from qaoa_probs into the formula of the sixth guide. Your values should match the lab's table to within the difference between the optimised and the grid angles.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Add weights to the edges. Multiply each edge's contribution to the cut table and the phase by its weight.",
          "Replace the exact simulation by sampling and see how many shots are needed to estimate the expected cut to 0.01.",
          "Write the local search of the fourth guide and measure its worst run on the cube yourself.",
          "Try a graph with 14 or 16 nodes and time the exact simulation. The memory grows as 2^n.",
          "Use the Ising and QUBO Lab's conversion to write the QUBO matrix of the cube and verify its lowest value is minus 12.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading qubit order incorrectly. The script uses node i as bit i, and the reshape puts the highest bit on axis 0, which only matters if you print states.",
          "Trusting the optimiser's output after a single start.",
          "Comparing numbers from the script with the lab's grid values and calling the difference an error. The grid is coarse.",
          "Treating the two-layer values as lab results.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the one-layer values with the QAOA tab on the ring of six and the cube", href: "/max-cut-lab" },
      { label: "Guide: QAOA with one layer on Max-Cut", href: "/max-cut-lab/qaoa-with-one-layer-on-max-cut" },
      { label: "Guide: More layers and what changes at scale", href: "/max-cut-lab/more-layers-and-what-changes-at-scale" },
    ],
    faq: [
      { q: "Do I need a quantum library?", a: "No. The state is a vector of complex numbers and the gates are matrix operations written in NumPy." },
      { q: "How long does it take?", a: "About a minute on an ordinary computer, mostly the 30 searches for two layers on the cube." },
      { q: "Will I get the same numbers?", a: "The identity check and the one-layer values, yes. The two-layer values depend on the starting points and may differ in the later decimals." },
      { q: "Why SciPy?", a: "For the optimiser. Everything else is NumPy." },
      { q: "Can I use it on bigger graphs?", a: "Up to roughly 20 nodes on a laptop, with time and memory doubling for each added node." },
    ],
    related: ["qaoa-with-one-layer-on-max-cut", "more-layers-and-what-changes-at-scale", "max-cut-as-an-ising-energy"],
  },
];

export function getGuide(slug: string): McGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
