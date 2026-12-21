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
export const REVIEW_DATE = "21 December 2026";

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
    statusNote: "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
    formats: ["Lecture notes", "Problem sets with solutions", "Exams with solutions"],
    goals: ["research"],
    status: "confirmed",
    statusNote: "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
      { q: "Is this the same as the Quantum Information Science course?", a: "No. They are separate MIT courses. Peter Shor taught this one in 2003, and he co-taught 8.370x with Isaac Chuang in 2018, which is the more recent of the two." },
      { q: "Do I need Python?", a: "Not for the course itself, but you will want it to experiment with the ideas on your own." },
    ],
    lastReviewed: REVIEW_DATE,
  },
{
  "slug": "berkeley-quantum-mechanics-and-quantum-computation",
  "mathReq": 2,
  "progReq": 0,
  "quantumReq": 0,
  "coding": "Not required",
  "weeklyHours": 8,
  "durationWeeks": 10,
  "certificate": "Paid certificate",
  "formats": [
    "Video lectures",
    "Problem sets"
  ],
  "goals": [
    "curiosity",
    "research"
  ],
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
  "forWho": [
    "Computer science students who want quantum mechanics explained through qubits rather than wave equations.",
    "Learners who want an honest account of what quantum computers cannot do, not only what they can."
  ],
  "notFor": [
    "Anyone who needs a course that is open right now with a certificate: check edX first, since the last confirmed run was in 2020.",
    "Learners who want to write code; the course is about ideas and proofs."
  ],
  "pros": [
    "Taught by Umesh Vazirani, one of the founders of quantum complexity theory.",
    "Unusually clear on the limits of quantum algorithms for NP-complete problems.",
    "Free to audit when it runs."
  ],
  "cons": [
    "The last run we can confirm was in 2020, and we could not open the current edX page.",
    "No programming component."
  ],
  "verdict": "A classic course worth taking if a run or an archive is open on edX. If it is not, Berkeley's on-campus C191 notes and IBM's free series cover the same ground.",
  "outcomes": [
    "Explain entanglement, no-cloning and teleportation precisely.",
    "Follow the QFT, period finding and Shor's algorithm step by step.",
    "Explain why quantum computers are not expected to solve NP-complete problems quickly."
  ],
  "practice": [
    {
      "label": "Quantum complexity theory",
      "href": "/learn/quantum-complexity-theory"
    },
    {
      "label": "Bell inequality lab",
      "href": "/bell-inequality-lab"
    },
    {
      "label": "Shor's algorithm lab",
      "href": "/shors-algorithm-lab"
    }
  ],
  "faq": [
    {
      "q": "Is this a Harvard course?",
      "a": "No. An earlier version of this page said so, but the course is Umesh Vazirani's, from UC Berkeley, offered on edX through BerkeleyX."
    },
    {
      "q": "Is it open now?",
      "a": "The last run we can confirm from an official source began on 15 June 2020. Search edX for the title to see whether a run or an archived version is open."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "ibm-use-a-quantum-computer-today",
  "mathReq": 0,
  "progReq": 1,
  "quantumReq": 0,
  "coding": "Python notebooks (Qiskit)",
  "weeklyHours": 5,
  "durationWeeks": 1,
  "certificate": "Free badge",
  "formats": [
    "Notebooks",
    "Short lessons"
  ],
  "goals": [
    "career",
    "curiosity"
  ],
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
  "forWho": [
    "Complete beginners who want to see a circuit run on real hardware in their first week.",
    "Developers who learn by running code first and reading theory later."
  ],
  "notFor": [
    "Anyone looking for the theory behind the circuits; this course is about doing, not proving."
  ],
  "pros": [
    "About five hours, so it fits into one week.",
    "Runs on real IBM quantum hardware.",
    "Optional badge through an exam at IBM Training."
  ],
  "cons": [
    "Too short to teach algorithms in depth.",
    "Tied to IBM's tools and account."
  ],
  "verdict": "The fastest free route from nothing to a real hardware run. Take it first, then IBM's Basics of Quantum Information for the theory.",
  "outcomes": [
    "Run a circuit on an IBM quantum computer.",
    "Read measurement counts and recognise the effect of noise."
  ],
  "practice": [
    {
      "label": "Circuit Builder",
      "href": "/circuit-builder"
    },
    {
      "label": "Measurement basics",
      "href": "/learn/measurement-basics"
    }
  ],
  "faq": [
    {
      "q": "What happened to the Qiskit Textbook?",
      "a": "IBM's current course catalogue no longer lists a textbook; it lists sixteen courses. This page now describes the beginner course IBM features for running a quantum computer."
    },
    {
      "q": "Do I need to pay?",
      "a": "The course page shows no price. The badge needs an exam at IBM Training."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "ibm-quantum-developer-certification",
  "mathReq": 1,
  "progReq": 2,
  "quantumReq": 1,
  "coding": "Required (Qiskit v2.X)",
  "weeklyHours": 6,
  "durationWeeks": 8,
  "certificate": "Paid exam",
  "formats": [
    "Proctored exam"
  ],
  "goals": [
    "career"
  ],
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
  "forWho": [
    "Developers who already write Qiskit and want a recognised credential.",
    "Job seekers applying for roles that use IBM's stack."
  ],
  "notFor": [
    "Beginners: the exam expects fluent, current Qiskit.",
    "Anyone studying with pre-2024 materials, which teach functions the exam no longer covers."
  ],
  "pros": [
    "The best-known vendor credential for Qiskit.",
    "Earned certifications do not expire, according to IBM."
  ],
  "cons": [
    "Up to $200 per attempt, depending on location.",
    "Tied to one company's software, and to its v2.X version."
  ],
  "verdict": "Worth it once you have built a few things in current Qiskit. Prepare with IBM's free courses and the $30 practice test, and pair it with a public project.",
  "outcomes": [
    "Show an employer that you can write, run and analyse circuits with current Qiskit."
  ],
  "practice": [
    {
      "label": "Circuit converter",
      "href": "/quantum-circuit-converter"
    },
    {
      "label": "Certification guide",
      "href": "/certification"
    }
  ],
  "faq": [
    {
      "q": "Is the v0.2X exam still available?",
      "a": "No. IBM retired it on 30 September 2025. Certificates already earned remain valid."
    },
    {
      "q": "How long is the exam?",
      "a": "68 questions in 90 minutes. You need 47 correct to pass."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "edx-quantum-computing-fundamentals",
  "mathReq": 3,
  "progReq": 1,
  "quantumReq": 1,
  "coding": "Some",
  "weeklyHours": 8,
  "durationWeeks": 5,
  "certificate": "Paid certificate",
  "formats": [
    "Video lectures",
    "Scheduled classes",
    "Assignments"
  ],
  "goals": [
    "career",
    "research"
  ],
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
  "forWho": [
    "Engineers and science graduates who want a dated, instructor-led course with a university credential."
  ],
  "notFor": [
    "Beginners: edX rates it Advanced and asks for undergraduate linear algebra, physics and chemistry.",
    "Anyone on a tight budget, since the paid version costs $833.33."
  ],
  "pros": [
    "Broad coverage: gate-based and adiabatic computing, error correction, simulation and machine learning.",
    "An instructor and a schedule keep you moving."
  ],
  "cons": [
    "Expensive compared with the free courses that cover the gate model.",
    "Five weeks is tight for six large topics."
  ],
  "verdict": "Choose it if a Purdue credential and a fixed schedule matter to you. Otherwise start with the free IBM or MIT materials.",
  "outcomes": [
    "Work with the postulates of quantum mechanics and gate-based circuits.",
    "Explain adiabatic quantum computing, error correction and quantum simulation at an introductory level."
  ],
  "practice": [
    {
      "label": "Quantum annealing lab",
      "href": "/quantum-annealing-lab"
    },
    {
      "label": "Hamiltonian simulation lab",
      "href": "/hamiltonian-simulation-lab"
    }
  ],
  "faq": [
    {
      "q": "Is this a beginner course?",
      "a": "No. An earlier version of this page said so, but edX lists it as Advanced, with undergraduate linear algebra, physics and chemistry as prerequisites."
    },
    {
      "q": "When does it run?",
      "a": "The next run listed on edX is 11 January to 15 February 2027."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
{
  "slug": "fractal-quantum-computing-for-everyone",
  "mathReq": 1,
  "progReq": 0,
  "quantumReq": 0,
  "coding": "Optional (one Qiskit notebook)",
  "weeklyHours": 4,
  "durationWeeks": 2,
  "certificate": "Paid certificate",
  "formats": [
    "Short videos",
    "Readings",
    "Quizzes"
  ],
  "goals": [
    "curiosity",
    "career"
  ],
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
  "forWho": [
    "Beginners who want a short, structured overview on Coursera.",
    "Learners in India who want a course built by an Indian team."
  ],
  "notFor": [
    "Anyone who wants algorithms in depth; Shor's algorithm gets one short video and Grover's search is not covered."
  ],
  "pros": [
    "About eight hours, in short videos and readings.",
    "Free to enrol, with financial aid listed for the certificate.",
    "Covers the Bloch sphere and interference with interactive simulations."
  ],
  "cons": [
    "Only two modules, so it is an overview, not a training.",
    "Rated 4.1 from 115 reviews when we checked, lower than the best free courses."
  ],
  "verdict": "A gentle first map of the subject. Follow it with a hands-on course such as IBM's Use a quantum computer today.",
  "outcomes": [
    "Use bra-ket notation and the Bloch sphere to describe a single qubit.",
    "Name the basic gates and build a small circuit."
  ],
  "practice": [
    {
      "label": "Bloch sphere tool",
      "href": "/bloch-sphere"
    },
    {
      "label": "Superposition",
      "href": "/learn/superposition"
    }
  ],
  "faq": [
    {
      "q": "Why does this page now describe a different course?",
      "a": "The earlier page linked to a Coursera search, not to a course. We replaced it with a real beginner course on Coursera."
    },
    {
      "q": "Is it free?",
      "a": "Enrolling is free. The certificate needs a purchase or Coursera Plus, and Coursera lists financial aid."
    }
  ],
  "lastReviewed": REVIEW_DATE
},
  {
    slug: "brilliant-quantum-computing",
    mathReq: 0, progReq: 0, quantumReq: 0,
    coding: "Not required",
    weeklyHours: 2, durationWeeks: 6,
    certificate: "None",
    formats: ["Interactive lessons"],
    goals: ["curiosity"],
    status: "confirmed",
    statusNote: "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "slug": "microsoft-quantum-katas",
  "mathReq": 1,
  "progReq": 1,
  "quantumReq": 0,
  "coding": "Required (Q#)",
  "weeklyHours": 4,
  "durationWeeks": 6,
  "certificate": "None",
  "formats": [
    "Exercises with automatic checks"
  ],
  "goals": [
    "career",
    "curiosity"
  ],
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
  "forWho": [
    "Programmers who learn best by solving small problems with instant feedback."
  ],
  "notFor": [
    "Learners who only want Python; the katas use Q#."
  ],
  "pros": [
    "Every exercise is checked automatically.",
    "Free, with optional AI help in VS Code."
  ],
  "cons": [
    "Q# is less common in job listings than Qiskit.",
    "Needs VS Code and the QDK extension installed."
  ],
  "verdict": "The best free practice with instant feedback. Use it alongside a theory course, one unit at a time.",
  "outcomes": [
    "Prepare states and implement operations in Q#.",
    "Implement small algorithms such as Grover's search."
  ],
  "practice": [
    {
      "label": "Grover builder",
      "href": "/grovers-builder"
    },
    {
      "label": "Quantum frameworks compared",
      "href": "/frameworks"
    }
  ],
  "faq": [
    {
      "q": "Is the GitHub repository still used?",
      "a": "No. It was archived on 21 August 2024. The katas now live in QDK Learning in the QDK extension for VS Code."
    }
  ],
  "lastReviewed": REVIEW_DATE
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
    "Judge results from 100+ qubit devices with the right caution."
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
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
  "forWho": [
    "Indian students and professionals who want a free, structured course from an IIT.",
    "Learners who want an official NPTEL certificate option."
  ],
  "notFor": [
    "People who need a long, deep treatment. Four weeks is an introduction."
  ],
  "pros": [
    "Free videos from IIT Madras faculty with an IBM tool lab.",
    "Taught jointly by IIT Madras and IBM researchers in India.",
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
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
      "a": "TU Delft's page does not state a price. edX courses can usually be audited, with a fee for a certificate; check the edX listing."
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "status": "confirmed",
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
  "statusNote": "Checked on 21 December 2026 against the course's own page. What that page showed, and what it did not, is listed under How we checked this course.",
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
