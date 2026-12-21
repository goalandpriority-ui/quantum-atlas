// Course guides: what each course's own page showed when we checked it, and our
// notes on how to study it with QuantumAtlas. Every "found" line comes from the
// page named in `checked`; everything under `sections` is our own advice.

export const COURSES_CHECKED = "21 December 2026";

export type CourseGuideSection = { h: string; p?: string[]; list?: string[] };

export type CourseGuide = {
  checked: { url: string; label: string; found: string[]; notFound: string[] };
  sections: CourseGuideSection[];
  prepare: { label: string; href: string }[];
};

export const courseGuides: Record<string, CourseGuide> = {
  "mit-quantum-information-science": {
    checked: {
      url: "https://ocw.mit.edu/courses/8-370x-quantum-information-science-i-spring-2018/",
      label: "MIT OpenCourseWare page for 8.370x",
      found: [
        "Taught by Isaac Chuang and Peter Shor in Spring 2018, listed as a graduate course in the Physics department.",
        "Three parts on MITx: 8.370.1x (foundations), 8.370.2x (protocols and algorithms) and 8.370.3x (quantum communication).",
        "Archived on MIT's Open Learning Library, which is free to use. You can view everything without enrolling.",
        "Prior quantum mechanics is helpful but not required; some linear algebra is recommended.",
        "Published under a Creative Commons BY-NC-SA 4.0 licence.",
      ],
      notFound: ["The page does not mention a certificate, and it does not say how many hours each part takes. The time on this page is our estimate."],
    },
    sections: [
      {
        h: "What the three parts teach",
        p: [
          "The course is split into three parts that follow one another, and the OpenCourseWare page describes each one. The first part, 8.370.1x, lays the foundations of quantum and classical computing: the rules of quantum mechanics written for qubits, reversible computation, and quantum measurement. The second part, 8.370.2x, uses those rules for simple protocols and the first algorithms: teleportation, superdense coding, the Deutsch-Jozsa and Simon algorithms, Grover's search and Shor's factoring algorithm. The third part, 8.370.3x, turns to quantum communication: noise, quantum channels and quantum key distribution.",
          "That order matters if you are deciding whether to start. The first part is where most people stop, because it asks you to get comfortable with state vectors, tensor products and unitary matrices before anything that feels like an algorithm appears. If you get through it, the second part moves quickly, since each algorithm is a short circuit once the notation is familiar.",
        ],
      },
      {
        h: "How much maths and how much code",
        p: [
          "This is a theory course. The page asks for some linear algebra and says prior quantum mechanics is helpful but not required. In practice the linear algebra you need is the material in our lessons on vectors, matrices, eigenvalues and Dirac notation, used fluently. There is no programming requirement in the course description, so if you want to run circuits you will need to add a hands-on source alongside it.",
          "The instructors matter here. Isaac Chuang co-wrote the standard textbook on the subject with Michael Nielsen, and Peter Shor is the author of the factoring algorithm the second part teaches. You are learning the subject from the people who shaped it, which is why the course is worth the effort despite its age.",
        ],
      },
      {
        h: "A study plan for working alone",
        p: ["The materials are archived, so there are no deadlines and no one checks your answers. This plan is our suggestion for keeping momentum, at roughly eight hours a week."],
        list: [
          "Weeks 1 to 2: our linear algebra and Dirac notation lessons, then the first lectures of part 1. Do every exercise on qubit states by hand.",
          "Weeks 3 to 5: the rest of part 1. Build each small circuit in our Circuit Builder to check your answers, since the course itself gives no feedback.",
          "Weeks 6 to 8: part 2, one protocol or algorithm a week. Teleportation and superdense coding first, then Deutsch-Jozsa and Simon, then Grover and Shor.",
          "Weeks 9 to 11: part 3 on noise, channels and key distribution. Our density matrix and quantum channels labs show the same maps numerically.",
          "Week 12: go back over the problem sets you skipped.",
        ],
      },
      {
        h: "What to do after it",
        p: [
          "The natural next step is IBM's free Basics of Quantum Information and Fundamentals of Quantum Algorithms, which cover similar ground with runnable Qiskit code, so you practise the same ideas on a real software stack. If research is your goal, read Nielsen and Chuang alongside the third part, since the course and the book share an author and much of their structure.",
        ],
      },
      {"h": "A worked example: what teleportation sends", "p": ["Teleportation is the first protocol in part 2, and it is worth working through once by hand. Alice holds an unknown qubit and one half of a Bell pair; Bob holds the other half. Alice measures her two qubits in the Bell basis and gets one of four results, 00, 01, 10 or 11, each with probability exactly one quarter, whatever the unknown state was. That is why her result reveals nothing about the state.", "She sends the two bits to Bob by an ordinary channel. Depending on them, Bob applies nothing, an X, a Z, or both, and his qubit becomes the unknown state. Two classical bits and one shared Bell pair have moved one qubit, and nothing travelled faster than light, because Bob cannot finish until the bits arrive. Our teleportation lab shows the four branches as numbers, which is a good check on your algebra."]},
      {"h": "How it compares with similar courses", "p": ["8.370x is the most authoritative free course on our list: graduate-level, taught by Isaac Chuang and Peter Shor, and covering foundations, algorithms and communication. IBM's Understanding Quantum Information and Computation series covers similar ground with current tools, live hosting and optional badges, and is easier to keep going with.", "Shor's older 18.435J adds problem sets and exams with full solutions, which 8.370x's archive does not advertise on its OpenCourseWare page. Many learners use the two together: 8.370x for the lectures, 18.435J for practice.", "If you finish 8.370x, you are well prepared for research reading. The next step is a textbook, Nielsen and Chuang, and the error correction material in IBM's series."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["Why can Bob not learn anything before Alice's bits arrive? Answer: Without the bits, his qubit is in an equal mixture of the four corrected states, which is the maximally mixed state whatever Alice's input was.", "How many classical bits does superdense coding send with one qubit? Answer: Two, using one shared Bell pair, the reverse of teleportation.", "Why is reversible computation part of part 1? Answer: Quantum gates are unitary and so reversible, and any classical function a quantum algorithm uses must be computed reversibly.", "What does a quantum channel describe in part 3? Answer: Any physical process on a quantum state, including noise, written as a map on density matrices."]},
    ],
    prepare: [
      { label: "Linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
      { label: "Dirac notation", href: "/learn/dirac-notation" },
      { label: "Multi-qubit systems and tensor products", href: "/learn/multi-qubit-systems-tensor-products" },
      { label: "Reversible computation", href: "/learn/reversible-computation" },
      { label: "Teleportation lab", href: "/quantum-teleportation-lab" },
      { label: "Oracle algorithms lab (Deutsch-Jozsa, Simon)", href: "/oracle-algorithms-lab" },
      { label: "Quantum channels lab", href: "/quantum-channels-lab" },
      { label: "BB84 key distribution lab", href: "/bb84-quantum-key-lab" },
    ],
  },
  "mit-quantum-computation": {
    checked: {
      url: "https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/",
      label: "MIT OpenCourseWare page for 18.435J",
      found: [
        "Taught by Peter Shor in Fall 2003, listed as a graduate course in Mathematics, Mechanical Engineering and the Engineering Systems Division.",
        "Materials: syllabus, calendar, readings, lecture notes, problem sets with solutions, and exams with solutions. The whole course can be downloaded.",
        "Topics named on the page: the physics of information processing, quantum logic, quantum algorithms including Shor's and Grover's, quantum error correction, quantum communication and cryptography.",
      ],
      notFound: ["The page lists no video lectures and does not name a textbook. There is no certificate on OpenCourseWare."],
    },
    sections: [
      {
        h: "What the materials are",
        p: [
          "This is a set of written materials from a 2003 graduate course, not a video course. The OpenCourseWare page lists lecture notes, problem sets with their solutions, and exams with their solutions, and the whole course can be downloaded in one file. That makes it an unusual resource: worked solutions to graduate problem sets, written for a class taught by the person who discovered the factoring algorithm.",
          "The topics the page names are the physics of information processing, quantum logic, quantum algorithms with Shor's factoring algorithm and Grover's search as the main examples, quantum error correction, quantum communication and cryptography. That is close to the classic core of the field, which has changed less than the hardware has since 2003.",
        ],
      },
      {
        h: "Who gets the most from it",
        p: [
          "Because there is no video and no guided path, the course suits people who learn well from reading and from working problems. If you have already met qubits and circuits elsewhere and want to test yourself, the problem sets with solutions are the most useful part. If you are new to the subject, start with a guided course first and come back to these sets as practice.",
          "The maths is that of a mathematics department course: linear algebra and proofs, with no programming. The age of the material shows in what it leaves out. There is nothing on variational algorithms, on today's cloud hardware or on the error correction experiments of the 2020s.",
        ],
      },
      {
        h: "How to use it well",
        list: [
          "Read a set of lecture notes, then attempt the matching problem set before you look at the solutions.",
          "Check each circuit-based answer in our Circuit Builder or the relevant lab, since a numerical check catches algebra slips.",
          "Take an exam under time pressure once you have finished the notes. The exam solutions show how much is expected in a graduate answer.",
          "Use our Shor's algorithm and QFT labs alongside the factoring lectures, because they show the period-finding step numerically.",
        ],
      },
      {
        h: "What to pair it with",
        p: [
          "Pair it with a modern source for the parts that have moved on. IBM's Foundations of Quantum Error Correction course and our surface code and stabilizer labs cover error correction as it is done today, and IBM's Quantum computing in practice covers running circuits on current devices.",
        ],
      },
      {"h": "A worked example: factoring 15", "p": ["Shor's algorithm turns factoring into finding a period, and the smallest example shows every step. Take N = 15 and choose a = 7. The powers of 7 modulo 15 are 7, 4, 13 and then 1, so the period is r = 4. The quantum part of the algorithm exists to find that period quickly when N is large. The rest is ordinary arithmetic.", "Because r is even, compute 7 to the power r/2, which is 49, or 4 modulo 15. Then the greatest common divisors of 4 − 1 = 3 and 4 + 1 = 5 with 15 give the factors 3 and 5. Shor's lecture notes and problem sets work through why this succeeds with high probability for a random choice of a. Our Shor's algorithm lab runs the same steps for other small numbers."]},
      {"h": "How it compares with similar courses", "p": ["Shor's 2003 materials are best used next to a more current course. MIT's own 8.370x, which Shor co-taught in 2018, has video and a guided structure; IBM's series is current and free with code. What 18.435J has that neither does is a full set of graduate problem sets and exams with solutions.", "Berkeley's Quantum Mechanics and Quantum Computation, if you can find an open run, covers similar algorithms at an undergraduate level with videos.", "Use 18.435J as a workbook. Learn each topic from a guided course, then work the matching problem set here and check your answers against the solutions."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["Why must the period be even for this method to work directly? Answer: The method needs a^(r/2) to exist as a whole power, so that a^r − 1 splits into (a^(r/2) − 1)(a^(r/2) + 1).", "What does the quantum Fourier transform do in Shor's algorithm? Answer: It turns a state whose amplitudes repeat with period r into peaks at multiples of the number of states divided by r, so measurement reveals r.", "How many queries does Grover's search need for N items with one answer? Answer: About π/4 times the square root of N, compared with about N/2 on average classically.", "Why is quantum error correction possible despite no-cloning? Answer: It never copies the state. It spreads it across several qubits and measures only parities that reveal the error, not the data."]},
    ],
    prepare: [
      { label: "Quantum Fourier transform", href: "/learn/quantum-fourier-transform" },
      { label: "Shor's algorithm", href: "/learn/shors-algorithm" },
      { label: "Grover's algorithm", href: "/learn/grovers-algorithm" },
      { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
      { label: "Shor's algorithm lab", href: "/shors-algorithm-lab" },
      { label: "QFT and phase estimation lab", href: "/qft-phase-estimation-lab" },
      { label: "Stabilizer formalism lab", href: "/stabilizer-formalism-lab" },
    ],
  },
  "berkeley-quantum-mechanics-and-quantum-computation": {
    checked: {
      url: "https://simons.berkeley.edu/news/online-course-quantum-computing",
      label: "Simons Institute (UC Berkeley) announcement of the 2020 run",
      found: [
        "Taught by Umesh Vazirani of UC Berkeley, offered on edX through BerkeleyX.",
        "The 2020 run was ten weeks long and began on 15 June 2020. It was free, with an optional verified certificate for a fee.",
        "Topics: qubits and gates, entanglement and non-local correlations, the no-cloning theorem, teleportation, the quantum Fourier transform, period finding, Shor's algorithm, prospects for NP-complete problems, experimental quantum computers and Google's quantum supremacy experiment.",
      ],
      notFound: [
        "We could not open the course's current edX page, so we cannot confirm a current run, price or certificate. Class Central lists it as possibly unavailable, with an effort of 5 to 12 hours a week.",
        "An earlier version of this page called this a Harvard course. That was wrong: it is UC Berkeley's.",
      ],
    },
    sections: [
      {
        h: "What the course covers",
        p: [
          "Umesh Vazirani's course starts with quantum mechanics written in the language of qubits rather than wave equations. It introduces qubits and gates, then entanglement and the non-local correlations that Bell tests measure, then the no-cloning theorem and teleportation. The second half moves to algorithms: the quantum Fourier transform, period finding and Shor's factoring algorithm, followed by a careful look at what quantum computers can and cannot do for NP-complete problems. The 2020 run ended with experimental quantum computers and Google's quantum supremacy experiment.",
          "The section on NP-complete problems is the part many learners remember. It explains why a quantum computer is not expected to solve every hard search problem quickly, which is the most common misunderstanding about the field.",
        ],
      },
      {
        h: "Is it still available?",
        p: [
          "The last run we can confirm from an official source is the ten-week run of summer 2020. Course listings for it on edX have appeared in archived form since then, and we could not open the current edX page from where we checked. Before you plan around it, search edX for the course title and check whether a run is open or archived. Archived edX courses usually let you watch the videos but not earn a certificate.",
          "If it is closed, Vazirani's on-campus Berkeley course C191, taught with Michael Crommie, publishes lecture notes and homework with solutions on its own page, and it covers much of the same ground with more physics.",
        ],
      },
      {
        h: "How hard it is",
        p: [
          "The course was built for undergraduates, including computer science students with no quantum mechanics. You need comfortable linear algebra with complex numbers. The pace is steady rather than gentle: the 5 to 12 hours a week that course listings give is realistic, with the upper end for the algorithm weeks.",
        ],
        list: [
          "Weeks 1 to 3: qubits, gates, entanglement and Bell tests. Prepare with our Bell states lesson and Bell inequality lab.",
          "Weeks 4 to 5: no-cloning and teleportation.",
          "Weeks 6 to 8: QFT, period finding and Shor.",
          "Weeks 9 to 10: limits on NP-complete problems, and experiments.",
        ],
      },
      {"h": "A worked example: the CHSH game", "p": ["The non-local correlations at the start of the course are easiest to see as a game. Alice and Bob each receive a random bit and must answer with a bit, without talking. They win when their answers differ only if both received 1, and agree otherwise. The best classical strategy, always answering 0, wins three times in four.", "If they share a Bell pair and measure at well-chosen angles, they win with probability cos²(π/8), about 0.854. In the language of Bell tests, the classical limit of the CHSH quantity is 2 and the quantum value is 2√2, about 2.83. No signal passes between them; the advantage comes only from the shared entanglement. Our Bell inequality lab lets you try the angles yourself."]},
      {"h": "How it compares with similar courses", "p": ["Vazirani's course and MIT's 8.370x are the two famous university courses on this list. MIT's is graduate-level and archived with free access; Berkeley's was designed for undergraduates and computer scientists, and its availability is uncertain. Both are taught by researchers who shaped the field.", "IBM's Basics of Quantum Information and Fundamentals of Quantum Algorithms cover the same core with current tools and are always open. If Berkeley's course is not available, they are the best substitute, with Vazirani's on-campus notes as a second source for the complexity discussion.", "If an archived version is open on edX, the videos are worth watching even without a certificate, especially the lectures on what quantum computers cannot do."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["What is the best classical winning probability in the CHSH game? Answer: Three quarters.", "Why does the no-cloning theorem matter for teleportation? Answer: It means the original state must be destroyed at Alice's side; teleportation moves a state, it cannot copy it.", "Do quantum computers solve NP-complete problems in polynomial time? Answer: No such algorithm is known, and Grover's search gives only a square-root speedup for unstructured search.", "What does period finding need the quantum Fourier transform for? Answer: To turn a repeating pattern in the amplitudes into peaks that a measurement can read."]},
    ],
    prepare: [
      { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
      { label: "No-cloning theorem", href: "/learn/no-cloning-theorem" },
      { label: "Kinds of quantum speedup", href: "/learn/kinds-of-quantum-speedup" },
      { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
      { label: "Bell inequality lab", href: "/bell-inequality-lab" },
      { label: "Random circuit sampling lab", href: "/random-circuit-sampling-lab" },
    ],
  },
  "ibm-use-a-quantum-computer-today": {
    checked: {
      url: "https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today",
      label: "IBM Quantum Learning course page and course catalogue",
      found: [
        "The catalogue lists it at about 5 hours, and the IBM Quantum Learning home page features it with Olivia Lanes.",
        "Entry level in IBM's own words: if you can follow a notebook and click Run, you are ready. No physics degree or long programming experience needed.",
        "A Credly digital badge is available by passing an exam at IBM Training after the lessons.",
      ],
      notFound: ["The course page does not list its lessons or state a price for the badge exam."],
    },
    sections: [
      {
        h: "Why this replaced the Qiskit Textbook here",
        p: [
          "This page used to describe IBM's Qiskit Textbook. IBM's current course catalogue, which we checked in December 2026, no longer lists a textbook. It lists sixteen courses instead, and the one IBM puts first for newcomers who want to run something is Use a quantum computer today. So this page now describes that course.",
          "The course is short, about five hours by IBM's estimate, and it is built around notebooks you run yourself. IBM's own description of the entry bar is that you need to be able to follow a notebook and click Run. That makes it the most direct route on this list from no experience to a circuit that has actually run on a quantum processor.",
        ],
      },
      {
        h: "What you should expect to do",
        p: [
          "Expect to set up an IBM Quantum account, open notebooks, run small circuits and read the results. The value is in seeing the whole path once: writing a circuit in Qiskit, sending it to a real device, waiting in the queue, and getting counts back that include noise. That last part surprises most beginners, and it is worth seeing early.",
          "What the course does not try to do in five hours is teach the theory behind the circuits. If a result looks odd, our lessons on measurement and on the Bloch sphere explain why a perfect circuit still gives imperfect counts on hardware.",
        ],
      },
      {
        h: "A one-week plan",
        list: [
          "Day 1: read our lessons on what a qubit is and on measurement, about an hour.",
          "Days 2 to 4: work through the course notebooks, about an hour and a half a day.",
          "Day 5: rebuild the course's circuits in our Circuit Builder and compare our noise-free numbers with the hardware counts you got.",
          "Optional: take the badge exam at IBM Training if a credential is useful to you.",
        ],
      },
      {
        h: "Where to go next",
        p: [
          "From here, IBM's Basics of Quantum Information gives you the theory in depth, and Quantum computing in practice takes the hands-on side further, to devices with more than a hundred qubits. Our labs on decoherence and randomized benchmarking explain the noise you saw in your first hardware run.",
        ],
      },
      {"h": "A worked example: reading a noisy Bell result", "p": ["The first circuit most people run makes a Bell pair: a Hadamard and a CNOT. On a perfect machine, half the shots read 00 and half read 11, and never 01 or 10. On real hardware you will see a few 01s and 10s, and it helps to know how many to expect.", "Suppose each qubit is read wrongly 2 percent of the time and nothing else goes wrong. Both bits are read correctly with probability 0.98 × 0.98, about 0.96, so about 4 percent of shots land in 01 or 10. If you see much more than that, gate errors are adding to the readout errors. That simple estimate is the beginning of the habit Quantum computing in practice develops: always ask what result noise alone would give."]},
      {"h": "How it compares with similar courses", "p": ["This is the quickest hands-on start on our list. Amazon's Braket learning plan is shorter, at 2.5 hours, but it teaches a cloud service rather than first circuits. Fractal's Coursera course is a similar length but mostly explanation.", "Unlike the old Qiskit Textbook it replaced, it does not try to teach the theory. That is a strength for a first week and a reason to follow it with Basics of Quantum Information.", "If you plan to take IBM's Qiskit v2.X certification, start here: the course uses the current tools, which the old textbook material did not."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["Why does a perfect Bell circuit never give 01? Answer: The state is an equal superposition of 00 and 11 only, so 01 has zero amplitude.", "Why do counts differ between two runs of the same circuit? Answer: Each run samples a finite number of shots, so the counts vary randomly around the true probabilities.", "What does the transpiler do before a circuit runs? Answer: It rewrites the circuit into the gates and connections the chosen device actually has.", "Why is a queue time not a sign of a problem? Answer: Shared cloud devices run jobs from many users in turn."]},
    ],
    prepare: [
      { label: "What is a qubit", href: "/learn/what-is-a-qubit" },
      { label: "Measurement basics", href: "/learn/measurement-basics" },
      { label: "Circuit model overview", href: "/learn/circuit-model-overview" },
      { label: "Circuit Builder", href: "/circuit-builder" },
      { label: "Decoherence (T1 and T2) lab", href: "/decoherence-t1-t2-lab" },
    ],
  },
  "ibm-basics-of-quantum-information": {
    checked: {
      url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information",
      label: "IBM Quantum Learning course page and course catalogue",
      found: [
        "The first course in IBM's series Understanding Quantum Information and Computation.",
        "It starts with the mathematics of quantum information, then quantum circuits, then three examples of entanglement at work: teleportation, superdense coding and the CHSH game.",
        "Recommended background: basic linear algebra, complex numbers and elementary mathematical notation.",
        "A Credly badge is available by passing an exam at IBM Training. The catalogue lists the course at about 15 hours.",
      ],
      notFound: ["The page does not list individual lessons or a price for the badge exam."],
    },
    sections: [
      {
        h: "What the course covers",
        p: [
          "Basics of Quantum Information is the first part of a series that IBM calls Understanding Quantum Information and Computation, written in the style of a university course. It begins with the mathematics of quantum information for single and multiple systems, moves to quantum circuits, and ends with three examples where entanglement does something useful: teleportation, superdense coding and the CHSH game.",
          "The CHSH game is the part that sets this course apart from most beginner courses. It frames a Bell test as a game two players can win more often with shared entanglement than without it, which is the clearest way we know to see that entanglement is a resource and not just a curiosity.",
        ],
      },
      {
        h: "How much maths it asks for",
        p: [
          "IBM recommends basic linear algebra, complex numbers and comfort with mathematical notation. That is honest: the course is more rigorous than most free courses, and it treats probabilistic classical information first so that the quantum case can be compared with it step by step. If matrices are new to you, give yourself a week with our maths lessons first.",
          "The catalogue estimate of about 15 hours is for reading. Doing the exercises properly takes longer, and we suggest planning for three to four weeks at five hours a week.",
        ],
      },
      {
        h: "A four-week plan",
        list: [
          "Week 1: single systems. Prepare with our lessons on vectors, Dirac notation and the math of a qubit.",
          "Week 2: multiple systems and tensor products. Our Kronecker products lesson is the right warm-up.",
          "Week 3: quantum circuits. Check each example in our Circuit Builder.",
          "Week 4: teleportation, superdense coding and the CHSH game, with our teleportation lab and Bell inequality lab alongside.",
        ],
      },
      {
        h: "What comes after",
        p: [
          "The series continues with Fundamentals of Quantum Algorithms, then General Formulation of Quantum Information and Foundations of Quantum Error Correction, each listed at about 15 hours in IBM's catalogue. Taken together, the four make one of the most complete free curricula available.",
        ],
      },
      {"h": "A worked example: superdense coding", "p": ["Superdense coding, one of the course's three entanglement examples, sends two classical bits by sending one qubit. Alice and Bob start with a Bell pair. To send 00, Alice does nothing to her qubit; for 01 she applies X; for 10, Z; for 11, both. Each choice turns the shared pair into a different one of the four Bell states.", "Alice then sends her single qubit to Bob, who now holds both. A CNOT and a Hadamard turn the four Bell states back into 00, 01, 10 and 11, and a measurement reads the two bits with certainty. The pair was shared in advance, so the protocol does not beat any limit; it shows that entanglement plus one qubit is worth two bits. Exact gate conventions differ between textbooks, so check them against the course's own choice."]},
      {"h": "How it compares with similar courses", "p": ["Basics of Quantum Information is the free course closest in rigour to a university course. MIT's 8.370x part 1 covers similar ground with famous instructors but is archived and gives no feedback. UChicago's programme is gentler and paid.", "Its strength is care: it builds quantum information next to classical probabilistic information, so you see exactly what changes. Its weakness, for some learners, is the same care, which makes it slower than a video introduction.", "If you find it heavy, read Quantum Country first and come back. If you find it easy, go straight on to Fundamentals of Quantum Algorithms."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many Bell states are there, and are they orthogonal? Answer: Four, and they are mutually orthogonal, which is why Bob can tell them apart perfectly.", "What is the maximum winning probability of the CHSH game with entanglement? Answer: cos²(π/8), about 0.854, compared with 0.75 classically.", "What is a tensor product used for in this course? Answer: To describe the joint state of two or more systems.", "Why does the course treat classical probabilistic information first? Answer: So that each quantum rule can be compared with its classical counterpart, which makes clear what is new."]},
    ],
    prepare: [
      { label: "Vectors and inner products", href: "/learn/vectors-and-inner-products" },
      { label: "The math of a qubit", href: "/learn/the-math-of-a-qubit" },
      { label: "Kronecker products by hand", href: "/learn/kronecker-products-by-hand" },
      { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
      { label: "Teleportation lab", href: "/quantum-teleportation-lab" },
      { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    ],
  },
  "ibm-fundamentals-of-quantum-algorithms": {
    checked: {
      url: "https://quantum.cloud.ibm.com/learning/courses/fundamentals-of-quantum-algorithms",
      label: "IBM Quantum Learning course page and course catalogue",
      found: [
        "The second course in the Understanding Quantum Information and Computation series, after Basics of Quantum Information.",
        "It starts with quantum query algorithms, then moves to integer factorization and unstructured search.",
        "A Credly badge is available by passing an exam at IBM Training. The catalogue lists the course at about 15 hours.",
      ],
      notFound: ["The page does not list lessons, name an instructor or say that the first course is required."],
    },
    sections: [
      {
        h: "What the course covers",
        p: [
          "Fundamentals of Quantum Algorithms picks up where Basics of Quantum Information ends. IBM describes its scope in three steps: quantum query algorithms first, then integer factorization, then unstructured search. Query algorithms are the setting in which the first quantum speedups were proved, with a black box that the algorithm asks questions of, and they lead naturally to phase estimation, period finding and Shor's algorithm. Unstructured search is Grover's algorithm.",
          "The order is the logical one. Query algorithms show cleanly where a speedup comes from, factorization shows the most famous exponential speedup, and search shows the quadratic speedup that applies much more widely.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits anyone who finished the first course or already knows qubits, circuits and tensor products well. IBM does not state a hard prerequisite, but the series order is clear, and jumping in without the first course means learning its notation on the fly.",
          "The course is theory with runnable examples, not a programming course. You will follow proofs of why each algorithm works and how many queries it needs.",
        ],
      },
      {
        h: "A four-week plan",
        list: [
          "Week 1: query algorithms. Our oracle algorithms lab runs Deutsch-Jozsa, Bernstein-Vazirani and Simon.",
          "Week 2: phase estimation and the quantum Fourier transform, with our QFT and phase estimation lab.",
          "Week 3: period finding and factoring, with our Shor's algorithm lab.",
          "Week 4: Grover search and its optimality, with our Grover builder.",
        ],
      },
      {
        h: "What comes after",
        p: [
          "If you want the full theory, continue the series with General Formulation of Quantum Information and Foundations of Quantum Error Correction. If you want to see how far these algorithms are from real machines, our Shor resource lab estimates the qubits and time factoring would need.",
        ],
      },
      {"h": "A worked example: how many Grover iterations?", "p": ["The search part of the course ends with Grover's algorithm, and the number of iterations is a calculation worth doing once. With N = 1,024 items and one correct answer, the starting angle θ satisfies sin θ = 1/√1024 = 1/32. Each iteration rotates the state by 2θ, so after k iterations the success probability is sin²((2k + 1)θ).", "The best k is close to π/4 × √N, which is π/4 × 32, about 25.1, so take 25. Then the success probability is about 0.9995. A classical search needs 512 checks on average. Running more iterations makes things worse, because the rotation overshoots; our Grover builder shows the success probability rise and fall."]},
      {"h": "How it compares with similar courses", "p": ["The algorithm content of this course overlaps most with MIT's 8.370x part 2 and Shor's 18.435J. MIT's courses are older and more mathematical; IBM's is current, free and comes with Qiskit examples and an optional badge. If you want proofs and worked problem sets, MIT's materials are stronger. If you want a guided path you can finish, IBM's is the better choice.", "NPTEL's IIT Madras course covers Deutsch-Jozsa, Bernstein-Vazirani and Grover in one week, with programming, but not Shor's algorithm or phase estimation. IBM's course covers all of them in more depth.", "The best sequence for most learners is IBM's Basics of Quantum Information, then this course, then MIT's problem sets as practice."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many queries does Deutsch-Jozsa need to tell constant from balanced? Answer: One, against 2^(n−1) + 1 in the worst case for a deterministic classical algorithm.", "What does phase estimation estimate? Answer: The phase of an eigenvalue of a unitary, given a way to apply controlled powers of it.", "Why is Grover's speedup only quadratic? Answer: It is proven optimal: any quantum algorithm for unstructured search needs on the order of √N queries.", "What does the query model count? Answer: The number of calls to the black box, not the other gates in the circuit."]},
    ],
    prepare: [
      { label: "Deutsch-Jozsa algorithm", href: "/learn/deutsch-jozsa-algorithm" },
      { label: "Phase kickback", href: "/learn/phase-kickback" },
      { label: "Quantum phase estimation", href: "/learn/quantum-phase-estimation" },
      { label: "Oracle algorithms lab", href: "/oracle-algorithms-lab" },
      { label: "Shor's algorithm lab", href: "/shors-algorithm-lab" },
      { label: "Grover builder", href: "/grovers-builder" },
      { label: "Shor resource lab", href: "/shor-resource-lab" },
    ],
  },
  "ibm-quantum-computing-in-practice": {
    checked: {
      url: "https://quantum.cloud.ibm.com/learning/courses/quantum-computing-in-practice",
      label: "IBM Quantum Learning course page and course catalogue",
      found: [
        "The catalogue lists it at about 8 hours and describes it as use cases and best practices for experimenting with quantum processors that have more than 100 qubits.",
        "IBM recommends familiarity with quantum information and circuits at the level of its Basics of Quantum Information course, and suggests the books by Chris Bernhardt and Thomas Wong as extra reading.",
        "A Credly badge is available by passing an exam at IBM Training.",
      ],
      notFound: ["The page does not list lessons or name an instructor."],
    },
    sections: [
      {
        h: "What the course is about",
        p: [
          "Quantum computing in practice is about running experiments on processors with more than a hundred qubits, in IBM's own description, and about the use cases and habits that make such experiments worth doing. It is a course about practice in the literal sense: what to run, how to run it so the results mean something, and how to judge them.",
          "That makes it different from most courses on this list, which teach algorithms that need far more qubits and far fewer errors than any machine has today. This one starts from the machines that exist.",
        ],
      },
      {
        h: "What you need first",
        p: [
          "IBM recommends knowing quantum information and circuits at the level of Basics of Quantum Information. You will also want working Python, since the examples use Qiskit. The two books IBM suggests, Chris Bernhardt's Quantum Computing for Everyone and Thomas Wong's Introduction to Classical and Quantum Computing, are both gentle and suit readers who want the theory without heavy notation.",
        ],
        list: [
          "Before you start: our lessons on the NISQ era and on what quantum computers are bad at give the context for the course's caution.",
          "While you take it: our decoherence, randomized benchmarking and quantum volume labs explain the error figures that hardware papers report.",
          "After it: IBM's Utility-scale quantum computing and Tools for quantum advantage go further in the same direction.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits developers and researchers who want to do something on current hardware and report it honestly. It suits less well someone looking for a first introduction, who should start with Use a quantum computer today.",
        ],
      },
      {"h": "A worked example: why big circuits fail", "p": ["Devices with more than a hundred qubits are large, but every gate still has a small error, and errors add up. Suppose each two-qubit gate succeeds with probability 0.999 and errors are independent. A circuit with 1,000 two-qubit gates then runs without any error with probability 0.999^1000, about 0.37. With gates at 0.995, the same probability is reached after only 200 gates.", "That simple product explains most of the best practices such a course teaches: keep circuits shallow, choose qubits with the best calibration data, use error mitigation, and compare results with what noise alone would give. Our quantum volume and randomized benchmarking labs show how these error rates are measured in the first place."]},
      {"h": "How it compares with similar courses", "p": ["This course has few equivalents. Most courses on this list teach either theory or a first hands-on run; Quantum computing in practice is about doing useful experiments on large current devices and reporting them honestly. Amazon's Braket learning plan covers running jobs on hardware but not how to design worthwhile experiments.", "It follows naturally from Use a quantum computer today and Basics of Quantum Information. After it, IBM's Utility-scale quantum computing and Tools for quantum advantage go further on the same path.", "For a developer career, this course plus the Qiskit v2.X certification is a stronger combination than either alone: one shows judgement, the other fluency with the tools."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["What does a two-qubit gate error of 0.5 percent mean for a 200-gate circuit? Answer: Roughly a 37 percent chance of no error at all, if errors are independent.", "Why choose particular physical qubits on a device? Answer: Calibration data shows that error rates differ from qubit to qubit and day to day.", "What is error mitigation, compared with error correction? Answer: Mitigation reduces the effect of noise on averages by post-processing or extra runs; correction encodes logical qubits and fixes errors as they happen.", "Why compare with a classical simulation when possible? Answer: It tells you whether the quantum result is right and whether it was worth running on hardware."]},
    ],
    prepare: [
      { label: "The NISQ era", href: "/learn/the-nisq-era" },
      { label: "What quantum computers are bad at", href: "/learn/what-quantum-computers-are-bad-at" },
      { label: "Decoherence (T1 and T2) lab", href: "/decoherence-t1-t2-lab" },
      { label: "Randomized benchmarking lab", href: "/randomized-benchmarking-lab" },
      { label: "Quantum volume lab", href: "/quantum-volume-lab" },
      { label: "Quantum noise lab", href: "/quantum-noise-lab" },
    ],
  },
  "ibm-variational-algorithm-design": {
    checked: {
      url: "https://quantum.cloud.ibm.com/learning/courses/variational-algorithm-design",
      label: "IBM Quantum Learning course page and course catalogue",
      found: [
        "The catalogue lists it at about 8 hours.",
        "IBM says it is intended for people who already have some experience with quantum computing.",
        "A Credly badge is available by passing an exam at IBM Training.",
      ],
      notFound: ["The page does not list lessons or name an instructor."],
    },
    sections: [
      {
        h: "What variational algorithms are",
        p: [
          "A variational algorithm splits the work between a quantum computer and a classical one. The quantum computer prepares a state that depends on a few adjustable angles and measures something, usually an energy or a cost. The classical computer adjusts the angles to make that number smaller, and the loop repeats. The variational quantum eigensolver for chemistry and QAOA for optimisation are the best-known examples.",
          "The course's title says what it focuses on: design. The questions a designer has to answer are which circuit shape to use for the state, which classical optimiser to pair it with, how many measurements each step needs, and how to tell a good result from a lucky one.",
        ],
      },
      {
        h: "Who it is for",
        p: [
          "IBM aims it at people with some quantum computing experience. You should already be comfortable with circuits and measurement in more than one basis, and know enough Python to read Qiskit code. Some familiarity with optimisation, even gradient descent from machine learning, will help more than extra physics.",
        ],
        list: [
          "Before: our lessons on VQE and QAOA, and our VQE and QAOA playground.",
          "During: our quantum chemistry lab shows what a VQE energy should converge to for small molecules.",
          "After: IBM's Quantum chemistry with VQE and Quantum diagonalization algorithms go deeper, at about 5 and 10 hours.",
        ],
      },
      {
        h: "An honest caution",
        p: [
          "Variational algorithms were the great hope of the early cloud era, and they remain the main way to use today's machines for chemistry and optimisation. But no variational algorithm has yet beaten the best classical methods on a problem of practical size. Our max-cut and portfolio labs show how strong the classical baselines are, which is the best preparation for reading claims about variational results critically.",
        ],
      },
      {"h": "A worked example: the smallest variational loop", "p": ["Take one qubit, prepare it with a rotation RY(θ) from |0⟩, and measure Z. The expected value is cos θ. A classical optimiser that wants to minimise it will move θ towards π, where the value is −1, the lowest energy of this one-qubit Hamiltonian. That is the whole variational loop in miniature.", "In practice the expected value is estimated from shots. Near θ = π/2, where the expected value is 0, an estimate from 1,000 shots has a standard deviation of about 1/√1000, roughly 0.03. The optimiser therefore sees a noisy landscape, and choosing the optimiser and the number of shots is as much a design decision as choosing the circuit."]},
      {"h": "How it compares with similar courses", "p": ["Variational algorithms appear in many courses on this list, but usually as one lesson. NPTEL's IIT Madras course gives them part of a week, the PennyLane Codebook has a module on them, and Purdue's edX course touches them through quantum machine learning. IBM's course is the only free course here devoted entirely to designing them.", "The PennyLane Codebook is the best companion: PennyLane computes gradients of circuits directly, which makes it easy to try different optimisers. IBM's course teaches the design questions with Qiskit; doing a few of its exercises again in PennyLane is a good way to see which choices matter.", "After it, IBM's Quantum chemistry with VQE and Quantum diagonalization algorithms apply the same ideas to chemistry. For optimisation problems, our QAOA and max-cut materials show how variational results compare with classical solvers."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["What does the classical optimiser change in a variational algorithm? Answer: The angles, or other parameters, of the circuit that prepares the state.", "Why does the number of shots matter? Answer: Each energy estimate has statistical noise that shrinks only as one over the square root of the shots.", "What is an ansatz? Answer: The family of circuits, with adjustable parameters, from which the algorithm searches for a good state.", "What is a fair comparison for a variational result? Answer: The best classical method for the same problem, not a weak one."]},
    ],
    prepare: [
      { label: "Variational quantum eigensolver", href: "/learn/variational-quantum-eigensolver" },
      { label: "QAOA", href: "/learn/qaoa-quantum-approximate-optimization" },
      { label: "VQE and QAOA playground", href: "/vqe-qaoa-playground" },
      { label: "Quantum chemistry lab", href: "/quantum-chemistry-lab" },
      { label: "Max-cut lab", href: "/max-cut-lab" },
      { label: "Portfolio optimization lab", href: "/portfolio-optimization-lab" },
    ],
  },
  "ibm-quantum-developer-certification": {
    checked: {
      url: "https://www.ibm.com/quantum/blog/qiskit-v2x-developer-certification",
      label: "IBM Quantum blog announcing the Qiskit v2.X certification (10 September 2025)",
      found: [
        "The current certification is IBM Certified Quantum Computation using Qiskit v2.X Developer - Associate.",
        "The older Qiskit v0.2X certification was retired on 30 September 2025. Certifications already earned do not expire.",
        "The exam has 68 questions in 90 minutes, and you pass with 47 or more correct.",
        "It is taken through Pearson VUE, at a test centre or at home with OnVUE (not on Linux). It costs up to $200 depending on location, with an optional $30 practice test.",
        "Topics: quantum operations, visualising circuits, measurements and states, creating and running circuits, the Sampler and Estimator primitives, retrieving and analysing results, and OpenQASM 3.",
      ],
      notFound: ["IBM's certification page for the exam itself did not show the exam number or price, so the figures here come from IBM's announcement."],
    },
    sections: [
      {
        h: "What changed in 2025",
        p: [
          "This page used to describe the Qiskit v0.2X developer certification. IBM retired that exam on 30 September 2025 and replaced it with a certification for Qiskit v2.X, announced on 10 September 2025. If you already hold the old certificate, IBM says it does not expire. If you are preparing now, the old study guides will mislead you: the v0.2X exam tested functions such as qiskit.execute that were removed from Qiskit in 2024.",
        ],
      },
      {
        h: "What the exam tests",
        p: [
          "The v2.X exam is a practical developer exam. IBM lists its areas as performing quantum operations, visualising circuits, measurements and states, creating and running circuits, using the Sampler and Estimator primitives, retrieving and analysing results, and working with OpenQASM 3. In plain terms, you need to be able to write a circuit, run it the way current Qiskit expects, and read what comes back.",
          "There are 68 questions in 90 minutes, a little over a minute each, and you need 47 right to pass, which is about 69 percent. That pace rewards people who have written a lot of Qiskit, not people who have only read about it.",
        ],
      },
      {
        h: "How to prepare",
        list: [
          "Work through IBM's Use a quantum computer today and Basics of Quantum Information, writing every example yourself.",
          "Practise the Sampler and Estimator primitives until you can predict their output format without looking it up.",
          "Learn to read and write OpenQASM 3. Our circuit converter shows the same circuit in OpenQASM and Qiskit side by side.",
          "Take IBM's optional $30 practice test before you book the full exam.",
        ],
      },
      {
        h: "Is it worth it?",
        p: [
          "It is the best-known vendor credential for Qiskit, and it shows an employer you can use the current toolkit. It does not show theoretical depth or hardware knowledge, and it is tied to one company's software. For jobs in India and elsewhere, a small public project on GitHub that uses Qiskit often says as much as the certificate. The two together are stronger than either alone.",
        ],
      },
      {"h": "A worked example: Sampler versus Estimator", "p": ["The exam expects you to know which primitive answers which question. For a Bell circuit, the Sampler returns measurement outcomes, so with 1,000 shots you get counts close to 500 for 00 and 500 for 11. The Estimator returns expectation values of observables you name, so for the same circuit without measurements, ZZ gives 1, XX gives 1 and ZI gives 0, up to shot noise.", "A common mistake is to measure the circuit and then pass it to the Estimator, or to count bits from the Sampler when the question asks for an expectation value. Practise both on the same small circuits until the output formats are second nature. The exam's OpenQASM 3 topic is similar: you should be able to read a short OpenQASM 3 program and say what it does."]},
      {"h": "How it compares with similar courses", "p": ["IBM's certification is the only proctored, paid developer exam on our list. Amazon's Braket badge and IBM's own course badges are free and checked by online assessments; NPTEL's IIT certificate is proctored but tests understanding of a course, not fluency with a software kit.", "For a job that uses Qiskit, the certification is the most direct evidence you can show. For a research path, it matters little; an NPTEL certificate, MIT's problem sets worked through, or a project will say more.", "Prepare with IBM's free courses, take the $30 practice test, and book the exam only when you are consistently passing it."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["Which primitive gives an expectation value such as ⟨ZZ⟩? Answer: The Estimator.", "What does the Sampler return? Answer: Samples of measurement outcomes, usually summarised as counts or quasi-probabilities.", "What is the pass mark? Answer: 47 correct out of 68 questions.", "Is the v0.2X certificate still valid if you hold it? Answer: Yes. IBM says earned Qiskit developer certifications never expire."]},
    ],
    prepare: [
      { label: "Circuit converter (Qiskit and OpenQASM)", href: "/quantum-circuit-converter" },
      { label: "Circuit Builder", href: "/circuit-builder" },
      { label: "Measurement in other bases", href: "/learn/measurement-in-other-bases" },
      { label: "Quantum frameworks compared", href: "/frameworks" },
    ],
  },
  "edx-quantum-computing-fundamentals": {
    checked: {
      url: "https://www.edx.org/course/quantum-computing-i-fundamentals",
      label: "edX course page",
      found: [
        "The course is PurdueX Applied Quantum Computing I: Fundamentals, taught by Pramey Upadhyaya, Assistant Professor of Electrical and Computer Engineering at Purdue.",
        "Level: Advanced. Instructor-led with scheduled classes, 5 weeks at 7 to 8 hours a week.",
        "The next run listed is 11 January to 15 February 2027.",
        "Buying the course costs $833.33 and includes lifetime access and an edX credential. An audit option is also shown.",
        "Prerequisites: undergraduate linear algebra, physics and chemistry.",
      ],
      notFound: ["The page shows an audit option but does not say what audit includes or costs."],
    },
    sections: [
      {
        h: "An important correction",
        p: [
          "An earlier version of this page described this as a beginner, self-paced course with a free option. The edX page says otherwise. It is Purdue's Applied Quantum Computing I: Fundamentals, rated Advanced, taught on a schedule with a start and end date, and priced at $833.33 if you buy it. If you were planning around the old description, please check the edX page before enrolling.",
        ],
      },
      {
        h: "What it covers",
        p: [
          "The topics edX lists are the postulates of quantum mechanics, gate-based quantum computing, quantum errors and error correction, adiabatic quantum computing, quantum simulation and quantum machine learning. That is a broad sweep for five weeks, and it reflects an engineering department's view of the field: both the gate model and the annealing-style adiabatic model, and applications alongside theory.",
          "The prerequisites are undergraduate linear algebra, physics and chemistry. The chemistry requirement is unusual and points to the quantum simulation part, where molecules are the main example.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits engineers and science graduates who want a structured, dated course with an instructor and a university credential, and who are comfortable paying for it. It suits less well someone exploring the subject for the first time, since several free courses on this list cover the gate-model material at a gentler pace.",
        ],
        list: [
          "Before the start date: our lessons on the postulates in qubit form, Dirac notation and density matrices.",
          "Week on error correction: our error correction and surface code labs.",
          "Week on adiabatic computing: our quantum annealing lab and Ising and QUBO lab.",
          "Week on simulation: our Hamiltonian simulation lab and quantum chemistry lab.",
        ],
      },
      {
        h: "Is the price worth it?",
        p: [
          "The fee buys structure, a deadline, an instructor and a Purdue credential through edX. The material itself is available free in other forms, for example in IBM's course series and MIT's archived 8.370x. If a credential from a known university matters to your employer, the fee may be worth it. If you only want to learn, start free and pay later only if you need the certificate.",
        ],
      },
      {"h": "A worked example: the three-qubit repetition code", "p": ["Error correction is one of the course's six topics, and the simplest code shows the core idea. Copy one bit into three, as 000 or 111. If each bit flips with probability p independently, a majority vote fails only when two or three bits flip, which happens with probability 3p² − 2p³.", "With p = 0.1 that is 0.028, better than 0.1. With p = 0.01 it is about 0.0003. Quantum codes do the same against bit flips without measuring the data, by measuring parities instead, and need more qubits to protect against phase errors too. Our error correction and surface code labs follow this idea all the way to the codes used in today's experiments."]},
      {"h": "How it compares with similar courses", "p": ["Apart from SIT's fee without Singapore funding, Purdue's course is the most expensive on our list. For the price you get a five-week instructor-led run and an edX credential. The free alternatives that cover its gate-based content are IBM's Basics of Quantum Information and Fundamentals of Quantum Algorithms; for error correction, IBM's Foundations of Quantum Error Correction; for adiabatic computing, our annealing and Ising labs.", "Its breadth is its distinguishing feature. Few courses cover gate-based and adiabatic computing, error correction, simulation and machine learning together, and the chemistry prerequisite shows a serious treatment of simulation.", "If you need a dated course with a university credential, this is a reasonable choice. If you only want the knowledge, the free route is longer to assemble but costs nothing."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["When does the repetition code make things worse? Answer: When p is above one half, since the majority is then more likely wrong.", "What is adiabatic quantum computing? Answer: Computing by slowly changing a Hamiltonian so the system stays in its ground state, which ends in the answer.", "Why is chemistry a prerequisite? Answer: Quantum simulation of molecules is one of the course's application topics.", "What does instructor-led mean on edX? Answer: The course has a start and end date and runs on a schedule with other learners."]},
    ],
    prepare: [
      { label: "Dirac notation", href: "/learn/dirac-notation" },
      { label: "Density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
      { label: "Quantum error correction lab", href: "/quantum-error-correction-lab" },
      { label: "Quantum annealing lab", href: "/quantum-annealing-lab" },
      { label: "Hamiltonian simulation lab", href: "/hamiltonian-simulation-lab" },
      { label: "Quantum kernel lab", href: "/quantum-kernel-lab" },
    ],
  },
  "fractal-quantum-computing-for-everyone": {
    checked: {
      url: "https://www.coursera.org/learn/quantum-computing-for-everyone-an-introduction",
      label: "Coursera course page",
      found: [
        "Quantum Computing For Everyone - An Introduction, offered on Coursera by Fractal Analytics. Instructors include Srinjoy Ganguly and Shalini Devendrababu.",
        "Beginner level, two modules: Quantum Computing 101 (about 3 hours) and Building Blocks of Quantum Computing (about 5 hours), about 8 hours in all.",
        "Rated 4.1 from 115 reviews when we checked.",
        "Free to enrol; the shareable certificate needs a paid purchase or Coursera Plus, and financial aid is listed. Six graded assignments.",
        "Module 2 includes bra-ket notation, the Bloch sphere, superposition and interference, the Mach-Zehnder interferometer, entanglement, single- and multi-qubit gates, circuit construction, Shor's algorithm, hardware and an introductory Qiskit notebook.",
      ],
      notFound: ["The certificate price is not shown on the page; it depends on Coursera's pricing for your country."],
    },
    sections: [
      {
        h: "Why this course is on our list",
        p: [
          "This page used to describe a Coursera specialization that did not exist: the link went to a Coursera search page. We replaced it with a real Coursera course that fits the same reader, someone who wants a short, structured introduction on a familiar platform. Quantum Computing For Everyone is from Fractal Analytics, an analytics company founded in India, which makes it one of the few beginner courses on a major platform built by an Indian team.",
        ],
      },
      {
        h: "What the two modules contain",
        p: [
          "The first module, Quantum Computing 101, is about three hours of short videos and readings on why quantum computing matters, its history, how it differs from classical computing, the essential vocabulary, and the mathematical and physical background. The second module, Building Blocks of Quantum Computing, is about five hours. It introduces qubits and bra-ket notation, visualises a single qubit on the Bloch sphere, explains superposition and interference with the Mach-Zehnder interferometer, then covers entanglement, single- and multi-qubit gates, building circuits, a short look at Shor's algorithm, and quantum hardware. A reading links to an introductory Qiskit notebook.",
          "Most videos are four to eight minutes long, with readings of ten to fifteen minutes and short graded quizzes, so the course fits into evenings.",
        ],
      },
      {
        h: "What it does not do",
        p: [
          "Eight hours cannot teach algorithms in depth, and this course does not try. Shor's algorithm gets one six-minute video, and there is no Grover search or error correction. Treat it as a map of the subject, not a training in it. The maths stays light: you meet the notation and the Bloch sphere, but you are not asked to multiply many matrices.",
        ],
        list: [
          "Before module 2: our lessons on bit versus qubit and on superposition.",
          "During module 2: open our Bloch sphere tool and apply each gate the videos describe.",
          "After the course: IBM's Use a quantum computer today to run circuits, then Basics of Quantum Information for the theory.",
        ],
      },
      {"h": "A worked example: reading the Bloch sphere", "p": ["Module 2 introduces the Bloch sphere, and one calculation makes it concrete. A qubit state can be written as cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩, where θ is the angle down from the north pole and φ the angle around the equator. The chance of measuring 0 is cos²(θ/2).", "At the north pole, θ = 0 and the chance of 0 is 1. On the equator, θ = 90° and the chance is one half, whatever φ is, which is why |+⟩ and |−⟩ both give 0 half the time. At θ = 60°, the chance of 0 is cos² 30°, exactly 0.75. Open our Bloch sphere tool, set θ to 60°, and check."]},
      {"h": "How it compares with similar courses", "p": ["Fractal's course is one of the shortest introductions on our list, at about eight hours, close to IBM's five-hour Use a quantum computer today. The difference is focus: Fractal's explains the ideas with videos and readings and touches Qiskit once, while IBM's is almost entirely hands-on.", "Compared with UChicago's two-course programme, it is much shorter and lighter. Compared with Quantum Country, it covers more topics but less deeply, and it uses video rather than reading.", "It works well as a first week: take it to get the vocabulary and the pictures, then move to IBM's beginner course to run circuits and to Basics of Quantum Information for the theory."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["Where on the Bloch sphere is |1⟩? Answer: At the south pole.", "What does a Hadamard gate do to |0⟩ on the sphere? Answer: It moves it to the point on the equator that represents |+⟩.", "Why does φ not change the chance of measuring 0? Answer: Measurement in the computational basis depends only on θ; φ is a relative phase that shows up only in other bases.", "What does the Mach-Zehnder interferometer show? Answer: That two paths can interfere so that one detector never fires, the same interference that quantum algorithms use."]},
    ],
    prepare: [
      { label: "Bit vs qubit", href: "/learn/bit-vs-qubit" },
      { label: "Superposition", href: "/learn/superposition" },
      { label: "Bloch sphere tool", href: "/bloch-sphere" },
      { label: "Interference in circuits", href: "/learn/interference-in-circuits" },
      { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
    ],
  },
  "brilliant-quantum-computing": {
    checked: {
      url: "https://brilliant.org/courses/quantum-computing/",
      label: "Brilliant course page",
      found: [
        "Made with Microsoft and Alphabet X, with quantum researchers and practitioners from Microsoft, X and Caltech's IQIM.",
        "Five units: Introduction, Information, Circuits, Foundational Algorithms and Near-Term Algorithms, with 26 concepts and 157 exercises.",
        "Prerequisites: Brilliant's Logic course and a basic understanding of linear algebra with 2x2 matrices. Some computer science background is useful but not required.",
      ],
      notFound: ["The course page does not show a price or a level. Brilliant sells access by subscription, and the price depends on plan and country."],
    },
    sections: [
      {
        h: "What the five units cover",
        p: [
          "The course page lists every lesson. The Introduction unit covers the nature of computation, computing with circuits, quantum bits and a black-box puzzle. Information covers bits, a qubit playground, gates, superpositions, the Bloch sphere, a universal gate set, entanglement and, optionally, unitary transformations. Circuits covers an entanglement circuit, quantum cryptography, quantum communication, superdense coding and teleportation. Foundational Algorithms covers problem complexity, quantum parallelism, oracles and a sequence of puzzles that build to the Deutsch-Jozsa and Bernstein-Vazirani style of algorithm. Near-Term Algorithms covers algorithms inspired by nature, spin systems and the knapsack problem.",
          "The last unit is the unusual one for a beginner course. It points towards variational and annealing-style methods rather than ending with Shor's algorithm.",
        ],
      },
      {
        h: "How it teaches",
        p: [
          "Brilliant teaches by exercises rather than video: 157 of them across 26 concepts. You are asked to predict, then you see the answer, which keeps you active and is the main reason people like it. The maths bar is low but real: 2x2 matrices, which is exactly what single-qubit gates are.",
        ],
        list: [
          "Pairs well with our quiz and daily challenge, which use the same predict-then-check habit.",
          "For the Foundational Algorithms unit, our oracle algorithms lab shows the same puzzles as circuits.",
          "For Near-Term Algorithms, our Ising and QUBO lab shows how a knapsack-style problem becomes an energy to minimise.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits beginners who learn by doing short problems on a phone or laptop and who are happy to pay a subscription. It suits less well someone who needs a certificate, since the course page mentions none, or someone who wants to write real code.",
        ],
      },
      {"h": "A worked example: one question instead of two", "p": ["The Foundational Algorithms unit builds towards puzzles where a quantum computer needs fewer questions to a black box. The smallest is Deutsch's problem: a function takes one bit and returns one bit, and you must decide whether it gives the same answer for both inputs or different answers. Classically you must ask twice.", "A quantum computer asks once. It prepares a superposition of both inputs, lets the black box add its answer as a phase, and applies a Hadamard. The output is 0 if the function is constant and 1 if it is balanced, with certainty. Our oracle algorithms lab shows this circuit and its bigger relatives, Deutsch-Jozsa and Bernstein-Vazirani."]},
      {"h": "How it compares with similar courses", "p": ["Brilliant's closest rival is Q-CTRL's Black Opal: both are interactive, visual and subscription-based. Brilliant's 157 exercises are more puzzle-like and lean on logic; Black Opal spends more time on noise and hardware control. Brilliant's final unit on near-term algorithms, spin systems and the knapsack problem is unusual in a beginner course.", "Against free options, Quantum Country teaches the same basics in more depth through reading, and IBM's beginner course gets you running code. Brilliant is the choice if you enjoy short daily problems and would not open a long essay.", "Because the course page lists no price, check Brilliant's current subscription terms. If you only want the quantum course, compare its cost with free alternatives first."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many classical queries does Deutsch's problem need? Answer: Two.", "What is phase kickback? Answer: A controlled operation leaving its effect as a phase on the control qubit; it is how the black box's answer reaches the measured qubit.", "Is the knapsack problem solved exactly by today's quantum computers? Answer: No. Near-term algorithms look for good answers on small instances, and classical methods remain strong.", "Why does the course ask for 2x2 matrices? Answer: Every single-qubit gate is a 2x2 unitary matrix."]},
    ],
    prepare: [
      { label: "Binary numbers and Boolean logic", href: "/learn/binary-numbers-and-boolean-logic" },
      { label: "Matrices as operators", href: "/learn/matrices-as-operators" },
      { label: "Oracle algorithms lab", href: "/oracle-algorithms-lab" },
      { label: "Ising and QUBO lab", href: "/ising-qubo-lab" },
      { label: "Daily challenge", href: "/daily-challenge" },
    ],
  },
  "microsoft-quantum-katas": {
    checked: {
      url: "https://learn.microsoft.com/en-us/azure/quantum/katas-qdk-learning",
      label: "Microsoft Learn page on the Quantum Katas in QDK Learning, and the archived GitHub repository",
      found: [
        "The original GitHub repository, microsoft/QuantumKatas, was archived on 21 August 2024 and its README points to the new katas experience.",
        "The katas are now part of QDK Learning, which runs in the Microsoft Quantum Development Kit extension for VS Code (Microsoft Learn page updated 18 September 2026).",
        "Exercises are in Q#. Units can be done in any order. AI help through GitHub Copilot is optional and needs a Copilot sign-in.",
      ],
      notFound: ["Microsoft's page does not list all the units or state a price; it needs only VS Code and the free QDK extension."],
    },
    sections: [
      {
        h: "Where the katas are now",
        p: [
          "This page used to link to the Quantum Katas GitHub repository. That repository was archived in August 2024. Its README now sends people to Microsoft's new katas experience and to the microsoft/qsharp repository for the modern Quantum Development Kit. According to Microsoft Learn, the katas are now part of QDK Learning, inside the QDK extension for VS Code. You install VS Code and the extension, choose a folder for your progress, and start with the Getting Started unit.",
          "A kata is a short exercise with an automatic check. You write a few lines of Q# to prepare a state or implement an operation, and the checker tells you at once whether you are right. That instant feedback is what most free theory courses lack.",
        ],
      },
      {
        h: "What you practise",
        p: [
          "The katas range from single-qubit gates and measurement through multi-qubit states and entanglement to algorithms; Microsoft's page names Grover's algorithm as an example unit. You can pick units in any order. The language is Q#, Microsoft's quantum language, which the katas teach as you go.",
        ],
        list: [
          "Do our lessons on Pauli gates, the Hadamard gate and phase gates before the gate katas.",
          "Before the Grover unit, run our Grover builder to see the amplitudes change.",
          "If you also use Qiskit, our circuit converter shows how the same gates are written in each framework.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits programmers who learn by solving small problems and who are comfortable in VS Code. Q# is less common in jobs than Qiskit, but the skills transfer: the katas teach you to think in states and operations, which is the same in every framework.",
        ],
      },
      {"h": "A worked example: what a kata asks", "p": ["A typical early kata asks you to prepare the Bell state (|00⟩ + |11⟩)/√2 from two qubits in |00⟩. The answer is two operations: a Hadamard on the first qubit, then a CNOT with the first as control. The checker then confirms that your state matches the target, up to a global phase.", "Later katas ask for variations that make you think: prepare (|01⟩ + |10⟩)/√2, which needs an extra X, or (|00⟩ − |11⟩)/√2, which needs a Z. Solving each by reasoning rather than trial is the skill that transfers to any framework. Our entanglement visualizer shows all four Bell states if you want to check your reasoning."]},
      {"h": "How it compares with similar courses", "p": ["The katas and the PennyLane Codebook are the two free options on this list that check your code automatically. The katas use Q#, Microsoft's quantum language; the Codebook uses Python. If you already know Python, the Codebook is the easier start. If you want to learn a language designed for quantum programs, with features for larger algorithms, the katas are the way in.", "IBM's courses use Qiskit and include runnable examples, but most of their exercises are not checked automatically. The katas' immediate feedback is what makes them good practice alongside any theory course, including IBM's or MIT's.", "Because Microsoft moved the katas into the QDK extension for VS Code, you need a working VS Code setup. That takes ten minutes, and it gives you a real development environment, which is itself useful practice."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["Which gate turns (|00⟩ + |11⟩)/√2 into (|00⟩ − |11⟩)/√2? Answer: A Z on either qubit.", "Why does the checker ignore a global phase? Answer: A global phase cannot be detected by any measurement, so the two states are physically the same.", "Do you need to know Q# before starting? Answer: No. The katas teach it as you go.", "Where do the katas run now? Answer: In QDK Learning, inside the Quantum Development Kit extension for VS Code."]},
    ],
    prepare: [
      { label: "Pauli gates", href: "/learn/pauli-gates" },
      { label: "The Hadamard gate", href: "/learn/the-hadamard-gate" },
      { label: "Phase gates S and T", href: "/learn/phase-gates-s-and-t" },
      { label: "Grover builder", href: "/grovers-builder" },
      { label: "Circuit converter", href: "/quantum-circuit-converter" },
    ],
  },
  "qiskit-global-summer-school": {
    checked: {
      url: "https://ibm.com/quantum/blog/qiskit-summer-school-2026",
      label: "IBM Quantum blog post on the 2026 summer school (26 May 2026)",
      found: [
        "The 2026 school, A decade on the cloud, ran from 13 to 24 July 2026, fully virtual and free.",
        "Open to students, educators, developers, researchers and professionals, with a beginners-only track. Python familiarity recommended.",
        "Recorded lectures, labs, optional live sessions and Q&As, workshops and a Discord community.",
        "Certificates or badges need 80 percent of the core lectures watched; the advanced track also needs the labs.",
        "Registration for 2026 is closed, and the 2026 lectures are on YouTube.",
      ],
      notFound: ["Dates for a 2027 school had not been announced when we checked."],
    },
    sections: [
      {
        h: "What the summer school is",
        p: [
          "The Qiskit Global Summer School is IBM's yearly two-week online event. The 2026 edition, called A decade on the cloud, marked ten years since IBM first put a quantum computer on the cloud. It was free and virtual, with recorded lectures, interactive labs, optional live sessions with IBM staff, workshops on reading papers and using GitHub, and a Discord community.",
          "It is open to anyone, and IBM ran a separate track for people with no Qiskit experience. A participation certificate or badge needed 80 percent of the core lectures, and the advanced track also required the lab assignments.",
        ],
      },
      {
        h: "How to use it outside the July dates",
        p: [
          "Registration for 2026 has closed, but IBM has put all the 2026 lectures on YouTube. That turns the school into a free video course you can take at any time, without the badge. The lectures run from foundations to advanced techniques, so the order of the playlist is a sensible study order.",
        ],
        list: [
          "Weeks 1 to 2 of self-study: the foundations lectures, with our lessons on gates and measurement.",
          "Weeks 3 to 4: the algorithm and application lectures, with the matching QuantumAtlas labs.",
          "Next July: register for the live school if you want the labs and the badge.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits students on holiday and working developers who can give two focused weeks, and anyone who wants the energy of a live event. In India the dates fall in the middle of the July semester for many colleges, so plan ahead or use the recordings.",
        ],
      },
      {"h": "A worked example: a three-qubit GHZ state", "p": ["Early labs in schools like this usually extend the Bell pair to three qubits. A Hadamard on the first qubit and CNOTs from it to the other two make the GHZ state (|000⟩ + |111⟩)/√2. Measured, it gives 000 or 111, each half the time, and never any other result.", "The interesting part comes when you measure in other bases. In the X basis on all three qubits, the product of the three results is always +1, a correlation that no classical model with pre-set answers can reproduce in every combination of bases. Our entanglement visualizer and the GHZ lesson follow this example further."]},
      {"h": "How it compares with similar courses", "p": ["The summer school is the only course on this list built as a live event, with a cohort, deadlines and staff answering questions for two weeks. NPTEL also runs on a schedule, but over four weeks and with an exam. Everything else is self-paced.", "The recordings make it comparable to IBM's own course library, which is always available. The difference is breadth: a summer school covers many topics in short lectures from many speakers, while IBM's courses go deeper on one topic each. Use the school for an overview and to find what interests you, then the courses for depth.", "For students in India, the summer school's July dates often fall at the start of a semester, while the last NPTEL run of the IIT Madras course ended with its exam in March. If you can do only one, NPTEL gives a certificate and the school gives a wider view."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many CNOTs does a three-qubit GHZ state need from |000⟩? Answer: Two, after one Hadamard.", "What do you need for a participation badge? Answer: Watching 80 percent of the core lectures; the advanced track also needs the labs.", "Is a 2027 school announced? Answer: Not when we checked.", "Can you watch the 2026 lectures now? Answer: Yes, on YouTube."]},
    ],
    prepare: [
      { label: "Quantum gates", href: "/learn/quantum-gates" },
      { label: "Circuit model overview", href: "/learn/circuit-model-overview" },
      { label: "Quantum frameworks compared", href: "/frameworks" },
      { label: "Learning paths", href: "/learning-paths" },
    ],
  },
  "nptel-iitm-quantum-algorithms-qiskit": {
    checked: {
      url: "https://nptel.ac.in/courses/106106232",
      label: "NPTEL course page",
      found: [
        "Introduction to Quantum Computing: Quantum Algorithms and Qiskit, taught by Prof. Prabha Mandayam (IIT Madras), Dr. Anupama Ray (IBM Research) and Sheshashayee Raghunathan (IBM Systems).",
        "4 weeks, 23 lessons, one assignment a week. The week-by-week syllabus is listed below.",
        "The last run's exam was on 28 March 2026, with registration from 13 December 2025 to 13 February 2026. Auditing remains available.",
        "Certificate: a NOC certificate issued by the IIT, with your score, if you get at least 40 out of 100 from assignments and the proctored exam. Fee waivers are available for eligible learners.",
      ],
      notFound: ["The page does not state the exam fee, the level or formal prerequisites, and its lesson counts per week do not match the lessons it lists."],
    },
    sections: [
      {
        h: "The syllabus, week by week",
        p: ["NPTEL publishes the lesson titles. In short:"],
        list: [
          "Week 1, quantum computing basics: algorithms towards quantum advantage and careers, applications, the postulates of quantum mechanics, measurement, gates and circuits.",
          "Week 2, programming and concepts: IBM Quantum Composer, entanglement and interference, programming with Qiskit.",
          "Week 3, algorithms: Deutsch-Jozsa, Bernstein-Vazirani, Grover's search and programming Grover's algorithm.",
          "Week 4, near-term algorithms and errors: NISQ algorithms, variational algorithms, VQE, quantum GANs and three lessons on quantum error correction.",
        ],
      },
      {
        h: "Why this course stands out for Indian learners",
        p: [
          "It is short, free to audit, taught partly by IIT Madras and partly by IBM researchers in India, and it ends with an exam that gives a certificate from an IIT. For students who already use NPTEL for credit transfer, it can also count towards a degree where the college accepts NPTEL credits; check with your college. Few courses anywhere combine an academic certificate with hands-on Qiskit in only four weeks.",
          "The catch is that four weeks is tight for the range of topics. Week 4 alone covers variational algorithms, VQE, quantum GANs and error correction. Expect to meet these ideas rather than master them.",
        ],
      },
      {
        h: "How to prepare and keep up",
        list: [
          "Before week 1: our maths lessons on complex numbers and matrices, and the lesson on what a qubit is.",
          "Week 2: install Qiskit before the programming lessons, and use our Circuit Builder to check circuits quickly.",
          "Week 3: our oracle algorithms lab and Grover builder follow the same three algorithms.",
          "Week 4: our VQE and QAOA playground and error correction lab give you more time with ideas the lectures cover briefly.",
          "Exam: NPTEL needs 40 out of 100 overall. Do every weekly assignment, since they count.",
        ],
      },
      {
        h: "When it runs",
        p: [
          "The last run we can confirm ended with the exam on 28 March 2026. NPTEL usually reruns popular courses, but the page did not show a new run when we checked. If no run is open, you can still audit the lectures without a certificate.",
        ],
      },
      {"h": "A worked example: Bernstein-Vazirani in one query", "p": ["Week 3 covers Bernstein-Vazirani, which finds a hidden bit string s from a black box that returns the parity of s·x. Classically, you query x = 100, 010 and 001 to read s one bit at a time: three queries for three bits, and n queries for n bits.", "The quantum algorithm puts the input qubits in superposition, queries once, applies Hadamards and measures s directly. For s = 101 the output is 101 with certainty. Build it in Qiskit as the course does, with a CNOT from each qubit where s has a 1 onto an output qubit in |−⟩, and check it in our oracle algorithms lab."]},
      {"h": "How it compares with similar courses", "p": ["Among the courses on this list, this is the one most closely aligned with Indian students' needs: free to audit, taught partly by an IIT, with a proctored certificate that colleges and employers in India know. IBM's own courses are deeper and always available, but they give a badge rather than an IIT certificate.", "Compared with the Qiskit Global Summer School, it is longer and ends with a proctored exam. Compared with IIT Kanpur's NPTEL course, it is shorter, more practical and more recent.", "A strong plan for a student is IBM's Use a quantum computer today before the run starts, this course for the certificate, and IBM's Fundamentals of Quantum Algorithms afterwards for depth."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many classical queries does Bernstein-Vazirani need for an n-bit secret? Answer: n.", "What is the passing score for the NPTEL certificate? Answer: At least 40 out of 100 from assignments and the exam.", "What is a VQE? Answer: A variational algorithm that estimates the lowest energy of a Hamiltonian with a quantum circuit and a classical optimiser.", "What does a quantum GAN do? Answer: It uses a quantum circuit as the generator in a generative adversarial network."]},
    ],
    prepare: [
      { label: "Complex numbers and the unit circle", href: "/learn/complex-numbers-and-the-unit-circle" },
      { label: "What is a qubit", href: "/learn/what-is-a-qubit" },
      { label: "Oracle algorithms lab", href: "/oracle-algorithms-lab" },
      { label: "Grover builder", href: "/grovers-builder" },
      { label: "VQE and QAOA playground", href: "/vqe-qaoa-playground" },
      { label: "India's National Quantum Mission explained", href: "/learn/india-national-quantum-mission-explained" },
    ],
  },
  "nptel-iitk-quantum-computing": {
    checked: {
      url: "https://nptel.ac.in/courses/104104082",
      label: "NPTEL course page",
      found: [
        "Quantum Computing (noc19-cy31), taught by Prof. Debabrata Goswami, Department of Chemistry, IIT Kanpur.",
        "12 weeks, 45 lessons, last run July to October 2019, with a live session on 11 November 2019.",
        "Enrolment window to be announced. Auditing lets you watch the lectures without a certificate.",
        "Certificate rule when it runs: at least 40 out of 100 from assignments and the proctored exam.",
      ],
      notFound: ["The page does not state the level, prerequisites or fee, and no run since 2019 is shown."],
    },
    sections: [
      {
        h: "A course about building quantum computers",
        p: [
          "Most courses on this list are about algorithms. This one, from IIT Kanpur's chemistry department, spends most of its twelve weeks on how quantum computers are built. After three weeks of foundations, informatics and algorithms (Deutsch-Jozsa, Grover, and Shor with the quantum Fourier transform), it turns to physical platforms: NMR quantum computing, lasers, linear and non-linear optical approaches, ion traps, spintronics, superconducting qubits, the density matrix, and an overview of academic and commercial efforts.",
          "That focus on NMR and optics is unusual. NMR machines ran some of the first small quantum algorithm demonstrations around the turn of the century, and few courses still explain how they work.",
        ],
      },
      {
        h: "How current it is",
        p: [
          "The last run was in 2019, before the error correction experiments, the neutral-atom systems and most of the cloud hardware of the 2020s. Treat the hardware weeks as a solid historical and physical grounding, and use newer sources for where each platform stands today.",
        ],
        list: [
          "Weeks 4 to 7 (NMR and optics): our photonic lab and our lesson comparing qubit types.",
          "Week 8 (ion traps): our trapped-ion lab, with 2020s figures for gate errors.",
          "Week 10 (superconducting qubits): our transmon lab.",
          "Week 11 (density matrix): our density matrix lab and lesson on mixed states.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits chemistry and physics students, and anyone curious about the hardware side who likes long lecture series. Since no run with a certificate has been announced since 2019, it is a course to audit, not one to plan a credential around.",
        ],
      },
      {"h": "A worked example: pure and mixed states", "p": ["Week 11 introduces the density matrix, which matters especially for NMR, where a sample holds a huge number of molecules. The purity Tr(ρ²) of a state tells you how mixed it is: 1 for a pure state such as |0⟩, and 1/2 for the maximally mixed state of one qubit, a fair coin with no quantum coherence.", "An NMR sample at room temperature is very close to maximally mixed, with only a tiny bias. Early NMR experiments therefore worked with pseudo-pure states, which behave like pure ones for the part of the signal that is measured. Our density matrix lab computes purity for any one- or two-qubit state you enter."]},
      {"h": "How it compares with similar courses", "p": ["Next to the other NPTEL course on this list, from IIT Madras and IBM, this one is longer and very different in focus. The IIT Madras course is four weeks of algorithms and Qiskit programming; IIT Kanpur's is twelve weeks, mostly on the physics of building quantum computers. The two complement each other, but only the IIT Madras course has run recently.", "TU Delft's Hardware of a Quantum Computer covers today's platforms more currently, while this course offers more on NMR and optics, the approaches of the first experiments. If you want the history and physics of how the field began, this course is the better source; for where hardware stands now, Delft's is.", "Because there is no certificate without a run, audit the weeks that interest you, especially the ion trap and superconducting weeks, and read our hardware lessons for the progress since 2019."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["What is the purity of the maximally mixed state of one qubit? Answer: One half.", "Why is NMR hard to scale to many qubits? Answer: The useful signal from a pseudo-pure state shrinks rapidly as qubits are added.", "What does an ion trap use as qubits? Answer: Electronic levels of trapped ions, controlled with lasers or microwaves.", "What does the density matrix describe that a state vector cannot? Answer: Mixtures of states, including the result of noise or of ignoring part of a larger system."]},
    ],
    prepare: [
      { label: "Qubit types at a glance", href: "/learn/qubit-types-at-a-glance" },
      { label: "Photonic lab", href: "/photonic-lab" },
      { label: "Trapped-ion lab", href: "/trapped-ion-lab" },
      { label: "Transmon lab", href: "/transmon-lab" },
      { label: "Density matrix lab", href: "/density-matrix-lab" },
    ],
  },
  "quantum-country": {
    checked: {
      url: "https://quantum.country/",
      label: "Quantum Country home page",
      found: [
        "By Andy Matuschak and Michael Nielsen.",
        "Four essays: Quantum computing for the very curious; How the quantum search algorithm works; How quantum teleportation works; Quantum mechanics distilled.",
        "Free, supported by readers through Patreon.",
        "Uses what the authors call a mnemonic medium, an interface built on ideas from cognitive science to help readers remember what they read.",
      ],
      notFound: ["The home page does not say how long the essays take to read."],
    },
    sections: [
      {
        h: "What makes it different",
        p: [
          "Quantum Country is four long essays, not a course with videos. What sets it apart is the way it is written. Questions are built into the text, and the site brings them back to you over the following days and weeks so that you remember what you read. The authors call this a mnemonic medium. Michael Nielsen is the co-author of the standard textbook on quantum computing, so the content is reliable as well as readable.",
          "The four essays are Quantum computing for the very curious, which introduces qubits, gates and circuits; How the quantum search algorithm works, on Grover search; How quantum teleportation works; and Quantum mechanics distilled, which states the rules of quantum mechanics in the form a computer scientist needs.",
        ],
      },
      {
        h: "How to read it",
        list: [
          "Read the first essay in two or three sittings, and answer every embedded question honestly.",
          "Come back when the site asks you to review. The reviews are short, and they are the point.",
          "Before the search essay, try our Grover builder, then check your intuition against the essay.",
          "After the teleportation essay, run our teleportation lab and see each step of the protocol as numbers.",
          "Read Quantum mechanics distilled last; it ties the earlier essays together.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits careful readers who want to understand, not just finish, and anyone who has started courses before and forgotten them. It does not give a certificate, and it has no programming. Its maths is real but explained from scratch: vectors and matrices appear and are taught as they are needed.",
        ],
      },
      {"h": "A worked example: search among four items", "p": ["The search essay explains Grover's algorithm, and the four-item case is exact. With N = 4 and one marked item, the starting amplitude of each item is 1/2. The oracle flips the sign of the marked item, and the diffusion step reflects every amplitude about the average.", "After the flip the amplitudes are 1/2, 1/2, 1/2 and −1/2, so the average is 1/4. Reflecting about 1/4 sends each 1/2 to 0 and the −1/2 to 1. One iteration finds the marked item with certainty. Our Grover builder lets you check this and see why larger searches need more iterations."]},
      {"h": "How it compares with similar courses", "p": ["Quantum Country covers less ground than a full course: four essays, against the three-part MIT course or IBM's series. What it does better than any of them is make the basics stick. The built-in review is the reason, and it suits people who have started courses before and found they had forgotten the first weeks by the time they reached the algorithms.", "Compared with Brilliant and Black Opal, which also teach the basics interactively, Quantum Country is free and goes deeper into why things work, but it is reading, not tapping through exercises. Compared with Fractal's Coursera course, it is slower and more careful, and it gives no certificate.", "Read it before IBM's Basics of Quantum Information or MIT's 8.370x. Both courses will then feel like the next step rather than a wall of notation."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many queries does a classical search of four items need on average for one marked item? Answer: Two and a half, counting the last as known by elimination; three in the worst case.", "What is the mnemonic medium meant to do? Answer: Help you remember what you read by asking questions inside the text and again over the following weeks.", "What does teleportation need besides a Bell pair? Answer: Two classical bits sent from Alice to Bob.", "What does Quantum mechanics distilled cover? Answer: The rules of quantum mechanics stated in the form used for quantum computing."]},
    ],
    prepare: [
      { label: "Quantum computing explained simply", href: "/learn/quantum-computing-explained-simply" },
      { label: "Grover builder", href: "/grovers-builder" },
      { label: "Teleportation lab", href: "/quantum-teleportation-lab" },
      { label: "Matrices as operators", href: "/learn/matrices-as-operators" },
    ],
  },
  "delft-quantum-internet-and-quantum-computers": {
    checked: {
      url: "https://online-learning.tudelft.nl/courses/the-quantum-internet-and-quantum-computers",
      label: "TU Delft online learning page",
      found: [
        "A massive open online course on edX, developed by experts at QuTech, the quantum research centre of TU Delft.",
        "Aimed at a broad audience, including policy-makers, executives and students. No technical background is needed.",
        "Topics: qubits, superposition and entanglement; applications in quantum chemistry, machine learning, secure communication, factorisation and blind quantum computing; and the possible impact of quantum technology.",
      ],
      notFound: ["The page does not state the length, effort, price, dates or instructors' names. Check the edX listing for the current run."],
    },
    sections: [
      {
        h: "What the course is for",
        p: [
          "This TU Delft course, developed by QuTech, is about what quantum computers and a quantum internet could do, explained for people who will make decisions about them rather than build them. TU Delft names policy-makers, business executives and students at any level as its audience, and says plainly that a technical background is not necessary.",
          "QuTech is one of the main groups working on quantum networks, so the internet half of the course is taught by people building one. The applications it covers are quantum chemistry, quantum machine learning, encryption and secure communication, factorisation and blind quantum computing, which is a way to use a remote quantum computer without revealing what you are computing.",
        ],
      },
      {
        h: "What to expect",
        p: [
          "Expect concepts and examples, not exercises with matrices. You will learn what a qubit, superposition and entanglement mean, why a quantum internet needs entanglement rather than just faster links, and where the realistic applications are. TU Delft also points to a follow-on programme, Quantum 101, for people who want to continue.",
        ],
        list: [
          "Alongside it: our lessons on entanglement and on the applications map.",
          "For the secure communication part: our BB84 and E91 key distribution labs.",
          "For the factorisation part: our post-quantum cryptography lab and migration timeline lab, which explain what organisations should do now.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits managers, analysts, journalists and students outside physics who want an accurate picture without the maths. People who want to program should pair it with a hands-on course, or start with TU Delft's own follow-on hardware course.",
        ],
      },
      {"h": "A worked example: catching an eavesdropper", "p": ["Secure communication is one of the course's applications. In the BB84 protocol, Alice sends single photons, each prepared in one of two bases chosen at random, and Bob measures each in a random basis. They keep only the results where their bases matched, about half of them.", "If an eavesdropper measures every photon in a random basis and sends on what she saw, she picks the wrong basis half the time and then disturbs the photon, so Alice and Bob find errors in about a quarter of their kept bits. Comparing a sample of bits in public reveals her. Our BB84 lab runs this attack and shows the 25 percent error rate."]},
      {"h": "How it compares with similar courses", "p": ["This is the only course on our list written mainly for decision-makers rather than learners who will compute. Fractal's Coursera course and Quantum Country are also gentle, but both teach the notation and the mechanics; TU Delft's course explains what the technology could do and why it matters, without asking you to calculate.", "Its emphasis on the quantum internet is also unusual. Most courses mention key distribution in passing, as one application. QuTech is building networks, and the course spends more time on why entanglement is the resource a quantum network distributes and what that would make possible, such as blind quantum computing.", "If you finish it and want more, TU Delft points to its follow-on programme and to The Hardware of a Quantum Computer. If you want to understand the algorithms behind the applications it describes, Quantum Country is the gentlest next step."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["What fraction of bits survive sifting in BB84? Answer: About half.", "What error rate does a full intercept-and-resend attack cause? Answer: About 25 percent in the sifted key.", "What is blind quantum computing? Answer: Using a remote quantum computer without revealing the input, the computation or the output to its owner.", "Do you need a technical background for this course? Answer: No, according to TU Delft."]},
    ],
    prepare: [
      { label: "Entanglement", href: "/learn/entanglement" },
      { label: "Quantum applications map", href: "/learn/quantum-applications-map" },
      { label: "BB84 key distribution lab", href: "/bb84-quantum-key-lab" },
      { label: "E91 key distribution lab", href: "/e91-qkd-lab" },
      { label: "Post-quantum cryptography lab", href: "/post-quantum-crypto-lab" },
    ],
  },
  "delft-hardware-of-a-quantum-computer": {
    checked: {
      url: "https://online-learning.tudelft.nl/courses/the-hardware-of-a-quantum-computer",
      label: "TU Delft online learning page",
      found: [
        "An edX course authored by experts from QuTech at TU Delft.",
        "Topics: basic quantum concepts including ket notation and qubits; the different ways qubits are built; the four types of qubit QuTech focuses on; and how gates are performed on each.",
        "Prerequisites: a background in or strong interest in technology, and familiarity with maths. Newcomers are pointed to the introductory course on the quantum internet and quantum computers first.",
      ],
      notFound: ["The page does not state the length, effort, price, dates or level."],
    },
    sections: [
      {
        h: "What the course covers",
        p: [
          "This is the more technical of TU Delft's two courses. After ket notation and qubits, it explains how a qubit can be built physically, then goes through the four kinds of qubit that QuTech works on and shows how gates are carried out on each. TU Delft's page does not name the four, so check the edX listing if you want to know in advance.",
          "Learning hardware this way, platform by platform, is the best way to understand why companies make such different claims. Each kind of qubit trades speed, error rate, connectivity and scale differently.",
        ],
      },
      {
        h: "How to get the most from it",
        list: [
          "Read our comparison of superconducting, trapped-ion, photonic and neutral-atom qubits first, for the big picture.",
          "Superconducting qubits: our transmon lab and pulse calibration lab.",
          "Spin qubits in semiconductors: our spin qubit lab.",
          "Gates on each platform: our decoherence lab explains why gate time and coherence time together set the error rate.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits engineering and physics students, and technologists who want to read hardware news with understanding. TU Delft asks for familiarity with maths, which in practice means being comfortable with vectors, complex numbers and a little physics, not graduate quantum mechanics.",
        ],
      },
      {"h": "A worked example: how many gates fit in a coherence time", "p": ["Every qubit platform trades gate speed against how long the qubit stays coherent. Take a superconducting qubit with a T1 of 100 microseconds and a gate time of 50 nanoseconds. About 2,000 gate times fit in one T1, and the error from energy decay during one gate is roughly the gate time divided by T1, here 5 × 10⁻⁴.", "Trapped ions often have far longer coherence times but slower gates, so the ratio, not either number alone, decides how many operations a qubit can do. That ratio is the first thing to look for when a company announces a new device. Our decoherence lab lets you vary T1, T2 and gate time and see the effect."]},
      {"h": "How it compares with similar courses", "p": ["Few courses on this list are about hardware. IIT Kanpur's NPTEL course spends most of its twelve weeks on how quantum computers are built, including NMR and optical approaches that TU Delft's course does not stress, but its last run was in 2019. TU Delft's course is shorter and comes from a group building several kinds of qubit today.", "Most other courses treat a qubit as an abstract two-level system, which is right for learning algorithms but leaves you unable to judge hardware claims. This course is the corrective: it shows why superconducting, spin and other qubits differ in speed, error and scale.", "Take it after a basic course such as Fractal's or TU Delft's introductory course, since it assumes ket notation. Pair it with our hardware labs, which put numbers on the trade-offs it explains."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["Roughly what error does energy decay add to a 50 ns gate if T1 is 100 µs? Answer: About 5 × 10⁻⁴.", "What is the difference between T1 and T2? Answer: T1 is the time for energy decay from 1 to 0; T2 is the time over which phase coherence is lost, and it can be no more than twice T1.", "Why do qubit platforms differ so much in gate speed? Answer: They use different physics: microwave pulses on circuits, lasers on atoms and ions, electric fields on spins.", "Which TU Delft course should a newcomer take first? Answer: The Quantum Internet and Quantum Computers, according to TU Delft's page."]},
    ],
    prepare: [
      { label: "Superconducting vs trapped-ion vs photonic vs neutral-atom", href: "/learn/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom" },
      { label: "Transmon lab", href: "/transmon-lab" },
      { label: "Spin qubit lab", href: "/spin-qubit-lab" },
      { label: "Pulse calibration lab", href: "/pulse-calibration-lab" },
      { label: "Decoherence (T1 and T2) lab", href: "/decoherence-t1-t2-lab" },
    ],
  },
  "aws-braket-learning-plan": {
    checked: {
      url: "https://aws.amazon.com/blogs/quantum-computing/introducing-the-amazon-braket-learning-plan-and-digital-badge",
      label: "AWS Quantum Technologies blog (8 August 2025)",
      found: [
        "Two on-demand courses on AWS Skill Builder: Amazon Braket Getting Started (60 minutes) and Quantum application development with Amazon Braket (90 minutes), 2.5 hours in all.",
        "The second course covers running quantum tasks, Hybrid Jobs and Braket Pulse.",
        "Available at no additional cost.",
        "Badge: a 50-question assessment with an 80 percent pass mark, issued through Credly.",
      ],
      notFound: ["Running tasks on real quantum hardware through Braket is billed separately by AWS; the blog does not say how much the courses' examples would cost to run."],
    },
    sections: [
      {
        h: "What the learning plan is",
        p: [
          "Amazon Braket is AWS's service for running quantum circuits on several companies' hardware and on simulators. The learning plan, announced on 8 August 2025, is two short courses on AWS Skill Builder: a 60-minute getting-started course on the service and how to program it, and a 90-minute course on quantum application development that covers running quantum tasks, Hybrid Jobs for variational algorithms, and Braket Pulse for pulse-level control. A 50-question assessment with an 80 percent pass mark earns a Credly badge.",
        ],
      },
      {
        h: "What it does and does not teach",
        p: [
          "It teaches a cloud service, not quantum computing. You will learn how to submit work to Braket, how jobs and results are organised, and how hybrid jobs run a classical loop next to a quantum device. You will not learn why the circuits work, so take a theory course first or alongside it.",
          "One practical warning: the courses cost nothing, but running tasks on real quantum hardware through Braket is billed separately by AWS. Check Braket's pricing page, learn on simulators first, and set a billing alert on your AWS account before you send anything to a device.",
        ],
        list: [
          "Before: IBM's Basics of Quantum Information or our circuit lessons, for the theory.",
          "For Hybrid Jobs: our VQE and QAOA playground shows the classical-quantum loop.",
          "For Braket Pulse: our pulse calibration lab explains what a pulse does to a qubit.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits developers and cloud engineers whose team already uses AWS, and people who want to compare hardware from several vendors through one service. Two and a half hours is a small investment, and the badge is a reasonable signal on a CV for cloud roles.",
        ],
      },
      {"h": "A worked example: counting shots in a hybrid job", "p": ["Hybrid Jobs, covered in the second course, run a classical optimiser that calls a quantum device many times. Suppose an optimiser needs 100 iterations and each iteration estimates one energy from 1,000 shots. That is 100,000 shots for one optimisation, before any repeats to check the answer.", "On a simulator that costs only time. On hardware, Braket bills each task and its shots, so the same job can become expensive. Work out the number of tasks and shots for a job before running it on a device, use the simulators while you design it, and run on hardware only the final version."]},
      {"h": "How it compares with similar courses", "p": ["Braket's learning plan is the AWS counterpart of IBM's beginner courses, and it is much shorter: 2.5 hours against IBM's five-hour Use a quantum computer today, which itself is the shortest IBM course. Both end with a free Credly badge after an assessment. IBM's is tied to IBM hardware and Qiskit; Braket gives access to several companies' hardware through one service.", "Neither teaches the theory. Pair Braket's plan with Basics of Quantum Information, Quantum Country or our lessons, so that you know why the circuits you submit work.", "If you have to choose one vendor course for a CV, pick the one your target employer uses. If you have time for both, Braket's is quick enough to add after IBM's."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many shots does a 100-iteration job with 1,000 shots each use? Answer: 100,000.", "What does Braket Pulse let you control? Answer: The pulses that implement gates on supported devices.", "How do you earn the badge? Answer: Pass the 50-question assessment with 80 percent or more.", "Are the courses free? Answer: Yes, at no additional cost according to AWS; running on hardware is billed separately."]},
    ],
    prepare: [
      { label: "Circuit model overview", href: "/learn/circuit-model-overview" },
      { label: "VQE and QAOA playground", href: "/vqe-qaoa-playground" },
      { label: "Pulse calibration lab", href: "/pulse-calibration-lab" },
      { label: "Vendor comparison", href: "/vendor-comparison" },
    ],
  },
  "pennylane-codebook": {
    checked: {
      url: "https://pennylane.ai/codebook",
      label: "PennyLane Codebook page",
      found: [
        "15 modules: PennyLane Fundamentals, Introduction to Quantum Computing, Single-Qubit Gates, Circuits with Many Qubits, Hamiltonian Time Evolution, Noisy Quantum Theory, Distance Measures, Quantum Error Correction, Basic Quantum Algorithms, Grover's Algorithm, Quantum Fourier Transform, Quantum Phase Estimation, Shor's Algorithm, Variational Quantum Algorithms and Hamiltonian Simulation.",
        "Each module mixes theory with hands-on coding exercises in PennyLane, an open-source quantum software platform.",
        "A Codebook Map suggests a path through the modules, and there is a forum for questions.",
      ],
      notFound: ["The page does not state a price, a level, or whether you must sign in to use the exercises."],
    },
    sections: [
      {
        h: "What the fifteen modules cover",
        p: [
          "The Codebook is Xanadu's interactive course built on PennyLane. Its fifteen modules run from PennyLane fundamentals and an introduction to quantum computing, through single-qubit gates and many-qubit circuits, to Hamiltonian time evolution, noise, distance measures between states, and error correction. The algorithm modules cover basic algorithms, Grover's algorithm, the quantum Fourier transform, phase estimation and Shor's algorithm, and the last two cover variational algorithms and Hamiltonian simulation.",
          "That is unusually wide for a free interactive course. The noise, distance measures and Hamiltonian modules are topics most beginner courses skip, and they are exactly what you need to read research papers.",
        ],
      },
      {
        h: "How it teaches",
        p: [
          "Each module explains an idea and then asks you to write a few lines of PennyLane code that pass a check. That keeps you writing code from the first module. PennyLane is a Python library, and its particular strength is differentiable circuits, which makes it the natural choice for variational algorithms and quantum machine learning.",
        ],
        list: [
          "Follow the Codebook Map rather than jumping around; later modules assume earlier ones.",
          "For the noise and distance modules, our quantum channels and density matrix labs show the same quantities.",
          "For Hamiltonian time evolution and simulation, our Hamiltonian simulation lab compares Trotter steps with the exact answer.",
          "For QFT, phase estimation and Shor, our QFT and Shor labs.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits learners who know some Python and want exercises with instant feedback across the whole subject, and anyone heading towards quantum machine learning. It gives no certificate that we could find on the page.",
        ],
      },
      {"h": "A worked example: a qubit evolving in time", "p": ["The Hamiltonian time evolution module starts from the idea that a Hamiltonian H makes a state evolve as e^{−iHt}. Take H = X and start in |0⟩. The state at time t is cos t |0⟩ − i sin t |1⟩, so the chance of measuring 1 is sin² t.", "At t = π/4 that chance is one half, and at t = π/2 the qubit has flipped to |1⟩. In PennyLane the same evolution is a rotation gate, which makes a good first exercise: build it, measure the probability at several times, and check it against sin² t. Our Hamiltonian simulation lab extends this to several qubits."]},
      {"h": "How it compares with similar courses", "p": ["The Codebook's nearest equivalents are the Microsoft Quantum Katas and IBM's course series. Like the katas, it checks your code automatically, but it uses Python and PennyLane rather than Q#, which most learners find easier to start with. Like IBM's series, it covers the whole subject from gates to Shor's algorithm, but in short coded exercises rather than long readings.", "Its range is wider than most free courses. Modules on noise, distance measures between states, Hamiltonian time evolution and Hamiltonian simulation are rarely found in beginner material, and they are the topics you need to read current papers. Only MIT's 8.370x covers noise and channels in similar depth, and that course has no code.", "If machine learning is your goal, the Codebook is the natural first stop, since PennyLane is built for differentiable circuits. If you want a job using IBM hardware, combine it with IBM's courses so that you also learn Qiskit."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["What is the chance of measuring 1 after evolving |0⟩ under H = X for time π/4? Answer: One half.", "What is a distance measure between states used for? Answer: To say how close a prepared state is to the intended one, for example with fidelity or trace distance.", "Why does PennyLane suit variational algorithms? Answer: It can compute gradients of circuit outputs with respect to their parameters.", "What is the Codebook Map? Answer: A suggested path through the modules."]},
    ],
    prepare: [
      { label: "Hamiltonian simulation lab", href: "/hamiltonian-simulation-lab" },
      { label: "Quantum channels lab", href: "/quantum-channels-lab" },
      { label: "Density matrix lab", href: "/density-matrix-lab" },
      { label: "QFT and phase estimation lab", href: "/qft-phase-estimation-lab" },
      { label: "Quantum machine learning introduction", href: "/learn/quantum-machine-learning-introduction" },
    ],
  },
  "qctrl-black-opal": {
    checked: {
      url: "https://q-ctrl.com/lp/black-opal/quantum-computing-beginners",
      label: "Q-CTRL Black Opal page",
      found: [
        "Black Opal is Q-CTRL's interactive online platform for learning quantum computing, with the tagline: go from zero background to programming real quantum computers.",
        "Ten modules, from superposition, qubits, measurement, circuits and entanglement to noise, quantum control, quantum speedup and programming real devices.",
        "Free to try; the full course needs a Pro subscription. Prices are not listed. Badges and certifications are offered.",
      ],
      notFound: ["The page gives no total length, only that you need minutes a day, and no Pro price."],
    },
    sections: [
      {
        h: "What Black Opal is",
        p: [
          "Black Opal is a learning platform from Q-CTRL, an Australian company whose main business is software that reduces errors on quantum hardware. That background shows in the course: alongside the usual qubits, gates, circuits and entanglement, its ten modules include noise and quantum control, topics most beginner courses leave out. Q-CTRL calls it a route from zero background to programming real quantum computers.",
          "The teaching is visual and interactive, with short tasks, proficiency challenges and badges. The page says you need only minutes a day.",
        ],
      },
      {
        h: "Free part and paid part",
        p: [
          "Part of the interactive content is free to try. The full course needs a Pro subscription, and the page does not list the price; businesses can ask for an enterprise plan. Try the free part first and see whether the visual style suits you before paying.",
        ],
        list: [
          "Alongside the early modules: our Bloch sphere tool and entanglement visualizer show the same pictures.",
          "For the noise and control modules: our quantum noise, decoherence and pulse calibration labs.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits visual learners with no background who want short daily sessions. Because of the noise and control modules, it also suits people curious about why real machines make errors. Programmers who want to write code from the start may prefer the PennyLane Codebook or IBM's courses.",
        ],
      },
      {"h": "A worked example: a pulse that is slightly too strong", "p": ["The control module is about the pulses that make gates. A pulse that flips a qubit from 0 to 1 must rotate it by exactly π. If the pulse is 1 percent too strong, the rotation is 1.01π, and the chance of ending in 1 is sin²(1.01π/2), about 0.99975.", "That error of about 2.5 × 10⁻⁴ is small, but it repeats on every gate and combines with other errors. Quantum control is the practice of designing pulses that are less sensitive to such mistakes. Our pulse calibration lab lets you mis-set a pulse and watch the error appear."]},
      {"h": "How it compares with similar courses", "p": ["Black Opal competes most directly with Brilliant: both teach beginners through short interactive tasks rather than video, and both charge a subscription for the full course. Brilliant has 157 exercises across five units and a unit on near-term algorithms. Black Opal has ten modules and spends more time on noise and quantum control, which reflects Q-CTRL's own work.", "Against free options, Quantum Country gives a deeper understanding of the basics without any payment, and IBM's Use a quantum computer today gets you running real circuits sooner. What Black Opal offers that they do not is the visual, game-like format and a path that ends with programming real hardware, all in one place.", "Our suggestion: use the free part of Black Opal to see whether the format works for you. If it does and you plan to use it daily for a few months, the subscription may be worth it. If you prefer reading, Quantum Country is the better free choice."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["What rotation does a perfect bit flip need? Answer: π.", "What is the error if a π pulse is 1 percent too strong? Answer: About 2.5 × 10⁻⁴.", "Is Black Opal free? Answer: Part of it is free to try; the full course needs a Pro subscription.", "Why does noise belong in a beginner course? Answer: Every real device is noisy, and understanding why helps you read results and claims sensibly."]},
    ],
    prepare: [
      { label: "Bloch sphere tool", href: "/bloch-sphere" },
      { label: "Entanglement visualizer", href: "/entanglement-visualizer" },
      { label: "Quantum noise lab", href: "/quantum-noise-lab" },
      { label: "Pulse calibration lab", href: "/pulse-calibration-lab" },
    ],
  },
  "uchicagox-intro-quantum-computing": {
    checked: {
      url: "https://www.edx.org/certificates/professional-certificate/uchicagox-introduction-to-quantum-computing",
      label: "edX professional certificate page",
      found: [
        "University of Chicago's Quantum Computing for Everyone professional certificate on edX: two courses, Introduction to Quantum Computing for Everyone and Introduction to Quantum Computing for Everyone 2.",
        "Self-paced, introductory, listed at 10 weeks and 3 months.",
        "Instructors: Diana Franklin, Jen Palmer and Kate Smith of the University of Chicago.",
        "Prerequisites: only algebra and programming.",
      ],
      notFound: ["The page did not show the price or weekly effort when we checked."],
    },
    sections: [
      {
        h: "What the programme is",
        p: [
          "The University of Chicago's programme is two linked edX courses, Introduction to Quantum Computing for Everyone parts 1 and 2, sold together as a professional certificate. It is self-paced and introductory, and the stated prerequisites are only algebra and programming. Diana Franklin, the lead instructor, is a computer scientist, and the programme approaches the subject from computing rather than physics.",
          "Low prerequisites do not mean shallow content. The courses take you from single qubits through multi-qubit circuits to algorithms, teaching the linear algebra you need along the way rather than assuming it.",
        ],
      },
      {
        h: "A plan for the ten weeks",
        list: [
          "Weeks 1 to 3: single qubits, gates and measurement. Our Bloch sphere tool helps here.",
          "Weeks 4 to 5: multiple qubits and entanglement, with our Kronecker products lesson and entanglement visualizer.",
          "Weeks 6 to 10 (part 2): algorithms, with our oracle algorithms lab and Grover builder.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits programmers and students who are put off by physics-first courses and want a university credential. It is a good choice for teachers too, since the authors work on quantum education. Check the edX page for the current price of the certificate before you commit; auditing individual courses is usually possible on edX.",
        ],
      },
      {"h": "A worked example: why simulation gets hard", "p": ["A course that comes from computer science naturally asks how much memory a quantum state needs. Three qubits need 8 complex amplitudes. Fifty qubits need 2^50, about 1.1 × 10¹⁵ amplitudes. At 16 bytes per amplitude, that is about 18 petabytes, more than the memory of almost any computer.", "This doubling with every qubit is why quantum computers are interesting and why classical simulation stops at around fifty qubits for general circuits. It is also why claims of quantum advantage are tested against clever classical methods that avoid storing the full state. Our random circuit sampling lab follows that contest."]},
      {"h": "How it compares with similar courses", "p": ["UChicago's programme sits between the short introductions and the rigorous university courses. It is longer than Fractal's eight-hour Coursera course or IBM's five-hour Use a quantum computer today, at about ten weeks, and it carries a university name on its certificate. It asks for less than MIT's 8.370x or IBM's Basics of Quantum Information, which expect comfortable linear algebra from the start.", "The closest match in approach is Berkeley's Quantum Mechanics and Quantum Computation, which also teaches computer science students through qubits rather than physics. Berkeley's course goes further into algorithms and complexity, but its last confirmed run was in 2020. UChicago's is self-paced and listed on edX now.", "If cost matters more than the credential, Quantum Country plus IBM's first two courses cover similar content for free. If you want the University of Chicago certificate, check the edX page for the current price, since it was not shown when we checked, and audit the first course before paying for both."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many amplitudes does a 10-qubit state have? Answer: 1,024.", "Roughly how much memory does a 50-qubit state vector take at 16 bytes per amplitude? Answer: About 18 petabytes.", "What are the stated prerequisites? Answer: Algebra and programming.", "How many courses are in the programme? Answer: Two."]},
    ],
    prepare: [
      { label: "Can you learn quantum computing without physics?", href: "/learn/can-you-learn-quantum-computing-without-physics" },
      { label: "Kronecker products by hand", href: "/learn/kronecker-products-by-hand" },
      { label: "Entanglement visualizer", href: "/entanglement-visualizer" },
      { label: "Oracle algorithms lab", href: "/oracle-algorithms-lab" },
    ],
  },
  "sutd-introduction-to-quantum-computing": {
    checked: {
      url: "https://www.sutd.edu.sg/course/introduction-to-quantum-computing",
      label: "SUTD short course page",
      found: [
        "A two-day short course, 9 am to 5 pm, for members of the public who want to understand what quantum computing is and how it is used.",
        "Topics: principles of quantum physics in computing, gates including Hadamard, Pauli and CNOT, how quantum algorithms differ from classical ones, hands-on circuits with IBM Q and Qiskit, and applications to optimisation and cryptography.",
        "Prerequisites: basic mathematics and some understanding of computer science.",
        "No course dates were available when we checked.",
      ],
      notFound: ["The fees and instructors are on separate tabs that we did not read; check them on SUTD's page."],
    },
    sections: [
      {
        h: "What two days cover",
        p: [
          "The Singapore University of Technology and Design runs this as a two-day, in-person short course for the public. In those two days it covers the principles of quantum physics used in computing, the basic gates (Hadamard, Pauli and CNOT), how quantum algorithms differ from classical ones, building circuits hands-on with IBM's tools and Qiskit, and applications in optimisation and cryptography.",
          "Two full days is enough to leave with a working mental model and a first circuit you built yourself, which is what an introduction should do.",
        ],
      },
      {
        h: "Practical points",
        list: [
          "No dates were open when we checked. Watch SUTD's page or contact the university.",
          "Singapore residents may be eligible for funding; the details are on the fees tab, which we did not check.",
          "Before the course: our lessons on the Hadamard gate, Pauli gates and CNOT will let you spend the two days on the hands-on part.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits professionals in Singapore who prefer a classroom and a fixed schedule to self-study. For learners elsewhere, the free online courses on this list cover the same topics.",
        ],
      },
      {"h": "A worked example: three gates that make a fourth", "p": ["The course introduces the Hadamard, Pauli and CNOT gates. A useful identity links them: a Hadamard, then a Z, then another Hadamard, equals an X. In matrix terms, HZH = X, because the Hadamard swaps the Z and X axes of the Bloch sphere.", "Identities like this are how circuits are simplified and how one set of gates is built from another. A CNOT with Hadamards on the target before and after becomes a controlled-Z, by the same rule. Try both in our Circuit Builder and confirm the outputs match for every input."]},
      {"h": "How it compares with similar courses", "p": ["Two days in a classroom is a different way to learn from the self-paced courses on this list, and it suits a different person. The closest online equivalent is IBM's Use a quantum computer today, about five hours and free, which also ends with circuits run on IBM hardware. What SUTD adds is a teacher in the room and two full days set aside, which for many working people is the only way the learning actually happens.", "Compared with SIT's Quantum Foundations and Algorithms, the other Singapore option, SUTD's course is much shorter and asks for less: basic mathematics and some computer science, against SIT's technical degree, linear algebra and Python. SIT goes further into algorithms and complexity over three months and 60 hours. A sensible order for a Singapore professional is SUTD first, to see whether the subject holds your interest, and SIT or the free IBM series afterwards for depth.", "If you cannot attend in person, the same ground is covered by Fractal's eight-hour Coursera course for the ideas and IBM's beginner course for the hands-on part, together about thirteen hours and free to audit."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["What is HZH? Answer: X.", "What does a CNOT become with Hadamards on its target before and after? Answer: A controlled-Z.", "How long is the course? Answer: Two days, 9 am to 5 pm.", "What are the prerequisites? Answer: Basic mathematics and some understanding of computer science."]},
    ],
    prepare: [
      { label: "The Hadamard gate", href: "/learn/the-hadamard-gate" },
      { label: "Pauli gates", href: "/learn/pauli-gates" },
      { label: "CNOT and controlled gates", href: "/learn/cnot-and-controlled-gates" },
      { label: "Circuit Builder", href: "/circuit-builder" },
    ],
  },
  "sit-quantum-foundations-algorithms": {
    checked: {
      url: "https://www.singaporetech.edu.sg/sitlearn/courses/infocomm-technology/quantum-foundations-algorithms",
      label: "SIT (SITLEARN) course page",
      found: [
        "Quantum Foundations and Algorithms at the Singapore Institute of Technology: 3 months, 60 learning hours (16 classroom, 12 live online, 28 self-paced, 4 online assessment).",
        "The 2026 run was 14 September to 10 December 2026; no upcoming runs were listed.",
        "Fees including GST: S$7,194 before funding; S$2,158.20 for Singapore citizens under 40 and PR or LTVP+ holders (70 percent funded); S$838.20 for citizens over 40 under the SkillsFuture Mid-Career Enhanced Subsidy (90 percent funded). Non-citizens are not eligible for funding.",
        "Prerequisites: a bachelor's degree in computing, engineering, physics, maths or similar; linear algebra, probability and complex numbers; basic Python. Students must also enrol in Quantum Computing Development: Laboratory and Industry Projects.",
        "A Certificate of Attainment needs 75 percent attendance and a pass in the online test.",
      ],
      notFound: ["The page does not name instructors."],
    },
    sections: [
      {
        h: "What the course covers",
        p: [
          "SIT's course covers the mathematical and physical foundations of quantum computing, qubits, gates and circuits, the Deutsch-Jozsa, Bernstein-Vazirani and Grover algorithms, how quantum and classical complexity compare, and applications in finance, optimisation, modelling and secure communication. It is taught over three months through a mix of classroom sessions at SIT's Punggol campus, live online sessions and self-paced work.",
          "It is designed as half of a pair. SIT requires students to enrol in Quantum Computing Development: Laboratory and Industry Projects at the same time, so budget for both.",
        ],
      },
      {
        h: "Cost and funding",
        p: [
          "The full fee is S$7,194 including GST. Singapore funding brings it down sharply: S$2,158.20 for citizens under 40 and permanent residents, and S$838.20 for citizens over 40 under SkillsFuture's mid-career subsidy. Non-citizens pay the full fee. For learners outside Singapore that makes it one of the most expensive options on this list, and the free courses here cover the same algorithms.",
        ],
        list: [
          "Before you apply: our linear algebra and probability lessons match the stated prerequisites.",
          "During the algorithms weeks: our oracle algorithms lab and Grover builder.",
          "For the finance and optimisation applications: our portfolio optimization and max-cut labs.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "It suits Singapore citizens and residents with a technical degree who want a funded, classroom-based course with industry projects. No new run was listed when we checked.",
        ],
      },
      {"h": "A worked example: Grover against a million items", "p": ["The course compares quantum and classical complexity, and Grover's search is the standard example. To find one marked item among a million by checking items one by one, you need 500,000 checks on average. Grover's algorithm needs about π/4 × √1,000,000, roughly 785 iterations.", "That is a large saving on paper, but each iteration must evaluate the whole checking function as a quantum circuit, on hardware far slower and noisier than a classical processor. Whether the saving is real depends on the problem, which is the kind of judgement the applications part of the course asks you to make. Our Grover attack lab works through this for breaking keys."]},
      {"h": "How it compares with similar courses", "p": ["SIT's course covers the same algorithms as many free courses: Deutsch-Jozsa, Bernstein-Vazirani and Grover, which NPTEL's IIT Madras course also covers in one week with Qiskit. What SIT adds is classroom teaching, a companion lab and industry projects course, and an applications part on finance, optimisation and modelling.", "Against SUTD's two-day course, SIT's is a serious commitment of three months and 60 hours, aimed at graduates. Against IBM's free series, it is more structured and has teachers, but the algorithms content is similar.", "For a Singapore citizen who qualifies for 90 percent funding, S$838.20 for 60 hours of teaching plus projects is reasonable value. For anyone paying the full S$7,194, the free courses on this list teach the same algorithms, and the money is better spent on time."]},
      {"h": "Check yourself", "p": ["Try these after the matching part of the course. The answers follow each question."], "list": ["How many Grover iterations for one item among a million? Answer: About 785.", "How many classical checks on average? Answer: 500,000.", "What is the fee for Singapore citizens over 40 under SkillsFuture? Answer: S$838.20.", "Which other course must be taken at the same time? Answer: Quantum Computing Development: Laboratory and Industry Projects."]},
    ],
    prepare: [
      { label: "Linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
      { label: "Probability for quantum computing", href: "/learn/probability-and-random-variables-for-quantum-computing" },
      { label: "Grover builder", href: "/grovers-builder" },
      { label: "Portfolio optimization lab", href: "/portfolio-optimization-lab" },
    ],
  },
};

export function getCourseGuide(slug: string): CourseGuide | undefined {
  return courseGuides[slug];
}
