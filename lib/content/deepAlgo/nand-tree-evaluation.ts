import type { DeepProfile } from "../deepTypes";

export const nandTreeEvaluation: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "What the 2007 Hamiltonian NAND tree paper proved, and in which model",
      body: [
        "Farhi, Goldstone and Gutmann work in the Hamiltonian oracle model. The input is not handed over as a gate that returns bits. It is a Hamiltonian H_O, a sum of terms acting on orthogonal subspaces, where each term has one of two forms chosen by one input bit. An algorithm may evolve under g(t)·H_O + H_A(t) with |g(t)| ≤ 1, where H_A(t) is any Hamiltonian that does not depend on the input. Cost is total evolution time. This is the continuous-time analogue of counting queries.",
        "Their graph is a full binary tree of depth n with N = 2ⁿ leaves. Each leaf has a partner vertex; an edge between leaf and partner means the leaf bit is 1, no edge means 0. The root is joined to vertex 0 of a runway, a line of vertices numbered from −M to M with M much larger than the packet. The full Hamiltonian is minus the adjacency matrix of this graph, so the algorithm is a continuous-time quantum walk.",
        "On the runway the energies are E(θ) = −2 cos θ. The paper sends a right-moving packet of length L = γ√N, built near E = 0 (θ = π/2), with its right edge at vertex 0, and lets it evolve for time t = L/2. Transmission through the junction has amplitude T(E) = 2i sin θ / (2i sin θ + y(E)), where y(E) is the ratio of the amplitude at the root to the amplitude at runway vertex 0. Each node’s ratio Y obeys Y = −1/(E + Y′ + Y″) from its two children, and Y(−E) = −Y(E), so it is enough to study E > 0.",
        "As E approaches 0 from above, a leaf with bit 0 has Y → −∞ and a leaf with bit 1 has Y → 0, and the recursion becomes NAND. At the root, value 1 gives y(0) = 0 and T(0) = 1 (the packet passes); value 0 gives y(0) = ∞ and T(0) = 0 (the packet reflects). The quantitative part of the paper bounds |T(E) − T(0)| ≤ 8√N·|E| for |E| < 1/(16√N), which is why the packet must be of length order √N, and shows the error probability is O(1/√γ) independent of N.",
        "The lower bound reduces parity of √N bits to a Hamiltonian NAND tree and adapts the hybrid argument of Bennett, Bernstein, Brassard and Vazirani to continuous time, giving time Ω(√N) for every algorithm in the model, whatever input-independent Hamiltonian it adds. The arXiv record shows that the first version (14 February 2007) had a slightly weaker run time and that version 2 (22 February 2007) improved it to √N by sharpening the estimates in Section 3.",
      ],
      table: {
        caption: "The founding results as stated in the papers and pages opened on 26 December 2026",
        headers: ["Result", "Authors and year", "Model", "Bound"],
        rows: [
          ["Classical randomized pruning optimal for uniform trees", "Saks and Wigderson, FOCS 1986", "Classical decision trees", "Θ(N^0.7537) for the binary NAND tree, as later papers state it"],
          ["Lower bound for read-once functions", "Barnum and Saks, arXiv January 2002", "Quantum queries, bounded error", "Ω(√N)"],
          ["Hamiltonian NAND tree", "Farhi, Goldstone and Gutmann, 2007; Theory of Computing 2008", "Hamiltonian oracle", "Time ∝ √N, with matching Ω(√N)"],
          ["Discrete-query conversion", "Childs, Cleve, Jordan and Yonge-Mallo, 2007; Theory of Computing 2009", "Standard queries", "N^(1/2 + O(1/√log N))"],
          ["Any AND-OR formula", "Ambainis, Childs, Reichardt, Špalek and Zhang, FOCS 2007", "Standard queries", "N^(1/2+o(1)); O(√N) if approximately balanced"],
          ["Span programs equal adversary bound", "Reichardt, 2010 (Reflections paper)", "Standard queries, any Boolean function", "Q(f) = Θ(Adv±(f))"],
        ],
      },
    },
    {
      heading: "Tracing a 16-leaf tree and a one-leaf change",
      body: [
        "The worked example uses depth 4 (N = 16) with leaves chosen for this page: tree A has leaves 1011 0010 1110 0101 and tree B is the same except that the eighth leaf is 1. The site’s quantum walk dictionary entry compares √N with N^0.753 at N = 2²⁰; here the point is to follow one small tree through every stage, classical and quantum, so that each number can be checked by hand or by the short script further down.",
        "Each internal value is the NAND of the two values directly beneath it. In game language, a node’s value is 1 when the player to move there has a winning move, which means a move to a child of value 0. NAND says exactly that: the parent is 1 unless both children are 1.",
      ],
      table: {
        caption: "Bottom-up evaluation of trees A and B (computed for this page; level 4 is the leaves, level 0 the root)",
        headers: ["Level", "Nodes", "Tree A values", "Tree B values"],
        rows: [
          ["4 (leaves)", "16", "1 0 1 1 0 0 1 0 1 1 1 0 0 1 0 1", "1 0 1 1 0 0 1 1 1 1 1 0 0 1 0 1"],
          ["3", "8", "1 0 1 1 0 1 1 1", "1 0 1 0 0 1 1 1"],
          ["2", "4", "1 0 1 0", "1 1 1 0"],
          ["1", "2", "1 1", "0 1"],
          ["0 (root)", "1", "0", "1"],
        ],
      },
      after: [
        "Trying each single-leaf flip of tree A in NumPy shows that only the eighth, thirteenth and fifteenth leaves change the root. The other thirteen flips leave the root at 0, which is why a reader that stops early can still be right.",
      ],
    },
    {
      heading: "Counting classical leaf reads on the same tree",
      body: [
        "The randomized algorithm that Saks and Wigderson analysed works top-down: at each NAND gate pick one child at random and evaluate it recursively; if it returns 0 the gate is 1 and the other child is skipped; otherwise evaluate the other child too. Its expected cost on a given input can be computed exactly with the same recursion, averaging over the two orders at each gate.",
        "For tree A the exact expectation is 8.25 leaves out of 16. A simulation of 100,000 runs gave a mean of 8.242, with the number of leaves read ranging from 4 (in 3,265 runs) to 15 (in 172 runs). For tree B the expectation is 7.4375. Checking all 65,536 inputs of depth 4 exhaustively, the largest expected cost is 8.75 leaves, reached on an input whose root is 0.",
        "The worst case follows a two-line recursion. Let W₀(n) and W₁(n) be the worst expected cost for trees of depth n whose root is 0 or 1. A root of value 0 needs both children equal to 1, so both are read: W₀(n) = 2·W₁(n − 1). A root of value 1 is worst when one child is 0 and the other 1, so that with probability 1/2 the algorithm first reads the 1-child in vain: W₁(n) = W₀(n − 1) + W₁(n − 1)/2. With W₀(0) = W₁(0) = 1 this reproduces the exhaustive values 2, 3, 5.5 and 8.75 for depths 1 to 4, and its growth rate is the largest root of x² = x/2 + 2, which is (1 + √33)/4 ≈ 1.6861. Since log₂ 1.6861 ≈ 0.7537, the cost is order N^0.7537.",
      ],
      table: {
        caption: "Worst-case expected leaf reads of randomized alpha-beta on balanced binary NAND trees (computed for this page; depths 1–4 also checked by exhaustive search)",
        headers: ["Depth n", "Leaves N", "Worst expected reads", "((1 + √33)/4)ⁿ", "Ratio"],
        rows: [
          ["1", "2", "2", "1.69", "1.186"],
          ["2", "4", "3", "2.84", "1.055"],
          ["3", "8", "5.5", "4.79", "1.147"],
          ["4", "16", "8.75", "8.08", "1.083"],
          ["8", "256", "72.05", "65.34", "1.103"],
          ["12", "4,096", "584.97", "528.11", "1.108"],
          ["16", "65,536", "4,733.5", "4,268.8", "1.109"],
          ["30", "1,073,741,824", "7,109,694", "6,409,351", "1.109"],
        ],
      },
      code: {
        caption: "nand_tree.py. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3. Output, one line per tree (root, expected classical reads, transmission at E = 0.1, 0.01, 0.001): 0 8.25 [0.6808, 0.0167, 0.0002] and 1 7.4375 [0.7661, 0.9988, 1.0].",
        lines: [
          "import numpy as np",
          "leaves = [1,0,1,1, 0,0,1,0, 1,1,1,0, 0,1,0,1]",
          "def nand(a, b): return 1 - (a & b)",
          "def cost(lv):   # randomized alpha-beta: (value, expected leaves read)",
          "    if len(lv) == 1: return lv[0], 1.0",
          "    (va, ca), (vb, cb) = cost(lv[:len(lv)//2]), cost(lv[len(lv)//2:])",
          "    first_a = ca + (0 if va == 0 else cb)",
          "    first_b = cb + (0 if vb == 0 else ca)",
          "    return nand(va, vb), (first_a + first_b) / 2",
          "def y_root(lv, E):   # amplitude ratio recursion, H = -adjacency",
          "    ys = [-1/(E - 1/E) if b else -1/E for b in lv]",
          "    while len(ys) > 1:",
          "        ys = [-1/(E + ys[i] + ys[i+1]) for i in range(0, len(ys), 2)]",
          "    return ys[0]",
          "def transmission(lv, E):",
          "    s = np.sin(np.arccos(-E/2))",
          "    return abs(2j*s / (2j*s + y_root(lv, E)))**2",
          "flipped = leaves.copy(); flipped[7] = 1",
          "for lv in (leaves, flipped):",
          "    v, c = cost(lv)",
          "    print(v, c, [round(transmission(lv, E), 4) for E in (0.1, 0.01, 0.001)])",
        ],
      },
      after: [
        "The leaf ratios in the code follow from the eigenvalue equation. A bit-0 leaf has no partner, so E·ψ_leaf = −ψ_parent and Y = −1/E. A bit-1 leaf has a partner p with E·ψ_p = −ψ_leaf, so the partner’s ratio is −1/E and the leaf’s is −1/(E − 1/E) = E/(1 − E²), which tends to 0. A deterministic reader is worse than the randomized one: exhaustive search over all decision trees gives worst-case costs of 2, 4 and 8 reads for N = 2, 4 and 8, every leaf each time.",
      ],
    },
    {
      heading: "Pass or bounce: transmission and wave packets for trees A and B",
      body: [
        "The table below evaluates |T(E)|² from the recursion for both trees. As E shrinks, tree A (root 0) reflects almost everything and tree B (root 1) transmits almost everything, as the NAND rule predicts. At larger energies the picture is messy: tree B transmits only 0.44 at E = 0.125, a dip produced by the finite tree’s own spectrum, while tree A still transmits 0.80. For N = 16 the paper’s safe window is |E| < 1/(16·4) = 0.0156, and inside it the two trees are cleanly separated.",
      ],
      table: {
        caption: "Transmission probability |T(E)|² at the junction for trees A and B (computed for this page from the recursion in the Farhi–Goldstone–Gutmann paper)",
        headers: ["Energy E", "Tree A (root 0)", "Tree B (root 1)"],
        rows: [
          ["0.25", "0.9983", "0.9661"],
          ["0.125", "0.7969", "0.4365"],
          ["0.0625", "0.4179", "0.9400"],
          ["0.03125", "0.1441", "0.9874"],
          ["0.01", "0.0167", "0.9988"],
          ["0.001", "0.0002", "1.0000"],
        ],
      },
      after: [
        "A real packet contains a range of energies, so we also simulated the walk directly. The runway had L + L/2 + 10 vertices on each side of vertex 0; the packet had equal amplitude e^(iπx/2)/√L on the L vertices ending at vertex 0, a simplified box packet chosen for this page; the full Hamiltonian was diagonalised exactly and the state evolved for t = L/2. The table gives the probability of finding the particle right of vertex 0, left of it, or inside the tree and leaf partners.",
        "With γ = 32, 64 and 128 (L = 128, 256 and 512, since √N = 4), the right-side probability for tree A fell from 0.101 to 0.050 to 0.025, and for tree B it rose from 0.888 to 0.951 to 0.974. In this run the error roughly halved each time γ doubled, faster than the O(1/√γ) bound the paper proves. Some probability stays in the tree because the packet’s energy spread overlaps states localised there; that share also shrinks as γ grows.",
      ],
    },
    {
      heading: "Wave-packet runs at three packet lengths",
      body: [
        "This table records the simulation described above so that the trend can be read at a glance. All values are probabilities summing to 1 within rounding, computed by exact diagonalisation for this page.",
      ],
      table: {
        caption: "Where the particle is at time t = L/2 for trees A and B (simulation for this page; N = 16, packet length L = 4γ)",
        headers: ["γ", "L", "A right", "A left", "A in tree", "B right", "B left", "B in tree"],
        rows: [
          ["4", "16", "0.445", "0.142", "0.413", "0.479", "0.125", "0.396"],
          ["16", "64", "0.193", "0.472", "0.334", "0.769", "0.060", "0.162"],
          ["32", "128", "0.101", "0.714", "0.185", "0.888", "0.038", "0.067"],
          ["64", "256", "0.050", "0.856", "0.093", "0.951", "0.021", "0.025"],
          ["128", "512", "0.025", "0.929", "0.045", "0.974", "0.012", "0.012"],
        ],
      },
      after: [
        "At γ = 4 the two trees are almost indistinguishable: a 16-vertex packet has an energy spread far wider than the 0.0156 window. This is the practical meaning of the √N run time: the packet length, not the depth of the tree, sets the cost, and the needed length grows as √N because the zero-energy window narrows as 1/√N.",
      ],
    },
    {
      heading: "Zero-energy eigenvectors on a tail: the discrete-query signature",
      body: [
        "The discrete algorithms read the same information from the spectrum instead of from scattering. Ambainis’s 2010 survey describes it this way: run eigenvalue estimation on a starting state attached to the root, with precision of order 1/√N, and decide by whether the state has large overlap with eigenvalue 0. We checked the idea on the smallest possible tail, a single vertex t hung on the root, using the plain adjacency matrix with leaf partners as before.",
        "For every input of depths 1 to 4 (4, 16, 256 and 65,536 inputs), the adjacency matrix has an eigenvalue-0 eigenvector with nonzero amplitude on t exactly when the root value is 1. For tree B the weight of t in the zero eigenspace is 0.125; for tree A it is 0, and the eigenvalues closest to 0 that touch t are ±0.2121, each carrying weight 0.0994. Which output gets the zero mode depends on the tail’s length: with tails of 2 or 4 vertices the rule reverses (zero mode at the far end exactly when the root is 0), and with 3 vertices it matches the single vertex, checked over all 256 inputs of depth 3. This parity dependence is one reason why descriptions differ on which output carries the zero mode; the survey’s lemma attaches it to F = 0, with its start state on the runway.",
        "For a phase-estimation algorithm two numbers matter: how much of the tail state lies in the zero eigenspace when the answer has one value, and how far the nearest eigenvalue touching the tail sits from 0 when it has the other. The table gives both for hard instances built top-down (a 0-node gets two 1-children; a 1-node gets one 0-child and one 1-child in random order). With a plain unit edge to the tail, the gap shrinks as about 0.72/√N, but the zero-mode weight also shrinks, matching 1/(2√N) to four decimals at even depths, which would make detection expensive. Giving the tail edge weight N^(−1/4), a choice made for this illustration, keeps the weight between 0.34 and 0.49 while the gap stays near 0.5/√N. That balance between weight and gap is what lets order √N walk steps decide the root.",
      ],
      table: {
        caption: "Tail-vertex spectrum for hard instances (computed for this page by exact diagonalisation; gap = smallest nonzero |eigenvalue| with weight on the tail for a root-0 instance; weight = tail weight in the zero eigenspace for a root-1 instance)",
        headers: ["Depth", "N", "Unit edge: gap × √N", "Unit edge: weight", "Edge N^(−1/4): gap × √N", "Edge N^(−1/4): weight"],
        rows: [
          ["2", "4", "0.914", "0.25", "0.726", "0.400"],
          ["4", "16", "0.826", "0.125", "0.620", "0.364"],
          ["6", "64", "0.770", "0.0625", "0.572", "0.348"],
          ["8", "256", "0.740", "0.0312", "0.550", "0.340"],
          ["10", "1,024", "0.724", "0.0156", "0.538", "0.337"],
        ],
      },
      after: [
        "These are single instances, not worst cases over all inputs, and the weighting is ours rather than a parameter copied from a paper. They show the shape of the argument: a zero mode on one side, a gap of order 1/√N on the other, and phase estimation of precision of order 1/√N to tell them apart.",
      ],
    },
    {
      heading: "From two-input NAND gates to span programs and the adversary bound",
      body: [
        "Childs, Cleve, Jordan and Yonge-Mallo observed that two uses of an ordinary query gate, with a controlled rotation on an extra qubit, simulate evolution under the leaf Hamiltonian for any time, and that the input-independent part of the Farhi–Goldstone–Gutmann Hamiltonian can be simulated with high-order product formulas. The overhead gives N^(1/2 + O(1/√log N)) queries. Their note also records that the best classical randomized algorithm uses Θ(N^0.753) queries and that the best quantum lower bound is Barnum and Saks’s Ω(√N).",
        "Ambainis, Childs, Reichardt, Špalek and Zhang replaced the continuous walk by a discrete walk on the formula’s tree, obtaining N^(1/2+o(1)) queries for every AND-OR formula of size N and O(√N) for approximately balanced ones. Ambainis’s survey reports that Reichardt later reduced the general bound to O(√N log N).",
        "Reichardt and Špalek made the construction systematic. A span program has a target vector and a set of input vectors, some of which are switched on by the input; it outputs 1 when the target lies in the span of the switched-on vectors. Each span program corresponds to a weighted bipartite graph, and the program’s output corresponds to an eigenvalue-0 eigenvector of that graph, which phase estimation can detect. The cost is governed by the witness size, which Reichardt and Špalek show is lower-bounded by the general adversary bound Adv±. For formulas whose gates are balanced in that adversary sense, the algorithm uses O(Adv±) queries, which is optimal, and its time is Adv± times a polylogarithmic factor after input-independent preprocessing.",
        "Reichardt then showed that for every Boolean function some span program has witness size equal to Adv±, which gives an algorithm with O(Adv± log Adv± / log log Adv±) queries, and in the Reflections paper removed the logarithms: quantum query complexity is Θ(Adv±(f)) for every Boolean function f, and composes as Q(f ∘ g) = Θ(Q(f)·Q(g)). The NAND tree is therefore the first example of a general principle rather than a one-off.",
      ],
      table: {
        caption: "Balanced three-bit majority formula of depth 10 (N = 3¹⁰ = 59,049): bounds stated by Reichardt and Špalek, evaluated for this page",
        headers: ["Method", "Bound as stated", "Value at d = 10", "Exponent in N"],
        rows: [
          ["Span-program quantum algorithm", "O(2^d)", "1,024", "log₃ 2 ≈ 0.631"],
          ["Earlier quantum algorithm", "O(√5^d)", "3,125", "≈ 0.732"],
          ["Classical lower bound", "Ω((5/2)^d)", "≈ 9,537", "≈ 0.834"],
          ["Best classical upper bound", "O(2.6537^d)", "≈ 17,319", "≈ 0.888"],
          ["Reading every input", "3^d", "59,049", "1"],
        ],
      },
    },
    {
      heading: "The 2020 photonic NAND tree chip and what it did not show",
      body: [
        "The only hardware realisation found for this page is a preprint posted on 31 January 2020 by Yao Wang, Zi-Wei Cui, Yong-Heng Lu, Xiao-Ming Zhang, Jun Gao, Yi-Jun Chang, Man-Hong Yung and Xian-Min Jin, from Shanghai Jiao Tong University and partner institutions. They wrote waveguides into borosilicate glass with a femtosecond laser, so that light hopping between neighbouring waveguides plays the role of the quantum walk.",
        "Because a truncated plane wave of the kind used in the original analysis is hard to launch, they added a quantum slide, a 20-site chain with parabolically varying coupling that turns light injected at one site into a Gaussian packet on a 31-site runway. The chip has more than 60 waveguides, a reported coupling of 0.48 per millimetre, and was driven with 810 nm horizontally polarised laser light imaged on a camera. They built one-layer trees with two inputs (all four input pairs) and two-layer trees with four inputs, encoding a 1 as the presence of a leaf waveguide, and read the output by comparing light right of the junction with light on the left and in the tree after 72 mm of propagation.",
      ],
      bullets: [
        "Reported packet speed 0.925 ± 0.027 sites per millimetre against a simulated 0.941 (authors’ values).",
        "Reported packet width about 3.24 sites against a predicted 3.12 (authors’ values).",
        "The authors describe the four-input NAND logic as well realised; the text gives the outputs as figures rather than as success percentages.",
        "They state that the computation can be done with ordinary laser light instead of single photons.",
      ],
      after: [
        "What this did show: the pass-or-bounce mechanism works in a physical lattice, and a slide can prepare a usable packet. What it did not show: any quantum advantage. A tree with four leaves has nothing to speed up, the light was classical (one-particle wave mechanics is the same for classical waves), and the authors themselves note that errors shrink only as the packet widens, which a finite runway limits. No gate-model run of the discrete algorithm was found.",
      ],
    },
    {
      heading: "√N against N^0.7537 as the tree grows",
      body: [
        "The table compares the leading terms only, with all constants set to 1. Real costs carry constants on both sides (the classical worst case is about 1.109 times ((1 + √33)/4)ⁿ, from the recursion above, and the quantum constant depends on γ and on the walk implementation), so the ratio column is a scaling guide, not a forecast of measured speed.",
      ],
      table: {
        caption: "Leading-order query counts for a balanced binary NAND tree (computed for this page)",
        headers: ["Depth n", "Leaves N", "Quantum √N", "Classical ((1 + √33)/4)ⁿ", "Ratio"],
        rows: [
          ["4", "16", "4", "8.08", "2.0"],
          ["8", "256", "16", "65.3", "4.1"],
          ["12", "4,096", "64", "528", "8.3"],
          ["16", "65,536", "256", "4,269", "16.7"],
          ["24", "16,777,216", "4,096", "278,902", "68.1"],
          ["30", "1,073,741,824", "32,768", "6,409,351", "195.6"],
        ],
      },
      after: [
        "Writing the classical count as N^0.753 instead of ((1 + √33)/4)ⁿ changes the last digits only (for example 4,235 instead of 4,269 at N = 65,536), because the exact exponent is 0.75372…. A deterministic algorithm needs N, so against a deterministic reader the ratio at N = 2³⁰ would be 32,768.",
      ],
    },
    {
      heading: "Open questions and how to read claims about quantum game-tree evaluation",
      body: [
        "For balanced binary trees the query question is closed: Θ(√N) quantum against Θ(N^0.7537) randomized. The open parts lie elsewhere.",
      ],
      bullets: [
        "Time against queries: the optimal span-program algorithms are query-optimal, but their gate counts and preprocessing for general formulas can be larger; a fully time-efficient optimal algorithm for every formula is not established in the sources reviewed here.",
        "Realistic games: real game trees have varied branching, transpositions and heuristic leaf scores. How much of the √N advantage survives once the game rules are compiled into a reversible oracle has no published answer found for this page.",
        "Hardware: no gate-model or error-corrected run of any NAND tree algorithm was found; the only demonstration is the 2020 photonic chip with at most four inputs.",
        "When a report says a quantum computer “solved a game tree”, ask how many leaves the tree had, whether the leaves were read through an oracle or built into the device, whether the light or qubits were genuinely quantum, and whether the comparison was against randomized alpha-beta or against reading every leaf.",
        "When a report quotes a speedup factor, check whether it compares √N with N^0.7537 (a polynomial gain) and whether constant factors and oracle costs were included.",
      ],
    },
  ],
  refs: [
    {
      title: "A Quantum Algorithm for the Hamiltonian NAND Tree (Theory of Computing 4, 2008, pp. 169–190)",
      url: "https://toc1234.cs.uchicago.edu/articles/v004a008/v004a008.pdf",
      publisher: "Theory of Computing",
      note: "Opened 26 December 2026. Full journal PDF: checked authors Farhi, Goldstone and Gutmann, received and published dates (June and December 2008), the Hamiltonian oracle model, leaf-partner encoding, L = γ√N and t = L/2, the √N run time and Ω(√N) lower bound, and the N^0.753 classical statement with its citations.",
    },
    {
      title: "arXiv:quant-ph/0702144, A Quantum Algorithm for the Hamiltonian NAND Tree",
      url: "https://arxiv.org/abs/quant-ph/0702144",
      publisher: "arXiv",
      note: "Opened 26 December 2026. Abstract page: checked submission dates (v1 14 February 2007, v2 22 February 2007), the comment that v2 improved the run time to √N by sharpening estimates in Section 3, and the abstract’s √N run time and lower bound. The arXiv PDF was also opened to check T(E), the recursion Y = −1/(E + Y′ + Y″), the 1/(16√N) window and the O(1/√γ) error.",
    },
    {
      title: "Discrete-Query Quantum Algorithm for NAND Trees (Theory of Computing 5, 2009, pp. 119–123)",
      url: "https://toc.cs.uchicago.edu/articles/v005a005/v005a005.pdf",
      publisher: "Theory of Computing",
      note: "Opened 26 December 2026. Full PDF: checked authors Childs, Cleve, Jordan and Yonge-Mallo, received and published dates, the N^(1/2 + O(1/√log N)) query bound, the classical Θ(N^0.753) bound citing Saks–Wigderson, Santha and Snir, and the Ω(√N) lower bound citing Barnum and Saks.",
    },
    {
      title: "Any AND-OR formula of size N can be evaluated in time N^(1/2+o(1)) on a quantum computer (FOCS 2007)",
      url: "https://research.lu.lv/en/publications/any-and-or-formula-of-size-n-can-be-evaluated-in-time-nsup12o1sup/",
      publisher: "University of Latvia research portal",
      note: "Opened 26 December 2026. Publication record: checked the five authors (Ambainis, Childs, Reichardt, Špalek, Zhang), FOCS 2007 pages 363–372, and the abstract’s claims of N^(1/2+o(1)) for any AND-OR formula, optimal O(√N) for balanced formulas, and the formula-size consequence for the Laplante–Lee–Szegedy question.",
    },
    {
      title: "Span-Program-Based Quantum Algorithm for Evaluating Formulas (Theory of Computing 8, 2012, pp. 291–319)",
      url: "https://zesty2.cs.uchicago.edu/articles/v008a013/v008a013.pdf",
      publisher: "Theory of Computing",
      note: "Opened 26 December 2026. Full PDF by Reichardt and Špalek: checked the span program definition, the correspondence with eigenvalue-zero eigenvectors of weighted graphs, the O(Adv±) query bound for adversary-balanced formulas with preprocessing, the balanced three-majority bounds O(2^d), O(√5^d), Ω((5/2)^d) and O(2.6537^d), and the exponent log₂((1 + √33)/4) for AND-OR trees.",
    },
    {
      title: "Reflections for quantum query algorithms (arXiv:1005.1601)",
      url: "https://arxiv.org/pdf/1005.1601.pdf",
      publisher: "arXiv",
      note: "Opened 26 December 2026. Full PDF by Ben W. Reichardt: checked Theorem 1.3, Q(f) = Θ(Adv±(f)) for Boolean functions, the removal of the earlier log Adv± / log log Adv± factor, and the composition rule Q(f ∘ g) = Θ(Q(f)Q(g)).",
    },
    {
      title: "A lower bound on the quantum query complexity of read-once functions (arXiv:quant-ph/0201007)",
      url: "https://arxiv.org/abs/quant-ph/0201007",
      publisher: "arXiv",
      note: "Opened 26 December 2026. Abstract page: checked authors Barnum and Saks, submission date 3 January 2002, and the Ω(√n) bounded-error quantum query lower bound for read-once Boolean functions.",
    },
    {
      title: "Probabilistic Boolean Decision Trees and the Complexity of Evaluating Game Trees (FOCS 1986)",
      url: "https://cris.huji.ac.il/en/publications/probabilistic-boolean-decision-trees-and-the-complexity-of-evalua/",
      publisher: "Hebrew University of Jerusalem research portal",
      note: "Opened 26 December 2026. Publication record: checked authors Saks and Wigderson, FOCS 1986 pages 29–38, and the abstract’s analysis of randomized alpha-beta pruning as faster than the deterministic version in some cases and optimal for uniform trees.",
    },
    {
      title: "Quantum Slide and NAND Tree on a Photonic Chip (arXiv:2001.08755)",
      url: "https://arxiv.org/pdf/2001.08755",
      publisher: "arXiv",
      note: "Opened 26 December 2026. Full PDF: checked the eight authors, date 31 January 2020, femtosecond-laser-written waveguides, 20-site slide and 31-site runway, over 60 waveguides, coupling 0.48 per mm, 810 nm laser light, one- and two-layer trees, 72 mm readout, reported speed and width values, and the statement that ordinary laser light suffices.",
    },
    {
      title: "Quantum algorithms for formula evaluation (arXiv:1006.3651)",
      url: "https://arxiv.org/pdf/1006.3651.pdf",
      publisher: "arXiv",
      note: "Opened 26 December 2026. Full PDF of Ambainis’s survey: checked the reflection and transmission values at energy 0 (F = 0 gives T = 0, F = 1 gives T = 1), the zero-energy eigenstate lemma, eigenvalue estimation with precision of order 1/√N, and the report of Reichardt’s O(√N log N) formula algorithm.",
    },
  ],
};
