import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python/NumPy on 10 Dec 2026.
export const mlKem: DictionaryTerm = {
  slug: "ml-kem",
  term: "ML-KEM (FIPS 203)",
  shortDefinition: "The Module-Lattice-Based Key-Encapsulation Mechanism standardised by NIST in FIPS 203 (August 2024), derived from CRYSTALS-Kyber. It lets two parties establish a 32-byte shared secret over a public channel and is believed secure against quantum computers because it rests on the Module Learning With Errors problem. It comes in three parameter sets, ML-KEM-512, -768 and -1024; NIST recommends ML-KEM-768 as the default.",
  category: "Cryptography & Communication",
  definition: "A key-encapsulation mechanism (KEM) has three algorithms. KeyGen gives a party an encapsulation key, which can be public, and a decapsulation key, which stays secret. Anyone with the encapsulation key can run Encaps to obtain a fresh shared secret and a ciphertext; the key holder runs Decaps on the ciphertext to get the same secret. FIPS 203 specifies ML-KEM, which NIST published and made effective on 13 August 2024 as one of its first three post-quantum standards. It is a variant of CRYSTALS-Kyber. Underneath is a public-key encryption scheme, K-PKE, whose security comes from the difficulty of solving noisy linear equations over polynomial rings, the Module Learning With Errors (MLWE) problem. K-PKE on its own is only secure against passive attackers, so ML-KEM wraps it with the Fujisaki–Okamoto transform: decapsulation decrypts, re-encrypts and checks that the ciphertext matches, and if it does not, returns a pseudorandom key derived from a secret value and the ciphertext ('implicit rejection'). This makes ML-KEM IND-CCA2 secure under its assumptions. All arithmetic uses polynomials of degree below 256 with coefficients modulo the prime q = 3329, multiplied quickly with the number-theoretic transform. The parameter sets differ in module rank k = 2, 3 or 4 and claim NIST security categories 1, 3 and 5. Keys and ciphertexts are around a kilobyte, much larger than elliptic-curve values but practical for most protocols. NIST IR 8547 calls ML-KEM the only approved post-quantum public-key key-establishment scheme at present, with HQC selected as an alternative.",
  technicalDefinition: "Ring R_q = ℤ_q[X]/(X²⁵⁶ + 1), q = 3329 = 2⁸·13 + 1. K-PKE.KeyGen: A ∈ R_q^{k×k} expanded from a seed; s, e ← CBD_{η₁}; t = As + e; ek = (t, seed). Encrypt(m): r, e₁ ← CBD, e₂ ← CBD_{η₂}; u = Aᵀr + e₁; v = tᵀr + e₂ + Decompress₁(m); ciphertext = (Compress_{d_u}(u), Compress_{d_v}(v)). Decrypt: m = Compress₁(v − sᵀu). ML-KEM.Encaps: m ← 32 random bytes; (K, r) = G(m ‖ H(ek)); c = K-PKE.Encrypt(ek, m, r). Decaps re-encrypts the decrypted m′ and returns K′ if c matches, otherwise J(z ‖ c). Parameters (k, η₁, η₂, d_u, d_v): 512 = (2, 3, 2, 10, 4); 768 = (3, 2, 2, 10, 4); 1024 = (4, 2, 2, 11, 5). Decapsulation failure rates 2^−138.8, 2^−164.8, 2^−174.8.",
  analogy: "Sending a key inside a slightly smudged sealed envelope. The smudges (the errors in Learning With Errors) are small enough that the intended reader, who knows the trick, can still read the key clearly, but they hide the structure from anyone else. The reader also re-seals the envelope the same way to check it was not tampered with; if it does not match, they quietly hand back a useless key rather than an error message that would help an attacker.",
  useCases: [
    "Post-quantum key establishment in TLS, IPsec and SSH",
    "Hybrid key exchange combined with X25519 or ECDH",
    "Protecting data with long confidentiality needs against harvest-now-decrypt-later",
    "Key wrapping and secure messaging where a fresh shared key is needed",
  ],
  relatedTerms: [
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "lattice-based-cryptography", term: "Lattice-Based Cryptography" },
    { slug: "ml-dsa", term: "ML-DSA" },
    { slug: "hybrid-key-exchange", term: "Hybrid Key Exchange" },
    { slug: "diffie-hellman", term: "Diffie–Hellman Key Exchange" },
    { slug: "harvest-now-decrypt-later", term: "Harvest Now, Decrypt Later" },
    { slug: "crypto-agility", term: "Crypto Agility" },
  ],
  misconceptions: [
    "ML-KEM is not a quantum technology. It runs on ordinary computers; it is designed to resist attacks by quantum computers.",
    "ML-KEM does not encrypt arbitrary messages. It establishes a 32-byte shared secret, which then keys a symmetric cipher.",
    "Decapsulation failures are not a practical concern. FIPS 203 lists failure rates of 2^−138.8 or lower.",
    "Security categories are not 'bits of security'. Each category says the scheme should be at least as hard to break as a reference block cipher or hash function.",
  ],
  comparison: [
    "ML-KEM vs Diffie–Hellman: both give a shared secret; DH is interactive with symmetric roles, ML-KEM has an encapsulating and a decapsulating side.",
    "ML-KEM-768 vs X25519: 1,184-byte encapsulation key and 1,088-byte ciphertext against 32-byte values, with resistance to known quantum attacks.",
    "ML-KEM vs HQC: HQC is code-based and was selected in March 2025 as an alternative; its FIPS is under development.",
    "ML-KEM vs ML-DSA: same lattice family and arithmetic style, but ML-KEM establishes keys and ML-DSA signs.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Standard", value: "FIPS 203, published and effective 13 August 2024; derived from CRYSTALS-Kyber" },
    { label: "Hard problem", value: "Module Learning With Errors over ℤ₃₃₂₉[X]/(X²⁵⁶ + 1)" },
    { label: "ML-KEM-768 sizes", value: "Encapsulation key 1,184 B, ciphertext 1,088 B, shared secret 32 B" },
    { label: "Security categories", value: "ML-KEM-512: 1, ML-KEM-768: 3, ML-KEM-1024: 5" },
    { label: "NIST default", value: "ML-KEM-768 (FIPS 203 and NIST IR 8547)" },
  ],
  article: [
    {
      h: "From noisy equations to a key",
      p: [
        "Learning With Errors asks: given a random matrix A and b = As + e, where s is secret and e is a vector of small random errors, find s. Without the errors this is linear algebra; with them, the best known classical and quantum algorithms are believed to need exponential time for suitable sizes. ML-KEM uses a module version in which the entries of A, s and e are polynomials, which keeps keys smaller and arithmetic fast.",
        "K-PKE encrypts a 32-byte message m. The sender picks small random r, e₁, e₂ and computes u = Aᵀr + e₁ and v = tᵀr + e₂ plus m scaled up to about q/2 per bit. The receiver computes v − sᵀu, which equals the scaled message plus a small combination of errors; rounding each coefficient to 0 or q/2 recovers m. Because the errors are small compared with q/4, decryption almost always works.",
        "ML-KEM turns this into a KEM. Encaps picks a random m, derives a key K and the encryption randomness from m and a hash of the encapsulation key, and sends the ciphertext. Decaps decrypts to m′, re-derives the randomness, re-encrypts and compares. A match gives K; a mismatch gives a key derived from a secret value z and the ciphertext. This Fujisaki–Okamoto construction lets FIPS 203 state that ML-KEM is believed to be IND-CCA2 secure, while K-PKE alone is not and must not be used by itself.",
      ],
      formula: ["t = A s + e", "u = Aᵀ r + e₁,   v = tᵀ r + e₂ + ⌈q/2⌋·m", "m ≈ Compress₁(v − sᵀ u)"],
    },
    {
      h: "Parameter sets and sizes",
      p: [
        "FIPS 203 approves three parameter sets. All use n = 256 and q = 3329; they differ in the module rank k, the noise widths η₁ and η₂, and the compression levels d_u and d_v. Larger k means larger keys and more security.",
        "The standard prefers categories to bit counts. ML-KEM-512, -768 and -1024 are claimed to be in categories 1, 3 and 5, meaning at least as hard to break as key search on AES-128, AES-192 and AES-256 respectively, in any realistic model of computation. FIPS 203 advises using the strongest parameter set that is practical and recommends ML-KEM-768 as the default.",
      ],
      table: {
        head: ["Parameter set", "k", "Encaps. key (B)", "Decaps. key (B)", "Ciphertext (B)", "Failure rate", "Category"],
        rows: [
          ["ML-KEM-512", "2", "800", "1,632", "768", "2^−138.8", "1"],
          ["ML-KEM-768", "3", "1,184", "2,400", "1,088", "2^−164.8", "3"],
          ["ML-KEM-1024", "4", "1,568", "3,168", "1,568", "2^−174.8", "5"],
        ],
        caption: "Values from FIPS 203, Tables 1–3. All produce a 32-byte shared secret.",
      },
    },
    {
      h: "Deployment notes",
      p: [
        "FIPS 203 warns that conformance does not make an implementation secure: values such as the decapsulation key and intermediate randomness must stay secret, and side channels must be handled. It also cautions that a combined KEM including ML-KEM might not itself be IND-CCA2 secure, so combiners need care; NIST's SP 800-227 gives guidance.",
        "NIST IR 8547 allows ML-KEM's shared secret to be used directly in its generic hybrid key-establishment mode, combined with a classical secret before key derivation, so that the result stays secure if either component holds. Federal high-impact systems must move to quantum-resistant key establishment by 31 December 2030 under the policy the report cites.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A toy LWE encryption that always decrypts",
      setup: "Use plain LWE with q = 3329, 64 unknowns, 128 equations, secret and errors uniform in {−2, …, 2}, and encrypt one bit as (u, v) = (rᵀA, rᵀb + bit·⌊q/2⌋) with r ∈ {0, 1}¹²⁸. Run 2,000 encryptions.",
      steps: [
        "Decryption computes w = v − u·s = rᵀe + bit·⌊q/2⌋ (mod q).",
        "Decode 1 if q/4 < w < 3q/4, else 0. The threshold distance is ⌊q/4⌋ = 832.",
        "Across 2,000 trials the largest |rᵀe| was 34.",
        "Errors: 0 out of 2,000.",
        "ML-KEM's real noise is larger and uses compression, which is why its failure rate is small but not zero (2^−164.8 for ML-KEM-768).",
      ],
      result: "The noise stays far below q/4, so the bit is recovered every time. This is a simplified LWE scheme, not ML-KEM itself. (QuantumAtlas simulation.)",
    },
    {
      title: "How much does compression cost?",
      setup: "ML-KEM-768 compresses u to d_u = 10 bits and v to d_v = 4 bits per coefficient. Compute the largest rounding error for every x in ℤ₃₃₂₉ after Compress then Decompress.",
      steps: [
        "Compress_d(x) = ⌈(2^d/q)·x⌋ mod 2^d; Decompress_d(y) = ⌈(q/2^d)·y⌋.",
        "d = 10: maximum error 2.",
        "d = 4: maximum error 104.",
        "Both are small compared with q/4 ≈ 832, so they add to the noise budget without breaking decryption.",
        "Compression is what keeps the 768 ciphertext at 1,088 bytes instead of 3 × 256 × 12/8 + 256 × 12/8 = 1,536 bytes.",
      ],
      result: "Compression trades a little extra noise for about 30% smaller ciphertexts. (QuantumAtlas calculation.)",
    },
    {
      title: "Bandwidth compared with X25519",
      setup: "Add the encapsulation key and ciphertext that travel over the network, and compare with two 32-byte X25519 values (64 bytes).",
      steps: [
        "ML-KEM-512: 800 + 768 = 1,568 bytes, 24.5× X25519.",
        "ML-KEM-768: 1,184 + 1,088 = 2,272 bytes, 35.5×.",
        "ML-KEM-1024: 1,568 + 1,568 = 3,136 bytes, 49×.",
        "Expected failures over 10¹² ML-KEM-768 decapsulations: 10¹² × 2^−164.8 ≈ 2.5 × 10⁻³⁸, effectively none.",
      ],
      result: "The cost of quantum resistance here is a few kilobytes per handshake, not reliability. (QuantumAtlas arithmetic on FIPS 203 values.)",
    },
  ],
  practice: [
    { q: "What are the three algorithms of a KEM?", a: "KeyGen, Encaps and Decaps." },
    { q: "Which prime modulus does ML-KEM use?", a: "q = 3329." },
    { q: "What does implicit rejection return when the re-encryption check fails?", a: "A pseudorandom key derived from a secret value z and the ciphertext, instead of an error." },
    { q: "Which parameter set does NIST recommend by default?", a: "ML-KEM-768." },
    { q: "How long is the ML-KEM shared secret?", a: "32 bytes for all three parameter sets." },
  ],
  tryIt: [
    { label: "Hybrid key exchange", href: "/dictionary/hybrid-key-exchange" },
    { label: "ML-DSA", href: "/dictionary/ml-dsa" },
    { label: "Post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
  ],
  sources: [
    {
      label: "NIST FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard",
      note: "PDF opened 10 December 2026. KEM definition, K-PKE, FO transform and implicit rejection, q = 3329, parameter sets, Tables 1–3, security categories, ML-KEM-768 default, implementation cautions.",
      href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf",
    },
    {
      label: "NIST Post-Quantum Cryptography project page",
      note: "Official page opened 10 December 2026. FIPS 203–205 published 13 August 2024, derived from CRYSTALS-Kyber, Dilithium and SPHINCS+; HQC selected 11 March 2025.",
      href: "https://csrc.nist.gov/projects/post-quantum-cryptography",
    },
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. ML-KEM as the only approved PQC key-establishment scheme, HQC as alternative, hybrid mode, 2030 deadline for high-impact federal systems.",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Toy LWE simulation (2,000 trials), compression error table and bandwidth ratios, computed with Python and NumPy on 10 December 2026.",
    },
  ],
};
