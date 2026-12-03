import type { LearningPathData } from "../learningPathTypes";
import { lesson, page } from "../learningPathHelpers";

export const qse: LearningPathData = {
  id: "qse",
  title: "Become a Quantum Software Engineer",
  icon: "💻",
  short: "From zero to writing, reading and debugging real quantum circuits in Qiskit, with the algorithms and hardware limits behind the code.",
  metaTitle: "Quantum Software Engineer Learning Path: From First Qubit to Real Hardware Runs",
  metaDescription:
    "A four-stage path for becoming a quantum software engineer: mental model, math and gates, Qiskit circuits, algorithms and real hardware. Every step has a reason, a focus list and a self-check, with 3-week and 6-week plans.",
  description:
    "A staged route from no background to writing quantum circuits in Qiskit, reading other people’s diagrams, understanding the algorithms behind the code, and knowing what changes when a circuit meets real, noisy hardware.",
  difficulty: "Beginner to intermediate",
  outcome:
    "You can write, run and debug small circuits in a simulator, explain why a result looks the way it does, run a circuit on real hardware with realistic expectations, and answer entry-level technical questions about gates, Grover’s algorithm and noise.",
  intro: [
    "Quantum software engineering is mostly classical software engineering with an unusual kind of subroutine. You describe a circuit, run it many times, collect counts, and reason about statistics. The difficulty is that the subroutine does not behave like ordinary code: its outputs are probabilistic, its intermediate state cannot be printed, and small differences in bit order or gate choice change the answer silently.",
    "This path is built around that fact. The first stage gives you an accurate mental model, so that you do not carry the ‘it tries every answer at once’ myth into your code. The second stage gives you just enough linear algebra and gate knowledge to predict what a circuit will do before you run it. The third stage is where you write code. The fourth connects your circuits to algorithms and to real devices, where noise and transpilation change the picture.",
    "The order matters. Learners who go straight to a framework tutorial often copy circuits that work without being able to say why, and then cannot debug the first one that does not. Every step below has a check question for exactly that reason: if you can answer it, you can predict a circuit, and prediction is the skill that makes debugging possible.",
  ],
  fits: [
    "You can already program in some language, even at a beginner level, and want to add quantum computing to your skills.",
    "You want to run real circuits and understand the results, not only read about them.",
    "You are preparing for entry-level quantum software, developer-relations or applied-research roles.",
    "You are comfortable with high-school algebra and willing to learn complex numbers and matrices as you go.",
  ],
  notFor: [
    "You do not write code at all and want only the ideas. The curious generalist path covers them without a framework.",
    "You want rigorous proofs and the theory of complexity classes. The academic research path goes further into the mathematics.",
    "You mainly care about the encryption threat. The cryptography path gets there faster.",
  ],
  selfCheck: [
    "Can you multiply two 2 × 2 matrices by hand, and do you know what a complex number’s magnitude is?",
    "Can you write a loop and a function in Python, or another language, without looking anything up?",
    "If a coin is fair, what is the chance of exactly 5 heads in 10 flips, roughly? Do you know why the answer is not 50%?",
    "Have you ever seen a circuit diagram with horizontal wires and boxes on them? Do you know which direction time runs?",
    "Can you say in one sentence what is wrong with ‘a qubit is both 0 and 1 at the same time’?",
  ],
  stages: [
    {
      title: "Build the right mental model",
      goal: "Learn what a quantum computer actually does, what a qubit is, and how a qubit differs from a bit, so that your later code rests on accurate ideas rather than slogans.",
      steps: [
        lesson("what-is-quantum-computing", {
          why: "It gives a precise definition and a checklist for judging claims. Everything later assumes you know the three steps of prepare, evolve and measure.",
          focus: [
            "The precise definition, and the list of what quantum computing is not.",
            "Why ‘trying all answers at once’ is wrong, and how interference replaces it.",
            "The checklist for judging a claim; you will reuse it in the algorithms stage.",
          ],
          check: "In two sentences, explain why a quantum computer is not simply a very fast classical one that tries every answer in parallel.",
        }),
        lesson("what-is-a-qubit", {
          why: "Code manipulates qubits through gates and measurements. You need to know what a state vector means before a gate matrix makes sense.",
          focus: [
            "The state vector and what the two amplitudes mean.",
            "The worked measurement probability calculation, which you will repeat in code later.",
            "T1 and T2, because they set how long a circuit can run on real hardware.",
          ],
          check: "A qubit has amplitudes 0.6 and 0.8. What is the probability of measuring 1, and does it matter that the amplitudes could be complex?",
        }),
        lesson("bit-vs-qubit", {
          why: "It corrects the most common wrong idea, that n qubits hold 2ⁿ numbers you can read out. The Holevo bound and the probabilistic-bit comparison show what is really different.",
          focus: [
            "The probabilistic bit versus qubit comparison with the two-step coin example.",
            "The Holevo bound: n qubits deliver at most n classical bits.",
            "The vocabulary of supremacy, advantage and utility.",
          ],
          check: "Why does a large state space not, by itself, make a quantum computer powerful?",
        }),
      ],
      milestone: "You can describe prepare, evolve and measure, give the probability of a measurement from an amplitude, and explain why exponential state space is not exponential readout.",
    },
    {
      title: "Just enough math and gates",
      goal: "Acquire the small amount of linear algebra that lets you predict a circuit’s output by hand, and learn the gates you will use in every program.",
      steps: [
        lesson("linear-algebra-for-quantum-computing", {
          why: "Gates are unitary matrices and states are vectors. Without this lesson the gate lesson is a table to memorise instead of something you can compute.",
          focus: [
            "Complex numbers as magnitude and phase; phase is where interference comes from.",
            "Dirac notation and the inner product, which you will meet in every Qiskit docs page.",
            "How to check that a matrix is unitary.",
          ],
          check: "Is the matrix with rows (1, 1) and (1, −1) unitary as written? What factor makes it so?",
        }, 10),
        lesson("superposition", {
          why: "Superposition is the first resource every circuit uses. The Hadamard sandwich and the interferometer example show how it becomes a measurable effect.",
          focus: [
            "A superposition versus a classical mixture, and how to test the difference.",
            "How n Hadamard gates create a uniform superposition, and what that does not give you.",
            "The four-item Grover search worked by hand; it previews the algorithms stage.",
          ],
          check: "After H on |0⟩ and then H again, what do you measure, and what does that tell you about the difference between a superposition and a mixture?",
        }),
        lesson("entanglement", {
          why: "Almost every interesting circuit creates entanglement with H and CNOT. You need to recognise a Bell state, and know what entanglement can and cannot do.",
          focus: [
            "The H plus CNOT circuit that makes the four Bell states.",
            "Why correlations are present in every basis yet cannot send a message.",
            "The CHSH numbers, 2 for local models against 2√2 for quantum mechanics.",
          ],
          check: "What are the possible outcomes, and their probabilities, when you measure both qubits of (|00⟩ + |11⟩)/√2?",
        }),
        lesson("quantum-gates", {
          why: "This is the working vocabulary of the whole path: X, Y, Z, H, S, T, rotations, CNOT, CZ, SWAP and Toffoli, plus the identities that let you rewrite circuits.",
          focus: [
            "The matrix and geometric meaning of each single-qubit gate.",
            "Circuit identities with verification, such as HZH = X.",
            "Native gate sets, because a compiler will translate your gates on real devices.",
          ],
          check: "Without running anything, what does H then Z then H do to |0⟩, and which single gate is it equivalent to?",
        }),
        page("/bloch-sphere", "Bloch Sphere Lab", "lab", "Interactive lab", 15, {
          why: "Single-qubit gates are rotations. Watching a state move on the sphere builds the intuition that matrices alone do not.",
          focus: [
            "Apply H, S and T in different orders and predict where the state lands.",
            "Notice which gates change probabilities and which change only phase.",
          ],
          check: "Which gate sequence takes |0⟩ to |+i⟩ on the sphere, and why can it not be told apart from |+⟩ by a plain Z measurement?",
        }),
      ],
      milestone: "You can hand-compute the output of a two-gate, two-qubit circuit and name the gates that produce a Bell state.",
    },
    {
      title: "Read circuits and write code",
      goal: "Turn your hand calculations into code. Learn to read diagrams, choose a toolkit, run your first Qiskit circuit and avoid the classic traps.",
      steps: [
        lesson("reading-a-quantum-circuit-diagram", {
          why: "Before you write circuits you must read them accurately, including the bit-order convention that trips up almost everyone.",
          focus: [
            "Time runs left to right; the first gate drawn acts first.",
            "How Qiskit’s qubit order differs from many textbooks.",
            "Counting depth and two-qubit gates, the numbers that matter on hardware.",
          ],
          check: "A diagram has H on qubit 0 and a CNOT with control 0 and target 1. Write the truth table of its output.",
        }),
        lesson("choosing-your-first-quantum-framework", {
          why: "It lets you pick a toolkit on purpose. The lesson is honest that the differences between frameworks, such as bit order, can silently change results.",
          focus: [
            "Which layers belong to the framework and which are separate.",
            "The same circuit in Qiskit, Cirq, PennyLane, Braket and Q#.",
            "The decision guide by goal and the first-month plan.",
          ],
          check: "If you switch from one framework to another, name two things that could change your results without raising an error.",
        }),
        lesson("your-first-qiskit-circuit", {
          why: "This is the first step where you write code. It uses the current primitives, so tutorials from older Qiskit versions will not trip you up.",
          focus: [
            "The Sampler and the Estimator, and when to use each.",
            "Shot noise: how many shots you need for a given precision.",
            "Why bitstrings print backwards, and how to read them.",
          ],
          check: "You ran a circuit with 1,000 shots and got 540 ones. Is that consistent with a true probability of 0.5? Roughly how far off is typical?",
        }),
        page("/circuit-builder", "Circuit Builder", "tool", "Interactive tool", 20, {
          why: "A drag-and-drop simulator gives instant feedback while you test the predictions you made by hand, without any setup.",
          focus: [
            "Build the Bell state and GHZ state and compare the counts with your prediction.",
            "Break your own circuit on purpose and see what the output does.",
          ],
          check: "Can you build a three-qubit circuit whose only two outcomes are 000 and 111? Which gates did you use?",
        }),
        lesson("common-beginner-mistakes", {
          why: "Now that you have written a circuit, this lesson names the errors you are about to make, including measuring too early and trying to copy a qubit with a CNOT.",
          focus: [
            "How to separate a real bug from ordinary noise.",
            "Why a CNOT cannot clone a qubit.",
            "A quick calculation to judge claims of speed-up.",
          ],
          check: "Your Bell-state test gives 49% ‘00’, 48% ‘11’ and 3% other outcomes on a simulator. Is that a bug? What if it came from hardware?",
        }),
      ],
      milestone: "You can write a Bell-state and GHZ circuit in Qiskit, predict the counts, and read the bitstrings in the right order.",
    },
    {
      title: "Algorithms and real hardware",
      goal: "Connect your circuits to the algorithms they implement and to the machines that run them, with an honest view of noise, mitigation and limits.",
      steps: [
        lesson("quantum-algorithms", {
          why: "It gives the map: which algorithms exist, which speed-ups are proven or only believed, and the difference between a query speed-up and an end-to-end speed-up.",
          focus: [
            "The table of algorithm families and the size of the speed-up for each.",
            "Deutsch–Jozsa and Simon’s problem worked by hand.",
            "The caveats attached to HHL-type linear-algebra speed-ups.",
          ],
          check: "Why is a speed-up in the number of oracle queries not automatically a speed-up on a real problem?",
        }),
        lesson("grovers-algorithm", {
          why: "Grover’s search is small enough to build completely, and it teaches the rotation picture that appears in many other algorithms.",
          focus: [
            "The success probability formula and the optimal number of iterations.",
            "Overshoot: why more iterations can lower the success probability.",
            "How the circuit is built from a phase oracle and a multi-controlled phase.",
          ],
          check: "For N = 64 with one marked item, how many iterations do you use, and what is the success probability?",
        }),
        page("/grovers-builder", "Grover Builder", "lab", "Interactive lab", 15, {
          why: "Step through the iterations and watch the marked amplitude grow and then shrink. It makes the overshoot result visible.",
          focus: [
            "Change the number of marked items and see how the best iteration count changes.",
            "Run one iteration too many and compare.",
          ],
          check: "What happens to the best number of iterations if there are four marked items instead of one?",
        }),
        lesson("quantum-algorithm-design-patterns", {
          why: "After a few algorithms, the recurring parts become visible: oracles, phase kickback, interference, amplitude amplification, phase estimation and variational loops.",
          focus: [
            "The Hadamard sandwich and the Deutsch–Jozsa example.",
            "Phase kickback, which makes oracles work.",
            "The decision table that matches a problem to a pattern.",
          ],
          check: "Which pattern is Grover’s search, and which two patterns together make Shor’s algorithm?",
        }),
        lesson("cirq-and-pennylane-introduction", {
          why: "Takes a Qiskit user to the two other major frameworks, with the bit-order trap and parameter-shift gradients worked by hand.",
          focus: [
            "How the frameworks differ.",
            "The bit-order trap.",
            "When to use each.",
          ],
          check: "When would you choose PennyLane over Qiskit?",
        }),
        lesson("from-simulator-to-real-hardware", {
          why: "A circuit that is perfect on a simulator meets transpilation, noise and queues on a device. This lesson prepares you for your first hardware run.",
          focus: [
            "What transpilation does and why the circuit gets longer.",
            "How to estimate the noise you should expect before you run.",
            "The checklist for a first hardware run, and what each mitigation costs.",
          ],
          check: "Your circuit has 40 two-qubit gates at 99.5% fidelity each. Roughly what fraction of runs finish without a gate error?",
        }),
        page("/quantum-noise-lab", "Quantum Noise Lab", "lab", "Interactive lab", 15, {
          why: "It turns the noise numbers from the previous lesson into something you can see by turning the error rates up and down.",
          focus: [
            "How depolarising and dephasing noise change the Bell-state counts.",
            "How quickly the result degrades as the circuit gets deeper.",
          ],
          check: "If you double the circuit depth at fixed gate fidelity, what happens to the chance of an error-free run?",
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
        lesson("practice-problem-set", {
          why: "Thirty-six problems with solutions let you find out which earlier stage you have only half learned.",
          focus: [
            "Attempt every problem in the groups for qubits, gates, entanglement and algorithms before reading the solution.",
            "Note which group costs you the most time and return to that lesson.",
          ],
          check: "Which problem group did you get wrong most often, and which lesson does it point back to?",
        }, 20),
      ],
      milestone: "You can run a circuit on a simulator and on a real device, explain the difference between the two results, and answer entry-level questions about gates, Grover’s algorithm and noise.",
    },
  ],
  paces: [
    {
      name: "Steady: six weeks, about four hours a week",
      summary: "The gentlest pace. One or two lessons a week, with the labs and the Qiskit practice spread out.",
      weeks: [
        { label: "Week 1", tasks: "Stage 1. Read the three foundation lessons and answer each check question in writing." },
        { label: "Week 2", tasks: "Linear algebra and superposition. Do the by-hand examples with pencil and paper." },
        { label: "Week 3", tasks: "Entanglement, gates and the Bloch sphere lab. Predict each circuit before you simulate it." },
        { label: "Week 4", tasks: "Circuit diagrams, framework choice and your first Qiskit circuit. Install the toolkit and run the Bell state." },
        { label: "Week 5", tasks: "Beginner mistakes, algorithms overview, Grover and the Grover builder." },
        { label: "Week 6", tasks: "Design patterns, simulator to hardware, the noise lab and the practice problem set." },
      ],
    },
    {
      name: "Fast: three weeks, about nine hours a week",
      summary: "For people with programming and some linear algebra who can read a lesson a day.",
      weeks: [
        { label: "Week 1", tasks: "Stages 1 and 2. Skim the linear algebra lesson if it is familiar, but still do the unitarity check." },
        { label: "Week 2", tasks: "Stage 3 and the start of stage 4. Write three circuits of your own, one for each of Bell, GHZ and a parameter sweep." },
        { label: "Week 3", tasks: "Rest of stage 4. Run one circuit on real hardware and compare the counts with the simulator." },
      ],
    },
  ],
  pitfalls: [
    "Skipping the math stage. Learners who jump to Qiskit can copy a Bell-state circuit but cannot say what the output should be for a three-gate variation, which makes debugging guesswork.",
    "Reading bitstrings in the wrong order. Qiskit puts qubit 0 on the right of a printed string; a correct circuit can look wrong if you read it backwards.",
    "Using too few shots and trusting the result. With 100 shots the typical spread on a probability of 0.5 is about five percentage points, so small differences mean nothing.",
    "Treating a clean simulator result as proof that hardware will behave. Depth, two-qubit gate count and transpilation decide that, as the hardware lesson shows.",
    "Collecting tutorials instead of finishing the path. Pick one framework for the first month and stay with it.",
  ],
  afterwards: [
    { href: "/learning-paths/interview", label: "Interview and Exam Prep path", why: "Turns what you now know into answers you can give under time pressure." },
    { href: "/learning-paths/hardware", label: "Hardware and Error Correction path", why: "The natural next step if the noise lab left you curious about why errors dominate everything." },
    { href: "/vqe-qaoa-playground", label: "VQE and QAOA Playground", why: "Variational circuits are the most common thing quantum developers write on today’s devices." },
    { href: "/courses", label: "Outside courses", why: "Compare hands-on programmes, including free ones, for your next month." },
  ],
  faq: [
    { q: "Do I need a physics degree to become a quantum software engineer?", a: "No for getting started. This path uses only the algebra and the small amount of linear algebra that its own lessons teach. A degree in physics, mathematics or computer science helps in research-heavy roles, but writing, testing and running circuits depends on the skills in this path." },
    { q: "Which framework should I learn?", a: "The choosing-a-framework lesson compares Qiskit, Cirq, PennyLane, Braket and Q# and gives a decision guide by goal. This path uses Qiskit for its examples because it is the toolkit the Qiskit lessons use, and because the concepts transfer." },
    { q: "How long until I can run something on real hardware?", a: "About three to six weeks on this path, depending on pace. Stage 3 gets you running circuits on a simulator, and the last stage covers the first hardware run. Free allowances and queues change, so check the provider’s current terms." },
    { q: "Is the pace realistic if I work full time?", a: "The steady pace asks for about four hours a week. Reading times are counted at 230 words per minute and cover reading only, so add time for the by-hand problems." },
  ],
};
