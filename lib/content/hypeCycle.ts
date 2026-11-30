export type HypePhase = "trigger" | "peak" | "trough" | "slope" | "plateau";
export type HypeCategory = "hardware" | "error-correction" | "algorithms" | "applications" | "cryptography" | "networking" | "market";

export type HypeItem = {
  slug: string;
  name: string;
  category: HypeCategory;
  phase: HypePhase;
  /** Position along the curve, 0 to 100. Must sit inside the phase range. */
  x: number;
  summary: string;
  assessment: string[];
  claims: { claim: string; reality: string }[];
  moves: { up: string; down: string };
  timeframe: string;
  /** 1 to 5 */
  scores: { evidence: number; readiness: number; hype: number };
  sources: { label: string; url?: string }[];
  links: { label: string; href: string }[];
};

export const HYPE_REVIEWED = "November 2026";

export const phaseRanges: Record<HypePhase, [number, number]> = {
  trigger: [0, 18],
  peak: [18, 35],
  trough: [35, 65],
  slope: [65, 88],
  plateau: [88, 100],
};

export const phaseInfo: Record<HypePhase, { label: string; short: string; meaning: string; tone: string }> = {
  trigger: {
    label: "Innovation Trigger",
    short: "Trigger",
    meaning: "A real technical result or proof of concept appears. Few working products exist, but the idea attracts attention and early funding.",
    tone: "text-ink-muted",
  },
  peak: {
    label: "Peak of Inflated Expectations",
    short: "Peak",
    meaning: "Early successes are repeated by press releases and investors. Expectations run ahead of what the evidence supports.",
    tone: "text-collapse",
  },
  trough: {
    label: "Trough of Disillusionment",
    short: "Trough",
    meaning: "Pilots under-deliver, classical competitors improve, and attention fades. Serious work continues quietly.",
    tone: "text-collapse",
  },
  slope: {
    label: "Slope of Enlightenment",
    short: "Slope",
    meaning: "Realistic use cases become clear. Results are narrower than the early claims but they hold up and are repeated by independent groups.",
    tone: "text-quantum",
  },
  plateau: {
    label: "Plateau of Productivity",
    short: "Plateau",
    meaning: "The technology does a defined job reliably, and people buy it for that job.",
    tone: "text-quantum",
  },
};

export const categoryLabels: Record<HypeCategory, string> = {
  hardware: "Hardware platforms",
  "error-correction": "Error correction",
  algorithms: "Algorithms and advantage",
  applications: "Industry applications",
  cryptography: "Cryptography",
  networking: "Networking and sensing",
  market: "Market and funding",
};

// Shape of the curve: expectations (0 to 100) at each x. Cosine-eased between key points.
const keyPoints: [number, number][] = [
  [0, 6],
  [27, 92],
  [55, 22],
  [86, 52],
  [100, 55],
];

export function curveY(x: number): number {
  for (let i = 0; i < keyPoints.length - 1; i++) {
    const [x0, y0] = keyPoints[i];
    const [x1, y1] = keyPoints[i + 1];
    if (x >= x0 && x <= x1) {
      const t = (x - x0) / (x1 - x0);
      const e = (1 - Math.cos(Math.PI * t)) / 2;
      return y0 + (y1 - y0) * e;
    }
  }
  return keyPoints[keyPoints.length - 1][1];
}

export const hypeItems: HypeItem[] = [
  {
    slug: "fault-tolerant-quantum-computing",
    name: "Fault-tolerant quantum computing",
    category: "error-correction",
    phase: "peak",
    x: 27,
    summary: "Logical qubits that outperform their physical parts now exist in the lab. Machines with hundreds of useful logical qubits are announced for around the end of the decade but not built.",
    assessment: [
      "Quantum error correction crossed an important line in the last few years. Google’s 2024 surface-code experiment showed that making the code larger reduced the logical error rate, which is the below-threshold behaviour theory had predicted for two decades. Other groups have shown logical qubits on trapped-ion and neutral-atom machines. This is real progress and it is why the field’s tone has changed.",
      "What has not been shown is a computation long enough and wide enough to matter. The vendor roadmaps from IBM, Google, Quantinuum and others describe machines with tens to hundreds of logical qubits around 2029 to 2030, and larger ones later. These are plans, and hardware roadmaps in this field have slipped before. We place it near the peak because the technical case is credible while public expectations, especially for dates, are running ahead of demonstrated scaling.",
    ],
    claims: [
      { claim: "Error correction is solved.", reality: "A distance-7 surface-code memory is a milestone. Fault-tolerant gates, fast decoding and thousands of logical qubits operating together have not been shown." },
      { claim: "Useful machines arrive by 2030.", reality: "That is a vendor target. Independent reviews call for caution on dates, and we treat it as a plan." },
    ],
    moves: {
      up: "A logical-qubit computation with many logical gates and error rates that keep falling as the machine grows.",
      down: "Scaling stalls because of wiring, cooling, decoding speed or correlated errors, or roadmap dates slip repeatedly.",
    },
    timeframe: "Early useful machines: late 2020s to mid 2030s, with high uncertainty",
    scores: { evidence: 3, readiness: 1, hype: 4 },
    sources: [
      { label: "Google Quantum AI, Quantum error correction below the surface code threshold (2024)", url: "https://arxiv.org/abs/2408.13687" },
      { label: "Vendor roadmaps (IBM, Google, Quantinuum): read the current versions on each company’s site" },
    ],
    links: [
      { label: "Path to fault tolerance", href: "/learn/path-to-fault-tolerance" },
      { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
      { label: "Surface code", href: "/dictionary/surface-code" },
    ],
  },
  {
    slug: "neutral-atom-quantum-computers",
    name: "Neutral-atom quantum computers",
    category: "hardware",
    phase: "peak",
    x: 23,
    summary: "Arrays of thousands of atoms held by laser tweezers have scaled faster than almost any other platform, but operations are slow and many hard problems remain.",
    assessment: [
      "Neutral-atom systems trap individual atoms with focused lasers and use them as qubits. Researchers have assembled arrays of several thousand atoms, and a Harvard-led group demonstrated error-detecting and error-correcting logical-qubit experiments in 2023. The number of qubits is large and the connectivity can be reconfigured, which suits error-correcting codes.",
      "The limits are speed and repeatability. Gate operations are slower than in superconducting chips, atoms are lost during runs, and keeping an array full while computing is an engineering problem. Companies in this area have raised substantial funding on the strength of the scaling story, which is why we place the platform near the peak rather than on the slope.",
    ],
    claims: [
      { claim: "More atoms means a more powerful computer.", reality: "Qubit count is only one factor. Gate fidelity, speed, atom loss and the ability to run deep circuits matter as much." },
    ],
    moves: {
      up: "Continuous operation with atom reloading and logical-qubit circuits that run for many rounds.",
      down: "Error rates plateau above what error correction needs at scale.",
    },
    timeframe: "Logical-qubit demonstrations now; useful computation depends on fault tolerance",
    scores: { evidence: 3, readiness: 2, hype: 3 },
    sources: [
      { label: "Bluvstein et al., Logical quantum processor based on reconfigurable atom arrays, Nature (2023)" },
    ],
    links: [
      { label: "Quantum hardware", href: "/hardware" },
      { label: "Neutral atom qubit", href: "/dictionary/neutral-atom-qubit" },
    ],
  },
  {
    slug: "random-circuit-sampling-advantage",
    name: "“Quantum advantage” demonstrations",
    category: "algorithms",
    phase: "slope",
    x: 72,
    summary: "Several experiments have beaten classical computers at narrow, artificial tasks. The claims are now debated carefully, and each one is tested against improved classical methods.",
    assessment: [
      "In 2019 Google reported that its Sycamore chip sampled the output of random circuits in minutes, a task it estimated would take a supercomputer thousands of years. Later work by classical researchers, using tensor-network methods and large clusters, narrowed that gap considerably. University of Science and Technology of China groups reported similar photonic and superconducting results. Google has since reported a physics-style experiment it describes as verifiable.",
      "The pattern is the useful lesson: an advantage claim is made, classical researchers respond, and the margin shrinks or holds. The field has become more careful, with more attention on verifiability and on tasks that have scientific value. That maturing is why we place it on the slope. Note that none of these tasks is a commercial application, and a sampling benchmark is not evidence of near-term usefulness.",
    ],
    claims: [
      { claim: "Quantum computers have already surpassed classical ones.", reality: "At specific, contrived tasks, yes, with ongoing debate about the size of the gap. At any useful business problem, no." },
      { claim: "The supremacy claim was debunked.", reality: "The original runtime estimate was shortened by classical methods, but the sampling task remains very costly to simulate exactly at larger sizes." },
    ],
    moves: {
      up: "Verifiable advantage on a task that other scientists care about and that classical methods cannot match.",
      down: "A new classical algorithm reproduces a headline result on modest hardware.",
    },
    timeframe: "Ongoing",
    scores: { evidence: 4, readiness: 1, hype: 3 },
    sources: [
      { label: "Arute et al., Quantum supremacy using a programmable superconducting processor, Nature 574 (2019)" },
      { label: "Pan, Chen, Zhang, Simulating the Sycamore quantum supremacy circuits (2021)", url: "https://arxiv.org/abs/2103.03074" },
    ],
    links: [
      { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" },
      { label: "Quantum advantage", href: "/dictionary/quantum-advantage" },
      { label: "Quantum vs supercomputers", href: "/quantum-vs-supercomputers" },
    ],
  },
  {
    slug: "quantum-machine-learning",
    name: "Quantum machine learning",
    category: "algorithms",
    phase: "trough",
    x: 44,
    summary: "Early claims of exponential speedups for machine learning depended on assumptions about data loading that rarely hold, and several were matched by classical algorithms.",
    assessment: [
      "Quantum machine learning had a burst of interest after algorithms like HHL for linear systems and related proposals for recommendation and classification. The headline speedups depended on loading classical data into a quantum state efficiently and on reading out only a small summary. In 2018, Ewin Tang showed that for the recommendation-systems problem a classical algorithm could match the quantum one up to a polynomial factor, which removed the claimed exponential advantage there. Similar results followed for other proposals.",
      "Research continues on learning from quantum data, which is a different and more promising setting, and on small hybrid models. But a general claim that quantum computers will accelerate everyday AI is not supported by current evidence, and classical GPUs improve at the same time. See our comparison page for the fuller argument.",
    ],
    claims: [
      { claim: "Quantum computers will train AI models exponentially faster.", reality: "No proven exponential speedup exists for mainstream machine learning tasks, and data loading is a major bottleneck." },
      { claim: "Quantum neural networks are more powerful than classical ones.", reality: "Results are mixed, and barren plateaus and noise make training hard." },
    ],
    moves: {
      up: "A well-defined learning task with quantum input data where a quantum model beats the best classical method.",
      down: "More dequantisation results, or benchmarks showing that classical models match quantum ones.",
    },
    timeframe: "Unclear. Not before fault tolerance for most proposals",
    scores: { evidence: 2, readiness: 1, hype: 4 },
    sources: [
      { label: "Tang, A quantum-inspired classical algorithm for recommendation systems (2018)", url: "https://arxiv.org/abs/1807.04271" },
      { label: "Aaronson, Read the fine print, Nature Physics 11 (2015)" },
    ],
    links: [
      { label: "Quantum vs AI", href: "/quantum-vs-ai" },
      { label: "Quantum vs classical", href: "/quantum-vs-classical" },
    ],
  },
  {
    slug: "vqe-and-nisq-chemistry",
    name: "VQE and chemistry on noisy hardware",
    category: "algorithms",
    phase: "trough",
    x: 52,
    summary: "Variational methods were meant to give early chemistry results on noisy devices. In practice noise and optimisation difficulties have limited them to small molecules.",
    assessment: [
      "The variational quantum eigensolver was designed for noisy intermediate-scale devices. It splits the work between a quantum circuit and a classical optimiser, which reduces circuit depth. It has produced demonstrations on molecules like hydrogen and lithium hydride, but scaling it to molecules where classical methods struggle has run into measurement cost, noise and the difficulty of optimising many parameters.",
      "Most researchers now see the long-term case for chemistry as depending on fault-tolerant algorithms such as phase estimation. That is why we separate the two: the noisy version is in the trough, and the fault-tolerant version appears further down this tracker.",
    ],
    claims: [
      { claim: "VQE will revolutionise drug design now.", reality: "Published runs involve small molecules that classical software handles easily." },
    ],
    moves: {
      up: "A noisy-hardware result for a molecule that classical methods cannot reach with similar accuracy.",
      down: "Further analysis showing that variational training does not scale.",
    },
    timeframe: "Narrow research use now. Large-scale value is tied to fault tolerance",
    scores: { evidence: 2, readiness: 1, hype: 3 },
    sources: [
      { label: "Peruzzo et al., A variational eigenvalue solver on a photonic quantum processor, Nature Communications 5 (2014)" },
      { label: "Preskill, Quantum computing in the NISQ era and beyond (2018)", url: "https://arxiv.org/abs/1801.00862" },
    ],
    links: [
      { label: "VQE algorithm", href: "/algorithms/vqe" },
      { label: "NISQ", href: "/dictionary/nisq" },
    ],
  },
  {
    slug: "fault-tolerant-chemistry-and-materials",
    name: "Fault-tolerant chemistry and materials simulation",
    category: "applications",
    phase: "trigger",
    x: 12,
    summary: "The application that most researchers consider most credible for large quantum computers, and still years from a machine that can run it.",
    assessment: [
      "Feynman’s original argument and Lloyd’s 1996 proof both point to simulation of quantum systems as the natural job for a quantum computer. Resource estimates for catalysts and battery materials suggest that useful problems need error-corrected machines with thousands of logical qubits and long runtimes, and estimates have been falling as algorithms improve.",
      "We place it at the trigger because the theory is strong and the first fault-tolerant demonstrations exist, but no fault-tolerant chemistry calculation has yet produced a result that classical methods could not. It is the application we would most want to see succeed, and it is where the field’s credibility will be decided.",
    ],
    claims: [
      { claim: "Quantum computers will design new batteries and catalysts soon.", reality: "Plausible in the long term, but not demonstrated, and dependent on large error-corrected machines." },
    ],
    moves: {
      up: "A logical-qubit calculation of a molecule or material beyond classical accuracy.",
      down: "Improved classical methods, including machine-learned potentials, that close the gap for target systems.",
    },
    timeframe: "2030s, if fault tolerance scales",
    scores: { evidence: 2, readiness: 1, hype: 3 },
    sources: [
      { label: "Lloyd, Universal quantum simulators, Science 273 (1996)" },
      { label: "Reiher et al., Elucidating reaction mechanisms on quantum computers, PNAS 114 (2017)" },
    ],
    links: [
      { label: "Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
      { label: "Quantum for climate and environment", href: "/industries/climate-environment" },
    ],
  },
  {
    slug: "quantum-drug-discovery",
    name: "Quantum computing for drug discovery",
    category: "applications",
    phase: "peak",
    x: 30,
    summary: "A favourite in press releases. Demonstrated impact on actual drug pipelines remains small, and most proofs of concept are hybrid and classical-heavy.",
    assessment: [
      "Pharmaceutical companies have announced partnerships with quantum vendors, and several papers describe hybrid workflows in which a quantum step is one part of a larger classical pipeline. These are useful exploration, but the quantum component in such work is usually small and not shown to beat the classical alternative.",
      "Drug discovery bottlenecks are mostly biological and clinical, not computational. Even a perfect molecular simulator would address one stage. We place the topic at the peak because of the distance between the marketing and the evidence, not because the idea is wrong.",
    ],
    claims: [
      { claim: "Quantum computers have discovered new drugs.", reality: "Press reports usually describe hybrid proofs of concept. Check what the quantum part did and whether a classical baseline was run." },
    ],
    moves: {
      up: "A peer-reviewed result where the quantum step measurably outperforms the best classical step in a real pipeline.",
      down: "Partnerships end without published results.",
    },
    timeframe: "Long term",
    scores: { evidence: 1, readiness: 1, hype: 5 },
    sources: [
      { label: "Check each announcement’s underlying paper and the classical baseline it used" },
    ],
    links: [
      { label: "Quantum for healthcare", href: "/industries/healthcare" },
      { label: "How to read quantum news", href: "/news/how-to-read-quantum-news" },
    ],
  },
  {
    slug: "quantum-finance-optimization",
    name: "Quantum finance: optimisation and pricing",
    category: "applications",
    phase: "trough",
    x: 40,
    summary: "Portfolio optimisation pilots did not outperform strong classical solvers. Amplitude-estimation methods for risk and pricing are a longer-term, fault-tolerant prospect.",
    assessment: [
      "Banks have run many pilots with annealers and gate-based machines. Where results are published, the problem sizes are small and classical solvers keep up or win. A few recent announcements claim modest gains on specific tasks, and these should be read through the baseline question: which classical method was used, and how well tuned was it?",
      "The more principled argument concerns Monte Carlo risk calculations. Amplitude estimation gives a quadratic speedup in theory, but after accounting for error-correction overhead, resource studies suggest that large machines are needed before it pays off. Treat finance as a long-term application with a lot of near-term marketing.",
    ],
    claims: [
      { claim: "Banks are already earning returns from quantum trading.", reality: "No audited, reproducible evidence of this exists in the public record we have seen." },
    ],
    moves: {
      up: "Independent replication of a gain over a tuned classical baseline.",
      down: "Pilots quietly stop or are re-labelled as classical research.",
    },
    timeframe: "Narrow pilots now. Monte Carlo advantage depends on fault tolerance",
    scores: { evidence: 2, readiness: 1, hype: 4 },
    sources: [
      { label: "Herman et al., A survey of quantum computing for finance (2022)", url: "https://arxiv.org/abs/2201.02773" },
    ],
    links: [
      { label: "Quantum for finance", href: "/industries/finance" },
      { label: "Quantum vs classical", href: "/quantum-vs-classical" },
    ],
  },
  {
    slug: "logistics-and-optimization-pilots",
    name: "Logistics and combinatorial optimisation",
    category: "applications",
    phase: "trough",
    x: 58,
    summary: "Routing, scheduling and similar problems are the most commonly advertised use case and among the hardest for quantum computers to improve on.",
    assessment: [
      "Most optimisation problems of business interest are NP-hard in general, and quantum computers are not expected to solve NP-hard problems efficiently. Grover-type methods give at most a quadratic speedup for search, and practical classical heuristics are excellent. Quantum annealing and QAOA are heuristics, and independent benchmarks have not shown a consistent advantage.",
      "The sector is therefore in the trough: pilots exist, but the claim that a quantum computer will optimise supply chains is not backed by evidence. Quantum-inspired classical algorithms sold under the same label sometimes deliver value that is really classical.",
    ],
    claims: [
      { claim: "Quantum computers solve NP-hard problems.", reality: "There is no known efficient quantum algorithm for NP-complete problems, and the BBBV result shows brute-force speedups are limited." },
    ],
    moves: {
      up: "A structured problem class where a quantum heuristic reliably beats tuned classical solvers.",
      down: "More benchmarks against classical solvers showing no gain.",
    },
    timeframe: "Uncertain",
    scores: { evidence: 2, readiness: 2, hype: 4 },
    sources: [
      { label: "Bennett, Bernstein, Brassard, Vazirani, Strengths and weaknesses of quantum computing (1997)", url: "https://arxiv.org/abs/quant-ph/9701001" },
    ],
    links: [
      { label: "Quantum annealing", href: "/dictionary/quantum-annealing" },
      { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    ],
  },
  {
    slug: "quantum-annealing",
    name: "Quantum annealing (D-Wave)",
    category: "hardware",
    phase: "slope",
    x: 80,
    summary: "A commercial product with real customers for narrow optimisation and sampling tasks. Claims of beyond-classical performance have been contested.",
    assessment: [
      "D-Wave sells systems and cloud access to annealing processors with thousands of qubits. The hardware is specialised: it solves a class of optimisation and sampling problems and cannot run Shor’s algorithm or general gate-based circuits. In 2025 the company published a result on simulating magnetic materials that it described as beyond classical. Other groups responded with classical simulations of similar systems, and the debate shows how advantage claims are now tested.",
      "We place annealing on the slope because expectations have settled into a narrow product category with paying users, even though the evidence for broad advantage is still weak.",
    ],
    claims: [
      { claim: "An annealer is a general quantum computer.", reality: "It is a special-purpose device and cannot run most quantum algorithms." },
    ],
    moves: {
      up: "Independent, reproducible advantage on a customer problem.",
      down: "Classical solvers consistently match annealers on real workloads.",
    },
    timeframe: "Available now for narrow uses",
    scores: { evidence: 3, readiness: 3, hype: 3 },
    sources: [
      { label: "King et al., Beyond-classical computation in quantum simulation, Science (2025), and the classical responses; read both" },
    ],
    links: [
      { label: "D-Wave profile", href: "/companies/d-wave" },
      { label: "Quantum annealing", href: "/dictionary/quantum-annealing" },
    ],
  },
  {
    slug: "topological-qubits",
    name: "Topological qubits (Microsoft)",
    category: "hardware",
    phase: "trough",
    x: 62,
    summary: "A high-risk approach that promises built-in error protection. Claims made in 2025 were disputed by other physicists.",
    assessment: [
      "The idea is to store information in exotic states called Majorana modes so that local noise cannot easily damage it, a concept connected to Kitaev’s work. Microsoft announced a topological chip in early 2025, and several physicists questioned whether the data showed the claimed topological behaviour. Earlier claims in this area were retracted, which explains the caution.",
      "We place it in the trough: the idea remains scientifically interesting, but a convincing topological qubit that outperforms conventional ones has not been established to the satisfaction of the wider community.",
    ],
    claims: [
      { claim: "Microsoft has built a topological quantum computer.", reality: "The company reported a device and measurements. Independent experts have asked for more evidence that the topological qubit works as claimed." },
    ],
    moves: {
      up: "Independent measurements of a topological qubit with low error rates.",
      down: "A further failure to reproduce key signatures.",
    },
    timeframe: "Unclear",
    scores: { evidence: 2, readiness: 1, hype: 3 },
    sources: [
      { label: "Microsoft Azure Quantum, Interferometric single-shot parity measurement in InAs–Al hybrid devices, Nature (2025), with published commentary" },
    ],
    links: [
      { label: "Microsoft profile", href: "/companies/microsoft" },
      { label: "Alexei Kitaev", href: "/people/alexei-kitaev" },
    ],
  },
  {
    slug: "superconducting-qubits",
    name: "Superconducting qubit processors",
    category: "hardware",
    phase: "slope",
    x: 78,
    summary: "The most mature platform, used by IBM, Google, Rigetti and others. Improving steadily, with scaling and wiring as the big challenges.",
    assessment: [
      "Superconducting chips offer fast gates and benefit from fabrication methods borrowed from the semiconductor industry. Error rates for two-qubit gates have improved to roughly the level needed for surface-code error correction, and cloud access has allowed thousands of researchers to run experiments.",
      "Challenges include cooling systems that must work near absolute zero, wiring for thousands of qubits, and rare error events caused by cosmic rays and material defects. Because the platform has several years of independent replication, we place it on the slope.",
    ],
    claims: [
      { claim: "Qubit count alone shows progress.", reality: "Error rates and connectivity determine what a chip can do. A larger noisy chip may not run longer circuits." },
    ],
    moves: {
      up: "Modular systems that connect multiple chips with low-loss links.",
      down: "Scaling limits from wiring, cooling or fabrication yield.",
    },
    timeframe: "Available now. Error-corrected scale in the late 2020s to 2030s",
    scores: { evidence: 4, readiness: 3, hype: 3 },
    sources: [
      { label: "Google Quantum AI (2024), arXiv 2408.13687", url: "https://arxiv.org/abs/2408.13687" },
      { label: "IBM Quantum roadmap: read the current version on IBM’s site" },
    ],
    links: [
      { label: "Superconducting qubit", href: "/dictionary/superconducting-qubit" },
      { label: "IBM profile", href: "/companies/ibm" },
      { label: "Quantum hardware", href: "/hardware" },
    ],
  },
  {
    slug: "trapped-ion-quantum-computers",
    name: "Trapped-ion quantum computers",
    category: "hardware",
    phase: "slope",
    x: 84,
    summary: "The highest gate fidelities of any platform and full connectivity, at the cost of slower operations and harder scaling.",
    assessment: [
      "Companies such as Quantinuum and IonQ use charged atoms held in electromagnetic traps. Two-qubit gate fidelities of 99.9 percent and above have been reported, and every qubit can interact with every other in a small system. Quantinuum has also published logical-qubit experiments and a certified-randomness demonstration with an outside partner.",
      "The slower clock speed matters for algorithms that need many operations, and scaling to thousands of qubits needs new trap architectures. The platform has a good record of independently confirmed results, so we place it on the slope.",
    ],
    claims: [
      { claim: "Highest fidelity means most powerful.", reality: "Fidelity is vital, but speed and scale also decide what runs." },
    ],
    moves: {
      up: "Modular ion-trap systems that scale past hundreds of high-fidelity qubits.",
      down: "Operation speed limits the algorithms that matter.",
    },
    timeframe: "Available now",
    scores: { evidence: 4, readiness: 3, hype: 3 },
    sources: [
      { label: "Quantinuum and IonQ technical papers and press materials; check against the arXiv versions" },
    ],
    links: [
      { label: "Trapped ion qubit", href: "/dictionary/trapped-ion-qubit" },
      { label: "Quantum hardware", href: "/hardware" },
    ],
  },
  {
    slug: "quantum-error-mitigation",
    name: "Error mitigation on noisy devices",
    category: "error-correction",
    phase: "slope",
    x: 69,
    summary: "Software techniques that reduce the effect of noise without full error correction. Useful for small experiments, but costs grow quickly with circuit size.",
    assessment: [
      "Error mitigation methods such as zero-noise extrapolation and probabilistic error cancellation run a circuit many times and combine the results to estimate what a noiseless run would have given. They helped extend the reach of noisy processors in recent years, including experiments IBM described as beyond brute-force classical simulation.",
      "The sampling overhead grows exponentially with the number of noisy operations in the general case, so mitigation does not scale to arbitrary circuits. It is a practical bridge and a research tool, not a substitute for fault tolerance. It sits on the slope because its realistic role is now well understood.",
    ],
    claims: [
      { claim: "Mitigation makes noisy chips as good as error-corrected ones.", reality: "It helps with shallow circuits and costs more runs as depth grows." },
    ],
    moves: {
      up: "Techniques that keep overhead polynomial for useful circuits.",
      down: "Classical simulations that reproduce mitigated results at scale.",
    },
    timeframe: "Available now, limited scale",
    scores: { evidence: 3, readiness: 3, hype: 2 },
    sources: [
      { label: "Kim et al., Evidence for the utility of quantum computing before fault tolerance, Nature 618 (2023), and the classical simulation papers that followed" },
    ],
    links: [
      { label: "NISQ", href: "/dictionary/nisq" },
      { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
    ],
  },
  {
    slug: "post-quantum-cryptography-migration",
    name: "Post-quantum cryptography migration",
    category: "cryptography",
    phase: "slope",
    x: 76,
    summary: "Standards are published and large providers have started deploying them. This is the most concrete, actionable part of the quantum story today.",
    assessment: [
      "NIST published the first post-quantum standards in August 2024: ML-KEM for key exchange and ML-DSA and SLH-DSA for signatures, with further algorithms selected later. Major browsers and content-delivery networks have added hybrid key exchange, so a growing share of web traffic already uses post-quantum protection. NIST’s transition guidance proposes deprecating quantum-vulnerable algorithms around 2030 and disallowing them by 2035.",
      "The reason for urgency is “harvest now, decrypt later”: data recorded today could be decrypted by a future machine. The work ahead is mostly inventory, testing and replacing keys across long-lived systems. This is a real programme with real deadlines, which is why we place it on the slope and not at the peak.",
    ],
    claims: [
      { claim: "We must migrate because encryption is already broken.", reality: "No quantum computer can currently break RSA or elliptic-curve keys in use. Migration is about long lead times." },
    ],
    moves: {
      up: "Faster progress on cryptographic agility, plus signature standards beyond the first set.",
      down: "A flaw found in a standardised scheme would force a rethink.",
    },
    timeframe: "Under way, with regulatory dates around 2030 to 2035",
    scores: { evidence: 4, readiness: 4, hype: 2 },
    sources: [
      { label: "NIST FIPS 203, ML-KEM", url: "https://csrc.nist.gov/pubs/fips/203/final" },
      { label: "NIST FIPS 204, ML-DSA", url: "https://csrc.nist.gov/pubs/fips/204/final" },
      { label: "NIST IR 8547, Transition to post-quantum cryptography standards" },
    ],
    links: [
      { label: "Post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
      { label: "Quantum vs blockchain", href: "/quantum-vs-blockchain" },
    ],
  },
  {
    slug: "q-day-and-bitcoin-headlines",
    name: "“Q-Day” and “quantum will break Bitcoin” headlines",
    category: "cryptography",
    phase: "peak",
    x: 21,
    summary: "A cryptographically relevant quantum computer is a serious long-term risk, but headlines that suggest an imminent break are not supported by hardware today.",
    assessment: [
      "In 2025, Craig Gidney of Google estimated that RSA-2048 could be factored with fewer than a million noisy qubits in under a week, a large fall from earlier estimates of tens of millions. That is a meaningful update, and it helps explain why agencies are pushing migration. It is also still far above the roughly one hundred physical qubits of today’s best error-corrected demonstrations, in the sense that machines of that scale do not exist.",
      "Headlines about Q-Day dates tend to mix a real risk with a specific date nobody can know. Blockchains face a real design problem because exposed public keys are permanent, and several projects are discussing upgrade paths. The risk is long-term and manageable if planned.",
    ],
    claims: [
      { claim: "A date for Q-Day has been set.", reality: "No credible date exists. Estimates range widely and depend on hardware progress." },
      { claim: "Bitcoin could be hacked next year.", reality: "No machine capable of this exists, and signature schemes can be upgraded in principle." },
    ],
    moves: {
      up: "Error-corrected machines with hundreds of logical qubits running long circuits.",
      down: "Estimates push the required scale up or hardware progress slows.",
    },
    timeframe: "Unknown. Treat as a planning risk, not a forecast",
    scores: { evidence: 2, readiness: 1, hype: 5 },
    sources: [
      { label: "Gidney, How to factor 2048 bit RSA integers with less than a million noisy qubits (2025)", url: "https://arxiv.org/abs/2505.15917" },
    ],
    links: [
      { label: "Quantum vs blockchain", href: "/quantum-vs-blockchain" },
      { label: "Shor’s algorithm", href: "/algorithms/shors-algorithm" },
    ],
  },
  {
    slug: "quantum-key-distribution",
    name: "Quantum key distribution (QKD)",
    category: "cryptography",
    phase: "trough",
    x: 49,
    summary: "Real networks exist, but several security agencies prefer post-quantum cryptography for most uses because QKD needs special hardware and has implementation weaknesses.",
    assessment: [
      "QKD exchanges keys using quantum states so that eavesdropping is detectable. Metropolitan networks and long fibre or satellite links have been built, notably in China and Europe. The physics is sound, but practical systems need dedicated hardware, trusted relay nodes for long distances, and careful implementation to avoid side-channel attacks.",
      "The NSA and some European agencies have said they do not recommend QKD for general use and prefer post-quantum cryptography, which runs on ordinary hardware. QKD may still find roles in specialised high-assurance links. The mismatch between sales claims and agency guidance is why we place it in the trough.",
    ],
    claims: [
      { claim: "QKD is unbreakable.", reality: "The protocol’s security is proven under assumptions. Real devices have flaws that have been attacked in research settings." },
    ],
    moves: {
      up: "Quantum repeaters that remove the need for trusted nodes.",
      down: "Wider agency guidance that rules out QKD for most customers.",
    },
    timeframe: "Available now for niche uses",
    scores: { evidence: 4, readiness: 2, hype: 4 },
    sources: [
      { label: "NSA, Quantum Key Distribution and Quantum Cryptography FAQ" },
      { label: "Bennett and Brassard, BB84 (1984)" },
    ],
    links: [
      { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
      { label: "E91 protocol", href: "/algorithms/e91-protocol" },
    ],
  },
  {
    slug: "quantum-internet-and-networking",
    name: "Quantum internet and quantum networking",
    category: "networking",
    phase: "trigger",
    x: 7,
    summary: "Small entanglement links between a few nodes have been demonstrated. A wide-area network that carries qubits is a long research programme.",
    assessment: [
      "Experiments have connected a handful of quantum nodes and distributed entanglement over fibre and via satellite. The main missing technology is the quantum repeater, which must store and relay entanglement over long distances. Laboratory demonstrations of repeater components exist, but a repeater chain that beats direct transmission is still being worked on.",
      "Near-term uses are modest: distributing keys, linking quantum processors into larger ones, and clock and sensor networks. We place the topic early on the curve because expectations of a general quantum internet are running far ahead of the working systems.",
    ],
    claims: [
      { claim: "A quantum internet is being switched on.", reality: "Test networks with a few nodes exist. A general-purpose network is a long-term goal." },
    ],
    moves: {
      up: "A multi-node repeater link that delivers entanglement faster than direct fibre.",
      down: "Stalled progress on quantum memories.",
    },
    timeframe: "Specialised links in the 2030s. General network much later",
    scores: { evidence: 2, readiness: 1, hype: 3 },
    sources: [
      { label: "Pompili et al., Realization of a multinode quantum network of remote solid-state qubits, Science 372 (2021)" },
      { label: "Yin et al., Satellite-based entanglement distribution over 1200 kilometers, Science 356 (2017)" },
    ],
    links: [
      { label: "Quantum networking fundamentals", href: "/learn/quantum-networking-fundamentals" },
      { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    ],
  },
  {
    slug: "quantum-sensing",
    name: "Quantum sensing and metrology",
    category: "networking",
    phase: "slope",
    x: 82,
    summary: "Sensors based on quantum effects, such as diamond defects and atom interferometers, are reaching real products. This is quieter and often more commercially ready than computing.",
    assessment: [
      "Quantum sensors use the sensitivity of delicate quantum states to magnetic fields, gravity, time and acceleration. Devices based on nitrogen-vacancy centres in diamond, optically pumped magnetometers for brain imaging, and cold-atom gravimeters are moving from laboratories to field trials. They do not require the huge scaling that computers need.",
      "Because the physics is established and the value proposition is concrete, sensing has less hype exposure than computing and sits on the slope. Many governments, including India under its national mission, list sensing alongside computing and communication.",
    ],
    claims: [
      { claim: "Quantum sensors will replace GPS everywhere soon.", reality: "Quantum inertial navigation is promising for niche uses, but fielded systems are limited." },
    ],
    moves: {
      up: "Cheaper, smaller devices in medical imaging or navigation.",
      down: "Competing conventional sensors close the gap.",
    },
    timeframe: "Early products now",
    scores: { evidence: 4, readiness: 3, hype: 2 },
    sources: [
      { label: "Degen, Reinhard, Cappellaro, Quantum sensing, Reviews of Modern Physics 89 (2017)" },
    ],
    links: [
      { label: "Industry readiness", href: "/industry-readiness" },
      { label: "Quantum computing in India", href: "/tracks/india" },
    ],
  },
  {
    slug: "atomic-clocks-and-quantum-random-numbers",
    name: "Atomic clocks and quantum random number generators",
    category: "networking",
    phase: "plateau",
    x: 94,
    summary: "Old and new quantum technologies that do a defined job reliably. They are rarely in the news but they are real products.",
    assessment: [
      "Atomic clocks, which exploit quantum transitions in atoms, underpin global time standards and satellite navigation. Quantum random number generators, sold in commercial modules for years, use quantum measurement outcomes as a source of randomness. These are mature enough that buyers purchase them for their specifications, not for the novelty.",
      "They are on the plateau because expectations are settled. They also show that quantum technologies can be commercially successful without a large computer.",
    ],
    claims: [
      { claim: "Quantum technology is all still experimental.", reality: "Some of it, including clocks and random number generation, is long established." },
    ],
    moves: {
      up: "Chip-scale optical clocks for consumer or telecom use.",
      down: "None expected in the near term.",
    },
    timeframe: "Available now",
    scores: { evidence: 5, readiness: 5, hype: 1 },
    sources: [
      { label: "National metrology institutes (NIST, NPL, NPL India) publish clock and timing standards" },
    ],
    links: [
      { label: "Quantum technology overview", href: "/learn" },
    ],
  },
  {
    slug: "certified-randomness",
    name: "Certified randomness",
    category: "applications",
    phase: "trigger",
    x: 14,
    summary: "A 2025 experiment used a quantum computer to generate randomness whose quality could be certified by a classical check. A promising first application with a real argument for advantage.",
    assessment: [
      "Quantinuum and JPMorgan Chase, with theory from Scott Aaronson and Shih-Han Hung and partner supercomputers, reported in 2025 that a trapped-ion machine had generated random bits and that a classical supercomputer verified their quality. The protocol relies on the difficulty of simulating random circuits, which ties it to the advantage experiments above.",
      "It is early: the demonstration is small, and the usefulness depends on whether anyone needs this form of certified randomness. It is a notable example of a task where advantage is checkable, and for that reason it is worth tracking.",
    ],
    claims: [
      { claim: "Quantum computers now give unbreakable randomness.", reality: "The experiment certifies randomness under specific assumptions, and the verification used a very large classical computer." },
    ],
    moves: {
      up: "Cheaper verification and a customer with a clear need.",
      down: "Classical spoofing of the protocol.",
    },
    timeframe: "Research stage",
    scores: { evidence: 3, readiness: 2, hype: 2 },
    sources: [
      { label: "Liu et al., Certified randomness using a trapped-ion quantum processor, Nature (2025)" },
    ],
    links: [
      { label: "Scott Aaronson", href: "/people/scott-aaronson" },
      { label: "Quantum advantage", href: "/dictionary/quantum-advantage" },
    ],
  },
  {
    slug: "quantum-computing-stocks",
    name: "Quantum computing company valuations",
    category: "market",
    phase: "peak",
    x: 25,
    summary: "Listed quantum companies saw sharp price rises and falls in 2024 and 2025. Revenues remain small compared with valuations.",
    assessment: [
      "Shares of several listed quantum companies rose steeply in 2024 and 2025 and have been volatile since. Most of these businesses earn revenue from research contracts, cloud access and government programmes, and the sums are small relative to market value. Private funding has also been strong, helped by national programmes.",
      "Markets move on announcements, which is why this tracker watches the gap between valuation and demonstrated usefulness. This is not investment advice and we express no view on any share price. The pattern of a rapid rise on expectations is the textbook mark of the peak.",
    ],
    claims: [
      { claim: "A rising share price shows the technology works.", reality: "Prices reflect expectations and sentiment. Check revenue, customers and published results." },
    ],
    moves: {
      up: "Recurring commercial revenue from solved customer problems.",
      down: "A sector-wide correction or funding drought.",
    },
    timeframe: "Ongoing",
    scores: { evidence: 2, readiness: 2, hype: 5 },
    sources: [
      { label: "Company annual reports and filings, read directly. Not investment advice" },
    ],
    links: [
      { label: "Investment tracker", href: "/investment-tracker" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
  {
    slug: "quantum-as-a-service",
    name: "Quantum cloud access (quantum as a service)",
    category: "market",
    phase: "slope",
    x: 74,
    summary: "Cloud access to real quantum hardware has made learning and research accessible, though paying demand for production workloads is still small.",
    assessment: [
      "IBM, Amazon Braket, Azure Quantum and others let anyone run circuits on real or simulated devices. This has been the biggest driver of education and research, including for students in India and Singapore. Many free tiers make it cheap to learn.",
      "Revenue from production workloads is still limited, with much spending coming from research, government and corporate exploration. The model is real and useful, so it is on the slope, with realistic expectations of who the users are.",
    ],
    claims: [
      { claim: "Companies are running production workloads on quantum clouds.", reality: "Mostly exploratory work and research. Production use is rare." },
    ],
    moves: {
      up: "Repeat-paying customers with workloads that depend on quantum hardware.",
      down: "Consolidation of providers as funding tightens.",
    },
    timeframe: "Available now",
    scores: { evidence: 4, readiness: 4, hype: 2 },
    sources: [
      { label: "Provider documentation: IBM Quantum, Amazon Braket, Azure Quantum" },
    ],
    links: [
      { label: "Frameworks", href: "/frameworks" },
      { label: "Vendor comparison", href: "/vendor-comparison" },
    ],
  },
];
