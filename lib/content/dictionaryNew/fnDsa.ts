import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python on 10 Dec 2026.
export const fnDsa: DictionaryTerm = {
  slug: "fn-dsa",
  term: "FN-DSA (Falcon)",
  shortDefinition: "The name NIST uses for its planned signature standard based on Falcon, a lattice signature scheme over NTRU lattices. Falcon's selling point is compactness: in its round-3 specification, Falcon-512 has 897-byte public keys and 666-byte signatures, against 1,312 and 2,420 bytes for ML-DSA-44. NIST's October 2026 transition report says the FIPS for it is still being developed, so this entry describes the Falcon specification NIST published with the competition.",
  category: "Cryptography & Communication",
  definition: "Falcon stands for 'Fast-Fourier Lattice-based Compact Signatures over NTRU'. Its designers summarise it as the GPV framework plus NTRU lattices plus fast Fourier sampling. The GPV framework, from Gentry, Peikert and Vaikuntanathan, builds hash-and-sign signatures from a lattice with a secret 'trapdoor' basis: the message is hashed to a target point, and the signer uses the trapdoor to find a lattice point close to it, sampling from a carefully shaped Gaussian distribution so that signatures reveal nothing about the trapdoor. Earlier lattice schemes such as GGH and NTRUSign used deterministic rounding and were broken because their signatures leaked the secret basis; Falcon's specification notes that the randomised GPV approach is proven secure in the (quantum) random oracle model under a lattice assumption. Falcon uses NTRU lattices: secret short polynomials f, g, F, G with fG − gF = q modulo xⁿ + 1, and public key h = g·f⁻¹ mod q, with q = 12289. A fast Fourier sampler makes Gaussian sampling over these structured lattices efficient. The result is very compact, but signing needs floating-point arithmetic with 53 bits of precision, and the specification stresses that constant-time ('isochronous') execution is an important requirement for embedded security. NIST selected Falcon for standardisation alongside ML-DSA and SLH-DSA and refers to it as FN-DSA; NIST IR 8547 (October 2026) states that a FIPS specifying a signature algorithm derived from Falcon is being developed as an additional alternative. Final parameters and encodings in that FIPS may differ from the round-3 specification.",
  technicalDefinition: "Parameters (round-3 specification): ϕ = xⁿ + 1, n = 512 (Falcon-512, NIST level I) or 1024 (Falcon-1024, level V), q = 12289 = 12·1024 + 1. Secret key: f, g, F, G ∈ ℤ[x]/(ϕ) with fG − gF = q mod ϕ; public key h = g·f⁻¹ mod q. Signing: r random salt; c = HashToPoint(r ‖ m); find short (s₁, s₂) with s₁ + s₂h = c mod q using fast Fourier sampling with the trapdoor basis [[g, −f], [G, −F]]; output (r, Compress(s₂)). Verification: s₁ = c − s₂h mod q and check ‖(s₁, s₂)‖² ≤ ⌊β²⌋ (34,034,726 for n = 512; 70,265,242 for n = 1024). Sizes: public key 897 / 1,793 bytes; signature 666 / 1,280 bytes.",
  analogy: "A secret map of a city laid out on a strange, skewed grid. Anyone can see the grid exists, but only you have a map with short, straight streets. Given any address (the hashed message), you can quickly walk to a nearby grid corner using your map, and to avoid giving away your map's shape you choose among nearby corners at random in a precise way. Others can check that the corner is on the grid and close to the address, but cannot easily find short streets themselves.",
  useCases: [
    "Signatures where size matters: certificates, constrained networks, blockchains",
    "Firmware updates on bandwidth-limited devices",
    "An alternative to ML-DSA when public key plus signature size dominates",
    "Research on safe floating-point and constant-time lattice implementations",
  ],
  relatedTerms: [
    { slug: "ml-dsa", term: "ML-DSA" },
    { slug: "slh-dsa", term: "SLH-DSA" },
    { slug: "lattice-based-cryptography", term: "Lattice-Based Cryptography" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "ml-kem", term: "ML-KEM" },
    { slug: "crypto-agility", term: "Crypto Agility" },
    { slug: "rsa", term: "RSA" },
  ],
  misconceptions: [
    "FN-DSA is not yet a final FIPS as of NIST IR 8547 (October 2026); NIST says it is being developed.",
    "Falcon is not just NTRUSign renamed. NTRUSign's deterministic signing leaked the key; Falcon samples signatures from a Gaussian distribution under the GPV framework.",
    "Small signatures do not mean weaker security. Falcon-512 targets NIST level I and Falcon-1024 level V.",
    "Falcon's floating-point use is not a detail. Signing depends on 53-bit floating-point arithmetic, which implementers must handle with care for constant-time behaviour.",
  ],
  comparison: [
    "Falcon-512 vs ML-DSA-44: 897 + 666 = 1,563 bytes for key plus signature, against 3,732 bytes.",
    "Falcon vs SLH-DSA: at matching levels Falcon signatures are about 12 to 39 times smaller (666 vs 7,856 bytes up to 1,280 vs 49,856); SLH-DSA relies only on hash functions.",
    "Falcon vs ML-DSA in implementation: ML-DSA uses only integer arithmetic; Falcon signing needs floating-point Gaussian sampling.",
    "Falcon vs RSA-3072: Falcon-512's 666-byte signature is less than twice RSA-3072's 384 bytes, and it resists Shor's algorithm.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Name", value: "Falcon: Fast-Fourier Lattice-based Compact Signatures over NTRU; NIST label FN-DSA" },
    { label: "Design", value: "GPV hash-and-sign + NTRU lattices + fast Fourier sampling" },
    { label: "Falcon-512 sizes", value: "Public key 897 B, signature 666 B (level I)" },
    { label: "Falcon-1024 sizes", value: "Public key 1,793 B, signature 1,280 B (level V)" },
    { label: "Status", value: "FIPS derived from Falcon under development (NIST IR 8547, October 2026)" },
  ],
  article: [
    {
      h: "Hash-and-sign on a lattice",
      p: [
        "In a hash-and-sign scheme, the message is hashed to a target and the signature is a short vector that 'hits' that target under a public map. For Falcon the map is s₁ + s₂h mod q: the verifier computes s₁ from c and s₂, then checks that (s₁, s₂) is short. Anyone can find some solution; only a holder of a short basis for the NTRU lattice can find a short one.",
        "How the short solution is found matters. GGH and NTRUSign rounded the target to the nearest lattice point with Babai's method, and Falcon's specification records that both suffered total breaks because each signature leaked information about the secret basis. The GPV framework instead samples the lattice point from a discrete Gaussian centred on the target, so signatures follow a distribution that does not depend on which short basis was used. This is what lets the scheme be proven secure in the (quantum) random oracle model, adapted in Falcon to an 'NTRU-SIS' assumption.",
        "Falcon's fast Fourier sampler does this efficiently by working in the Fourier domain and splitting the problem recursively into halves, the same idea that makes FFTs fast.",
      ],
      formula: ["fG − gF = q  (mod xⁿ + 1)", "h = g · f⁻¹ mod q", "verify: s₁ = c − s₂h mod q,  ‖(s₁, s₂)‖² ≤ ⌊β²⌋"],
    },
    {
      h: "Sizes and speed in the round-3 specification",
      p: [
        "The specification gives two parameter sets. Falcon-512 targets NIST level I with n = 512; Falcon-1024 targets level V with n = 1024. Both use q = 12289. Signatures are compressed and padded to a fixed length.",
        "Its reference implementation was benchmarked on an Intel Core i5-8259U at 2.3 GHz with frequency scaling disabled: key generation took 8.64 ms (n = 512) and 27.45 ms (n = 1024); the code signed 5,948.1 and 2,913.0 times per second and verified 27,933.0 and 13,650.0 times per second. Key generation is the slow step because it must solve the NTRU equation for F and G.",
        "The authors estimated the best attack on Falcon-512 as equivalent to BKZ with block size 411 and judged a cost of at least 2¹⁴³ gates conservative. These are the designers' estimates from the specification, not NIST's final assessment.",
      ],
      table: {
        head: ["Quantity", "Falcon-512", "Falcon-1024"],
        rows: [
          ["NIST security level", "I", "V"],
          ["Public key (bytes)", "897", "1,793"],
          ["Signature (bytes)", "666", "1,280"],
          ["Key generation (ms)", "8.64", "27.45"],
          ["Signatures per second", "5,948.1", "2,913.0"],
          ["Verifications per second", "27,933.0", "13,650.0"],
        ],
        caption: "From the Falcon round-3 specification (reference implementation, i5-8259U at 2.3 GHz). Designers' figures, not independent measurements.",
      },
    },
    {
      h: "Why NIST keeps a third signature",
      p: [
        "NIST's project page says ML-DSA and SLH-DSA should provide the foundation for most deployments, and that Falcon and HQC were selected for ongoing standardisation. Falcon fills a niche: when the sum of public key and signature must be small, it beats ML-DSA by more than half.",
        "The cost is in implementation. Falcon's signing uses floating-point arithmetic with 53-bit precision, and the specification treats constant-time execution as an important requirement, whereas ML-DSA needs only integer arithmetic. Organisations planning for crypto agility can treat FN-DSA as an option for size-critical uses once its FIPS is final.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A toy NTRU public key",
      setup: "Take n = 8, ϕ = x⁸ + 1, q = 12289, and small secrets f = (1, 0, −1, 1, 1, 0, −1, 0), g = (−1, 1, 0, 0, 1, 1, 0, −1) as coefficient lists. Compute h = g·f⁻¹ mod q.",
      steps: [
        "Invert f in ℤ₁₂₂₈₉[x]/(x⁸ + 1) by solving the linear system for f·u = 1.",
        "h = (0, 5784, 5060, 8675, 6506, 3615, 5060, 6506).",
        "Check: f·h mod q, mapped to (−q/2, q/2], returns (−1, 1, 0, 0, 1, 1, 0, −1) = g.",
        "h has large, random-looking coefficients; recovering any short pair (f′, g′) with h = g′/f′ is the NTRU problem, hard at n = 512.",
      ],
      result: "The public key hides two short polynomials behind one long-looking one. Real Falcon also needs F and G solving the NTRU equation. (QuantumAtlas calculation.)",
    },
    {
      title: "Why q = 12289",
      setup: "Check how q relates to the ring size for n = 512 and 1024.",
      steps: [
        "q − 1 = 12,288 = 3 × 4,096 = 3 × 2¹².",
        "So 2n divides q − 1 for n = 512 (1,024) and n = 1024 (2,048).",
        "Then ℤ_q contains primitive 2n-th roots of unity and xⁿ + 1 splits into linear factors modulo q, as the specification notes.",
        "This allows the number-theoretic transform for fast multiplication modulo q, used in verification and in computing h.",
      ],
      result: "q = 12289 is the small prime that makes NTT-based arithmetic work for both ring sizes. (QuantumAtlas arithmetic.)",
    },
    {
      title: "Bytes and time per operation",
      setup: "Compare key plus signature sizes with ML-DSA and convert the specification's benchmark rates to microseconds.",
      steps: [
        "Falcon-512: 897 + 666 = 1,563 bytes. ML-DSA-44: 1,312 + 2,420 = 3,732 bytes. Ratio 2.4.",
        "Falcon-1024: 1,793 + 1,280 = 3,073 bytes. ML-DSA-87: 2,592 + 4,627 = 7,219 bytes. Ratio 2.3.",
        "Falcon-512 signing: 1 / 5,948.1 s ≈ 168 µs; verification ≈ 36 µs.",
        "Falcon-1024 signing ≈ 343 µs; verification ≈ 73 µs.",
      ],
      result: "Falcon less than halves the bytes on the wire compared with ML-DSA at the matching level. Timings are the designers' reference numbers on one CPU. (QuantumAtlas arithmetic.)",
    },
  ],
  practice: [
    { q: "What does Falcon's name stand for?", a: "Fast-Fourier Lattice-based Compact Signatures over NTRU." },
    { q: "What equation must Falcon's secret polynomials satisfy?", a: "fG − gF = q modulo xⁿ + 1." },
    { q: "How large is a Falcon-512 signature?", a: "666 bytes, per the round-3 specification." },
    { q: "Why were GGH and NTRUSign broken while Falcon's approach is provably secure?", a: "Their deterministic rounding leaked the secret basis; GPV-style Gaussian sampling produces signatures independent of the basis." },
    { q: "What is FN-DSA's standardisation status in NIST IR 8547?", a: "NIST is developing a FIPS for a signature algorithm derived from Falcon." },
  ],
  tryIt: [
    { label: "ML-DSA", href: "/dictionary/ml-dsa" },
    { label: "SLH-DSA", href: "/dictionary/slh-dsa" },
    { label: "Lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
  ],
  sources: [
    {
      label: "Falcon: Fast-Fourier Lattice-based Compact Signatures over NTRU, round-3 specification (NIST PQC submission package)",
      note: "PDF opened 10 December 2026 from the round-3 submission archive on csrc.nist.gov. Design summary, NTRU equation, q = 12289, parameter table, sizes, benchmarks on i5-8259U, attack-cost estimates, 53-bit floating point, GGH/NTRUSign history.",
      href: "https://csrc.nist.gov/CSRC/media/Projects/post-quantum-cryptography/documents/round-3/submissions/Falcon-Round3.zip",
    },
    {
      label: "NIST, Post-Quantum Cryptography: Digital Signature Schemes",
      note: "Official page opened 10 December 2026. Selected signatures named as CRYSTALS-Dilithium (ML-DSA), FALCON (FN-DSA) and SPHINCS+ (SLH-DSA).",
      href: "https://csrc.nist.gov/projects/pqc-dig-sig",
    },
    {
      label: "NIST Post-Quantum Cryptography project page",
      note: "Official page opened 10 December 2026. Falcon and HQC selected for ongoing standardisation; ML-DSA and SLH-DSA as the foundation for most deployments.",
      href: "https://csrc.nist.gov/projects/post-quantum-cryptography",
    },
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. 'NIST is developing a FIPS that specifies a digital signature algorithm derived from FALCON as an additional alternative.'",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "NIST FIPS 204, Module-Lattice-Based Digital Signature Standard",
      note: "PDF opened 10 December 2026. ML-DSA sizes used for comparison.",
      href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Toy NTRU key with n = 8, divisibility of q − 1, size ratios and per-operation times, computed with Python on 10 December 2026.",
    },
  ],
};
