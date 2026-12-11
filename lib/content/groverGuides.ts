export const GROVER_REVIEWED = "December 2026";

export type GSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  success?: { n: number; M: number; maxK: number };
  scale?: boolean;
  callout?: string;
};

export type GroverGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: GSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search” (1996)", note: "The original paper, from Bell Labs.", href: "/research/grover-database-search-1996" },
  { label: "C. Bennett, E. Bernstein, G. Brassard, U. Vazirani, “Strengths and weaknesses of quantum computing” (1997)", note: "Shows that no quantum algorithm can search an unstructured list in much fewer than √N queries." },
  { label: "M. Boyer, G. Brassard, P. Høyer, A. Tapp, “Tight bounds on quantum searching” (1996/1998)", note: "Exact success formula, and how to search when the number of solutions is unknown." },
  { label: "G. Brassard, P. Høyer, M. Mosca, A. Tapp, “Quantum amplitude amplification and estimation” (2002)", note: "The generalisation of Grover’s idea to any algorithm.", href: "/research/brassard-amplitude-amplification-estimation-2002" },
  { label: "R. Babbush et al., “Focus beyond quadratic speedups for error-corrected quantum advantage” (2021)", note: "Why a quadratic speedup is hard to turn into a practical win.", href: "/research/babbush-beyond-quadratic-speedups-2021" },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 6", note: "The standard textbook treatment." },
];

export const guides: GroverGuide[] = [
  {
    slug: "how-grovers-algorithm-works",
    title: "How Grover’s algorithm works, step by step",
    summary: "The whole algorithm in plain words: superposition, an oracle that marks the answer, a reflection that boosts it, and a measurement.",
    minutes: 9,
    sections: [
      {
        h: "The problem Grover solves",
        p: [
          "Suppose you have N possible answers and a checker that can say yes or no to any one of them. You have no clue which answer is correct and no structure to exploit, such as a sorted list. A classical computer has to try candidates one by one. On average it needs about N/2 checks to find a single correct answer, and in the worst case it needs close to N.",
          "Grover’s algorithm, published by Lov Grover in 1996, finds a correct answer with about (π/4)·√N checks. For a million candidates that is roughly 800 checks instead of 500,000. It is a quadratic speedup: the number of steps is the square root of the classical number.",
        ],
        callout: "The algorithm never looks inside a list. It only needs a checker that it can run on a superposition of candidates. That checker is called the oracle.",
      },
      {
        h: "The ingredients",
        list: [
          "n qubits, which give N = 2ⁿ basis states. Each basis state is one candidate answer.",
          "An oracle that flips the sign of the amplitude of every correct answer and leaves the others alone.",
          "A diffusion step, also called inversion about the mean, that reflects every amplitude about the average amplitude.",
          "A measurement at the end that reads the n qubits and returns one candidate.",
        ],
      },
      {
        h: "Step 1: start with every candidate equally likely",
        p: [
          "All qubits start in |0…0⟩. A Hadamard gate on every qubit turns that into an equal superposition. Every one of the N basis states now has amplitude 1/√N, so each would be measured with probability 1/N.",
          "Nothing has been learned yet. If you measured now you would get a random candidate, exactly like guessing.",
        ],
      },
      {
        h: "Step 2: the oracle marks the answer with a minus sign",
        p: [
          "The oracle multiplies the amplitude of each correct answer by −1. Look at the Amplitudes view in the lab above after the oracle step: the marked bar drops below zero while all the others stay put.",
          "This is important to understand. A minus sign does not change a probability, because probabilities are squares of amplitudes. If you measured right after the oracle, you would still get every candidate with probability 1/N. The information is stored in the phase, and the next step turns it into a probability.",
        ],
      },
      {
        h: "Step 3: diffusion turns the minus sign into extra probability",
        p: [
          "Diffusion replaces every amplitude a by 2·mean − a, where mean is the average of all the amplitudes. The marked item’s amplitude is negative, so it sits far below the mean. Reflecting it about the mean sends it far above the mean. Every other amplitude was just a little above the mean, so reflection sends each of them slightly below the mean.",
          "The result is that one amplitude grows and the others shrink. The lab’s mean line shows the reflection directly. In terms of gates, diffusion is H on all qubits, X on all qubits, a multi-controlled Z, X on all qubits, and H on all qubits.",
        ],
        formula: ["a → 2·mean − a", "mean = (sum of all amplitudes) / N"],
      },
      {
        h: "Step 4: repeat the pair about √N times",
        p: [
          "One oracle plus one diffusion is called a Grover iteration. Each iteration raises the marked amplitude by a roughly fixed amount, so after about (π/4)·√N iterations the marked state holds almost all the probability.",
          "When N is 4 and one item is marked, a single iteration gives exactly probability 1. For larger N the success probability climbs close to 1 but is rarely exactly 1. The lab shows the exact number.",
        ],
      },
      {
        h: "Step 5: measure",
        p: [
          "Measure all n qubits. With high probability you read the marked item. Because the check is cheap, you can run the checker once classically on the result. If it fails, run the algorithm again.",
          "Do not iterate longer than the recommended number. Grover’s algorithm overshoots: past the best point the success probability falls again. The guide on iteration counts shows this with real numbers.",
        ],
      },
      {
        h: "A worked example with 8 items",
        p: [
          "Take n = 3, so N = 8, and mark the item 101. The starting amplitude of every item is 1/√8, about 0.354. The oracle makes the marked one −0.354. The mean of all eight amplitudes is (7 × 0.354 − 0.354)/8, about 0.265.",
          "Diffusion sends each amplitude a to 2 × 0.265 − a. The marked item goes to about 0.884 and each of the seven others to about 0.177. The marked probability is 0.884², about 78 percent, after one iteration. A second iteration lifts it to about 94.5 percent, which is the best possible for N = 8. Check both numbers in the success table and in the lab.",
        ],
      },
    ],
    tryIt: [{ label: "Open the interactive lab", href: "/grovers-builder" }, { label: "Open the same circuit in the Circuit Builder", href: "/circuit-builder/examples#grover-two-qubits" }],
    faq: [
      { q: "Does Grover’s algorithm check all items at once?", a: "No. It prepares a superposition of all candidates, but a measurement returns only one. The speedup comes from interference that makes the right answer more likely, not from reading all the results." },
      { q: "Why is the oracle phase flip enough?", a: "Because diffusion compares every amplitude with the average. A negative amplitude lies far from the average, so reflecting it moves it far in the positive direction." },
    ],
    related: ["the-geometry-of-grover", "how-many-iterations"],
  },
  {
    slug: "the-geometry-of-grover",
    title: "The geometry of Grover: why each iteration is a rotation",
    summary: "Grover’s algorithm moves a state vector around a plane by a fixed angle each time. Seeing that picture explains the √N count and the overshoot.",
    minutes: 8,
    sections: [
      {
        h: "Two directions are enough",
        p: [
          "Group the candidates into two sets: the M correct answers and the N − M wrong ones. Let |good⟩ be the equal superposition of all correct answers and |bad⟩ the equal superposition of all wrong ones. These two directions are perpendicular, and the whole algorithm happens in the plane they span.",
          "The starting state, an equal superposition of everything, is a mix of the two: cos θ·|bad⟩ + sin θ·|good⟩, where sin θ = √(M/N). For one correct answer among a million, θ is tiny, about 0.001 radians. The state starts almost perfectly along |bad⟩.",
        ],
        formula: ["sin θ = √(M / N)", "start state = cos θ·|bad⟩ + sin θ·|good⟩"],
      },
      {
        h: "The oracle is a reflection",
        p: [
          "Flipping the sign of the good part, and leaving the bad part alone, is a reflection of the plane across the |bad⟩ axis. The state moves from angle θ above the bad axis to angle θ below it.",
        ],
      },
      {
        h: "Diffusion is a second reflection",
        p: [
          "Reflecting every amplitude about the mean is a reflection across the starting state itself. Two reflections in a row make a rotation. The rotation angle is twice the angle between the two mirror lines, which is 2θ.",
          "So each Grover iteration rotates the state by 2θ towards |good⟩. After k iterations the state sits at angle (2k + 1)θ from the bad axis.",
        ],
        formula: ["after k iterations: angle = (2k + 1)·θ", "P(success) = sin²((2k + 1)·θ)"],
      },
      {
        h: "Where √N comes from",
        p: [
          "We want the state to reach angle π/2, which is purely |good⟩. Each step covers 2θ and θ ≈ √(M/N) for small θ, so the number of steps is about (π/2)/(2θ) = π/(4θ) ≈ (π/4)·√(N/M).",
          "That is the whole story of the quadratic speedup. Each step moves a fixed distance, and the distance to travel is a quarter turn. A classical search can only add a little probability per query, so it needs about N/M queries.",
        ],
      },
      {
        h: "Why overshoot happens",
        p: [
          "A rotation does not stop at the target. If you keep applying iterations, the state passes π/2 and swings back towards |bad⟩. The success probability follows a sine wave in the iteration count. This is why Grover’s algorithm needs a good estimate of how many solutions exist.",
          "The Success curve in the lab draws this wave. Slide the iteration count past the marked optimum and watch the probability drop.",
        ],
      },
      {
        h: "Checking the formula",
        success: { n: 3, M: 1, maxK: 5 },
        p: ["The table above is generated by the same code that runs the lab. For N = 8 and one marked item, θ = arcsin(1/√8) ≈ 0.3614 radians. The best iteration count is 2, with success about 94.5 percent. A third iteration rotates the state past the target and the probability falls to about 33 percent."],
      },
    ],
    tryIt: [{ label: "See the Success curve in the lab", href: "/grovers-builder" }, { label: "Learn: interference, visually", href: "/learn/interference-visual" }],
    faq: [
      { q: "Is the state ever outside the two-dimensional plane?", a: "No. Because the oracle and diffusion treat all good items alike and all bad items alike, the state stays in the plane spanned by |good⟩ and |bad⟩ at every step. That is why the lab can compute huge cases exactly." },
      { q: "Why twice the angle?", a: "Two reflections compose into a rotation by twice the angle between their mirror lines." },
    ],
    related: ["how-many-iterations", "multiple-solutions"],
  },
  {
    slug: "how-many-iterations",
    title: "How many Grover iterations should you run?",
    summary: "The best count, why more is not better, and what to do when you do not know how many answers exist.",
    minutes: 8,
    sections: [
      {
        h: "The formula",
        p: ["With N items and M correct answers, the best number of iterations is the whole number nearest to π/(4θ) − 1/2, where θ = arcsin(√(M/N)). For M much smaller than N this is close to (π/4)·√(N/M)."],
        formula: ["k ≈ π / (4θ) − 1/2", "k ≈ (π/4)·√(N/M) when M ≪ N"],
      },
      {
        h: "Success probability for small searches",
        p: ["The success table is computed from the exact formula. Notice that N = 4 reaches 100 percent after one iteration, N = 8 never reaches 100 percent, and the probability always falls after the optimum."],
        success: { n: 2, M: 1, maxK: 4 },
      },
      { h: "Eight items", success: { n: 3, M: 1, maxK: 5 } },
      { h: "Sixteen items", success: { n: 4, M: 1, maxK: 6 } },
      {
        h: "What happens at larger sizes",
        p: [
          "As N grows, the best success probability gets closer to 1, because each rotation step is smaller and the state can land closer to the target. For one correct answer among about a million items (2²⁰ = 1,048,576), the best iteration count is 804 and the success probability is within a fraction of a percent of 100. You can check this in the scale table in the lab.",
        ],
      },
      {
        h: "When you do not know how many answers there are",
        p: [
          "In real problems you often do not know M. If you guess too many iterations you overshoot. Boyer, Brassard, Høyer and Tapp showed a simple fix in 1996: run the algorithm with a randomly chosen number of iterations, drawn from a range that grows geometrically between rounds. The expected number of oracle calls stays on the order of √(N/M) even though M is unknown.",
          "There is also a quantum counting method, based on phase estimation, that estimates M first. It costs additional √N-type effort, so the randomised method is often simpler.",
        ],
        callout: "The exact constants in these methods depend on the variant used. Check the original papers before relying on a specific number.",
      },
      {
        h: "A practical recipe",
        list: [
          "If you know M, use the formula and run the optimal count once.",
          "If you know a rough range for M, run a few rounds with different counts and check each result with the classical checker.",
          "If you know nothing, use the randomised schedule from Boyer et al.",
          "Always verify the output with the checker, because a measurement is a sample and not a proof.",
        ],
      },
    ],
    tryIt: [{ label: "Slide the iteration count in the lab", href: "/grovers-builder" }, { label: "Grover search calculator", href: "/calculators/grover-search-calculator" }],
    faq: [
      { q: "Can I run just one extra iteration to be safe?", a: "No. Past the optimum the probability falls. For N = 8 the third iteration drops success from about 94.5 percent to about 33 percent." },
      { q: "Does Grover ever give exactly 100 percent?", a: "Only in special cases, such as N = 4 with one answer, or when the angle works out evenly. Variants with an adjusted final rotation can make it exact, at the cost of a more complex circuit." },
    ],
    related: ["multiple-solutions", "grover-vs-classical-search"],
  },
  {
    slug: "multiple-solutions",
    title: "Grover with more than one correct answer",
    summary: "What changes when several items are marked: a bigger starting angle, fewer iterations, and a trap when half the items are correct.",
    minutes: 6,
    sections: [
      {
        h: "More answers mean a bigger angle",
        p: [
          "With M marked items the starting angle is θ = arcsin(√(M/N)), which is larger than for a single item. A larger angle means each iteration covers more ground, but the quarter turn is the same, so fewer iterations are needed. The optimal count falls from about (π/4)√N to about (π/4)√(N/M).",
          "The measurement returns one of the marked items, and each marked item is equally likely. If you need all of them, you must repeat the run and collect different answers.",
        ],
      },
      {
        h: "Four items, two of them marked",
        success: { n: 2, M: 2, maxK: 3 },
        p: ["Here θ = 45° (π/4). Zero iterations already give 50 percent, because half the items are correct. One iteration gives 50 percent again. The state rotates by 90 degrees and lands on the mirror image. Grover’s algorithm cannot help when exactly half the items are correct, because the rotation lands the state where it began."],
      },
      {
        h: "Eight items, four marked",
        success: { n: 3, M: 4, maxK: 3 },
        p: ["This is the same trap as above on a larger search space. The lab will tell you when you are in this situation."],
      },
      {
        h: "The fix",
        p: [
          "If M is N/2 or more, a classical guess already succeeds half the time or more, so no quantum help is needed. If you want to use the algorithm anyway, a common trick is to add one extra qubit that doubles the search space while keeping M fixed. The solution fraction becomes M/(2N), the angle is smaller, and the algorithm works normally.",
        ],
      },
      {
        h: "Example: M = N/4",
        success: { n: 4, M: 4, maxK: 3 },
        p: ["When exactly a quarter of the items are marked, θ = 30° and one iteration gives exactly 100 percent. This is the same arithmetic as the N = 4 case with one answer."],
      },
    ],
    tryIt: [{ label: "Mark several items in the lab", href: "/grovers-builder" }],
    faq: [
      { q: "Does the algorithm return all the marked items?", a: "No. Each run returns one marked item, chosen at random. You need several runs to collect several." },
      { q: "What if I mark every item?", a: "The oracle then flips the sign of everything, which is a global phase with no effect. Every measurement result is correct, so no algorithm is needed." },
    ],
    related: ["how-many-iterations", "building-the-oracle"],
  },
  {
    slug: "building-the-oracle",
    title: "Building the oracle: the part that decides the real cost",
    summary: "How a yes/no checker becomes a phase flip, how the circuit marks a bitstring, and why oracle cost matters more than the iteration count.",
    minutes: 9,
    sections: [
      {
        h: "From a checker to a phase oracle",
        p: [
          "You start with a classical function f(x) that returns 1 for a correct answer and 0 otherwise, such as “does this assignment satisfy the formula” or “does this key decrypt the message to readable text”. Turning f into a reversible quantum circuit is mechanical: every classical circuit can be rewritten with reversible gates such as the Toffoli gate.",
          "The reversible circuit computes f(x) into a spare helper qubit. If the helper is prepared in the minus state, the computation produces a phase of (−1)^f(x) on the input instead of changing the helper. This is called phase kickback, and it is the same trick used in Deutsch–Jozsa and Bernstein–Vazirani. The helper is then uncomputed so that it does not stay entangled with the rest.",
        ],
      },
      {
        h: "Marking a known bitstring",
        p: [
          "In this site’s lab the marked items are fixed in advance, so the oracle is simple. A multi-controlled Z gate flips the sign of the single state |11…1⟩. To mark another bitstring, sandwich the gate between X gates on every qubit where the target has a 0. Those X gates temporarily turn the target into |11…1⟩.",
          "For n = 3 and target 101, the oracle is: X on qubit 1, then a controlled-controlled-Z across all three qubits, then X on qubit 1 again. The controlled-controlled-Z is built from H on the last qubit, a Toffoli gate and H again.",
        ],
        list: ["Target 111: no X gates are needed.", "Target 000: X on every qubit before and after.", "Several targets: apply this sandwich once for each marked item."],
        callout: "A fixed oracle like this “knows” the answer, so it is only a teaching device. In a real search the oracle is a checker circuit that does not know the answer.",
      },
      {
        h: "The diffusion operator as a circuit",
        p: [
          "Diffusion is a reflection about the uniform state. In circuit form: H on every qubit, X on every qubit, a multi-controlled Z, X on every qubit, H on every qubit. The middle part reflects about |0…0⟩ and the surrounding H gates move that reflection onto the uniform state.",
        ],
      },
      {
        h: "What the circuit costs",
        p: [
          "A multi-controlled Z on n qubits can be built from O(n) Toffoli-type gates if extra helper qubits are available, and from more gates if none are. In the Circuit Builder you can build the three-qubit version yourself and read off its depth. The number of two-qubit gates is the number that tends to set the error on real hardware.",
          "For a real problem, the oracle is the expensive part. It might evaluate a hash function, a cipher or a satisfiability formula, and it must run once per iteration, forward and then backward to clean up. The total cost is roughly (number of iterations) × (cost of the oracle). This is why a √N speedup in query count does not automatically translate into a √N speedup in time.",
        ],
      },
      {
        h: "Checking an oracle before trusting it",
        list: [
          "Run it on a single basis state and confirm it flips the sign only for marked items.",
          "In the Circuit Builder, use the State vector tab to read off the sign of each amplitude after the oracle.",
          "Check that the helper qubits return to |0⟩, otherwise they stay entangled and spoil the interference.",
        ],
      },
    ],
    tryIt: [{ label: "Open the Grover circuit in the Circuit Builder", href: "/circuit-builder/examples#grover-two-qubits" }, { label: "Dictionary: quantum oracle", href: "/dictionary/quantum-oracle" }, { label: "Dictionary: ancilla qubit", href: "/dictionary/ancilla-qubit" }],
    faq: [
      { q: "Does the oracle know the answer?", a: "In a real application it does not. It only checks a candidate. In demonstrations like the lab, the oracle is built from the known answer for teaching." },
      { q: "Why must helper qubits be returned to |0⟩?", a: "If they hold information about the candidate, they become entangled with it and the interference that boosts the answer no longer works." },
    ],
    related: ["the-geometry-of-grover", "real-world-limits-of-grover"],
  },
  {
    slug: "grover-vs-classical-search",
    title: "Grover versus classical search: the numbers",
    summary: "Query counts side by side from a thousand items to a trillion, why the speedup is only quadratic, and why that is provably the best possible.",
    minutes: 7,
    sections: [
      {
        h: "Counting queries",
        p: [
          "A query is one call to the checker. A classical search that tries candidates without repeating needs, on average, (N + 1)/(M + 1) queries to find one of M correct answers among N, and N − M queries to be certain. Grover needs about (π/4)·√(N/M).",
          "The table below is calculated on the page from these formulas. The quantum column assumes one correct answer and one oracle call per iteration, and it ignores the cost of building the oracle.",
        ],
        scale: true,
      },
      {
        h: "The gap grows with size",
        p: [
          "At a thousand items the saving is modest: a classical search needs about 500 checks on average and Grover needs about 25. At a trillion items classical search needs about 500 billion checks and Grover about 800 thousand. The ratio is roughly √N/1.6.",
        ],
      },
      {
        h: "Why it is only quadratic",
        p: [
          "In 1997 Bennett, Bernstein, Brassard and Vazirani proved that any quantum algorithm for unstructured search needs on the order of √N queries. So Grover’s algorithm is optimal, not just a first attempt. This also shows that quantum computers cannot solve NP-complete problems by brute force in polynomial time using this method, which is a common misreading.",
          "An exponential speedup, like the one in Shor’s algorithm, comes from exploiting structure in the problem. Search without structure has none to exploit.",
        ],
      },
      {
        h: "Quadratic is still useful, in theory",
        p: [
          "Many hard problems can be phrased as a search over candidate solutions, including satisfiability, scheduling and key recovery. A square-root saving on exponential work is meaningful in principle: a problem needing 2¹²⁸ checks classically would need about 2⁶⁴ Grover iterations. Whether that is practical depends on the machine, as the next guide explains.",
        ],
      },
    ],
    tryIt: [{ label: "Scale table in the lab", href: "/grovers-builder" }, { label: "Grover search calculator", href: "/calculators/grover-search-calculator" }, { label: "Algorithm: Grover’s algorithm", href: "/algorithms/grovers-algorithm" }],
    faq: [
      { q: "Is the quantum speedup exponential?", a: "No. It is quadratic, and it is provably the best possible for unstructured search." },
      { q: "Could a smarter quantum algorithm beat √N?", a: "Not for completely unstructured search. If the problem has structure, other algorithms may do better, and that is where most research effort goes." },
    ],
    related: ["real-world-limits-of-grover", "common-grover-mistakes"],
  },
  {
    slug: "real-world-limits-of-grover",
    title: "Real-world limits: when Grover’s speedup does not pay off",
    summary: "Oracle cost, error correction, parallel classical hardware and the memory problem, in plain language.",
    minutes: 8,
    sections: [
      {
        h: "The speedup is in queries, not seconds",
        p: [
          "Counting queries is clean mathematics, but a user cares about time and cost. A quantum computer’s operations are much slower and more error-prone than a classical processor’s, and the oracle can be a large circuit. A speedup of √N in queries can disappear if each quantum query costs far more than each classical one.",
        ],
      },
      {
        h: "Grover iterations cannot be parallelised well",
        p: [
          "The iterations are strictly sequential, because each one needs the state produced by the last. A classical search, by contrast, splits across thousands of processors almost perfectly. Dividing the search among P classical machines cuts the time by P, while splitting Grover across P quantum machines only cuts the time by about √P. Analyses of this effect are part of why researchers such as Babbush and colleagues argue that a quadratic speedup alone is a weak basis for practical advantage once error correction is taken into account.",
        ],
        callout: "Read the 2021 paper by Babbush et al. on the site’s research pages for the detailed argument and its assumptions.",
      },
      {
        h: "Error correction overhead",
        p: [
          "A long Grover run needs many sequential gates, and noise accumulates. At useful sizes the circuit would need fault-tolerant, error-corrected qubits, where each logical qubit is built from many physical qubits and each logical gate takes many physical operations. The overhead multiplies the cost of every iteration.",
          "The noise slider in the lab shows the simplest version of this problem: with even a small error per iteration, the success probability slides towards plain guessing as the iteration count grows.",
        ],
      },
      {
        h: "The “quantum database search” myth",
        p: [
          "The original paper called the problem database search, and the name stuck. In practice a database already has indexes, and a classical lookup takes logarithmic time or less. Loading a large classical dataset into a quantum state would need a quantum random-access memory, or QRAM, and building one at scale is an open engineering problem. For most databases, Grover’s algorithm is not the right tool.",
        ],
      },
      {
        h: "Cryptography",
        p: [
          "Key search is the best-known target. A 128-bit key has 2¹²⁸ possibilities. Grover’s algorithm would need about 2⁶⁴ iterations, each running a full cipher circuit, strictly one after another. This is why guidance on long-term protection often favours 256-bit symmetric keys, which leave a very large margin even against Grover. Check current guidance from standards bodies such as NIST before relying on a specific recommendation.",
          "This is a very different threat from Shor’s algorithm, which breaks widely used public-key schemes outright. See the site’s guide on the quantum threat for the comparison.",
        ],
      },
      {
        h: "Where Grover’s idea is most useful",
        list: [
          "As a component: amplitude amplification generalises the idea and appears inside quantum counting, Monte Carlo estimation and optimisation routines.",
          "As a teaching tool: it is the clearest example of how interference can be engineered.",
          "As a benchmark: small Grover circuits are used to test devices, because the correct answer is known.",
        ],
      },
    ],
    tryIt: [{ label: "Try the noise slider in the lab", href: "/grovers-builder" }, { label: "Dictionary: fault tolerance", href: "/dictionary/fault-tolerance" }, { label: "Quantum vs blockchain: threat checker", href: "/quantum-vs-blockchain" }],
    faq: [
      { q: "Does Grover’s algorithm break encryption?", a: "It weakens symmetric ciphers by roughly halving the key length in bits, which longer keys can offset. It does not break them the way Shor’s algorithm breaks RSA." },
      { q: "Will Grover’s algorithm speed up my database?", a: "Almost certainly not. Real databases use indexes, and loading data into a quantum computer is itself a hard unsolved problem." },
    ],
    related: ["grover-vs-classical-search", "common-grover-mistakes"],
  },
  {
    slug: "common-grover-mistakes",
    title: "Seven common mistakes about Grover’s algorithm",
    summary: "The misunderstandings that show up again and again, and the correct picture for each.",
    minutes: 5,
    sections: [
      {
        h: "1. “It tries every answer at the same time and picks the right one”",
        p: ["It prepares a superposition of every answer, but a measurement returns one. The algorithm works by interference, which raises the probability of correct answers before you measure."],
      },
      {
        h: "2. “More iterations means a better answer”",
        p: ["The success probability rises and then falls like a sine wave. Past the optimum, each iteration pushes the state past the target."],
      },
      {
        h: "3. “It gives an exponential speedup”",
        p: ["The speedup is quadratic and is provably the best possible for unstructured search."],
      },
      {
        h: "4. “It can search my database”",
        p: ["It needs a checker it can run on a superposition, and a way to load data into quantum memory. Neither is available for ordinary databases at useful scale."],
      },
      {
        h: "5. “The oracle tells the algorithm the answer”",
        p: ["In real use the oracle only checks candidates. In demos, the oracle is built from a known answer so that you can see the mechanism."],
      },
      {
        h: "6. “If I run it once and get the wrong answer, the algorithm is broken”",
        p: ["It is probabilistic. Verify the result with the checker and repeat if needed. Even with ideal gates, success is often below 100 percent."],
      },
      {
        h: "7. “It breaks all encryption”",
        p: ["It reduces the effective strength of symmetric keys and hash preimage resistance by roughly a square root. Doubling key length restores the margin. Public-key schemes face a different and more serious threat from Shor’s algorithm."],
      },
    ],
    tryIt: [{ label: "See mistake 2 in the lab", href: "/grovers-builder" }, { label: "Common beginner mistakes", href: "/learn/common-beginner-mistakes" }],
    faq: [
      { q: "Where can I read the original paper’s abstract?", a: "See the site’s research page for Grover’s 1996 paper." },
    ],
    related: ["how-grovers-algorithm-works", "real-world-limits-of-grover"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
