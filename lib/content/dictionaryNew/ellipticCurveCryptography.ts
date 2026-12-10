import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python on 10 Dec 2026.
export const ellipticCurveCryptography: DictionaryTerm = {
  slug: "elliptic-curve-cryptography",
  term: "Elliptic-Curve Cryptography (ECC)",
  shortDefinition: "Public-key cryptography built on the group of points of an elliptic curve over a finite field. A private key is a number k, the public key is the point kG, and security relies on the difficulty of recovering k from kG (the elliptic-curve discrete logarithm problem). ECC gives key exchange (ECDH, X25519) and signatures (ECDSA, EdDSA) with much smaller keys than RSA, but Shor's algorithm breaks it too, and resource estimates suggest with fewer qubits than RSA at similar classical strength.",
  category: "Cryptography & Communication",
  definition: "An elliptic curve over a finite field is the set of solutions (x, y) to an equation such as y² = x³ + ax + b, taken modulo a prime p, together with a 'point at infinity'. A geometric rule for adding two points turns this set into a finite group. Multiplying a point G by an integer k (adding G to itself k times, done quickly by doubling and adding) is easy; undoing it, finding k from G and kG, is believed to be very hard on classical computers when the group has a large prime-order subgroup. That problem is the elliptic-curve discrete logarithm problem (ECDLP), and ECC uses it the way Diffie–Hellman uses ordinary discrete logarithms. Because the best classical attacks on well-chosen curves are generic, needing about √(group order) steps, a 256-bit curve offers roughly 128-bit security, while RSA needs a 3072-bit modulus for similar strength. RFC 7748 specifies Curve25519 (prime 2²⁵⁵ − 19) and Curve448 for the ~128-bit and ~224-bit levels, and the X25519 and X448 key-agreement functions built on them. Roetteler, Naehrig, Svore and Lauter (2017) estimated that Shor's algorithm on the NIST curve P-256 needs 2,330 logical qubits and about 1.26 × 10¹¹ Toffoli gates, against 6,146 qubits and 1.86 × 10¹³ Toffoli gates for 3072-bit RSA; they conclude that ECC is an easier quantum target than RSA at comparable classical security. NIST IR 8547 schedules ECDSA, EdDSA and elliptic-curve Diffie–Hellman for deprecation after 2030 and disallowance after 2035.",
  technicalDefinition: "Short Weierstrass curve E: y² = x³ + ax + b over GF(p), 4a³ + 27b² ≢ 0. Addition of P = (x₁, y₁), Q = (x₂, y₂): λ = (y₂ − y₁)/(x₂ − x₁) for P ≠ Q, λ = (3x₁² + a)/(2y₁) for doubling; x₃ = λ² − x₁ − x₂, y₃ = λ(x₁ − x₃) − y₁. Public key K = kG for a base point G of prime order ℓ; ECDLP: given G, K find k. RFC 7748 Curve25519: Montgomery form v² = u³ + 486662u² + u over p = 2²⁵⁵ − 19, base point u = 9, subgroup order 2²⁵² + 0x14def9dea2f79cd65812631a5cf5d3ed, cofactor 8. Quantum cost (Roetteler et al.): at most 9n + 2⌈log₂ n⌉ + 10 qubits and 448n³ log₂ n + 4090n³ Toffoli gates for an n-bit prime field.",
  analogy: "A clock with a strange way of moving the hand. Starting from a marked position G, you are told the hand moved by the 'curve rule' some secret number of times and now points at K. Moving forward k times is quick if you know k, because you can jump by doubling. Working out k from where the hand ended up has no known shortcut on a normal computer; you are left trying roughly √(number of positions) possibilities. A quantum computer running Shor's algorithm finds k directly.",
  useCases: [
    "Key agreement in TLS, SSH and messaging apps (ECDH, X25519)",
    "Signatures in certificates, software signing and cryptocurrencies (ECDSA, EdDSA)",
    "Compact public keys for smart cards, IoT devices and national ID cards",
    "The classical component in hybrid post-quantum key exchange",
  ],
  relatedTerms: [
    { slug: "discrete-logarithm-problem", term: "Discrete Logarithm Problem" },
    { slug: "diffie-hellman", term: "Diffie–Hellman Key Exchange" },
    { slug: "rsa", term: "RSA" },
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "hybrid-key-exchange", term: "Hybrid Key Exchange" },
    { slug: "ml-kem", term: "ML-KEM" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
  ],
  misconceptions: [
    "Smaller keys do not mean weaker classical security. A 256-bit curve targets about the same strength as 3072-bit RSA because the best known attacks on curves are generic.",
    "ECC is not safer than RSA against quantum computers. Roetteler et al. estimate fewer logical qubits and Toffoli gates for P-256 than for 3072-bit RSA.",
    "An elliptic curve is not an ellipse. The curves used are cubic equations whose points are taken over a finite field, so they look nothing like a closed oval.",
    "Any curve will not do. Curves must have a large prime-order subgroup and avoid known weak families; RFC 7748 fixes specific curves and encoding rules.",
  ],
  comparison: [
    "ECC vs RSA: much smaller keys and faster key generation for similar classical strength; both are broken by Shor's algorithm.",
    "ECDH vs finite-field Diffie–Hellman: same protocol idea in a different group; ECDH needs far smaller numbers.",
    "ECDSA vs EdDSA: both are curve signature schemes specified in FIPS 186; NIST IR 8547 lists both for deprecation after 2030.",
    "X25519 vs ML-KEM-768: X25519 public values are 32 bytes; an ML-KEM-768 encapsulation key is 1,184 bytes but resists known quantum attacks.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Hard problem", value: "Elliptic-curve discrete logarithm: find k from G and kG" },
    { label: "Curve25519 (RFC 7748)", value: "p = 2²⁵⁵ − 19, ~128-bit level, cofactor 8, base point u = 9" },
    { label: "Quantum estimate, P-256", value: "2,330 logical qubits, ~1.26 × 10¹¹ Toffoli gates (Roetteler et al., 2017)" },
    { label: "Same paper, RSA-3072", value: "6,146 qubits, 1.86 × 10¹³ Toffoli gates" },
    { label: "NIST transition", value: "ECDSA, EdDSA and ECDH deprecated after 2030, disallowed after 2035 (NIST IR 8547)" },
  ],
  article: [
    {
      h: "Points that form a group",
      p: [
        "Take all pairs (x, y) of numbers modulo a prime p that satisfy the curve equation, and add one extra 'point at infinity' to act as zero. To add two points, draw the line through them; it meets the curve at a third point; reflect that point in the x-axis. To double a point, use the tangent line. Over a finite field there are no pictures, but the same formulas work with division replaced by multiplication by a modular inverse.",
        "With this rule the points form a finite abelian group. Picking a base point G, the multiples G, 2G, 3G, … cycle through a subgroup whose size ℓ is the order of G. Cryptographic curves are chosen so that ℓ is a large prime (or the group order is a small cofactor times a large prime, as with Curve25519's cofactor 8).",
        "Scalar multiplication kG is computed with about log₂ k doublings and additions, so even a 256-bit k needs only a few hundred group operations. The reverse problem has no known efficient classical algorithm for good curves; generic methods take about √ℓ steps, roughly 2¹²⁶ for Curve25519's subgroup.",
      ],
      formula: ["y² = x³ + ax + b (mod p)", "λ = (3x₁² + a)/(2y₁) (doubling),  x₃ = λ² − 2x₁,  y₃ = λ(x₁ − x₃) − y₁"],
    },
    {
      h: "Protocols built on curves",
      p: [
        "Elliptic-curve Diffie–Hellman: Alice publishes aG, Bob publishes bG, and both compute abG. RFC 7748's X25519 does this on Curve25519 with 32-byte keys and outputs, using only the u-coordinate and a Montgomery ladder that suits constant-time code. X448 is the higher-security version on Curve448.",
        "Signatures: ECDSA and EdDSA turn the hardness of the ECDLP into signature schemes; NIST's FIPS 186 covers both, and NIST IR 8547 lists ECDSA at 112 bits or more and EdDSA at 128 bits or more among quantum-vulnerable signature algorithms.",
        "ECC's small keys and fast operations made it the default in many modern systems. Roetteler et al. list uses in TLS, SSH, Bitcoin, national ID cards, the Tor network and WhatsApp. That reach is why the quantum threat to ECC matters as much as the threat to RSA.",
      ],
    },
    {
      h: "Breaking ECC with Shor's algorithm",
      p: [
        "Shor's algorithm solves discrete logarithms in any group where the group operation can be computed by a quantum circuit. For elliptic curves the expensive part is reversible point addition, which needs modular inversion. Roetteler et al. built and classically simulated Toffoli networks for controlled point addition on the NIST curves P-192 to P-521 and derived bounds of 9n + 2⌈log₂ n⌉ + 10 qubits and 448n³ log₂ n + 4090n³ Toffoli gates for an n-bit field.",
        "Their comparison is the useful part for planning. At similar classical security, P-256 needed 2,330 logical qubits against 6,146 for factoring a 3072-bit RSA modulus, and about 148 times fewer Toffoli gates. They conclude that ECC is an easier quantum target than RSA. Later work has reduced RSA costs further, so the ranking between the two should be checked against current estimates, but neither is safe against a large fault-tolerant machine.",
      ],
      table: {
        head: ["Target", "Logical qubits", "Toffoli gates", "Source"],
        rows: [
          ["ECDLP on P-256", "2,330", "≈ 1.26 × 10¹¹", "Roetteler et al. 2017"],
          ["Factoring RSA-3072", "6,146", "1.86 × 10¹³", "Roetteler et al. 2017 (comparison)"],
          ["Factoring RSA-2048 (one choice)", "1,399", "6.5 × 10⁹", "Gidney 2025"],
        ],
        caption: "Logical resource estimates from the opened papers. They use different methods and dates, so compare rows from the same paper.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Doubling a point on a toy curve",
      setup: "Curve y² = x³ + 2x + 3 over GF(97), base point G = (0, 10). Check G is on the curve and compute 2G.",
      steps: [
        "Check: 10² = 100 ≡ 3, and 0³ + 2·0 + 3 = 3. G is on the curve.",
        "λ = (3·0² + 2)/(2·10) = 2/20 mod 97. Since 20 × 34 = 680 = 7 × 97 + 1, 20⁻¹ = 34, so λ = 68.",
        "x₃ = 68² − 0 − 0 = 4,624 ≡ 65 (mod 97).",
        "y₃ = 68 × (0 − 65) − 10 = −4,430 ≡ 32 (mod 97).",
        "2G = (65, 32). Counting all points gives 100, and G has order 50.",
      ],
      result: "2G = (65, 32) on a curve with 100 points. (QuantumAtlas calculation.)",
    },
    {
      title: "A toy ECDH exchange",
      setup: "On the same curve with G = (0, 10), Alice picks a = 17 and Bob picks b = 29.",
      steps: [
        "Alice publishes A = 17G = (1, 43).",
        "Bob publishes B = 29G = (47, 18).",
        "Alice computes 17B = (10, 21); Bob computes 29A = (10, 21).",
        "Check: (17 × 29 mod 50)·G = 43G = (10, 21).",
        "An eavesdropper sees G, A and B; here she could try all 50 multiples, but for a 2²⁵² subgroup that is hopeless classically.",
      ],
      result: "Shared point (10, 21). Real X25519 uses the same idea in a subgroup of size about 2²⁵². (QuantumAtlas calculation.)",
    },
    {
      title: "Comparing the quantum cost of P-256 and RSA-3072",
      setup: "Roetteler et al. give 2,330 qubits and 1.26 × 10¹¹ Toffoli gates for P-256, and 6,146 qubits and 1.86 × 10¹³ Toffoli gates for RSA-3072.",
      steps: [
        "Qubit ratio: 6,146 / 2,330 ≈ 2.6.",
        "Toffoli ratio: 1.86 × 10¹³ / 1.26 × 10¹¹ ≈ 148.",
        "Classically the two are meant to give similar security (NIST CSWP 39 puts RSA-3072 at about 128 bits; a 256-bit curve gives about 2¹²⁸ generic work).",
        "So at equal classical strength, the curve needs about 2.6× fewer logical qubits and 148× fewer Toffoli gates in this analysis.",
      ],
      result: "In this 2017 analysis, ECC is the cheaper quantum target at equal classical security. (QuantumAtlas arithmetic on published values.)",
    },
  ],
  practice: [
    { q: "What is the elliptic-curve discrete logarithm problem?", a: "Given a base point G and a point K = kG, find the integer k." },
    { q: "Which prime does Curve25519 use?", a: "2²⁵⁵ − 19 (RFC 7748)." },
    { q: "Why do curves give the same classical security with smaller keys than RSA?", a: "The best known attacks on good curves are generic, taking about √ℓ steps, while factoring has faster sub-exponential algorithms." },
    { q: "How many logical qubits did Roetteler et al. estimate for P-256?", a: "2,330." },
    { q: "Does ECC survive Shor's algorithm?", a: "No. Shor's algorithm solves the ECDLP in polynomial time; NIST plans to deprecate ECC after 2030." },
  ],
  tryIt: [
    { label: "Discrete logarithm problem", href: "/dictionary/discrete-logarithm-problem" },
    { label: "Diffie–Hellman", href: "/dictionary/diffie-hellman" },
    { label: "Hybrid key exchange", href: "/dictionary/hybrid-key-exchange" },
  ],
  sources: [
    {
      label: "RFC 7748, Elliptic Curves for Security",
      note: "RFC text opened 10 December 2026. Curve25519 and Curve448 parameters, base point, subgroup order, cofactor, X25519 and X448 functions.",
      href: "https://www.rfc-editor.org/rfc/rfc7748",
    },
    {
      label: "Roetteler, Naehrig, Svore and Lauter, Quantum resource estimates for computing elliptic curve discrete logarithms, arXiv:1706.06752",
      note: "arXiv abstract page and PDF opened 10 December 2026. Qubit and Toffoli bounds, P-256 at 2,330 qubits and 1.26 × 10¹¹ Toffoli gates, RSA-3072 comparison, list of ECC deployments.",
      href: "https://arxiv.org/abs/1706.06752",
    },
    {
      label: "Gidney, How to factor 2048 bit RSA integers with less than a million noisy qubits, arXiv:2505.15917",
      note: "arXiv abstract page and PDF opened 10 December 2026. Table 5 values for n = 2048.",
      href: "https://arxiv.org/abs/2505.15917",
    },
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. ECDSA, EdDSA and ECDH deprecated after 2030, disallowed after 2035.",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "NIST CSWP 39, Considerations for Achieving Crypto Agility",
      note: "PDF opened 10 December 2026. RSA-3072 ≈ 128-bit classical security.",
      href: "https://csrc.nist.gov/pubs/cswp/39/considerations-for-achieving-cryptographic-agility/final",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Toy curve over GF(97): point count, doubling, ECDH exchange; ratios of published resource estimates. Computed with Python on 10 December 2026.",
    },
  ],
};
