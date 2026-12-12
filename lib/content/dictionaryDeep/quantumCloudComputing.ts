import type { DictionaryTerm } from "../dictionary";

// Arithmetic recomputed on 8 Dec 2026. Prices in the examples are illustrative placeholders, not real provider prices.
export const quantumCloudComputing: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Quantum hardware as a remote service",
      p: [
        "Quantum cloud computing means running circuits on quantum hardware, or large simulators, operated by someone else and reached over the internet. Almost everyone who runs code on a real quantum computer does it this way, because the machines need specialised facilities: dilution refrigerators, vacuum systems, lasers and teams to calibrate them. IBM put a processor of five superconducting qubits on its cloud in May 2016; today several hardware companies and the major cloud platforms offer access.",
        "The user writes a circuit in an SDK, submits it as a job, waits in a queue, and receives measurement counts or estimated expectation values. The provider compiles the circuit for the device, runs it, and returns results.",
      ],
    },
    {
      h: "Kinds of access",
      table: {
        head: ["Model", "How it works", "Examples (from the providers' own pages, December 2026)"],
        rows: [
          ["Hardware vendor platform", "The maker runs its own devices and SDK", "IBM's quantum cloud (Qiskit), Quantinuum Nexus"],
          ["Cloud marketplace", "A general cloud provider offers devices from several makers", "Amazon Braket (AQT, IonQ, IQM, QuEra, Rigetti), Microsoft Azure Quantum (IonQ, Pasqal, Quantinuum, Rigetti)"],
          ["Dedicated or on-premises systems", "A machine installed at a customer site or reserved for one organisation", "National labs, universities, some companies"],
          ["Simulators as a service", "Large classical simulators, often GPU-based", "Offered by most platforms"],
        ],
      },
    },
    {
      h: "Practical considerations",
      list: [
        "Pricing: usually per task plus per shot, or per second of reserved device time. Prices change; check the provider's current page rather than old blog posts.",
        "Queues: shared devices can have long waits, which hurts variational algorithms that submit many jobs in sequence. Session or batch modes help.",
        "Calibration drift: devices are recalibrated regularly, so results from different days can differ. Record the calibration data with your results.",
        "Data and privacy: the provider sees your circuits and results. Export-control and data-residency rules may apply to some users and countries. Blind quantum computing protocols could hide computations from the server in future, but they are not offered as standard services.",
        "Reproducibility: record SDK version, backend name, transpiler settings and seed, number of shots and date.",
      ],
    },
    {
      h: "Why it matters for learning",
      p: [
        "Free and low-cost tiers let students run small circuits on real hardware and see real noise, which no simulator reproduces exactly. They also show how much engineering sits between a textbook circuit and a working result: transpilation, readout mitigation and the statistics of finite shots. For anything beyond a few qubits, start on a simulator, then use hardware for the final runs.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Estimating a job's cost",
      setup: "Suppose a provider charges a per-task fee of 0.30 units and 0.01 units per shot (illustrative placeholder prices, not real ones). You run 20 circuits with 1,000 shots each.",
      steps: [
        "Task fees: 20 × 0.30 = 6",
        "Shot fees: 20 × 1,000 × 0.01 = 200",
        "Total: 206 units",
      ],
      result: "Shots dominate. Cutting shots, or grouping measurements so fewer circuits are needed, saves most of the cost. Always use the provider's own pricing calculator.",
    },
    {
      title: "Queue time versus run time",
      setup: "A variational algorithm needs 300 sequential jobs. Each runs for 5 s but waits 60 s in the queue.",
      steps: [
        "Per job: 65 s",
        "Total: 300 × 65 s = 19,500 s ≈ 5.4 hours",
        "With a reserved session (no queue between jobs): 300 × 5 s = 25 minutes plus one wait",
      ],
      result: "Queue time is over 90% of the total. Session-style access is designed for exactly this case.",
    },
    {
      title: "Shots needed for a target precision",
      setup: "Estimate a probability near 0.5 to ±0.01 (one standard error).",
      steps: [
        "Standard error = √(p(1 − p)/N) = 0.5/√N",
        "0.5/√N = 0.01 → N = 2,500 shots",
      ],
      result: "Each halving of the error needs four times the shots, which feeds directly into the cost estimate above.",
    },
  ],
  practice: [
    { q: "Why is most quantum hardware accessed through the cloud?", a: "The machines need specialised facilities and maintenance that few users can provide." },
    { q: "What usually dominates the cost of a cloud quantum job?", a: "The number of shots (for per-shot pricing)." },
    { q: "Why do queues hurt variational algorithms?", a: "They submit many jobs in sequence, each waiting in the queue." },
    { q: "What should you record for reproducibility?", a: "SDK version, backend, transpiler settings and seed, shots, date and calibration data." },
    { q: "How many shots give ±0.005 standard error for p ≈ 0.5?", a: "10,000." },
  ],
  tryIt: [
    { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
    { label: "Lesson: choosing your first quantum framework", href: "/learn/choosing-your-first-quantum-framework" },
    { label: "Framework: Amazon Braket", href: "/frameworks/amazon-braket" },
    { label: "Framework: Qiskit", href: "/frameworks/qiskit" },
    { label: "Dictionary: quantum SDK", href: "/dictionary/quantum-sdk" },
  ],
  sources: [
    { label: "IBM, “IBM Makes Quantum Computing Available on IBM Cloud to Accelerate Innovation” (press release, 4 May 2016)", note: "Opened 12 Dec 2026. A processor of five superconducting qubits made available through the IBM Cloud.", href: "https://uk.newsroom.ibm.com/2016-May-04-IBM-Makes-Quantum-Computing-Available-on-IBM-Cloud-to-Accelerate-Innovation" },
    { label: "Amazon Web Services, Amazon Braket hardware providers page", note: "Opened 12 Dec 2026. Lists AQT, IonQ, IQM, QuEra and Rigetti as hardware providers.", href: "https://aws.amazon.com/braket/hardware-providers/" },
    { label: "Microsoft Learn, “Quantum computing providers on Azure Quantum”", note: "Opened 12 Dec 2026. Lists IonQ, Pasqal, Quantinuum and Rigetti hardware, with Quantum Circuits marked as coming soon.", href: "https://learn.microsoft.com/en-us/azure/quantum/qc-target-list" },
    { label: "Quantinuum, Nexus product page", note: "Opened 12 Dec 2026. Its Nexus Console runs jobs on Quantinuum hardware and emulators from the cloud.", href: "https://www.quantinuum.com/products-solutions/nexus" },
    { label: "A. Broadbent, J. Fitzsimons and E. Kashefi, “Universal blind quantum computation”, arXiv:0807.4154 (FOCS 2009, pp. 517–526)", note: "Opened 12 Dec 2026. A client who can only prepare single qubits runs a computation on a quantum server while the inputs, outputs and computation remain private.", href: "https://arxiv.org/abs/0807.4154" },
    { label: "QuantumAtlas worked-example check", note: "Arithmetic recomputed on 8 December 2026; prices are placeholders." },
  ],
};
