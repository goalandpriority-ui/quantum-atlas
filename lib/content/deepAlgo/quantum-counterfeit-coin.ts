import type { DeepProfile } from "../deepTypes";

export const quantumCounterfeitCoin: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "The balance oracle and the six theorems of the 2010 paper",
      body: [
        "Iwama, Nishimura, Raymond and Teruyama write the hidden answer as an N-bit string x, with xᵢ = 1 when coin i is false. A weighing is a string q with entries 1 (left pan), −1 (right pan) and 0 (off the scale), and a legal q has as many 1s as −1s, so the pans always hold equal numbers of coins. The oracle returns χ(x; q) = 0 when q₁x₁ + … + q_N x_N = 0 (balanced) and 1 otherwise (tilted). As a unitary it maps |q⟩ to (−1)^χ(x;q) |q⟩, the same phase-oracle form used for Grover’s algorithm.",
        "Two features of this model matter later. The answer has no direction, so x and its bitwise complement give identical answers to every weighing; the paper therefore assumes k < N/2. And the oracle is not a parity oracle in general: it compares counts on two pans, which equals a parity only when at most one false coin is on the scale.",
        "The table lists what the arXiv full text states. It is the authors’ own summary of their results, not a later assessment.",
      ],
      table: {
        caption: "Results of “Quantum Counterfeit Coin Problems” (Iwama, Nishimura, Raymond, Teruyama; arXiv 1009.0416, 2010), as stated in the paper. L is the number of coins per pan the algorithm uses; l is a threshold.",
        headers: ["Result", "Statement", "Scope"],
        rows: [
          ["One false coin", "1 weighing suffices", "Observation credited to Terhal and Smolin; exact"],
          ["Simple algorithm", "O(k) weighings", "Sample about N/k coins, find the one false coin, amplify"],
          ["Theorem 1", "O(k^(1/4)) weighings find all k false coins", "Exact algorithm, k known, k < N/2"],
          ["Theorem 2", "Ω((lk/N)^(1/4)) weighings if every weighing uses L ≥ l coins per pan", "Gives Ω(k^(1/4)) when l is a constant fraction of N"],
          ["Theorems 3 and 4", "Θ(k^(1/4)) for a quasi-balance oracle that weighs random partitions", "A modified oracle, not the original one"],
          ["Theorem 5", "Ω(√(N/l)) when every weighing uses L ≤ l coins per pan", "Small pans cannot beat k^(1/4) unless they hold more than about N/√k coins"],
          ["Theorem 6", "Ω(k^ε) if pans are always below N/k^(1+2ε) or above N/k^(1−4ε)", "Leaves a gap of pan sizes with no nontrivial bound"],
        ],
      },
      after: [
        "So the paper proves an upper bound for all inputs and lower bounds for restricted algorithms. Its authors say directly that they cannot prove the O(k^(1/4)) bound tight in general, because an algorithm may change pan sizes freely, which defeats a single adversary weighting.",
      ],
    },
    {
      heading: "Ten coins, coin 7 false: the single weighing traced",
      body: [
        "This example is computed for this page; the site’s Bernstein–Vazirani lesson uses hidden strings 100 and 1101, and the algorithm page uses 11001, so a coin problem on ten qubits is new ground. Coins 1 to 10 sit on qubits 1 to 10. The selection register starts in |0⟩ on all ten qubits.",
        "The circuit follows the paper’s outline for one false coin: build the even-weight superposition, weigh once, undo the preparation, apply Hadamards. Pans are filled by a fixed rule: the selected coins, in coin order, go first half left and second half right. For one false coin any even split gives the same answer, so the rule does not matter here.",
      ],
      table: {
        caption: "State after each stage for N = 10, coin 7 false (QuantumAtlas calculation, NumPy 2.5.3 and Qiskit 2.6.3 statevector). Amplitudes are exact up to rounding.",
        headers: ["Stage", "Operation", "State of the register"],
        rows: [
          ["0", "Start", "|0000000000⟩, amplitude 1"],
          ["1", "Hadamard on qubits 1–9", "512 basis states, amplitude 1/√512 ≈ 0.0442 each; qubit 10 still 0"],
          ["2", "CNOT from qubits 1–9 onto qubit 10", "Qubit 10 holds the parity, so all 512 states are even-weight selections"],
          ["3", "One weighing (phase oracle)", "256 selections contain coin 7 and tilt: amplitude −0.0442; 256 balance: +0.0442"],
          ["4", "CNOTs again", "Qubit 10 returns to 0; the sign of each 9-bit string depends only on its bit 7"],
          ["5", "Hadamard on qubits 1–9", "Amplitude 1 on 000000100; every other output gets 256 plus and 256 minus terms and cancels"],
          ["6", "Measure and decode", "y = 000000100; candidates 0000001000 and 1111110111; fewer 1s wins: coin 7"],
        ],
      },
      after: [
        "Stage 4 hides the key fact. On even selections the balance answer for one false coin at position j equals the selection bit qⱼ, so the oracle acts exactly as a Z gate on qubit j. A NumPy check over all 512 even selections confirmed this for j = 7.",
        "Decoding uses k < N/2. The measured nine bits equal x₁…x₉ each XORed with x₁₀, so if coin 10 is false every bit flips and the register reads 111111111. Applying Hadamards to all ten qubits instead of undoing the parity step gives x and its complement with probability 0.5 each, the same ambiguity in another form.",
      ],
      code: {
        caption: "One weighing finds coin 7 among 10. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4 (simulator seed 11, 1,000 shots). Output: {'001000000': 1000} -> 0000001000 -> fake coin 7",
        lines: [
          "from qiskit import QuantumCircuit, transpile",
          "from qiskit.circuit.library import DiagonalGate",
          "from qiskit_aer import AerSimulator",
          "N, fake = 10, 7",
          "def tilts(idx):  # balance answer for selection idx",
          "    sel = [i for i in range(N) if idx >> i & 1]",
          "    left, right = sel[:len(sel)//2], sel[len(sel)//2:]",
          "    return (fake - 1 in left) != (fake - 1 in right)",
          "qc = QuantumCircuit(N, N - 1)",
          "qc.h(range(N - 1))",
          "for j in range(N - 1): qc.cx(j, N - 1)  # even selections",
          "qc.append(DiagonalGate([-1 if bin(i).count('1') % 2 == 0 and tilts(i)",
          "                        else 1 for i in range(2**N)]), range(N))",
          "for j in range(N - 1): qc.cx(j, N - 1)",
          "qc.h(range(N - 1))",
          "qc.measure(range(N - 1), range(N - 1))",
          "counts = AerSimulator(seed_simulator=11).run(",
          "    transpile(qc, AerSimulator()), shots=1000).result().get_counts()",
          "y = max(counts, key=counts.get)[::-1]",
          "cand = [y + '0', ''.join('1' if b == '0' else '0' for b in y) + '1']",
          "x = min(cand, key=lambda s: s.count('1'))",
          "print(counts, '->', x, '-> fake coin', x.index('1') + 1)",
        ],
      },
    },
    {
      heading: "Coins 3 and 8 false: where one weighing stops working",
      body: [
        "Keep N = 10 but make coins 3 and 8 false. Any selection containing exactly one of them tilts and any containing neither balances, just as parity predicts. A selection containing both has even parity, so parity predicts balanced, but the scale balances only if the two coins land on opposite pans. Whether they do depends on the rule that fills the pans.",
        "Run the same one-weighing circuit and count the selections where the balance answer disagrees with parity. If a fraction f of the 512 phases is wrong, the amplitude left on the correct pair (x and its complement) is 1 − 2f, so the success probability is (1 − 2f)². The table shows how much this varies.",
      ],
      table: {
        caption: "One-weighing circuit with two false coins, N = 10 (QuantumAtlas calculation, NumPy 2.5.3; success = probability of measuring x or its complement). First-half rule: first half of selected coins on the left pan. Alternating rule: selected coins placed left, right, left, right.",
        headers: ["Case", "Selections where answer ≠ parity", "Success probability"],
        rows: [
          ["Coins 3 and 8, first-half rule", "2 of 512", "0.9844"],
          ["Coins 3 and 8, alternating rule", "64 of 512", "0.5625"],
          ["All 45 pairs, first-half rule", "varies by pair", "mean 0.6776, worst 0.2539, best 1.0"],
          ["All 45 pairs, alternating rule", "varies by pair", "mean 0.6597, worst 0.5625, best 1.0"],
        ],
      },
      after: [
        "No fixed rule is safe: each loses badly on some pair. The paper’s answer is to stop committing to one split. For each selection it puts the split itself in superposition and searches for a split that balances. A balancing split exists exactly when the selection holds an even number of false coins, so whether the search succeeds recovers the parity, and the Bernstein–Vazirani step can run on that.",
      ],
    },
    {
      heading: "Why the count is a fourth root: balanced splits and amplitude amplification",
      body: [
        "Suppose a selection of s coins holds an even number m of false coins, and a split of the selection into two halves of s/2 is chosen uniformly at random. The split balances when the false coins divide m/2 and m/2, which happens with probability p = C(m, m/2) · C(s − m, (s − m)/2) / C(s, s/2). For large s this approaches C(m, m/2)/2^m ≈ √(2/(πm)), the same central binomial estimate that governs a random walk returning to its start.",
        "Amplitude amplification, as defined by Brassard, Høyer, Mosca and Tapp in 2000, finds a good outcome of a procedure with success probability p using a number of rounds proportional to 1/√p. With p ≈ √(2/(πm)), that is about (πm/2)^(1/4). Because m is at most k, the search costs O(k^(1/4)) weighings, and it is the only part of the algorithm that queries the balance.",
      ],
      table: {
        caption: "Balanced-split probability for a selection of s = 1,000,000 coins holding m false coins, and the resulting amplification cost (QuantumAtlas calculation, Python 3.13 exact binomials). Rounds is ⌊π/(4θ)⌋ with sin θ = √p, the standard number of Grover-type iterations; it is an illustration of scaling, not the paper’s constant.",
        headers: ["m", "p (exact)", "√(2/(πm))", "1/√p", "(πm/2)^(1/4)", "Rounds ⌊π/(4θ)⌋", "m^(1/4)"],
        rows: [
          ["2", "0.50000", "0.56419", "1.414", "1.331", "0", "1.189"],
          ["4", "0.37500", "0.39894", "1.633", "1.583", "1", "1.414"],
          ["16", "0.19638", "0.19947", "2.257", "2.239", "1", "2.000"],
          ["64", "0.09935", "0.09974", "3.173", "3.166", "2", "2.828"],
          ["256", "0.04983", "0.04987", "4.480", "4.478", "3", "4.000"],
          ["1,024", "0.02494", "0.02493", "6.332", "6.333", "4", "5.657"],
        ],
      },
      after: [
        "Each fourfold increase in m raises 1/√p by a factor close to √2, the fingerprint of a fourth root. For small selections the exact p is larger than the asymptotic value: with s = 4 and m = 2 it is 2/3, and with s = 10 and m = 2 it is 5/9 ≈ 0.556.",
        "The point that makes the paper work is that the search over splits happens inside the superposition over selections. Each selection runs its own search, and the phase it ends with encodes its parity. The paper’s error analysis bounds the leftover error term by 1/400, enough for success probability at least 9/10.",
      ],
    },
    {
      heading: "Find, Find* and Check: from bounded error to an exact answer",
      body: [
        "The arXiv full text separates two versions. Find*(k) is the bounded-error algorithm: prepare even selections with a transformation called W, prepare equal splits for each selection, run the amplitude-amplification search for a balancing split, flip the phase where none was found, undo the split search, apply the inverse of W and measure. The paper states that all weighings happen in the search step, O(k^(1/4)) of them.",
        "Find(k) makes the answer certain. It uses the exact form of amplitude amplification, which rotates the success amplitude to exactly 1 when the success probability is known; this needs a reliable test of a candidate answer. That test is Check, a classical procedure on the N − k coins the candidate calls fair.",
      ],
      bullets: [
        "Divide the N − k supposedly fair coins into k + 1 groups of equal size.",
        "Weigh group 1 against group 2, using padding coins so the pans stay equal, then merge them and weigh the merged block against a block of the same size made from further groups.",
        "Repeat the doubling for about log₂(k + 1) rounds, two weighings per round in the paper’s version.",
        "Answer yes only if every weighing balances. Because the candidate fair set holds at most k false coins spread among k + 1 groups, at least one group is clean, so equal weights everywhere mean no false coin is present.",
      ],
      after: [
        "The total cost of Find(k) is a constant number of calls to Find* and its inverse, plus Check and its inverse, so O(k^(1/4)) + O(log k) = O(k^(1/4)) weighings. The exact version needs k in advance.",
      ],
    },
    {
      heading: "Classical weighings: counting bits, a ten-coin code and the twelve-coin puzzle",
      body: [
        "With a balanced/tilted answer, w weighings separate at most 2^w cases, and there are C(N, k) possible sets of false coins, so at least ⌈log₂ C(N, k)⌉ weighings are needed. That is roughly k log₂(N/k), the Ω(k log(N/k)) bound the paper quotes. The table compares this count with k^(1/4), which is the quantum bound without its unknown constant.",
      ],
      table: {
        caption: "Classical counting bound ⌈log₂ C(N, k)⌉ against k^(1/4) (QuantumAtlas calculation, Python 3.13 exact binomials and log-gamma for N = 10⁹). The quantum column omits the constant factor, which the paper does not fix, so it shows scaling, not weighing counts.",
        headers: ["k", "Classical, N = 10⁶", "Classical, N = 10⁹", "k^(1/4)"],
        rows: [
          ["1", "20", "30", "1.000"],
          ["4", "76", "116", "1.414"],
          ["16", "275", "435", "2.000"],
          ["64", "980", "1,618", "2.828"],
          ["256", "3,419", "5,970", "4.000"],
          ["1,024", "11,641", "21,846", "5.657"],
        ],
      },
      after: [
        "For the ten-coin example the bound is ⌈log₂ 10⌉ = 4, and 4 is achievable without adapting. A search over codes found one: give coins 1 to 10 the 4-bit labels 0000, 0001, 0010, 0011, 0100, 0101, 1000, 1010, 1100 and 1111, and in weighing t place the four coins whose label has a 1 in position t, two per pan. Weighing 1 uses coins 7 to 10; weighing 2 uses 5, 6, 9 and 10; weighing 3 uses 3, 4, 8 and 10; weighing 4 uses 2, 4, 6 and 10. The tilt pattern is the false coin’s label, so coin 7 tilts only the first weighing.",
        "The familiar twelve-coin puzzle uses a different balance: it shows which side is heavier, and the single false coin may be heavy or light. That gives 24 cases and 3 answers per weighing; 3² = 9 is too few, 3³ = 27 is enough. A search over sign patterns found a fixed three-weighing plan with four coins on each pan every time. Weighing 1: coins 4, 5, 6, 8 against 1, 2, 3, 7. Weighing 2: coins 7, 9, 10, 11 against 1, 2, 6, 8. Weighing 3: coins 2, 6, 9, 12 against 3, 5, 8, 11. All 24 heavy-or-light cases give distinct outcome patterns, which the script checked.",
        "The quantum model is deliberately weaker than this puzzle’s balance, since it hides the direction of the tilt, and it still needs only one weighing for one false coin.",
      ],
    },
    {
      heading: "Spring scales, group testing and juntas: related oracles compared",
      body: [
        "Several query problems sit near the balance problem. They differ in what a single query reveals, and that changes both the classical and the quantum counts. The rows below come from the papers named, as their authors state them.",
      ],
      table: {
        caption: "Coin-like query problems. Bounds as stated by each source; n or N items, d or k special ones.",
        headers: ["Oracle", "Query answer", "Quantum queries", "Classical queries", "Source"],
        rows: [
          ["Spring scale", "Number of false coins in the weighed set", "1 (uses the parity of the count)", "At least n/log₂(n + 1); best fixed scheme about 2n/log₂ n", "Terhal and Smolin, 1997–98"],
          ["Spring scale, d false coins, adaptive", "Number in the weighed set", "not studied there", "About 2d log(n/d)/log d, against a lower bound of about d log(n/d)/log d", "Bshouty, COLT 2009"],
          ["Two-pan balance (this page)", "Balanced or tilted", "O(k^(1/4)); 1 when k = 1", "Ω(k log(N/k))", "Iwama et al., 2010"],
          ["Group testing", "Does the set contain any special item (OR)", "O(k log k)", "Ω(k log(n/k))", "Ambainis and Montanaro, 2012"],
          ["Junta learning, OR", "Value of OR on the relevant variables", "Θ(√k)", "not given in the abstract", "Belovs, 2013"],
          ["Junta learning, exact-half", "Whether exactly half the relevant variables are 1", "Θ(k^(1/4))", "Abstract reports a quartic speed-up over randomized", "Belovs, 2013"],
        ],
      },
      after: [
        "Belovs’s abstract describes the OR result as settling an open problem from Ambainis and Montanaro’s group-testing paper, and states that its algorithms can be made exact. It does not mention counterfeit coins, so this page treats it as a related setting with the same fourth root, not as a proof about the balance oracle.",
        "Terhal and Smolin’s paper also gives a one-query binary search: with n items, one marked, and queries of Hamming weight n/2, the quantum algorithm needs one query where a classical search needs log₂ n.",
      ],
    },
    {
      heading: "Running it on hardware: what exists and what an oracle costs",
      body: [
        "Searches for this page found no published experiment of the O(k^(1/4)) algorithm, and none of the one-coin balance version under that name. The one-coin circuit is a Bernstein–Vazirani circuit restricted to even selections, and Bernstein–Vazirani has been run many times. Linke and co-authors compared a five-qubit trapped-ion machine with IBM’s five-qubit superconducting device in 2017 and reported average success of 85.1% on the ions and 72.8% on the superconducting chip for 4-bit Bernstein–Vazirani oracles. In that test every CNOT targeted the ancilla qubit.",
        "Any such run builds the oracle from gates, and the builder must know x to do it. For one false coin the oracle is one Z gate, so the run demonstrates interference, not discovery. Compiled without that shortcut, the cost is large: the generic 10-qubit diagonal used in this page’s listing transpiled in Qiskit 2.6.3 (basis CX and U, optimisation level 1) to 1,038 CNOTs, 21 single-qubit gates and depth 1,029, against one gate for the structured version.",
        "The k^(1/4) algorithm adds a split register, a circuit that prepares equal splits of whatever selection is present, a balance oracle that compares two counts, and several amplification rounds. No resource estimate for it was found in the sources opened for this page.",
      ],
    },
    {
      heading: "Open questions and how to read counterfeit-coin claims",
      body: [
        "The main open point in the 2010 paper is the lower bound. Ω(k^(1/4)) is proved for big pans and for random partitions; for algorithms that mix pan sizes, Theorem 6 still leaves a range with no nontrivial bound. A general Ω(k^(1/4)) would make the algorithm optimal; a faster algorithm would have to vary pan sizes in a way the paper’s bounds do not cover.",
        "Other open points are practical. The exact algorithm needs k, because exact amplitude amplification does; the paper adds, without a detailed proof in the text, that its bounded-error algorithm works even for unknown k. None of the sources opened for this page analyses noise. The two-coin table above gives one hint: if a fraction f of the phases is wrong, the one-weighing step succeeds with probability (1 − 2f)², so errors in the phase pattern cost success quadratically.",
      ],
      bullets: [
        "A claim of “one weighing” is true for one false coin and for a spring scale, not for several coins on a balance.",
        "A claim that N no longer matters is true for query counts; circuit size still grows with N, since the registers have N qubits.",
        "A claim of a quantum speed-up for detecting fakes or faulty products confuses an oracle model with a physical test that cannot be put in superposition.",
        "A hardware “demonstration” with one false coin is a Bernstein–Vazirani run in which the oracle was built from the known answer; ask how the oracle was compiled.",
        "Bounds quoted without the conditions k known, k < N/2 and equal pans are being quoted out of their model.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Counterfeit Coin Problems (arXiv abstract page)", url: "https://arxiv.org/abs/1009.0416", publisher: "arXiv (Iwama, Nishimura, Raymond, Teruyama)", note: "Opened 25 December 2026. Checked authors, submission date 2 September 2010, the abstract’s O(k^(1/4)) upper bound for k < N/2, classical Ω(k log(N/k)), the partial lower bound, and the journal DOI 10.1016/j.tcs.2012.05.039." },
    { title: "Quantum Counterfeit Coin Problems (full text PDF)", url: "https://arxiv.org/pdf/1009.0416", publisher: "arXiv (Iwama, Nishimura, Raymond, Teruyama)", note: "Opened 25 December 2026. Read the full text for the balance-oracle definition with equal pans, the one-coin observation credited to Terhal and Smolin, the O(k) algorithm, Theorem 1, the Find*, Find and Check procedures, the 9/10 success bound, Theorems 2 to 6 and the authors’ statement that tightness is unproven; also the Schell 1945 puzzle citation." },
    { title: "Quantum Counterfeit Coin Problems, in Algorithms and Computation (ISAAC 2010)", url: "https://rd.springer.com/chapter/10.1007/978-3-642-17517-6_10", publisher: "Springer, Lecture Notes in Computer Science 6506", note: "Opened 25 December 2026. Checked the conference (ISAAC 2010), LNCS volume 6506, year 2010 and the chapter DOI." },
    { title: "Single quantum querying of a database (arXiv abstract page)", url: "https://arxiv.org/abs/quant-ph/9705041", publisher: "arXiv (Terhal, Smolin); Physical Review A", note: "Opened 25 December 2026. Checked authors, first submission 27 May 1997, the abstract’s claim that coin-weighing and binary-search problems are solved with a single query, and the Physical Review A DOI 10.1103/PhysRevA.58.1822." },
    { title: "Single quantum querying of a database (full text PDF)", url: "https://arxiv.org/pdf/quant-ph/9705041", publisher: "arXiv (Terhal, Smolin)", note: "Opened 25 December 2026. Read the coin-weighing section: a spring scale, use of the parity of the count with the Bernstein–Vazirani algorithm, the classical bounds n/log₂(n + 1) and about 2n/log₂ n, and the one-query binary search with weight-n/2 queries." },
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv (Brassard, Høyer, Mosca, Tapp)", note: "Opened 25 December 2026. Checked the abstract: a good outcome with probability a is found with a number of repetitions proportional to 1/√a, also in the worst case when a is known." },
    { title: "Quantum algorithms for search with wildcards and combinatorial group testing", url: "https://arxiv.org/abs/1210.1148", publisher: "arXiv (Ambainis, Montanaro)", note: "Opened 25 December 2026. Checked the abstract: O(k log k) quantum queries for combinatorial group testing against classical Ω(k log(n/k)), and O(√n log n) for search with wildcards against classical Ω(n)." },
    { title: "Quantum Algorithms for Learning Symmetric Juntas via the Adversary Bound", url: "https://arxiv.org/abs/1311.6777", publisher: "arXiv (Belovs)", note: "Opened 25 December 2026. Checked the abstract: Θ(√k) for OR, Θ(k^(1/4)) for exact-half, O(k^(1/4)) for majority, exact algorithms possible, the open problem from arXiv 1210.1148 resolved; the abstract does not mention counterfeit coins." },
    { title: "Optimal Algorithms for the Coin Weighing Problem with a Spring Scale", url: "https://www.learningtheory.org/colt2009/papers/004.pdf", publisher: "COLT 2009 (Bshouty)", note: "Opened 25 December 2026. Checked the adaptive bound of about 2d log(n/d)/log d weighings for d counterfeit coins, the information lower bound of about d log(n/d)/log d, and the paper’s factor-2 notion of optimal." },
    { title: "Experimental Comparison of Two Quantum Computing Architectures", url: "https://arxiv.org/pdf/1702.01852", publisher: "arXiv (Linke, Maslov, Roetteler, Debnath, Figgatt, Landsman, Wright, Monroe); PNAS 2017", note: "Opened 25 December 2026. Read the full text for the 4-bit Bernstein–Vazirani results: 85.1% average success on the trapped-ion system and 72.8% on the IBM superconducting system, both five-qubit devices." },
  ],
};
