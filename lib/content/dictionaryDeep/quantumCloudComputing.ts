import type { DictionaryTerm } from "../dictionary";

// Arithmetic recomputed on 8 Dec 2026. Prices in the examples are illustrative placeholders, not real provider prices.
export const quantumCloudComputing: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Quantum hardware as a remote service",
      p: [
        "Quantum cloud computing means running circuits on quantum hardware, or large simulators, operated by someone else and reached over the internet. Almost everyone who runs code on a real quantum computer does it this way, because the machines need specialised facilities: dilution refrigerators, vacuum systems, lasers and teams to calibrate them. IBM put a 5-qubit device on the cloud in 2016 (cited from memory); today several hardware companies and the major cloud platforms offer access.",
        "The user writes a circuit in an SDK, submits it as a job, waits in a queue, and receives measurement counts or estimated expectation values. The provider compiles the circuit for the device, runs it, and returns results.",
      ],
    },
    {
      h: "Kinds of access",
      table: {
        head: ["Model", "How it works", "Examples (cited from memory; check current offerings)"],
        rows: [
          ["Hardware vendor platform", "The maker runs its own devices and SDK", "IBM Quantum Platform (Qiskit), Quantinuum Nexus, IonQ Cloud"],
          ["Cloud marketplace", "A general cloud provider offers devices from several makers", "Amazon Braket, Microsoft Azure Quantum"],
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
    { label: "IBM Quantum, Amazon Braket and Azure Quantum documentation", note: "Not opened for this page; service names cited from memory. Check current offerings and prices on the providers' own pages." },
    { label: "A. Broadbent, J. Fitzsimons and E. Kashefi, “Universal blind quantum computation” (2009)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Arithmetic recomputed on 8 December 2026; prices are placeholders." },
  ],
};
