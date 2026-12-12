import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed in Python on 8 Dec 2026.
export const groversAlgorithm: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Search with a square-root number of checks",
      p: [
        "Grover's algorithm finds an input that passes a test, among N possible inputs, using about (π/4)√N calls to the test instead of the roughly N/2 a classical search needs on average. Lov Grover published it in 1996. The test, called the oracle, can be any yes/no check that can be written as a reversible circuit: “is this key the right one?”, “does this assignment satisfy every clause?”, “is this the item with this label?”.",
        "The speedup is quadratic, not exponential, and it is provably the best possible for unstructured search: Bennett, Bernstein, Brassard and Vazirani showed that, relative to a random oracle, no quantum algorithm can do it in fewer than order √N oracle calls. That single fact shapes most practical judgements about Grover's algorithm, including its effect on cryptography.",
        "The QuantumAtlas algorithm page, lesson and labs cover the circuit and the N = 4 case. This entry uses N = 32, looks at what happens when you run too many iterations or do not know how many answers there are, and explains why the square-root speedup shrinks in practice.",
      ],
      formula: [
        "start angle:  sin θ = √(M/N)  (M marked items out of N)",
        "after k iterations:  P(success) = sin²((2k + 1)θ)",
        "best k ≈ π/(4θ) − ½ ≈ (π/4)√(N/M)",
      ],
    },
    {
      h: "One iteration, two reflections",
      p: [
        "Each Grover iteration has two parts. The oracle flips the sign of the amplitude of every marked input. The diffusion step then reflects every amplitude about the average amplitude. Two reflections make a rotation, and the state turns by 2θ towards the marked items each time. Because the progress is a rotation, running past the optimum turns the state away again: success probability rises, peaks, falls and rises again in a periodic pattern. Knowing when to stop matters as much as the iterations themselves.",
      ],
    },
    {
      h: "Why the practical speedup is smaller",
      table: {
        head: ["Factor", "Effect"],
        rows: [
          ["Iterations must run in sequence", "Splitting the search across K machines gives each a space of N/K, so total time falls only by √K, not K"],
          ["Oracle cost", "Each oracle call is a whole reversible circuit; for a cipher it is a full encryption, implemented fault-tolerantly"],
          ["Error correction overhead", "Logical gates are microseconds, not the nanoseconds of classical hardware, which eats much of the √N gain"],
          ["Classical competition", "Classical hardware searches in parallel at very high speed; the break-even size is large"],
        ],
        caption: "Analyses of AES under Grover's algorithm conclude that AES-128 remains hard in practice and AES-256 gives a wide margin (see the lab guides and calculators).",
      },
    },
    {
      h: "Where it is used",
      list: [
        "As a subroutine: amplitude amplification, the general form of Grover's idea, speeds up any procedure that succeeds with probability p from about 1/p repetitions to about 1/√p.",
        "In quantum counting and amplitude estimation, which combine Grover iterations with phase estimation.",
        "In minimum finding, collision finding and some graph algorithms, each with its own quadratic or smaller speedup.",
        "In cryptographic security estimates, as the reason symmetric key lengths are doubled for long-term security.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Searching 32 items",
      setup: "N = 32, one marked item. sin θ = 1/√32, so θ ≈ 0.1777 rad (10.2°).",
      steps: [
        "Best k: π/(4θ) − ½ ≈ 3.92, so k = 4",
        "P(success) = sin²(9θ) ≈ 0.9992",
        "Classical: on average 16 checks to find it",
      ],
      result: "Four oracle calls give almost certain success. The square-root advantage is already visible at this size, although a classical computer would of course finish 16 checks faster.",
    },
    {
      title: "Running too long",
      setup: "Same N = 32. Compute P(success) for k = 0 to 9.",
      steps: [
        "k = 0, 1, 2, 3, 4: 0.031, 0.258, 0.602, 0.897, 0.999",
        "k = 5, 6, 7, 8, 9: 0.860, 0.546, 0.210, 0.014, 0.054",
        "At k = 8 the success chance is lower than guessing at random",
      ],
      result: "Grover's algorithm overshoots. Doubling the iterations “for safety” can destroy the answer, which is why the number of marked items must be known or estimated.",
    },
    {
      title: "Several marked items",
      setup: "N = 64 with M = 3 marked items.",
      steps: [
        "sin θ = √(3/64), θ ≈ 0.2182 rad",
        "Best k: π/(4θ) − ½ ≈ 3.10, so k = 3",
        "P(success) = sin²(7θ) ≈ 0.998",
      ],
      result: "With more solutions, fewer iterations are needed: about (π/4)√(N/M). If M is unknown, randomised schedules or quantum counting choose k without overshooting badly.",
    },
  ],
  practice: [
    { q: "About how many oracle calls does Grover's algorithm need for N = 1,024 and one marked item?", a: "About (π/4) × 32 ≈ 25." },
    { q: "Why can running more iterations reduce the success probability?", a: "Each iteration is a rotation; past the target, the state rotates away from it." },
    { q: "Can any quantum algorithm search an unstructured list in fewer than order √N queries?", a: "No. This lower bound is proven." },
    { q: "Splitting a Grover search over 100 machines speeds it up by about what factor?", a: "About √100 = 10." },
    { q: "What is the general technique behind Grover's algorithm called?", a: "Amplitude amplification." },
  ],
  tryIt: [
    { label: "Algorithm: Grover's algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Lesson: Grover's algorithm", href: "/learn/grovers-algorithm" },
    { label: "Grover Attack Lab", href: "/grover-attack-lab" },
    { label: "Grover search calculator", href: "/calculators/grover-search-calculator" },
    { label: "Quadratic speedup break-even calculator", href: "/calculators/quadratic-speedup-breakeven-calculator" },
  ],
  sources: [
    { label: "C. H. Bennett, E. Bernstein, G. Brassard and U. Vazirani, “Strengths and weaknesses of quantum computing”, arXiv:quant-ph/9701001 (DOI 10.1137/S0097539796300933, 1997)", note: "Opened 12 Dec 2026. Theorem 3.5: relative to a random oracle, NP is not contained in quantum time o(2^(n/2)), so searching N = 2ⁿ possibilities needs on the order of √N steps; the authors note the bound is tight because of Grover's algorithm.", href: "https://arxiv.org/abs/quant-ph/9701001" },
    { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search” (1996)", note: "", href: "/research/grover-database-search-1996" },
    { label: "G. Brassard, P. Høyer, M. Mosca and A. Tapp, “Quantum amplitude amplification and estimation” (2002)", note: "", href: "/research/brassard-amplitude-amplification-estimation-2002" },
    { label: "QuantumAtlas worked-example check", note: "Angles and probabilities recomputed in Python on 8 December 2026." },
  ],
};
