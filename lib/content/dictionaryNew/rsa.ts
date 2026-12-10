import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python on 10 Dec 2026.
export const rsa: DictionaryTerm = {
  slug: "rsa",
  term: "RSA",
  shortDefinition: "The public-key cryptosystem published by Rivest, Shamir and Adleman, used for encryption and digital signatures. A message number M is encrypted as M^e mod n, where n is the product of two secret primes, and decrypted with a secret exponent d. Its security rests on the difficulty of factoring n, which Shor's algorithm would make easy on a large fault-tolerant quantum computer. NIST plans to deprecate RSA after 2030 and disallow it after 2035.",
  category: "Cryptography & Communication",
  definition: "Diffie and Hellman had introduced the idea of trap-door one-way functions without giving an example; RSA supplied one. In their paper 'A Method for Obtaining Digital Signatures and Public-Key Cryptosystems', Rivest, Shamir and Adleman described a scheme in which anyone can encrypt with a published key (e, n), but only the holder of the secret d can decrypt, and in which the holder of d can sign messages that anyone can check with (e, n). The public modulus n = p·q is a product of two large secret primes; e and d satisfy e·d ≡ 1 modulo (p − 1)(q − 1). Knowing p and q makes d easy to compute, so the security of the system rests, in part, on the difficulty of factoring n. Modern use follows PKCS #1 (RFC 8017), which adds padding schemes, OAEP for encryption and PSS for signatures, because raw 'textbook' RSA is deterministic and malleable. Key sizes have grown with classical factoring progress: NIST's crypto-agility white paper records that RSA signatures were first approved in FIPS 186-2 (2000) with at least 1024-bit moduli, raised to 2048 bits in 2013, and that 3072-bit moduli give roughly 128-bit classical security. Against a quantum computer, size does not save RSA: Shor's algorithm factors in polynomial time. Gidney and Ekerå (2019) estimated that 2048-bit RSA could be factored in about 8 hours with 20 million noisy qubits; Gidney (2025) lowered this to under a million noisy qubits in less than a week, under the same hardware assumptions. No such machine exists, but NIST IR 8547 schedules RSA for deprecation after 2030 and disallowance after 2035.",
  technicalDefinition: "Key generation: choose primes p, q; n = pq; φ(n) = (p − 1)(q − 1); choose d coprime to φ(n) (RSA paper) or e (common practice), and set e·d ≡ 1 (mod φ(n)). Encryption C = M^e mod n; decryption M = C^d mod n. Signature S = M^d mod n, verified by S^e mod n = M. PKCS #1 v2.2 (RFC 8017) defines the primitives RSAEP/RSADP and RSASP1/RSAVP1, the schemes RSAES-OAEP and RSASSA-PSS, and a Chinese-remainder form of the private key (p, q, dP = d mod (p − 1), dQ = d mod (q − 1), qInv = q⁻¹ mod p), with m₁ = c^{dP} mod p, m₂ = c^{dQ} mod q, h = qInv·(m₁ − m₂) mod p, m = m₂ + h·q. Quantum attack: Shor's period finding on a^x mod n; Gidney (2025) estimates about 1,399 logical qubits and 6.5 × 10⁹ Toffoli gates for n = 2048 in one parameter choice.",
  analogy: "A padlock that anyone can snap shut but only one key opens. You can hand out thousands of open padlocks (the public key); people lock boxes and send them to you; only your key (d) opens them. Running the lock backwards gives a signature: something only your key could have produced but that anyone with a padlock can test. The lock's strength comes from the fact that nobody knows how to work out your key from the padlock's shape (factoring n), at least on today's computers.",
  useCases: [
    "Digital signatures on certificates, software updates and documents (RSASSA-PSS, older PKCS #1 v1.5)",
    "Key transport: encrypting a symmetric key with RSAES-OAEP",
    "Legacy TLS key exchange (removed in TLS 1.3) and many embedded systems",
    "A benchmark target for quantum factoring resource estimates",
  ],
  relatedTerms: [
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "integer-factorization", term: "Integer Factorization" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "ml-dsa", term: "ML-DSA" },
    { slug: "ml-kem", term: "ML-KEM" },
    { slug: "cryptographically-relevant-quantum-computer", term: "Cryptographically Relevant Quantum Computer" },
    { slug: "harvest-now-decrypt-later", term: "Harvest Now, Decrypt Later" },
  ],
  misconceptions: [
    "RSA is not proven equivalent to factoring. The RSA paper says its security rests 'in part' on factoring; a faster way to compute e-th roots mod n would also break it.",
    "Textbook RSA is not secure as used directly. Without OAEP or PSS padding, identical messages give identical ciphertexts and an attacker can manipulate ciphertexts algebraically.",
    "Longer RSA keys do not protect against Shor's algorithm. Quantum factoring cost grows only polynomially with key size.",
    "Today's quantum computers cannot factor 2048-bit RSA. The published estimates need hundreds of thousands to millions of physical qubits with error correction.",
  ],
  comparison: [
    "RSA vs elliptic-curve cryptography: ECC reaches similar classical security with much smaller keys, and Roetteler et al. estimate it is also cheaper to break on a quantum computer.",
    "RSA vs Diffie–Hellman: DH only agrees a key; RSA can both encrypt and sign. Both fall to Shor's algorithm.",
    "RSA vs ML-DSA: ML-DSA-44 signatures are 2,420 bytes against 384 bytes for RSA-3072, but ML-DSA is designed to resist quantum attacks.",
    "RSA encryption vs ML-KEM: RSA-OAEP encrypts a chosen key; ML-KEM encapsulates a fresh random key, the pattern NIST now recommends.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Inventors", value: "Rivest, Shamir and Adleman (paper 'A Method for Obtaining Digital Signatures and Public-Key Cryptosystems')" },
    { label: "Current specification", value: "PKCS #1 v2.2, RFC 8017 (OAEP encryption, PSS signatures)" },
    { label: "Key-size history at NIST", value: "≥1024-bit moduli in FIPS 186-2 (2000); ≥2048 bits from 2013; 3072 bits ≈ 128-bit security" },
    { label: "Quantum cost estimate", value: "2048-bit: 20 million noisy qubits, ~8 h (2019); < 1 million noisy qubits, < 1 week (2025)" },
    { label: "NIST transition", value: "Deprecated after 2030, disallowed after 2035 (NIST IR 8547, October 2026)" },
  ],
  article: [
    {
      h: "How RSA works",
      p: [
        "Pick two large primes p and q and publish n = p·q. Compute φ(n) = (p − 1)(q − 1), which needs the factors. Choose an exponent coprime to φ(n) and compute its inverse modulo φ(n); one exponent becomes public (e), the other stays secret (d). Encryption raises the message number to e, decryption raises the ciphertext to d, both modulo n. Because e·d = 1 + kφ(n), Euler's theorem gives (M^e)^d = M (mod n).",
        "The same pair works the other way round for signatures. The signer computes S = M^d mod n; anyone checks that S^e mod n returns M. In practice M is not the message itself but a padded hash of it. The RSA paper notes both consequences of public keys: no courier is needed to distribute encryption keys, and signatures cannot be forged or later denied.",
        "Real implementations use the Chinese remainder theorem. RFC 8017 lets the private key be stored as p, q, dP, dQ and qInv. Decryption then works with two half-size exponentiations, one modulo p and one modulo q, and combines them. The RSA paper notes that encryption time per block grows no faster than the cube of the number of digits in n, so two half-size operations are several times cheaper than one full-size one.",
      ],
      formula: ["n = p·q,  e·d ≡ 1 (mod (p − 1)(q − 1))", "C = M^e mod n,  M = C^d mod n", "S = M^d mod n,  verify S^e mod n = M"],
    },
    {
      h: "Why padding matters",
      p: [
        "Raw RSA has algebraic structure that attackers can use. It is deterministic, so the same message always gives the same ciphertext, and an eavesdropper can test guesses. It is multiplicative: the product of two ciphertexts decrypts to the product of the messages. Signing raw messages lets an attacker combine old signatures into new ones.",
        "RFC 8017 therefore wraps the primitives in schemes. RSAES-OAEP adds randomness and redundancy before encryption so that ciphertexts reveal nothing useful and cannot be modified meaningfully. RSASSA-PSS hashes the message with a random salt before signing. The older PKCS #1 v1.5 schemes remain in the RFC for compatibility, and many deployed systems still use them.",
      ],
    },
    {
      h: "RSA and quantum computers",
      p: [
        "Shor's algorithm finds the period of a^x mod n, which reveals a factor of n with good probability. The cost is polynomial in the number of bits, so doubling the key length multiplies the quantum work by a modest factor rather than making it astronomically harder. This is the central difference from classical attacks.",
        "Resource estimates have fallen as methods improved. Gidney and Ekerå (2019) estimated 20 million noisy qubits and about 8 hours for 2048-bit RSA, assuming a planar grid with a 10⁻³ physical error rate, a 1-microsecond surface-code cycle and 10-microsecond reaction time. Gidney (2025), with the same assumptions, estimated under a million noisy qubits and under a week, using approximate residue arithmetic, yoked surface codes for idle qubits and magic state cultivation. One of his highlighted parameter choices for n = 2048 uses 1,399 logical qubits and 6.5 × 10⁹ Toffoli gates.",
        "Because encrypted traffic recorded today could be decrypted once such a machine exists, NIST IR 8547 warns about 'harvest now, decrypt later' attacks and lets application guidance require quantum-resistant key establishment before RSA is generally disallowed. Its schedule deprecates RSA for signatures and key establishment after 2030 and disallows it after 2035.",
      ],
      table: {
        head: ["Item", "Value", "Source"],
        rows: [
          ["Minimum modulus, FIPS 186-2 (2000)", "1024 bits (≥ 80-bit security)", "NIST CSWP 39"],
          ["Minimum modulus from 2013", "2048 bits (≥ 112-bit security)", "NIST CSWP 39"],
          ["Modulus for ~128-bit security", "3072 bits", "NIST CSWP 39"],
          ["Quantum estimate 2019 (n = 2048)", "20 million noisy qubits, ~8 hours", "Gidney and Ekerå"],
          ["Quantum estimate 2025 (n = 2048)", "< 1 million noisy qubits, < 1 week", "Gidney"],
          ["NIST status", "Deprecated after 2030, disallowed after 2035", "NIST IR 8547"],
        ],
        caption: "RSA key sizes and quantum cost estimates from the opened sources.",
      },
    },
  ],
  workedExamples: [
    {
      title: "The RSA paper's own example",
      setup: "Rivest, Shamir and Adleman use p = 47, q = 59 and d = 157, encoding two letters per block (blank = 00, A = 01, …, Z = 26). Find e and encrypt 'ITS ALL GREEK TO ME'.",
      steps: [
        "n = 47 × 59 = 2,773; φ(n) = 46 × 58 = 2,668.",
        "e = 157⁻¹ mod 2,668 = 17 (check: 157 × 17 = 2,669 = 2,668 + 1).",
        "Blocks: 0920 1900 0112 1200 0718 0505 1100 2015 0013 0500.",
        "Ciphertexts M^17 mod 2,773: 948, 2342, 1084, 1444, 2663, 2390, 778, 774, 219, 1655.",
        "Decrypting each with exponent 157 returns the original blocks; the paper prints the first ciphertext as 948, matching.",
      ],
      result: "e = 17 and the first block 920 encrypts to 948, as in the paper. (QuantumAtlas calculation reproducing the published example.)",
    },
    {
      title: "Decrypting with the Chinese remainder theorem",
      setup: "Use RFC 8017's CRT key form for the same key to decrypt c = 948.",
      steps: [
        "dP = 157 mod 46 = 19; dQ = 157 mod 58 = 41; qInv = 59⁻¹ mod 47 = 4.",
        "m₁ = 948^19 mod 47 = 27; m₂ = 948^41 mod 59 = 35.",
        "h = 4 × (27 − 35) mod 47 = 4 × (−8) mod 47 = 15.",
        "m = 35 + 15 × 59 = 920.",
        "Same answer as 948^157 mod 2,773, using exponents about a third as large on numbers half the size.",
      ],
      result: "CRT decryption recovers 920 ('IT'). (QuantumAtlas calculation.)",
    },
    {
      title: "A toy signature and why the hash matters",
      setup: "With the same key, sign the number 1234 and verify it.",
      steps: [
        "S = 1234^157 mod 2,773 = 726.",
        "Verify: 726^17 mod 2,773 = 1234. Valid.",
        "Because raw RSA is multiplicative, signatures on M₁ and M₂ multiply to a valid signature on M₁M₂ mod n, a forgery the signer never made.",
        "Hashing and padding (PSS in RFC 8017) breaks this structure, which is why real signatures never sign the raw message.",
      ],
      result: "The toy signature verifies, and also shows why textbook RSA must not be used as is. (QuantumAtlas calculation.)",
    },
  ],
  practice: [
    { q: "What relation links e and d?", a: "e·d ≡ 1 modulo (p − 1)(q − 1)." },
    { q: "Why does knowing p and q break RSA?", a: "They give φ(n), from which d is computed as the inverse of e." },
    { q: "Which RFC specifies OAEP and PSS for RSA?", a: "RFC 8017, PKCS #1 version 2.2." },
    { q: "What changed in NIST's minimum RSA modulus in 2013?", a: "It rose from 1024 to 2048 bits, for at least 112-bit security." },
    { q: "When does NIST IR 8547 disallow RSA?", a: "After 2035; it is deprecated after 2030." },
  ],
  tryIt: [
    { label: "Shor's algorithm", href: "/dictionary/shors-algorithm" },
    { label: "Integer factorization", href: "/dictionary/integer-factorization" },
    { label: "ML-DSA", href: "/dictionary/ml-dsa" },
  ],
  sources: [
    {
      label: "Rivest, Shamir and Adleman, A Method for Obtaining Digital Signatures and Public-Key Cryptosystems",
      note: "PDF opened 10 December 2026 (author's copy on MIT CSAIL). Scheme definition, security resting in part on factoring, signature properties, the p = 47, q = 59, d = 157 example.",
      href: "https://people.csail.mit.edu/rivest/Rsapaper.pdf",
    },
    {
      label: "RFC 8017, PKCS #1: RSA Cryptography Specifications Version 2.2",
      note: "RFC text opened 10 December 2026. RSAEP/RSADP, CRT private-key form, RSAES-OAEP and RSASSA-PSS.",
      href: "https://www.rfc-editor.org/rfc/rfc8017",
    },
    {
      label: "NIST CSWP 39, Considerations for Achieving Crypto Agility",
      note: "PDF opened 10 December 2026. RSA modulus history (1024 bits in 2000, 2048 bits from 2013), 3072 bits ≈ 128-bit security, ML-DSA signature size comparison.",
      href: "https://csrc.nist.gov/pubs/cswp/39/considerations-for-achieving-cryptographic-agility/final",
    },
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. RSA deprecated after 2030 and disallowed after 2035; harvest-now-decrypt-later guidance.",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "Gidney and Ekerå, How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits, arXiv:1905.09749",
      note: "arXiv abstract page and PDF opened 10 December 2026. Hardware assumptions and the 20-million-qubit, 8-hour estimate.",
      href: "https://arxiv.org/abs/1905.09749",
    },
    {
      label: "Gidney, How to factor 2048 bit RSA integers with less than a million noisy qubits, arXiv:2505.15917",
      note: "arXiv abstract page and PDF opened 10 December 2026. Under a million noisy qubits in under a week; Table 5 values for n = 2048 (1,399 logical qubits, 6.5 × 10⁹ Toffoli gates).",
      href: "https://arxiv.org/abs/2505.15917",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Reproduction of the RSA paper's example, CRT decryption and a toy signature, computed with Python on 10 December 2026.",
    },
  ],
};
