import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const integerFactorization: DictionaryTerm = {
  slug: "integer-factorization",
  term: "Integer Factorization",
  shortDefinition: "Writing a composite number as a product of primes. For numbers that are the product of two large primes, the best known classical method, the number field sieve, takes superpolynomial time; the 2020 record of a 250-digit (829-bit) RSA challenge number took about 2,700 core-years. Shor's algorithm factors in polynomial time on a fault-tolerant quantum computer, which is what motivates post-quantum replacements for RSA.",
  category: "Complexity & Theory",
  definition: "Multiplying two primes is easy; recovering them from the product is not, as far as anyone knows. RSA public-key cryptography depends on that gap: the public key contains a number n = p·q, and anyone who can factor n can derive the private key. Classically, the best method for such numbers is the number field sieve, whose running time grows faster than any polynomial in the number of digits but slower than exponential. Records come from large distributed computations: in 2020 Boudot and colleagues factored RSA-240 (795 bits) in about 1,000 core-years and RSA-250 (829 bits) in about 2,700. Shor's 1994 algorithm reduces factoring to finding the order of a random number modulo n, which a quantum computer does in polynomial time with the quantum Fourier transform. Smolin, Smith and Vargo noted in 2013 that experiments had factored numbers no larger than 21. Small demonstrations, such as IBM and Stanford's 2001 NMR experiment factoring 15, relied on 'compiling' the circuit with knowledge of the answer, and Smolin, Smith and Vargo showed in 2013 that such compiled demonstrations can be made to 'factor' arbitrarily large numbers with two qubits, which proves nothing.",
  technicalDefinition: "Shor (arXiv:quant-ph/9508027) reduces factoring an odd composite n that is not a prime power to order finding: pick random x coprime to n, find the order r (least r with x^r ≡ 1 mod n); if r is even and x^{r/2} ≢ −1 (mod n), then gcd(x^{r/2} − 1, n) is a nontrivial factor. If n has k distinct odd prime factors, a random x is good with probability at least 1 − 1/2^{k−1}. Shor's quantum factoring runs in O((log n)²(log log n)(log log log n)) steps on a quantum computer plus polynomial classical post-processing; he cites the number field sieve's classical cost as exp(c(log n)^{1/3}(log log n)^{2/3}).",
  analogy: "A combination lock whose code is the pair of primes. Checking a guessed pair takes one multiplication; finding the pair from the lock alone takes an astronomical number of tries with the best known classical lock-picking tools. Shor's algorithm listens for a periodic 'click' in the lock's mechanism, which gives the code away.",
  useCases: [
    "Security basis of RSA encryption and signatures",
    "Benchmarking classical algorithms and hardware via public factoring records",
    "The flagship example of an exponential quantum speedup over the best known classical method",
    "Driving post-quantum cryptography migration and 'harvest now, decrypt later' risk assessments",
  ],
  relatedTerms: [
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "period-finding", term: "Period Finding" },
    { slug: "discrete-logarithm-problem", term: "Discrete Logarithm Problem" },
    { slug: "resource-estimation", term: "Resource Estimation" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "hidden-subgroup-problem", term: "Hidden Subgroup Problem" },
    { slug: "np-complete", term: "NP-Complete" },
  ],
  misconceptions: [
    "Factoring is not known to be NP-complete. Breaking it with Shor does not imply quantum computers solve NP-complete problems.",
    "A quantum 'factoring record' is not evidence of progress unless the circuit was built without using the answer. Smolin, Smith and Vargo factor RSA-768 with a compiled two-qubit circuit and even with coin tosses to make this point.",
    "Factoring is not proved hard classically. It is believed hard because decades of work have produced only superpolynomial algorithms.",
    "Shor's algorithm does not need a number of qubits proportional to the number of possible factors. Zalka-style constructions, as cited by Smolin et al., use about 2 + (3/2)log₂n qubits for an n to be factored, before error correction.",
  ],
  comparison: [
    "Factoring vs discrete log: both are abelian hidden subgroup problems solved by Shor; Boudot et al. found discrete log at 795 bits only about three times costlier than factoring.",
    "Number field sieve vs Shor: superpolynomial exp(c(log n)^{1/3}(log log n)^{2/3}) classically vs polynomial O((log n)²·log log n·log log log n) quantum steps, per Shor.",
    "Genuine vs compiled quantum factoring: a genuine run implements modular exponentiation for a base chosen without knowing the factors; a compiled run shortcuts it using the answer.",
    "Logical vs physical cost: Shor's step count is in logical operations; with error correction, estimates for 2048-bit RSA are around a million physical qubits (see resource estimation).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Reduction", value: "Factoring n reduces to finding the order r of random x mod n (Shor)" },
    { label: "Good base probability", value: "≥ 1 − 1/2^{k−1} for n with k distinct odd prime factors" },
    { label: "Classical record (2020)", value: "RSA-250, 829 bits, ≈ 2,700 core-years (Boudot et al.)" },
    { label: "First NMR demo", value: "15 = 3 × 5 with seven nuclear spins (Vandersypen et al., 2001)" },
    { label: "Warning", value: "Compiled 'factoring' of RSA-768 with two qubits or a coin (Smolin et al., 2013)" },
  ],
  article: [
    {
      h: "From factoring to order finding",
      p: [
        "Shor's reduction is classical. Given an odd n that is not a prime power, choose x at random with gcd(x, n) = 1 and find its order r. Then x^r − 1 = (x^{r/2} − 1)(x^{r/2} + 1) ≡ 0 (mod n). If r is even and x^{r/2} ≢ −1, neither factor is divisible by n, so gcd(x^{r/2} − 1, n) is a proper factor. Shor shows that a random x fails only if r is odd or x^{r/2} ≡ −1, which happens with probability at most 1/2^{k−1} when n has k distinct odd prime factors; for RSA moduli (k = 2) at least half of the bases work.",
        "Everything except order finding runs fast on a classical computer. The quantum part is period finding for a ↦ x^a mod n, whose cost is dominated by modular exponentiation; Shor gives O((log n)²(log log n)(log log log n)) quantum steps in total, using fast multiplication.",
      ],
      formula: ["x^r ≡ 1 (mod n),  r even,  x^{r/2} ≢ −1  ⇒  gcd(x^{r/2} ± 1, n) ∉ {1, n}", "Pr[x good] ≥ 1 − 1/2^{k−1}"],
    },
    {
      h: "Classical records",
      p: [
        "Boudot, Gaudry, Guillevic, Heninger, Thomé and Zimmermann reported in 2020 that they had factored RSA-240 (795 bits) with the number field sieve, at a total cost of about 1,000 core-years on Intel Xeon Gold 6130 cores at 2.1 GHz, and then RSA-250 in roughly 2,700 core-years with similar parameters. The previous record was RSA-768 in 2009. They note their computations were significantly cheaper than extrapolations from earlier records predicted, thanks to algorithmic variants and parameter choices. Those sizes are well below the 2048-bit RSA size that the quantum resource estimates by Gidney and Ekerå (2019) and Gidney (2025) target; see the resource estimation entry.",
      ],
      table: {
        head: ["Number", "Digits", "Bits", "Cost (core-years)", "Year reported"],
        rows: [
          ["RSA-240", "240", "795", "≈ 1,000", "2020"],
          ["RSA-250", "250", "829", "≈ 2,700", "2020"],
        ],
        caption: "From Boudot et al., arXiv:2006.06197. Bit length of RSA-250 recomputed by QuantumAtlas from the number printed in the paper.",
      },
    },
    {
      h: "Quantum demonstrations and their limits",
      p: [
        "Vandersypen, Steffen, Breyta, Yannoni, Sherwood and Chuang implemented the simplest instance of Shor's algorithm in 2001, factoring 15 with seven spin-1/2 nuclei in a molecule controlled by liquid-state NMR, with an 'easy' base a = 11 and a 'difficult' base a = 7, using about 300 radio-frequency pulses for a = 7. NMR used an ensemble of molecules at room temperature rather than pure qubits.",
        "Smolin, Smith and Vargo pointed out that such experiments 'compile' the circuit: they choose the base and simplify modular exponentiation using knowledge of the period, which requires knowing the factors. Taken to the extreme, choosing a base of period 2 reduces Shor's circuit to a single CNOT and a Hadamard, and they 'factored' RSA-768 and a 20,000-bit number this way, and by tossing coins. Their conclusion: the correct measure of difficulty is not the size of the number factored but the length of the period found.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Shor's reduction on n = 15 with every base",
      setup: "For n = 15, find the order r of x = 2, 4, 7, 11 and the factors obtained.",
      steps: [
        "x = 2: 2⁴ = 16 ≡ 1, r = 4; 2² = 4; gcd(3, 15) = 3, gcd(5, 15) = 5.",
        "x = 4: r = 2; 4¹ = 4; gcd(3, 15) = 3, gcd(5, 15) = 5.",
        "x = 7: r = 4; 7² = 49 ≡ 4; gcd(3, 15) = 3, gcd(5, 15) = 5 (the NMR 'difficult' case).",
        "x = 11: r = 2; 11¹ = 11; gcd(10, 15) = 5, gcd(12, 15) = 3 (the NMR 'easy' case).",
      ],
      result: "Every one of these bases works for 15. The bound 1 − 1/2^{k−1} = 1/2 for k = 2 is a worst-case guarantee. QuantumAtlas arithmetic.",
    },
    {
      title: "How much harder was RSA-250 than RSA-240?",
      setup: "Use Boudot et al.'s costs: 1,000 core-years for 795 bits, 2,700 core-years for 829 bits.",
      steps: [
        "Ratio 2,700 / 1,000 = 2.7 for 34 extra bits.",
        "On one core, 2,700 core-years is 2,700 years; on 10,000 cores it is about 99 days.",
        "Multiplying the two printed factors (415 and 414 bits) reproduces RSA-250, an 829-bit, 250-digit number.",
      ],
      result: "Each additional ten digits cost close to three times more in this range. Extrapolating to 2048 bits is not meaningful from two points; it is far beyond reach. QuantumAtlas arithmetic.",
    },
    {
      title: "Qubit counts that ignore error correction",
      setup: "Smolin et al. quote a qubit count of 2 + (3/2)log₂n from Zalka for Shor's algorithm. Evaluate it for n = 15 and for a 768-bit n.",
      steps: [
        "n = 15: log₂15 ≈ 3.9; using 4 bits, 2 + 6 = 8 qubits (their table lists 8).",
        "768-bit n: 2 + 1,152 = 1,154 qubits (their table lists 1,154 for RSA-768).",
        "A compiled circuit for a period-2 base uses 2 qubits regardless of n.",
      ],
      result: "Logical-qubit counts are modest; error correction multiplies them by a large factor, and compiled demonstrations tell us nothing about either. QuantumAtlas evaluation of the quoted formula.",
    },
  ],
  practice: [
    { q: "For n = 21 and x = 2, find r and the factors.", a: "2⁶ = 64 ≡ 1 mod 21, r = 6; 2³ = 8; gcd(7, 21) = 7, gcd(9, 21) = 3." },
    { q: "When does a base x fail in Shor's reduction?", a: "When its order r is odd, or x^{r/2} ≡ −1 (mod n)." },
    { q: "What is the main lesson of Smolin, Smith and Vargo's paper?", a: "Compiled demonstrations prove nothing; difficulty is measured by the period length found, not the size of the number." },
    { q: "How many core-years did RSA-240 take?", a: "About 1,000 core-years (Boudot et al.)." },
    { q: "Is factoring NP-complete?", a: "Not known to be; it is in NP and in BQP." },
  ],
  tryIt: [
    { label: "Shor's Algorithm Lab", href: "/shors-algorithm-lab" },
    { label: "Shor Resource Lab", href: "/shor-resource-lab" },
    { label: "Post-Quantum Crypto Lab", href: "/post-quantum-crypto-lab" },
  ],
  sources: [
    { label: "P. W. Shor, “Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer”, arXiv:quant-ph/9508027", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the reduction to order finding, the 1 − 1/2^{k−1} bound, the quantum step count and the cited number field sieve cost.", href: "https://arxiv.org/abs/quant-ph/9508027" },
    { label: "F. Boudot et al., “Comparing the difficulty of factorization and discrete logarithm: a 240-digit experiment”, arXiv:2006.06197", note: "arXiv abstract page and PDF opened 9 December 2026. Source of RSA-240 and RSA-250 costs, hardware, the RSA-768 previous record and the RSA-250 factors.", href: "https://arxiv.org/abs/2006.06197" },
    { label: "L. M. K. Vandersypen et al., “Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance”, arXiv:quant-ph/0112176", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the seven-spin NMR factorisation of 15, the bases 11 and 7 and the ~300 pulses.", href: "https://arxiv.org/abs/quant-ph/0112176" },
    { label: "J. A. Smolin, G. Smith, A. Vargo, “Pretending to factor large numbers on a quantum computer”, arXiv:1301.7007", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the compiled-circuit critique, the 2 + (3/2)log₂n qubit count and the coin-toss 'factorisations'.", href: "https://arxiv.org/abs/1301.7007" },
    { label: "QuantumAtlas calculation", note: "Orders and gcds for n = 15 and 21, RSA-250 bit length and factor check, and qubit formula evaluations done on 9 December 2026." },
  ],
};
