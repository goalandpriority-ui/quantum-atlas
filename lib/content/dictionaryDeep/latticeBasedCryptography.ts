import type { DictionaryTerm } from "../dictionary";

// Toy LWE example computed with NumPy on 8 Dec 2026. Real parameter values are from FIPS 203, opened 12 Dec 2026.
export const latticeBasedCryptography: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Hiding a secret with small errors",
      p: [
        "Lattice-based cryptography builds encryption and signatures on problems about high-dimensional lattices: regular grids of points. The workhorse is learning with errors (LWE), introduced by Oded Regev in 2005. Take a secret vector s. Publish many random vectors aᵢ together with bᵢ = aᵢ·s + eᵢ (mod q), where each eᵢ is a small random error. Without the errors, s could be found with ordinary linear algebra. With them, recovering s is believed to be hard for both classical and quantum computers when the dimension is large.",
        "Regev also showed that solving LWE on average is at least as hard as solving certain lattice problems in the worst case, using a quantum reduction. That worst-case connection is unusual in cryptography and part of why lattices are trusted.",
      ],
      formula: [
        "bᵢ = ⟨aᵢ, s⟩ + eᵢ  (mod q)",
        "matrix form:  b = A s + e  (mod q)",
        "encrypt bit m:  u = rᵀA,  v = rᵀb + m·⌊q/2⌋",
        "decrypt:  v − ⟨u, s⟩ ≈ m·⌊q/2⌋ + small noise",
      ],
    },
    {
      h: "From LWE to ML-KEM",
      p: [
        "Plain LWE needs large matrices. Ring-LWE and module-LWE add algebraic structure (polynomials modulo xⁿ + 1) so that a whole matrix is described by a few polynomials, shrinking keys and speeding up arithmetic with the number-theoretic transform. ML-KEM (FIPS 203) uses module-LWE with polynomials of degree 256 and modulus q = 3329; its three parameter sets differ in the module rank, which sets the security level. ML-DSA (FIPS 204) and Falcon use related lattice problems for signatures.",
      ],
    },
    {
      h: "Why quantum computers are not expected to break it",
      p: [
        "Shor's algorithm exploits periodic structure in factoring and discrete logarithms. Lattice problems do not have that structure in any known useful way. The best known attacks, classical or quantum, use lattice reduction (such as the BKZ algorithm) and sieving, and quantum versions give only modest improvements in the exponent. Parameters are chosen so that even these improved attacks remain far out of reach. That is a belief based on decades of study, not a proof; a 2024 preprint claiming a quantum algorithm for LWE was found within about a week to contain a bug that its author could not fix, which shows both the scrutiny and the uncertainty.",
      ],
    },
    {
      h: "Practical issues",
      list: [
        "Decryption failures: with very small probability the accumulated noise is too large and decryption fails; parameters keep this far below 2⁻¹⁰⁰.",
        "Side channels: implementations must run in constant time and avoid leaking information through timing or power use.",
        "Sizes: keys and ciphertexts of around one kilobyte, larger than elliptic-curve keys but small enough for most protocols.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A toy LWE encryption",
      setup: "q = 97, secret s = (5, 13). Public rows A = (11, 40), (71, 8), (23, 55), (60, 3) with errors e = (1, −1, 0, 2). Encrypt the bit m = 1 using rows 1, 3 and 4.",
      steps: [
        "b = A s + e mod 97 = (91, 70, 54, 50)",
        "u = row1 + row3 + row4 = (94, 98) mod 97 = (94, 1)",
        "v = 91 + 54 + 50 + 48 = 243 mod 97 = 49",
        "Decrypt: v − u·s = 49 − (94×5 + 1×13) = 49 − 483 ≡ 51 (mod 97)",
        "51 is close to 48 (= ⌊97/2⌋), so m = 1. The leftover 3 is the summed noise e₁ + e₃ + e₄",
      ],
      result: "Encrypting m = 0 instead gives 3, close to 0. The receiver tells 0 from 1 by which of 0 or q/2 is nearer, which works as long as the noise stays below about q/4.",
    },
    {
      title: "Why the errors matter",
      setup: "In the toy example, suppose e = 0.",
      steps: [
        "Then b = A s exactly",
        "Two rows give two linear equations in the two unknowns of s",
        "Gaussian elimination mod 97 recovers s at once",
      ],
      result: "The small errors are what turn easy linear algebra into a hard problem.",
    },
    {
      title: "Noise budget",
      setup: "Each error is between −2 and 2, and encryption adds up to k rows. Decryption works if the total noise stays below q/4.",
      steps: [
        "Worst case noise: 2k",
        "q = 97: q/4 ≈ 24, so k up to 12 is always safe",
      ],
      result: "Real schemes reason about the noise statistically rather than in the worst case, which lets them use smaller q for the same safety.",
    },
  ],
  practice: [
    { q: "What does LWE stand for?", a: "Learning with errors." },
    { q: "Why add errors to the linear equations?", a: "Without them, s could be recovered by Gaussian elimination." },
    { q: "Why do ML-KEM and similar schemes use polynomials?", a: "Structured (ring or module) lattices shrink keys and speed up computation." },
    { q: "Is lattice cryptography proven secure against quantum computers?", a: "No. No efficient quantum attack is known, and the problems have been studied extensively, but it is not proven." },
    { q: "What is a decryption failure?", a: "A rare case where accumulated noise is too large to decode the message correctly." },
  ],
  tryIt: [
    { label: "Post-Quantum Crypto Lab", href: "/post-quantum-crypto-lab" },
    { label: "PQC size and bandwidth calculator", href: "/calculators/pqc-size-bandwidth-calculator" },
    { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    { label: "Dictionary: harvest now, decrypt later", href: "/dictionary/harvest-now-decrypt-later" },
  ],
  sources: [
    { label: "O. Regev, “On lattices, learning with errors, random linear codes, and cryptography”, arXiv:2401.03703", note: "Opened 12 Dec 2026. Quantum reduction from worst-case lattice problems (GapSVP, SIVP) to the learning with errors problem, and a public-key cryptosystem based on it.", href: "https://arxiv.org/abs/2401.03703" },
    { label: "V. Lyubashevsky, C. Peikert and O. Regev, “On ideal lattices and learning with errors over rings”, IACR ePrint 2012/230 (full version of the EUROCRYPT 2010 paper)", note: "Opened 12 Dec 2026. Introduces ring-LWE and shows it is pseudorandom if worst-case ideal-lattice problems are hard for quantum algorithms.", href: "https://eprint.iacr.org/2012/230" },
    { label: "NIST, FIPS 203, “Module-Lattice-Based Key-Encapsulation Mechanism Standard” (13 August 2024)", note: "Opened 12 Dec 2026. n = 256 and q = 3329 throughout; parameter sets ML-KEM-512, -768 and -1024 with module rank k ∈ {2, 3, 4}; derived from round-three CRYSTALS-KYBER.", href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf" },
    { label: "Y. Chen, “Quantum algorithms for lattice problems”, IACR ePrint 2024/555", note: "Opened 12 Dec 2026. Posted 10 April 2024; the author's note of 18 April says Step 9 contains a bug he does not know how to fix, so the claimed polynomial-time quantum algorithm for LWE no longer holds.", href: "https://eprint.iacr.org/2024/555" },
    { label: "QuantumAtlas worked-example check", note: "The toy encryption was computed in NumPy on 8 December 2026." },
  ],
};
