import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const amplitudeAmplification: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Boosting a small success probability",
      p: [
        "Suppose an algorithm A prepares a state in which the 'good' outcomes have total probability a. Classically, to see a good outcome you would rerun A about 1/a times. Amplitude amplification, introduced by Brassard, Høyer, Mosca and Tapp as a generalisation of Grover's search, needs only about 1/√a runs of A (and its inverse). Grover's algorithm is the special case where A is a layer of Hadamards and a = M/N for M marked items among N.",
      ],
      formula: [
        "sin θ = √a",
        "after k rounds:  P(good) = sin²((2k + 1)θ)",
        "best k ≈ ⌊π/(4θ)⌋ ≈ (π/4)·(1/√a)  for small a",
      ],
    },
    {
      h: "The two reflections",
      p: [
        "Each round applies two reflections. The first flips the sign of the good components (an oracle). The second reflects about the state A|0⟩ (built from A, A† and a reflection about |0⟩). The product of two reflections is a rotation by 2θ in the plane spanned by the good and bad parts of the state, so each round turns the state 2θ closer to the good direction.",
        "Because it is a rotation, it can overshoot. Running too many rounds rotates past the target and the success probability falls again. This is why the number of rounds must be chosen with the right estimate of a, or with variants such as fixed-point amplification or randomised schedules when a is unknown.",
      ],
    },
    {
      h: "Relatives",
      list: [
        "Amplitude estimation: run phase estimation on the amplification operator to estimate a itself, with error falling as 1/(number of queries) instead of 1/√(samples). This is the basis of quantum Monte Carlo speedup proposals for finance and risk.",
        "Quantum counting: amplitude estimation applied to search, to count marked items.",
        "Oblivious amplitude amplification: amplifies the success of a probabilistic implementation of a unitary, used in linear-combination-of-unitaries methods for Hamiltonian simulation.",
      ],
    },
    {
      h: "When the success probability is unknown",
      p: [
        "The best number of rounds depends on a, and a is often what you do not know (how many solutions does a search problem have?). Boyer, Brassard, Høyer and Tapp gave a simple fix: pick the number of rounds at random from a range, try, and if no solution appears, enlarge the range by a constant factor and repeat. The expected total number of oracle calls is still on the order of 1/√a. Fixed-point variants take another route: they change the reflection phases so the success probability never falls once it is high, at the cost of a modest constant factor.",
        "In practice the overshoot problem matters most for small problems run on real hardware, where every round adds noise as well. A device that can only run a few rounds reliably will often get its best result with fewer rounds than the ideal formula suggests.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A quarter becomes certainty",
      setup: "a = 1/4. How many rounds?",
      steps: [
        "sin θ = ½ ⇒ θ = 30°",
        "One round: sin²(3 × 30°) = sin²(90°) = 1",
      ],
      result: "One round makes success certain. This is why Grover with 4 items finds the answer in one step.",
    },
    {
      title: "a = 0.01: the probability climbs",
      setup: "Track P(good) for k = 0 … 4 and find the best k.",
      steps: [
        "θ = arcsin(0.1) ≈ 0.1002 rad",
        "k = 0: 0.010; k = 1: 0.088; k = 2: 0.231; k = 3: 0.416; k = 4: 0.615",
        "Best k = ⌊π/(4θ)⌋ = 7, giving P ≈ 0.995",
      ],
      result: "About 7 rounds instead of about 100 classical repetitions.",
    },
    {
      title: "Overshooting",
      setup: "a = 10⁻⁶. Compare the optimal rounds with twice as many.",
      steps: [
        "θ ≈ 0.001 rad; best k = 785, P ≈ 0.99999996",
        "k = 1,570: (2k + 1)θ ≈ π, so P ≈ 3.5 × 10⁻⁷",
      ],
      result: "Doubling the rounds brings the probability back to almost zero. More iterations is not always better.",
    },
    {
      title: "Two marked items among sixteen",
      setup: "N = 16, M = 2, so a = 1/8. Find the best number of rounds and the success probability.",
      steps: [
        "θ = arcsin(√0.125) ≈ 0.361 rad",
        "Best k = ⌊π/(4θ)⌋ = 2",
        "P = sin²(5θ) ≈ 0.945",
      ],
      result: "Two rounds give about 94.5% success. Classically, random guessing would need about 8 tries on average.",
    },
  ],
  practice: [
    { q: "If a is unknown, how can you avoid overshooting?", a: "Randomise the number of rounds and grow the range (BBHT), or use fixed-point amplification." },
    { q: "Roughly how many rounds for a = 10⁻⁴?", a: "About (π/4) × 100 ≈ 78." },
    { q: "What two operations make one round?", a: "A reflection that flips the sign of good states, and a reflection about A|0⟩." },
    { q: "Why can't you just keep iterating?", a: "Each round is a rotation; past the target the success probability decreases." },
    { q: "What does amplitude estimation estimate?", a: "The success probability a itself, with quadratically fewer queries than sampling." },
    { q: "Is Grover's search a case of amplitude amplification?", a: "Yes, with A = Hadamards and a = M/N." },
  ],
  tryIt: [
    { label: "Grover's Algorithm Lab: watch the marked amplitude grow and overshoot", href: "/grovers-builder" },
    { label: "Amplitude Estimation Lab", href: "/amplitude-estimation-lab" },
    { label: "Grover search calculator", href: "/calculators/grover-search-calculator" },
    { label: "Algorithm: Grover's algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Algorithm: quantum amplitude estimation", href: "/algorithms/quantum-amplitude-estimation" },
  ],
  sources: [
    { label: "G. Brassard, P. Høyer, M. Mosca and A. Tapp, “Quantum amplitude amplification and estimation”, arXiv:quant-ph/0005055 (2000)", note: "Opened 12 Dec 2026. If an algorithm succeeds with probability a, amplitude amplification finds a good outcome with about 1/√a uses of the algorithm and its inverse, against about 1/a repetitions classically; also gives amplitude estimation and quantum counting.", href: "https://arxiv.org/abs/quant-ph/0005055" },
    { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search”, arXiv:quant-ph/9605043 (1996)", note: "Opened 11 Dec 2026. Finds a marked item among N in about √N steps by adjusting phases so that correct answers add and wrong ones cancel.", href: "https://arxiv.org/abs/quant-ph/9605043" },
    { label: "T. J. Yoder, G. H. Low and I. L. Chuang, “Fixed-point quantum search with an optimal number of queries”, arXiv:1409.3305 (Physical Review Letters 113, 210501, 2014)", note: "Opened 12 Dec 2026. Describes the ‘soufflé problem’ of ordinary amplitude amplification (too few rounds undercook, too many overcook), and gives a fixed-point method that keeps the quadratic speedup: L = O(log(2/δ)/√λ) queries.", href: "https://arxiv.org/abs/1409.3305" },
    { label: "M. Boyer, G. Brassard, P. Høyer and A. Tapp, “Tight bounds on quantum searching”, arXiv:quant-ph/9605034", note: "Opened 12 Dec 2026. Gives a search algorithm that works even when the number of solutions is not known in advance.", href: "https://arxiv.org/abs/quant-ph/9605034" },
    { label: "QuantumAtlas worked-example check", note: "All probabilities recomputed in NumPy on 8 December 2026." },
  ],
};
