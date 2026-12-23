import type { DeepProfile } from "../deepTypes";

export const groversAlgorithm: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What Grover’s 1996 paper proved, and what the next three papers added",
      body: [
        "Grover’s arXiv paper (quant-ph/9605043, version 3 dated 20 November 1996) states the problem as a search over N items for the single item S with C(S) = 1, where the condition C can be evaluated in unit time. Its algorithm has three parts: start in the uniform superposition, repeat a phase rotation by π on the states that satisfy C followed by the diffusion transform D, and sample. D is written out as a matrix with D_ij = 2/N for i ≠ j and D_ii = −1 + 2/N, and the paper shows it can be built as W R W, with W the Walsh–Hadamard transform and R a phase rotation of the all-zeros state. Section 4 calls D an “inversion about average”.",
        "What the paper proves is deliberately loose. Its Theorem 3 says that each iteration increases the marked amplitude by more than 1/(2√N) as long as that amplitude is between 0 and 1/√2. Fewer than √(2N) iterations therefore lift the amplitude past 1/√2, and sampling then succeeds with probability at least 1/2. The full text contains no (π/4)√N formula: it says the repetition count is O(√N) and that “the precise number of repetitions is important”, pointing to the Boyer–Brassard–Høyer–Tapp paper for it. For several solutions, Section 8 suggests repeating the search over a range of degeneracies or perturbing the problem to make the solution unique.",
        "The sharp statements came from three companion papers, all opened for this entry. The table lists what each one contributes in the form its authors state it.",
      ],
      table: {
        caption: "The founding results on quantum search, as stated in the papers (arXiv numbers given; all four opened on 23 December 2026)",
        headers: ["Paper", "Posted", "Main statement", "What it settles"],
        rows: [
          ["Grover, quant-ph/9605043", "May 1996", "Success probability at least 1/2 after O(√N) iterations; each iteration adds more than 1/(2√N) to the marked amplitude", "An O(√N) quantum search exists"],
          ["Boyer, Brassard, Høyer, Tapp, quant-ph/9605034", "May 1996", "After j iterations with t solutions the success probability is sin²((2j + 1)θ), sin²θ = t/N; a randomised schedule finds a solution in expected O(√(N/t)) time when t is unknown; any method needs at least ⌊sin(π/8)·√N⌋ queries for one solution", "The exact dynamics, the unknown-t case, a first tight lower bound"],
          ["Bennett, Bernstein, Brassard, Vazirani, quant-ph/9701001", "January 1997", "Relative to a random oracle, NP cannot be solved by a quantum Turing machine in time o(2^(n/2)), with probability 1", "Grover’s scaling cannot be beaten in the black-box model"],
          ["Zalka, quant-ph/9711070", "November 1997 (Phys. Rev. A, 1999)", "Near-certain success needs about (π/4)√N queries; search cannot be parallelised better than by splitting the space", "Optimality including the constant, and the parallel limit"],
        ],
      },
      after: [
        "Read together, the four papers give the standard picture: the rotation by 2θ per iteration, the optimal count π/(4θ) − 1/2 rounded, a matching lower bound, and the √S limit on parallel machines. The rest of this entry uses that picture on a concrete instance.",
      ],
    },
    {
      heading: "A 512-candidate search with five answers, traced amplitude by amplitude",
      body: [
        "The instance is chosen for this page: N = 512 candidates (9 qubits), M = 5 marked, with the marked indices 37, 101, 222, 350 and 499 picked as an illustration. The Learning Centre lesson works N = 4 and N = 8 with one answer, the Qiskit lesson uses 8 and 64, the project lesson uses 16 with two answers, and the dictionary entry uses 32; none uses several answers in a space of this size, where the rotation takes long enough to show its shape clearly.",
        "The starting numbers are sin θ = √(5/512) = 0.09882, θ = 0.09898 rad (5.67 degrees), so each iteration turns the state by 2θ = 11.34 degrees. The quarter turn needs π/(4θ) = 7.93 steps; the rule round(π/(4θ) − 1/2) gives 7. By symmetry every marked amplitude stays equal to every other marked one, and likewise for the 507 unmarked ones, so two numbers describe the state at every step: the marked amplitude sin((2k + 1)θ)/√5 and the unmarked amplitude cos((2k + 1)θ)/√507, which are the Boyer–Brassard–Høyer–Tapp formulas.",
        "The classical column assumes the best classical strategy with the same number of calls: query k distinct candidates without repetition, and if none is marked, output one more unqueried candidate as a guess. Its success probability is 1 − [C(507, k)/C(512, k)]·(1 − 5/(512 − k)).",
      ],
      table: {
        caption: "Grover iterations on N = 512 with M = 5 marked (computed for this page; amplitudes and probabilities from the NumPy listing below, classical column from the formula above)",
        headers: ["Iteration k", "Each marked amplitude", "Each unmarked amplitude", "Quantum success", "Classical, k calls + 1 guess"],
        rows: [
          ["0", "0.04419", "0.04419", "0.98%", "0.98%"],
          ["1", "0.13086", "0.04247", "8.56%", "1.95%"],
          ["2", "0.21241", "0.03908", "22.56%", "2.91%"],
          ["3", "0.28566", "0.03417", "40.80%", "3.86%"],
          ["4", "0.34775", "0.02792", "60.47%", "4.81%"],
          ["5", "0.39627", "0.02059", "78.51%", "5.75%"],
          ["6", "0.42930", "0.01244", "92.15%", "6.68%"],
          ["7 (best)", "0.44556", "0.00382", "99.26%", "7.60%"],
          ["8", "0.44442", "−0.00496", "98.75%", "8.52%"],
          ["9", "0.42591", "−0.01354", "90.70%", "9.43%"],
          ["12", "0.27667", "−0.03489", "38.27%", "12.11%"],
          ["15", "0.03267", "−0.04429", "0.53%", "14.73%"],
          ["16", "−0.05568", "−0.04407", "1.55%", "15.59%"],
        ],
      },
      code: {
        caption: "grover512.py: run on 23 December 2026 with Python 3.13, NumPy 2.5.3. It prints the amplitude columns and the success column of the table above, and a second column with sin²((2k + 1)θ), which agrees to five decimals at every row.",
        lines: [
          "import numpy as np",
          "N, marked = 512, [37, 101, 222, 350, 499]   # 9 qubits, M = 5 (illustration)",
          "psi = np.full(N, 1 / np.sqrt(N))            # after H on all 9 qubits",
          "theta = np.arcsin(np.sqrt(len(marked) / N))",
          "print(f'theta = {theta:.5f} rad, pi/(4 theta) = {np.pi / (4 * theta):.3f}')",
          "print(' k  a_marked  a_other   P(success)  formula')",
          "for k in range(0, 17):",
          "    if k > 0:",
          "        psi[marked] *= -1                   # oracle: phase flip",
          "        psi = 2 * psi.mean() - psi          # diffusion: inversion about the mean",
          "    p = np.sum(psi[marked] ** 2)",
          "    f = np.sin((2 * k + 1) * theta) ** 2",
          "    if k <= 9 or k in (12, 15, 16):",
          "        print(f'{k:2d}  {psi[37]:+.5f}  {psi[0]:+.5f}  {p:.5f}     {f:.5f}')",
        ],
      },
      after: [
        "The script’s first line of output is “theta = 0.09898 rad, pi/(4 theta) = 7.935”. As a second check, the same seven iterations were built with Qiskit 2.6.3’s grover_operator around a diagonal phase oracle on 9 qubits; the statevector gives a marked-outcome probability of 0.992613, equal to sin²(15θ).",
        "Three things stand out in the trace. The gain per iteration is largest in the middle of the run (about 20 percentage points between iterations 3 and 5) and small near the top, as expected for a sine curve. At the best count, 7 oracle calls give 99.26% where the classical strategy with 7 calls gives 7.60%; classically, 307 calls are needed to reach 99%, and the average classical cost to find a marked item is (N + 1)/(M + 1) = 85.5 calls. Finally, the unmarked amplitudes cross zero between iterations 7 and 8: that sign change is the over-rotation made visible.",
      ],
    },
    {
      heading: "Overshooting and a misjudged count on the same instance",
      body: [
        "Because the state keeps rotating, the success probability is periodic in the iteration count with period π/θ = 31.74 iterations. On this instance it falls to 0.53% at iteration 15, below the 0.98% of a single random guess, and climbs back to 99.64% at iteration 23. Grover’s method has no built-in stopping signal; the count has to be fixed before the run.",
        "The count depends on M, and M is often what you do not know. The table shows what happens if you plan for the wrong M and then run on the real instance with 5 answers. Each planned count is round(π/(4θ′) − 1/2) with sin θ′ = √(M′/512).",
      ],
      table: {
        caption: "Planned for M′ answers, run on N = 512 with the true M = 5 (computed for this page)",
        headers: ["Assumed M′", "Iterations run", "Actual success probability"],
        rows: [
          ["1", "17", "10.06%"],
          ["2", "12", "38.27%"],
          ["3", "10", "76.35%"],
          ["4", "8", "98.75%"],
          ["5 (true)", "7", "99.26%"],
          ["6", "7", "99.26%"],
          ["8", "6", "92.15%"],
          ["10", "5", "78.51%"],
        ],
      },
      after: [
        "The asymmetry matters in practice. Overestimating M stops the rotation early and costs a modest amount of success probability, while underestimating it by a factor of five pushes the run past the answer and leaves a 10% chance. The two standard remedies are the randomised schedule in the next section and quantum counting, which estimates M by phase estimation on the Grover operator; the Quantum Counting lesson works through the second.",
      ],
    },
    {
      heading: "The randomised schedule for an unknown number of answers",
      body: [
        "Boyer, Brassard, Høyer and Tapp’s Theorem 3 removes the need to know M. Start with m = 1 and λ = 6/5. In each round, pick j uniformly from the integers 0, 1, …, below m, run j Grover iterations from scratch, measure, and test the outcome classically. On failure set m to min(λm, √N) and repeat. The paper notes that any λ strictly between 1 and 4/3 works, and it treats the case of more than 3N/4 solutions separately by plain classical sampling.",
        "The proof rests on Lemma 2: if j is uniform on 0 to m − 1, the average success probability is P_m = 1/2 − sin(4mθ)/(4m sin 2θ), which is at least 1/4 once m ≥ 1/sin(2θ). The paper bounds the expected number of iterations by (9/2)·m₀ with m₀ = 1/sin(2θ). On the 512-item instance m₀ = 5.08 and the bound is 22.9 iterations. Lemma 2 gives P_1 = 0.98%, P_3 = 10.70%, P_5 = 26.67%, P_8 = 50.41% and P_10 = 59.27%, which this page checked against a direct average of sin²((2j + 1)θ).",
        "The bound is loose on this instance. An exact calculation for this page, following the schedule round by round with the survival probability carried forward, gives an expected 8.28 Grover iterations spread over 8.09 rounds. Counting one classical check per round, the total is 16.37 oracle evaluations on average. A Monte Carlo run of 200,000 trials agreed (mean 8.26 iterations, median 7, 95th percentile 19).",
      ],
      table: {
        caption: "Cost of finding one of 5 marked items among 512 (computed for this page; oracle evaluations count both quantum calls and classical checks)",
        headers: ["Method", "Knows M?", "Expected oracle evaluations", "Success"],
        rows: [
          ["Grover, 7 iterations, then one check", "Yes", "8", "99.26% per run"],
          ["Boyer–Brassard–Høyer–Tapp schedule, λ = 6/5", "No", "16.4 (8.3 iterations + 8.1 checks)", "Runs until found"],
          ["Paper’s upper bound for that schedule", "No", "22.9 iterations", "Runs until found"],
          ["Classical sampling without repetition", "No", "85.5", "Runs until found"],
        ],
      },
      after: [
        "The price of not knowing M is about a factor of two here, which is typical of such schedules: the constant grows, the √(N/M) scaling stays.",
      ],
    },
    {
      heading: "Why no quantum method beats √N on a black box",
      body: [
        "Grover’s own paper cites the lower bound of Bennett, Bernstein, Brassard and Vazirani and summarises its mechanism: a quantum algorithm that runs for T steps is sensitive to only O(T²) queries. The standard way to see this is a hybrid argument. Run the algorithm with an oracle that marks nothing, and add up over the T steps how much amplitude it places on each input when it queries. The total over all N inputs is at most T, so some input receives only about T/N of it. Marking that input instead changes the final state by an amount of order T/√N, and for the algorithm to tell the two oracles apart reliably that change must be of order 1, which forces T of order √N.",
        "The constants came later. Boyer, Brassard, Høyer and Tapp proved, as their Theorem 7, that finding a unique solution with probability at least 1/2 needs at least ⌊sin(π/8)·√N⌋ queries. For N = 512 that is ⌊0.3827 × 22.63⌋ = 8 queries, against the 17 iterations, ⌊(π/4)√512⌋, that Grover’s schedule uses for one answer. Zalka then showed that about (π/4)√N queries are required for near-certain success, so Grover’s schedule is optimal including its constant, and that S parallel machines cannot do better than splitting the space S ways, which gives time (π/4)√(N/S) on each.",
        "These bounds hold in the query model, where the oracle is a black box. They do not say that every search problem met in practice is that hard: a problem with structure, such as factoring, can be solved faster by an algorithm that uses the structure. What they do rule out is a generic quantum method that beats √N on every problem, so any claim of a faster general search should be read as either using structure or being wrong.",
      ],
    },
    {
      heading: "What an oracle call costs inside an error-corrected machine",
      body: [
        "Query counts hide the price of each query. Babbush, McClean, Newman, Gidney, Boixo and Neven, in “Focus beyond quadratic speedups for error-corrected quantum advantage” (PRX Quantum 2, 010103, 2021; full text opened), compare a quantum computer and a classical one running the same number M of oracle calls. If a quantum call takes t_Q and a classical call t_C, a quadratic speedup breaks even when M·t_Q equals M²·t_C, so at M = t_Q/t_C calls and a runtime of T* = t_Q²/t_C.",
        "Their surface-code assumptions are stated explicitly: physical gate error about 10⁻³, a surface-code cycle of about 1 microsecond including decoding, code distance about 30, and a Toffoli gate (made by magic-state distillation) taking about 170 microseconds, roughly 30 × 5.5 cycles. Their most favourable primitive is an oracle of only 100 Toffolis, giving t_Q of at least 17 milliseconds against a classical t_C of at most 33 nanoseconds on a 3 GHz processor. A more realistic one is a simulated-annealing step on a 512-spin Sherrington–Kirkpatrick model, with t_Q = 440 milliseconds and t_C = 7 nanoseconds.",
      ],
      table: {
        caption: "Break-even points reported by Babbush et al. (2021), Table I, where S is the classical side’s speedup from parallel processing (S ≈ the number of cores for an embarrassingly parallel task); the 2.4-hour and 320-day entries were re-derived here from T* = t_Q²/t_C",
        headers: ["Speedup and parallelism", "100-Toffoli oracle: calls / time", "Annealing step: calls / time"],
        rows: [
          ["Quadratic, S = 1", "5.2×10⁵ / 2.4 hours", "6.3×10⁷ / 320 days"],
          ["Quadratic, S = 10³", "5.2×10⁸ / 100 days", "6.3×10¹⁰ / 880 years"],
          ["Quadratic, S = 10⁶", "5.2×10¹¹ / 280 years", "6.3×10¹³ / 880 millennia"],
          ["Cubic, S = 1", "7.2×10² / 12 s", "7.9×10³ / 58 min"],
          ["Quartic, S = 1", "8.0×10¹ / 1.4 s", "4.0×10² / 2.9 min"],
        ],
      },
      after: [
        "The authors’ conclusion, from their abstract, is that quadratic speedups will not enable quantum advantage on early generations of fault-tolerant devices unless error correction becomes far more efficient, and that this holds even if the logical gate rate improves by more than an order of magnitude; quartic speedups look much more practical. For Grover search the message is concrete: the best-case quantum machine in their model needs about 2.4 hours of continuous search before it merely ties one classical core, and the paper notes that giving the classical side 3,000 CPUs pushes that to about one year.",
      ],
    },
    {
      heading: "AES key search: the published circuit estimates and NIST’s reading",
      body: [
        "Key search is the standard cryptographic use. The oracle takes a candidate key, encrypts a few known plaintexts with AES inside a reversible circuit, compares the results with the known ciphertexts, flips the phase on a match and uncomputes. Grassl, Langenberg, Roetteler and Steinwandt (arXiv:1512.04965, 2015; full text opened) built such circuits in the Clifford+T gate set and reported the totals in their Table 5. They use r = 3, 4 and 5 plaintext–ciphertext pairs for the three key sizes so that the right key is very likely the only one that matches, and they note that their Clifford counts leave out some gates used during the rounds.",
      ],
      table: {
        caption: "Grover key search on AES as reported by Grassl et al. (2015), Table 5 (authors’ estimates; the last column is computed here as total T-depth divided by iterations)",
        headers: ["Cipher", "Grover iterations", "Logical qubits", "T gates", "T-depth", "T-depth per iteration"],
        rows: [
          ["AES-128", "(π/4)·2^64 ≈ 2^63.7", "2,953", "1.19·2^86", "1.06·2^80", "about 88,000"],
          ["AES-192", "(π/4)·2^96 ≈ 2^95.7", "4,449", "1.81·2^118", "1.21·2^112", "about 101,000"],
          ["AES-256", "(π/4)·2^128 ≈ 2^127.7", "6,681", "1.41·2^151", "1.44·2^144", "about 120,000"],
        ],
      },
      after: [
        "To give the AES-128 numbers a scale, suppose as an illustration that every layer of T-depth took 1 microsecond, far faster than the 170-microsecond Toffoli assumed by Babbush and co-authors. The 1.06·2^80 layers would still take about 4×10¹⁰ years in a single sequential run. Splitting the key space over S machines, the only parallel option Zalka allows, cuts the time by √S but raises the total work by √S: with 2^20 machines, each still needs 2^53.7 iterations and the total rises to 2^73.7.",
        "NIST’s post-quantum cryptography FAQ draws the policy conclusion. It notes Zalka’s result that the full quadratic speedup requires all Grover steps to run in series, says that in real attacks, which use massive parallelism, the advantage will be smaller, and concludes that AES-128 will remain secure for decades and that current applications can continue to use AES with 128, 192 or 256-bit keys. The same FAQ says its security categories 1, 3 and 5 are likely to be met by any scheme with 128, 192 or 256 bits of classical security that faces no quantum attack beyond generic speedups such as Grover’s. These are NIST’s published assessments, not a measured result.",
      ],
    },
    {
      heading: "Hardware runs and what their success rates mean",
      body: [
        "Every Grover run reviewed here searches 4 or 8 items. At that size the ideal success probabilities are known in closed form, so the experiments measure how close real gates come to the ideal, not whether search is faster. The table collects the reported numbers; the ideal column was recomputed for this page from sin²((2k + 1)θ).",
      ],
      table: {
        caption: "Published Grover search runs reviewed for this entry (authors’ reported values; ideal values computed here)",
        headers: ["Year, group", "Platform", "Search", "Ideal success", "Reported result"],
        rows: [
          ["1998, Chuang, Gershenfeld, Kubinec", "NMR, ¹H and ¹³C spins of chloroform (2 qubits)", "N = 4, one marked, 1 to 7 iterations", "100% at k = 1, 4, 7; 25% otherwise", "Density matrices tracked the 3-iteration period; relative errors 7% to 44%"],
          ["2017, Figgatt et al.", "Five ¹⁷¹Yb⁺ trapped ions, 3 search qubits", "N = 8, one marked, 1 iteration, all 8 oracles", "78.1%", "38.9% (Boolean oracle), 43.7% (phase oracle); classical 25%"],
          ["2017, Figgatt et al.", "Same", "N = 8, two marked, 1 iteration, all 28 oracles", "100%", "67.9% (Boolean), 75.3% (phase); classical 46.4%"],
          ["2024, Thorvaldson et al.", "Three ³¹P nuclear spins and one electron in ²⁸Si", "N = 8, one marked, 2 iterations", "94.53%", "93.46% for one marked state; 89.40 ± 2.49% averaged over all 8"],
          ["2024, Thorvaldson et al.", "Same", "N = 8, two marked, 1 iteration", "100%", "96.36%"],
        ],
      },
      after: [
        "The classical benchmarks in the Figgatt paper are the best one-query strategies: query one item and guess another, which gives 1/8 + (7/8)(1/7) = 25% for one answer and 2/8 + (6/8)(2/7) = 13/28 = 46.4% for two, both checked here. Their trapped-ion runs beat those benchmarks, which is what the paper claims, but reached about half to three quarters of the ideal values. The same paper reports process fidelities of 89.6% for a three-qubit Toffoli and 70.5% for a four-qubit Toffoli, which explains much of the gap.",
        "The 2024 silicon run is closer to ideal, with single-qubit gate fidelities above 99.9% and controlled-Z fidelities between 99.32% and 99.65% reported by the authors. Its headline figure needs care. The abstract says the marked state was found with about 95% probability; in the results section, 93.46% is the raw probability for one chosen marked state, 89.40% is the raw average over all eight, and 94.57% is that average divided by the ideal 94.53%. Quoting the ratio as a success rate would overstate the raw result by about five points.",
      ],
    },
    {
      heading: "Checklist for reading news about quantum search",
      body: [
        "Most confusion about Grover’s algorithm comes from mixing up queries, gates and wall-clock time, or from comparing against the wrong classical method. These questions sort out most claims.",
      ],
      bullets: [
        "How many items were searched? Runs on 8 items say nothing about speed, since the classical cost is at most 8 checks.",
        "Is the reported number a raw success probability or a ratio to the ideal? The 2024 silicon paper uses both.",
        "Was the iteration count chosen with knowledge of M? A known-M run uses a count that a real search would have to estimate.",
        "What is the oracle? A single multi-controlled phase gate is a stand-in; a real oracle, such as an AES circuit, costs tens of thousands of T-layers per call in published estimates.",
        "Is the classical baseline brute force or the best known classical algorithm for that problem?",
        "Does the claim survive the error-correction arithmetic? A quadratic gain must first overcome a per-call slowdown of about 5×10⁵ to 6×10⁷ (17 ms or 440 ms per quantum call against 33 ns or 7 ns per classical call in Babbush et al.).",
        "Does it claim better than √N on an unstructured problem? That would contradict the Bennett–Bernstein–Brassard–Vazirani and Zalka bounds.",
      ],
    },
  ],
  refs: [
    { title: "A fast quantum mechanical algorithm for database search (full text)", url: "https://arxiv.org/pdf/quant-ph/9605043", publisher: "arXiv quant-ph/9605043, L. K. Grover (Bell Labs), 1996", note: "Opened 23 December 2026. Read the full text and the abstract page: Bell Labs affiliation, the note that it updates the STOC 1996 paper (pages 212 to 219), the diffusion matrix entries 2/N and −1 + 2/N, Theorem 3 (amplitude gain above 1/(2√N)), success at least 1/2 after O(√N) steps, and that no (π/4)√N formula appears." },
    { title: "Tight bounds on quantum searching (full text)", url: "https://arxiv.org/pdf/quant-ph/9605034", publisher: "arXiv quant-ph/9605034, M. Boyer, G. Brassard, P. Høyer, A. Tapp, 1996", note: "Opened 23 December 2026. Checked in the full text the amplitude formulas k_j and l_j, Lemma 2 (average success 1/2 − sin(4mθ)/(4m sin 2θ)), Theorem 3 (schedule with λ = 6/5 and the (9/2)m₀ bound), the t > 3N/4 case, and Theorem 7 (⌊sin(π/8)√N⌋ lower bound)." },
    { title: "Strengths and Weaknesses of Quantum Computing", url: "https://arxiv.org/abs/quant-ph/9701001", publisher: "arXiv quant-ph/9701001, C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, 1997 (SIAM J. Comput.)", note: "Opened 23 December 2026. Abstract page only: the random-oracle result that NP is not solvable in quantum time o(2^(n/2)), the statement that this bound is tight because of Grover’s algorithm, and the DOI." },
    { title: "Grover’s quantum searching algorithm is optimal", url: "https://arxiv.org/abs/quant-ph/9711070", publisher: "arXiv quant-ph/9711070, C. Zalka, 1997 (Phys. Rev. A 60, 2746, 1999)", note: "Opened 23 December 2026. Abstract page only: optimality for any success probability, (π/4)√N queries for near-certain success, the parallelisation result, submission date and DOI." },
    { title: "Focus beyond quadratic speedups for error-corrected quantum advantage (full text)", url: "https://arxiv.org/pdf/2011.04149", publisher: "arXiv:2011.04149, R. Babbush, J. McClean, M. Newman, C. Gidney, S. Boixo, H. Neven, PRX Quantum 2, 010103 (2021)", note: "Opened 23 December 2026. Checked the abstract and the full text: surface-code assumptions (10⁻³ error, 1 µs cycle, d ≈ 30, about 170 µs per Toffoli), the 17 ms / 33 ns and 440 ms / 7 ns primitives, and the break-even rows of Table I used in the table above." },
    { title: "Applying Grover’s algorithm to AES: quantum resource estimates (full text)", url: "https://arxiv.org/pdf/1512.04965", publisher: "arXiv:1512.04965, M. Grassl, B. Langenberg, M. Roetteler, R. Steinwandt, 2015", note: "Opened 23 December 2026. Checked Table 5 (iterations, T gates, T-depth, logical qubits 2,953 / 4,449 / 6,681), the r = 3, 4, 5 plaintext pairs, and the remark that Clifford counts omit some gates." },
    { title: "Post-Quantum Cryptography: Frequently Asked Questions", url: "https://csrc.nist.gov/projects/post-quantum-cryptography/faqs", publisher: "NIST Computer Security Resource Center", note: "Opened 23 December 2026. Checked the answer on doubling AES key length (Zalka’s serial-steps point, smaller advantage under parallel attack, AES-128 secure for decades, 128/192/256-bit keys usable) and the answer on how categories 1, 3 and 5 relate to 128, 192 and 256-bit classical security." },
    { title: "Experimental Implementation of Fast Quantum Searching", url: "https://fab.cba.mit.edu/classes/862.16/notes/computation/Gershenfeld-1998.pdf", publisher: "I. L. Chuang, N. Gershenfeld, M. Kubinec, Physical Review Letters 80, 3408 (1998); copy hosted on an MIT course page", note: "Opened 23 December 2026. Checked the sample (carbon-13 labelled chloroform, proton and carbon spins as qubits), the N = 4 search run for 1 to 7 iterations with period 3, and the reported 7% to 44% relative errors." },
    { title: "Complete 3-Qubit Grover Search on a Programmable Quantum Computer (full text)", url: "https://arxiv.org/pdf/1703.10535", publisher: "arXiv:1703.10535, C. Figgatt, D. Maslov, K. A. Landsman, N. M. Linke, S. Debnath, C. Monroe (Nature Communications, 2017)", note: "Opened 23 December 2026. Checked the five-ion ¹⁷¹Yb⁺ setup, single-iteration searches over all 8 and 28 oracles, success rates 38.9%, 43.7%, 67.9% and 75.3%, the 25% and 46.4% classical benchmarks, and the Toffoli fidelities 89.6% and 70.5%." },
    { title: "Grover’s algorithm in a four-qubit silicon processor above the fault-tolerant threshold (full text)", url: "https://arxiv.org/pdf/2404.08741", publisher: "arXiv:2404.08741, I. Thorvaldson et al. (Silicon Quantum Computing and UNSW Sydney), 2024", note: "Opened 23 December 2026. Checked the abstract page and the full text: three ³¹P nuclear spins plus one electron, r = 2 iterations, 93.46% against an ideal 94.53%, the 89.40 ± 2.49% average and 94.57% ratio, 96.36% with two marked states, and the reported gate fidelities." },
  ],
};
