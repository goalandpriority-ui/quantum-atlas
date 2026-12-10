import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python/NumPy on 10 Dec 2026.
export const mlDsa: DictionaryTerm = {
  slug: "ml-dsa",
  term: "ML-DSA (FIPS 204)",
  shortDefinition: "The Module-Lattice-Based Digital Signature Algorithm standardised by NIST in FIPS 204 (August 2024), derived from CRYSTALS-Dilithium. It signs messages using the 'Fiat–Shamir with aborts' method over polynomial rings, with security based on Module Learning With Errors and a variant of Module Short Integer Solution. Its three parameter sets, ML-DSA-44, -65 and -87, have signatures of 2,420 to 4,627 bytes and are designed to resist quantum attacks.",
  category: "Cryptography & Communication",
  definition: "A digital signature lets anyone with a public key check that a message came from the holder of the matching private key and was not changed. FIPS 204 specifies ML-DSA, a lattice-based signature scheme that NIST published on 13 August 2024 as a replacement for quantum-vulnerable RSA, ECDSA and EdDSA signatures. It is a variant of CRYSTALS-Dilithium. The design follows Schnorr-style identification turned into a signature by hashing (the Fiat–Shamir heuristic). The signer holds short secret vectors s₁, s₂ with t = As₁ + s₂ public. To sign, it picks a short random y, commits to a rounded version of Ay, derives a sparse challenge polynomial c from a hash of the commitment and the message, and outputs z = y + cs₁. Released naively, z would leak information about s₁, so the signer checks that z and a related value stay inside safe ranges and otherwise throws everything away and starts again: the 'aborts'. FIPS 204 lists the expected number of loop repetitions as 4.25, 5.1 and 3.85 for the three parameter sets. Several tweaks shrink keys and signatures: A is expanded from a 32-byte seed, the public key drops the low 13 bits of t, and the signature carries a hash of the commitment plus a short hint instead of the commitment itself. ML-DSA is designed to be strongly unforgeable under chosen-message attack. Signing can be 'hedged' (mixing fresh randomness with a secret seed, the default) or deterministic. A separate pre-hash variant, HashML-DSA, signs a hash computed outside the module. NIST IR 8547 lists ML-DSA-44, -65 and -87 at security categories 2, 3 and 5.",
  technicalDefinition: "Ring R_q = ℤ_q[X]/(X²⁵⁶ + 1), q = 8380417 = 2²³ − 2¹³ + 1. KeyGen: A ∈ R_q^{k×ℓ} from seed ρ; s₁ ∈ S_η^ℓ, s₂ ∈ S_η^k; t = As₁ + s₂ = t₁·2^d + t₀ with d = 13; pk = (ρ, t₁). Sign: μ = H(H(pk) ‖ M′); loop: y with coefficients in [−γ₁ + 1, γ₁]; w = Ay; w₁ = HighBits(w); c̃ = H(μ ‖ w₁); c with τ coefficients ±1; z = y + cs₁; reject if ‖z‖∞ ≥ γ₁ − β or ‖LowBits(w − cs₂)‖∞ ≥ γ₂ − β (plus hint checks). Signature (c̃, z, h). Parameters (k, ℓ, η, τ, γ₁, γ₂, β): ML-DSA-44 (4, 4, 2, 39, 2¹⁷, (q−1)/88, 78); ML-DSA-65 (6, 5, 4, 49, 2¹⁹, (q−1)/32, 196); ML-DSA-87 (8, 7, 2, 60, 2¹⁹, (q−1)/32, 120).",
  analogy: "Proving you know a secret recipe without revealing it. Each time you sign, you add a large random handful of spices to the secret mixture and show the result, which depends on the message. If a particular batch happens to taste too much like the secret recipe, you throw it away and mix a new one. Over many signatures nobody can work back to the recipe, but anyone can check that each batch could only have come from someone who knows it.",
  useCases: [
    "Signing certificates in public-key infrastructure",
    "Code and firmware signing, including long-lived devices",
    "Authenticating key exchanges in TLS and IKEv2",
    "Document and transaction signatures needing long-term validity",
  ],
  relatedTerms: [
    { slug: "ml-kem", term: "ML-KEM" },
    { slug: "slh-dsa", term: "SLH-DSA" },
    { slug: "fn-dsa", term: "FN-DSA" },
    { slug: "rsa", term: "RSA" },
    { slug: "lattice-based-cryptography", term: "Lattice-Based Cryptography" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "crypto-agility", term: "Crypto Agility" },
  ],
  misconceptions: [
    "Rejection does not mean failure. Restarting the loop is normal; on average ML-DSA-65 runs the loop about 5 times per signature.",
    "Deterministic signing is not required. FIPS 204's default is hedged signing with fresh randomness; the deterministic variant is allowed for signers without a good random source.",
    "ML-DSA and HashML-DSA are not interchangeable. They are domain-separated, so a signature from one does not verify under the other.",
    "Larger signatures are not a sign of weaker design. They come from the lattice structure; ML-DSA-44 signatures are 2,420 bytes against 384 for RSA-3072.",
  ],
  comparison: [
    "ML-DSA vs RSA and ECDSA: quantum-resistant, but much larger signatures and public keys.",
    "ML-DSA vs SLH-DSA: ML-DSA is smaller and faster; SLH-DSA relies only on hash functions, a more conservative assumption.",
    "ML-DSA vs FN-DSA (Falcon): Falcon signatures are about 3–4 times smaller, but its signing uses floating-point arithmetic with 53-bit precision, per the Falcon specification.",
    "ML-DSA vs ML-KEM: same lattice family; ML-DSA authenticates, ML-KEM establishes keys.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Standard", value: "FIPS 204, published 13 August 2024; derived from CRYSTALS-Dilithium" },
    { label: "Construction", value: "Fiat–Shamir with aborts over ℤ₈₃₈₀₄₁₇[X]/(X²⁵⁶ + 1)" },
    { label: "Signature sizes", value: "2,420 / 3,309 / 4,627 bytes (ML-DSA-44 / 65 / 87)" },
    { label: "Public keys", value: "1,312 / 1,952 / 2,592 bytes" },
    { label: "Security categories", value: "2, 3 and 5 (category 1 for ML-DSA-44 if the RBG is below 192-bit strength)" },
  ],
  article: [
    {
      h: "From identification to signature",
      p: [
        "FIPS 204 explains ML-DSA by analogy with Schnorr signatures. In Schnorr's protocol a prover commits to g^r, receives a challenge c and answers s = r − cx; hashing the commitment and message to get c removes the interaction. ML-DSA does the same with lattices: commit to w ≈ Ay for short y, get c from a hash, answer z = y + cs₁, and let the verifier check that z is short and that Az − tc is close to the commitment.",
        "The catch is leakage. Because z = y + cs₁, its distribution is shifted in a direction that depends on the secret. ML-DSA removes the shift by rejection sampling: if any coefficient of z falls outside a narrower range, or if the low-order part of w − cs₂ is too large, the signature attempt is discarded. Only values that would be equally likely for any secret are published.",
        "Practical changes keep sizes manageable. A is generated from a 32-byte seed rather than stored. The public key keeps only the high part t₁ of t. The signature holds a hash c̃ of the rounded commitment w₁ and the message representative μ, the response z, and a hint h that lets the verifier rebuild w₁. Signing μ = H(H(pk) ‖ M′) rather than M gives extra properties beyond plain unforgeability.",
      ],
      formula: ["t = A s₁ + s₂", "z = y + c s₁,   accept only if ‖z‖∞ < γ₁ − β", "verify: c̃ = H(μ ‖ UseHint(h, A z − c t₁·2^d))"],
    },
    {
      h: "Parameter sets",
      p: [
        "The three sets are named by the dimensions (k, ℓ) of the matrix A. FIPS 204 claims categories 2, 3 and 5 for ML-DSA-44, -65 and -87, and NIST IR 8547 adds that ML-DSA-44 drops to category 1 if the random bit generator has less than 192 bits of strength. The private key can be stored as just the 32-byte seed ξ if space matters.",
      ],
      table: {
        head: ["Parameter set", "(k, ℓ)", "Public key (B)", "Private key (B)", "Signature (B)", "Expected repetitions", "Category"],
        rows: [
          ["ML-DSA-44", "(4, 4)", "1,312", "2,560", "2,420", "4.25", "2"],
          ["ML-DSA-65", "(6, 5)", "1,952", "4,032", "3,309", "5.1", "3"],
          ["ML-DSA-87", "(8, 7)", "2,592", "4,896", "4,627", "3.85", "5"],
        ],
        caption: "Values from FIPS 204, Tables 1 and 2.",
      },
    },
    {
      h: "Using ML-DSA",
      p: [
        "FIPS 204 defines hedged signing, where per-signature randomness is mixed with a private seed, as the default, and allows a deterministic variant when no good randomness is available. Both produce valid signatures under the same verification.",
        "HashML-DSA signs a pre-computed hash of the message, for cases where the message is large or hashed elsewhere. NIST IR 8547 notes that the pre-hash digest must provide at least the classical strength of the chosen parameter set. Because ML-DSA and HashML-DSA are domain-separated, systems must agree which one is in use.",
        "NIST IR 8547 deprecates RSA, ECDSA and EdDSA signatures after 2030 and disallows them after 2035; ML-DSA and SLH-DSA are the approved replacements now, with stateful hash-based schemes (LMS, XMSS) for special uses. The policy it cites requires federal high-impact systems to adopt post-quantum signatures by 31 December 2031.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Reproducing the expected repetitions",
      setup: "Approximate the chance that one signing attempt passes the two main checks: every coefficient of z inside γ₁ − β, and every coefficient of LowBits(w − cs₂) inside γ₂ − β. Treat coefficients as independent and uniform: P_z ≈ (1 − β/γ₁)^{256ℓ}, P_r ≈ (1 − β/γ₂)^{256k}.",
      steps: [
        "ML-DSA-44: P_z ≈ (1 − 78/2¹⁷)^{1024} = 0.544; P_r ≈ (1 − 78/95,232)^{1024} = 0.432; 1/(P_z P_r) = 4.26.",
        "ML-DSA-65: P_z ≈ 0.620; P_r ≈ 0.317; expected repetitions 5.10.",
        "ML-DSA-87: P_z ≈ 0.664; P_r ≈ 0.391; expected repetitions 3.85.",
        "FIPS 204 lists 4.25, 5.1 and 3.85.",
      ],
      result: "This simple estimate matches the standard's figures to within 0.01. (QuantumAtlas calculation.)",
    },
    {
      title: "Why rejection hides the secret",
      setup: "One-dimensional toy: y uniform in [−50, 50], challenge c ∈ {−1, 0, 1}, secret shift s·c with s·5 = ±10 (β = 10). Publish z = y + 10sc only if |z| ≤ 40. Run 200,000 trials for each sign of s and measure the correlation E[z·c].",
      steps: [
        "Without rejection: E[z·c] ≈ −6.7 for one secret and +6.7 for the other. The sign of the secret leaks.",
        "With rejection: E[z·c] ≈ 0.00 and 0.12, within sampling noise of zero for both secrets.",
        "Acceptance rate: 0.80 in both cases, matching (2 × 40 + 1)/(2 × 50 + 1) = 0.802.",
        "Accepted z is uniform on [−40, 40] whatever the secret, which is the property ML-DSA needs in every coefficient.",
      ],
      result: "Rejection costs about 20% of attempts here and removes the dependence on the secret. (QuantumAtlas simulation of a toy model.)",
    },
    {
      title: "Signature bytes in a certificate chain",
      setup: "A TLS server typically sends a leaf and an intermediate certificate and signs the handshake. Count 2 public keys plus 3 signatures, and compare with RSA-3072 (384-byte signatures and moduli).",
      steps: [
        "ML-DSA-44: 2 × 1,312 + 3 × 2,420 = 9,884 bytes.",
        "ML-DSA-65: 2 × 1,952 + 3 × 3,309 = 13,831 bytes.",
        "RSA-3072: 2 × 384 + 3 × 384 = 1,920 bytes (ignoring exponents and encoding).",
        "ML-DSA-44 adds about 8 KB per handshake; NIST CSWP 39 uses this size jump (2,420 vs 384 bytes) as its example of transition cost.",
      ],
      result: "Post-quantum signatures add kilobytes, which matters for constrained links and large chains. The 2-keys-plus-3-signatures model is illustrative. (QuantumAtlas calculation.)",
    },
  ],
  practice: [
    { q: "Which earlier submission is ML-DSA derived from?", a: "CRYSTALS-Dilithium." },
    { q: "What is the modulus q in ML-DSA?", a: "8380417 = 2²³ − 2¹³ + 1." },
    { q: "Why does ML-DSA restart the signing loop?", a: "To reject responses whose distribution would depend on the secret key (rejection sampling)." },
    { q: "How large is an ML-DSA-65 signature?", a: "3,309 bytes." },
    { q: "What is HashML-DSA?", a: "A domain-separated variant that signs a pre-computed hash of the message." },
  ],
  tryIt: [
    { label: "SLH-DSA", href: "/dictionary/slh-dsa" },
    { label: "FN-DSA", href: "/dictionary/fn-dsa" },
    { label: "ML-KEM", href: "/dictionary/ml-kem" },
  ],
  sources: [
    {
      label: "NIST FIPS 204, Module-Lattice-Based Digital Signature Standard",
      note: "PDF opened 10 December 2026. Fiat–Shamir with aborts explanation, SUF-CMA goal, hedged and deterministic signing, HashML-DSA, q, Tables 1 and 2 (parameters, repetitions, sizes, categories).",
      href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf",
    },
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. Table 3 categories, ML-DSA-44 RBG note, pre-hash requirement, deprecation of RSA/ECDSA/EdDSA, 31 December 2031 signature deadline for high-impact federal systems.",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "NIST CSWP 39, Considerations for Achieving Crypto Agility",
      note: "PDF opened 10 December 2026. RSA-3072 vs ML-DSA-44 signature size example.",
      href: "https://csrc.nist.gov/pubs/cswp/39/considerations-for-achieving-cryptographic-agility/final",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Repetition estimate from FIPS 204 parameters, toy rejection-sampling simulation (200,000 trials per secret) and certificate-chain byte counts, computed with Python and NumPy on 10 December 2026.",
    },
  ],
};
