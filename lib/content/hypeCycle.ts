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
  sources: { label: string; url: string; note: string }[];
  links: { label: string; href: string }[];
};

export const HYPE_REVIEWED = "December 2026";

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
      "Quantum error correction crossed an important line in the last few years. Google’s 2024 surface-code experiment showed that making the code larger reduced the logical error rate, which is the below-threshold behaviour theory had predicted for two decades. A Harvard-led team ran circuits on up to 48 logical qubits encoded in a neutral-atom array. This is real progress and it is why the field’s tone has changed.",
      "What has not been shown is a computation long enough and wide enough to matter. Vendor roadmaps describe much larger machines. IBM, for example, has published a plan for a system called Starling in 2029 with 200 logical qubits able to run 100 million gates. These are plans, not results, and we treat any date as a target until the hardware is shown working. We place it near the peak because the technical case is credible while public expectations, especially for dates, are running ahead of demonstrated scaling.",
    ],
    claims: [
      { claim: "Error correction is solved.", reality: "A distance-7 surface-code memory is a milestone. Fault-tolerant gates, fast decoding and thousands of logical qubits operating together have not been shown." },
      { claim: "Useful machines arrive by 2030.", reality: "That is a vendor target, such as IBM’s plan for 2029. A plan becomes evidence only when a machine runs the promised number of logical gates." },
    ],
    moves: {
      up: "A logical-qubit computation with many logical gates and error rates that keep falling as the machine grows.",
      down: "Scaling stalls because of wiring, cooling, decoding speed or correlated errors, or roadmap dates slip repeatedly.",
    },
    timeframe: "Early useful machines: late 2020s to mid 2030s, with high uncertainty",
    scores: { evidence: 3, readiness: 1, hype: 4 },
    sources: [
      { label: "Acharya et al. (Google Quantum AI), Quantum error correction below the surface code threshold, Nature, arXiv 2408.13687 (2024)", url: "https://arxiv.org/abs/2408.13687", note: "Distance-7 surface-code memory on 101 qubits with 0.143% logical error per cycle; error fell by a factor of 2.14 each time the code distance grew by two." },
      { label: "IBM Quantum blog, IBM lays out clear path to fault-tolerant quantum computing (June 2025)", url: "https://www.ibm.com/quantum/blog/large-scale-ftqc", note: "IBM’s plan for Starling in 2029: 200 logical qubits running 100 million gates, using bivariate bicycle qLDPC codes." },
      { label: "Bluvstein et al., Logical quantum processor based on reconfigurable atom arrays, Nature, arXiv 2312.03982 (2023)", url: "https://arxiv.org/abs/2312.03982", note: "Neutral-atom processor with up to 280 physical qubits, running algorithms on up to 48 logical qubits." },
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
      "Neutral-atom systems trap individual atoms with focused lasers and use them as qubits. A Caltech group trapped more than 6,100 atoms in a single tweezer array, with coherence times of about 12.6 seconds, and a Harvard-led group ran logical-qubit circuits on up to 48 logical qubits using up to 280 physical atoms. The number of qubits is large and the connectivity can be reconfigured, which suits error-correcting codes.",
      "The limits are speed and repeatability. Gate operations are slower than in superconducting chips, atoms are lost during runs, and keeping an array full while computing is an engineering problem. Holding many atoms is not the same as computing with all of them at once, and the public story often leads with atom counts. That gap between the scaling headline and deep, repeated computation is why we place the platform near the peak rather than on the slope.",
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
      { label: "Manetsch et al. (Endres group, Caltech), A tweezer array with 6100 highly coherent atomic qubits, Nature, arXiv 2403.12021 (2024)", url: "https://arxiv.org/abs/2403.12021", note: "More than 6,100 atoms in about 12,000 sites, 12.6 s coherence, imaging fidelity above 99.99%." },
      { label: "Bluvstein et al., Logical quantum processor based on reconfigurable atom arrays, Nature, arXiv 2312.03982 (2023)", url: "https://arxiv.org/abs/2312.03982", note: "Neutral-atom processor with up to 280 physical qubits, running algorithms on up to 48 logical qubits." },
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
      "In 2019 Google reported that its Sycamore chip sampled the output of random circuits in minutes, a task it estimated would take a supercomputer thousands of years. Later work by classical researchers, using tensor-network methods and large clusters, narrowed that gap considerably. A University of Science and Technology of China group reported a photonic boson-sampling experiment, Jiuzhang, that it estimated ran about 10^14 times faster than the best classical simulation. In October 2025 Google reported a Quantum Echoes experiment on its Willow chip that it describes as a verifiable advantage, about 13,000 times faster than its best classical estimate, while noting that the comparison is against known classical algorithms.",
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
      { label: "Arute et al., Quantum supremacy using a programmable superconducting processor, Nature 574, 505–510 (2019)", url: "https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor/", note: "53-qubit Sycamore sampled random circuits in about 200 seconds; the paper estimated 10,000 years for a supercomputer." },
      { label: "Pan and Zhang, Simulating the Sycamore quantum supremacy circuits (2021), arXiv 2103.03074", url: "https://arxiv.org/abs/2103.03074", note: "Tensor-network simulation that greatly reduced the classical cost of the Sycamore task." },
      { label: "Zhong et al., Quantum computational advantage using photons, Science (2020), arXiv 2012.01625", url: "https://arxiv.org/abs/2012.01625", note: "Gaussian boson sampling with 100 modes and up to 76 detected photons; claimed about 10^14 faster sampling than classical methods." },
      { label: "Google Research blog, A verifiable quantum advantage (October 2025)", url: "https://research.google/blog/a-verifiable-quantum-advantage/", note: "Quantum Echoes on Willow: about 13,000 times faster than the best known classical estimate, published in Nature." },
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
      "Quantum machine learning had a burst of interest after algorithms like HHL for linear systems and related proposals for recommendation and classification. The headline speedups depended on loading classical data into a quantum state efficiently and on reading out only a small summary. Aaronson’s 2015 essay “Read the fine print” set out the conditions these speedups depend on. In 2018, Ewin Tang showed that for the recommendation-systems problem a classical algorithm could match the quantum one up to a polynomial factor, which removed the claimed exponential advantage there.",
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
      { label: "Harrow, Hassidim and Lloyd, Quantum algorithm for linear systems of equations, Physical Review Letters 103, 150502 (2009), arXiv 0811.3171", url: "https://arxiv.org/abs/0811.3171", note: "Exponential speedup for sparse, well-conditioned systems when only a summary of the solution is needed." },
      { label: "Aaronson, Read the fine print, Nature Physics 11, 291–293 (2015)", url: "https://www.nature.com/articles/nphys3272", note: "Lists the caveats behind quantum machine learning speedups, including data loading and output." },
      { label: "Tang, A quantum-inspired classical algorithm for recommendation systems (2018), arXiv 1807.04271", url: "https://arxiv.org/abs/1807.04271", note: "Classical algorithm matching the quantum recommendation algorithm up to a polynomial factor." },
      { label: "McClean et al., Barren plateaus in quantum neural network training landscapes, Nature Communications 9, 4812 (2018)", url: "https://www.arxiv.org/abs/1803.11173", note: "Gradients vanish exponentially with qubit count for many random parameterised circuits." },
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
      "The variational quantum eigensolver was designed for noisy intermediate-scale devices. It splits the work between a quantum circuit and a classical optimiser, which reduces circuit depth. The first demonstration, by Peruzzo and colleagues in 2014, computed the ground-state energy of the helium hydride ion on a small photonic processor. Scaling it to molecules where classical methods struggle has run into measurement cost, noise and the difficulty of optimising many parameters.",
      "Preskill’s 2018 paper that named the NISQ era already warned that a 100-qubit noisy machine would not change the world right away. The long-term case for chemistry now leans on fault-tolerant algorithms. That is why we separate the two: the noisy version is in the trough, and the fault-tolerant version appears further down this tracker.",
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
      { label: "Peruzzo et al., A variational eigenvalue solver on a photonic quantum processor, Nature Communications 5, 4213 (2014), arXiv 1304.3061", url: "https://www.arxiv.org/abs/1304.3061", note: "First VQE run: ground-state energy of HeH+ on a photonic chip with a classical optimiser." },
      { label: "Preskill, Quantum computing in the NISQ era and beyond, Quantum 2, 79 (2018)", url: "https://arxiv.org/abs/1801.00862", note: "Defines NISQ devices of roughly 50 to 100 qubits and the limits that noise places on circuit size." },
      { label: "McClean et al., Barren plateaus in quantum neural network training landscapes (2018)", url: "https://www.arxiv.org/abs/1803.11173", note: "Explains why optimising many circuit parameters can become very hard." },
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
      "Lloyd’s 1996 paper showed that a quantum computer can efficiently simulate local quantum systems, which makes chemistry and materials the natural job for one. Reiher and colleagues later studied nitrogen fixation in the enzyme nitrogenase and concluded that the needed calculation is feasible in reasonable time on a small error-corrected quantum computer, even after counting the overhead of error correction.",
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
      { label: "Lloyd, Universal quantum simulators, Science 273, 1073–1077 (1996)", url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf", note: "Shows quantum computers can efficiently simulate local quantum systems." },
      { label: "Reiher et al., Elucidating reaction mechanisms on quantum computers, PNAS 114 (2017), arXiv 1605.03590", url: "https://arxiv.org/abs/1605.03590v2", note: "Resource estimate for the nitrogenase reaction mechanism on an error-corrected machine." },
      { label: "Acharya et al. (Google Quantum AI), Quantum error correction below the surface code threshold, Nature, arXiv 2408.13687 (2024)", url: "https://arxiv.org/abs/2408.13687", note: "Distance-7 surface-code memory on 101 qubits with 0.143% logical error per cycle; error fell by a factor of 2.14 each time the code distance grew by two." },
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
      "A 2023 review by researchers from quantum and pharmaceutical groups, Santagati and colleagues, looked at where quantum computers could help drug design. They chose to discuss only fault-tolerant machines, because running times on noisy hardware are hard to estimate and measurement counts can grow quickly with circuit depth. Their conclusion is that the clearest advantage is for strongly correlated electronic structure, which is a small part of drug design.",
      "The same review notes that quantities such as binding affinity need billions of single-point calculations, so quantum computers would have to help a much broader set of problems to change the pipeline. Even a perfect molecular simulator would address one stage of a long process. We place the topic at the peak because of the distance between the marketing and the evidence, not because the idea is wrong.",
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
      { label: "Santagati et al., Drug design on quantum computers (2023), arXiv 2301.04114", url: "https://ar5iv.labs.arxiv.org/html/2301.04114", note: "Review focused on fault-tolerant machines; finds a clear but narrow niche in strongly correlated electronic structure." },
      { label: "Reiher et al., Elucidating reaction mechanisms on quantum computers (2017)", url: "https://arxiv.org/abs/1605.03590v2", note: "Example of a careful resource estimate for a chemistry problem." },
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
      "The survey by Herman and colleagues, maps the finance problems quantum algorithms might help with: optimisation, simulation and machine learning. Problem sizes run on current hardware are small, and any announced gain should be read through the baseline question: which classical method was used, and how well tuned was it?",
      "The more principled argument concerns Monte Carlo risk calculations. Amplitude estimation gives a quadratic speedup over classical Monte Carlo sampling in theory. A quadratic gain shrinks once error-correction overhead and slower quantum clock speeds are counted, so it needs large fault-tolerant machines to pay off. Treat finance as a long-term application with a lot of near-term marketing.",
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
      { label: "Herman et al., A survey of quantum computing for finance (2022), arXiv 2201.02773", url: "https://arxiv.org/abs/2201.02773", note: "Survey of optimisation, simulation and machine-learning proposals for finance." },
      { label: "Bennett, Bernstein, Brassard and Vazirani, Strengths and weaknesses of quantum computing (1997)", url: "https://arxiv.org/abs/quant-ph/9701001", note: "Proves that unstructured search speedups are at most quadratic." },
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
      "Most optimisation problems of business interest are NP-hard in general, and quantum computers are not expected to solve NP-hard problems efficiently. Grover-type methods give at most a quadratic speedup for search, and practical classical heuristics are excellent. Quantum annealing and the quantum approximate optimisation algorithm (QAOA) are heuristics. QAOA’s original paper proved only that its simplest version finds a cut at least 0.6924 times the best one on a specific graph family, and we have not seen a consistent advantage in published benchmarks.",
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
      { label: "Bennett, Bernstein, Brassard and Vazirani, Strengths and weaknesses of quantum computing (1997)", url: "https://arxiv.org/abs/quant-ph/9701001", note: "Limits brute-force search speedups to quadratic." },
      { label: "Farhi, Goldstone and Gutmann, A quantum approximate optimization algorithm (2014), arXiv 1411.4028", url: "https://ar5iv.labs.arxiv.org/html/1411.4028", note: "Introduces QAOA; at depth one it finds at least 0.6924 of the optimal MaxCut on 3-regular graphs." },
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
      "D-Wave sells systems and cloud access to annealing processors. The hardware is specialised: it solves a class of optimisation and sampling problems and cannot run Shor’s algorithm or general gate-based circuits. In 2025 King and colleagues at D-Wave published a Science paper on simulating the dynamics of magnetic spin glasses that they described as beyond the reach of classical computation. A Flatiron Institute team led by Joseph Tindall answered with tensor-network simulations of the same models, reporting comparable accuracy with modest computing resources. The exchange shows how advantage claims are now tested.",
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
      { label: "King et al., Beyond-classical computation in quantum simulation, Science (2025), arXiv 2403.00910", url: "https://arxiv.org/abs/2403.00910", note: "D-Wave’s claim of beyond-classical spin-glass dynamics on an annealer." },
      { label: "Tindall et al., Dynamics of disordered quantum systems with two- and three-dimensional tensor networks (2025), arXiv 2503.05693", url: "https://arxiv.org/abs/2503.05693", note: "Classical tensor-network response reporting comparable accuracy with modest resources." },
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
      "The idea is to store information in exotic states called Majorana modes so that local noise cannot easily damage it, a concept connected to Kitaev’s work. Microsoft announced a chip called Majorana 1 on 19 February 2025, describing eight topological qubits and a design meant to scale to a million. Its Nature paper on parity measurement was published the same week. Physicist Henry Legg published a comment arguing that the protocol used to show a superconducting gap is not a reliable diagnostic, so the core findings should be revisited. A 2018 Nature paper claiming quantized Majorana conductance was retracted in 2021 after recalibration moved the key values, which explains the caution.",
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
      { label: "Microsoft Azure Quantum blog, Microsoft unveils Majorana 1 (19 February 2025)", url: "https://azure.microsoft.com/en-us/blog/quantum/2025/02/19/microsoft-unveils-majorana-1-the-worlds-first-quantum-processor-powered-by-topological-qubits/", note: "Microsoft’s own description of the chip and its goals." },
      { label: "Microsoft Azure Quantum, Interferometric single-shot parity measurement in InAs–Al hybrid devices, Nature (2025)", url: "https://www.nature.com/nature-index/article/10.1038/s41586-024-08445-2", note: "The peer-reviewed measurement paper behind the announcement." },
      { label: "Legg, Comment on “Interferometric single-shot parity measurement in InAs–Al hybrid devices” (2025), arXiv 2503.08944", url: "https://arxiv.org/abs/2503.08944", note: "Argues the topological gap protocol is not a reliable diagnostic." },
      { label: "Retraction Note: Quantized Majorana conductance, Nature 591, E30 (2021)", url: "https://www.nature.com/articles/s41586-021-03373-x", note: "Authors withdrew the 2018 claim after recalibrating their data." },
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
      "Superconducting chips offer fast gates and benefit from fabrication methods borrowed from the semiconductor industry. Google’s 2024 experiment showed a surface code whose logical error fell as the code grew, which means its physical error rates are below the threshold that error correction needs. Cloud services from IBM and Amazon Braket give anyone access to such chips.",
      "Challenges include cooling systems that must work near absolute zero, wiring for thousands of qubits, and rare error bursts. A Google team showed in 2021 that a cosmic-ray or radioactive particle hitting the chip releases a burst of quasiparticles that disturbs every qubit at once, which error correction has to handle. Because the platform has several years of independent replication, we place it on the slope.",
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
      { label: "Acharya et al. (Google Quantum AI), Quantum error correction below the surface code threshold, Nature, arXiv 2408.13687 (2024)", url: "https://arxiv.org/abs/2408.13687", note: "Distance-7 surface-code memory on 101 qubits with 0.143% logical error per cycle; error fell by a factor of 2.14 each time the code distance grew by two." },
      { label: "McEwen et al., Resolving catastrophic error bursts from cosmic rays in large arrays of superconducting qubits, Nature Physics (2021)", url: "https://research.google/pubs/resolving-catastrophic-error-bursts-from-cosmic-rays-in-large-arrays-of-superconducting-qubits/", note: "Particle impacts cause chip-wide, correlated errors." },
      { label: "IBM Quantum blog, IBM lays out clear path to fault-tolerant quantum computing (June 2025)", url: "https://www.ibm.com/quantum/blog/large-scale-ftqc", note: "IBM’s plan for Starling in 2029: 200 logical qubits running 100 million gates, using bivariate bicycle qLDPC codes." },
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
      "Companies such as Quantinuum and IonQ use charged atoms held in electromagnetic traps. Quantinuum reported a two-qubit gate fidelity of 99.914 percent across all qubit pairs on its commercial H1-1 machine in April 2024, and a 2025 preprint by Hughes and colleagues reported trapped-ion two-qubit gates above 99.99 percent. Every qubit can interact with every other in a small system. Quantinuum’s H2 machine was also used for the certified-randomness experiment described further down this page.",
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
      { label: "Quantinuum news, 99.9% two-qubit gate fidelity on H1-1 (16 April 2024)", url: "https://quantinuum.com/news/quantinuum-extends-its-significant-lead-in-quantum-computing-achieving-historic-milestones-for-hardware-fidelity-and-quantum-volume", note: "Reports 99.914(3)% two-qubit fidelity across all qubit pairs. A company announcement, so read it with that in mind." },
      { label: "Hughes et al., Trapped-ion two-qubit gates with >99.99% fidelity without ground-state cooling (2025), arXiv 2510.17286", url: "https://arxiv.org/abs/2510.17286", note: "Estimated two-qubit gate error of 8.4×10⁻⁵." },
      { label: "Amazon Braket developer guide, supported devices", url: "https://docs.aws.amazon.com/braket/latest/developerguide/braket-devices.html", note: "Lists IonQ and AQT trapped-ion machines among the devices on the service." },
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
      "Error mitigation methods such as zero-noise extrapolation and probabilistic error cancellation run a circuit many times and combine the results to estimate what a noiseless run would have given. In 2023 an IBM team led by Youngseok Kim used them on a 127-qubit processor and argued the results were beyond brute-force classical simulation. Soon after, a Flatiron Institute group reproduced the same kicked Ising experiment with tensor networks, more accurately than the processor, using a single computer node, with the key calculations timed on a laptop.",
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
      { label: "Kim et al., Evidence for the utility of quantum computing before fault tolerance, Nature 618, 500–505 (2023)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970/", note: "127-qubit experiment using zero-noise extrapolation and probabilistic error cancellation." },
      { label: "Tindall et al., Efficient tensor network simulation of IBM’s Eagle kicked Ising experiment, PRX Quantum (2024), arXiv 2306.14887", url: "https://ar5iv.labs.arxiv.org/html/2306.14887", note: "Classical simulation of the same experiment with higher accuracy on modest hardware." },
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
      "NIST published the first post-quantum standards on 13 August 2024: FIPS 203 (ML-KEM) for key exchange, and FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) for signatures. In March 2025 it selected HQC as a backup key-exchange algorithm built on different mathematics, with a final standard expected in 2027. Cloudflare reported in October 2025 that most human traffic to its network already used the hybrid X25519MLKEM768 key exchange, which recent versions of all major browsers enable by default. NIST’s final transition report, IR 8547, published in October 2026, deprecates quantum-vulnerable algorithms such as RSA and elliptic-curve schemes after 2030 and disallows them after 2035.",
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
      { label: "NIST FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (13 August 2024)", url: "https://csrc.nist.gov/pubs/fips/203/final", note: "Defines ML-KEM-512, ML-KEM-768 and ML-KEM-1024." },
      { label: "NIST FIPS 204, Module-Lattice-Based Digital Signature Standard (13 August 2024)", url: "https://csrc.nist.gov/pubs/fips/204/final", note: "Defines ML-DSA signatures." },
      { label: "NIST FIPS 205, Stateless Hash-Based Digital Signature Standard (13 August 2024)", url: "https://csrc.nist.gov/pubs/fips/205/final", note: "Defines SLH-DSA, a hash-based signature scheme." },
      { label: "NIST news, NIST selects HQC as fifth algorithm for post-quantum encryption (11 March 2025)", url: "https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption", note: "HQC is a code-based backup to ML-KEM; final standard expected in 2027." },
      { label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (final, October 2026)", url: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf", note: "RSA, ECDSA and EdDSA deprecated after 2030 and disallowed after 2035." },
      { label: "Cloudflare blog, State of the post-quantum Internet in 2025 (28 October 2025)", url: "https://blog.cloudflare.com/pq-2025", note: "Most human traffic to Cloudflare used post-quantum key agreement by late October 2025." },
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
      "In 2025, Craig Gidney of Google estimated that RSA-2048 could be factored with fewer than a million noisy qubits in under a week. That is a meaningful update, and it helps explain why agencies are pushing migration. It is also far above the 101 physical qubits in Google’s below-threshold surface-code memory or the 280 atoms in the largest logical-qubit runs, and no machine of that size exists.",
      "Headlines about Q-Day dates tend to mix a real risk with a specific date nobody can know. Blockchains face a real design problem because a public key that has already been revealed on the chain stays public, so moving funds to new signature schemes needs planning. NIST’s schedule for retiring today’s signature algorithms after 2030 gives a sense of the time scale. The risk is long-term and manageable if planned.",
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
      { label: "Gidney, How to factor 2048 bit RSA integers with less than a million noisy qubits (2025), arXiv 2505.15917", url: "https://arxiv.org/abs/2505.15917", note: "Under a week with fewer than a million qubits at 0.1% error rates." },
      { label: "Acharya et al. (Google Quantum AI), Quantum error correction below the surface code threshold, Nature, arXiv 2408.13687 (2024)", url: "https://arxiv.org/abs/2408.13687", note: "Distance-7 surface-code memory on 101 qubits with 0.143% logical error per cycle; error fell by a factor of 2.14 each time the code distance grew by two." },
      { label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (final, October 2026)", url: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf", note: "The official schedule for retiring quantum-vulnerable algorithms." },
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
      "QKD exchanges keys using quantum states so that eavesdropping is detectable. Long links have been built, including a Chinese satellite experiment in 2017 that distributed entangled photons to ground stations 1,203 kilometres apart. The physics is sound, but practical systems need dedicated hardware, trusted relay nodes for long distances, and careful implementation to avoid side-channel attacks.",
      "The US National Security Agency says it does not recommend QKD for national security systems, lists practical limitations, and prefers post-quantum cryptography, which runs on ordinary hardware. QKD may still find roles in specialised high-assurance links. The mismatch between sales claims and agency guidance is why we place it in the trough.",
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
      { label: "NSA, Quantum Key Distribution (QKD) and Quantum Cryptography (QC)", url: "https://www.nsa.gov/Cybersecurity/Quantum-Key-Distribution-QKD-and-Quantum-Cryptography-QC/", note: "Explains why the NSA does not recommend QKD for national security systems." },
      { label: "Bennett and Brassard, Quantum cryptography: public key distribution and coin tossing (1984), reprinted in Theoretical Computer Science 560 (2014), arXiv 2003.06557", url: "https://arxiv.org/abs/2003.06557", note: "The original BB84 protocol." },
      { label: "Yin et al., Satellite-based entanglement distribution over 1200 kilometers, Science 356, 1140–1144 (2017), arXiv 1707.01339", url: "https://arxiv.org/abs/1707.01339", note: "Entanglement shared between ground stations 1,203 km apart." },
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
      "A Delft team linked three nodes built from diamond defects in 2021, created a three-node entangled state and swapped entanglement between them, and a Chinese satellite distributed entanglement over 1,203 kilometres in 2017. The main missing technology is the quantum repeater, which must store and relay entanglement over long distances. Laboratory demonstrations of repeater components exist, but a repeater chain that beats direct transmission is still being worked on.",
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
      { label: "Pompili et al., Realization of a multinode quantum network of remote solid-state qubits, Science 372 (2021), arXiv 2102.04471", url: "https://arxiv.org/pdf/2102.04471", note: "Three-node network of NV-centre qubits with entanglement swapping." },
      { label: "Yin et al., Satellite-based entanglement distribution over 1200 kilometers, Science 356 (2017)", url: "https://arxiv.org/abs/1707.01339", note: "Satellite link for entanglement." },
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
      "Quantum sensors use the sensitivity of delicate quantum states to magnetic fields, gravity, time and acceleration. A widely cited review by Degen, Reinhard and Cappellaro names spin qubits such as defects in diamond, trapped ions and flux qubits as the most common sensing platforms. A sensor needs only a few well-controlled quantum systems, so it does not require the huge scaling that computers need.",
      "Because the physics is established and the value proposition is concrete, sensing has less hype exposure than computing and sits on the slope. India’s National Quantum Mission, approved in April 2023 with a budget of about ₹6,003.65 crore to 2030–31, sets targets for magnetometers of 1 femtotesla per root hertz in atomic systems and for atomic clocks, and runs a thematic hub for sensing and metrology alongside computing and communication.",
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
      { label: "Degen, Reinhard and Cappellaro, Quantum sensing, Reviews of Modern Physics 89, 035002 (2017), arXiv 1611.02427", url: "https://www.arxiv.org/abs/1611.02427", note: "Review of quantum sensing principles and platforms." },
      { label: "Press Information Bureau, Government of India, National Quantum Mission update (March 2025)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2111953", note: "Budget, period, sensing targets and the four thematic hubs." },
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
      "Atomic clocks, which exploit quantum transitions in atoms, underpin time standards. NIST’s cesium fountain clocks, for example, help define official time in the United States. Quantum random number generators use quantum measurement outcomes as a source of randomness, and a major review in Reviews of Modern Physics calls quantum random number generation one of the most mature quantum technologies. Their value is judged by specifications such as bit rate and the quality of the randomness, not by novelty.",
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
      { label: "NIST, Cesium fountain atomic clocks", url: "https://www.nist.gov/pml/time-and-frequency-division/time-realization/cesium-fountain-atomic-clocks", note: "How NIST’s primary frequency standards work." },
      { label: "Herrero-Collantes and Garcia-Escartin, Quantum random number generators, Reviews of Modern Physics 89, 015004 (2017), arXiv 1604.03304", url: "https://arxiv.org/abs/1604.03304", note: "Review of QRNG designs; calls them one of the most mature quantum technologies." },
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
      "Quantinuum and JPMorgan Chase, with theory from Scott Aaronson and Shih-Han Hung and partner supercomputers, reported in 2025 that the 56-qubit H2-1 trapped-ion machine had generated 71,313 certified random bits, with the verification run on several supercomputers at a combined 1.1×10^18 operations per second. The protocol relies on the difficulty of simulating random circuits, which ties it to the advantage experiments above.",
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
      { label: "Liu et al., Certified randomness using a trapped-ion quantum processor, Nature (2025), arXiv 2503.20498", url: "https://arxiv.org/abs/2503.20498", note: "56-qubit H2-1, 71,313 certified bits, verification on multiple supercomputers." },
      { label: "Google Research blog, A verifiable quantum advantage (October 2025)", url: "https://research.google/blog/a-verifiable-quantum-advantage/", note: "A second route to checkable quantum results." },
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
    summary: "Share prices of listed quantum companies move on announcements. The test is revenue and published results, which anyone can read in the companies’ own filings.",
    assessment: [
      "Listed quantum companies file annual and quarterly reports with regulators. In the United States these are free to read on the SEC’s EDGAR system, which lets you search by company name or ticker and read the full filings. Those documents say where revenue comes from, such as research contracts, cloud access and government programmes, and how large it is. Compare that with market value yourself rather than relying on headlines. Governments are also funding the field directly; India’s National Quantum Mission, for example, has a budget of about ₹6,003.65 crore.",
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
      { label: "U.S. Securities and Exchange Commission, EDGAR full-text search and access", url: "https://www.sec.gov/edgar/search-and-access", note: "Free access to company filings, searchable by name or ticker. Not investment advice." },
      { label: "Press Information Bureau, Government of India, National Quantum Mission update (March 2025)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2111953", note: "Example of public funding in the sector." },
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
      "IBM Quantum and Amazon Braket let anyone run circuits on real or simulated devices. Braket lists machines from AQT, IonQ, IQM, QuEra and Rigetti, plus managed simulators. IBM’s free Open Plan gives up to 10 minutes of quantum processor time in each 28-day window, which is enough to learn on real hardware.",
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
      { label: "IBM Quantum Platform documentation, Plans overview", url: "https://quantum.cloud.ibm.com/docs/guides/plans-overview", note: "Open, Flex, Pay-As-You-Go, Premium and On-Prem plans; the Open Plan is free." },
      { label: "Amazon Braket developer guide, supported devices", url: "https://docs.aws.amazon.com/braket/latest/developerguide/braket-devices.html", note: "Hardware providers and simulators available on Braket." },
    ],
    links: [
      { label: "Frameworks", href: "/frameworks" },
      { label: "Vendor comparison", href: "/vendor-comparison" },
    ],
  },
];
