import type { LearningPathData } from "../learningPathTypes";
import { lesson, page } from "../learningPathHelpers";

export const interview: LearningPathData = {
  id: "interview",
  title: "Interview and Exam Prep",
  icon: "🎯",
  short: "Revise the whole subject for an interview, exam or certification: core lessons, question banks by topic, calculation practice and clear answers on hype.",
  metaTitle: "Quantum Computing Interview and Exam Prep Path: Revision Plan with Question Banks",
  metaDescription:
    "A revision path for quantum computing interviews, exams and certifications: the core lessons to revisit, the twelve question topics, calculations to practise by hand, how to answer hype and advantage questions, with 2-week and 4-week plans.",
  description:
    "A structured revision route for anyone with a quantum computing interview, exam or certification coming up. It sends you to the lessons that answer each kind of question, then to the question banks, then to calculation practice.",
  difficulty: "Intermediate",
  outcome:
    "You can answer fundamentals, gates, entanglement, algorithms, error-correction, hardware, cryptography and complexity questions out loud with correct numbers, do the standard by-hand calculations, and give measured answers about advantage and hype.",
  intro: [
    "Interview and exam questions in quantum computing come in a few predictable shapes. Some ask for a definition (‘what is a qubit?’), some for a short calculation (‘what is the state after H then Z then H?’), some for a comparison (‘superconducting versus trapped-ion’), and some test judgment (‘is this advantage claim convincing?’). Revision works best when it is organised by shape, not by lesson order.",
    "This path assumes you have already met the material, at least once. It does not teach from the beginning; it sends you to the right lesson when a topic is weak, then to the matching question bank on the site, then to calculation practice. If you are new to the subject, take the software engineer or academic research path first.",
    "The path is built around one habit: say the answer out loud before you read the model answer. Interviews reward fluent explanations with the right number in them, and fluency comes from speaking, not rereading.",
  ],
  fits: [
    "You have an interview for a quantum software, research or industry role.",
    "You are preparing for a university exam or a certification.",
    "You have studied some of the material and want to find and close gaps.",
    "You want practice in giving short, accurate answers under time pressure.",
  ],
  notFor: [
    "You are starting from nothing. The software engineer or curious generalist path teaches from the ground up.",
    "You want a career plan by country, with programmes and funding. See the country tracks.",
  ],
  selfCheck: [
    "Without notes, can you state what a unitary matrix preserves, and why that matters?",
    "Can you write the Bell state, and the circuit that makes it?",
    "Can you say how many iterations Grover’s algorithm needs for N = 1,024, roughly?",
    "Can you name two physical platforms for qubits and one strength and one weakness of each?",
    "Can you give a two-sentence answer to ‘Will quantum computers break encryption?’",
  ],
  stages: [
    {
      title: "Diagnose and refresh the core",
      goal: "Find your weak topics quickly, then refresh the lessons that cover them. Start with the problem set so that the weak areas appear before you spend time on strong ones.",
      steps: [
        lesson("practice-problem-set", {
          why: "Thirty-six problems across the whole course. Doing them first shows which areas to revise, and it is the cheapest diagnostic available.",
          focus: [
            "Attempt each group without notes and time yourself.",
            "Mark every problem you could not finish in two minutes.",
          ],
          check: "Which two groups of problems cost you the most points, and which lessons do they map to?",
        }, 30),
        lesson("the-math-of-a-qubit", {
          why: "Qubit state, Bloch sphere and measurement probabilities appear in almost every interview, often as the first technical question.",
          focus: [
            "Writing any state as cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩.",
            "The six standard states and where they sit on the sphere.",
            "Computing a probability from the geometry.",
          ],
          check: "A qubit is in the state (|0⟩ + i|1⟩)/√2. Give its Bloch coordinates and the probability of measuring 1 in the X basis.",
        }),
        lesson("quantum-gates", {
          why: "Gate identities and matrix questions are staples. This lesson has the identities with verification and the universality results.",
          focus: [
            "The matrices of X, Y, Z, H, S, T and CNOT.",
            "Identities such as HZH = X and the decomposition of a SWAP into three CNOTs.",
            "What universality means.",
          ],
          check: "Why is the set {H, T, CNOT} sufficient to approximate any gate, and what is the cost of the approximation?",
        }),
        lesson("reading-a-quantum-circuit-diagram", {
          why: "A common whiteboard task is to read a diagram and give the output. Order and conventions are where points are lost.",
          focus: [
            "Time runs left to right.",
            "The difference between Qiskit’s bit order and the usual textbook order.",
            "Turning a circuit into a truth table.",
          ],
          check: "Write the output distribution of H on q0, then CNOT(q0, q1), then X on q1.",
        }),
      ],
      milestone: "You have a ranked list of weak topics, and the basics of states, gates and diagrams are fresh.",
    },
    {
      title: "Core topic question banks, part one: states, circuits and entanglement",
      goal: "Work through the first three question banks, answering aloud before reading the model answers.",
      steps: [
        page("/interview-questions/fundamentals", "Qubits, superposition and measurement: questions", "reference", "Question bank", 30, {
          why: "The questions every interview starts with. A weak start sets the tone for the rest.",
          focus: [
            "A crisp definition of a qubit, and what measurement does.",
            "Talking about probability amplitudes without confusing them with probabilities.",
          ],
          check: "Answer the first five questions aloud in under two minutes each. Which ones tripped you?",
        }),
        page("/interview-questions/gates-and-circuits", "Gates and circuits: questions", "reference", "Question bank", 30, {
          why: "Short matrix and circuit questions. Speed and accuracy matter.",
          focus: [
            "Universality, decompositions and reading diagrams.",
            "Writing a matrix from memory.",
          ],
          check: "Without notes, write the matrices of H and CNOT and compute H applied to |1⟩.",
        }),
        page("/interview-questions/entanglement-and-nonlocality", "Entanglement, Bell tests and communication: questions", "reference", "Question bank", 30, {
          why: "Interviewers use entanglement to test whether you understand what it does not do.",
          focus: [
            "Why entanglement cannot send messages.",
            "CHSH values, teleportation and superdense coding.",
          ],
          check: "State the CHSH bound for local models and the quantum maximum, and say what a measured value of 2.4 would mean.",
        }),
        lesson("entanglement", {
          why: "Return to the lesson for any question you missed. The worked CHSH and Bell-state calculations are the ones interviewers ask for.",
          focus: [
            "The H plus CNOT circuit for the four Bell states.",
            "The CHSH numbers.",
          ],
          check: "Which of the four Bell states is created when you apply X before the H on the first qubit?",
        }),
        lesson("quantum-teleportation-lesson", {
          why: "A favourite multi-step question: describe the protocol and say what is classical and what is quantum.",
          focus: [
            "The four outcomes and the correction for each.",
            "Why the two classical bits are needed and why teleportation is not faster than light.",
          ],
          check: "How many classical bits does teleportation need, and what happens to Bob’s qubit before they arrive?",
        }),
      ],
      milestone: "You can answer the three core banks aloud and recover from a missed question by pointing to the underlying idea.",
    },
    {
      title: "Question banks, part two: algorithms, errors and hardware",
      goal: "Cover the technical heart of most interviews: algorithms with correct speed-ups, error correction, and hardware numbers.",
      steps: [
        page("/interview-questions/quantum-algorithms", "Quantum algorithms: questions", "reference", "Question bank", 30, {
          why: "Almost every interview includes Grover and Shor, and often asks you to state the speed-up carefully.",
          focus: [
            "The speed-up of each algorithm and whether it is proven.",
            "Phase kickback and phase estimation at the level of a sketch.",
          ],
          check: "Why is Grover’s speed-up quadratic and Shor’s superpolynomial, and what does each assume?",
        }),
        lesson("grovers-algorithm", {
          why: "The calculation questions here are standard: the number of iterations and the success probability.",
          focus: [
            "The formula for success probability after j iterations.",
            "The optimal number of iterations and overshoot.",
          ],
          check: "For N = 1,024, how many iterations, and what happens if you use 40 instead?",
        }),
        lesson("shors-algorithm", {
          why: "Interviewers ask you to walk through factoring 15 or 21 and to explain which step is quantum.",
          focus: [
            "Order finding and how the factors follow.",
            "Which steps are quantum and which are classical.",
          ],
          check: "Walk through factoring 15 with a = 7 and say which step uses the quantum computer.",
        }),
        lesson("quantum-algorithm-design-patterns", {
          why: "Naming the pattern behind an algorithm is a strong way to answer an ‘explain how’ question.",
          focus: [
            "Phase kickback, interference and amplitude amplification.",
            "The pattern-selection table.",
          ],
          check: "Name the pattern behind Grover, and the two behind Shor.",
        }),
        page("/interview-questions/variational-and-optimisation", "Variational algorithms, VQE and QAOA: questions", "reference", "Question bank", 25, {
          why: "A common area for roles on near-term hardware. Interviewers look for honest answers on advantage.",
          focus: [
            "How the hybrid loop works, and what an ansatz is.",
            "Barren plateaus, and what is and is not known about advantage.",
          ],
          check: "Describe a VQE iteration in four steps, and say what you would answer if asked whether VQE is faster than classical methods.",
        }),
        page("/interview-questions/error-correction", "Quantum error correction: questions", "reference", "Question bank", 25, {
          why: "Interviews at hardware companies spend a lot of time here.",
          focus: [
            "The repetition code, the surface code and the threshold.",
            "Google’s below-threshold result and what it showed.",
          ],
          check: "Explain why measuring a syndrome does not collapse the encoded information.",
        }),
        lesson("quantum-error-correction", {
          why: "Revisit this if the bank exposed gaps. It derives the numbers interviewers like: the 2d² − 1 qubit count and the failure rate of the three-qubit code.",
          focus: [
            "The syndrome table for the three-qubit code.",
            "The Λ scaling law.",
          ],
          check: "At physical error p = 0.1, what is the logical error rate of the three-qubit majority code?",
        }),
        page("/interview-questions/noise-and-hardware", "Noise, decoherence and hardware: questions", "reference", "Question bank", 30, {
          why: "Compare platforms honestly, with numbers. A candidate who can only recite qubit counts loses points.",
          focus: [
            "T₁, T₂ and fidelity.",
            "Strengths and weaknesses of each platform.",
          ],
          check: "Give one strength and one weakness for each of superconducting, trapped-ion and neutral-atom platforms.",
        }),
      ],
      milestone: "You can state each algorithm’s speed-up and assumptions, explain error correction clearly, and discuss hardware with numbers.",
    },
    {
      title: "Cryptography, complexity, maths and software",
      goal: "Cover the remaining banks, then practise the calculation and coding questions that interviewers use as filters.",
      steps: [
        page("/interview-questions/cryptography-and-pqc", "Quantum cryptography and post-quantum security: questions", "reference", "Question bank", 25, {
          why: "A topic where precision matters: what Shor breaks and what it does not.",
          focus: [
            "BB84 and what QKD does and does not provide.",
            "NIST standards and migration planning.",
          ],
          check: "Answer ‘Will quantum computers break encryption?’ in two accurate sentences.",
        }),
        page("/interview-questions/complexity-and-advantage", "Complexity theory and quantum advantage: questions", "reference", "Question bank", 30, {
          why: "The place where overclaiming is punished. Measured answers score well.",
          focus: [
            "BQP, NP and oracles.",
            "How to discuss advantage claims without overstating.",
          ],
          check: "What would you say if asked whether quantum computers can solve NP-complete problems efficiently?",
        }),
        lesson("quantum-complexity-theory", {
          why: "Revisit it if the bank was hard. The scale for how much to trust an advantage claim gives you a framework for answers.",
          focus: [
            "The containment chain and what it implies.",
            "Oracle separations as evidence, not proof.",
          ],
          check: "Why is factoring in BQP but not believed to be NP-complete?",
        }),
        page("/interview-questions/math-and-linear-algebra", "Maths and linear algebra: questions", "reference", "Question bank", 30, {
          why: "Short hand calculations that interviewers use as filters.",
          focus: [
            "Tensor products, eigenvalues, and unitary and Hermitian checks.",
          ],
          check: "Compute the eigenvalues of the Pauli X matrix and say what the eigenvectors are.",
        }),
        page("/interview-questions/software-and-coding", "Quantum software and coding: questions", "reference", "Question bank", 30, {
          why: "Framework, transpilation and short coding tasks, including the bit-order traps.",
          focus: [
            "Transpilation and why circuits get longer.",
            "Reading Qiskit bitstrings.",
          ],
          check: "A Qiskit result shows ‘01’. Which qubit is 1?",
        }),
        lesson("your-first-qiskit-circuit", {
          why: "If the coding bank was hard, rebuild the basics: a circuit, the Sampler, counts and bit order.",
          focus: [
            "Running a circuit and reading counts.",
            "How many shots for a given precision.",
          ],
          check: "How many shots to estimate a probability near 0.5 to within ±0.01 at one standard deviation?",
        }),
        lesson("quantum-computing-careers-and-salary", {
          why: "Roles, degree requirements, demand data and salary estimates with their limits, plus the national mission in India.",
          focus: [
            "The main roles.",
            "What degree each usually needs.",
            "How reliable the salary figures are.",
          ],
          check: "Which role best matches your background, and what is the first gap to close?",
        }),
        page("/interview-questions/careers-and-behavioural", "Careers, industry and behavioural: questions", "reference", "Question bank", 25, {
          why: "The non-technical questions: why quantum, how to discuss hype, and what to ask the interviewer.",
          focus: [
            "A short, honest answer to ‘why quantum?’.",
            "A project story with a result and an honest limitation.",
          ],
          check: "Write your own 60-second answer to ‘why do you want to work in quantum computing?’.",
        }),
      ],
      milestone: "You have covered all twelve topics and can do the usual calculations by hand.",
    },
    {
      title: "Rehearse",
      goal: "Convert knowledge into delivery. Practise under time pressure and repeat the problem set to measure improvement.",
      steps: [
        lesson("practice-set-foundations-math-qubits-gates", {
          why: "Fourteen solved problems on states, gates and Bell states. Use it to test the basics before moving to harder sets.",
          focus: [
            "States and measurement probabilities.",
            "Gate products.",
            "Bell states.",
          ],
          check: "Which problem in the set did you get wrong first time, and why?",
        }),
        lesson("practice-set-algorithms", {
          why: "Sixteen solved problems on Grover, the QFT, phase estimation, Shor, VQE and QAOA. It shows whether the algorithm lessons have stuck.",
          focus: [
            "Grover iteration counts.",
            "Phase estimation outputs.",
            "Variational methods.",
          ],
          check: "Which algorithm problems took longest, and which lesson should you reread?",
        }),
        lesson("practice-set-hardware-physics-qiskit", {
          why: "Thirteen solved problems on Qiskit output, shot noise, error correction and purity. It links the software and hardware lessons.",
          focus: [
            "Reading Qiskit counts and bit order.",
            "Shot noise.",
            "Error correction and purity.",
          ],
          check: "Why does the number of shots limit the precision of an estimated probability?",
        }),
        lesson("practice-problem-set", {
          why: "Repeat the diagnostic from the start of the path. The change in your score shows what the revision achieved.",
          focus: [
            "Time yourself again.",
            "Compare with your first attempt.",
          ],
          check: "How many more problems did you solve correctly than the first time, and which group is still weakest?",
        }, 20),
        page("/daily-challenge", "Daily Quantum Challenge", "tool", "Interactive tool", 10, {
          why: "A daily puzzle keeps the gate and algorithm vocabulary fresh until the day.",
          focus: [
            "Gate sequences and algorithm matching.",
          ],
          check: "Did you get today’s answer without hints?",
        }),
        page("/learn/quiz-hub", "Quiz Hub", "tool", "Interactive tool", 20, {
          why: "Short multiple-choice quizzes tied to each lesson, useful for exam-style recall.",
          focus: [
            "Take the quizzes for your weakest lessons first.",
          ],
          check: "Which quiz sections do you still score below 80% on?",
        }),
        page("/certification", "Quantum Computing Certification", "reference", "Reference", 15, {
          why: "If your goal is a certificate, this page lays out the options so you can aim your revision.",
          focus: [
            "The topics and formats of the certifications listed.",
          ],
          check: "Which certification fits your goal, and which of its topics are you weakest on?",
        }),
      ],
      milestone: "Your second problem-set score is higher than your first, and you have rehearsed answers aloud.",
    },
  ],
  paces: [
    {
      name: "Two-week sprint, about two hours a day",
      summary: "For an interview in two weeks. Revises everything once, with the weak topics twice.",
      weeks: [
        { label: "Days 1–2", tasks: "Stage 1. Do the problem set cold and note the weakest groups." },
        { label: "Days 3–5", tasks: "Stage 2. Banks on fundamentals, gates and entanglement, answered aloud." },
        { label: "Days 6–9", tasks: "Stage 3. Algorithms, variational, error correction and hardware banks." },
        { label: "Days 10–12", tasks: "Stage 4. Cryptography, complexity, maths, software and behavioural banks." },
        { label: "Days 13–14", tasks: "Stage 5. Repeat the problem set, then rehearse your 60-second answers." },
      ],
    },
    {
      name: "Four-week plan, about one hour a day",
      summary: "For exams and certifications, or for a gentler interview schedule.",
      weeks: [
        { label: "Week 1", tasks: "Stage 1 and the first two banks of stage 2." },
        { label: "Week 2", tasks: "Rest of stage 2 and the first half of stage 3." },
        { label: "Week 3", tasks: "Rest of stage 3 and half of stage 4." },
        { label: "Week 4", tasks: "Rest of stage 4, then stage 5." },
      ],
    },
  ],
  pitfalls: [
    "Reading model answers without answering first. Recognition feels like knowledge, and it fails in an interview.",
    "Giving qubit counts as the measure of progress. Error rates and error correction matter at least as much.",
    "Overclaiming about advantage. Interviewers push on this; measured answers with the assumptions stated score better.",
    "Mixing up bit orders in code questions. Always say which convention you are using.",
    "Revising only favourite topics. The diagnostic at the start of the path exists to prevent that.",
  ],
  afterwards: [
    { href: "/jobs", label: "Quantum jobs", why: "Browse current roles to see which topics employers emphasise." },
    { href: "/salary", label: "Salary data", why: "Context for negotiation." },
    { href: "/learning-paths/qse", label: "Software Engineer path", why: "If the coding questions showed gaps in your practical skills." },
    { href: "/tracks", label: "Country tracks", why: "Programmes, funding and careers by country." },
  ],
  faq: [
    { q: "Is this path enough to pass a quantum interview?", a: "It organises revision across the topics interviewers commonly cover. The result depends on how well you know the material, so use the problem-set diagnostic honestly and revisit the lessons where it points." },
    { q: "How many questions are in the banks?", a: "The twelve topic banks hold between eleven and fifteen questions each, with model answers, follow-up questions and common mistakes." },
    { q: "Do I need to code?", a: "For software roles yes. The coding bank and the Qiskit lesson cover the usual tasks. For research roles, calculations by hand matter more." },
    { q: "Does this cover certification exams?", a: "It covers the underlying knowledge. The certification page describes the available exams, and you should check each exam’s own syllabus." },
  ],
};
