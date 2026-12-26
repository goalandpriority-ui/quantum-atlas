import type { DeepProfile } from "../deepTypes";

export const shorsDiscreteLogarithm: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "Section 6 of Shor’s paper: registers, rounding and the 1/480 bound",
      body: [
        "Shor’s arXiv full text states the problem for a prime p, a generator g of the multiplicative group modulo p and an element x: find r with 0 ≤ r < p − 1 and g^r ≡ x. On this page those are h, d and r = p − 1. His circuit loads two registers with every value from 0 to p − 2, computes g^a x^(−b) mod p into a third, and then, because an exact Fourier transform over p − 1 points is awkward on qubits, applies the power-of-two transform A_q to both registers with q chosen so that p < q < 2p.",
        "The outputs are then only close to the ideal relation, so Shor defines “good” outputs by two closeness conditions, proves that each good state appears with probability at least 1/(20q²), counts enough of them to show that one run yields a good output with probability at least 1/480, and recovers the secret by rescaling c to c′ (roughly c(p − 1)/q), rounding d/q to the nearest multiple of 1/(p − 1) and dividing by c′ modulo p − 1. When c′ shares a factor with p − 1 he combines several good outputs with the Chinese remainder theorem and brute-forces the residues for prime powers up to 18. The 1/480 is a proof constant; the simulation below shows that real success rates are far higher.",
        "The same section says the method needs only a cyclic group whose order is known (or found with the order-finding algorithm of section 5) and whose elements can be multiplied and inverted in polynomial time, which is what lets it carry over to subgroups and elliptic curves. Later work changed the register layout rather than the idea. The table sets the main versions side by side.",
      ],
      table: {
        caption: "Versions of the discrete logarithm circuit and how each reads out the secret. Success figures are the sources’ proved bounds or this page’s simulation, as labelled.",
        headers: ["Version", "Exponent registers", "Classical read-out", "Success per run", "Source"],
        rows: [
          ["Shor’s original, group Z_p^*", "Two registers loaded with 0 to p − 2, transform A_q with p < q < 2p", "Rescale c, round d, divide modulo p − 1; Chinese remainder theorem if needed", "At least 1/480 (proved lower bound)", "Shor, section 6"],
          ["Prime-order subgroup, full registers", "Two ℓ-qubit registers over 0 to 2^ℓ − 1, with 2^ℓ ≥ r", "Round j·r/2^ℓ and k·r/2^ℓ, divide modulo r, check", "77.4% at ℓ = 6 to 94.3% at ℓ = 9 for r = 41", "QuantumAtlas simulation, this page"],
          ["Short secret d < 2^m", "ℓ + m and ℓ qubits, ℓ ≈ m/s", "Lattice enumeration over s good pairs out of about 8s runs", "A good pair with probability at least 1/8 (proved, conservative)", "Ekerå and Håstad 2017"],
          ["Elliptic curve, semiclassical transform", "One control qubit reused for every exponent bit", "Bits measured one at a time with classically controlled rotations", "Not the paper’s focus", "Roetteler et al. 2017"],
        ],
      },
    },
    {
      heading: "A 41-element subgroup of Z₈₃^*: the state before the Fourier transforms",
      body: [
        "Standards rarely use the whole group Z_p^*. DSA-style groups and elliptic curves work in a subgroup of large prime order, so that the order has no small factors for Pohlig–Hellman-style attacks to exploit. The smallest honest model of that is a prime p with p − 1 = 2 × (prime). For p = 83, p − 1 = 82 = 2 × 41. The element 2 generates all 82 nonzero residues, while 3 is a square modulo 83 and has order 41: its powers begin 1, 3, 9, 27, 81, 77, 65, 29, 4, 12 and return to 1 at the 41st step. The worked example uses g = 3, r = 41, secret d = 29 and h = 3²⁹ mod 83 = 31, whose inverse is 75.",
        "With ℓ = 6, each exponent register holds 64 values, so the circuit starts from the 4,096 pairs (a, b) with amplitude 1/64 each. After the group arithmetic the work register holds 3^e with e = (a − 29b) mod 41. Because 4,096 = 41 × 99 + 37, the lines e = constant are not equally long: 12 of them hold 99 pairs, 21 hold 100 and 8 hold 101. That unevenness, not noise, is what spreads the output beyond the ideal 41 points.",
        "For a fixed work-register value e, the amplitude of the outcome (j, k) after both 64-point transforms is (1/64²) times the sum of e^(2πi(aj + bk)/64) over the pairs on line e. Squaring and adding over the 41 values of e gives the outcome probabilities. The simulation computes exactly that sum with a two-dimensional inverse FFT per line, so the numbers below are exact up to floating-point rounding, not sampled. As a check, the probabilities add to 1.000000000 and the same code with registers of exactly 41 states (an ideal transform modulo 41) puts probability 1/41 on each of the 41 pairs (j, 12j mod 41), because −29 ≡ 12 (mod 41).",
      ],
    },
    {
      heading: "Reading one run: nine likely outcomes for ℓ = 6, rounded and checked",
      body: [
        "The table lists the most probable outcomes of the 6-qubit circuit. Each informative row is converted by the rule z = round(j·41/64), w = round(k·41/64), d = −w · z^(−1) mod 41. Outcomes come in pairs with equal probability, (j, k) and (64 − j, 64 − k), because the distribution is symmetric under negation; (11, 3) and (53, 61) are such a pair.",
      ],
      table: {
        caption: "Most probable outcomes for p = 83, g = 3, r = 41, d = 29, ℓ = 6. Exact simulation in NumPy 2.5.3 for this page (26 December 2026).",
        headers: ["(j, k)", "Probability", "j·41/64", "k·41/64", "z", "w", "Candidate d"],
        rows: [
          ["(0, 0)", "0.02439", "0", "0", "0", "0", "none (z = 0)"],
          ["(11, 3)", "0.02282", "7.046875", "1.921875", "7", "2", "29"],
          ["(53, 61)", "0.02282", "33.953125", "39.078125", "34", "39", "29"],
          ["(17, 14)", "0.02197", "10.890625", "8.96875", "11", "9", "29"],
          ["(47, 50)", "0.02197", "30.109375", "32.03125", "30", "32", "29"],
          ["(28, 17)", "0.02146", "17.9375", "10.890625", "18", "11", "29"],
          ["(36, 47)", "0.02146", "23.0625", "30.109375", "23", "30", "29"],
          ["(6, 11)", "0.01963", "3.84375", "7.046875", "4", "7", "29"],
          ["(58, 53)", "0.01963", "37.15625", "33.953125", "37", "34", "29"],
        ],
      },
      after: [
        "Take (17, 14): z = 11 and w = 9. The inverse of 11 modulo 41 is 15, because 165 = 4 × 41 + 1, so d ≡ −9 × 15 = −135 ≡ 29 (mod 41). Every informative row in the table gives the right answer; the failures sit in the low-probability tail.",
        "A failing outcome, traced: (42, 39) has probability 0.00115. Here j·41/64 = 26.906 rounds to z = 27 and k·41/64 = 24.984 rounds to w = 25, giving the candidate 34. The check fails, since 3³⁴ mod 83 = 63, not 31. The true point lies one step away: with z = 26 (inverse 30, since 780 = 19 × 41 + 1) and w = 25, the candidate is −25 × 30 = −750 ≡ 29 (mod 41), which passes. That is why trying the nine neighbouring (z, w) pairs, each costing one classical exponentiation, recovers most of the lost probability.",
        "Six runs drawn at random from the exact distribution (NumPy generator seeded with 2026) returned (11, 3), (40, 39), (29, 36), (23, 25), (22, 6) and (50, 23). The plain rounding rule gave d = 29 for all six.",
      ],
    },
    {
      heading: "Extra exponent qubits against single-run success",
      body: [
        "Widening the registers makes the 2^ℓ-point grid a finer approximation of the 41-point one, so the measured pairs hug the ideal line more closely. The table gives the exact single-run probabilities for the same instance at four register sizes. “Nothing” means z rounded to 0, which happens with probability close to 1/41 at every size because it is the ideal j = 0 outcome; with a prime group order that is the only way division can fail.",
      ],
      table: {
        caption: "Single-run outcome probabilities for p = 83, g = 3, r = 41, d = 29. Exact simulation for this page in NumPy 2.5.3; “runs for 99%” uses the plain rule.",
        headers: ["ℓ per register", "Exponent qubits", "Pairs per line", "Right d (plain rounding)", "Wrong candidate", "Nothing", "Right d (3 × 3 search)", "Runs for 99%"],
        rows: [
          ["6", "12", "99 to 101", "0.7743", "0.1988", "0.0269", "0.8896", "4"],
          ["7", "14", "399 to 400", "0.8523", "0.1224", "0.0253", "0.9358", "3"],
          ["8", "16", "1,598 to 1,599", "0.9098", "0.0648", "0.0254", "0.9547", "2"],
          ["9", "18", "6,393 to 6,395", "0.9426", "0.0323", "0.0251", "0.9653", "2"],
          ["Ideal transform modulo 41", "not a power of two", "41", "0.9756", "0", "0.0244", "0.9756", "2"],
        ],
      },
      code: {
        caption: "Core of the simulation behind the two tables above. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3. It printed: h = 31, total probability = 1.0; P(11,3) = 0.02282, recover(11,3) = 29; single-run success = 0.7743.",
        lines: [
          "import numpy as np",
          "p, r, g, d = 83, 41, 3, 29             # secret d; h = g^d mod p",
          "h = pow(g, d, p)",
          "l = 6; Q = 2**l                         # two 6-qubit exponent registers",
          "a = np.arange(Q)[:, None]; b = np.arange(Q)[None, :]",
          "e = (a - d*b) % r                       # g^a h^(-b) = g^e",
          "P = np.zeros((Q, Q))",
          "for ev in range(r):                     # one term per value of the third register",
          "    P += np.abs(np.fft.ifft2((e == ev).astype(complex)))**2",
          "def recover(j, k):",
          "    z = round(j*r/Q) % r; w = round(k*r/Q) % r",
          "    return None if z == 0 else (-w*pow(z, -1, r)) % r",
          "ok = sum(P[j, k] for j in range(Q) for k in range(Q) if recover(j, k) == d)",
          "print(\"h =\", h, \" total probability =\", round(P.sum(), 9))",
          "print(\"P(11,3) =\", round(P[11, 3], 5), \" recover(11,3) =\", recover(11, 3))",
          "print(\"single-run success =\", round(ok, 4))",
        ],
      },
      after: [
        "Two lessons carry over to real sizes. First, in a prime-order group a single run usually suffices, so the expensive quantum part is not multiplied by a large repetition factor. Second, a few extra qubits per register, or a little classical search, buy back most of what the power-of-two approximation costs. Python’s round sends exact halves to the even neighbour; ties occur only on a handful of low-probability outcomes and do not change the four-digit figures.",
      ],
    },
    {
      heading: "Ekerå and Håstad: shorter registers when the secret is short",
      body: [
        "Ekerå and Håstad’s 2017 paper, read in the arXiv full text, treats a cyclic group of order r and a secret d with 0 < d < 2^m, where m is much smaller than the bit length of r. Their circuit uses exponent registers of ℓ + m and ℓ qubits, computes [a]g combined with [−b]x (g^a x^(−b) in multiplicative notation), and needs only r ≥ 2^(ℓ + m) + 2^ℓ · d; r itself need not be known. A trade-off parameter s sets ℓ close to m/s. They run the quantum part t = 8s times, prove that each run gives a good pair with probability at least 2^(−3), and recover d by enumerating vectors of an (s + 1)-dimensional lattice built from s good pairs, checking each candidate against x. With s = 1 the method reduces to Ekerå’s earlier algorithm.",
        "Their RSA application rewrites N = pq as a short logarithm with d = (p + q − 2)/2, from which p and q follow by solving a quadratic. Their abstract compares exponent lengths: about 2n bits in Shor’s factoring algorithm against slightly more than n/2 bits in theirs, for an n-bit modulus, with the extra length shrinking as s grows. The table applies the register lengths from the paper to two illustrative cases chosen for this page.",
      ],
      table: {
        caption: "Total exponent bits processed per run, computed for this page from the register lengths in Ekerå and Håstad (2017), taking ℓ = ⌈m/s⌉. Illustrations, not published estimates.",
        headers: ["Case", "s", "Register lengths (ℓ + m, ℓ)", "Exponent bits per run", "Runs t = 8s"],
        rows: [
          ["256-bit secret in a 2,048-bit prime field", "1", "512, 256", "768", "8"],
          ["256-bit secret in a 2,048-bit prime field", "2", "384, 128", "512", "16"],
          ["256-bit secret in a 2,048-bit prime field", "8", "288, 32", "320", "64"],
          ["Shor’s general algorithm, same field", "–", "about 2,048, 2,048", "about 4,096", "–"],
          ["RSA-2048 as a short logarithm (m = 1,025)", "1", "2,050, 1,025", "3,075", "8"],
          ["RSA-2048 as a short logarithm (m = 1,025)", "8", "1,154, 129", "1,283", "64"],
          ["Shor’s factoring algorithm, RSA-2048", "–", "4,096", "4,096", "–"],
        ],
      },
      after: [
        "Fewer exponent bits means fewer controlled group operations per run, which is the dominant quantum cost, at the price of more runs and a lattice search. The 8s run count is the paper’s conservative analysis; it calls its probability bounds conservative and expects the true success rate to be higher.",
      ],
    },
    {
      heading: "Elliptic-curve estimates, 2003 to 2026, and what their units mean",
      body: [
        "On an elliptic curve the exponentiation becomes scalar multiplication, a chain of controlled point additions, and each addition needs a modular inversion. Proos and Zalka (2003) flagged reversible inversion with Euclid’s algorithm as the main difficulty, and Roetteler and colleagues (2017) report that the four inversions in each controlled addition are by far the most resource-consuming part, with the addition run 2n times in sequence and a semiclassical Fourier transform needing just one extra qubit.",
        "The estimates below do not share a unit. Proos and Zalka count elementary addition steps; Roetteler and colleagues count Toffoli gates; Häner and colleagues count T gates, the non-Clifford gate of the surface code; Litinski and Babbush and colleagues count Toffoli gates again. In Häner and colleagues’ own table the 2017 design appears as 2,338 qubits and 1.60 × 2³⁹ ≈ 8.8 × 10¹¹ T gates, about 7 T gates per Toffoli of Roetteler and colleagues’ count (ratio computed here), so T counts should not be read as Toffoli counts.",
      ],
      table: {
        caption: "Published resource estimates for a 256-bit elliptic curve, with RSA-3072 rows from the same papers for comparison. Authors’ reported values; conversions to decimal are this page’s.",
        headers: ["Year, authors", "Target", "Logical qubits", "Non-Clifford count (unit)", "Other figures and assumptions"],
        rows: [
          ["2003, Proos and Zalka", "256-bit curve", "about 1,500 (1,800 without register sharing)", "6.0 × 10⁹ elementary additions (360n³)", "Paper’s own time unit; formulas 5n + 8√n + 4log₂n + 10 and 7n + 4log₂n + 10 qubits"],
          ["2003, Proos and Zalka", "RSA-3072", "6,144", "120 × 10⁹ elementary additions", "Same unit, for comparison"],
          ["2017, Roetteler et al.", "P-256", "2,330", "1.26 × 10¹¹ Toffoli", "Toffoli depth 1.16 × 10¹¹; logical counts only"],
          ["2017, Roetteler et al.", "RSA-3072", "6,146", "1.86 × 10¹³ Toffoli", "Interpolated from earlier work"],
          ["2020, Häner et al. (low width)", "P-256", "2,124", "1.72 × 2³² ≈ 7.4 × 10⁹ T", "Window size 19"],
          ["2020, Häner et al. (low T)", "P-256", "2,619", "1.08 × 2³¹ ≈ 2.3 × 10⁹ T", "Window size 19"],
          ["2020, Häner et al. (low depth)", "P-256", "2,871", "1.34 × 2³² ≈ 5.8 × 10⁹ T", "T-depth 1.12 × 2²⁴ ≈ 1.9 × 10⁷"],
          ["2023, Litinski", "256-bit curve", "not in abstract", "about 5 × 10⁷ Toffoli", "6,000 modules × 1,152 physical qubits; one key per 10 minutes (non-local) or 38 hours (2D-local); 10 µs code cycle"],
          ["2026, Babbush et al.", "256-bit ECDLP", "under 1,200 or under 1,450", "under 9 × 10⁷ or under 7 × 10⁷ Toffoli", "Under 500,000 physical superconducting qubits, 10⁻³ error rate, minutes; circuits withheld, zero-knowledge proof"],
        ],
      },
      after: [
        "Read across the rows, the Toffoli count for one fixed target fell from 1.26 × 10¹¹ in 2017 to about 5 × 10⁷ in 2023, a factor of about 2,500, and the 2026 claim stays in that range of gate counts while roughly halving the 2017 logical-qubit count (2,330 against under 1,200). The comparison rows also show why elliptic curves are the softer target: the 256-bit curve needs about a quarter (2003) to two-fifths (2017) of the qubits that RSA-3072 does, and in 2017 about 148 times fewer Toffoli gates.",
        "Each figure is a design on paper. None has been compiled to a real device, the physical numbers depend on stated error rates, code-cycle times and connectivity, and the 2026 result asks readers to trust a proof of the circuit’s cost rather than inspect the circuit itself.",
      ],
    },
    {
      heading: "Classical baselines: Pollard rho, the number field sieve and the 795-bit record",
      body: [
        "For elliptic curves, Roetteler and colleagues name parallelised Pollard rho as the best known classical attack, with an expected cost of about √(π/2) · √r group operations from the birthday paradox. For the toy group of order 41 that is about 8 operations, quicker than any quantum circuit; for a 256-bit group order it is about 2^128.3 (both computed here). The quantum circuit costs grow polynomially in the bit length instead, which is the source of the exponential separation on curves, relative to the best known classical attack.",
        "Prime fields have a faster classical attack because their elements are integers that can be factored. Shor’s paper cites Gordon’s number field sieve at exp(O((log p)^(1/3)(log log p)^(2/3))). The largest computation of this kind found for this page is Boudot, Gaudry, Guillevic, Heninger, Thomé and Zimmermann’s 2020 discrete logarithm in a 795-bit prime field, run alongside the factorisation of the 795-bit RSA-240 with the same software and hardware. Their full text scales all timings to one Intel Xeon Gold 6130 core at 2.1 GHz.",
      ],
      table: {
        caption: "Computation cost of the two 795-bit records in core-years on the reference core, as reported by Boudot et al. (2020). Totals are sums of the listed stages, computed here; the authors round them to about 1,000 and 3,200.",
        headers: ["Stage", "RSA-240 factorisation", "795-bit discrete logarithm"],
        rows: [
          ["Polynomial selection", "76", "152"],
          ["Sieving (relation collection)", "794", "2,400"],
          ["Linear algebra", "83", "625"],
          ["Final step", "square roots in hours", "descent in a few thousand core-hours"],
          ["Total of listed stages", "953", "3,177"],
        ],
      },
      after: [
        "The authors conclude that a discrete logarithm is not much harder than a factorisation of the same size; by their totals it took about 3.3 times the core-years. For a quantum attacker the comparison runs the other way round on curves: a 256-bit curve resists classical attack about as well as a 3,072-bit RSA modulus (the pairing Roetteler and colleagues take from NIST’s 2016 guidance), yet needs a much smaller quantum circuit.",
      ],
    },
    {
      heading: "The 2021 ibm_kawasaki experiment and what has not been shown",
      body: [
        "Aono, Liu, Tanaka, Uno, Van Meter, Shinohara and Nojima reported in 2021 the only hardware run of a Shor-type discrete logarithm circuit found for this page. On IBM Quantum’s ibm_kawasaki, the simplest circuit, 7 qubits for a 2-bit instance, succeeded often enough to count as a success; a circuit for a slightly harder 2-bit instance did not, and the authors estimate that the noise level would need to be halved for it. They also used noisy simulations to predict the error rates needed for somewhat larger discrete logarithm and factoring instances.",
      ],
      bullets: [
        "Shown: small compiled circuits with the two-register structure can produce the right answer above chance on current hardware.",
        "Shown on paper: complete fault-tolerant designs for 256-bit curves, with costs falling by more than three orders of magnitude since 2017.",
        "Not shown: any discrete logarithm of cryptographic size, any run on error-corrected logical qubits, or any elliptic-curve instance on hardware among the sources opened here.",
        "Not shown: the 2026 circuits themselves, which their authors withheld and validated by a zero-knowledge proof.",
      ],
    },
    {
      heading: "NIST’s retirement dates and how to read a “broken elliptic curves” headline",
      body: [
        "NIST IR 8547, approved by NIST’s Editorial Review Board on 21 October 2026, lists the discrete logarithm schemes among the quantum-vulnerable algorithms and sets the same schedule as for RSA: deprecated after 2030, disallowed under NIST standards and guidelines after 2035. High-value assets and high-impact systems get earlier deadlines, the end of 2030 for key establishment and the end of 2031 for signatures. The report names ML-KEM as the only approved post-quantum public-key key-establishment scheme, recommends ML-KEM-768 as the default, and lists ML-DSA, SLH-DSA, LMS/HSS and XMSS/XMSS^MT as signature replacements.",
      ],
      table: {
        caption: "Discrete-logarithm schemes in NIST IR 8547 (October 2026). DSA does not appear in the report’s tables.",
        headers: ["Scheme", "Minimum classical strength", "Deprecated", "Disallowed", "Replacement"],
        rows: [
          ["ECDSA", "112 bits", "after 2030", "after 2035", "ML-DSA, SLH-DSA, LMS/HSS, XMSS"],
          ["EdDSA", "128 bits", "after 2030", "after 2035", "ML-DSA, SLH-DSA, LMS/HSS, XMSS"],
          ["Finite-field Diffie–Hellman and MQV", "112 bits", "after 2030", "after 2035", "ML-KEM"],
          ["Elliptic-curve Diffie–Hellman and MQV", "112 bits", "after 2030", "after 2035", "ML-KEM"],
        ],
      },
      bullets: [
        "Check the instance size. A 2-bit or toy-curve demonstration says nothing about 256-bit keys.",
        "Check whether qubits are logical or physical, and whether gates are Toffoli or T gates; mixing them shifts figures by large factors.",
        "Check the assumptions behind any runtime: physical error rate, code-cycle time, reaction time and connectivity.",
        "Check whether the circuit is published, simulated, or only claimed, and whether a cost is per key or amortised over many keys.",
      ],
    },
  ],
  refs: [
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/pdf/quant-ph/9508027", publisher: "P. W. Shor, arXiv:quant-ph/9508027 (preliminary version at FOCS 1994)", note: "Opened 26 December 2026. Read the full text PDF. Checked section 6: the problem statement with 0 ≤ r < p − 1, registers loaded with 0 to p − 2, the function g^a x^(−b) mod p, q a power of 2 with p < q < 2p, the two good-output conditions, the bounds 1/(20q²) per good state and 1/480 per run, recovery by rescaling c to c′ and rounding d/q, the Chinese remainder theorem for non-invertible c′ with brute force for prime powers up to 18, the summary of two modular exponentiations and two Fourier transforms, the extension to any cyclic group with known order, the Boneh–Lipton extension, and the citation of Gordon’s number field sieve. Also checked the note on the FOCS November 1994 preliminary version." },
    { title: "Shor’s discrete logarithm quantum algorithm for elliptic curves", url: "https://arxiv.org/pdf/quant-ph/0301141", publisher: "J. Proos, C. Zalka, arXiv:quant-ph/0301141, Quantum Information and Computation 3(4) (2003)", note: "Opened 26 December 2026. Read the full text PDF. Checked the abstract’s 1,000 qubits for a 160-bit curve key against 2,000 for 1,024-bit RSA, Euclid’s algorithm for modular inversion as the main difficulty, the qubit formulas 7n + 4log₂n + 10 and 5n + 8√n + 4log₂n + 10 (about 6n), the 360n³ time count, and the section 6.3 table row pairing a 256-bit curve (1,500 qubits, 1,800 without sharing, 6.0 × 10⁹) with RSA-3072 (6,144 qubits, 120 × 10⁹)." },
    { title: "Quantum resource estimates for computing elliptic curve discrete logarithms", url: "https://arxiv.org/pdf/1706.06752", publisher: "M. Roetteler, M. Naehrig, K. M. Svore, K. Lauter, arXiv:1706.06752 (2017)", note: "Opened 26 December 2026. Read the abstract and full text PDF. Checked the bounds 9n + 2⌈log₂n⌉ + 10 qubits and 448n³log₂n + 4090n³ Toffoli gates, the NIST curves P-192 to P-521, Table 2’s P-256 row (2,330 qubits, 1.26 × 10¹¹ Toffoli, depth 1.16 × 10¹¹) and RSA-3072 row (6,146 qubits, 1.86 × 10¹³, interpolated), the statement that parallel Pollard rho costs about √(π/2)·√n operations, the P-256 and RSA-3072 pairing taken from NIST’s 2016 guidance, 2n sequential point additions, the semiclassical transform with one extra qubit, and the four inversions per addition as the dominant cost." },
    { title: "Improved quantum circuits for elliptic curve discrete logarithms", url: "https://arxiv.org/pdf/2001.09580", publisher: "T. Häner, S. Jaques, M. Naehrig, M. Roetteler, M. Soeken, arXiv:2001.09580 (2020)", note: "Opened 26 December 2026. Read the full text PDF. Checked Table 1 for P-256: the 2017 design listed as 2,338 qubits and 1.60 × 2³⁹ T gates, and the low-width (2,124 qubits, 1.72 × 2³² T), low-T (2,619 qubits, 1.08 × 2³¹ T) and low-depth (2,871 qubits, 1.34 × 2³² T, T-depth 1.12 × 2²⁴) variants with their window sizes." },
    { title: "How to compute a 256-bit elliptic curve private key with only 50 million Toffoli gates", url: "https://arxiv.org/abs/2306.08585", publisher: "D. Litinski, arXiv:2306.08585 (2023)", note: "Opened 26 December 2026. Read the abstract page. Checked the 50 million Toffoli figure in the title, the architecture of 6,000 modules with 1,152 physical qubits each, one key every 10 minutes with non-local connections against 38 hours for a 2D-local layout, and the 10 µs code cycle. The abstract gives no logical-qubit count, so none is quoted." },
    { title: "Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities: Resource Estimates and Mitigations", url: "https://arxiv.org/abs/2603.28846", publisher: "R. Babbush, A. Zalcman, C. Gidney et al., arXiv:2603.28846 (2026)", note: "Opened 26 December 2026. Read the abstract page, v2. Checked the two configurations for the 256-bit ECDLP (fewer than 1,200 logical qubits and 90 million Toffoli gates, or fewer than 1,450 and 70 million), fewer than half a million physical qubits, runtime of minutes, the 10⁻³ physical error rate and planar connectivity assumptions, and the use of a zero-knowledge proof in place of publishing the circuits." },
    { title: "Quantum algorithms for computing short discrete logarithms and factoring RSA integers", url: "https://arxiv.org/pdf/1702.00249", publisher: "M. Ekerå, J. Håstad, arXiv:1702.00249 (2017)", note: "Opened 26 December 2026. Read the abstract and full text PDF. Checked the short DLP definition 0 < d < 2^m, registers of ℓ + m and ℓ qubits with ℓ close to m/s, the condition r ≥ 2^(ℓ+m) + 2^ℓ·d with r not needed, t = 8s runs, the 2^(−3) lower bound on a good pair, the (s + 1)-dimensional lattice post-processing, the RSA reduction with d = (p + q − 2)/2, and the abstract’s 2n-bit against slightly-more-than-n/2-bit exponent comparison." },
    { title: "The Present and Future of Discrete Logarithm Problems on Noisy Quantum Computers", url: "https://arxiv.org/abs/2111.06102", publisher: "Y. Aono, S. Liu, T. Tanaka, S. Uno, R. Van Meter, N. Shinohara, R. Nojima, arXiv:2111.06102 (2021)", note: "Opened 26 December 2026. Read the abstract page. Checked that a 7-qubit circuit for a 2-bit DLP instance succeeded on ibm_kawasaki, that a slightly harder 2-bit instance failed, the estimate that noise would need to be halved, and the noisy-simulation predictions for small instances." },
    { title: "Comparing the difficulty of factorization and discrete logarithm: a 240-digit experiment", url: "https://arxiv.org/pdf/2006.06197", publisher: "F. Boudot, P. Gaudry, A. Guillevic, N. Heninger, E. Thomé, P. Zimmermann, arXiv:2006.06197 (CRYPTO 2020)", note: "Opened 26 December 2026. Read the full text PDF. Checked the 795-bit prime-field discrete logarithm and RSA-240 records, the reference Intel Xeon Gold 6130 core at 2.1 GHz, the core-year costs per stage (polynomial selection 76 and 152, sieving 794 and 2,400, linear algebra 83 and 625 from Table 1), the headline totals of about 1,000 and 3,200 core-years, and the conclusion that a discrete logarithm is not much harder than a factorisation of the same size." },
    { title: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards", url: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf", publisher: "National Institute of Standards and Technology (October 2026)", note: "Opened 26 December 2026. Read the full PDF. Checked the approval date of 21 October 2026, the signature table (ECDSA at 112 bits and EdDSA at 128 bits deprecated after 2030 and disallowed after 2035), the key-establishment rows for finite-field and elliptic-curve Diffie–Hellman and MQV with the same dates, the earlier deadlines for high-value and high-impact systems, ML-KEM as the only approved post-quantum public-key key-establishment scheme with ML-KEM-768 as default, and the listed signature replacements." },
  ],
};
