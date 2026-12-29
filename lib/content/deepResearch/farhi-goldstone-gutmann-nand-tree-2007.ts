import type { DeepProfile } from "../deepTypes";

export const farhiGoldstoneGutmannNandTree2007Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The smallest NAND tree, N = 2, traced by hand",
      body: [
        "The site’s NAND tree evaluation page follows a 16-leaf tree through a full simulation. Here we go the other way and take the smallest tree the paper allows, depth 1 with two leaves, because every quantity in the paper’s Section 2 can then be written as a short formula and checked with a pocket calculator.",
        "Start at the leaves. A leaf with bit 0 has no partner site, so the eigenvalue equation at the leaf reads E·ψ_leaf = −ψ_parent, and its amplitude ratio is Y = ψ_leaf/ψ_parent = −1/E. A leaf with bit 1 is joined to a partner p that has no other neighbours, so E·ψ_p = −ψ_leaf gives the partner a ratio of −1/E, and the leaf’s own ratio is Y = −1/(E − 1/E) = E/(1 − E²). As E → 0⁺ the first tends to −∞ and the second to 0, the two logical values the paper uses.",
        "Now apply the paper’s recursion Y = −1/(E + Y′ + Y″) once. With leaves (0, 0) the root ratio is y = −1/(E − 2/E) = E/(2 − E²), which tends to 0: logical 1, and NAND(0, 0) = 1. With leaves (1, 1) it is y = −(1 − E²)/(E(3 − E²)), which tends to −∞ like −1/(3E): logical 0, and NAND(1, 1) = 0. With mixed leaves the root ratio also tends to 0, as NAND(0, 1) = 1 requires.",
        "Put y into the transmission formula T = 2i sin θ / (2i sin θ + y). Near E = 0, sin θ ≈ 1, so for leaves (1, 1) the transmission probability is about 4/(4 + 1/(9E²)) = 36E²/(1 + 36E²). At E = 0.05 that shortcut gives 0.0826 and the exact formula 0.0828: the tree reflects about 92 percent of the wave. The table gives the exact values.",
      ],
      table: {
        caption: "Depth-1 tree: root ratio y and transmission probability |T|² from the paper’s formulas (computed for this page; the input (1, 0) behaves exactly like (0, 1))",
        headers: ["Leaves", "NAND", "E = 0.2", "E = 0.1", "E = 0.05", "E = 0.01"],
        rows: [
          ["(0, 0)", "1", "y = 0.102, |T|² = 0.9974", "y = 0.0503, |T|² = 0.9994", "y = 0.0250, |T|² = 0.9998", "y = 0.0050, |T|² = 1.0000"],
          ["(0, 1)", "1", "y = 0.218, |T|² = 0.9882", "y = 0.1021, |T|² = 0.9974", "y = 0.0503, |T|² = 0.9994", "y = 0.0100, |T|² = 1.0000"],
          ["(1, 1)", "0", "y = −1.62, |T|² = 0.6009", "y = −3.31, |T|² = 0.2668", "y = −6.66, |T|² = 0.0828", "y = −33.3, |T|² = 0.0036"],
        ],
      },
      after: [
        "For N = 2 the paper’s window is |E| < 1/(16√2) ≈ 0.0442, so only the last column lies inside it. Inside the window the bounds hold with room to spare: at E = 0.04 the reflecting tree has |T| = 0.234 against the bound 8√2·0.04 = 0.453, and the (0, 0) tree has |T − 1| = 0.0100 against 3√2·0.04 = 0.170. Outside the window, at E = 0.2, the reflecting tree still lets 60 percent of the wave through, which is why the packet must stay close to zero energy.",
      ],
    },
    {
      heading: "Testing the Section 3 bounds on every 16-leaf input",
      body: [
        "The paper’s main lemma says that for |E| < 1/(16√N) a tree of value 0 has |T| < 8√N·|E| and a tree of value 1 has |T − 1| < 3√N·|E|. These are worst-case bounds proved by induction over levels, so it is natural to ask how close real trees come to them. We evaluated the paper’s exact recursion for every input at depths 1 to 4 (4, 16, 256 and 65,536 inputs), at 40 energies spread across the window, and for deeper trees on hard inputs built top-down (a 0-node gets two 1-children, a 1-node one 0-child and one 1-child in random order) plus 40 random inputs.",
        "The quantity reported is the largest observed ratio |T(E) − T(0)| / (√N·|E|), which the paper bounds by 8 for value 0 and by 3 for value 1. At depth 4 the largest values over all 65,536 inputs are 3.5 and 0.881, and they coincide with the hard input, so the top-down construction does find the worst case there. The companion bounds on the root ratio also hold: the smallest value of |y|·4√N·|E| for value-0 trees was 2.279 (the paper needs more than 1) and the largest value of |y|/(4√N·|E|) for value-1 trees was 0.441 (the paper needs less than 1).",
      ],
      table: {
        caption: "Largest observed deviation inside the window, in units of √N·|E| (computed for this page from the recursion of Farhi, Goldstone and Gutmann)",
        headers: ["Depth", "N", "Window 1/(16√N)", "Inputs tested", "Value 0: max |T|/(√N·E), bound 8", "Value 1: max |T − 1|/(√N·E), bound 3"],
        rows: [
          ["1", "2", "0.0442", "all 4", "4.243", "0.355"],
          ["2", "4", "0.0313", "all 16", "3.000", "0.754"],
          ["3", "8", "0.0221", "all 256", "4.950", "0.534"],
          ["4", "16", "0.0156", "all 65,536", "3.500", "0.881"],
          ["6", "64", "0.0078", "2 hard + 40 random", "3.750", "0.945"],
          ["8", "256", "0.0039", "2 hard + 40 random", "3.875", "0.977"],
          ["10", "1,024", "0.0020", "2 hard + 40 random", "3.938", "0.993"],
          ["12", "4,096", "0.0010", "2 hard + 40 random", "3.969", "1.001"],
        ],
      },
      code: {
        caption: "lemma_check.py, the depth-4 row of the table. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: window 0.015625; root 0: max |T|/(sqrtN E) = 3.5 paper bound 8; root 1: max |T-1|/(sqrtN E) = 0.881 paper bound 3.",
        lines: [
          "import itertools, numpy as np",
          "def nand_value(lv):",
          "    v = list(lv)",
          "    while len(v) > 1: v = [1 - (v[i] & v[i+1]) for i in range(0, len(v), 2)]",
          "    return v[0]",
          "def y_root(lv, E):                       # ratio <root|E> / <runway 0|E>",
          "    ys = [E / (1 - E*E) if b else -1 / E for b in lv]",
          "    while len(ys) > 1:",
          "        ys = [-1 / (E + ys[i] + ys[i+1]) for i in range(0, len(ys), 2)]",
          "    return ys[0]",
          "def T(lv, E):                            # transmission amplitude, eq. (2.9)",
          "    s = np.sin(np.arccos(-E / 2))",
          "    return 2j*s / (2j*s + y_root(lv, E))",
          "N = 16; rootN = np.sqrt(N); eps = 1 / (16 * rootN)",
          "worst = {0: 0.0, 1: 0.0}",
          "for lv in itertools.product([0, 1], repeat=N):",
          "    v = nand_value(lv)",
          "    for E in eps * np.linspace(0.02, 1, 40):",
          "        dev = abs(T(lv, E) - v) / (rootN * E)",
          "        worst[v] = max(worst[v], dev)",
          "print(\"window\", eps)",
          "print(\"root 0: max |T|/(sqrtN E) =\", round(worst[0], 3), \"paper bound 8\")",
          "print(\"root 1: max |T-1|/(sqrtN E) =\", round(worst[1], 3), \"paper bound 3\")",
        ],
      },
      after: [
        "Two things stand out. First, at even depths the value-0 column follows 3, 3.5, 3.75, 3.875 and so on, creeping up toward 4, and the value-1 column creeps toward 1; on these inputs the paper’s constants are loose by factors of about 2 and 3, which is normal for an induction proof and does not change the √N scaling. Second, the bounds are stated per unit of √N·|E|, and the observed values do not grow with N. That is the numerical face of the paper’s claim that the coefficient can barely more than double every two levels. These checks cover the inputs listed and are not a proof for deeper trees.",
      ],
    },
    {
      heading: "Why the packet must be γ√N long with γ well above 16",
      body: [
        "Section 4 asks for L ≫ 1/ε and L ≫ D²ε. With the paper’s ε = 1/(16√N) and D = 8√N these are L ≫ 16√N and L ≫ 4√N, so the binding condition is the first one, and writing L = γ√N it says γ ≫ 16. The reason is spectral: a flat packet of L sites with phase e^(irπ/2) has a momentum distribution centred at θ = π/2 with a width of order 1/L, and since E = 2 sin(θ − π/2) near the band centre, its energy spread is of order 2/L.",
        "That distribution is the Fejér kernel, and the fraction of it inside the window |E| < ε can be computed exactly. The window corresponds to |θ − π/2| < arcsin(ε/2) ≈ 1/(32√N), so L times the half-width is γ/32 whatever N is. The share of the packet outside the window therefore depends on γ alone, which is the concrete reason the paper’s error does not grow with the size of the tree.",
      ],
      table: {
        caption: "Share of a flat packet’s energy weight outside the window |E| < 1/(16√N) (computed for this page by integrating the Fejér kernel; identical to four decimals for N = 16 and N = 1,024)",
        headers: ["γ", "L at N = 16", "L at N = 1,024", "Share outside window"],
        rows: [
          ["16", "64", "512", "0.842"],
          ["32", "128", "1,024", "0.690"],
          ["64", "256", "2,048", "0.429"],
          ["128", "512", "4,096", "0.144"],
          ["256", "1,024", "8,192", "0.089"],
          ["1,024", "4,096", "32,768", "0.020"],
          ["4,096", "16,384", "131,072", "0.005"],
        ],
      },
      after: [
        "The paper’s three error terms tell the same story. Substituting its parameters, O(1/√(Lε)) becomes 4/√γ, O(D·√(ε/L)) becomes 2/√γ, and O((ε/L)^(1/4)) becomes (16γN)^(−1/4), which shrinks as N grows; at γ = 100 the first two equal 0.4 and 0.2 and at γ = 1,000 they equal 0.126 and 0.063. Because the big-O hides constants, these are sizes of terms, not error probabilities. The slow 1/√γ decay is the paper’s bound; simulations on the site’s algorithm page found the error falling faster for one 16-leaf tree.",
      ],
    },
    {
      heading: "How parity of √N bits forces Ω(√N) time",
      body: [
        "The lower bound has two parts. The first is an embedding: the parity of K bits can be computed by a NAND tree with about K² leaves, provided the tree may also read negated bits. The paper’s Figures 13 to 15 draw small trees for (1 + a + b) mod 2 and (1 + a + b + c + d) mod 2, and Section 5 refers to a more general Hamiltonian NAND tree oracle that allows this. We rebuilt the idea for this page using two identities that can be checked on four rows each: XOR(a, b) = NAND(NAND(a, ¬b), NAND(¬a, b)) and XNOR(a, b) = NAND(NAND(a, b), NAND(¬a, ¬b)).",
        "Applying them recursively, parity of K = 2ᵏ bits becomes a balanced NAND tree of depth 2k with 4ᵏ = K² leaves, each leaf holding one of the bits or its negation. Doubling K adds two levels and multiplies the leaf count by four, so K = √N. The second part is the continuous-time hybrid argument: the paper bounds the rate at which the states for neighbouring inputs separate, sums over all neighbouring pairs, and obtains T ≥ Kδ/4, where δ measures how well the algorithm must distinguish the two outputs. Parity is the right choice because it is the function that changes with every single bit.",
      ],
      table: {
        caption: "Parity embedded in balanced NAND trees (construction and exhaustive checks done for this page; the bound T ≥ Kδ/4 is the paper’s)",
        headers: ["Parity bits K", "Tree depth", "Leaves N = K²", "Inputs checked", "Lower bound on time"],
        rows: [
          ["2", "2", "4", "all 4, correct", "T ≥ 0.5·δ"],
          ["4", "4", "16", "all 16, correct", "T ≥ δ"],
          ["8", "6", "64", "all 256, correct", "T ≥ 2·δ"],
          ["1,024", "20", "1,048,576", "not checked exhaustively", "T ≥ 256·δ"],
        ],
      },
      after: [
        "Combined with the algorithm’s γ√N/2, this pins the Hamiltonian-model complexity of the balanced binary NAND tree to Θ(√N). It does not by itself give a lower bound in the standard query model; there the Ω(√N) bound for read-once formulas came earlier from Barnum and Saks, as the 2010 SIAM paper by Ambainis and coauthors records.",
      ],
    },
    {
      heading: "From one Hamiltonian walk to all AND-OR formulas, 2007–2010",
      body: [
        "The paper is best understood as the first move in a short, fast sequence. Its own conclusion already notes that after the first version an N^(1/2+ε) algorithm in the query model was found using it as a building block. The dates below come from the arXiv records and journal pages opened for this page.",
      ],
      table: {
        caption: "Timeline of the NAND tree problem around the Farhi–Goldstone–Gutmann paper (dates from the arXiv and journal pages listed in the references)",
        headers: ["Date", "Result", "Bound or claim"],
        rows: [
          ["1985–1995", "Snir; Saks and Wigderson; Santha (as summarised by Ambainis et al. 2010)", "Classical randomized cost of order N^0.754, optimal with bounded error"],
          ["14 Feb 2007", "Farhi, Goldstone and Gutmann, arXiv version 1", "Hamiltonian NAND tree, run time O(√(N log N)) as Childs and coauthors quote it"],
          ["16 Feb 2007", "Childs, Cleve, Jordan and Yonge-Mallo", "N^(1/2+ε) standard queries for any fixed ε > 0"],
          ["22 Feb 2007", "Farhi, Goldstone and Gutmann, version 2", "Run time √N, with matching Ω(√N)"],
          ["2 Mar 2007", "Childs, Reichardt, Špalek and Zhang", "Any NAND formula in time N^(1/2+o(1)); O(√N) queries if approximately balanced"],
          ["26 Apr 2007", "Ambainis", "O(√N) discrete queries for balanced binary NAND formulas"],
          ["14 Oct 2007", "Reichardt and Špalek", "Span-program algorithm for formulas over all two- and three-bit gates"],
          ["23 Dec 2008", "Farhi, Goldstone and Gutmann in Theory of Computing 4", "Journal version, pages 169–190"],
          ["30 Apr 2010", "Ambainis, Childs, Reichardt, Špalek and Zhang in SIAM J. Comput. 39(6)", "N^(1/2+O(1/√log N)) for any AND-OR formula of size N"],
          ["10 May 2010", "Reichardt, Reflections for quantum query algorithms", "General adversary bound is tight for every Boolean function"],
        ],
      },
      after: [
        "Two details are easy to miss. The FOCS 2007 paper and its 2010 journal version are a merger of the Childs–Reichardt–Špalek–Zhang report and Ambainis’s report, as the SIAM paper states. And the discrete algorithms changed the mechanism: instead of scattering a packet, they run phase estimation on a discrete-time walk on a weighted tree and look for an eigenvalue-zero component, which the SIAM abstract describes as a walk whose spectrum encodes the formula’s value.",
      ],
    },
    {
      heading: "Constants the asymptotic comparison hides",
      body: [
        "Saying √N beats N^0.754 compares leading terms. A run of the paper’s algorithm takes evolution time γ√N/2, and γ must be large; the table above shows that even γ = 128 leaves 14 percent of a flat packet outside the window. To see what such a constant does, the table below sets the run time against the classical leaf count N^0.7537 for two illustrative values of γ. The two columns are not in the same units, since one is Hamiltonian evolution time and the other is leaves read, so the ratio is only a guide to where the curves cross.",
      ],
      table: {
        caption: "Illustration for this page: run time γ√N/2 against the classical leading term N^0.7537 (γ chosen for illustration, not taken from the paper)",
        headers: ["N", "Classical N^0.7537", "Time, γ = 10", "Ratio, γ = 10", "Time, γ = 100", "Ratio, γ = 100"],
        rows: [
          ["2¹⁰ = 1,024", "186", "160", "1.16", "1,600", "0.12"],
          ["2²⁰ ≈ 1.05 million", "34,505", "5,120", "6.74", "51,200", "0.67"],
          ["2³⁰ ≈ 1.07 billion", "6,409,351", "163,840", "39.1", "1,638,400", "3.91"],
          ["2⁴⁰ ≈ 1.10 trillion", "1,190,562,132", "5,242,880", "227", "52,428,800", "22.7"],
        ],
      },
      after: [
        "Setting γ√N/2 = N^0.7537 gives N^0.2537 = γ/2, so the crossover sits at N ≈ 569 (depth about 9) for γ = 10 and at N ≈ 5.0 million (depth about 22) for γ = 100. Because the gap grows only as N^0.2537, every factor of 10 in the constant pushes the crossover out by a factor of about 10^3.94 ≈ 8,700 in N. This is no criticism of the paper, which claims an asymptotic result; it is a reminder of why polynomial query speedups with modest exponents are hard to turn into wall-clock gains.",
      ],
    },
    {
      heading: "What the paper is often misquoted as saying",
      body: [
        "Short summaries of this paper compress it in ways that change its meaning. The corrections below are each checkable against the paper’s text or the follow-up abstracts listed in the references.",
      ],
      bullets: [
        "“It evaluates game trees in √N queries.” The paper works in the Hamiltonian oracle model and measures evolution time. Standard-query versions came from Childs, Cleve, Jordan and Yonge-Mallo (N^(1/2+ε)) and from Ambainis (O(√N) for balanced binary trees).",
        "“It runs at the ground state.” The packet is built at energy zero, the middle of the runway’s band from −2 to 2, which is not the ground state. The adiabatic idea plays no role.",
        "“It was the first √N result from the start.” The first arXiv version had a slightly weaker run time; the √N came a week later in version 2.",
        "“It works for any Boolean formula.” It covers the balanced binary NAND tree. General AND-OR formulas came from the 2007 follow-ups, and arbitrary Boolean functions only through Reichardt’s later span-program work, completed in his 2010 Reflections paper.",
        "“It speeds up chess.” It counts oracle time for idealised trees whose leaves are single bits. Nothing in the paper addresses heuristic evaluation, irregular branching or the cost of an oracle for a real game.",
        "“The error goes to zero with N.” The error is O(1/√γ), fixed by the packet-length constant and independent of N, so a longer packet, not a bigger tree, reduces it.",
      ],
    },
    {
      heading: "Open questions the paper left and where they stand",
      body: [
        "The paper’s own question was closed fast: for balanced binary NAND trees the quantum cost is order √N in both the Hamiltonian and the standard query models. What it opened was a set of broader questions, and the sources opened for this page show how far each has moved.",
        "Which formulas can be evaluated optimally? Childs, Reichardt, Špalek and Zhang wrote that their result shows the (2 − o(1))-th power of quantum query complexity is a lower bound on formula size, nearly settling a question of Laplante, Lee and Szegedy. Reichardt and Špalek then gave optimal algorithms for balanced formulas over two- and three-bit gates and noted that the classical complexity of the balanced ternary majority formula is still unknown, a gap on the classical side that the quantum results did not close.",
        "Is there a general method behind it? Reichardt’s 2010 abstract states that every Boolean function can be evaluated optimally by alternating an input-independent reflection with a query reflection, that the general adversary bound is therefore tight, and that span programs are equivalent to quantum query algorithms. Childs’s 2025 lecture notes teach formula evaluation in a section titled “Formulas and games” inside their span-program chapter, which shows how the topic is now organised.",
        "Can the mechanism be built? Wang and coauthors reported in 2020 a photonic chip with a “quantum slide” that prepares a Gaussian packet and solves NAND trees with four input bits using laser light. That confirms the pass-or-bounce physics on hardware but involves no speedup, since four leaves can be read directly and the chip used ordinary laser light. No gate-model run of a NAND tree algorithm at a size where √N and N^0.754 differ meaningfully appeared in the sources reviewed for this page.",
      ],
    },
  ],
  refs: [
    {
      title: "A Quantum Algorithm for the Hamiltonian NAND Tree (arXiv:quant-ph/0702144)",
      url: "https://arxiv.org/abs/quant-ph/0702144",
      publisher: "arXiv (E. Farhi, J. Goldstone, S. Gutmann, 2007)",
      note: "Opened 29 December 2026. Abstract page: title, authors, report number MIT-CTP-3813, version 1 of 14 February 2007 and version 2 of 22 February 2007, with the comment that version 2 improves the run time to √N by sharpening the Section 3 estimates. Also opened the full text at arxiv.org/pdf/quant-ph/0702144: affiliations, the Hamiltonian oracle definition, the runway and partner-site construction, the transmission formula and recursion, the Section 3 bounds for |E| < 1/(16√N), the Section 4 packet, run time and error terms, the Section 5 parity lower bound T ≥ Kδ/4, and the conclusion’s remarks on the query model.",
    },
    {
      title: "A Quantum Algorithm for the Hamiltonian NAND Tree (Theory of Computing 4, article 8)",
      url: "https://theoryofcomputing.org/articles/v004a008/",
      publisher: "Theory of Computing",
      note: "Opened 29 December 2026. Journal page: volume 4 (2008), article 8, pages 169–190, received 6 June 2008, published 23 December 2008, DOI 10.4086/toc.2008.v004a008, keywords including game trees and quantum walk, and the abstract’s √N run time and Ω(√N) lower bound.",
    },
    {
      title: "Discrete-query quantum algorithm for NAND trees",
      url: "https://arxiv.org/abs/quant-ph/0702160",
      publisher: "arXiv (A. M. Childs, R. Cleve, S. P. Jordan, D. Yonge-Mallo, 2007)",
      note: "Opened 29 December 2026. Abstract page: submitted 16 February 2007; DOI 10.4086/toc.2009.v005a005; the abstract describes the Farhi–Goldstone–Gutmann run time as O(√(N log N)) and converts it to O(N^(1/2+ε)) standard queries for any fixed ε > 0.",
    },
    {
      title: "Every NAND formula of size N can be evaluated in time N^{1/2+o(1)} on a quantum computer",
      url: "https://arxiv.org/abs/quant-ph/0703015",
      publisher: "arXiv (A. M. Childs, B. W. Reichardt, R. Špalek, S. Zhang, 2007)",
      note: "Opened 29 December 2026. Abstract page: submitted 2 March 2007, version 3 of 6 July 2007; coined quantum walk evaluating any NAND formula in time N^(1/2+o(1)), O(√N) queries for approximately balanced formulas, and the formula-size consequence relating to a question of Laplante, Lee and Szegedy.",
    },
    {
      title: "A nearly optimal discrete query quantum algorithm for evaluating NAND formulas",
      url: "https://arxiv.org/abs/0704.3628",
      publisher: "arXiv (A. Ambainis, 2007)",
      note: "Opened 29 December 2026. Abstract page: submitted 26 April 2007; O(√N) discrete queries for balanced binary NAND formulas and N^(1/2) times a slowly shrinking correction for arbitrary binary NAND formulas.",
    },
    {
      title: "Any AND-OR Formula of Size N Can Be Evaluated in Time N^{1/2+o(1)} on a Quantum Computer",
      url: "https://Ucw.cz/~robert/papers/andor-siamjc.pdf",
      publisher: "SIAM Journal on Computing 39(6), 2513–2530 (2010), authors’ copy (A. Ambainis, A. M. Childs, B. W. Reichardt, R. Špalek, S. Zhang)",
      note: "Opened 29 December 2026. Full text: received 2 January 2008, published 30 April 2010, DOI 10.1137/080712167; states it merges the CRSZ07 and Amb07 reports; summarises the classical O(N^(log₂((1 + √33)/4))) bound with Snir, Saks–Wigderson and Santha, and Barnum–Saks’s Ω(√N) quantum lower bound; Theorem 1 gives N^(1/2+O(1/√log N)) queries and time; method is phase estimation on a discrete walk on a weighted tree.",
    },
    {
      title: "Span-program-based quantum algorithm for evaluating formulas",
      url: "https://arxiv.org/abs/0710.2630",
      publisher: "arXiv (B. W. Reichardt, R. Špalek, 2007)",
      note: "Opened 29 December 2026. Abstract page: submitted 14 October 2007, version 3 of 18 November 2008, DOI 10.4086/toc.2012.v008a013; extended gate set of all two- and three-bit gates; span programs correspond to weighted bipartite graphs; optimal for the balanced ternary majority formula, whose classical complexity the authors call unknown.",
    },
    {
      title: "Reflections for quantum query algorithms",
      url: "https://arxiv.org/abs/1005.1601",
      publisher: "arXiv (B. W. Reichardt, 2010)",
      note: "Opened 29 December 2026. Abstract page: submitted 10 May 2010; every Boolean function can be evaluated optimally by alternating an input-independent reflection with a query reflection; the general adversary bound is tight; composition without logarithmic overhead; span programs equivalent to quantum query algorithms.",
    },
    {
      title: "Quantum Slide and NAND Tree on a Photonic Chip",
      url: "https://arxiv.org/abs/2001.08755",
      publisher: "arXiv (Y. Wang, Z.-W. Cui, Y.-H. Lu, X.-M. Zhang, J. Gao, Y.-J. Chang, M.-H. Yung, X.-M. Jin, 2020)",
      note: "Opened 29 December 2026. Abstract page: submitted 23 January 2020, revised 29 January 2020; published as Physical Review Letters 125, 160502 (DOI 10.1103/PhysRevLett.125.160502); quantum slide producing a Gaussian packet, femtosecond-laser-written chip, problems with four input bits, ordinary laser light instead of single photons.",
    },
    {
      title: "Lecture Notes on Quantum Algorithms",
      url: "https://www.cs.umd.edu/~amchilds/qa/",
      publisher: "University of Maryland (A. M. Childs)",
      note: "Opened 29 December 2026. Course page listing chapters, including Part IV on quantum query complexity with chapter 24, Span programs and formula evaluation; courses taught from 2008 to 2025. Also opened the PDF at cs.umd.edu/~amchilds/qa/qa.pdf: title page dated 17 April 2025 and section 24.4 titled Formulas and games.",
    },
  ],
};
