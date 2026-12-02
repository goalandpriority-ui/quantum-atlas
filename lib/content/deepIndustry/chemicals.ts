import type { DeepProfile } from "../deepTypes";

export const chemicals: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Two reference problems",
      body: [
        "Two published estimates anchor chemical-industry claims. For FeMoco, Lee and co-authors report about 2,142 logical qubits, 5.3 x 10^9 Toffoli gates, about four million physical qubits and under four days at a 0.1% gate error and 1 microsecond cycle. For Li-ion battery electrolyte molecules, Kim and co-authors estimate resources on a photonic fusion-based architecture and say runtime might fall by an order of magnitude with parallel magic-state consumption; the absolute numbers were not in the text opened.",
        "Both are estimates for machines that do not yet exist. The 2016 FeMoco paper itself notes that its numbers are extrapolated from smaller molecules.",
      ],
    },
    {
      heading: "What the market monitors say",
      body: [
        "McKinsey's 2026 monitor lists chemicals and life sciences among industries where quantum computing is taking off. It reports that one-third of large companies allocated more than $10 million to quantum computing in 2025 and 7% more than $50 million, across all industries rather than chemicals alone.",
      ],
    },
  ],
  refs: [
    {"title": "Even more efficient quantum computations of chemistry through tensor hypercontraction", "url": "https://arxiv.org/abs/2011.03494", "publisher": "arXiv:2011.03494, Lee et al.", "note": "Opened (first part)."},
    {"title": "Fault-tolerant resource estimate for quantum chemical simulations: Case study on Li-ion battery electrolyte molecules", "url": "https://arxiv.org/abs/2104.10653", "publisher": "arXiv:2104.10653, Kim et al.", "note": "Opened abstract only."},
    {"title": "Elucidating Reaction Mechanisms on Quantum Computers", "url": "https://arxiv.org/abs/1605.03590", "publisher": "arXiv:1605.03590, Reiher et al. (2016)", "note": "Opened (first part)."},
    {"title": "McKinsey Quantum Technology Monitor 2026: A commercial tipping point", "url": "https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point", "publisher": "McKinsey & Company", "note": "Opened."},
  ],
};
