import type { DeepProfile } from "../deepTypes";

export const shorsAlgorithm: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What the 1995 arXiv paper states and proves",
      body: [
        "The paper is “Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer” by Peter W. Shor, arXiv quant-ph/9508027, submitted 31 August 1995 and revised 29 January 1996, with the journal DOI 10.1137/S0097539795293172. A footnote in the full text says a preliminary version appeared in the Proceedings of the 35th Annual Symposium on Foundations of Computer Science, Santa Fe, 20–22 November 1994, pages 124–134. That is why the algorithm is dated 1994.",
        "The abstract makes a narrow claim: efficient randomized algorithms for factoring and discrete logarithms on a hypothetical quantum computer, with a number of steps polynomial in the input size, such as the number of digits of the integer. “Randomized” means a run can fail and is repeated; “hypothetical” means it is a theorem about a model, not a device report.",
        "The full text pins down the details later papers build on; each statement below was checked in the PDF and applied to this page’s N = 247 example.",
      ],
      bullets: [
        "Register size: the counting register holds q values, where q is the power of 2 with N² ≤ q < 2N². For N = 247 that is q = 65,536 = 2¹⁶, because 247² = 61,009 and 2 × 61,009 = 122,018.",
        "Cost of the arithmetic: modular exponentiation of l-bit numbers takes O(l² log l log log l) time and O(l log l log log l) space with Schönhage–Strassen multiplication, or O(l³) time and O(l) space with ordinary long multiplication. The paper states the overall quantum cost of factoring as O((log N)² (log log N)(log log log N)) steps.",
        "Success of the classical reduction: a random base gives a factor with probability at least 1 − 1/2ᵏ⁻¹, where k is the number of distinct odd prime factors of N. For 247 = 13 × 19, k = 2 and the bound is 1/2; the exact count below is 162 out of 216, or 3/4.",
        "Success of one quantum run: the paper shows the period r is obtained with probability at least φ(r)/(3r), and uses φ(r)/r > δ/log log r for a constant δ to conclude that O(log log r) repetitions suffice. For r = 36, φ(36) = 12 and the bound is 12/108 ≈ 0.111; the exact simulated value is 0.328.",
        "Practical shortcuts the paper itself suggests: try small multiples of a candidate r, and take the least common multiple of candidates from several runs.",
        "Discrete logarithms: the paper’s version uses three registers, two holding exponents a and b mod p − 1 and a third holding gᵃx⁻ᵇ mod p, with Fourier transforms on both exponent registers.",
        "Classical comparison: the paper quotes the number field sieve as running in exp(c (log N)^(1/3) (log log N)^(2/3)) and notes that, since the input is only about log N bits long, this is exponential in the input length.",
      ],
      after: [
        "The paper also credits its sources directly: Simon’s algorithm “inspired the work”, and the quantum Fourier transform construction was found independently by Coppersmith and by Deutsch. Nothing in the paper estimates qubit counts for real key sizes; those numbers come from the later engineering papers in the sections below.",
      ],
    },
    {
      heading: "Factoring 247 with base 2: the powers and the order",
      body: [
        "The site’s lessons trace N = 15 and 21, the dictionary entry N = 91, and the labs 35, 77, 143 and others, all with short periods. This page uses N = 247 = 13 × 19 with base a = 2, whose order 36 is not a power of 2, so every step has real work to do. All numbers here and in the next two sections were computed for this page in Python, the distribution by two independent methods.",
        "First the classical check: gcd(2, 247) = 1, so 2 is a valid base. The table lists 2ˣ mod 247 for x = 0 to 35. Each entry is double the previous one, reduced mod 247 when it passes 246 (for example 128 × 2 = 256 = 247 + 9).",
      ],
      table: {
        caption: "Powers of 2 modulo 247 (computed for this page)",
        headers: ["Exponents x", "2ˣ mod 247"],
        rows: [
          ["0 to 5", "1, 2, 4, 8, 16, 32"],
          ["6 to 11", "64, 128, 9, 18, 36, 72"],
          ["12 to 17", "144, 41, 82, 164, 81, 162"],
          ["18 to 23", "77, 154, 61, 122, 244, 241"],
          ["24 to 29", "235, 223, 199, 151, 55, 110"],
          ["30 to 35", "220, 193, 139, 31, 62, 124"],
          ["36", "1 (the cycle restarts)"],
        ],
      },
      after: [
        "So r = 36. Number theory explains the value: 2 has order 12 modulo 13 and order 18 modulo 19, and the order modulo 247 is lcm(12, 18) = 36. The value at x = 18 is the useful one: 2¹⁸ mod 247 = 77, and 77² = 5,929 = 24 × 247 + 1, so 77 is a square root of 1 modulo 247. It is not 1 and not 246 (which is −1), so it must split N.",
        "The split is visible prime by prime. 77 mod 13 = 12, which is −1 modulo 13, and 77 mod 19 = 1. Therefore 77 + 1 = 78 is divisible by 13 and 77 − 1 = 76 is divisible by 19: gcd(78, 247) = 13 and gcd(76, 247) = 19. A quantum computer is needed only to find the 36; a laptop does the rest.",
      ],
    },
    {
      heading: "Reading the 16-qubit register for 247: peaks, probabilities and continued fractions",
      body: [
        "With t = 16 counting qubits, the ideal circuit’s output distribution can be computed exactly by summing the Fourier transforms of the 36 combs, one per value of the work register. Because 65,536 = 36 × 1,820 + 16, sixteen of the combs have 1,821 teeth and twenty have 1,820. The peaks sit at k × 65,536/36 for k = 0 to 35. Only k = 0, 9, 18 and 27 land on integers (0, 16,384, 32,768 and 49,152); the rest fall between integers, and the probability leaks to neighbours.",
        "The table lists the first ten peaks. “Nearest y” is the integer closest to the peak; the probability is for that exact outcome. The continued-fraction column keeps the last convergent of y/65,536 whose denominator is below 247. A denominator d is the period only if 2ᵈ ≡ 1 (mod 247).",
      ],
      table: {
        caption: "Ideal output distribution for N = 247, a = 2, t = 16 (exact simulation for this page; peaks k = 10 to 35 repeat these probabilities)",
        headers: ["k", "Peak k × 65,536/36", "Nearest y", "P(nearest y)", "Convergent", "2ᵈ mod 247"],
        rows: [
          ["0", "0", "0", "0.02778", "0", "useless (d = 1)"],
          ["1", "1,820.444", "1,820", "0.01382", "1/36", "1, period found"],
          ["2", "3,640.889", "3,641", "0.02667", "1/18", "77"],
          ["3", "5,461.333", "5,461", "0.01900", "1/12", "144"],
          ["4", "7,281.778", "7,282", "0.02355", "1/9", "18"],
          ["5", "9,102.222", "9,102", "0.02355", "5/36", "1, period found"],
          ["6", "10,922.667", "10,923", "0.01900", "1/6", "64"],
          ["7", "12,743.111", "12,743", "0.02667", "7/36", "1, period found"],
          ["8", "14,563.556", "14,564", "0.01382", "2/9", "18"],
          ["9", "16,384.000", "16,384", "0.02778", "1/4", "16"],
        ],
      },
      after: [
        "Summed over all 36 peaks, 77.5% of the probability lands on the nearest integers, 93.1% lands within one step of a peak, and 97.1% within three steps. Of the 72 immediate neighbours, 71 still produce the right fraction k/36 under continued fractions, because they lie within 1/(2 × 65,536) of it. The guarantee in Shor’s paper is exactly this: any y within 1/2ᵗ⁺¹ of k/r recovers k/r when 2ᵗ ≥ N².",
        "A full trace for one run: y = 9,102. Then 9,102/65,536 has continued-fraction coefficients [0; 7, 4, 1, 226, 1, 3] and convergents 0, 1/7, 4/29, 5/36, 1,134/8,165, … The last convergent with denominator below 247 is 5/36, which differs from 9,102/65,536 by 3.4 × 10⁻⁶, less than 1/131,072 ≈ 7.6 × 10⁻⁶. Since 2³⁶ ≡ 1 (mod 247), r = 36 in one run.",
        "A run can also return a divisor of r, because k/36 is reduced to lowest terms whenever k shares a factor with 36. Suppose three runs give y = 10,923, then 18,204, then 16,384. Their convergents are 1/6, 5/18 and 1/4. After two runs the least common multiple is lcm(6, 18) = 18, and 2¹⁸ mod 247 = 77, not 1, so keep going. After the third, lcm(18, 4) = 36 and 2³⁶ ≡ 1, so r = 36. Over the whole distribution, using convergents as above, one run yields r directly with probability 0.328 (about 3 runs expected), the lcm of two runs equals r with probability 0.654, and the lcm of three runs with probability 0.822.",
      ],
      code: {
        caption: "Exact output distribution and continued fractions for N = 247, a = 2, t = 16. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "from fractions import Fraction",
          "from math import gcd",
          "N, a, t = 247, 2, 16",
          "Q = 2**t",
          "f = np.array([pow(a, x, N) for x in range(Q)])",
          "probs = np.zeros(Q)",
          "for v in np.unique(f):  # one comb per work-register value",
          "    amp = np.fft.fft((f == v).astype(float)) / Q",
          "    probs += np.abs(amp)**2",
          "print(\"total probability:\", round(probs.sum(), 6))",
          "for y in [9102, 10923, 18204, 16384]:",
          "    frac = Fraction(y, Q).limit_denominator(N - 1)",
          "    print(y, round(probs[y], 5), frac, \"2^d mod N =\", pow(a, frac.denominator, N))",
          "h = pow(a, 36 // 2, N)",
          "print(\"a^(r/2) mod N =\", h, \"factors:\", gcd(h - 1, N), gcd(h + 1, N))",
          "# output:",
          "# total probability: 1.0",
          "# 9102 0.02355 5/36 2^d mod N = 1",
          "# 10923 0.019 1/6 2^d mod N = 64",
          "# 18204 0.01382 5/18 2^d mod N = 77",
          "# 16384 0.02778 1/4 2^d mod N = 16",
          "# a^(r/2) mod N = 77 factors: 19 13",
        ],
      },
    },
    {
      heading: "Which bases work for 247: all 216 residues sorted by order",
      body: [
        "There are φ(247) = 12 × 18 = 216 residues coprime to 247. A base fails in one of two ways: its order is odd, so there is no a^(r/2), or its order is even but a^(r/2) ≡ −1 (mod 247), so the gcds return only 1 and 247. The table counts every base by its order and outcome.",
      ],
      table: {
        caption: "Outcome of the classical reduction for every base coprime to 247 (computed for this page)",
        headers: ["Order r", "Bases with this order", "Odd order (fail)", "a^(r/2) ≡ −1 (fail)", "Gives a factor"],
        rows: [
          ["1", "1", "1", "0", "0"],
          ["2", "3", "0", "1", "2"],
          ["3", "8", "8", "0", "0"],
          ["4", "4", "0", "0", "4"],
          ["6", "24", "0", "8", "16"],
          ["9", "18", "18", "0", "0"],
          ["12", "32", "0", "0", "32"],
          ["18", "54", "0", "18", "36"],
          ["36", "72", "0", "0", "72"],
          ["Total", "216", "27", "27", "162"],
        ],
      },
      after: [
        "So 162 of 216 bases, exactly 3/4, give a factor, comfortably above Shor’s guaranteed 1/2 for a number with two odd prime factors. A concrete failure is a = 10. Its order is 18, and 10⁹ mod 247 = 246, which is −1. The reason is visible prime by prime: 10 has order 6 modulo 13 and order 18 modulo 19, and both orders contain exactly one factor of 2. Then 10⁹ is −1 modulo both primes at once, and the square root of 1 that the method relies on is the trivial one. Base 2 works because its orders modulo 13 and 19 are 12 and 18, which contain different powers of 2 (4 and 2), so 2¹⁸ is −1 modulo 13 but +1 modulo 19.",
      ],
    },
    {
      heading: "Kitaev’s eigenvalue route and how few qubits the circuit can use",
      body: [
        "Kitaev’s paper “Quantum measurements and the Abelian Stabilizer Problem” (arXiv quant-ph/9511026, November 1995) reaches the same results by measuring eigenvalues. For factoring, the operator is the multiplication map U|y⟩ = |2y mod 247⟩ on the 36 residues in the cycle of 2. Its eigenvectors are |uₛ⟩ = (1/6) Σₖ e^(−2πi sk/36) |2ᵏ mod 247⟩ for s = 0 to 35, with eigenvalues e^(2πi s/36). The starting state |1⟩ is an equal superposition of all 36 eigenvectors, so phase estimation on |1⟩ returns s/36 for a random s. This page checked the eigenvalue relation numerically for s = 5 to a precision of 10⁻¹⁴.",
        "Phase estimation needs controlled powers U, U², U⁴, …, U^(2¹⁵). Each is a multiplication by a constant that a classical computer precomputes: 2^(2ʲ) mod 247 for j = 0 to 15 gives 2, 4, 16, 9, 81, 139, 55, 61, and then the six values 16, 9, 81, 139, 55, 61 repeat. So the 16 controlled multiplications use only eight different constants. This is the general structure of the circuit: t controlled modular multiplications, each costing roughly a quadratic number of gates with schoolbook arithmetic, which is where the cubic total comes from.",
        "Phase estimation also allows the counting register to be measured one qubit at a time, with classical feedback deciding the next rotation (the iterative form, covered on this site’s iterative phase estimation page). Compact circuits rely on this. The table compares qubit counts for N = 247 and for 2048-bit RSA across published constructions.",
      ],
      table: {
        caption: "Logical qubit counts by construction (formulas from the cited papers, evaluated for this page; the 2025 value is the author’s reported figure)",
        headers: ["Construction", "Qubit formula", "N = 247 (n = 8)", "n = 2048"],
        rows: [
          ["Full counting register plus work register (illustration)", "2n + n, arithmetic ancillas not counted", "24", "6,144"],
          ["Beauregard 2002", "2n + 3", "19", "4,099"],
          ["Gidney and Ekerå 2019, abstract circuit model", "3n + 0.002 n lg n", "about 24", "about 6,189"],
          ["Gidney 2025, approximate residue arithmetic", "reported per key size", "not given", "1,399"],
        ],
      },
      after: [
        "The 2025 figure is below 2n. Gidney credits approximate residue arithmetic from Chevignard, Fouque and Schrottenloher (2024), whose own version his paper describes as using a bit more than 0.5n logical qubits but about 2 trillion Toffolis, as one of the three main sources of the reduction, alongside yoked surface codes for idle qubits and magic state cultivation. His construction keeps the qubit saving while cutting that Toffoli count by more than 100 times.",
      ],
    },
    {
      heading: "RSA-2048 estimates from 2009 to 2025, with their assumptions",
      body: [
        "With error correction, each logical qubit becomes hundreds of physical qubits and each Toffoli gate needs a magic state. Gidney and Ekerå’s 2019 paper (arXiv 1905.09749, published in Quantum in 2021) tabulates earlier full-stack estimates for n = 2048 next to its own; Gidney’s 2025 paper (arXiv 2505.15917) adds a new point. The table collects the authors’ reported values.",
        "The 2019 and 2025 figures share one hardware model: a square grid of superconducting qubits with nearest-neighbour connections, a uniform 0.1% (10⁻³) gate error rate, a 1 µs surface-code cycle and a 10 µs control reaction time. Older rows used different assumptions, and Gidney and Ekerå warn that their own estimates carry large systematic uncertainties.",
      ],
      table: {
        caption: "Published full-stack estimates for factoring 2048-bit RSA (authors’ reported values; rows to 2019 as tabulated in Gidney and Ekerå 2019, Table 2)",
        headers: ["Estimate", "Physical qubits", "Expected runtime", "Toffoli gates", "Volume (megaqubit-days)"],
        rows: [
          ["Van Meter et al. 2009", "6,500 million", "410 days", "not tabulated", "2,600,000"],
          ["Jones et al. 2010", "620 million", "10 days", "not tabulated", "6,200"],
          ["Fowler et al. 2012", "1,000 million", "1.1 days", "340 billion", "1,100"],
          ["O’Gorman et al. 2017", "230 million", "3.7 days", "not tabulated", "850"],
          ["Gheorghiu et al. 2019", "170 million", "1 day", "not tabulated", "170"],
          ["Gidney and Ekerå 2019", "20 million", "0.31 days (about 7.4 hours)", "2.7 billion", "5.9"],
          ["Gidney 2025", "897,864 (reported as under one million)", "4.96 days (reported as under a week)", "6.5 billion", "about 4.5 (product computed for this page)"],
        ],
      },
      after: [
        "The 2025 paper trades time for space. Compared with 2019 it uses about 22 times fewer physical qubits (20 million ÷ 897,864) but about 2.4 times more Toffoli gates (6.5 billion against 2.7 billion) and runs 16 times longer (4.96 days against 0.31 days). Its runtime comes from about 9.2 expected attempts of 12.07 hours each, 4.63 days before an adjustment for logical errors. It uses code distance 25 for active qubits, stores idle qubits in yoked surface codes at 430 physical qubits per logical qubit, and makes Toffoli states in six factories fed by magic state cultivation.",
        "The 2019 runtime has the same structure: 5.1 hours per run with a 31% retry risk (Table 3) gives 5.1 ÷ 0.69 ≈ 7.4 hours expected, the 0.31 days in Table 2.",
      ],
    },
    {
      heading: "How the cost scales with key size",
      body: [
        "A cubic gate count means doubling n multiplies the Toffoli count by about 8 and the logical qubits by about 2. The published tables come close to that. The table puts Gidney’s 2025 logical costs (Table 5 of that paper) next to Gidney and Ekerå’s 2019 physical costs per run (Table 3 of that paper). Blank cells mean the paper does not give that size.",
      ],
      table: {
        caption: "Resource estimates by RSA modulus size (authors’ reported values)",
        headers: ["RSA bits n", "2025 logical qubits", "2025 Toffoli gates", "2019 physical qubits per run", "2019 hours per run"],
        rows: [
          ["1024", "742", "1.1 × 10⁹", "9.7 million", "1.3"],
          ["1536", "1,074", "3.1 × 10⁹", "—", "—"],
          ["2048", "1,399", "6.5 × 10⁹", "20 million", "5.1"],
          ["3072", "2,043", "1.9 × 10¹⁰", "38 million", "12"],
          ["4096", "2,692", "4.0 × 10¹⁰", "55 million", "22"],
          ["6144", "3,978", "1.2 × 10¹¹", "—", "—"],
          ["8192", "5,261", "2.7 × 10¹¹", "—", "—"],
        ],
      },
      after: [
        "From the 2025 column, doubling n from 1024 to 2048 multiplies Toffolis by 5.9, from 2048 to 4096 by 6.2 and from 4096 to 8192 by 6.8, a little under the factor of 8 that a pure n³ law gives; logical qubits grow by factors of 1.89 and 1.92, close to linear. The lesson is that moving from RSA-2048 to RSA-4096 buys a constant factor of roughly six in attack cost, not a change of kind, which is why the response to Shor is new algorithms rather than longer RSA keys.",
      ],
    },
    {
      heading: "Variants after Shor: Regev’s multidimensional circuit and elliptic curves",
      body: [
        "Oded Regev’s “An Efficient Quantum Factoring Algorithm” (arXiv 2308.06572, first posted 12 August 2023, revised January 2024) replaces one large exponentiation by many smaller ones in several dimensions. The abstract states that an n-bit integer can be factored by running a circuit with Õ(n^(3/2)) gates √n + 4 times, independently, followed by polynomial-time classical post-processing. Shor’s algorithm needs Õ(n²) gates per run with fast multiplication. For n = 2048, √2048 + 4 ≈ 49.3, so about 50 runs, each with a gate count smaller by a factor of order √2048 ≈ 45 before constants.",
        "The full text lists the costs. The circuit needs O(n^(3/2)) qubits, which the paper notes is more than the O(n) of optimized Shor circuits, and it says space can matter a great deal in practice. Correctness rests on a heuristic number-theoretic assumption, similar in spirit to those behind classical sub-exponential factoring. The paper cites Ragavan and Vaikuntanathan for reducing the space to O(n log n) qubits, and states that hidden constants might make the algorithm inefficient for sizes such as 2048 bits. Gidney’s 2025 estimate does not use Regev’s method; it lists it only among prior work.",
        "Shor’s discrete-logarithm version also applies to elliptic-curve groups, where key sizes are much smaller; the paper below pairs a 256-bit curve with RSA-3072 as comparable classical security. Roetteler, Naehrig, Svore and Lauter (arXiv 1706.06752, 2017) built and classically simulated reversible circuits for elliptic-curve point addition over prime fields. Their abstract bounds the cost at 9n + 2⌈log₂ n⌉ + 10 qubits and 448 n³ log₂ n + 4,090 n³ Toffoli gates. For n = 256 the qubit formula gives 2,304 + 16 + 10 = 2,330, matching their table.",
      ],
      table: {
        caption: "Elliptic-curve discrete logarithm versus RSA in Roetteler et al. 2017, Table 2 (authors’ values; their RSA column is interpolated from an earlier circuit study, not from the 2019 or 2025 estimates)",
        headers: ["Curve field bits", "Logical qubits", "Toffoli gates", "Comparable RSA bits", "RSA qubits", "RSA Toffoli gates"],
        rows: [
          ["224", "2,042", "8.43 × 10¹⁰", "2048", "4,098", "5.20 × 10¹²"],
          ["256", "2,330", "1.26 × 10¹¹", "3072", "6,146", "1.86 × 10¹³"],
          ["384", "3,484", "4.52 × 10¹¹", "7680", "15,362", "3.30 × 10¹⁴"],
          ["521", "4,719", "1.14 × 10¹²", "15360", "30,722", "2.87 × 10¹⁵"],
        ],
      },
      after: [
        "At matched classical security, the curve needs about 2.6 times fewer qubits than RSA in this comparison (2,330 against 6,146 at the 256-bit and 3072-bit level), which is why the authors conclude that elliptic-curve cryptography is the easier quantum target. The RSA Toffoli figures in this table come from an older construction and are far above Gidney and Ekerå’s 2.7 billion for RSA-2048, so compare rows within one paper, not across papers.",
      ],
    },
    {
      heading: "Hardware runs, compiled circuits and how to read a factoring headline",
      body: [
        "Vandersypen, Steffen, Breyta, Yannoni, Sherwood and Chuang reported in 2001 (arXiv quant-ph/0112176; Nature DOI 10.1038/414883a) what their abstract calls the simplest instance of Shor’s algorithm: factoring 15 into 3 and 5 with seven spin-1/2 nuclei in one molecule, controlled by room-temperature liquid-state NMR. The abstract presents the main value of the work as control techniques and a predictive model of decoherence, and does not claim the method scales.",
        "Smolin, Smith and Vargo’s “Pretending to factor large numbers on a quantum computer” (arXiv 1301.7007, 2013; Nature DOI 10.1038/nature12290) explains why small demonstrations need care. If the circuit designer already knows p and q, they can choose a base with period 2, and the circuit reduces to producing one random bit. The authors “factored” 15 with 10 tosses of a quarter, RSA-768 with 20 tosses of a penny and a number they call N-20000 with 20 tosses of another quarter. Their stated position is that an experiment “should be judged not by the size of the number factored but by the size of the period found”, and that it is not legitimate for a compiler to know the answer.",
        "No published hardware run has found the period of a number that is hard for a classical computer, and none has used error-corrected logical qubits at anything like the counts in the tables above. A useful checklist for news items follows.",
      ],
      bullets: [
        "Is it a resource estimate, a simulation, or a hardware run?",
        "What period was found, and was the base or circuit chosen using the known factors? A long period found by a general circuit is the meaningful milestone.",
        "Were the qubits error-corrected logical qubits or bare physical ones, and how many two-qubit gates ran before measurement?",
        "If a qubit count for RSA-2048 is quoted, which error rate, cycle time and reaction time does it assume? The 0.1%, 1 µs and 10 µs triple is the one behind the 20 million and under-a-million figures.",
      ],
    },
    {
      heading: "What NIST’s 2024 standards replace, and what Shor leaves alone",
      body: [
        "NIST’s Computer Security Resource Center announced on 13 August 2024 that the Secretary of Commerce had approved three standards: FIPS 203, the Module-Lattice-Based Key-Encapsulation Mechanism Standard (derived from CRYSTALS-Kyber); FIPS 204, the Module-Lattice-Based Digital Signature Standard (from CRYSTALS-Dilithium); and FIPS 205, the Stateless Hash-Based Digital Signature Standard (from SPHINCS+). NIST’s news release of the same day uses the short names ML-KEM, ML-DSA and SLH-DSA, describes SLH-DSA as a backup built on different mathematics in case ML-DSA proves vulnerable, and says a further signature standard based on FALCON, draft FIPS 206 named FN-DSA, was planned.",
        "The release quotes NIST’s project lead Dustin Moody encouraging administrators to start integrating the standards now because full integration will take time, and saying there is no need to wait for future standards. ML-KEM replaces RSA and elliptic-curve key exchange, and the signature standards replace RSA and elliptic-curve signatures. The concern for data sent today is that recorded ciphertext could be decrypted later by a large enough machine.",
        "Shor’s algorithm does not apply to symmetric ciphers such as AES or to hash functions, which have no hidden period of the required kind; the best known quantum attack on them is Grover-type search, with a quadratic rather than super-polynomial gain. Lattice problems and hash-based signatures likewise have no known efficient quantum algorithm, which is the basis for the new standards, though that is a statement about known attacks rather than a proof. The site’s post-quantum cryptography lesson covers the replacements.",
      ],
    },
  ],
  refs: [
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "arXiv (Peter W. Shor, 1995)", note: "Opened 23 December 2026. Checked the abstract (efficient randomized algorithms, polynomial number of steps), submission dates 31 August 1995 and 29 January 1996, and the DOI 10.1137/S0097539795293172. Also opened the full PDF at arxiv.org/pdf/quant-ph/9508027 for the FOCS 1994 footnote, the choice N² ≤ q < 2N², the modular-exponentiation costs, the 1 − 1/2ᵏ⁻¹ and φ(r)/(3r) bounds, the lcm suggestion, the three-register discrete-log method and the credits to Simon, Coppersmith and Deutsch." },
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev, 1995)", note: "Opened 23 December 2026. Checked the submission date (20 November 1995) and the abstract: a polynomial-time algorithm for the Abelian stabilizer problem, including factoring and discrete logarithms, based on measuring an eigenvalue of a unitary operator." },
    { title: "Circuit for Shor’s algorithm using 2n+3 qubits", url: "https://arxiv.org/abs/quant-ph/0205095", publisher: "arXiv (Stéphane Beauregard, 2002)", note: "Opened 23 December 2026. Checked the abstract: 2n + 3 qubits, O(n³ lg n) elementary gates, depth O(n³), circuit generated classically in polynomial time, no assumption on the number factored." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", url: "https://arxiv.org/abs/1905.09749", publisher: "arXiv (Craig Gidney and Martin Ekerå, 2019; Quantum 5, 433, 2021)", note: "Opened 23 December 2026. Checked the abstract’s assumptions (10⁻³ gate error, 1 µs cycle, 10 µs reaction time) and the formulas 3n + 0.002 n lg n logical qubits and 0.3 n³ + 0.0005 n³ lg n Toffolis. Also opened the full PDF at arxiv.org/pdf/1905.09749 for Table 2 (earlier estimates with qubits, days and volume), Table 3 (cost per key size and retry risk) and the 2.7 billion Toffoli figure." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv (Craig Gidney, 2025)", note: "Opened 23 December 2026. Checked the abstract (under one million noisy qubits, under a week, same assumptions as 2019, three sources of the reduction). Also opened the full PDF at arxiv.org/pdf/2505.15917 for 1,399 logical qubits, 6.5 billion Toffolis, 897,864 physical qubits, 4.96 days, 12.07 hours per shot, 9.2 expected shots, code distance 25 and Table 5 for other key sizes." },
    { title: "An Efficient Quantum Factoring Algorithm", url: "https://arxiv.org/abs/2308.06572", publisher: "arXiv (Oded Regev, 2023)", note: "Opened 23 December 2026. Checked the abstract: Õ(n^(3/2)) gates per run, √n + 4 independent runs, heuristic number-theoretic assumption. Also opened the full PDF at arxiv.org/pdf/2308.06572 for the O(n^(3/2)) qubit count, the remark on constants at 2048 bits and the citation of Ragavan and Vaikuntanathan’s O(n log n)-qubit version." },
    { title: "Quantum resource estimates for computing elliptic curve discrete logarithms", url: "https://arxiv.org/abs/1706.06752", publisher: "arXiv (Martin Roetteler, Michael Naehrig, Krysta M. Svore and Kristin Lauter, 2017)", note: "Opened 23 December 2026. Checked the abstract’s bounds 9n + 2⌈log₂ n⌉ + 10 qubits and 448 n³ log₂ n + 4,090 n³ Toffolis and the conclusion that elliptic curves are an easier target than RSA. Also opened the full PDF at arxiv.org/pdf/1706.06752 for Table 2 (qubits and Toffolis by curve size, with the interpolated RSA comparison)." },
    { title: "Experimental realization of Shor’s quantum factoring algorithm using nuclear magnetic resonance", url: "https://arxiv.org/abs/quant-ph/0112176", publisher: "arXiv (L. M. K. Vandersypen et al., 2001; Nature)", note: "Opened 23 December 2026. Checked the author list, submission date (30 December 2001), DOI 10.1038/414883a and the abstract: N = 15 factored into 3 and 5 with seven spin-1/2 nuclei using room-temperature liquid-state NMR." },
    { title: "Pretending to factor large numbers on a quantum computer", url: "https://arxiv.org/abs/1301.7007", publisher: "arXiv (John A. Smolin, Graeme Smith and Alex Vargo, 2013; Nature)", note: "Opened 23 December 2026. Checked the abstract (compiled Shor with two coherent qubits for any p × q) and the DOI 10.1038/nature12290. Also opened the full PDF at arxiv.org/pdf/1301.7007 for the coin-toss runs (15, RSA-768, N-20000) and the stated criterion that experiments be judged by the size of the period found." },
    { title: "NIST Releases First 3 Finalized Post-Quantum Encryption Standards", url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards", publisher: "NIST (US National Institute of Standards and Technology), 2024", note: "Opened 23 December 2026. Checked the release date (13 August 2024), the three standards FIPS 203 ML-KEM, FIPS 204 ML-DSA and FIPS 205 SLH-DSA with their source submissions, the planned FN-DSA draft FIPS 206 based on FALCON, and Dustin Moody’s advice to start integrating now. The matching CSRC announcement at csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved was also opened for the formal FIPS titles." },
  ],
};
