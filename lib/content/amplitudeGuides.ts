export const AMP_REVIEWED = "December 2026";

export type ASection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "grover" | "grid" | "estimate" | "compare" | "count";
};

export type AmpGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ASection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "G. Brassard, P. Høyer, M. Mosca and A. Tapp, “Quantum amplitude amplification and estimation” (2000, published 2002)", note: "Introduced amplitude estimation and quantum counting, and proved the error bound used in this lab.", href: "/research/brassard-amplitude-amplification-estimation-2002" },
  { label: "L. Grover, “A fast quantum mechanical algorithm for database search” (1996)", note: "The search algorithm whose iteration operator amplitude estimation analyses.", href: "/algorithms/grovers-algorithm" },
  { label: "A. Montanaro, “Quantum speedup of Monte Carlo methods” (2015)", note: "Shows how amplitude estimation gives a quadratic speedup for estimating means. Cited from memory." },
  { label: "P. Rebentrost, B. Gupt and T. Bromley, “Quantum computational finance: Monte Carlo pricing of financial derivatives” (2018)", note: "An application of quantum Monte Carlo to option pricing. Cited from memory." },
  { label: "Y. Suzuki et al., “Amplitude estimation without phase estimation” (2020)", note: "A variant that estimates the amplitude from measurements of Grover iterates, with no counting register. Cited from memory." },
  { label: "D. Grinko, J. Gacon, C. Zoufal and S. Woerner, “Iterative quantum amplitude estimation” (2021)", note: "Another variant using fewer qubits. Cited from memory." },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, section 6.3", note: "The textbook treatment of quantum counting." },
];

export const guides: AmpGuide[] = [
  {
    slug: "what-is-amplitude-estimation",
    title: "What is quantum amplitude estimation?",
    summary: "Amplitude estimation finds the chance that a quantum circuit gives a particular answer, using far fewer runs than repeating the circuit and counting. It is a quadratic speedup over sampling.",
    minutes: 9,
    sections: [
      {
        h: "The problem",
        p: [
          "Many tasks reduce to the same question: a procedure produces a good result with some unknown chance a, and we want to know a. How likely is a random point to land inside a shape? What is the average payoff of a financial instrument? What fraction of items satisfy a test? The usual answer is Monte Carlo: run the procedure many times and count the successes. To get the error down to ε you need about 1/ε² runs, because the error of an average of S samples shrinks only like 1/√S.",
          "Amplitude estimation, from Brassard, Høyer, Mosca and Tapp, gets the error down to about 1/N using N applications of a quantum operator. Reaching error ε then takes about 1/ε runs instead of 1/ε². That is a quadratic speedup, the same size as Grover’s search over classical search, and for the same underlying reason.",
        ],
      },
      {
        h: "What the quantum circuit provides",
        p: [
          "Suppose a quantum circuit prepares a state in which a chosen marked part has total squared amplitude a. Measuring would give a marked outcome with chance a. We are not allowed to look inside the circuit, but we can run it, and its inverse, and we can mark the good outcomes with an oracle. From these ingredients you can build the Grover operator, a repeatable step that rotates the state through a fixed angle related to a.",
          "The key point is that the rotation angle encodes a. If we could measure that angle precisely we would know a precisely. Phase estimation is exactly the tool for measuring a rotation angle, so the full method is: build the Grover operator, run phase estimation on it, and convert the phase it reports into an estimate of a.",
        ],
        formula: ["a = sin²(θ),    the Grover operator rotates by 2θ,    its eigenvalues are e^(±2iθ)"],
      },
      {
        h: "What you get",
        list: [
          "An estimate ã = sin²(πm/2^t) of a, where m is the outcome of the counting register and t is the number of counting qubits.",
          "A guarantee: with chance at least 8/π² (about 81 percent), the error is at most 2π√(a(1−a))/2^t + π²/2^(2t).",
          "A cost of 2^t − 1 applications of the Grover operator. Each added counting qubit doubles the cost and roughly halves the error.",
        ],
        p: [
          "The lab checks all three. For a = 0.3 and t = 6, it needs 63 applications, the bound is 0.0474, and the exact chance of landing within the bound is 93.5 percent. The textbook figure of 81 percent is a floor, and the lab’s tests found it reached, but never undercut, for the values of a tried: the smallest chance it found across 8 sizes and 199 values of a was 81.06 percent, which equals 8/π² to four digits.",
        ],
      },
      {
        h: "What you do not get",
        p: [
          "Amplitude estimation is not free. The circuit that prepares the state, the oracle, and their inverses all have to be run coherently, many times in one deep circuit. The cost counts those applications and does not include the cost of building each. A classical sample, by contrast, is a short circuit run many times, and the shallow circuits suit today’s noisy machines better. The speedup in the number of calls comes with a much greater demand on circuit depth, so the method is aimed at fault-tolerant machines, and the variants that avoid the counting register try to ease that demand.",
          "It also needs a state-preparation circuit that is cheaper than the problem it is meant to speed up. The gain is quadratic in the number of runs, so if each run is very expensive, the saving can still be large, but if building the circuit coherently is hard, it can vanish.",
        ],
        callout: "Amplitude estimation turns a rotation angle into a number. The rotation comes from Grover’s operator, and the reading comes from phase estimation.",
      },
    ],
    tryIt: [
      { label: "Lab, Estimate an amplitude tab: move a and t and watch the two peaks", href: "/amplitude-estimation-lab" },
      { label: "Algorithm page: Quantum amplitude estimation", href: "/algorithms/quantum-amplitude-estimation" },
      { label: "Lesson: Quantum amplitude estimation explained", href: "/learn/quantum-amplitude-estimation-explained" },
    ],
    faq: [
      { q: "What is the speedup?", a: "Error of about 1/N for N applications of the Grover operator, against 1/√N for N classical samples. Reaching a target error ε takes about 1/ε runs against 1/ε²." },
      { q: "Is it faster on today’s hardware?", a: "Not in practice. It needs deep coherent circuits that current noisy devices cannot run reliably. Variants aim to reduce the depth." },
      { q: "Who invented it?", a: "Brassard, Høyer, Mosca and Tapp, in a paper first circulated in 2000 and published in 2002." },
    ],
    related: ["the-grover-operator-as-a-rotation", "amplitude-estimation-circuit-and-distribution", "accuracy-and-the-quadratic-speedup"],
  },
  {
    slug: "the-grover-operator-as-a-rotation",
    title: "The Grover operator as a rotation",
    summary: "Each Grover iteration rotates the state by a fixed angle 2θ in a two-dimensional plane. Seeing this one picture explains search, counting and amplitude estimation.",
    minutes: 9,
    sections: [
      {
        h: "Two directions are enough",
        p: [
          "Start with N items, M of them marked. The uniform superposition over all items can be split into two parts: an equal superposition of the marked items, call it the good state, and an equal superposition of the unmarked ones, the bad state. Both are unit vectors, and they are perpendicular. The uniform state is a combination of the two: cos θ of the bad state plus sin θ of the good one, with sin²θ = M/N.",
          "So the whole state of the search lives in a flat plane with two axes, bad and good, and the starting state is a point at angle θ from the bad axis. The chance of finding a marked item is the squared length of the good component, sin²θ, which is M/N as expected.",
        ],
      },
      {
        h: "One iteration is a rotation by 2θ",
        p: [
          "A Grover iteration has two steps. First the oracle flips the sign of the good component, a reflection across the bad axis. Second the diffusion step reflects the state about the starting vector. Two reflections in a plane make a rotation, through twice the angle between the two mirror lines. The mirror lines are the bad axis and the starting state, which are θ apart, so the rotation is by 2θ.",
          "After k iterations the state is at angle (2k + 1)θ from the bad axis, and the chance of a marked result is sin²((2k + 1)θ). The best k is where the angle comes closest to 90 degrees, which is about π/(4θ) − ½ iterations. For one marked item among a million, θ is about 0.001 radians, and the best k is about 785.",
        ],
        formula: ["after k iterations:   angle = (2k + 1)θ,    P(marked) = sin²((2k + 1)θ)"],
      },
      {
        h: "The numbers for 1,024 items",
        p: [
          "The table lists four cases. With one marked item the angle θ is 1.79 degrees and the best k is 25, giving 99.95 percent. With 64 marked items θ is about 14.5 degrees and the best k is 3, giving 96.1 percent. The last column shows the cost of not knowing when to stop: three iterations past the best, the 64-item search falls to 2 percent, and the 16-item search to 47.5 percent. The rotation overshoots the good axis and turns away.",
        ],
        table: "grover",
      },
      {
        h: "Eigenvalues: why phase estimation can read the angle",
        p: [
          "A rotation by 2θ in a plane has two eigenvectors, which are complex combinations of the bad and good states, and eigenvalues e^(2iθ) and e^(−2iθ). The starting state is an equal-weight mix of the two eigenvectors. If we run phase estimation on the Grover operator with the starting state as input, we measure one of the two phases, ±θ/π (taking a full turn as 1), each with chance one half.",
          "That is the link to amplitude estimation. The counting register will show θ/π or 1 − θ/π, which are mirror images of one another around 0.5, and either one converts to the same a = sin²θ. This is why the lab’s outcome plots have two symmetric peaks at m and N − m.",
        ],
      },
      {
        h: "Why knowing M matters",
        p: [
          "If M is unknown, the best iteration count is unknown. Too few iterations leave the chance low, and too many overshoot. There are ways to search without knowing M, such as trying random iteration counts that grow in a geometric sequence, but a direct count of M is cleaner. That is quantum counting, which is amplitude estimation applied to the fraction M/N. A later guide covers it.",
        ],
        callout: "Grover search, counting and amplitude estimation are three uses of the same rotation. Search applies it, counting and estimation measure it.",
      },
    ],
    tryIt: [
      { label: "Lab, Grover rotation tab: slide k past the best value and watch the chance fall", href: "/amplitude-estimation-lab" },
      { label: "Grover Builder: the geometry of Grover", href: "/grovers-builder/the-geometry-of-grover" },
      { label: "Grover Builder: how many iterations", href: "/grovers-builder/how-many-iterations" },
    ],
    faq: [
      { q: "Why two reflections make a rotation?", a: "In a plane, reflecting across one line and then another rotates by twice the angle between the lines." },
      { q: "What if half the items are marked?", a: "Then θ is 45 degrees and the chance is 50 percent after zero iterations and 50 percent after one, so iterating cannot improve it. When a large fraction of items is marked, plain random sampling is already as good, which is why Grover search is aimed at small M/N." },
      { q: "Does the picture hold for any starting state?", a: "Yes, for any state preparation circuit. The plane is spanned by the good and bad parts of that state. The lab uses a uniform start for simplicity." },
    ],
    related: ["what-is-amplitude-estimation", "amplitude-estimation-circuit-and-distribution", "quantum-counting-explained"],
  },
  {
    slug: "amplitude-estimation-circuit-and-distribution",
    title: "The amplitude estimation circuit and its outcome distribution",
    summary: "Phase estimation on the Grover operator gives a closed-form distribution over counting outcomes. See the circuit, the two mirror-image peaks, and why a grid-aligned amplitude is read exactly.",
    minutes: 10,
    sections: [
      {
        h: "The circuit",
        list: [
          "Prepare t counting qubits in |0…0⟩ and the system register in the starting state, the state whose marked part has chance a.",
          "Apply a Hadamard to each counting qubit.",
          "For counting qubit j apply a controlled Grover operator raised to the power 2^j. The most significant counting qubit controls the largest power, 2^(t−1).",
          "Apply the inverse quantum Fourier transform to the counting register.",
          "Measure the counting register and get m. The estimate is sin²(πm/2^t).",
        ],
        p: [
          "This is phase estimation with the Grover operator as the unitary. The lab simulates it exactly: the system is the two-dimensional plane of the previous guide, each controlled power is a rotation by 2θ·2^j on that plane, and the inverse QFT is the exact circuit from the QFT lab. The same code gives the plots here, and the lab compares it with the closed form to a difference below 1e-12.",
        ],
      },
      {
        h: "The closed form",
        p: [
          "The starting state is an equal-weight mixture of the two Grover eigenvectors, with phases φ = θ/π and 1 − φ. Phase estimation on one eigenvector with phase φ gives outcome m with chance sin²(πNδ)/(N·sin πδ)², where δ = φ − m/N and N = 2^t. For our start state the two cases add with weight one half each:",
        ],
        formula: ["P(m)  =  ½ · P_φ(m)  +  ½ · P_(1−φ)(m),      φ = θ/π,   N = 2^t"],
      },
      {
        h: "Two peaks, one estimate",
        p: [
          "Because 1 − φ corresponds to N − m on the grid, the distribution is symmetric: P(m) = P(N − m). The estimate sin²(πm/N) is the same for m and N − m, because sin(π − x) = sin x. The lab merges the two outcomes in its estimate table. For a = 0.3 and t = 6, the best outcomes are m = 12 and m = 52, each with chance 44.25 percent, and the merged estimate 0.30866 has chance 88.49 percent.",
          "A separate NumPy program, using a different method (an explicit sum over the counting index and a matrix inverse Fourier transform), gives the same 44.25 percent for each of the two outcomes, so the lab’s circuit and closed form are confirmed independently.",
        ],
      },
      {
        h: "When a sits on the grid",
        p: [
          "If a = sin²(πm/N) for a whole number m, then φ is exactly m/N or its mirror image, and phase estimation returns it with certainty. The estimate is exact with chance 100 percent. The table shows four such values for t = 5. The exactly representable values of a bunch up near a = 0 and a = 1 and are furthest apart near a = 0.5, because sin² is flat near its ends and steepest in the middle.",
        ],
        table: "grid",
      },
      {
        h: "When a is off the grid",
        p: [
          "For a generic a the estimate is random, with the most likely outcomes clustered around the nearest grid points. The lab’s Estimate tab lists the six likeliest. The width of the cluster shrinks as t grows, so more counting qubits narrow the distribution. The expected error is not a smooth function of t: it depends on how close a sits to a grid point at that size. For a = 0.3 it is 1.05e-2 at t = 4, 1.32e-2 at t = 5 and 1.86e-2 at t = 6, rising a little before falling to 7.4e-3 at t = 8 and 3.5e-4 at t = 10. The bound gives the guarantee, and the actual numbers fluctuate within it.",
        ],
        table: "estimate",
      },
      {
        h: "Reading a result in practice",
        list: [
          "Take the most frequent outcome m from repeated runs and compute sin²(πm/2^t).",
          "Repeat the whole estimation a few times and take the median, which pushes the success chance from 81 percent towards 1.",
          "Do not use m/2^t as the estimate. It is an angle fraction, and the amplitude estimate is a sine squared of it.",
        ],
        callout: "The circuit is phase estimation. The distribution has two mirror peaks, and the estimate is a sine squared of the peak position.",
      },
    ],
    tryIt: [
      { label: "Lab, Estimate an amplitude tab: set t = 6 and a = 0.3, then compare with the NumPy guide", href: "/amplitude-estimation-lab" },
      { label: "QFT and Phase Estimation Lab: the phase estimation behind this circuit", href: "/qft-phase-estimation-lab" },
    ],
    faq: [
      { q: "Why does the estimate use a sine squared?", a: "The Grover operator rotates by 2θ with a = sin²θ. Phase estimation gives θ/π, and a is recovered as sin² of π times that fraction." },
      { q: "Why two peaks?", a: "The start state is a mix of two eigenvectors with phases θ/π and 1 − θ/π. Each is read with equal chance, and both give the same a." },
      { q: "Is the 8/π² guarantee tight?", a: "In the lab’s tests the smallest chance within the bound, over 8 register sizes and 199 values of a, equals 8/π² to four digits, so yes for some values of a." },
    ],
    related: ["the-grover-operator-as-a-rotation", "accuracy-and-the-quadratic-speedup", "run-amplitude-estimation-in-code"],
  },
  {
    slug: "accuracy-and-the-quadratic-speedup",
    title: "Accuracy and the quadratic speedup, measured",
    summary: "Error 1/N against error 1/√N sounds clean. Here are the exact numbers, the averaging that makes the comparison fair, and the point where the quantum method starts to win.",
    minutes: 9,
    sections: [
      {
        h: "What a fair comparison needs",
        p: [
          "The quantum error depends on how the true amplitude a falls relative to the grid of possible estimates, so a plot for one value of a jumps up and down. For a = 0.3 the expected error is 1.32e-2 at 31 calls, then 2.34e-2 at 127 calls, which looks like getting worse with more calls. It is not. At a different a the pattern would shift.",
          "To remove this noise the lab averages the exact expected error over 40 values of a spread evenly between 0.02 and 0.98. The classical comparison is a sample mean of S Bernoulli draws, with S equal to the number of Grover calls, and its error is also computed exactly from the binomial distribution, with no normal approximation.",
        ],
      },
      {
        h: "The numbers",
        p: [
          "The table lists the averaged errors. With 3 calls the two methods are the same. At 15 calls the quantum error is 0.069 against 0.084. At 63 calls it is 0.024 against 0.041. At 1,023 calls it is 0.0023 against 0.0101, a factor of 4.4 in favour of the quantum method.",
        ],
        table: "compare",
      },
      {
        h: "The slopes",
        p: [
          "Fit a line to log error against log calls. The classical error falls with a slope of −0.50, which is the 1/√S law. The quantum error falls with a slope of −0.79 over this range. It is steeper than the classical one, but not yet the −1 of the ideal 1/N law. The reason for the gap is not analysed here. These are measured fits over t from 2 to 10, and a larger range of t would give a better estimate of the limit.",
          "The ratio of the two errors is therefore growing, from 1 at 3 calls to 4.4 at 1,023, and it is expected to keep growing like the square root of the number of calls. Extrapolating from this table would be a guess, and I have not computed larger sizes here.",
        ],
      },
      {
        h: "The cost side",
        list: [
          "A Grover call is a full coherent block: oracle, state preparation and their inverses, and in amplitude estimation it must be controlled by a counting qubit. The count of calls treats it as one unit, but the circuit is much bigger than a single classical sample.",
          "Depth matters. 1,023 calls in one coherent circuit is a very deep circuit. A classical sampler runs 1,023 independent short circuits, which can run in parallel and tolerate noise easily.",
          "Because of the depth, practical proposals use fault-tolerant machines, or variants that spread the work over shorter circuits at some cost in total calls.",
        ],
        p: ["So the quadratic speedup is real in the sense the table measures, and it is a statement about the number of calls. Whether it gives a practical advantage depends on how expensive a coherent call is, and on how that compares with the best classical alternative, which may not be plain sampling."],
      },
      {
        h: "Variance reduction on the classical side",
        p: [
          "Classical Monte Carlo has well-developed ways to reduce variance, such as importance sampling and quasi-random sequences. They improve the constant in the 1/√S law and can improve the exponent for smooth problems. An honest comparison against a quantum method has to include them, which is one reason published claims of quantum advantage in Monte Carlo are cautious. The lab compares only with plain sampling, because that is the baseline for which the clean theory holds.",
        ],
        callout: "The speedup is quadratic in calls: error 1/N against 1/√N. It begins at about 15 calls and reaches a factor of 4 at 1,000 in this measurement.",
      },
    ],
    tryIt: [
      { label: "Lab, Against sampling tab: slide t and read the ratio", href: "/amplitude-estimation-lab" },
      { label: "Algorithm page: Quantum Monte Carlo integration", href: "/algorithms/quantum-monte-carlo-integration" },
    ],
    faq: [
      { q: "Why does the quantum error not fall smoothly?", a: "It depends on the distance from a to the nearest grid point of the estimator, which changes with every t. Averaging over a smooths it." },
      { q: "Is plain sampling the right classical baseline?", a: "It is the standard theory baseline. Practical classical methods use variance reduction that can beat it, so real comparisons are harder." },
      { q: "Does the slope reach −1?", a: "In theory the bound scales as 1/N. In this measurement over t from 2 to 10 the fitted slope is −0.79 and rising in magnitude." },
    ],
    related: ["amplitude-estimation-circuit-and-distribution", "where-amplitude-estimation-is-used", "amplitude-estimation-without-counting-qubits"],
  },
  {
    slug: "quantum-counting-explained",
    title: "Quantum counting explained",
    summary: "Counting how many items satisfy a test is amplitude estimation applied to M/N. See how many counting qubits give the exact count, and how the cost compares with scanning.",
    minutes: 9,
    sections: [
      {
        h: "Counting as estimation",
        p: [
          "In a search problem with N items and an oracle that marks M of them, the fraction of marked items is a = M/N. Amplitude estimation, run on the uniform superposition with the Grover operator, estimates a. Multiply by N and you have an estimate of M. This is quantum counting, and it appears in the original amplitude estimation paper as the first application.",
          "The estimate of M is N·sin²(πm/2^t), where m is the counting outcome. Since M is a whole number, the aim is usually to round the estimate and get M exactly.",
        ],
        formula: ["M̃ = N · sin²(π m / 2^t)"],
      },
      {
        h: "How good can an exact count be?",
        p: [
          "The error bound for a, multiplied by N, gives a bound on M̃: about 2π√(M(N − M))/2^t + π²N/2^(2t). To make the error less than one half, so that rounding returns M, you need 2^t of about 4π√(MN). For N = 1,024 and M = 5, that is about 4π × 71.6 ≈ 900, so t = 10 is needed, matching the lab’s 90 percent column.",
          "The table gives the lab’s own search: the fewest counting qubits for which the chance of an exact count reaches 50 percent and 90 percent, for four values of M on 1,024 items. For M = 1, 7 qubits (127 calls) already gives an exact count half of the time, and 9 qubits (511 calls) gives it 90 percent of the time. For M = 100 you need 13 qubits (8,191 calls) for 90 percent.",
        ],
        table: "count",
      },
      {
        h: "The honest cost comparison",
        p: [
          "A classical scan over 1,024 items makes 1,024 oracle calls and counts exactly. The quantum count above takes 511 calls for M = 1, 1,023 for M = 5, 511 for M = 20 at the 90 percent level, and 8,191 for M = 100. So at N = 1,024, quantum counting beats the scan for M up to about 20, roughly ties it at M = 5 at the 90 percent level, and is worse for M = 100.",
          "The scaling is what favours quantum counting: the cost grows like √(NM) against N for a scan. When N is large and M is small, the ratio becomes large. For N = 2^30 and M = 1, the quantum cost is about 4π × 2^15 ≈ 400,000 calls against a billion, a factor of about 2,600. This is this page’s own arithmetic from the formula, not a simulation. The constant 4π is why the scan wins at small N.",
        ],
      },
      {
        h: "Approximate counting is cheaper",
        p: [
          "Often a rough count is enough: is M about 100 or about 10,000? Then 2^t only has to be large enough to resolve the answer to a relative accuracy, and the cost drops. As I recall, the cost for relative error ε grows like √(N/M)/ε, which for large M is much smaller than the exact-count cost. This is the basis of approximate counting, and the lab’s Counting tab lets you try small t to see the spread of M̃.",
        ],
      },
      {
        h: "Why counting matters for search",
        p: [
          "Grover search needs the number of iterations to be right, and that depends on M. Counting first gives M, and then search runs for the right number of iterations. There are also searches that do not need M, which try iteration counts at random from a growing range. Both approaches cost about √(N/M) calls up to constants, so counting first does not change the order of the total.",
          "Counting also has uses on its own: deciding whether a solution exists at all (M = 0 against M > 0), or measuring how many solutions there are for the purpose of sampling uniformly from them.",
        ],
        callout: "Counting is the same circuit as amplitude estimation with a = M/N. The exact count needs about 4π√(NM) calls, which only beats a scan when N is large and M is small.",
      },
    ],
    tryIt: [
      { label: "Lab, Quantum counting tab: set M = 5 and raise t until the count is exact", href: "/amplitude-estimation-lab" },
      { label: "Algorithm page: Quantum counting", href: "/algorithms/quantum-counting" },
      { label: "Grover Builder: multiple solutions", href: "/grovers-builder/multiple-solutions" },
    ],
    faq: [
      { q: "Why does an exact count cost so much?", a: "The estimate must be accurate to better than one item out of N, which needs a fine grid of 2^t of order √(NM)." },
      { q: "Can counting say whether M = 0?", a: "Yes. With M = 0 the Grover operator does nothing and the estimate is a = 0. The lab’s counting tab starts at M = 1." },
      { q: "Is the count always right after rounding?", a: "No. The lab shows the chance. It is 57.7 percent for M = 5, N = 1,024 and t = 9, and rises with t." },
    ],
    related: ["the-grover-operator-as-a-rotation", "amplitude-estimation-circuit-and-distribution", "where-amplitude-estimation-is-used"],
  },
  {
    slug: "where-amplitude-estimation-is-used",
    title: "Where amplitude estimation is used",
    summary: "Monte Carlo estimates, option pricing, risk measures and counting are the main proposed uses. This guide separates what is established from what is hoped.",
    minutes: 8,
    sections: [
      {
        h: "Monte Carlo and mean estimation",
        p: [
          "Many numbers are averages of a function over random inputs. Write the function as a quantum circuit that loads the value into the amplitude of one qubit. Then the probability of measuring that qubit as 1 is the mean, and amplitude estimation estimates it with 1/N error for N calls instead of 1/√N. Montanaro’s 2015 paper generalised this to a quadratic speedup for estimating the mean of a quantity with bounded variance. I cite this from memory, and the exact conditions are in the paper.",
        ],
      },
      {
        h: "Finance",
        p: [
          "The best-known application area is pricing derivatives and measuring risk. The payoff of an option is an average over random paths of a price, and a risk measure such as value at risk is a quantile of a distribution. Papers from 2018 onward set out how to load a price model into a quantum state and estimate the expectation with amplitude estimation. The speedup is quadratic in the number of paths for a given accuracy.",
          "The caveats are substantial. The circuit that loads the model and computes the payoff coherently must be reversible and efficient, which is far more work than evaluating it once classically. Resource estimates in the literature indicate circuits that need error correction and are well beyond current devices. The hype-cycle page on quantum finance on this site discusses the state of the field. Classical methods, including variance reduction and fast approximations, keep improving, and any real advantage is the difference between the two.",
        ],
      },
      {
        h: "Counting and decision problems",
        list: [
          "Counting the solutions of a constraint problem, or the number of satisfying assignments, up to a relative error, using amplitude estimation on a search space. This gives a quadratic gain over classical enumeration, and is of limited use because the cost stays exponential in the problem size.",
          "Estimating overlaps and expectation values in simulation and machine learning routines, as a subroutine for algorithms with a quadratic gain from the same source.",
          "Quantum counting inside search algorithms, to choose the number of Grover iterations.",
        ],
      },
      {
        h: "What is established and what is not",
        list: [
          "Established: the algorithm, the error bound and the quadratic reduction in the number of calls. The lab verifies the bound and measures the speedup in calls.",
          "Open: for each application, whether the coherent version of the classical routine can be made cheap enough that the quadratic gain survives, and whether practical classical methods already close the gap.",
          "Hardware: no device today runs amplitude estimation at an accuracy where it would beat classical sampling. The demonstrations are small proofs of principle.",
        ],
        p: ["This page does not predict when or whether a practical advantage will arrive, and the hype-cycle pages give a more cautious account."],
        callout: "Amplitude estimation is a clean quadratic speedup in calls. Whether it gives a practical advantage in a given application depends on the cost of the coherent circuit.",
      },
    ],
    tryIt: [
      { label: "Hype cycle: quantum finance and optimisation", href: "/hype-cycle#quantum-finance-optimization" },
      { label: "Industry: finance", href: "/industries/finance" },
      { label: "Algorithm page: Quantum Monte Carlo integration", href: "/algorithms/quantum-monte-carlo-integration" },
    ],
    faq: [
      { q: "Is option pricing on a quantum computer possible today?", a: "Only as small demonstrations. A useful speedup needs fault-tolerant hardware and efficient coherent circuits for the price model." },
      { q: "Does the speedup depend on the problem?", a: "The reduction in calls is quadratic for any mean with bounded variance. The practical gain depends on the cost of each call." },
      { q: "Could classical methods close the gap?", a: "Possibly. Classical variance reduction and fast approximation methods improve all the time, and they should be the baseline for any claim." },
    ],
    related: ["accuracy-and-the-quadratic-speedup", "quantum-counting-explained", "amplitude-estimation-without-counting-qubits"],
  },
  {
    slug: "amplitude-estimation-without-counting-qubits",
    title: "Amplitude estimation without counting qubits",
    summary: "The standard circuit needs many counting qubits and one very deep circuit. Variants measure Grover iterates of increasing length and fit the result, trading depth for extra runs.",
    minutes: 8,
    sections: [
      {
        h: "What is hard about the standard circuit",
        p: [
          "The standard method needs t counting qubits and a controlled version of the Grover operator raised to powers up to 2^(t−1). Controlled operations are costly, and the deepest block, a power of 2^(t−1) iterations, is one very long coherent circuit. On noisy hardware this is the part that fails first.",
          "Several variants avoid the counting register. The statements in this guide are results from the literature, written from memory, and the original papers are in the reference list.",
        ],
      },
      {
        h: "The key observation",
        p: [
          "After k Grover iterations the chance of measuring the good state is sin²((2k + 1)θ). This is a function of θ that oscillates faster as k grows. If you run the circuit with k iterations and measure, you get a coin flip with that chance. A small number of runs at several values of k gives information about θ, and the information from large k is finer, in the same way that a longer pendulum swing gives a finer measure of its period.",
          "You can see the shape of this in the lab’s Grover rotation tab: the table of chances by iteration is exactly this oscillation.",
        ],
      },
      {
        h: "Two kinds of variant",
        list: [
          "Maximum-likelihood methods choose a schedule of iteration counts, such as 0, 1, 2, 4, 8, and so on, run each a number of times, and find the θ that makes the observed counts most likely. Suzuki and co-authors gave such a method in 2020, as I recall.",
          "Iterative methods choose the next number of iterations based on what has been seen so far and narrow a confidence interval for θ step by step. Grinko and co-authors described one in 2021, also from memory.",
        ],
        p: [
          "Both use circuits that are no deeper than the largest Grover power, without any counting qubits or inverse Fourier transform, so the circuits are smaller and need fewer qubits. They were designed with noisy hardware in mind.",
        ],
      },
      {
        h: "What they give up",
        list: [
          "The constants are different. The standard method has a clean proof of the 1/N error with a known constant. The variants prove or observe similar scaling, with larger constants or extra logarithmic factors depending on the variant. I would read the papers for specifics.",
          "They use many repetitions of each circuit, so the total run time is larger even though each circuit is shorter.",
          "On a noisy device, deep circuits also lose the oscillation, so the useful depth is limited by noise, and the achievable accuracy is limited with it.",
        ],
        p: ["The lab does not simulate these variants. It simulates the standard circuit, which has the cleanest theory and an exact closed form to check against."],
        callout: "The counting register is not essential. The information is in how the success chance oscillates with the number of Grover iterations, and it can be read more cheaply at the cost of more runs.",
      },
    ],
    tryIt: [
      { label: "Lab, Grover rotation tab: the oscillation of success chance with k", href: "/amplitude-estimation-lab" },
      { label: "Quantum Noise Lab: why deep circuits lose their oscillations", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Do the variants keep the quadratic speedup?", a: "The papers report scaling close to 1/N in the number of Grover calls, possibly with extra logarithmic factors. Check the sources for each variant." },
      { q: "Why would anyone use the standard circuit?", a: "It has a simple analysis and a clean guarantee. It is the reference against which variants are compared." },
      { q: "Is the oscillation visible in the lab?", a: "Yes. The table of success chance against iteration count in the Grover rotation tab is that oscillation." },
    ],
    related: ["accuracy-and-the-quadratic-speedup", "the-grover-operator-as-a-rotation", "where-amplitude-estimation-is-used"],
  },
  {
    slug: "run-amplitude-estimation-in-code",
    title: "Run amplitude estimation in code",
    summary: "A short NumPy program that reproduces the lab’s outcome distribution for a = 0.3 and t = 6 without any quantum library, and the mistakes that give a wrong peak.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds the Grover rotation as a 2 × 2 matrix, forms the state after the Hadamards and controlled powers as a sum over the counting index k of |k⟩ times G^k applied to the starting vector, then applies the inverse Fourier transform on the counting index and takes the squared sizes. No quantum library is needed.",
        ],
        code: `import numpy as np

def grover_rotation(theta):
    c, s = np.cos(2 * theta), np.sin(2 * theta)
    return np.array([[c, -s], [s, c]])          # acts on (unmarked, marked)

def amplitude_estimation(t, a):
    theta = np.arcsin(np.sqrt(a))
    N = 2 ** t
    G = grover_rotation(theta)
    psi = np.array([np.cos(theta), np.sin(theta)])
    # after the Hadamards and controlled powers: (1/sqrt N) sum_k |k> (x) G^k |psi>
    state = np.array([np.linalg.matrix_power(G, k) @ psi for k in range(N)]) / np.sqrt(N)
    # inverse QFT on the counting index k
    k = np.arange(N)
    Finv = np.exp(-2j * np.pi * np.outer(k, k) / N) / np.sqrt(N)
    out = Finv @ state                            # shape (N, 2)
    return (np.abs(out) ** 2).sum(axis=1)

a, t = 0.3, 6
p = amplitude_estimation(t, a)
m = int(p.argmax())
print("total chance:", round(float(p.sum()), 6))
print("best outcomes:", m, 2 ** t - m, "chance each:", round(float(p[m]), 4))
print("estimate sin^2(pi m / N):", round(float(np.sin(np.pi * m / 2 ** t) ** 2), 5))
print("true a:", a, " grover calls:", 2 ** t - 1)
bound = 2 * np.pi * np.sqrt(a * (1 - a)) / 2 ** t + np.pi ** 2 / 4 ** t
est = np.sin(np.pi * np.arange(2 ** t) / 2 ** t) ** 2
print("chance within textbook bound:", round(float(p[np.abs(est - a) <= bound].sum()), 4))`,
        callout: "This script was run before publishing. Output: total chance 1.0; best outcomes 12 and 52, chance 0.4425 each; estimate 0.30866; true a 0.3 with 63 Grover calls; chance within the textbook bound 0.9348. The lab gives the same 88.49 percent for the merged estimate and 93.48 percent within the bound for a = 0.3 and t = 6.",
      },
      {
        h: "Reading the output",
        list: [
          "The total chance is 1, so the evolution is unitary and the indexing is right.",
          "Two outcomes tie for the top: 12 and 52 = 64 − 12. The code prints both. Each has 44.25 percent, and together they give the lab’s 88.49 percent.",
          "The estimate 0.30866 is sin² of π × 12/64. It is not 12/64 = 0.1875, a common slip.",
          "The chance within the bound, 93.48 percent, is above the 81.06 percent guarantee.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using the angle θ instead of 2θ in the rotation matrix. The Grover operator rotates by 2θ, and using θ shifts the peak to half the right place.",
          "Putting the powers in the wrong order. Counting qubit j controls G^(2^j), and in the code above the whole sum over k handles this at once. If you build the circuit gate by gate, check the bit order.",
          "Taking a forward Fourier transform instead of the inverse. The peak then lands at N − m, which gives the same estimate here, but breaks other uses of the same code.",
          "Reporting m/N as the amplitude. It is an angle fraction. Use sin²(πm/N).",
          "Forgetting that the system start state is not |0⟩. It is the state prepared by the circuit under study, with a marked part of squared size a.",
        ],
        p: [
          "To test a circuit made in a quantum library, compute its outcome distribution on a small number of counting qubits, and compare it with the NumPy result above. Differences larger than sampling noise point to a wrong bit order or a wrong angle. This check is cheap and catches most errors.",
        ],
        callout: "A dense NumPy reference takes a dozen lines. Compare any circuit against it before trusting its output.",
      },
    ],
    tryIt: [
      { label: "Lab: compare your output with the Estimate an amplitude tab", href: "/amplitude-estimation-lab" },
      { label: "Lesson: Quantum amplitude estimation explained", href: "/learn/quantum-amplitude-estimation-explained" },
    ],
    faq: [
      { q: "Why does the code give two best outcomes?", a: "The start state mixes two eigenvectors with phases θ/π and 1 − θ/π, giving mirror-image peaks at m and N − m." },
      { q: "Does this scale to large t?", a: "The loop over k is linear in 2^t and each step is a 2 × 2 matrix product, so it works for t up to about 10 to 12, because the dense Fourier matrix has 4^t entries. The structure is simple enough that a closed form is far faster, which is what the lab uses." },
      { q: "Is this a quantum circuit?", a: "No. It is an exact classical calculation of what the circuit would output, which is what a simulator does and what a real device should match." },
    ],
    related: ["amplitude-estimation-circuit-and-distribution", "the-grover-operator-as-a-rotation", "accuracy-and-the-quadratic-speedup"],
  },
];
