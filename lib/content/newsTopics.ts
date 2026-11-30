export type NewsTopic = {
  slug: string;
  title: string;
  short: string;
  pattern: string; // regex source, case-insensitive
  intro: string[];
  watch: string[];
  judge: string[];
  learn: { label: string; href: string }[];
  terms: { term: string; def: string }[];
};

export const newsTopics: NewsTopic[] = [
  {
    slug: "hardware",
    title: "Quantum hardware news",
    short: "Processors, qubit platforms and device records",
    pattern: "qubit|processor|chip|trapped[- ]ion|neutral[- ]atom|superconducting|photonic|spin qubit|transmon|cryogenic|quantum computer",
    intro: [
      "Hardware news covers announcements of new quantum processors and records for the physical devices that hold qubits. Four platforms dominate the headlines: superconducting circuits, trapped ions, neutral atoms and photonics. Each makes different trade-offs. Superconducting chips run fast but need extreme cooling, trapped ions have very accurate gates but are slower, neutral atoms scale to large arrays, and photonic systems can operate with light and may suit networking.",
      "A good hardware story tells you more than the number of qubits. It reports how accurate the operations are, how long the qubits last, how well they are connected and whether the machine ran a task that matters. A processor with fewer but better qubits can outperform a larger noisy one, which is why serious coverage gives error rates alongside qubit counts.",
      "Roadmaps deserve special care. Companies publish plans years ahead, and dates slip. Treat a roadmap as a statement of intent, then watch whether the next hardware generation arrives with the promised error rates.",
    ],
    watch: ["Two-qubit gate fidelity and how it was measured.", "Coherence time and readout accuracy.", "Number of logical qubits, not only physical qubits.", "Whether the result was reproduced or published in a peer-reviewed journal.", "Cloud availability so outsiders can test the machine."],
    judge: ["Is the qubit count paired with error rates?", "Was the benchmark chosen by the company or an independent group?", "Does the headline describe a lab device or a machine available to users?", "Is the comparison fair to other platforms?"],
    learn: [{ label: "Quantum hardware", href: "/learn/quantum-hardware" }, { label: "Hardware database", href: "/hardware" }, { label: "Compare processors", href: "/compare" }],
    terms: [{ term: "Fidelity", def: "How close an operation is to the ideal one, usually quoted as a percentage." }, { term: "Coherence time", def: "How long a qubit keeps its quantum state before noise destroys it." }, { term: "Logical qubit", def: "A more reliable qubit encoded across many physical qubits using error correction." }],
  },
  {
    slug: "error-correction",
    title: "Quantum error correction news",
    short: "Logical qubits, decoders and the road to fault tolerance",
    pattern: "error[- ]correct|logical qubit|surface code|fault[- ]tolerant|decoder|ldpc|below threshold|magic state",
    intro: [
      "Qubits are fragile, so useful quantum computers must detect and fix errors faster than they appear. Error correction spreads one logical qubit across many physical qubits and keeps checking for mistakes. The key milestone is operating below threshold, where adding more physical qubits makes the logical qubit better, not worse.",
      "News in this area reports experiments that demonstrate logical qubits, new codes that need fewer physical qubits, faster decoders and estimates of the resources for real applications. Resource estimates matter because they say how many qubits and how much time a useful calculation will need, which shapes the whole industry's roadmap.",
      "Be careful with phrases such as break-even or beyond break-even. They have specific technical meanings, and a result can be real and still far from a machine that does useful work.",
    ],
    watch: ["Whether the logical error rate improves as the code size grows.", "The size of the code and the number of rounds of correction.", "Decoder speed, since decoding must keep up with the hardware.", "New codes that lower the overhead.", "Resource estimates for algorithms such as factoring or chemistry."],
    judge: ["Is the result a logical qubit that beats the best physical qubit?", "How many rounds did the experiment run?", "Was post-selection used to discard bad runs?", "Is it one operation or a full set of logical gates?"],
    learn: [{ label: "Quantum error correction", href: "/learn/quantum-error-correction" }, { label: "Path to fault tolerance", href: "/learn/path-to-fault-tolerance" }, { label: "Research papers explained", href: "/research" }],
    terms: [{ term: "Threshold", def: "The physical error rate below which error correction improves with scale." }, { term: "Surface code", def: "A widely studied error-correcting code laid out on a two-dimensional grid." }, { term: "Post-selection", def: "Discarding runs that show errors, which can make results look better than they are." }],
  },
  {
    slug: "algorithms",
    title: "Quantum algorithms and applications news",
    short: "Speedups, chemistry, optimisation and machine learning",
    pattern: "algorithm|speedup|advantage|supremacy|optimi[sz]ation|vqe|qaoa|simulation|chemistry|machine learning|grover|shor",
    intro: [
      "Algorithm news tells you what quantum computers might do and how soon. The strongest claims come in three forms: a proven speedup for a defined problem, a demonstration that a quantum device did something hard for classical computers to simulate, and an application result in chemistry, optimisation or machine learning.",
      "These are very different. A proven speedup on paper may require machines that do not exist yet. A device demonstration may use a task chosen because it is hard to simulate, not because it is useful. An application result may show promise on a small problem that classical methods also solve well.",
      "Many headlines about quantum advantage are later challenged when classical researchers find better methods. That is healthy science, and a good report mentions the classical baseline.",
    ],
    watch: ["Which classical algorithm was used for comparison.", "The size of the problem and whether it scales.", "Whether the result needs fault-tolerant hardware.", "Independent replication.", "Resource estimates for useful tasks."],
    judge: ["Is the problem useful or just hard?", "Was the classical baseline state of the art?", "Is the speedup asymptotic, or measured on one instance?", "Did the claim survive scrutiny from other groups?"],
    learn: [{ label: "Quantum algorithms", href: "/learn/quantum-algorithms" }, { label: "Algorithms database", href: "/algorithms" }, { label: "Myths debunked", href: "/myths" }],
    terms: [{ term: "Quantum advantage", def: "A quantum computer doing a task better than the best classical method for it." }, { term: "NISQ", def: "Noisy intermediate-scale quantum, meaning today's noisy, mid-size machines." }, { term: "Variational algorithm", def: "A hybrid method that tunes a quantum circuit using a classical optimiser." }],
  },
  {
    slug: "security",
    title: "Post-quantum security news",
    short: "Cryptography, standards and migration",
    pattern: "post-quantum|cryptograph|encryption|shor|pqc|nist|quantum[- ]safe|qkd|key distribution|harvest now",
    intro: [
      "Security news covers two linked stories. One is the threat that a future large quantum computer could break widely used public-key cryptography, such as RSA and elliptic-curve schemes. The other is the response: new post-quantum algorithms, standards and migration plans, and quantum key distribution.",
      "NIST finalised its first post-quantum cryptography standards in August 2024. Since then, governments and companies have been planning migrations, which take years because cryptography is embedded in browsers, devices, certificates and protocols. The practical risk today is data that must stay secret for decades and could be recorded now and decrypted later.",
      "Headlines sometimes claim that a quantum computer has broken encryption. Check the size of the number and the method. Small demonstrations do not threaten real keys, which need machines far beyond today's.",
    ],
    watch: ["Standards updates from NIST and other agencies.", "Migration deadlines set by governments.", "Estimates of the machine needed to break RSA.", "Deployment of post-quantum algorithms in browsers and messaging.", "Claims about quantum key distribution and its limits."],
    judge: ["How large was the key or number in a claimed break?", "Is the story about a threat to real systems or a lab demo?", "Does it distinguish post-quantum cryptography from quantum key distribution?"],
    learn: [{ label: "Quantum cryptography", href: "/learn/quantum-cryptography-lesson" }, { label: "Shor's algorithm", href: "/learn/shors-algorithm" }, { label: "Quantum vs blockchain", href: "/quantum-vs-blockchain" }],
    terms: [{ term: "Post-quantum cryptography", def: "Classical algorithms designed to resist attacks from quantum computers." }, { term: "QKD", def: "Quantum key distribution, which uses quantum physics to share keys." }, { term: "Harvest now, decrypt later", def: "Recording encrypted data today to decrypt once quantum computers exist." }],
  },
  {
    slug: "industry",
    title: "Quantum industry and funding news",
    short: "Companies, funding rounds, partnerships and listings",
    pattern: "funding|raises|series [a-d]|acquire|acquisition|partnership|ipo|spac|startup|investment|valuation|revenue|contract",
    intro: [
      "Industry news follows the business of quantum computing: funding rounds, acquisitions, partnerships, public listings and customer contracts. This is where hype and reality often diverge, because announced partnerships and valuations do not always mean working products or revenue.",
      "Read the details. A partnership might mean a research collaboration, a cloud access agreement or a paid deployment. A funding round might be milestone-based and paid out over years. A listing changes how much information the company must disclose, which can make financial reports a useful source.",
      "Our content is not investment advice. Use industry news to understand who is building what, and verify claims against company filings and technical results.",
    ],
    watch: ["Revenue and customer numbers in filings.", "Milestones attached to funding.", "Mergers that combine technologies.", "Government procurement contracts.", "Company roadmaps and delivery dates."],
    judge: ["Is the partnership paid or exploratory?", "Is the funding committed or conditional?", "Does the company publish technical results behind its claims?"],
    learn: [{ label: "Companies", href: "/companies" }, { label: "Investment tracker", href: "/investment-tracker" }, { label: "Hype cycle tracker", href: "/hype-cycle" }],
    terms: [{ term: "SPAC", def: "A special purpose acquisition company, a route to a stock market listing." }, { term: "Pilot", def: "A small trial that may not lead to a paid deployment." }, { term: "Roadmap", def: "A company's planned future products and milestones." }],
  },
  {
    slug: "policy",
    title: "Quantum policy and government news",
    short: "National strategies, funding and export controls",
    pattern: "government|policy|strategy|national|congress|act\\b|export control|minister|initiative|mission|funding programme|regulation|standards",
    intro: [
      "Governments treat quantum technology as strategic. Many countries have national programmes with multi-year budgets, and several have restricted exports of quantum technology. Policy news covers new strategies, funding announcements, legislation and international agreements.",
      "Our country pages follow the main programmes: the United States National Quantum Initiative, India's National Quantum Mission, Singapore's National Quantum Strategy, the UK's recent commitment of up to £2 billion, Canada's Quantum Champions Program, Germany's action concept, Australia's strategy and the PsiQuantum investment, the Netherlands' Quantum Delta NL and France's national plan.",
      "Be careful with big numbers. Announcements often combine new money with existing budgets, and multi-year figures may depend on later appropriations. A bill passing one committee is not a law.",
    ],
    watch: ["Whether funding is new or re-announced.", "Appropriation status for multi-year commitments.", "Export control changes that affect research collaboration.", "National workforce programmes.", "Procurement programmes that buy machines."],
    judge: ["Is this a proposal, a committee step or a law?", "Is the amount per year or in total?", "Who actually receives the money?"],
    learn: [{ label: "Global comparison by country", href: "/countries" }, { label: "Country learning tracks", href: "/tracks" }, { label: "Jobs by country", href: "/jobs" }],
    terms: [{ term: "Appropriation", def: "The legislative step that actually releases funds for a programme." }, { term: "Export controls", def: "Rules restricting the sale or transfer of sensitive technology." }, { term: "Procurement", def: "A government buying a product or service, here often quantum computers." }],
  },
  {
    slug: "research",
    title: "Quantum research news",
    short: "New papers, preprints and experimental results",
    pattern: "researchers|study|paper|physicists|experiment|published|nature|science\\b|arxiv|preprint|team",
    intro: [
      "Research news reports new experiments and theory, usually from universities, national laboratories and company research teams. Most results first appear on arXiv as preprints, which are shared before peer review, and some later appear in journals such as Nature, Science and Physical Review.",
      "A preprint is a claim, not a verdict. It is worth reading, but independent checking takes time. Press releases tend to describe results at their best, so look for the paper, the data and the limits section.",
      "Our research section explains selected papers in plain language. The live feed below includes the latest quantum physics preprints with links to arXiv, so you can read the original abstract.",
    ],
    watch: ["Peer-reviewed publication of earlier preprints.", "Replication by other groups.", "Data and code availability.", "Whether the result generalises beyond one device.", "Limitations stated by the authors."],
    judge: ["Is this a preprint or a peer-reviewed paper?", "Does the press release match the abstract?", "Who funded and who reviewed the work?"],
    learn: [{ label: "Research papers explained", href: "/research" }, { label: "Timeline of milestones", href: "/timeline" }, { label: "Future predictions", href: "/future" }],
    terms: [{ term: "Preprint", def: "A paper shared publicly before peer review." }, { term: "Peer review", def: "Evaluation of a paper by independent experts before publication." }, { term: "Replication", def: "Another group repeating a result to check it." }],
  },
  {
    slug: "sensing-networking",
    title: "Quantum sensing and networking news",
    short: "Sensors, clocks, quantum internet and communication",
    pattern: "sensing|sensor|magnetometer|atomic clock|gravimeter|navigation|quantum internet|network|repeater|entanglement distribution|satellite",
    intro: [
      "Quantum sensing and networking are the more mature parts of quantum technology. Sensors that use quantum effects can measure time, magnetic fields, gravity and acceleration with very high precision, with uses from navigation without GPS to medical imaging. Quantum networks aim to distribute entanglement and keys between distant places.",
      "Some of these products already exist, such as atomic clocks and certain magnetometers. Others, such as a quantum internet that links quantum computers, are still research. Satellite experiments have demonstrated key distribution over long distances, while practical networks need repeaters that are still under development.",
      "Because the technology is closer to market than quantum computing, news here often includes real contracts and field trials. Look for details of the measured performance and the environment.",
    ],
    watch: ["Field trials outside a laboratory.", "Navigation tests without satellite signals.", "Entanglement distribution distance and rate.", "Repeater demonstrations.", "Government sensing programmes."],
    judge: ["Is it a lab result or a field trial?", "What precision or distance was achieved?", "Is the comparison with conventional sensors fair?"],
    learn: [{ label: "Quantum networking fundamentals", href: "/learn/quantum-networking-fundamentals" }, { label: "Quantum teleportation", href: "/learn/quantum-teleportation-lesson" }, { label: "Industries", href: "/industries" }],
    terms: [{ term: "Repeater", def: "A device that extends entanglement over long distances." }, { term: "Metrology", def: "The science of measurement." }, { term: "Entanglement distribution", def: "Sharing entangled particles between distant locations." }],
  },
];

export function getTopic(slug: string) {
  return newsTopics.find((t) => t.slug === slug);
}

export const newsCountries = [
  { slug: "united-states", name: "United States", flag: "🇺🇸", gl: "US", hl: "en-US", ceid: "US:en", terms: "United States OR US OR American", jobs: "/jobs/united-states", track: "/tracks/united-states" },
  { slug: "india", name: "India", flag: "🇮🇳", gl: "IN", hl: "en-IN", ceid: "IN:en", terms: "India OR Indian", jobs: "/jobs/india", track: "/tracks/india" },
  { slug: "singapore", name: "Singapore", flag: "🇸🇬", gl: "SG", hl: "en-SG", ceid: "SG:en", terms: "Singapore", jobs: "/jobs/singapore", track: "/tracks/singapore" },
  { slug: "united-kingdom", name: "United Kingdom", flag: "🇬🇧", gl: "GB", hl: "en-GB", ceid: "GB:en", terms: "UK OR Britain OR British", jobs: "/jobs/united-kingdom", track: "" },
  { slug: "canada", name: "Canada", flag: "🇨🇦", gl: "CA", hl: "en-CA", ceid: "CA:en", terms: "Canada OR Canadian", jobs: "/jobs/canada", track: "" },
  { slug: "germany", name: "Germany", flag: "🇩🇪", gl: "US", hl: "en-US", ceid: "US:en", terms: "Germany OR German", jobs: "/jobs/germany", track: "" },
  { slug: "australia", name: "Australia", flag: "🇦🇺", gl: "AU", hl: "en-AU", ceid: "AU:en", terms: "Australia OR Australian", jobs: "/jobs/australia", track: "" },
  { slug: "netherlands", name: "Netherlands", flag: "🇳🇱", gl: "US", hl: "en-US", ceid: "US:en", terms: "Netherlands OR Dutch", jobs: "/jobs/netherlands", track: "" },
  { slug: "france", name: "France", flag: "🇫🇷", gl: "US", hl: "en-US", ceid: "US:en", terms: "France OR French", jobs: "/jobs/france", track: "" },
];

export function getNewsCountry(slug: string) {
  return newsCountries.find((c) => c.slug === slug);
}
