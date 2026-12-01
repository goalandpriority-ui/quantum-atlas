import type { DeepProfile } from "../deepTypes";

export const quantinuum: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Quantinuum becomes a public company",
      body: [
        "Quantinuum's SEC prospectus (Form 424B4) is a rare thing in quantum computing: an audited, legally reviewed description of a quantum company's technology, customers, finances and risks. It shows an initial public offering of 28,000,000 shares of Class A common stock at $60.00 per share, a gross offering of $1,680,000,000, on the Nasdaq Global Market under the symbol QNT. The prospectus is dated June 3, 2026, and the underwriters hold an option on 4,200,000 additional shares.",
        "The filing also restates how the company is structured. Quantinuum was formed in 2021 through the combination of Honeywell Quantum Solutions and Cambridge Quantum, and the prospectus describes it as a controlled affiliate of Honeywell. The excerpt I read did not state Honeywell's exact ownership percentage, so read the full document if that matters to you. This page describes the company; it is not investment advice.",
      ],
    },
    {
      heading: "What the prospectus says about the technology",
      body: [
        "The prospectus describes Helios as a 98-physical-qubit trapped-ion system with a two-qubit gate fidelity of 99.921 percent as of December 31, 2025. It states that Helios supports 48 logical qubits, which the filing describes as four times its predecessor H2, at a physical-to-logical ratio of 2 to 1. Ratios that low are possible only because the physical error rates are low, and they come from specific, small error-detecting or error-correcting codes. A ratio like this is not directly comparable to the hundreds-to-one overhead of surface-code estimates, so always check which code and which task a logical-qubit count refers to.",
        "The roadmap in the filing has two further systems. Sol, expected in 2027, targets approximately 100 logical qubits at 99.999 percent logical fidelity. Apollo, targeted for 2029, aims for hundreds of logical qubits at 99.99999999 percent logical fidelity. These are targets in a legal document, which means the company also had to list reasons they might not be met.",
      ],
      bullets: [
        "Helios: 98 physical qubits, 99.921% two-qubit gate fidelity (as of December 31, 2025), 48 logical qubits, 2:1 physical-to-logical ratio.",
        "Sol (expected 2027): about 100 logical qubits, 99.999% logical fidelity.",
        "Apollo (targeted 2029): hundreds of logical qubits, 99.99999999% logical fidelity.",
      ],
    },
    {
      heading: "The financial picture",
      body: [
        "The prospectus gives revenue and net loss figures that put the commercial state of the industry in perspective. Net revenue was $23.0 million in fiscal 2024 and $30.9 million in fiscal 2025, with net losses of $144.1 million and $192.6 million. In the first quarter of 2026, net revenue was $5.2 million against a net loss of $136.6 million, compared with $19.1 million of revenue and a $30.5 million loss in the first quarter of 2025.",
        "Two points about those numbers. First, quarterly revenue in this sector is lumpy, because it depends on a small number of large contracts and system sales, so one quarter can fall sharply without signalling a trend. Second, losses far exceed revenue, which is normal for a company building a technology that has not yet reached large-scale commercial use, but it explains why the IPO proceeds matter. Anyone reading a quantum company's claims about commercial traction should compare them with figures like these.",
      ],
    },
    {
      heading: "Customers, partners and government support",
      body: [
        "The prospectus names customers across industries: JPMorgan Chase in financial services, Amgen in pharmaceuticals, Mitsui & Co. in cybersecurity, and Honeywell in chemistry. Named partners include NVIDIA, Infineon and Quanta in manufacturing. It also refers to a non-binding U.S. Government transaction of up to $100.0 million, with a $56.0 million tranche on the award date, and flags that it may not close or may be clawed back.",
        "A pattern worth noticing is that each industry customer is paired with a research programme rather than a production workload. That matches the broader picture on the Industries pages of this site: most commercial activity today is exploration and benchmarking, with the first production value expected from simulation and from certified-randomness-style tasks rather than from general speedups.",
      ],
    },
    {
      heading: "The risks the company itself lists",
      body: [
        "Risk factors in a prospectus are written by lawyers to be complete, which makes them a useful, unspun list of what could go wrong. The headlines in Quantinuum's filing include significant technical barriers to building large-scale fault-tolerant quantum computers, system disruptions and quality problems, limited suppliers for key components, the possibility that roadmap technology may not reach customers or specifications, intense global competition, dependence on cloud provider relationships, the risk of early obsolescence, and the possibility that broad quantum advantage may not be achieved. It also lists growth-stage challenges such as strategy execution, talent retention and forecasting.",
        "Compare this with marketing copy. Press releases describe the roadmap as a plan; the prospectus describes the same roadmap as something that may not be achieved. Both are true at once, and reading them together gives a more accurate picture than either alone.",
      ],
    },
    {
      heading: "What to watch",
      body: [
        "Because Quantinuum is now publicly listed, its progress can be tracked through filings as well as papers.",
      ],
      bullets: [
        "Sol on schedule in 2027: does a roughly 100-logical-qubit system appear with the stated logical fidelity, and for which circuits?",
        "Logical-qubit claims: does each announcement state the code, the number of error-correction rounds and the task?",
        "Revenue: does quarterly revenue become steadier as system sales and cloud access grow?",
        "Government transaction: does the up-to-$100 million agreement close on the stated terms?",
        "Independent verification: are headline results reproduced or checked by outside groups?",
      ],
    },
  ],
  refs: [
    { title: "Quantinuum Inc., prospectus (Form 424B4), June 2026", url: "https://www.sec.gov/Archives/edgar/data/0002110105/000162828026041003/quantinuum-424b4.htm", publisher: "U.S. Securities and Exchange Commission", note: "Source for the offering terms, Helios and roadmap figures, financials, customers and risk-factor headlines. I read the first part of a very long document." },
    { title: "Quantinuum Inc., registration statement (Form S-1)", url: "https://www.sec.gov/Archives/edgar/data/0002110105/000162828026032836/quantinuum-sx1.htm", publisher: "U.S. Securities and Exchange Commission" },
  ],
};
