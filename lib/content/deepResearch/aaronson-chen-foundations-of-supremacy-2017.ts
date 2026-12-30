import type { DeepProfile } from "../deepTypes";

export const aaronsonChenFoundationsOfSupremacy2017Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Five results, three kinds of claim",
      body: [
        "The paper is easy to misremember as “the paper that proved random circuits are hard”. It proves no such thing, and the quickest way to see what it does say is to sort its results by kind. Some are theorems with no assumptions, some are theorems that hold if an assumption holds, and some are conjectures backed by numerics. The table below sorts the five headline results that way, using the theorem numbers of arXiv version 2 (26 December 2016), which this page read in full; the CCC 2017 proceedings version on the Dagstuhl server runs to 67 pages under the same title.",
        "Two features matter for everything that follows. The only result about random circuits that an experiment could test, Theorem 3.5, is conditional on QUATH. The unconditional results are about oracles and query counts, and mostly say what kinds of proofs can exist.",
      ],
      table: {
        caption: "The paper’s main results, by section and by kind (from the arXiv v2 full text, read 29 December 2026).",
        headers: ["Section", "Result", "What it says", "Kind"],
        rows: [
          ["3", "Theorem 3.5", "If QUATH holds, no polynomial-time classical algorithm solves HOG with probability ≥ 0.99", "Conditional theorem"],
          ["3", "Lemma 3.1; Conjecture 1", "Expected heavy weight ≥ 5/8 (proved); close to 0.847 with probability 1 − e^(−Ω(n)) (conjectured)", "Theorem; conjecture with numerics"],
          ["4", "Theorems 4.1–4.6", "Amplitudes in O(n log d) space and O(n·(2d)^(n+1)) time, grid and trade-off versions", "Algorithm (unconditional)"],
          ["5", "Theorem 5.1, Corollary 5.2", "An oracle with SampBPP = SampBQP but an infinite polynomial hierarchy", "Unconditional, about proof methods"],
          ["6", "Theorems 6.7, 6.8", "Fourier Sampling: 1 quantum query against Ω(N/log N) and Ω(N) randomized queries", "Unconditional, query model"],
          ["7", "Section 7 results", "With one-way functions, P/poly oracles separate BPP and BQP; some assumption is necessary", "Conditional, about oracles"],
        ],
      },
    },
    {
      heading: "Tracing Theorem 3.5: hiding 0ⁿ behind NOT gates",
      body: [
        "The argument that a classical HOG solver would break QUATH is short enough to run by hand. Suppose a classical algorithm A, given a circuit, outputs k strings, and with probability 0.99 at least two thirds of them are heavy. We are handed a random circuit C and must guess whether the specific string 0ⁿ is heavy for C. The trick is to make 0ⁿ look, to A, like any other string.",
      ],
      bullets: [
        "Step 1. Pick a uniformly random n-bit string z.",
        "Step 2. Build C′ by applying a NOT gate to every qubit i with zᵢ = 1 at the end of C. Each NOT can be merged into the last Haar-random gate on that qubit, so C′ has the same number of gates and exactly the same distribution as C, whatever z is.",
        "Step 3. Note that ⟨z|C′|0ⁿ⟩ = ⟨0ⁿ|C|0ⁿ⟩, so the probabilities of C′ are those of C with every string shifted by z. In particular, z is heavy for C′ exactly when 0ⁿ is heavy for C.",
        "Step 4. Run A on C′ and pick one of its k outputs at random, call it s.",
        "Step 5. If s = z, answer “heavy”. Otherwise answer with a fair coin.",
      ],
      after: [
        "Because C′ looks the same for every z, A’s output cannot depend on z, so s = z happens with probability exactly 2⁻ⁿ. When it happens, s is heavy with probability at least 0.99 × 2/3 = 0.66, so the answer is right with that probability. Otherwise the coin is right half the time. The total is 1/2 + (0.66 − 0.5) × 2⁻ⁿ = 1/2 + 0.16 × 2⁻ⁿ, the Ω(2⁻ⁿ) edge that QUATH says no fast algorithm has.",
        "To see the argument work rather than just read it, this page ran it at n = 3, with two simplifications labelled as such: the circuit C was replaced by a Haar-random state on 8 levels, and the HOG solver was an ideal sampler of the shifted distribution, not a classical algorithm. Over 400,000 trials the sampler’s output was heavy 81.69% of the time, the match s = z occurred at a rate of 0.12492 against the predicted 1/8 = 0.125, and the reduction guessed correctly in 53.93% of trials. The formula predicts 1/2 + (0.8169 − 0.5)/8 = 53.96%, and the sampling error is about 0.08 percentage points, so the two agree.",
        "An edge of ε over a coin flip takes about (2.5/ε)² trials to see at five standard errors, since each trial has standard deviation 0.5; at 53 qubits that is around 10³⁴. QUATH does not say the edge is hard to measure; it says no polynomial-time algorithm has it.",
      ],
      table: {
        caption: "Edge given by the Theorem 3.5 reduction from a HOG solver whose outputs are heavy with probability 0.66, and trials needed to detect it at 5σ. Computed for this page on 29 December 2026.",
        headers: ["Qubits n", "Edge 0.16 × 2⁻ⁿ", "Trials for 5σ, (2.5/edge)²"],
        rows: [
          ["3", "0.02", "about 1.6 × 10⁴"],
          ["10", "1.6 × 10⁻⁴", "about 2.6 × 10⁸"],
          ["20", "1.5 × 10⁻⁷", "about 2.7 × 10¹⁴"],
          ["53", "1.8 × 10⁻¹⁷", "about 2.0 × 10³⁴"],
        ],
      },
    },
    {
      heading: "Why the bar is the median, and what 5/8 does and does not prove",
      body: [
        "HOG compares each output with the median of the circuit’s own 2ⁿ probabilities, not with the average 2⁻ⁿ. The median makes the coin-flip baseline exactly one half: a sampler that outputs uniformly random strings lands above the median half the time, whatever the circuit. The heavy half can still carry much more than half the probability; the paper calls that total adv(C).",
        "Under the heuristic in footnote 6, that the scaled probabilities behave like independent exponential random variables, the heavy half carries (1 + ln 2)/2 ≈ 0.847. The QuantumAtlas dictionary entry on quantum volume uses that value and a depolarising version of it, so this page does not repeat them. What the paper actually proves is weaker. Lemma 3.1 shows E[adv(C)] ≥ 5/8 for n ≥ 2 and m ≥ n, using only the randomness of the final gate: replacing that gate U by (U_a ⊗ I)·U with a Haar-random single-qubit U_a changes nothing in distribution, and averaging over U_a alone already pushes the expected heavy weight to 1/2 + 1/8.",
        "The gap between 5/8 and 0.847 is why the paper conditions on circuits with adv(C) ≥ 0.7, calling that ensemble ν, and why Conjecture 1 is stated separately: for m ≥ n² and any ε > 0, adv(C) falls below (1 + ln 2)/2 − ε with probability at most e^(−Ω(n)). Appendix E supplies numerical evidence; no proof was given.",
        "Small systems sit below the asymptotic value. In the n = 3 run in the previous section, Haar-random states gave a heavy fraction of 0.817, not 0.847, because eight probabilities are too few for the exponential law to hold. A correct ideal sampler at 3 or 4 qubits will not reproduce 0.847. This also explains why Proposition 3.3 asks only for probability 1 − exp(−Ω(k)) of reaching two thirds: the margin between 0.7 and 2/3 is what the Chernoff bound of Section 2.4 works with.",
      ],
    },
    {
      heading: "From heavy outputs to the linear cross-entropy score",
      body: [
        "Google’s 2019 experiment reported linear cross-entropy benchmarking (linear XEB), not HOG. Its supplementary information defines the score as 2ⁿ times the mean ideal probability of the observed strings, minus one, and gives the standard deviation of the estimate from N_s samples as √((1 + 2F − F²)/N_s). The same Section IV.B also describes an estimator built on the heavy-output test. Both ask whether a sampler favours strings the ideal circuit favours; HOG scores a string 1 or 0 by the median, XEB weighs it by its probability.",
        "Aaronson and Gunn made the link formal in October 2019. Their XHOG problem asks for k distinct samples whose average ideal probability is at least b/2ⁿ, with b > 1. Their XQUATH assumption says no polynomial-time classical algorithm can estimate p₀, the probability of 0ⁿ, with mean squared error smaller than that of the trivial estimate 2⁻ⁿ by Ω(2⁻³ⁿ). Their Theorem 1 is the counterpart of Theorem 3.5: under XQUATH, no polynomial-time classical algorithm solves XHOG with probability s > 1/2 + 1/(2b) when k ≥ 1/(((2s − 1)b − 1)(b − 1)). With their choice s = 3/4 + 1/(4b), this simplifies to k = 2/(b − 1)², so b = 1.002 needs 500,000 samples and b = 1.001 needs 2 million; their appendix, using a looser constant of 4/(b − 1)², quotes 4 million for b = 1.001 against the 30 million samples Google took.",
        "Both assumptions ask for an edge of relative size about 2⁻ⁿ. Under the exponential heuristic the trivial estimator’s mean squared error is about 2⁻²ⁿ, so XQUATH forbids reducing it by even a fraction of order 2⁻ⁿ: at 53 qubits, a relative improvement near 10⁻¹⁶.",
        "A simple noise model shows how the two scores compare on a noisy device. If the device outputs the ideal distribution with probability F and uniform noise otherwise, its XEB score is F and its heavy fraction is F × 0.847 + (1 − F) × 0.5 = 0.5 + 0.347F. The table uses the supplement’s variance formula for XEB and the binomial variance for HOG to count samples needed for a five-standard-error signal. At low fidelity HOG needs about 2.08 times as many samples, the square of 0.5/0.347, because a yes-or-no score throws away how far above the median each string lies. At F = 1 the order flips, since a near-certain yes has little variance.",
      ],
      table: {
        caption: "Heavy fraction, linear XEB and samples for a 5σ signal under the ideal-plus-uniform noise model with exponential output probabilities. Computed for this page on 29 December 2026; F values are illustrations.",
        headers: ["Fidelity F", "Heavy fraction 0.5 + 0.347F", "Linear XEB", "Samples, XEB", "Samples, HOG"],
        rows: [
          ["1", "0.847", "1", "50", "27"],
          ["0.5", "0.673", "0.5", "175", "183"],
          ["0.1", "0.535", "0.1", "about 3,000", "about 5,200"],
          ["0.01", "0.5035", "0.01", "about 255,000", "about 520,000"],
          ["0.002", "0.50069", "0.002", "about 6.3 million", "about 13 million"],
        ],
      },
    },
    {
      heading: "The Savitch-style simulator, run on three qubits",
      body: [
        "Section 4 borrows the idea behind Savitch’s theorem in classical complexity, which decides reachability in small memory by trying every midpoint and recursing on both halves; the proceedings abstract calls the method Savitch-inspired. Aaronson and Chen apply it to amplitudes. To get ⟨y|C|x⟩ for a circuit of depth d, split it into a first half C₁ and second half C₂, write ⟨y|C|x⟩ = Σ_w ⟨y|C₂|w⟩⟨w|C₁|x⟩ over all 2ⁿ basis states w, and compute each factor the same way. The recursion is log₂ d levels deep, and only one branch is held in memory at a time, which gives Theorem 4.1’s O(n log d) space.",
        "The time count is also simple. Each level calls itself 2 × 2ⁿ times, so there are (2·2ⁿ)^(log₂ d) = d^(n+1) leaf look-ups, which is where O(n·(2d)^(n+1)) comes from once depths that are not powers of two and the bookkeeping are included. The Feynman path sum also uses little memory but sums over about 4^m paths; with m in the thousands and n near 50, d^(n+1) is far smaller.",
        "The listing below checks the recursion on a toy case. Each of its 8 layers is a Haar-random 8 × 8 unitary standing in for a layer of gates, which is a simplification: the paper works with local gates, but the recursion does not care what a layer contains.",
      ],
      code: {
        caption: "Savitch-style recursion for one amplitude of a 3-qubit, 8-layer random circuit, checked against the state vector. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for the random unitaries).",
        lines: [
          "import numpy as np",
          "from scipy.stats import unitary_group",
          "n, d = 3, 8; N = 2**n",
          "layers = [unitary_group.rvs(N, random_state=s) for s in range(d)]  # each layer = one 8x8 unitary",
          "calls = 0",
          "def amp(y, x, lo, hi):",
          "    # <y| L[hi-1] ... L[lo] |x>, split in half; memory = one path down the tree",
          "    global calls",
          "    if hi - lo == 1:",
          "        calls += 1",
          "        return layers[lo][y, x]",
          "    mid = (lo + hi) // 2",
          "    return sum(amp(y, w, mid, hi) * amp(w, x, lo, mid) for w in range(N))",
          "U = np.eye(N)",
          "for L in layers:",
          "    U = L @ U",
          "rec = amp(0, 0, 0, d)",
          "print('recursive <000|C|000> =', np.round(rec, 6))",
          "print('state vector         =', np.round(U[0, 0], 6))",
          "print('leaf look-ups:', calls, '= (2N)^log2(d) =', (2 * N)**3, '= d^(n+1) =', d**(n + 1))",
          "print('p(000) =', round(abs(rec)**2, 6), ' median p =', round(float(np.median(np.abs(U[:, 0])**2)), 6))",
          "# output:",
          "# recursive <000|C|000> = (0.018846+0.257083j)   state vector = (0.018846+0.257083j)",
          "# leaf look-ups: 4096 = (2N)^log2(d) = 4096 = d^(n+1) = 4096",
          "# p(000) = 0.066447  median p = 0.064125",
        ],
      },
      after: [
        "The two amplitudes agree to six decimals, and the 4,096 leaf look-ups match d^(n+1) = 8⁴. The last line is a one-instance version of the QUATH question: here p(000) = 0.0664 is just above the median 0.0641, so 0ⁿ is heavy. The simulator answered it exactly, but in exponential time. QUATH says that answering it even slightly better than a coin, in polynomial time, is out of reach.",
      ],
    },
    {
      heading: "Memory against time: Theorem 4.5 at Sycamore scale",
      body: [
        "The Schrödinger method keeps all 2ⁿ amplitudes and updates them gate by gate; the recursion keeps almost nothing and pays in time. Theorem 4.5 fills in the space between. Partition the 2ⁿ basis states into 2^k blocks, hold one block’s 2^(n−k) amplitudes at a time, and recurse over blocks instead of single states. The bound is time O(n·2^(n−k)·(2d)^(k+1)) and space O(2^(n−k) log d). Raising k by one halves the memory and multiplies the time bound by about d.",
        "To give the bound a sense of scale, the table puts in n = 53, the qubit count of Google’s 2019 processor, and d = 40, an illustrative depth for 20 cycles of one-qubit and two-qubit layers. Constants are dropped, so the time column is an exponent of a bound, not a runtime. The memory column assumes 8 bytes per stored amplitude.",
      ],
      table: {
        caption: "Theorem 4.5’s space–time trade-off at n = 53, d = 40 (illustrative values; constants omitted). Computed for this page on 29 December 2026.",
        headers: ["k", "Amplitudes held, 2^(53−k)", "Memory at 8 bytes each", "Time bound, n·2^(n−k)·(2d)^(k+1)"],
        rows: [
          ["0", "9.0 × 10¹⁵", "about 72 PB", "about 10^19.6"],
          ["5", "2.8 × 10¹⁴", "about 2.3 PB", "about 10^27.6"],
          ["10", "8.8 × 10¹²", "about 70 TB", "about 10^35.6"],
          ["20", "8.6 × 10⁹", "about 69 GB", "about 10^51.6"],
          ["30", "8.4 × 10⁶", "about 67 MB", "about 10^67.6"],
          ["53", "1", "8 bytes", "about 10^104.5 (Theorem 4.1’s bound)"],
        ],
      },
      after: [
        "The top row is why memory was the first wall: 2⁵³ single-precision amplitudes take about 72 petabytes. IBM’s Pednault and colleagues argued in October 2019 that Summit’s secondary storage could hold such a state and simulate the 53- and 54-qubit circuits with high fidelity in a matter of days, outputting all amplitudes. That is the k = 0 end, with disks added.",
        "Google’s 2019 supplementary information cut across qubits instead of time. Its Schrödinger–Feynman algorithm splits the processor into two patches and sums over “paths” formed by the Schmidt terms of the gates crossing the cut, at a cost growing like (2^(n₁) + 2^(n₂))·r^g for g crossing gates of Schmidt rank r. The supplement’s Table IV lists 35 crossing two-qubit gates for the full 20-cycle circuits, 13 for the “elided” variant and none for the “patch” variant. Since a two-qubit gate has Schmidt rank at most 4, 35 crossings mean at most 4³⁵ ≈ 1.2 × 10²¹ paths, each needing two half-size state vectors; with an illustrative 27 + 26 split that is about 2 × 10⁸ amplitudes per path. The structure, small memory bought with a multiplicative factor per cut, is the one Aaronson and Chen formalised.",
        "Tensor-network contraction later outpaced both: Pan, Chen and Zhang contracted the network once to draw a million samples (see the table below), and projected a few dozen seconds on an exaflop machine. None of these methods gives a polynomial-time edge on a single amplitude, which is what QUATH concerns; they show instead that the 2016 sweet spot of 40–50 qubits was close to the classical frontier.",
      ],
    },
    {
      heading: "The oracle sections in plain terms",
      body: [
        "An oracle is a black box that an algorithm may call at unit cost. A proof technique “relativizes” if it works unchanged when every machine gets the same oracle. Section 5 builds an oracle O, combined with a PSPACE-complete oracle TQBF, relative to which classical sampling equals quantum sampling while the polynomial hierarchy is infinite (Theorem 5.1). If the implication “SampBPP = SampBQP collapses the hierarchy” could be proved by relativizing means, it would hold relative to this oracle too, and it does not. So that implication, which is the shape of the strongest hoped-for supremacy theorem for approximate sampling, needs non-relativizing techniques.",
        "Section 6 asks the opposite question: how large can the quantum–classical gap be when the oracle is a black box? In Fourier Sampling the oracle is a Boolean function f on n bits, and the task is to sample strings with probability equal to the squared Fourier coefficients of f. One quantum query does it exactly. Aaronson and Ambainis had shown in 2015 that randomized algorithms need Ω(2ⁿ/n) queries and conjectured that this was tight. Theorem 6.8 shows Ω(N) with N = 2ⁿ for some constant error, so the gap is between a constant and the whole truth table. Theorem 6.7 gives Ω(N/log N) for any error below SuccQ − SuccR ≈ 0.483, through the related relation problem Fourier Fishing.",
        "Section 7 narrows the oracle to functions with polynomial-size circuits, which a real experiment could in principle compute. Here the separations need an assumption: with one-way functions, some such oracle separates BPP from BQP, and with subexponentially secure one-way functions approximate Fourier Sampling stays exponentially hard classically. Conversely, if SampBPP = SampBQP and NP ⊆ BPP, no efficiently computable oracle can separate the sampling classes. The authors’ summary is a ladder: no assumption relative to arbitrary oracles, one-way functions for efficient oracles, and assumptions like QUATH or the hardness of factoring with no oracle.",
      ],
    },
    {
      heading: "Where later experiments and algorithms met the assumptions",
      body: [
        "The table lists work that used, tested or bypassed the paper’s framework, with each group’s own reported figures. It is a December 2026 snapshot, not a full history; the Sycamore and Boixo summaries on this site cover the experiments.",
      ],
      table: {
        caption: "Later work bearing on HOG and QUATH, with the figures each source reports (sources opened 29 December 2026).",
        headers: ["Posted", "Who", "Reported result", "Bearing on this paper"],
        rows: [
          ["Jul 2016", "Boixo et al. (Google)", "Simulations up to 42 qubits; cross entropy as a fidelity proxy; supremacy near 50 qubits", "The experimental plan the paper analyses"],
          ["Nov 2018", "Cross et al. (IBM)", "Quantum volume up to 16; heavy fraction above 2/3 at 2σ, at least 100 circuits", "HOG as a working benchmark"],
          ["Oct 2019", "Arute et al. (Google), supplement", "53 qubits, 20 cycles, 430 two-qubit gates; XEB and a heavy-output estimator", "Fewer gates than the m ≥ n² of QUATH"],
          ["Oct 2019", "Pednault et al. (IBM)", "Summit with secondary storage: days, all amplitudes", "The k = 0 end of the space–time trade-off"],
          ["Oct 2019", "Aaronson and Gunn", "XHOG and XQUATH; Google’s b about 1.002", "QUATH carried over to linear XEB"],
          ["Nov 2021", "Pan, Chen and Zhang", "10⁶ samples, F ≈ 0.0037, about 15 h on 512 GPUs", "Classical reach at the 53-qubit scale"],
          ["Dec 2021", "Gao et al.", "One GPU, about 2 s, 2–12% of experimental XEB", "XEB can be partly spoofed without simulation"],
          ["Nov 2022", "Aharonov et al.", "Polynomial-time sampler for noisy RCS, anti-concentration regime", "Constant noise defeats asymptotic scaling"],
          ["Apr 2023", "Morvan et al. (Google)", "67 qubits, 32 cycles; two phase transitions in XEB", "Noise-aware account of when RCS is hard"],
        ],
      },
      after: [
        "Two rows deserve a closer reading. Gao and colleagues do not refute XQUATH: their algorithm exploits features of the circuit ensembles used in practice, reaching a fraction of the experimental score without computing amplitudes, and they conclude that XEB alone has limited value as a certificate. Aharonov and colleagues likewise state that their algorithm is not practical in its current form and does not address finite-size experiments. Both show that the conditions behind Theorem 3.5, noiseless Haar-random circuits of enough depth, do real work.",
      ],
    },
    {
      heading: "Misreadings to avoid, and what is still open",
      body: [
        "Popular accounts often stretch the paper. Common slips, checked against the full text:",
      ],
      bullets: [
        "“Aaronson and Chen proved that sampling random circuits is classically hard.” They proved it is hard if QUATH holds; QUATH is an assumption they introduced.",
        "“HOG and cross-entropy are the same test.” They are related but distinct: HOG counts outputs above the median, linear XEB averages scaled probabilities, and the formal link for XEB came from Aaronson and Gunn in 2019.",
        "“The theorem covers Google’s 2019 circuits.” It is stated for noiseless Haar-random gates on random neighbouring pairs with m ≥ n²; the 2019 circuits were noisy, used a fixed pattern and had 430 two-qubit gates on 53 qubits.",
        "“The new simulator broke supremacy.” Theorem 4.1 runs in d^O(n) time; it is a low-memory method, not a fast one, and the authors explain why it does not touch QUATH.",
        "“Strong supremacy theorems are impossible.” Theorem 5.1 rules out relativizing proofs of them, not the theorems.",
        "“0.847 is proved.” It rests on the exponential heuristic and Conjecture 1; the proved bound is 5/8.",
      ],
      after: [
        "The open problems the paper itself flags are still the right map. Prove Conjecture 1, or even that a random circuit’s output is far from uniform with probability 1 − 1/exp(n) rather than a constant. Find evidence for QUATH from a standard assumption, or an algorithm that refutes it. Decide whether SampBPP = SampBQP collapses the polynomial hierarchy for approximate sampling without extra conjectures, which Theorem 5.1 says will need non-relativizing tools. Hangleiter and Eisert’s 2023 review lists verification beyond XEB among its open questions.",
      ],
    },
  ],
  refs: [
    {
      title: "Complexity-Theoretic Foundations of Quantum Supremacy Experiments (Aaronson, Chen)",
      url: "https://arxiv.org/abs/1612.05903",
      publisher: "arXiv (published in CCC 2017, LIPIcs 79)",
      note: "Opened 29 December 2026. Abstract page: title, two authors, submitted 18 December 2016, version 2 of 26 December 2016, the 40–50 qubit target, m^O(n) polynomial-space simulation and the five results. The full text at arxiv.org/pdf/1612.05903 was also read: affiliations, Problem 1, Assumption 1 (QUATH, spelled out as QUAntum THreshold), Proposition 3.3, Lemma 3.1, Conjecture 1, footnote 6, Theorem 3.5 and its proof, Theorems 4.1 and 4.3–4.6, Theorem 5.1 and Corollary 5.2, Lemma 6.3 and Theorems 6.4–6.8, and the Section 7 overview.",
    },
    {
      title: "Complexity-Theoretic Foundations of Quantum Supremacy Experiments (CCC 2017)",
      url: "https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.CCC.2017.22",
      publisher: "Schloss Dagstuhl – Leibniz-Zentrum für Informatik (LIPIcs)",
      note: "Opened 29 December 2026. Checked the proceedings record: 32nd Computational Complexity Conference, LIPIcs volume 79, article 22, pages 22:1–22:67, editor Ryan O’Donnell, published 1 August 2017, DOI 10.4230/LIPIcs.CCC.2017.22, CC BY 3.0 licence.",
    },
    {
      title: "Characterizing Quantum Supremacy in Near-Term Devices (Boixo et al.)",
      url: "https://arxiv.org/abs/1608.00263",
      publisher: "arXiv (Nature Physics, DOI 10.1038/s41567-018-0124-x)",
      note: "Opened 29 December 2026. Checked the nine authors, submission on 31 July 2016, simulations of up to 42 qubits, the estimate of about 50 superconducting qubits for supremacy, and cross entropy as a benchmark approximating circuit fidelity.",
    },
    {
      title: "Supplementary information for “Quantum supremacy using a programmable superconducting processor” (Arute et al.)",
      url: "https://arxiv.org/abs/1910.11333",
      publisher: "arXiv (supplement to Nature, DOI 10.1038/s41586-019-1666-5)",
      note: "Opened 29 December 2026. Abstract page: 77 authors, submitted 23 October 2019, version 2 of 28 December 2019, Nature DOI. The full text at arxiv.org/pdf/1910.11333 was also read: linear XEB definition and its standard deviation (Section IV.B), the heavy-output-based estimator, n = 53 and m = 20 (Section VII.A), Porter–Thomas beyond depth 12, the Schrödinger–Feynman cost (2^(n₁) + 2^(n₂))·r^g, and Table IV gate counts (1,113 one-qubit, 430 two-qubit, 35, 13 and 0 crossing gates).",
    },
    {
      title: "On the Classical Hardness of Spoofing Linear Cross-Entropy Benchmarking (Aaronson, Gunn)",
      url: "https://arxiv.org/abs/1910.12085",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Abstract page: submitted 26 October 2019, version 5 of 6 February 2020, adaptation of Aaronson and Chen to linear XEB. The full text at arxiv.org/pdf/1910.12085 was also read: Problem 1 (XHOG), Definition 1 (XQUATH with the Ω(2⁻³ⁿ) margin), Theorem 1 and its k bound, the appendix figures b ≈ 1.002, 4 million against 30 million samples.",
    },
    {
      title: "Validating quantum computers using randomized model circuits (Cross, Bishop, Sheldon, Nation, Gambetta)",
      url: "https://arxiv.org/abs/1811.12926",
      publisher: "arXiv (Physical Review A 100, 032328)",
      note: "Opened 29 December 2026. Abstract page: submitted 30 November 2018, quantum volume values up to 16, DOI. The full text at arxiv.org/pdf/1811.12926 was also read: heavy set by the median (Eq. 3), the two-thirds rule (Eq. 6), (1 + ln 2)/2 ≈ 0.85, the two-sigma criterion with at least 100 circuits (Appendix C), and reference 19 to Aaronson and Chen.",
    },
    {
      title: "Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits (Pednault et al.)",
      url: "https://arxiv.org/abs/1910.09534",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the five IBM authors, submission on 21 October 2019, the 53- and 54-qubit Sycamore circuits with the ABCDCDAB pattern, and the claim of simulation on Summit with high fidelity to arbitrary depth in days, outputting all amplitudes.",
    },
    {
      title: "Solving the sampling problem of the Sycamore quantum circuits (Pan, Chen, Zhang)",
      url: "https://arxiv.org/abs/2111.03011",
      publisher: "arXiv (Physical Review Letters, DOI 10.1103/PhysRevLett.129.090502)",
      note: "Opened 29 December 2026. Checked submission on 4 November 2021, 53 qubits and 20 cycles, one million uncorrelated samples, fidelity about 0.0037, about 15 hours on 512 GPUs, and the projection of a few dozen seconds on an exaflop machine.",
    },
    {
      title: "Limitations of Linear Cross-Entropy as a Measure for Quantum Advantage (Gao et al.)",
      url: "https://arxiv.org/abs/2112.01657",
      publisher: "arXiv (PRX Quantum, DOI 10.1103/PRXQuantum.5.010334)",
      note: "Opened 29 December 2026. Checked the six authors, submission on 3 December 2021, the classical algorithm on 1 GPU in about 2 seconds reaching 2–12% of experimental XEB values without full simulation, and the conclusion that XEB alone has limited use as an advantage benchmark.",
    },
    {
      title: "A polynomial-time classical algorithm for noisy random circuit sampling (Aharonov, Gao, Landau, Liu, Vazirani)",
      url: "https://arxiv.org/abs/2211.03999",
      publisher: "arXiv (ACM, DOI 10.1145/3564246.3585234)",
      note: "Opened 29 December 2026. Checked submission on 8 November 2022, polynomial-time sampling of noisy random circuits in the anti-concentration regime to inverse-polynomial total variation distance, and the authors’ statements that it is not practical in its current form and does not address finite-size experiments.",
    },
    {
      title: "Phase transition in Random Circuit Sampling (Morvan et al.)",
      url: "https://arxiv.org/abs/2304.11119",
      publisher: "arXiv (Nature, DOI 10.1038/s41586-024-07998-6)",
      note: "Opened 29 December 2026. Checked submission on 21 April 2023, version 2 of 22 December 2023, the two phase transitions seen with XEB (in cycle number and in error per cycle), and the 67-qubit, 32-cycle experiment presented as beyond existing supercomputers.",
    },
    {
      title: "Computational advantage of quantum random sampling (Hangleiter, Eisert)",
      url: "https://arxiv.org/abs/2206.04079",
      publisher: "arXiv (Reviews of Modern Physics 95, 035001, 2023)",
      note: "Opened 29 December 2026. Abstract page: scope of the review (complexity, verification, experiments, classical simulation, open problems) and journal reference. The full text at arxiv.org/pdf/2206.04079 was also read in part: the introduction’s citation of Aaronson and Chen on what obstructs classical algorithms, and the headings of Section V.B on heavy-outcome generation and linear XEB and of Section VIII.A on verification beyond XEB.",
    },
  ],
};
