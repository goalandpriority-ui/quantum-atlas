import type { DeepProfile } from "../deepTypes";

export const iqm: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Europe's largest quantum raise",
      body: [
        "IQM's September 3, 2025 announcement describes a $320 million (€275 million) Series B, which the company says brought total funding to $600 million and calls the largest Series B in quantum, in Europe and outside the U.S., citing Crunchbase data. It was led by Ten Eleven Ventures, a cybersecurity-focused firm that is IQM's first U.S. investor, with Finnish investor Tesi increasing its commitment. Other investors include Elo Mutual Pension Insurance, Varma Mutual Pension Insurance, strategic investors from Schwarz Group and Winbond Electronics, and the sovereign funds EIC and Bayern Kapital. Goldman Sachs International acted as placement agent. The release does not state a valuation.",
        "IQM says it will use the money to expand its commercial presence, scale data-centre infrastructure and assembly lines globally, grow in the U.S., invest in chip fabrication in Finland, and pursue research toward fault-tolerant quantum computing. The company reports more than 300 employees, headquarters in Finland and a presence in nine other countries.",
      ],
    },
    {
      heading: "Note on the company's public listing",
      body: [
        "This page's sources describe the September 2025 Series B. The company profile above records that IQM later listed on Nasdaq (IQMX, with a listing in Helsinki) in July 2026, so the funding and valuation picture has moved on since the announcement described here. For current financial figures, read the listing documents rather than the 2025 release.",
      ],
    },
    {
      heading: "Selling machines, not only cloud time",
      body: [
        "IQM's commercial model is distinctive: it sells complete superconducting systems for on-premises installation at supercomputing centres and research institutions, in addition to cloud access. The release's sidebar items from 2026 describe an IQM Radiance R3 54-qubit system being deployed for TÜBİTAK in Türkiye and ordered by QAI in South Korea, and a product line called Halocene, aimed at error correction, with an upgrade programme from a 150-qubit system today to a planned system of more than 1,000 qubits, with upgrades described as possible without downtime.",
        "On-premises systems matter because they let national labs integrate quantum processors next to classical supercomputers, which is the hybrid model most commercial and research users expect to need. The release gives no total count of systems sold, so any such figure should be traced to IQM's own statements.",
      ],
    },
    {
      heading: "Roadmap, honestly read",
      body: [
        "The release describes error-corrected systems scaling from thousands to a million qubits, paired with error reduction and correction, but gives no specific year for fault tolerance and no fidelity numbers. A roadmap without dates or error rates is a statement of direction, not a plan that can be checked. To track IQM, look at the published two-qubit gate fidelities on each new system, the qubit counts that actually ship, and whether the Halocene upgrade path delivers the 1,000-plus-qubit system on a stated date.",
        "Compared with IBM and Google, IQM does not publish a similarly detailed public roadmap in the sources I read, and it competes mainly on European sovereignty, on-premises delivery and a manufacturing base in Finland. For European readers, that combination, with public funding behind it, is a significant reason the company matters.",
      ],
      bullets: [
        "Does IQM state a dated fault-tolerance target and publish gate fidelities across its systems?",
        "Does the Halocene programme reach 1,000 qubits and how is quality measured at that size?",
        "Do the Series B funds produce new fabrication capacity in Finland?",
        "How many systems are installed, and which institutions publish results from them?",
      ],
    },
  ],
  refs: [
    { title: "IQM Quantum Computers raises over $300 million in Series B funding round (September 3, 2025)", url: "https://www.businesswire.com/news/home/20250903805636/en/IQM-Quantum-Computers-Raises-over-%24300-Million-in-Series-B-Funding-Round-Led-by-U-S-Investor-Ten-Eleven-Ventures-With-Strong-Support-From-Tesi", publisher: "Business Wire", note: "Source for the funding round, investors, use of funds and roadmap statements." },
    { title: "IQM raises record $320M Series B to cement Europe's place in the quantum computing race", url: "https://tech.eu/2025/09/03/iqm-raises-record-320m-to-cement-europes-place-in-the-quantum-computing-race/", publisher: "Tech.eu", note: "Listed in search results; I did not open it." },
  ],
};
