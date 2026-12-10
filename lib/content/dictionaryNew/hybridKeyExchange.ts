import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python on 10 Dec 2026.
export const hybridKeyExchange: DictionaryTerm = {
  slug: "hybrid-key-exchange",
  term: "Hybrid Key Exchange",
  shortDefinition: "Running a classical key exchange such as X25519 or ECDH together with a post-quantum one such as ML-KEM, and deriving the session key from both shared secrets. The aim is that the key stays secure if at least one of the two components is unbroken: the classical part guards against a flaw in the newer algorithm, and the post-quantum part guards against a future quantum computer. NIST allows this through a generic composite mode; IKEv2 supports it through RFC 9370.",
  category: "Cryptography & Communication",
  definition: "During the move to post-quantum cryptography there are two risks to hedge. Classical key exchanges (finite-field or elliptic-curve Diffie–Hellman) will fall to a large quantum computer, and traffic recorded today could be decrypted then. Post-quantum methods such as ML-KEM are designed against that, but they are younger and less studied, and implementations are newer. A hybrid key exchange does both and combines the results. NIST IR 8547 defines a hybrid key-establishment mode as a combination of two or more component schemes and describes NIST's generic composite technique from SP 800-56C: if Z is a shared secret from an approved scheme and T is a secret from another scheme, the concatenation Z′ = Z‖T (or T‖Z) is fed to an approved key-derivation method. The composite is allowed even when T comes from an unapproved or disallowed algorithm, as long as one input is from an approved scheme, and an ML-KEM shared secret can serve as Z. The desired property, in NIST's words, is that derived keys remain secure if at least one component is secure, though IR 8547 warns that security properties are complex and must be analysed case by case. In IPsec, RFC 9370 (2023) lets IKEv2 peers run up to seven additional key exchanges after the initial (EC)DH, mixing each new secret into the key schedule, with the stated goal that the final secret is post-quantum secure if any component is. X-Wing (IACR ePrint 2024/039) is a concrete hybrid KEM combining X25519 and ML-KEM-768 with a proof that it is secure if either part is. NIST also notes the trade-off: hybrids add complexity and are usually expected to be temporary, leading to a second transition to post-quantum-only.",
  technicalDefinition: "Generic composite (NIST SP 800-56C via IR 8547): Z′ = Z ‖ T or T ‖ Z; keying material = KDF(Z′, other info). RFC 9370 key schedule: after IKE_SA_INIT, each IKE_INTERMEDIATE exchange n carries an additional key exchange with shared secret SK(n), and SKEYSEED(n) = prf(SK_d(n−1), SK(n) ‖ Ni ‖ Nr); SK_d, SK_ai, SK_ar, SK_ei, SK_er, SK_pi, SK_pr are then re-derived from SKEYSEED(n). Seven new transform types ADDKE1–ADDKE7 (IANA values 6–12) negotiate the extra methods. X-Wing: classically IND-CCA under strong Diffie–Hellman in the X25519 group (random oracle model); post-quantum IND-CCA if ML-KEM-768 is IND-CCA and SHA3-256 is a secure PRF (standard model).",
  analogy: "Locking a safe-deposit box with two different locks from two different makers. A thief needs to defeat both. If one maker's design turns out to have a flaw, the other lock still holds. The cost is carrying two keys and a slightly heavier box, and eventually, once the new lock is trusted, you may take the old one off.",
  useCases: [
    "Post-quantum protection for TLS and IKEv2/IPsec while keeping classical assurance",
    "Defending recorded traffic against harvest-now-decrypt-later",
    "Meeting rules that still require a classical algorithm during the transition",
    "Hedging against implementation or cryptanalytic surprises in new KEMs",
  ],
  relatedTerms: [
    { slug: "ml-kem", term: "ML-KEM" },
    { slug: "diffie-hellman", term: "Diffie–Hellman Key Exchange" },
    { slug: "elliptic-curve-cryptography", term: "Elliptic-Curve Cryptography" },
    { slug: "crypto-agility", term: "Crypto Agility" },
    { slug: "harvest-now-decrypt-later", term: "Harvest Now, Decrypt Later" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "rsa", term: "RSA" },
  ],
  misconceptions: [
    "A hybrid is not automatically as strong as its strongest part. The combiner and protocol must be designed for it; NIST IR 8547 says properties must be analysed case by case, and FIPS 203 warns a combined KEM may lose IND-CCA2 security.",
    "Hybrid does not mean encrypting twice with two ciphers. It combines two shared secrets into one key; the bulk data still uses one symmetric cipher.",
    "Hybrids are not permanent by design. NIST describes them as typically temporary, leading to a second transition.",
    "A hybrid with a broken classical half is not unprotected. If the post-quantum component holds, the derived key stays secure, which is the purpose.",
  ],
  comparison: [
    "Hybrid vs post-quantum only: hybrid adds the classical component's assurance and cost; PQC-only is simpler but relies entirely on the new algorithm.",
    "Generic combiner vs X-Wing: a generic concatenate-then-KDF approach works for any pair; X-Wing fixes X25519 and ML-KEM-768 to gain efficiency and a specific proof.",
    "RFC 9370 vs single-message hybrids: RFC 9370 sends extra key exchanges in separate encrypted IKE_INTERMEDIATE messages, avoiding IP fragmentation of large payloads.",
    "Hybrid key exchange vs dual signatures: key exchange combines secrets; hybrid signatures attach two signatures, which IR 8547 treats separately.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "NIST generic composite", value: "Z′ = Z‖T (or T‖Z) into an SP 800-56C KDF; one input must be from an approved scheme" },
    { label: "IKEv2 standard", value: "RFC 9370 (May 2023): up to 7 additional key exchanges, ADDKE1–ADDKE7" },
    { label: "Payload limit in RFC 9370", value: "Key-exchange payloads up to 64 KB" },
    { label: "Example hybrid KEM", value: "X-Wing: X25519 + ML-KEM-768 (IACR ePrint 2024/039)" },
    { label: "Goal", value: "Derived key secure if at least one component is secure" },
  ],
  article: [
    {
      h: "Why combine",
      p: [
        "RFC 9370 states the reasoning plainly: no post-quantum key exchange is yet as well studied as (EC)DH, so performing post-quantum key exchanges alongside the classical one keeps overall security at least as strong as each individual primitive. It also allows more than one post-quantum method, so that a weakness in one new algorithm can be hedged by another.",
        "NIST IR 8547 adds two other motives: hybrids can satisfy sector rules that still require a legacy algorithm, and they hedge against cryptographic or implementation flaws. It also lists the costs: more complexity, and usually a second transition later when the classical part is dropped. NIST's crypto-agility paper shows the same choice as two paths from traditional to post-quantum algorithms, direct or via a hybrid stage.",
      ],
    },
    {
      h: "How the secrets are combined",
      p: [
        "NIST's generic method is simple. Take the classical shared secret Z and the other secret T, concatenate them in either order agreed by the protocol, and run the result through an approved key-derivation function. The method is allowed even if T comes from an unapproved algorithm, because security rests on whichever input is sound. ML-KEM's output is already a uniformly random 32-byte key, and IR 8547 confirms it can be used directly as Z.",
        "IKEv2 under RFC 9370 does it step by step. The ordinary IKE_SA_INIT exchange runs (EC)DH and produces initial keys. Then each IKE_INTERMEDIATE exchange runs one additional key exchange, for example ML-KEM, and its secret SK(n) is mixed in: SKEYSEED(n) = prf(SK_d(n−1), SK(n) ‖ Ni ‖ Nr), from which all session keys are re-derived. Because these later exchanges are encrypted, IKE fragmentation can carry payloads larger than one network packet, which RFC 9370 notes some post-quantum methods need; it supports payloads up to 64 KB.",
        "Specialised constructions can be leaner. X-Wing fixes X25519 and ML-KEM-768 and, according to its abstract, proves IND-CCA security classically under the strong Diffie–Hellman assumption and post-quantum security if ML-KEM-768 is IND-CCA and SHA3-256 is a secure PRF. Its authors stress that these guarantees depend on the concrete choices and may not carry over to other pairs.",
      ],
      formula: ["Z′ = Z ‖ T,   K = KDF(Z′, OtherInfo)", "SKEYSEED(n) = prf(SK_d(n−1), SK(n) ‖ Ni ‖ Nr)"],
      table: {
        head: ["Approach", "Components", "Where specified", "Note"],
        rows: [
          ["Generic composite", "Any approved Z plus any T", "SP 800-56C, described in NIST IR 8547", "Order Z‖T or T‖Z fixed by protocol"],
          ["IKEv2 multiple key exchanges", "(EC)DH + up to 7 more", "RFC 9370", "Extra exchanges in encrypted IKE_INTERMEDIATE messages"],
          ["X-Wing", "X25519 + ML-KEM-768", "IACR ePrint 2024/039", "Proof specific to this pair"],
        ],
        caption: "Hybrid key-establishment approaches in the opened sources.",
      },
    },
    {
      h: "Costs and cautions",
      p: [
        "Bandwidth grows by the post-quantum part: ML-KEM-768 adds a 1,184-byte encapsulation key and a 1,088-byte ciphertext to the 32-byte X25519 values. Computation adds one more key generation and encapsulation per handshake. In IKEv2 each additional exchange is a round trip.",
        "Security does not follow automatically from 'two is better than one'. FIPS 203 cautions that a combined KEM including ML-KEM might not be IND-CCA2 secure, and IR 8547 points to SP 800-227 for guidance on combiners. Negotiation must also be protected so that an attacker cannot strip the post-quantum part and leave only the classical exchange.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Message sizes for an X25519 + ML-KEM-768 hybrid",
      setup: "Add the classical and post-quantum values each side sends, using RFC 7748 (32-byte X25519 values) and FIPS 203 (ML-KEM-768 sizes).",
      steps: [
        "Client → server: X25519 public value 32 B + ML-KEM-768 encapsulation key 1,184 B = 1,216 B.",
        "Server → client: X25519 public value 32 B + ML-KEM-768 ciphertext 1,088 B = 1,120 B.",
        "Total 2,336 B, against 64 B for X25519 alone: 36.5×.",
        "The classical part adds only 64 B (2.7%) to the post-quantum-only exchange, which is why CSWP 39 notes some implementations may simply keep the hybrid.",
      ],
      result: "About 2.3 KB per handshake, almost all of it from ML-KEM. These are simple sums of component sizes, not X-Wing's exact encoding. (QuantumAtlas calculation.)",
    },
    {
      title: "Mixing a second secret into an IKEv2 key schedule",
      setup: "Model RFC 9370's update SKEYSEED(n) = prf(SK_d(n−1), SK(n) ‖ Ni ‖ Nr) with HMAC-SHA-256 as prf, a fixed SK_d(0) standing in for the (EC)DH result, and two ML-KEM secrets that differ in one byte.",
      steps: [
        "With SK(1) = 0x11…11: SKEYSEED(1) begins 186ee0c7….",
        "With SK(1) = 0x12 11…11: SKEYSEED(1) begins 924e2cc8….",
        "A one-byte change in the post-quantum secret gives an unrelated key, so an attacker who breaks only the (EC)DH part still faces the unknown SK(1).",
        "Likewise, if SK(1) were known but SK_d(0) secret, the HMAC key is unknown and the output stays unpredictable.",
      ],
      result: "Each component secret feeds the key derivation, so the result depends on both. (QuantumAtlas calculation; schematic SK_d(0), not a full IKEv2 run.)",
    },
    {
      title: "Why RFC 9370 moves large keys out of the first message",
      setup: "Illustrative case: a path with a 1,500-byte packet limit and about 100 bytes of IP, UDP and IKE headers. Which ML-KEM encapsulation keys fit in one unfragmented packet?",
      steps: [
        "Room for payload ≈ 1,400 bytes.",
        "ML-KEM-512: 800 B fits. ML-KEM-768: 1,184 B fits. ML-KEM-1024: 1,568 B does not.",
        "Two post-quantum methods together (for example 1,184 + 800 B) do not fit.",
        "RFC 9370 puts additional exchanges in encrypted IKE_INTERMEDIATE messages, where IKE fragmentation (RFC 7383) applies, instead of relying on IP fragmentation of IKE_SA_INIT.",
      ],
      result: "Large post-quantum payloads are the practical reason for the extra round trips. The 1,500 and 100-byte figures are illustrative assumptions. (QuantumAtlas calculation.)",
    },
  ],
  practice: [
    { q: "What property should a hybrid key exchange have?", a: "The derived key stays secure if at least one component scheme is secure." },
    { q: "How does NIST's generic composite mode combine secrets?", a: "It concatenates Z and T (Z‖T or T‖Z) and applies an approved key-derivation method." },
    { q: "How many additional key exchanges does RFC 9370 allow?", a: "Up to seven." },
    { q: "Which two algorithms does X-Wing combine?", a: "X25519 and ML-KEM-768." },
    { q: "Why are hybrids usually seen as temporary?", a: "They add complexity, and once the classical part is disallowed a second transition to post-quantum-only is expected." },
  ],
  tryIt: [
    { label: "ML-KEM", href: "/dictionary/ml-kem" },
    { label: "Diffie–Hellman", href: "/dictionary/diffie-hellman" },
    { label: "Crypto agility", href: "/dictionary/crypto-agility" },
  ],
  sources: [
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. Section 3.2: definition of hybrid key establishment, generic composite Z′ = Z‖T, approved-input rule, ML-KEM as Z, case-by-case analysis, temporary nature and costs.",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "RFC 9370, Multiple Key Exchanges in the Internet Key Exchange Protocol Version 2 (IKEv2)",
      note: "RFC text opened 10 December 2026. Rationale, IKE_INTERMEDIATE use, SKEYSEED(n) formula, ADDKE1–ADDKE7, 64 KB limit, fragmentation discussion.",
      href: "https://www.rfc-editor.org/rfc/rfc9370",
    },
    {
      label: "Barbosa et al., X-Wing: The Hybrid KEM You've Been Looking For, IACR ePrint 2024/039",
      note: "ePrint abstract page opened 10 December 2026 (the PDF did not download in this session, so only the abstract's claims are used).",
      href: "https://eprint.iacr.org/2024/039",
    },
    {
      label: "NIST FIPS 203 and RFC 7748",
      note: "Opened 10 December 2026. ML-KEM-768 sizes and combined-KEM caution (FIPS 203); 32-byte X25519 values (RFC 7748).",
      href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf",
    },
    {
      label: "NIST CSWP 39, Considerations for Achieving Crypto Agility",
      note: "PDF opened 10 December 2026. Hybrid transition paths and the option of keeping a hybrid when the classical overhead is small.",
      href: "https://csrc.nist.gov/pubs/cswp/39/considerations-for-achieving-cryptographic-agility/final",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Hybrid message sizes, an HMAC-SHA-256 model of the RFC 9370 key update and an illustrative packet-size check, computed with Python on 10 December 2026.",
    },
  ],
};
