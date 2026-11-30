export type Course = {
  slug: string;
  title: string;
  provider: string;
  providerType: "university" | "platform" | "vendor";
  cost: "free" | "paid" | "freemium";
  level: "beginner" | "intermediate" | "advanced";
  format: string;
  description: string;
  topics: string[];
  prerequisites: string;
  url: string;
};

export const courses: Course[] = [
  {
    slug: "mit-quantum-information-science",
    title: "Quantum Information Science",
    provider: "MIT",
    providerType: "university",
    cost: "free",
    level: "advanced",
    format: "MIT OpenCourseWare / MITx — self-paced video lectures and problem sets",
    description:
      "A rigorous graduate-level course covering quantum mechanics foundations, quantum information theory, quantum error correction, and quantum algorithms. Assumes a strong physics and linear algebra background.",
    topics: [
      "Foundations of quantum and classical computing",
      "Quantum measurement and reversible computation",
      "Teleportation and superdense coding",
      "Deutsch-Jozsa, Simon's, Grover's, and Shor's algorithms",
      "Noise, quantum channels, and quantum key distribution",
    ],
    prerequisites:
      "Linear algebra is required; prior quantum mechanics is helpful but not strictly necessary, since the course builds it up from the start.",
    url: "https://ocw.mit.edu/courses/8-370x-quantum-information-science-i-spring-2018/",
  },
  {
    slug: "mit-quantum-computation",
    title: "Quantum Computation",
    provider: "MIT",
    providerType: "university",
    cost: "free",
    level: "advanced",
    format: "MIT OpenCourseWare — lecture notes and assignments",
    description:
      "Covers the theoretical foundations of quantum computation, including quantum circuits, Shor's and Grover's algorithms, and quantum complexity theory. A staple reference for those wanting the full mathematical treatment.",
    topics: [
      "Physics of information processing",
      "Quantum logic and quantum circuits",
      "Shor's factoring algorithm",
      "Grover's search algorithm",
      "Quantum error correction and communication",
    ],
    prerequisites:
      "Comfort with linear algebra and mathematical proof is expected; this is a theory-heavy course aimed at advanced undergraduates and graduate students.",
    url: "https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/",
  },
  {
    slug: "stanford-quantum-computer-science",
    title: "Quantum Computer Science",
    provider: "Stanford University",
    providerType: "university",
    cost: "free",
    level: "intermediate",
    format: "Online lecture series with accompanying lecture notes",
    description:
      "An introduction to quantum computing aimed at computer science students, covering qubits, gates, circuits, and key algorithms with a focus on computational thinking rather than physics derivations.",
    topics: [
      "Qubits and quantum gates from a CS perspective",
      "Quantum circuit model",
      "Core quantum algorithms",
      "Computational complexity of quantum problems",
    ],
    prerequisites:
      "Basic computer science background (data structures, algorithms) is more useful here than a physics background — the course is deliberately framed for CS students.",
    url: "https://online.stanford.edu/courses/soe-ycscs1-quantum-computer-science",
  },
  {
    slug: "harvard-quantum-mechanics-applications",
    title: "Quantum Mechanics and Quantum Computation",
    provider: "Harvard University",
    providerType: "university",
    cost: "free",
    level: "advanced",
    format: "edX — self-paced with video lectures",
    description:
      "Harvard's quantum mechanics course extended with applications to quantum computing, covering the physical principles underlying qubits, measurement, and quantum algorithms.",
    topics: [
      "Qubits and quantum gates from physical first principles",
      "Entanglement and non-local correlations",
      "The no-cloning theorem and quantum teleportation",
      "Quantum Fourier transform and period finding",
      "Shor's algorithm and prospects for NP-complete problems",
    ],
    prerequisites:
      "Designed to be accessible to undergraduates, including computer science majors with no prior quantum mechanics exposure.",
    url: "https://www.edx.org/learn/quantum-computing/harvard-university-quantum-mechanics-and-quantum-computation",
  },
  {
    slug: "ibm-qiskit-textbook",
    title: "Learn Quantum Computing using Qiskit",
    provider: "IBM",
    providerType: "vendor",
    cost: "free",
    level: "beginner",
    format: "Interactive textbook with runnable code on real quantum hardware",
    description:
      "IBM's widely-used, hands-on introduction to quantum computing through its open-source Qiskit framework. Combines theory with executable Python code you can run on real IBM quantum processors via the cloud — one of the best starting points for developers.",
    topics: [
      "Setting up Qiskit and writing your first circuit",
      "Single and multi-qubit gates",
      "Running circuits on simulators and real IBM hardware",
      "Implementing core algorithms in code",
      "Quantum error correction basics",
    ],
    prerequisites:
      "Basic Python programming knowledge is helpful. No prior quantum mechanics background required — concepts are introduced as you go.",
    url: "https://quantum.cloud.ibm.com/learning",
  },
  {
    slug: "ibm-quantum-developer-certification",
    title: "IBM Quantum Developer Certification",
    provider: "IBM",
    providerType: "vendor",
    cost: "paid",
    level: "intermediate",
    format: "Certification exam plus preparatory materials",
    description:
      "A professional certification validating practical skills in building and running quantum programs using Qiskit, aimed at developers seeking to demonstrate quantum programming proficiency for career purposes.",
    topics: [
      "Qiskit circuit construction and transpilation",
      "Working with quantum primitives (Sampler, Estimator)",
      "Running and managing jobs on IBM Quantum hardware",
      "Debugging and optimizing quantum programs",
    ],
    prerequisites:
      "Working knowledge of Qiskit is expected — most candidates complete the Qiskit Textbook or equivalent hands-on practice first.",
    url: "https://www.ibm.com/training/certification/ibm-certified-associate-developer-quantum-computation-using-qiskit-v02x-C0010300",
  },
  {
    slug: "edx-quantum-computing-fundamentals",
    title: "Quantum Computing Fundamentals",
    provider: "edX (Purdue University)",
    providerType: "platform",
    cost: "freemium",
    level: "beginner",
    format: "Self-paced online course, certificate available for a fee",
    description:
      "A beginner-friendly introduction covering qubits, superposition, entanglement, and basic quantum algorithms, designed for learners with general technical backgrounds but no physics prerequisite.",
    topics: [
      "Postulates of quantum mechanics",
      "Gate-based quantum computing",
      "Quantum errors and error correction basics",
      "Adiabatic quantum computing",
      "Introduction to quantum machine learning",
    ],
    prerequisites:
      "Undergraduate-level linear algebra, physics, and chemistry are recommended, though the course is built to be approachable for newcomers to quantum mechanics specifically.",
    url: "https://www.edx.org/course/quantum-computing-i-fundamentals",
  },
  {
    slug: "coursera-quantum-computing",
    title: "Quantum Computing Specialization",
    provider: "Coursera (various universities)",
    providerType: "platform",
    cost: "paid",
    level: "intermediate",
    format: "Multi-course specialization with graded assignments",
    description:
      "A structured specialization covering quantum mechanics fundamentals, quantum algorithms, and hands-on programming, taught by university faculty and aggregated through Coursera's subscription model.",
    topics: [
      "Quantum mechanics fundamentals for computing",
      "Quantum circuit design",
      "Hands-on programming assignments",
      "Core quantum algorithms",
    ],
    prerequisites:
      "Varies by specific specialization chosen — Coursera hosts multiple quantum computing offerings from different university partners, each with its own prerequisites listed on the course page.",
    url: "https://www.coursera.org/courses?query=quantum%20computing",
  },
  {
    slug: "brilliant-quantum-computing",
    title: "Quantum Computing Course",
    provider: "Brilliant.org",
    providerType: "platform",
    cost: "paid",
    level: "beginner",
    format: "Interactive, visual lessons with built-in problem solving",
    description:
      "A highly visual, interactive course designed for beginners, emphasizing intuition-building through guided problems rather than dense lecture content — well suited to visual and hands-on learners.",
    topics: [
      "Visual introduction to qubits and superposition",
      "Interactive gate and circuit exercises",
      "Guided problem sets building toward key algorithms",
    ],
    prerequisites:
      "None — explicitly designed for complete beginners, using visual intuition rather than assuming any physics or advanced math background.",
    url: "https://brilliant.org/courses/quantum-computing/",
  },
  {
    slug: "microsoft-quantum-katas",
    title: "Quantum Katas",
    provider: "Microsoft",
    providerType: "vendor",
    cost: "free",
    level: "intermediate",
    format: "Open-source, self-paced programming exercises using Q#",
    description:
      "A collection of programming exercises ('katas') for learning quantum computing concepts hands-on using Microsoft's Q# language, ranging from basic gate operations to more advanced algorithm implementations.",
    topics: [
      "Q# language basics",
      "Single and multi-qubit gate exercises",
      "Implementing Deutsch-Jozsa and Grover's algorithm",
      "Quantum error correction exercises",
    ],
    prerequisites:
      "Basic programming experience in any language is helpful; Q# itself is taught through the exercises, so no prior Q# knowledge is needed.",
    url: "https://github.com/microsoft/QuantumKatas",
  },
{
  "slug": "ibm-basics-of-quantum-information",
  "title": "Basics of Quantum Information",
  "provider": "IBM Quantum Learning",
  "providerType": "vendor",
  "cost": "free",
  "level": "beginner",
  "format": "Self-paced online course with lessons, exercises and runnable examples",
  "description": "A free IBM Quantum Learning course that teaches how quantum information works: single and multiple systems, quantum circuits and the mathematics behind them. It builds on John Watrous's university-level approach, so it is more rigorous than most beginner courses while staying practical.",
  "topics": [
    "Quantum information in single and multiple systems",
    "Quantum circuits and gate notation",
    "Measurements and entanglement",
    "Mathematical description with vectors and matrices"
  ],
  "prerequisites": "Linear algebra and complex numbers at an introductory level. Programming is helpful for the examples but not the main requirement.",
  "url": "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information"
},
{
  "slug": "ibm-fundamentals-of-quantum-algorithms",
  "title": "Fundamentals of Quantum Algorithms",
  "provider": "IBM Quantum Learning",
  "providerType": "vendor",
  "cost": "free",
  "level": "intermediate",
  "format": "Self-paced online course",
  "description": "A free IBM Quantum Learning course that follows the basics of quantum information and covers how quantum algorithms are built and analysed: query algorithms, phase estimation, period finding and factoring ideas.",
  "topics": [
    "Quantum query algorithms",
    "Phase estimation",
    "Period finding and factoring",
    "Analysing algorithm cost"
  ],
  "prerequisites": "Complete Basics of Quantum Information or equivalent knowledge of qubits, gates and measurement.",
  "url": "https://quantum.cloud.ibm.com/learning"
},
{
  "slug": "ibm-quantum-computing-in-practice",
  "title": "Quantum Computing in Practice",
  "provider": "IBM Quantum Learning",
  "providerType": "vendor",
  "cost": "free",
  "level": "intermediate",
  "format": "Self-paced online course with hands-on Qiskit work",
  "description": "A free IBM course focused on running real quantum workloads: building circuits, transpiling them for hardware, running on devices and handling noise. It sits between theory courses and production work.",
  "topics": [
    "Running circuits on real devices",
    "Transpiling and hardware constraints",
    "Noise and error mitigation basics",
    "Working with results"
  ],
  "prerequisites": "Knowledge of quantum information and circuits, and working Python.",
  "url": "https://quantum.cloud.ibm.com/learning"
},
{
  "slug": "ibm-variational-algorithm-design",
  "title": "Variational Algorithm Design",
  "provider": "IBM Quantum Learning",
  "providerType": "vendor",
  "cost": "free",
  "level": "advanced",
  "format": "Self-paced online course",
  "description": "A free advanced IBM course on variational quantum algorithms such as VQE and QAOA: how to design ansatz circuits, choose optimisers and deal with noise and barren plateaus.",
  "topics": [
    "Variational algorithms and ansatz design",
    "Optimisers and cost functions",
    "VQE and QAOA concepts",
    "Noise and trainability"
  ],
  "prerequisites": "Experience with quantum computing and Qiskit.",
  "url": "https://quantum.cloud.ibm.com/learning"
},
{
  "slug": "qiskit-global-summer-school",
  "title": "Qiskit Global Summer School",
  "provider": "IBM Quantum",
  "providerType": "vendor",
  "cost": "free",
  "level": "beginner",
  "format": "Two-week virtual programme with recorded lectures, labs and optional live sessions",
  "description": "IBM's free annual summer school. The 2026 edition ran 13 to 24 July 2026, fully virtual and self-paced, with recorded lectures, interactive labs, optional live Q and A and workshops. A beginners track exists for those new to Qiskit, and all 2026 lectures are available on YouTube.",
  "topics": [
    "Foundational quantum computing with Qiskit",
    "Advanced techniques and applications",
    "Hands-on labs",
    "Workshops on reading papers and using GitHub"
  ],
  "prerequisites": "No prior quantum experience needed. Python and basic programming are recommended for the labs.",
  "url": "https://ibm.com/quantum/blog/qiskit-summer-school-2026"
},
{
  "slug": "nptel-iitm-quantum-algorithms-qiskit",
  "title": "Introduction to Quantum Computing: Quantum Algorithms and Qiskit (NPTEL, IIT Madras with IBM)",
  "provider": "NPTEL / IIT Madras",
  "providerType": "university",
  "cost": "free",
  "level": "intermediate",
  "format": "Four-week NPTEL course on SWAYAM with an IBM Quantum lab component",
  "description": "An NPTEL course by IIT Madras faculty (Prabha Mandayam, Anupama Ray, Sheshashayee Raghunathan) delivered with IBM. It covers quantum computing basics, India's quantum mission, a hands-on lab with IBM Quantum Composer and Qiskit, Deutsch-Jozsa and Grover, and error correction and NISQ algorithms such as VQE and QAOA.",
  "topics": [
    "Linear algebra brush-up",
    "IBM Quantum Composer and Qiskit lab",
    "Deutsch-Jozsa and Grover's algorithm",
    "Quantum error correction and NISQ algorithms"
  ],
  "prerequisites": "Basic linear algebra. Python helpful but not required. Open to students, researchers and faculty in computer science, physics, mathematics and chemistry.",
  "url": "https://nptel.ac.in/courses/106106232"
},
{
  "slug": "nptel-iitk-quantum-computing",
  "title": "Quantum Computing (NPTEL, IIT Kanpur)",
  "provider": "NPTEL / IIT Kanpur",
  "providerType": "university",
  "cost": "free",
  "level": "intermediate",
  "format": "NPTEL video course on SWAYAM",
  "description": "An NPTEL course in quantum computing taught by Prof. Debabrata Goswami of IIT Kanpur. The NPTEL page lists the course but its detailed outline did not load for us, so read the syllabus on the course page before enrolling.",
  "topics": [
    "Quantum computing foundations as listed by NPTEL",
    "See the syllabus PDF on the course page"
  ],
  "prerequisites": "Check the NPTEL course page. Expect linear algebra and basic physics.",
  "url": "https://nptel.ac.in/courses/104104082"
},
{
  "slug": "quantum-country",
  "title": "Quantum Country",
  "provider": "Andy Matuschak and Michael Nielsen",
  "providerType": "platform",
  "cost": "free",
  "level": "beginner",
  "format": "Free essays with built-in spaced repetition (the mnemonic medium)",
  "description": "A free introduction to quantum computing and quantum mechanics by Andy Matuschak and Michael Nielsen. The essays are written in a mnemonic medium that quizzes you as you read, so the ideas actually stick. Topics include quantum computing basics, the search algorithm, teleportation and quantum mechanics.",
  "topics": [
    "Quantum computing for the very curious",
    "How the quantum search algorithm works",
    "How quantum teleportation works",
    "Quantum mechanics distilled"
  ],
  "prerequisites": "Familiarity with the basics of linear algebra and complex numbers. The site says it teaches the rest.",
  "url": "https://quantum.country/"
},
{
  "slug": "delft-quantum-internet-and-quantum-computers",
  "title": "The Quantum Internet and Quantum Computers: How Will They Change the World?",
  "provider": "QuTech and TU Delft",
  "providerType": "university",
  "cost": "free",
  "level": "beginner",
  "format": "Online course on edX (TU Delft online learning)",
  "description": "A TU Delft and QuTech MOOC for a broad audience. It covers qubits, superposition and entanglement, and applications such as quantum chemistry, quantum machine learning, secure communication, factoring and blind quantum computation. No technical background is required.",
  "topics": [
    "Qubits, superposition and entanglement",
    "Quantum internet and secure communication",
    "Quantum chemistry and machine learning applications",
    "Blind quantum computation"
  ],
  "prerequisites": "No technical background required. A strong interest in the topic is enough.",
  "url": "https://online-learning.tudelft.nl/courses/the-quantum-internet-and-quantum-computers"
},
{
  "slug": "delft-hardware-of-a-quantum-computer",
  "title": "The Hardware of a Quantum Computer",
  "provider": "TU Delft",
  "providerType": "university",
  "cost": "free",
  "level": "intermediate",
  "format": "Six-week online course on edX",
  "description": "A TU Delft course on how quantum computers are physically built: qubit platforms, control and readout, and the engineering challenges. Chicago Quantum's learning list marks it intermediate and as the prerequisite for several further Delft courses.",
  "topics": [
    "Qubit platforms and physical implementations",
    "Control and measurement",
    "Hardware engineering challenges"
  ],
  "prerequisites": "Intermediate: some physics or engineering background is expected.",
  "url": "https://online-learning.tudelft.nl/courses/the-hardware-of-a-quantum-computer"
},
{
  "slug": "aws-braket-learning-plan",
  "title": "Amazon Braket Learning Plan and Digital Badge",
  "provider": "Amazon Web Services",
  "providerType": "vendor",
  "cost": "free",
  "level": "beginner",
  "format": "Free self-paced learning plan on AWS Skill Builder with a Credly badge",
  "description": "A free AWS learning series on programming quantum computers with Amazon Braket. It has two courses totalling about 2.5 hours (Getting Started, and Quantum Application Development), plus a 50-question badge assessment. A score of at least 80 percent earns a Credly digital badge.",
  "topics": [
    "Amazon Braket service overview",
    "Running quantum tasks",
    "Hybrid Jobs",
    "Braket Pulse"
  ],
  "prerequisites": "Basic Python helps. No prior quantum experience is stated as required.",
  "url": "https://aws.amazon.com/blogs/quantum-computing/introducing-the-amazon-braket-learning-plan-and-digital-badge"
},
{
  "slug": "pennylane-codebook",
  "title": "PennyLane Codebook",
  "provider": "Xanadu / PennyLane",
  "providerType": "platform",
  "cost": "free",
  "level": "beginner",
  "format": "Interactive coding lessons on the PennyLane website",
  "description": "Hands-on quantum programming lessons in PennyLane. The introductory module covers qubits, quantum circuits and unitary matrices, and the Codebook has further modules including quantum machine learning. Chicago Quantum lists PennyLane's QML content as free and intermediate.",
  "topics": [
    "All About Qubits",
    "Quantum Circuits",
    "Unitary Matrices",
    "Quantum machine learning modules"
  ],
  "prerequisites": "The page states no prerequisites. Basic Python and linear algebra help.",
  "url": "https://pennylane.ai/codebook"
},
{
  "slug": "qctrl-black-opal",
  "title": "Black Opal by Q-CTRL",
  "provider": "Q-CTRL",
  "providerType": "vendor",
  "cost": "freemium",
  "level": "beginner",
  "format": "Interactive online platform with animations and hands-on tasks",
  "description": "Q-CTRL's interactive platform with ten modules: Introduction, Superposition, Qubits, Measurement, Circuits, Entanglement, Noise, Control, Speedup and Programming. The free tier covers fundamental concepts. The full course needs a Pro subscription, whose price the page does not list.",
  "topics": [
    "Superposition, qubits and measurement",
    "Circuits and entanglement",
    "Noise and control",
    "Speedup and programming"
  ],
  "prerequisites": "None listed. It aims to go from zero background to programming real quantum computers.",
  "url": "https://q-ctrl.com/lp/black-opal/quantum-computing-beginners"
},
{
  "slug": "uchicagox-intro-quantum-computing",
  "title": "Professional Certificate in Quantum Computing for Everyone (UChicagoX)",
  "provider": "University of Chicago via edX",
  "providerType": "university",
  "cost": "paid",
  "level": "beginner",
  "format": "Two self-paced edX courses leading to a professional certificate",
  "description": "A UChicagoX programme with two courses: Introduction to Quantum Computing for Everyone and its sequel. It covers the basic physics, what quantum computers can and cannot solve, building programs from simple one- and two-qubit operations and quantum programming languages. edX listed about 3 months at 3 to 5 hours per week.",
  "topics": [
    "Basic physics of quantum computing",
    "Strengths and limits of quantum computers",
    "One- and two-qubit operations",
    "Quantum programming languages"
  ],
  "prerequisites": "None stated on the edX page. Chicago Quantum lists Algebra I as the background.",
  "url": "https://www.edx.org/certificates/professional-certificate/uchicagox-introduction-to-quantum-computing"
},
{
  "slug": "sutd-introduction-to-quantum-computing",
  "title": "Introduction to Quantum Computing (SUTD Academy)",
  "provider": "Singapore University of Technology and Design",
  "providerType": "university",
  "cost": "paid",
  "level": "beginner",
  "format": "Two-day short course (9am to 5pm) through SUTD Academy",
  "description": "A two-day short course from SUTD Academy for people who want to understand what quantum computing is and how it is used. The page lists basic mathematics and some computer science understanding as prerequisites. The page showed no current course dates and does not list fees.",
  "topics": [
    "What quantum computing is",
    "Basic concepts and uses"
  ],
  "prerequisites": "Basic mathematics knowledge and some understanding of computer science.",
  "url": "https://www.sutd.edu.sg/course/introduction-to-quantum-computing"
},
{
  "slug": "sit-quantum-foundations-algorithms",
  "title": "Quantum Foundations and Algorithms (SIT)",
  "provider": "Singapore Institute of Technology (SITLEARN)",
  "providerType": "university",
  "cost": "paid",
  "level": "intermediate",
  "format": "Blended 3-month course: in-person at SIT Punggol, Zoom sessions and self-paced online",
  "description": "A 60-hour blended course for technical professionals and graduate-level learners. The listed run was 14 September to 10 December 2026, with a Certificate of Attainment for at least 75 percent attendance and passing an online test. The listed fee was S$7,194 before funding, with funding for Singapore citizens and PRs but not for other nationalities.",
  "topics": [
    "Quantum foundations",
    "Quantum algorithms",
    "Applications across finance, healthcare, energy and logistics"
  ],
  "prerequisites": "A bachelor's degree in a related field (industry experience may be considered), familiarity with linear algebra, probability and complex numbers, and basic programming. The page also lists enrolment in a related laboratory and industry projects course.",
  "url": "https://www.singaporetech.edu.sg/sitlearn/courses/infocomm-technology/quantum-foundations-algorithms"
},
];

export function getCoursesByCost(cost: string) {
  if (cost === "all") return courses;
  return courses.filter((c) => c.cost === cost);
}

export function getCourseBySlug(slug: string) {
  return courses.find((c) => c.slug === slug);
}
