import type { DictionaryTerm } from "../dictionary";

// Size arithmetic recomputed on 8 Dec 2026. Standard sizes from FIPS 203/204 and RFC 7748/8032, opened 12 Dec 2026.
export const postQuantumCryptography: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Classical algorithms built to survive quantum attacks",
      p: [
        "Post-quantum cryptography (PQC) is ordinary, classical cryptography, run on ordinary computers and networks, whose security rests on mathematical problems that no known quantum algorithm solves efficiently. It is the main planned response to Shor's algorithm, which would break RSA, Diffie–Hellman and elliptic-curve cryptography on a large enough error-corrected quantum computer. Unlike quantum key distribution, PQC needs no special hardware: it is a software and protocol upgrade, though a large one.",
        "Symmetric cryptography is affected much less. Grover's algorithm gives at most a quadratic speedup for key search, and in practice much less once error-correction overhead is counted, so AES-256 and SHA-384 or larger are generally regarded as adequate.",
      ],
    },
    {
      h: "The standards",
      p: [
        "NIST ran a public competition from 2016. On 13 August 2024 it published its first three final standards: FIPS 203 (ML-KEM, based on CRYSTALS-Kyber) for key establishment, FIPS 204 (ML-DSA, based on CRYSTALS-Dilithium) for signatures, and FIPS 205 (SLH-DSA, based on SPHINCS+), a hash-based signature built on different assumptions as a backup. In March 2025 NIST selected HQC, a scheme built on error-correcting codes, as a backup to ML-KEM, with a final standard expected in 2027, and said a draft FIPS 206 built on Falcon would follow shortly. The 2024 dates come from NIST's August 2024 announcement and the 2025 news from its March 2025 release.",
      ],
    },
    {
      h: "Main families",
      table: {
        head: ["Family", "Hard problem", "Examples", "Notes"],
        rows: [
          ["Lattice-based", "Learning with errors over module lattices", "ML-KEM, ML-DSA, Falcon", "Fast; keys and signatures of about 1–5 KB"],
          ["Hash-based", "Security of a hash function", "SLH-DSA, XMSS, LMS", "Conservative assumptions; large or slow signatures"],
          ["Code-based", "Decoding random linear codes", "Classic McEliece, HQC", "Long history; McEliece public keys are very large"],
          ["Multivariate", "Solving multivariate quadratic equations", "UOV variants", "Rainbow was broken in 2022"],
          ["Isogeny-based", "Maps between elliptic curves", "SQIsign", "SIKE was broken classically in 2022"],
        ],
        caption: "The two 2022 breaks were classical attacks, a reminder that new assumptions need years of scrutiny.",
      },
    },
    {
      h: "Sizes, and why migration is hard",
      p: [
        "PQC keys, ciphertexts and signatures are much larger than their elliptic-curve counterparts. Protocols with tight size limits (TLS handshakes, certificate chains, IoT radios, smart cards, DNSSEC) have to be re-engineered. Many deployments start with hybrid key exchange, combining a classical and a post-quantum scheme so the connection is secure if either holds. Finding every place cryptography is used (the cryptographic inventory), updating libraries and hardware, and coordinating with partners can take years, which is why governments set migration deadlines well ahead of any expected quantum computer.",
      ],
      table: {
        head: ["Scheme", "Public key (bytes)", "Ciphertext or signature (bytes)"],
        rows: [
          ["X25519 (classical key exchange)", "32", "32"],
          ["ML-KEM-768", "1,184", "1,088"],
          ["Ed25519 (classical signature)", "32", "64"],
          ["ML-DSA-65", "1,952", "3,309"],
        ],
        caption: "Sizes from FIPS 203 (Table 3), FIPS 204 (Table 2), RFC 7748 and RFC 8032; the same values are used in the site's PQC size calculator.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Handshake bytes for key exchange",
      setup: "Compare the key-exchange data sent in one TLS handshake for X25519, ML-KEM-768, and the hybrid of both.",
      steps: [
        "X25519: 32 + 32 = 64 bytes",
        "ML-KEM-768: 1,184 (public key) + 1,088 (ciphertext) = 2,272 bytes",
        "Hybrid: 2,272 + 64 = 2,336 bytes",
      ],
      result: "About 36 times more data, which is small for web traffic but can push handshakes past packet-size limits.",
    },
    {
      title: "A certificate chain with post-quantum signatures",
      setup: "A chain of three certificates, each carrying one public key and one signature. Compare Ed25519 with ML-DSA-65.",
      steps: [
        "Ed25519: 3 × (32 + 64) = 288 bytes",
        "ML-DSA-65: 3 × (1,952 + 3,309) = 15,783 bytes",
      ],
      result: "Signatures are the harder part of the migration. Work on smaller signature schemes and certificate compression continues for this reason.",
    },
    {
      title: "Grover against AES",
      setup: "Grover search needs about 2^(k/2) iterations to find a k-bit key.",
      steps: [
        "AES-128: about 2⁶⁴ sequential iterations",
        "AES-256: about 2¹²⁸",
      ],
      result: "Each iteration is a long error-corrected circuit and Grover parallelises poorly, so AES-256 is considered safe; AES-128 is generally considered acceptable too but with a smaller margin.",
    },
  ],
  practice: [
    { q: "Does PQC need a quantum computer to run?", a: "No. It is classical cryptography run on ordinary hardware." },
    { q: "Which FIPS standard covers ML-KEM?", a: "FIPS 203." },
    { q: "What is a hybrid key exchange?", a: "Combining a classical and a post-quantum scheme so the result is secure if either is unbroken." },
    { q: "Why include a hash-based signature standard as well?", a: "It relies on different, very conservative assumptions, as a backup if lattice schemes are weakened." },
    { q: "Name a PQC candidate that was broken by a classical attack.", a: "SIKE (isogeny-based) or Rainbow (multivariate), both in 2022." },
  ],
  tryIt: [
    { label: "Post-Quantum Crypto Lab", href: "/post-quantum-crypto-lab" },
    { label: "PQC size and bandwidth calculator", href: "/calculators/pqc-size-bandwidth-calculator" },
    { label: "Migration Timeline Lab", href: "/migration-timeline-lab" },
    { label: "Symmetric key quantum security calculator", href: "/calculators/symmetric-key-quantum-security-calculator" },
    { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
  ],
  sources: [
    { label: "NIST, FIPS 203, “Module-Lattice-Based Key-Encapsulation Mechanism Standard” (13 August 2024)", note: "Opened 12 Dec 2026. Table 3: ML-KEM-768 encapsulation key 1,184 bytes and ciphertext 1,088 bytes.", href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf" },
    { label: "NIST, FIPS 204, “Module-Lattice-Based Digital Signature Standard” (13 August 2024)", note: "Opened 12 Dec 2026. Table 2: ML-DSA-65 public key 1,952 bytes and signature 3,309 bytes; derived from CRYSTALS-DILITHIUM.", href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf" },
    { label: "A. Langley, M. Hamburg and S. Turner, RFC 7748, “Elliptic Curves for Security” (2016)", note: "Opened 12 Dec 2026. X25519 takes and produces 32-byte values.", href: "https://www.rfc-editor.org/rfc/rfc7748" },
    { label: "S. Josefsson and I. Liusvaara, RFC 8032, “Edwards-Curve Digital Signature Algorithm (EdDSA)” (2017)", note: "Opened 12 Dec 2026. Ed25519 public keys are 32 octets and signatures 64 octets.", href: "https://www.rfc-editor.org/rfc/rfc8032" },
    { label: "NIST, “NIST selects HQC as fifth algorithm for post-quantum encryption” (11 March 2025)", note: "Opened 12 Dec 2026. HQC, built on error-correcting codes, is a backup for ML-KEM; a draft standard was planned in about a year and the final in 2027. The same release says a draft FIPS 206 built on FALCON would be released shortly.", href: "https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption" },
    { label: "W. Castryck and T. Decru, “An efficient key recovery attack on SIDH”, IACR ePrint 2022/975 (EUROCRYPT 2023)", note: "Opened 12 Dec 2026. Recovers the secret key of SIKEp434 in about ten minutes on a single core.", href: "https://eprint.iacr.org/2022/975" },
    { label: "W. Beullens, “Breaking Rainbow takes a weekend on a laptop”, IACR ePrint 2022/214", note: "Opened 12 Dec 2026. Recovers a Rainbow secret key for the round-three level-I parameters in about 53 hours on average on a laptop.", href: "https://eprint.iacr.org/2022/214" },
    { label: "NIST, “NIST releases first 3 finalized post-quantum encryption standards” (13 August 2024)", note: "Opened for the QuantumAtlas cryptography lesson; not reopened for this page.", href: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards" },
    { label: "QuantumAtlas worked-example check", note: "Byte arithmetic recomputed on 8 December 2026." },
  ],
};
