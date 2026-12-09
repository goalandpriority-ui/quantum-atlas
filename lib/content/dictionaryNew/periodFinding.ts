import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const periodFinding: DictionaryTerm = {
  slug: "period-finding",
  term: "Period Finding",
  shortDefinition: "The task of finding the smallest r > 0 with f(x + r) = f(x) for every x, given f as a black box. A quantum computer does it by evaluating f on a superposition, applying the quantum Fourier transform and reading a sample close to a multiple of q/r, then recovering r with continued fractions. It is the quantum core of Shor's factoring algorithm.",
  category: "Complexity & Theory",
  definition: "Many hard-looking problems become easy if you can find the period of a function. In Shor's factoring algorithm the function is f(a) = xᵃ mod n, whose period is the order r of x; knowing r usually gives a factor of n. A classical computer has no general way to find a long period without evaluating the function many times. A quantum computer evaluates f on a superposition of all inputs a from 0 to q − 1, measures (or ignores) the output, and is left with a superposition over inputs a that share the same output, spaced exactly r apart. The quantum Fourier transform turns this evenly spaced comb into peaks near multiples of q/r. Measuring gives a number c with c/q close to d/r for some integer d, and the continued-fraction algorithm finds d/r from c/q. When r does not divide q the peaks are not perfectly sharp, which is why Shor chooses q, a power of two, between n² and 2n²: then the nearest fraction with denominator below n is unique. Period finding is the abelian hidden subgroup problem for the group of integers mod q.",
  technicalDefinition: "In Shor (arXiv:quant-ph/9508027), choose q = 2^ℓ with n² ≤ q < 2n². Prepare q^{-1/2} Σ_{a<q} |a⟩|xᵃ mod n⟩, apply the QFT_q to the first register to get q^{-1} Σ_a Σ_c e^{2πiac/q}|c⟩|xᵃ mod n⟩, and measure. The probability of a given (c, xᵏ) is at least about 4/(π²r²) > 1/(3r²) whenever −r/2 ≤ rc mod q ≤ r/2, i.e. |c/q − d/r| ≤ 1/(2q) for some d; since q > n², at most one fraction d/r with r < n satisfies this, and it is found by continued fractions. With φ(r) usable values of d coprime to r, success per run is at least φ(r)/(3r) > δ/log log r, so O(log log r) repetitions suffice.",
  analogy: "Finding the length of a repeating musical loop by listening to it through a spectrum analyser. Instead of timing the loop by ear, you look at which frequencies light up; they sit at multiples of one over the loop length. Reading one peak and doing a little arithmetic gives the loop length.",
  useCases: [
    "Order finding in Shor's factoring algorithm",
    "Discrete logarithms, where a two-dimensional version finds a hidden subgroup",
    "Demonstrating the quantum Fourier transform on small examples",
    "Serving as the canonical abelian hidden subgroup problem in complexity theory",
  ],
  relatedTerms: [
    { slug: "quantum-fourier-transform", term: "Quantum Fourier Transform" },
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "hidden-subgroup-problem", term: "Hidden Subgroup Problem" },
    { slug: "quantum-phase-estimation", term: "Quantum Phase Estimation" },
    { slug: "integer-factorization", term: "Integer Factorization" },
    { slug: "discrete-logarithm-problem", term: "Discrete Logarithm Problem" },
    { slug: "quantum-interference", term: "Quantum Interference" },
  ],
  misconceptions: [
    "The Fourier transform does not output r directly. It outputs c with c/q near d/r; continued fractions then give d/r in lowest terms, which reveals r only if d is coprime to r.",
    "A failed run is normal. Shor's analysis gives success probability per run of order 1/log log r, so a few repetitions are planned for.",
    "q need not be a multiple of r. When it is not, the peaks spread over neighbouring values, but the analysis still bounds the probability of landing within 1/(2q) of d/r.",
    "Period finding is not specific to modular exponentiation. Any efficiently computable periodic function works; modular exponentiation is just the case that factors integers.",
  ],
  comparison: [
    "Period finding vs phase estimation: phase estimation measures an eigenphase k/r of the modular-multiplication unitary; the two views of Shor's algorithm give the same distribution.",
    "Quantum vs classical period finding: Childs and van Dam note that the classical query complexity of the abelian HSP, of which period finding is a case, is usually exponential; quantum needs one evaluation of f per run plus classical post-processing.",
    "Over Z/qZ vs over Z: Shor's algorithm works on a finite register of q values to approximate period finding on the integers; this is why q must be large compared with r².",
    "Period finding vs Simon's problem: Simon's problem is the analogous task over bit strings with XOR, with period s.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Register size", value: "q = 2^ℓ with n² ≤ q < 2n² (Shor)" },
    { label: "Good outcome", value: "|c/q − d/r| ≤ 1/(2q), found by continued fractions" },
    { label: "Probability per good c", value: "≥ 4/(π²r²) asymptotically, so ≥ 1/(3r²)" },
    { label: "Repetitions", value: "O(log log r) runs suffice, using φ(r)/r > δ/log log r" },
    { label: "Shor's own example", value: "q = 256, r = 10 (Figure 5.1)" },
  ],
  article: [
    {
      h: "Building the comb",
      p: [
        "Start with ℓ qubits in uniform superposition over a = 0, …, q − 1 and compute xᵃ mod n into a second register. If that register is measured and gives xᵏ, the first register collapses to the values a = k, k + r, k + 2r, … below q: an evenly spaced comb with spacing r and an unknown offset k. Shor observes both registers at the end for clarity, noting that observing only the first register would be sufficient; the analysis sums over all ways to reach each outcome.",
        "The QFT over Z/qZ maps |a⟩ to q^{-1/2} Σ_c e^{2πiac/q}|c⟩. For the comb, the amplitudes from different teeth add in phase only when rc is close to a multiple of q, so the outcome c clusters near multiples of q/r. The offset k contributes only a global phase per c, which is why the unknown k does not matter.",
      ],
      formula: ["q^{-1/2} Σ_{a=0}^{q−1} |a⟩|xᵃ mod n⟩", "QFT_q: |a⟩ ↦ q^{-1/2} Σ_c e^{2πiac/q}|c⟩", "Peak condition: −r/2 ≤ (rc mod q) ≤ r/2"],
    },
    {
      h: "Reading the period from one sample",
      p: [
        "If rc mod q lies within r/2 of zero, there is an integer d with |rc − dq| ≤ r/2, i.e. |c/q − d/r| ≤ 1/(2q). Shor bounds the probability of each such (c, xᵏ) below by about 4/(π²r²), so at least 1/(3r²) for large n. Because q > n² and r < n, two different fractions with denominators below n are more than 1/q apart, so at most one d/r fits. The continued-fraction expansion of c/q finds the best rational approximations, and the right one is the last convergent with denominator below n.",
        "This gives d/r in lowest terms. If gcd(d, r) = 1 we learn r. Counting the φ(r) good values of d and r values of xᵏ, Shor gets success probability at least φ(r)/(3r) per run; using the number-theory bound φ(r)/r > δ/log log r, O(log log r) repetitions find r with high probability.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Shor's example: q = 256, r = 10",
      setup: "Shor's Figure 5.1 shows the outcome distribution for q = 256 and r = 10 (r = 10 occurs when factoring 33 with x = 5). Compute it exactly by simulating the QFT for all ten offsets k.",
      steps: [
        "Probabilities sum to 1. The largest values: c = 0 and 128 with 0.100 each (exact multiples of 256/10 = 25.6); c = 51, 77, 179, 205 with 0.0875 each; c = 26, 102, 154, 230 with 0.0573 each.",
        "The ten 'good' outcomes c ∈ {0, 26, 51, 77, 102, 128, 154, 179, 205, 230} carry total probability 0.779.",
        "Off-peak neighbours such as c = 25 carry 0.0255.",
      ],
      result: "Even though 10 does not divide 256, about 78% of runs land on a peak. QuantumAtlas simulation reproducing the shape of Shor's figure.",
    },
    {
      title: "Continued fractions on each peak",
      setup: "For each good c, find the closest fraction to c/256 with denominator at most 32 (n = 33).",
      steps: [
        "26/256 = 0.1016 → 1/10; 77/256 = 0.3008 → 3/10; 179/256 = 0.6992 → 7/10; 230/256 = 0.8984 → 9/10. All give denominator 10 = r.",
        "51/256 → 1/5, 102/256 → 2/5, 154/256 → 3/5, 205/256 → 4/5: denominator 5, a divisor of r (d was even).",
        "128/256 → 1/2 and 0 → 0: little information.",
        "Probability of a directly successful run: 0.0573 + 0.0875 + 0.0875 + 0.0573 = 0.290.",
      ],
      result: "One run gives r = 10 with probability 0.29; a run giving 5 can be checked and doubled, raising useful outcomes further. φ(10)/10 = 0.4 is the fraction of d coprime to r. QuantumAtlas calculation.",
    },
    {
      title: "Choosing q",
      setup: "For n = 33, find Shor's q and check the uniqueness condition.",
      steps: [
        "n² = 1089 and 2n² = 2178, so q = 2048 = 2¹¹ (Shor's figure uses the smaller q = 256 for a clearer plot).",
        "Two different fractions d/r and d′/r′ with r, r′ < 33 differ by at least 1/(r·r′) > 1/n² ≥ 1/q, so at most one of them lies within 1/(2q) of c/q.",
        "An 11-qubit first register therefore suffices; with q = 256 uniqueness is not guaranteed, but this example still works because r = 10 is small.",
      ],
      result: "q ≈ n² is what makes the continued-fraction step unambiguous. QuantumAtlas arithmetic on Shor's condition.",
    },
  ],
  practice: [
    { q: "Why does the offset k not matter after the QFT?", a: "It contributes a phase e^{2πikc/q} that depends only on c, so it does not change measurement probabilities." },
    { q: "For q = 1024 and r = 8, where are the peaks?", a: "Exactly at multiples of 128: 0, 128, …, 896, each with probability 1/8." },
    { q: "c = 77 with q = 256: what does continued fractions give with denominators below 33?", a: "3/10, so r = 10." },
    { q: "Why must d be coprime to r?", a: "Continued fractions return d/r in lowest terms; if d and r share a factor, the denominator is a proper divisor of r." },
    { q: "What range does Shor require for q when factoring n?", a: "A power of two with n² ≤ q < 2n²." },
  ],
  tryIt: [
    { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    { label: "Period finding and continued fractions (guide)", href: "/qft-phase-estimation-lab/period-finding-and-continued-fractions" },
    { label: "Shor's Algorithm Lab", href: "/shors-algorithm-lab" },
  ],
  sources: [
    { label: "P. W. Shor, “Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer”, arXiv:quant-ph/9508027", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the choice of q, the QFT step, the 4/(π²r²) and 1/(3r²) bounds, the uniqueness argument, φ(r)/r > δ/log log r, and the q = 256, r = 10 example.", href: "https://arxiv.org/abs/quant-ph/9508027" },
    { label: "A. M. Childs, W. van Dam, “Quantum algorithms for algebraic problems”, arXiv:0812.0380", note: "arXiv abstract page and PDF opened 9 December 2026. Source of period finding as the abelian HSP over Z/NZ.", href: "https://arxiv.org/abs/0812.0380" },
    { label: "QuantumAtlas calculation", note: "Exact outcome distribution for q = 256, r = 10 (summed over all ten offsets), continued fractions and success probabilities computed with NumPy on 9 December 2026." },
  ],
};
