import type { DeepProfile } from "../deepTypes";

export const hallgrenPellsEquation: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "The three results in Hallgren’s papers and how Jozsa’s notes formalise them",
      body: [
        "Hallgren’s work appeared twice. The conference version, “Polynomial-time quantum algorithms for Pell’s equation and the principal ideal problem”, is in the proceedings of the 34th ACM Symposium on Theory of Computing (Montréal, May 2002), pages 653–658, according to Penn State’s research portal. The journal version, with the same title, is in the Journal of the ACM, volume 54, issue 1 (March 2007), DOI 10.1145/1206035.1206039. The journal abstract opens by announcing polynomial-time quantum algorithms for three problems from computational algebraic number theory.",
        "The conference abstract also places the problem relative to factoring. Factoring integers reduces to solving Pell’s equation, but a reduction in the other direction is not known and seems harder. The principal ideal problem is at least as hard as Pell’s equation. So the result is not a corollary of Shor’s algorithm; it reaches a problem that, as far as anyone knows, is harder than factoring.",
      ],
      bullets: [
        "Pell’s equation: compute the regulator, and with it a compact description of the fundamental solution of x² − dy² = 1, in time polynomial in log d.",
        "The principal ideal problem in a real quadratic field: decide whether a given ideal is principal and find (the logarithm of) a generator. The abstract states that this underlies the Buchmann–Williams key exchange, which the algorithm therefore breaks.",
        "The class group of a real quadratic field: computable in quantum polynomial time assuming the generalised Riemann hypothesis.",
      ],
      after: [
        "Richard Jozsa’s “Notes on Hallgren’s efficient quantum algorithm for solving Pell’s equation” (University of Bristol, arXiv quant-ph/0302134, February 2003), whose full text we read, is the most careful public walk-through. It packages the method as a chain of statements. Theorem 5: there is a function h on the reals, built from reduced principal ideals and distances, that has period R, is one-to-one within a period and is computable in polynomial time. Theorem 6: a weakly periodic function on the integers with period S can be handled by Fourier sampling with q ≥ 3S². Theorem 7: R is obtained to accuracy 10⁻ⁿ in time polynomial in log d and n, with success probability at least 1/poly(log d, n). Proposition 2: given the integer part of R, a classical algorithm computes n digits of R in time polynomial in n and log d.",
        "Proposition 2 explains why the quantum part only needs the integer nearest NR for a suitable grid scale N: the expensive, hidden information is the rough size of R, and refinement is classical.",
      ],
    },
    {
      heading: "Three circles for one d: field unit, order unit and Pell solution",
      body: [
        "Different sources call different numbers “the regulator”, and the worked example shows why it matters. For d ≡ 1 (mod 4) the ring of integers of Q(√d) contains half-integers, so its fundamental unit ε has the form (a + b√d)/2. Its logarithm, the regulator of the field, can be much smaller than the logarithm of the Pell solution. The ring Z[√d] has its own fundamental unit, which may have norm −1. The Pell solution is the smallest unit of Z[√d] of norm +1.",
        "Jozsa’s notes define R as ln(x₁ + y₁√d) for the Pell solution; other expositions work with the unit of Z[√d] or of the full ring of integers. All three are whole-number multiples of the field regulator, so a quantum algorithm for one gives the others after a small classical check. The table lists what this page computed for the three values of d used in the core example. All three have d ≡ 1 (mod 4) and a field unit of norm −1, so in each case the Pell solution is ε⁶: cubing moves ε into Z[√d], squaring fixes the norm.",
      ],
      table: {
        caption: "Field unit, its logarithm and the power that gives the Pell solution (computed for this page, 26 December 2026)",
        headers: ["d", "Field unit ε", "Norm of ε", "ln ε", "Smallest k with εᵏ = x₁ + y₁√d", "k × ln ε = R"],
        rows: [
          ["61", "(39 + 5√61)/2", "−1", "3.6642185", "6", "21.9853108"],
          ["109", "(261 + 25√109)/2", "−1", "5.5645351", "6", "33.3872105"],
          ["181", "(1305 + 97√181)/2", "−1", "7.1739589", "6", "43.0437534"],
        ],
      },
      after: [
        "Over every squarefree d from 2 to 2,999, the script for this page found that the power k is always 1, 2, 3 or 6, so passing from a field regulator to the Pell regulator is a short classical search. For d = 109 the sixth-power relation is the one Lenstra’s survey mentions for Fermat’s example.",
      ],
    },
    {
      heading: "Trace: the eleven reduced principal ideals of Z[√61] on a circle of length 10.9927",
      body: [
        "Hallgren’s periodic function lives on a circle. Each principal ideal ξ·Z[√d] is placed at distance ln ξ from the unit ideal, measured modulo the logarithm of the fundamental unit. Only reduced ideals have short, unique descriptions, and they appear in order as the continued-fraction expansion of √d runs. The expansion of √61 is [7; 1, 4, 3, 1, 2, 2, 1, 3, 4, 1, 14], with period 11. Its complete quotients (P + √61)/Q give the reduced ideals Z·Q + Z·(P + √61), and the convergent p + q√61 just before each one generates it. The script checked each match by comparing the Hermite normal forms of the two lattices; all eleven agreed.",
        "Distances below use the convention δ = ln(p + q√61); some texts use half of ln|ξ/ξ̄| instead, which shifts the numbers but not the structure. The norm p² − 61q² equals ±Q, alternating in sign.",
      ],
      table: {
        caption: "Reduced principal ideals of Z[√61] in order (computed for this page; distances rounded to 4 decimals)",
        headers: ["Step", "Ideal [Q, P + √61]", "Generator p + q√61", "Norm", "Distance δ", "Gap to previous"],
        rows: [
          ["0", "[1, √61]", "1", "1", "0", "—"],
          ["1", "[12, 7 + √61]", "7 + √61", "−12", "2.6953", "2.6953"],
          ["2", "[3, 5 + √61]", "8 + √61", "3", "2.7607", "0.0653"],
          ["3", "[4, 7 + √61]", "39 + 5√61", "−4", "4.3574", "1.5967"],
          ["4", "[9, 5 + √61]", "125 + 16√61", "9", "5.5213", "1.1640"],
          ["5", "[5, 4 + √61]", "164 + 21√61", "−5", "5.7931", "0.2717"],
          ["6", "[5, 6 + √61]", "453 + 58√61", "5", "6.8090", "1.0160"],
          ["7", "[9, 4 + √61]", "1070 + 137√61", "−9", "7.6686", "0.8595"],
          ["8", "[4, 5 + √61]", "1523 + 195√61", "4", "8.0216", "0.3530"],
          ["9", "[3, 7 + √61]", "5639 + 722√61", "−3", "9.3306", "1.3090"],
          ["10", "[12, 5 + √61]", "24079 + 3083√61", "12", "10.7822", "1.4516"],
          ["11", "[1, 7 + √61] = unit ideal", "29718 + 3805√61", "−1", "10.9927", "0.2104"],
        ],
      },
      after: [
        "Three things are visible. First, the circle closes after 11 steps because 29718 + 3805√61 is a unit (norm −1), so it generates the same ideal as 1; its square is the Pell solution, giving R = 21.9853. Second, the eleven gaps range from 0.0653 to 2.6953 with mean 0.9993: positions are irregular, which is why a reduced ideal alone does not reveal how far round the circle it sits. Third, each ideal is stored as two small integers (Q, P) with Q below 2√61, while the generators grow exponentially. That gap between compact ideals and huge generators is the infrastructure that both the Buchmann–Williams protocol and Hallgren’s function exploit.",
        "Hallgren’s function, in the form of Theorem 5 in Jozsa’s notes, returns for a real x the reduced ideal at the largest distance not exceeding x, together with the leftover x − δ. On this circle, f(5.0) returns the ideal at the largest distance not above 5.0, which is step 3, [4, 7 + √61] at 4.3574, with leftover 0.6426. Including the leftover makes the function one-to-one within a period.",
      ],
    },
    {
      heading: "Trace: Fourier sampling an irrational period on a toy grid",
      body: [
        "To see the quantum step with real numbers, this page simulated it exactly in NumPy on the circle above, with grid scale N = 1. The sampled function is f(k) = (the reduced ideal just left of k on the circle, the leftover rounded down to a whole number). Its period on the grid is S = 10.992655, which is irrational, so f(k + 11) and f(k + 10) cannot both always equal f(k). Following Jozsa’s Theorem 6, q is the first power of 2 with q ≥ 3S² = 362.5, so q = 512 and the first register has 9 qubits.",
        "The state Σₖ |k⟩|f(k)⟩ / √512 was formed, the second register’s 12 possible values were treated as measurement branches, each branch was Fourier transformed, and the branch probabilities were combined. Total probability came to 1.000000, as it must. The probability of an outcome within one grid step of a multiple of q/S = 46.577 is 0.8903.",
      ],
      table: {
        caption: "Most likely outcomes of the toy run, q = 512, S = 10.992655 (exact simulation for this page)",
        headers: ["Outcome c", "Probability", "c × S / q", "Nearest multiple k of q/S"],
        rows: [
          ["0", "0.0899", "0.000", "0 (useless; rerun)"],
          ["93", "0.0867", "1.997", "2"],
          ["419", "0.0867", "8.996", "9"],
          ["186", "0.0790", "3.993", "4"],
          ["326", "0.0790", "6.999", "7"],
          ["233", "0.0692", "5.003", "5"],
          ["279", "0.0692", "5.990", "6"],
          ["140", "0.0576", "3.006", "3"],
        ],
      },
      after: [
        "Recovery uses two samples whose multiples k and l are coprime. Take c = 140 (k = 3) and c′ = 233 (l = 5). The continued fraction of 140/233 has convergents 1, 1/2, 2/3, 3/5 and 140/233. For each numerator the candidate m = ⌊numerator × q/c⌉ is 4, 4, 7, 11 and 512. Only m = 11 is within 1 of S (the gap is 0.007), and the classical test in step 8 of the core list, checking whether the unit ideal sits within one grid step of m, accepts it.",
        "The rounding also shows weak periodicity at work. Over the 495 pairs (k, l) with 0 ≤ k ≤ 10 and 1 ≤ l ≤ 45, f(k + ⌊lS⌋) or f(k + ⌈lS⌉) equalled f(k) in 452 cases, 91.3%. The failures come from the coarse N = 1 grid. Jozsa’s Proposition 36 needs 1/N below 3/(32D) divided by log d, which for this d, taking D = 4d = 244, would mean N above 10,000; with that grid, the condition fails on at most about a 1/log d fraction of points. The toy is therefore a picture of the mechanism, not a check of the precision theorem.",
      ],
    },
    {
      heading: "How large the solution gets: regulators and digit counts across d",
      body: [
        "Lenstra’s survey gives the outer limits: ln(2√d) < R < √d(ln 4d + 2), the upper bound attributed to Hua, and x₁ and y₁√d are each close to e^R/2. The script for this page computed the fundamental solution by continued fractions for a spread of d, checked x² − dy² = 1 exactly with Python integers, and checked both bounds. The ratio R/√d shows how unevenly regulators behave: d = 4,729,494 has a 23-bit d but a small regulator, while d = 1,621 needs a 76-digit x.",
      ],
      table: {
        caption: "Continued-fraction period, size of x₁ and regulator for selected d (computed for this page, 26 December 2026)",
        headers: ["d", "Bits in d", "Period of √d", "Digits in x₁", "R = ln(x₁ + y₁√d)", "R/√d", "Lenstra bound √d(ln 4d + 2)"],
        rows: [
          ["61", "6", "11", "10", "21.9853", "2.815", "58.6"],
          ["109", "7", "15", "15", "33.3872", "3.198", "84.3"],
          ["181", "8", "21", "19", "43.0438", "3.199", "115.5"],
          ["421", "9", "37", "34", "78.0342", "3.803", "193.5"],
          ["661", "10", "39", "38", "86.3848", "3.360", "254.0"],
          ["991", "10", "60", "30", "68.8018", "2.186", "323.8"],
          ["1621", "11", "79", "76", "175.2273", "4.352", "433.9"],
          ["4729494", "23", "92", "45", "102.1016", "0.047", "40788.6"],
        ],
      },
      code: {
        caption: "Fundamental solution of x² − dy² = 1 by continued fractions (standard library only). Run on 26 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import math",
          "def pell(d):",
          "    a0 = math.isqrt(d)",
          "    P, Q, a = 0, 1, a0",
          "    p0, p1, q0, q1 = 1, a0, 0, 1",
          "    while p1 * p1 - d * q1 * q1 != 1:",
          "        P = a * Q - P",
          "        Q = (d - P * P) // Q",
          "        a = (a0 + P) // Q",
          "        p0, p1 = p1, a * p1 + p0",
          "        q0, q1 = q1, a * q1 + q0",
          "    return p1, q1",
          "for d in [61, 109, 181, 991]:",
          "    x, y = pell(d)",
          "    R = math.log(x) + math.log1p(y * math.sqrt(d) / x)",
          "    print(f\"d={d}: x has {len(str(x))} digits, R = {R:.6f}\")",
          "print(\"d=991: x =\", pell(991)[0])",
          "# Output:",
          "# d=61: x has 10 digits, R = 21.985311",
          "# d=109: x has 15 digits, R = 33.387211",
          "# d=181: x has 19 digits, R = 43.043753",
          "# d=991: x has 30 digits, R = 68.801843",
          "# d=991: x = 379516400906811930638014896080",
        ],
      },
      after: [
        "The loop runs once per continued-fraction step, so its cost tracks the period, which tracks R. That is the classical method’s weakness: for a 100-digit d the bound allows R up to about 2.3 × 10⁵², an x₁ of about 10⁵² digits, and a loop of comparable length.",
        "A check against a famous case: the d = 4,729,494 row is the squarefree part of Archimedes’ cattle problem. Lenstra reports that the problem needs the 2,329th power of this unit and gives R ≈ 237,794.586710; the script for this page found 2,329 independently as the first power whose y is divisible by 9,314. Computing 2,329 × ln(x₁ + y₁√4729494) for this page gives 237,794.586710, matching to all six decimals shown, and implies an x of about 103,273 digits. Lenstra gives 206,545 digits for the smallest solution of the cattle problem itself, which is built from this Pell solution.",
      ],
    },
    {
      heading: "The best classical competitors and the size of the gap",
      body: [
        "The fair comparison is with the best classical algorithm for the regulator, not with continued fractions. Lenstra’s survey lists the ladder. Continued fractions with fast multiplication take about R × (1 + log d)^c. Shanks’s infrastructure with a baby-step giant-step search takes about R^(1/2) × (1 + log d)^c, which Lenstra writes as an exponent 1/4 in terms of d, improvable to 1/5 under generalised Riemann hypotheses. Methods built on smooth numbers run in time L(d)^c with L(d) = exp(√(ln d · ln ln d)); Lenstra gives c = 3/√8 + ε, about 1.06, as conjectured, and an algorithm that computes R itself, rather than a multiple of it, under GRH. Jozsa’s notes summarise the same picture as subexponential under GRH and O(d^(1/4)) without it.",
      ],
      table: {
        caption: "Ways to compute the regulator (sources as named in the last column)",
        headers: ["Method", "Running time", "Assumption", "Source"],
        rows: [
          ["Continued fractions (naive)", "R² × (1 + log d)^c", "None", "Lenstra 2002"],
          ["Continued fractions with FFT", "R × (1 + log d)^c", "None", "Lenstra 2002"],
          ["Infrastructure, baby-step giant-step", "R^(1/2) × (1 + log d)^c", "None", "Lenstra 2002"],
          ["Best without GRH", "O(d^(1/4)) up to log factors", "None", "Jozsa 2003"],
          ["Smooth numbers (index calculus)", "L(d)^c, c ≈ 1.06 conjectured", "GRH for an exact R", "Lenstra 2002"],
          ["Hallgren (quantum)", "poly(log d, n)", "None for R and the principal ideal problem", "Hallgren 2002/2007; Jozsa 2003"],
        ],
      },
      after: [
        "As an illustration only, ignoring every constant and log factor: for d = 10²⁰ the quantities √d, d^(1/4), L(d) and (ln d)³ are about 1.0 × 10¹⁰, 1.0 × 10⁵, 5.9 × 10⁵ and 9.8 × 10⁴. For d = 10¹⁰⁰ (a 333-bit number) they are 1.0 × 10⁵⁰, 1.0 × 10²⁵, 2.3 × 10¹⁵ and 1.2 × 10⁷. A polynomial in ln d stays modest while the subexponential L(d) grows steadily, which is the sense in which the quantum algorithm is superpolynomially faster than any known classical one.",
        "That gap is relative to known algorithms. Nobody has proved a superpolynomial classical lower bound, and the fastest classical method itself rests on GRH, so “exponential speed-up” here means the same thing it means for factoring: a speed-up over the best published classical methods.",
      ],
    },
    {
      heading: "From quadratic fields to any degree: the unit-group lineage",
      body: [
        "Pell’s equation is the unit group of a degree-2 field, where the units form (up to sign) a single infinite cyclic group, so there is one real period. A field of degree n has a unit group of rank up to n − 1, and the hidden structure becomes a lattice of periods in a real space of that dimension. Each step in the lineage below widened the class of fields or groups covered.",
      ],
      table: {
        caption: "Quantum algorithms descending from Hallgren’s Pell algorithm (pages opened 26 December 2026)",
        headers: ["Year", "Authors", "What is computed", "Degree covered", "Where"],
        rows: [
          ["2002 / 2007", "S. Hallgren", "Regulator (Pell), principal ideal problem; class group under GRH", "2 (real quadratic)", "STOC 2002; JACM 54(1)"],
          ["2005", "S. Hallgren", "Unit group and class group", "Constant degree", "STOC 2005, pp. 468–474"],
          ["2005", "A. Schmidt, U. Vollmer", "Unit group via a relaxed multidimensional period lattice", "Fixed degree; cost exponential in the dimension", "TU Darmstadt technical report"],
          ["2014", "K. Eisenträger, S. Hallgren, A. Kitaev, F. Song", "Unit group, as a continuous hidden subgroup problem over ℝᵐ", "Arbitrary; time polynomial in n + log|D|", "STOC 2014"],
          ["2016 (proofs 2025)", "J.-F. Biasse, F. Song", "S-unit group, giving class groups, the principal ideal problem, ray class groups and more", "Arbitrary", "SODA 2016; arXiv 2510.02280"],
        ],
      },
      after: [
        "Schmidt and Vollmer’s Darmstadt report is explicit on two points. Its algorithm does not assume rational coordinates for the periods and allows the period lattice to be disturbed by rounding; and the dependence on the lattice dimension is, in their words, at the current state of affairs unavoidably exponential, which is why their result is for fixed degree. The same report identifies a gap in Hallgren’s proof, at the point of computing the logarithm vectors needed to decide which minimum lies closest to a point, and repairs it with a modified periodic function.",
        "Eisenträger, Hallgren, Kitaev and Song replaced the ad hoc rounding of earlier work with a general definition of the hidden subgroup problem over ℝᵐ and encoded each lattice as a Gaussian-weighted superposition of its points, which gives a unique quantum representation of a real lattice. Their paper notes that the earlier algorithms of Hallgren and of Schmidt and Vollmer are efficient only for constant degree. Biasse and Song’s 2025 arXiv paper supplies detailed proofs for their SODA 2016 S-unit algorithm and lists its consequences: class groups, S-class groups, relative class groups, unit groups, ray class groups, the principal ideal problem and certain norm equations.",
      ],
    },
    {
      heading: "What the algorithms break, and what they leave alone",
      body: [
        "The first target is concrete. Scheidler, Buchmann and Williams’s 1994 Journal of Cryptology paper (volume 7, pages 171–199), which expands the protocol Buchmann and Williams sketched at CRYPTO ’89, does key exchange on the set of reduced principal ideals of a real quadratic field, a structure the paper calls almost like a group. Each party moves a secret distance round the infrastructure and sends the ideal it lands on with an approximate distance; a final exchange of at most two bits lets both sides agree on the same key ideal. The paper names the only known attack, besides exhaustive search, as finding the distance of a given reduced ideal: a discrete logarithm in this structure, which it shows is at least as hard as factoring D. That is exactly the principal ideal problem Hallgren solves.",
        "The second target arrived a decade later. Cramer, Ducas, Peikert and Regev (Eurocrypt 2016; IACR ePrint 2015/313, revision of 25 February 2016), whose full text we read, study the problem of recovering a short generator of a principal ideal. Several schemes reduce to it: the Smart–Vercauteren fully homomorphic scheme, Soliloquy by Campbell, Groves and Shepherd, and the multilinear-map candidates of Garg–Gentry–Halevi and Langlois–Stehlé–Steinfeld. Their attack has two steps.",
      ],
      bullets: [
        "Step 1, find any generator of the ideal: this is the principal ideal problem, solved in quantum polynomial time by the Biasse–Song algorithm, or classically in subexponential time by Biasse and Fieker’s methods.",
        "Step 2, shorten it: decode in the log-unit lattice, a closest-vector problem. The paper proves that simple round-off decoding succeeds for prime-power cyclotomic fields and a wide class of generator distributions, with running time depending on a conjecture about the class numbers h⁺.",
        "Result: together these confirm the main claim made by Campbell and co-authors, and give a quantum polynomial-time algorithm for 2^Õ(√n)-approximate shortest vectors in principal ideals, which the authors note is no better than classical algorithms for that approximation factor.",
      ],
      after: [
        "The same paper is careful about the limits. Its attacks depend on unusually short generators, work only for large approximation factors and apply only to principal ideals, so they do not appear to affect Ring-LWE or NTRU; whether those barriers can be overcome is listed as an important open question.",
        "For cryptographic design the practical rule is the one Barbulescu and Poulalion draw in their paper on IACR ePrint (2023/317): because cyclotomic fields admit a cheaper quantum unit-group computation, using O(m² log m) qubits instead of the general O(m⁵ + m⁴ log D) + O(m log 1/τ), they recommend avoiding cyclotomic fields in class-group cryptography.",
      ],
    },
    {
      heading: "Register sizes, open questions and how to read claims about it",
      body: [
        "No published gate-level resource estimate for Hallgren’s Pell algorithm was found for this page. The table below is an illustration computed here, not a literature estimate: it applies the conditions in Jozsa’s notes literally (1/N < d_min/log d with d_min = 3/(32D), taking D = 4d; R at the upper bound √d(ln 4d + 2); q ≥ 3S² with S = NR) and reports log₂ q, the width of the first register only. The ideal arithmetic, distance tracking and uncomputation would add workspace on top, and a real implementation would use a tighter analysis.",
      ],
      table: {
        caption: "Illustrative first-register width from the bounds in Jozsa’s notes (computed for this page; workspace not included)",
        headers: ["Bits in d", "log₂ N", "log₂ of R bound", "log₂ S", "First register log₂ q (qubits)"],
        rows: [
          ["64", "74.9", "37.6", "112.5", "227"],
          ["256", "268.9", "135.5", "404.4", "811"],
          ["1024", "1038.9", "521.5", "1560.4", "3123"],
          ["2048", "2063.9", "1034.5", "3098.4", "6199"],
        ],
      },
      after: [
        "For comparison at higher degree, Barbulescu and Poulalion count O(m⁵ + m⁴ log D) + O(m log 1/τ) qubits for the general unit-group algorithm of unit rank m, say that de Boer, Ducas and Fehr’s analysis implies at least Ω(m³) qubits even in the best case, and estimate about 10²⁰ error-corrected qubits for m = 10,000 (10,000⁵ = 10²⁰).",
        "Open questions that the sources leave open: a concrete, optimised circuit for reversible ideal reduction and distance computation; the true constant factors in the qubit and gate counts for degree 2; whether the short-generator attacks can be pushed to non-principal ideals or to the module problems behind current lattice standards; and whether the class group algorithm can avoid GRH.",
        "Reading news about it: a headline that a quantum computer “solved Pell’s equation” should say which d, whether the output was R or the explicit solution, and whether the ideal arithmetic ran on the device or was precomputed classically, as small demonstrations of Shor’s algorithm often do. A claim that these algorithms threaten lattice-based post-quantum cryptography in general overstates what Cramer, Ducas, Peikert and Regev showed. And any statement of an exponential speed-up is relative to the best known classical algorithms, which themselves are subexponential only under GRH.",
      ],
    },
  ],
  refs: [
    { title: "Polynomial-time quantum algorithms for Pell’s equation and the principal ideal problem (JACM version, record and abstract)", url: "https://pure.psu.edu/en/publications/polynomial-time-quantum-algorithms-for-pells-equation-and-the-pri-2/", publisher: "S. Hallgren, Journal of the ACM 54(1), 2007, DOI 10.1145/1206035.1206039; Penn State research portal", note: "Opened 26 December 2026. Checked the author, journal, volume 54 issue 1, March 2007 date and DOI, and the abstract’s three results: Pell’s equation, the principal ideal problem underlying Buchmann–Williams (broken), and the class group under GRH. A companion portal record gives the STOC 2002 version, pages 653–658, and the abstract line that factoring reduces to Pell’s equation but not known conversely." },
    { title: "Notes on Hallgren’s efficient quantum algorithm for solving Pell’s equation (full text)", url: "https://arxiv.org/pdf/quant-ph/0302134", publisher: "R. Jozsa, University of Bristol, arXiv quant-ph/0302134 (2003)", note: "Opened 26 December 2026. Read the full text: definition R = ln(x₁ + y₁√d), Theorem 5 (periodic function from reduced ideals and distances), weak periodicity, q ≥ 3S² in Theorem 6, Theorem 7 (accuracy 10⁻ⁿ in poly(log d, n) time, success probability 1/poly), Proposition 2 (classical refinement), Proposition 36 with 1/N < d_min/log d and d_min = 3/(32D), and the classical statements (subexponential under GRH, O(d^(1/4)) without)." },
    { title: "Solving the Pell equation", url: "https://www.ms.uky.edu/~sohum/ma330/files/fea-lenstra.pdf", publisher: "H. W. Lenstra Jr., Notices of the AMS, February 2002; copy on a University of Kentucky course page", note: "Opened 26 December 2026. Checked the regulator bounds ln(2√d) < R < √d(ln 4d + 2), x₁ ≈ e^R/2, continued-fraction costs R² and R times log factors, infrastructure cost R^(1/2), smooth-number constant 3/√8 + ε and GRH, the cattle problem (d′ = 4729494, period 92, power 2329, R ≈ 237794.586710, 206,545 digits), d = 109 as a sixth power, and the remark that Hallgren’s algorithm yields a power product." },
    { title: "Fast quantum algorithms for computing the unit group and class group of a number field", url: "https://pure.psu.edu/en/publications/fast-quantum-algorithms-for-computing-the-unit-group-and-class-gr/", publisher: "S. Hallgren, Proceedings of STOC 2005, pp. 468–474, DOI 10.1145/1060590.1060660; Penn State research portal", note: "Opened 26 December 2026. Checked the venue, pages and DOI, and the abstract: polynomial-time quantum algorithms for the unit group and class group of number fields of constant degree, with the remark that factoring reduces to Pell’s equation." },
    { title: "Polynomial Time Quantum Algorithm for the Computation of the Unit Group of a Number Field", url: "https://download.hrz.tu-darmstadt.de/pub/FB20/Dekanat/Publikationen/CDC/TI-04-01.qalg_unit_group.pdf", publisher: "A. Schmidt, U. Vollmer, TU Darmstadt, Fachbereich Informatik, technical report", note: "Opened 26 December 2026. Checked the main theorem (Monte Carlo algorithm for the unit group of an order, polynomial time for fixed degree), the statements that periods need not be rational and the lattice may be disturbed, the dependence on dimension described as unavoidably exponential, and the identified gap in Hallgren’s proof about deciding the closest minimum." },
    { title: "A quantum algorithm for computing the unit group of an arbitrary degree number field", url: "https://www.cse.psu.edu/~sjh26/units-stoc.pdf", publisher: "K. Eisenträger, S. Hallgren, A. Kitaev, F. Song, STOC 2014", note: "Opened 26 December 2026. Checked the main theorem (running time polynomial in the degree and log of the discriminant), the continuous hidden subgroup problem over ℝᵐ, the Gaussian-weighted superposition encoding of a lattice, the statement that earlier algorithms are efficient only for constant degree, and the mention of Buchmann–Williams and ideal-lattice cryptography." },
    { title: "An efficient quantum algorithm for computing S-units and its applications", url: "https://arxiv.org/abs/2510.02280", publisher: "J.-F. Biasse, F. Song, arXiv 2510.02280 (2025)", note: "Opened 26 December 2026. Abstract page only: detailed proofs of the SODA 2016 quantum polynomial-time S-unit algorithm and the listed consequences (class groups, S-class groups, relative and ray class groups, unit groups, principal ideal problem, norm equations), and the combination with Cramer et al. for short generators." },
    { title: "Recovering Short Generators of Principal Ideals in Cyclotomic Rings (full text)", url: "https://eprint.iacr.org/2015/313/pdf", publisher: "R. Cramer, L. Ducas, C. Peikert, O. Regev, IACR ePrint 2015/313 (Eurocrypt 2016)", note: "Opened 26 December 2026. Read the full text: the short-generator problem, the affected schemes (Smart–Vercauteren, Soliloquy, GGH13 and LSS14 multilinear maps), the two-step attack with Biasse–Song for step 1, provable round-off decoding for prime-power cyclotomics under a conjecture on h⁺, the 2^Õ(√n) approximate-SVP corollary, and the statement that Ring-LWE and NTRU do not appear affected." },
    { title: "A Key-Exchange Protocol Using Real Quadratic Fields", url: "https://cspages.ucalgary.ca/%7Erscheidl/Papers/keqf.pdf", publisher: "R. Scheidler, J. A. Buchmann, H. C. Williams, Journal of Cryptology 7, 171–199 (1994); author’s copy", note: "Opened 26 December 2026. Checked the protocol on reduced principal ideals with distances, the final exchange of at most two bits, the security assumption (computing the distance of a reduced ideal, at least as hard as factoring D, subexponential under extended Riemann hypotheses), and that Buchmann and Williams first sketched it at CRYPTO ’89." },
    { title: "The special case of cyclotomic fields in quantum algorithms for unit groups", url: "https://eprint.iacr.org/2023/317.pdf", publisher: "R. Barbulescu, A. Poulalion, IACR ePrint 2023/317 (2023)", note: "Opened 26 December 2026. Checked the qubit count O(m⁵ + m⁴ log D) + O(m log 1/τ) for the general unit-group algorithm, the Ω(m³) best case attributed to de Boer, Ducas and Fehr, the estimate of about 10²⁰ qubits for m = 10,000, the O(m² log m) cyclotomic variant, the recommendation to avoid cyclotomic fields in class-group cryptography, and the description of Hallgren’s 2002 reduction to period finding over ℝ." },
  ],
};
