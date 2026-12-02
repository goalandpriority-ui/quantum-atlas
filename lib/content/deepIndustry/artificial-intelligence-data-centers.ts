import type { DeepProfile } from "../deepTypes";

export const artificialIntelligenceDataCenters: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "NVQLink: a classical-quantum interconnect",
      body: [
        "NVIDIA announced NVQLink on October 28, 2025 at GTC Washington, D.C. It describes an open system architecture that tightly couples GPU computing with quantum processors, accessed through the CUDA-Q software platform, for building accelerated quantum supercomputers. NVIDIA says the control algorithms for quantum error correction need a fast, low-latency, high-throughput link to a supercomputer.",
        "The release gives no latency or throughput figures. Its totals (17 quantum processor builders, five controller builders, nine national labs) do not match the names listed in the same release, which has 19 hardware companies, five controller companies and eight labs, so the exact partner count is uncertain. This is a vendor announcement of an architecture, not a benchmark.",
      ],
    },
    {
      heading: "Where the money and spend are",
      body: [
        "McKinsey's 2026 monitor reports $12.6 billion invested in quantum start-ups in 2025, about 90% in quantum computing, and says public sources supplied 3% of that investment in 2025 versus one-third in 2024. No source opened for this page measures quantum benefit for AI model training or data-centre efficiency, so the site makes no sourced claim on those.",
      ],
    },
  ],
  refs: [
    {"title": "NVIDIA introduces NVQLink", "url": "https://nvidianews.nvidia.com/news/nvidia-nvqlink-quantum-gpu-computing", "publisher": "NVIDIA Newsroom (October 28, 2025)", "note": "Opened. Source for NVQLink details and the count mismatch."},
    {"title": "McKinsey Quantum Technology Monitor 2026: A commercial tipping point", "url": "https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point", "publisher": "McKinsey & Company", "note": "Opened. Source for investment figures."},
  ],
};
