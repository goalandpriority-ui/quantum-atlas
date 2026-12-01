import type { DeepProfile } from "../deepTypes";

export const multiverseComputing: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "A quantum company that sells to the AI market",
      body: [
        "Multiverse Computing is unusual in this database: its best-known product, CompactifAI, does not run on a quantum computer. According to The Quantum Insider's June 2025 report on its funding, CompactifAI uses tensor networks, which the article describes as a quantum-inspired approach to simplifying neural networks, to compress large language models. Tensor networks are a mathematical toolkit developed in quantum physics to represent complex many-body states compactly, and the technique was pioneered, the article says, by co-founder and Chief Scientific Officer Román Orús.",
        "That origin explains the company's positioning. Multiverse has quantum-software offerings and research, but its commercial momentum comes from applying quantum-derived mathematics to a classical problem that the AI industry cares about: making models smaller, cheaper and faster to run.",
      ],
    },
    {
      heading: "What CompactifAI claims",
      body: [
        "The article reports that CompactifAI reduces model size by up to 95 percent while maintaining performance, makes models 4 to 12 times faster, and cuts inference costs by 50 to 80 percent. It says the compressed models retain their original accuracy and can run in the cloud, in private data centres, or, for ultra-compressed models, on devices such as PCs, phones, cars, drones and Raspberry Pi. Compressed versions of leading Llama, DeepSeek and Mistral models are described as available, with more coming. The article does not give accuracy-loss figures or name any customers; it says only that initial customers were rolled out in 2024.",
        "These are company statements reported in a funding story, so they are best read as the claims to check. When evaluating any compression technique, ask: which benchmarks were used, how much accuracy is lost on tasks that matter to your use case, how does it compare with established compression methods such as quantisation and distillation, and what are the real latency and memory savings on your hardware?",
      ],
    },
    {
      heading: "Funding and what it signals",
      body: [
        "The round was a €189 million ($215 million) Series B led by Bullhound Capital, with HP Tech Ventures, SETT, Forgepoint Capital International, CDP Venture Capital, Santander Climate VC, Quantonation, Toshiba and Capital Riesgo de Euskadi (Grupo SPRI) among the other investors. The article does not state a valuation. The company is led by Founder and CEO Enrique Lizaso Olmos, and its profile in the article lists Spain as its location, with between 101 and 500 employees.",
        "The funding illustrates a broader pattern: investors are willing to back quantum-adjacent companies that have near-term revenue from classical products. It also raises a fair question about categories. Whether a tensor-network compression product counts as 'quantum computing' depends on definitions; on this site it is covered because of its quantum-derived methods and the company's stated quantum offerings.",
      ],
      bullets: [
        "Do independent benchmarks confirm the 95 percent compression and 4 to 12 times speed-up with small accuracy loss?",
        "Which customers deploy CompactifAI in production, and do they publish results?",
        "How does the company balance its AI compression business with its quantum software and algorithm work?",
      ],
    },
  ],
  refs: [
    { title: "Multiverse Computing raises $215 million to scale technology that compresses LLMs by up to 95%", url: "https://thequantuminsider.com/2025/06/12/multiverse-computing-raises-215-million-to-scale-technology-that-compresses-llms-by-up-to-95/", publisher: "The Quantum Insider (June 12, 2025)", note: "Source for the funding round, investors, CompactifAI claims and tensor-network origin." },
    { title: "Multiverse Computing lands €189M to rewire the LLM ecosystem", url: "https://tech.eu/2025/06/12/multiverse-computing-lands-eur189m-to-rewire-the-llm-ecosystem/", publisher: "Tech.eu", note: "Listed in search results; I did not open it." },
  ],
};
