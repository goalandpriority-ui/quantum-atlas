import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const badAtLesson: Lesson = {
  slug: "what-quantum-computers-are-bad-at",
  level: 1,
  levelTitle: "Foundations",
  title: "What Quantum Computers Are Bad At",
  seoTitle: "What Quantum Computers Are Bad At: Big Data and I/O, Slow Logical Operations, Quadratic Speed-ups, NP-complete Problems, Reading Out Answers, Copying and Storing Data, and Why They Will Be Special-Purpose Accelerators",
  description:
    "A sourced list of tasks quantum computers are not expected to help with, and why, with numbers: a hypothetical 10,000-logical-qubit machine has about 1 Gbit/s of data bandwidth against 10,000 Gbit/s for one classical chip (Hoefler, Häner and Troyer), so loading 1 TB takes about 2.2 hours versus 0.8 s; its 10.5 thousand fp16 multiplications per second against 550 trillion on a comparable ASIC leave a quadratic speed-up room for only 0.2 floating-point operations per oracle call within two weeks; black-box search cannot beat square-root (BBBV); n qubits yield at most n bits per measurement; unknown states cannot be copied; and today's qubits hold their state for tens of microseconds. Sourced to the papers' own analyses.",
  intro: [
    "Popular accounts of quantum computing list what it might do. This lesson lists what it is not expected to do well, which is just as useful for understanding the field and much more useful for judging claims.",
    "The list is not a matter of opinion. Each item follows from a theorem, from the physics of measurement, or from published resource analyses by researchers who build quantum computers. Most items come with a number. Some limits may soften as technology improves; others are permanent features of quantum mechanics.",
    "Figures from papers are quoted as their authors give them; our reproductions of their arithmetic are labelled as QuantumAtlas calculations.",
  ],
  youWillLearn: [
    "Why data-heavy problems favour classical computers: the input/output bottleneck, with numbers.",
    "Why each logical operation on a fault-tolerant quantum computer is millions of times slower than on a classical chip.",
    "Why quadratic speed-ups are unlikely to pay off, and how large the speed-up must be instead.",
    "Why quantum computers are not expected to solve NP-complete problems efficiently.",
    "Why reading out an answer, copying data and storing data are hard for quantum systems.",
    "Which applications published analyses classify as promising and which as dead ends with current algorithms.",
  ],
  prerequisites: [
    { slug: "kinds-of-quantum-speedup", title: "Kinds of Quantum Speed-up" },
    { slug: "the-nisq-era", title: "The NISQ Era" },
  ],
  next: [
    { slug: "quantum-applications-map", title: "A Map of Quantum Computing Applications" },
    { slug: "qubit-types-at-a-glance", title: "Qubit Types at a Glance" },
  ],
  checkedOn: "December 10, 2026",
  refsNote:
    "The explanations, examples and arithmetic on this page were written and computed for this site (QuantumAtlas calculation in Python). Resource figures are the cited authors' own assumptions and estimates and are labelled as theirs. Each reference below was opened on 10 December 2026; the note on each says what was checked there.",
  sections: [
    {
      id: "framing",
      heading: "Accelerators, not replacements",
      blocks: [
        p("Preskill's NISQ paper puts it plainly: at least in the near term, quantum computers are likely to be special-purpose devices, which most users will access via the cloud. The analyses below explain why that is likely to remain true well beyond the near term. A quantum computer is better thought of as an accelerator attached to a classical computer, used for the parts of a problem where it has a large enough advantage, and nothing else."),
        p("The most systematic recent analysis is by Torsten Hoefler, Thomas Häner and Matthias Troyer, of Microsoft and ETH Zurich, in a paper posted in July 2023 titled 'Disentangling Hype from Practicality: On Realistically Achieving Quantum Advantage'. They deliberately err on the side of quantum: they compare a single classical chip that can be built today, similar to an NVIDIA A100 GPU or a special-purpose chip (ASIC) with the same number of transistors, against a hypothetical future quantum computer with 10,000 error-corrected logical qubits, 10 µs logical gates, gates on all qubits at once and all-to-all connectivity. They note in a footnote that no known error-correction scheme actually allows simultaneous gates with all-to-all connectivity without a slowdown, so these assumptions favour the quantum machine."),
        table(
          ["Capability", "Classical GPU (A100-class)", "Classical ASIC (same transistors)", "Future quantum (10,000 logical qubits)"],
          [
            ["I/O bandwidth", "10,000 Gbit/s", "10,000 Gbit/s", "1 Gbit/s"],
            ["16-bit floating-point multiply-adds", "195 trillion/s", "550 trillion/s", "10.5 thousand/s"],
            ["32-bit integer multiply-adds", "9.75 trillion/s", "215 trillion/s", "0.83 thousand/s"],
            ["Binary logical operations", "4,992 trillion/s", "77,000 trillion/s", "235 thousand/s"],
          ],
          "Table 1 of Hoefler, Häner and Troyer (arXiv:2307.00523). Authors' estimates; the quantum column is optimistic by design.",
        ),
        p("The gap in raw operation rate is ten orders of magnitude for arithmetic. Everything below follows from that gap, from the bandwidth gap, and from what quantum mechanics allows."),
      ],
    },
    {
      id: "bigdata",
      heading: "1. Big data",
      blocks: [
        p("A quantum computer can only work on data that has been loaded into qubits, and loading is done by gates. Hoefler et al. assume just one gate per input bit and use all 10,000 qubits for reading, which gives their future machine an I/O bandwidth of about 1 Gbit/s, 10,000 times smaller than a classical chip's. Their conclusion is direct: any problem limited by accessing classical data, such as search in databases, will be solved faster by classical computers, and quantum computers will be practical for 'big compute' problems on small data, not big data problems."),
        table(
          ["Data to load", "Classical chip at 10,000 Gbit/s", "Future quantum at 1 Gbit/s"],
          [
            ["1 GB (8 × 10⁹ bits)", "0.0008 s", "8 s"],
            ["1 TB (8 × 10¹² bits)", "0.8 s", "about 2.2 hours"],
            ["1 PB (8 × 10¹⁵ bits)", "about 13 minutes", "about 93 days"],
          ],
          "Time just to read the data once at the bandwidths in Hoefler et al.'s Table 1. QuantumAtlas calculation.",
        ),
        p("No speed-up in the processing can recover time lost before processing starts. This is why proposals that apply Grover search to a large stored database, or quantum linear algebra to a large stored matrix, are unpromising: reading the database or matrix once already takes longer than a classical computer needs to finish."),
        p("Preskill raised the same point about QRAM, the hypothetical memory that would hold N numbers in log₂ N qubits: the cost of encoding large classical data sets 'can nullify the potential advantages'."),
      ],
    },
    {
      id: "readout",
      heading: "2. Reading out large answers",
      blocks: [
        p("Output is limited too. A register of n qubits can hold a state with 2ⁿ amplitudes, but measuring it gives n bits. Preskill states the consequence for a vector stored in log N qubits: 'we can acquire no more than log N bits of classical information in a single-shot measurement of log N qubits'. Learning the whole vector would take a number of repetitions at least comparable to N."),
        p("This is why the HHL linear-systems algorithm, as its abstract states, targets an expectation value such as x†Mx rather than the solution vector x itself. Hoefler et al. note that a potentially exponential speed-up in linear algebra 'vanishes when the matrix has to be loaded from classical data, or when the full solution vector should be read out'."),
        table(
          ["Qubits", "Amplitudes in the state", "Bits per measurement"],
          [
            ["10", "1,024", "10"],
            ["30", "about 1.07 billion", "30"],
            ["50", "about 1.13 × 10¹⁵", "50"],
          ],
          "QuantumAtlas calculation.",
        ),
        p("Algorithms that succeed despite this ask small questions of large quantum states: is there a period, what is this energy, which of two cases holds. Problems whose answer is itself a large object are poorly suited."),
      ],
    },
    {
      id: "slowops",
      heading: "3. Ordinary arithmetic",
      blocks: [
        p("A fault-tolerant quantum computer does arithmetic by reversible circuits of Toffoli-type gates, each of which needs a distilled magic state. Hoefler et al. work out what a multiplier costs. An N-bit multiplication built from N controlled adders needs 2N² CCZ states and 5N − 1 qubits. For the 10-bit mantissa of a 16-bit floating-point number, that is 200 CCZ states and about 50 qubits, plus space for magic-state factories, which they estimate at 77 logical qubits each, using 5.5 factories per multiplier."),
        math([
          "Qubits per multiplier ≈ 5N + 5.5 × 77 = 50 + 423.5 = 473.5",
          "Multipliers on 10,000 logical qubits ≈ 21",
          "Rate ≈ (10⁵ cycles/s ÷ 200 cycles per multiplication) × 21 ≈ 10.5 thousand multiplications/s",
        ]),
        p("Ten thousand multiplications per second, against hundreds of trillions for a single modern chip: a ratio of about 5 × 10¹⁰. Babbush et al. reach a similar picture from a different direction, estimating about 170 µs per error-corrected Toffoli against about 330 ps per operation on a 3 GHz core. Quantum computers are not, and are not expected to become, faster calculators."),
        callout("The point of a quantum computer", "Its value is never raw speed per step. It is that some problems need astronomically fewer steps. When the step count is not dramatically lower, the slow steps win the race for classical machines."),
      ],
    },
    {
      id: "quadratic",
      heading: "4. Problems with only a quadratic speed-up",
      blocks: [
        p("Grover-type algorithms give quadratic speed-ups for a wide range of problems: search, some optimisation, Monte Carlo estimation. With operations ten orders of magnitude slower, how much work can each oracle call contain before the quadratic advantage takes too long to pay off?"),
        p("Hoefler et al. set a target: the crossover must come within 10⁶ seconds, about two weeks. A quantum algorithm needing X oracle calls replaces a classical one needing X^d calls. Using their ASIC and quantum rates, we reproduce their Table 2:"),
        math([
          "Ratio of per-operation times: r = 550 × 10¹² / 10.5 × 10³ ≈ 5.2 × 10¹⁰",
          "Crossover needs X^(d−1) = r, so X = r^(1/(d−1))",
          "Operations per call that fit in 10⁶ s:  k = 10⁶ × 10.5 × 10³ / X",
        ]),
        table(
          ["Speed-up", "Oracle calls at crossover X", "fp16 operations affordable per call (paper)", "Our reproduction"],
          [
            ["Quadratic", "about 5.2 × 10¹⁰", "0.2", "0.20"],
            ["Cubic", "about 229,000", "45,800", "45,900"],
            ["Quartic", "about 3,700", "2,800,000", "2,810,000"],
          ],
          "Paper values from Table 2 of Hoefler et al.; reproduction is a QuantumAtlas calculation from their Table 1 rates.",
        ),
        p("With a quadratic speed-up, even a single floating-point operation per call pushes the crossover beyond two weeks; at most 68 binary logical operations fit, by their table. The authors conclude that quadratic speed-ups are 'insufficient for practical quantum advantage' and that at least cubic or quartic speed-ups are needed, agreeing with the earlier analysis of Babbush et al. Because their assumptions favour quantum, they argue the conclusion holds even if quantum technology improves by several orders of magnitude."),
        p("The applications they place among 'likely dead ends' with current algorithms follow from this: many machine-learning training approaches, accelerating drug design and protein folding with Grover's algorithm, speeding up Monte Carlo through quantum walks, and many non-linear scientific simulations such as turbulent fluid dynamics, weather and climate."),
      ],
    },
    {
      id: "budget",
      heading: "Where the two-week budget comes from",
      blocks: [
        p("The methods section of Hoefler et al. derives the budget in a few lines, and it is worth following because the same reasoning applies to any polynomial speed-up. Let each oracle call need M basic operations and let the problem need N calls on the quantum computer. With a speed-up of degree k, the classical computer needs N^k calls. If one operation takes t_c classically and t_q on the quantum computer:"),
        math([
          "T_classical = N^k · M · t_c        T_quantum = N · M · t_q",
          "Quantum faster:            N ≥ (t_q / t_c)^(1/(k − 1))",
          "Quantum within 10⁶ s:      N ≤ 10⁶ / (t_q · M)",
          "Both together:             M ≤ 10⁶ · (t_c / t_q^k)^(1/(k − 1))",
        ]),
        p("For k = 2 this is M ≤ 10⁶ · t_c / t_q². The quantum step time enters squared, so improvements in quantum hardware help a lot, but they start from a very low base. Holding the classical chip fixed at the ASIC's 550 trillion fp16 operations per second:"),
        table(
          ["Quantum fp16 rate", "Improvement over Hoefler et al.'s estimate", "Quadratic budget M", "Cubic budget M"],
          [
            ["10.5 thousand/s", "1×", "0.2", "about 46,000"],
            ["105 thousand/s", "10×", "about 20", "about 1.5 million"],
            ["1.05 million/s", "100×", "about 2,000", "about 46 million"],
            ["10.5 million/s", "1,000×", "about 200,000", "about 1.5 billion"],
          ],
          "fp16 operations per oracle call that fit a 10⁶ s crossover. QuantumAtlas calculation with the paper's formula.",
        ),
        p("Even a thousandfold faster quantum computer leaves a quadratic speed-up with a budget of 200,000 floating-point operations per oracle call, before counting the reversible-computing and connectivity overheads the paper deliberately ignored, and against a single classical chip rather than a data centre. This is the numerical basis for the authors' statement that their conclusions hold even with improvements of 'multiple orders of magnitude'."),
      ],
    },
    {
      id: "small",
      heading: "9. Small problems",
      blocks: [
        p("Because every quantum operation is slower, there is always a problem size below which the classical computer wins, whatever the speed-up. Hoefler et al. illustrate this with a crossover point: classical computers are always faster for small problems, and quantum advantage begins only beyond a problem-dependent crossover size where the gain from the speed-up overcomes the constant slowdown. For practical impact they ask that the time at the crossover be no more than weeks."),
        p("This explains a common pattern in demonstrations. A quantum computer factors 15 or 21, finds the ground state of a two-atom molecule or searches a list of eight items. These show that an algorithm works, but they are problems a laptop solves in microseconds. Small instances are where quantum computers are least useful, because the overheads dominate."),
        h3("The one favourable case: deep oracles"),
        p("The paper also notes a case that is kinder to quantum computers. Its main comparison lets the classical chip evaluate oracles in a massively parallel way. If an oracle cannot be parallelised at all, so the classical chip can only do one operation per cycle, the classical side slows by about 100,000 times for fp16. Even then, the authors write, the oracle would have to consist of only several thousand fp16 operations for a quadratic speed-up to pay off, and they add that in practice most oracles have low depth and can be parallelised."),
      ],
    },
    {
      id: "moving",
      heading: "10. Racing a moving target",
      blocks: [
        p("Every comparison above uses today's classical hardware. Preskill's NISQ paper reminds readers that classical computing keeps improving: in 2018 he noted exascale systems, above 10¹⁸ floating-point operations per second, were expected within a few years, and that quantum computers are 'striving to catch up with a moving target, as both classical hardware and classical algorithms continually improve'. The Quantum Advantage vs Supremacy lesson shows the algorithm side of this: a 2019 estimate of 10,000 years became 15 hours of real computation in 2021."),
        p("For a speed-up that is only modest, a few years of classical progress can erase it before the quantum hardware is ready. For an exponential speed-up, classical progress shifts the crossover by a few problem sizes but cannot remove it. This asymmetry is another reason analyses favour exponential speed-ups."),
      ],
    },
    {
      id: "np",
      heading: "5. NP-complete problems by brute force",
      blocks: [
        p("A recurring claim is that quantum computers will solve hard optimisation problems, such as the travelling salesperson problem, by 'trying all possibilities at once'. The theory says otherwise. Bennett, Bernstein, Brassard and Vazirani proved, in a paper posted in 1997, that, relative to a random oracle, NP cannot be solved by a quantum computer in time o(2^(n/2)), and that Grover's algorithm achieves this bound. Black-box search over 2ⁿ candidates therefore drops from about 2ⁿ to about 2^(n/2) steps, still exponential."),
        table(
          ["Variables n", "Classical brute force 2ⁿ", "Grover-style 2^(n/2)"],
          [
            ["40", "about 1.1 × 10¹²", "about 1.0 × 10⁶"],
            ["100", "about 1.3 × 10³⁰", "about 1.1 × 10¹⁵"],
            ["200", "about 1.6 × 10⁶⁰", "about 1.3 × 10³⁰"],
          ],
          "QuantumAtlas calculation.",
        ),
        p("Doubling the number of variables that can be handled by brute force is not nothing, but it does not turn exponential problems into easy ones, and with slow operations even that gain is eaten by overheads. Preskill's NISQ paper states the expectation: quantum computers are not expected to solve worst-case instances of NP-hard problems efficiently, though better or faster approximate solutions are conceivable and remain an open question."),
        p("Hoefler et al. add a further limit from the literature: for unstructured black-box problems, the achievable quantum speed-up is at most a fourth power (they cite Aaronson et al.), so any larger speed-up must exploit structure in the problem."),
      ],
    },
    {
      id: "copy",
      heading: "6. Copying and storing quantum data",
      blocks: [
        h3("No copying"),
        p("Classical programs copy data constantly: backups, caches, broadcasting a value to many places. The No-Cloning theorem forbids a device that copies an unknown quantum state. A quantum computer cannot back up its working state partway through a computation, cannot cache intermediate quantum results for reuse, and cannot fan a state out to many processors. Classical information inside a quantum computer can be copied, by CNOT onto |0⟩, but superpositions cannot. The No-Cloning lesson gives the proof and the best approximate copies."),
        h3("No long-term storage, yet"),
        p("Today's physical qubits hold their state briefly. Google Quantum AI's 2024 below-threshold paper reports a mean relaxation time T1 of 68 µs on its 105-qubit processor. Error correction can extend the life of a logical qubit; the same paper reports a logical memory lasting 2.4 times longer than its best physical qubit. But that requires continuous active correction, with an error-correction cycle every 1.1 µs, which is very different from a hard disk or flash memory that holds bits with no power."),
        table(
          ["Store", "How long information lasts", "Source"],
          [
            ["Superconducting physical qubit (mean T1)", "About 68 µs", "Google Quantum AI, 2024"],
            ["Error-corrected logical memory", "2.4 times the best physical qubit, with correction every 1.1 µs", "Google Quantum AI, 2024"],
          ],
          "Authors' reported values.",
        ),
        p("Quantum memories are an active research area, but a quantum computer is not a place to keep data. Data lives classically, and quantum states are prepared, used and measured within one computation."),
      ],
    },
    {
      id: "exact",
      heading: "7. Exact answers and repeatable outputs",
      blocks: [
        p("Measurement outcomes are random, so most quantum algorithms produce correct answers with some probability and need repetition or classical checking. Shor's algorithm, as its abstract says, is a randomised algorithm; its output is checked by multiplying the factors. Quantities estimated from measurement statistics have statistical error that falls only as one over the square root of the number of shots: a hundred times more runs for each extra digit of precision."),
        table(
          ["Precision wanted", "Shots needed (standard error ≈ 0.5/√N)"],
          [
            ["0.01", "about 2,500"],
            ["0.001", "about 250,000"],
            ["0.0001", "about 25 million"],
          ],
          "For estimating a probability near 0.5 by repeated measurement. QuantumAtlas calculation.",
        ),
        p("Amplitude estimation improves this to one over N, but needs long coherent circuits. For problems where a classical computer can give an exact answer quickly, the statistical character of quantum output is a disadvantage, not just an inconvenience."),
      ],
    },
    {
      id: "communication",
      heading: "11. Sending more information or sending it faster",
      blocks: [
        p("Because a qubit's state is described by continuous amplitudes, it is tempting to think one qubit could carry a great deal of information, or that entanglement could carry messages instantly. Both ideas fail, and IBM's Basics of Quantum Information course explains why with two standard protocols."),
        h3("One qubit carries at most one bit"),
        p("The course's lesson on superdense coding cites Holevo's theorem: without a shared entangled state, it is impossible to communicate more than one bit of classical information by sending a single qubit. With one shared e-bit (an entangled pair prepared in advance), sending one qubit can deliver two classical bits, and no more. The course adds a dry practical note: sending qubits is likely to be so much more difficult than sending classical bits for the foreseeable future that this trade 'hardly seems worth it'."),
        h3("Teleportation needs ordinary communication"),
        p("Quantum teleportation transmits a qubit using one shared e-bit plus two bits of classical communication. The course stresses that quantum information cannot be sent using classical communication alone, and gives a neat argument via No-Cloning: if classical messages alone could carry a qubit, anyone who intercepted the same messages could reconstruct a second copy, which is impossible. Since the two classical bits must travel by ordinary means, teleportation is no faster than ordinary communication."),
        table(
          ["Protocol", "Resources", "What it delivers"],
          [
            ["Sending a qubit, no entanglement", "1 qubit", "At most 1 classical bit (Holevo)"],
            ["Superdense coding", "1 qubit + 1 shared e-bit", "2 classical bits"],
            ["Teleportation", "2 classical bits + 1 shared e-bit", "1 qubit"],
          ],
          "From IBM's lessons on superdense coding and teleportation.",
        ),
        p("So quantum technology does not make networks faster or let a few qubits stand in for gigabytes. Its genuine communication applications, such as key distribution whose security rests on physics, are about security and verification rather than bandwidth."),
      ],
    },
    {
      id: "noise",
      heading: "8. Long computations on today's hardware",
      blocks: [
        p("Without error correction, the probability that a circuit runs with no error falls roughly as (1 − p)^G for G gates with error rate p. Preskill's estimate for 2018 hardware, with two-qubit errors above 0.1%, was that circuits of more than about 1,000 two-qubit gates would be overwhelmed by noise. The NISQ Era lesson works through this arithmetic. Anything that needs millions or billions of gates, which includes Shor's algorithm at useful sizes, waits for error-corrected machines."),
        table(
          ["Two-qubit error rate p", "Gates G with (1 − p)^G ≈ 0.37", "Enough for"],
          [
            ["1%", "about 100", "Small demonstrations"],
            ["0.1%", "about 1,000", "NISQ experiments of Preskill's estimate"],
            ["0.01%", "about 10,000", "Larger experiments, still far from Shor at useful sizes"],
          ],
          "Independent-error model; QuantumAtlas calculation.",
        ),
        p("Each tenfold improvement in error rate buys a tenfold longer circuit. Algorithms with useful exponential speed-ups need many orders of magnitude more operations than this, which is why they are tied to error correction, and why error correction brings back the slow logical operations described in item 3. The two limits are linked: noise forces error correction, and error correction makes each step slow."),
      ],
    },
    {
      id: "permanent",
      heading: "Which limits are permanent?",
      blocks: [
        p("Not every item on this list has the same status. Some are consequences of quantum mechanics or proven theorems and will not change. Others are engineering facts about today's or near-future machines and may soften. Separating them prevents two opposite errors: dismissing quantum computing because today's machines are slow, and expecting future machines to overcome theorems."),
        table(
          ["Limit", "Basis", "Could it change?"],
          [
            ["At most n bits from measuring n qubits", "Holevo's theorem; measurement", "No"],
            ["At most one bit per qubit sent without entanglement", "Holevo's theorem", "No"],
            ["No copying of unknown states", "No-Cloning theorem", "No"],
            ["Square-root limit for black-box search", "BBBV lower bound", "No (for black-box problems)"],
            ["Teleportation needs classical communication", "Quantum information theory", "No"],
            ["Slow logical operations (about 10 µs, 170 µs per Toffoli)", "Error-correction overheads", "Yes, by improving codes, factories and cycle times"],
            ["Low I/O bandwidth (about 1 Gbit/s assumed)", "One gate per bit loaded", "Somewhat; still bounded by gate rate"],
            ["Short physical coherence (68 µs mean T1)", "Current hardware", "Yes, and error correction extends logical lifetimes"],
            ["Quadratic speed-ups not paying off", "Constant-factor gap", "Only with orders-of-magnitude faster quantum operations"],
          ],
          "Summary of this lesson's sources.",
        ),
        p("The permanent limits shape what kinds of algorithm can ever help: those that ask a small question of a large quantum state, on a problem with structure. The engineering limits decide when, and for which problem sizes, such algorithms pay off."),
      ],
    },
    {
      id: "good",
      heading: "What is left: where advantage is expected",
      blocks: [
        p("A list of weaknesses also defines the strengths, by elimination. Hoefler et al. conclude that the most promising candidates are small-data problems with exponential speed-ups. They name the simulation of quantum systems in chemistry, materials science and physics, and cryptanalysis with Shor's algorithm, and identify chemistry and materials science as the most promising application area. Linear systems with exponential speed-ups are included only for highly structured problems where the matrix is computed rather than loaded and only limited information about the solution is needed."),
        table(
          ["Application", "Data size", "Speed-up", "Assessment in Hoefler et al."],
          [
            ["Quantum chemistry and materials", "Small", "Exponential", "Most promising"],
            ["Cryptanalysis (Shor)", "Small", "Super-polynomial", "Promising"],
            ["Structured linear systems", "Small if computed", "Exponential, with conditions", "Limited by I/O if data loaded"],
            ["Database search with Grover", "Large", "Quadratic", "Speed-up unlikely"],
            ["Machine-learning training (current approaches)", "Large", "Mostly quadratic", "Likely dead end"],
            ["Drug design or protein folding via Grover", "Varies", "Quadratic", "Likely dead end"],
            ["Monte Carlo via quantum walks", "Varies", "Quadratic", "Likely dead end"],
            ["Weather, climate, turbulent fluids", "Large", "Mostly quadratic or less", "Likely dead end"],
          ],
          "Classification from Hoefler, Häner and Troyer, 'with current quantum algorithms'.",
        ),
        p("'Dead end' here means 'with the algorithms known today'. A new algorithm with a larger speed-up would change the assessment; the analysis says what that algorithm would have to achieve."),
      ],
    },
    {
      id: "checklist",
      heading: "A quick test for any proposed application",
      blocks: [
        ol(
          "How much classical data must be loaded? At 1 Gbit/s, is loading alone longer than the classical solution?",
          "How large is the required output? Can it be read out with a modest number of measurements?",
          "What is the speed-up: exponential, quartic, cubic, quadratic?",
          "If polynomial, how many operations does each oracle call need, and does it fit the budget in Hoefler et al.'s Table 2?",
          "Does the problem have structure that the quantum algorithm exploits, or is it black-box search?",
          "How many gates does it need, and does it require error correction?",
        ),
        p("Applied to 'Grover search of a one-billion-record customer database': loading alone is slow, the speed-up is quadratic, and the oracle involves record comparisons; it fails tests 1, 3 and 4. Applied to 'ground-state energy of a catalyst molecule': input is a small description of the molecule, output is a few numbers, and the best-known quantum methods offer exponential speed-ups over exact classical simulation; it passes the first three tests, and the remaining question is the gate count."),
      ],
    },
    {
      id: "worked",
      heading: "Worked problems",
      blocks: [
        example(
          "Problem 1: Loading a genome dataset",
          "A dataset of 200 GB must be loaded into a quantum computer at 1 Gbit/s. How long does that take?",
          "200 × 8 × 10⁹ bits / 10⁹ bits/s = 1,600 s, about 27 minutes.",
          "A classical chip at 10,000 Gbit/s reads it in 0.16 s. QuantumAtlas calculation.",
        ),
        example(
          "Problem 2: Multipliers on a chip",
          "Using Hoefler et al.'s figures (5N − 1 work qubits plus 5.5 factories of 77 qubits), how many 32-bit multipliers fit in 10,000 logical qubits?",
          "5 × 32 + 5.5 × 77 ≈ 160 + 423.5 = 583.5 qubits each; 10,000 / 583.5 ≈ 17 multipliers.",
          "Each needs 2 × 32² = 2,048 CCZ cycles, so the rate is about 10⁵/2,048 × 17 ≈ 830 per second, matching their 0.83 thousand/s. QuantumAtlas calculation.",
        ),
        example(
          "Problem 3: Quadratic budget",
          "With r = 5.2 × 10¹⁰ and a quadratic speed-up, how long is the crossover if each oracle call needs 1 floating-point operation?",
          "X = r ≈ 5.2 × 10¹⁰ calls; quantum time = X × 1 / 10,500 ≈ 5.0 × 10⁶ s, about 58 days.",
          "Already beyond the two-week target with the smallest possible oracle. QuantumAtlas calculation.",
        ),
        example(
          "Problem 4: Brute force with Grover",
          "A scheduling problem has 80 binary variables. How many Grover iterations would brute-force search need, and at 10 µs per iteration (a generous assumption), how long?",
          "About (π/4) × 2⁴⁰ ≈ 8.6 × 10¹¹ iterations; × 10 µs ≈ 8.6 × 10⁶ s, about 100 days.",
          "And each iteration must evaluate the schedule's cost reversibly, which takes many logical operations, not one. QuantumAtlas calculation.",
        ),
        example(
          "Problem 5: Reading a solution vector",
          "A quantum algorithm prepares a state encoding a vector of 2²⁰ entries. Roughly how many measurements are needed to see each entry at least once, if all are about equally likely?",
          "The coupon-collector estimate is N ln N ≈ 2²⁰ × 13.9 ≈ 1.5 × 10⁷ measurements, and seeing each once gives only a crude estimate of its size.",
          "Each measurement needs a fresh run of the algorithm. QuantumAtlas calculation.",
        ),
        example(
          "Problem 6: Holding a state",
          "How many 1.1 µs error-correction cycles fit in the 68 µs mean T1 of a physical qubit?",
          "68 / 1.1 ≈ 62 cycles.",
          "Correction must run continuously, dozens of times within each physical qubit's lifetime. QuantumAtlas calculation from Google's reported values.",
        ),
        example(
          "Problem 7: A thousandfold faster quantum computer",
          "Suppose quantum fp16 throughput improves 1,000-fold to 10.5 million per second. Using M ≤ 10⁶ t_c / t_q², what quadratic budget results?",
          "t_q falls 1,000-fold, so M grows 10⁶-fold: 0.2 × 10⁶ = 200,000 fp16 operations per call.",
          "Useful, but still against one classical chip with overheads ignored. QuantumAtlas calculation.",
        ),
        example(
          "Problem 8: Superdense coding throughput",
          "To send 1 MB (8 × 10⁶ bits) by superdense coding, how many qubits and e-bits are needed?",
          "Two bits per qubit: 4 × 10⁶ qubits sent and 4 × 10⁶ e-bits consumed.",
          "Without entanglement, Holevo's theorem would require at least 8 × 10⁶ qubits. Either way, sending ordinary bits is far easier.",
        ),
        example(
          "Problem 9: Brute force in practice",
          "A 128-bit key is searched with Grover's algorithm. How many iterations, roughly?",
          "About (π/4) × 2⁶⁴ ≈ 1.4 × 10¹⁹.",
          "At an optimistic 10 µs per iteration, about 1.4 × 10¹⁴ s, over four million years, before counting the cost of evaluating the cipher in each iteration. QuantumAtlas calculation.",
        ),
        example(
          "Problem 10: Which side of the line?",
          "Classify: (a) speeding up recommendations from a 10 TB click log; (b) estimating the energy of a 50-orbital molecule; (c) searching for a password among 2⁴⁰ candidates.",
          "(a) Big data, loading alone about 22 hours at 1 Gbit/s: classical. (b) Small data, exponential classical cost for exact methods: a candidate for quantum. (c) Quadratic speed-up with a non-trivial oracle: classical with current algorithms.",
          "The same three questions, data size, speed-up kind and oracle cost, settle each case.",
        ),
        example(
          "Problem 11: Error budget for a long algorithm",
          "An algorithm needs 10⁹ logical operations. What error rate per operation would give it about a 37% chance of running with no error?",
          "pG = 1 gives p = 10⁻⁹.",
          "Physical two-qubit errors are far above this, around 10⁻³ in Preskill's 2018 description and Hoefler et al.'s assumptions, so the gap of about a million must be closed by error correction, with its overheads in qubits and time. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      blocks: [
        table(
          ["Claim", "Why it fails"],
          [
            ["'Quantum computers will speed up all computing'", "Each operation is far slower; only problems with large speed-ups gain."],
            ["'Quantum AI will train on huge datasets faster'", "Loading big data is the bottleneck, and most speed-ups are quadratic."],
            ["'Grover will search any database instantly'", "Square-root only, and the database must be loaded or computed by the oracle."],
            ["'Quantum computers solve NP-complete problems'", "Black-box search stays exponential; no efficient algorithm is known."],
            ["'Store data in qubits for massive capacity'", "n qubits yield only n bits per measurement and lose their state in microseconds."],
            ["'Entanglement allows instant messaging'", "Teleportation needs two classical bits per qubit, sent by ordinary means."],
            ["'One qubit can store unlimited information'", "Holevo: at most one classical bit per qubit sent without entanglement."],
            ["'Small demos prove large speed-ups are near'", "Factoring 15 or searching eight items shows an algorithm works; at such sizes classical computers are far faster."],
            ["'Better hardware will fix every limit'", "Holevo, No-Cloning and the search lower bound are theorems, not engineering problems."],
            ["'Quantum computers will replace PCs'", "They are expected to be special-purpose accelerators, mostly accessed via the cloud."],
          ],
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["What I/O bandwidth do Hoefler et al. assume for a 10,000-logical-qubit machine?", "About 1 Gbit/s, 10,000 times less than a classical chip."],
          ["How long does loading 1 TB take at that rate?", "About 2.2 hours."],
          ["How many fp16 multiplications per second do they estimate for the quantum machine?", "About 10.5 thousand."],
          ["How many fp16 operations per oracle call does a quadratic speed-up allow within two weeks?", "About 0.2, i.e. less than one."],
          ["What speed-ups do they conclude are required?", "At least cubic or quartic."],
          ["Which application area do they call most promising?", "Chemistry and materials science."],
          ["What does BBBV prove about NP and quantum computers?", "Relative to a random oracle, NP cannot be solved in o(2^(n/2)) time."],
          ["How many classical bits does measuring n qubits give?", "At most n."],
          ["Why can't a quantum computer back up its working state?", "The No-Cloning theorem forbids copying unknown states."],
          ["How many classical bits can one qubit deliver without shared entanglement?", "At most one (Holevo's theorem)."],
          ["What does teleportation consume to send one qubit?", "One shared e-bit and two classical bits."],
          ["What mean T1 did Google report in 2024?", "About 68 µs."],
          ["How many shots to estimate a probability near 0.5 to ±0.001?", "About 250,000."],
          ["In Hoefler et al.'s formula, how does the quadratic budget depend on the quantum step time?", "As 1/t_q²: ten times faster quantum operations give a hundred times larger budget."],
          ["Why are small problem instances a poor showcase for quantum computers?", "Overheads dominate below the crossover size, so classical computers are faster."],
          ["What happens to the comparison if the oracle cannot be parallelised?", "The classical side slows by about 100,000×, but the oracle must still be only a few thousand fp16 operations."],
          ["Which limits on this page come from theorems rather than engineering?", "Holevo's bounds, No-Cloning, the BBBV search bound and the need for classical communication in teleportation."],
          ["Roughly how many Grover iterations would a 128-bit key search need?", "About 1.4 × 10¹⁹."],
          ["What error rate per operation would a 10⁹-operation algorithm need to run error-free about 37% of the time?", "About 10⁻⁹."],
          ["What limit on unstructured black-box speed-ups do Hoefler et al. cite?", "At most a fourth power."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Disentangling Hype from Practicality: On Realistically Achieving Quantum Advantage", url: "https://arxiv.org/abs/2307.00523", publisher: "T. Hoefler, T. Häner, M. Troyer, arXiv:2307.00523", note: "Opened 10 December 2026 (PDF). Checked: assumptions (A100-class chip vs 10,000 logical qubits, 10 µs gates, all-to-all); Table 1 rates and I/O bandwidths; 'big compute on small data'; Table 2 (0.2 / 45,800 / 2,800,000 fp16; 68 binary for quadratic); conclusion that quadratic speed-ups are insufficient; promising and dead-end applications; Aaronson et al. O(N⁴) limit; multiplier cost 2N² CCZ, 5N − 1 qubits, 77 logical qubits per factory, 21 multipliers." },
    { title: "Focus beyond quadratic speedups for error-corrected quantum advantage", url: "https://arxiv.org/abs/2011.04149", publisher: "R. Babbush et al., arXiv:2011.04149", note: "Opened 10 December 2026 (PDF). Checked: Toffoli about 170 µs; 3 GHz core about 330 ps per operation; quadratic speed-ups insufficient on early fault-tolerant devices." },
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "J. Preskill, arXiv:1801.00862", note: "Opened 10 December 2026 (PDF). Checked: special-purpose devices accessed via the cloud; QRAM input/output bottleneck; at most log N bits per single-shot measurement of log N qubits; NP-hard problems not expected to be solved efficiently; about 1,000 gates for 0.1% errors." },
    { title: "Strengths and Weaknesses of Quantum Computing", url: "https://arxiv.org/abs/quant-ph/9701001", publisher: "C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, arXiv:quant-ph/9701001", note: "Opened 10 December 2026. Abstract: NP not solvable in o(2^(n/2)) relative to a random oracle; tight with Grover." },
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "A. W. Harrow, A. Hassidim, S. Lloyd, arXiv:0811.3171", note: "Opened 10 December 2026. Abstract: target is an expectation value x†Mx rather than x itself." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "P. W. Shor, arXiv:quant-ph/9508027", note: "Opened 10 December 2026. Abstract: efficient randomized algorithms." },
    { title: "Basics of quantum information: Superdense coding", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/superdense-coding", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 10 December 2026. Checked: two classical bits per qubit with one e-bit; 'hardly seems worth it'; Holevo's theorem, at most one bit per qubit without shared entanglement." },
    { title: "Basics of quantum information: Quantum teleportation", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 10 December 2026. Checked: one e-bit plus two classical bits; quantum information cannot be sent by classical communication alone; the No-Cloning argument." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI and collaborators, arXiv:2408.13687", note: "Opened 10 December 2026. Checked: mean T1 68 µs (PDF); logical memory 2.4 ± 0.3 times the best physical qubit; 1.1 µs cycle (abstract). Authors' reported values." },
  ],
};
