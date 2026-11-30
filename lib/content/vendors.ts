export const VENDORS_REVIEWED = "November 2026";

export type VendorKind = "hardware" | "software";
export type Modality =
  | "superconducting"
  | "trapped-ion"
  | "neutral-atom"
  | "photonic"
  | "annealing"
  | "bosonic"
  | "topological"
  | "software";

export type UseTag =
  | "learning"
  | "research"
  | "high-fidelity"
  | "optimization"
  | "quantum-ml"
  | "enterprise"
  | "on-prem"
  | "simulation"
  | "error-suppression"
  | "algorithms";

export type VendorEval = {
  slug: string;
  kind: VendorKind;
  modality: Modality;
  tags: UseTag[];
  access: string;
  /** 1 to 5, editorial. */
  scores: { maturity: number; ecosystem: number; learner: number; enterprise: number };
  chooseIf: string;
  skipIf: string;
  verify: string[];
};

export const modalityInfo: Record<
  Modality,
  { label: string; how: string; strengths: string[]; limits: string[]; suits: string }
> = {
  superconducting: {
    label: "Superconducting circuits",
    how: "Tiny electrical circuits cooled to near absolute zero behave as qubits and are controlled with microwave pulses.",
    strengths: ["Very fast gates", "Uses chip-fabrication methods from the semiconductor industry", "The largest ecosystem of tools, tutorials and cloud access"],
    limits: ["Needs dilution refrigerators", "Qubit connections are mostly local, so some algorithms need extra operations", "Coherence times are shorter than in ion or atom systems"],
    suits: "Learners, researchers and teams that want broad tooling and fast experiments.",
  },
  "trapped-ion": {
    label: "Trapped ions",
    how: "Individual charged atoms are held in electromagnetic traps and manipulated with lasers.",
    strengths: ["Some of the highest published gate accuracies", "Any qubit can interact with any other in small systems", "Long coherence times"],
    limits: ["Gates are slower", "Scaling to many qubits needs complex trap and laser engineering"],
    suits: "Work where circuit quality matters more than speed, such as error-correction research and precise small circuits.",
  },
  "neutral-atom": {
    label: "Neutral atoms",
    how: "Uncharged atoms are held by focused laser beams called optical tweezers and moved into arrangements.",
    strengths: ["Large arrays of atoms", "Reconfigurable layouts", "A natural fit for simulating spin models"],
    limits: ["Slower cycle times", "Atom loss during runs", "Deep circuits are still hard"],
    suits: "Quantum simulation of lattice and spin problems, and research into error correction with atom arrays.",
  },
  photonic: {
    label: "Photonic",
    how: "Qubits are encoded in particles of light and processed with optical circuits and detectors.",
    strengths: ["Operates at or near room temperature for many components", "Natural fit for networking", "Compatible with chip-making"],
    limits: ["Photon loss", "Generating and detecting single photons reliably is hard", "Fewer cloud-ready machines"],
    suits: "Networking research, continuous-variable algorithms and long-term fault-tolerance programmes.",
  },
  annealing: {
    label: "Quantum annealing",
    how: "A special-purpose device relaxes toward low-energy states to find solutions to optimisation and sampling problems.",
    strengths: ["Thousands of qubits available now", "Mature cloud service and software", "Useful for experiments with optimisation formulations"],
    limits: ["Cannot run general gate-model algorithms such as Shor’s or Grover’s", "Advantage over classical solvers on business problems is not established"],
    suits: "Teams exploring optimisation and sampling that want something to run today, with classical baselines alongside.",
  },
  bosonic: {
    label: "Bosonic and cat qubits",
    how: "Information is stored in the states of a microwave resonator, in forms designed to resist certain errors.",
    strengths: ["Built-in protection from some error types could reduce the qubits error correction needs"],
    limits: ["Early stage", "Few machines available to outside users"],
    suits: "Research partnerships with companies investigating hardware-efficient error correction.",
  },
  topological: {
    label: "Topological qubits",
    how: "Information is stored in exotic states of matter so that local noise cannot easily change it. This is the least proven approach.",
    strengths: ["If it works, very low error rates by design"],
    limits: ["Results remain debated", "No machine you can rent"],
    suits: "Watching, not piloting.",
  },
  software: {
    label: "Software and services",
    how: "Tools that sit above the hardware: compilers, error suppression, workflow and algorithm design.",
    strengths: ["Work across several hardware providers", "Can improve results on any device you already have"],
    limits: ["Value depends on the hardware beneath", "Check whether claims are independently tested"],
    suits: "Teams that want to avoid being tied to one hardware vendor.",
  },
};

export const vendors: VendorEval[] = [
  {
    slug: "ibm",
    kind: "hardware",
    modality: "superconducting",
    tags: ["learning", "research", "enterprise", "algorithms"],
    access: "IBM Quantum Platform and the Qiskit software; a free tier for small experiments plus paid plans",
    scores: { maturity: 5, ecosystem: 5, learner: 5, enterprise: 4 },
    chooseIf: "You are learning, teaching, or want the broadest software ecosystem and the most documentation.",
    skipIf: "You need the highest published gate accuracy or an all-to-all connected machine.",
    verify: ["Current free-tier limits and queue times", "Which processors are available to your plan"],
  },
  {
    slug: "google",
    kind: "hardware",
    modality: "superconducting",
    tags: ["research", "high-fidelity", "algorithms"],
    access: "Research access through application programmes and the Cirq software, not an open self-service cloud",
    scores: { maturity: 4, ecosystem: 4, learner: 3, enterprise: 2 },
    chooseIf: "You are an academic group with a research proposal suited to error-correction hardware.",
    skipIf: "You need on-demand access for teaching or a commercial pilot.",
    verify: ["Whether the early-access programme is open and its deadlines", "Eligibility and data terms"],
  },
  {
    slug: "microsoft",
    kind: "software",
    modality: "topological",
    tags: ["enterprise", "research", "learning"],
    access: "The Azure Quantum platform, which brings several hardware partners and tools into one account",
    scores: { maturity: 3, ecosystem: 4, learner: 4, enterprise: 4 },
    chooseIf: "Your organisation already uses Azure and wants one contract and one portal for several quantum providers.",
    skipIf: "You are expecting to run on Microsoft’s own topological hardware, which is a research device.",
    verify: ["Which hardware providers the platform currently lists", "Pricing model and credits"],
  },
  {
    slug: "ionq",
    kind: "hardware",
    modality: "trapped-ion",
    tags: ["high-fidelity", "enterprise", "research"],
    access: "IonQ’s own cloud and through the major cloud platforms",
    scores: { maturity: 4, ecosystem: 3, learner: 2, enterprise: 4 },
    chooseIf: "You want trapped-ion circuits with all-to-all connectivity and a commercial supplier.",
    skipIf: "You need a free route for learning, or very large qubit counts.",
    verify: ["Current system generations and availability", "Pricing per task or reservation"],
  },
  {
    slug: "quantinuum",
    kind: "hardware",
    modality: "trapped-ion",
    tags: ["high-fidelity", "enterprise", "research", "error-suppression"],
    access: "Direct enterprise access and through partner platforms",
    scores: { maturity: 4, ecosystem: 3, learner: 2, enterprise: 5 },
    chooseIf: "Circuit quality and error-correction experiments matter most and you have an enterprise or research budget.",
    skipIf: "You are an individual learner or running a very small, low-budget pilot.",
    verify: ["Current system specifications and access terms", "Minimum commitment"],
  },
  {
    slug: "rigetti",
    kind: "hardware",
    modality: "superconducting",
    tags: ["research", "on-prem", "enterprise"],
    access: "Rigetti’s own cloud and several partner platforms; complete systems can be bought for on-premises use",
    scores: { maturity: 3, ecosystem: 3, learner: 3, enterprise: 3 },
    chooseIf: "You want a superconducting machine from a smaller supplier, or an on-premises system for a lab or national centre.",
    skipIf: "You need top published fidelity today.",
    verify: ["Median two-qubit fidelity on the system you will use", "Delivery times for on-premises systems"],
  },
  {
    slug: "d-wave",
    kind: "hardware",
    modality: "annealing",
    tags: ["optimization", "enterprise", "learning"],
    access: "The Leap cloud service, with trial access offered at times; also via partner platforms",
    scores: { maturity: 5, ecosystem: 4, learner: 4, enterprise: 4 },
    chooseIf: "Your problem is an optimisation or sampling problem and you want to test it today against classical solvers.",
    skipIf: "You need to run general gate-model algorithms.",
    verify: ["Trial allowance", "Whether your problem fits the hardware without heavy reformulation"],
  },
  {
    slug: "xanadu",
    kind: "hardware",
    modality: "photonic",
    tags: ["quantum-ml", "research", "learning", "algorithms"],
    access: "Xanadu’s cloud plus the open-source PennyLane library, which also works with other providers",
    scores: { maturity: 3, ecosystem: 4, learner: 4, enterprise: 2 },
    chooseIf: "You are exploring quantum machine learning and differentiable programming, or photonic research.",
    skipIf: "You need a production hardware service today.",
    verify: ["Which photonic devices are accessible to outside users", "PennyLane plugin support for your target hardware"],
  },
  {
    slug: "pasqal",
    kind: "hardware",
    modality: "neutral-atom",
    tags: ["simulation", "research", "on-prem"],
    access: "Pasqal Cloud and research partnerships, with systems also deployed at customer sites",
    scores: { maturity: 3, ecosystem: 2, learner: 2, enterprise: 3 },
    chooseIf: "You are simulating spin models or graph-structured problems and want a European supplier.",
    skipIf: "You want a large library of tutorials and self-serve learning tools.",
    verify: ["Current analog and digital modes available", "Queue and booking process"],
  },
  {
    slug: "quera",
    kind: "hardware",
    modality: "neutral-atom",
    tags: ["simulation", "research", "high-fidelity"],
    access: "Cloud access via partner platforms and on-premises systems for larger customers",
    scores: { maturity: 3, ecosystem: 2, learner: 2, enterprise: 3 },
    chooseIf: "You want to run analog atom-array experiments or follow error-correction work with atoms.",
    skipIf: "You need general-purpose circuits with a deep software ecosystem.",
    verify: ["Which machine types are generally available", "Whether digital gate access is open"],
  },
  {
    slug: "iqm",
    kind: "hardware",
    modality: "superconducting",
    tags: ["on-prem", "research", "enterprise"],
    access: "Cloud access and, mainly, on-premises systems sold to national labs, supercomputing centres and universities",
    scores: { maturity: 3, ecosystem: 3, learner: 3, enterprise: 4 },
    chooseIf: "You are a supercomputing centre or university that wants to host its own quantum computer.",
    skipIf: "You only need a few hours of cloud time.",
    verify: ["Installed base and references", "Integration with your HPC scheduler"],
  },
  {
    slug: "alice-bob",
    kind: "hardware",
    modality: "bosonic",
    tags: ["research", "error-suppression"],
    access: "Research partnerships and early access, not a mainstream cloud service",
    scores: { maturity: 2, ecosystem: 2, learner: 1, enterprise: 2 },
    chooseIf: "You study hardware-efficient error correction and want to work with a cat-qubit developer.",
    skipIf: "You need machines to run application pilots now.",
    verify: ["Access programmes and qubit counts at the time", "Published error-rate data"],
  },
  {
    slug: "origin-quantum",
    kind: "hardware",
    modality: "superconducting",
    tags: ["research", "on-prem"],
    access: "A cloud platform and systems mainly for customers in China",
    scores: { maturity: 3, ecosystem: 3, learner: 2, enterprise: 2 },
    chooseIf: "You operate in China or study the Chinese quantum ecosystem and its software stack.",
    skipIf: "You are outside China and need straightforward access, or you face export-control limits.",
    verify: ["Availability to international users", "Export and compliance rules in your country"],
  },
  {
    slug: "quantum-computing-inc",
    kind: "hardware",
    modality: "photonic",
    tags: ["research", "on-prem"],
    access: "Product sales and partnerships; see the company profile for current offerings",
    scores: { maturity: 2, ecosystem: 2, learner: 1, enterprise: 2 },
    chooseIf: "You need integrated photonic components or want to follow room-temperature photonic hardware.",
    skipIf: "You need a general-purpose quantum cloud for algorithm development.",
    verify: ["Which products are shipping versus announced", "Independent evidence for performance claims"],
  },
  {
    slug: "classiq",
    kind: "software",
    modality: "software",
    tags: ["algorithms", "enterprise", "research"],
    access: "Software platform that targets several hardware providers",
    scores: { maturity: 3, ecosystem: 3, learner: 3, enterprise: 4 },
    chooseIf: "You want to describe algorithms at a high level and let a tool synthesise circuits for different hardware.",
    skipIf: "You are learning circuits and want to write each gate yourself.",
    verify: ["Free or academic access", "Which hardware backends are supported today"],
  },
  {
    slug: "q-ctrl",
    kind: "software",
    modality: "software",
    tags: ["error-suppression", "enterprise", "research"],
    access: "Software tools for error suppression and control that work with several hardware providers, plus sensing products",
    scores: { maturity: 4, ecosystem: 3, learner: 3, enterprise: 4 },
    chooseIf: "You already run circuits on cloud hardware and want better results without changing machines.",
    skipIf: "Your issue is a lack of a suitable algorithm, not of device noise.",
    verify: ["Independent benchmarks of the gain", "Cost relative to simply running more shots"],
  },
  {
    slug: "strangeworks",
    kind: "software",
    modality: "software",
    tags: ["enterprise", "research", "learning"],
    access: "A platform that gives one interface to several quantum and classical resources",
    scores: { maturity: 3, ecosystem: 3, learner: 3, enterprise: 4 },
    chooseIf: "You want to compare several providers from one account.",
    skipIf: "You are happy with one provider’s own tools.",
    verify: ["Which backends are available", "Pricing on top of provider fees"],
  },
  {
    slug: "multiverse-computing",
    kind: "software",
    modality: "software",
    tags: ["enterprise", "optimization", "quantum-ml"],
    access: "Software and services, including quantum-inspired methods that run on classical hardware",
    scores: { maturity: 3, ecosystem: 2, learner: 1, enterprise: 4 },
    chooseIf: "You want solutions that run on classical hardware today and borrow quantum ideas such as tensor networks.",
    skipIf: "You specifically want to test real quantum hardware.",
    verify: ["Which parts of a product are quantum and which are classical", "Benchmarks against standard tools"],
  },
  {
    slug: "phasecraft",
    kind: "software",
    modality: "software",
    tags: ["algorithms", "simulation", "research"],
    access: "Research partnerships and algorithm development",
    scores: { maturity: 3, ecosystem: 2, learner: 1, enterprise: 3 },
    chooseIf: "You have a materials or simulation problem and want algorithm researchers who work across hardware.",
    skipIf: "You want an off-the-shelf software product.",
    verify: ["Publications behind the claimed resource savings", "Engagement model and cost"],
  },
  {
    slug: "zapata-ai",
    kind: "software",
    modality: "software",
    tags: ["algorithms", "enterprise"],
    access: "See the company profile for the current status of its software and services",
    scores: { maturity: 2, ecosystem: 2, learner: 1, enterprise: 2 },
    chooseIf: "You use its open-source tools or follow its history as a case study.",
    skipIf: "You need a supplier with a stable, current service. Confirm status before any engagement.",
    verify: ["Current corporate and product status", "Maintenance of any open-source tools you depend on"],
  },
];

export const accessRoutes = [
  {
    name: "Direct from the vendor",
    text: "Best when you need the newest hardware, a support contract or a research collaboration. Expect account set-up, commitments and sometimes application reviews.",
  },
  {
    name: "Cloud marketplaces such as Amazon Braket and Azure Quantum",
    text: "One account and one bill for several providers. Good for comparing machines with the same code. The list of devices changes, so check the current catalogue.",
  },
  {
    name: "Aggregators such as qBraid and Strangeworks",
    text: "Platforms that connect to several providers and add notebooks and tooling. Check what they charge on top of provider fees.",
  },
  {
    name: "Simulators on your own machine or cloud GPUs",
    text: "Free or cheap, exact and fast for small circuits. Always the first step, and the right place to debug before spending money on hardware.",
  },
  {
    name: "On-premises systems",
    text: "For supercomputing centres and national labs. Long lead times and significant facilities work, but the machine sits next to your classical systems.",
  },
];

export const criteria = [
  { name: "Fit with your problem", weight: "Highest", text: "Does the modality suit the work? An annealer cannot run Shor’s algorithm, and an ion trap is not the right tool for a million-shot sampling job." },
  { name: "Quality of results", weight: "High", text: "Look at published two-qubit gate accuracy, error rates for the circuit depth you need, and independent benchmarks." },
  { name: "Access and queue times", weight: "High", text: "A superb machine with a two-week queue slows learning and pilots. Check priority options and reservations." },
  { name: "Software and ecosystem", weight: "Medium", text: "Tutorials, libraries, community, and whether your code can move to another provider." },
  { name: "Total cost", weight: "Medium", text: "Include staff time, data movement, minimum commitments and the cost of running classical baselines." },
  { name: "Roadmap credibility", weight: "Medium", text: "Compare dated promises with what was delivered on time. Treat roadmaps as plans." },
  { name: "Support and terms", weight: "Medium", text: "Data and IP terms, service levels, export-control rules and what happens if the vendor’s plans change." },
  { name: "Company stability", weight: "Lower for learning, higher for multi-year deals", text: "Read the funding and filings. Small suppliers can change course or be acquired." },
];

export const pilotSteps = [
  { title: "Write the question first", text: "State the business or science question and the number that would count as success, before choosing a vendor." },
  { title: "Run the strongest classical baseline", text: "Use a tuned solver or simulator on the same data. Without it, no quantum result means anything." },
  { title: "Start on simulators", text: "Build and debug the workflow on a free simulator. Move to hardware only for the final, small runs." },
  { title: "Test two vendors with the same code", text: "Use a portable framework so you can compare, and keep notes of queue time, cost and error rates." },
  { title: "Define a stop condition", text: "Agree in advance what result ends the pilot, and how much staff time it may use." },
  { title: "Document everything", text: "Record exact circuits, device versions, calibration dates and shot counts, so the result can be repeated." },
];

export const mistakes = [
  "Choosing on qubit count alone.",
  "Skipping the classical baseline, or using a weak one.",
  "Treating a vendor’s own benchmark as independent evidence.",
  "Running on hardware before the circuit works on a simulator.",
  "Signing a long commitment for a pilot that has not defined success.",
  "Forgetting export-control, data and IP terms when working across countries.",
];

export const faq = [
  {
    q: "Which quantum vendor is best for beginners?",
    a: "For learning, a provider with a free tier, good documentation and a large community works best, and IBM’s platform and Qiskit are the most common starting point. Free simulators on your own computer are also an excellent way to start, and PennyLane from Xanadu is a good option for those interested in machine learning.",
  },
  {
    q: "Which vendor has the best qubits?",
    a: "It depends on what you measure. Trapped-ion systems have published some of the highest gate accuracies, superconducting systems are faster and more numerous, and neutral-atom systems have the largest arrays. No single vendor leads on every measure, and results change as new machines are released.",
  },
  {
    q: "Can I use more than one vendor?",
    a: "Yes, and it is often wise. Write code in a portable framework, run on simulators first, and test the same circuit on two or more providers. Cloud marketplaces make this easier.",
  },
  {
    q: "Are the scores on this page objective?",
    a: "No. They are editorial judgements from 1 to 5 based on public information, and they will change. Use them to shortlist, then check the sources and run a small test.",
  },
  {
    q: "Is any of this a recommendation to invest?",
    a: "No. This is a technical guide, not investment advice. See our disclaimer.",
  },
];
