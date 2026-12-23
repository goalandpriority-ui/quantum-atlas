import type { DeepProfile } from "../deepTypes";

export const simonsAlgorithm: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What Simon’s SIAM paper defines and what its three theorems prove",
      body: [
        "The journal version of Simon’s paper (SIAM Journal on Computing 26(5), 1997, received February 1996) states the problem as Definition 3.1. The input is a function f from n-bit strings to m-bit strings with m ≥ n. The promise is that f is either one-to-one, or there is a non-trivial n-bit string s such that for any two distinct inputs, f(x) = f(x′) exactly when x′ = x ⊕ s. The required output, written XMI(f), is s in the second case and 0ⁿ in the first. So the problem is really two tasks in one: decide whether a mask exists, and if it does, name it. Many textbook versions merge the two by letting s = 0ⁿ stand for the one-to-one case; IBM Quantum Learning’s course, for example, states the promise for any s and treats 0ⁿ as the one-to-one case.",
        "Simon’s abstract frames the result as distinguishing two natural classes of functions, given an oracle drawn equiprobably from one of them, and calls the outcome evidence that the quantum model may have significantly more complexity-theoretic power than a classical probabilistic Turing machine. The paper does not claim that this power is useful in practice, and it is careful to state everything relative to an oracle.",
        "The three results, in the paper’s own numbering, are listed below. The lower bound is deliberately weak in its constants: it needs only to show that no polynomial number of classical queries suffices. Sharper classical bounds came later and are quoted in the classical section of this page.",
      ],
      bullets: [
        "Theorem 3.2 (quantum upper bound): a quantum Turing machine computes XMI(f) with zero error in expected time O(n·T_f(n) + G(n)), where T_f(n) is the time to evaluate f and G(n) is the time to solve an n × n linear system over Z₂. The quantum routine is repeated an expected O(n) times.",
        "Theorem 3.3 (classical lower bound): for an oracle that is a random permutation or a random two-to-one function with a random mask, each with probability 1/2, a probabilistic machine making no more than 2^(n/4) queries cannot guess which case holds with probability above 1/2 + 2^(−n/2).",
        "Theorem 3.4 (relativised separation): there are an oracle and a constant ε relative to which BQP is not contained in a classical probabilistic time class with an exponential-type bound depending on ε (two-sided error), and so in particular not in BPP.",
        "Bounded-error relaxation: the paper notes that if a bounded error is allowed, essentially the same algorithm solves slightly less constrained promise problems, the idea that cryptanalysts later made precise.",
      ],
      after: [
        "The paper’s introduction and conclusion both point to Shor, who had by then constructed polynomial-time quantum algorithms for discrete logarithms and factoring. Shor’s own arXiv paper returns the credit: it says Simon gave “a much simpler construction of an oracle problem” than Bernstein and Vazirani, and that “Simon’s algorithm inspired the work presented in this paper.”",
      ],
    },
    {
      heading: "Why every reading is orthogonal to the secret: the amplitude calculation",
      body: [
        "Write H for the Hadamard gate and x·y for the parity of the bitwise AND of x and y. After the first Hadamard layer and one oracle call, the two registers hold the sum over all x of |x⟩|f(x)⟩, divided by √(2ⁿ). Group the terms by output value. Each value c = f(x) is shared by exactly two inputs, x and x ⊕ s, so the state is a sum over the 2ⁿ⁻¹ values c of (|x_c⟩ + |x_c ⊕ s⟩)|c⟩, divided by √(2ⁿ).",
        "The second Hadamard layer sends |x⟩ to the sum over y of (−1)^(x·y)|y⟩ divided by √(2ⁿ). Because (x ⊕ s)·y = x·y ⊕ s·y, the pair becomes the sum over y of (−1)^(x_c·y)(1 + (−1)^(s·y))|y⟩, divided by √(2ⁿ). The bracket is 2 when s·y = 0 and 0 when s·y = 1. Collecting the normalisations, each surviving y carries amplitude ±1/√(2ⁿ⁻¹) inside its branch, and summing the squared amplitudes over the 2ⁿ⁻¹ branches c, which are orthogonal because the output register differs, gives probability 2ⁿ⁻¹ × 2²/(2ⁿ · 2ⁿ) = 1/2ⁿ⁻¹ for each y with y·s = 0.",
        "For the seven-bit example on this page that is 1/64 for each of the 64 strings with an even overlap with 1100101, and zero for the other 64. If instead f is one-to-one, there is no cancellation and every one of the 128 strings appears with probability 1/128. The output register never needs to be measured: the branches are already distinguishable by it, so measuring or not measuring it cannot change the first register’s statistics. The circuit used for the worked example leaves it unmeasured.",
        "Two features make the samples easy to use. The unknown x_c appears only in a sign, so it does not bias which y appears. And the samples are independent and uniform over the subspace of strings orthogonal to s, which is exactly the setting of the spanning calculation further down this page.",
      ],
    },
    {
      heading: "The seven-bit run, reading by reading",
      body: [
        "The illustrative instance uses n = 7 and s = 1100101, with bits numbered 6 down to 0 from left to right. The Simon lesson works s = 110 and s = 1011 by hand, and the oracle lab guides and hidden subgroup pages use s = 101; a seven-bit secret is large enough that dependent readings show up naturally and small enough to check by eye.",
        "The oracle is one standard way to build a valid f. Seven CNOTs copy x into the output register. Then four CNOTs, all controlled on input bit 6 (the highest bit where s is 1), flip the output bits where s has a 1. If bit 6 of x is 0 the output is x; if it is 1 the output is x ⊕ s. Since x and x ⊕ s always differ in bit 6, exactly one member of each pair is left unchanged and both map to the same value. A brute-force check over all 128 inputs confirms 64 output values, each hit by two inputs that differ by 1100101.",
        "The table lists the twelve readings from one simulation, in the order they came out, with the overlap count (the number of positions where both y and s are 1, which must be even), the remainder after XOR-reducing against the rows already kept, and the rank so far.",
      ],
      table: {
        caption: "Twelve readings from the n = 7, s = 1100101 circuit (Qiskit Aer, seed 7, run 23 December 2026), reduced online with the leftmost 1 as pivot",
        headers: ["Run", "Reading y", "Overlap with s", "Remainder after reduction", "Rank"],
        rows: [
          ["1", "1101000", "2", "1101000 (new pivot, bit 6)", "1"],
          ["2", "0001111", "2", "0001111 (new pivot, bit 3)", "2"],
          ["3", "1101000", "2", "0000000 (repeat of run 1)", "2"],
          ["4", "0100001", "2", "0100001 (new pivot, bit 5)", "3"],
          ["5", "0011101", "2", "0010010 (new pivot, bit 4)", "4"],
          ["6", "1001001", "2", "0000000 (runs 1 ⊕ 4)", "4"],
          ["7", "1010011", "2", "0000111 (new pivot, bit 2)", "5"],
          ["8", "1100111", "4", "0000000 (dependent)", "5"],
          ["9", "0000000", "0", "0000000 (zero string)", "5"],
          ["10", "0011101", "2", "0000000 (repeat of run 5)", "5"],
          ["11", "0011101", "2", "0000000 (repeat of run 5)", "5"],
          ["12", "1001011", "2", "0000010 (new pivot, bit 1)", "6"],
        ],
      },
      code: {
        caption: "The circuit behind the table. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4; the last three lines are its output.",
        lines: [
          "from qiskit import QuantumCircuit, transpile",
          "from qiskit_aer import AerSimulator",
          "n, s = 7, \"1100101\"                      # bit 6 on the left",
          "sb = [int(c) for c in reversed(s)]        # sb[i] = bit i of s",
          "qc = QuantumCircuit(2 * n, n)",
          "qc.h(range(n))",
          "for i in range(n): qc.cx(i, n + i)        # copy x to output",
          "j = max(i for i in range(n) if sb[i])     # highest set bit of s",
          "for i in range(n):",
          "    if sb[i]: qc.cx(j, n + i)             # if x_j = 1, XOR in s",
          "qc.h(range(n))",
          "qc.measure(range(n), range(n))",
          "sim = AerSimulator(seed_simulator=7)",
          "mem = sim.run(transpile(qc, sim), shots=12, memory=True).result().get_memory()",
          "print(\"gates:\", dict(qc.count_ops()))",
          "print(\"first 12 readings y:\", \" \".join(mem))",
          "print(\"all satisfy y.s = 0:\", all(sum(int(a) * int(b) for a, b in zip(y, s)) % 2 == 0 for y in mem))",
          "# gates: {'h': 14, 'cx': 11, 'measure': 7}",
          "# first 12 readings y: 1101000 0001111 1101000 0100001 0011101 1001001 1010011 1100111 0000000 0011101 0011101 1001011",
          "# all satisfy y.s = 0: True",
        ],
      },
      after: [
        "Half of the twelve runs added nothing. That is not a fault of the circuit: once the kept rows span a subspace of 2ʳ strings, a fresh uniform reading falls inside it with probability 2ʳ/64, which is already 1/2 when the rank is 5. The stall from run 8 to run 11 is the algorithm waiting, with one chance in two per run, for the last missing direction.",
      ],
    },
    {
      heading: "Back substitution and the final check",
      body: [
        "With six independent rows the system y·s = 0 has a one-dimensional solution space, so exactly one non-zero s fits. Reducing the six kept rows to reduced row echelon form, so that each pivot column has a single 1, gives the rows below. Bit 0 is the only column without a pivot, so it is the free variable.",
      ],
      bullets: [
        "Pivot bit 6: row 1000001, so s₆ ⊕ s₀ = 0, that is s₆ = s₀.",
        "Pivot bit 5: row 0100001, so s₅ = s₀.",
        "Pivot bit 4: row 0010000, so s₄ = 0.",
        "Pivot bit 3: row 0001000, so s₃ = 0.",
        "Pivot bit 2: row 0000101, so s₂ = s₀.",
        "Pivot bit 1: row 0000010, so s₁ = 0.",
        "Free bit s₀ = 1 (the choice s₀ = 0 gives 0000000): s = 1 1 0 0 1 0 1, that is 1100101.",
      ],
      after: [
        "The last step is a classical comparison of f(0000000) and f(1100101). Both equal 0000000 for this oracle, which confirms that a mask exists and that it is the planted one. Had f been one-to-one, the two values would differ, and the answer under Simon’s definition would be 0ⁿ. In a budgeted run that stops before reaching rank n − 1, the same check rejects a wrong guess, so the procedure never outputs an incorrect mask; it can only run out of time.",
        "The cost of this step is small. Each new reading is reduced against at most n − 1 rows, each reduction an XOR of n-bit strings, so the whole elimination is of order n³ bit operations, and for n up to 64 every row fits in one machine word. Simon’s Theorem 3.2 charges it as the term G(n).",
      ],
    },
    {
      heading: "How many runs to expect for n = 7",
      body: [
        "Each reading is uniform over a 6-dimensional space over GF(2) (the 64 strings orthogonal to s). The chance that k independent uniform readings span all of it is the product over i = 0 to 5 of (1 − 2^(i − k)), which is zero for k < 6. The expected number of runs to reach rank 6 is the sum over i = 0 to 5 of 64/(64 − 2ⁱ), which is exactly 74,126/9,765 ≈ 7.591. A Monte Carlo check with 100,000 simulated runs of the reduction gave a mean of 7.591 and the cumulative fractions in the third column.",
        "The table also shows the general bound quoted by IBM Quantum Learning, that n + r runs succeed with probability at least 1 − 2⁻ʳ. For n = 7 the bound is loose by a factor of about two in the failure probability at every row, because it is written for the worst case over n.",
      ],
      table: {
        caption: "Probability of having six independent equations after k runs, n = 7 (exact values and a 100,000-trial simulation computed for this page with NumPy, 23 December 2026)",
        headers: ["Runs k", "Exact probability", "Simulated fraction", "Bound 1 − 2^−(k−7)"],
        rows: [
          ["6", "0.2933", "0.2924", "no bound (k < n)"],
          ["7", "0.5821", "0.5825", "0"],
          ["8", "0.7731", "0.7738", "0.5000"],
          ["9", "0.8818", "0.8811", "0.7500"],
          ["10", "0.9397", "0.9400", "0.8750"],
          ["11", "0.9695", "0.9696", "0.9375"],
          ["12", "0.9847", "0.9848", "0.9688"],
          ["13", "0.9923", "0.9921", "0.9844"],
          ["14", "0.9962", "0.9962", "0.9922"],
          ["15", "0.9981", "0.9982", "0.9961"],
          ["16", "0.9990", "0.9992", "0.9980"],
        ],
      },
      after: [
        "Read against the worked example: the run above finished at k = 12, an event of probability 0.9847 − 0.9695 = 0.0152, and needing 12 or more runs has probability 1 − 0.9695 = 0.0305. The median is 7 runs. With k = n + 10 = 17 the exact success probability is 0.99952, against the bound’s 0.99902.",
      ],
    },
    {
      heading: "The classical side: collision search and the proven lower bounds",
      body: [
        "A classical algorithm with no structure to exploit can only query inputs and wait for two of them to give the same output; the XOR of the pair is then s. Querying distinct inputs at random, the chance that the q-th query has no partner among the earlier ones is (2ⁿ − 2(q − 1))/(2ⁿ − (q − 1)). Multiplying these gives the chance of no collision so far, and summing those survival probabilities gives the expected number of queries to the first collision.",
        "For n = 7 that expectation is 14.21 queries, against about 7.59 quantum runs: a modest factor at this size. The ratio grows because the classical figure tracks √(π·2ⁿ/2) while the quantum figure tracks n + 0.61. The table runs the same two formulas up the sizes; for n above 16 the classical column uses the square-root approximation, which already agrees with the exact sum to four significant figures at n = 16.",
      ],
      table: {
        caption: "Expected quantum runs against expected classical queries to the first collision (random distinct queries), computed for this page, 23 December 2026",
        headers: ["n", "Qubits (2n)", "Expected quantum runs", "Expected classical queries", "How the classical figure was computed"],
        rows: [
          ["7", "14", "7.591", "14.21", "exact sum"],
          ["16", "32", "16.607", "320.8", "exact sum"],
          ["32", "64", "32.607", "8.214 × 10⁴", "√(π·2ⁿ/2)"],
          ["64", "128", "64.607", "5.383 × 10⁹", "√(π·2ⁿ/2)"],
          ["128", "256", "128.607", "2.312 × 10¹⁹", "√(π·2ⁿ/2)"],
          ["256", "512", "256.607", "4.265 × 10³⁸", "√(π·2ⁿ/2)"],
        ],
      },
      bullets: [
        "For n = 7 the classical collision search succeeds within 4 queries with probability 0.047, within 10 with 0.316, within 14 with 0.549 (the median is 14), within 20 with 0.828 and within 30 with 0.989. A deterministic search is sure to find a collision by query 2ⁿ⁻¹ + 1 = 65.",
        "IBM Quantum Learning’s course states the lower bound that any probabilistic classical algorithm making fewer than 2^(n/2 − 1) − 1 queries fails with probability at least 1/2. At n = 7 that threshold is 4.66, and the exact random search above indeed succeeds within 4 queries only 4.7 percent of the time.",
        "Simon’s own Theorem 3.3 is weaker in constants (2^(n/4) queries) but stronger in kind: it bounds the advantage for the decision version, telling a random permutation from a random two-to-one function.",
        "The same survival formula reproduces a number from the 2014 photonic experiment. For n = 2, with four inputs in two pairs, the expected classical query count is 1 + 1 + 2/3 = 8/3, the figure Tame and colleagues quote, against an expected 2 quantum runs to see a non-zero reading.",
      ],
    },
    {
      heading: "Exact, bounded-error and noisy-promise versions",
      body: [
        "Simon’s algorithm has zero error but a random running time. Brassard and Høyer’s 1997 paper (arXiv quant-ph/9704027) asks for more: an algorithm that is always correct and stops within a worst-case polynomial time. Its abstract states that a natural generalisation of Simon’s problem can be solved this way, by generalising Simon’s and Grover’s algorithms and combining them, and draws the consequence that some decision problem is solvable in exact quantum polynomial time while any bounded-error classical algorithm needs expected exponential time in the black-box setting.",
        "In the other direction, real functions are rarely perfect Simon functions. Kaplan, Leurent, Leverrier and Naya-Plasencia needed the algorithm for functions built from block ciphers, which have the wanted collisions f(x) = f(x ⊕ s) plus accidental ones. Their Theorem 1 measures the accidents by ε(f, s), the largest probability over random x that f(x) = f(x ⊕ t) for some t other than 0 and s. If ε(f, s) ≤ p₀ < 1, then c·n queries return s with probability at least 1 − (2((1 + p₀)/2)^c)ⁿ, and they recommend c ≥ 3/(1 − p₀) so that the failure probability falls exponentially in n.",
        "Plugging in numbers shows how forgiving this is. With p₀ = 1/2 the recommended c is 6; for a 128-bit block that means 768 queries and a failure bound below 4 × 10⁻⁵⁸, and for a 64-bit block 384 queries and a bound of about 2 × 10⁻²⁹. With p₀ = 1/4, c = 4 and 512 queries give about 10⁻⁶⁶ at n = 128. All three values were computed for this page from the theorem’s formula. The robustness result is what turns Simon’s algorithm from a promise-problem curiosity into a usable cryptanalytic subroutine.",
      ],
    },
    {
      heading: "Simon’s algorithm against block-cipher constructions, and the query model behind it",
      body: [
        "The recipe in every attack below is the same: find a function g built from the secret-keyed primitive whose collisions have a fixed XOR difference that depends on the key, then run Simon’s algorithm on g. For Even–Mansour, E(x) = P(x ⊕ k₁) ⊕ k₂ with a public permutation P, the function g(x) = E(x) ⊕ P(x) satisfies g(x ⊕ k₁) = g(x), so Simon’s algorithm returns k₁ and then k₂ = E(x) ⊕ P(x ⊕ k₁). For CBC-MAC, Kaplan and co-authors use g(b, x) = CBC-MAC(α_b ∥ x) for two fixed blocks α₀ ≠ α₁, whose hidden difference is 1 ∥ (E_k(α₀) ⊕ E_k(α₁)); knowing it lets the attacker forge tags.",
        "Everything hinges on how the attacker may query g. In the superposition model the attacker sends a quantum state to the keyed oracle and gets back |x⟩|y ⊕ O_k(x)⟩ for any superposition of inputs. This is the model in which the attacks are polynomial. If the keyed primitive can only be queried classically, while the attacker runs a quantum computer offline, the picture changes, as the last two rows of the table show.",
      ],
      table: {
        caption: "Simon-based results on symmetric constructions, as stated in the sources opened for this page (n is the block size)",
        headers: ["Result", "Target", "Attacker’s access", "Reported cost"],
        rows: [
          ["Kuwakado and Morii, ISIT 2010 (described by Kaplan et al.)", "Three-round Feistel with permutation round functions: distinguisher from a random permutation", "Superposition queries", "O(n) queries"],
          ["Kuwakado and Morii, 2012 (described by Kaplan et al.)", "Even–Mansour: recovery of k₁ and then k₂", "Superposition queries to E and P", "O(n) queries"],
          ["Kaplan, Leurent, Leverrier, Naya-Plasencia, 2016", "CBC-MAC, PMAC, GMAC, GCM, OCB and the CAESAR candidates CLOC, AEZ, COPA, OTR, POET, OMD, Minalpher; also slide attacks", "Superposition queries", "O(n) queries (exponential gain over the classical slide attack)"],
          ["Bonnetain, Hosoyamada, Naya-Plasencia, Sasaki, Schrottenloher (arXiv 2020)", "Even–Mansour, FX and some sponge-based modes (offline Simon)", "Classical queries plus offline quantum computation", "Õ(2^(n/3)) quantum time, O(2^(n/3)) classical queries, O(n²) qubits for Even–Mansour"],
          ["Alagic, Bai, Katz, Majenz (arXiv 2021)", "Even–Mansour lower bound", "Classical queries to E, quantum queries to P", "Any attack needs q_E·q_P² + q_P·q_E² ≈ 2ⁿ (classical attacks: q_E·q_P ≈ 2ⁿ)"],
        ],
      },
      after: [
        "For a 128-bit Even–Mansour instance these exponents mean, as an illustration computed here: about 2⁶⁴ queries on each side for the best classical balance, about 2^42.7 on each side with classical queries and a quantum computer, and O(n) queries with superposition access. The middle figure is the realistic quantum threat, and Alagic and co-authors prove that no attack in that model does better than the trade-off in the table. Kaplan and co-authors contrast their results with earlier work showing that encryption modes stay secure when built from quantum-secure pseudorandom functions; the authentication modes they break are the ones whose structure leaks a hidden XOR period.",
      ],
    },
    {
      heading: "Experiments on photons and on 127-qubit processors",
      body: [
        "Only a few hardware runs target Simon’s problem directly. The two below were opened for this page; their numbers are the authors’ reported values.",
      ],
      table: {
        caption: "Hardware demonstrations of Simon’s problem (authors’ reported values; sources opened 23 December 2026)",
        headers: ["Paper", "Platform", "Size", "What the authors report", "Limits the authors state"],
        rows: [
          ["Tame, Bell, Di Franco, Wadsworth, Rarity, arXiv October 2014", "Photonic one-way computer: four photons giving six qubits, a five-qubit linear cluster plus one; cluster fidelity 0.70 ± 0.01", "n = 2, secrets 01, 10 and 11", "For s = 01, outcomes 00 and 10 at 0.54 ± 0.02 and 0.45 ± 0.02 (ideal 0.5 each); for s = 10, 00 and 01 at 0.54 ± 0.02 and 0.45 ± 0.01; about 2 runs against 8/3 classical queries", "Gap is small at n = 2; only two-to-one representative functions were built, and including one-to-one functions removes the gap at this size"],
          ["Singkanipa, Kasatkin, Zhou, Quiroz, Lidar, Physical Review X 15, 021082 (2025; arXiv January 2024)", "IBM ibm_brisbane and ibm_sherbrooke, 127 superconducting qubits each", "n from 2 to 29 (circuits up to 126 qubits, traced down to at most 58); secret weight w ≤ 9", "Scaling advantage in oracle queries to solution for w from 1 to 7 on Brisbane with dynamical decoupling (1 to 7 except 6 on Sherbrooke), and for w from 1 to 4 without it", "Polynomial slowdown for w = 8 and 9 (and 6 on Sherbrooke); no better than random beyond n = 29; only queries are scored, not post-processing; the oracle is hidden from the player"],
        ],
      },
      after: [
        "The 2025 paper changes the problem on purpose. Bounding the secret’s Hamming weight by w keeps the oracle circuits shallow enough for noisy hardware, but it also shrinks the classical difficulty. The number of candidate secrets is N_w = C(n, 1) + … + C(n, w); for n = 29 and w = 7 that is 2,182,395, against 536,870,911 non-zero strings for the unrestricted problem (both computed here). The authors’ classical lower bound grows like √N_w, which for fixed w is a polynomial in n of degree w/2, and their speed-up claim is that the quantum query count grows only polylogarithmically in N_w. So the result is an exponential separation in terms of N_w under the paper’s scoring rules (queries counted, wrong guesses penalised, the compiled oracle kept secret), not a demonstration on the unrestricted problem.",
        "The 2014 photonic result is a proof of principle. It shows the predicted interference pattern at two bits, with a deviation of a few percentage points from the ideal 50:50 splits, and the authors themselves describe the size of the gap at n = 2 as small. The theoretical resource count they give for larger instances, a cluster of n² + n + 1 qubits, was not built.",
      ],
    },
    {
      heading: "Reading claims about Simon’s algorithm, and what is still open",
      body: [
        "Headlines about Simon’s algorithm tend to blur three different things: the proven query separation, cryptanalytic attacks under a particular access model, and hardware runs of restricted versions. The questions below separate them.",
      ],
      bullets: [
        "Is the claim about queries or about time? Simon’s separation counts oracle calls. A function given as an explicit circuit can often be analysed directly, which is why the 2025 experiment keeps the compiled oracle hidden from the player.",
        "Which access model is assumed? Polynomial-query attacks on MACs and Even–Mansour require superposition queries to the keyed primitive. With classical queries, the best known Simon-based attack on Even–Mansour costs about 2^(n/3), and a matching lower bound is proven in that model.",
        "Is it the full problem or a restricted one? A bound on the secret’s Hamming weight, a fixed small n, or only two-to-one test functions each remove part of the classical difficulty.",
        "What is counted? Oracle queries only, or also post-processing, error mitigation and the repeated runs needed for statistics?",
        "Does the claimed advantage survive noise as n grows? In the 2025 data the advantage ends at n = 29 and disappears for the larger Hamming weights, where the circuits are deeper.",
        "Open: whether an exponential separation of this kind can be shown on hardware without an oracle, that is, for a problem whose instance is fully visible; and how far offline Simon techniques extend to further symmetric constructions under classical queries alone.",
      ],
    },
  ],
  refs: [
    { title: "On the Power of Quantum Computation (full text)", url: "https://web.cs.miami.edu/home/burt/learning/csc595.251/s0097539796298637.pdf", publisher: "D. R. Simon, SIAM Journal on Computing 26(5), 1474–1483 (1997); copy on a University of Miami course page", note: "Opened 23 December 2026. Read the full text: Definition 3.1 (one-to-one or xor-mask with non-trivial s, output XMI(f)), Theorem 3.2 (zero error, expected time O(n·T_f(n) + G(n))), Theorem 3.3 (2^(n/4) queries, advantage at most 2^(−n/2)), Theorem 3.4, the bounded-error remark, the received and accepted dates, Microsoft affiliation, the FOCS 1994 footnote (pages 116–123) and the mentions of Shor." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer (full text)", url: "https://arxiv.org/pdf/quant-ph/9508027", publisher: "P. W. Shor, arXiv quant-ph/9508027", note: "Opened 23 December 2026. Read the introduction and references in the full text: the sentences calling Simon’s problem “quite natural” and saying “Simon’s algorithm inspired the work presented in this paper”, the citation of Simon’s FOCS 1994 paper (pages 116–123), and the footnote placing Shor’s preliminary version at the same FOCS, pages 124–134." },
    { title: "Fundamentals of quantum algorithms: Simon’s algorithm", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm", publisher: "IBM Quantum Learning (course by John Watrous)", note: "Opened 23 December 2026. Checked the promise with s = 0ⁿ as the one-to-one case, the distribution p(y) = 1/2ⁿ⁻¹ for y·s = 0 and 1/2ⁿ when s = 0ⁿ, the bound 1 − 2⁻ʳ for n + r runs with the n + 10 recommendation, and the classical lower bound of 2^(n/2 − 1) − 1 queries for failure probability at least 1/2." },
    { title: "An Exact Quantum Polynomial-Time Algorithm for Simon’s Problem", url: "https://arxiv.org/abs/quant-ph/9704027", publisher: "G. Brassard and P. Høyer, arXiv quant-ph/9704027 (1997); DOI 10.1109/ISTCS.1997.595153", note: "Opened 23 December 2026. Abstract page only: exact answer in worst-case polynomial time for a natural generalisation of Simon’s problem, obtained by generalising and combining Simon’s and Grover’s algorithms, and the consequence for exact quantum versus bounded-error classical computation in the black-box setting." },
    { title: "Breaking Symmetric Cryptosystems using Quantum Period Finding (full text)", url: "https://arxiv.org/pdf/1602.05973", publisher: "M. Kaplan, G. Leurent, A. Leverrier, M. Naya-Plasencia, arXiv 1602.05973 (2016); DOI 10.1007/978-3-662-53008-5_8", note: "Opened 23 December 2026. Read in the full text the superposition-query oracle |x⟩|y⟩ to |x⟩|O_k(x) ⊕ y⟩, Theorem 1 with ε(f, s), the bound 1 − (2((1 + p₀)/2)^c)ⁿ and c ≥ 3/(1 − p₀), the description of the Kuwakado–Morii Feistel and Even–Mansour attacks, the CBC-MAC function and hidden difference, and the list of broken modes and CAESAR candidates in the abstract." },
    { title: "Quantum distinguisher between the 3-round Feistel cipher and the random permutation (bibliographic record)", url: "https://researchr.org/publication/KuwakadoM10", publisher: "H. Kuwakado and M. Morii, IEEE ISIT 2010, pages 2682–2685 (researchr.org record)", note: "Opened 23 December 2026. Bibliographic record only: authors, venue (ISIT 2010, Austin, 13–18 June 2010), pages and year. The description of the attack on this page comes from Kaplan and co-authors’ full text." },
    { title: "Quantum Attacks without Superposition Queries: the Offline Simon’s Algorithm", url: "https://arxiv.org/abs/2002.12439", publisher: "X. Bonnetain, A. Hosoyamada, M. Naya-Plasencia, Y. Sasaki, A. Schrottenloher, arXiv 2002.12439; DOI 10.1007/978-3-030-34578-5_20", note: "Opened 23 December 2026. Abstract page only: classical queries plus offline quantum computation, Even–Mansour in quantum time Õ(2^(n/3)) with O(2^(n/3)) classical queries and O(n²) qubits, the same hardware as a Grover exhaustive search, and the listed targets (Even–Mansour, FX, some sponge-based modes)." },
    { title: "Post-Quantum Security of the Even-Mansour Cipher", url: "https://arxiv.org/abs/2112.07530", publisher: "G. Alagic, C. Bai, J. Katz, C. Majenz, arXiv 2112.07530 (2021)", note: "Opened 23 December 2026. Abstract page only: classical security q_E·q_P ≈ 2ⁿ, break with O(n) queries under full quantum access, known attacks with q_E·q_P² ≈ 2ⁿ when E is classical and P quantum, and the proven bound q_E·q_P² + q_P·q_E² ≈ 2ⁿ for both two-key and single-key variants." },
    { title: "Experimental Realization of a One-way Quantum Computer Algorithm Solving Simon’s Problem (full text)", url: "https://arxiv.org/pdf/1410.3859", publisher: "M. S. Tame, B. A. Bell, C. Di Franco, W. J. Wadsworth, J. G. Rarity, arXiv 1410.3859 (2014)", note: "Opened 23 December 2026. Read in the full text: four photons giving a six-qubit resource, cluster fidelity 0.70 ± 0.01, n = 2 with secrets 01, 10 and 11, the measured outcome probabilities, about 2 quantum runs against 8/3 classical, the n² + n + 1 qubit scaling, and the stated limits (small gap, two-to-one representatives only)." },
    { title: "Demonstration of Algorithmic Quantum Speedup for an Abelian Hidden Subgroup Problem (full text)", url: "https://arxiv.org/pdf/2401.07934v3", publisher: "P. Singkanipa, V. Kasatkin, Z. Zhou, G. Quiroz, D. A. Lidar, arXiv 2401.07934v3; Physical Review X 15, 021082 (2025)", note: "Opened 23 December 2026. Read in the full text the restricted-weight problem with N_w candidates, the NTS metric counting only oracle queries, the classical bound scaling as n^(w/2), the devices ibm_brisbane and ibm_sherbrooke, n from 2 to 29 and the 58-qubit trace, Table I (exponential speed-up and slowdown ranges of w with and without dynamical decoupling), and the caveats on hidden oracles and post-processing." },
  ],
};
