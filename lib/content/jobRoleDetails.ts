export type RoleDetail = {
  slug: string;
  intro: string[];
  dayToDay: string[];
  mustHave: string[];
  niceToHave: string[];
  learnPath: { step: string; links: { label: string; href: string }[] }[];
  interview: string[];
  careerPath: string[];
  reality: string[];
  courseSlugs: string[];
  faq: { q: string; a: string }[];
};

const L = {
  lin: { label: "Linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
  qubit: { label: "What is a qubit", href: "/learn/what-is-a-qubit" },
  gates: { label: "Quantum gates", href: "/learn/quantum-gates" },
  qiskit: { label: "Your first Qiskit circuit", href: "/learn/your-first-qiskit-circuit" },
  fw: { label: "Choosing your first framework", href: "/learn/choosing-your-first-quantum-framework" },
  qec: { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
  hw: { label: "Quantum hardware", href: "/learn/quantum-hardware" },
  alg: { label: "Quantum algorithm design patterns", href: "/learn/quantum-algorithm-design-patterns" },
  shor: { label: "Shor's algorithm", href: "/learn/shors-algorithm" },
  grover: { label: "Grover's algorithm", href: "/learn/grovers-algorithm" },
  hwdb: { label: "Hardware database", href: "/hardware" },
  research: { label: "Research papers explained", href: "/research" },
  sim: { label: "Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
  s2r: { label: "From simulator to real hardware", href: "/learn/from-simulator-to-real-hardware" },
  crypto: { label: "Quantum cryptography lesson", href: "/learn/quantum-cryptography-lesson" },
  interview: { label: "Interview questions", href: "/interview-questions" },
  calc: { label: "All calculators", href: "/calculators" },
  jobs: { label: "Jobs by country", href: "/jobs" },
};

export const roleDetails: RoleDetail[] = [
  {
    slug: "quantum-research-scientist",
    intro: [
      "A quantum research scientist creates new knowledge: better error-correcting codes, new ways to control qubits, new bounds on what quantum machines can do. The work is closer to academic research than product development, even inside companies, and success is measured by results that others can test and build on.",
      "The path is long. Most people in these roles hold a PhD and often a postdoctoral position. The reward is intellectual freedom and the chance to shape the field.",
    ],
    dayToDay: ["Read and critique recent papers, and decide which questions are worth months of effort.", "Develop theory or run experiments, then analyse the results with simulations and statistics.", "Write papers and technical reports, and present at seminars and conferences.", "Collaborate with hardware teams so that theory is tested on real devices.", "Mentor students or junior researchers."],
    mustHave: ["Quantum mechanics and quantum information at graduate level.", "Strong linear algebra, probability and proof techniques.", "Programming for simulation, usually Python.", "Ability to write clearly about technical results."],
    niceToHave: ["Experience with Qiskit, Cirq or PennyLane.", "Experimental lab skills if the group is experimental.", "A track record of open-source or reproducible code."],
    learnPath: [
      { step: "Build the mathematical base: linear algebra, probability and basic quantum mechanics.", links: [L.lin, L.qubit] },
      { step: "Learn circuits and measurement, then reproduce a published result on a simulator.", links: [L.gates, L.qiskit] },
      { step: "Read summaries of recent papers and then read the originals.", links: [L.research] },
    ],
    interview: ["Walk through a paper you have read and how you would extend it.", "Derive the effect of a gate or measurement on a state.", "Discuss error models and what limits a given platform.", "Explain your research statement and your next three questions."],
    careerPath: ["PhD student, then postdoctoral researcher.", "Research scientist or staff scientist at a company or national laboratory.", "Principal investigator or group leader.", "Moving into research management or technical leadership."],
    reality: ["Positions are limited and competitive, and postdoc contracts are often short-term.", "Papers and references matter more than titles.", "Industry research roles still expect publication-level quality."],
    courseSlugs: ["mit-quantum-information-science", "ibm-basics-of-quantum-information", "quantum-country"],
    faq: [
      { q: "Can I become a research scientist without a PhD?", a: "It is uncommon. Some research engineer roles accept a strong master's, but scientist titles usually require a PhD." },
      { q: "How do I choose a research area?", a: "Read recent papers in two or three areas and pick the one where you want to answer the open questions. Talk to people in the group before committing." },
    ],
  },
  {
    slug: "quantum-algorithm-researcher",
    intro: [
      "A quantum algorithm researcher designs and analyses procedures for quantum computers and tries to show when they beat classical methods. The work is mathematical and often asks a sharp question: what resources does this algorithm really need, and is there a classical method that does as well?",
      "Applied versions of the role sit close to chemistry, finance or optimisation teams and translate real problems into circuits.",
    ],
    dayToDay: ["Analyse the cost of algorithms in gates, qubits and runtime.", "Compare quantum methods with the best classical baselines and benchmark honestly.", "Prove bounds or run numerical experiments on simulators.", "Work with domain experts to formulate the problem.", "Write up results and release code."],
    mustHave: ["Complexity theory and algorithm analysis.", "Linear algebra and probability.", "Quantum circuit models, amplitude amplification, phase estimation and variational methods.", "Python and a quantum framework."],
    niceToHave: ["Domain knowledge in chemistry, finance or machine learning.", "Familiarity with fault-tolerant resource estimation."],
    learnPath: [
      { step: "Master the standard algorithms and why they work.", links: [L.grover, L.shor, L.alg] },
      { step: "Learn how to estimate resources and compare with classical methods.", links: [L.calc, L.research] },
      { step: "Work through IBM's course on quantum algorithms.", links: [{ label: "IBM Fundamentals of Quantum Algorithms", href: "/courses/ibm-fundamentals-of-quantum-algorithms" }] },
    ],
    interview: ["Explain Grover's search and its limits.", "Describe phase estimation and where its cost comes from.", "Critique a claim of quantum speedup.", "Design an algorithm outline for a given optimisation problem."],
    careerPath: ["Graduate researcher or research engineer.", "Algorithm researcher at a company or institute.", "Lead researcher or head of applications."],
    reality: ["Many claimed speedups disappear against strong classical baselines. Employers value people who test claims rigorously.", "Hardware limits mean much of the work targets future fault-tolerant machines."],
    courseSlugs: ["ibm-fundamentals-of-quantum-algorithms", "mit-quantum-information-science", "ibm-variational-algorithm-design"],
    faq: [
      { q: "Is this role mostly maths?", a: "Largely yes, with substantial coding for simulations and benchmarks." },
      { q: "Do I need domain knowledge?", a: "For applied roles, yes. Chemistry and finance are common domains." },
    ],
  },
  {
    slug: "quantum-software-engineer",
    intro: [
      "A quantum software engineer builds the tools that let others write and run quantum programs: compilers, transpilers, simulators, SDKs, cloud services and testing infrastructure. It is the most accessible quantum role for strong classical engineers.",
      "The job is mostly software engineering with a quantum layer. You need to understand circuits and hardware constraints enough to build the right abstractions.",
    ],
    dayToDay: ["Write and review Python, C++ or Rust code for compilers, simulators or APIs.", "Optimise circuits for hardware connectivity and noise.", "Build tests, benchmarks and documentation.", "Work with hardware teams on calibration and control interfaces.", "Support users and open-source contributors."],
    mustHave: ["Strong software engineering and data structures.", "Python, and often C++ or Rust.", "Understanding of circuits, gates and measurement.", "Version control, testing and cloud basics."],
    niceToHave: ["Compiler or performance engineering experience.", "Familiarity with Qiskit, Cirq or PennyLane internals.", "Experience with distributed systems."],
    learnPath: [
      { step: "Learn circuits and write your first programs.", links: [L.gates, L.qiskit] },
      { step: "Compare frameworks and pick one to go deep on.", links: [L.fw, { label: "Frameworks compared", href: "/frameworks" }] },
      { step: "Run on real hardware and study noise.", links: [L.s2r] },
    ],
    interview: ["Standard coding and system design questions.", "Explain how a circuit is compiled for a device with limited connectivity.", "Discuss testing a simulator.", "Walk through an open-source contribution."],
    careerPath: ["Software engineer on a quantum stack.", "Senior engineer or tech lead for compilers or cloud.", "Engineering manager or architect."],
    reality: ["Entry roles are limited and often require demonstrated projects.", "Open-source contributions are a strong signal."],
    courseSlugs: ["ibm-basics-of-quantum-information", "ibm-quantum-computing-in-practice", "aws-braket-learning-plan"],
    faq: [
      { q: "Do I need a PhD for this role?", a: "Not usually. A strong engineering record and quantum fundamentals often suffice." },
      { q: "Which framework should I learn?", a: "Qiskit is widely used. Learning one framework makes the others easier." },
    ],
  },
  {
    slug: "quantum-applications-developer",
    intro: [
      "An applications developer connects quantum methods to real business or science problems. You may build a prototype for portfolio optimisation, a chemistry workflow or a machine learning pipeline and test it against classical tools.",
      "This role sits between domain experts and quantum hardware teams and requires honesty about what works today.",
    ],
    dayToDay: ["Work with domain experts to define a problem and metrics.", "Prototype hybrid quantum-classical workflows.", "Benchmark against classical solvers.", "Present results and limitations to non-specialist audiences.", "Prepare for future hardware."],
    mustHave: ["Python and scientific computing.", "Domain knowledge in a field such as chemistry, finance or logistics.", "Basic quantum algorithms and variational methods.", "Clear communication."],
    niceToHave: ["Optimisation or machine learning experience.", "Cloud platform skills."],
    learnPath: [
      { step: "Learn the core algorithms and variational methods.", links: [L.grover, L.alg] },
      { step: "Try calculators and build small benchmark experiments.", links: [L.calc] },
      { step: "Study industry-specific applications.", links: [{ label: "Industries", href: "/industries" }] },
    ],
    interview: ["Pick a problem from your field and explain if quantum helps.", "Describe a benchmark you would run.", "Explain barren plateaus or noise limits."],
    careerPath: ["Applications engineer or consultant.", "Lead of an applied team.", "Product manager for quantum applications."],
    reality: ["Most current applications are experimental. Employers value realism over hype.", "Domain credentials matter as much as quantum skills."],
    courseSlugs: ["ibm-variational-algorithm-design", "pennylane-codebook", "ibm-fundamentals-of-quantum-algorithms"],
    faq: [
      { q: "Is quantum useful for finance today?", a: "Mostly in research and prototypes. Teams explore optimisation and risk, but practical advantage is not established." },
    ],
  },
  {
    slug: "quantum-error-correction-engineer",
    intro: [
      "Error correction engineers design and implement the codes, decoders and software that protect fragile qubits from noise. Fault-tolerant quantum computing depends on this work, and the skill is among the scarcest in the field.",
      "The role mixes theory, high-performance software and hardware awareness.",
    ],
    dayToDay: ["Simulate codes such as the surface code under realistic noise.", "Develop and optimise decoders with real-time constraints.", "Analyse experimental data from logical qubit experiments.", "Work with hardware and control teams on calibration.", "Write research and engineering reports."],
    mustHave: ["Stabiliser codes and the surface code.", "Probability, graph algorithms and statistics.", "Python and a fast language such as C++ or Rust.", "Noise models."],
    niceToHave: ["FPGA or real-time systems experience.", "Machine learning for decoding."],
    learnPath: [
      { step: "Learn error correction basics.", links: [L.qec] },
      { step: "Study hardware noise sources.", links: [L.hw, L.hwdb] },
      { step: "Read research summaries on decoders and logical qubits.", links: [L.research] },
    ],
    interview: ["Explain the surface code and its threshold.", "Describe a decoder and its complexity.", "Discuss noise models beyond depolarising noise."],
    careerPath: ["Research engineer, then senior decoder or QEC lead.", "Architect for fault-tolerant systems."],
    reality: ["Roles are few and often need a PhD or equivalent depth.", "Performance engineering skills are valued."],
    courseSlugs: ["ibm-fundamentals-of-quantum-algorithms", "mit-quantum-information-science", "delft-hardware-of-a-quantum-computer"],
    faq: [
      { q: "Do I need hardware experience?", a: "Helpful but not always required. You need to understand noise sources well enough to model them." },
    ],
  },
  {
    slug: "quantum-hardware-engineer",
    intro: [
      "A quantum hardware engineer designs, builds and tests the physical devices: superconducting circuits, trapped ions, neutral atoms, photonic chips or spin qubits. The work includes fabrication, packaging, measurement and iteration on device performance.",
      "It suits physicists and engineers who like laboratory and cleanroom work.",
    ],
    dayToDay: ["Design device layouts and simulate their behaviour.", "Fabricate or characterise devices in labs or cleanrooms.", "Measure coherence times and gate fidelities.", "Debug noise and calibration issues.", "Document results and feed them back to design."],
    mustHave: ["Solid state, atomic or optical physics, depending on platform.", "Microwave, RF or photonics engineering.", "Data analysis in Python.", "Lab discipline and documentation."],
    niceToHave: ["Cleanroom fabrication experience.", "Cryogenic measurement experience.", "Control software skills."],
    learnPath: [
      { step: "Understand qubit platforms and trade-offs.", links: [L.hw, L.hwdb] },
      { step: "Study device physics through a university course.", links: [{ label: "TU Delft hardware course", href: "/courses/delft-hardware-of-a-quantum-computer" }] },
      { step: "Learn error sources and how they limit fidelity.", links: [L.qec] },
    ],
    interview: ["Explain how a transmon qubit works and what limits its coherence.", "Describe a measurement setup.", "Debug a drop in gate fidelity."],
    careerPath: ["Device or process engineer.", "Senior engineer or hardware lead.", "Chief engineer or hardware director."],
    reality: ["Roles cluster at hardware companies, universities and national labs.", "Hands-on experience is important and can be gained in graduate labs."],
    courseSlugs: ["delft-hardware-of-a-quantum-computer", "delft-quantum-internet-and-quantum-computers", "mit-quantum-information-science"],
    faq: [
      { q: "Which platform should I choose?", a: "Choose by the labs and companies near you and the skills you enjoy. Superconducting, trapped-ion, neutral-atom and photonic roles all exist." },
    ],
  },
  {
    slug: "cryogenic-systems-engineer",
    intro: [
      "Cryogenic engineers design and run the dilution refrigerators and cooling systems that keep superconducting and spin qubits at millikelvin temperatures. Without them, many quantum computers do not work.",
      "The role is mechanical, thermal and vacuum engineering applied to a tough environment.",
    ],
    dayToDay: ["Operate and maintain dilution refrigerators.", "Design wiring, filtering, thermalisation and shielding.", "Manage heat loads and vacuum integrity.", "Plan scale-up of cooling for larger systems.", "Work with control and device teams."],
    mustHave: ["Thermodynamics and heat transfer.", "Vacuum and cryogenic techniques.", "Mechanical design and CAD.", "Measurement and troubleshooting."],
    niceToHave: ["Superconducting electronics knowledge.", "Experience with helium-3 systems and safety."],
    learnPath: [
      { step: "Learn why qubits need cold environments.", links: [L.hw] },
      { step: "Compare how different platforms handle cooling.", links: [L.hwdb] },
    ],
    interview: ["Explain how a dilution refrigerator works.", "Estimate a heat load for a wiring plan.", "Discuss safety and reliability."],
    careerPath: ["Cryogenic engineer, senior engineer, then systems architect."],
    reality: ["Specialised roles are few. Some experience from physics labs, MRI or aerospace transfers well.", "Helium supply is a practical constraint in the field."],
    courseSlugs: ["delft-hardware-of-a-quantum-computer"],
    faq: [
      { q: "Can mechanical engineers enter this field?", a: "Yes. Thermal, vacuum and mechanical skills are central, and the quantum specifics can be learned on the job." },
    ],
  },
  {
    slug: "quantum-control-systems-engineer",
    intro: [
      "Control systems engineers build the electronics and software that generate precise pulses, read out signals and calibrate qubits. The role blends RF and digital electronics with real-time software.",
      "As quantum computers grow, control systems become a limiting factor and a major source of jobs.",
    ],
    dayToDay: ["Design RF, FPGA or microwave electronics for qubit control.", "Write real-time firmware and calibration software.", "Characterise noise and timing in signal chains.", "Automate calibration routines.", "Support experiments in the lab."],
    mustHave: ["Electrical engineering: RF, analogue and digital.", "FPGA design and embedded programming.", "Python for automation and analysis.", "Signal processing."],
    niceToHave: ["Cryogenic electronics knowledge.", "Experience with pulse-level frameworks."],
    learnPath: [
      { step: "Understand what the control layer must do.", links: [L.hw, L.gates] },
      { step: "Study how noise affects gates.", links: [L.qec] },
    ],
    interview: ["Design a signal chain for a single-qubit gate.", "Discuss timing jitter and its effects.", "Explain FPGA latency trade-offs."],
    careerPath: ["Control engineer, senior engineer, then control architecture lead."],
    reality: ["Control electronics firms and hardware companies hire steadily.", "Electronics engineers can pivot without a physics degree."],
    courseSlugs: ["delft-hardware-of-a-quantum-computer", "qctrl-black-opal"],
    faq: [
      { q: "Do I need to know quantum mechanics deeply?", a: "A solid basics level helps, but electronics and software depth matter most." },
    ],
  },
  {
    slug: "quantum-computing-research-intern",
    intro: [
      "A research internship is the most common way into graduate school and industry research. Interns join a group for a summer or a semester and work on a small, well-scoped problem.",
      "Selection depends on grades, projects and a clear statement of interest.",
    ],
    dayToDay: ["Reproduce a published result.", "Run simulations or experiments under supervision.", "Present progress in group meetings.", "Write a short report."],
    mustHave: ["Linear algebra and introductory quantum mechanics.", "Basic Python.", "Curiosity and reliability."],
    niceToHave: ["A public project with a write-up.", "Experience with Qiskit or another framework."],
    learnPath: [
      { step: "Build the maths and a first project.", links: [L.lin, L.qiskit] },
      { step: "Practise reading papers.", links: [L.research] },
    ],
    interview: ["Describe a project you built.", "Explain superposition and measurement.", "Discuss a paper you read."],
    careerPath: ["Intern, then graduate student or junior engineer."],
    reality: ["Programmes with funding have deadlines in autumn and winter in many countries.", "Specific emails to research groups work better than generic applications."],
    courseSlugs: ["ibm-basics-of-quantum-information", "quantum-country", "qiskit-global-summer-school"],
    faq: [
      { q: "When should I apply?", a: "Often 6 to 9 months before the internship starts. Check each programme." },
    ],
  },
  {
    slug: "quantum-software-engineering-intern",
    intro: [
      "A software internship gives you real engineering experience in a quantum stack, often on open-source tools, simulators or cloud services.",
      "It is a good route for computer science students who want a first quantum role.",
    ],
    dayToDay: ["Fix bugs and add features under code review.", "Write tests and documentation.", "Benchmark simulators or compilers.", "Present work to the team."],
    mustHave: ["Programming fundamentals and Git.", "Basic quantum circuits.", "Communication skills."],
    niceToHave: ["Open-source contributions.", "C++ or Rust experience."],
    learnPath: [
      { step: "Learn circuits and a framework.", links: [L.gates, L.qiskit, L.fw] },
      { step: "Practise interview questions.", links: [L.interview] },
    ],
    interview: ["Coding problems and basic quantum concepts.", "Walk through a project.", "Discuss testing strategy."],
    careerPath: ["Intern, then junior quantum software engineer."],
    reality: ["Open-source contributions often decide between similar candidates.", "Check each company's careers page for internship cycles."],
    courseSlugs: ["qiskit-global-summer-school", "microsoft-quantum-katas", "aws-braket-learning-plan"],
    faq: [
      { q: "How do I get an internship without experience?", a: "Build and publish projects and contribute to open-source quantum tools. Those count as experience." },
    ],
  },
];

export function getRoleDetail(slug: string) {
  return roleDetails.find((r) => r.slug === slug);
}
