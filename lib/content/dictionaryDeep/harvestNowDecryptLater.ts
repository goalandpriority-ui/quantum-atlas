import type { DictionaryTerm } from "../dictionary";

// Arithmetic recomputed on 8 Dec 2026.
export const harvestNowDecryptLater: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The threat in one sentence",
      p: [
        "An adversary records encrypted traffic today and stores it, planning to decrypt it once a quantum computer can break the public-key cryptography that protected it. The danger is not that a quantum computer exists now, but that data captured now may still be sensitive when one does. Anything protected by RSA or elliptic-curve key exchange, including most TLS traffic, VPN sessions and many messaging protocols, is exposed in this way unless the key exchange is replaced with a post-quantum one.",
        "Storage is cheap, and national guidance names the threat directly: the UK National Cyber Security Centre warns of an attacker collecting and storing data today and decrypting it at some point in the future.",
      ],
    },
    {
      h: "Mosca's inequality",
      p: [
        "Michele Mosca framed the timing question with three numbers: x, how long the data must stay secret (its shelf life); y, how long it will take to migrate systems to quantum-safe cryptography; and z, how long until a cryptographically relevant quantum computer exists. If x + y > z, data being protected today will be exposed before its shelf life ends. Nobody knows z, so the inequality is used with a range of estimates, and the practical lesson is that organisations with long-lived data or slow migration should start early.",
      ],
      formula: [
        "risk if  x + y > z",
        "x = shelf life of the data,  y = migration time,  z = time to a capable quantum computer",
      ],
    },
    {
      h: "What is and is not exposed",
      table: {
        head: ["Data or mechanism", "Exposed to harvest-now-decrypt-later?", "Why"],
        rows: [
          ["TLS sessions using RSA or ECDH key exchange", "Yes", "Session keys can be recovered from the recorded handshake"],
          ["TLS with hybrid post-quantum key exchange", "No (if the PQ scheme holds)", "The session key also depends on a quantum-resistant secret"],
          ["Data encrypted with AES-256 under a key that was never sent with RSA/ECC", "Largely no", "Grover gives at most a quadratic speedup"],
          ["Digital signatures", "Not for past data", "Forging a signature later does not reveal past secrets, but signing systems must migrate before forgery becomes possible"],
        ],
      },
    },
    {
      h: "Who should care most",
      list: [
        "Governments and defence: classified data often has a secrecy requirement of decades.",
        "Health records and genetic data: sensitive for a person's lifetime and beyond.",
        "Financial and legal records, trade secrets and long-term contracts.",
        "Infrastructure with long equipment lifetimes (satellites, cars, industrial control) where cryptography cannot easily be updated later.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Applying Mosca's inequality",
      setup: "Health records must stay confidential for x = 25 years. Migration will take y = 5 years. Consider estimates for z of 10, 15 and 30 years.",
      steps: [
        "x + y = 30",
        "z = 10: 30 > 10, records encrypted now are exposed for about 20 years of their shelf life",
        "z = 15: exposed for about 15 years",
        "z = 30: 30 = 30, right at the edge",
      ],
      result: "Under all but the most optimistic estimates, the hospital is already late. Shelf life dominates the decision.",
    },
    {
      title: "Short-lived data",
      setup: "A retail session token is useful for x = 1 day. Migration takes y = 3 years. z = 10 years.",
      steps: [
        "x + y ≈ 3 years < 10",
      ],
      result: "No harvest-now-decrypt-later risk for this data, though the system still needs to migrate before z.",
    },
    {
      title: "How much storage would harvesting need?",
      setup: "An adversary records 1 Gbit/s of targeted encrypted traffic for a year.",
      steps: [
        "10⁹ bits/s × 3.15 × 10⁷ s ≈ 3.2 × 10¹⁶ bits",
        "≈ 3.9 petabytes",
      ],
      result: "Large but well within the means of a national agency, which is why selective long-term storage is considered realistic.",
    },
  ],
  practice: [
    { q: "What does x stand for in Mosca's inequality?", a: "How long the data must remain secret." },
    { q: "Does switching to AES-256 alone stop harvest-now-decrypt-later?", a: "Not if the AES key is exchanged with RSA or ECDH; the key exchange must also be quantum-resistant." },
    { q: "Are past digital signatures at risk from harvesting?", a: "Not in the sense of revealing secrets; the risk for signatures is future forgery." },
    { q: "Why does hybrid key exchange help today?", a: "Recorded traffic stays safe as long as the post-quantum part is unbroken, even if the classical part is later broken." },
    { q: "If x = 2, y = 4 and z = 5 years, is there a risk?", a: "Yes: 6 > 5." },
  ],
  tryIt: [
    { label: "Mosca migration risk calculator", href: "/calculators/mosca-migration-risk-calculator" },
    { label: "Migration Timeline Lab", href: "/migration-timeline-lab" },
    { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" },
    { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
  ],
  sources: [
    { label: "UK National Cyber Security Centre, “Next steps in preparing for post-quantum cryptography” (version 2.0, 14 August 2024)", note: "Opened 12 Dec 2026. Names the risk of an attacker collecting and storing data today and decrypting it at some point in the future.", href: "https://www.ncsc.gov.uk/whitepaper/next-steps-preparing-for-post-quantum-cryptography" },
    { label: "M. Mosca, “Cybersecurity in an era with quantum computers: will we be ready?” IEEE Security & Privacy (2018)", note: "Mosca's inequality.", href: "/research/mosca-cybersecurity-quantum-computers-2018" },
    { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits” (2025)", note: "Resource estimate relevant to z.", href: "/research/gidney-rsa-million-qubits-2025" },
    { label: "QuantumAtlas worked-example check", note: "Arithmetic recomputed on 8 December 2026." },
  ],
};
