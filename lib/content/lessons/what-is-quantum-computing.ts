import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const whatIsQcLesson: Lesson = {
  slug: "what-is-quantum-computing",
  level: 1,
  levelTitle: "Foundations",
  title: "What is Quantum Computing?",
  seoTitle: "What is Quantum Computing? A Clear, Honest Introduction With Diagrams",
  description:
    "What a quantum computer actually is, why Feynman proposed one, why ‘it tries every answer at once’ is wrong, what interference does, what DiVincenzo’s criteria require, and where the field honestly stands today, with worked examples and sources.",
  intro: [
    "Quantum computing is the idea of building computers whose basic operations follow the rules of quantum mechanics instead of the rules of classical switching circuits. That sentence is easy to say and very easy to misunderstand. Popular accounts usually add that such a machine ‘tries every possible answer at once’. That claim is wrong, and a large part of this lesson is about replacing it with something correct and more interesting.",
    "By the end you will be able to say what a quantum computer is made of, what it is good at, what it is not good at, and how to read a headline about a ‘quantum breakthrough’ without being fooled by it. We cover the history from Feynman’s 1982 proposal to the 2025 results, the one mechanism that gives quantum algorithms their power (interference), the engineering criteria a real machine must meet, and an honest status report with the caveats the press releases leave out.",
    "No advanced mathematics is needed here. A few formulas appear, each one explained in words. If you later want the full machinery, the Level 0 lessons on linear algebra and the math of a qubit provide it.",
  ],
  youWillLearn: [
    "A precise one-paragraph definition of quantum computing, and what it is not.",
    "Why Feynman argued in 1982 that simulating nature needs a quantum machine.",
    "The main milestones: Deutsch, Shor, Grover, error correction, supremacy and advantage experiments.",
    "Why ‘trying all answers at once’ is wrong and how interference really works.",
    "What the three steps prepare, evolve, measure mean in practice.",
    "The five DiVincenzo criteria for a physical quantum computer.",
    "Where hardware stands today, with the numbers and the caveats.",
    "A checklist for judging any quantum computing claim.",
  ],
  prerequisites: [
    { slug: "the-math-of-a-qubit", title: "The Math of a Qubit" },
  ],
  next: [
    { slug: "what-is-a-qubit", title: "What is a Qubit?" },
    { slug: "bit-vs-qubit", title: "Bit vs Qubit" },
    { slug: "superposition", title: "Superposition" },
  ],
  checkedOn: "December 11, 2026",
  refsNote:
    "The explanations on this page are written for this site. Every reference below was opened on 11 December 2026, and each note says what was checked there. Where a full text is paywalled, the note says so. Vendor and press claims are reported as claims.",
  sections: [
    {
      id: "definition",
      heading: "A working definition",
      blocks: [
        p("A quantum computer is a device that stores information in physical systems that obey quantum mechanics, changes that information with carefully controlled physical operations, and reads out a result by measurement. The basic unit of information is the qubit, a two-level quantum system. The basic operations are quantum gates, which are reversible transformations of the qubits’ joint state. The final step, measurement, turns the quantum state into ordinary classical bits that you can print on a screen."),
        p("Three words in that definition carry most of the weight. ‘Controlled’ means the operations must be precise, because the information is fragile. ‘Reversible’ means that, until the final measurement, the machine never throws information away, which is why its evolution is described by unitary matrices rather than by arbitrary functions. ‘Measurement’ means you do not get to look at the whole quantum state. You get a sample from it, and the art of quantum algorithm design is arranging that the sample you get is useful."),
        callout("Short version", "A quantum computer is not a faster classical computer. It is a different kind of machine that is dramatically better at a small number of specific problem families, roughly equal to a classical machine at some, and worse at most everyday tasks."),
        h3("What it is not"),
        ul(
          "It is not a laptop that runs faster. Nobody expects to browse the web or run a spreadsheet on one.",
          "It is not a machine that tries every answer at once. That popular description is the single most common misunderstanding, and it is examined in detail below.",
          "It is not magic that solves every hard problem. Many hard problems have no known quantum speed-up, and for some there is strong evidence that none exists.",
          "It is not science fiction. Small machines exist, are programmable over the internet, and have been used by thousands of researchers and students. What does not yet exist is a large, error-corrected machine that does something commercially useful that no classical computer can do."
        ),
        p("Notice the difference between the last two points. The field has real hardware and real physics results today. The big practical payoff, however, depends on engineering milestones that have not yet been reached. Keeping both facts in mind at the same time is the mark of a well-informed reader."),
      ],
    },
    {
      id: "feynman",
      heading: "Why anyone thought of it: Feynman and simulation",
      blocks: [
        p("The idea did not come from a wish to build faster computers. It came from a difficulty in physics. If you want to predict how a molecule, a magnet or a material behaves, you must in principle track a quantum state. As the previous Level 0 lessons showed, the state of n qubits needs 2ⁿ complex amplitudes. A classical computer that tries to store and update this state exactly runs out of memory very quickly, because the memory needed doubles with every particle added."),
        p("In a 1981 lecture at MIT, published in 1982 as ‘Simulating Physics with Computers’, Richard Feynman made the observation that follows from this. A classical computer seems to be a poor tool for imitating quantum nature, because the cost of the imitation grows exponentially. His proposal was to turn the problem around: build the simulator out of quantum components, so that nature is imitated by something that behaves like nature. The paper also asked what class of quantum systems could play this role, which led to the idea of a universal quantum simulator."),
        example(
          "How big is the memory problem?",
          "Store an n-qubit state as 2ⁿ complex numbers, each using 16 bytes (two 64-bit floating-point values).",
          "For n = 30 the state has 2³⁰ ≈ 1.07 × 10⁹ amplitudes, so about 17 billion bytes, roughly 16 GiB. A good laptop can just manage this.",
          "For n = 40 the memory is 2⁴⁰ × 16 bytes = 16 TiB. That needs a large cluster.",
          "For n = 50 it is 2⁵⁰ × 16 bytes = 2⁵⁴ bytes = 16 PiB, which is beyond all but the very largest supercomputer memories.",
          "Each extra qubit doubles the requirement. Smarter methods (tensor networks, Clifford tricks, sampling) help for particular circuits, but no known trick works for all of them."
        ),
        p("It is worth being precise about what Feynman’s argument shows and what it does not. It gives a strong reason to expect that quantum machines can simulate quantum physics efficiently, and in the decades since this has become one of the most credible applications: chemistry, materials and condensed-matter physics. It does not by itself say that quantum computers speed up every computation. That second question was opened by the work described next."),
      ],
    },
    {
      id: "history",
      heading: "The key milestones",
      blocks: [
        p("The history is short enough to remember as a handful of ideas. Each one answered a question that the previous one raised."),
        diagram("qc-timeline", "Milestones from Feynman’s proposal to recent experiments. Dates are for the first public result or paper."),
        table(
          ["Year", "Result", "Why it mattered"],
          [
            ["1982", "Feynman: simulating physics with computers", "Argued that quantum systems are naturally simulated by quantum machines."],
            ["1985", "Deutsch: a universal quantum computer", "Defined a quantum Turing-machine model and showed a first (small) advantage on a toy problem."],
            ["1994–95", "Shor: factoring and discrete logarithms", "A polynomial-time quantum algorithm for a problem whose classical algorithms are believed to be super-polynomial, with direct consequences for public-key cryptography."],
            ["1996", "Grover: unstructured search", "A quadratic speed-up, about √N steps for N items, for a very general task."],
            ["1996", "Quantum error correction codes (for example Steane)", "Showed that fragile quantum information can in principle be protected, answering the objection that noise would make large machines impossible."],
            ["2019", "Google Sycamore: random circuit sampling", "First widely publicised claim of a task done beyond what classical machines were thought able to do, later challenged by improved classical simulations."],
            ["2024", "Google Willow: below-threshold error correction", "Showed that adding more physical qubits to a surface-code logical qubit reduced its error rate, as theory requires."],
            ["2025", "Google ‘Quantum Echoes’", "A verifiable expectation-value computation reported as about 13,000 times faster than the estimated classical cost."],
          ],
          "A compressed history. The dates and attributions are from the primary papers listed in the references."
        ),
        p("The order matters. Feynman gave the motivation. Deutsch gave the model. Shor and Grover gave the first algorithms that made people outside physics pay attention. Error correction removed what had looked like a fatal objection. The experiments since 2019 are about turning those theoretical ideas into working devices and testing, honestly, whether the devices do what the theory says."),
        h3("The Shor and Grover results in one paragraph each"),
        p("Peter Shor’s algorithm factors an integer in a number of steps that grows only polynomially with the number of digits. The best known classical algorithms take super-polynomial time. This matters because widely deployed public-key cryptography, namely RSA and elliptic-curve schemes, rests on the belief that factoring and the related discrete logarithm problem are hard. It does not mean today’s machines can break your passwords. A machine large and accurate enough to run Shor’s algorithm on cryptographic sizes needs many thousands of error-corrected logical qubits, far beyond what exists."),
        p("Lov Grover’s algorithm searches an unstructured collection of N items using about √N queries, where a classical computer needs about N. This is a quadratic improvement, not an exponential one, and it is provably the best possible for the problem as stated. It is useful as a general-purpose subroutine, but a quadratic gain is easily eaten by the slower speed and higher cost of quantum operations, so it is not an automatic win."),
      ],
    },
    {
      id: "not-parallel",
      heading: "The big misconception: ‘it tries every answer at once’",
      blocks: [
        p("Almost every popular article says that because a qubit can be ‘both 0 and 1’, a computer with 300 qubits can try 2³⁰⁰ answers at the same time and pick the right one. Scott Aaronson, a theoretical computer scientist at the University of Texas at Austin, calls this a ‘fundamental misstep of quantum computing popularization, the one that leads to all the rest’ in his 2021 column for Quanta Magazine. The reason it fails is simple and worth understanding properly."),
        h3("Why parallel checking does not work"),
        p("Suppose you prepare an equal superposition of all 2ⁿ possible inputs to a function and apply the function once. The output state does contain information about every input. But when you measure, you see only one outcome, chosen at random with probability given by the squared magnitude of its amplitude. If all the amplitudes are equal in size, you get a uniformly random answer, which is exactly what you would have got by guessing. Nothing has been gained."),
        p("So a quantum algorithm cannot simply create the superposition and look. It has to do something more, and that something is interference."),
        h3("Amplitudes are not probabilities"),
        p("A probability is a number between 0 and 1 and can only add. An amplitude is a complex number, which has a size and a direction (a phase). When two routes lead to the same outcome, the amplitudes of the two routes are added first, and only then is the result squared to get a probability. Because amplitudes can point in opposite directions, adding them can cancel. Aaronson’s summary is that the goal of a quantum algorithm is to ‘choreograph a pattern of constructive and destructive interference’ so that the wrong answers cancel and the right answer is amplified."),
        diagram("amplitude-interference", "Two paths to the same outcome. In phase, the amplitudes add and the probability rises. Out of phase, they cancel and the outcome never occurs."),
        example(
          "The smallest interference experiment: H then H",
          "Start with a qubit in |0⟩. Apply a Hadamard gate: the state becomes (|0⟩ + |1⟩)/√2. Measuring now would give 0 or 1 with probability ½ each.",
          "Instead of measuring, apply a second Hadamard. Track the amplitude for the outcome |1⟩. Route A: |0⟩ went to |0⟩ (amplitude 1/√2) and then to |1⟩ (amplitude +1/√2), contributing +½. Route B: |0⟩ went to |1⟩ (amplitude 1/√2) and then to |1⟩ (amplitude −1/√2), contributing −½.",
          "The two routes to |1⟩ add to +½ − ½ = 0. The amplitude for |1⟩ is exactly zero.",
          "For the outcome |0⟩, both routes contribute +½, so the amplitude is 1. The qubit returns to |0⟩ with certainty.",
          "If the intermediate state had been ‘really 0 or 1, we just do not know which’, the result would have been a fair coin. It is not. The deterministic result is the signature of interference, and it is the same effect that appears, in a more elaborate form, inside every quantum algorithm."
        ),
        p("This tiny example already refutes the ‘parallel universes’ or ‘tries both’ picture in a useful way. A machine that merely tried both branches independently and kept one at random could never produce the certain outcome |0⟩. The two branches must interact, and that interaction is the computing resource."),
        h3("What a real algorithm adds"),
        p("Shor’s algorithm and Grover’s algorithm are both elaborate versions of the same plan. They prepare a superposition, apply operations that encode the problem’s structure into the phases of the amplitudes, and then apply a final transformation (a quantum Fourier transform in Shor’s case, a repeated ‘inversion about the mean’ in Grover’s) so that the amplitudes for wrong answers cancel while the right ones reinforce. This only works when the problem has structure that the interference can exploit. For a problem with no structure, such as inverting a truly random function, the best that can be done is Grover’s quadratic gain."),
        callout("A sentence you can safely say", "A quantum computer manipulates a set of complex amplitudes so that wrong answers interfere destructively and the right answer interferes constructively. It does not evaluate every answer and then pick the best."),
      ],
    },
    {
      id: "three-steps",
      heading: "What a quantum computation looks like: prepare, evolve, measure",
      blocks: [
        p("Every quantum computation in the standard circuit model has the same three-stage shape."),
        ol(
          "Prepare. Start all qubits in a simple known state, normally |0…0⟩. Preparing this reliably is itself an engineering requirement (it is the second DiVincenzo criterion below).",
          "Evolve. Apply a sequence of quantum gates. Each gate acts on one or two qubits and is a reversible, norm-preserving transformation. Together, the gates implement a large unitary matrix on the full state. This stage is where interference does its work.",
          "Measure. Read each qubit, which yields a classical bit string. Run the whole thing many times (called shots) and build up a histogram, because one shot gives only one random sample."
        ),
        p("This structure explains two features that surprise newcomers. First, the answer of a quantum computation is statistical. An algorithm is designed so that the correct answer appears with high probability, often 2/3 or better, and the user repeats the run or verifies the result classically. Second, the quantity that grows exponentially, the state, is never directly accessible. You pay in engineering for the large state space, but you only collect n bits per shot."),
        example(
          "Reading a histogram",
          "A circuit on 3 qubits is run for 1,000 shots. The counts are: 000 → 497, 111 → 503, and no other string appears.",
          "The estimated probabilities are 0.497 and 0.503. This is what the entangled state (|000⟩ + |111⟩)/√2 predicts: each outcome with probability ½.",
          "The statistical noise on a probability near ½ with 1,000 shots is about √(0.5 × 0.5 / 1000) ≈ 0.016. So 0.497 and 0.503 are fully consistent with ½.",
          "On a real device you would also see small counts for strings like 001 or 110. These come from gate and readout errors. Their size is a direct measure of the machine’s quality."
        ),
        diagram("qc-stack", "The layers of a quantum computing system. A fault-tolerant machine needs every layer to work, and today the physical and error-correction layers are the bottleneck."),
        p("The diagram also shows why the phrase ‘a 1,000-qubit computer’ says little by itself. The physical qubits at the bottom are only the raw material. What an application can use are logical qubits, which are built by spreading information over many physical qubits and continuously correcting errors. How many physical qubits are needed per logical qubit depends on the error rate of the hardware and on the code used, and it can range from tens to thousands."),
      ],
    },
    {
      id: "strengths",
      heading: "What quantum computers are good at, and what they are not",
      blocks: [
        p("The honest picture is a short list of promising problem families, each with a different level of evidence. The table separates what is proven, what is strongly supported, and what is hoped for."),
        table(
          ["Problem family", "Quantum advantage", "Evidence level", "Caveat"],
          [
            ["Simulating quantum systems (chemistry, materials)", "Possibly exponential for some systems", "Strong theoretical reasons since Feynman; no practical advantage demonstrated yet", "Classical methods are very good for many molecules; the advantage may be limited to strongly correlated systems"],
            ["Factoring and discrete logarithms", "Super-polynomial (Shor)", "Proven algorithm; hardness of classical factoring is believed, not proven", "Needs large error-corrected machines"],
            ["Unstructured search", "Quadratic (Grover)", "Proven optimal for the oracle model", "Overheads can cancel a quadratic gain"],
            ["Optimisation (logistics, portfolios)", "Unclear; mostly quadratic at best", "Little firm evidence of practical speed-up", "Marketing often runs ahead of proofs"],
            ["Machine learning", "Specific linear-algebra tasks only", "Several claimed speed-ups were later matched by classical ‘dequantised’ algorithms", "Loading classical data into a quantum state can erase the gain"],
            ["Everyday computing (web, databases, spreadsheets)", "None", "Not expected", "Classical machines remain far better"],
          ],
          "A guide to where quantum speed-ups are and are not expected."
        ),
        p("Two general rules help when reading the table. First, a quantum advantage almost always needs a problem with exploitable mathematical structure (periodicity, symmetry, a Hamiltonian that is naturally quantum). Second, the advantage has to survive the cost of getting data in and results out. A speed-up on the middle step of a pipeline is worth nothing if the input or output step is slow."),
        callout("Complexity class in one line", "The class of problems efficiently solvable on a quantum computer is called BQP. It is believed to be larger than P (efficient classical computation) but not to contain the NP-complete problems. The Level 5 lesson on complexity theory explains this properly."),
      ],
    },
    {
      id: "noise",
      heading: "The central difficulty: noise",
      blocks: [
        p("A classical bit is either high voltage or low voltage, and the gap between those levels is huge compared with the thermal jitter, so the bit stays put for years. A quantum state has no such margin. A qubit’s amplitudes are continuous numbers, and any unwanted interaction with the environment, a stray photon, a fluctuating magnetic field, a defect in a material, nudges them. Two kinds of damage matter."),
        ul(
          "Energy relaxation (timescale T1): an excited qubit decays to its ground state. This is the loss of the |1⟩ population.",
          "Dephasing (timescale T2): the relative phase between |0⟩ and |1⟩ drifts, which scrambles the interference patterns described above. A general bound is T2 ≤ 2·T1."
        ),
        p("Every gate also has an imperfection of its own because the control pulses are never exactly right. Together, these effects limit how many operations can be done before the answer is spoiled. A rough way to think about it: if each operation fails independently with probability ε, then a circuit of N operations succeeds with probability about (1 − ε)ᴺ ≈ e^(−εN)."),
        example(
          "How deep a circuit can you run without error correction?",
          "Take a two-qubit gate error of ε = 0.5% = 0.005.",
          "A circuit with N = 200 such gates succeeds with probability about e^(−0.005 × 200) = e^(−1) ≈ 0.37.",
          "With N = 1,000 gates the success probability is e^(−5) ≈ 0.0067, well under 1%.",
          "For an algorithm that needs billions of operations, such as a cryptographically relevant run of Shor’s algorithm, you would need ε below roughly 10⁻⁹ per operation. No physical qubit comes close, which is why error correction is not optional."
        ),
        h3("Error correction: redundancy without copying"),
        p("Classical computers protect data by making copies and voting. Quantum information cannot be copied, as the next lesson shows. The remedy is to spread one logical qubit across many physical qubits in an entangled code and to measure carefully chosen parity checks (syndromes) that reveal where an error occurred without revealing the encoded data. The leading design for superconducting qubits is the surface code, a two-dimensional grid of physical qubits in which the logical error rate falls exponentially as the grid grows, provided the physical error rate is below a threshold."),
        p("That last condition is critical. Below the threshold, adding qubits helps. Above it, adding qubits makes things worse, because more qubits mean more places for errors to occur. Demonstrating that a real device is below threshold was therefore a major goal, and it is the headline of the 2024 Willow experiment described below."),
        diagram("error-threshold", "Logical error rate against code size. Below the threshold, bigger codes win. Above it, they lose. The curves are schematic, not data."),
      ],
    },
    {
      id: "divincenzo",
      heading: "What a physical quantum computer needs: the DiVincenzo criteria",
      blocks: [
        p("In 2000 David DiVincenzo published a short list of requirements that any physical system must meet to serve as a gate-model quantum computer. They are still the standard checklist, and they are useful because they turn the vague question ‘is this technology promising?’ into five concrete questions."),
        table(
          ["#", "Criterion", "Plain meaning", "Typical difficulty"],
          [
            ["1", "A scalable physical system with well-characterised qubits", "You can make many identical, well-understood two-level systems, not just one", "Fabrication yield, uniformity, wiring and cooling grow with size"],
            ["2", "Ability to initialise the qubits to a simple state", "You can reliably reset to |0…0⟩", "Reset must be fast and accurate, and repeated mid-circuit for error correction"],
            ["3", "Long relevant decoherence times", "Coherence time much longer than a gate time", "The ratio of coherence time to gate time sets how many operations fit"],
            ["4", "A universal set of quantum gates", "Single-qubit rotations plus at least one entangling two-qubit gate", "Two-qubit gates are the hardest and noisiest operations on every platform"],
            ["5", "A qubit-specific measurement capability", "You can read each qubit individually and reliably", "Readout must be fast and accurate without disturbing neighbours"],
          ],
          "The five DiVincenzo criteria for computation. Two further criteria cover communication (converting stationary qubits to ‘flying’ qubits, and transmitting them faithfully)."
        ),
        p("Criteria 3 and 4 interact in a way that explains most of the news in the field. What matters is not coherence time alone, nor gate speed alone, but how many gates fit inside the coherence time, and above all how accurate each gate is. A platform with long coherence but slow gates, and one with short coherence but fast gates, can have a similar number of operations available. Accuracy per gate then decides whether error correction can work."),
        example(
          "Operations per coherence time",
          "Suppose a platform has T1 = 85 µs and a two-qubit gate takes 50 ns. (The 85 µs figure is a measured transmon example in the Krantz et al. review; the 50 ns gate time is an assumed round number for illustration.)",
          "The number of gate times inside one T1 is 85 µs / 50 ns = 85,000 ns / 50 ns = 1,700.",
          "Now compare a trapped-ion system with coherence of seconds but gates taking, say, 100 µs. One second divided by 100 µs is 10,000 gates.",
          "Both are in the same broad range, which is why neither platform is declared the winner by this ratio. Gate error, connectivity and scale are what separate them."
        ),
      ],
    },
    {
      id: "status",
      heading: "Where the hardware honestly stands",
      blocks: [
        p("The following results are the ones most often quoted. For each, the number is given together with what it does and does not show."),
        h3("Random circuit sampling: Sycamore (2019) and Willow (2024)"),
        p("Random circuit sampling asks a device to run a random circuit and produce samples from its output distribution. It is chosen because it is hard to simulate classically and easy for the device to do, not because the output is useful. Google’s 2019 Sycamore experiment claimed a task that would take a supercomputer thousands of years. IBM argued at the time that better classical methods could cut that estimate sharply, and later classical simulations narrowed the gap further. The lesson is that ‘supremacy’ claims are moving targets: they are a race between quantum hardware and classical algorithm design."),
        p("In December 2024 Google reported the Willow chip, with 105 superconducting qubits. The more important result was not the sampling benchmark but the error-correction experiment. Using surface codes of increasing size (distances 3, 5 and 7), Google reported that the logical error rate fell by roughly a factor of two with each step up in size. That is the below-threshold behaviour theory requires. This is the first clear sign, on real hardware, that the scaling argument works. It is still a memory experiment: a single logical qubit that stores information well, not a machine performing a long logical computation."),
        h3("Quantum Echoes (October 2025)"),
        p("Google Quantum AI reported a result, published in Nature, based on an out-of-time-order correlator (OTOC), which measures how quickly quantum information spreads through a many-body system. The experiment ran on Willow. According to Google’s own blog post, the run took about two hours, and the authors estimate that the best classical approach on a leading supercomputer would need about 13,000 times longer. The result is described as verifiable because it is an expectation value, which another quantum computer should reproduce, instead of a one-off random sample."),
        callout("Read the caveats in the same post", "Google states that the beyond-classical result applies to a set of benchmarking circuits, not a practical problem. The 13,000× figure is an estimate from the authors’ classical analysis, not a measured classical run. A related NMR demonstration, which would connect the method to molecular structure, was a preprint awaiting peer review and was not itself beyond classical. The usefulness the authors anticipate is their expectation, not a demonstrated result."),
        h3("Gate accuracy records"),
        p("Error correction depends on gate accuracy, so records here matter. In 2025 an Oxford group reported single-qubit gates on a trapped calcium ion with an error of about 1.5 × 10⁻⁷, roughly one error in 6.7 million operations, using microwave rather than laser control. The same report notes that two-qubit gates remain much worse, with the best demonstrations around one error in 2,000 at that time, and that improving them is crucial. In October 2025 IonQ published a preprint claiming an estimated two-qubit gate fidelity of 99.99% on its trapped-ion QCCD architecture. That is a vendor claim based on a benchmark of about a thousand gates on one qubit pair, and the preprint had not been peer reviewed when the blog post appeared."),
        p("Notice that these two results are not contradictory, and also not directly comparable. One is a single-qubit gate on one ion, the other a two-qubit gate on a particular pair measured with a particular benchmark. Comparing headline fidelities without checking what was measured is a common source of confusion."),
        h3("Roadmaps"),
        p("IBM’s June 2025 announcement states a target of a large-scale fault-tolerant machine named Starling by 2029, designed to run 100 million quantum operations on 200 logical qubits, installed in a new IBM Quantum Data Center in Poughkeepsie, New York. The announced path passes through processors named Loon (2025), Kookaburra (2026) and Cockatoo (2027), and a later system, Blue Jay, aimed at 1 billion operations on 2,000 logical qubits. IBM says its approach uses quantum low-density parity-check (qLDPC) codes, which it states cut error-correction overhead by about 90 percent compared with other leading codes. A roadmap is a plan and a statement of intent. Dates in this field have slipped before, and you should treat 2029 as a target."),
        table(
          ["Claim", "What it shows", "What it does not show"],
          [
            ["Sycamore 2019 supremacy", "A device can do a hard-to-simulate sampling task", "Anything useful; classical methods later closed much of the gap"],
            ["Willow 2024 below threshold", "Bigger surface codes gave lower logical error", "A long, useful logical computation"],
            ["Quantum Echoes 2025", "A verifiable expectation value with estimated 13,000× classical cost", "A practical application; a measured classical run time"],
            ["Oxford 1.5 × 10⁻⁷ single-qubit error", "Single-qubit gates can be extremely accurate", "That two-qubit gates, which dominate overhead, are as good"],
            ["IonQ 99.99% two-qubit estimate", "A vendor-reported high-fidelity gate benchmark", "Peer-reviewed confirmation, or performance across a whole large machine"],
            ["IBM Starling 2029", "A concrete architectural plan", "That it will be delivered on time"],
          ],
          "Recent claims, matched with their limits."
        ),
      ],
    },
    {
      id: "security",
      heading: "Why you may already be affected: cryptography",
      blocks: [
        p("The one area where quantum computing already changes what organisations do today is cryptography. Public-key schemes in common use, RSA and elliptic-curve cryptography, would be broken by a sufficiently large machine running Shor’s algorithm. Such a machine does not exist. But encrypted data can be recorded today and decrypted later, an idea often called ‘harvest now, decrypt later’, so data that must stay secret for decades is already at risk in principle."),
        p("The response is post-quantum cryptography: new classical algorithms, designed to run on ordinary computers, that are believed to resist both classical and quantum attacks. In August 2024 the US National Institute of Standards and Technology published its first finalised post-quantum standards, including a lattice-based key-encapsulation standard (FIPS 203) and signature standards. Migrating systems to these takes years, so many organisations have begun planning now."),
        callout("Do not confuse the two ideas", "Post-quantum cryptography runs on normal computers and defends against quantum attacks. Quantum cryptography, such as quantum key distribution, uses quantum hardware to distribute keys. They solve related problems in very different ways. Level 7 covers both."),
        p("Grover’s algorithm matters less here. It roughly halves the effective bit-length of a symmetric key, so a 128-bit key behaves like a 64-bit one against an idealised quantum search, and 256-bit keys keep a comfortable margin. In practice, the overheads of running Grover’s algorithm on such huge search spaces make the threat smaller than this simple count suggests."),
      ],
    },
    {
      id: "claims",
      heading: "How to read a quantum computing headline",
      blocks: [
        p("Because the field attracts both genuine excitement and heavy marketing, it helps to have a fixed set of questions. Apply them to any announcement."),
        ol(
          "Physical or logical? A count of physical qubits says little. Ask how many logical qubits, at what logical error rate, are claimed.",
          "What is the error rate, and of what? Single-qubit and two-qubit gate errors, readout errors and idle errors differ by orders of magnitude. A single quoted ‘fidelity’ hides this.",
          "What was the task? Is it a benchmark designed to be hard for classical machines, or a problem anyone would want solved?",
          "How was the classical comparison made? Was the classical time measured, or estimated? Was the best classical algorithm used? Were the authors’ classical baselines tested by others?",
          "Is it peer reviewed? Preprints and company blog posts are not worthless, but they are not confirmed.",
          "Who is speaking? A paper’s own limitations section is usually more careful than the press release written about it.",
          "Does the claim match the roadmap logic? For example, a claim of breaking encryption requires thousands of logical qubits, and no machine has them."
        ),
        example(
          "Applying the checklist",
          "Headline: ‘Company X unveils a 1,000-qubit computer that solves problems in minutes that would take supercomputers millennia.’",
          "Q1: 1,000 physical qubits. How many logical? Probably none, since 1,000 physical qubits at typical overhead gives at most a handful of logical qubits, so no error-corrected computation.",
          "Q2: No error rates given. Without a two-qubit gate error, the circuit depth that can run is unknown.",
          "Q3 and Q4: The task is likely a sampling benchmark, and ‘millennia’ is an estimate for a particular classical method. Past experience (Sycamore) shows such estimates can shrink.",
          "Verdict: possibly a real engineering achievement, but the headline does not establish a useful quantum advantage. You would look for the paper and read its error numbers."
        ),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings, corrected",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["It tries all answers at once", "It creates a superposition and uses interference to concentrate probability on the right answer. Measuring an unstructured superposition gives a random result."],
            ["A qubit is ‘both 0 and 1’", "A qubit is in a state with amplitudes for 0 and 1. Measuring gives one of them. ‘Both’ is shorthand for a state that is neither definitely 0 nor definitely 1."],
            ["More qubits always means more power", "Quality matters as much as quantity. A few hundred high-quality, error-corrected qubits can outdo thousands of noisy ones."],
            ["Quantum computers will replace classical ones", "They are specialised accelerators, expected to be used alongside classical machines, which handle control, data and error decoding."],
            ["Quantum computers can already break encryption", "No. They lack the logical qubits and operation counts. The risk is future, and migration to post-quantum cryptography is the response."],
            ["Quantum advantage means usefulness", "Advantage on a benchmark is a scientific milestone. Useful advantage on an application has not yet been convincingly shown."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        p("Try each problem before opening its answer. The numbers are chosen so that you can work them by hand."),
        check(
          ["Memory for a state vector uses 16 bytes per amplitude. How much memory does an exact 45-qubit state need, in TiB?", "2⁴⁵ × 16 bytes = 2⁴⁹ bytes. Since 1 TiB = 2⁴⁰ bytes, this is 2⁹ = 512 TiB."],
          ["After H then H on |0⟩, why is the outcome always 0?", "Two routes lead to |1⟩ with amplitudes +½ and −½, which cancel. Both routes to |0⟩ contribute +½, giving amplitude 1."],
          ["A circuit has 400 gates, each failing with probability 0.002 independently. About what is the chance of no error?", "e^(−0.002 × 400) = e^(−0.8) ≈ 0.45, so about 45%."],
          ["Why does a superposition of all inputs not by itself give a speed-up?", "Measuring it returns one random input’s result. The speed-up only comes if interference arranges that the measurement likely returns the useful answer."],
          ["Name the two physical processes behind decoherence and the bound that links their time constants.", "Energy relaxation (T1) and dephasing (T2). T2 cannot exceed 2·T1."],
          ["Google reports a 13,000× classical cost for Quantum Echoes. Give two reasons not to read it as ‘quantum computers are now useful’.", "The task is a benchmarking circuit set, not a practical problem. The factor is an estimate from the authors’ classical analysis, not a measured run."],
          ["A grid error-correcting code is below threshold. What happens to the logical error rate when the grid is made bigger?", "It decreases, in the surface code roughly exponentially with code distance. Above threshold, it would increase."],
          ["Why does ‘harvest now, decrypt later’ make post-quantum migration urgent even though no large quantum computer exists?", "Data recorded today could be decrypted later when such a machine exists, so data needing long-term secrecy is exposed now."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Simulating Physics with Computers", url: "https://link.springer.com/article/10.1007/BF02650179", publisher: "International Journal of Theoretical Physics 21, 467–488, R. P. Feynman, 1982", note: "Opened 11 December 2026. Publisher page checked for title, author, volume, pages and date; the full text is behind a paywall, so Feynman's argument is cited through Preskill's account below." },
    { title: "Quantum computing 40 years later", url: "https://arxiv.org/abs/2106.10522", publisher: "J. Preskill, arXiv:2106.10522", note: "Opened 11 December 2026 (abstract and PDF). Checked, section 1.1 on Feynman's 1981 talk: a many-particle quantum state cannot be simulated efficiently with a normal computer, but could be simulated with quantum computer elements; 'if you want to make a simulation of Nature, you'd better make it quantum mechanical'." },
    { title: "Quantum theory, the Church–Turing principle and the universal quantum computer", url: "https://royalsocietypublishing.org/doi/10.1098/rspa.1985.0070", publisher: "Proceedings of the Royal Society A 400, 97–117, D. Deutsch, 1985", note: "Opened 11 December 2026. Abstract checked: a universal quantum computer as the quantum generalization of the Turing machine; 'quantum parallelism' lets certain probabilistic tasks be performed faster; no computation of non-recursive functions." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "P. W. Shor, arXiv:quant-ph/9508027", note: "Opened 11 December 2026. Checked: polynomial-time quantum algorithms for factoring and discrete logarithms; submitted 31 August 1995." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "L. K. Grover, arXiv:quant-ph/9605043", note: "Opened 11 December 2026. Checked: search of N items in O(√N) steps; submitted 31 May 1996." },
    { title: "Simple quantum error correcting codes", url: "https://arxiv.org/abs/quant-ph/9601029", publisher: "A. M. Steane, arXiv:quant-ph/9601029", note: "Opened 11 December 2026. Checked: submitted 30 January 1996; codes that protect quantum information against errors." },
    { title: "The Physical Implementation of Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0002077", publisher: "D. P. DiVincenzo, arXiv:quant-ph/0002077 (25 February 2000)", note: "Opened 11 December 2026. (abstract and PDF). Checked the five requirements, in the paper's words: a scalable physical system with well characterized qubits; initialization to a simple fiducial state; long relevant decoherence times, much longer than the gate operation time; a universal set of quantum gates; a qubit-specific measurement capability; plus two for communication, interconverting stationary and flying qubits and faithfully transmitting flying qubits." },
    { title: "What Makes Quantum Computing So Hard to Explain?", url: "https://www.quantamagazine.org/why-is-quantum-computing-so-hard-to-explain-20210608/", publisher: "Quanta Magazine, Scott Aaronson, June 8, 2021", note: "Opened 11 December 2026. Checked: Aaronson described as a professor of computer science at the University of Texas at Austin; 'try all answers at once' called the fundamental misstep of popularization; 'amplitudes are not probabilities'; contributions can interfere destructively and cancel; algorithms choreograph constructive and destructive interference; 'quantum computers will not revolutionize everything'." },
    { title: "A Quantum Engineer’s Guide to Superconducting Qubits", url: "https://arxiv.org/abs/1904.06560", publisher: "P. Krantz et al., arXiv:1904.06560 (Applied Physics Reviews)", note: "Opened 11 December 2026. Checked: T1 and T2 terminology; example T1 = 85 µs and echo T2 = 120 µs; T2 can never be larger than 2T1." },
    { title: "Quantum Supremacy Using a Programmable Superconducting Processor", url: "https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/", publisher: "Google Research blog, John Martinis and Sergio Boixo, October 23, 2019", note: "Opened 11 December 2026. Checked: Sycamore with 54 qubits, 53 used; benchmark in 200 seconds; estimate of 10,000 years for the fastest supercomputer." },
    { title: "Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits", url: "https://arxiv.org/abs/1910.09534", publisher: "E. Pednault et al. (IBM), arXiv:1910.09534, 21 October 2019", note: "Opened 11 December 2026. Checked: IBM's estimate that the Sycamore task could be simulated in about 2.55 days on the Summit supercomputer using secondary storage." },
    { title: "Solving the sampling problem of the Sycamore quantum circuits", url: "https://arxiv.org/abs/2111.03011", publisher: "F. Pan, K. Chen, P. Zhang, arXiv:2111.03011 (Physical Review Letters)", note: "Opened 11 December 2026. Checked: one million bitstrings for the 53-qubit, 20-cycle circuits in about 15 hours on 512 GPUs, at fidelity about 0.0037." },
    { title: "Meet Willow, our state-of-the-art quantum chip", url: "https://blog.google/technology/research/google-willow-quantum-chip/", publisher: "Google, Hartmut Neven, December 9, 2024", note: "Opened 11 December 2026. Checked: 105 qubits; random circuit sampling in under five minutes against an estimated 10²⁵ years on a leading supercomputer; error rate halved at each step from 3×3 to 5×5 to 7×7, described as below threshold." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI and collaborators, arXiv:2408.13687 (Nature, 2024)", note: "Opened 11 December 2026. Checked: distance-7 code with 101 qubits; Λ = 2.14 ± 0.02; 0.143% error per cycle." },
    { title: "A verifiable quantum advantage", url: "https://research.google/blog/a-verifiable-quantum-advantage/", publisher: "Google Research, Xiao Mi and Kostyantyn Kechedzhi, October 22, 2025", note: "Opened 11 December 2026. Checked: experiments on Willow took about 2 hours; estimated 13,000 times longer on a classical supercomputer; beyond-classical for a set of benchmarking circuits; the molecular NMR demonstration is a preprint to be submitted for peer review and is not yet beyond classical." },
    { title: "IBM Sets the Course to Build World’s First Large-Scale, Fault-Tolerant Quantum Computer", url: "https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center", publisher: "IBM Newsroom, June 10, 2025", note: "Opened 11 December 2026. Checked: Starling to be delivered by 2029 in a new IBM Quantum Data Center in Poughkeepsie, New York; 200 logical qubits; 100 million quantum operations." },
    { title: "Oxford physicists set new world record for qubit operation accuracy", url: "https://www.ox.ac.uk/news/2025-06-10-oxford-physicists-set-new-world-record-qubit-operation-accuracy", publisher: "University of Oxford, 10 June 2025", note: "Opened 11 December 2026. Checked: one error in 6.7 million operations (about 1.5 × 10⁻⁷) on a trapped calcium ion with microwave control; two-qubit gates around one error in 2,000 in the best demonstrations to date." },
    { title: "Accelerating towards fault tolerance: unlocking 99.99% two-qubit gate fidelity", url: "https://www.ionq.com/blog/accelerating-towards-fault-tolerance-unlocking-99-99-two-qubit-gate", publisher: "IonQ blog, October 21, 2025", note: "Opened 11 December 2026. Checked: an estimated two-qubit fidelity of 99.99%; technical paper released on arXiv; peer review not mentioned. Reported here as a vendor claim." },
    { title: "FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard", url: "https://csrc.nist.gov/pubs/fips/203/final", publisher: "NIST, 13 August 2024", note: "Opened 11 December 2026. Checked: publication date; ML-KEM; security based on the Module Learning with Errors problem." },
  ],
};
