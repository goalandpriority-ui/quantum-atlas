import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const shorLesson: Lesson = {
  slug: "shors-algorithm",
  level: 3,
  levelTitle: "Algorithms",
  title: "Shor’s Algorithm",
  seoTitle: "Shor’s Algorithm Explained: Order Finding, Worked N = 15 and N = 21, and RSA-2048 Estimates",
  description:
    "How Shor’s algorithm factors integers: the reduction to order finding, worked examples for N = 15 and N = 21 with the measurement distributions, continued fractions, why modular exponentiation dominates the cost, the 2019 and 2025 resource estimates for RSA-2048, and the post-quantum response.",
  intro: [
    "Shor’s algorithm is why quantum computing matters to cryptography: NIST describes its August 2024 post-quantum standards as designed to resist future attacks by quantum computers, which threaten the security of current standards. Peter Shor posted the paper to arXiv on 31 August 1995. Its abstract claims randomized quantum algorithms for factoring and discrete logarithms that take a number of steps polynomial in the input size, such as the number of digits of the integer being factored, whereas the best known classical methods take super-polynomial time. Because the security of RSA rests on the difficulty of factoring, a large enough quantum computer would break it.",
    "This lesson explains the algorithm so that you can reproduce its arithmetic. The surprising fact is that most of the work is ordinary number theory. The quantum computer is used for exactly one job, finding the period of a function, and this lesson shows that step with real numbers for N = 15 and N = 21, including the cases where it fails and how the algorithm recovers.",
    "We then turn to the practical questions. How many qubits and how much time would it take to factor a 2048-bit RSA number? What do the published estimates assume? How far are today’s machines from that? And what is being done in the meantime? The answers are given with sources and with care, because this topic attracts exaggeration in both directions.",
  ],
  youWillLearn: [
    "How factoring reduces to finding the order of a number modulo N, with worked examples.",
    "Why the reduction succeeds for most choices of a, and what to do when it fails.",
    "The structure of the quantum period-finding circuit and why it produces peaks.",
    "How continued fractions recover the period from a measurement.",
    "A full worked distribution for N = 21, including a partial failure and the fix.",
    "The gate and qubit cost formulas and the 2019 and 2025 RSA-2048 estimates, with assumptions.",
    "What the algorithm does not break, and the NIST post-quantum standards.",
  ],
  prerequisites: [
    { slug: "quantum-algorithms", title: "Quantum Algorithms" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  next: [
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
  ],
  checkedOn: "December 18, 2026",
  refsNote:
    "The explanations, worked examples and numbers (orders, gcds, measurement distributions, continued fractions, cost formulas evaluated at n = 1024 and 2048, the error-budget arithmetic and the 7-T Toffoli identity) were written and computed for this site in NumPy 2.5.3. The circuit widgets are QuantumAtlas simulations. Each reference below was opened on 18 December 2026, and its note says what was checked on that page; where a claim comes from the body of a paper, the full PDF was opened and the note says so. Hardware and resource figures are the authors’ reported values. That classical factoring needs super-polynomial time is a belief based on the best known algorithms, not a proven theorem.",
  sections: [
    {
      id: "problem",
      heading: "The problem and why it matters",
      blocks: [
        p("The factoring problem is simple to state. Given a composite integer N, find integers p and q greater than 1 with p·q = N. For small numbers this is trivial. For a number with hundreds of digits it is believed to be very hard for classical computers. Montanaro’s survey names the general number field sieve as the best classical algorithm and gives its running time as exp(O((log N)^(1/3) (log log N)^(2/3))), which is faster than exponential in the number of digits but slower than any polynomial. A footnote in the survey adds that this bound is heuristic: the worst-case running time has not been rigorously determined, and the best proven bound is somewhat higher. No proof exists that factoring is classically hard."),
        p("That belief underlies RSA, a public-key system used to encrypt and to sign data; Preskill’s lecture notes treat it in the same chapter as factoring. An RSA public key contains N = p·q, the product of two large secret primes, and its security rests on the assumption that no one can recover p and q from N. Shor’s abstract notes that factoring and discrete logarithms are the basis of several proposed cryptosystems. Montanaro’s survey, in its full text, states that Shor’s algorithm factors in time O((log N)³) and calls this a super-polynomial speed-up, larger than the quadratic speed-up that Grover’s algorithm gives for search."),
        callout("What is and is not at stake", "Shor’s algorithm threatens public-key systems based on factoring and on discrete logarithms, which includes RSA, classical Diffie–Hellman and elliptic-curve cryptography. Symmetric ciphers such as AES face only Grover-type search, a quadratic speed-up. The new lattice-based and hash-based standards are, in NIST’s words, designed to resist future attacks by quantum computers; no efficient quantum attack on them is known, though that is not a proof of security."),
      ],
    },
    {
      id: "reduction",
      heading: "Step 1: reduce factoring to order finding",
      blocks: [
        p("Most of Shor’s algorithm is a classical reduction from number theory, set out in section 5 of Shor’s paper and in section 6.3.1 of Preskill’s notes. Choose a number a between 2 and N − 1 that shares no factor with N. The sequence a, a², a³, … taken modulo N must eventually return to 1, because there are only finitely many values and the map is reversible. The smallest r > 0 with aʳ ≡ 1 (mod N) is called the order (or period) of a modulo N."),
        diagram("modexp-cycle", "The powers of 7 modulo 15 cycle with period 4, and the powers of 2 modulo 21 cycle with period 6."),
        p("Now suppose r is even. Then (a^(r/2))² ≡ 1 (mod N), so N divides (a^(r/2) − 1)(a^(r/2) + 1). If, in addition, a^(r/2) is not congruent to −1 modulo N, then neither factor is a multiple of N by itself, so each shares a non-trivial factor with N. The greatest common divisors gcd(a^(r/2) − 1, N) and gcd(a^(r/2) + 1, N) then give factors of N. The Euclidean algorithm computes a gcd by repeated division with remainder, and the number of division steps grows only in proportion to the number of digits."),
        example(
          "The Euclidean algorithm on gcd(48, 15)",
          "Divide the larger number by the smaller: 48 = 3 × 15 + 3. The remainder is 3.",
          "Replace the pair (48, 15) by (15, 3) and divide again: 15 = 5 × 3 + 0.",
          "The remainder is now 0, so the last non-zero remainder, 3, is the gcd. Two divisions were enough, and each division shrinks the numbers, which is why the method stays cheap even for 600-digit inputs."
        ),
        example(
          "Factoring 15 with a = 7",
          "Powers of 7 modulo 15: 7¹ = 7, 7² = 49 ≡ 4, 7³ ≡ 28 ≡ 13, 7⁴ ≡ 91 ≡ 1. So the order is r = 4.",
          "r is even, and 7^(r/2) = 7² = 49 ≡ 4, which is not 14 (≡ −1 mod 15). So the method applies.",
          "gcd(7² − 1, 15) = gcd(48, 15) = 3, and gcd(7² + 1, 15) = gcd(50, 15) = 5. Indeed 15 = 3 × 5. ✓"
        ),
        example(
          "Factoring 21 with a = 2",
          "Powers of 2 modulo 21: 2, 4, 8, 16, 32 ≡ 11, 64 ≡ 1. The order is r = 6.",
          "2^(r/2) = 2³ = 8, which is not 20 (≡ −1 mod 21), so the method applies.",
          "gcd(8 − 1, 21) = gcd(7, 21) = 7, and gcd(8 + 1, 21) = gcd(9, 21) = 3. Indeed 21 = 3 × 7. ✓"
        ),
        h3("When the reduction fails"),
        p("Two things can go wrong. The order r may be odd, in which case a^(r/2) is not an integer. Or r is even but a^(r/2) ≡ −1 (mod N), in which case one of the two gcds is 1 and the other is N, so nothing is learned. For example with N = 15 and a = 14, the order is 2, and 14¹ ≡ −1 (mod 15), so this a fails. In either case you simply choose another a."),
        table(
          ["N", "Values of a coprime to N", "Values that give factors", "Fraction"],
          [
            ["15", "7", "6", "86%"],
            ["21", "11", "6", "55%"],
            ["35", "23", "18", "78%"],
            ["77", "59", "30", "51%"],
          ],
          "How often a random a works, by exhaustive count for four small N."
        ),
        p("The counts are about one half or better in every case. That matches the bound in Shor’s paper: for odd N, a random a coprime to N yields a factor with probability at least 1 − 1/2^(k−1), where k is the number of distinct odd prime factors of N. For N = p·q with two distinct odd primes, k = 2 and the bound is exactly one half, the figure Preskill’s notes also give; N = 77 at 51% sits just above it. So a few attempts almost always suffice. Before running any of this, a classical program removes the easy cases: even N, perfect prime powers, and lucky choices of a where gcd(a, N) is already a non-trivial factor."),
      ],
    },
    {
      id: "quantum-part",
      heading: "Step 2: finding the order with a quantum computer",
      blocks: [
        p("Computing the order r classically means finding the period of the sequence aˣ mod N, and no efficient classical method is known for large N. The quantum computer’s task is exactly this period finding, and the structure is the same as in Simon’s problem."),
        diagram("shor-flow", "The structure of Shor’s algorithm. Only the period-finding box is quantum. The rest is classical number theory and is cheap."),
        ol(
          "Choose t counting qubits so that Q = 2ᵗ is at least N². Shor’s paper takes the power of 2 with N² ≤ Q < 2N², which is Q = 256 for N = 15, Q = 512 for N = 21 and Q = 2048 for N = 35. Put them in the uniform superposition (1/√Q) Σₓ |x⟩, with a second register of about log₂N qubits holding |1⟩.",
          "Compute the function in superposition: (1/√Q) Σₓ |x⟩ |aˣ mod N⟩. This is the modular exponentiation, the expensive step.",
          "Measure the second register. It yields some value aˣ⁰ mod N. The first register collapses to an equal superposition of all x with that value, which are x₀, x₀ + r, x₀ + 2r, …, a regular comb with spacing r.",
          "Apply the quantum Fourier transform to the first register. A comb with spacing r in x-space becomes a comb with spacing Q/r in frequency space. The amplitudes concentrate on the integers y near multiples of Q/r.",
          "Measure the first register to get y. Then y/Q is close to k/r for some integer k. A classical continued-fraction computation recovers the fraction k/r, and hence r."
        ),
        p("Why does the period show up as peaks? The QFT of a comb adds up the waves e^(2πi·xy/Q) over x = x₀, x₀ + r, … These waves are in phase, and add constructively, only if y·r/Q is close to an integer. That is exactly when y is close to a multiple of Q/r. For other y the waves point in different directions and cancel. This is the interference mechanism of the earlier lessons in action: the QFT turns a hidden spacing into a visible peak."),
        example(
          "Full distribution for N = 15, a = 7, with Q = 16",
          "The period is r = 4 and Q = 16 is a multiple of r, so the peaks are exactly at multiples of Q/r = 4. Q = 16 is smaller than the Q = 256 that Shor’s rule prescribes; it works here only because r divides Q exactly, and it keeps the table small.",
          "After measuring the second register, the first register is a comb such as (|x₀⟩ + |x₀ + 4⟩ + |x₀ + 8⟩ + |x₀ + 12⟩)/2, with x₀ one of 0, 1, 2, 3.",
          "After the QFT the probability is exactly ¼ on each of y = 0, 4, 8, 12 and 0 elsewhere. I computed the full distribution numerically and it matches.",
          "Interpret each outcome. y = 0 gives 0/16 = 0, which carries no information. y = 8 gives 8/16 = 1/2, whose denominator is 2, which fails because 7² ≡ 4, not 1. y = 4 gives 4/16 = 1/4 and y = 12 gives 12/16 = 3/4, both with denominator 4, which succeed.",
          "So one run gives r = 4 with probability ½ and otherwise the algorithm repeats. The expected number of runs is 2."
        ),
      ],
    },
    {
      id: "why-peaks",
      heading: "Why the Fourier transform of a comb is a comb: the algebra",
      blocks: [
        p("The peak structure can be derived in a few lines when the period divides Q, and the derivation shows exactly where the interference happens. After measuring the second register, the first register holds an equal superposition of the M = Q/r values x₀, x₀ + r, …, x₀ + (M − 1)r."),
        math(["|φ⟩ = (1/√M) Σ_{j=0}^{M−1} |x₀ + j r⟩", "QFT|φ⟩ = (1/√(QM)) Σ_y [ Σ_j e^(2πi (x₀ + j r) y / Q) ] |y⟩"], "The first register before and after the Fourier transform."),
        p("The inner sum is a geometric series in j with ratio e^(2πi r y / Q). It equals M when r·y/Q is an integer, that is, when y is a multiple of Q/r, and it equals zero for every other y, because the M terms are equally spaced points around the unit circle and cancel. So the amplitude is zero everywhere except at the multiples of Q/r, where it has size M/√(QM) = √(M/Q) = 1/√r."),
        example(
          "Checking against N = 15, a = 7",
          "Here r = 4, Q = 16 and M = Q/r = 4. The amplitude at each multiple of Q/r = 4 has size 1/√r = 1/2, so its probability is ¼.",
          "There are r = 4 such multiples (y = 0, 4, 8, 12), and 4 × ¼ = 1, so no probability is left elsewhere. This agrees with the distribution computed numerically.",
          "The phase x₀ in e^(2πi x₀ y/Q) is a global phase at each peak, so the random value of x₀ that the second-register measurement selects does not change the probabilities. That is why measuring the second register is harmless: all x₀ lead to the same peak positions."
        ),
        p("When r does not divide Q, as for r = 6 and Q = 512, the geometric series no longer cancels exactly. The sum is large when r·y/Q is within about 1/M of an integer and small otherwise, so the exact zeros become a main lobe of finite width centred on each multiple of Q/r. Shor’s paper bounds this case. For sufficiently large N, each joint outcome (y, aᵏ mod N) with r·y within r/2 of a multiple of Q has probability at least 1/(3r²). Summing over the r possible values of the second register gives at least 1/(3r) for each good y. For r = 6 that is 1/18 ≈ 0.056, and the computed peaks of the N = 21 example, about 0.114, sit comfortably above it."),
        p("Preskill’s notes give a cleaner aggregate statement for period finding: the measurement lands in the required window around some multiple of Q/r with probability at least 4/π² ≈ 0.405. For the N = 21 example the six main peaks hold about 0.789 of the probability, so the bound is far from tight there. Shor himself goes one step further: a good y only reveals r when its k is coprime to r, which happens for φ(r) of the r peaks, so he concludes that one run gives r with probability at least φ(r)/(3r) and that O(log log r) repetitions suffice."),
        callout("The one-sentence mechanism", "Equally spaced terms add up only when their phases line up, and a comb in position space lines up exactly at a comb in frequency space whose spacing is inverse to the original. The period r appears as the spacing Q/r, which the measurement samples."),
        h3("Seeing the comb-to-comb rule on three qubits"),
        p("The full order-finding circuit for N = 15 needs more qubits than the widget allows, but the Fourier step can be tried on its own. The two widgets below prepare a comb directly on three qubits, read as x = q0 + 2·q1 + 4·q2, and then apply a three-qubit QFT built from Hadamards, controlled phases of π/2 and π/4 and a final swap. I checked in NumPy that this gate sequence equals the 8 × 8 discrete Fourier matrix with entries e^(2πi·xy/8)/√8."),
        circuit({
          title: "QFT of a comb with spacing 2",
          n: 3,
          cols: [[g.H(1), g.H(2)], [g.H(2)], [g.CP(1, 2, Math.PI / 2)], [g.CP(0, 2, Math.PI / 4)], [g.H(1)], [g.CP(0, 1, Math.PI / 2)], [g.H(0)], [g.SWAP(0, 2)]],
          shots: 1024,
          predict: "The first column makes the comb (|0⟩ + |2⟩ + |4⟩ + |6⟩)/2, spacing r = 2 on Q = 8 values. The rest is the QFT. Peaks should sit at multiples of Q/r = 4. Which bit strings appear, with q0 on the right?",
          explain: "Only 000 and 100 appear, about half the shots each: y = 0 and y = 4, the multiples of 8/2. The exact probabilities are 0.5 and 0.5. QuantumAtlas simulation.",
        }),
        circuit({
          title: "QFT of a shifted comb with spacing 4",
          n: 3,
          cols: [[g.X(0), g.H(2)], [g.H(2)], [g.CP(1, 2, Math.PI / 2)], [g.CP(0, 2, Math.PI / 4)], [g.H(1)], [g.CP(0, 1, Math.PI / 2)], [g.H(0)], [g.SWAP(0, 2)]],
          shots: 1024,
          predict: "Now the comb is (|1⟩ + |5⟩)/√2: spacing r = 4 and offset x₀ = 1. Does the offset move the peaks?",
          explain: "Four strings appear, 000, 010, 100 and 110, each with exact probability 0.25: y = 0, 2, 4, 6, the multiples of 8/4. The offset x₀ = 1 only changes phases, not probabilities, as the algebra above predicts; I also checked that the spacing-2 comb shifted by 1 gives the same 0.5/0.5 result as the unshifted one. QuantumAtlas simulation.",
        }),
        p("The pair shows both halves of the rule. A wider spacing in x gives a finer comb in y (r = 2 gives two peaks, r = 4 gives four), and the starting point of the comb, which in Shor’s algorithm is chosen at random by the second-register measurement, has no effect on where the peaks sit."),
      ],
    },
    {
      id: "n21",
      heading: "A harder case: N = 21, where the peaks are not exact",
      blocks: [
        p("When the period r does not divide Q, as for r = 6 with Q = 512, the peaks are not sharp. This is the realistic case and shows why the continued-fraction step and the condition Q ≥ N² are needed. Take N = 21 and a = 2, whose order is r = 6. Choose Q = 2⁹ = 512, which is bigger than N² = 441 and smaller than 2N² = 882, exactly Shor’s prescription."),
        diagram("period-peaks", "Measurement distribution for N = 21, a = 2, Q = 512. The peaks sit near multiples of Q/r = 85.33. Heights are exact for y = 0 and 256 and about 0.114 for the other four."),
        p("The distribution has six main peaks near k·512/6 = 0, 85.3, 170.7, 256, 341.3, 426.7, for k = 0 to 5. Computing it numerically gives the following."),
        table(
          ["Peak y", "y/512", "Nearest fraction with denominator below 21", "Probability", "What it yields"],
          [
            ["0", "0", "0/1", "0.167", "Nothing (k = 0)"],
            ["85", "0.166", "1/6", "0.114", "r = 6 ✓"],
            ["171", "0.334", "1/3", "0.114", "Candidate 3 fails (2³ = 8 ≠ 1), but 2 × 3 = 6 works"],
            ["256", "0.5", "1/2", "0.167", "Candidate 2 fails (2² = 4 ≠ 1); its multiple 6 works"],
            ["341", "0.666", "2/3", "0.114", "Same as 171: denominator 3"],
            ["427", "0.834", "5/6", "0.114", "r = 6 ✓"],
          ],
          "The six peaks for N = 21, a = 2. Each peak also has small-probability neighbours (for example 84, 86, 170, 172), which give the same fractions."
        ),
        p("Adding up all the outcomes whose fraction reduces to denominator exactly 6, I find the chance of reading the period directly in one run is about 31%. The six peaks together hold about 79% of the probability, and the rest is spread over nearby values. A few things are worth noting."),
        ul(
          "Fractions are reduced. When k and r share a factor, the fraction k/r simplifies to one with a smaller denominator, for example 3/6 = 1/2. This is why r is not always read out directly. The measured denominator is a divisor of r.",
          "A divisor of r is still useful. If a candidate d fails (ad ≢ 1), try small multiples 2d, 3d, … until ad ≡ 1. For the outcome with denominator 3, the multiple 6 works: 2⁶ = 64 ≡ 1 (mod 21).",
          "Combining several runs also works. If one run gives denominator 3 and another gives 2, the least common multiple is 6, the true period.",
          "Failed runs are cheap to repeat. The expected number of runs is small, typically a handful."
        ),
        h3("Why continued fractions recover the period"),
        p("The measured y satisfies |y/Q − k/r| ≤ 1/(2Q). Since Q ≥ N² and r < N, we have 1/(2Q) < 1/(2N²) < 1/(2r²). Two distinct fractions with denominators below N differ by at least 1/N², while two fractions that both lie within 1/(2Q) of y/Q are at most 1/Q apart. Since Q > N² makes 1/Q smaller than 1/N², at most one such fraction exists; Shor uses exactly this argument. His paper then says k/r is found by rounding y/Q to the nearest fraction with denominator smaller than N, and that a continued-fraction expansion of y/Q finds it in polynomial time, because the expansion produces all the best approximations. Preskill’s notes recover k/r by the same continued-fraction method. This is why Q must be at least N²: it guarantees that the approximation is good enough to identify the fraction uniquely."),
        example(
          "Continued fractions for y = 85 and y = 171",
          "85/512 has the continued-fraction expansion [0; 6, 42, 2]. Its convergents are 0/1, 1/6, 42/253 and 85/512. The only one with a denominator below N = 21 (other than the trivial 0/1) is 1/6, so r = 6.",
          "171/512 has the expansion [0; 2, 1, 170], with convergents 0/1, 1/2, 1/3 and 171/512. The convergent below N = 21 with the smallest error is 1/3, so the candidate period is 3.",
          "Test: 2³ = 8 ≢ 1 (mod 21), so the candidate fails. Test the multiple 6: 2⁶ = 64 = 3 × 21 + 1 ≡ 1. So r = 6 anyway.",
          "From r = 6 the factors follow as before: gcd(2³ − 1, 21) = 7 and gcd(2³ + 1, 21) = 3."
        ),
      ],
    },
    {
      id: "cost",
      heading: "Why modular exponentiation dominates the cost",
      blocks: [
        p("The QFT on m qubits uses m Hadamards and m(m − 1)/2 controlled phase gates. With m = 2n counting qubits for an n-bit N that is n(2n − 1) controlled phases; for n = 2048 I count 4,096 Hadamards and 8,386,560 controlled phases, large but small next to the arithmetic. The step that dominates the cost is computing aˣ mod N in superposition. This must be done reversibly, with no information thrown away. With 2n counting qubits, each counting qubit controls one multiplication by a fixed power a^(2^j) mod N, so there are about 2n modular multiplications, each built from additions of n-bit numbers. Shor’s paper gives O(l³) time with schoolbook multiplication for an l-bit number, and O(l² log l log log l) with Schönhage–Strassen multiplication; Preskill’s notes and Montanaro’s survey quote the O((log N)³) figure."),
        p("The scale in a real implementation is set by the number of Toffoli gates, which implement the reversible AND inside the additions. Gidney and Ekerå give the abstract cost of their 2019 method for an n-bit modulus as roughly 3n + 0.002·n·lg n logical qubits and roughly 0.3n³ + 0.0005·n³·lg n Toffoli gates, with measurement depth of roughly 500n² + n² lg n. Here lg means the base-2 logarithm."),
        example(
          "Plugging in n = 2048",
          "Logical qubits: 3 × 2048 + 0.002 × 2048 × lg 2048 = 6,144 + 0.002 × 2048 × 11 ≈ 6,144 + 45 = 6,189.",
          "Toffoli gates: 0.3 × 2048³ + 0.0005 × 2048³ × 11. Since 2048³ ≈ 8.59 × 10⁹, the first term is about 2.58 × 10⁹ and the second about 4.7 × 10⁷, for a total of about 2.6 × 10⁹.",
          "So the algorithm needs roughly six thousand logical qubits and a few billion Toffoli gates for a 2048-bit modulus. These are logical, error-corrected qubits and gates.",
          "Each Toffoli can be written exactly with 7 T or T† gates, 6 CNOTs and 2 Hadamards; I multiplied out that 15-gate sequence in NumPy and it equals the Toffoli matrix. Done that way the T-count would be about 7 × 2.6 × 10⁹ ≈ 1.8 × 10¹⁰. Gidney and Ekerå instead build CCZ states in dedicated factories (their full text describes 14 CCZ factories per piece of the layout), so the T-count is not what their estimate counts.",
          "The measurement depth formula, 500n² + n² lg n, gives about 2.1 × 10⁹ for n = 2048. The 8-hour figure comes from how fast these layers can be executed with a 1 µs cycle and a 10 µs reaction time."
        ),
        p("The huge gap between ‘thousands of logical qubits’ and ‘millions of physical qubits’ is the overhead of error correction. Gidney and Ekerå’s full text states that a logical qubit covers 2(d + 1)² physical qubits including the spacing between patches, and uses code distance d = 27 for the computation, which is 2 × 28² = 1,568 physical qubits per logical qubit. Extra qubits go to the factories that produce CCZ states for the Toffoli gates."),
      ],
    },
    {
      id: "error-budget",
      heading: "A back-of-envelope check on the 20 million figure",
      blocks: [
        p("The headline qubit count comes from a detailed layout, but its order of magnitude can be rebuilt from three facts stated in Gidney and Ekerå’s full text: at a physical error rate of 10⁻³ the logical error per surface-code cycle is about 10^(−⌈(d+1)/2⌉), so each increase of the distance by two cuts logical errors by about a factor of 10; a logical qubit covers 2(d + 1)² physical qubits; and the paper’s 2048-bit layout uses d = 27. The arithmetic below is mine; it is a rough reconstruction, not the paper’s calculation."),
        example(
          "How big must each logical qubit be?",
          "Take about 6,189 logical qubits (from the formula above) running for about 8 hours with a 1 µs surface-code cycle. The number of cycles is 8 × 3,600 s / 1 µs = 2.88 × 10¹⁰.",
          "The number of logical qubit-cycles is about 6,189 × 2.88 × 10¹⁰ ≈ 1.78 × 10¹⁴. For the computation to have less than one expected logical error, each qubit-cycle must have an error below about 1/(1.78 × 10¹⁴) ≈ 5.6 × 10⁻¹⁵.",
          "With the paper’s scaling, d = 27 gives 10⁻¹⁴ per cycle, which by itself would leave about 1.8 expected errors over this many qubit-cycles. d = 29 gives 10⁻¹⁵, below the target. So a strict ‘never fail’ budget points to d = 29, while the paper uses d = 27 and, as its abstract says, accounts for repeated attempts: a run that fails is simply done again.",
          "At d = 27 a patch uses 2 × 28² = 1,568 physical qubits. Multiplying by 6,189 logical qubits gives about 9.7 million physical qubits for the arithmetic alone.",
          "The paper’s layout is larger than the bare count, 226 × 63 = 14,238 logical-qubit sites, about a quarter of them used for distillation. 14,238 × 1,568 ≈ 22.3 million. The paper says the 20 million in its title comes from a more precise calculation that avoids this kind of rounding."
        ),
        p("The calculation also shows why the estimates are sensitive to the physical error rate. Gidney and Ekerå describe the suppression factor per two steps of distance as roughly the ratio of the threshold, around 1%, to the physical error rate. If that ratio were 100 instead of 10 (a physical error rate of 10⁻⁴), the per-cycle error would scale as 0.01^((d+1)/2), and the same 5.6 × 10⁻¹⁵ target would be met at d = 15, a patch of 2 × 16² = 512 physical qubits instead of 1,800 at d = 29, about 3.5 times smaller. Better physical qubits shrink the machine directly. The 2025 improvement took a different route at the same 10⁻³ error rate: Gidney credits approximate residue arithmetic, yoked surface codes for idle storage and magic state cultivation."),
        p("Equally, the calculation shows why running time and qubit count trade off. A machine with fewer factories takes longer, and a longer run needs a smaller error per cycle, which pushes up the distance. The 2025 estimate, with fewer than a million qubits and less than a week of running, sits at a different point on the same trade-off curve; its abstract attributes the longer runtime to more Toffoli gates and fewer magic state factories."),
      ],
    },
    {
      id: "n35",
      heading: "A second worked example: N = 35, where some runs fail",
      blocks: [
        p("The N = 21 example shows a clean run. This one shows what an unlucky measurement looks like and how the algorithm recovers, because real runs mix both."),
        example(
          "Factoring 35 with a = 2",
          "gcd(2, 35) = 1, so no luck from the gcd. The order of 2 modulo 35 is r = 12, since 2¹² = 4096 = 117 × 35 + 1 and no smaller power works (I checked by computer). Use t = 12 counting qubits, so Q = 2¹² = 4096. Shor’s rule would pick Q = 2048, the power of 2 between N² = 1,225 and 2N² = 2,450; the larger Q only sharpens the peaks.",
          "The measured value y lands near a multiple of Q/r = 341.33. Suppose y = 1707. Then y/Q ≈ 0.41675, and the continued-fraction approximation with denominator below 35 is 5/12. The denominator 12 is the true period. Check: 2¹² mod 35 = 1. ✓",
          "Take half: 2⁶ = 64 ≡ 29 (mod 35), which is not ±1, so the method works. gcd(29 − 1, 35) = gcd(28, 35) = 7 and gcd(29 + 1, 35) = gcd(30, 35) = 5. So 35 = 5 × 7. ✓",
          "Now suppose instead the measurement was y = 1365. Then y/Q ≈ 0.33325, and the best fraction is 1/3, so the candidate period is 3. But 2³ = 8 ≠ 1 (mod 35), so the candidate fails the check and is discarded. This happens because the numerator s = 4 shares a factor with r = 12, so the fraction reduces to 1/3.",
          "Likewise y = 683 gives 1/6, candidate 6, and 2⁶ = 64 ≡ 29 ≠ 1: fail. The recovered denominator is always a divisor of r, equal to r only when s and r are coprime.",
          "How likely is each outcome? I computed the full distribution for Q = 4096: each of the twelve central peaks y = 0, 341, 683, 1024, 1365, 1707, … has probability about 0.057, and the outcomes whose fraction reduces to denominator exactly 12 add up to about 0.326. That matches the count of numerators s coprime to 12: four of the twelve (1, 5, 7, 11).",
          "The remedy is cheap: repeat the run. Different runs give different s, and either one run with s coprime to r appears, or combining two candidate denominators by their least common multiple (for example lcm(3, 4) = 12) reveals r."
        ),
        p("The check step (compute aᶜ mod N for the candidate c and see whether it equals 1) is classical and takes microseconds. It is the reason failed runs cost only a repeat, not a wrong answer."),
      ],
    },
    {
      id: "estimates",
      heading: "How big a machine? The 2019 and 2025 estimates",
      blocks: [
        p("Resource estimates for RSA-2048 have fallen sharply over the years, and the assumptions behind them matter."),
        table(
          ["Estimate", "Physical qubits", "Run time", "Key assumptions"],
          [
            ["Gidney and Ekerå, 2019 (published in Quantum, 2021)", "about 20 million noisy qubits", "about 8 hours", "10⁻³ gate error, 1 µs surface-code cycle, 10 µs reaction time, 2D grid with nearest-neighbour links"],
            ["Gidney, May 2025 (arXiv:2505.15917)", "fewer than 1 million noisy qubits", "less than a week", "Same assumptions as 2019"],
          ],
          "Two published estimates for factoring a 2048-bit RSA number. Both assume large superconducting-style hardware."
        ),
        p("The 2025 paper credits its improvement to several developments from other work: approximate residue arithmetic, which reduces the qubits needed for the arithmetic, yoked surface codes, which store idle logical qubits more efficiently, and magic state cultivation, which needs less space than magic state distillation. It also reports a Toffoli count more than 100 times lower than the 2024 approximate-residue-arithmetic construction of Chevignard, Fouque and Schrottenloher that it builds on. The trade-off is a longer runtime, since there are more Toffoli gates in sequence and fewer magic state factories."),
        example(
          "Putting the numbers in perspective",
          "Montanaro’s 2015 survey, in its full text, says that factoring a 2000-bit number would need roughly a billion qubits, which he calls clearly beyond current technology. Gidney and Ekerå’s 2019 figure is about 20 million, and Gidney’s 2025 figure is under 1 million: roughly a 50-fold and then a further 20-fold drop, all under the stated hardware assumptions.",
          "The first experimental factoring of 15, reported by Vandersypen and colleagues in 2001, used seven nuclear-spin qubits in one molecule. 1 million divided by 7 is about 143,000 and 20 million divided by 7 is about 2.9 million, so even the 2025 estimate is more than five orders of magnitude beyond that machine. The comparison is loose, since NMR qubits are not the error-corrected superconducting qubits the estimates assume, but the scale gap is the point.",
          "The estimates also assume the same 10⁻³ gate error and 1 µs cycle on every one of those qubits, connected as a planar nearest-neighbour grid with a 10 µs control reaction time. Each of those numbers is an assumption about future hardware, not a property of any machine that has been built."
        ),
        callout("How to read these numbers", "An estimate is not a forecast. It says how big a machine of a given kind would have to be. It does not say when anyone will build it, and the hardware assumptions may or may not hold at scale. Equally, the steady drop in the estimates is a reason not to treat 2048-bit RSA as safe indefinitely. The sensible position, and the one security agencies have taken, is to plan the migration now."),
        p("What has actually been demonstrated? Vandersypen, Steffen, Breyta, Yannoni, Sherwood and Chuang factored 15 into 3 × 5 with seven room-temperature NMR qubits, in work posted in December 2001. The largest Shor instance in Montanaro’s survey table is 21, factored with bulk optics, and he describes such experiments as proofs of principle rather than demonstrations of genuine speed-up. A caution comes from Smolin, Smith and Vargo, whose 2013 paper ‘Pretending to factor large numbers on a quantum computer’ shows that a compiled version of the algorithm, built using knowledge of the period, can factor any product of two distinct primes with only two coherent qubits. Their point is that the difficulty of a demonstration depends on the length of the period being found, not on the size of the number, so a small compiled circuit for a big N says little about the hardware."),
      ],
    },
    {
      id: "beyond",
      heading: "Beyond RSA, and what Shor does not break",
      blocks: [
        p("The same period-finding idea solves the discrete logarithm problem, which underlies classical Diffie–Hellman key exchange and elliptic-curve cryptography. Shor’s 1995 paper already gives algorithms for both problems, and the Gidney–Ekerå paper treats both factoring and finite-field discrete logarithms. Elliptic curves need a separate analysis: Gidney and Ekerå note in their full text that not all of their optimizations carry over to elliptic-curve arithmetic. Roetteler, Naehrig, Svore and Lauter (2017) estimated the elliptic-curve case directly. For an n-bit prime field their abstract gives at most 9n + 2⌈log₂ n⌉ + 10 logical qubits and at most 448n³ log₂ n + 4090n³ Toffoli gates. For a 256-bit curve I evaluate these as 2,330 qubits and about 1.29 × 10¹¹ Toffolis, and the authors conclude that elliptic-curve cryptography is an easier target than RSA in the sense of needing fewer qubits at comparable classical security."),
        table(
          ["Primitive", "Quantum threat", "Notes"],
          [
            ["RSA, finite-field Diffie–Hellman, DSA", "Broken by Shor in polynomial time", "Needs a large fault-tolerant machine"],
            ["Elliptic-curve cryptography (ECDH, ECDSA)", "Broken by Shor’s discrete-log algorithm on the curve group", "Roetteler et al.: about 2,330 logical qubits for a 256-bit curve, fewer than RSA at comparable strength"],
            ["AES and other symmetric ciphers", "Grover gives a quadratic speed-up on key search", "Searching 2²⁵⁶ keys takes about √(2²⁵⁶) = 2¹²⁸ Grover steps, so doubling the key length restores the margin"],
            ["Hash functions", "Grover-type attacks give a quadratic speed-up for preimages", "Longer outputs restore the margin"],
            ["Lattice-based and hash-based post-quantum schemes", "No known efficient quantum attack", "NIST says FIPS 203, 204 and 205 are designed to resist quantum attacks; security is believed, not proven"],
          ]
        ),
        h3("The response: post-quantum cryptography"),
        p("On 13 August 2024 NIST announced the approval of its first three finalised post-quantum cryptography standards. FIPS 203 specifies a module-lattice-based key-encapsulation mechanism, derived from the CRYSTALS-Kyber submission. FIPS 204 specifies a module-lattice-based digital signature scheme, derived from CRYSTALS-Dilithium. FIPS 205 specifies a stateless hash-based signature scheme, derived from SPHINCS+. NIST describes them as designed to resist future attacks by quantum computers. The announcement itself sets no migration deadline."),
        p("Migration matters now because of what NIST’s October 2026 news item on its transition report, NIST IR 8547, calls ‘harvest now, decrypt later’: adversaries collecting sensitive data today in order to decrypt it once quantum technology matures. Any data that must stay confidential for decades is therefore already exposed in principle. The same NIST page describes a hybrid approach that combines conventional encryption with post-quantum cryptography, more conservative from a security standpoint but more expensive to compute. On dates, the page says the report lays out how quantum-vulnerable algorithms will be phased out, and it points to other documents for deadlines: National Security Memorandum 10 sets 2035 as the main target for completing federal migration, and a later executive order moves high-value federal systems earlier, to 2030 for key establishment and 2031 for signatures."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Shor’s algorithm tries all factors at once", "It finds the period of aˣ mod N by interference. The factors then follow from classical gcd computations."],
            ["The quantum computer does all the work", "The quantum part is period finding. Pre-processing, continued fractions and gcds are classical and cheap."],
            ["It always works in one run", "It succeeds with constant probability per run, and the classical reduction fails for some choices of a. A few repeats suffice."],
            ["Factoring 15 or 21 on a quantum computer shows RSA is about to fall", "Those are toy numbers, and Smolin, Smith and Vargo showed that compiled circuits built around a known period can look far more impressive than they are. RSA-2048 needs thousands of logical qubits."],
            ["Quantum computers break all encryption", "They break factoring and discrete-log schemes. Symmetric ciphers and the new post-quantum schemes are not broken by known quantum attacks."],
            ["Classical factoring is proven hard", "It is believed hard. Even the running time of the number field sieve is heuristic, as Montanaro’s survey notes. A classical breakthrough is not ruled out."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["Find the order of 2 modulo 15 and use it to factor 15.", "Powers: 2, 4, 8, 16 ≡ 1, so r = 4. 2² = 4, gcd(4 − 1, 15) = 3 and gcd(4 + 1, 15) = 5. So 15 = 3 × 5."],
          ["Why does a = 14 fail for N = 15?", "The order is 2 and 14¹ ≡ −1 (mod 15), so both gcds are trivial (1 and 15)."],
          ["Find the order of 5 modulo 21 and factor 21 with it.", "Powers of 5 mod 21: 5, 4, 20, 16, 17, 1, so r = 6. 5³ = 125 ≡ 20 ≡ −1 (mod 21), so this a fails."],
          ["Find the order of 4 modulo 21 and the factors it gives.", "Powers: 4, 16, 64 ≡ 1, so r = 3, which is odd, so this a fails."],
          ["Why must the number of counting qubits satisfy 2ᵗ ≥ N²?", "To make |y/Q − k/r| < 1/(2r²), so that the continued-fraction expansion of y/Q identifies k/r uniquely."],
          ["For N = 15, a = 7, Q = 16 you measure y = 8. What do you do?", "8/16 = 1/2, so the candidate r = 2. Check 7² = 49 ≡ 4 ≠ 1, so it fails. Run again."],
          ["Using the Gidney–Ekerå formula, estimate the logical qubits for n = 1024.", "3 × 1024 + 0.002 × 1024 × 10 = 3,072 + 20.5 ≈ 3,092."],
          ["The 2019 estimate is 20 million qubits and the 2025 estimate is under 1 million. What is the ratio, and what changed?", "At least 20 times fewer qubits. New arithmetic methods, yoked surface codes and magic state cultivation, at the cost of a longer run time (under a week instead of about 8 hours)."],
          ["Which NIST FIPS standard covers key encapsulation, and which two cover signatures?", "FIPS 203 covers key encapsulation (from CRYSTALS-Kyber). FIPS 204 (from CRYSTALS-Dilithium) and FIPS 205 (from SPHINCS+) cover signatures."],
          ["Which Q = 2ᵗ does Shor’s rule N² ≤ Q < 2N² pick for N = 33, and how many counting qubits is that?", "N² = 1,089 and 2N² = 2,178. The only power of 2 in that range is 2048 = 2¹¹, so t = 11 counting qubits."],
          ["Shor’s paper bounds each good outcome by 1/(3r) after summing over the second register. Evaluate it for N = 35, a = 2, and compare with the computed peak height.", "r = 12, so 1/(3 × 12) = 1/36 ≈ 0.028. The computed peaks for Q = 4096 are about 0.057, roughly twice the bound."],
          ["Using Gidney and Ekerå’s 2(d + 1)² rule, how many physical qubits are in one logical qubit at d = 27 and at d = 15?", "d = 27: 2 × 28² = 1,568. d = 15: 2 × 16² = 512. The smaller distance would need about a third as many physical qubits per logical qubit."],
          ["Use Roetteler et al.’s qubit formula 9n + 2⌈log₂ n⌉ + 10 for a 384-bit curve.", "log₂ 384 ≈ 8.58, so ⌈log₂ n⌉ = 9. 9 × 384 + 2 × 9 + 10 = 3,456 + 18 + 10 = 3,484 logical qubits."],
          ["In the three-qubit widget, why does the shifted comb (|1⟩ + |5⟩)/√2 give the same probabilities as (|0⟩ + |4⟩)/√2?", "Shifting every x by x₀ multiplies the amplitude at y by e^(2πi·x₀y/8), a phase of size 1. Probabilities are squared magnitudes, so they do not change: both give 0.25 on y = 0, 2, 4 and 6."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "arXiv quant-ph/9508027, P. W. Shor (submitted 31 August 1995)", note: "Opened 18 December 2026. Abstract page: title, author, submission date and the claim of randomized algorithms for factoring and discrete logarithms using a number of steps polynomial in the input size. Also opened the full text at arxiv.org/pdf/quant-ph/9508027 and checked in section 5: the choice of q with n² ≤ q < 2n², the 1/(3r²) lower bound per good state, success probability at least φ(r)/(3r) with O(log log r) repetitions, the |c/q − d/r| ≤ 1/(2q) condition and continued-fraction rounding, and the factor-finding probability at least 1 − 1/2^(k−1); in section 3, the O(l³) and O(l² log l log log l) modular exponentiation costs." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", url: "https://arxiv.org/abs/1905.09749", publisher: "arXiv:1905.09749, C. Gidney and M. Ekerå; Quantum 5, 433 (2021)", note: "Opened 18 December 2026. Abstract: the cost formulas 3n + 0.002 n lg n logical qubits, 0.3n³ + 0.0005 n³ lg n Toffolis and 500n² + n² lg n measurement depth; assumptions of 10⁻³ gate error, 1 µs cycle, 10 µs reaction time and a planar nearest-neighbour grid; accounting for repeated attempts; coverage of finite-field discrete logarithms. Also opened the full PDF and checked the per-cycle logical error scaling at p = 10⁻³ and the d = 27 choice (section 2.13), 2(d + 1)² physical qubits per logical qubit (section 2.14), the 226 × 63 layout with about 25% for distillation, CCZ factories, and the remark in section 3.4 that not all optimizations apply to elliptic curves." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv:2505.15917, C. Gidney (submitted 21 May 2025)", note: "Opened 18 December 2026. Abstract: fewer than a million noisy qubits and less than a week, same hardware assumptions as 2019; credits approximate residue arithmetic, yoked surface codes and magic state cultivation; Toffoli count over 100 times lower than Chevignard, Fouque and Schrottenloher (2024); longer runtime from more Toffolis and fewer factories." },
    { title: "Quantum algorithms: an overview", url: "https://arxiv.org/abs/1511.04206", publisher: "arXiv:1511.04206, A. Montanaro; npj Quantum Information (DOI 10.1038/npjqi.2015.23)", note: "Opened 18 December 2026. The abstract page shows only the survey summary, so I also opened the full text at arxiv.org/pdf/1511.04206 and checked: Shor’s algorithm in time O((log N)³), the number field sieve’s heuristic exp(O((log N)^(1/3)(log log N)^(2/3))) running time with its footnote, the super-polynomial versus quadratic (Grover) comparison, the table entry for factoring 21 with bulk optics, ‘proofs of principle’, and roughly a billion qubits for a 2000-bit number." },
    { title: "Physics 219, Chapter 6: Quantum Algorithms (lecture notes)", url: "http://www.preskill.caltech.edu/ph219/chap6_20_6A_2022.pdf", publisher: "John Preskill, Caltech", note: "Opened 18 December 2026 (linked from the Ph219 course page). Checked sections 6.2.1 and 6.3.1: factoring as period finding with gcd(N, a^(r/2) ± 1), recovery of k/r by continued fractions, success probability at least 4/π² for landing near a multiple, at least 1/2 for a factor when N is a product of two distinct primes, and modular exponentiation in O((log N)³)." },
    { title: "Experimental realization of Shor’s quantum factoring algorithm using nuclear magnetic resonance", url: "https://arxiv.org/abs/quant-ph/0112176", publisher: "arXiv quant-ph/0112176, L. M. K. Vandersypen et al. (DOI 10.1038/414883a)", note: "Opened 18 December 2026. Abstract: factoring of N = 15 into 3 and 5 with seven spin-1/2 nuclei in one molecule, room-temperature liquid-state NMR; submitted 30 December 2001." },
    { title: "Pretending to factor large numbers on a quantum computer", url: "https://arxiv.org/abs/1301.7007", publisher: "arXiv:1301.7007, J. A. Smolin, G. Smith and A. Vargo (DOI 10.1038/nature12290)", note: "Opened 18 December 2026. Abstract: a compiled version of Shor’s algorithm factors any product of two distinct primes greater than two with two coherent qubits in constant time, and the difficulty depends on the period length, not on the size of the number." },
    { title: "Quantum resource estimates for computing elliptic curve discrete logarithms", url: "https://arxiv.org/abs/1706.06752", publisher: "arXiv:1706.06752, M. Roetteler, M. Naehrig, K. M. Svore and K. Lauter (2017)", note: "Opened 18 December 2026. Abstract: at most 9n + 2⌈log₂ n⌉ + 10 qubits and at most 448n³ log₂ n + 4090n³ Toffoli gates for an n-bit prime-field curve, and the conclusion that ECC is an easier target than RSA in qubits at comparable classical security." },
    { title: "Announcing Approval of Three Federal Information Processing Standards (FIPS) for Post-Quantum Cryptography", url: "https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips", publisher: "NIST, 13 August 2024", note: "Opened 18 December 2026. FIPS 203 (module-lattice KEM, from CRYSTALS-Kyber), FIPS 204 (module-lattice signatures, from CRYSTALS-Dilithium), FIPS 205 (stateless hash-based signatures, from SPHINCS+); the ‘designed to resist future attacks by quantum computers’ wording; no migration deadline in the announcement." },
    { title: "NIST report provides guidelines for transition to post-quantum cryptography", url: "https://nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography", publisher: "NIST, 27 October 2026 (updated 2 November 2026)", note: "Opened 18 December 2026. NIST IR 8547 as the transition roadmap; the ‘harvest now, decrypt later’ description; the hybrid approach and its cost; the 2035 target from National Security Memorandum 10 and the 2030/2031 dates for high-value systems from a later executive order, which the page attributes to those documents, not to the report." },
  ],
};
