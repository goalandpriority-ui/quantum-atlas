import type { DeepProfile } from "../deepTypes";

export const insurance: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What KPMG, Lloyd's and QuantumBasel say",
      body: [
        "KPMG's October 2026 paper, developed with Lloyd's of London and QuantumBasel, names four use-case areas for insurers: portfolio and capital optimisation, fraud detection, valuation and pricing with product personalisation, and risk modelling and catastrophe simulation. It expects quantum computing to remain a specialised tool for selected applications. It notes that quantum-enhanced satellite-image classification has been shown on real hardware and could support catastrophe and crop-yield risk assessment. Only the first part of the paper was readable here.",
        "The paper treats the security risk as the immediate one. It warns that harvest-now-decrypt-later attacks are already a risk, with health data especially exposed because of long retention periods, and that blockchain-based products depend on signatures a quantum attack could forge. It recommends post-quantum cryptography as the primary route and quantum key distribution at most as a supplement for specific links.",
      ],
    },
    {
      heading: "Timelines it cites",
      body: [
        "The paper reports that Google, Microsoft and Cloudflare have set 2029 as their post-quantum migration target, that FINMA recommends institutions have a roadmap by mid-2027, and that RSA-2048 break estimates fell from about 20 million noisy qubits (2021) to under one million (2025). Those are the paper's statements, not independently checked here.",
      ],
    },
  ],
  refs: [
    {"title": "Quantum computing: Opportunities and threats for the insurance industry", "url": "https://assets.kpmg.com/content/dam/kpmgsites/ch/pdf/insurance-insights-2026-quantum-computing.pdf.coredownload.inline.pdf", "publisher": "KPMG Insurance Insights (October 2026)", "note": "Opened (first part). Source for every claim in this section."},
    {"title": "NIST announces approval of three post-quantum FIPS", "url": "https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved", "publisher": "NIST CSRC (August 13, 2024)", "note": "Opened. Relevant standards."},
    {"title": "NIST IR 8547, Transition to Post-Quantum Cryptography Standards", "url": "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf", "publisher": "NIST (October 2026)", "note": "Opened. Federal deadlines."},
  ],
};
