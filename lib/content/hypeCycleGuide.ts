import type { GuideSection, Reference } from "@/lib/content/gatesGuide";

// Long-form guide shown on /hype-cycle above the full list of entries.
// Every factual statement here comes from a source in HYPE_GUIDE_REFERENCES or in an entry's own sources,
// each of which was opened and read when the page was last reviewed (December 2026).

export const hypeGuide: GuideSection[] = [
  {
    id: "what-the-curve-is",
    heading: "What a hype cycle is, and what it is not",
    paragraphs: [
      "The hype cycle is a model of how expectations for a new technology change over time. The research firm Gartner, which popularised it, describes five phases. An innovation trigger starts early proof-of-concept stories and media interest while usable products often do not exist yet. A peak of inflated expectations follows, with success stories alongside many failures. Interest then falls into a trough of disillusionment as experiments fall short and weaker providers leave. On the slope of enlightenment the real benefits become clearer and second and third generations of products appear. Finally a plateau of productivity is reached, where mainstream adoption takes off and the technology’s relevance pays back.",
      "The model is about expectations, not about the technology’s scientific merit. A technology can sit in the trough because the first claims were too large while the underlying science is sound. It can sit at the peak because marketing has run ahead of results that are themselves real. Reading the curve correctly means asking two separate questions of every entry: how strong is the evidence, and how far do public claims run ahead of it?",
      "This page applies that model to quantum technology. The placements are our own editorial judgements, made from the published papers and official documents listed under each entry and in the references at the end. They are not Gartner’s placements, and Gartner has not reviewed them. We use the model because it gives readers a shared vocabulary, not because a curve can predict the future.",
    ],
  },
  {
    id: "two-kinds-of-quantum-computer",
    heading: "Noisy machines and fault-tolerant machines are different stories",
    paragraphs: [
      "Much confusion in quantum news comes from mixing two kinds of machine. John Preskill’s 2018 paper named today’s devices noisy intermediate-scale quantum, or NISQ, computers: machines with roughly 50 to 100 qubits, or more, whose gate errors limit how large a circuit can run reliably. Preskill wrote that such a machine would not change the world right away and should be seen as a step toward more powerful technology.",
      "A fault-tolerant machine is different. It uses error correction to build logical qubits out of many physical ones, and it can in principle run circuits of any length as long as physical error rates stay below a threshold. In 2024 Google showed a surface-code memory on 101 qubits in which the logical error rate fell by a factor of about 2.14 each time the code grew, which is the below-threshold behaviour theory predicts. A Harvard-led team ran algorithms on up to 48 logical qubits in a neutral-atom array. These are real results, and they are the reason the field’s tone has changed.",
      "Many of the most valuable applications, including chemistry, materials and breaking today’s public-key encryption, need the fault-tolerant kind. Many of today’s commercial announcements describe the noisy kind. When an entry below is placed differently from a closely related one, such as variational chemistry on noisy machines and fault-tolerant chemistry, this distinction is usually the reason.",
    ],
  },
  {
    id: "how-advantage-claims-are-tested",
    heading: "How advantage claims are tested: three worked cases",
    paragraphs: [
      "A claim that a quantum computer did something no classical computer can do is a claim about the best classical method, and classical methods keep improving. The healthy pattern in this field is that a claim is published, classical researchers try to match it, and the margin either shrinks or holds. Three cases show how that works.",
      "In 2019 Google reported that its 53-qubit Sycamore chip sampled the output of random circuits in about 200 seconds, and estimated that a supercomputer would need 10,000 years. In 2021 Feng Pan and Pan Zhang published a tensor-network method that simulated the same circuits at far lower cost. The sampling task is still hard to simulate exactly at larger sizes, but the headline gap was not as large as first estimated.",
      "In 2023 an IBM team led by Youngseok Kim ran a 127-qubit kicked Ising experiment with error mitigation and argued that the results were beyond brute-force classical simulation. Soon after, Joseph Tindall and colleagues at the Flatiron Institute simulated the same experiment with a tensor network that follows the chip’s wiring. They reported results more accurate than the processor, using a single cluster node, and reported that the key 127-qubit calculations ran on a laptop in under 44 minutes.",
      "In 2025 King and colleagues at D-Wave published a Science paper on the dynamics of magnetic spin glasses on an annealer, calling it beyond the reach of classical computation. The same Flatiron group, now with Antonio Mello, answered with two- and three-dimensional tensor-network simulations of the same models, reporting comparable accuracy with modest resources. None of this means the quantum experiments were worthless. Each produced real data and pushed classical methods forward. It does mean that an advantage claim should be read as the opening of a test, not the end of one.",
    ],
  },
  {
    id: "checkable-results",
    heading: "Why verifiable results matter",
    paragraphs: [
      "Random-circuit sampling has a weakness as a benchmark: its output is a list of random bit strings, so checking it requires a classical simulation that becomes impossible exactly where the quantum computer is meant to win. Recent work has looked for tasks whose results can be checked.",
      "In October 2025 Google reported a Quantum Echoes experiment on its Willow chip, published in Nature, that measures quantities called out-of-time-order correlators. Google describes it as a verifiable advantage because the outputs are expectation values that another quantum computer or a natural quantum system could check. It estimated the task would take a classical supercomputer about 13,000 times longer, based on about ten person-years of trying nine classical algorithms, and it was careful to say the comparison is against known methods.",
      "Earlier in 2025, Quantinuum and JPMorgan Chase, with theory from Scott Aaronson and collaborators, used a 56-qubit trapped-ion machine to produce 71,313 random bits that classical supercomputers certified, at a combined 1.1×10^18 operations per second. Both results are early, and both are worth more than a raw sampling benchmark because someone else can check them.",
    ],
  },
  {
    id: "reading-hardware-numbers",
    heading: "How to read a hardware number",
    paragraphs: [
      "Qubit counts are the number most often quoted and the one that says least on its own. A Caltech group trapped more than 6,100 atoms in one array with coherence times of about 12.6 seconds, a striking result for holding and imaging qubits. The largest logical-qubit runs in neutral atoms used up to 280 atoms to make up to 48 logical qubits. Both numbers are true, and they measure different things.",
      "Gate fidelity is the second number to look for. Quantinuum reported a two-qubit gate fidelity of 99.914 percent across all qubit pairs on its H1-1 machine in April 2024, and a 2025 preprint by Hughes and colleagues reported trapped-ion gates above 99.99 percent. Fidelity tells you how many operations can run before errors dominate, which matters more than how many qubits sit on the chip.",
      "The third number is how errors behave when the system grows. Google’s 2024 surface-code result is important precisely because the logical error rate fell as the code got larger. A 2021 Google study showed the opposite risk: a cosmic-ray or radioactive particle hitting a superconducting chip releases a burst of quasiparticles that disturbs every qubit at once, a correlated error that error correction has to be designed around.",
    ],
  },
  {
    id: "reading-dates",
    heading: "Plans, estimates and deadlines are three different kinds of date",
    paragraphs: [
      "Quantum news is full of years, and they are not all the same kind of statement. A vendor roadmap is a plan. IBM, for example, describes a fault-tolerant system called Starling for 2029 with 200 logical qubits able to run 100 million gates, built on a family of codes called bivariate bicycle codes. That is a published target, and we treat it as one until the machine runs.",
      "A resource estimate is a calculation. In 2025 Craig Gidney of Google estimated that a 2048-bit RSA key could be factored in under a week by a machine with fewer than a million noisy qubits at a 0.1 percent error rate. That is an estimate of what a future machine would need, not a forecast of when it will exist.",
      "A regulatory deadline is a rule. NIST’s final transition report, IR 8547, published in October 2026, deprecates RSA, ECDSA and EdDSA after 2030 and disallows them after 2035, and US federal high-value systems face earlier dates. Those dates apply whether or not a large quantum computer arrives on time, because data recorded today can be decrypted later. Mixing these three kinds of date is the most common source of both panic and complacency.",
    ],
  },
  {
    id: "what-to-do-today",
    heading: "What is actionable today",
    paragraphs: [
      "The most concrete part of the quantum story for most organisations is not a quantum computer at all. It is moving to post-quantum cryptography. NIST published FIPS 203, 204 and 205 on 13 August 2024, standardising ML-KEM for key exchange and ML-DSA and SLH-DSA for signatures, and in March 2025 it selected HQC as a backup key-exchange algorithm with a final standard expected in 2027. Cloudflare reported in October 2025 that most human traffic to its network already used the hybrid X25519MLKEM768 key exchange, which recent versions of all major browsers enable by default.",
      "For learners, the actionable step is cheap access to real hardware. IBM’s free Open Plan gives up to ten minutes of quantum processor time in each 28-day window, and Amazon Braket lists machines from AQT, IonQ, IQM, QuEra and Rigetti alongside managed simulators. Running small circuits on real noisy hardware is the fastest way to develop a feel for what the entries on this page describe.",
      "For anyone reading company news, the actionable step is to go to the primary documents. Listed companies file their reports with regulators, and in the United States those filings are free to search on the SEC’s EDGAR system. Papers are on arXiv. Government programmes publish their own figures; India’s National Quantum Mission, approved in April 2023, has a budget of about ₹6,003.65 crore to 2030–31 and four thematic hubs for computing, communication, sensing and metrology, and materials and devices.",
    ],
  },
  {
    id: "corrections",
    heading: "Corrections are part of the process",
    paragraphs: [
      "Science in this field corrects itself in public, and readers should expect that. In 2018 a Nature paper claimed to observe quantized Majorana conductance, a signature linked to topological qubits. In 2021 the authors retracted it after reanalysing and recalibrating their data, which moved the plateau values about 8 percent above the predicted quantized value. In February 2025 Microsoft announced a chip called Majorana 1, and its accompanying Nature paper on parity measurement drew a published comment from physicist Henry Legg arguing that the protocol used to show a superconducting gap is not a reliable diagnostic.",
      "We take two lessons from this. First, a single paper is the start of a conversation, and the replies matter as much as the original. That is why many entries below list both a claim and the response to it. Second, our own placements will change. When a source is corrected, retracted or overtaken, we update the entry and the review date. If you think we have something wrong, our editorial policy explains how to tell us.",
    ],
  },
];

export const HYPE_GUIDE_REFERENCES: Reference[] = [
  {
    label: "Gartner, Gartner Hype Cycle (research methodology)",
    url: "https://gartner.com/en/research/methodologies/gartner-hype-cycle",
    note: "Gartner’s own description of the five phases of the hype cycle.",
  },
  {
    label: "Preskill, Quantum computing in the NISQ era and beyond, Quantum 2, 79 (2018)",
    url: "https://arxiv.org/abs/1801.00862",
    note: "Defines NISQ devices and their limits.",
  },
];
