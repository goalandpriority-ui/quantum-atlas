import type { LearningPathData } from "../learningPathTypes";
import { lesson, page } from "../learningPathHelpers";

export const researcher: LearningPathData = {
  id: "researcher",
  title: "Academic Research Background",
  icon: "🔬",
  short: "A rigorous theoretical route: linear algebra, density matrices, complexity, error correction, simulation and fault tolerance, with landmark papers.",
  metaTitle: "Quantum Computing Research Foundations Path: Math, Complexity, Error Correction and Landmark Papers",
  metaDescription:
    "A rigorous learning path for students and researchers: linear algebra, tensor products, density matrices, complexity theory, error correction, simulation, adiabatic computing, fault tolerance, and the landmark papers to read next.",
  description:
    "For students and researchers who want a rigorous foundation: the mathematics of states and channels, complexity theory, error correction, simulation and fault tolerance, followed by a guided reading list of landmark papers.",
  difficulty: "Intermediate to advanced",
  outcome:
    "You can read a research paper in quantum computing and follow its definitions and main argument, compute with density matrices and Kraus channels, place an algorithm in a complexity class and say what an oracle separation does and does not show, and explain the threshold theorem and the current state of fault tolerance.",
  intro: [
    "A research paper in quantum computing assumes a particular toolkit: Dirac notation and tensor products, density matrices and noise channels, the language of complexity classes, and the stabilizer formalism of error correction. A reader who has these can follow almost any paper’s setup in a few minutes. A reader who lacks one of them reads every page twice and still misses the point.",
    "This path builds the toolkit in the order papers use it. The first stage is the mathematics of pure states and several qubits. The second adds mixed states and noise, which is where almost all realistic quantum information lives. The third covers computational power, meaning algorithms, complexity classes, and what a claimed advantage actually shows. The fourth covers error correction and fault tolerance, the subject most of the experimental field is working on. The last stage is a guided reading of landmark papers, using the site’s research summaries as an entry point to the originals.",
    "The lessons here are written with worked numerical examples and stated assumptions, so that you can check each result yourself. The reading stage is different: the summaries are a starting point, and the way to benefit is to read the original paper afterwards with the summary beside it.",
  ],
  fits: [
    "You are an undergraduate, graduate student or researcher in physics, mathematics, computer science or engineering.",
    "You want to read papers and attend talks without losing the thread.",
    "You are choosing a research direction and want to see how theory, algorithms and hardware connect.",
    "You are comfortable with linear algebra and proofs, or willing to practise them as you go.",
  ],
  notFor: [
    "You want to start coding right away. The software engineer path reaches circuits faster.",
    "You want only the practical security implications. The cryptography path is shorter.",
    "You have never met complex numbers or matrices. Take the first lesson at a slow pace, or begin with the curious generalist path.",
  ],
  selfCheck: [
    "Can you diagonalise a 2 × 2 Hermitian matrix and say what its eigenvalues mean?",
    "Do you know what the tensor product of two 2 × 2 matrices looks like, and its dimensions?",
    "Can you state, in words, the definition of the complexity class BPP?",
    "Have you seen a proof by contradiction and a proof by induction, and can you write a short one?",
    "Do you know what a unitary matrix preserves, and why that matters for probabilities?",
  ],
  stages: [
    {
      title: "The mathematics of pure states",
      goal: "Reach fluency with vectors, matrices, Dirac notation, qubit geometry and tensor products. These are the working language of every later step.",
      steps: [
        lesson("linear-algebra-for-quantum-computing", {
          why: "Everything else is computation in this language. The lesson ties each concept to a quantum use, so you learn the parts you will actually need.",
          focus: [
            "Dirac notation, inner products, and how the measurement rule turns amplitudes into probabilities.",
            "Unitary and Hermitian matrices, and how to verify each property.",
            "The self-test at the end; treat it as a gate before moving on.",
          ],
          check: "Show that a unitary matrix preserves the norm of a vector. What does this say about probabilities?",
        }, 15),
        lesson("the-math-of-a-qubit", {
          why: "It gives the geometric picture of one qubit: two real parameters, the Bloch sphere, and gates as rotations. The lesson also states where this picture stops working.",
          focus: [
            "The parameterisation cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩ and its reading as a point on a sphere.",
            "How probabilities follow from the geometry.",
            "What the sphere cannot represent, which motivates density matrices.",
          ],
          check: "Why do |ψ⟩ and e^(iα)|ψ⟩ give the same physical predictions, and how many real parameters remain?",
        }),
        lesson("multi-qubit-systems-tensor-products", {
          why: "Entanglement and the exponential cost of simulation both come from tensor products. This is where those facts are derived rather than asserted.",
          focus: [
            "The Kronecker product by hand, and the labelling of basis states.",
            "The one-line test that tells a product state from an entangled one.",
            "How measuring part of a system updates the rest.",
          ],
          check: "Write the state after H on the first qubit and CNOT on |00⟩, and say why it is not a product state.",
        }, 10),
        lesson("entanglement", {
          why: "Bell’s theorem and the CHSH inequality are the cleanest example in the subject of a mathematical argument that experiment can test, and they recur in cryptography and complexity.",
          focus: [
            "Why local models obey S ≤ 2 and quantum mechanics reaches 2√2.",
            "What the experiments established, with numbers.",
            "How entanglement is quantified.",
          ],
          check: "Derive the quantum value 2√2 for the CHSH quantity with a Bell state and suitable measurement angles.",
        }),
      ],
      milestone: "You can compute with kets, matrices and tensor products by hand, and you can prove the basic properties of unitaries and Hermitian operators.",
    },
    {
      title: "Mixed states, noise and open systems",
      goal: "Move from idealised pure states to the density matrix, which is how every real device and every subsystem of an entangled state is described.",
      steps: [
        lesson("density-matrices-mixed-states", {
          why: "Half of a Bell pair has no state vector of its own. Noise, decoherence and subsystems all need the density matrix.",
          focus: [
            "The three defining properties, and why different ensembles can give the same state.",
            "Partial trace, and why half of a Bell pair is maximally mixed.",
            "Kraus operators for dephasing, amplitude damping and depolarising noise, linked to T₁ and T₂.",
          ],
          check: "Compute the purity of the state ρ = ½(|0⟩⟨0| + |+⟩⟨+|). Is it pure?",
        }),
        lesson("what-is-a-qubit", {
          why: "Return to the physical qubit now that you have the tools. The lesson’s sections on T₁, T₂, platforms and the no-cloning theorem read differently once you know channels.",
          focus: [
            "How a transmon is built to behave as a two-level system.",
            "T₁ and T₂ and how they limit a computation.",
            "The short proof of the no-cloning theorem.",
          ],
          check: "Prove that no unitary can clone an arbitrary unknown qubit state.",
        }),
        page("/quantum-noise-lab", "Quantum Noise Lab", "lab", "Interactive lab", 15, {
          why: "Channels are easier to understand when you see them act. The lab lets you apply noise to a state and watch its purity fall.",
          focus: [
            "Compare dephasing with amplitude damping on the same state.",
            "Relate the visible effect to the Kraus operators you just studied.",
          ],
          check: "Which noise channel moves a state toward |0⟩, and which one shrinks the Bloch vector toward the centre?",
        }),
      ],
      milestone: "You can write the density matrix of a subsystem, compute entropy and purity, and describe a noise process as a channel.",
    },
    {
      title: "Computational power: algorithms and complexity",
      goal: "Learn what quantum computers are provably and plausibly good at, and how to read a claim of advantage critically.",
      steps: [
        lesson("quantum-algorithms", {
          why: "It maps the known algorithms and separates query speed-ups from end-to-end speed-ups, a distinction central to every complexity discussion.",
          focus: [
            "The family table with the size of each speed-up.",
            "The quantum Fourier transform and phase estimation.",
            "The BBBV theorem: what quantum computers cannot do for search.",
          ],
          check: "State the BBBV result in one sentence and say what it implies for NP-complete problems.",
        }),
        lesson("quantum-algorithm-design-patterns", {
          why: "Seeing the shared patterns turns a long list of algorithms into a short list of techniques, which helps when reading new papers.",
          focus: [
            "Phase kickback and the Hadamard sandwich.",
            "Amplitude amplification and its cost, about 1/√a rounds.",
            "Phase estimation and the t-bit outcome probabilities.",
          ],
          check: "With t = 4 counting qubits and φ = 0.3, which outcome is most likely and with what probability?",
        }),
        lesson("quantum-complexity-theory", {
          why: "The formal framework for statements like ‘this problem is in BQP’ and ‘this oracle separation is evidence, not proof’.",
          focus: [
            "The definitions of P, NP, BPP and BQP, and the proven containment chain.",
            "Why factoring is in BQP but not believed to be NP-complete.",
            "The scale for how much to trust a claim of advantage.",
          ],
          check: "Why does an oracle separation not prove that BQP differs from BPP in the unrelativised world?",
        }),
        lesson("shors-algorithm", {
          why: "The canonical end-to-end example: a reduction, a quantum subroutine and classical post-processing, with resource estimates.",
          focus: [
            "The reduction from factoring to order finding.",
            "The role of the continued fraction step.",
            "The resource estimates and the assumptions behind them.",
          ],
          check: "Why does Shor’s algorithm not give a quantum solution to NP-complete problems?",
        }),
        lesson("quantum-phase-estimation", {
          why: "The subroutine behind Shor’s algorithm and many chemistry methods. Understanding it makes later algorithms easier to place.",
          focus: [
            "How a phase becomes a binary fraction.",
            "Why a phase that does not fit the register spreads over outputs.",
            "How many counting qubits a target precision needs.",
          ],
          check: "For a phase of 1/3 with three counting qubits, which outcomes are most likely?",
        }),
        lesson("quantum-simulation-deep-dive", {
          why: "Simulation is the application for which quantum advantage is most widely expected. The lesson derives Trotter error scaling numerically.",
          focus: [
            "Lloyd’s theorem on efficient simulation of local Hamiltonians.",
            "First- and second-order Trotter error scaling.",
            "What chemical accuracy demands.",
          ],
          check: "How does the Trotter error of a second-order formula scale with the step size, and what does that cost in gates?",
        }),
        lesson("variational-quantum-eigensolver", {
          why: "The leading hybrid method for noisy machines. It connects quantum chemistry to practical circuits and shows how noise affects descent.",
          focus: [
            "The ansatz and the classical optimiser.",
            "Measurement cost.",
            "Noisy descent.",
          ],
          check: "Why is VQE considered more suited to noisy machines than phase estimation?",
        }),
        lesson("qaoa-quantum-approximate-optimization", {
          why: "The standard variational method for optimisation, worked through Max-Cut with my own simulation results on small graphs.",
          focus: [
            "Cost and mixer layers.",
            "How quality improves with depth.",
            "Why small graphs do not show an advantage.",
          ],
          check: "What do the two angles in each QAOA layer control?",
        }),
        lesson("quantum-chemistry-introduction", {
          why: "Explains why molecules are hard to simulate classically, using a Hubbard model that can be solved exactly, so each claim can be checked.",
          focus: [
            "Why the problem grows quickly.",
            "The worked Hubbard model.",
            "How it connects to VQE and phase estimation.",
          ],
          check: "Why does the cost of exact simulation grow so fast with the number of electrons?",
        }),
        lesson("adiabatic-quantum-computing", {
          why: "A different model of computation, shown to be equivalent to the circuit model, with a running time set by an energy gap.",
          focus: [
            "The adiabatic theorem and the role of the minimum gap.",
            "Why annealing differs from universal adiabatic computing.",
          ],
          check: "What happens to the running time if the minimum gap shrinks exponentially with problem size?",
        }),
      ],
      milestone: "You can place a problem in a complexity class, explain what an oracle separation shows, and describe the cost of the main algorithms with their assumptions.",
    },
    {
      title: "Error correction and fault tolerance",
      goal: "Understand why large computations need error correction, how the surface code and qLDPC codes work in outline, and where the field stands.",
      steps: [
        lesson("quantum-error-correction", {
          why: "Without this, no resource estimate or hardware roadmap makes sense. The lesson derives the three-qubit code, stabilizers, the surface code and the threshold theorem.",
          focus: [
            "How continuous errors become discrete ones through syndrome measurement.",
            "Stabilizers and the [[n, k, d]] notation, with the Shor and Steane codes.",
            "The surface code qubit count 2d² − 1 and the Λ scaling law.",
          ],
          check: "A surface code at distance d has what qubit count, and what happens to the logical error rate when d goes up by 2 below threshold?",
        }),
        lesson("quantum-hardware", {
          why: "The physical platforms and their numbers give meaning to the abstract thresholds of the previous step.",
          focus: [
            "The DiVincenzo criteria as a checklist.",
            "How to turn a gate fidelity into a limit on circuit length.",
          ],
          check: "At a two-qubit gate fidelity of 99.9%, roughly how many such gates can you run before the success chance falls to one half?",
        }),
        lesson("path-to-fault-tolerance", {
          why: "It connects measured logical error rates to what long computations require, and reads roadmap claims critically.",
          focus: [
            "The gap between a measured logical error rate and the one a long computation needs.",
            "qLDPC codes compared with surface codes, with the arithmetic.",
            "How RSA-2048 estimates fell from 20 million to under a million qubits.",
          ],
          check: "Why does a computation with 10⁸ operations need a logical error rate near 10⁻⁹ or lower?",
        }),
        page("/quantum-error-correction-lab", "Quantum Error Correction Lab", "lab", "Interactive lab", 15, {
          why: "Run a code, inject errors and watch syndromes appear. The behaviour of a decoder is much easier to grasp when you play it.",
          focus: [
            "Inject a single error and read the syndrome.",
            "Inject two errors and find the point where the code fails.",
          ],
          check: "For the three-qubit bit-flip code, why do two bit flips cause a logical error?",
        }),
      ],
      milestone: "You can explain the threshold theorem, the surface code’s scaling, and the main obstacles between current experiments and fault-tolerant computation.",
    },
    {
      title: "Reading the literature",
      goal: "Use the foundations to read landmark papers. The summaries on this site are meant as a way in; the aim is to read the original afterwards.",
      steps: [
        page("/research/preskill-nisq-era-2018", "Preskill 2018: Quantum computing in the NISQ era", "paper", "Research summary", 20, {
          why: "It named the current era and framed what noisy intermediate-scale devices might and might not do, a framing used in nearly every later discussion.",
          focus: [
            "The definition of NISQ and the arguments about its limits.",
            "How the claims have aged since 2018.",
          ],
          check: "What does ‘intermediate scale’ mean in the paper, and what does it say about error correction?",
        }),
        page("/research/google-below-threshold-2024", "Google 2024: Quantum error correction below the surface code threshold", "paper", "Research summary", 20, {
          why: "The experiment that the error-correction lesson discusses. Reading its summary against your lesson notes shows how a result is presented in a paper.",
          focus: [
            "What was measured: the logical error rate against code distance.",
            "What the result did not demonstrate.",
          ],
          check: "What does it mean for the logical error rate to fall when the distance increases, and what is Λ?",
        }),
        page("/research/babbush-beyond-quadratic-speedups-2021", "Babbush et al. 2021: Focus beyond quadratic speedups", "paper", "Research summary", 20, {
          why: "It asks whether small polynomial speed-ups survive the overheads of error correction. A sobering and useful counterweight to headline claims.",
          focus: [
            "The argument that overheads can erase quadratic speed-ups at realistic clock rates.",
            "Which kinds of speed-up the authors consider more promising.",
          ],
          check: "Why might a quadratic speed-up fail to give a practical advantage, even in principle?",
        }),
        page("/research/panteleev-kalachev-good-qldpc-codes-2022", "Panteleev and Kalachev 2022: Asymptotically good quantum LDPC codes", "paper", "Research summary", 20, {
          why: "A theoretical landmark in coding theory that the fault-tolerance lesson connects to practical overhead questions.",
          focus: [
            "What ‘asymptotically good’ means for rate and distance.",
            "The distance between the theoretical result and a buildable code.",
          ],
          check: "What two properties does a code need to be asymptotically good?",
        }),
        page("/research/aaronson-arkhipov-boson-sampling-2011", "Aaronson and Arkhipov 2011: The computational complexity of linear optics", "paper", "Research summary", 20, {
          why: "A complexity-theoretic argument for a sampling task that is hard classically, and the root of several experimental advantage claims.",
          focus: [
            "The kind of hardness argument used, and its assumptions.",
            "How it links to later experiments.",
          ],
          check: "Why is a sampling task a different kind of result from solving a decision problem?",
        }),
        lesson("practice-problem-set", {
          why: "A closing check across the whole course. Use it to find gaps before starting your own reading.",
          focus: [
            "Attempt the algorithms, error-correction and cryptography groups without notes.",
          ],
          check: "Which group of problems took the longest, and what does that say about what to review?",
        }, 15),
      ],
      milestone: "You can read a landmark paper’s abstract, setup and main claim, and state what it shows and what it leaves open.",
    },
  ],
  paces: [
    {
      name: "Semester pace: eight weeks, about five hours a week",
      summary: "Matches an academic term. One stage every two weeks, with time for the proofs and exercises.",
      weeks: [
        { label: "Weeks 1–2", tasks: "Stage 1. Do all derivations by hand. Do not move on until you can prove unitarity preserves the norm." },
        { label: "Weeks 3–4", tasks: "Stage 2. Work the density-matrix examples and the noise lab. Compute three partial traces yourself." },
        { label: "Weeks 5–6", tasks: "Stage 3. Take complexity theory slowly; write your own summary of each class." },
        { label: "Week 7", tasks: "Stage 4. Error correction and fault tolerance." },
        { label: "Week 8", tasks: "Stage 5. Read two of the papers in full, using the summaries as a map." },
      ],
    },
    {
      name: "Intensive: four weeks, about ten hours a week",
      summary: "For graduate students who already know the linear algebra and want to reach the literature quickly.",
      weeks: [
        { label: "Week 1", tasks: "Stages 1 and 2, skimming what is familiar and doing every problem that is not." },
        { label: "Week 2", tasks: "Stage 3 in full." },
        { label: "Week 3", tasks: "Stage 4, plus the Google below-threshold summary." },
        { label: "Week 4", tasks: "Stage 5. Choose one paper and write a one-page summary in your own words." },
      ],
    },
  ],
  pitfalls: [
    "Reading papers before the toolkit is in place. A paper’s notation and conventions make sense only once the earlier stages are comfortable.",
    "Memorising complexity classes without examples. Attach a concrete problem and algorithm to each class, or the definitions will not stick.",
    "Confusing a query speed-up with a practical one. The complexity lesson and the Babbush summary both address this directly.",
    "Treating summaries as the source. Use them to orient, then read the original and check how it states its assumptions.",
    "Skipping the labs. Channels and syndromes are easier to see than to read about.",
  ],
  afterwards: [
    { href: "/learning-paths/hardware", label: "Hardware and Error Correction path", why: "Goes deeper into platforms, noise and the engineering of fault tolerance." },
    { href: "/research", label: "All research summaries", why: "About 100 landmark papers, organised by category and difficulty." },
    { href: "/algorithms", label: "Algorithm library", why: "More than sixty algorithm pages for the families you met in stage 3." },
    { href: "/courses", label: "University courses", why: "Compare lecture series from MIT, Stanford, Harvard and others for a structured follow-up." },
  ],
  faq: [
    { q: "How much mathematics do I need?", a: "Linear algebra (complex vector spaces, matrices, eigenvalues) and basic probability are enough to start. The first lesson of this path teaches the quantum use of each, and the later lessons use proofs at an undergraduate level." },
    { q: "Do I need to know physics?", a: "No. The path treats quantum computing as linear algebra with a measurement rule, and it introduces the physical platforms only where they set numbers such as T₁, T₂ and fidelity." },
    { q: "Is this enough for graduate study?", a: "It gives the foundations and the vocabulary, not a full graduate course. For a deeper treatment, use the university course list alongside it." },
    { q: "How should I use the research summaries?", a: "As a map. Read the summary, then the original paper, and compare the claims. The summaries state what each paper shows and what it leaves open, which is the habit worth building." },
  ],
};
