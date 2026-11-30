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
];

export function getCourseExtra(slug: string): CourseExtra | undefined {
  return courseExtras.find((c) => c.slug === slug);
}
