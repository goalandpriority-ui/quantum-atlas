import type { DeepProfile } from "../deepTypes";

export const bennettLogicalReversibility1973Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim in exact terms: one-to-one rules on whole-machine states",
      body: [
        "The statement Bennett proves is narrower and more precise than “computers can be reversible”. It is about the global state of a machine: the control state, the full contents of every tape and the position of every head, taken together. A machine is logically reversible if the map from one global state to the next is one-to-one on the states the machine can actually reach, so that the previous global state can always be worked out from the current one.",
        "An ordinary Turing machine fails this test even though it is deterministic. Determinism gives each global state at most one successor; reversibility also needs at most one predecessor. Two rules that end in the same control state after writing the same symbol give some states two predecessors.",
        "Bennett’s fix is to work with quadruples. A read-write quadruple says: in control state A, if the tape shows T, write T′ and go to A′. A shift quadruple says: in state A, move the head by s and go to A′, without reading. Because a single quadruple only ever does one kind of thing, its inverse is another quadruple of the same kind, and the whole machine is reversible exactly when no two quadruples overlap in their domains (where they start) or in their ranges (where they end).",
        "With that definition, the theorem reads: for every deterministic one-tape Turing machine S there is a reversible three-tape machine R that, started with S’s input on tape 1 and the other tapes blank, halts with the input still on tape 1, S’s output on tape 3 and tape 2 blank.",
      ],
    },
    {
      heading: "Seven stages when the input can be rebuilt from the output",
      body: [
        "The basic three-stage machine always ends holding both the input and the output. That is the price of reversibility for a general function: if two inputs give the same output, the machine cannot forget which input it was given. But for a one-to-one function the input is itself a function of the output, and Bennett shows how to end with the output alone. The trick is to run the three-stage pattern twice, for the function and its inverse, with a swap between.",
        "The table below sets out the tape contents of the paper’s Table 2 in this page’s own layout. S1 is a machine computing the function and S2 a machine computing its inverse. A dash means a blank tape.",
      ],
      table: {
        caption: "Bennett’s seven-stage scheme for a function whose input can be computed from its output (tape contents after each stage, from Table 2 of the 1973 paper)",
        headers: ["Stage", "What happens", "Tape 1", "Tape 2", "Tape 3"],
        rows: [
          ["Start", "Input loaded", "input", "–", "–"],
          ["1", "Run S1 forward, saving history", "output", "history 1", "–"],
          ["2", "Copy output", "output", "history 1", "output"],
          ["3", "Retrace S1", "input", "–", "output"],
          ["4", "Swap tapes 1 and 3", "output", "–", "input"],
          ["5", "Run S2 forward, saving history", "input", "history 2", "input"],
          ["6", "Erase extra input copy reversibly", "input", "history 2", "–"],
          ["7", "Retrace S2", "output", "–", "–"],
        ],
      },
      after: [
        "Stage 6 is the subtle one. Erasing tape 3 is allowed there because tape 1 holds an identical copy, so the erasure can be done as an exact un-copy, the reverse of a copy step. Nothing is lost, which is why the step is reversible. The same move, cancelling a register against a known duplicate, is what a CNOT does when it clears a copied qubit in a quantum circuit.",
      ],
    },
    {
      heading: "Worked example: a three-step program traced through compute, copy and retrace",
      body: [
        "To see what the history tape actually holds, take a tiny register program instead of a full Turing machine. This example was made for this page; it is a register-machine analogue of Bennett’s construction, not an example from the paper. Three bits a, b, c are the input, and the program computes f = (a AND b) OR c by overwriting registers the way an ordinary computer would.",
        "Step 1 sets a ← a AND b. Step 2 sets c ← a OR c. Step 3 clears the scratch register, b ← 0. The output is c. Each step destroys something: step 1 forgets a whenever b = 0, step 2 forgets c whenever a = 1, and step 3 forgets b entirely. Run on all 8 inputs, the ordinary program ends in only 3 distinct final states: (0, 0, 0) from 3 inputs, (0, 0, 1) from 3 inputs and (1, 0, 1) from 2 inputs.",
        "Bennett’s version pushes the value about to be overwritten onto a history list before each step. In a Turing machine the history records which rule fired; in a register machine the lost information is the old bit, so that is what is saved. A Python check for this page confirmed that each history-saving step keeps all 8 global states distinct, so each step is one-to-one. Stage 2 copies c into a blank output bit o. Stage 3 undoes step 3, then step 2, then step 1, each time popping the saved bit back into its register.",
      ],
      table: {
        caption: "All 8 inputs traced through the three stages (computed for this page). History lists the saved old a, old c, old b in that order.",
        headers: ["Input a b c", "Registers after stage 1", "History after stage 1", "Output o after stage 2", "After stage 3"],
        rows: [
          ["0 0 0", "0 0 0", "0 0 0", "0", "a b c = 0 0 0, o = 0, history empty"],
          ["0 0 1", "0 0 1", "0 1 0", "1", "a b c = 0 0 1, o = 1, history empty"],
          ["0 1 0", "0 0 0", "0 0 1", "0", "a b c = 0 1 0, o = 0, history empty"],
          ["0 1 1", "0 0 1", "0 1 1", "1", "a b c = 0 1 1, o = 1, history empty"],
          ["1 0 0", "0 0 0", "1 0 0", "0", "a b c = 1 0 0, o = 0, history empty"],
          ["1 0 1", "0 0 1", "1 1 0", "1", "a b c = 1 0 1, o = 1, history empty"],
          ["1 1 0", "1 0 1", "1 0 1", "1", "a b c = 1 1 0, o = 1, history empty"],
          ["1 1 1", "1 0 1", "1 1 1", "1", "a b c = 1 1 1, o = 1, history empty"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (NumPy not needed here). It prints one line per input as in the table above and ends with: all 8 inputs restored, history empty.",
        lines: [
          "from itertools import product",
          "def run(a, b, c):",
          "    o, hist = 0, []",
          "    hist.append(a); a = a & b        # step 1, save the old a",
          "    hist.append(c); c = a | c        # step 2, save the old c",
          "    hist.append(b); b = 0            # step 3, save the old b",
          "    mid = (a, b, c, tuple(hist))",
          "    o ^= c                           # stage 2: copy output into blank o",
          "    b = hist.pop()                   # stage 3: undo step 3",
          "    c = hist.pop()                   # undo step 2",
          "    a = hist.pop()                   # undo step 1",
          "    return mid, (a, b, c, o, len(hist))",
          "for x in product([0, 1], repeat=3):",
          "    mid, end = run(*x)",
          "    assert end == (*x, (x[0] & x[1]) | x[2], 0)",
          "    print(x, \"mid\", mid, \"end\", end)",
          "print(\"all 8 inputs restored, history empty\")",
        ],
      },
      after: [
        "Two details stand out. First, stage 1 alone already gives the right answer in register c; the history is what makes it undoable. Second, the history holds 3 bits per run, but on uniformly random inputs the ordinary program loses less than that. The Shannon entropy of the input is 3 bits; after step 1 it is 2.5 bits, after step 2 2.25 bits and after step 3 about 1.561 bits, so the program destroys about 1.439 bits per run on average. Bennett’s history is not a minimal record, since it saves old a even when b = 1; its virtue is that it works for any machine.",
        "In Landauer’s terms, the ordinary program must release at least 1.439 × kT ln 2 of heat per run on average, about 4.13 × 10⁻²¹ J at 300 K (computed for this page). The reversible version need release none during the computation itself. The final state, though, holds 3 input bits and 1 output bit, and wiping the input to reuse the registers would bring the cost back.",
      ],
    },
    {
      heading: "Reading the cost formulas: 4n + 4l + 5 steps and 2f + 2N + 4 states",
      body: [
        "The paper’s counts say the reversible machine is a constant factor slower and larger than the original. One reading of the count, ours rather than the paper’s: each quintuple of S becomes two quadruples of R, so stage 1 takes about 2n steps and retracing another 2n, leaving the 4l + 5 for copying the l-symbol output and bookkeeping. The history tape needs one square per step plus one, n + 1, and the output tape l + 2.",
        "Machine size grows the same way. With f control states, N quintuples and an alphabet of z symbols in S, R has 2f + 2N + 4 control states and 4N + 2z + 3 quadruples, and its three tapes use alphabets of sizes z, N + 1 and z. The middle alphabet has N + 1 symbols because each history square holds the index of one of the N rules, or a blank.",
      ],
      table: {
        caption: "Bennett’s 1973 formulas evaluated for illustrative machine sizes (computed for this page; the sizes are our choices, not examples from the paper)",
        headers: ["Original machine S", "Reversible steps 4n + 4l + 5", "History squares n + 1", "Control states 2f + 2N + 4", "Quadruples 4N + 2z + 3"],
        rows: [
          ["n = 3, l = 1, f = 5, N = 12, z = 3", "21", "4", "38", "57"],
          ["n = 1,000, l = 10, f = 5, N = 12, z = 3", "4,045", "1,001", "38", "57"],
          ["n = 10¹², l = 10³, f = 5, N = 12, z = 3", "about 4 × 10¹²", "about 10¹²", "38", "57"],
        ],
      },
      after: [
        "The last row shows why memory, not time, is the real cost: a history of 10¹² squares for a job whose working tape might hold a million squares.",
      ],
    },
    {
      heading: "From segments to checkpoints: how the 1973 sketch became the 1989 trade-off",
      body: [
        "In 1973 Bennett proposed splitting a long job of n steps into segments. Each segment runs forward with its own history, leaves a restart dump (a copy of the working state) for the next segment, and retraces to clear its history. To stay reversible, a segment also keeps a copy of its own input, usually the previous dump. With segment count chosen as √(n/s), the history of one segment and the stored dumps balance, and total temporary storage is 2√(ns), half history and half dumps. The paper puts the saving at about (1/2)√(n/s)-fold for roughly twice the time.",
        "A worked number, computed for this page: for n = 10¹² steps and s = 10⁶ squares of working space, the unsegmented history is 10¹² squares. With √(n/s) = 1,000 segments of 10⁹ steps each, storage is 10⁹ for one segment’s history plus 1,000 × 10⁶ for dumps, 2 × 10⁹ in all. That is a 500-fold reduction, matching (1/2)√(n/s) = 500, and a brute-force search over whole segment counts also gives 1,000 as the best choice.",
        "The 1989 paper made the idea recursive. Its Theorem 1 states that for any ε > 0 a multitape machine running in time T and space S can be simulated by a reversible machine in time O(T^(1+ε)) and space O(S log T), and the abstract draws the consequence that reversible machines can simulate ordinary ones in quadratic space. Li, Tromp and Vitányi describe the scheme as handling kⁿ segments in (2k − 1)ⁿ segment runs with n(k − 1) + 1 checkpoints. Bennett’s note in the 1989 paper adds that Levine and Sherman tightened the bounds and that the constant hidden in the space bound grows as ε shrinks.",
      ],
      table: {
        caption: "The k-ary checkpoint scheme for a job of 2²⁰ ≈ 1.05 million segments, using the counts kⁿ, (2k − 1)ⁿ and n(k − 1) + 1 as stated by Li, Tromp and Vitányi (1997); all values computed for this page",
        headers: ["Branching k", "Levels n", "Checkpoints n(k − 1) + 1", "Segment runs (2k − 1)ⁿ", "Runs per original segment", "Time exponent log(2k − 1)/log k"],
        rows: [
          ["2", "20", "21", "3,486,784,401", "3,325", "1.585"],
          ["4", "10", "31", "282,475,249", "269", "1.404"],
          ["32", "4", "125", "15,752,961", "15.0", "1.196"],
          ["1,024", "2", "2,047", "4,190,209", "4.0", "1.100"],
          ["2²⁰ (one level)", "1", "1,048,576", "2,097,151", "2.0", "1.050"],
        ],
      },
      after: [
        "With k = 2, only 21 checkpoints are needed, but each original segment is recomputed about 3,325 times on average, and time grows as T^1.585, since log₂ 3 ≈ 1.585. The bottom row is essentially the 1973 method: one checkpoint per segment and only twice the time.",
      ],
    },
    {
      heading: "Bennett’s pebble game checked by exhaustive search",
      body: [
        "The pebble game strips the 1989 scheme to its logic. Nodes 1, 2, 3 and so on stand for checkpoints along the computation, and node 0 always holds a pebble, standing for the input. In the version stated by Li, Tromp and Vitányi, one may place a free pebble on node i + 1, or remove the pebble there, only if node i holds a pebble. Placing a pebble computes a checkpoint from the one before; removing it uncomputes it. The question is how far along the line n pebbles can reach, and in how many moves.",
        "For this page we ran a breadth-first search over all pebble positions for n = 1 to 4. It confirms the stated maximum of 2ⁿ − 1 nodes. It also compares two move counts: the plain recursive schedule (advance halfway, advance again, then undo the halfway pebble), which uses (3ⁿ − 1)/2 moves to reach the farthest node, and the fewest moves the search could find.",
      ],
      table: {
        caption: "Reversible pebble game, exhaustive search for this page (Python 3.13)",
        headers: ["Pebbles n", "Farthest node reached", "Recursive schedule, moves", "Fewest moves found", "Clean single pebble at node 2ⁿ⁻¹: recursive vs fewest"],
        rows: [
          ["1", "1", "1", "1", "1 vs 1"],
          ["2", "3", "4", "4", "3 vs 3"],
          ["3", "7", "13", "13", "9 vs 9"],
          ["4", "15", "40", "38", "27 vs 25"],
        ],
      },
      after: [
        "Up to three pebbles, the simple recursion is as fast as anything. At four pebbles the search finds schedules two moves shorter, both for reaching node 15 and for leaving a single clean pebble on node 8. That gap is the kind of thing Knill’s 1995 analysis addresses: he gave a recursion for the time-optimal solution under a space bound and derived an asymptotic expression for the best time-space product. Li, Tromp and Vitányi’s optimality result is about reach, the most steps for the least space, not about the fewest moves.",
      ],
    },
    {
      heading: "Branching, drift and the energy argument",
      body: [
        "The physical half of the paper replaces “bits erased” with a picture of the computation as a path through states. In an irreversible machine many states have more than one immediate predecessor, so the reachable states form a tree that funnels into the computation’s path. Bennett argues that to drive such a machine forwards rather than backwards, the energy dissipated per step must exceed kT ln m, where m is the mean number of immediate predecessors. With m ≈ 2 for a typical machine this gives kT ln 2, Landauer’s figure, which at 300 K is 2.87 × 10⁻²¹ J (computed for this page from k = 1.380649 × 10⁻²³ J/K).",
        "In a reversible machine m = 1 and the states form a single chain. Then the only reason to dissipate energy is speed. If forward transitions happen at rate G and each forward step releases energy e < kT, Bennett gives the drift speed as Ge/kT steps per second. A simple model for this page makes the same point: with backward rate G e^(−e/kT), the net forward rate is G(1 − e^(−e/kT)), which is 0.00995 G for e = 0.01 kT, 0.0952 G for e = 0.1 kT and 0.393 G for e = 0.5 kT. The same model reproduces Bennett’s remark that a long chain with equal dissipation e per step leaves the machine in its final state with probability only about e/kT: for e = 0.01 kT over 10,000 states the computed occupation is 0.00995.",
        "Bennett’s biological numbers put this in context. RNA polymerase copying DNA dissipates energy as it moves, and across the genetic apparatus he puts the figure at roughly 5 to 50 kT per step, which he says is ten orders of magnitude lower than in an electronic computer of the time. Irreversible RNA degradation by polynucleotide phosphorylase needs an extra kT ln 4 per nucleotide, about 1.39 kT, a price Bennett says the cell pays for speed and flexibility.",
      ],
      bullets: [
        "kT ln 2 at 300 K: 2.87 × 10⁻²¹ J; at 4.2 K, where superconducting logic runs: 4.02 × 10⁻²³ J (both computed for this page).",
        "Takeuchi, Yamanashi and Yoshikawa (2017) simulated a reversible quantum-flux-parametron gate made of six adiabatic gates at 4.2 K and reported about 3 × 10⁻²⁴ J per adiabatic gate at an excitation rise time of 20,000 ps, with the whole reversible gate dropping below the Landauer value at about 7,000 ps. These are circuit-simulation results, not measurements.",
      ],
    },
    {
      heading: "What the paper is often said to show, and what it does show",
      body: [
        "Short accounts compress the paper into slogans that go further than Bennett did.",
      ],
      bullets: [
        "“Computation can be done with zero energy.” The paper argues there is no minimum dissipation per step for reversible steps, and only in the limit of slow operation. It also keeps the input and output at the end, and clearing them costs kT ln 2 per bit.",
        "“Bennett invented reversible Turing machines.” Li, Tromp and Vitányi credit Lecerf (1963) alongside Bennett for showing irreversible computation can be simulated reversibly. Bennett’s 1973 references do not mention Lecerf.",
        "“Reversible computing costs only a factor of two.” The time cost is a constant factor, about four in the paper’s count, but the memory cost grows with running time, which Bennett’s 1989 paper calls sometimes exponentially more than the original space.",
        "“Landauer’s principle was proved here.” The paper relies on Landauer’s 1961 argument and adds the converse, that logically reversible steps need not dissipate. Bennett’s 2003 notes still had to defend the principle against critics.",
        "“The paper is about quantum computers.” It predates them. Its link to quantum computing is that unitary evolution forces every step to be reversible, so the 1973 recipe is the natural way to put classical logic inside quantum circuits.",
      ],
    },
    {
      heading: "Retracing becomes uncomputation: the quantum and circuit line",
      body: [
        "Fredkin and Toffoli’s 1982 paper on conservative logic took the idea from machines to circuits. Their gates are invertible and also conserve the number of 1s, mirroring the conservation of energy, and their billiard-ball model carries bits as the presence or absence of elastic balls. They describe a garbage-free construction that returns the argument unchanged alongside a result register of 2n lines, n result bits and their complements, and state that the cost to a user who discards the returned m-bit argument is at worst m bits, calling a barrier of the form mkT a minor nuisance. That is Bennett’s three-stage pattern in circuit form, with the same unavoidable cost at the end.",
        "In quantum circuits, the pattern has a sharper reason. A scratch qubit left holding an intermediate value is entangled with the data, and the branches of a superposition that leave different scratch values can no longer interfere. Computing a function, copying or phase-kicking its result, and then running the computation backwards is the standard cure. The site’s uncomputation entry covers the interference argument.",
        "The pebble game also crossed over. Meuli, Soeken, Roetteler, Bjørner and De Micheli showed in 2019 that cleaning up quantum memory matches the reversible pebbling game, and used a SAT solver to find clean-up strategies under hardware limits, reporting an average improvement of 52.77% over the approach they compared against.",
        "Some questions from the 1973 paper are still open in the sense that matters for hardware. Frank’s 2019 review argues that the conditions for avoiding Landauer’s cost are less strict than often stated, especially for stochastic operations, and that this has not been fully explored. And no reversible computer has yet shown, in a measured device at scale, the energy savings the paper allows in principle.",
      ],
    },
  ],
  refs: [
    { title: "Logical Reversibility of Computation", url: "https://www.cs.princeton.edu/courses/archive/fall06/cos576/papers/bennett73.html", publisher: "C. H. Bennett, IBM Journal of Research and Development 17, 525–532 (1973); full-text copy on a Princeton course page", note: "Opened 29 December 2026. Read the full text: affiliation and received date, quintuple and quadruple definitions, the three-stage Table 1 and seven-stage Table 2, the counts 4n + 4l + 5, n + 1, l + 2, 2f + 2N + 4 and 4N + 2z + 3, the segmentation result 2√(ns), the kT ln 2 ≈ 3 × 10⁻²¹ J figure, the drift Ge/kT and e/kT occupation, the kT ln m argument, the RNA numbers, and the nine reference notes." },
    { title: "Time/Space Trade-offs for Reversible Computation", url: "https://scispace.com/pdf/time-space-trade-offs-for-reversible-computation-1y0qjpj5j8.pdf", publisher: "C. H. Bennett, SIAM Journal on Computing 18(4), 766–776 (1989)", note: "Opened 29 December 2026. Scanned full text: journal details and dates, Theorem 1 (time O(T^(1+ε)), space O(S log T)), quadratic-space consequence, the description of the 1973 method as sometimes using exponentially more space, and the note on Levine and Sherman’s tighter bounds." },
    { title: "Reversible Simulation of Irreversible Computation by Pebble Games", url: "https://arxiv.org/abs/quant-ph/9703009", publisher: "M. Li, J. Tromp and P. Vitányi, arXiv:quant-ph/9703009 (1997)", note: "Opened 29 December 2026. Abstract page and the full PDF: rules of the reversible pebble game, maximum reachable node 2ⁿ − 1, Bennett’s scheme as kⁿ segments in (2k − 1)ⁿ runs with n(k − 1) + 1 checkpoints, optimality among pebble simulations, and the citation of Lecerf (1963) with Bennett (1973)." },
    { title: "An analysis of Bennett’s pebble game", url: "https://arxiv.org/abs/math/9508218", publisher: "E. Knill, arXiv:math/9508218 (1995)", note: "Opened 29 December 2026. Abstract: a recursion for the time-optimal pebble-game solution under a space bound and an asymptotic expression for the best time-space product." },
    { title: "Notes on Landauer’s principle, Reversible Computation and Maxwell’s Demon", url: "https://arxiv.org/abs/physics/0210005", publisher: "C. H. Bennett, arXiv:physics/0210005 (2002, revised 2003)", note: "Opened 29 December 2026. Abstract: statement of Landauer’s principle and its converse for reversible operations, the critics who call it false or trivial, and Bennett’s defence of its explanatory value." },
    { title: "Conservative logic", url: "https://link.springer.com/article/10.1007/BF01857727", publisher: "E. Fredkin and T. Toffoli, International Journal of Theoretical Physics 21, 219–253 (1982)", note: "Opened 29 December 2026. Journal page: authors, volume, pages, April 1982 date, and the abstract on reversible, conserving primitives, zero internal dissipation in principle and the billiard-ball model." },
    { title: "Conservative Logic (full text)", url: "https://www.cs.princeton.edu/courses/archive/fall04/cos576/papers/fredkin_toffoli82.pdf", publisher: "E. Fredkin and T. Toffoli, MIT Laboratory for Computer Science; course copy at Princeton", note: "Opened 29 December 2026. Full text: the Fredkin gate as conditional crossover, citation of Bennett (1973) for reversible Turing machines and space-time trade-offs, the garbage-free construction with a 2n-line result register, and the at-worst m bits and mkT remarks." },
    { title: "Reversible Pebbling Game for Quantum Memory Management", url: "https://arxiv.org/abs/1904.02121v1", publisher: "G. Meuli, M. Soeken, M. Roetteler, N. Bjørner and G. De Micheli, arXiv:1904.02121 (2019)", note: "Opened 29 December 2026. Abstract: quantum memory clean-up matched to reversible pebbling, a SAT-based strategy search under hardware constraints, and the reported 52.77% average improvement." },
    { title: "Reversibility and energy dissipation in adiabatic superconductor logic", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5428326/", publisher: "N. Takeuchi, Y. Yamanashi and N. Yoshikawa, Scientific Reports 7, 75 (2017)", note: "Opened 29 December 2026. Full article: the reversible quantum-flux-parametron gate of six adiabatic gates, simulation at 4.2 K, about 3 × 10⁻²⁴ J per adiabatic gate at 20,000 ps, total below the Landauer value at about 7,000 ps; results are simulations." },
    { title: "Physical Foundations of Landauer’s Principle", url: "https://arxiv.org/abs/1901.10327", publisher: "M. P. Frank, arXiv:1901.10327 (2019); book chapter DOI 10.1007/978-3-319-99498-7_1", note: "Opened 29 December 2026. Abstract: a review arguing that Landauer’s principle concerns ejecting correlated information into an uncontrolled thermal environment, that moving entropy between subsystems can be reversible, and that reversibility requirements are less strict than often described, especially for stochastic operations." },
  ],
};
