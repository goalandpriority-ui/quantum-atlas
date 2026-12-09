import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const bpp: DictionaryTerm = {
  slug: "bpp",
  term: "BPP (Bounded-Error Probabilistic Polynomial Time)",
  shortDefinition: "The class of decision problems a classical computer with access to random coin flips can solve in polynomial time, answering correctly with probability at least 2/3 on every input. It is the classical counterpart of BQP, and the question of whether BQP is larger than BPP is the formal version of 'can quantum computers do things classical ones cannot?'",
  category: "Complexity & Theory",
  definition: "Complexity classes group problems by the resources needed to solve them. P contains the yes/no problems a deterministic computer can solve in time polynomial in the input size. BPP allows the computer to flip fair coins and to be wrong sometimes, as long as, for every input, it gives the right answer with probability at least 2/3. The 2/3 is not special: by running the algorithm several times and taking a majority vote, the error can be pushed down exponentially fast, so BPP is usually taken as the realistic definition of what classical computers can efficiently do. BQP is defined in exactly the same way, but with a quantum circuit in place of the coin-flipping computer. Every BPP algorithm can be run on a quantum computer, so BPP ⊆ BQP. Factoring and discrete logarithms are in BQP by Shor's algorithm but are not known, and not generally believed, to be in BPP. Nobody has proved BPP ≠ BQP, and as Watrous explains, such a proof would also settle major open questions in classical complexity.",
  technicalDefinition: "Following Watrous (arXiv:0804.3401), a promise problem A = (A_yes, A_no) is in BPP iff there is a polynomial-time probabilistic Turing machine M that accepts every x ∈ A_yes with probability ≥ 2/3 and every x ∈ A_no with probability ≤ 1/3. Equivalently, there is a polynomial-time uniform family of Boolean circuits C and a polynomial r with Pr_y[C(x, y) = 1] ≥ 2/3 for yes-instances and ≤ 1/3 for no-instances, where y is uniformly random of length r(|x|). Any constants a > b with a gap at least an inverse polynomial give the same class, by repetition and majority vote. Known relations include P ⊆ BPP ⊆ BQP ⊆ P^#P (Bernstein–Vazirani, as cited by Aaronson, arXiv:0910.4698), and there is an oracle A with BPP^A ⊊ BQP^A.",
  analogy: "A doctor whose test is right two times out of three for every patient. One test is not enough to rely on, but if you order 100 independent tests and go with the majority, the chance of the wrong diagnosis becomes tiny. BPP is everything that can be decided well by such a test that also runs quickly.",
  useCases: [
    "Serving as the formal benchmark for 'efficient classical computation' when stating quantum speedups",
    "Framing claims of quantum advantage as evidence that a problem is in BQP but not in BPP",
    "Analysing randomized classical algorithms such as testing whether two polynomials are identical",
    "Understanding why quantum error reduction (BQP amplification) works the same way as classical amplification",
  ],
  relatedTerms: [
    { slug: "bqp", term: "BQP" },
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "quantum-advantage", term: "Quantum Advantage" },
    { slug: "quantum-supremacy", term: "Quantum Supremacy" },
    { slug: "quantum-oracle", term: "Quantum Oracle" },
    { slug: "random-circuit-sampling", term: "Random Circuit Sampling" },
    { slug: "quantum-utility", term: "Quantum Utility" },
  ],
  misconceptions: [
    "BPP is not 'probably correct sometimes'. The 2/3 bound must hold for every input, not on average over inputs.",
    "The value 2/3 is not essential. Watrous notes any constant strictly below 1/2 for the error gives the same class; repetition shrinks the error exponentially.",
    "It is not proved that BQP is larger than BPP. Factoring is the best-known evidence, but it is only believed, not proved, to be outside BPP.",
    "BPP is not the same as PP. PP only requires the right answer with probability strictly greater than 1/2, which can be exponentially close to a coin toss and cannot be efficiently amplified.",
  ],
  comparison: [
    "BPP vs P: P is deterministic; BPP allows random bits and bounded error. P ⊆ BPP.",
    "BPP vs BQP: BQP replaces the probabilistic machine with a polynomial-size quantum circuit family; BPP ⊆ BQP, and factoring is in BQP but not known to be in BPP.",
    "BPP vs NP: NP asks whether a polynomially checkable certificate exists; BPP asks for an efficient randomized decision. Their relationship is unknown.",
    "BPP vs PP: both use randomness, but PP allows success probability only slightly above 1/2, so PP is a much larger class.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Definition", value: "Polynomial-time probabilistic machine, ≥ 2/3 on yes-instances, ≤ 1/3 on no-instances" },
    { label: "Containments", value: "P ⊆ BPP ⊆ BQP ⊆ P^#P" },
    { label: "Error reduction", value: "Majority vote over k runs: error falls exponentially in k" },
    { label: "Quantum evidence", value: "Factoring and discrete log in BQP, not known in BPP" },
    { label: "Oracle separation", value: "Exists A with BQP^A ⊄ MA^A, so BPP^A ⊊ BQP^A (Watrous's survey)" },
  ],
  article: [
    {
      h: "Definition and why 2/3",
      p: [
        "Watrous's survey of quantum computational complexity defines BPP alongside P, NP, PP, MA and AM using promise problems: a pair of disjoint sets of yes-instances and no-instances, where the machine's behaviour on other strings does not matter. A problem is in BPP if a polynomial-time probabilistic Turing machine accepts yes-instances with probability at least 2/3 and no-instances with probability at most 1/3. He also gives a circuit version: a uniform family of Boolean circuits receives the input x and a string y of random bits.",
        "The threshold is a convention. As Watrous notes for BQP, which is defined with the same 2/3 and 1/3, there is nothing special about 1/3 beyond being a constant strictly smaller than 1/2. Repeating the computation independently and taking the majority answer drives the error down exponentially, and the proof for the quantum class follows the classical one.",
      ],
      formula: ["x ∈ A_yes ⇒ Pr[M accepts x] ≥ 2/3", "x ∈ A_no ⇒ Pr[M accepts x] ≤ 1/3"],
    },
    {
      h: "BPP inside BQP",
      p: [
        "A quantum computer can simulate any classical circuit: reversible versions of NAND and FANOUT gates can be built from quantum gates, and a random bit can be made by applying a Hadamard to |0⟩ and ignoring the result. Watrous uses this to show BPP ⊆ BQP. Aaronson recalls that Bernstein and Vazirani, in the paper that defined BQP, already proved BPP ⊆ BQP ⊆ P^#P, so quantum computers are at least as strong as classical randomized ones and no stronger than a classical machine with a counting oracle.",
        "The evidence that BQP is strictly larger comes from problems such as factoring and discrete logarithms, from oracle separations, and from sampling tasks. Watrous lists an oracle A for which BQP^A is not contained in MA^A; since BPP ⊆ BQP holds relative to every oracle, this gives BPP^A ⊊ BQP^A. Bernstein and Vazirani gave earlier oracle evidence with Recursive Fourier Sampling, and Aaronson's Fourier Checking problem gives oracle evidence relating BQP and the polynomial hierarchy.",
      ],
      table: {
        head: ["Class", "Model", "Success requirement"],
        rows: [
          ["P", "Deterministic, polynomial time", "Always correct"],
          ["BPP", "Probabilistic, polynomial time", "≥ 2/3 on every input"],
          ["BQP", "Polynomial-size quantum circuits", "≥ 2/3 on every input"],
          ["PP", "Probabilistic, polynomial time", "> 1/2 on yes, ≤ 1/2 on no"],
        ],
        caption: "Definitions as given in Watrous, arXiv:0804.3401.",
      },
    },
    {
      h: "Why BPP ≠ BQP has not been proved",
      p: [
        "Watrous explains that separating quantum classes is hard for the same reasons as separating classical ones: one cannot hope to prove BPP ≠ BQP while collapses such as NC = PP or P = PSPACE have not been ruled out. For example, the survey also shows BQP ⊆ PP, so if NC = PP then BQP would sit inside NC, a subclass of P, and hence inside BPP (a QuantumAtlas spelling-out of one case). Unconditional statements are therefore relative to oracles or rest on believed hardness, such as the classical hardness of factoring. This is why practical quantum advantage claims compare against the best known classical algorithms rather than against a proved lower bound.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Amplifying a 2/3 algorithm",
      setup: "An algorithm is correct with probability exactly 2/3. Run it k times independently (k odd) and output the majority. Compute the exact error and compare with the Hoeffding-type bound exp(−2k(1/6)²) = exp(−k/18).",
      steps: [
        "k = 1: error 0.333 (bound 0.946).",
        "k = 3: 0.259 (bound 0.846).",
        "k = 11: 0.122 (bound 0.543).",
        "k = 51: 0.00689 (bound 0.0588).",
        "k = 101: 0.000272 (bound 0.00366).",
        "Smallest odd k with exact error below 10⁻⁶: k = 193; the bound guarantees it by k = 249.",
      ],
      result: "A few hundred repetitions turn a 2/3 algorithm into one that errs less than once in a million runs. QuantumAtlas calculation using exact binomial sums.",
    },
    {
      title: "A randomized identity test",
      setup: "Two programs claim to compute the same polynomial of degree at most 100 in one variable. Test them at a random integer from 1 to 10⁹.",
      steps: [
        "If the polynomials differ, their difference is a nonzero polynomial of degree ≤ 100, which has at most 100 roots.",
        "Probability that the random point is a root, so the test wrongly says 'equal': ≤ 100/10⁹ = 10⁻⁷.",
        "Two independent trials: ≤ 10⁻¹⁴. If they are equal, the test is always right.",
      ],
      result: "A fast test with tiny, one-sided error, well within the 1/3 allowed by BPP. QuantumAtlas derivation; the degree and range are illustrative.",
    },
    {
      title: "The same amplification for BQP",
      setup: "A quantum algorithm for a decision problem succeeds with probability 0.7 per run. How many runs give error below 10⁻⁶ using the bound exp(−2k(0.2)²)?",
      steps: [
        "Need exp(−0.08k) < 10⁻⁶, so k > ln(10⁶)/0.08 = 13.8/0.08 = 173.",
        "So 173 runs (rounded up to an odd 175 for a clean majority) suffice by the bound.",
        "This is the same argument as for BPP, which is why the 2/3 in BQP's definition is also arbitrary.",
      ],
      result: "Error reduction costs only a logarithmic factor in the target error for both classes. QuantumAtlas calculation; 0.7 is illustrative.",
    },
  ],
  practice: [
    { q: "State the BPP acceptance conditions.", a: "Accept yes-instances with probability ≥ 2/3 and no-instances with probability ≤ 1/3, in polynomial time." },
    { q: "Why is BPP ⊆ BQP?", a: "Quantum circuits can simulate classical gates reversibly and generate random bits with Hadamards, so any BPP algorithm runs as a BQP algorithm." },
    { q: "Name a problem in BQP that is not known to be in BPP.", a: "Integer factoring (or discrete logarithm), via Shor's algorithm." },
    { q: "Why can't the same majority-vote trick make PP equal to BPP?", a: "PP's success probability can be exponentially close to 1/2, so the number of repetitions needed would be exponential." },
    { q: "Using exp(−k/18), how many repetitions guarantee error below 0.01 for a 2/3 algorithm?", a: "k > 18 ln 100 = 82.9, so 83 (85 for an odd majority)." },
  ],
  tryIt: [
    { label: "Shor's Algorithm Lab", href: "/shors-algorithm-lab" },
    { label: "Random Circuit Sampling Lab", href: "/random-circuit-sampling-lab" },
  ],
  sources: [
    { label: "J. Watrous, “Quantum Computational Complexity”, arXiv:0804.3401", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the definitions of BPP, PP and BQP, the circuit version of BPP, the arbitrariness of 1/3, BPP ⊆ BQP, factoring and discrete log examples, the oracle separation and the NC = PP / P = PSPACE remark.", href: "https://arxiv.org/abs/0804.3401" },
    { label: "S. Aaronson, “BQP and the Polynomial Hierarchy”, arXiv:0910.4698", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the citation of Bernstein and Vazirani's BPP ⊆ BQP ⊆ P^#P and Recursive Fourier Sampling, and of Fourier Checking.", href: "https://arxiv.org/abs/0910.4698" },
    { label: "QuantumAtlas calculation", note: "Majority-vote error by exact binomial sums, Hoeffding-type bounds, and the polynomial identity example computed on 9 December 2026; example parameters are illustrative." },
  ],
};
