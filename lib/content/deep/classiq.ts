import type { DeepProfile } from "../deepTypes";

export const classiq: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Software that writes the circuit for you",
      body: [
        "Writing quantum programs gate by gate is like writing classical software in assembly language: it works for small examples and becomes unmanageable for real ones. Classiq's pitch is a higher level of abstraction. According to its May 2025 funding release, the platform is a quantum development environment, compiler and operating layer that automates quantum programming: the developer writes a high-level functional model of what the algorithm should do, and the platform synthesises a low-level circuit optimised for the chosen hardware.",
        "The idea is important because circuits for real problems have to be tailored to a device's qubit count, connectivity and error rates, and doing that by hand is slow and error-prone. The company says its synthesis technology can produce circuits with millions of gates. That is a capability claim rather than a measured benchmark, and the release gives no qubit or gate-reduction figures, so independent comparisons against hand-written or framework-compiled circuits are the right way to judge the benefit.",
      ],
    },
    {
      heading: "A hardware-agnostic layer",
      body: [
        "The release says the platform supports deployment on AWS Braket, Microsoft Azure Quantum and Google Cloud, with direct integration with IBM, IonQ, QuEra, Quantinuum, OQC, AQT, Alice & Bob and Rigetti, as well as simulators including those from NVIDIA and Intel. For users this means a model can be retargeted to a different machine without rewriting it. For the hardware industry it means Classiq sits in a strategic position between algorithms and machines, much as compilers do in classical computing.",
        "Named enterprise customers include BMW, Citi, Deloitte, Rolls-Royce, Mizuho and Toshiba, with Microsoft, AWS and NVIDIA named as collaborators, and the company says its software is used by hundreds of institutions and is part of the official curriculum at many top universities. As with any vendor list, the useful question is which of these relationships produced a published result.",
      ],
    },
    {
      heading: "The money and the claims",
      body: [
        "Classiq announced a $110 million Series C led by Entrée Capital in May 2025, which the release calls the largest ever for a quantum software company, with a long list of other investors including Norwest, NightDragon, funds managed by Hamilton Lane, HSBC and Samsung Next. Total funding to date was stated as $173 million. The company says it tripled its customer base and revenue year over year, and reports more than 60 patent filings on core modelling and compilation technology with a 100 percent acceptance rate to date. Revenue figures are not given.",
        "Funds are earmarked for go-to-market, customer success, R&D and global expansion. Compare this with hardware companies: software firms spend far less on capital equipment, which makes them less exposed to the timing of fault-tolerant hardware, but also means their value depends on hardware becoming useful enough that customers need serious software.",
      ],
      bullets: [
        "Do independent benchmarks show Classiq's synthesised circuits using fewer qubits or gates than other compilers for the same task?",
        "Do the named customers publish results from production-scale workloads?",
        "How does Classiq's business change as fault-tolerant machines arrive and resource estimation becomes central?",
      ],
    },
  ],
  refs: [
    { title: "Classiq raises $110M in largest-ever quantum software funding round (May 12, 2025)", url: "https://www.globenewswire.com/news-release/2025/05/12/3078993/0/en/Classiq-Raises-110M-in-Largest-Ever-Quantum-Software-Funding-Round.html", publisher: "GlobeNewswire", note: "Source for the funding, platform description, integrations, customers and patent claims." },
    { title: "Israeli quantum software co Classiq raises $110m", url: "https://en.globes.co.il/en/article-israeli-quantum-software-co-classiq-raises-110m-1001510071", publisher: "Globes", note: "Listed in search results; I did not open it." },
  ],
};
