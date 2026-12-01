import type { DeepProfile } from "../deepTypes";

export const strangeworks: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "A platform between users and many machines",
      body: [
        "Strangeworks describes itself as a leading provider of quantum and high-performance computing software. In its August 2025 announcement of the Quantagonia acquisition, reported by The Quantum Insider, the company refers to a quantum and HPC platform, AI and quantum infrastructure, a compute catalogue and a partner network. The idea is the one familiar from cloud computing: let users reach many kinds of compute from one place, so they are not locked into a single hardware vendor while the technology is still changing quickly. Founder and CEO is known by the single name whurley.",
        "The article lists investors including IBM, Hitachi Ventures, Lightspeed Venture Partners, RTX Ventures and Great Point Ventures. It does not name specific hardware vendors integrated into the platform, so check the company's current catalogue for what is available.",
      ],
    },
    {
      heading: "Why it acquired Quantagonia",
      body: [
        "Announced on August 20, 2025, the acquisition brings in Quantagonia, a company focused on advanced optimisation and AI-powered decision-making, with offices in Munich and Frankfurt and Dirk Zechiel as co-founder and CEO. The article describes its HybridSolver as hardware-agnostic orchestration technology that runs multiple solvers in parallel and shares information between them dynamically, and describes LLM-based tools with a natural-language interface that let non-technical staff formulate and solve planning problems. The target sectors are life sciences, finance, energy, aerospace, logistics and manufacturing, with use cases such as staff and asset scheduling, route planning and inventory optimisation. Price, structure and closing conditions were not disclosed, and the article names no specific customers.",
        "The strategic logic is visible: optimisation problems are the most commonly cited commercial use case for quantum computing, and the realistic route to value today is hybrid, where classical solvers do most of the work and quantum resources are used where they help. A company that orchestrates solvers can serve customers whether or not quantum hardware turns out to be the best tool for a given problem. The article says orchestration achieves superior performance but provides no benchmarks, so that claim needs independent testing.",
      ],
      bullets: [
        "Does Strangeworks publish benchmark comparisons between its orchestrated solvers and standard classical solvers on named problems?",
        "Which quantum hardware providers are available in the platform at any time, and with what access terms?",
        "Do customers outside the pilot stage report production use of the optimisation tools?",
      ],
    },
  ],
  refs: [
    { title: "Strangeworks acquires Quantagonia to create global leader in applied AI, optimization and quantum computing (August 20, 2025)", url: "https://thequantuminsider.com/2025/08/20/strangeworks-acquires-quantagonia-to-create-global-leader-in-applied-ai-optimization-and-quantum-computing/", publisher: "The Quantum Insider", note: "Source for the acquisition, Quantagonia's offerings, target sectors and listed investors." },
    { title: "US quantum computing firm Strangeworks expands European presence with Quantagonia acquisition", url: "https://tech.eu/2025/08/20/us-quantum-computing-firm-strangeworks-expands-european-presence-with-quantagonia-acquisition/", publisher: "Tech.eu", note: "Listed in search results; I did not open it." },
  ],
};
