import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python on 10 Dec 2026.
export const diffieHellman: DictionaryTerm = {
  slug: "diffie-hellman",
  term: "Diffie–Hellman Key Exchange",
  shortDefinition: "A method, published by Whitfield Diffie and Martin Hellman in 1976, that lets two parties agree on a shared secret over a public channel. Each picks a secret exponent, publishes g raised to it modulo a prime, and raises the other's public value to their own secret. An eavesdropper would need to solve a discrete logarithm. The same idea on elliptic curves (ECDH) is used in most secure connections today; both versions fall to Shor's algorithm.",
  category: "Cryptography & Communication",
  definition: "Before 1976, two parties who wanted to encrypt had to share a secret key in advance, by courier or some other secure route. In 'New Directions in Cryptography' (IEEE Transactions on Information Theory, 1976), Diffie and Hellman proposed a public key distribution system that removes this step. Fix a prime q and a primitive element α. User i chooses a secret X_i, publishes Y_i = α^{X_i} mod q, and computes the shared key K_ij = Y_j^{X_i} mod q = α^{X_i X_j} mod q; user j gets the same value from Y_i. Anyone who could compute logarithms modulo q could find X_i from Y_i and break the system. Diffie and Hellman pointed out the gap between the two directions: with q just under 2^b, exponentiation takes at most 2b multiplications, while the best logarithm algorithm they knew took about q^{1/2} = 2^{b/2} operations, so for b = 200 the user needs at most 400 multiplications and the attacker about 10³⁰ operations. The paper did not prove that breaking the scheme requires computing logarithms; that link is still an assumption. Plain Diffie–Hellman gives no authentication, so a man-in-the-middle can run separate exchanges with each side unless the public values are authenticated, which the paper proposed doing through a public file. Today Diffie–Hellman runs over finite fields with standard groups such as RFC 7919's ffdhe2048 to ffdhe8192, and far more often over elliptic curves (ECDH, X25519). Shor's algorithm computes discrete logarithms efficiently, so a large fault-tolerant quantum computer would break both forms. NIST IR 8547 deprecates finite-field and elliptic-curve Diffie–Hellman after 2030 and disallows them after 2035.",
  technicalDefinition: "Group parameters: prime q (often written p), generator α (often g). Private keys X_A, X_B uniform in [1, q − 1]; public keys Y_A = α^{X_A} mod q, Y_B = α^{X_B} mod q; shared secret K = Y_B^{X_A} = Y_A^{X_B} = α^{X_A X_B} mod q. Security assumptions: discrete logarithm (recover X from Y), computational Diffie–Hellman (compute K from Y_A, Y_B), and decisional variants. RFC 7919 defines negotiated finite-field groups ffdhe2048, 3072, 4096, 6144 and 8192 for TLS with estimated symmetric-equivalent strengths of 103, 125, 150, 175 and 192 bits. Elliptic-curve version: K = (X_A X_B)G. Quantum: Shor's algorithm solves the discrete logarithm in polynomial time; Gidney and Ekerå (2019) treat factoring and finite-field discrete logarithms together in one cost analysis.",
  analogy: "Mixing paint. Both people start with the same public colour. Each secretly adds their own colour and sends the mixture across. Each then adds their secret colour to what they received. Both end with the same three-colour mix; an onlooker saw two two-colour mixtures but cannot easily 'unmix' them to get the secret colours. Shor's algorithm is a machine that can unmix the paint.",
  useCases: [
    "Key agreement in TLS, SSH and IPsec (finite-field DHE and, mostly, ECDHE)",
    "Forward secrecy: fresh ephemeral keys for each session so a later key theft does not expose past sessions",
    "Combining with post-quantum key exchanges, as in IKEv2 under RFC 9370",
    "The classical half of hybrid post-quantum key exchange",
  ],
  relatedTerms: [
    { slug: "discrete-logarithm-problem", term: "Discrete Logarithm Problem" },
    { slug: "elliptic-curve-cryptography", term: "Elliptic-Curve Cryptography" },
    { slug: "rsa", term: "RSA" },
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "ml-kem", term: "ML-KEM" },
    { slug: "hybrid-key-exchange", term: "Hybrid Key Exchange" },
    { slug: "harvest-now-decrypt-later", term: "Harvest Now, Decrypt Later" },
  ],
  misconceptions: [
    "Diffie–Hellman does not encrypt messages. It produces a shared secret, from which symmetric keys are derived.",
    "Diffie–Hellman alone does not authenticate. Without signed or otherwise authenticated public values, a man-in-the-middle can impersonate each side.",
    "Breaking Diffie–Hellman is not proven equivalent to computing discrete logarithms. Diffie and Hellman said they saw no other way, but did not prove it.",
    "Forward secrecy does not protect against quantum attackers who record traffic. A future quantum computer could recover each session's secret from the recorded public values.",
  ],
  comparison: [
    "Finite-field DH vs ECDH: same protocol; ECDH works in a curve group and needs much smaller numbers for similar strength.",
    "Diffie–Hellman vs RSA key transport: in DH both sides contribute randomness; in RSA key transport one side chooses the key and encrypts it.",
    "Diffie–Hellman vs ML-KEM: both establish a shared secret, but ML-KEM is a key-encapsulation mechanism designed to resist quantum attacks.",
    "Merkle's scheme vs Diffie–Hellman: the 1976 paper notes Merkle's earlier scheme gave the attacker only quadratically more work; DH's gap appears exponential.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Paper", value: "Diffie and Hellman, 'New Directions in Cryptography', IEEE Trans. Inf. Theory, 1976" },
    { label: "Work gap in the paper", value: "b = 200: ≤ 400 multiplications for users, ~2¹⁰⁰ ≈ 10³⁰ operations for the attacker" },
    { label: "TLS groups (RFC 7919)", value: "ffdhe2048–ffdhe8192, estimated 103–192 bits of strength" },
    { label: "IKEv2 with PQC (RFC 9370)", value: "Up to seven additional key exchanges alongside (EC)DH" },
    { label: "NIST transition", value: "Finite-field and elliptic-curve DH deprecated after 2030, disallowed after 2035 (NIST IR 8547)" },
  ],
  article: [
    {
      h: "The 1976 idea",
      p: [
        "Diffie and Hellman described the key-distribution problem plainly: two users want to agree a key over an insecure channel. Ralph Merkle had a solution in which the attacker's cost grew only as the square of the users' cost and which needed many potential keys to be transmitted. The new proposal needed one exchanged value per user and, as far as anyone could tell, made the attacker's work grow exponentially relative to the users'.",
        "The scheme uses exponentiation in a finite field GF(q) with a primitive element α. Going forward, from X to α^X, is cheap: repeated squaring needs at most 2 log₂ q multiplications. Going backward, from Y to X, is the discrete logarithm problem. The paper took the best known algorithm, needing about q^{1/2} operations, as its measure of difficulty and noted that an algorithm needing only about (log₂ q)² steps would break the system.",
        "The paper also tied keys to identity with a public file: each user's Y_i is published with name and address, and the file is read-only, so a single personal appearance can let a user authenticate many times. In modern protocols the same job is done with certificates and digital signatures.",
      ],
      formula: ["Y_i = α^{X_i} mod q", "K_ij = Y_j^{X_i} = Y_i^{X_j} = α^{X_i X_j} mod q"],
    },
    {
      h: "Diffie–Hellman in today's protocols",
      p: [
        "Implementations need well-chosen groups. Badly chosen primes or generators can leak information or allow small-subgroup attacks. RFC 7919 fixes a set of named finite-field groups for TLS and estimates their symmetric-equivalent strength: 103 bits for ffdhe2048, 125 for ffdhe3072, 150 for ffdhe4096, 175 for ffdhe6144 and 192 for ffdhe8192. It recommends groups of at least 3072 bits.",
        "Elliptic-curve Diffie–Hellman replaced most finite-field use because it is faster and its messages are smaller; RFC 7748's X25519 uses 32-byte public values. Protocols usually make the keys ephemeral, generating fresh ones for each session and then deleting them, which gives forward secrecy against classical attackers who later steal a long-term key.",
        "IPsec's IKEv2 shows the migration path. RFC 9370 (May 2023) lets peers run up to seven additional key exchanges after the usual (EC)DH, so post-quantum methods can be added while staying backward compatible. Its rationale is that no post-quantum key exchange is yet as well studied as (EC)DH, and that combining them keeps the result at least as strong as each component.",
      ],
      table: {
        head: ["Group (RFC 7919)", "Modulus bits", "Estimated strength (bits)"],
        rows: [
          ["ffdhe2048", "2048", "103"],
          ["ffdhe3072", "3072", "125"],
          ["ffdhe4096", "4096", "150"],
          ["ffdhe6144", "6144", "175"],
          ["ffdhe8192", "8192", "192"],
        ],
        caption: "Named finite-field Diffie–Hellman groups and the symmetric-equivalent strengths estimated in RFC 7919.",
      },
    },
    {
      h: "The quantum threat",
      p: [
        "Shor's algorithm finds discrete logarithms in polynomial time, so neither larger primes nor elliptic curves save Diffie–Hellman. Gidney and Ekerå's 2019 analysis covers factoring and finite-field discrete logarithms together, and Roetteler et al. give estimates for elliptic curves.",
        "Ephemeral keys do not help against an attacker who records traffic now and runs Shor's algorithm later: the recorded public values are enough to recover each session secret. NIST IR 8547 highlights this 'harvest now, decrypt later' risk for key establishment and allows application-specific guidance to require quantum-resistant key establishment before the general 2035 cut-off. Its tables list finite-field DH and MQV and elliptic-curve DH and MQV as deprecated after 2030 and disallowed after 2035.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A toy exchange with q = 23",
      setup: "Public prime q = 23 and generator α = 5. Alice's secret is 6, Bob's is 15.",
      steps: [
        "Alice sends Y_A = 5⁶ mod 23 = 8.",
        "Bob sends Y_B = 5¹⁵ mod 23 = 19.",
        "Alice computes 19⁶ mod 23 = 2.",
        "Bob computes 8¹⁵ mod 23 = 2.",
        "An eavesdropper sees 5, 23, 8 and 19; with only 22 possible exponents she can search them, but for a 3072-bit prime that is hopeless classically.",
      ],
      result: "Shared secret 2. (QuantumAtlas calculation.)",
    },
    {
      title: "The work gap from the 1976 paper",
      setup: "Diffie and Hellman take q close to 2^b with b = 200, exponentiation cost at most 2b multiplications and attack cost q^{1/2}.",
      steps: [
        "User cost: 2 × 200 = 400 multiplications to compute Y_i or K_ij.",
        "Attacker cost: 2^{200/2} = 2¹⁰⁰ ≈ 1.27 × 10³⁰ operations.",
        "Ratio ≈ 3 × 10²⁷: exponential in b.",
        "RFC 7919 rates a 2048-bit group at only 103 bits, far below the 1,024 bits the q^{1/2} rule would give: logarithm algorithms have improved a great deal since 1976.",
      ],
      result: "The 1976 argument gave an exponential gap under the best algorithm then known; today's group sizes reflect much better attacks. (QuantumAtlas arithmetic.)",
    },
    {
      title: "Bits per bit of strength",
      setup: "Using RFC 7919's estimates, compute modulus bits per bit of strength for each ffdhe group, and compare with a 32-byte X25519 value at about 128-bit strength (RFC 7748).",
      steps: [
        "ffdhe2048: 2048/103 ≈ 19.9 bits per bit of strength.",
        "ffdhe3072: 3072/125 ≈ 24.6.",
        "ffdhe8192: 8192/192 ≈ 42.7.",
        "X25519: 256 bits for ~128-bit strength, ≈ 2.0 bits per bit.",
        "Finite-field groups get less efficient as strength rises; curves scale linearly.",
      ],
      result: "For ~128-bit strength, a finite-field group needs about 12× more bits than X25519. (QuantumAtlas arithmetic on RFC values.)",
    },
  ],
  practice: [
    { q: "What does each party publish in Diffie–Hellman?", a: "α raised to its secret exponent, modulo q." },
    { q: "Why does plain Diffie–Hellman need authentication?", a: "Otherwise a man-in-the-middle can run a separate exchange with each party." },
    { q: "What strength does RFC 7919 estimate for ffdhe3072?", a: "About 125 bits." },
    { q: "Why doesn't forward secrecy protect against harvest-now-decrypt-later?", a: "A future quantum computer can solve the discrete logarithm from the recorded public values of each session." },
    { q: "How many additional key exchanges does RFC 9370 allow in IKEv2?", a: "Up to seven." },
  ],
  tryIt: [
    { label: "Discrete logarithm problem", href: "/dictionary/discrete-logarithm-problem" },
    { label: "ML-KEM", href: "/dictionary/ml-kem" },
    { label: "Hybrid key exchange", href: "/dictionary/hybrid-key-exchange" },
  ],
  sources: [
    {
      label: "Diffie and Hellman, New Directions in Cryptography (IEEE Trans. Inf. Theory, 1976)",
      note: "PDF opened 10 December 2026 (Stanford EE copy). Public key distribution system, equations for Y_i and K_ij, q^{1/2} measure, b = 200 example, Merkle comparison, public file.",
      href: "https://ee.stanford.edu/~hellman/publications/24.pdf",
    },
    {
      label: "RFC 7919, Negotiated Finite Field Diffie-Hellman Ephemeral Parameters for TLS",
      note: "RFC text opened 10 December 2026. ffdhe2048–ffdhe8192 groups, estimated strengths, recommendation of at least 3072 bits.",
      href: "https://www.rfc-editor.org/rfc/rfc7919",
    },
    {
      label: "RFC 7748, Elliptic Curves for Security",
      note: "RFC text opened 10 December 2026. X25519 and Curve25519 at the ~128-bit level.",
      href: "https://www.rfc-editor.org/rfc/rfc7748",
    },
    {
      label: "RFC 9370, Multiple Key Exchanges in IKEv2",
      note: "RFC text opened 10 December 2026. Up to seven additional key exchanges, rationale for combining PQC with (EC)DH.",
      href: "https://www.rfc-editor.org/rfc/rfc9370",
    },
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. DH and ECDH deprecated after 2030, disallowed after 2035; harvest-now-decrypt-later guidance.",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "Gidney and Ekerå, How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits, arXiv:1905.09749",
      note: "arXiv abstract page and PDF opened 10 December 2026. Joint treatment of factoring and finite-field discrete logarithms.",
      href: "https://arxiv.org/abs/1905.09749",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Toy exchange modulo 23, the 1976 work-gap arithmetic and bits-per-strength ratios, computed with Python on 10 December 2026.",
    },
  ],
};
