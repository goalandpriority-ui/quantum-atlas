import type { DeepProfile } from "../deepTypes";

export const governmentPublicSector: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Legislation in progress",
      body: [
        "S. 3597, the National Quantum Initiative Reauthorization Act of 2026, was introduced January 8, 2026 with several Senate sponsors and referred to the Senate Commerce Committee. The introduced text reauthorises and amends the National Quantum Initiative Act, adds supply-chain, workforce and international-cooperation activities, authorises $85 million per fiscal year for NIST post-quantum cryptography work for fiscal years 2026 to 2030, and sets a sunset of December 30, 2034. It had not passed either chamber in the version opened, and only the first sixteen sections were readable, so verify the current status.",
      ],
    },
    {
      heading: "Migration deadlines for agencies",
      body: [
        "NIST IR 8547 says quantum-vulnerable algorithms will be deprecated after 2030 and disallowed after 2035, and says Executive Order 14412 and OMB M-26-15 set earlier deadlines for prioritised federal systems (key establishment by December 31, 2030; signatures by December 31, 2031). The order and memorandum were not opened here. The UK NCSC's equivalent milestones are 2028, 2031 and 2035.",
        "On funding, McKinsey reports that public sources provided one-third of quantum start-up investment in 2024 and 3% in 2025, and DARPA's Quantum Benchmarking Initiative judges whether any approach reaches utility scale by 2033.",
      ],
    },
  ],
  refs: [
    {"title": "National Quantum Initiative Reauthorization Act of 2026 (S. 3597), introduced text", "url": "https://www.congress.gov/119/bills/s3597/BILLS-119s3597is.htm", "publisher": "Congress.gov", "note": "Opened (partly visible). Introduced text only."},
    {"title": "NIST IR 8547, Transition to Post-Quantum Cryptography Standards", "url": "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf", "publisher": "NIST (October 2026)", "note": "Opened."},
    {"title": "Timelines for migration to post-quantum cryptography", "url": "https://ncsc.gov.uk/guidance/pqc-migration-timelines", "publisher": "UK NCSC", "note": "Opened."},
    {"title": "Four more teams enter the Quantum Benchmarking Initiative final stage", "url": "https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage", "publisher": "DARPA (October 7, 2026)", "note": "Opened."},
    {"title": "McKinsey Quantum Technology Monitor 2026: A commercial tipping point", "url": "https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point", "publisher": "McKinsey & Company", "note": "Opened."},
  ],
};
