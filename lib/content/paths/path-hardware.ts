import type { LearningPathData } from "../learningPathTypes";
import { lesson, page } from "../learningPathHelpers";

export const hardware: LearningPathData = {
  id: "hardware",
  title: "Hardware and Error Correction",
  icon: "⚙️",
  short: "How quantum machines are built, why noise dominates everything, and how error correction and fault tolerance are meant to fix it.",
  metaTitle: "Quantum Hardware and Error Correction Learning Path: Platforms, Noise and Fault Tolerance",
  metaDescription:
    "A guided path through quantum hardware platforms, noise and decoherence, error correction, the surface code and fault tolerance, with processor profiles, landmark experiments and labs. Includes self-checks and 3-week and 6-week plans.",
  description:
    "A route through the physical side of quantum computing: how each platform makes a qubit, why noise limits circuits, how error correction works, and what stands between today’s experiments and a useful fault-tolerant machine.",
  difficulty: "Intermediate",
  outcome:
    "You can compare the major qubit platforms with numbers, turn a gate fidelity into a limit on circuit size, explain how syndrome measurement and the surface code protect information, read a below-threshold result critically, and say what a fault-tolerant machine still requires.",
  intro: [
    "Almost every quantum computing headline is a hardware story, and almost every hardware story is a noise story. Qubits lose their state in microseconds to seconds, gates are imperfect at the level of one part in a hundred to one in ten thousand, and a useful algorithm needs millions or billions of operations. The gap between those numbers is the central engineering problem of the field.",
    "This path follows that story in order. It begins with how a qubit is made on each platform and what the numbers for coherence and fidelity mean. It then turns to noise, because you cannot understand error correction without knowing what the errors are. The third stage covers error correction from the three-qubit code to the surface code and its scaling. The fourth reads landmark experiments, and the last looks at the engineering bottlenecks that remain: decoding, magic states and overhead.",
    "Most steps combine a lesson with a page on a real processor, company or paper, so that the numbers stay tied to actual machines.",
  ],
  fits: [
    "You are an engineer or student interested in the physical implementation of quantum computers.",
    "You work on, or plan to work on, hardware, control systems, cryogenics, photonics or error-correction software.",
    "You want to read hardware announcements and roadmaps with real understanding.",
    "You have some physics or electrical engineering background, or the patience to learn it as you go.",
  ],
  notFor: [
    "You mainly want to write algorithms and code. The software engineer path is the better start.",
    "You want a high-level, non-technical view of vendors and timelines. The business path is shorter and more applied.",
    "You have no linear algebra at all. Start with the first two lessons of the academic research path.",
  ],
  selfCheck: [
    "Can you explain what a two-level system is, and give one physical example?",
    "If one gate in a circuit fails 1% of the time, roughly what fraction of 100-gate circuits finish with no failure?",
    "Do you know what the units of T₁ and T₂ are, and what they measure?",
    "Can you say why a classical computer can fix errors by copying bits and a quantum computer cannot do the same?",
    "Have you seen the phrase ‘logical qubit’, and could you say how it differs from a physical qubit?",
  ],
  stages: [
    {
      title: "Qubits as physical objects",
      goal: "Learn how each major platform makes a qubit, what the headline numbers mean, and how to compare machines honestly.",
      steps: [
        lesson("what-is-a-qubit", {
          why: "The physical platforms, the transmon, and T₁ and T₂ are introduced here, so the rest of the path can build on them.",
          focus: [
            "How an energy ladder, a spin or a polarisation becomes a qubit.",
            "How a transmon is built to behave as a two-level system.",
            "What T₁ and T₂ mean and how they limit a computation.",
          ],
          check: "A qubit has T₂ = 100 µs and a gate takes 100 ns. About how many gates fit within T₂, and why is that only an upper bound?",
        }),
        lesson("quantum-hardware", {
          why: "The main lesson for this path: the DiVincenzo criteria, how each platform makes and controls a qubit, and sourced numbers for fidelity, coherence and scale.",
          focus: [
            "The DiVincenzo criteria as a checklist for any physical quantum computer.",
            "Why superconducting qubits need dilution refrigerators, with the thermal numbers.",
            "How to turn a gate fidelity into a limit on circuit length.",
          ],
          check: "Using a two-qubit fidelity of 99.5%, estimate how many two-qubit gates a circuit can contain before the success chance falls below one half.",
        }),
        lesson("superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom", {
          why: "Compares the four platforms on fidelity, speed, connectivity and scaling, with computed error accumulation.",
          focus: [
            "Fidelity and speed.",
            "Connectivity.",
            "How errors accumulate over a circuit.",
          ],
          check: "Why does a slower platform with higher fidelity sometimes win on a given circuit?",
        }),
        page("/hardware", "Quantum processors", "reference", "Hardware library", 20, {
          why: "The site’s library of processors. Browse it to see the real range of qubit counts, technologies and published numbers.",
          focus: [
            "The differences between platforms in the specifications.",
            "Which numbers are reported by whom, and what is missing.",
          ],
          check: "Pick two processors from different platforms. Which numbers can you compare directly, and which can you not?",
        }),
        page("/hardware/google-willow", "Google Willow", "reference", "Processor profile", 15, {
          why: "A superconducting processor associated with a below-threshold error-correction result. It anchors the error-correction stage later.",
          focus: [
            "The architecture and the reported error rates.",
            "Which result it is best known for.",
          ],
          check: "What is distinctive about Willow compared with a processor reporting only qubit count?",
        }),
        page("/hardware/quantinuum-h2", "Quantinuum H2", "reference", "Processor profile", 15, {
          why: "A trapped-ion machine. Compare its strengths with the superconducting example, especially fidelity and connectivity.",
          focus: [
            "Connectivity and gate fidelity.",
            "The trade-off in speed.",
          ],
          check: "What advantage does all-to-all connectivity give a trapped-ion machine, and what is the usual cost?",
        }),
        page("/hardware/quera-aquila", "QuEra Aquila", "reference", "Processor profile", 15, {
          why: "A neutral-atom machine, the third major platform covered here, with a different way of arranging and controlling qubits.",
          focus: [
            "How atoms are arranged and controlled.",
            "The kind of computation this device is used for.",
          ],
          check: "What distinguishes the way neutral-atom qubits are arranged from a fixed superconducting chip?",
        }),
      ],
      milestone: "You can describe the three main platforms in a paragraph each with real numbers, and turn a fidelity into a circuit-size limit.",
    },
    {
      title: "Noise and decoherence",
      goal: "Understand what the errors are: the physical processes behind T₁ and T₂, and how they are modelled as channels.",
      steps: [
        lesson("density-matrices-mixed-states", {
          why: "Noise is described by channels acting on density matrices. The lesson derives dephasing, amplitude damping and depolarising noise and links them to T₁ and T₂.",
          focus: [
            "The Kraus-operator picture of a noise channel.",
            "Purity as a measure of how much information noise has destroyed.",
          ],
          check: "Which channel is described by T₁, and which by the part of T₂ not explained by T₁?",
        }),
        page("/quantum-noise-lab", "Quantum Noise Lab", "lab", "Interactive lab", 20, {
          why: "See the channels act. Setting the rates by hand makes the numbers from the lessons concrete.",
          focus: [
            "How the output of a small circuit degrades as depth grows.",
            "The difference between noise that flips values and noise that only scrambles phase.",
          ],
          check: "Why does phase noise not show up when you measure a state straight after preparing |0⟩, but does after a Hadamard?",
        }),
        page("/dictionary/t1-t2-times", "T1 and T2 Times", "reference", "Dictionary", 10, {
          why: "A concise definition to keep beside you for the rest of the path.",
          focus: [
            "The definitions and the relationship between the two times.",
          ],
          check: "Why can T₂ never be much longer than 2T₁?",
        }),
        page("/dictionary/crosstalk", "Crosstalk", "reference", "Dictionary", 10, {
          why: "An error source that is easy to miss: operations on one qubit affecting its neighbours, which matters as devices grow.",
          focus: [
            "How crosstalk differs from individual-qubit noise.",
          ],
          check: "Why is crosstalk harder to fix by error correction alone than single-qubit noise?",
        }),
        lesson("from-simulator-to-real-hardware", {
          why: "It shows how noise appears in practice and how mitigation methods such as dynamical decoupling, twirling and zero-noise extrapolation work and cost.",
          focus: [
            "How to estimate the noise you should expect before you run.",
            "What each mitigation method costs.",
          ],
          check: "Why is error mitigation not the same as error correction?",
        }),
      ],
      milestone: "You can model the main noise types as channels, estimate expected errors for a circuit, and say what mitigation does and does not do.",
    },
    {
      title: "Error correction: from three qubits to the surface code",
      goal: "Learn how information is protected by redundancy that does not copy, and how the surface code scales.",
      steps: [
        lesson("quantum-error-correction", {
          why: "The core of the path: the three-qubit code, stabilizers, the surface code’s qubit count and scaling law, and the threshold theorem.",
          focus: [
            "The syndrome table of the three-qubit bit-flip code and its exact failure rate.",
            "The surface code layout, qubit count 2d² − 1, and the scaling with Λ.",
            "Why logical gates, magic states and decoding are the hard engineering problems.",
          ],
          check: "A distance-5 surface code uses how many physical qubits, and what does Λ = 2 predict for the logical error rate when going from distance 3 to 5?",
        }),
        page("/quantum-error-correction-lab", "Quantum Error Correction Lab", "lab", "Interactive lab", 20, {
          why: "Inject errors, read syndromes and see where decoding fails.",
          focus: [
            "A single error against two errors.",
            "How the syndrome identifies where to correct.",
          ],
          check: "What does the syndrome tell you, and what does it deliberately not tell you?",
        }),
        page("/dictionary/surface-code", "Surface Code", "reference", "Dictionary", 10, {
          why: "A compact reference to the code most experiments use.",
          focus: [
            "The layout of data and measurement qubits.",
          ],
          check: "Why does the surface code need only nearest-neighbour interactions?",
        }),
        page("/dictionary/threshold-theorem", "Threshold Theorem", "reference", "Dictionary", 10, {
          why: "The statement that makes fault tolerance possible in principle.",
          focus: [
            "What the theorem promises and what it assumes.",
          ],
          check: "What happens to the logical error rate if the physical error rate is above the threshold?",
        }),
        page("/dictionary/magic-state-distillation", "Magic State Distillation", "reference", "Dictionary", 10, {
          why: "The reason fault-tolerant machines need so many extra qubits: some gates cannot be done directly in the code.",
          focus: [
            "Why a T gate needs special treatment.",
          ],
          check: "Why do Clifford gates alone not suffice for general quantum computation?",
        }),
      ],
      milestone: "You can explain how syndrome measurement protects a logical qubit, and state the scaling of the logical error rate with code distance.",
    },
    {
      title: "Landmark experiments",
      goal: "Read the key results with the tools you now have, and note what each one shows and what it leaves open.",
      steps: [
        page("/research/google-below-threshold-2024", "Google 2024: below the surface code threshold", "paper", "Research summary", 20, {
          why: "The experiment that showed logical error falling as the code grew. It is the clearest evidence that the scaling law works in practice.",
          focus: [
            "The measured Λ and the distances used.",
            "What was not demonstrated, such as logical operations at scale.",
          ],
          check: "What does a Λ greater than 1 mean, and why is it necessary but not sufficient for a useful computer?",
        }),
        page("/research/google-suppressing-errors-surface-code-2023", "Google 2023: suppressing errors with the surface code", "paper", "Research summary", 15, {
          why: "The earlier experiment, which makes the progress to 2024 clear.",
          focus: [
            "What changed between the 2023 and 2024 results.",
          ],
          check: "What was the main limitation of the 2023 result that the 2024 experiment addressed?",
        }),
        page("/research/bluvstein-logical-quantum-processor-2023", "Bluvstein et al. 2023: a logical quantum processor", "paper", "Research summary", 15, {
          why: "A neutral-atom experiment that moved from protected memory to logical operations, a different platform and a different approach from the superconducting results.",
          focus: [
            "How atoms are shuttled and how logical gates are performed.",
          ],
          check: "How does the neutral-atom approach to connectivity differ from the superconducting one?",
        }),
        page("/research/bravyi-high-threshold-low-overhead-memory-2024", "Bravyi et al. 2024: high-threshold, low-overhead memory", "paper", "Research summary", 15, {
          why: "The qLDPC alternative to the surface code, with the promise of lower overhead.",
          focus: [
            "The claimed reduction in physical qubits.",
            "The connectivity the code requires.",
          ],
          check: "What is the trade-off between a qLDPC code’s overhead and its connectivity requirements?",
        }),
        page("/research/bausch-alphaqubit-decoder-2024", "Bausch et al. 2024: AlphaQubit decoder", "paper", "Research summary", 15, {
          why: "Decoding is an engineering bottleneck. This is a machine-learning approach to it.",
          focus: [
            "What a decoder must do, and the speed it must reach.",
          ],
          check: "Why must a decoder be fast enough to keep up with the hardware cycle, and not only accurate?",
        }),
        page("/research/gidney-magic-state-cultivation-2024", "Gidney 2024: magic state cultivation", "paper", "Research summary", 15, {
          why: "An attempt to cut the cost of the part of a fault-tolerant computer that dominates overhead.",
          focus: [
            "How it compares with distillation.",
          ],
          check: "Why would a cheaper way to make magic states change the size estimates for factoring?",
        }),
      ],
      milestone: "You can summarise each experiment in two sentences: what it did, and what it did not show.",
    },
    {
      title: "The remaining gap",
      goal: "Pull everything together into a view of what stands between today’s machines and a useful fault-tolerant computer.",
      steps: [
        lesson("path-to-fault-tolerance", {
          why: "It connects the measured logical error rates to what long computations require, and trains you to read roadmaps critically.",
          focus: [
            "The status ladder from physical qubits to a full fault-tolerant machine.",
            "Why a computation with 10⁸ operations needs a logical error rate near 10⁻⁹ or lower.",
            "How the RSA-2048 estimates fell from 20 million to under a million qubits.",
          ],
          check: "Which rung of the ladder has the field reached, and what is needed for the next?",
        }),
        page("/hype-cycle", "Hype Cycle Tracker", "reference", "Analysis", 15, {
          why: "Place the technologies you have studied on the hype curve, and compare with your own assessment.",
          focus: [
            "Where error correction and each platform sit.",
          ],
          check: "Where would you place logical qubits, and what evidence would move them?",
        }),
        page("/companies", "Company profiles", "reference", "Company library", 20, {
          why: "See how real companies map to the platforms and roadmaps you have studied.",
          focus: [
            "Choose two companies on different platforms and compare their published roadmaps.",
          ],
          check: "Which of the two roadmaps depends more on an unproven assumption, and which one?",
        }),
      ],
      milestone: "You can write a half-page assessment of how far a named platform is from fault tolerance, with numbers and stated assumptions.",
    },
  ],
  paces: [
    {
      name: "Steady: six weeks, about four hours a week",
      summary: "One stage every one to two weeks, with time for the labs.",
      weeks: [
        { label: "Week 1", tasks: "Stage 1: the qubit and hardware lessons, then the processor profiles." },
        { label: "Week 2", tasks: "Stage 2: density matrices, the noise lab and the two dictionary entries." },
        { label: "Weeks 3–4", tasks: "Stage 3: the error-correction lesson, the lab and the three dictionary entries. Work the three-qubit code by hand." },
        { label: "Week 5", tasks: "Stage 4: read the six paper summaries, two a sitting." },
        { label: "Week 6", tasks: "Stage 5: the fault-tolerance lesson, then write your assessment." },
      ],
    },
    {
      name: "Intensive: three weeks, about nine hours a week",
      summary: "For people who already know the basics of noise and want to reach the literature.",
      weeks: [
        { label: "Week 1", tasks: "Stages 1 and 2, skipping what you know." },
        { label: "Week 2", tasks: "Stage 3 and the first three papers." },
        { label: "Week 3", tasks: "Remaining papers and stage 5." },
      ],
    },
  ],
  pitfalls: [
    "Comparing platforms by qubit count. Fidelity, connectivity, speed and coherence interact, and a bigger device can be worse.",
    "Treating error mitigation as a stepping-stone that becomes error correction. They solve different problems, and mitigation costs grow exponentially.",
    "Reading ‘below threshold’ as ‘fault tolerant’. Λ greater than 1 is necessary, not sufficient.",
    "Forgetting the classical side. Decoding must run in real time and is itself an engineering problem.",
    "Trusting a roadmap date. A roadmap lists intended milestones and their assumptions; the assumptions are where the risk is.",
  ],
  afterwards: [
    { href: "/learning-paths/researcher", label: "Academic Research path", why: "Adds the complexity and algorithm theory behind the resource estimates." },
    { href: "/learning-paths/networking", label: "Networking and Secure Communication path", why: "Connects hardware to quantum links and repeaters." },
    { href: "/research", label: "Research summaries", why: "About 100 papers, including hardware and error-correction categories." },
    { href: "/timeline", label: "Timeline", why: "Place the experiments you read in the history of the field." },
  ],
  faq: [
    { q: "Which qubit platform will win?", a: "Nobody knows. Each platform has strengths and weaknesses in fidelity, speed, connectivity and scalability, and several may be used for different purposes. The hardware lesson compares them with numbers and avoids predicting a winner." },
    { q: "Why do we need error correction if gates are 99.9% accurate?", a: "A circuit with a million gates at 99.9% fidelity almost certainly contains many errors. Useful algorithms need far more operations than a raw fidelity allows, which is the central argument of the fault-tolerance lesson." },
    { q: "How many qubits does a useful quantum computer need?", a: "It depends on the problem. The fault-tolerance lesson and the RSA-2048 estimates show how the count falls as codes and algorithms improve, and it gives the assumptions behind each number." },
    { q: "Do I need a physics degree?", a: "Not to follow this path. The lessons explain the physics they need. A physics or engineering background helps with the paper summaries." },
  ],
};
