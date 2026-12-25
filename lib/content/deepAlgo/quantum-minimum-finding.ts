import type { DeepProfile } from "../deepTypes";

export const quantumMinimumFinding: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What Dürr and Høyer proved, constant by constant",
      body: [
        "The 1996 paper states the problem for a table T[0..N − 1] of N items with distinct values from an ordered set, and asks for the index y of the smallest value. It notes that a classical probabilistic machine needs a linear number of probes and gives a quantum algorithm with O(√N) probes. The second arXiv version, dated 7 January 1999, is the one read for this page, in full as a PDF.",
        "The algorithm has three moving parts. It chooses an initial threshold index uniformly at random. Each round prepares a uniform superposition over indices, marks every j with T[j] < T[y], and calls the exponential search of Boyer, Brassard, Høyer and Tapp; the paper counts the preparation as log₂N time steps and each Grover iteration as one. A measured index y′ replaces y if T[y′] < T[y]. The loop runs until a time-out of 22.5√N + 1.4 log₂²N steps.",
        "Lemma 1 is the structural heart of the proof. Let p(t, r) be the probability that the element of rank r is ever chosen as threshold when the never-stopping version of the algorithm searches among t elements. Then p(t, r) = 1/r for r ≤ t and 0 otherwise, independent of the table size. The proof is an induction on t and uses only the fact that a successful search returns a uniformly random marked item.",
        "Lemma 2 combines this with the BBHT cost. With t marked items out of N, BBHT finds one in at most (9/2)√(N/t) expected iterations, and the rank-r threshold has r − 1 items below it. Summing over ranks, the expected total time until y holds the minimum is at most m₀ = (45/4)√N + (7/10)log₂²N, where the second term pays for the log₂N preparation cost of the roughly ln N rounds. Theorem 1 then sets the time-out at 2m₀ and applies Markov’s inequality: the probability of not having reached the minimum by twice the expected time is at most 1/2.",
      ],
      table: {
        caption: "The constants in Dürr and Høyer (quant-ph/9607014 v2), with values computed for this page at N = 256 and N = 2²⁰",
        headers: ["Quantity", "Formula in the paper", "N = 256", "N = 2²⁰"],
        rows: [
          ["Probability rank r is ever a threshold", "1/r (distinct values); at most 1/r with ties", "1/r", "1/r"],
          ["BBHT expected iterations, t marked", "at most (9/2)√(N/t)", "72 for t = 1", "4,608 for t = 1"],
          ["Expected time to reach the minimum, m₀", "(45/4)√N + (7/10)log₂²N", "224.8", "11,800"],
          ["Time-out 2m₀", "22.5√N + 1.4 log₂²N", "449.6", "23,600"],
          ["Success probability at the time-out", "at least 1/2", "at least 1/2", "at least 1/2"],
          ["c repetitions, keep the best", "at least 1 − 1/2^c", "7 runs for 0.99", "7 runs for 0.99"],
        ],
      },
      after: [
        "Two remarks in the paper matter for users. For values that are not distinct, Lemma 1 becomes the inequality p(t, r) ≤ 1/r and Theorem 1 still holds. And instead of c independent runs, the paper remarks that a single run with a time-out c times longer does better, because it reuses the threshold reached in earlier rounds. The optimality claim rests on the general search lower bound of Bennett, Bernstein, Brassard and Vazirani: a table holding only 0s and 1s turns minimum finding into search for a 1.",
      ],
    },
    {
      heading: "The search for an unknown number of smaller entries",
      body: [
        "Each round must find one of t marked indices without knowing t, which changes every round. Boyer, Brassard, Høyer and Tapp’s 1996 paper solves this. With sin²θ = t/N, j Grover iterations from the uniform superposition give a marked outcome with probability sin²((2j + 1)θ). Their procedure for unknown t sets m = 1 and λ = 6/5, picks j uniformly among the integers 0 to m − 1, measures, and on failure sets m to the smaller of λm and √N. They note that any λ strictly between 1 and 4/3 works.",
        "Their Theorem 3 bounds the expected number of iterations by (9/2)m₀ with m₀ = 1/sin(2θ) < √(N/t), so at most (9/2)√(N/t). The analysis assumes 1 ≤ t ≤ 3N/4; for t > 3N/4 a classical random sample succeeds in constant expected time. In minimum finding the first rounds often have t > 3N/4, and the first BBHT try, with m = 1, uses zero iterations, so it is exactly that classical sample.",
        "The formula sin²((2j + 1)θ) was checked on this page’s table directly. With threshold 60, t = 25 of the 256 entries lie below it. A NumPy statevector of 256 amplitudes, with the oracle as a sign flip on the 25 marked indices and the diffusion as reflection about the mean, gave marked-outcome probabilities of 0.6649, 0.9997, 0.6299 and 0.0770 after 1, 2, 3 and 4 iterations and 0.5942 after 8, matching the formula to 12 decimal places at every count from 1 to 8. The drop after two iterations is why BBHT randomises j instead of guessing a fixed count.",
      ],
    },
    {
      heading: "Worked example: one run on a 256-entry table with ties",
      body: [
        "The table chosen for this page has N = 256 entries with T[j] = 40 + ((97j + 170) mod 211). Because 256 is larger than 211, the indices j and j + 211 share a value for j = 0 to 44, so 45 values appear twice and 166 once. The minimum, 40, appears at indices 20 and 231; the next values are 41 at index 144 and 42 at index 57. The first eight entries are 210, 96, 193, 79, 176, 62, 159 and 45. The Grover’s algorithm page uses N = 512 with five fixed marked items, and the lessons use 4 and 8 items with one answer; here the marked set is redefined every round by a comparison.",
        "The simulation draws the number of iterations as BBHT prescribes, draws success with probability sin²((2j + 1)θ), and on success returns a uniformly random marked index, which is what an ideal measurement does. Rank below means 1 plus the number of entries strictly smaller. The run shown is seed 4 of NumPy’s default generator, picked as a typical run with six rounds.",
      ],
      table: {
        caption: "Trace of one simulated Dürr–Høyer run on the 256-entry table (seed 4, simulation run on 25 December 2026)",
        headers: ["Round", "Threshold index (value)", "Rank", "Marked t", "Iterations", "Measurements", "New index (value)", "BBHT bound 4.5√(N/t)"],
        rows: [
          ["1", "185 (220)", "221", "220", "0", "1", "241 (166)", "4.9"],
          ["2", "241 (166)", "154", "153", "1", "3", "160 (116)", "5.8"],
          ["3", "160 (116)", "95", "94", "0", "1", "210 (113)", "7.4"],
          ["4", "210 (113)", "91", "90", "1", "3", "229 (57)", "7.6"],
          ["5", "229 (57)", "22", "21", "6", "8", "131 (46)", "15.7"],
          ["6", "131 (46)", "9", "8", "1", "4", "20 (40)", "25.5"],
          ["Total", "", "", "", "9", "20", "minimum reached", ""],
        ],
      },
      after: [
        "Three things show in the trace. The first round had 220 of 256 entries marked, above the 3N/4 = 192 limit of the BBHT analysis, and a single measurement with no iterations succeeded, as it does with probability 220/256 ≈ 0.86. The rank fell from 221 to 9 in five rounds, close to halving each time on average. And the cost sat in the last two rounds, where only 21 and 8 entries were marked; the final search, with 8 marked items, happened to succeed after one iteration, well under its bound of 25.5. After round 6 the threshold is 40 and no entry is marked, so a real run would keep searching fruitlessly until the time-out of 449.6 steps.",
      ],
    },
    {
      heading: "Twenty thousand runs against the 22.5√N budget",
      body: [
        "Repeating the procedure 20,000 times on the same table (seed 7) gives the distribution of oracle calls, counted as Grover iterations, until y first holds a minimum. Each measurement is also followed by one classical look-up of T[i] for the check, so measurements are listed separately. Runs that happened to start at a minimum were 0.81 percent, against 2/256 ≈ 0.78 percent expected.",
      ],
      table: {
        caption: "Distribution of Grover iterations until the minimum, 20,000 simulated runs on the 256-entry table (run on 25 December 2026)",
        headers: ["Grover iterations", "Share of runs", "Comparison"],
        rows: [
          ["0 to 24", "89.39 percent", "below 0.1 of the classical 255"],
          ["25 to 49", "10.28 percent", ""],
          ["50 to 74", "0.30 percent", ""],
          ["75 to 99", "0.025 percent", ""],
          ["100 to 149", "0.005 percent (1 run, 105)", "below Ahuja–Kapoor’s 6.8√N ≈ 109"],
          ["150 or more", "0", "the 22.5√N budget is 360"],
          ["Mean, median, 99th percentile", "12.2, 10, 42", "mean measurements 18.3, mean rounds 4.60"],
        ],
      },
      code: {
        caption: "Simulation of Dürr–Høyer with BBHT on the page’s table. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3; it printed 12.2 10.0 42.0 105 (mean, median, 99th percentile and maximum of the Grover iterations) and 18.3 360.0 255 (mean measurements, 22.5√N and N − 1)",
        lines: [
          "import numpy as np, math",
          "N = 256",
          "T = np.array([40 + ((97 * j + 170) % 211) for j in range(N)])",
          "def bbht(t, rng):  # t marked of N, unknown to the algorithm",
          "    m, iters, meas, th = 1.0, 0, 0, math.asin(math.sqrt(t / N))",
          "    while True:",
          "        j = int(rng.integers(0, math.ceil(m)))",
          "        iters, meas = iters + j, meas + 1",
          "        if rng.random() < math.sin((2 * j + 1) * th) ** 2:",
          "            return iters, meas",
          "        m = min(1.2 * m, math.sqrt(N))",
          "def durr_hoyer(rng):",
          "    y, iters, meas = int(rng.integers(N)), 0, 0",
          "    while T[y] > T.min():  # stop known only to the simulator",
          "        marked = np.flatnonzero(T < T[y])",
          "        a, b = bbht(len(marked), rng)",
          "        iters, meas, y = iters + a, meas + b, int(rng.choice(marked))",
          "    return iters, meas",
          "rng = np.random.default_rng(7)",
          "runs = np.array([durr_hoyer(rng) for _ in range(20000)])",
          "it = runs[:, 0]",
          "print(it.mean().round(1), np.median(it), np.percentile(it, 99), it.max())",
          "print(runs[:, 1].mean().round(1), 22.5 * math.sqrt(N), N - 1)",
        ],
      },
      after: [
        "Every one of the 20,000 runs stayed inside 22.5√N = 360 iterations, and even iterations plus measurements had a mean of 30.5 and a 99th percentile of 84. Theorem 1 promises success with probability at least 1/2 at the time-out; in simulation the time-out was never the binding constraint. The guarantee is loose because the (9/2)√(N/t) bound for each round and the Markov step each give away a sizeable factor. The tie at the minimum also helps: the last search has t = 2, not t = 1. Over 4,000 runs the two minima were returned 2,019 and 1,981 times, as a uniform choice between them predicts.",
      ],
    },
    {
      heading: "How the query count grows from 256 to 16 million entries",
      body: [
        "Because the simulation only needs ranks, not the table itself, the same code runs for very large N with distinct values: the threshold rank r is replaced by a uniformly random rank below it after each successful search. The table gives 4,000 runs per size. The same runs reproduce Lemma 1: over 40,000 runs at N = 256, ranks 2 to 6 were ever thresholds in 0.5051, 0.3373, 0.2454, 0.2003 and 0.1654 of runs, against 1/2, 1/3, 1/4, 1/5 and 1/6, and in the 4,000-run sample at N = 256 the mean number of rounds, 5.15, matched the expected value H₂₅₆ − 1 ≈ 5.12, where H is the harmonic number.",
      ],
      table: {
        caption: "Simulated Dürr–Høyer cost with distinct values, 4,000 runs per size (run on 25 December 2026); bounds computed from the formulas in the papers",
        headers: ["N", "Mean iterations", "Mean / √N", "99th percentile", "Mean measurements", "22.5√N", "Classical N − 1"],
        rows: [
          ["2⁸ = 256", "20.2", "1.26", "62", "24.0", "360", "255"],
          ["2¹⁰ = 1,024", "52.4", "1.64", "145", "39.8", "720", "1,023"],
          ["2¹² = 4,096", "128.8", "2.01", "343", "62.0", "1,440", "4,095"],
          ["2¹⁴ = 16,384", "282.9", "2.21", "736", "87.6", "2,880", "16,383"],
          ["2¹⁶ = 65,536", "616.1", "2.41", "1,556", "119.4", "5,760", "65,535"],
          ["2¹⁸ = 262,144", "1,286.4", "2.51", "3,216", "157.5", "11,520", "262,143"],
          ["2²⁰ = 1,048,576", "2,647.7", "2.59", "6,398", "200.0", "23,040", "1,048,575"],
          ["2²⁴ = 16,777,216", "10,930.7", "2.67", "26,476", "302.7", "92,160", "16,777,215"],
        ],
      },
      after: [
        "The ratio mean/√N rises from 1.26 to 2.67, and the rise per factor of 4 in N shrinks from about 0.37 to about 0.07, in line with the convergent series behind Lemma 2. At every size the simulated mean is far below the 11.25√N leading term of m₀ and below Cade and co-authors’ tighter leading coefficient of 5.38√N for their variant, which is consistent: those are upper bounds. Measurements grow only logarithmically, from 24 to 303. The quantum count overtakes the classical count already at N = 256 in queries; the next section shows why that says little about time.",
      ],
    },
    {
      heading: "The comparison oracle as a reversible circuit",
      body: [
        "One oracle call must map |j⟩ to (−1)^f(j)|j⟩ with f(j) = 1 exactly when T[j] < T[y]. It has three parts: load T[j] into a b-bit register, compare it with the threshold and flip the phase of passing indices, and unload T[j]. The comparison can use a carry trick. If a = T[j] and v is the threshold, the carry out of the addition of the bitwise complement of a to v is 1 exactly when v > a. Cuccaro, Draper, Kutin and Moulton’s ripple-carry paper builds this “high bit only” circuit by running the first half of their adder, copying the carry to an output qubit and undoing the first half, so both inputs come back unchanged.",
        "For this page a plain version was written with b majority blocks forward and b backward, each block one Toffoli and two CNOTs, plus one CNOT to copy the carry and 2b NOT gates to complement and restore a. It was checked by simulating the reversible circuit on every input pair: all 256 pairs for b = 4, 4,096 for b = 6 and 65,536 for b = 8 gave the right bit and restored both registers and the carry qubit. For b = 8 it used 16 Toffoli, 33 CNOT and 16 NOT gates. With the output qubit prepared in (|0⟩ − |1⟩)/√2 the copied carry becomes a phase, so no separate uncomputation of the flag is needed.",
      ],
      table: {
        caption: "Comparator cost per oracle call for b-bit values: Cuccaro et al. formulas (2b − 1 Toffoli, 4b − 3 CNOT, depth 2b + 3, one ancilla) evaluated for this page",
        headers: ["Bits b", "Toffoli", "CNOT", "Depth", "Qubits (two b-bit registers, carry, flag)"],
        rows: [
          ["8", "15", "29", "19", "18"],
          ["16", "31", "61", "35", "34"],
          ["32", "63", "125", "67", "66"],
          ["64", "127", "253", "131", "130"],
        ],
      },
      after: [
        "Two refinements cut this further. Between rounds the threshold is a classical number, so it can be hard-wired into the circuit instead of held in a quantum register, removing b qubits. And the reflection about the uniform state is a multi-controlled Z on log₂N qubits; for the 8 index qubits of the example, Qiskit 2.6.3’s synth_mcx_n_clean_m15 synthesis of a 7-control X used 36 CNOTs and 47 T or T† gates on 11 qubits.",
        "The part these numbers leave out is loading T[j]. If T is a stored table, loading it for a superposition of j needs a quantum random access memory over N cells, whose cost and error rates are open engineering problems. If T[j] is computed, as 40 + ((97j + 170) mod 211) is, the loading is a reversible arithmetic circuit run twice per oracle call. Gilliam, Woerner and Gonciulea make the same point for optimisation: generic quantum arithmetic for these oracles is expensive in Toffoli gates and ancilla qubits, which is why their paper builds cheaper oracles for polynomial objectives.",
      ],
    },
    {
      heading: "Maximum finding, the d smallest values and Grover adaptive search",
      body: [
        "Minimum finding was extended in four directions. Each keeps the threshold-lowering loop and changes what is searched, how the iteration count is chosen, or how tightly the cost is bounded.",
      ],
      table: {
        caption: "Variants of quantum minimum finding, from the papers opened for this page",
        headers: ["Work", "Year", "What changes", "Stated result"],
        rows: [
          ["Ahuja and Kapoor, quant-ph/9911082", "1999", "Maximum instead of minimum", "Abstract states a tight upper bound of 6.8√N steps"],
          ["Dürr, Heiligman, Høyer and Mhalla, quant-ph/0401091", "2004", "d smallest values, or d smallest of different types", "Θ(√(dN)) queries (Theorems 6 and 19); minimum spanning tree Θ(n^(3/2)) matrix model, Θ(√(nm)) array model"],
          ["Chen and co-authors, arXiv 1908.07943", "2019", "Grover–Long search instead of BBHT; fixed constant c instead of the size-dependent time-out", "Success close to 100 percent when the ratio of marked items can be estimated; about log₂N state preparations instead of log₂²N"],
          ["Gilliam, Woerner and Gonciulea, Quantum 5, 428", "2021", "Oracles for constrained polynomial binary optimisation (QUBO as a special case)", "Grover adaptive search; quadratic speedup over brute force, demonstrated on portfolio optimisation"],
          ["Cade, Folkertsma, Niesen and Weggemans, arXiv 2203.04975", "2023 version", "Explicit expected-query bounds for a maximum-finding variant; time-out 3E for success 2/3", "E at most c_q(6.3505√N + 2.8203); tighter leading coefficient 5.3801√N"],
        ],
      },
      after: [
        "Cade and co-authors follow Ahuja and Kapoor’s algorithm and write that they believe there is a slight error in that proof, which they fix. Their finite version stops at three times the expected-query bound and so succeeds with probability at least 2/3; repeating ⌈log₃(1/ε)⌉ times gives success 1 − ε. Here c_q counts queries to the underlying function per marking-oracle query, 2 in their MAX-SAT application. For N = 256 their loose bound is about 104 queries, below Dürr and Høyer’s m₀ of 224.8 and above this page’s simulated mean of 20.2 for distinct values.",
        "Dürr, Heiligman, Høyer and Mhalla’s generalisation matters for graphs. A minimum spanning tree step that wants one cheapest edge per component is a search for smallest values of different types, and with the matching Ω(√(dN)) lower bound of their Theorem 19 the paper obtains tight query complexities for minimum spanning tree and connectivity in both input models.",
      ],
    },
    {
      heading: "What has run on hardware, and what runtime studies conclude",
      body: [
        "Chen and co-authors report a 2-qubit experiment on IBM’s Yorktown device with N = 3 or 4 items and 1 to 3 marked items, 12 circuits per algorithm. In their example with N = 3 and two marked items, the theoretical failure rate of the Grover–Long step is about 0.037 and the measured one 0.180; they write that gate and readout errors pushed failure rates of the BBHT-style search to around 50 percent. They also ran a 6-qubit numerical simulation on 36 passenger ages from the Titanic data set with threshold 47. These are the authors’ reported values; the experiment shows that the circuits run, not that they are faster.",
        "Gilliam, Woerner and Gonciulea’s Quantum paper reports simulations and experimental results on real quantum hardware for portfolio optimisation, and its featured figure shows the output distribution of two GAS iterations run on hardware, with valid and invalid outcomes. The journal page does not name the device or give its size. No hardware run found for this entry approaches a size where Dürr–Høyer could beat a classical scan.",
        "Two studies estimate practical cost. Cade and co-authors count queries for hill climbing on MAX-k-SAT: their simple quantum hill climber beat the classical one in query count at the sizes considered, while the steep version did not, and they expect it would for n larger than 10⁴, an extrapolation that ignores error-correction overhead. Ammann and co-authors (arXiv 2311.09995, 2023) analyse a quantum simplex method that uses Dürr–Høyer minimum finding as a building block. They estimate that on their EASY benchmark set a quantum computer would need to execute one gate in about 10⁻¹⁸ seconds, and at most 10⁻²¹ seconds per gate to beat the classical solver on every instance, against 6.5 × 10⁻⁹ seconds for the fastest isolated gate they cite. They call their estimates lower bounds that ignore error correction, and conclude that the asymptotic advantage appears unlikely to play out at practically relevant sizes.",
      ],
    },
    {
      heading: "Reading claims that cite Dürr–Høyer",
      body: [
        "A one-line citation of minimum finding hides several choices. These questions separate a real claim from a loose one.",
      ],
      bullets: [
        "Which N? A quadratic saving on N candidates is exponential only if N itself is exponential in the input, and then the quantum cost, about 2^(n/2) for n binary variables, is still exponential.",
        "Queries or time? The proven saving is in oracle queries. Ask what one query costs in gates and depth, including loading or computing T[j] twice per call.",
        "Which constant? The original time-out is 22.5√N + 1.4 log₂²N for success 1/2; tighter analyses give leading constants near 5.4√N to 6.4√N; simulations on this page average 1.3√N to 2.7√N. A claim should say which it uses.",
        "Against which classical method? A scan is the right baseline only for truly unstructured data. Sorted data, indexes, branch-and-bound and parallel tournaments change the comparison.",
        "With what confidence? The output is correct with a stated probability. Repetitions to reach 99 percent multiply the cost.",
        "Was it run? Hardware demonstrations to date use a few qubits and a handful of items; a quoted speedup at large N is a calculation, not a measurement.",
      ],
      after: [
        "Open questions remain on the engineering side rather than the query side, since the Θ(√N) query complexity is settled: cheap reversible loading of large tables, oracles for real objective functions with small Toffoli counts, and whether error-corrected machines can run thousands of sequential Grover iterations fast enough for the square-root saving to beat classical hardware on any problem of practical size.",
      ],
    },
  ],
  refs: [
    {
      title: "A quantum algorithm for finding the minimum",
      url: "https://arxiv.org/pdf/quant-ph/9607014",
      publisher: "arXiv (Christoph Dürr and Peter Høyer), quant-ph/9607014 v2",
      note: "Opened 25 December 2026. Full PDF of version 2 dated 7 January 1999: problem statement, the algorithm with the 22.5√N + 1.4 log₂²N time-out, Lemma 1 (p(t, r) = 1/r), Lemma 2 (m₀ = (45/4)√N + (7/10)log₂²N), Theorem 1 (success at least 1/2), the remarks on repetition and on non-distinct values, and the authors’ affiliations.",
    },
    {
      title: "Tight bounds on quantum searching",
      url: "https://arxiv.org/pdf/quant-ph/9605034",
      publisher: "arXiv (Boyer, Brassard, Høyer and Tapp), quant-ph/9605034",
      note: "Opened 25 December 2026. Full PDF: success probability sin²((2j + 1)θ), the unknown-t algorithm with λ = 6/5 and the remark that any λ between 1 and 4/3 works, Theorem 3 with the (9/2)m₀ expected bound and the t ≤ 3N/4 assumption, and the lower bound ⌊sin(π/8)√N⌋ of Theorem 7.",
    },
    {
      title: "Strengths and weaknesses of quantum computing",
      url: "https://arxiv.org/abs/quant-ph/9701001",
      publisher: "arXiv (Bennett, Bernstein, Brassard and Vazirani), quant-ph/9701001",
      note: "Opened 25 December 2026. Abstract page: relative to a random oracle, NP cannot be solved by a quantum Turing machine in time o(2^(n/2)), tight with Grover’s algorithm; the page lists DOI 10.1137/S0097539796300933. Cited for the search lower bound that Dürr and Høyer invoke for optimality.",
    },
    {
      title: "A quantum algorithm for finding the maximum",
      url: "https://arxiv.org/abs/quant-ph/9911082",
      publisher: "arXiv (Ashish Ahuja and Sanjiv Kapoor), quant-ph/9911082",
      note: "Opened 25 December 2026. Abstract page: submitted 18 November 1999; maximum finding in O(√N) steps against O(N) classically, with a stated tight upper bound of 6.8√N steps counted as oracle queries.",
    },
    {
      title: "Quantum query complexity of some graph problems",
      url: "https://arxiv.org/pdf/quant-ph/0401091",
      publisher: "arXiv (Dürr, Heiligman, Høyer and Mhalla), quant-ph/0401091",
      note: "Opened 25 December 2026. Abstract page and full PDF: Section 3 on finding d smallest values (of different types), Theorem 6 upper bound O(√(dN)), Theorem 19 lower bound Ω(√(dN)); abstract results Θ(n^(3/2)) and Θ(√(nm)) for minimum spanning tree and Θ(n^(3/2)) and Θ(n) for connectivity; DOI 10.1137/050644719.",
    },
    {
      title: "A new quantum ripple-carry addition circuit",
      url: "https://arxiv.org/pdf/quant-ph/0410184",
      publisher: "arXiv (Cuccaro, Draper, Kutin and Moulton), quant-ph/0410184",
      note: "Opened 25 December 2026. Full PDF dated 1 February 2008: adder counts (2n − 1 Toffoli, 5n − 3 CNOT, depth 2n + 4, one ancilla) and the high-bit-only comparator with 2n − 1 Toffoli, 4n − 3 CNOT and depth 2n + 3, built by undoing the first half of the adder, and the complement identity used to compare.",
    },
    {
      title: "An optimized quantum maximum or minimum searching algorithm and its circuits",
      url: "https://arxiv.org/pdf/1908.07943",
      publisher: "arXiv (Yanhu Chen and co-authors), 1908.07943",
      note: "Opened 25 December 2026. Full PDF: replacement of BBHT by Grover–Long search and of the time-out by a constant c, the 2-qubit IBM Yorktown experiment with N = 3 or 4 and its failure rates (0.037 theoretical, 0.180 measured for N = 3, two marked), and the 6-qubit simulation on 36 Titanic ages.",
    },
    {
      title: "Grover adaptive search for constrained polynomial binary optimization",
      url: "https://quantum-journal.org/?p=6302",
      publisher: "Quantum, volume 5, page 428 (Gilliam, Woerner and Gonciulea)",
      note: "Opened 25 December 2026. Journal page: publication date 8 April 2021, abstract on efficient oracles for constrained polynomial binary optimisation, the cost of generic quantum arithmetic in Toffoli gates and ancillas, and the portfolio optimisation results in simulation and on real hardware; the device is not named on the page.",
    },
    {
      title: "Quantifying Grover speed-ups beyond asymptotic analysis",
      url: "https://arxiv.org/pdf/2203.04975",
      publisher: "arXiv (Cade, Folkertsma, Niesen and Weggemans), 2203.04975",
      note: "Opened 25 December 2026. Full PDF, version dated 19 September 2023: the maximum-finding variant built on Ahuja and Kapoor with a fixed proof step, expected bounds c_q(6.3505√N + 2.8203) and leading coefficient 5.3801√N, time-out 3E for success 2/3, and the MAX-k-SAT hill-climbing comparison with the n larger than 10⁴ extrapolation.",
    },
    {
      title: "Realistic runtime analysis for quantum simplex computation",
      url: "https://arxiv.org/pdf/2311.09995",
      publisher: "arXiv (Ammann and co-authors), 2311.09995",
      note: "Opened 25 December 2026. Full PDF: use of Dürr–Høyer minimum finding as a building block, the estimate of about 10⁻¹⁸ seconds per gate on the EASY set and at most 10⁻²¹ seconds to beat the classical solver on every instance, the cited fastest isolated gate of 6.5 × 10⁻⁹ seconds, and the conclusion that the asymptotic advantage is unlikely to matter at practical sizes.",
    },
  ],
};
