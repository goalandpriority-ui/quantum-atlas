import type { DeepProfile } from "../deepTypes";

export const cybersecurity: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The standards that already exist",
      body: [
        "On August 13, 2024, NIST announced approval of three post-quantum standards. FIPS 203 is a module-lattice key-encapsulation standard derived from CRYSTALS-KYBER and is used for key establishment. FIPS 204 is a module-lattice digital signature standard derived from CRYSTALS-Dilithium. FIPS 205 is a stateless hash-based digital signature standard derived from SPHINCS+. NIST's page also says a further FIPS, for a signature algorithm derived from FALCON, was in development as an additional alternative.",
        "These are ordinary software algorithms that run on today's classical computers. That is the main point for cybersecurity teams: migrating to them does not require owning a quantum computer.",
      ],
    },
    {
      heading: "The deadlines governments and NIST have set",
      body: [
        "NIST IR 8547, approved by NIST's editorial review board on October 21, 2026, says quantum-vulnerable algorithms such as RSA, ECDSA, EdDSA and finite-field and elliptic-curve Diffie-Hellman will be deprecated after 2030 and disallowed after 2035. The document also says Executive Order 14412 and OMB memorandum M-26-15 set earlier deadlines for high-value and prioritised federal systems: key establishment by December 31, 2030 and signatures by December 31, 2031. This page did not open that order or memorandum, so check them directly.",
        "The UK NCSC gives a three-step timeline: by 2028 define migration goals, run a full discovery exercise and build an initial plan; by 2031 carry out the highest-priority migration and refine the plan; by 2035 complete migration of all systems, services and products. NCSC estimates each of the first two stages takes large organisations two to three years.",
      ],
      bullets: [
        "NIST: deprecated after 2030, disallowed after 2035 for the listed quantum-vulnerable algorithms.",
        "NIST, for prioritised federal systems as the document states: key establishment by end of 2030, signatures by end of 2031.",
        "NCSC: 2028 plan, 2031 priority migration, 2035 complete.",
      ],
    },
  ],
  refs: [
    {"title": "NIST announces approval of three post-quantum FIPS", "url": "https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved", "publisher": "NIST CSRC (August 13, 2024)", "note": "Opened. Source for FIPS 203, 204 and 205."},
    {"title": "NIST IR 8547, Transition to Post-Quantum Cryptography Standards", "url": "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf", "publisher": "NIST (October 2026)", "note": "Opened. Source for the deprecation and disallowance dates and the executive deadlines as the document reports them."},
    {"title": "Timelines for migration to post-quantum cryptography", "url": "https://ncsc.gov.uk/guidance/pqc-migration-timelines", "publisher": "UK NCSC", "note": "Opened. Source for the 2028, 2031 and 2035 milestones."},
  ],
};
