import type { DeepProfile } from "../deepTypes";

export const groverAdaptiveSearch: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Pure adaptive search, the r + 1 cost rule and Theorem 6.2",
      body: [
        "GAS began as an answer to a question from classical global optimisation. Pure adaptive search is an idealised random method: each step draws a point uniformly from the region strictly better than the current point. Bulger, Baritompa and Wood’s 2003 paper in the Journal of Optimization Theory and Applications states that its iteration count grows only linearly with dimension, but that generating each iterate classically can cost so many function evaluations that the advantage disappears. Grover search produces exactly such a uniform sample from the improving region, and that is the bridge the 2003 paper builds.",
        "The 2005 SIAM paper, read here in the authors’ 2004 University of Canterbury report version, turns this into a framework. A GAS method is any rule that picks the rotation count rₙ for search n. The cost of a search with r rotations is counted as r + 1 objective evaluations: r inside the rotations plus one to check the measured point, with comparisons ignored. The report also argues that a reversible implementation at most doubles the work of one function evaluation compared with a conventional computer. With a known improving fraction p, the best r is the first positive solution of sin²((2r + 1) arcsin √p) = 1, but p is never known, so the paper studies schedules instead.",
        "Three statements from that report matter for any reader of later GAS papers. First, a unique optimum among N points is reached after 1 + ln N improvements on average when every improvement is uniform, which is 5.16 for N = 64 and 14.86 for N = 2²⁰. Second, Dürr and Høyer’s method is the GAS schedule that draws r uniformly below a growing m, and the authors correct three points in its original analysis: a remark that every improving item is marked, constants taken from a preprint of Boyer and co-authors, and the argument for repeated objective values. Third, their Observation 1 states, from a plotted series, that one Boyer-style search with λ = 1.34 needs at most 1.32√(N/t) expected queries to find and verify one of t targets, and Theorem 6.2, which assumes that observation, bounds a whole Dürr–Høyer run by about 2.46√N queries when the target set is small. Their analysis ignores the ceiling √N that Boyer and co-authors put on m.",
        "This page recomputed both figures under its own conventions: r drawn from 0 to ⌈m⌉ − 1, m capped at √N, r + 1 per search and the first random sample counted. The single-search costs are exact expectations; the full-run costs are means of 20,000 simulated runs on N distinct values.",
      ],
      table: {
        caption: "Computed for this page on 29 December 2026 (λ = 1.34) against the Baritompa–Bulger–Wood figures",
        headers: ["Quantity", "N", "Computed here", "Their figure"],
        rows: [
          ["One search, t = 1", "64", "11.18 (1.40√N)", "1.32√N = 10.56"],
          ["One search, t = 1", "1,024", "43.62 (1.36√N)", "42.24"],
          ["One search, t = 1", "16,384", "164.28 (1.28√N)", "168.96"],
          ["One search, t = 1", "1,048,576", "1,266.07 (1.24√N)", "1,351.68"],
          ["One search, t = 16", "1,048,576", "343.23 (1.34√(N/t))", "337.92"],
          ["Whole run, distinct values", "64", "20.00", "Theorem 6.2 bound 17.01"],
          ["Whole run, distinct values", "1,024", "83.84", "75.93"],
          ["Whole run, distinct values", "16,384", "326.94", "311.63"],
        ],
      },
      after: [
        "At small N this page’s counts sit up to 18 percent above the published bound (20.00 against 17.01 at N = 64), and the gap shrinks to 5 percent at N = 16,384. The difference is in the bookkeeping: the cap on m, whether the first sample is charged, and how ⌈m⌉ is rounded all move the constant at these sizes. This page did not reconcile the conventions exactly, so the 1.32 and 2.46 figures are best read as the authors’ constants under their counting. The √N scaling is not in question.",
      ],
    },
    {
      heading: "Sixty-four values, sixteen thresholds: the instance on this page",
      body: [
        "The core entry defines a 6-variable objective with six linear and eight quadratic terms. Its 64 values form this histogram, from −15 up to 0: one input at −15, two at −14, three at −13, four at −12, three at −11, seven at −10, five at −9, ten at −8, seven each at −7 and −6, four at −5, two at −4, four at −3, three at −2, one at −1 and one at 0. A threshold can therefore sit at any of 16 levels, and each level fixes how many inputs are marked as better.",
        "The table gives, for seven thresholds, the number t of strictly better inputs and the chance that one Grover search with r rotations returns one of them, sin²((2r + 1) arcsin √(t/64)). These are exact values, and the statevector simulation of the 11-qubit circuit reproduced every one to within 10⁻¹³.",
      ],
      table: {
        caption: "Chance of an improvement after r rotations at each threshold of the 6-variable example (computed for this page)",
        headers: ["Threshold y", "Better inputs t", "r = 0", "r = 1", "r = 2", "Best r and its chance"],
        rows: [
          ["0", "63", "0.984", "0.865", "0.656", "0: 0.984"],
          ["−5", "49", "0.766", "0.003", "0.667", "6: 0.920"],
          ["−8", "25", "0.391", "0.807", "0.054", "3: 0.9998"],
          ["−10", "13", "0.203", "0.972", "0.519", "1: 0.972"],
          ["−12", "6", "0.094", "0.646", "0.9998", "2: 0.9998"],
          ["−13", "3", "0.047", "0.371", "0.787", "3: 0.998"],
          ["−14", "1", "0.016", "0.135", "0.344", "6: 0.997"],
        ],
      },
      after: [
        "Two rows explain the whole design of the rotation schedule. At y = −5, one rotation is almost useless (0.003) because a rotation by roughly 2 × 61° swings the state past the marked subspace, while doing nothing at all wins 77 percent of the time. At y = −14, one marked input in 64, doing nothing wins 1.6 percent of the time and six rotations are needed. A single fixed r cannot serve both ends, and that is why GAS draws r at random from a range that starts at {0} and widens only after failures.",
      ],
    },
    {
      heading: "The value register: phase rotations, one inverse QFT and a sign bit",
      body: [
        "Gilliam, Woerner and Gonciulea’s construction never adds numbers with carry chains. It puts m value qubits into uniform superposition with Hadamards, so that each value basis state k picks up a phase proportional to k times the objective; every constant, linear and quadratic term contributes its own phase rotation, controlled on the key qubits of its variables. After all terms, an inverse quantum Fourier transform on the m value qubits turns those phases into the integer f(x) − y modulo 2^m. Reading it in two’s complement, the top qubit is 1 exactly when f(x) − y is negative, and the oracle is one Z gate on that qubit.",
        "For this page’s instance the range of f(x) − y over all thresholds is −15 to 15, which fits in the 5-bit two’s-complement range −16 to 15. A 4-bit register would not: at threshold 0 the values −15 to −9 wrap round to +1 to +7, so only 38 of the 63 better inputs would be marked, and the optimum itself would read as +1 and be hidden from the search. This page checked that wrap-around directly.",
      ],
      table: {
        caption: "Gate counts for the 11-qubit evaluation circuit (Gilliam and co-authors’ Table 1 formula, and Qiskit 2.6.3 transpilation at optimisation level 1, run 29 December 2026)",
        headers: ["Circuit piece", "Count for this instance", "How it was obtained"],
        rows: [
          ["Hadamards and phase gates on the value register", "5 and 5", "Table 1: m each"],
          ["Singly controlled phases (linear terms)", "30", "m × 6 linear terms; m·n = 30 for a dense problem too"],
          ["Doubly controlled phases (quadratic terms)", "40", "m × 8 terms; a dense 6-variable QUBO would need m·n(n − 1)/2 = 75"],
          ["Inverse QFT", "1 on 5 qubits", "Table 1"],
          ["Whole circuit A after transpiling", "350 CNOT, 428 single-qubit, depth 454", "Qiskit transpile to CNOT and U"],
          ["Extra cost of one Grover rotation", "1,062 CNOT, 1,250 single-qubit", "Difference between r = 1 and r = 0 circuits"],
          ["Search with r = 2", "2,474 CNOT, depth 2,748", "Qiskit transpile"],
        ],
      },
      after: [
        "Gilliam and co-authors compare this with generic arithmetic: an uncontrolled in-place addition of a classical m-bit number needs 2m qubits and 2m − 1 Toffoli gates, which is 10 qubits and 9 Toffolis for m = 5, and the objective would need such an addition for every term, applied under two controls for each quadratic term, plus explicit handling of negative numbers. Their paper claims the phase-based approach significantly reduces gate counts but gives no Toffoli count of its own, so no direct ratio is quoted here.",
      ],
    },
    {
      heading: "One run of the example, traced search by search",
      body: [
        "The trace below is one simulated run with λ = 8/7, taken from the first random seed, counting up from 0, whose run lasted between five and eight searches. It was chosen for length, not for typical cost: it found the optimum after only 2 rotations, well below the mean of 6.47. Inputs are written x₁…x₆, the column ⌈m⌉ is the range from which r was drawn, and the chance column is the exact probability of an improvement for that r and threshold.",
      ],
      table: {
        caption: "A traced GAS run on the 6-variable example (simulation, seed 7, run 29 December 2026)",
        headers: ["Search", "Threshold y", "Better inputs", "⌈m⌉", "r", "Measured x and f(x)", "Chance of improving", "Outcome"],
        rows: [
          ["start", "–", "–", "–", "–", "001111, −6", "–", "random sample sets y = −6"],
          ["1", "−6", "42", "1", "0", "100111, −14", "0.656", "improved, m reset"],
          ["2", "−14", "1", "1", "0", "100011, −14", "0.016", "tie, not better"],
          ["3", "−14", "1", "2", "1", "000010, −7", "0.135", "failed"],
          ["4", "−14", "1", "2", "0", "111011, −9", "0.016", "failed"],
          ["5", "−14", "1", "2", "0", "000000, 0", "0.016", "failed"],
          ["6", "−14", "1", "2", "0", "110011, −12", "0.016", "failed"],
          ["7", "−14", "1", "2", "1", "100110, −15", "0.135", "optimum found"],
        ],
      },
      after: [
        "The run used 8 circuit shots, 2 Grover rotations and 10 evaluations under the r + 1 rule. It also shows the slow start of λ = 8/7 with a real-valued m: after four failures m had only grown from 1 to about 1.7, so the draws stayed in {0, 1} while the best r for one marked input in 64 is 6. A lucky draw at search 7 ended the run early. Search 2 also shows why GAS marks only strictly better inputs: the second input at −14 is measured but does not move the threshold.",
      ],
    },
    {
      heading: "Growth factor, stopping rule and Qiskit’s integer schedule on the same instance",
      body: [
        "The first table repeats 20,000 runs per growth factor, each run continuing until the optimum −15 appears. Rotations are the quantum cost, shots count circuit executions including the first random sample, and evaluations use the r + 1 rule.",
      ],
      table: {
        caption: "Cost to reach the optimum of the 6-variable example, 20,000 simulated runs per row (computed for this page)",
        headers: ["Growth factor λ", "Rotations: mean, median, 99th percentile", "Shots, mean", "Evaluations (r + 1 rule), mean"],
        rows: [
          ["8/7 (Qiskit’s factor, real-valued m)", "6.47, 5, 22", "13.46", "19.93"],
          ["6/5 (Boyer and co-authors, arXiv)", "6.58, 5, 22", "12.47", "19.04"],
          ["1.34 (Baritompa, Bulger and Wood)", "6.95, 6, 25", "11.26", "18.21"],
          ["8/7 rounded up each step (Qiskit’s code), threshold starts at 0", "7.41, 6, 27", "10.52", "–"],
          ["Random sampling, no quantum step", "–", "64 draws (median 45, 99th percentile 293)", "64"],
        ],
      },
      after: [
        "The faster-growing schedules trade a few more rotations for fewer shots, and all three published factors land within about 10 percent of each other in evaluations. Qiskit’s GroverOptimizer source rounds m up to a whole number after every failure, so its ranges grow 1, 2, 3, 4, 5, 6, 7, 8 and then stay at the cap 2^(6/2) = 8, while a real-valued m with λ = 8/7 gives ranges 1, 2, 2, 2, 2, 2, 3, 3, 3, 4. That makes Qiskit’s schedule closer in behaviour to λ = 1.34 than its 8/7 suggests.",
        "Real runs do not know when the optimum has appeared, so they stop after K searches in a row without improvement. With the real-valued 8/7 schedule and a random start, the chance of ending at the optimum was 21.1 percent for K = 3, 37.6 percent for K = 5, 65.0 percent for K = 8 and 91.0 percent for K = 12, at mean totals of 1.7, 3.5, 7.4 and 15.6 rotations. With Qiskit’s rounded schedule, its start at threshold 0 and its 79-rotation budget, K = 3 (the GroverOptimizer default) ended at the optimum 28.7 percent of the time and K = 12 99.9 percent of the time, using 2.6 and 35.5 rotations on average. The default is therefore a quick heuristic on this instance, not a near-certain solver.",
        "The listing reproduces the first row with the formula for the success chance instead of the circuit. Its seed differs from the table’s, so its means differ slightly within sampling noise.",
      ],
      code: {
        caption: "GAS on the 6-variable example, 20,000 runs. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3. Output: minimum -15 at x = (1, 0, 0, 1, 1, 0); mean Grover rotations 6.5, mean shots 13.53; classical random sampling, expected draws: 64.",
        lines: [
          "import math, itertools, numpy as np",
          "lin = [-5, -4, -6, -3, -7, -2]",
          "quad = {(0,1):4, (0,2):3, (1,3):5, (2,4):6, (3,5):3, (4,5):3, (1,4):2, (0,5):-3}",
          "X = list(itertools.product([0, 1], repeat=6))",
          "f = np.array([sum(l*x[i] for i, l in enumerate(lin)) + sum(c*x[i]*x[j] for (i, j), c in quad.items()) for x in X])",
          "def gas(rng, lam=8/7):",
          "    y, m, rot, shots = f[rng.integers(64)], 1.0, 0, 1",
          "    while y > f.min():",
          "        r = int(rng.integers(0, math.ceil(m)))",
          "        better = np.flatnonzero(f < y)",
          "        p_hit = math.sin((2*r + 1) * math.asin(math.sqrt(len(better) / 64))) ** 2",
          "        rot, shots = rot + r, shots + 1",
          "        if rng.random() < p_hit:",
          "            y, m = f[rng.choice(better)], 1.0",
          "        else:",
          "            m = min(lam * m, 8.0)",
          "    return rot, shots",
          "rng = np.random.default_rng(2026)",
          "runs = np.array([gas(rng) for _ in range(20000)])",
          "print(\"minimum\", f.min(), \"at x =\", X[int(f.argmin())])",
          "print(\"mean Grover rotations\", runs[:, 0].mean().round(2), \" mean shots\", runs[:, 1].mean().round(2))",
          "print(\"classical random sampling, expected draws: 64\")",
        ],
      },
    },
    {
      heading: "From 256 to a million inputs: simulated scaling on random QUBOs",
      body: [
        "To see the square root appear, this page generated five random QUBO instances at each size, with integer coefficients drawn uniformly from −10 to 10 in an upper-triangular matrix, keeping only instances with at most two minimisers. Each instance was solved 2,000 times by GAS with λ = 8/7 run until the optimum appeared, using the exact success formula, which the 6-variable circuit check showed to be reliable. These are simulations of the ideal algorithm, not of noisy hardware.",
      ],
      table: {
        caption: "Mean Grover rotations to reach the optimum on random integer QUBOs (5 instances × 2,000 runs per size, computed for this page)",
        headers: ["Variables n", "Inputs N", "Minimisers per instance", "Mean rotations", "Rotations ÷ √N", "Random sampling, mean draws"],
        rows: [
          ["8", "256", "1, 1, 1, 1, 1", "20.1", "1.25", "256"],
          ["12", "4,096", "2, 1, 1, 1, 1", "121.4", "1.90", "3,686"],
          ["16", "65,536", "1, 1, 1, 1, 1", "662.5", "2.59", "65,536"],
          ["20", "1,048,576", "1, 1, 1, 1, 1", "2,874.0", "2.81", "1,048,576"],
        ],
      },
      after: [
        "The ratio to √N still creeps up between n = 8 and n = 20, from 1.25 to 2.81. Part of that is the expected number of improvements, 1 + ln N, which rises from 6.5 to 14.9 over this range, and part is the slow early growth of a real-valued m with λ = 8/7; Theorem 6.2’s constant of about 2.46 assumes λ = 1.34. The quantum-to-random-sampling ratio rises from about 13-fold at n = 8 to about 365-fold at n = 20, which is the query-count gap a quadratic speedup predicts. At n = 12 one instance had two minimisers, which roughly halves its cost (86.8 rotations against 124.7 to 133.8 for the others).",
      ],
    },
    {
      heading: "Constraints, real coefficients and higher-order objectives",
      body: [
        "Gilliam and co-authors handle a constraint by evaluating its polynomial in a separate register. An inequality constraint is shifted so that feasibility shows up as a sign bit; an equality constraint needs a test for one specific register value, which they say costs about as much as the diffusion operator. Each constraint sets a flag qubit, and a logical AND of all flags with the objective’s sign bit becomes the mark. Infeasible inputs are simply never marked, so no penalty weight has to be tuned, at the price of more qubits. Their portfolio example without constraints used 7 qubits: 3 for assets and 4 for the value.",
        "Norimoto, Mori and Ishikawa (IEEE Transactions on Communications, 2023) let GAS work with real-valued coefficients by adding one classical evaluation per iteration, and report that the query complexity stays O(√(2ⁿ)). Their application is maximum-likelihood detection for a 2 × 2 antenna system; 16-QAM gives a quartic objective, and their 16-QAM simulation used n + m = 16 qubits. They also start from a threshold derived from an Erlang model of the minimum, and report that the threshold variance at the first iteration fell from 14.30 for a random threshold to 3.76 × 10⁻⁵. They state that they assume future fault-tolerant hardware.",
        "Sano, Mitarai, Yamamoto and Ishikawa (IEEE Transactions on Quantum Engineering, 2024) shrink the search space itself. A travelling salesman tour written as a QUBO needs N² binary variables for N cities, one per city and position; encoding each position in binary needs N⌈log₂N⌉, at the cost of higher-order terms. Since the GAS query count goes as the square root of 2 to the number of variables, the saving lands in the exponent.",
      ],
      table: {
        caption: "Binary variables and GAS query scale for a travelling salesman problem (formulas from Sano and co-authors, arithmetic for this page)",
        headers: ["Cities", "QUBO variables N²", "Query scale √(2^N²)", "Higher-order variables N⌈log₂N⌉", "Query scale", "log₂(N!) lower bound"],
        rows: [
          ["4", "16", "2⁸", "8", "2⁴", "4.6"],
          ["8", "64", "2³²", "24", "2¹²", "15.3"],
          ["16", "256", "2¹²⁸", "64", "2³²", "44.3"],
          ["32", "1,024", "2⁵¹²", "160", "2⁸⁰", "117.7"],
        ],
      },
      after: [
        "Even the compact encoding leaves 2³² Grover-scale queries for 16 cities, a size classical solvers handle exactly. The site’s quantum approximate TSP entry covers other quantum routes to that problem.",
      ],
    },
    {
      heading: "What an error-corrected machine would charge per rotation",
      body: [
        "Sanders and co-authors (PRX Quantum, 2020) compiled amplitude amplification steps, alongside QAOA layers and quantum-walk versions of simulated annealing, into surface-code costs with a physical error rate of 10⁻³ and a 1 µs cycle. Babbush and co-authors (PRX Quantum, 2021) then asked how long a quadratic speedup must run before it overtakes classical hardware, assuming about 170 µs per Toffoli gate at code distance about 30. The rows below are the authors’ reported values.",
      ],
      table: {
        caption: "Published fault-tolerant cost figures relevant to GAS (authors’ reported values)",
        headers: ["Source", "Setting", "Reported figure"],
        rows: [
          ["Sanders et al. 2020, Table I", "Amplitude amplification, Sherrington–Kirkpatrick, 256 spins", "4.8 × 10³ steps per day, 8.1 × 10⁵ physical qubits, 2N² + N + O(log N) Toffolis per step"],
          ["Sanders et al. 2020, Table I", "Amplitude amplification, LABS, 256 spins", "3.3 × 10³ steps per day, 8.0 × 10⁵ physical qubits"],
          ["Sanders et al. 2020, Table I", "First-order QAOA layer, Sherrington–Kirkpatrick, 256 spins", "4.7 × 10³ steps per day, 8.6 × 10⁵ physical qubits"],
          ["Babbush et al. 2021, Table I", "Quadratic speedup, 17 ms quantum step against 33 ns classical step, one core", "Break-even after about 2.4 hours"],
          ["Babbush et al. 2021, Table I", "Same, against 10³ classical cores", "About 100 days"],
          ["Babbush et al. 2021, Table I", "Same, against 10⁶ classical cores", "About 280 years"],
        ],
      },
      after: [
        "Converting the first row, a day of 86,400 seconds holds 4.8 × 10³ steps, about 18 seconds each. As an illustration only: a 40-variable problem would need about (π/4) × 2²⁰ ≈ 823,550 rotations for one well-tuned search, which at 18 seconds each is about 172 days. That borrows the step time of a 256-spin model and so overstates the cost for 40 variables, but it shows the order of magnitude, and Sanders and co-authors’ own abstract puts the general conclusion plainly: heuristics with only a quadratic speedup are unlikely to beat classical algorithms on modest surface-code processors without large improvements in error correction.",
        "The break-even arithmetic in Babbush and co-authors is the square of the quantum step time divided by the classical step time: (17 ms)² ÷ 33 ns ≈ 8,760 seconds, or 2.4 hours, which this page recomputed. Any GAS oracle with many Toffolis per evaluation sits on the slow side of their 17 ms primitive.",
      ],
    },
    {
      heading: "The one hardware run, and a checklist for GAS claims",
      body: [
        "The only hardware run of GAS found for this entry is in Gilliam, Woerner and Gonciulea’s paper. They minimised −2 + x₁ + x₂, whose minimum is −2 at x = (0, 0), on IBM’s ibmq_toronto, a device with Quantum Volume 32, with readout error mitigation. Starting from threshold 0, the first iteration measured the input with value −1 and lowered the threshold to −1; the second amplified the input with value −2, which came out as the most probable result. The authors report that noise produced invalid key-value pairs and that the procedure still found a good pair when noise was not too strong. That shows the circuits can be compiled and run; it does not show any speedup, since four inputs can be checked by hand.",
      ],
      bullets: [
        "Ask what the baseline is. GAS’s guarantee is against brute force or random sampling; a claim of beating an industrial solver needs separate evidence.",
        "Ask whether the count is queries or time. Rotation counts ignore the cost of the evaluation circuit, which for this page’s 6-variable example was 350 CNOTs before any Grover rotation.",
        "Check the stopping rule. A reported success rate means little without K or the rotation budget; on this page’s instance K = 3 ended at the optimum 21 to 29 percent of the time depending on the schedule.",
        "Check the value register. Too few value qubits wrap negative values round to positive ones and hide the optimum.",
        "Check whether results are simulated. The 2023 and 2024 papers cited here report simulations and analytic counts, and the only hardware run found for this entry used two variables.",
        "Look for the resource estimate. Without logical qubits, Toffoli counts and a time per rotation, a speedup claim cannot be compared with the figures of Sanders and co-authors or Babbush and co-authors.",
      ],
    },
  ],
  refs: [
    { title: "Tight bounds on quantum searching (full text)", url: "https://arxiv.org/pdf/quant-ph/9605034", publisher: "M. Boyer, G. Brassard, P. Høyer, A. Tapp, arXiv:quant-ph/9605034 (1996)", note: "Opened 29 December 2026. Checked in the full text the version line (v1, 23 May 1996), the unknown-number-of-solutions algorithm with m = 1 and λ = 6/5, the remark that any λ strictly between 1 and 4/3 would do, the O(√(N/t)) expected time of Theorem 3, and the classical-sampling remark for t > 3N/4." },
    { title: "A quantum algorithm for finding the minimum (full text)", url: "https://arxiv.org/pdf/quant-ph/9607014", publisher: "C. Dürr, P. Høyer, arXiv:quant-ph/9607014 (1996, revised 1999)", note: "Opened 29 December 2026. Checked in the full text the threshold-lowering steps, the use of Boyer and co-authors’ exponential search, the expected bound m₀ = (45/4)√N + (7/10)log₂²N, the time-out 22.5√N + 1.4 log₂²N, and success probability at least 1/2." },
    { title: "Implementing Pure Adaptive Search with Grover’s Quantum Algorithm", url: "https://ideas.repec.org/a/spr/joptap/v116y2003i3d10.1023_a1023061218864.html", publisher: "D. Bulger, W. P. Baritompa, G. R. Wood, Journal of Optimization Theory and Applications 116(3), 517–529 (2003)", note: "Opened 29 December 2026. Bibliographic record page: checked the authors, volume, issue, pages, DOI 10.1023/A:1023061218864, and the abstract’s description of pure adaptive search and of Grover search generating its iterates." },
    { title: "Grover’s quantum algorithm applied to global optimisation (report full text)", url: "https://core.ac.uk/download/35473431.pdf", publisher: "W. P. Baritompa, D. W. Bulger, G. R. Wood, University of Canterbury report UCDMS2004/22; published in SIAM Journal on Optimization 15(4), 1170–1184 (2005)", note: "Opened 29 December 2026. Checked in the report text the GAS framework, the r + 1 cost rule, the 1 + ln N improvements, the corrections to Dürr and Høyer, the 8/7 and 1.34 values of λ, Observation 1 (1.32√(N/t)), Theorem 6.2 and its 2.46 remark, the ignored ceiling on m and the fixed schedule of Section 7; the SIAM journal page gave the volume, issue and pages." },
    { title: "Grover Adaptive Search for Constrained Polynomial Binary Optimization (full text)", url: "https://arxiv.org/pdf/1912.04088", publisher: "A. Gilliam, S. Woerner, C. Gonciulea, arXiv:1912.04088v3; Quantum 5, 428 (2021)", note: "Opened 29 December 2026. Checked in the full text the affiliations, Algorithm 1, Table 1 gate counts, the constraint flags, the 7-qubit portfolio example, the adder comparison (2m qubits, 2m − 1 Toffolis), the ibmq_toronto run with Quantum Volume 32, and the fault-tolerance remark; the Quantum journal page gave the 8 April 2021 date." },
    { title: "Source code for qiskit_optimization.algorithms.grover_optimizer", url: "https://qiskit-community.github.io/qiskit-optimization/_modules/qiskit_optimization/algorithms/grover_optimizer.html", publisher: "Qiskit Optimization documentation (Qiskit community)", note: "Opened 29 December 2026. Checked the constructor (num_value_qubits required, num_iterations = 3), the starting threshold 0, the rotation draw integers(0, m), the update m = ceil(min(8m/7, 2^(n/2))), the 79-rotation budget, and the Z gate on the sign qubit." },
    { title: "Compilation of Fault-Tolerant Quantum Heuristics for Combinatorial Optimization (full text)", url: "https://arxiv.org/pdf/2007.07391", publisher: "Y. R. Sanders, D. W. Berry, P. C. S. Costa, L. W. Tessler, N. Wiebe, C. Gidney, H. Neven, R. Babbush, arXiv:2007.07391; PRX Quantum 1, 020312 (2020)", note: "Opened 29 December 2026. Checked in the full text Table I rows for amplitude amplification and QAOA at N = 256 (steps per day, physical qubits, Toffoli counts), the 10⁻³ error rate and 1 µs cycle, and the conclusion on quadratic speedups; the abstract page gave the DOI." },
    { title: "Focus beyond quadratic speedups for error-corrected quantum advantage (full text)", url: "https://arxiv.org/pdf/2011.04149", publisher: "R. Babbush, J. McClean, M. Newman, C. Gidney, S. Boixo, H. Neven, arXiv:2011.04149; PRX Quantum 2, 010103 (2021)", note: "Opened 29 December 2026. Checked in the full text the 17 ms and 33 ns primitives, the 2.4-hour, 100-day and 280-year rows of Table I for a quadratic speedup, the 170 µs Toffoli at distance about 30, and the conclusion; the abstract page gave the DOI." },
    { title: "Quantum Algorithm for Higher-Order Unconstrained Binary Optimization and MIMO Maximum Likelihood Detection (full text)", url: "https://arxiv.org/pdf/2205.15478", publisher: "M. Norimoto, R. Mori, N. Ishikawa, arXiv:2205.15478; IEEE Transactions on Communications (2023)", note: "Opened 29 December 2026. Checked in the full text the real-valued GAS with one extra classical evaluation per iteration, the 2 × 2 antenna setting, the 16-qubit 16-QAM simulation, the threshold variances 14.30 and 3.76 × 10⁻⁵, and the fault-tolerance assumption." },
    { title: "Accelerating Grover Adaptive Search: Qubit and Gate Count Reduction Strategies with Higher-Order Formulations (full text)", url: "https://arxiv.org/pdf/2308.01572.pdf", publisher: "Y. Sano, K. Mitarai, N. Yamamoto, N. Ishikawa, arXiv:2308.01572; IEEE Transactions on Quantum Engineering (2024)", note: "Opened 29 December 2026. Checked in the full text the affiliations, the TSP variable counts N² and N⌈log₂N⌉ and the log(N!) bound, the use of Gilliam and co-authors’ construction for gate counts, and that results are analytic counts and numerical evaluations, not hardware runs." },
  ],
};
