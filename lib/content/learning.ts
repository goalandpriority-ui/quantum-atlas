export type LearningArticle = {
  slug: string;
  title: string;
  summary: string;
  available: boolean;
};

export type LearningLevel = {
  level: number;
  title: string;
  description: string;
  articles: LearningArticle[];
};

export const learningLevels: LearningLevel[] = [
  {
    level: 9,
    title: "Plain-English Explainers",
    description: "Start here if you are new: the big ideas of quantum computing explained plainly, with real numbers and honest limits.",
    articles: [
      {
        slug: "quantum-computing-explained-simply",
        title: "Quantum Computing Explained Simply",
        summary: "Bits, qubits, cancelling waves, a four-box game and a sunglasses experiment, in plain English.",
        available: true,
      },
      {
        slug: "how-a-quantum-computer-works",
        title: "How a Quantum Computer Works",
        summary: "Amplitudes, gates, interference, entanglement and measurement, with worked numbers.",
        available: true,
      },
      {
        slug: "why-we-need-quantum-computers",
        title: "Why We Need Quantum Computers",
        summary: "Which problems may benefit, which will not, and exponential versus quadratic speed-ups.",
        available: true,
      },
      {
        slug: "cost-of-a-quantum-computer",
        title: "How Much Does a Quantum Computer Cost?",
        summary: "Sourced system prices, IBM cloud pricing, and where the money goes.",
        available: true,
      },
      {
        slug: "quantum-computing-stocks-explained",
        title: "Quantum Computing Stocks Explained",
        summary: "How to read IonQ, D-Wave and Rigetti results: profit versus loss, runway, backlog. Education only, no advice.",
        available: true,
      },
      {
        slug: "quantum-books-and-resources",
        title: "Best Books and Free Resources for Learning Quantum Computing",
        summary: "Checked books, lecture notes and courses, with who each is for and a reading order.",
        available: true,
      },
      {
        slug: "india-national-quantum-mission-explained",
        title: "India's National Quantum Mission Explained",
        summary: "Budget, four hubs, official qubit, QKD and sensing targets, QpiAI, Amaravati, 1,000 km network and careers.",
        available: true,
      },
      {
        slug: "can-you-learn-quantum-computing-without-physics",
        title: "Can You Learn Quantum Computing Without Physics?",
        summary: "The exact maths you need, worked by hand, with runnable NumPy and interactive circuits, plus a 12-week plan.",
        available: true,
      },
      {
        slug: "will-quantum-computers-replace-classical-computers",
        title: "Will Quantum Computers Replace Classical Computers?",
        summary: "Why quantum is an accelerator, with break-even arithmetic, data-loading limits and the hybrid future.",
        available: true,
      },
      {
        slug: "is-quantum-computing-real-or-hype",
        title: "Is Quantum Computing Real or Hype?",
        summary: "A sourced scorecard: five meanings of real, Google Quantum Echoes, IBM Starling, error correction and a headline checklist.",
        available: true,
      },
    ],
  },
  {
    level: 0,
    title: "Math Foundations",
    description: "The minimum math toolkit to truly understand what follows. Optional, but recommended if you want the full picture.",
    articles: [
      {
        slug: "complex-numbers-and-the-unit-circle",
        title: "Complex Numbers and the Unit Circle",
        summary: "Arithmetic, modulus and phase, polar form, roots of unity and interference of amplitudes, with every number checked in Python.",
        available: true,
      },
      {
        slug: "eulers-formula-and-phase",
        title: "Euler's Formula and Phase",
        summary: "Three derivations of e^(iθ) = cos θ + i sin θ, complex logarithms, phase as a clock, and how the formula builds the phase and rotation gates.",
        available: true,
      },
      {
        slug: "trigonometry-for-rotations",
        title: "Trigonometry for Rotations",
        summary: "Radians, rotation matrices, half angles in RX, RY and RZ, choosing angles for target probabilities, atan2 and over-rotation errors.",
        available: true,
      },
      {
        slug: "binary-numbers-and-boolean-logic",
        title: "Binary Numbers and Boolean Logic",
        summary: "Binary and hex, bit order in Qiskit results, two's complement, Boolean identities, XOR and parity, and how NOT, XOR and AND become X, CNOT and Toffoli.",
        available: true,
      },
      {
        slug: "probability-and-random-variables-for-quantum-computing",
        title: "Probability and Random Variables for Quantum Computing",
        summary: "Shots, expectation values, binomial shot noise, error bars, shot budgets, joint and conditional distributions and readout correction.",
        available: true,
      },
      {
        slug: "linear-algebra-for-quantum-computing",
        title: "Linear Algebra for Quantum Computing",
        summary: "Vectors, matrices, and complex numbers — the mathematical language quantum computing is written in.",
        available: true,
      },
      {
        slug: "vectors-and-inner-products",
        title: "Vectors and Inner Products",
        summary: "Norms, the complex inner product, orthonormal bases, measurement in any basis, Gram-Schmidt, Cauchy-Schwarz and the Helstrom limit on telling states apart.",
        available: true,
      },
      {
        slug: "matrices-as-operators",
        title: "Matrices as Operators",
        summary: "Reading gates column by column, circuit order versus matrix order, commutation, inverses and daggers, the unitary test and stochastic matrices.",
        available: true,
      },
      {
        slug: "eigenvalues-and-eigenvectors",
        title: "Eigenvalues and Eigenvectors",
        summary: "Characteristic polynomials, eigen-data of every standard gate, diagonalisation, the spectral theorem, measurement outcomes, ground energies, degeneracy and eigenphases.",
        available: true,
      },
      {
        slug: "dirac-notation",
        title: "Dirac Notation",
        summary: "Kets, bras, brackets, ket-bras, projectors, completeness, matrix elements, dagger rules, multi-qubit labels, measurement and a NumPy translation table.",
        available: true,
      },
      {
        slug: "unitary-and-hermitian-matrices",
        title: "Unitary and Hermitian Matrices",
        summary: "Gates and observables: tests, the Pauli decomposition, the general 2 × 2 unitary, the exponential map, gate overlap and why most unitaries are out of reach.",
        available: true,
      },
      {
        slug: "change-of-basis",
        title: "Change of Basis",
        summary: "Coordinates, basis-change matrices, operators as B†AB, and measuring in the X, Y, tilted and Bell bases.",
        available: true,
      },
      {
        slug: "the-math-of-a-qubit",
        title: "The Math of a Qubit",
        summary: "How the Bloch sphere and inner products precisely describe a qubit's state.",
        available: true,
      },
      {
        slug: "multi-qubit-systems-tensor-products",
        title: "Multi-Qubit Systems & Tensor Products",
        summary: "How individual qubits mathematically combine into the larger systems that make quantum computing powerful.",
        available: true,
      },
      {
        slug: "kronecker-products-by-hand",
        title: "Kronecker Products by Hand",
        summary: "Computing multi-qubit vectors and gate matrices by hand: index rule, mixed products, CNOT as a sum, product tests and qubit order.",
        available: true,
      },
      {
        slug: "reversible-computation",
        title: "Reversible Computation",
        summary: "Why quantum circuits must be reversible: Toffoli and Fredkin, the y ⊕ f(x) oracle form, garbage and uncomputation, and Landauer's kT ln 2.",
        available: true,
      },
      {
        slug: "big-o-and-complexity-basics",
        title: "Big-O and Complexity Basics",
        summary: "Input size in bits, the Big-O definition with constants, growth tables, costs of arithmetic and factoring, polynomial vs exponential, circuit depth and Grover query counts.",
        available: true,
      },
      {
        slug: "modular-arithmetic",
        title: "Modular Arithmetic",
        summary: "Remainders, Z_N, Euclid and modular inverses, Euler's theorem, repeated squaring, orders, the Chinese remainder theorem, toy RSA and the reduction from factoring to order finding.",
        available: true,
      },
      {
        slug: "fourier-series-introduction",
        title: "Fourier Series: An Introduction",
        summary: "Building periodic functions from waves: coefficients by orthogonality, the square wave, Parseval, the DFT in NumPy and how the QFT exposes a period.",
        available: true,
      },
      {
        slug: "numpy-for-quantum-computing",
        title: "NumPy for Quantum Computing",
        summary: "State vectors, gates, kron and qubit order, sampling shots, eigh, partial traces and a small simulator checked against Qiskit, all run in NumPy.",
        available: true,
      },
    ],
  },
  {
    level: 1,
    title: "Foundations",
    description: "Start here if you're completely new to quantum computing.",
    articles: [
      {
        slug: "what-is-quantum-computing",
        title: "What is Quantum Computing?",
        summary: "A plain-language introduction to what quantum computers are and aren't.",
        available: true,
      },
      {
        slug: "what-is-a-qubit",
        title: "What is a Qubit?",
        summary: "The fundamental unit of quantum information, explained from scratch.",
        available: true,
      },
      {
        slug: "bit-vs-qubit",
        title: "Difference Between Bit & Qubit",
        summary: "A side-by-side comparison of classical and quantum information units.",
        available: true,
      },
      {
        slug: "no-cloning-theorem",
        title: "The No-Cloning Theorem",
        summary: "Two proofs, what a CNOT really copies, the 1982 history, the optimal 5/6 cloner checked in NumPy, and what no-cloning means for QKD, error correction and teleportation.",
        available: true,
      },
      {
        slug: "quantum-vs-probabilistic-computing",
        title: "Quantum versus Probabilistic Classical Computing",
        summary: "Probability vectors vs amplitudes, stochastic vs unitary matrices, the square root of NOT, interference, sampling, a quantum walk after 100 steps and Deutsch's problem.",
        available: true,
      },
      {
        slug: "measurement-basics",
        title: "Measurement Basics",
        summary: "The Born rule and collapse, measuring in other bases, partial measurement, shots, tomography from three bases, mid-circuit measurement and readout error with a worked correction.",
        available: true,
      },
      {
        slug: "the-computational-basis",
        title: "The Computational Basis",
        summary: "Bit-string labels and their order, Qiskit's little-endian convention vs big-endian, preparing basis states, diagonal gates, permutations and the Hadamard transform.",
        available: true,
      },
      {
        slug: "the-bloch-sphere",
        title: "The Bloch Sphere",
        summary: "Angles from amplitudes, six landmark states, measurement and overlap, every gate as a rotation, mixed states, decoherence with reported T1/T2, and uniform random states.",
        available: true,
      },
      {
        slug: "circuit-model-overview",
        title: "The Circuit Model: An Overview",
        summary: "Wires, gates, matrix order, size, width and depth, universal gate sets and what compilation does, with Qiskit-checked gate counts.",
        available: true,
      },
      {
        slug: "kinds-of-quantum-speedup",
        title: "Kinds of Quantum Speed-up",
        summary: "Exponential, quadratic and polynomial speed-ups, proven vs conjectured, and why a quadratic speed-up may take hours to years to pay off.",
        available: true,
      },
      {
        slug: "the-nisq-era",
        title: "The NISQ Era",
        summary: "What Noisy Intermediate-Scale Quantum means, the 1/p gate budget, VQE and QAOA, zero-noise extrapolation, barren plateaus and below-threshold error correction.",
        available: true,
      },
      {
        slug: "quantum-advantage-vs-supremacy",
        title: "Quantum Advantage vs Quantum Supremacy",
        summary: "Where the terms come from, random circuit sampling and XEB, Google's 2019 claim and the classical replies, and Gaussian boson sampling.",
        available: true,
      },
      {
        slug: "what-quantum-computers-are-bad-at",
        title: "What Quantum Computers Are Bad At",
        summary: "Big data and I/O, slow arithmetic, quadratic speed-ups, NP-complete problems, read-out, copying and storage, with published resource numbers.",
        available: true,
      },
      {
        slug: "qubit-types-at-a-glance",
        title: "Qubit Types at a Glance",
        summary: "Superconducting, ion, neutral-atom, spin, photonic and topological qubits compared with reported gate errors, speeds and coherence.",
        available: true,
      },
      {
        slug: "units-scales-and-numbers",
        title: "Units, Scales and Numbers in Quantum Computing",
        summary: "Qubit counts, nanoseconds and microseconds, gigahertz and millikelvin, fidelity and nines, shots and statistical error, logical error per cycle, quantum volume and CLOPS, with worked numbers.",
        available: true,
      },
    ],
  },
  {
    level: 2,
    title: "Core Principles",
    description: "The quantum phenomena that make quantum computing possible.",
    articles: [
      {
        slug: "superposition",
        title: "Superposition",
        summary: "How a qubit can be 0 and 1 at the same time.",
        available: true,
      },
      {
        slug: "entanglement",
        title: "Entanglement",
        summary: "The strange correlation between particles that puzzled Einstein.",
        available: true,
      },
      {
        slug: "quantum-gates",
        title: "Quantum Gates",
        summary: "The operations used to manipulate qubits.",
        available: true,
      },
    ],
  },
  {
    level: 3,
    title: "Algorithms",
    description: "The algorithms that give quantum computers their power.",
    articles: [
      {
        slug: "quantum-algorithms",
        title: "Quantum Algorithms",
        summary: "An overview of how quantum algorithms work.",
        available: true,
      },
      {
        slug: "shors-algorithm",
        title: "Shor's Algorithm",
        summary: "The algorithm that threatens modern encryption.",
        available: true,
      },
      {
        slug: "grovers-algorithm",
        title: "Grover's Algorithm",
        summary: "A quadratic speedup for searching unsorted data.",
        available: true,
      },
      {
        slug: "simons-algorithm-explained",
        title: "Simon's Algorithm",
        summary: "The first proven exponential query speed-up, worked through a three-qubit example.",
        available: true,
      },
      {
        slug: "quantum-walks-explained",
        title: "Quantum Walks",
        summary: "How a quantum walker spreads linearly while a classical one spreads as the square root.",
        available: true,
      },
      {
        slug: "quantum-amplitude-estimation-explained",
        title: "Quantum Amplitude Estimation",
        summary: "Estimating a probability with quadratically fewer runs, with computed accuracy tables.",
        available: true,
      },
      {
        slug: "hhl-algorithm-explained",
        title: "The HHL Algorithm",
        summary: "Quantum linear systems: a worked 2x2 example and the four caveats.",
        available: true,
      },
      {
        slug: "quantum-phase-estimation",
        title: "Quantum Phase Estimation",
        summary: "The subroutine that reads a hidden phase out of a circuit, and powers Shor's algorithm.",
        available: true,
      },
    ],
  },
  {
    level: 4,
    title: "Hardware & Error Correction",
    description: "How real quantum computers are built and made reliable.",
    articles: [
      {
        slug: "quantum-error-correction",
        title: "Quantum Error Correction",
        summary: "How quantum computers fight decoherence and noise.",
        available: true,
      },
      {
        slug: "quantum-hardware",
        title: "Quantum Hardware",
        summary: "A tour of the major approaches to building qubits.",
        available: true,
      },
      {
        slug: "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom",
        title: "Superconducting vs Trapped Ion vs Photonic vs Neutral Atom",
        summary: "Fidelity, speed, connectivity and scaling compared, with computed error accumulation.",
        available: true,
      },
    ],
  },
  {
    level: 5,
    title: "Advanced Topics",
    description: "Deeper theory and the path toward fault-tolerant quantum computing.",
    articles: [
      {
        slug: "variational-quantum-eigensolver",
        title: "The Variational Quantum Eigensolver (VQE)",
        summary: "A hybrid quantum-classical method for finding lowest energies on noisy machines.",
        available: true,
      },
      {
        slug: "qaoa-quantum-approximate-optimization",
        title: "QAOA: Quantum Approximate Optimization",
        summary: "Cost and mixer layers for optimisation problems, worked through Max-Cut.",
        available: true,
      },
      {
        slug: "quantum-chemistry-introduction",
        title: "Quantum Chemistry: An Introduction",
        summary: "Why molecules are hard to simulate, worked through a solvable Hubbard model.",
        available: true,
      },
      {
        slug: "quantum-machine-learning-introduction",
        title: "Quantum Machine Learning: An Introduction",
        summary: "Quantum circuits as models, kernels, and the data-loading problem, honestly assessed.",
        available: true,
      },
      {
        slug: "quantum-complexity-theory",
        title: "Quantum Complexity Theory",
        summary: "What BQP means and why it matters for what quantum computers can and can't do.",
        available: true,
      },
      {
        slug: "density-matrices-mixed-states",
        title: "Density Matrices & Mixed States",
        summary: "How to describe quantum states when there's uncertainty beyond superposition.",
        available: true,
      },
      {
        slug: "quantum-simulation-deep-dive",
        title: "Quantum Simulation",
        summary: "How Trotterization and related techniques let quantum computers model other quantum systems.",
        available: true,
      },
      {
        slug: "adiabatic-quantum-computing",
        title: "Adiabatic Quantum Computing",
        summary: "A different model of quantum computation, and how it relates to quantum annealing.",
        available: true,
      },
      {
        slug: "quantum-networking-fundamentals",
        title: "Quantum Networking Fundamentals",
        summary: "The building blocks of a future quantum internet, from entanglement distribution to repeaters.",
        available: true,
      },
      {
        slug: "path-to-fault-tolerance",
        title: "The Path to Fault Tolerance",
        summary: "What it will actually take to get from today's NISQ devices to reliable, large-scale quantum computers.",
        available: true,
      },
    ],
  },
  {
    level: 6,
    title: "Practitioner's Corner",
    description: "Hands-on guidance for actually writing and running quantum code.",
    articles: [
      {
        slug: "your-first-qiskit-circuit",
        title: "Your First Qiskit Circuit",
        summary: "A step-by-step walkthrough of writing and running a simple quantum circuit in Qiskit.",
        available: true,
      },
      {
        slug: "qiskit-grovers-algorithm",
        title: "Grover’s Algorithm in Qiskit",
        summary: "Build the oracle and diffuser, see the success chance rise and fall, and pick the right iteration count.",
        available: true,
      },
      {
        slug: "qiskit-deutsch-jozsa-bernstein-vazirani",
        title: "Deutsch–Jozsa and Bernstein–Vazirani in Qiskit",
        summary: "Phase kickback and the two classic one-query algorithms, with exact results.",
        available: true,
      },
      {
        slug: "qiskit-quantum-fourier-transform",
        title: "The Quantum Fourier Transform in Qiskit",
        summary: "Build the QFT from basic gates, check it against the Fourier matrix, and see period finding.",
        available: true,
      },
      {
        slug: "reading-a-quantum-circuit-diagram",
        title: "Reading a Quantum Circuit Diagram",
        summary: "How to interpret the symbols, wires, and boxes in a quantum circuit diagram like a pro.",
        available: true,
      },
      {
        slug: "common-beginner-mistakes",
        title: "Common Beginner Mistakes",
        summary: "The misunderstandings that trip up almost everyone learning quantum computing, and how to avoid them.",
        available: true,
      },
      {
        slug: "choosing-your-first-quantum-framework",
        title: "Choosing Your First Quantum Framework",
        summary: "An honest comparison of Qiskit, Cirq, and PennyLane to help you pick where to start.",
        available: true,
      },
      {
        slug: "from-simulator-to-real-hardware",
        title: "From Simulator to Real Hardware",
        summary: "What changes when you move your code from a local simulator to an actual quantum processor.",
        available: true,
      },
      {
        slug: "quantum-computing-careers-and-salary",
        title: "Quantum Computing Careers and Salary",
        summary: "Roles, degree requirements, demand data, salary estimates with limits, and India's NQM.",
        available: true,
      },
      {
        slug: "how-to-start-a-quantum-computing-career",
        title: "How to Start a Career in Quantum Computing",
        summary: "A 12-month roadmap: tracks, maths, IBM courses, Qiskit certification, projects and hour budgets.",
        available: true,
      },
      {
        slug: "cirq-and-pennylane-introduction",
        title: "Cirq and PennyLane for Qiskit Users",
        summary: "Frameworks compared, parameter-shift gradients worked by hand, bit-order trap and when to use each.",
        available: true,
      },
    ],
  },
  {
    level: 7,
    title: "Capstone Topics",
    description: "Bringing it all together — full lessons on the field's signature applications, and a way to test what you've learned.",
    articles: [
      {
        slug: "quantum-teleportation-lesson",
        title: "Quantum Teleportation",
        summary: "A full, step-by-step lesson on how quantum teleportation actually works, and what it doesn't do.",
        available: true,
      },
      {
        slug: "quantum-cryptography-lesson",
        title: "Quantum Cryptography",
        summary: "A complete lesson on BB84, E91, and how quantum mechanics enables provably secure communication.",
        available: true,
      },
      {
        slug: "quantum-algorithm-design-patterns",
        title: "Quantum Algorithm Design Patterns",
        summary: "The recurring building blocks — amplitude amplification, phase kickback, and more — used to invent new quantum algorithms.",
        available: true,
      },
      {
        slug: "practice-problem-set",
        title: "Practice Problem Set",
        summary: "Work through a set of problems spanning everything covered in this Learning Center, with full worked solutions.",
        available: true,
      },
      {
        slug: "practice-set-foundations-math-qubits-gates",
        title: "Practice Set 1: Qubits, Gates and Entanglement",
        summary: "Fourteen solved problems on states, gates and Bell states.",
        available: true,
      },
      {
        slug: "practice-set-algorithms",
        title: "Practice Set 2: Quantum Algorithms",
        summary: "Sixteen solved problems on Grover, QFT, phase estimation, Shor, VQE and QAOA.",
        available: true,
      },
      {
        slug: "practice-set-hardware-physics-qiskit",
        title: "Practice Set 3: Qiskit, Noise and Physics",
        summary: "Thirteen solved problems on Qiskit output, shot noise, error correction and purity.",
        available: true,
      },
      {
        slug: "post-quantum-cryptography-nist-standards",
        title: "Post-Quantum Cryptography (NIST Standards)",
        summary: "What Shor breaks, what survives, ML-KEM, ML-DSA, SLH-DSA, real sizes and migration.",
        available: true,
      },
      {
        slug: "will-quantum-computers-break-bitcoin",
        title: "Will Quantum Computers Break Bitcoin?",
        summary: "Mining vs signatures, exposed keys, qubit estimates, the block-time race and BIP-360.",
        available: true,
      },
      {
        slug: "quantum-circuit-simulator-problems",
        title: "Quantum Circuit Simulator Problems",
        summary: "24 worked exercises on bit order, phases, algorithms, shots and simulation cost, with computed answers.",
        available: true,
      },
    ],
  },
  {
    level: 8,
    title: "Quantum Physics Foundations",
    description: "The physics behind the qubit — quanta, interference, measurement, uncertainty, tunnelling, spin and the main interpretations, with worked numbers.",
    articles: [
      {
        slug: "what-is-quantum-mechanics",
        title: "What Is Quantum Mechanics?",
        summary: "Why classical physics failed, what quanta are, and the rules of quantum mechanics in plain terms.",
        available: true,
      },
      {
        slug: "wave-particle-duality-double-slit",
        title: "Waves, Particles and the Double-Slit Experiment",
        summary: "The experiment that shows how amplitudes add, from light fringes to single electrons and C60 molecules.",
        available: true,
      },
      {
        slug: "schrodingers-cat-and-measurement",
        title: "Schrödinger’s Cat and the Measurement Problem",
        summary: "What the cat really argues, superposition versus mixture, and how decoherence fits in.",
        available: true,
      },
      {
        slug: "uncertainty-principle",
        title: "The Uncertainty Principle",
        summary: "What Δx·Δp ≥ ħ/2 means, with numbers for electrons and baseballs and a qubit example.",
        available: true,
      },
      {
        slug: "quantum-tunnelling",
        title: "Quantum Tunnelling",
        summary: "How particles cross barriers they cannot climb, with exact numbers, the STM and Josephson qubits.",
        available: true,
      },
      {
        slug: "spin-and-stern-gerlach",
        title: "Spin and the Stern–Gerlach Experiment",
        summary: "Two outcomes per axis, sequential measurements, cos²(θ/2), and the link to MRI and qubits.",
        available: true,
      },
      {
        slug: "quantum-interpretations",
        title: "Interpretations of Quantum Mechanics",
        summary: "Copenhagen, many-worlds, pilot-wave, collapse models and QBism, plus what a physicist survey showed.",
        available: true,
      },
      {
        slug: "quantum-physics-in-daily-life",
        title: "Quantum Physics in Daily Life",
        summary: "Atomic clocks, LEDs, solar cells, lasers, transistors and MRI, each with a number you can check.",
        available: true,
      },
    ],
  },
];
