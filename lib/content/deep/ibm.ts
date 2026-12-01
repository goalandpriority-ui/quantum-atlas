import type { DeepProfile } from "../deepTypes";

export const ibm: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "How to read IBM's roadmap",
      body: [
        "IBM's public roadmap is built from three kinds of things, and mixing them up is the most common way people misread it. The first is processors: individual chips such as Heron, Nighthawk and Loon. The second is modules, which are chips packaged with their couplers and control wiring so that several of them can be joined. The third is systems: complete installations such as Quantum System Two, and the planned Starling machine, that combine many modules with cryogenics, control electronics and classical computers.",
        "Each kind of milestone answers a different question. A new processor answers 'how good is one chip?'. A new module answers 'can chips be joined without losing quality?'. A new system answers 'can the whole stack run a useful workload?'. IBM's stated plan is to move through those questions in order, which is why the 2025 to 2029 roadmap lists a processor (Loon), then a module (Kookaburra), then a linked pair of modules (Cockatoo), and finally the full system (Starling).",
        "A second point about reading the roadmap: IBM labels it as a set of current goals that may change or be withdrawn. That wording appears on IBM's own roadmap page. It does not mean the plan is unreliable, but it does mean a date on the roadmap is a target, and the honest way to use it is to track whether each target is met, late, or quietly rewritten.",
      ],
    },
    {
      heading: "The fault-tolerance plan: qLDPC codes and the Starling machine",
      body: [
        "Every quantum computer today is noisy. To run long computations, qubits have to be protected by error-correcting codes, which spread one logical qubit across many physical qubits and continuously check for errors. The best-known code, the surface code, is conceptually simple but expensive: protecting a single logical qubit well enough for long programs can take hundreds or thousands of physical qubits.",
        "IBM has chosen a different family, quantum low-density parity-check (qLDPC) codes. In IBM's June 2025 announcement the company says these codes cut the overhead by about 90 percent compared with other leading codes, and its research blog states that the architecture needs about ten times fewer physical qubits than earlier approaches for the same logical error rate. The specific family IBM uses is called bivariate bicycle codes, first described in a 2024 Nature paper, and the architecture that builds on them is laid out in a 2025 arXiv paper (2506.03094) that IBM cites.",
        "The trade-off is wiring. Surface-code qubits only talk to their nearest neighbours on a flat grid. qLDPC codes need some qubits to interact over longer distances, which on a chip means extra routing layers. IBM's answer is a component it calls a c-coupler: a longer on-chip connection that lets distant qubits on the same chip interact. According to IBM's research update, the c-coupler layers have grown from two to three, with four or more planned, and each coupler is about 20 millimetres long.",
        "The target that all of this serves is Starling, planned for 2029 at a new IBM Quantum Data Center in Poughkeepsie, New York. IBM says it should run circuits of about 100 million quantum operations on 200 logical qubits. IBM's press material also describes a follow-on called Blue Jay, designed for one billion operations on 2,000 logical qubits. Those figures are design targets, not measured results, and they are useful mainly as a yardstick for what IBM thinks 'useful fault-tolerant computing' means.",
      ],
      bullets: [
        "Starling target: about 100 million operations on 200 logical qubits (planned for 2029).",
        "Blue Jay target: 1 billion operations on 2,000 logical qubits (a later system built on Starling).",
        "Code family: bivariate bicycle qLDPC codes, with IBM claiming roughly ten times fewer physical qubits than prior approaches for the same logical error rate.",
        "Extra hardware needed: c-couplers for long on-chip links and l-couplers for links between chips.",
      ],
    },
    {
      heading: "Loon, Kookaburra and Cockatoo: the steps in between",
      body: [
        "Loon, delivered in 2025, is an experimental chip built to test the new wiring. IBM describes it as demonstrating the key components needed for fault-tolerant computing, including multiple routing layers for the c-couplers and qubit reset technology. IBM's November 2026 research update reports a Loon T1 coherence time of about 200 microseconds, reset time constants of 20 to 40 nanoseconds, and median gate errors near 0.3 percent. For comparison, the same update says current Heron and Nighthawk chips reach gate errors in the high 0.01 percent range, as low as 0.04 percent, so Loon trades some gate quality for the new connectivity.",
        "Kookaburra is listed for 2026 as IBM's first modular processor for storing and processing encoded information. The 2026 roadmap page describes the goal as demonstrating a single module of the Starling design, combining a logical processing unit with quantum memory. Cockatoo, planned for 2027, would entangle two Kookaburra modules using l-couplers, so that chips can be linked like nodes instead of forcing ever larger single chips. The roadmap page I read in December 2026 still described Kookaburra as planned for 2026. Check IBM's roadmap and newsroom for whether it has been delivered, because that is one of the clearest signs of whether the 2029 date is holding.",
        "The module links are the hardest part. IBM reports that two Nighthawk processors were connected using four l-couplers with an average error of 1 percent, and a best result of 0.7 percent. Starling would need more than 100 l-couplers per module at about 0.1 percent error. In other words, the demonstrated link quality is roughly an order of magnitude away from the figure the final design needs, which is a fair summary of how much work remains.",
      ],
    },
    {
      heading: "Nighthawk: the chip for near-term advantage",
      body: [
        "While the fault-tolerance programme runs in parallel, IBM's near-term processor is Nighthawk. IBM's November 2025 announcement describes 120 qubits with 218 next-generation tunable couplers in a square lattice where each qubit connects to four nearest neighbours, over 20 percent more couplers than Heron. IBM says users can run circuits with 30 percent more complexity than on the previous processor and up to 5,000 two-qubit gates.",
        "The gate-count targets are a useful way to track progress. IBM's roadmap states that Nighthawk is expected to run circuits with 7,500 gates in 2026, 10,000 gates in 2027 and 15,000 gates in 2028, and describes using up to three 120-qubit modules (360 qubits) in 2026 and over 1,000 qubits through long-range couplers by 2028. A higher gate count matters because it sets how deep a circuit can go before noise overwhelms the answer.",
        "The square lattice is an engineering choice with a concrete benefit. On the earlier heavy-hex layout, many circuits needed extra SWAP operations to move information between qubits that were not neighbours, and every added gate adds error. A denser connection map reduces that overhead, so the same logical circuit compiles to fewer gates.",
      ],
    },
    {
      heading: "Decoding errors in real time",
      body: [
        "An error-correcting code is only useful if the classical computer reading its error signals can keep up. Each round of error detection produces a stream of measurements, and a decoder has to work out, fast enough, which errors most likely happened. If decoding lags behind, the backlog grows and the computation stalls.",
        "IBM reports decoding errors on qLDPC codes in real time, in under 480 nanoseconds, a year ahead of its schedule, using classical hardware. IBM's research blog names its decoder Relay-BP, says it outperforms leading alternatives on logical error rate while lowering decoding cost, and says it already meets Starling's requirements. A dedicated decoder chip built on a 2 nanometre process is described as in development.",
        "This is a good example of why a quantum computer is really a hybrid machine. Much of the engineering effort in a fault-tolerant system sits in classical electronics, and IBM has also said its cryogenic control chips now match or exceed room-temperature electronics on gate performance for the operations they handle.",
      ],
    },
    {
      heading: "Manufacturing and cryogenics",
      body: [
        "Scaling superconducting qubits is partly a fabrication problem. IBM says it has moved primary fabrication of quantum processor wafers to a 300 millimetre facility at NY Creates' Albany NanoTech Complex in New York. Its announcement states that research and development speed doubled, build time per processor was cut by at least half, and the physical complexity of the chips increased tenfold.",
        "Yield is the hidden constraint. IBM's research update says reducing the number of Josephson junctions from about 5,000 to about 2,000 matters because, at a 99.95 percent junction yield, roughly one in three processors would be fully functional, against about one in twelve at 5,000 junctions. This is the kind of detail that rarely appears in headlines but decides whether a design can be built in volume.",
        "Cooling is the other limit. Starling is planned to use up to twelve connected cryogenic modules, and IBM describes rectangular modular cryostats where wiring length is a design constraint. Anyone judging the 2029 target should look at cryogenic and wiring progress as closely as at qubit numbers.",
      ],
    },
    {
      heading: "Qiskit, HPC integration and the software side",
      body: [
        "IBM's software stack is centred on Qiskit. IBM's November 2025 announcement says new dynamic-circuit capabilities produce a 24 percent accuracy increase at the scale of 100 or more qubits, and that a new execution model with a C-API enables error mitigation accelerated by high-performance computing, cutting the cost of accurate results by more than 100 times. A C++ interface to Qiskit is being delivered for use in HPC environments, and IBM plans computational libraries for areas such as machine learning and optimisation by 2027.",
        "The theme is integration. IBM expects early quantum advantage to run on a quantum computer working together with classical supercomputers, and its roadmap page mentions a shared standard for linking quantum and classical systems across vendors. For a developer the practical meaning is that useful quantum programs will be hybrid workflows, with classical code preparing inputs, handling error mitigation and post-processing results.",
      ],
    },
    {
      heading: "What 'quantum advantage' means here, and how IBM plans to prove it",
      body: [
        "IBM states that it expects the first examples of quantum advantage by the end of 2026, and says it expects the first verified cases to come through an open, community-led tracker. IBM, Algorithmiq, researchers at the Flatiron Institute and BlueQubit contributed results to the tracker, which currently supports three kinds of experiments: observable estimation, variational problems, and problems with efficient classical verification.",
        "The tracker idea addresses a real weakness in advantage claims. Several earlier announcements were later narrowed when improved classical algorithms matched the quantum results. A public tracker, where anyone can submit a better classical method, turns the claim into a contest that can be audited. When you read an advantage announcement from any company, ask three questions: what is the exact task, what is the strongest classical baseline that was tried, and can the output be checked independently?",
        "Note also what advantage does not mean. A narrow advantage on a benchmark is not the same as a useful commercial result, and IBM's own roadmap treats fault tolerance as the separate, later goal that opens up the largest applications.",
      ],
    },
    {
      heading: "Where IBM sits among the other approaches",
      body: [
        "IBM is one of several companies pursuing superconducting qubits, and the design choices differ. Google's published experiments use surface codes and emphasise error rates that fall as the code grows. Trapped-ion companies such as Quantinuum and IonQ offer all-to-all connectivity and long coherence, at slower gate speeds. Neutral-atom companies such as QuEra and Pasqal use reconfigurable arrays of atoms. IBM's distinctive bets are the qLDPC code family, a modular chip-to-chip architecture, and publishing dated, checkable milestones.",
        "Each bet has a cost. qLDPC codes lower the number of qubits but raise the wiring complexity, and they have less experimental history than the surface code. Modular linking relies on coupler quality that is still below the target. The honest summary is that IBM has a coherent, well-documented plan whose success depends on engineering results that have not yet all been shown.",
      ],
    },
    {
      heading: "What to watch over the next 24 months",
      body: [
        "A short checklist makes IBM's progress easy to judge without relying on press coverage.",
      ],
      bullets: [
        "Kookaburra delivery: does a single Starling-style module appear on the 2026 schedule, and with what measured logical error?",
        "Cockatoo and coupler quality: do l-couplers move from about 1 percent average error toward the 0.1 percent the Starling design needs?",
        "Nighthawk gate counts: are the 7,500 (2026), 10,000 (2027) and 15,000 (2028) circuit sizes demonstrated on real devices?",
        "Quantum advantage tracker: do any submitted claims survive attempts to beat them classically?",
        "Decoder hardware: does the dedicated decoder chip arrive, and does real-time decoding hold up as codes grow?",
        "Roadmap edits: are dates, qubit counts or code choices quietly changed in later versions of the roadmap page?",
      ],
    },
    {
      heading: "Getting hands-on with IBM's systems",
      body: [
        "The easiest way to learn what IBM's machines can and cannot do is to run a circuit yourself. IBM offers cloud access through the IBM Quantum Platform and the open-source Qiskit toolkit, which also includes simulators that run on a laptop. Access plans, queue times and limits change, so read IBM's current documentation before planning a project. On this site, the Your First Qiskit Circuit lesson and the Circuit Builder are good starting points, and the Noise Lab shows why circuits that look fine on paper degrade on real hardware.",
      ],
    },
  ],
  refs: [
    { title: "IBM Quantum Roadmap: 2026 and later", url: "https://ibm.com/roadmaps/quantum/2026", publisher: "IBM", note: "Source for Nighthawk gate-count targets, Kookaburra goals and the statement that goals may change." },
    { title: "IBM sets the course to build the world's first large-scale, fault-tolerant quantum computer at new IBM Quantum Data Center (June 10, 2025)", url: "https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center", publisher: "IBM Newsroom", note: "Source for Starling, Blue Jay, Loon, Kookaburra, Cockatoo and the qLDPC overhead claim." },
    { title: "The path to Starling", url: "https://research.ibm.com/blog/path-to-starling", publisher: "IBM Research", note: "Source for coupler, junction-yield, Relay-BP decoder and Loon device figures (page updated November 2026)." },
    { title: "IBM delivers new quantum processors, software, and algorithm breakthroughs on path to advantage and fault tolerance (November 12, 2025)", url: "https://newsroom.ibm.com/2025-11-12-ibm-delivers-new-quantum-processors,-software,-and-algorithm-breakthroughs-on-path-to-advantage-and-fault-tolerance", publisher: "IBM Newsroom", note: "Source for Nighthawk specifications, the advantage tracker, Qiskit performance claims, real-time decoding and 300 mm fabrication." },
    { title: "IBM Quantum Roadmap", url: "https://ibm.com/roadmaps/quantum", publisher: "IBM" },
  ],
};
