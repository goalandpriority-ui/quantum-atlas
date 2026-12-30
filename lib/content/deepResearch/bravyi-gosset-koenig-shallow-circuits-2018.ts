import type { DeepProfile } from "../deepTypes";

export const bravyiGossetKoenigShallowCircuits2018Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The exact contest: what each side may use",
      body: [
        "Most of the confusion about this paper comes from losing track of the rules of the contest. Bravyi, Gosset and König do not race a quantum chip against a laptop. They fix one structural limit, a number of layers that does not grow with the input, and ask what each kind of circuit can do under it. The quantum side is restricted in the same way as the classical side; the difference is only in what a gate is allowed to be.",
        "Two details are easy to miss. First, the classical circuit may use random bits, drawn from any distribution that does not depend on the input, so “classical” here includes probabilistic strategies. Second, success is measured instance by instance: Theorem 2 concerns circuits that solve every size-N instance with probability above 7/8. A circuit that is right on most inputs but fails badly on a few does not meet that bar, which is why later papers that care about random inputs had to prove separate average-case theorems.",
      ],
      table: {
        caption: "The two models compared in the paper, as defined in the arXiv full text (version 1, 3 April 2017).",
        headers: ["Feature", "Quantum side (Theorem 1)", "Classical side (Theorem 2)"],
        rows: [
          ["Gates", "One- and two-qubit gates", "Gates with fan-in at most K (any Boolean function of K bits)"],
          ["Layout", "Nearest neighbours on a 2D grid", "Any wiring; locality is not required"],
          ["Depth", "A constant, the same for every N", "Must be at least (1/8)·log N / log K"],
          ["Randomness", "Measurement outcomes", "Free random bits, independent of the input"],
          ["Required success", "Probability 1 on every instance", "Above 7/8 on every instance"],
          ["Input", "3N² − 2N edge and vertex bits", "The same bits"],
          ["Output", "N² bits, any valid z", "N² bits, any valid z"],
        ],
      },
      after: [
        "The classical side even gets arbitrary wiring: a gate may read bits from opposite corners of the grid. The lower bound does not come from geometry; it comes from fan-in and depth, which together cap how many input bits any output can depend on.",
      ],
    },
    {
      heading: "The three-qubit GHZ relation, traced outcome by outcome",
      body: [
        "The paper motivates the whole construction with a three-qubit example, and it is worth doing by hand because the grid argument is many copies of it. Prepare the GHZ state (|000⟩ + |111⟩)/√2. Three input bits b₁, b₂, b₃ choose, for each qubit, a measurement of X (if the bit is 0) or Y (if the bit is 1); each outcome mⱼ is +1 or −1. The paper writes the relation the outcomes satisfy as i^(b₁+b₂+b₃)·m₁m₂m₃ = 1 whenever b₁ ⊕ b₂ ⊕ b₃ = 0. That leaves four allowed inputs: 000, 011, 101 and 110.",
        "Computed for this page on 29 December 2026. For input 000 the product m₁m₂m₃ must be +1. The state is an eigenstate of X⊗X⊗X with eigenvalue +1, so the expectation of the product is exactly 1, and the four outcomes that occur, (+,+,+), (+,−,−), (−,+,−) and (−,−,+), each have probability 1/4. For input 011 the rule needs i²·m₁m₂m₃ = 1, so the product must be −1; the expectation of X⊗Y⊗Y on the GHZ state is −1, and again four outcomes occur with probability 1/4 each, all with product −1. Inputs 101 and 110 behave the same way by symmetry.",
        "Each single outcome is a fair coin: for every input and every qubit, mⱼ is +1 or −1 with probability 1/2. The information is only in the product. This is the first sign of the theme of the next section.",
      ],
      table: {
        caption: "GHZ test computed for this page with NumPy on 29 December 2026. “Required product” follows from the paper’s relation i^(b₁+b₂+b₃)·m₁m₂m₃ = 1.",
        headers: ["Input b₁b₂b₃", "Bases measured", "Required m₁m₂m₃", "Quantum expectation of the product", "Outcomes that occur (probability each)"],
        rows: [
          ["000", "X, X, X", "+1", "+1.000", "4 strings with even number of −1 (0.25)"],
          ["011", "X, Y, Y", "−1", "−1.000", "4 strings with odd number of −1 (0.25)"],
          ["101", "Y, X, Y", "−1", "−1.000", "4 strings with odd number of −1 (0.25)"],
          ["110", "Y, Y, X", "−1", "−1.000", "4 strings with odd number of −1 (0.25)"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3: the quantum products and an exhaustive search over classical answer rules.",
        lines: [
          "import itertools",
          "import numpy as np",
          "X = np.array([[0, 1], [1, 0]]); Y = np.array([[0, -1j], [1j, 0]])",
          "ghz = np.zeros(8, complex); ghz[[0, 7]] = 1 / np.sqrt(2)",
          "inputs = [(0, 0, 0), (0, 1, 1), (1, 0, 1), (1, 1, 0)]",
          "need = {b: 1 if sum(b) == 0 else -1 for b in inputs}  # m1·m2·m3 = i^-(b1+b2+b3)",
          "for b in inputs:  # quantum: measure X where b_j = 0, Y where b_j = 1",
          "    op = np.kron(np.kron(Y if b[0] else X, Y if b[1] else X), Y if b[2] else X)",
          "    print(b, \"quantum E[m1·m2·m3] =\", round(float(np.real(ghz.conj() @ op @ ghz)), 6),",
          "          \"needed\", need[b])",
          "rules = list(itertools.product([1, -1], repeat=2))  # one player’s (answer to 0, answer to 1)",
          "wins = [sum(r1[b[0]] * r2[b[1]] * r3[b[2]] == need[b] for b in inputs)",
          "        for r1, r2, r3 in itertools.product(rules, repeat=3)]",
          "print(\"classical rules:\", len(wins), \" best wins of 4:\", max(wins),",
          "      \" rules winning 3:\", wins.count(3), \" winning 1:\", wins.count(1))",
        ],
      },
      after: [
        "Output: each of the four inputs prints a quantum expectation equal to the needed value (1.0, −1.0, −1.0, −1.0), then “classical rules: 64 best wins of 4: 3 rules winning 3: 32 winning 1: 32”.",
        "The classical count has a one-line explanation. A classical rule gives each player a pre-set answer for input 0 and for input 1. Multiply the four required products together: (+1)(−1)(−1)(−1) = −1. Multiply the four actual products instead: every pre-set answer appears exactly twice, so the result is +1. The two cannot match, so every rule loses an odd number of the four inputs, one or three, and no rule wins all four. Adding shared randomness only averages over these 64 rules, so 3/4 is the best a non-communicating classical strategy achieves. In the shallow-circuit setting, “non-communicating” becomes “outputs whose light cones do not reach the other players’ inputs”. Theorem 2’s 7/8 threshold comes from a version of this unavoidable loss played on cycles cut out of the grid, as the paper’s proof sets out.",
      ],
    },
    {
      heading: "Every output bit alone is a coin flip or a constant",
      body: [
        "Why did the authors need a relation problem with many valid answers, rather than a yes-or-no question? The reason is that a constant-depth quantum circuit has light cones too. With one- and two-qubit gates, each output qubit’s reduced state after d layers can depend only on the input bits within a bounded neighbourhood. So the probability that any single output bit is 1 is a function of a constant number of inputs, and a classical circuit of constant depth with random bits can produce that same probability. A gap can only appear in how the output bits are correlated with each other.",
        "For the hidden linear function circuit the single-bit marginals are strikingly simple. After the Hadamard layer and the diagonal phases, take the reduced state of qubit v. Every term of q that does not involve x_v cancels between the ket and the bra. If v has at least one active edge, summing over that neighbour’s bit kills the off-diagonal element, and qubit v ends up maximally mixed; the final Hadamard leaves it so, and z_v is a fair coin. If v has no active edge, it sees H, a phase gate if b_v = 1, and H: with b_v = 0 the outcome is always 0, and with b_v = 1 it is a fair coin.",
        "We checked this rule on every one of the 256 instances of the 2 × 2 grid (4 edge bits and 4 vertex bits) with an exact state-vector calculation on 29 December 2026. All 1,024 single-bit marginals matched: probability 1/2 when the vertex has an active edge or b_v = 1, and probability 0 otherwise. The same calculation confirmed, for all 256 instances, that the circuit puts probability only on valid answers and spreads it equally among them; on 300 random 3 × 3 instances (seed 30) it did the same.",
      ],
      bullets: [
        "Consequence for decision problems: if the task had a single correct output bit determined by the input, a constant-depth quantum circuit computing it would have to read it from a bounded light cone, and a constant-depth classical circuit could read the same bits. No depth gap of this kind is possible there.",
        "Consequence for the classical lower bound: it cannot be proved one bit at a time. Theorem 2 has to argue about joint constraints, which is exactly what the GHZ-type cycles supply.",
        "Consequence for experiments: checking that each qubit looks random says nothing. Only the joint parity checks, z against the basis of L_q, test the quantum resource.",
      ],
    },
    {
      heading: "How many answers an instance has: exhaustive counts on small grids",
      body: [
        "An instance with many valid answers is easy to hit by luck; an instance with a unique answer is not. The number of answers is 2^(n − dim L_q), and L_q turns out to be the kernel, over the two-element field, of the symmetric matrix with edge bits off the diagonal and vertex bits on it (the algorithm page for this result derives this). So the size of the answer set is a rank calculation, and for small grids every instance can be counted.",
        "Computed for this page on 29 December 2026: we enumerated all 2⁸ = 256 instances of the 2 × 2 grid and all 2²¹ = 2,097,152 instances of the 3 × 3 grid (12 edge bits plus 9 vertex bits) and computed dim L_q for each by Gaussian elimination on bit masks. The 3 × 3 count took about 17 seconds in pure Python.",
      ],
      table: {
        caption: "Distribution of dim L_q over all instances, exhaustive counts computed for this page on 29 December 2026. An instance with dimension k has 2^(n − k) valid answers, so a uniformly random guess is right with probability 2^(−k).",
        headers: ["dim L_q", "2 × 2 grid: instances (of 256)", "2 × 2: answers each", "3 × 3 grid: instances (of 2,097,152)", "3 × 3: answers each"],
        rows: [
          ["0", "100", "16 (all strings)", "429,760", "512 (all strings)"],
          ["1", "104", "8", "744,072", "256"],
          ["2", "43", "4", "566,156", "128"],
          ["3", "8", "2", "257,786", "64"],
          ["4", "1", "1", "79,129", "32"],
          ["5", "–", "–", "17,257", "16"],
          ["6", "–", "–", "2,674", "8"],
          ["7", "–", "–", "296", "4"],
          ["8", "–", "–", "21", "2"],
          ["9", "–", "–", "1", "1"],
          ["Average random-guess success", "2,621/4,096 ≈ 0.640", "", "≈ 0.468", ""],
        ],
      },
      after: [
        "Two things stand out. When dim L_q = 0 every string is a valid answer, because L_q contains only the zero string and the condition on z is empty; that happens for 39% of 2 × 2 instances and about 20.5% of 3 × 3 instances. At the other end, the all-zero input makes L_q everything, and only z = 0 is valid. Averaged over instances, a circuit that outputs pure noise is right about 64% of the time on the 2 × 2 grid and about 47% on the 3 × 3 grid, by these counts.",
        "This is why Theorem 2 is a worst-case statement and why its proof plants specific structures, cycles with chosen vertex bits, rather than relying on typical inputs.",
      ],
    },
    {
      heading: "Unconditional, but against which opponent: a ladder of later results",
      body: [
        "“Unconditional” means that no unproven hypothesis is used. It does not mean that the classical opponent is strong. The follow-up literature can be read as a ladder in which each step strengthens the opponent or weakens the assumptions about the quantum device, sometimes paying with a conjecture. The table places the 2018 paper on that ladder, using only what the opened abstracts and full texts state.",
      ],
      table: {
        caption: "Depth-based and related advantage results, as stated on the arXiv pages opened for this page on 29 December 2026.",
        headers: ["Result (first posted)", "Quantum side", "Classical opponent", "Rests on"],
        rows: [
          ["Bravyi, Gosset, König (Apr 2017)", "Constant depth, 2D grid, noiseless", "Bounded fan-in, depth below (1/8)·log N / log K", "Nothing beyond the model"],
          ["Coudron, Stark, Vidick (Oct 2018)", "Constant depth, 2D lattice", "Any device of sub-logarithmic depth", "Depth limit on the device; certifies a polynomial number of random bits"],
          ["Le Gall (Oct 2018)", "Constant depth, bounded fan-in", "Bounded fan-in, success on a non-negligible fraction of inputs", "Nothing beyond the model (average case)"],
          ["Bravyi, Gosset, König, Tomamichel (Apr 2019)", "Constant depth, 3D, local stochastic noise", "Fan-in K, or polylogarithmic fan-in", "Noise below a threshold of the form 2^(−2^O(D))"],
          ["Bene Watts, Kothari, Schaeffer, Tal (Jun 2019)", "Constant depth (QNC⁰)", "AC⁰: constant depth, unbounded fan-in AND and OR", "Nothing beyond the model"],
          ["Grier, Schaeffer (Nov 2019)", "Constant-depth Clifford circuits, two rounds", "AC⁰[p]; NC¹ and ⊕L", "Unconditional for AC⁰[p]; a conjecture such as L/poly ≠ ⊕L/poly for the stronger classes"],
          ["Hirahara, Le Gall (May 2021)", "Constant depth plus log-depth classical processing", "Polynomial-time classical computers", "Hardness of learning with errors (LWE), via the Brakerski et al. test"],
        ],
      },
      after: [
        "Reading down the table, the classical opponent grows from NC⁰ to AC⁰, then to AC⁰[p], and only reaches full polynomial-time computation when a cryptographic assumption is added. That pattern is the honest summary of what the 2018 paper started: proofs without assumptions exist for weak classical models, and every jump to a strong classical model so far has needed an assumption.",
        "Random circuit sampling, the task behind Google’s 2019 experiment and later records, sits off this ladder altogether. It targets unrestricted classical computers, and its evidence of hardness comes from complexity theory, as the review by Hangleiter and Eisert (Reviews of Modern Physics, 2023) discusses. The site’s summaries of the supremacy papers cover that route.",
      ],
    },
    {
      heading: "The size problem: how large a grid the proven bound needs",
      body: [
        "Because depth is a whole number, the bound (1/8)·log N / log K rules something out only when it exceeds an integer. Setting it equal to d and solving gives N = K^(8d). For fan-in 2 the bound reaches 1 at N = 2⁸ = 256 and reaches d at N = 2^(8d). We computed the qubit counts n = N² for the first three depths; they grow so fast that only the first is physically meaningful.",
      ],
      table: {
        caption: "Grid size at which Theorem 2’s bound reaches depth d, for fan-in K = 2. Computed for this page on 29 December 2026 from the formula in the paper.",
        headers: ["Depth d ruled out (bound ≥ d)", "Grid side N = 2^(8d)", "Qubits n = N²", "Light cone K^d at that depth"],
        rows: [
          ["1", "256", "65,536", "2"],
          ["2", "65,536", "4,294,967,296", "4"],
          ["3", "16,777,216", "about 2.8 × 10¹⁴", "8"],
        ],
      },
      after: [
        "At the size of current chips the bound is below 1. For a 10 × 10 grid, close to the 105 qubits Google Quantum AI used in 2025, it is 0.415 for fan-in 2 and 0.262 for fan-in 3 (our arithmetic). The Google authors say the same thing in words: the proof is valid only for tens of thousands of qubits, and an unconditional demonstration will remain out of reach for the foreseeable future.",
        "Small experiments therefore use a different yardstick: the exact best success probability of depth-0 or depth-1 classical circuits on a specific small instance set, computed by exhaustive search. Those numbers are proven too, but they concern a fixed small game, not the asymptotic theorem.",
      ],
    },
    {
      heading: "Experiments: what was measured against which bound",
      body: [
        "Two groups have published hardware tests built directly on the 2D hidden linear function problem, and a third result is reported second-hand. The values below are the authors’ reported values.",
        "Daniel, Zhu, Huerta Alderete, Buchemmavari, Green, Nguyen, Thurtell, Zhao, Linke and Miyake (arXiv 2110.04277, version dated 26 July 2022; the arXiv listing gives a Physical Review Research DOI) prepared a six-qubit cyclic cluster state on a chain of ytterbium ions with single- and two-qubit gate fidelities of 99.0(5)% and 98.5(5)%, and a raw state fidelity of 0.6061(17). They identify one of their stabilizer games as the smallest instance of the 2D hidden linear function game, with a classical bound of 7/8 at both depth 0 and depth 1, and a restricted version with bound 4/5. They base their claims on raw data, arguing that readout-corrected numbers are not appropriate when players must win or lose on each shot.",
        "The same paper cites an earlier cloud study of the same six-qubit game on IBM, IonQ and Honeywell machines whose best result was 85(1)% on Honeywell’s H0 device, and adds a note that a new version of that study reports 96.9(3)% on the Honeywell H1 processor, above the depth-1 bound, but without detailed data. Google Quantum AI’s Kumar, Rosenberg, Grajales Dau and co-authors (arXiv 2512.02284, December 2025) ran random 2D hidden linear function instances on a Willow processor, 1,000 random matrices with 100 shots each at every size from 9 to 105 qubits.",
      ],
      table: {
        caption: "Reported results from the full texts of arXiv 2110.04277 and arXiv 2512.02284, opened 29 December 2026. Margins are our arithmetic.",
        headers: ["Experiment", "Qubits", "Classical bound used", "Reported value", "Margin over bound"],
        rows: [
          ["Trapped ions, HLF game, 8 inputs (2022)", "6", "7/8 = 87.5%, depth 0 and 1 (proven)", "81.35(59)% raw; 85.79(53)% readout-corrected", "−6.15 points raw"],
          ["Trapped ions, HLF game, 5 inputs (2022)", "6", "4/5 = 80%, depth 0 and 1 (proven)", "79.42(25)% raw; 84.68(23)% readout-corrected", "−0.58 points raw"],
          ["Cloud study, Honeywell H0 (cited in 2022)", "6", "87.5% (proven)", "85(1)%", "−2.5 points"],
          ["Cloud study, Honeywell H1 (note in 2022 paper)", "6", "87.5% (proven)", "96.9(3)%, no detailed data", "+9.4 points"],
          ["Google Willow, 2D HLF (2025)", "9 to 105", "Conjectured depth log₂(s), s = edges plus nodes", "Success above 0.5 up to 105 qubits", "Not comparable with a proven bound"],
          ["Google Willow, magic square game (2025)", "A few", "8/9 ≈ 0.889 (proven)", "0.9830 ± 0.0001", "+0.094"],
        ],
      },
      after: [
        "The fair reading is that small devices now produce the correlations the theorem relies on, and that at least one six-qubit run is reported above its proven depth-1 classical value. None of these beats the bound of Theorem 2, because at six or 105 qubits that bound excludes nothing. Google’s large-scale comparison is against a conjectured classical depth, which the authors state openly.",
      ],
    },
    {
      heading: "Five common misreadings and the accurate version",
      body: [
        "The result is often quoted in shortened form, and each shortening loses a qualifier that matters. The University of Waterloo’s Institute for Quantum Computing, announcing the Science paper on 18 October 2018, opened with the line that quantum computers can solve a linear algebra problem “faster than classical computers”, while the next sentence gave the accurate version, that constant-depth quantum circuits are more powerful than their classical counterparts.",
      ],
      bullets: [
        "“It proves a quantum speed-up.” It proves a depth separation against bounded fan-in classical circuits. Running time on an unrestricted computer is polynomial for both, and the paper notes the Gottesman–Knill simulation.",
        "“It proves BQP is larger than BPP.” The paper says explicitly that such a proof is beyond current reach; nothing here touches the BQP versus BPP question.",
        "“Shallow quantum circuits are hard to simulate.” This particular circuit is a Clifford circuit and easy to simulate. The hardness is for shallow classical circuits trying to produce valid answers, not for classical computers simulating the quantum one.",
        "“It works on today’s noisy chips.” The theorem assumes perfect gates. The noise-tolerant variant of 2019 needs a 3D arrangement, encoded qubits and a very low noise rate, and no experiment in the opened sources has run it.",
        "“A 100-qubit run demonstrated it.” The 2025 runs compared against a conjectured classical depth; the proven bound only starts to say something at 65,536 qubits for fan-in 2, by the arithmetic above.",
      ],
    },
    {
      heading: "Open questions from 2017 and their status at the end of 2026",
      body: [
        "Of the four open problems in the paper, the first is answered: Bene Watts, Kothari, Schaeffer and Tal proved that the 2D Hidden Linear Function problem is not in AC⁰, and gave an average-case statement with exponentially small correlation. The question of lowering 7/8 is partly answered by the average-case results of Le Gall, Coudron–Stark–Vidick and Bene Watts and co-authors, which use modified problems or input distributions; whether the original problem’s worst-case threshold can be driven to a vanishing function of N is not settled in the sources opened here. The sampling question, whether constant-depth quantum circuits sample distributions that constant-depth classical circuits cannot, is likewise not resolved in those sources, and the recursive variant for larger query separations is not addressed by them either.",
        "Newer questions have replaced the old ones. Can a separation against NC¹, or against log-space computation, be proved without the conjectures Grier and Schaeffer needed, or without interaction? Can the noise-tolerant construction be brought down to a geometry and threshold that hardware could meet, as Bravyi, Gosset, König and Tomamichel suggest for their one-dimensional variant? And can an experiment beat a proven classical bound on a game large enough that the bound is not a small-instance curiosity? Each of these is open as of the sources checked for this page on 29 December 2026.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum advantage with shallow circuits (abstract page)",
      url: "https://arxiv.org/abs/1704.00690",
      publisher: "arXiv:1704.00690 (S. Bravyi, D. Gosset, R. König), version 1, 3 April 2017",
      note: "Opened 29 December 2026. Checked the title, the three authors, the single version dated 3 April 2017, the DOI 10.1126/science.aar3106, and the abstract’s claims: oracle-free Bernstein–Vazirani variant, logarithmic depth for bounded fan-in classical circuits, constant-depth local quantum circuit on a 2D grid.",
    },
    {
      title: "Quantum advantage with shallow circuits (full text)",
      url: "https://arxiv.org/pdf/1704.00690",
      publisher: "arXiv:1704.00690, full text, version 1",
      note: "Opened 29 December 2026. Full text: affiliations, the definitions of q(x) and L_q, input size 3N² − 2N, Theorem 1 and Theorem 2 with the 7/8 threshold and (1/8)·log N / log K bound, the GHZ relation i^(b₁+b₂+b₃)·m₁m₂m₃ = 1, the light-cone bound K^d, the Gottesman–Knill remark, the BQP versus BPP remark, prior work by Terhal and DiVincenzo, and the four open problems.",
    },
    {
      title: "Quantum advantage with shallow circuits (news release)",
      url: "https://uwaterloo.ca/institute-for-quantum-computing/news/quantum-advantage-shallow-circuits",
      publisher: "Institute for Quantum Computing, University of Waterloo, 18 October 2018",
      note: "Opened 29 December 2026. Checked the publication in Science (volume 362, issue 6412, page 308, DOI 10.1126/science.aar3106), the affiliations given, the opening sentences (the “faster than classical computers” framing and the constant-depth statement), Gosset’s quoted remark and the open question about noise.",
    },
    {
      title: "Exponential separation between shallow quantum circuits and unbounded fan-in shallow classical circuits",
      url: "https://arxiv.org/abs/1906.08890",
      publisher: "arXiv:1906.08890 (A. Bene Watts, R. Kothari, L. Schaeffer, A. Tal, 20 June 2019); DOI 10.1145/3313276.3316404",
      note: "Opened 29 December 2026. Abstract page: 2D HLF is not in AC⁰, exponentially small correlation for nearly exponential-size AC⁰ circuits on a simple distribution, the relaxed parity halving problem used in the proof, and the parity bending result against AC⁰[2].",
    },
    {
      title: "Average-Case Quantum Advantage with Shallow Circuits",
      url: "https://arxiv.org/abs/1810.12792",
      publisher: "arXiv:1810.12792 (F. Le Gall, 30 October 2018, v4 June 2019); DOI 10.4230/LIPIcs.CCC.2019.21",
      note: "Opened 29 December 2026. Abstract page: average-case extension of the Bravyi–Gosset–König separation, logarithmic classical depth needed to solve a non-negligible fraction of inputs, the extended-graph technique, and the independent related results it lists.",
    },
    {
      title: "Trading locality for time: certifiable randomness from low-depth circuits",
      url: "https://www.arxiv.org/abs/1810.04233",
      publisher: "arXiv:1810.04233 (M. Coudron, J. Stark, T. Vidick, 9 October 2018, revised 11 January 2019)",
      note: "Opened 29 December 2026. Abstract page: constant-depth 2D circuit for certified randomness expansion, linear-time classical checking, the assumption of sub-logarithmic device depth, a polynomial number of certified bits, tolerance of small error in total variation distance.",
    },
    {
      title: "Quantum advantage with noisy shallow circuits in 3D (full text)",
      url: "https://arxiv.org/pdf/1904.01502",
      publisher: "arXiv:1904.01502 (S. Bravyi, D. Gosset, R. König, M. Tomamichel, 2 April 2019)",
      note: "Opened 29 December 2026. Full text: local stochastic noise model, the 1D magic square problem with its depth-4 circuit, success above 0.99 for the noisy 3D circuit, threshold 2^(−2^O(D)), classical bounds log(0.00001n)/(2 log K) at success 9/10 and Ω(log n / log log n) for polylogarithmic fan-in, and the authors’ remarks on experiments.",
    },
    {
      title: "Interactive shallow Clifford circuits: quantum advantage against NC¹ and beyond (full text)",
      url: "https://arxiv.org/pdf/1911.02555",
      publisher: "arXiv:1911.02555 (D. Grier, L. Schaeffer, University of Waterloo)",
      note: "Opened 29 December 2026. Full text: two-round interactive task solved by constant-depth Clifford circuits, unconditional separation against AC⁰[p], conditional separations against NC¹ and ⊕L (assumption L/poly ≠ ⊕L/poly), the role of rewinding, and the comparison with Bravyi–Gosset–König and Bene Watts et al.",
    },
    {
      title: "Test of Quantumness with Small-Depth Quantum Circuits",
      url: "https://www.arxiv.org/abs/2105.05500v2",
      publisher: "arXiv:2105.05500 (S. Hirahara, F. Le Gall, May 2021); MFCS 2021, DOI 10.4230/LIPIcs.MFCS.2021.59",
      note: "Opened 29 December 2026. Abstract page: the LWE-based test of Brakerski, Christiano, Mahadev, Vazirani and Vidick, and the result that it and most of its applications can be run with constant-depth quantum circuits together with logarithmic-depth classical computation.",
    },
    {
      title: "Quantum computational advantage attested by nonlocal games with the cyclic cluster state (full text)",
      url: "https://arxiv.org/pdf/2110.04277",
      publisher: "arXiv:2110.04277 (A. K. Daniel and nine co-authors, version 2 dated 26 July 2022); DOI 10.1103/PhysRevResearch.4.033068",
      note: "Opened 29 December 2026. Full text and abstract page: ytterbium-ion platform, six-qubit cyclic cluster state, gate fidelities, raw fidelity 0.6061(17), the HLF games with bounds 7/8 and 4/5, raw and corrected results, the reasons for using raw data, the cited cloud study’s 85(1)% on Honeywell H0 and the note reporting 96.9(3)% on Honeywell H1 without detailed data.",
    },
    {
      title: "Quantum-Classical Separation in Bounded-Resource Tasks Arising from Measurement Contextuality (full text)",
      url: "https://arxiv.org/pdf/2512.02284",
      publisher: "arXiv:2512.02284 (S. Kumar, E. Rosenberg, A. Grajales Dau and co-authors, Google Quantum AI, December 2025); DOI 10.1126/science.aec3042",
      note: "Opened 29 December 2026. Full text and abstract page: Willow processor, 2D HLF runs from 9 to 105 qubits with 1,000 random instances and 100 shots each, success above 0.5, the conjectured classical depth log₂(s), the statement that the proof holds only for tens of thousands of qubits, and the magic square result 0.9830 ± 0.0001 against 8/9.",
    },
    {
      title: "Computational advantage of quantum random sampling",
      url: "https://arxiv.org/abs/2206.04079v4",
      publisher: "arXiv:2206.04079 (D. Hangleiter, J. Eisert); Reviews of Modern Physics 95, 035001 (2023)",
      note: "Opened 29 December 2026. Abstract page: review scope (complexity-theoretic basis and verifiability of random sampling, superconducting and photonic experiments, classical simulation), journal reference and DOI 10.1103/RevModPhys.95.035001.",
    },
  ],
};
