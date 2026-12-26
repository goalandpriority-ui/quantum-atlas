import type { Algorithm } from "../algorithmTypes";

export const shorsDiscreteLogarithmAlgorithm: Algorithm = {
  slug: "shors-discrete-logarithm",
  name: "Shor’s Discrete Logarithm Algorithm",
  year: "1994",
  inventor: "Peter W. Shor",
  category: "cryptography",
  speedupType: "exponential",
  difficulty: 4,
  summary:
    "Shor’s discrete logarithm algorithm finds the exponent d in h = g^d inside a cyclic group, such as the nonzero numbers modulo a prime or the points of an elliptic curve, in time polynomial in the key length. It is the quantum attack on Diffie–Hellman, DSA, ECDSA, EdDSA and ECDH, and published estimates put a 256-bit elliptic-curve key below the cost of an RSA key of similar classical strength.",
  problem:
    "Fix a cyclic group G of order r with generator g, and an element h of G. The discrete logarithm problem asks for the integer d with 0 ≤ d < r and g^d = h. In Shor’s paper G is the multiplicative group modulo a prime p, so r = p − 1. The same question in the group of points on an elliptic curve, written additively as Q = dP, is the elliptic-curve discrete logarithm problem (ECDLP). Computing g^d takes at most about 4,000 multiplications by repeated squaring even for a 2,048-bit exponent, but no classical method is known that inverts it in time polynomial in the bit length: for prime fields the best general methods are number field sieve variants, which Shor’s paper cites as running in exp(O((log p)^(1/3) (log log p)^(2/3))), and for well-chosen elliptic curves only Pollard-rho-type searches costing about √r group operations are known.",
  howItWorks:
    "The circuit prepares two exponent registers a and b in uniform superposition, computes g^a · h^(−b) into a third register by reversible modular (or elliptic-curve) arithmetic, and applies a quantum Fourier transform to each exponent register before measuring them. Because h = g^d, the third register holds g^(a − db), so it takes the same value on every pair (a, b) along a line a − db = constant in the grid of exponent pairs. The Fourier transform turns that family of parallel lines into a measured pair (j, k) satisfying k + dj ≡ 0 modulo r, exactly for an ideal transform over the integers modulo r and approximately for the power-of-two transforms that qubits provide. When j is invertible modulo r, one division gives d, and the classical computer confirms it by checking that g^d equals h. Shor’s paper summarises the quantum cost as two modular exponentiations and two quantum Fourier transforms; the exponentiations, long chains of controlled group operations, account for nearly all of it.",
  realWorldImpact:
    "Every public-key scheme whose security rests on discrete logarithms falls to this algorithm on a large enough fault-tolerant quantum computer: finite-field and elliptic-curve Diffie–Hellman, MQV, ECDSA and EdDSA among them. NIST IR 8547, approved in October 2026, plans to deprecate these schemes after 2030 and disallow them after 2035, with ML-KEM replacing them for key establishment and ML-DSA, SLH-DSA and stateful hash-based signatures for signing. Published estimates for a 256-bit curve fell from about 1.26 × 10¹¹ Toffoli gates (Roetteler and colleagues, 2017) to under 90 million (Babbush and colleagues, 2026, a claim whose circuits are not public). No experiment has come close: the hardware runs reported so far solve 2-bit instances.",
  lastUpdated: "December 26, 2026",
  overview: [
    "This is the encyclopedia entry for the discrete logarithm half of Shor’s 1994 work. The factoring half, which looks for the period of one function, has its own page. Here the unknown is an exponent, the group order is usually known in advance, and the circuit needs two exponent registers instead of one.",
    "The page runs a fresh worked example in a prime-order subgroup, the kind of group DSA-style and elliptic-curve schemes use, with power-of-two registers and an exact simulation of every outcome. The deep sections cover what Shor’s section 6 specifies, Ekerå and Håstad’s short-exponent variant, elliptic-curve estimates from 2003 to 2026, the classical records, the one hardware experiment found and the NIST dates. Notation: G has order r, generator g, public element h = g^d and secret d. Shor and the Learning Centre lesson call the secret r instead.",
  ],
  history: [
    "Peter Shor presented polynomial-time quantum algorithms for factoring and discrete logarithms at the IEEE Symposium on Foundations of Computer Science in November 1994; the expanded arXiv version gives the discrete logarithm algorithm in section 6 and notes that it carries over to any cyclic group whose order is known and whose elements can be multiplied and inverted efficiently.",
    "Proos and Zalka (2003) gave the first detailed elliptic-curve circuits; their abstract puts a 160-bit curve key at around 1,000 qubits against around 2,000 for the security-equivalent 1,024-bit RSA modulus. Ekerå and Håstad (2017) introduced a short-exponent variant and recast RSA factoring as a short discrete logarithm. Roetteler, Naehrig, Svore and Lauter (2017) built and simulated full point-addition circuits for the NIST curves, Häner and colleagues (2020) improved them, Litinski (2023) reached about 50 million Toffoli gates for a 256-bit key, and Babbush and colleagues (2026) reported under 90 million Toffoli gates with fewer than 1,200 logical qubits, validated by a zero-knowledge proof rather than published circuits.",
  ],
  intuition: [
    "Picture every pair of exponents (a, b) as a point in an r × r grid. The value g^a · h^(−b) depends only on a − db, so the grid splits into r parallel lines, each carrying one group element. Knowing which line you are on is useless, because the offset is random; what the circuit can learn is the direction the lines share, and that direction encodes d.",
    "A function constant along parallel lines has a Fourier transform concentrated on the perpendicular family, and modulo r perpendicular means k + dj ≡ 0. Each run returns one random point on that perpendicular line, and one point with j ≠ 0 fixes the direction when r is prime. Registers of 2^ℓ states make the grid wrap unevenly, so the points scatter a little; rounding and a check pull them back, and the worked example measures what that costs.",
  ],
  steps: [
    "Obtain the group order r (known for standard groups, otherwise found first with Shor’s order-finding algorithm) and choose ℓ qubits per exponent register with 2^ℓ ≥ r.",
    "Prepare a and b in uniform superposition over 0 to 2^ℓ − 1 (Shor’s original loads only 0 to p − 2) and a work register in the identity element.",
    "Compute g^a · h^(−b) into the work register by controlled multiplications (or point additions) by precomputed g^(2^i) and h^(−2^i), one per exponent qubit. This dominates the cost.",
    "Apply a quantum Fourier transform to each exponent register and measure them, obtaining j and k. The work register need not be read.",
    "Classically set z = round(j·r/2^ℓ) and w = round(k·r/2^ℓ) modulo r; if z is invertible, the candidate is d = −w · z^(−1) mod r.",
    "Accept d if g^d = h; otherwise try neighbouring z and w or run again. For composite r, combine runs with the Chinese remainder theorem as Shor does.",
  ],
  workedExample: [
    "Group and secret (chosen for this page): p = 83, where g = 3 has order 41, so it generates a subgroup of prime order r = 41. The secret is d = 29, giving h = 3²⁹ mod 83 = 31. A prime-order subgroup mirrors DSA-style groups and standard curves, and differs from the full groups used in the Learning Centre lessons.",
    "Registers: ℓ = 6 qubits each, so a and b run over 0 to 63, 12 exponent qubits in all. The 4,096 pairs fall on 41 lines a − 29b ≡ e (mod 41) holding 99, 100 or 101 pairs each, which is why the output is not perfectly sharp.",
    "Distribution: an exact NumPy simulation over all 41 work-register values gives (0, 0) probability 0.02439, almost exactly 1/41 and useless, and the most probable informative pairs (11, 3) and (53, 61) probability 0.02282 each.",
    "One recovery traced: from (j, k) = (11, 3), j·41/64 = 7.046875 rounds to z = 7 and k·41/64 = 1.921875 rounds to w = 2. The inverse of 7 modulo 41 is 6 (42 = 41 + 1), so d ≡ −2 · 6 = −12 ≡ 29 (mod 41), and 3²⁹ mod 83 = 31 = h.",
    "Success rate: the rounding rule returns the right d in 77.4% of runs, a wrong candidate (caught by the check) in 19.9% and nothing in 2.7%. Trying the nine neighbouring (z, w) pairs lifts one run to 89.0%. With 7, 8 and 9 qubits per register the plain rule reaches 85.2%, 91.0% and 94.3%; an ideal transform modulo 41 would give 40/41 ≈ 97.6%.",
  ],
  complexity: [
    { label: "Quantum cost (Shor 1994)", value: "Two modular exponentiations and two quantum Fourier transforms per run, polynomial in log p; at least a 1/480 chance per run of a usable output, as proved for Shor’s register choice" },
    { label: "Runs (prime-order group, simulated here)", value: "One run succeeds 77% to 94% of the time for 6 to 9 qubits per register when r = 41; 4 runs give 99% confidence at 6 qubits" },
    { label: "Best classical, prime fields", value: "Number field sieve, exp(O((log p)^(1/3)(log log p)^(2/3))) as cited by Shor; the 795-bit record took about 3,200 core-years (Boudot et al. 2020)" },
    { label: "Best classical, elliptic curves", value: "Parallel Pollard rho, about √(π/2) · √r group operations as stated by Roetteler et al. 2017, about 2^128.3 for a 256-bit order (computed here)" },
    { label: "256-bit curve, logical qubits", value: "2,330 (Roetteler et al. 2017); 2,124 in the lowest-width variant of Häner et al. 2020; under 1,200 claimed by Babbush et al. 2026" },
    { label: "256-bit curve, Toffoli gates", value: "1.26 × 10¹¹ (2017); about 5 × 10⁷ (Litinski 2023); under 7 × 10⁷ to 9 × 10⁷ (Babbush et al. 2026 claim, circuits unpublished)" },
  ],
  hardwareNeeds: [
    "Every estimate counts error-corrected logical qubits. Babbush and colleagues (2026) translate theirs into fewer than half a million physical superconducting qubits at a 10⁻³ physical error rate with planar connectivity, running in minutes. Litinski (2023) describes 6,000 modules of 1,152 physical qubits (about 6.9 million, by multiplication) yielding one key every 10 minutes with non-local connections, or every 38 hours with 2D-local wiring.",
    "The group arithmetic is the bulk of the work: Roetteler and colleagues report four modular inversions per controlled point addition, 2n additions in sequence, and a semiclassical Fourier transform needing one extra control qubit. The only hardware run found for this page is Aono and colleagues’ 2021 experiment on IBM’s ibm_kawasaki, where a 7-qubit circuit for a 2-bit instance succeeded and a slightly harder 2-bit instance did not.",
  ],
  applications: [
    "Recovering secret exponents in finite-field and elliptic-curve Diffie–Hellman and MQV, and from them the shared keys.",
    "Recovering ECDSA and EdDSA private keys from public keys; Babbush et al. (2026) analyse this for cryptocurrencies, and the Learning Centre lesson on Bitcoin covers exposed coins.",
    "Factoring RSA moduli through Ekerå and Håstad’s reduction to a short discrete logarithm, and order finding when an approximation of the order is known.",
  ],
  limitations: [
    "It needs a large fault-tolerant machine: around a thousand logical qubits and tens of millions of Toffoli gates for a 256-bit curve in the smallest published estimates, far beyond any reported device.",
    "It does not touch symmetric ciphers, hash functions or the lattice- and hash-based schemes NIST standardised as replacements.",
    "The smallest estimates are the hardest to audit: Babbush and colleagues did not publish their circuits, and every estimate rests on assumed error rates, cycle times and connectivity.",
    "Power-of-two registers lower the per-run success below the ideal, and composite group orders need several runs; the worked example puts numbers on this.",
  ],
  misconceptions: [
    "“Shor’s algorithm only factors, so elliptic curves are safe.” The 1994 paper solves discrete logarithms too, and in every estimate on this page elliptic-curve keys need fewer qubits than RSA keys of similar classical strength.",
    "“Longer curve keys protect against quantum attack.” By the Roetteler et al. Toffoli bound, going from a 256-bit to a 512-bit field multiplies the gate count by about 8.5 (computed here), not exponentially.",
    "“The Fourier transform is the expensive part.” The group exponentiation dominates; the transform can be done with one control qubit and measurements.",
    "“A few-qubit demonstration shows it works at scale.” The 2021 hardware run solved a 2-bit instance; it tests the circuit idea only.",
  ],
  howItCompares: [
    "Against Shor’s factoring algorithm: both evaluate a group exponentiation in superposition, but factoring seeks an unknown period in one register, while this version knows the group order and reads a hidden direction from two. Roetteler and colleagues’ table needs about 2.6 times fewer logical qubits and 148 times fewer Toffoli gates for P-256 than for RSA-3072 (ratios computed here).",
    "Against classical algorithms: in prime fields the number field sieve is subexponential, so the advantage is superpolynomial; on standard curves Pollard rho needs about √r operations, so the gap is exponential in the key length. Both compare with the best known classical methods, not proven lower bounds.",
    "Against Grover’s search: a quadratic speed-up still leaves about 2^128 steps for a 256-bit secret, which is why Grover matters mainly for symmetric keys.",
  ],
  whyItMatters: [
    "Discrete logarithm schemes carry much of today’s key exchange and many signatures, and elliptic curves are the cheapest public-key target in the published estimates, which is why NIST puts ECDH, ECDSA and EdDSA on the same 2030–2035 timeline as RSA. Traffic recorded now can be decrypted later, so migration starts long before any such machine exists.",
    "The problem is also a benchmark: the 2017 to 2026 estimates for one fixed target, a 256-bit curve, fell by more than three orders of magnitude in Toffoli count, mostly through better arithmetic circuits.",
  ],
  faq: [
    { q: "Is Shor’s discrete logarithm algorithm different from Shor’s factoring algorithm?", a: "Yes. Both are in the same paper and share the Fourier transform and modular exponentiation, but the discrete logarithm version (section 6) uses two exponent registers, computes g^a · h^(−b), and reads d from the relation between the two measured values rather than from a period." },
    { q: "Can Shor’s algorithm break elliptic-curve cryptography?", a: "In principle, yes: the method works in the group of curve points with point addition as the operation. Estimates for a 256-bit curve range from 2,330 logical qubits and 1.26 × 10¹¹ Toffoli gates (2017) to under 1,200 qubits and under 90 million Toffoli gates (a 2026 claim). No existing quantum computer can run these circuits." },
    { q: "How many qubits are needed to break a 256-bit elliptic-curve key?", a: "Published logical counts include about 1,500 (Proos and Zalka 2003, with register sharing), 2,330 (Roetteler et al. 2017), 2,124 to 2,871 by variant (Häner et al. 2020) and under 1,200 or 1,450 (Babbush et al. 2026). Babbush and colleagues give fewer than half a million physical qubits at a 10⁻³ error rate." },
    { q: "Why are elliptic curves an easier quantum target than RSA?", a: "Curve keys are much shorter for the same classical security, because classical attacks on good curves are only square-root fast while factoring has a subexponential attack. Quantum cost tracks key length, so Roetteler and colleagues estimate 2,330 logical qubits for P-256 against 6,146 for RSA-3072." },
    { q: "Has Shor’s discrete logarithm algorithm been run on a real quantum computer?", a: "Only on toy instances. Aono and colleagues reported in 2021 that a 7-qubit circuit for a 2-bit instance succeeded on IBM’s ibm_kawasaki while a slightly harder 2-bit instance failed, and estimated the noise would need to be halved." },
    { q: "When must quantum-vulnerable discrete logarithm schemes be retired?", a: "NIST IR 8547 (October 2026) deprecates ECDSA, EdDSA, ECDH and finite-field Diffie–Hellman after 2030 and disallows them after 2035 under NIST standards, with earlier dates (end of 2030 for key establishment, end of 2031 for signatures) for high-value and high-impact systems." },
  ],
  related: ["shors-algorithm", "quantum-phase-estimation", "quantum-fourier-transform", "hidden-subgroup-problem", "regev-factoring"],
  relatedLearnSlug: "discrete-logarithms-on-a-quantum-computer",
  lessonLinks: [
    { slug: "discrete-logarithms-on-a-quantum-computer", title: "Discrete Logarithms on a Quantum Computer" },
    { slug: "will-quantum-computers-break-bitcoin", title: "Will Quantum Computers Break Bitcoin? Mining, Signatures, Exposed Coins and the Proposed Fixes" },
    { slug: "post-quantum-cryptography-nist-standards", title: "Post-Quantum Cryptography: What Shor Breaks, What Survives, and the NIST Standards (ML-KEM, ML-DSA, SLH-DSA)" },
    { slug: "hidden-subgroup-problem", title: "The Hidden Subgroup Problem" },
    { slug: "fault-tolerant-resource-estimate-worked", title: "A Fault-Tolerant Resource Estimate, Worked" },
  ],
  termLinks: [
    { slug: "discrete-logarithm-problem", title: "Discrete Logarithm Problem" },
    { slug: "elliptic-curve-cryptography", title: "Elliptic-Curve Cryptography (ECC)" },
    { slug: "diffie-hellman", title: "Diffie–Hellman Key Exchange" },
    { slug: "cryptographically-relevant-quantum-computer", title: "Cryptographically Relevant Quantum Computer (CRQC)" },
    { slug: "logical-qubit", title: "Logical Qubit" },
  ],
};
