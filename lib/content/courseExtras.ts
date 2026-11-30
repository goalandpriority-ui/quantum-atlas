export type CourseExtra = {
  slug: string;
  mathReq: 0 | 1 | 2 | 3;
  progReq: 0 | 1 | 2;
  quantumReq: 0 | 1 | 2;
  coding: string;
  weeklyHours: number;
  durationWeeks: number;
  certificate: "None" | "Free badge" | "Paid certificate" | "Paid exam";
  formats: string[];
  goals: ("career" | "research" | "curiosity" | "security")[];
  status: "confirmed" | "check";
  statusNote: string;
  forWho: string[];
  notFor: string[];
  pros: string[];
  cons: string[];
  verdict: string;
  outcomes: string[];
  practice: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  lastReviewed: string;
};

export const mathLabels = ["No math needed", "Light math", "Moderate math", "Heavy math"] as const;
export const REVIEW_DATE = "November 2026";

export const courseExtras: CourseExtra[] = [
  {
    slug: "mit-quantum-information-science",
    mathReq: 3, progReq: 0, quantumReq: 1,
    coding: "Not required",
    weeklyHours: 8, durationWeeks: 12,
    certificate: "None",
    formats: ["Video lectures", "Notes and textbooks", "Problem sets"],
    goals: ["research", "career"],
    status: "confirmed",
    statusNote: "The materials for MIT 8.370x, Quantum Information Science I, and its follow-on 8.371x are published on MIT OpenCourseWare. It is self-study: there is no grading, instructor support, or official certificate.",
    forWho: [
      "Students comfortable with linear algebra who want a rigorous foundation in quantum information rather than a gentle overview.",
      "Anyone planning graduate study or research who wants to see how the subject is taught at a leading university.",
      "Self-learners who can work through problem sets without feedback.",
    ],
    notFor: [
      "Complete beginners. The pace assumes you can handle vectors, matrices, and complex numbers fluently.",
      "People who want hands-on coding. The emphasis is on theory and proofs, not on programming a real device.",
    ],
    pros: [
      "Free, university-level lectures, notes, and problem sets from one of the most respected quantum groups.",
      "Builds the mathematical foundation that research papers and advanced courses assume.",
      "Follow-on course available when you finish the first.",
    ],
    cons: [
      "No feedback on your solutions and no community built in.",
      "Demands real time: our estimate is eight hours a week for a semester.",
      "Course materials are from 2018, so recent developments such as error correction milestones are not covered.",
    ],
    verdict: "The best free option if you want depth and are willing to work for it. Start it only after you are comfortable with the linear algebra lesson on this site, and pair it with a hands-on source such as IBM Quantum Learning so that you also write code.",
    outcomes: [
      "Describe qubits, gates, measurement, and entanglement with the correct mathematics.",
      "Follow the proofs of basic quantum algorithms and protocols such as teleportation.",
      "Read introductory research papers without losing the thread.",
    ],
    practice: [
      { label: "Linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
      { label: "The math of a qubit", href: "/learn/the-math-of-a-qubit" },
      { label: "Two-qubit entanglement calculator", href: "/calculators/two-qubit-entanglement-calculator" },
      { label: "CHSH Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
    ],
    faq: [
      { q: "Do I need to know quantum mechanics first?", a: "No, but you need comfort with linear algebra and complex numbers. The lectures introduce the quantum postulates for qubits." },
      { q: "Is there a certificate?", a: "No. On OpenCourseWare the materials are free to study, and there is no official credential." },
      { q: "How long does it take?", a: "Our estimate is about a semester at eight hours a week. Your pace and background will change that." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "mit-quantum-computation",
    mathReq: 3, progReq: 0, quantumReq: 1,
    coding: "Not required",
    weeklyHours: 8, durationWeeks: 12,
    certificate: "None",
    formats: ["Notes and textbooks", "Problem sets", "Video lectures"],
    goals: ["research"],
    status: "check",
    statusNote: "We have not re-verified this listing in November 2026. Confirm that the materials are still hosted on MIT OpenCourseWare before you plan around them.",
    forWho: [
      "Advanced students who want a second, theory-heavy treatment of quantum computation after an introductory course.",
      "Readers who learn best from lecture notes and written problem sets.",
    ],
    notFor: [
      "Beginners and anyone who wants coding practice.",
      "Learners who need up-to-date coverage of hardware and recent experiments.",
    ],
    pros: [
      "Free access to university-level theory material.",
      "A good complement to a more applied course because it concentrates on algorithms and complexity.",
    ],
    cons: [
      "Older material that predates today's hardware and error correction experiments.",
      "No grading or community, so motivation has to come from you.",
    ],
    verdict: "Useful as a second theory source for people aiming at research. If you are choosing only one MIT course, the Quantum Information Science sequence is the more current starting point.",
    outcomes: [
      "Understand the main algorithms and complexity ideas in more depth.",
      "Practice with proofs and problem sets at graduate level.",
    ],
    practice: [
      { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
      { label: "Shor's algorithm lesson", href: "/learn/shors-algorithm" },
      { label: "Grover search calculator", href: "/calculators/grover-search-calculator" },
    ],
    faq: [
      { q: "Is this the same as the Quantum Information Science course?", a: "No. They are separate MIT courses with different instructors and emphasis. Quantum Information Science is the more recent of the two." },
      { q: "Do I need Python?", a: "Not for the course itself, but you will want it to experiment with the ideas on your own." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "stanford-quantum-computer-science",
    mathReq: 2, progReq: 1, quantumReq: 1,
    coding: "Python helpful",
    weeklyHours: 6, durationWeeks: 10,
    certificate: "None",
    formats: ["Video lectures", "Notes and textbooks"],
    goals: ["career", "curiosity"],
    status: "check",
    statusNote: "We could not match this listing to a current Stanford course page during our November 2026 review, so treat the link as unverified. Stanford's CS 269Q, Quantum Computer Programming, has a public course site at cs269q.stanford.edu, and qc.stanford.edu lists current quantum offerings.",
    forWho: [
      "Learners with some programming and linear algebra who want a university-style introduction.",
    ],
    notFor: [
      "Anyone who needs a guaranteed, currently running course with support. Confirm availability first.",
    ],
    pros: [
      "A university-based introduction that mixes concepts with applications.",
    ],
    cons: [
      "We could not confirm that this exact listing is current, so the link may be stale.",
      "Free access, if available, usually means no grading or credential.",
    ],
    verdict: "Check the link before you invest time. If it is dead, IBM Quantum Learning or the MIT materials cover similar ground with confirmed, free access.",
    outcomes: [
      "Explain the main building blocks of quantum computation and where they are used.",
    ],
    practice: [
      { label: "What is quantum computing?", href: "/learn/what-is-quantum-computing" },
      { label: "Quantum gates", href: "/learn/quantum-gates" },
      { label: "Circuit builder", href: "/circuit-builder" },
    ],
    faq: [
      { q: "Why is the status marked check?", a: "We could not verify the course page against Stanford's current course listings, and we prefer to say so rather than guess." },
      { q: "What is a confirmed alternative?", a: "IBM Quantum Learning and the MIT OpenCourseWare materials are both confirmed and free." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "harvard-quantum-mechanics-applications",
    mathReq: 3, progReq: 0, quantumReq: 1,
    coding: "Not required",
    weeklyHours: 6, durationWeeks: 10,
    certificate: "Paid certificate",
    formats: ["Video lectures", "Problem sets"],
    goals: ["research", "curiosity"],
    status: "check",
    statusNote: "We could not confirm that a Harvard-run course with this title is currently available on edX. A similarly titled course has been offered on edX by another university, so confirm the provider, dates, and fees on the link before enrolling.",
    forWho: [
      "Learners who want to see how quantum mechanics leads into quantum computation, with real mathematics.",
    ],
    notFor: [
      "Anyone who needs a verified, currently running course. Check the provider first.",
      "Beginners without linear algebra.",
    ],
    pros: [
      "Connects the physics of quantum mechanics to the ideas of quantum computing.",
    ],
    cons: [
      "Provider and availability are unconfirmed.",
      "Verified certificates on edX normally cost money.",
    ],
    verdict: "Treat this listing as a lead and not a recommendation until you have confirmed the provider and availability on the link. For a confirmed rigorous option, use the MIT materials.",
    outcomes: [
      "Relate quantum mechanical postulates to qubits and gates.",
      "Follow the logic of quantum algorithms at an introductory research level.",
    ],
    practice: [
      { label: "Superposition", href: "/learn/superposition" },
      { label: "Multi-qubit systems and tensor products", href: "/learn/multi-qubit-systems-tensor-products" },
      { label: "Density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    ],
    faq: [
      { q: "Is the edX audit option free?", a: "edX has commonly offered free audit access with paid verified certificates, but terms change by course, so check the page." },
      { q: "Why do you flag this listing?", a: "Because we could not confirm the provider named on this entry, and a wrong attribution would mislead you." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "ibm-qiskit-textbook",
    mathReq: 2, progReq: 1, quantumReq: 0,
    coding: "Python and Qiskit",
    weeklyHours: 4, durationWeeks: 10,
    certificate: "Free badge",
    formats: ["Interactive lessons", "Hands-on code", "Video lectures"],
    goals: ["career", "curiosity", "research"],
    status: "confirmed",
    statusNote: "The original Qiskit Textbook was retired and its material moved to IBM Quantum Learning, where the courses are free. This entry points to that successor. Some courses there offer digital badges, and the catalog changes as Qiskit evolves.",
    forWho: [
      "Programmers and students who want to learn quantum computing by writing and running real circuits.",
      "Anyone who wants a free, structured path from qubits to algorithms with an industry toolchain.",
      "Learners preparing for the IBM certification exam.",
    ],
    notFor: [
      "People who want a purely theoretical, proof-based treatment. Other courses go deeper into the mathematics.",
      "Learners who prefer not to use Python.",
    ],
    pros: [
      "Free and maintained by the company behind Qiskit, so code examples track the current software.",
      "Mixes explanation with runnable code and can be used with IBM's cloud hardware.",
      "Includes a well-regarded series on quantum information and computation for those who want more theory.",
    ],
    cons: [
      "Course names and structure change as the platform evolves, so older tutorials and videos may not match.",
      "Tied to one vendor's tools, though the concepts carry over.",
    ],
    verdict: "Our default first recommendation for anyone who can code: free, current, and practical. Pair it with the lessons on this site for extra intuition, then move to MIT's materials if you want proofs.",
    outcomes: [
      "Build and run circuits in Qiskit on simulators and real devices.",
      "Understand superposition, entanglement, and measurement through code.",
      "Prepare for deeper courses and for the IBM certification.",
    ],
    practice: [
      { label: "Your first Qiskit circuit", href: "/learn/your-first-qiskit-circuit" },
      { label: "Choosing your first framework", href: "/learn/choosing-your-first-quantum-framework" },
      { label: "Reading a quantum circuit diagram", href: "/learn/reading-a-quantum-circuit-diagram" },
      { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
    ],
    faq: [
      { q: "What happened to the Qiskit Textbook?", a: "IBM retired it and moved the content to IBM Quantum Learning, with the old addresses redirecting there." },
      { q: "Do I need an IBM account?", a: "An account is needed to save progress and to run on IBM's cloud hardware. Reading the lessons does not require paying." },
      { q: "Is there a certificate?", a: "Some courses offer digital badges. The separate IBM developer certification is a paid exam." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "ibm-quantum-developer-certification",
    mathReq: 1, progReq: 2, quantumReq: 1,
    coding: "Python and Qiskit",
    weeklyHours: 6, durationWeeks: 8,
    certificate: "Paid exam",
    formats: ["Exam"],
    goals: ["career"],
    status: "check",
    statusNote: "IBM updates the exam to match Qiskit releases, and exam codes, prices, and passing scores change. Check IBM's certification page for the current exam before booking.",
    forWho: [
      "Developers who already use Qiskit and want a recognized credential for a resume.",
      "Learners who want a concrete goal to structure study.",
    ],
    notFor: [
      "Beginners, since the exam assumes working Qiskit knowledge.",
      "Anyone who expects the credential alone to lead to a job. Projects and a portfolio matter more.",
    ],
    pros: [
      "A concrete, externally defined target that structures your learning.",
      "Recognizable vendor name on a resume.",
    ],
    cons: [
      "Costs money and has to be renewed against new Qiskit versions.",
      "Tests tool-specific details that change over time.",
    ],
    verdict: "Worth considering after you have built a few projects in Qiskit and want a structured finish line. Do the free IBM Quantum Learning courses first and check the current exam syllabus.",
    outcomes: [
      "Demonstrate working knowledge of building and running circuits in Qiskit.",
    ],
    practice: [
      { label: "Your first Qiskit circuit", href: "/learn/your-first-qiskit-circuit" },
      { label: "From simulator to real hardware", href: "/learn/from-simulator-to-real-hardware" },
      { label: "Certification guide", href: "/certification" },
      { label: "Practice problem set", href: "/learn/practice-problem-set" },
    ],
    faq: [
      { q: "How much does the exam cost?", a: "Prices change and vary by region, so check IBM's certification page for the current fee." },
      { q: "Does it guarantee a job?", a: "No. It shows that you know the toolkit. Employers also look for projects and fundamentals." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "edx-quantum-computing-fundamentals",
    mathReq: 1, progReq: 0, quantumReq: 0,
    coding: "Not required",
    weeklyHours: 4, durationWeeks: 8,
    certificate: "Paid certificate",
    formats: ["Video lectures", "Problem sets"],
    goals: ["curiosity", "career"],
    status: "check",
    statusNote: "We could not re-verify this listing in November 2026. A paid MIT xPRO course also titled Quantum Computing Fundamentals exists, so make sure you know which one you are opening, and confirm fees and dates on the link.",
    forWho: [
      "Beginners who want a structured, lecture-based introduction before moving to hands-on tools.",
    ],
    notFor: [
      "Learners who need a confirmed free path. Verified certificates normally cost money.",
    ],
    pros: [
      "A beginner-friendly structure with problem sets.",
    ],
    cons: [
      "Provider and fees are unverified.",
      "Lighter on hands-on coding than IBM Quantum Learning.",
    ],
    verdict: "A reasonable beginner option if the listing checks out, but IBM Quantum Learning covers the same ground free and with code, so try that first.",
    outcomes: [
      "Explain qubits, gates, and basic algorithms in plain terms.",
    ],
    practice: [
      { label: "What is a qubit?", href: "/learn/what-is-a-qubit" },
      { label: "Superposition", href: "/learn/superposition" },
      { label: "Qubit-to-states quick tool", href: "/tools" },
    ],
    faq: [
      { q: "Is it free?", a: "Auditing on edX has often been free, with paid verified certificates, but check the current terms on the page." },
      { q: "Why the warning about similar names?", a: "More than one provider offers a course with nearly the same title, and learners sometimes enroll in the wrong one." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "coursera-quantum-computing",
    mathReq: 1, progReq: 1, quantumReq: 0,
    coding: "Python helpful",
    weeklyHours: 5, durationWeeks: 12,
    certificate: "Paid certificate",
    formats: ["Video lectures", "Problem sets", "Hands-on code"],
    goals: ["career", "curiosity"],
    status: "check",
    statusNote: "Coursera lists several quantum courses from different universities, and offerings, prices, and subscription terms change often. Confirm what is currently available on the link.",
    forWho: [
      "Learners who like a guided, scheduled structure with graded assignments.",
      "People who want a certificate to share on a profile.",
    ],
    notFor: [
      "Learners who want everything free. Graded work and certificates normally need a subscription or fee, though auditing is sometimes possible.",
    ],
    pros: [
      "Graded quizzes and assignments give you feedback.",
      "Many universities and companies to choose from.",
    ],
    cons: [
      "Quality and depth vary between courses.",
      "Terms and pricing change, and some content may be dated.",
    ],
    verdict: "Good if you need external structure and accountability. Compare syllabi before paying, and prefer courses taught by a university quantum group.",
    outcomes: [
      "Complete graded exercises on qubits, gates, and algorithms.",
    ],
    practice: [
      { label: "Quantum gates", href: "/learn/quantum-gates" },
      { label: "Quantum algorithms overview", href: "/learn/quantum-algorithms" },
      { label: "Learning paths", href: "/learning-paths" },
    ],
    faq: [
      { q: "Can I audit for free?", a: "Some Coursera courses allow auditing and some do not, and policies change, so check each course page." },
      { q: "How do I pick one?", a: "Check the instructor's quantum credentials, the date of the material, and whether the assignments use current tools." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "brilliant-quantum-computing",
    mathReq: 0, progReq: 0, quantumReq: 0,
    coding: "Not required",
    weeklyHours: 2, durationWeeks: 6,
    certificate: "None",
    formats: ["Interactive lessons"],
    goals: ["curiosity"],
    status: "check",
    statusNote: "Brilliant is a subscription platform and its catalog and pricing change, so confirm the current course and terms on the link.",
    forWho: [
      "Complete beginners who learn best by manipulating small interactive puzzles.",
      "Non-programmers who want intuition before any formal mathematics.",
    ],
    notFor: [
      "Learners who need depth or proofs.",
      "Anyone who wants a free option, since most of the content sits behind a subscription.",
    ],
    pros: [
      "Interactive and visual, with very low entry barriers.",
      "Short lessons that fit into a busy schedule.",
    ],
    cons: [
      "Subscription cost for the full content.",
      "Does not prepare you for research-level or coding work on its own.",
    ],
    verdict: "A pleasant on-ramp for absolute beginners. Combine it with the free visual lessons on this site and move to IBM Quantum Learning when you are ready to code.",
    outcomes: [
      "Build intuition for superposition, measurement, and simple circuits.",
    ],
    practice: [
      { label: "Superposition visual", href: "/learn/superposition-visual" },
      { label: "Interference visual", href: "/learn/interference-visual" },
      { label: "Entanglement visualizer", href: "/entanglement-visualizer" },
    ],
    faq: [
      { q: "Is Brilliant free?", a: "Some lessons are free, and full access normally needs a subscription, so check the current offer." },
      { q: "Will it teach me to program a quantum computer?", a: "No. It builds concepts. Use a hands-on course for programming." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: "microsoft-quantum-katas",
    mathReq: 1, progReq: 2, quantumReq: 1,
    coding: "Q# (Microsoft's quantum language)",
    weeklyHours: 4, durationWeeks: 8,
    certificate: "None",
    formats: ["Hands-on code", "Interactive lessons"],
    goals: ["career"],
    status: "check",
    statusNote: "The original Quantum Katas repository may have been moved or archived as Microsoft's quantum tools evolved. Check the current Azure Quantum Development Kit documentation to see where the katas live today.",
    forWho: [
      "Programmers who learn by solving short coding exercises.",
      "Learners who want practice implementing gates and algorithms from scratch.",
    ],
    notFor: [
      "Beginners with no quantum background, since the exercises assume you know what the gates do.",
      "Learners who only want to use Python and Qiskit.",
    ],
    pros: [
      "Free, exercise-based practice with automatic checking.",
      "A good way to move from reading about algorithms to implementing them.",
    ],
    cons: [
      "Uses Q# and Microsoft's toolchain, which differs from Qiskit.",
      "The location and format may have changed, so setup instructions can be out of date.",
    ],
    verdict: "A solid practice resource once you know the basics, if you can find the current version. If you prefer Python, do the equivalent exercises in Qiskit using IBM Quantum Learning.",
    outcomes: [
      "Implement basic gates, Bell states, and standard algorithms yourself.",
    ],
    practice: [
      { label: "Quantum gates", href: "/learn/quantum-gates" },
      { label: "Quantum algorithm design patterns", href: "/learn/quantum-algorithm-design-patterns" },
      { label: "Frameworks compared", href: "/frameworks" },
    ],
    faq: [
      { q: "Do the katas teach quantum mechanics?", a: "They are practice exercises. You should learn the concepts first from a lesson or course." },
      { q: "Can I use Python instead of Q#?", a: "Not for the katas themselves, but you can do equivalent exercises in Qiskit or Cirq." },
    ],
    lastReviewed: REVIEW_DATE,
  },
{
  "slug": "ibm-basics-of-quantum-information",
  "mathReq": 2,
  "progReq": 1,
  "quantumReq": 0,
  "coding": "Light Python for examples",
  "weeklyHours": 5,
  "durationWeeks": 6,
  "certificate": "Free badge",
  "formats": [
    "Interactive lessons",
    "Exercises",
    "Video lessons"
  ],
  "goals": [
    "career",
    "research",
    "curiosity"
  ],
  "status": "confirmed",
  "statusNote": "IBM Quantum Learning lists Basics of Quantum Information as a free beginner course that assumes linear algebra and complex numbers. The exact length and the badge rules change as IBM updates the catalog.",
  "forWho": [
    "Learners who know some linear algebra and want a rigorous but readable foundation.",
    "Developers who want the maths behind Qiskit circuits, not only the code."
  ],
  "notFor": [
    "People who have not met vectors and matrices yet. Do a linear algebra refresher first.",
    "Learners who want a purely programming-focused tutorial."
  ],
  "pros": [
    "Free and written by a long-time quantum information professor.",
    "Same tool chain as the Qiskit lessons and the IBM certification path.",
    "Strong bridge from beginner material to algorithms courses."
  ],
  "cons": [
    "Mathematical from the first lesson, which can feel heavy.",
    "Vendor platform: lesson addresses and course names can change."
  ],
  "verdict": "One of the best free routes to understand why quantum circuits work, not only how to run them. Take it right after a short linear algebra refresher and before the algorithms course.",
  "outcomes": [
    "Describe qubits and multi-qubit systems with vectors and matrices.",
    "Read and write quantum circuit diagrams correctly.",
    "Be ready for IBM's algorithms courses."
  ],
  "practice": [
    {
      "label": "Linear algebra for quantum computing",
      "href": "/learn/linear-algebra-for-quantum-computing"
    },
    {
      "label": "The math of a qubit",
      "href": "/learn/the-math-of-a-qubit"
    },
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "Quantum gates",
      "href": "/learn/quantum-gates"
    }
  ],
  "faq": [
    {
      "q": "Is it really free?",
      "a": "IBM lists it as a free course. Check the platform for account requirements and badge rules."
    },
    {
      "q": "Should I take this or the Qiskit lessons first?",
      "a": "If you are comfortable with linear algebra, start here. If not, start with a hands-on Qiskit lesson, then return."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "ibm-fundamentals-of-quantum-algorithms",
  "mathReq": 2,
  "progReq": 1,
  "quantumReq": 1,
  "coding": "Light Python and Qiskit",
  "weeklyHours": 6,
  "durationWeeks": 6,
  "certificate": "Free badge",
  "formats": [
    "Interactive lessons",
    "Exercises"
  ],
  "goals": [
    "research",
    "career"
  ],
  "status": "check",
  "statusNote": "IBM lists this as a free intermediate course following Basics of Quantum Information. We could not confirm the exact current topic list or address, so open the IBM Quantum Learning catalog and look for the course by name.",
  "forWho": [
    "Learners who finished the basics course and want proper algorithm theory.",
    "Students preparing for graduate quantum courses."
  ],
  "notFor": [
    "Beginners who have not seen circuits and measurement yet."
  ],
  "pros": [
    "Free and consistent with the basics course.",
    "Covers the algorithms that explain why quantum computers might help."
  ],
  "cons": [
    "Needs solid mathematics.",
    "Content may be reorganised by IBM over time."
  ],
  "verdict": "The natural second course in IBM's sequence. Take it if you want to understand Shor-style ideas with proper reasoning rather than slogans.",
  "outcomes": [
    "Explain how major quantum algorithms are structured.",
    "Judge claims of quantum speedup with more care."
  ],
  "practice": [
    {
      "label": "Shor's algorithm",
      "href": "/learn/shors-algorithm"
    },
    {
      "label": "Grover's algorithm",
      "href": "/learn/grovers-algorithm"
    },
    {
      "label": "Grover search calculator",
      "href": "/calculators/grover-search-calculator"
    },
    {
      "label": "Quantum algorithm design patterns",
      "href": "/learn/quantum-algorithm-design-patterns"
    }
  ],
  "faq": [
    {
      "q": "Do I need to finish the basics course first?",
      "a": "The course builds on it, so yes unless you already know qubits, gates, and measurement well."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "ibm-quantum-computing-in-practice",
  "mathReq": 1,
  "progReq": 2,
  "quantumReq": 1,
  "coding": "Python and Qiskit required",
  "weeklyHours": 6,
  "durationWeeks": 6,
  "certificate": "Free badge",
  "formats": [
    "Hands-on labs"
  ],
  "goals": [
    "career"
  ],
  "status": "check",
  "statusNote": "IBM Quantum Learning lists this as a free intermediate course that expects quantum information and circuits knowledge. We could not confirm its current exact outline, so check the catalog entry before planning around it.",
  "forWho": [
    "Developers who can write Python and want to run real jobs.",
    "Learners preparing for the IBM Qiskit developer certification."
  ],
  "notFor": [
    "People without any circuit experience yet."
  ],
  "pros": [
    "Practical, with real hardware workflows.",
    "Free."
  ],
  "cons": [
    "Tied to IBM's platform.",
    "Hardware access terms can change."
  ],
  "verdict": "A practical step after the theory courses. Do it if your goal is a developer role or the IBM certification.",
  "outcomes": [
    "Run and debug circuits on real hardware.",
    "Explain why transpiling and noise change your results."
  ],
  "practice": [
    {
      "label": "Your first Qiskit circuit",
      "href": "/learn/your-first-qiskit-circuit"
    },
    {
      "label": "Shot count calculator",
      "href": "/calculators/shot-count-calculator"
    },
    {
      "label": "Choosing your first framework",
      "href": "/learn/choosing-your-first-quantum-framework"
    },
    {
      "label": "From simulator to real hardware",
      "href": "/learn/from-simulator-to-real-hardware"
    }
  ],
  "faq": [
    {
      "q": "Do I need hardware access?",
      "a": "Many exercises run on simulators. Real hardware access depends on IBM's current free tier."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "ibm-variational-algorithm-design",
  "mathReq": 2,
  "progReq": 2,
  "quantumReq": 2,
  "coding": "Python and Qiskit required",
  "weeklyHours": 6,
  "durationWeeks": 6,
  "certificate": "Free badge",
  "formats": [
    "Exercises",
    "Hands-on labs"
  ],
  "goals": [
    "research",
    "career"
  ],
  "status": "check",
  "statusNote": "IBM lists this as a free advanced course. We could not confirm the current exact outline or address, so look it up by name in the catalog.",
  "forWho": [
    "Developers and researchers moving into chemistry or optimisation applications."
  ],
  "notFor": [
    "Beginners. Complete the basics and the practice course first."
  ],
  "pros": [
    "Free and aimed at current NISQ-era methods."
  ],
  "cons": [
    "Variational methods have known limits, so treat claims with care."
  ],
  "verdict": "Take it after you are comfortable with circuits and noise, and pair it with a critical reading of benchmark papers.",
  "outcomes": [
    "Design a simple variational circuit.",
    "Explain why training can fail."
  ],
  "practice": [
    {
      "label": "All calculators",
      "href": "/calculators"
    },
    {
      "label": "Research papers explained",
      "href": "/research"
    },
    {
      "label": "Quantum error correction",
      "href": "/learn/quantum-error-correction"
    },
    {
      "label": "Grover search calculator",
      "href": "/calculators/grover-search-calculator"
    }
  ],
  "faq": [
    {
      "q": "Will this make me ready for chemistry research?",
      "a": "It teaches the method. Chemistry research also needs domain knowledge, so combine it with a chemistry course."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "qiskit-global-summer-school",
  "mathReq": 1,
  "progReq": 1,
  "quantumReq": 0,
  "coding": "Python recommended",
  "weeklyHours": 10,
  "durationWeeks": 2,
  "certificate": "Free badge",
  "formats": [
    "Recorded lectures",
    "Labs",
    "Live Q and A"
  ],
  "goals": [
    "career",
    "curiosity",
    "research"
  ],
  "status": "confirmed",
  "statusNote": "IBM's 2026 announcement says the programme was free, virtual and self-paced, with participation badges for watching 80 percent of the core lectures, and that registration for 2026 had closed. Recordings are on YouTube. A 2027 edition is not confirmed.",
  "forWho": [
    "Beginners who want a guided, time-boxed, free start.",
    "Students and professionals who want a badge and a community."
  ],
  "notFor": [
    "People who want certification for a specific date outside the event window."
  ],
  "pros": [
    "Free with strong speakers and a community.",
    "Beginner and advanced tracks.",
    "Recordings stay available."
  ],
  "cons": [
    "Badges and live sessions only run during the event window.",
    "Pace is fast if you are new to maths."
  ],
  "verdict": "Great if you like a deadline and a cohort. If you missed it, the recordings plus the IBM courses give most of the value.",
  "outcomes": [
    "Build and run Qiskit circuits.",
    "Know where to go next: algorithms, error correction, applications."
  ],
  "practice": [
    {
      "label": "Your first Qiskit circuit",
      "href": "/learn/your-first-qiskit-circuit"
    },
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "Quantum gates",
      "href": "/learn/quantum-gates"
    },
    {
      "label": "Shot count calculator",
      "href": "/calculators/shot-count-calculator"
    }
  ],
  "faq": [
    {
      "q": "Can I still join the 2026 programme?",
      "a": "Registration for 2026 closed. Use the recordings and watch for the next edition."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "nptel-iitm-quantum-algorithms-qiskit",
  "mathReq": 2,
  "progReq": 1,
  "quantumReq": 0,
  "coding": "Python helpful",
  "weeklyHours": 6,
  "durationWeeks": 4,
  "certificate": "Paid exam",
  "formats": [
    "Video lectures",
    "Assignments",
    "Lab sessions"
  ],
  "goals": [
    "career",
    "research"
  ],
  "status": "confirmed",
  "statusNote": "Course listings on NPTEL and Class Central show this four-week syllabus (Week 0 to Week 4) and the prerequisite of basic linear algebra. Dates, run schedule and the optional proctored certification exam fee are set per run by NPTEL, so check SWAYAM.",
  "forWho": [
    "Indian students and professionals who want a free, structured course from an IIT.",
    "Learners who want an official NPTEL certificate option."
  ],
  "notFor": [
    "People who need a long, deep treatment. Four weeks is an introduction."
  ],
  "pros": [
    "Free videos from IIT Madras faculty with an IBM tool lab.",
    "Mentions India's quantum mission for local context.",
    "NPTEL certificates are widely recognised in India."
  ],
  "cons": [
    "Short and runs on a schedule, so assignments close.",
    "The certificate needs a paid proctored exam."
  ],
  "verdict": "Probably the best starting course for an Indian student: free, local, and practical. Follow it with the IBM courses for more depth.",
  "outcomes": [
    "Build and run circuits on IBM tools.",
    "Implement Deutsch-Jozsa and Grover.",
    "Understand NISQ algorithms at an overview level."
  ],
  "practice": [
    {
      "label": "Linear algebra for quantum computing",
      "href": "/learn/linear-algebra-for-quantum-computing"
    },
    {
      "label": "Your first Qiskit circuit",
      "href": "/learn/your-first-qiskit-circuit"
    },
    {
      "label": "Grover search calculator",
      "href": "/calculators/grover-search-calculator"
    },
    {
      "label": "India learning track",
      "href": "/tracks/india"
    }
  ],
  "faq": [
    {
      "q": "Is NPTEL free?",
      "a": "Watching lectures and doing assignments is free. The certificate requires a paid proctored exam, with fees set by NPTEL."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "nptel-iitk-quantum-computing",
  "mathReq": 2,
  "progReq": 0,
  "quantumReq": 0,
  "coding": "Not stated",
  "weeklyHours": 6,
  "durationWeeks": 12,
  "certificate": "Paid exam",
  "formats": [
    "Video lectures",
    "Assignments"
  ],
  "goals": [
    "research",
    "curiosity"
  ],
  "status": "check",
  "statusNote": "The NPTEL course page confirms the title and instructor but the duration and syllabus did not load for us. Verify the outline, dates and exam options on NPTEL before planning.",
  "forWho": [
    "Indian students who prefer a physics-flavoured treatment from an IIT."
  ],
  "notFor": [
    "Learners who need a programming-first course."
  ],
  "pros": [
    "Free lectures from an IIT.",
    "Physics-oriented."
  ],
  "cons": [
    "Outline could not be confirmed by us.",
    "Fewer hands-on labs, as far as we could tell."
  ],
  "verdict": "Worth a look if you want a physics angle, but confirm the syllabus first. Use the IITM Qiskit course for hands-on practice.",
  "outcomes": [
    "A physics-based view of quantum computing."
  ],
  "practice": [
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "The math of a qubit",
      "href": "/learn/the-math-of-a-qubit"
    },
    {
      "label": "Quantum hardware",
      "href": "/learn/quantum-hardware"
    }
  ],
  "faq": [
    {
      "q": "Is the syllabus on this page?",
      "a": "No. Open the NPTEL page and download the syllabus PDF."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "quantum-country",
  "mathReq": 1,
  "progReq": 0,
  "quantumReq": 0,
  "coding": "None",
  "weeklyHours": 3,
  "durationWeeks": 8,
  "certificate": "None",
  "formats": [
    "Essays",
    "Spaced-repetition review"
  ],
  "goals": [
    "curiosity",
    "career"
  ],
  "status": "confirmed",
  "statusNote": "The site describes the essays, the free access and the prerequisite of basic linear algebra and complex numbers. It states no total time requirement, so our 8 weeks at 3 hours is an estimate.",
  "forWho": [
    "Curious readers who want real understanding without coding.",
    "Students who forget what they read and want spaced review."
  ],
  "notFor": [
    "People who want programming exercises or a certificate."
  ],
  "pros": [
    "Free and beautifully written.",
    "Review cards fight forgetting.",
    "Covers search and teleportation properly."
  ],
  "cons": [
    "No coding and no certificate.",
    "Needs a daily review habit."
  ],
  "verdict": "The best free reading path for intuition. Pair it with a coding course to turn understanding into skill.",
  "outcomes": [
    "Explain superposition, entanglement and measurement clearly.",
    "Follow the idea behind Grover search and teleportation."
  ],
  "practice": [
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "Superposition",
      "href": "/learn/superposition"
    },
    {
      "label": "Quantum teleportation lesson",
      "href": "/learn/quantum-teleportation-lesson"
    },
    {
      "label": "Grover search calculator",
      "href": "/calculators/grover-search-calculator"
    }
  ],
  "faq": [
    {
      "q": "Is it all free?",
      "a": "The site says it is free and supported partly by reader donations."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "delft-quantum-internet-and-quantum-computers",
  "mathReq": 0,
  "progReq": 0,
  "quantumReq": 0,
  "coding": "Not required",
  "weeklyHours": 4,
  "durationWeeks": 6,
  "certificate": "None",
  "formats": [
    "Video lectures",
    "Quizzes"
  ],
  "goals": [
    "curiosity",
    "career",
    "security"
  ],
  "status": "check",
  "statusNote": "The TU Delft page describes the content and the no-background audience, but does not state cost, duration or current run dates. Class Central and community lists show Delft's edX courses as 6-week free courses that can be archived after a run, so confirm availability.",
  "forWho": [
    "Complete beginners, managers and policy readers.",
    "Learners curious about quantum networks."
  ],
  "notFor": [
    "People who want maths or coding practice."
  ],
  "pros": [
    "Accessible and from a leading quantum research centre.",
    "Covers networking as well as computing."
  ],
  "cons": [
    "Light on maths and coding.",
    "Run schedules and availability change."
  ],
  "verdict": "A friendly, non-technical start, especially if you care about quantum communication. Use a coding course afterwards.",
  "outcomes": [
    "Explain what a quantum internet is.",
    "Describe key applications without hype."
  ],
  "practice": [
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "Quantum networking fundamentals",
      "href": "/learn/quantum-networking-fundamentals"
    },
    {
      "label": "Quantum cryptography lesson",
      "href": "/learn/quantum-cryptography-lesson"
    },
    {
      "label": "Quantum vs classical",
      "href": "/quantum-vs-classical"
    }
  ],
  "faq": [
    {
      "q": "Do I need maths?",
      "a": "No technical background is required, according to the course page."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "delft-hardware-of-a-quantum-computer",
  "mathReq": 2,
  "progReq": 0,
  "quantumReq": 1,
  "coding": "Not required",
  "weeklyHours": 6,
  "durationWeeks": 6,
  "certificate": "None",
  "formats": [
    "Video lectures",
    "Quizzes"
  ],
  "goals": [
    "research",
    "career"
  ],
  "status": "check",
  "statusNote": "Chicago Quantum's learning list shows it as a free six-week intermediate course that Delft archives after each run. We could not confirm current run dates.",
  "forWho": [
    "Engineering and physics students interested in devices."
  ],
  "notFor": [
    "Beginners without any physics background."
  ],
  "pros": [
    "Rare, university-level hardware coverage for free.",
    "Good bridge to research."
  ],
  "cons": [
    "Availability depends on run dates.",
    "No coding."
  ],
  "verdict": "Take it if you want to know what is inside the fridge and why building qubits is hard.",
  "outcomes": [
    "Compare major qubit platforms.",
    "Understand control and readout at a high level."
  ],
  "practice": [
    {
      "label": "Quantum hardware",
      "href": "/learn/quantum-hardware"
    },
    {
      "label": "Hardware database",
      "href": "/hardware"
    },
    {
      "label": "Compare processors",
      "href": "/compare"
    },
    {
      "label": "Quantum error correction",
      "href": "/learn/quantum-error-correction"
    }
  ],
  "faq": [
    {
      "q": "Is it free?",
      "a": "Chicago Quantum's list shows it as free. Confirm on the Delft page."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "aws-braket-learning-plan",
  "mathReq": 1,
  "progReq": 1,
  "quantumReq": 0,
  "coding": "Python needed",
  "weeklyHours": 3,
  "durationWeeks": 1,
  "certificate": "Free badge",
  "formats": [
    "Short courses",
    "Assessment"
  ],
  "goals": [
    "career"
  ],
  "status": "confirmed",
  "statusNote": "The AWS Quantum Technologies blog describes the learning plan, its duration and the badge rule. Skill Builder content may be reorganised, so look for the current Braket learning plan there.",
  "forWho": [
    "Developers who work in AWS and want a quick, verifiable credential.",
    "Learners who want to compare Braket with Qiskit."
  ],
  "notFor": [
    "Anyone who wants theory or a deep course. It is short."
  ],
  "pros": [
    "Free, short and a shareable badge.",
    "Teaches a second major cloud platform."
  ],
  "cons": [
    "Only about 2.5 hours, so it is an introduction.",
    "AWS-specific."
  ],
  "verdict": "Good as an add-on once you know Qiskit. The badge is a small credential, not a replacement for projects.",
  "outcomes": [
    "Run tasks on Amazon Braket.",
    "Understand hybrid jobs."
  ],
  "practice": [
    {
      "label": "Choosing your first framework",
      "href": "/learn/choosing-your-first-quantum-framework"
    },
    {
      "label": "Your first Qiskit circuit",
      "href": "/learn/your-first-qiskit-circuit"
    },
    {
      "label": "Shot count calculator",
      "href": "/calculators/shot-count-calculator"
    },
    {
      "label": "Frameworks compared",
      "href": "/frameworks"
    }
  ],
  "faq": [
    {
      "q": "Is there a cost?",
      "a": "The blog describes it as free, including the badge. Standard AWS charges apply if you run paid hardware outside the learning material."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "pennylane-codebook",
  "mathReq": 1,
  "progReq": 1,
  "quantumReq": 0,
  "coding": "Python",
  "weeklyHours": 5,
  "durationWeeks": 6,
  "certificate": "None",
  "formats": [
    "Coding exercises"
  ],
  "goals": [
    "career",
    "research"
  ],
  "status": "check",
  "statusNote": "The Codebook page describes the lessons but did not state cost or time. Chicago Quantum lists PennyLane quantum machine learning content as free. Confirm current terms on pennylane.ai.",
  "forWho": [
    "Learners who like writing code to learn and want to explore quantum machine learning."
  ],
  "notFor": [
    "People who want video lectures or a certificate."
  ],
  "pros": [
    "Interactive and code-first.",
    "Good route into quantum machine learning."
  ],
  "cons": [
    "Less theory than a university course.",
    "No certificate."
  ],
  "verdict": "A good second step if machine learning interests you. Start with a fundamentals course first.",
  "outcomes": [
    "Write circuits in PennyLane.",
    "Understand variational circuits at a basic level."
  ],
  "practice": [
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "Quantum gates",
      "href": "/learn/quantum-gates"
    },
    {
      "label": "Research papers explained",
      "href": "/research"
    },
    {
      "label": "Choosing your first framework",
      "href": "/learn/choosing-your-first-quantum-framework"
    }
  ],
  "faq": [
    {
      "q": "Is PennyLane different from Qiskit?",
      "a": "They are different frameworks with similar ideas. Learning one makes the other easier."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "qctrl-black-opal",
  "mathReq": 1,
  "progReq": 0,
  "quantumReq": 0,
  "coding": "Light",
  "weeklyHours": 3,
  "durationWeeks": 8,
  "certificate": "Paid certificate",
  "formats": [
    "Interactive modules",
    "Visualisations"
  ],
  "goals": [
    "curiosity",
    "career"
  ],
  "status": "confirmed",
  "statusNote": "Q-CTRL's page states the free tier, the Pro subscription for the full course and the ten modules. Pricing is not listed on that page, so check it before subscribing.",
  "forWho": [
    "Visual learners who like interactive animations.",
    "Beginners curious about noise and quantum control."
  ],
  "notFor": [
    "Learners who want everything free."
  ],
  "pros": [
    "Very visual and interactive.",
    "Good coverage of noise and control, which many beginner courses skip."
  ],
  "cons": [
    "Full course is paid.",
    "Vendor platform."
  ],
  "verdict": "Try the free modules first. Only pay if the format helps you, and compare with free IBM courses before subscribing.",
  "outcomes": [
    "Visualise qubit states and gates.",
    "Understand noise and why control matters."
  ],
  "practice": [
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "Superposition (visual)",
      "href": "/learn/superposition-visual"
    },
    {
      "label": "Entanglement (visual)",
      "href": "/learn/entanglement-visual"
    },
    {
      "label": "Quantum error correction",
      "href": "/learn/quantum-error-correction"
    }
  ],
  "faq": [
    {
      "q": "Is it free?",
      "a": "The free tier covers fundamentals. The full course requires a Pro subscription."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "uchicagox-intro-quantum-computing",
  "mathReq": 1,
  "progReq": 0,
  "quantumReq": 0,
  "coding": "Light",
  "weeklyHours": 4,
  "durationWeeks": 12,
  "certificate": "Paid certificate",
  "formats": [
    "Self-paced video",
    "Exercises"
  ],
  "goals": [
    "curiosity",
    "career"
  ],
  "status": "confirmed",
  "statusNote": "The edX programme page lists the two courses, the three-month duration and the price of $358.20 discounted from $398 at the time we reviewed it. Chicago Quantum notes the certificates have fixed start and end dates. Prices change.",
  "forWho": [
    "Beginners who want a recognised university certificate and a gentle pace.",
    "Professionals who need to talk about quantum with confidence."
  ],
  "notFor": [
    "Learners who want free content or advanced maths."
  ],
  "pros": [
    "Gentle and structured, from a respected university.",
    "Low maths requirement."
  ],
  "cons": [
    "Paid, while strong free alternatives exist.",
    "Not very technical."
  ],
  "verdict": "Choose it if a university-branded certificate matters to you. If you are budget-limited, the free IBM and Quantum Country routes cover similar ground.",
  "outcomes": [
    "Explain quantum computing to colleagues.",
    "Write simple quantum programs."
  ],
  "practice": [
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "Quantum gates",
      "href": "/learn/quantum-gates"
    },
    {
      "label": "Quantum vs classical",
      "href": "/quantum-vs-classical"
    },
    {
      "label": "Myths debunked",
      "href": "/myths"
    }
  ],
  "faq": [
    {
      "q": "Can I audit for free?",
      "a": "edX audit options change by course. Check the course page."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "sutd-introduction-to-quantum-computing",
  "mathReq": 1,
  "progReq": 0,
  "quantumReq": 0,
  "coding": "Not stated",
  "weeklyHours": 16,
  "durationWeeks": 1,
  "certificate": "None",
  "formats": [
    "Short course"
  ],
  "goals": [
    "career",
    "curiosity"
  ],
  "status": "confirmed",
  "statusNote": "The SUTD page states the two-day duration and prerequisites, and showed no available dates. It does not list fees, and we could not tell whether it is in person or online. Check SUTD Academy for dates, fees and funding eligibility.",
  "forWho": [
    "Singapore-based professionals who want a quick classroom introduction."
  ],
  "notFor": [
    "Learners who want depth or flexible self-study."
  ],
  "pros": [
    "Short and local.",
    "Taught by a Singapore university."
  ],
  "cons": [
    "Only two days.",
    "Dates and fees must be checked."
  ],
  "verdict": "A fast orientation for working professionals in Singapore. Use free self-study courses to go deeper afterwards.",
  "outcomes": [
    "Understand the basics and applications.",
    "Know what to study next."
  ],
  "practice": [
    {
      "label": "What is a qubit",
      "href": "/learn/what-is-a-qubit"
    },
    {
      "label": "Quantum vs classical",
      "href": "/quantum-vs-classical"
    },
    {
      "label": "Singapore learning track",
      "href": "/tracks/singapore"
    }
  ],
  "faq": [
    {
      "q": "Are there upcoming dates?",
      "a": "The page showed no available dates when we reviewed it. Contact SUTD Academy."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "sit-quantum-foundations-algorithms",
  "mathReq": 2,
  "progReq": 1,
  "quantumReq": 0,
  "coding": "Python or similar",
  "weeklyHours": 5,
  "durationWeeks": 12,
  "certificate": "Paid certificate",
  "formats": [
    "In-person",
    "Zoom",
    "Self-paced online"
  ],
  "goals": [
    "career"
  ],
  "status": "confirmed",
  "statusNote": "The SITLEARN page lists the 60 hours, dates, fee, funding bands and prerequisites. It also says there are no upcoming runs at the moment, so confirm the schedule with SIT. Funding rules and fees change.",
  "forWho": [
    "Singapore professionals moving into quantum roles who can use the funding.",
    "Engineers and data scientists in finance, healthcare, energy or logistics."
  ],
  "notFor": [
    "Budget-limited learners and non-citizens, who pay full fee.",
    "Beginners without linear algebra."
  ],
  "pros": [
    "Structured with in-person contact and a certificate.",
    "Funding of 70 to 90 percent for eligible Singapore citizens and PRs."
  ],
  "cons": [
    "Expensive without funding, and non-citizens are not eligible.",
    "Requires an accompanying course enrolment."
  ],
  "verdict": "A serious option only if you live in Singapore and qualify for funding. Otherwise, the free IBM courses cover similar content.",
  "outcomes": [
    "Build and analyse small quantum algorithms.",
    "Map quantum methods to industry problems."
  ],
  "practice": [
    {
      "label": "Linear algebra for quantum computing",
      "href": "/learn/linear-algebra-for-quantum-computing"
    },
    {
      "label": "Quantum gates",
      "href": "/learn/quantum-gates"
    },
    {
      "label": "Grover search calculator",
      "href": "/calculators/grover-search-calculator"
    },
    {
      "label": "Singapore learning track",
      "href": "/tracks/singapore"
    }
  ],
  "faq": [
    {
      "q": "Who gets funding?",
      "a": "The page lists 70 percent for Singapore citizens under 40 and PRs, 90 percent for citizens over 40 under a SkillsFuture scheme, and none for other nationalities. Verify with SIT."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
];

export function getCourseExtra(slug: string): CourseExtra | undefined {
  return courseExtras.find((c) => c.slug === slug);
}
