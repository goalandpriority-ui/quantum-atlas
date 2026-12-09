import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const discreteLogarithmProblem: DictionaryTerm = {
  slug: "discrete-logarithm-problem",
  term: "Discrete Logarithm Problem",
  shortDefinition: "Given a generator g of a cyclic group and an element x, find the exponent L with g^L = x. It is believed hard for classical computers in well-chosen groups, which is the basis of Diffie–Hellman, DSA and elliptic-curve cryptography. Shor's algorithm solves it in polynomial time on a quantum computer, and for elliptic curves it needs fewer qubits than factoring at comparable security.",
  category: "Complexity & Theory",
  definition: "In ordinary arithmetic, finding the exponent in 2^L = 1024 is easy: L = 10. In modular arithmetic it becomes a puzzle. Modulo the prime 11, the powers of 2 run 2, 4, 8, 5, 10, 9, 7, 3, 6, 1 and then repeat, so finding L with 2^L ≡ 9 (mod 11) means searching that list (L = 6). For primes of hundreds of digits no efficient classical method is known; the best known algorithms for prime fields are versions of the number field sieve, which run in subexponential but superpolynomial time. The same question can be asked in any cyclic group, including the group of points on an elliptic curve; Boudot et al. note that required key sizes for elliptic curves grow only linearly with the security level, against roughly cubically for RSA and finite-field Diffie–Hellman. Public-key systems such as Diffie–Hellman key exchange, DSA signatures and elliptic-curve cryptography rely on this hardness. Shor showed in 1994 that a quantum computer can compute discrete logarithms in polynomial time by finding a hidden subgroup in a two-dimensional group, and Proos and Zalka, then Roetteler, Naehrig, Svore and Lauter, worked out that breaking elliptic-curve keys needs fewer qubits than breaking RSA keys of similar classical strength.",
  technicalDefinition: "For a cyclic group ⟨g⟩ of order N and x = g^L, Shor's algorithm (arXiv:quant-ph/9508027) evaluates f(a, b) = g^a x^{−b} on a superposition over (a, b) ∈ Z/NZ × Z/NZ; f hides the subgroup H = {(Lβ, β)} (equivalently Childs–van Dam's {(α, α log_g x)} for their f). Fourier sampling over the group returns (c, d) with c·L ≡ d (mod N), up to sign convention; whenever c is invertible mod N, L = d·c⁻¹. Roetteler et al. (arXiv:1706.06752) estimate that elliptic-curve discrete logs over an n-bit prime field need at most 9n + 2⌈log₂n⌉ + 10 logical qubits and at most 448n³log₂n + 4090n³ Toffoli gates.",
  analogy: "A clock with N hours. Starting at noon, you move forward g hours again and again. Someone tells you where the hand ended up; you must say how many moves they made. With a small clock you can count; with a clock of 10⁷⁷ hours, counting is hopeless, unless you can detect the hidden rhythm of the movements, which is what the quantum Fourier transform does.",
  useCases: [
    "Security basis of finite-field Diffie–Hellman, DSA and elliptic-curve Diffie–Hellman and ECDSA",
    "Showing that Shor's algorithm threatens elliptic-curve cryptography, not only RSA",
    "Planning post-quantum migration timelines with resource estimates for curves such as P-256",
    "Illustrating the abelian hidden subgroup problem in two dimensions",
  ],
  relatedTerms: [
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "hidden-subgroup-problem", term: "Hidden Subgroup Problem" },
    { slug: "integer-factorization", term: "Integer Factorization" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "harvest-now-decrypt-later", term: "Harvest Now, Decrypt Later" },
    { slug: "resource-estimation", term: "Resource Estimation" },
    { slug: "period-finding", term: "Period Finding" },
  ],
  misconceptions: [
    "Elliptic-curve cryptography is not safer against quantum attacks than RSA. Roetteler et al. find P-256 needs 2,330 logical qubits, fewer than the 6,146 for 3072-bit RSA at similar classical security.",
    "The discrete logarithm problem is not hard in every group. In the additive group of integers mod N, for example, 'g^L = x' becomes L·g ≡ x, solved by one modular inversion (QuantumAtlas note); security depends on the group chosen.",
    "Shor's discrete-log algorithm is not a separate idea from factoring. Both are abelian hidden subgroup problems solved by Fourier sampling.",
    "Larger classical key sizes do not restore security against Shor. The quantum cost grows only polynomially in the key size.",
  ],
  comparison: [
    "Discrete log vs factoring: both broken by Shor; Boudot et al. found a 795-bit discrete log took about 3,200 core-years against 1,000 for factoring a 795-bit RSA number, 'not much harder'.",
    "Prime-field vs elliptic-curve discrete log: number field sieve variants work for prime fields; for elliptic curves the required key size grows only linearly with the security level (Boudot et al.), so keys are shorter, and shorter keys need fewer qubits to attack.",
    "Discrete log vs lattice problems: lattice-based schemes are not known to reduce to an abelian HSP, which is why they are candidates for post-quantum cryptography.",
    "Shor vs Proos–Zalka vs Roetteler et al.: Shor gave the algorithm; Proos and Zalka gave the first detailed elliptic-curve circuit (about 1,000 qubits for 160-bit curves); Roetteler et al. simulated full point-addition circuits for NIST curves.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Problem", value: "Given g and x = g^L in a cyclic group, find L" },
    { label: "Quantum algorithm", value: "Shor 1994: polynomial time, via a hidden subgroup in Z/NZ × Z/NZ" },
    { label: "160-bit curve", value: "About 1,000 qubits, vs about 2,000 for equivalent 1024-bit RSA (Proos & Zalka)" },
    { label: "NIST P-256", value: "2,330 logical qubits, 1.26 × 10¹¹ Toffoli gates (Roetteler et al., 2017)" },
    { label: "Classical record (2020)", value: "795-bit prime-field discrete log, about 3,200 core-years (Boudot et al.)" },
  ],
  article: [
    {
      h: "Why it is hard classically",
      p: [
        "In a cyclic group of order N, computing g^L is fast by repeated squaring, but inverting it has no known general shortcut. For discrete logs modulo a prime p, Shor cites the number field sieve as the best known classical method, with running time exp(O((log p)^{1/3}(log log p)^{2/3})). Boudot, Gaudry, Guillevic, Heninger, Thomé and Zimmermann reported a 2020 record: a discrete logarithm modulo a 795-bit safe prime (the smallest safe prime above RSA-240), computed in about 3,200 core-years with the same software and hardware that factored RSA-240 in about 1,000 core-years. They concluded that computing a discrete logarithm is not much harder than factoring a number of the same size.",
      ],
    },
    {
      h: "Shor's quantum algorithm",
      p: [
        "Shor's algorithm uses two exponent registers. It prepares a superposition over pairs (a, b), computes g^a x^{−b} into a third register, and applies the Fourier transform to both exponent registers. Childs and van Dam describe it as an abelian hidden subgroup problem in Z/NZ × Z/NZ: the function is constant exactly on cosets of a line-shaped subgroup whose slope is the logarithm. Each measurement returns a pair (c, d) lying on the 'dual' line, which links c and d through L. When c is invertible mod N, L follows by one modular division; otherwise one repeats.",
        "Proos and Zalka worked out the elliptic-curve version in detail for curves over prime fields and concluded that a smaller quantum computer can attack elliptic curves further beyond current classical capability than it can attack RSA: around 1,000 qubits for a 160-bit curve versus around 2,000 for the comparable 1024-bit RSA modulus.",
      ],
      formula: ["f(a, b) = g^a · x^{−b},   f constant on cosets of H = {(Lβ, β)}", "Measured (c, d) satisfies d ≡ cL (mod N) ⇒ L = d·c⁻¹ when gcd(c, N) = 1"],
    },
    {
      h: "Resource estimates for real curves",
      p: [
        "Roetteler, Naehrig, Svore and Lauter built and classically simulated reversible Toffoli circuits for controlled elliptic-curve point addition over prime fields and scaled them to Shor's full algorithm, which repeats the point addition 2n times. They give at most 9n + 2⌈log₂n⌉ + 10 logical qubits and at most 448n³log₂n + 4090n³ Toffoli gates, and compare with interpolated factoring costs at security levels NIST recommended in 2016.",
      ],
      table: {
        head: ["Curve size (bits)", "Logical qubits", "Toffoli gates", "RSA size at similar security", "RSA qubits", "RSA Toffolis"],
        rows: [
          ["160", "1,466", "2.97 × 10¹⁰", "1024", "2,050", "5.81 × 10¹¹"],
          ["224", "2,042", "8.43 × 10¹⁰", "2048", "4,098", "5.20 × 10¹²"],
          ["256", "2,330", "1.26 × 10¹¹", "3072", "6,146", "1.86 × 10¹³"],
          ["384", "3,484", "4.52 × 10¹¹", "7680", "15,362", "3.30 × 10¹⁴"],
          ["521", "4,719", "1.14 × 10¹²", "15360", "30,722", "2.87 × 10¹⁵"],
        ],
        caption: "Selected rows of Table 2 in Roetteler et al., arXiv:1706.06752. Logical qubits only; error-correction overhead is not included.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A discrete log by hand",
      setup: "Find L with 2^L ≡ 9 (mod 11).",
      steps: [
        "Powers of 2 mod 11: 2, 4, 8, 5, 10, 9, 7, 3, 6, 1 for L = 1…10.",
        "9 appears at L = 6. Check: 2⁶ = 64 = 5·11 + 9.",
        "The group has order N = 10, so L is defined mod 10.",
      ],
      result: "L = 6. Searching the list takes up to N steps, hopeless when N has hundreds of digits. QuantumAtlas arithmetic.",
    },
    {
      title: "Shor's two-register sampling on the same example",
      setup: "Simulate f(a, b) = 2^a·9^b mod 11 on Z/10Z × Z/10Z, apply the 10-point Fourier transform to both registers, and list the outcome distribution.",
      steps: [
        "Exactly ten outcomes (c, d) occur, each with probability 0.1: (0,0), (1,6), (2,2), (3,8), (4,4), (5,0), (6,6), (7,2), (8,8), (9,4).",
        "Each satisfies d ≡ 6c (mod 10), the line whose slope is the logarithm L = 6 (with f written as g^a x^{+b}, the sign is absorbed into the convention).",
        "If c is coprime to 10 (c = 1, 3, 7, 9), L = d·c⁻¹ mod 10; e.g. (3, 8): 3⁻¹ ≡ 7, so L = 8·7 = 56 ≡ 6.",
        "Probability that a run has invertible c: 4/10 = 0.4.",
      ],
      result: "One quantum run yields L with probability 0.4; repeating a few times makes failure unlikely. QuantumAtlas exact simulation.",
    },
    {
      title: "Checking the P-256 numbers",
      setup: "Evaluate Roetteler et al.'s formulas at n = 256 and compare with RSA-3072.",
      steps: [
        "Qubits: 9·256 + 2·⌈log₂256⌉ + 10 = 2304 + 16 + 10 = 2,330, matching the table.",
        "Toffoli upper bound: (448·8 + 4090)·256³ = 7674 × 1.678 × 10⁷ = 1.29 × 10¹¹; the simulated value is 1.26 × 10¹¹.",
        "RSA-3072 needs 6,146 / 2,330 = 2.6 times more qubits and 1.86 × 10¹³ / 1.26 × 10¹¹ = 148 times more Toffolis.",
      ],
      result: "At similar classical security, the curve is the easier quantum target by both measures. QuantumAtlas evaluation of published formulas.",
    },
  ],
  practice: [
    { q: "Find L with 3^L ≡ 13 (mod 17).", a: "Powers of 3 mod 17: 3, 9, 10, 13, … so L = 4." },
    { q: "In Shor's algorithm, what condition on the measured c lets you read off L?", a: "c must be invertible modulo the group order N, i.e. gcd(c, N) = 1." },
    { q: "How many logical qubits do Roetteler et al. estimate for a 384-bit curve?", a: "3,484 (9·384 + 2·9 + 10)." },
    { q: "Why are elliptic-curve keys easier for a quantum attacker than RSA keys of similar security?", a: "Curve key sizes grow only linearly with the classical security level, so the keys are much shorter, and quantum cost grows with key length." },
    { q: "What did Boudot et al. conclude about discrete log vs factoring at 795 bits?", a: "Discrete log was not much harder: about 3,200 core-years vs 1,000 for factoring." },
  ],
  tryIt: [
    { label: "Shor's Algorithm Lab", href: "/shors-algorithm-lab" },
    { label: "Post-Quantum Crypto Lab", href: "/post-quantum-crypto-lab" },
  ],
  sources: [
    { label: "P. W. Shor, “Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer”, arXiv:quant-ph/9508027", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the discrete-log algorithm and the number field sieve running time quoted.", href: "https://arxiv.org/abs/quant-ph/9508027" },
    { label: "A. M. Childs, W. van Dam, “Quantum algorithms for algebraic problems”, arXiv:0812.0380", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the hidden subgroup description in Z/NZ × Z/NZ.", href: "https://arxiv.org/abs/0812.0380" },
    { label: "J. Proos, C. Zalka, “Shor's discrete logarithm quantum algorithm for elliptic curves”, arXiv:quant-ph/0301141", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the ~1,000 vs ~2,000 qubit comparison.", href: "https://arxiv.org/abs/quant-ph/0301141" },
    { label: "M. Roetteler, M. Naehrig, K. M. Svore, K. Lauter, “Quantum Resource Estimates for Computing Elliptic Curve Discrete Logarithms”, arXiv:1706.06752", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the qubit and Toffoli formulas and Table 2.", href: "https://arxiv.org/abs/1706.06752" },
    { label: "F. Boudot et al., “Comparing the difficulty of factorization and discrete logarithm: a 240-digit experiment”, arXiv:2006.06197", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 795-bit records, core-year figures and the key-size growth remark.", href: "https://arxiv.org/abs/2006.06197" },
    { label: "QuantumAtlas calculation", note: "Small discrete logs, exact two-register Fourier sampling for p = 11, and formula evaluations computed with NumPy on 9 December 2026." },
  ],
};
