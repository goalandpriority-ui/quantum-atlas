import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with Python on 10 Dec 2026.
export const cryptoAgility: DictionaryTerm = {
  slug: "crypto-agility",
  term: "Crypto Agility",
  shortDefinition: "The ability to replace cryptographic algorithms in protocols, software, hardware and whole organisations without breaking security or operations. NIST's white paper CSWP 39 treats it at three levels: systems that can adopt new algorithms and stop using vulnerable ones, protocols that stay interoperable while algorithms change, and enterprises that can migrate quickly. The post-quantum transition, which replaces every public-key algorithm at once, is the reason it now gets so much attention.",
  category: "Cryptography & Communication",
  definition: "Cryptographic algorithms used to be chosen once and expected to last a system's lifetime. History says otherwise. NIST's white paper CSWP 39, 'Considerations for Achieving Crypto Agility' (December 2025, updated June 2026), recounts several transitions: DES gave way to Triple DES and then AES, standardised in 2001, yet Triple DES stayed in use until NIST disallowed it in 2024, 23 years later; SHA-1 was found weaker than expected in 2005, NIST urged agencies to stop relying on SHA-1 signatures by the end of 2010, and still recommends a complete move away from SHA-1 by the end of 2030; RSA's minimum modulus rose from 1024 bits in 2000 to 2048 bits in 2013. Each transition was slow because algorithms were hard-wired into code, devices and protocols. Crypto agility is the set of design choices and organisational practices that make the next transition faster: algorithm identifiers in protocols, cryptographic APIs that hide the algorithm from the application, hardware sized for future key lengths, gateways around legacy systems, and an inventory of where cryptography is used. The post-quantum transition makes this urgent because, as CSWP 39 notes, all public-key algorithms need replacing rather than a single one, and the replacements are larger: an ML-DSA-44 signature is 2,420 bytes, against 384 bytes for RSA-3072 at about the same classical strength. NIST IR 8547 sets the timetable, deprecating quantum-vulnerable public-key algorithms after 2030 and disallowing them after 2035, and calls for long-term cryptographic agility to be built into infrastructure. Agility has costs too: supporting many algorithms adds complexity and can open downgrade attacks if negotiation is not protected.",
  technicalDefinition: "CSWP 39's working definition: crypto agility describes the capabilities needed to replace and adapt cryptographic algorithms in protocols, applications, software, hardware, firmware and infrastructures while preserving security and ongoing operations. Protocol mechanisms: explicit algorithm identifiers (per-algorithm as in IKEv2, or cipher-suite identifiers as in TLS 1.3), version numbers, authenticated negotiation to prevent downgrade, and hybrid modes. Implementation mechanisms: crypto APIs in libraries and operating-system kernels, service meshes in cloud environments, crypto gateways ('bump-in-the-wire') for legacy systems, and hardware headroom. Organisational mechanisms: a crypto agility strategic plan with governance, cryptographic inventory, gap analysis of management tools, a prioritised list of assets, implementation and continuous monitoring.",
  analogy: "A building wired with standard sockets instead of appliances soldered to the mains. When a better appliance arrives, you unplug the old one and plug in the new; the wiring does not change. Crypto agility is the standard socket for algorithms: the application asks for 'a signature' or 'a key exchange', and the algorithm behind it can change.",
  useCases: [
    "Planning the migration from RSA, ECDH and ECDSA to ML-KEM, ML-DSA and SLH-DSA",
    "Designing protocols with algorithm identifiers and room for larger keys",
    "Building cryptographic inventories to find quantum-vulnerable algorithms",
    "Wrapping legacy systems with crypto gateways when their code cannot change",
  ],
  relatedTerms: [
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "hybrid-key-exchange", term: "Hybrid Key Exchange" },
    { slug: "ml-kem", term: "ML-KEM" },
    { slug: "ml-dsa", term: "ML-DSA" },
    { slug: "rsa", term: "RSA" },
    { slug: "harvest-now-decrypt-later", term: "Harvest Now, Decrypt Later" },
    { slug: "cryptographically-relevant-quantum-computer", term: "Cryptographically Relevant Quantum Computer" },
  ],
  misconceptions: [
    "Crypto agility is not only a software switch. CSWP 39 covers protocols, hardware, supply chains and organisational governance.",
    "Supporting more algorithms is not automatically more agile. Each extra option adds complexity and, if negotiation is unprotected, a possible downgrade path.",
    "The post-quantum migration will not be the last. CSWP 39 states it will certainly not be the last transition required.",
    "Agility is not achieved by buying a product. It depends on inventories, design choices and governance built up over time.",
  ],
  comparison: [
    "Crypto agility vs post-quantum migration: the migration is one transition; agility is the capability that makes this and future transitions manageable.",
    "Algorithm identifiers vs cipher suites: IKEv2 mostly negotiates each algorithm separately; TLS 1.3 negotiates cipher suites. CSWP 39 says both work if used consistently.",
    "Hybrid deployment vs direct switch: hybrids hedge against new-algorithm weaknesses but may force a second transition later.",
    "Crypto API vs hard-coded calls: an API hides algorithm choice from the application; hard-coded calls need code changes for every transition.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Main NIST reference", value: "CSWP 39, Considerations for Achieving Crypto Agility (19 Dec 2025, updated 29 Jun 2026)" },
    { label: "Triple DES → AES", value: "AES standardised 2001; Triple DES disallowed 2024: 23 years" },
    { label: "SHA-1", value: "Weakness found 2005; full transition recommended by end of 2030" },
    { label: "RSA modulus minimum", value: "1024 bits (2000) → 2048 bits (2013)" },
    { label: "PQC deadline", value: "Quantum-vulnerable public-key algorithms deprecated after 2030, disallowed after 2035 (NIST IR 8547)" },
  ],
  article: [
    {
      h: "Lessons from past transitions",
      p: [
        "CSWP 39 opens with history because each past transition exposed a different obstacle. Duration: Triple DES was introduced in 1999 as a stopgap for DES's 56-bit key, AES followed in 2001, and Triple DES was finally disallowed in 2024. Compatibility: SHA-1's weakness was known from 2005, but its use for entity authentication inside protocols such as TLS had to be allowed in some cases for interoperability, stretching the transition out. Parameter growth: RSA signatures needed at least 1024-bit moduli in FIPS 186-2 (2000) and 2048 bits from 2013, and devices with a fixed key size had to be replaced rather than updated.",
        "The post-quantum transition combines all three problems at a larger scale. Every public-key algorithm in use, for key establishment and signatures, needs replacing. The replacements are bigger, which can overflow fixed-size fields and buffers and slow constrained links. And the systems involved include long-lived hardware, firmware and embedded devices.",
      ],
      table: {
        head: ["Transition", "Key dates", "Lesson in CSWP 39"],
        rows: [
          ["DES → Triple DES → AES", "Triple DES 1999; AES 2001; Triple DES disallowed 2024", "Transitions take decades"],
          ["SHA-1 → stronger hash functions", "Weakness 2005; signatures by end of 2010; full move by end of 2030", "Backward compatibility prolongs use"],
          ["RSA 1024 → 2048 bits", "FIPS 186-2 (2000); 2048 bits from 2013", "Fixed key sizes force hardware replacement"],
          ["Quantum-vulnerable → PQC", "FIPS 203–205 in 2024; deprecated after 2030; disallowed after 2035", "All public-key algorithms change at once"],
        ],
        caption: "Dates from NIST CSWP 39 and NIST IR 8547.",
      },
    },
    {
      h: "Agility in protocols and code",
      p: [
        "A protocol must be able to say which algorithm it is using. CSWP 39 contrasts explicit identifiers with protocol version numbers: when no identifier exists, adding an algorithm needs a new protocol version, which takes a standards body much more effort. IKEv2 negotiates each algorithm with its own identifier; TLS 1.3 uses cipher-suite identifiers. Negotiation itself must be authenticated, otherwise an attacker can push both sides to the weakest option they share.",
        "In software, the main tool is an API that separates 'what' from 'which': the application asks for a signature, and configuration chooses the algorithm. CSWP 39 discusses APIs in libraries and operating-system kernels, service meshes that move cryptography out of application code in cloud environments, and hardware that may need new accelerators. For legacy systems whose cryptography cannot be changed, it describes a crypto gateway that performs modern cryptography in front of the old system.",
        "Hybrid modes are a transitional form of agility. CSWP 39 shows paths from traditional to post-quantum algorithms either directly or through a hybrid of the two, and notes that hybrids may lead to a second transition when the traditional part is disallowed, unless its overhead is small enough to keep.",
      ],
    },
    {
      h: "Agility in organisations",
      p: [
        "CSWP 39 proposes a strategic plan for managing an organisation's cryptographic risk. Its steps include assigning governance and a responsible official; inventorying cryptography across code, libraries, hardware, firmware, protocols and services; finding gaps in asset, configuration and vulnerability tools and adding automated discovery of algorithms and key lengths; building a prioritised list of assets with a policy-informed risk assessment; and implementing changes, with compensating controls where assets are not agile enough.",
        "NIST IR 8547 gives the outer deadlines: quantum-vulnerable public-key algorithms are deprecated after 2030 and disallowed after 2035, and it says application-specific guidance may require quantum-resistant key establishment earlier because of harvest-now-decrypt-later risk. The policy it cites requires the US government's most sensitive systems to adopt post-quantum key establishment by 31 December 2030 and signatures by 31 December 2031. An inventory is the first step towards knowing which systems meet those dates.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How long transitions have taken",
      setup: "Using CSWP 39's dates, measure each transition from the arrival of the replacement (or the first warning) to its final end.",
      steps: [
        "AES (2001) to Triple DES disallowed (2024): 23 years.",
        "SHA-1 weakness (2005) to recommended full transition (end of 2030): about 25 years.",
        "RSA 1024-bit minimum (2000) to 2048-bit minimum (2013): 13 years for one parameter change.",
        "PQC: FIPS 203–205 (2024) to disallowance of quantum-vulnerable algorithms (after 2035): about 11 years, for a much larger change.",
      ],
      result: "The planned PQC transition is about half as long as the Triple DES or SHA-1 transitions while touching every public-key algorithm, which is the case for building agility now. (QuantumAtlas arithmetic on NIST dates.)",
    },
    {
      title: "Will the new signature fit?",
      setup: "An illustrative protocol stores a signature in a field with a 1-byte length (≤ 255 bytes) or a 2-byte length (≤ 65,535 bytes). Check which signatures fit.",
      steps: [
        "RSA-3072: 384 bytes: needs the 2-byte field.",
        "ML-DSA-44: 2,420 bytes; ML-DSA-87: 4,627 bytes: fit the 2-byte field.",
        "SLH-DSA-256f: 49,856 bytes: fits the 2-byte field, with only 24% headroom.",
        "Growth from RSA-3072 to ML-DSA-44: 2,420/384 = 6.3×, the example CSWP 39 uses; to SLH-DSA-256f: 130×.",
      ],
      result: "Sizing fields and buffers with headroom is a concrete agility decision; the field sizes here are illustrative, the signature sizes come from FIPS 204 and 205. (QuantumAtlas calculation.)",
    },
    {
      title: "Ordering a migration by deadline",
      setup: "Illustrative inventory of four systems (December 2026), each with an estimated migration time: A, VPN handling data that must stay secret 15 years (2 years to migrate); B, internal web app (1 year); C, firmware signing for devices in the field until 2040 (4 years); D, archived signatures verified occasionally (1 year).",
      steps: [
        "Years until the general deprecation (after 2030): 4; until disallowance (after 2035): 9.",
        "A: data recorded today must stay secret until 2041, past any plausible deadline; harvest-now-decrypt-later makes it first, starting now.",
        "C: devices live until 2040 and migration takes 4 years; starting in 2027 finishes around 2031, just after deprecation: second.",
        "B and D: 1-year migrations can follow; D's old signatures fall under 'legacy use' (verifying already-protected data), which NIST IR 8547's definitions allow.",
      ],
      result: "Order A, C, B, D. Inventory and migration-time estimates, not algorithm choice, drive the plan. (QuantumAtlas illustrative example; the dates and 'legacy use' definition come from NIST IR 8547.)",
    },
  ],
  practice: [
    { q: "How long did the move from Triple DES to AES take, according to CSWP 39?", a: "23 years, from AES in 2001 to Triple DES being disallowed in 2024." },
    { q: "Why does an explicit algorithm identifier help agility?", a: "Without one, adding an algorithm requires a new protocol version, which takes much more standards effort." },
    { q: "What is a crypto gateway?", a: "A component placed in front of a legacy system to perform modern cryptography outside it, when the system's own cryptography cannot be changed." },
    { q: "Why is the post-quantum transition larger than earlier ones?", a: "All public-key algorithms need replacing, not one, and the replacements are larger." },
    { q: "What does NIST IR 8547 do after 2030 and after 2035?", a: "Deprecates quantum-vulnerable public-key algorithms after 2030 and disallows them after 2035." },
  ],
  tryIt: [
    { label: "Hybrid key exchange", href: "/dictionary/hybrid-key-exchange" },
    { label: "Post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    { label: "Harvest now, decrypt later", href: "/dictionary/harvest-now-decrypt-later" },
  ],
  sources: [
    {
      label: "NIST CSWP 39, Considerations for Achieving Crypto Agility",
      note: "Publication page and PDF opened 10 December 2026. Definitions at system, protocol and enterprise level; DES/Triple DES/AES, SHA-1 and RSA histories; ML-DSA vs RSA-3072 size; algorithm identifiers; hybrid paths; crypto APIs and gateways; strategic plan.",
      href: "https://csrc.nist.gov/pubs/cswp/39/considerations-for-achieving-cryptographic-agility/final",
    },
    {
      label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (October 2026)",
      note: "PDF opened 10 December 2026. Deprecation after 2030 and disallowance after 2035, legacy-use definition, federal deadlines of 31 December 2030 and 2031, need for long-term crypto agility.",
      href: "https://csrc.nist.gov/pubs/ir/8547/final",
    },
    {
      label: "NIST FIPS 204 and FIPS 205",
      note: "PDFs opened 10 December 2026. ML-DSA and SLH-DSA signature sizes used in the field-size example.",
      href: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Transition durations, field-size check and an illustrative migration ordering, computed on 10 December 2026. The four systems in the last example are invented for illustration.",
    },
  ],
};
