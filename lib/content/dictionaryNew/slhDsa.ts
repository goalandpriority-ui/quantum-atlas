import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python on 10 Dec 2026.
export const slhDsa: DictionaryTerm = {
  slug: "slh-dsa",
  term: "SLH-DSA (FIPS 205)",
  shortDefinition: "The Stateless Hash-Based Digital Signature Algorithm standardised by NIST in FIPS 205 (August 2024), based on SPHINCS+. Its security rests only on properties of hash functions, the most conservative assumption among NIST's post-quantum signatures. The price is size and speed: signatures range from 7,856 to 49,856 bytes across the 12 parameter sets, while public keys are only 32 to 64 bytes.",
  category: "Cryptography & Communication",
  definition: "Hash-based signatures need nothing beyond a good hash function. Their difficulty is state: a one-time signature key must not sign twice, so stateful schemes such as LMS and XMSS (NIST SP 800-208) must keep track of which one-time keys are spent. SLH-DSA removes that state. FIPS 205 describes it as a very large set of key pairs for FORS (forest of random subsets), a few-time scheme that tolerates a handful of uses. To sign, SLH-DSA computes a randomised hash of the message, uses part of the digest to pick one FORS key pseudorandomly, and signs the rest of the digest with it. The FORS public key is then authenticated by a hypertree: d layers of XMSS Merkle trees whose leaves are WOTS+ one-time keys, each layer signing the roots of the layer below, up to a single root in the public key. Because the FORS key is chosen at random from 2^h possibilities, with h between 63 and 68, the chance of reusing one too often stays negligible for up to 2⁶⁴ signatures per key pair, the limit FIPS 205's parameter sets are designed for. SLH-DSA comes in 12 parameter sets: SHA2 or SHAKE hashing, security levels 128, 192 or 256, and 's' (small) or 'f' (fast) variants trading signature size against signing time. It was published on 13 August 2024 with FIPS 203 and 204, and NIST IR 8547 lists it, with ML-DSA, as an approved post-quantum signature algorithm.",
  technicalDefinition: "Parameters: n (hash output bytes), h (total hypertree height), d (layers), h′ = h/d (XMSS tree height), a and k (FORS: k trees of height a), lg_w = 4 (Winternitz w = 16), len = 2n + 3 WOTS+ chains, m (digest bytes). Signature size = n·(1 + k(a + 1) + h + d·len) bytes: randomiser R (n), FORS signature k(a + 1)·n, hypertree signature (h + d·len)·n. Public key (PK.seed, PK.root), 2n bytes; private key adds SK.seed and SK.prf, 4n bytes. Example: SLH-DSA-SHA2-128s has n = 16, h = 63, d = 7, h′ = 9, a = 12, k = 14, m = 30, giving 7,856-byte signatures and category 1.",
  analogy: "A huge book of single-use seals, each stamped with a serial number derived from the message, with a chain of certificates proving every seal belongs to you. Because the book holds 2⁶³ or more seals and the choice is effectively random, you never need to cross off used ones; the chance of picking the same seal often enough to matter is negligible. Checking a signature means following the chain of certificates from the chosen seal up to your one published master stamp.",
  useCases: [
    "Long-lived roots of trust where a conservative assumption matters more than size",
    "Firmware and software signing where signatures are verified often but produced rarely",
    "A hedge against unexpected weaknesses in lattice-based signatures",
    "Archival and legal signatures that must stay valid for decades",
  ],
  relatedTerms: [
    { slug: "ml-dsa", term: "ML-DSA" },
    { slug: "fn-dsa", term: "FN-DSA" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "grovers-algorithm", term: "Grover's Algorithm" },
    { slug: "crypto-agility", term: "Crypto Agility" },
    { slug: "rsa", term: "RSA" },
    { slug: "ml-kem", term: "ML-KEM" },
  ],
  misconceptions: [
    "Stateless does not mean unlimited. FIPS 205's parameter sets are designed for up to 2⁶⁴ signatures per key pair; SP 800-230 adds sets with lower limits.",
    "Hash-based does not mean small. Public keys are tiny (32–64 bytes) but signatures are 7.8 to 49.9 kilobytes.",
    "SLH-DSA is not the same as LMS or XMSS. Those are stateful hash-based schemes in SP 800-208 that require careful state management.",
    "The 'f' variants are not less secure than the 's' variants. They trade larger signatures for faster signing at the same security category.",
  ],
  comparison: [
    "SLH-DSA vs ML-DSA: SLH-DSA relies only on hash functions; ML-DSA relies on lattice problems but has signatures 3–20 times smaller.",
    "SLH-DSA vs LMS/XMSS: all are hash-based; SLH-DSA needs no state, at the cost of larger signatures.",
    "'s' vs 'f' parameter sets: 's' minimises signature size (e.g. 7,856 bytes at level 128), 'f' minimises signing time (17,088 bytes).",
    "SLH-DSA vs RSA: RSA-3072 has 384-byte signatures but falls to Shor's algorithm; SLH-DSA's hash-based security faces only generic quantum speed-ups.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Standard", value: "FIPS 205, published 13 August 2024; based on SPHINCS+" },
    { label: "Building blocks", value: "FORS few-time signatures, XMSS trees of WOTS+ keys, hypertree of d layers" },
    { label: "Parameter sets", value: "12: SHA2 or SHAKE × levels 128/192/256 × 's' or 'f'" },
    { label: "Signature sizes", value: "7,856 B (128s) to 49,856 B (256f); public keys 32–64 B" },
    { label: "Usage limit", value: "Designed for up to 2⁶⁴ signatures per key pair" },
  ],
  article: [
    {
      h: "Three layers of hash-based signatures",
      p: [
        "WOTS+ is a one-time signature. The private key is a set of random strings; the public key is each string hashed w − 1 = 15 times. To sign, the message digest is split into base-16 digits and each digit tells how many times to hash the matching secret. The verifier hashes the rest of the way and compares with the public key. A checksum stops an attacker from simply hashing further. With n-byte hashes there are len = 2n + 3 chains.",
        "XMSS turns 2^{h′} WOTS+ keys into one many-time key: their public keys are the leaves of a Merkle tree, and the root is the XMSS public key. A signature is a WOTS+ signature plus the h′ sibling hashes needed to recompute the root. The hypertree stacks d layers of XMSS trees, each signing the roots below, so the bottom layer holds 2^h WOTS+ keys in total.",
        "FORS sits at the bottom and signs the message itself. It consists of k Merkle trees of height a; part of the digest picks one leaf in each tree, and the signature reveals those leaves with their authentication paths. Unlike WOTS+, FORS stays secure for a few signatures with the same key, which is what lets SLH-DSA choose keys at random instead of keeping state.",
      ],
      formula: ["sig bytes = n · (1 + k(a + 1) + h + d · len),   len = 2n + 3", "WOTS+: pk_i = H^{15}(sk_i),  σ_i = H^{b_i}(sk_i)"],
    },
    {
      h: "Choosing a parameter set",
      p: [
        "FIPS 205 gives 12 sets in a 3 × 2 × 2 grid. The hash family is SHA2 or SHAKE. The security level sets n = 16, 24 or 32 bytes and claims category 1, 3 or 5. The 's' sets use few, tall hypertree layers and large FORS trees for smaller signatures; the 'f' sets use more, shorter layers for faster signing but larger signatures.",
        "The signer has to rebuild the FORS trees and one XMSS tree per hypertree layer, while the verifier only follows authentication paths; signing therefore does far more hashing than verification. That asymmetry suits things signed rarely and checked often, such as firmware images and root certificates, better than high-volume handshakes.",
      ],
      table: {
        head: ["Set (SHA2 or SHAKE)", "n", "h", "d", "a", "k", "Public key (B)", "Signature (B)", "Category"],
        rows: [
          ["128s", "16", "63", "7", "12", "14", "32", "7,856", "1"],
          ["128f", "16", "66", "22", "6", "33", "32", "17,088", "1"],
          ["192s", "24", "63", "7", "14", "17", "48", "16,224", "3"],
          ["192f", "24", "66", "22", "8", "33", "48", "35,664", "3"],
          ["256s", "32", "64", "8", "14", "22", "64", "29,792", "5"],
          ["256f", "32", "68", "17", "9", "35", "64", "49,856", "5"],
        ],
        caption: "Values from FIPS 205, Table 2. Each row applies to both the SHA2 and SHAKE versions.",
      },
    },
    {
      h: "Why hashes are a conservative choice",
      p: [
        "SLH-DSA's security reduces to properties of its hash functions such as resistance to finding preimages. The best known quantum attack on such properties is Grover-type search, which gives at most a square-root speed-up and can be countered with longer outputs. No structured mathematical problem like factoring or lattices is involved, so SLH-DSA does not share a failure mode with the lattice-based ML-DSA.",
        "FIPS 205 notes it differs in details from the final SPHINCS+ submission (listed in its Appendix A). NIST IR 8547 places SLH-DSA alongside ML-DSA in its table of approved post-quantum signatures and adds that its pre-hash variant must use a digest at least as strong as the parameter set.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Rebuilding every signature size from the formula",
      setup: "Use sig = n(1 + k(a + 1) + h + d·len) with len = 2n + 3 and the FIPS 205 parameters.",
      steps: [
        "128s: n = 16, len = 35: 16 × (1 + 14 × 13 + 63 + 7 × 35) = 16 × 491 = 7,856.",
        "128f: 16 × (1 + 33 × 7 + 66 + 22 × 35) = 16 × 1,068 = 17,088.",
        "192s: 24 × (1 + 17 × 15 + 63 + 7 × 51) = 24 × 676 = 16,224; 192f: 35,664.",
        "256s: 32 × (1 + 22 × 15 + 64 + 8 × 67) = 32 × 931 = 29,792; 256f: 49,856.",
        "All six match FIPS 205's Table 2 exactly.",
      ],
      result: "For 128s, the hypertree's WOTS+ signatures take 7 × 35 × 16 = 3,920 bytes, half the signature. (QuantumAtlas calculation.)",
    },
    {
      title: "A WOTS+ chain by hand",
      setup: "Model one chain with SHA-256 truncated to 16 bytes and w = 16. The public value is the secret hashed 15 times. Sign the digit 9 and verify.",
      steps: [
        "Signature value σ = H⁹(sk).",
        "Verifier hashes σ another 15 − 9 = 6 times.",
        "Result equals H¹⁵(sk) = pk: verification succeeds.",
        "An attacker who sees σ can compute H¹⁰(sk) and sign digit 10, but not digit 8. The WOTS+ checksum digits move the other way, so raising message digits forces lowering checksum digits, which needs a preimage.",
      ],
      result: "Verification succeeds in the simulation. This is a simplified chain without FIPS 205's addresses and masks. (QuantumAtlas calculation.)",
    },
    {
      title: "How many keys sit behind one public key?",
      setup: "For SLH-DSA-128s: h = 63 hypertree leaves, FORS with k = 14 trees of 2¹² leaves each.",
      steps: [
        "FORS key pairs: 2⁶³ ≈ 9.2 × 10¹⁸, one per hypertree leaf.",
        "Leaves per FORS key: 14 × 4,096 = 57,344 secret values.",
        "The design target is 2⁶⁴ signatures, so on average each FORS key would be used about twice at the limit, the few-time use FORS is built to tolerate.",
        "None of these keys are stored: they are regenerated on demand from the 16-byte SK.seed.",
      ],
      result: "A 64-byte private key stands for about 10¹⁹ few-time keys, which is what removes the need for state. (QuantumAtlas arithmetic.)",
    },
  ],
  practice: [
    { q: "Which submission is SLH-DSA based on?", a: "SPHINCS+." },
    { q: "What are SLH-DSA's three component schemes?", a: "FORS (few-time), XMSS (multi-time Merkle trees) and WOTS+ (one-time)." },
    { q: "How large is an SLH-DSA-128s signature?", a: "7,856 bytes." },
    { q: "What does the 'f' in 128f mean?", a: "Fast signing, at the cost of a larger signature." },
    { q: "Why does SLH-DSA not need to remember which keys it used?", a: "It picks a FORS key pseudorandomly from about 2⁶³ or more, and FORS tolerates the rare repeat." },
  ],
  tryIt: [
    { label: "ML-DSA", href: "/dictionary/ml-dsa" },
    { label: "FN-DSA", href: "/dictionary/fn-dsa" },
    { label: "Grover's algorithm", href: "/dictionary/grovers-algorithm" },
  ],
  sources: [
    {
      label: "NIST FIPS 205, Stateless Hash-Based Digital Signature Standard",
      note: "PDF opened 10 December 2026. Overview of FORS, XMSS, WOTS+ and the hypertree, key formats, Table 2 parameters and sizes, 2⁶⁴ signature limit, SP 800-230 note, Appendix A on SPHINCS+ differences.",
      href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf",
    },
    {
      label: "NIST Post-Quantum Cryptography project page",
      note: "Official page opened 10 December 2026. FIPS 205 published 13 August 2024, derived from SPHINCS+.",
      href: "https://csrc.nist.gov/projects/post-quantum-cryptography",
    },
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. SLH-DSA in the approved signature table, stateful LMS/XMSS in SP 800-208, pre-hash requirement.",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Signature-size formula checked against all six size rows, a WOTS+ chain with truncated SHA-256 and key-count arithmetic, computed with Python on 10 December 2026.",
    },
  ],
};
