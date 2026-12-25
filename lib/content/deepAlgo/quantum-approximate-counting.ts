import type { DeepProfile } from "../deepTypes";

export const quantumApproximateCounting: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What Theorem 1 of Aaronson and Rall promises, and under which assumptions",
      body: [
        "Aaronson and Rall, both at the University of Texas at Austin, state the task with a membership oracle U for a nonempty set S ⊆ [N] of unknown size K. Their Theorem 1 says that for any ε, δ > 0 their algorithm outputs K̂ with K(1 − ε) < K̂ < K(1 + ε) with probability at least 1 − δ, using Q(N, K, ε, δ) ∈ O(√(N/K) · (1/ε) · log(1/δ)) queries, and that it makes fewer than Q queries whenever its estimate is accurate. It needs O(log N) qubits, and its computational cost exceeds its query cost by only an O(log N) factor. The paper calls the bound tight, matching Nayak and Wu’s lower bound, and contrasts it with the classical Θ((1/ε²)(N/K)).",
        "Three details of the statement matter in practice. First, the guarantee is a relative one: the allowed error scales with K, so the cost falls as K grows. Second, S must be nonempty; deciding whether any marked item exists is a search problem, and Venkateswaran and O’Donnell cite the Ω(√N) lower bound that applies when K = O(1). Third, the analysis assumes θ = arcsin√(K/N) is small. The paper handles this without loss of generality by padding the list with 10⁶N unmarked items, which forces K/N ≤ 1/(10⁶ + 1) and θ ≤ 0.001. The rotation lemma used in phase 2 needs θmax ≤ 0.002.",
        "Theorem 3 is the amplitude version: for a unitary U with U|0ⁿ⟩|0⟩ = a|φ⟩|0⟩ + √(1 − a²)|φ̃⟩|1⟩, it estimates a to relative error ε with probability 1 − δ using O((1/a)(1/ε) log(1/δ)) applications of U and U†. The small-angle assumption is met by shrinking the amplitude to a/1001 and rescaling the output.",
        "The paper says earlier sketches by Grover (1998) and Abrams and Williams (1999), and a QFT-free method by Wie (arXiv:1907.08119), came without proofs of correctness, and that Suzuki and co-authors’ analysis yields only a lower bound on the error. Its introduction says the simpler algorithm “might be more amenable” to near-term machines, a hedged suggestion rather than a demonstration.",
      ],
    },
    {
      heading: "The constants of the two phases and what each one buys",
      body: [
        "In phase 1 the paper defines k₀ as the largest integer with θ × 1.05^k₀ ≤ 0.9 and shows that, with probability at least 1 − δ/2, the loop stops between k₀ + 1 and k₀ + 10. At k₀ + 10 the hit probability is at least 0.96, so failing to see 95% marked outcomes there has probability at most δ/5 by Hoeffding’s inequality, and stopping too early has probability at most δ/4 by a KL-divergence and union bound. Phase 1 work is a geometric sum: O(1/θ) iterations times O(log(1/δ)) repetitions.",
        "In phase 2 the interval [θmin, θmax] has relative width γ = θmax/θmin − 1. The rotation lemma needs θmax ≤ 0.002 and γ ≤ 0.7 and gives an odd r of order 1/(θγ) with hit probability at most 7.5% at the bottom and at least 16.5% at the top; the 12% threshold leaves a 4.5-point margin on each side for a Chernoff bound.",
      ],
      table: {
        caption: "Every constant in Aaronson and Rall’s procedure (arXiv:1908.10846 v6), with its role as the paper describes it and its value in this page’s worked instance (ε = δ = 0.1).",
        headers: ["Constant", "Where it appears", "Role in the proof", "Value in the worked instance"],
        rows: [
          ["1.05", "Phase 1 growth of r", "Small enough that the loop cannot jump past the 95% window", "r runs through 1, 1, …, 31,053, 32,607"],
          ["5000 ln(5/δ)", "Phase 1 shots per length", "Hoeffding and KL bounds for stopping in k₀ + 1 to k₀ + 10", "19,561 shots"],
          ["95%", "Phase 1 stopping rule", "Just below the 0.96 hit probability guaranteed at k₀ + 10", "Stop at k_end = 213 = k₀ + 9"],
          ["0.9 and 1.65", "Phase 2 starting interval", "θmin = 0.9 × 1.05^(−k_end) and θmax = 1.65 θmin bracket θ", "[2.7601, 4.5541] × 10⁻⁵"],
          ["γ ≤ 0.7, θmax ≤ 0.002", "Rotation lemma hypotheses", "Guarantee the 7.5% and 16.5% separation", "γ starts at 0.65"],
          ["12%", "Phase 2 decision", "Midpoint of 7.5% and 16.5%", "Rounds 0–19 and 25, 30 moved θmin up"],
          ["0.9", "Phase 2 shrink factor", "γ falls to 0.9γ each round; rounds T ≤ log base 1/0.9 of 3.25/ε", "34 rounds"],
          ["250 ln(1/δ_t), δ_t = (δε/65)0.9^(−t)", "Phase 2 shots", "Union bound over rounds totals δ/2", "2,195 shots at t = 0 falling to 1,326 at t = 33"],
          ["1 + ε/5", "Phase 2 stopping rule", "Final width small enough that N sin²θmax is within 1 ± ε", "Stop when θmax ≤ 1.02 θmin"],
        ],
      },
      after: [
        "A QuantumAtlas check of the lemma’s promise, on 20,000 random brackets with γ between ε/5 and 0.65 and θmax up to 0.002, found the largest hit probability over the bottom part [θmin, θmax/(1 + 0.9γ)] to be 0.026 and the smallest over the top part [(1 + 0.9γ)θmin, θmax] to be 0.654. Both are far inside the paper’s 7.5% and 16.5%: the proof constants carry much slack.",
      ],
    },
    {
      heading: "Trace of one run: 2,000 marked items among 2⁴⁰",
      body: [
        "The instance is an illustration chosen for this page and differs from the 2,048-item, 55-solution example on the Quantum Counting page and the 16-item examples in the lesson. With N = 2⁴⁰ and K = 2,000, the hidden angle is θ = 4.2650 × 10⁻⁵ and the marked fraction is 1.819 × 10⁻⁹. The simulation draws each batch of shots from the binomial distribution with probability sin²(rθ), exactly what an ideal noiseless device would give, without building a 2⁴⁰-amplitude state vector.",
        "Phase 1 ran for k = 0 to 213. For the first 23 values of k, 1.05^k is below 3 and r = 1, so those circuits contain no Grover iteration at all and simply sample the uniform superposition. At k = 204 the ideal hit probability is 0.610; it passes 0.95 only at k = 213 (r = 32,607, probability 0.968), where the run stopped with an observed hit rate of 0.9678. Phase 2 then refined the bracket in 34 rounds.",
      ],
      table: {
        caption: "Selected rounds of one simulated run of the Aaronson–Rall procedure on N = 2⁴⁰, K = 2,000, ε = δ = 0.1 (QuantumAtlas NumPy simulation, seed 20261225). The interval is the one after the round, in units of 10⁻⁵ rad; K range is N sin² of its ends.",
        headers: ["Stage", "r", "Shots", "Hit rate", "Decision", "Interval after (×10⁻⁵)", "K range"],
        rows: [
          ["Phase 1, k = 211", "29,575", "19,561", "0.9073", "Continue", "–", "–"],
          ["Phase 1, k = 212", "31,053", "19,561", "0.9380", "Continue", "–", "–"],
          ["Phase 1, k = 213", "32,607", "19,561", "0.9678", "Stop", "[2.7601, 4.5541]", "837.6–2,280.4"],
          ["Phase 2, t = 0", "113,823", "2,195", "0.9790", "Raise θmin", "[2.8733, 4.5541]", "907.7–2,280.4"],
          ["Phase 2, t = 7", "180,859", "2,011", "0.9821", "Raise θmin", "[3.5585, 4.5541]", "1,392.3–2,280.4"],
          ["Phase 2, t = 19", "450,243", "1,695", "0.1268", "Raise θmin", "[4.2206, 4.5541]", "1,958.6–2,280.4"],
          ["Phase 2, t = 20", "446,609", "1,669", "0.0312", "Lower θmax", "[4.2206, 4.5208]", "1,958.6–2,247.1"],
          ["Phase 2, t = 25", "818,781", "1,537", "0.1269", "Raise θmin", "[4.2395, 4.4175]", "1,976.2–2,145.7"],
          ["Phase 2, t = 30", "1,333,851", "1,405", "0.1274", "Raise θmin", "[4.2509, 4.3563]", "1,986.8–2,086.6"],
          ["Phase 2, t = 33", "1,847,603", "1,326", "0.0784", "Lower θmax; stop", "[4.2509, 4.3278]", "1,986.8–2,059.3"],
        ],
      },
      code: {
        caption: "The whole procedure with the paper’s constants, simulated by binomial sampling of sin²(rθ). Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Printed output: 213 34 2059.3 20920757786 (k_end, phase 2 rounds, estimate of K, Grover iterations).",
        lines: [
          "N, K, eps, delta = 2**40, 2000, 0.1, 0.1",
          "th = math.asin(math.sqrt(K / N))   # used only to simulate shots",
          "def shots(r, n):",
          "    return rng.binomial(n, math.sin(r * th) ** 2), n * (r - 1) // 2",
          "calls, k = 0, 0",
          "n1 = math.ceil(5000 * math.log(5 / delta))",
          "while True:                          # phase 1",
          "    r = int(1.05 ** k); r -= 1 - r % 2",
          "    h, q = shots(r, n1); calls += q",
          "    if h >= 0.95 * n1: break",
          "    k += 1",
          "lo = 0.9 * 1.05 ** -k; hi = 1.65 * lo; t = 0",
          "while hi > (1 + eps / 5) * lo:       # phase 2",
          "    g = hi / lo - 1; j = round(lo / (2 * (hi - lo)))",
          "    r = 2 * round((math.pi * j / lo - 1) / 2) + 1",
          "    n = math.ceil(250 * math.log(65 / (delta * eps) * 0.9 ** t))",
          "    h, q = shots(r, n); calls += q; t += 1",
          "    if h >= 0.12 * n: lo = hi / (1 + 0.9 * g)",
          "    else: hi = (1 + 0.9 * g) * lo",
          "print(k, t, round(N * math.sin(hi) ** 2, 1), calls)",
        ],
      },
      after: [
        "Early decisions are easy (hit rates near 0.98) because θ lies near the top of the starting bracket. The length r jumps whenever the lemma’s integer k steps up, from 92,813 to 180,859 between rounds 6 and 7, so it is not monotone. The last five rounds used 36% of the phase 2 iterations, the geometric growth behind the 1/ε factor.",
        "The listing omits two set-up lines, the imports of math and NumPy and a random generator seeded with 20261225; with those two lines added, the file was run exactly as shown.",
      ],
    },
    {
      heading: "Ten thousand runs: error spread, bias and cost against sampling",
      body: [
        "Running the procedure 10,000 times with fresh random shots shows what the O-notation hides. With the printed constants the algorithm is almost deterministic: all 10,000 runs stopped phase 1 at k = 213, all used 34 phase 2 rounds, all spent 4,245,922 shots, and the number of Grover iterations varied only between 2.0914 × 10¹⁰ and 2.0941 × 10¹⁰ (mean 2.0928 × 10¹⁰). Every final interval contained θ.",
        "The one-sided error is built into the output rule. If the final interval contains θ, then K̂ = N sin²(θmax) ≥ K, and since θmax ≤ (1 + ε/5)θmin ≤ (1 + ε/5)θ, the overestimate is at most (1 + ε/5)² − 1 ≈ 4.04% for ε = 0.1. The table also shows a QuantumAtlas experiment that cuts the shot counts, which the proof does not cover.",
      ],
      table: {
        caption: "Error distribution and cost over simulated runs (QuantumAtlas NumPy simulation, N = 2⁴⁰, K = 2,000, ε = δ = 0.1). “Shots × s” multiplies both phases’ shot counts by s; “√ output” returns N sin²(√(θmin θmax)) instead of N sin²(θmax). Only the first row is the paper’s algorithm. The ratio column divides the 1.499 × 10¹¹ classical tests needed for 90% confidence by the mean Grover iterations.",
        headers: ["Variant", "Runs", "Within ±10%", "Median error", "Range of errors", "Mean Grover iterations", "Classical ÷ quantum"],
        rows: [
          ["Paper’s constants", "10,000", "100%", "+2.88%", "+2.67% to +3.23%", "2.093 × 10¹⁰", "7.2"],
          ["Shots × 0.1", "10,000", "100%", "+2.93%", "+2.51% to +3.47%", "2.096 × 10⁹", "71.5"],
          ["Shots × 0.01", "10,000", "100%", "+3.23%", "−9.35% to +5.59%", "2.132 × 10⁸", "703"],
          ["Shots × 0.01, √ output", "10,000", "100%", "+1.39%", "+0.26% to +3.18%", "2.132 × 10⁸", "703"],
          ["Shots × 0.002, √ output", "10,000", "99.87%", "+1.39%", "−12.27% to +22.47%", "4.512 × 10⁷", "3,323"],
        ],
      },
      after: [
        "The classical baseline is exact. Sampling n items uniformly with replacement and scaling the number of hits by N/n lands strictly within ±10% of 2,000 with probability at least 0.90 once n = 149,935,102,300, by a bisection over the binomial distribution (SciPy 1.18.1); 95% needs 213,909,815,379 and 99% needs 363,842,214,180. The normal approximation z²(1 − p)/(pε²) with z = 1.645 gives 1.487 × 10¹¹.",
        "Repeating the paper-constant runs for other K (200 runs each, same N and ε) shows the √(N/K) law: mean Grover iterations were 4.166 × 10¹⁰ for K = 500, 2.093 × 10¹⁰ for 2,000, 1.051 × 10¹⁰ for 8,000 and 5.166 × 10⁹ for 32,000, halving for each fourfold increase in K. Multiplying by ε√(K/N) gives 88,800 to 89,700 in every case, which is the effective constant of the printed procedure at δ = 0.1. Setting 8.9 × 10⁴ × (1/ε)√(N/K) equal to 2.706 × (1/ε²)(N/K) places the break-even at √(N/K)/ε ≈ 32,900, or N/K ≈ 1.1 × 10⁷ for ε = 0.1. The worked instance, at N/K = 5.5 × 10⁸, is past that point.",
      ],
    },
    {
      heading: "Relative error, additive error and where the √(N/K) comes from",
      body: [
        "Counting results are stated in two ways that are easy to mix up. Relative error asks for |K̂ − K| < εK; additive error asks for |K̂ − K| ≤ Δ with Δ fixed. The two have different costs because the angle changes at a rate that depends on K. Since K = N sin²θ, a small change dθ moves K by 2N sinθ cosθ dθ ≈ 2√(K(N − K)) dθ. A relative error εK therefore needs dθ ≈ εK/(2√(KN)) = (ε/2)√(K/N), and resolving an angle to accuracy dθ needs Grover circuits of length about 1/dθ, giving (2/ε)√(N/K). An additive error Δ needs dθ ≈ Δ/(2√(KN)), giving circuits of length about √(KN)/Δ.",
        "Nayak and Wu’s 1998 paper proves the matching lower bounds with the polynomial method: the acceptance probability of a T-query algorithm is a polynomial of degree at most 2T (Beals et al.), and approximating a symmetric partial Boolean function needs a polynomial of a certain degree, generalising a bound of Paturi. Their Theorem 1.13 states that the ε-approximate relative count problem needs Ω(√(N/⌈ε(K + 1)⌉) + √(K(N − K))/⌈ε(K + 1)⌉) queries on inputs with K ones, and notes that this is tight when K ≤ (1 − ε)N. Their Theorem 1.11 gives the corresponding bound for additive error Δ.",
      ],
      table: {
        caption: "Cost forms for the worked instance N = 2⁴⁰, K = 2,000, ε = 0.1, computed for this page. The O and Ω forms have unstated constants, so the numbers show orders of magnitude only, except the last two rows, which are measured.",
        headers: ["Quantity", "Formula", "Value"],
        rows: [
          ["Adaptive optimum (Aaronson–Rall order)", "(1/ε)√(N/K)", "2.34 × 10⁵"],
          ["Nayak–Wu relative bound, first term", "√(N/⌈ε(K+1)⌉) with ⌈200.1⌉ = 201", "7.40 × 10⁴"],
          ["Nayak–Wu relative bound, second term", "√(K(N − K))/201", "2.33 × 10⁵"],
          ["Nonadaptive bound (Venkateswaran–O’Donnell order)", "√(N/ε)", "3.32 × 10⁶"],
          ["Search for one item, for scale", "√N", "1.05 × 10⁶"],
          ["Classical sampling order", "(1/ε²)(N/K)", "5.50 × 10¹⁰"],
          ["Paper’s algorithm, measured", "Grover iterations, mean of 10,000 runs", "2.09 × 10¹⁰"],
          ["Classical sampling, exact 90% confidence", "Binomial bisection", "1.50 × 10¹¹"],
        ],
      },
      after: [
        "The second Nayak–Wu term, √(K(N − K))/⌈ε(K + 1)⌉, is about (1/ε)√(N/K) when K is much smaller than N, so the lower bound and the Aaronson–Rall upper bound agree up to constants. The first term matters only when εK is small. If ε(K + 1) ≤ 1, a relative error ε forces an exact answer, the ceiling equals 1, and the bound becomes Ω(√N + √(K(N − K))), the order of exact counting.",
      ],
    },
    {
      heading: "Fixed schedules: maximum likelihood and the Venkateswaran–O’Donnell bound",
      body: [
        "A nonadaptive algorithm fixes every circuit length before seeing any outcome, which suits hardware queues. That is the setting of maximum-likelihood amplitude estimation (MLAE) by Suzuki, Uno, Raymond, Tanaka, Onodera and Yamamoto (Keio University, IBM Research – Tokyo, Mizuho, MUFG). MLAE runs Q^(m_k) on the prepared state for a list of m_k, takes N_shot measurements of each, and maximises the product of binomial likelihoods. Their linearly incremental sequence uses m_k = k; their exponentially incremental sequence uses m_k = 0, 1, 2, 4, …, 2^(M−1).",
        "Their analysis is a Fisher-information argument. The paper gives I(a) = Σ N_k(2m_k + 1)²/(a(1 − a)) and N_q = Σ N_k(2m_k + 1) oracle calls, so I(a) ≤ N_q²/(a(1 − a)) and the Cramér–Rao bound gives an error of at least about √(a(1 − a))/N_q. The exponential schedule reaches error ∝ 1/N_q asymptotically, the linear one ∝ N_q^(−3/4), and classical sampling ∝ N_q^(−1/2). In their simulations at a = 1/48 the fitted slopes were −0.95, −0.76 and −0.50, and they report that a sine-integral circuit needed about 7 to 18 times fewer CNOTs than the phase-estimation version (counting only the deepest MLAE circuit). The paper says the advantages are guaranteed only asymptotically. With N_shot = 100, the schedule m = 0, 1, 2, 4, 8, 16, 32 costs 13,300 oracle calls.",
        "Venkateswaran and O’Donnell, at Carnegie Mellon University, settled what a nonadaptive schedule can achieve for counting. Their Theorem 2 says approximate counting can be done with nonadaptive Grover iterations using O(√(N/ε)) queries, independent of K and tight; Proposition 12 includes the log(1/δ) factor. They argue that no nonadaptive method can achieve (1/ε)√(N/K) for every K: for K = Θ(N) it would need O(1) queries, yet the same fixed schedule must also handle K = O(1), where Ω(√N) queries are needed.",
      ],
      bullets: [
        "Stage 1 of their algorithm uses a geometric sequence of Grover counts with ratio 12/11 and Θ(log N) entries, each repeated 10⁵ ln(120/δ) times, to get θ within a factor 1.1 using O(√N) queries.",
        "Stage 2 tests a grid of candidate angles with ratio 1.001, each with its own Grover schedule, and a classical tournament picks the winner in O(log(1/ε′)/ε′) time.",
                "With two rounds of adaptivity the cost is O(√N + min(√(N/ε), √(N/K)/ε)); with O(log N) rounds the adaptive optimum returns.",
        "They assume K ≤ 2^(−20)N without loss of generality, the counterpart of Aaronson and Rall’s padding.",
      ],
      after: [
        "For the worked instance the gap between nonadaptive and adaptive is the ratio √(N/ε) ÷ ((1/ε)√(N/K)) = √(Kε) = √200 ≈ 14.1, ignoring constants. The gap grows with K.",
      ],
    },
    {
      heading: "Parallel queries: Burchard’s lower bound",
      body: [
        "A different way to shorten the computation is to query the oracle on p inputs at once in each step, O_x^⊗p, between arbitrary unitaries. Paul Burchard of Goldman Sachs proved in “Lower Bounds for Parallel Quantum Counting” (dated 1 November 2019) that p-parallel approximate counting with relative error ε needs Ω((1/ε)√(N/(pK))) parallel steps. The proof generalises the parallel adversary method of Jeffery, Magniez and de Wolf to multivalued functions, using a spectral-norm bound of Mathias;",
        "The bound is tight because the trivial strategy meets it: split the N items into p blocks, run one sequential counter on each block in parallel, and add the results. Burchard’s stated conclusion is that there is no quantum advantage from parallelising approximate counting beyond this.",
      ],
      table: {
        caption: "Burchard’s bound evaluated for the worked instance (N = 2⁴⁰, K = 2,000, ε = 0.1), constants omitted. Total queries are p times the parallel depth. Computed for this page.",
        headers: ["Parallel width p", "Parallel steps, order (1/ε)√(N/(pK))", "Total queries, order (1/ε)√(Np/K)"],
        rows: [
          ["1", "234,469", "234,469"],
          ["100", "23,447", "2.34 × 10⁶"],
          ["10,000", "2,345", "2.34 × 10⁷"],
          ["1,000,000", "234", "2.34 × 10⁸"],
        ],
      },
      after: [
        "The last row is a useful comparison with classical sampling. A million classical machines each testing 150,000 random items would reach the 90% target in 150,000 sequential steps; the quantum version with p = 10⁶ needs only a few hundred steps in order of magnitude, but each step is a coherent million-query layer on a fault-tolerant machine with about 10⁶ × 40 search qubits.",
      ],
    },
    {
      heading: "Counting with copies of |S⟩: the Laurent polynomial method",
      body: [
        "Some settings give more than a membership oracle. A sampler may be able to prepare the state |S⟩, the uniform superposition over the marked set (a “QSample”), or to reflect about it with R_S = 1 − 2|S⟩⟨S|. Aaronson, Kothari, Kretschmer and Thaler (arXiv:1904.08914, version 3 dated 4 June 2020) asked how much these extra resources help with approximate counting, posed as ApxCount: decide whether |S| ≥ 2w or |S| ≤ w.",
        "Their Theorem 4 says that an algorithm using T membership queries and R copies of |S⟩ plus uses of R_S must have T = Ω(√(N/w)) or R = Ω(min(w^(1/3), √(N/w))), and their Theorem 5 gives matching upper bounds. Theorem 31 extends the lower bound to algorithms given a unitary that maps |0⟩ to |S⟩|S⟩.",
        "The method is the reason for the name. Averaging the acceptance probability of such an algorithm over random sets of size k gives a univariate Laurent polynomial q(k), one with both positive and negative powers of k: copies of |S⟩ carry amplitudes 1/√k and so contribute negative powers. Their Lemma 21 bounds the largest exponent by 2T + R and the smallest by −R. Theorem 25 then shows that a Laurent polynomial that approximates the counting problem needs negative degree Ω(w^(1/3)) or positive degree Ω(√(N/w)). The optimal proof glues a positive-degree dual witness from Bun and Thaler to a negative-degree one from Zhandry; an earlier “explosion” argument reached only w^(1/4).",
        "The same paper proves a QMA lower bound: with T queries and an m-qubit untrusted witness, either m = Ω(w) or T = Ω(√(N/w)) (Theorem 2), which gives an oracle relative to which SBP is not contained in QMA (Corollary 20).",
      ],
      bullets: [
        "Worked numbers: to tell w = 1,000 from 2,000 marked items among N = 2⁴⁰, membership queries alone cost order √(N/w) ≈ 33,159 (constants omitted).",
        "With QSamples and reflections the cost drops to order min(w^(1/3), √(N/w)) = min(10, 33,159) = 10 copies and reflections.",
                "None of this changes the membership-only cost of Aaronson–Rall; it says what extra state-preparation access is worth.",
      ],
    },
    {
      heading: "Depth, noise and the hardware record",
      body: [
        "Removing the QFT does not shorten the longest circuit: 923,801 sequential Grover iterations in the worked run, the order phase-estimation counting needs too. Giurgica-Tiron, Kerenidis, Labib, Prakash and Zeng (arXiv:2012.03348, published in Quantum in 2022) made the trade-off explicit for amplitude estimation with additive error ε: for β in (0, 1], their algorithms use about Õ(1/ε^(1+β)) oracle calls with sequential depth O(1/ε^(1−β)), so the product of calls and depth stays at O(1/ε²). β = 1 is classical sampling and β = 0 the full quantum speed-up.",
        "Iterative amplitude estimation by Grinko, Gacon, Zoufal and Woerner (arXiv:1912.05559) is the main adaptive alternative with a published analysis. Its abstract claims a rigorous quadratic speed-up over classical Monte Carlo up to a double-logarithmic factor and reports, from simulations, sample savings over other QPE-free variants of up to orders of magnitude.",
        "On hardware, the opened record is small. Tanaka, Suzuki, Uno, Raymond, Onodera and Yamamoto ran MLAE on IBM’s ibmq_valencia to estimate ∫₀¹ sin²(bx) dx, with the exponential schedule and 100 shots per circuit. With two qubits (a = 0.375) the authors report an error of about 0.65 × 10⁻² at about 3.5 × 10³ oracle calls, errors following a noisy Cramér–Rao curve with a fitted depolarising parameter κ = 0.067, and several points more precise than classical sampling. With three qubits (a = 0.381) they fitted κ = 0.331 and concluded that the quantum computation had no advantage. In their noise model the hit rate decays towards 1/2 as m grows, so the error saturates.",
        "These experiments estimate an amplitude near 0.38 on two or three qubits. They do not count a small set in a large space, where circuit lengths run to hundreds of thousands, and no such run of the Aaronson–Rall procedure appears in the sources opened for this page.",
      ],
    },
    {
      heading: "Checking a claim about QFT-free counting",
      body: [
        "Claims such as “counting without phase estimation” bundle several results. The answer for Aaronson–Rall is in brackets.",
      ],
      bullets: [
        "Which error is meant, relative or additive? The costs differ by a factor that depends on K. (Relative.)",
        "Is the guarantee proven, or a Cramér–Rao lower bound plus simulation? (Proven, with explicit constants.)",
        "Is the schedule adaptive, nonadaptive or limited to a few rounds? Nonadaptive schedules cannot beat O(√(N/ε)) for every K. (Adaptive, one decision per round.)",
        "Does the claim rely on parallel queries? Burchard’s bound rules out savings beyond splitting the input. (Sequential.)",
        "What is the longest circuit? Removing the QFT does not remove depth of order (1/ε)√(N/K). (Up to about 1/(εθ) iterations; 923,801 in the worked run.)",
        "Are constants reported? O-notation can hide factors near 10⁵, which decide whether the method beats sampling at a given size. (About 8.9 × 10⁴ at δ = 0.1, measured here.)",
        "Does any extra access, such as copies of |S⟩, appear in the model? Then the Laurent-polynomial bounds, not the membership bounds, apply. (Membership oracle only.)",
        "Is a hardware result an amplitude near 0.4 on a few qubits or a count over a large space? The published runs found for this page are the former.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Approximate Counting, Simplified",
      url: "https://arxiv.org/pdf/1908.10846",
      publisher: "arXiv:1908.10846 (v6, 3 November 2021), S. Aaronson and P. Rall, University of Texas at Austin",
      note: "Opened 25 December 2026. Read the full text: Theorem 1 (relative error, O(√(N/K)(1/ε)log(1/δ)) queries, O(log N) qubits), both phases with constants 1.05, 5000 ln(5/δ), 95%, 0.9, 1.65, 250 ln(1/δ_t), 12%, 1 + ε/5, the rotation lemma (7.5% and 16.5%), the 10⁶N padding, Theorem 3, the related-work remarks and the closing open question on parallel Grover calls.",
    },
    {
      title: "Quantum Approximate Counting with Nonadaptive Grover Iterations",
      url: "https://arxiv.org/pdf/2010.04370",
      publisher: "arXiv:2010.04370, R. Venkateswaran and R. O’Donnell, Carnegie Mellon University",
      note: "Opened 25 December 2026. Read the full text: Theorem 2 (nonadaptive O(√(N/ε)), tight), Proposition 12 with log(1/δ), the two stages (ratio 12/11, 10⁵ ln(120/δ) repetitions, grid ratio 1.001), the argument against K-dependent nonadaptive bounds, the two-round result and the remark on Suzuki et al.",
    },
    {
      title: "Lower Bounds for Parallel Quantum Counting",
      url: "https://arxiv.org/pdf/1910.04555",
      publisher: "arXiv:1910.04555 (dated 1 November 2019), P. Burchard, Goldman Sachs",
      note: "Opened 25 December 2026. Read the full text: the p-parallel query model, Theorem 3 (Ω((1/ε)√(N/(pK))), tight by disjoint counters), the generalised parallel adversary method, and the conclusion that parallelising counting gives no quantum advantage.",
    },
    {
      title: "Quantum Lower Bounds for Approximate Counting via Laurent Polynomials",
      url: "https://arxiv.org/pdf/1904.08914",
      publisher: "arXiv:1904.08914 (v3, 4 June 2020), S. Aaronson, R. Kothari, W. Kretschmer and J. Thaler",
      note: "Opened 25 December 2026. Read the first 100,000 of about 120,000 characters of the full text: Theorems 2, 4, 5 and 25, Lemma 21 (exponents between −R and 2T + R), the dual-witness proof, Corollary 20 (SBP not in QMA relative to an oracle) and the remark on Laurent polynomials as special rational functions.",
    },
    {
      title: "Amplitude Estimation without Phase Estimation",
      url: "https://arxiv.org/pdf/1904.10246",
      publisher: "arXiv:1904.10246 (v2, 27 January 2020), Y. Suzuki, S. Uno, R. Raymond, T. Tanaka, T. Onodera and N. Yamamoto; QINP, DOI 10.1007/s11128-019-2565-2",
      note: "Opened 25 December 2026. Read the full text: the linear and exponential schedules, Fisher information and Cramér–Rao formulas, fitted slopes −0.76, −0.95 and −0.50 at a = 1/48, the 7–18 times CNOT reduction, and the statement that guarantees are asymptotic only.",
    },
    {
      title: "Amplitude estimation via maximum likelihood on noisy quantum computer",
      url: "https://arxiv.org/pdf/2006.16223",
      publisher: "arXiv:2006.16223, T. Tanaka, Y. Suzuki, S. Uno, R. Raymond, T. Onodera and N. Yamamoto",
      note: "Opened 25 December 2026. Read the full text: the ibmq_valencia runs with two and three qubits, exponential schedule with 100 shots, error about 0.65 × 10⁻² at about 3.5 × 10³ calls, fitted κ = 0.067 and 0.331, and the conclusion of no advantage in the three-qubit case.",
    },
    {
      title: "The quantum query complexity of approximating the median and related statistics",
      url: "https://arxiv.org/pdf/quant-ph/9804066",
      publisher: "arXiv:quant-ph/9804066 (1998), A. Nayak and F. Wu",
      note: "Opened 25 December 2026. Read the full text for Theorem 1.11 (additive-error counting bound) and Theorem 1.13 (relative-error bound Ω(√(n/⌈ε(t+1)⌉) + √(t(n − t))/⌈ε(t+1)⌉), tight for t ≤ (1 − ε)n), proved with the polynomial method.",
    },
    {
      title: "Low depth algorithms for quantum amplitude estimation",
      url: "https://arxiv.org/abs/2012.03348",
      publisher: "arXiv:2012.03348, T. Giurgica-Tiron, I. Kerenidis, F. Labib, A. Prakash and W. Zeng; Quantum (2022), DOI 10.22331/q-2022-06-27-745",
      note: "Opened 25 December 2026. Abstract page only: the trade-off of about Õ(1/ε^(1+β)) calls at depth O(1/ε^(1−β)), product O(1/ε²), Power Law AE and QoPrime AE, and the depolarising-noise analysis.",
    },
    {
      title: "Iterative Quantum Amplitude Estimation",
      url: "https://arxiv.org/abs/1912.05559",
      publisher: "arXiv:1912.05559 (v3, 19 April 2021), D. Grinko, J. Gacon, C. Zoufal and S. Woerner; DOI 10.1038/s41534-021-00379-1",
      note: "Opened 25 December 2026. Abstract page only: the claim of a rigorous quadratic speed-up up to a double-logarithmic factor and of empirical sample savings over other QPE-free variants; no hardware run is described.",
    },
    {
      title: "Quantum Counting",
      url: "https://arxiv.org/abs/quant-ph/9805082",
      publisher: "arXiv:quant-ph/9805082 (27 May 1998), G. Brassard, P. Høyer and A. Tapp; DOI 10.1007/BFb0055105",
      note: "Opened 25 December 2026. Abstract page only, used as background: it states that ideas from Grover’s and Shor’s algorithms are combined to perform approximate counting, described as an amplitude estimation process.",
    },
  ],
};
