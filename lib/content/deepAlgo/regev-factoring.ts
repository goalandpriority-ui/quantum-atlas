import type { DeepProfile } from "../deepTypes";

export const regevFactoring: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "What Regev’s Theorem 1.1 states, with its parameters and its one assumption",
      body: [
        "The main result of arXiv 2308.06572 (version 3, 7 January 2024) is Theorem 1.1. Fix d = √n and small numbers b₁, …, b_d of O(log n) bits each; Regev takes the first d primes. Put a_i = b_i². Two lattices in Z^d carry the argument. L contains the vectors z with a₁^z₁ ⋯ a_d^z_d ≡ 1 (mod N). L₀ contains the vectors with b₁^z₁ ⋯ b_d^z_d ≡ ±1 (mod N). Because squaring b’s product gives a’s product, L₀ sits inside L, and any vector of L outside L₀ gives a square root of 1 that is not ±1.",
        "The theorem says that if L has a vector outside L₀ of length at most T = exp(O(√n)), then a quantum circuit of O(n^(3/2) log n) gates, run d + 4 times, plus polynomial-time classical work, finds a factor with constant probability. The length condition is the heuristic. Regev’s heuristic is that, when N is odd and not a prime power, at least half of L lies outside L₀; separately, since det L is below 2^n, Minkowski’s theorem gives vectors of L of length about 2^(√n), though not necessarily outside L₀. He notes a remark of Shparlinski that, under the generalised Riemann hypothesis, L minus L₀ contains a vector of zeros and ones once d is of order n², which is far too many bases to give a fast algorithm.",
        "The quantum procedure uses three parameters. R = exp(C√n) for a large constant C sets the width of a discrete Gaussian; D, a power of two between 2√d R and 4√d R, sets the size of the box of exponent vectors; and log₂ D, which is O(√n), is the number of squarings. Regev proves that each run outputs, within statistical distance 1/poly(d), a nearly uniform point of the dual lattice L* taken modulo whole numbers, shifted by Gaussian noise of width about 1/R. Pomerance’s result on random generation of finite abelian groups gives the count d + 4: that many random dual points generate all of L*/Z^d with probability at least 1/2.",
        "Two further results in the paper are worth knowing. With stronger, super-polynomial classical post-processing, the circuit can shrink: for 0 < ε ≤ 1/2, circuits of Õ(n^(3/2 − ε)) gates, n^(1/2 + ε) runs and classical time exp(Õ(n^(2ε))). And the depth of each run is smaller than in Shor’s original circuit by a factor of about √n. Regev also writes that the analysis is asymptotic and that hidden constants might make the algorithm inefficient at sizes such as 2048 bits, and that with schoolbook arithmetic the comparison at such sizes is roughly n^2.5 gates for his circuit against n³ for Shor’s.",
        "The assumption no longer has to be taken on trust. Cédric Pilatte’s paper (arXiv 2404.16450, first posted 25 April 2024; Forum of Mathematics, Pi, volume 14, 2026) proves a version of it using zero-density estimates from analytic number theory, and its abstract states that this gives unconditional correctness for Regev’s algorithm and the variants that followed. Ragavan and Vaikuntanathan describe it as removing the conjecture by allowing larger bases.",
      ],
    },
    {
      heading: "The exponent lattice of N = 221 for the bases 2, 3 and 5",
      body: [
        "The site’s lessons and the Shor page use 15, 21, 35, 77, 91, 143 and 247, so this page takes N = 221 = 13 × 17. It has n = 8 bits, which makes d = ⌈√8⌉ = 3, and the first three primes 2, 3 and 5 are all coprime to 221. Their squares are a = (4, 9, 25). Computed for this page: the multiplicative orders of 4, 9 and 25 modulo 221 are 12, 24 and 8, and together they generate a subgroup of 48 elements out of φ(221) = 192. The unsquared primes 2, 3 and 5 generate all 192.",
        "A brute-force search for the smallest vectors in each coordinate direction gives the Hermite (triangular) basis (1, 5, 1), (0, 6, 2), (0, 0, 8), with determinant 1 × 6 × 8 = 48. That the determinant equals the subgroup size is Ekerå and Gärtner’s Lemma 4 in their 2023 paper on discrete logarithms, which uses it to bound det L below 2^n for any modulus; with d = √n, Minkowski-type reasoning then promises vectors of length about 2^(n/d) = 2^(√n). Exact LLL reduction of the Hermite basis, run for this page, gives (−1, 1, 1), (3, 3, −1) and (3, −3, 5), of squared lengths 3, 19 and 43.",
        "The table lists the shortest vectors of L, one from each ± pair, with the square root of 1 that each produces. Over all of L, the product b^z takes exactly four values, 1, 220, 103 and 118, which are the four square roots of 1 modulo 221. So L₀ (roots 1 and 220) is exactly half of L, matching the at-least-half heuristic.",
      ],
      table: {
        caption: "Shortest vectors of the lattice L for N = 221, a = (4, 9, 25), with s = 2^z₁ × 3^z₂ × 5^z₃ mod 221 (computed for this page)",
        headers: ["Vector z", "‖z‖²", "s", "In L₀?", "gcd(s − 1, 221), gcd(s + 1, 221)"],
        rows: [
          ["(−1, 1, 1)", "3", "118", "No", "13, 17"],
          ["(−2, 2, 2)", "12", "1", "Yes", "trivial"],
          ["(−3, −3, 1)", "19", "220", "Yes", "trivial"],
          ["(−2, −4, 0)", "20", "103", "No", "17, 13"],
          ["(−4, −2, 2)", "24", "103", "No", "17, 13"],
          ["(−3, 3, 3)", "27", "118", "No", "13, 17"],
          ["(−1, −5, −1)", "27", "220", "Yes", "trivial"],
          ["(−5, −1, 3)", "35", "220", "Yes", "trivial"],
        ],
      },
      code: {
        caption: "Finding short vectors of L for N = 221 and the roots they give. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "from itertools import product",
          "from math import gcd",
          "N, b = 221, (2, 3, 5)               # toy modulus and small prime bases",
          "a = [x * x % N for x in b]          # a_i = b_i^2 mod N",
          "def prod_pow(base, z):",
          "    out = 1",
          "    for x, e in zip(base, z):",
          "        out = out * pow(x, e, N) % N",
          "    return out",
          "box = product(range(-3, 4), repeat=3)",
          "L = [z for z in box if any(z) and prod_pow(a, z) == 1]",
          "L.sort(key=lambda z: sum(e * e for e in z))",
          "for z in L[:6]:",
          "    s = prod_pow(b, z)              # a square root of 1 mod N",
          "    kind = 'trivial' if s in (1, N - 1) else 'nontrivial'",
          "    print(z, s, kind, gcd(s - 1, N), gcd(s + 1, N))",
          "# Output:",
          "# (-1, 1, 1) 118 nontrivial 13 17",
          "# (1, -1, -1) 118 nontrivial 13 17",
          "# (-2, 2, 2) 1 trivial 221 1",
          "# (2, -2, -2) 1 trivial 221 1",
          "# (-3, -3, 1) 220 trivial 1 221",
          "# (3, 3, -1) 220 trivial 1 221",
        ],
      },
      after: [
        "The shortest vector is a relation a classical sieve would also love: 4 × 9⁻¹ × 25⁻¹ ≡ 1 means 2² ≡ 15² (mod 221), and (15 − 2)(15 + 2) = 13 × 17. At this size it is easy by hand. The point of Regev’s method is that for a 2048-bit N the lattice has 46 dimensions and determinant up to 2^2048, and nobody knows a fast classical way to find a basis for it; the quantum runs supply that information.",
      ],
    },
    {
      heading: "Tracing one run for N = 221: exponent bits, six squarings and the measured distribution",
      body: [
        "For this toy run the parameters follow Regev’s rules: R = 10 and D = 64, which lies in the required range from 2√3 × 10 ≈ 34.6 to 4√3 × 10 ≈ 69.3. Each coordinate needs log₂ 64 = 6 qubits, so the exponent register has 18 qubits and the work register 8. Shor’s rule N² ≤ 2ᵗ < 2N² would give a 16-qubit exponent register and 16 squarings for this N; the multidimensional circuit uses 6 squarings, at the price of more exponent qubits.",
        "The table traces the arithmetic for one basis state of the superposition, z = (3, −2, 5). The register computes the product with offset exponents z_i + 32 = (35, 30, 37), whose 6-bit forms are 100011, 011110 and 100101. Each step squares the running value e and multiplies it by the product of the a_i whose current bit is 1. The products of small bases, such as 9 × 25 = 225, are formed before they touch e; in Regev’s analysis a balanced tree does this for all d bases in O(d log³ d) operations per step.",
      ],
      table: {
        caption: "Left-to-right multi-base exponentiation for z = (3, −2, 5), N = 221, a = (4, 9, 25), D = 64 (computed for this page)",
        headers: ["Step j", "Bits of (35, 30, 37)", "e² mod 221", "Small product", "New e"],
        rows: [
          ["0", "1, 0, 1", "1", "4 × 25 = 100", "100"],
          ["1", "0, 1, 0", "55", "9", "53"],
          ["2", "0, 1, 0", "157", "9", "87"],
          ["3", "0, 1, 1", "55", "9 × 25 = 225", "220"],
          ["4", "1, 1, 0", "1", "4 × 9 = 36", "36"],
          ["5", "1, 0, 1", "191", "100", "94"],
        ],
      },
      after: [
        "The final value 94 equals 4³⁵ × 9³⁰ × 25³⁷ mod 221 computed directly. The quantum circuit does this for all 262,144 basis states at once, weighted by the Gaussian amplitudes exp(−π‖z‖²/100).",
        "An exact state-vector calculation for this page then applied the Fourier transform over Z₆₄ to each coordinate and computed the probability of all 262,144 outcomes. The dual lattice L* has 48 points modulo whole numbers, the same as the subgroup size. Of the output probability, 64.1% lands within distance 0.05 of one of those points, 99.5% within 0.1 and 99.98% within Regev’s noise scale δ = √d/(√2 R) ≈ 0.122; the mean distance is 0.045. The most likely single outcome has probability 0.00022, against 0.0000038 for a uniform guess. Dual points with denominators such as 3 and 24 cannot be hit exactly on a grid of spacing 1/64.",
      ],
    },
    {
      heading: "From seven noisy samples to the factor 13: building L′ and running LLL",
      body: [
        "Regev’s post-processing takes m = d + 4 samples w₁, …, w_m, puts them as the rows of an m × d matrix W, and builds the lattice L′ in dimension d + m generated by the columns of the block matrix with I_d and 0 on top and S·W and S·I_m below, where S = 1/δ. A vector of L lifts to a vector of L′ whose first d entries are z and whose last m entries are S times the distance of each ⟨w_j, z⟩ from an integer, which is small because each w_j is near a dual point. A vector not in L has some ⟨w_j, z⟩ far from an integer and therefore a long lift. LLL, which finds a vector within a factor 2^(k/2) of the shortest in dimension k, then exposes the short lifts.",
        "For the toy, δ ≈ 0.122 gives S ≈ 8.16; this page used S = 8 and multiplied the whole lattice by 8 so that every entry is an integer, with the samples written as w = k/64. Seven samples drawn from the exact distribution with a fixed random seed were k = (39, 57, 40), (57, 21, 42), (49, 24, 27), (14, 25, 57), (19, 5, 18), (55, 38, 16) and (0, 16, 48). The table shows why z = (1, −1, −1) gives a short lift: every inner product lands within 0.094 of an integer.",
      ],
      table: {
        caption: "Inner products of the seven samples with z = (1, −1, −1) and with the non-lattice vector (1, 0, −1) (computed for this page)",
        headers: ["Sample k (w = k/64)", "⟨k, z⟩", "⟨w, z⟩", "Distance to integer", "Distance for (1, 0, −1)"],
        rows: [
          ["(39, 57, 40)", "−58", "−0.906", "0.094", "0.016"],
          ["(57, 21, 42)", "−6", "−0.094", "0.094", "0.234"],
          ["(49, 24, 27)", "−2", "−0.031", "0.031", "0.344"],
          ["(14, 25, 57)", "−68", "−1.063", "0.063", "0.328"],
          ["(19, 5, 18)", "−4", "−0.063", "0.063", "0.016"],
          ["(55, 38, 16)", "1", "0.016", "0.016", "0.391"],
          ["(0, 16, 48)", "−64", "−1.000", "0", "0.250"],
        ],
      },
      after: [
        "In the scaled lattice the lift of (1, −1, −1) is (8, −8, −8, 6, −6, −2, −4, −4, 1, 0), of length √301 ≈ 17.3, while the tenth root of the lattice’s determinant, 8³ × 64⁷, is about 34.3. Exact LLL put exactly this vector first. Its first three coordinates divided by 8 are (1, −1, −1), which is in L, and the square root 118 gives the factors 13 and 17. The next four reduced vectors began with (−2, 1, 1), (1, 2, −1), (−1, −2, −1) and (1, 0, −1), none in L, so the final membership check matters.",
        "Repeating the whole pipeline 100 times, each time with seven fresh samples, the first reduced vector was ±(1, −1, −1) in all 100 trials, and on average 1.58 of the ten reduced vectors had first coordinates in L. This page tested every reduced vector for membership in L rather than applying the Gram–Schmidt cut-off in Regev’s Claim 5.1; at this size the two give the same answer. A toy this small says nothing about constants at 2048 bits.",
      ],
    },
    {
      heading: "Gates, runs and qubits at 1,024, 2,048 and 4,096 bits",
      body: [
        "The asymptotic claims can be turned into illustrative numbers by keeping only the leading powers of n and dropping logarithms and constants. It is not a resource estimate, but it shows where the saving sits. Per run, Regev’s circuit is smaller than Shor’s by a factor of √n: 32 at n = 1024 and 64 at n = 4096. Across all runs, the √n + 4 repetitions give the saving back, so the totals end up within about 6 to 13 percent of one Shor run in this crude count.",
      ],
      table: {
        caption: "Leading-term illustration of gates and qubits (asymptotic forms from Regev 2023 and Ragavan–Vaikuntanathan; logarithms and constants dropped; computed for this page, not resource estimates)",
        headers: ["n (bits)", "d = ⌈√n⌉", "Runs (√n + 4)", "Shor gates per run (n²)", "Regev gates per run (n^1.5)", "Regev gates over all runs", "Qubits, original Regev (3n^1.5)", "Qubits, Ragavan–Vaikuntanathan at C = 1 (10.32n)"],
        rows: [
          ["1,024", "32", "36", "1.05 × 10⁶", "3.28 × 10⁴", "1.18 × 10⁶", "98,304", "10,568"],
          ["2,048", "46", "49.25, so 50", "4.19 × 10⁶", "9.27 × 10⁴", "4.63 × 10⁶", "278,046", "21,135"],
          ["4,096", "64", "68", "1.68 × 10⁷", "2.62 × 10⁵", "1.78 × 10⁷", "786,432", "42,271"],
        ],
      },
      after: [
        "Squarings show the same picture in a more concrete unit. Regev’s run squares the n-bit register about log₂ R ≈ √n times, about 45 at n = 2048, while Shor’s binary exponentiation squares about 2n = 4,096 times, or multiplies by precomputed constants the same number of times.",
        "The qubit columns show the other side. The 3n^1.5 bound for Regev’s original arithmetic, which Ragavan and Vaikuntanathan state for its parameter choices, is 13 times their own count at n = 2048, matching their claim of about 13 times fewer qubits at that size. Optimised Shor circuits sit lower still, at (2 + o(1))n, about 4,100 logical qubits for n = 2048, and Gidney’s 2025 construction reports 1,399 logical qubits for that size. Regev noted that repeated squaring is what blocks the usual Shor-style space tricks.",
      ],
    },
    {
      heading: "Fibonacci exponents, bad runs, discrete logarithms and pebbling: the follow-up papers",
      body: [
        "Ragavan and Vaikuntanathan’s “Space-Efficient and Noise-Robust Quantum Factoring” (arXiv 2310.00899, posted 2 October 2023, version 5 dated 30 April 2025) attacks both practical weaknesses. For space, they stop squaring. Exponents are written as sums of Fibonacci numbers, so each step is a multiplication of two registers, in outline (x, y) to (y, xy), adapted from Kaliski’s classical reversible method; such multiplications can be done in place, while squaring one register is hard to make reversible without keeping old values. Their Table 1 lists O(n log n) qubits and O(n^1.5 log n) gates with a near-linear multiplier, and (10.32 + o(1))n qubits with a Toom–Cook-style multiplier. They work with Regev’s conjecture in the form that L minus L₀ has a vector of length at most 2^(C√n), and suggest that C ≈ 1 + ε is plausible.",
        "For noise, they change only the classical step. With m = αd runs, of which a fraction p may be corrupted, LLL can detect and filter the bad samples provided p < 1 − (γ + 1)/α; their example α = 7 and γ = 5.9 allows p below 1/70. Regev’s analysis needed every run to be correct. They argue that this relaxes the logical error rate per gate to about 1/n^(1.5+ε).",
        "Ekerå and Gärtner’s “Extending Regev’s factoring algorithm to compute discrete logarithms” (arXiv 2311.05545, version 2 of 31 January 2024) adapts the method to discrete logarithms modulo a prime, with and without precomputation, gives order finding in Z_N* and two routes to the complete factorisation, and proves a robustness result for runs that go wrong. They give resource counts of O(n^(1/2) G + n^(3/2)) gates, with G the cost of one multiplication, and S + (C/log φ + 8 + o(1))n qubits, and their simulations suggest that C ≈ 2 suffices with LLL for 2048-bit moduli. Their summary of concrete sizes is blunt: the circuit may be significantly larger in practice, because it all comes down to constants.",
        "The newest arithmetic result is Kahanamoku-Meyer, Ragavan and Van Kirk’s “Parallel Spooky Pebbling Makes Regev Factoring More Practical” (IACR ePrint 2025/1887, a revision of their EUROCRYPT 2026 paper). Pebbling games model which intermediate values a reversible computation keeps; spooky pebbling allows measuring some away in the Hadamard basis, and they add parallelism. For 4096-bit integers they report a multiplication depth of 193, against 680 for earlier Regev variants and 444 for Shor’s algorithm as reported by Ekerå and Gärtner. Because Regev’s approach still needs more space, they write that Shor likely remains the best candidate for the first large quantum factorisation, while arguing that Regev implementations are far from fully optimised.",
      ],
    },
    {
      heading: "Counting multiplications for RSA-2048: the Ekerå–Gärtner comparison",
      body: [
        "Ekerå and Gärtner’s “A high-level comparison of state-of-the-art quantum algorithms for breaking asymmetric cryptography” (arXiv 2405.14381, May 2024; IACR Communications in Cryptology volume 2, issue 1, 8 April 2025) asks whether any Regev variant beats Ekerå–Håstad (EHS), a Shor-type method that recovers a short discrete logarithm and is among the cheapest known for RSA. Their unit is one call to a modular multiplication circuit treated as a black box, counted per run and over all runs. They state that the metric is deliberately biased in Regev’s favour, because it ignores the extra memory and the cost of many separate runs.",
        "For Regev with Ragavan–Vaikuntanathan arithmetic, the cost per run is 20K multiplications, where K is the number of Fibonacci terms needed to reach the box size D; K is close to log₂ D divided by log₂ of the golden ratio, which this page checked: 96/0.694 ≈ 138, 51/0.694 ≈ 74 and 30/0.694 ≈ 43. The table copies the RSA-2048 rows, where EGR denotes Ekerå and Gärtner’s extensions of Regev’s algorithm with parameters optimised by the authors.",
      ],
      table: {
        caption: "Modular multiplications for RSA-2048 in Ekerå and Gärtner’s Tables 1 to 5 (authors’ reported values; per-run times runs checked for this page)",
        headers: ["Table", "Variant and reduction", "d", "Runs m", "C", "Per run", "Overall"],
        rows: [
          ["1", "Regev with RV arithmetic, LLL", "46", "50", "2.03", "2,760", "138,000"],
          ["2", "EGR, LLL", "181", "181", "1.01", "1,480", "267,880"],
          ["3", "EGR, BKZ-200", "233", "342", "0.55", "860", "294,120"],
          ["4", "EGR, LLL, r = 4", "75", "181", "1.21", "986", "178,466"],
          ["5", "EGR, BKZ-200, r = 2", "131", "342", "0.67", "728", "248,976"],
        ],
      },
      after: [
        "The EHS side of the same tables: without windowing (Table 1) one run costs 6,018 multiplications, or 2,290 per run over 20 runs (45,800 in total) with a tradeoff. With windowing of size 10 (Tables 2 to 5) one run costs 602, or 230 per run over 20 runs. So the best Regev-type per-run figure, 728, is still above EHS’s 602, and overall the gap is a factor of several hundred: 248,976 against 602 is about 414 times. Only in Table 1, against unwindowed EHS, does Regev win per run (2,760 against 6,018), and it loses overall by a factor of about 23.",
        "Their conclusions, in their own framing: without the space-saving optimisations Regev’s algorithm may have a per-run advantage but not an overall one if non-computational quantum memory is cheap; with them it uses more computational memory and does more work per run and overall; further optimisations are needed for any advantage at cryptographic sizes. They call it a coarse comparison and note that error-correction overheads would widen the gap, because Regev-type methods need many more runs.",
      ],
    },
    {
      heading: "The 2025 run on IBM Brisbane for N = 35, and how the quantum step is simulated",
      body: [
        "Yang, Yan, Zheng, Lu, Wei and Long’s “Space-Optimized and Experimental Implementations of Regev’s Quantum Factoring Algorithm” (arXiv 2511.18198, 22 November 2025) is the only hardware run this page found. The paper’s main contribution is circuit-level: a qubit-reuse scheme based on intermediate uncomputation that lowers the space from O(n^(3/2)) to O(n^(5/4)) in its basic form and to O(n log n) in refined versions.",
        "For N = 35 they compiled circuits with d = 2, bases 2 and 3 (so a = 4 and 9) and 3-qubit exponent registers (D = 8). In noisy simulation with Qiskit Aer and IBM’s FakeBrisbane noise model, 4,096 shots gave 415 successful counts for their 17-qubit circuit against 330 for the direct 20-qubit circuit, which this page converts to 10.1% and 8.1%. On the real 127-qubit Brisbane processor they used a connected set of 9 physical qubits. They report that the target state’s probability was well below the ideal value but still among the more likely outcomes, and that LLL post-processing recovered 5 and 7.",
        "The run was simplified in ways that matter for reading it. The powers a_i^(2^j) were precomputed classically and compiled into the multipliers, which removes the squarings that are the heart of Regev’s saving, and a uniform superposition replaced the Gaussian. The paper presents the result as a proof of principle and does not say whether the known factors were used when compiling; a 6-bit modulus is in any case far from a test of the algorithm’s scaling.",
        "Larger behaviour has been studied by classical simulation. Ekerå and Gärtner’s open-source regevnum repository, written in Sage, does not simulate circuits. It chooses moduli whose prime factors p have p − 1 smooth, so that discrete logarithms and hence a basis of L can be computed classically, and then samples noisy dual-lattice points as stand-ins for the quantum output. This lets it test the post-processing on 2048-bit instances, but, as its README says, such moduli are classically easy, so the simulator cannot break hard instances.",
      ],
    },
    {
      heading: "Open questions, and a checklist for headlines about Regev factoring",
      body: [
        "The open problems are concrete. Can memory be brought down to a few times n without adding so many multiplications that the per-run saving disappears? Can the number of runs be reduced? What are the smallest constants C and the best lattice-reduction settings for real key sizes, and how do they interact with windowing and other arithmetic tricks that currently favour Shor-type circuits? And can a complete, fault-tolerant resource estimate for Regev’s method be written down at the level of detail of Gidney’s 2025 Shor estimate, which reports under a million physical qubits and under a week for RSA-2048 assuming 0.1% gate errors, a 1 µs surface-code cycle and a 10 µs control reaction time?",
      ],
      bullets: [
        "Is the claim about gates per run or about total cost? Regev’s saving is per run; totals across about √n runs are of the same leading order as Shor.",
        "Does it count qubits? A circuit with fewer gates but many more qubits is not automatically cheaper on error-corrected hardware.",
        "Which baseline is used? Comparisons against textbook Shor look better than comparisons against Ekerå–Håstad with windowing or Gidney’s 2025 construction.",
        "Is it a simulation, a resource estimate or a hardware run? The one hardware run factored 35 with precomputed constants.",
        "Does it confuse lattices here with lattice cryptography? Regev’s lattice is small and easy; it says nothing about ML-KEM.",
      ],
    },
  ],
  refs: [
    { title: "An Efficient Quantum Factoring Algorithm (full text)", url: "https://arxiv.org/pdf/2308.06572", publisher: "O. Regev, arXiv:2308.06572v3 (2024)", note: "Opened 26 December 2026. In the full PDF, checked Theorem 1.1 and the lattices L and L₀, the choice a_i = b_i² with d = √n, the heuristic and Shparlinski’s GRH remark, R = exp(C√n) and D in [2√d R, 4√d R), the Gaussian amplitude ρ_R, the left-to-right exponentiation with log D squarings, the lattice L′ with S = 1/δ and Claim 5.1, the d + 4 runs via Pomerance, the ε trade-off, the n^2.5 versus n³ schoolbook remark, the 2048-bit caveat and the citation of Seifert." },
    { title: "An Efficient Quantum Factoring Algorithm (abstract page)", url: "https://arxiv.org/abs/2308.06572", publisher: "O. Regev, arXiv", note: "Opened 26 December 2026. Checked the submission history (v1 12 August 2023, v2 17 August 2023, v3 7 January 2024), the abstract’s Õ(n^(3/2)) gates, √n + 4 runs, the heuristic assumption and the remark that practical gains are unclear." },
    { title: "Space-Efficient and Noise-Robust Quantum Factoring", url: "https://arxiv.org/pdf/2310.00899", publisher: "S. Ragavan and V. Vaikuntanathan, arXiv:2310.00899v5 (2025)", note: "Opened 26 December 2026. In the full PDF, checked Corollaries 1.2 and 1.3, Table 1 (qubits and gates for Shor, Regev and their circuits), the at-least-3n^1.5 count for Regev and the 13 times claim at n = 2048, the (1.44C + 8.88)n formula, Fibonacci exponentiation after Kaliski, the bad-run condition with α = 7 and γ = 5.9, and the 1/n^(1.5+ε) error-rate argument." },
    { title: "Extending Regev’s factoring algorithm to compute discrete logarithms", url: "https://arxiv.org/pdf/2311.05545", publisher: "M. Ekerå and J. Gärtner, arXiv:2311.05545v2 (2024)", note: "Opened 26 December 2026. In the full PDF, checked the extension to discrete logarithms modulo a prime, order finding and complete factoring in Appendix A, Lemma 4 on the determinant, the robustness theorem, the gate and qubit counts, the simulation finding that C ≈ 2 suffices with LLL for 2048-bit moduli, and the remark that it all comes down to constants." },
    { title: "A high-level comparison of state-of-the-art quantum algorithms for breaking asymmetric cryptography", url: "https://arxiv.org/pdf/2405.14381", publisher: "M. Ekerå and J. Gärtner, arXiv:2405.14381 (2024)", note: "Opened 26 December 2026. In the full PDF, checked the cost model (black-box multiplications, 20K per run for Regev with Fibonacci exponentiation), the RSA-2048 rows of Tables 1 to 5 for Regev, EGR and EHS, the statement that the metric favours Regev, and the conclusion that no advantage is achieved at cryptographic sizes." },
    { title: "A high-level comparison of state-of-the-art quantum algorithms for breaking asymmetric cryptography (journal page)", url: "https://cic.iacr.org/p/2/1/33", publisher: "IACR Communications in Cryptology, vol. 2, no. 1 (2025)", note: "Opened 26 December 2026. Checked publication on 8 April 2025 (submitted 14 January, accepted 11 March 2025), the DOI 10.62056/ayzojb0kr and the abstract’s three conclusions on per-run and overall advantage." },
    { title: "Unconditional correctness of recent quantum algorithms for factoring and computing discrete logarithms", url: "https://arxiv.org/abs/2404.16450", publisher: "C. Pilatte, arXiv:2404.16450; Forum of Mathematics, Pi 14 (2026) e5", note: "Opened 26 December 2026. On the abstract page, checked the dates (v1 25 April 2024, v3 24 August 2026), the journal reference, and the abstract’s claim that a version of Regev’s conjecture is proved with zero-density estimates, giving unconditional correctness of the algorithm and its variants." },
    { title: "Parallel Spooky Pebbling Makes Regev Factoring More Practical", url: "https://eprint.iacr.org/2025/1887", publisher: "G. D. Kahanamoku-Meyer, S. Ragavan and K. Van Kirk, IACR ePrint 2025/1887 (EUROCRYPT 2026)", note: "Opened 26 December 2026. Checked the abstract: parallel spooky pebbling, multiplication depth 193 for 4096-bit factoring against 680 for earlier Regev variants and 444 for Shor as reported by Ekerå and Gärtner, and the statement that Shor likely remains the best candidate for the first large factorisation." },
    { title: "Space-Optimized and Experimental Implementations of Regev’s Quantum Factoring Algorithm", url: "https://arxiv.org/pdf/2511.18198", publisher: "W. Yang, B. Yan, M. Zheng, Q. Lu, S. Wei and G.-L. Long, arXiv:2511.18198 (2025)", note: "Opened 26 December 2026. In the full PDF, checked the O(n^(5/4)) and O(n log n) space results, the N = 35 circuits with bases 2 and 3 and D = 8, the 17- and 20-qubit noisy simulations with 415 and 330 successes in 4,096 shots, the 9-qubit run on IBM Brisbane, the precomputed constants and uniform superposition, and the recovery of 5 and 7." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/pdf/2505.15917", publisher: "C. Gidney, arXiv:2505.15917 (2025)", note: "Opened 26 December 2026. In the full PDF, checked the under-a-million-qubit, under-a-week headline, the hardware assumptions (0.1% gate error, 1 µs cycle, 10 µs reaction), 1,399 logical qubits for n = 2048 in Table 5, and that Regev’s paper appears only in a list of prior work." },
  ],
};
