import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const mistakesLesson: Lesson = {
  slug: "common-beginner-mistakes",
  level: 6,
  levelTitle: "Practitioner’s Corner",
  title: "Common Beginner Mistakes in Quantum Computing",
  seoTitle: "Common Beginner Mistakes in Quantum Computing: Concepts, Code and Interpreting Results, With Worked Checks",
  description:
    "The mistakes beginners make most often in quantum computing, explained and tested with numbers: superposition versus mixture, parallelism myths, early measurement, bit-order errors, shot noise, entanglement and signalling, phase, cloning, simulator-versus-hardware confusion and unrealistic speed-up expectations.",
  intro: [
    "Almost everyone who learns quantum computing makes the same small set of mistakes. Some are about ideas, such as picturing a qubit as being both 0 and 1 in the way a coin spinning in the air is both heads and tails. Some are about code, such as reading a bitstring backwards. Some are about interpretation, such as concluding something is broken when a result differs by a few percent.",
    "This lesson collects the most frequent ones and, for each, gives a short computed demonstration so that you can see the mistake fail, not just read that it is wrong. Where a number depends on an assumption, the assumption is stated. The aim is to save you hours of confusion and to help you spot the same errors in articles and videos.",
    "You need the first Level 1 and 2 lessons. The code mistakes refer to Qiskit, but the ideas apply to any framework.",
  ],
  youWillLearn: [
    "Why a superposition is not the same as not knowing which state you have.",
    "Why quantum computers do not simply try every answer at once.",
    "How measuring too early changes a result, with the numbers.",
    "Why entanglement cannot be used to send messages.",
    "Why copying a qubit with a CNOT fails.",
    "How to separate a real bug from ordinary noise.",
    "How to judge claims of quantum speed-up with a simple calculation.",
  ],
  prerequisites: [
    { slug: "superposition", title: "Superposition" },
    { slug: "entanglement", title: "Entanglement" },
    { slug: "your-first-qiskit-circuit", title: "Your First Qiskit Circuit" },
  ],
  next: [
    { slug: "choosing-your-first-quantum-framework", title: "Choosing Your First Quantum Framework" },
    { slug: "from-simulator-to-real-hardware", title: "From Simulator to Real Hardware" },
    { slug: "practice-problem-set", title: "Practice Problem Set" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "Every numerical demonstration on this page was computed by me with NumPy matrices, using the gates and the Qiskit bit-ordering convention described on IBM’s bit-ordering page, which I opened. The statements about Qiskit’s removed features come from the Qiskit 1.0 and 2.0 migration and release-note pages that I opened. The noise values used in the hardware-confusion example are assumed illustrations, not measurements of any device. The Holevo bound, the no-cloning theorem and the no-signalling principle are standard results from earlier lessons in this course.",
  sections: [
    {
      id: "superposition",
      heading: "Mistake 1: superposition means “I don’t know which”",
      blocks: [
        p("The most common misunderstanding is to treat a qubit in the state |+⟩ = (|0⟩ + |1⟩)/√2 as if it were secretly 0 or 1 and we just do not know which. That is a classical mixture, and it behaves differently. The difference can be measured."),
        example(
          "Superposition versus a 50/50 mixture",
          "State A is |+⟩, a genuine superposition. State B is a mixture: the qubit is |0⟩ half the time and |1⟩ half the time, decided by a hidden coin flip.",
          "If you measure either one in the usual Z basis, both give 0 or 1 with probability 1/2. They look identical.",
          "Now measure in the X basis, which means applying a Hadamard first and then measuring. State A gives the ‘+’ outcome with probability 1, since |+⟩ is exactly the ‘+’ state. State B gives ‘+’ with probability 1/2 only. I computed 1.0 and 0.5.",
          "So the superposition carries information that a mixture does not: a definite answer to a different question. That extra information is the phase relationship between the two parts."
        ),
        p("The practical test: if a description of a qubit works whether you imagine hidden values or not, it is classical. Quantum computing needs amplitudes that can be added with signs, which hidden-value pictures cannot reproduce."),
      ],
    },
    {
      id: "parallel",
      heading: "Mistake 2: quantum computers try every answer at once",
      blocks: [
        p("A common explanation says that n qubits can hold 2ⁿ values at once, so a quantum computer tries all the possible answers at the same time and picks the right one. The first half is partly true and the second half is false."),
        p("Yes, a uniform superposition has an amplitude on every one of the 2ⁿ bitstrings, and a circuit acts on all of them together. But when you measure you see one bitstring, chosen at random with the squared amplitudes. If you simply create the uniform state and measure, every outcome has probability 1/2ⁿ."),
        example(
          "The odds of just measuring",
          "For n = 10 there are 1,024 bitstrings, so a measurement hits the one right answer with probability 1/1,024 = 0.00098.",
          "For n = 20 it is 9.5 × 10⁻⁷, about one in a million. For n = 30 it is 9.3 × 10⁻¹⁰.",
          "Classical random guessing does exactly as well. The power of an algorithm comes from arranging interference so that the right answer’s amplitude grows and the others’ shrink.",
          "Grover’s algorithm does this. For N = 2²⁰ it needs about (π/4)√N = 804 rounds to raise the chance of the right answer to near 1. That is a speed-up from about N/2 = 524,288 checks on average, but it is not magic, and the algorithm is only a square-root improvement."
        ),
        callout("A better sentence", "A quantum computer evaluates a function on a superposition, then uses interference to make the wanted answer likely to be measured. Without the interference step, there is no advantage."),
      ],
    },
    {
      id: "storage",
      heading: "Mistake 3: n qubits store 2ⁿ usable numbers",
      blocks: [
        p("It is true that describing n qubits takes 2ⁿ complex amplitudes. It is not true that you can read those 2ⁿ numbers out. A measurement of n qubits returns n classical bits. The Holevo bound, discussed in the information lesson, says that n qubits cannot deliver more than n bits of classical information, whatever the encoding."),
        p("So a 50-qubit machine does not hold a petabyte you can read; it holds a state of enormous description size that you can only sample. Algorithms must be designed so that the answer you want is a small piece of information that survives measurement. This is also why loading a large classical dataset into a quantum state is costly, and why claims about quantum data storage should be read carefully."),
      ],
    },
    {
      id: "measure-early",
      heading: "Mistake 4: measuring in the middle without noticing",
      blocks: [
        p("A measurement is not a harmless look. It changes the state. Beginners sometimes add a measurement for debugging and then wonder why the result changed."),
        example(
          "Hadamard, Hadamard, with and without a measurement",
          "Apply H twice to |0⟩. The Hadamard is its own inverse, so the qubit returns to |0⟩ and the final measurement gives 1 with probability 0. I computed 0.",
          "Now measure in the middle: H, then measure, then H, then measure. The first measurement gives 0 or 1 with probability 1/2 each and collapses the state. The second H turns either |0⟩ or |1⟩ into an equal superposition, so the final result is 1 with probability 1/2. I computed 0.5.",
          "The interference that made the answer certain in the first circuit is destroyed by the intermediate measurement. This is the same effect as blocking one path in an interferometer."
        ),
        p("A Qiskit consequence: the Estimator needs a circuit without measurements, since it works from the state. The Sampler needs measurements. Mixing the two up is a common first error, and the IBM primitive pages describe the difference."),
      ],
    },
    {
      id: "bit-order",
      heading: "Mistake 5: reading bitstrings backwards",
      blocks: [
        p("IBM’s documentation says Qiskit uses the little-endian convention: qubit 0 is the least significant bit, so in a printed bitstring qubit 0 is the rightmost character. A circuit with a single X on qubit 1 gives the key '10', not '01'."),
        diagram("bit-order", "Qiskit’s convention for a three-qubit register with X on qubit 1."),
        p("The bug appears as soon as you compute something from the keys. For example, if you convert a key to an integer, '10' is 2 and not 1. If you build a circuit from a textbook that writes the first qubit first, your results come out with the characters reversed. The cure is a one-line test of the convention before you trust any result, and writing down the order in comments."),
      ],
    },
    {
      id: "shots",
      heading: "Mistake 6: over-reading small differences",
      blocks: [
        p("Because each shot is random, counts fluctuate. A fair outcome in 1,024 shots has a standard deviation of 16 counts, which is 1.6 percentage points. Counts of 489 and 535 are not a sign of a fault; a chi-square check gives 2.07 with a probability of about 0.15 of doing at least this badly by chance."),
        ul(
          "Do not compare two runs by eye and declare a difference when it is less than about two standard deviations.",
          "Do not use 100 shots to estimate a probability to better than 5 percentage points.",
          "Do not chase a 1% deviation on a 1,024-shot run. The sampling alone is 1.6%.",
          "Do use more shots when the difference you care about is small. The error falls as 1/√N, so halving it costs four times the shots."
        ),
        p("The first lesson of this level has the full table of spreads. The point to remember here is that statistics explains many things that look like bugs."),
      ],
    },
    {
      id: "signalling",
      heading: "Mistake 7: entanglement sends messages instantly",
      blocks: [
        p("Entangled qubits show correlations that no classical model can match, so it is tempting to think that measuring one qubit instantly sends something to the other. It does not, and the calculation is short."),
        example(
          "Bob cannot tell what Alice did",
          "Take the Bell state (|00⟩ + |11⟩)/√2. Bob holds the second qubit. Before anything else happens, Bob’s qubit alone is described by the density matrix with 0.5 on the diagonal and zero off the diagonal, which is the maximally mixed state. I computed it.",
          "Suppose Alice measures her qubit in the Z basis. She gets 0 or 1 with probability 1/2, and Bob’s qubit becomes |0⟩ or |1⟩ accordingly. Averaged over her outcomes, Bob’s state is again the maximally mixed state.",
          "Suppose instead Alice measures in the X basis. She gets + or − with probability 1/2, and Bob’s qubit becomes |+⟩ or |−⟩. Averaged, Bob’s state is once more the maximally mixed state. I checked that the conditional states average to 0.5 on the diagonal.",
          "Bob’s statistics are the same whatever Alice does. Only when Alice sends him her results, by ordinary classical means, can he see the correlation. So no message travels faster than light."
        ),
        callout("The one-sentence version", "Entanglement gives correlations that appear when two sets of results are compared. It does not give a way to send a chosen message by itself."),
      ],
    },
    {
      id: "cloning",
      heading: "Mistake 8: copying a qubit with a CNOT",
      blocks: [
        p("A CNOT copies a classical bit: with the target at 0, the control’s value ends up in both. Beginners try the same for a qubit and expect two copies. It works only for |0⟩ and |1⟩."),
        example(
          "A failed copy",
          "Take a control in |+⟩ and a target in |0⟩, then apply CNOT. A true copy would give |+⟩|+⟩, which has amplitude 1/2 on each of the four basis states.",
          "The CNOT instead produces (|00⟩ + |11⟩)/√2, the Bell state. I computed its overlap with |+⟩|+⟩ and the squared overlap is 0.5, so it is only half-way to a copy.",
          "No gate can fix this for all inputs. That is the no-cloning theorem. The qubit’s information is spread over the pair as an entangled state, and neither qubit holds a copy."
        ),
        p("The same fact explains why quantum signals cannot be amplified, which the networking lesson used, and why error correction needs entanglement across many qubits and not simple backup copies."),
      ],
    },
    {
      id: "phase",
      heading: "Mistake 9: confusing amplitude, probability and phase",
      blocks: [
        ul(
          "Amplitude is not probability. The probability is the squared magnitude. Amplitudes 0.6 and 0.8 give probabilities 0.36 and 0.64. Amplitudes −0.6 and 0.8 give the same probabilities.",
          "Counts cannot show signs. A sampler returns only probabilities, so |+⟩ and |−⟩ give the same Z-basis counts.",
          "Global phase does not matter, relative phase does. The state −|+⟩ and the state |+⟩ cannot be told apart by any measurement. But |+⟩ and |−⟩ differ by a relative phase, and an X-basis measurement tells them apart with certainty."
        ),
        p("A frequent bug follows. Someone adds a Z gate to ‘change the answer’ at the end of a circuit before measuring in the Z basis, and sees no change. Z only changes phases, which a Z-basis measurement is blind to. To see a phase, put a Hadamard (or another basis change) between the phase and the measurement, as in the first lesson’s interferometer circuit."),
      ],
    },
    {
      id: "simulator",
      heading: "Mistake 10: expecting hardware to match the simulator",
      blocks: [
        p("On a noiseless simulator the Bell circuit gives only 00 and 11. On a real device you will usually also see a few 01 and 10 results. This is noise, not a bug, and learning to recognise its size is part of the skill."),
        example(
          "How big is a typical deviation? (assumed values)",
          "Suppose each qubit’s readout is wrong 2% of the time, an assumed illustration and not the value for any particular device.",
          "A correct Bell pair reads 00 or 11. The chance that exactly one of the two readouts is wrong is 2 × 0.98 × 0.02 = 0.0392, so about 3.9% of shots show 01 or 10, about 2% each.",
          "In 1,024 shots, that is about 40 shots in the wrong keys, with a spread of about 6. Seeing 30 to 50 would be normal for this assumed noise, and seeing zero would be unusual.",
          "Gate errors add to this. If the CNOT is 99% accurate in some sense, and the Hadamard better, you would expect the total error to be a few percent. The fidelity budget in the hardware lesson shows how errors compound with circuit size."
        ),
        p("The practical rule: first run on the simulator and confirm the ideal answer. Then run on hardware and ask whether the deviation is about the size you would expect from the device’s published error rates. If the deviation is much bigger, look for bugs, such as a circuit that is too deep for the device or a wrong qubit choice. The last lesson of this level covers this workflow."),
      ],
    },
    {
      id: "speedup",
      heading: "Mistake 11: assuming a quantum speed-up is automatic",
      blocks: [
        p("Quantum algorithms speed up only certain problems, and the speed-up can be eaten by overheads. A simple calculation shows how."),
        example(
          "A square-root speed-up against slow quantum operations (assumed ratio)",
          "Search in an unordered list of N = 1,000,000 items. A classical computer needs on average N/2 = 500,000 checks. Grover’s algorithm needs about (π/4)√N = 785 queries. The ratio is 637.",
          "Now suppose, as an assumption, that one quantum query takes 10,000 times longer than one classical check, which is plausible given the speed differences discussed in the hardware lesson once error correction overheads are included.",
          "The quantum time is then 785 × 10,000 = 7.85 million classical-check equivalents, against 500,000. The classical computer wins by a factor of about 16.",
          "Make the list a hundred times longer, N = 10⁸, and the quantum search needs 7,854 queries against 5 × 10⁷. With the same assumed slowness the quantum run takes 7.85 × 10⁷ classical-check equivalents, still 1.6 times slower. The break-even point is where (N/2)/((π/4)√N) = 2√N/π equals the slowness factor 10,000, which gives N of about 2.5 × 10⁸. The break-even size depends on the assumed slowness, and a square-root speed-up needs large problems to pay off."
        ),
        p("This is an illustration with a made-up slowness factor. The lesson is the method: a claimed speed-up should be compared with the best classical algorithm, with realistic per-step costs, at the problem size that matters. The complexity lesson explains which problems have large (exponential) speed-ups and which only have modest ones."),
      ],
    },
    {
      id: "counts",
      heading: "Mistake 12: judging a machine by qubit count",
      blocks: [
        p("A headline qubit count says little by itself. A machine with 1,000 noisy qubits may run fewer useful operations than one with 50 good ones. What matters includes the error per two-qubit gate, the coherence time, the connectivity and how long a circuit can run before errors dominate."),
        example(
          "A quick estimate of useful depth",
          "If a two-qubit gate fails with probability 1%, a circuit with 100 such gates succeeds with probability about 0.99¹⁰⁰ = 0.37. With 0.1% error it is 0.999¹⁰⁰ = 0.90.",
          "A tenfold better gate lets you run roughly ten times as many gates for the same success chance. Doubling the number of qubits does nothing for this.",
          "Also, a ‘physical’ qubit is not a ‘logical’ qubit. The fault-tolerance lessons showed that a useful logical qubit may need hundreds or thousands of physical ones."
        ),
      ],
    },
    {
      id: "code",
      heading: "Mistake 13: using outdated code and tutorials",
      blocks: [
        p("Quantum software changes quickly. The Qiskit 1.0 notes state that qiskit.execute is not available and that qiskit.Aer must be imported from qiskit_aer. The 2.0 notes state that the first-generation primitives, BackendV1 and the c_if method were removed. A tutorial that uses any of these will fail on a current install."),
        ul(
          "Check the date and the Qiskit version of any tutorial.",
          "Print qiskit.__version__ at the top of your scripts.",
          "When an import fails, search the migration notes, not just the error message.",
          "Prefer the documentation of the version you have installed over blog posts."
        ),
        p("Other frameworks have the same issue. The choosing-a-framework lesson discusses how to pick one and how to keep up with changes."),
      ],
    },
    {
      id: "bloch",
      heading: "Mistake 14: reading the Bloch sphere as a normal 3D space",
      blocks: [
        p("The Bloch sphere shows every pure single-qubit state as a point on a sphere. Beginners expect that two states that are completely distinguishable, such as |0⟩ and |1⟩, sit at right angles to each other, as perpendicular axes would. They sit at opposite poles, 180° apart."),
        example(
          "From overlap to angle",
          "The squared overlap of two states with Bloch vectors at angle θ is cos²(θ/2).",
          "|0⟩ and |1⟩ have squared overlap 0, so cos²(θ/2) = 0 and θ = 180°. They are antipodal.",
          "|0⟩ and |+⟩ have squared overlap 0.5, so cos²(θ/2) = 0.5 and θ = 90°. They are perpendicular on the sphere, although they are not orthogonal as vectors.",
          "So ‘orthogonal states’ means opposite points on the sphere. A measurement can tell them apart with certainty precisely because they are as far apart as possible."
        ),
        p("A useful rule: angles on the sphere are double the angles between the state vectors in the underlying two-dimensional space. That doubling explains why a rotation by 2π on the sphere gives −1 on the state, as noted in the rotation-gate section of the circuit-reading lesson."),
      ],
    },
    {
      id: "norm",
      heading: "Mistake 15: forgetting to normalise",
      blocks: [
        p("Amplitudes must satisfy |a|² + |b|² = 1, because probabilities add to one. Writing a state as (0.6, 0.7) is therefore not a valid state, and a toolkit may reject it or silently rescale it, depending on how you build it. I did not check what Qiskit does, so check before you rely on it."),
        example(
          "Fixing a state",
          "For (0.6, 0.7), the squared amplitudes add to 0.36 + 0.49 = 0.85, not 1. The norm is √0.85 = 0.922.",
          "Divide each amplitude by 0.922 to get (0.651, 0.759). Their squares add to 1: 0.424 + 0.576.",
          "The probabilities are then 42.4% and 57.6%. Note that the probabilities are not 36% and 49%: the unnormalised values are not probabilities.",
          "Gates keep the state normalised automatically, which is what ‘unitary’ means. Only when you write states by hand, or load classical data, does normalisation become your job."
        ),
      ],
    },
    {
      id: "unitary",
      heading: "Mistake 16: expecting any operation to be a gate",
      blocks: [
        p("A gate must be reversible: from the output you must be able to recover the input. Mathematically, its matrix U satisfies U†U = I. Some operations people want are not like that. ‘Set this qubit to 0’, which is called reset, throws information away."),
        example(
          "Why reset is not a gate",
          "Try to write ‘map both |0⟩ and |1⟩ to |0⟩’ as a matrix. It is [[1, 1], [0, 0]].",
          "Compute M†M. For this real matrix it is [[1, 1], [1, 1]], which is not the identity. So the operation is not unitary.",
          "On hardware, reset is built from a measurement followed by a conditional flip, or from letting the qubit relax. Qiskit has a reset operation for this, and it is not a gate in the matrix sense.",
          "The same applies to ‘measure’ and to ‘average two states’. If a proposed operation shrinks the set of reachable states, it is not unitary."
        ),
      ],
    },
    {
      id: "hh",
      heading: "Mistake 17: using a Hadamard to “make a random bit” twice",
      blocks: [
        p("A Hadamard on |0⟩ then a measurement gives a fair random bit. Beginners then apply a second Hadamard to get ‘even more random’, and are puzzled when the bit stops being random at all."),
        example(
          "Two Hadamards",
          "H|0⟩ = |+⟩. Applying H again gives back |0⟩, as H is its own inverse. The measurement then returns 0 with probability 1. I computed 1.0.",
          "To get a new random bit, you need a new qubit in |0⟩ or you must reset the old one, apply H once and measure.",
          "The same logic explains why quantum random number generators measure many freshly prepared qubits, not one qubit with many gates."
        ),
        p("A related point about measurement: measuring a qubit twice in the same basis gives the same result the second time, with certainty. The first measurement collapses |+⟩ to |0⟩ or |1⟩, and a second Z measurement then reads that value again. Randomness appears only at the first measurement."),
      ],
    },
    {
      id: "seed",
      heading: "Mistake 18: treating simulator randomness as real randomness",
      blocks: [
        p("A simulator samples with a pseudo-random number generator. Given the same seed, it gives the same counts every time, which is useful for testing and misleading for anyone who thinks it is a physical source of randomness. Real hardware outcomes are random in a way that no seed can reproduce."),
        ul(
          "If you need reproducible tests on a simulator, fix the seed if the toolkit lets you, and note it with your results.",
          "If you want to show quantum randomness, say which device produced the bits. Data from a simulator shows the statistics of the model, not a physical effect.",
          "If two simulator runs give identical counts, that is a sign that a seed is set, not that your circuit is deterministic."
        ),
        p("None of this changes the checks earlier in the lesson. Whether you use a seed or not, the exact probabilities come from the state, and the counts scatter around them with a spread of about √N/2."),
      ],
    },
    {
      id: "more-shots",
      heading: "Mistake 19: believing more shots remove noise",
      blocks: [
        p("More shots shrink the random scatter of the estimate. They do not remove a systematic error, which pushes the answer in one direction no matter how many samples you take."),
        example(
          "Readout error does not average away",
          "Take the Bell state, for which the exact value of ⟨ZZ⟩ is 1. Suppose each qubit’s readout flips with probability 2% (an assumed value).",
          "A reading of ZZ is +1 when the two measured bits agree and −1 when they differ. Each flip changes the sign, and the expected value is multiplied by (1 − 2 × 0.02) for each qubit, giving (0.96)² = 0.9216.",
          "With a million shots the estimate would be very close to 0.9216, with a spread of about 0.0004. It would not approach 1. The remaining gap of 0.078 is the bias from readout error, and no number of shots reduces it.",
          "This is why hardware experiments use error-mitigation methods such as the readout correction (TREX) that IBM’s error-mitigation page describes, which estimate and undo the bias, at the cost of extra circuits."
        ),
        callout("Two kinds of error", "Statistical error shrinks with more shots, as 1/√N. Systematic error, from noise or a bug, stays. If your result is consistently off in the same direction at all shot counts, look for a systematic cause."),
      ],
    },
    {
      id: "scaling",
      heading: "Mistake 20: expecting the simulator to scale",
      blocks: [
        p("A simulator that stores the full state needs 2ⁿ complex amplitudes. In double precision each takes 16 bytes. That grows fast."),
        table(
          ["Qubits", "Amplitudes", "Memory at 16 bytes each"],
          [
            ["20", "1,048,576", "16.8 MB"],
            ["30", "1.07 × 10⁹", "17.2 GB"],
            ["40", "1.10 × 10¹²", "17.6 TB"],
            ["50", "1.13 × 10¹⁵", "18.0 PB"],
          ],
          "Memory for a full state-vector simulation, computed as 2ⁿ × 16 bytes."
        ),
        p("A laptop copes with about 25 to 30 qubits; a cluster with a few dozen terabytes of memory reaches the low forties. Beyond that, exact state-vector simulation is out of reach, and special methods are needed that work only for certain circuit structures, as the simulation lesson explained. So if a program works on 12 qubits, do not assume it will run on 40."),
      ],
    },
    {
      id: "diagnose",
      heading: "A debugging flow: bug, noise or concept?",
      blocks: [
        p("When a result looks wrong, sort the problem into one of three kinds before changing anything."),
        table(
          ["Symptom", "Likely kind", "First check"],
          [
            ["The noiseless simulator gives wrong keys", "Bug in the circuit or a bit-order error", "Print the circuit; test with a single X; check the exact statevector"],
            ["Simulator is right; counts wobble run to run", "Shot noise", "Compare with √N/2; use more shots"],
            ["Simulator is right; hardware gives a few percent extra wrong keys", "Device noise", "Estimate expected error from gate and readout rates"],
            ["Hardware error grows quickly with circuit size", "Depth and gate count", "Count two-qubit gates after transpiling"],
            ["The result is right but you do not understand why", "Concept gap", "Work the small case by hand with a matrix"],
            ["Your answer disagrees with a textbook", "Convention difference", "Check which qubit is on top and which is leftmost"],
          ],
          "Sorting problems before fixing them."
        ),
        p("The common thread is to test small. A circuit on two or three qubits can be checked completely by hand and by exact simulation, and most beginner mistakes show up there."),
      ],
    },
    {
      id: "summary",
      heading: "The mistakes at a glance",
      blocks: [
        table(
          ["Mistake", "Correction", "Quick test"],
          [
            ["Superposition is hidden ignorance", "It is a state with definite phase relations", "Measure |+⟩ in the X basis: 100% against 50% for a mixture"],
            ["All answers are tried at once", "Interference must favour the right answer", "Uniform superposition gives 1/2ⁿ success"],
            ["n qubits hold 2ⁿ readable numbers", "A measurement returns n bits", "Holevo bound"],
            ["Measurement is harmless", "It collapses the state", "H, measure, H gives 0.5 instead of 0"],
            ["Bitstrings read left to right as qubit 0, 1, 2", "Qiskit puts qubit 0 on the right", "X on qubit 1 gives '10'"],
            ["Small count differences are meaningful", "Shot noise is √N/2", "Chi-square check"],
            ["Entanglement sends signals", "Marginals are unchanged", "Bob’s reduced state stays 0.5 on the diagonal"],
            ["CNOT copies a qubit", "No cloning", "Copy of |+⟩ has overlap 0.5"],
            ["Z changes the Z-basis result", "Z only changes phases", "Add a Hadamard before measuring"],
            ["Hardware equals simulator", "Noise adds a few percent errors", "Estimate readout and gate error"],
            ["Speed-up is automatic", "Depends on the best classical algorithm and overheads", "Compute the break-even size"],
            ["More qubits is better", "Quality and connectivity matter", "0.99¹⁰⁰ = 0.37"],
            ["Old tutorial code works", "APIs changed in 1.0 and 2.0", "Check version and date"],
            ["Orthogonal states are perpendicular on the Bloch sphere", "They are antipodal", "cos²(θ/2) = 0 gives θ = 180°"],
            ["Any amplitudes make a state", "They must be normalised", "(0.6, 0.7) has squared sum 0.85"],
            ["Every useful operation is a gate", "Gates are unitary; reset is not", "M†M ≠ I for [[1,1],[0,0]]"],
            ["A second Hadamard adds randomness", "It undoes the first", "H·H = I"],
            ["Simulator randomness is physical", "It is a pseudo-random generator", "Same seed, same counts"],
            ["More shots remove noise", "Only sampling scatter; bias stays", "Readout flips give ⟨ZZ⟩ = 0.9216 at any shot count"],
            ["Simulators scale forever", "Memory doubles per qubit", "30 qubits need 17 GB"],
          ],
          "Twenty common mistakes with a corrective fact and a test that you can run."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["A qubit is in |+⟩ and another is a 50/50 mixture of |0⟩ and |1⟩. Which measurement tells them apart?", "A measurement in the X basis: |+⟩ gives ‘+’ with probability 1 and the mixture gives it with probability 1/2."],
          ["What is the probability of finding a specific bitstring when measuring a uniform superposition of 12 qubits?", "1/2¹² = 1/4,096 = 2.4 × 10⁻⁴."],
          ["A circuit applies X to qubit 3 of a four-qubit register. What is the counts key?", "'1000'."],
          ["After H, a measurement, then H, what is the chance of measuring 1?", "1/2."],
          ["Why does applying Z just before a Z-basis measurement not change the result?", "Z changes only relative phases, and a Z-basis measurement depends only on the squared amplitudes of the basis states."],
          ["A CNOT is applied to |+⟩ and |0⟩. Is the output two copies of |+⟩?", "No. It is the Bell state, and its squared overlap with |+⟩|+⟩ is 0.5."],
          ["A fair outcome shows 560 of 1,024. Is that suspicious? (Use the chi-square values from the first lesson.)", "Yes. 560 versus 464 gives χ² = 9.0 with a probability of about 0.003, so it is unlikely for a fair outcome."],
          ["With 1% two-qubit gate error and 200 gates, what success chance is expected?", "0.99²⁰⁰ = 0.13."],
          ["Why can a classical computer beat Grover’s algorithm even though it is a square-root speed-up?", "If each quantum step is much slower than a classical step, the square-root advantage can be eaten up at moderate sizes."],
          ["Name two Qiskit features that old tutorials use which no longer exist.", "execute (removed in 1.0) and c_if (removed in 2.0). Others: qiskit.Aer import, BasicAer and the V1 primitives."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Bit ordering", url: "https://quantum.cloud.ibm.com/docs/guides/bit-ordering", publisher: "IBM Quantum documentation", note: "Opened. Little-endian convention and the X-on-qubit-1 example." },
    { title: "Primitive input and output", url: "https://quantum.cloud.ibm.com/docs/guides/primitive-input-output", publisher: "IBM Quantum documentation", note: "Opened. Sampler needs measurements, Estimator takes circuits without measurements." },
    { title: "Qiskit v1.0 feature changes", url: "https://quantum.cloud.ibm.com/docs/guides/qiskit-1.0-features", publisher: "IBM Quantum documentation", note: "Opened. Removal of execute, the Aer import and BasicAer." },
    { title: "Qiskit SDK 2.0 release notes", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0", publisher: "IBM Quantum documentation", note: "Opened (first part). Removal of c_if, BackendV1 and V1 primitives." },
  ],
};
