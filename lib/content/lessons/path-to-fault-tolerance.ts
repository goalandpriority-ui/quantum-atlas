import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const pathLesson: Lesson = {
  slug: "path-to-fault-tolerance",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "The Path to Fault Tolerance",
  seoTitle: "Path to Fault-Tolerant Quantum Computing: Milestones, Roadmaps, Error Budgets and What Has Been Shown",
  description:
    "An overview of the road from today’s quantum processors to a fault-tolerant computer: the measured gap in logical error rates, Google’s six milestones and IBM’s Starling roadmap as the companies state them, the qubit and time arithmetic, falling factoring estimates, and a scorecard of what has and has not been demonstrated.",
  intro: [
    "Earlier lessons built the parts: the surface code, magic states, decoders, qLDPC codes and resource estimation. This lesson steps back and asks how far the parts, as measured on real hardware, are from a machine that can run a long and useful computation, and what each company says it will build next.",
    "Every number here is one of three kinds and is labelled as such: a measurement reported in a paper opened for this page, a company’s stated plan taken from its own page, or arithmetic computed in NumPy for this site on stated assumptions. Roadmap items are treated as claims, not as results.",
    "The lesson is an overview. Where a topic has its own lesson, it gets a short summary and a link, and the space goes instead to the questions this page owns: the size of the gap, the order of the milestones, and how to tell a demonstration from a plan.",
  ],
  youWillLearn: [
    "How far the best measured logical error rate is from what a long computation needs, as a factor and as code distance.",
    "Google Quantum AI’s six roadmap milestones and which ones its page marks as achieved.",
    "IBM’s Starling plan and the processors that are meant to lead to it, labelled as company claims.",
    "Why a run of 10⁸ logical operations needs about 10⁻⁹ error per operation, and how that becomes a per-cycle target.",
    "How the suppression factor Λ controls the qubit cost, with a table at measured and hypothetical values.",
    "How the published qubit estimate for factoring RSA-2048 fell from about 20 million to under one million, and what it traded for that.",
    "What has been shown for logical memories, logical gates and real-time decoding, and what has not.",
    "A checklist for reading any fault-tolerance headline or timeline.",
  ],
  prerequisites: [
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "the-surface-code", title: "The Surface Code" },
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
  ],
  next: [
    { slug: "resource-estimation", title: "Resource Estimation" },
    { slug: "qldpc-codes", title: "qLDPC Codes" },
    { slug: "error-mitigation-methods", title: "Error Mitigation Methods" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "Explanations, worked examples and numbers on this page were written and computed for QuantumAtlas (NumPy 2.5.3); the circuit widget is a QuantumAtlas simulation. Each reference below was opened on 22 December 2026, and its note says what was checked on that page; where only an arXiv abstract page was opened, only the abstract is relied on. Hardware figures are the authors’ reported values at the date of each source, and roadmap dates and targets are the companies’ own statements of plans.",
  sections: [
    {
      id: "gap",
      heading: "Three kinds of progress, and the size of the gap",
      blocks: [
        p("A fault-tolerant computer needs three kinds of progress at the same time, and news stories often mix them up."),
        ul(
          "Better physical qubits: lower error per gate and per measurement, which makes every code work better.",
          "Better codes and decoders: more logical qubits per physical qubit, and classical processing of syndrome data that is both accurate and fast.",
          "Scale and engineering: enough qubits, wiring, cooling and control electronics to hold many logical qubits and to run gates between them, not only to store them."
        ),
        p("The best-documented anchor for the first two is Google Quantum AI’s 2024 below-threshold experiment. Its abstract reports a distance-7 surface code on 101 qubits with a logical error of 0.143% ± 0.003% per error-correction cycle, and a suppression factor Λ = 2.14 ± 0.02: each time the distance grows by two, the logical error falls by that factor. The full text explains the 101: 49 data qubits, 48 measure qubits and 4 extra qubits used for leakage removal, where the textbook rotated patch alone would be 2d² − 1 = 97. The logical memory outlived the best physical qubit on the chip by a factor of 2.4 ± 0.3, according to the abstract."),
        example(
          "How big is the gap to 10⁻¹²?",
          "Measured: ε₇ = 1.43 × 10⁻³ per cycle at d = 7 (Google, 2024).",
          "Target: 10⁻¹² per cycle, a level often used as a round figure for very long computations. It is an illustrative target here, not a number taken from a source.",
          "Factor needed: 1.43 × 10⁻³ / 10⁻¹² = 1.43 × 10⁹.",
          "Steps of two in distance at Λ = 2.14: ln(1.43 × 10⁹) / ln(2.14) = 27.7, so 28 steps, taking d from 7 to 7 + 56 = 63.",
          "Qubits per logical qubit at d = 63: 2 × 63² − 1 = 7,937.",
          "This is an extrapolation of an idealised law. It assumes Λ stays at 2.14 over 28 more steps, which no experiment has tested."
        ),
        p("The Google paper makes its own, more modest projection in the full text: reaching 10⁻⁶ at the measured Λ would need a distance-27 logical qubit using 1,457 physical qubits. The simple law above agrees. At d = 25 it gives 1.43 × 10⁻³ / 2.14⁹ = 1.5 × 10⁻⁶, just above the target, and at d = 27 it gives 7.1 × 10⁻⁷, below it, with 2 × 27² − 1 = 1,457 qubits. The same full text states that doubling component fidelity would allow 10⁻⁶ with a distance-13 code of 337 qubits, which shows how strongly the cost depends on the physical error rate rather than on distance alone."),
        math([
          "ε_d ≈ ε₇ / Λ^((d − 7)/2)",
          "d needed = 7 + 2 · ⌈ ln(ε₇ / ε_target) / ln Λ ⌉",
          "physical qubits per patch ≈ 2d² − 1",
        ], "The scaling law used throughout this lesson, anchored at the measured distance-7 point. The surface-code lesson derives where it comes from."),
      ],
    },
    {
      id: "ladder",
      heading: "A status ladder",
      blocks: [
        p("Results are easier to compare when each is placed on a rung of a ladder. A headline that says “fault tolerance demonstrated” may describe the second rung while a requirement such as “enough to factor RSA-2048” belongs to the fifth."),
        ol(
          "Good physical qubits and gates. Every platform works here, and better numbers on this rung lift every rung above it.",
          "Error detection and small encoded experiments. Harvard and collaborators reported, in the abstract of their 2023 logical-processor paper, up to 48 logical qubits in sampling circuits on a neutral-atom array with up to 280 physical qubits, with the encoding improving algorithmic performance under error detection. Detection flags runs that went wrong so they can be discarded. That is useful for experiments, but a long computation cannot throw away almost every run.",
          "A logical memory below threshold. Google’s 2024 result: bigger codes gave lower logical error, Λ = 2.14, with one logical qubit stored, not computed on.",
          "Logical gates with error suppression. Gates between encoded qubits, and non-Clifford gates through magic states, with errors that fall as the code grows. Partial results exist (covered in the section on logical operations below); suppression with distance for a full set of logical gates has not been reported in the sources used here.",
          "A useful fault-tolerant computation. Hundreds to thousands of logical qubits, 10⁸ or more operations, and decoding fast enough to keep up. Not yet shown on any platform."
        ),
        p("Each rung is a different kind of problem. The second is mostly about qubit quality and clever post-processing, the third about whether a code really suppresses errors, the fourth about operations between codes, and the fifth about scale and classical engineering. A result can be excellent on its own rung and still say little about the next one."),
      ],
    },
    {
      id: "detect",
      heading: "Detection versus correction, in five qubits",
      blocks: [
        p("The difference between rung 2 and rung 3 starts with what a syndrome is. A syndrome measurement asks a parity question about several data qubits without asking for their values. The circuit below uses the three-qubit bit-flip repetition code, the smallest example, to show that a parity check can locate a flip while leaving an encoded superposition intact."),
        circuit({
          title: "Three-qubit repetition code with a deliberate X on q1, and two parity checks",
          n: 5,
          cols: [
            [g.H(0)],
            [g.CX(0, 1)],
            [g.CX(0, 2)],
            [g.X(1)],
            [g.CX(0, 3)],
            [g.CX(1, 3)],
            [g.CX(1, 4)],
            [g.CX(2, 4)],
          ],
          shots: 1024,
          predict: "H and two CNOTs encode (|000⟩ + |111⟩)/√2 on q0, q1 and q2. An X gate on q1 stands for a bit-flip error. Ancilla q3 then records the parity of q0 and q1, and q4 the parity of q1 and q2. Results show q0 as the rightmost bit. Which bitstrings appear, and what do q4 and q3 read?",
          explain: "Two outcomes, each with probability 0.5: 11010 and 11101. The data part is 010 or 101, the two halves of the damaged superposition, and in both the ancillas read q4 = 1 and q3 = 1, which points to q1, the only qubit in both checks. Without the X gate the outcomes would be 00000 and 00111, with both ancillas at 0. The parity checks never learn whether the data is 000 or 111, which is why they do not destroy the superposition. A detection experiment would discard this run; a correcting code applies X to q1 instead. The simulator is noiseless, so the error here is a gate placed on purpose. QuantumAtlas simulation.",
        }),
        p("I checked these probabilities with a NumPy state-vector simulation of the same gate sequence and bit order. In a real surface code the same idea runs on thousands of checks every cycle, the checks themselves can be wrong, and a decoder has to turn the pattern of fired checks into a correction. That is why the step from detecting errors in small codes to suppressing them in growing codes is a separate rung."),
      ],
    },
    {
      id: "google",
      heading: "Google’s six milestones, as its roadmap page states them",
      blocks: [
        p("Google Quantum AI’s roadmap page lays out six milestones. The table lists them as the page names them and marks what the page itself says has been reached. These are the company’s own goals and its own assessment of progress."),
        table(
          ["#", "Milestone (Google’s wording, shortened)", "What the page says"],
          [
            ["1", "Beyond-classical computation", "Marked achieved in 2019"],
            ["2", "Quantum error correction: a logical qubit prototype", "Marked achieved in 2023"],
            ["3", "A long-lived logical qubit", "Goal: fewer than one error in a million steps; not marked achieved"],
            ["4", "A logical gate", "Goal: low-error gates between logical qubits; not marked achieved"],
            ["5", "Engineering scale-up", "Goal: about 100 logical qubits tiled together with high-fidelity gates; not marked achieved"],
            ["6", "A large error-corrected quantum computer", "Goal: about one million physical qubits; not marked achieved"],
          ],
          "Google Quantum AI roadmap page, opened 22 December 2026. Targets and achievement marks are the company’s statements."
        ),
        example(
          "Milestone 3 against the 2024 measurement",
          "“Fewer than one error in a million steps” means a logical error below about 10⁻⁶ per step.",
          "The 2024 paper’s own projection for 10⁻⁶ at the measured Λ = 2.14 is d = 27 and 1,457 physical qubits, as quoted above.",
          "The experiment ran d = 7 on 101 qubits. So the milestone needs roughly 14 times as many qubits in one patch (1,457 / 101 = 14.4) at the same error rate per component, or better components and a smaller patch.",
          "The same paper reports that doubling component fidelity would bring the requirement to d = 13 and 337 qubits, only about 3.3 times the size of the experiment."
        ),
        example(
          "What a million physical qubits buys, as memory only",
          "Milestone 6 names about one million physical qubits.",
          "At Λ = 2.14 and a 10⁻¹² target (d = 63, 7,937 qubits per logical qubit): 10⁶ / 7,937 = 126 logical qubits.",
          "At a hypothetical Λ = 10 (d = 27, 1,457 qubits per logical qubit): 10⁶ / 1,457 = 686 logical qubits.",
          "Milestone 5’s 100 logical qubits at d = 27 would use 145,700 physical qubits for memory alone.",
          "These counts leave out routing space, magic-state factories and spare qubits, so a real machine would hold fewer logical qubits. The point is how much Λ moves the answer: a factor of about 5.4 here."
        ),
      ],
    },
    {
      id: "budget",
      heading: "How low must the logical error be?",
      blocks: [
        p("A long computation fails if any operation fails. If each of N operations fails independently with probability ε, the run succeeds with probability (1 − ε)ᴺ ≈ exp(−Nε). That one formula turns a size of computation into a target error rate. The resource-estimation lesson builds a full budget that splits failure among memory, magic states and rotation synthesis; here only the headline is needed."),
        table(
          ["Logical error per operation", "Success chance for 10⁸ operations"],
          [
            ["10⁻⁷", "4.5 × 10⁻⁵"],
            ["10⁻⁸", "0.37"],
            ["10⁻⁹", "0.90"],
            ["10⁻¹⁰", "0.99"],
          ],
          "exp(−Nε) for N = 10⁸. QuantumAtlas arithmetic in NumPy."
        ),
        p("So a 10⁸-operation run needs about 10⁻⁹ per operation to succeed nine times in ten. Precisely, a 90% success chance needs ε = −ln(0.9)/10⁸ = 1.05 × 10⁻⁹. Repeating a failed run is possible for algorithms whose answers can be checked, but each repeat costs the full run time."),
        h3("From per operation to per cycle"),
        p("A logical operation is not one error-correction cycle. Horsman and colleagues’ lattice-surgery paper states that a merge needs d rounds of error correction for a distance-d code, and that their logical CNOT can be done in d rounds in total. If an operation takes d cycles, its error is roughly d times the per-cycle error, so the per-cycle target is smaller by a factor of about d."),
        example(
          "Turning 10⁻⁹ per operation into a per-cycle target",
          "Take d = 27 and d cycles per operation, following Horsman and colleagues’ count for lattice surgery.",
          "Per-cycle target: 10⁻⁹ / 27 = 3.7 × 10⁻¹¹.",
          "At the measured Λ = 2.14, the scaling law gives 7.1 × 10⁻⁷ at d = 27, about 19,000 times too high.",
          "At a hypothetical Λ = 10 it gives 1.4 × 10⁻¹³ at d = 27, which meets the target with room to spare.",
          "The Λ that would reach exactly 10⁻¹² at d = 27 from the measured d = 7 point is (1.43 × 10⁹)^(1/10) = 8.2."
        ),
        callout("Operations or cycles?", "Papers and roadmaps quote error per cycle, per logical operation, per logical time step or per gate. These differ by factors of about d or more. Before comparing two numbers, convert them to the same unit, or the comparison can be off by a factor of tens."),
      ],
    },
    {
      id: "distance-table",
      heading: "Distance, error and cost in one table",
      blocks: [
        p("The scaling law is simple enough to tabulate. Anchor it at the measured point, 1.43 × 10⁻³ per cycle at d = 7, divide by Λ for each step of two in distance, and count 2d² − 1 qubits per patch. Only the Λ = 2.14 column rests on a measurement. The other two columns keep the same starting point and ask what better hardware or decoding would buy."),
        diagram("lambda-scaling", "Logical error per cycle against code distance for three suppression factors, all anchored at the measured distance-7 point. Only the Λ = 2.14 line is based on a measurement; the Λ = 4 and Λ = 10 lines are hypothetical."),
        table(
          ["Distance d", "Physical qubits", "Λ = 2.14 (measured)", "Λ = 4 (what-if)", "Λ = 10 (what-if)"],
          [
            ["7", "97", "1.4 × 10⁻³", "1.4 × 10⁻³", "1.4 × 10⁻³"],
            ["15", "449", "6.8 × 10⁻⁵", "5.6 × 10⁻⁶", "1.4 × 10⁻⁷"],
            ["27", "1,457", "7.1 × 10⁻⁷", "1.4 × 10⁻⁹", "1.4 × 10⁻¹³"],
            ["45", "4,049", "7.5 × 10⁻¹⁰", "5.2 × 10⁻¹⁵", "1.4 × 10⁻²²"],
            ["63", "7,937", "8.0 × 10⁻¹³", "2.0 × 10⁻²⁰", "1.4 × 10⁻³¹"],
          ],
          "Logical error per cycle from ε_d = 1.43 × 10⁻³ / Λ^((d−7)/2). QuantumAtlas arithmetic on an idealised law."
        ),
        p("Three things can be read off. At the measured Λ, 10⁻¹² arrives only near d = 63. At Λ = 10 it is passed by d = 27, with 5.4 times fewer qubits per logical qubit (7,937 / 1,457). And the tiny numbers in the lower right are arithmetic, not predictions: the law assumes independent errors, and real devices also have rare events that hit many qubits at once."),
        p("The Google paper gives a measured example of such a floor. Its abstract reports repetition codes up to distance 29 whose logical performance was limited by rare correlated error events, occurring about once an hour, or roughly 3 × 10⁹ cycles. As a check, one hour at a 1.1 µs cycle is 3,600 s / 1.1 µs = 3.3 × 10⁹ cycles. An event at that rate sets a floor near 1/(3 × 10⁹) ≈ 3 × 10⁻¹⁰ per cycle for that experiment, far above the cells at the bottom of the table, unless the cause is removed."),
        example(
          "Per-cycle error turned into wall-clock time",
          "At d = 27 with a 1 µs cycle and d cycles per operation, one operation takes 27 µs. Run one after another, 10⁸ operations take 27 µs × 10⁸ = 2,700 s, which is 45 minutes.",
          "At d = 63 with the 1.1 µs cycle reported by Google, one operation takes 63 × 1.1 µs = 69.3 µs, and 10⁸ operations take 6,930 s, about 1.9 hours.",
          "Another way to read 10⁻¹² per cycle: at one cycle per microsecond, 10¹² cycles is 10⁶ s, about 11.6 days. A memory with that error rate would on average last that long between logical failures.",
          "Real programs run many operations in parallel, which shortens the time, while routing and waiting for magic states lengthen it. These figures are illustrations of the scale, not runtime estimates."
        ),
      ],
    },
    {
      id: "qldpc",
      heading: "Fewer qubits per logical qubit: the qLDPC bet in brief",
      blocks: [
        p("The surface code stores one logical qubit per patch, with a cost that grows as d². Quantum low-density parity-check (qLDPC) codes store several logical qubits in one block, at the price of connections that are not limited to nearest neighbours on a flat grid. The qLDPC-codes lesson explains why flat local codes cannot do better and works through the counting; this section keeps only what the roadmap discussion needs."),
        p("Bravyi and colleagues’ 2023 abstract reports a family of high-rate codes with a threshold of 0.8% under the standard circuit noise model, a syndrome cycle that is a depth-7 circuit, and qubits with up to six connections drawn from two planar layers. Its example preserves 12 logical qubits for nearly one million syndrome cycles using 288 physical qubits in total at a physical error rate of 0.1%, and the authors estimate that the surface code would need nearly 3,000 physical qubits for the same task. IBM’s June 2025 blog calls the 144-data-qubit member of this family, [[144,12,12]], the gross code, counts 144 check qubits alongside the data, and says it corrects errors as well as the surface code with 10 times fewer qubits. That last sentence is IBM’s claim."),
        example(
          "Reading the comparison as a ratio",
          "Bravyi and colleagues’ own estimate: about 3,000 / 288 = 10.4 times fewer qubits for 12 logical qubits at matched performance.",
          "A cruder equal-distance count: twelve distance-12 rotated patches use 12 × (2 × 12² − 1) = 3,444 qubits, 12.0 times more than 288. The qLDPC lesson explains why equal distance is a rough yardstick.",
          "Lifetime as a rate: lasting about 10⁶ cycles means a block failure chance of roughly 10⁻⁶ per cycle for all 12 logical qubits together. At an illustrative 1 µs cycle, 10⁶ cycles is one second.",
          "Compared with the 3.7 × 10⁻¹¹ per-cycle target computed in the budget section, that example memory would need to improve by a factor of tens of thousands for a 10⁸-operation program. Larger codes in the same family, such as the [[288,12,18]] two-gross code IBM names, are meant to close part of that distance."
        ),
        example(
          "A lower bound on Starling’s memory",
          "IBM’s goal is 200 logical qubits. At 12 per gross-code block that is ⌈200/12⌉ = 17 blocks.",
          "17 × 288 = 4,896 physical qubits for memory blocks alone.",
          "The same 200 logical qubits as distance-12 surface patches would be 200 × 287 = 57,400, 11.7 times more.",
          "IBM’s plan adds logical processing units, adapters between modules, magic-state factories and decoders. None of those are in this count, so 4,896 is a floor, not a machine size. IBM’s blog does not give a total qubit count for Starling."
        ),
        p("The trade-off is connectivity. A surface code needs only a square grid; a bivariate bicycle code needs each qubit to reach some partners across the chip. Whether those long links can be made with low enough error is exactly what IBM’s intermediate processors are meant to test."),
      ],
    },
    {
      id: "ibm",
      heading: "IBM’s stated roadmap",
      blocks: [
        p("IBM’s blog post of 10 June 2025 on its fault-tolerance plan describes a system called Starling, targeted for 2029, intended to run 100 million gates on 200 logical qubits, with magic-state injection across several modules planned for 2028. Intermediate processors test the parts in turn. A press release of 12 November 2025 then reported the first of them, Loon, as an experimental processor."),
        table(
          ["Step", "Year IBM gives", "Stated purpose (IBM’s words, shortened)", "Status in the pages used here"],
          [
            ["Loon", "2025", "More connectivity and c-couplers for proof-of-concept high-rate qLDPC experiments", "Announced 12 November 2025 as an experimental processor with c-couplers; no qubit count in the release"],
            ["Kookaburra", "2026", "First module storing information in qLDPC memory with an attached logical processing unit", "A plan; no IBM page reporting it was found in a search on 22 December 2026"],
            ["Cockatoo", "2027", "Entanglement between modules through a universal adapter", "A plan"],
            ["Starling", "2028–2029", "Magic-state injection across modules (2028); 100 million gates on 200 logical qubits (2029)", "A plan"],
            ["Relay-BP decoder", "—", "Fast, compact decoder for FPGA or ASIC; IBM states a 5 to 10 times reduction over other leading decoders", "November 2025 release: real-time qLDPC decoding in under 480 ns, which IBM says came a year ahead of schedule"],
          ],
          "IBM roadmap items from its June 2025 blog and November 2025 press release. All entries are company statements."
        ),
        example(
          "What Starling’s stated numbers imply",
          "100 million gates is N = 10⁸. For a 90% chance that no logical gate fails, each needs ε ≤ −ln(0.9)/10⁸ = 1.05 × 10⁻⁹.",
          "200 logical qubits held for the whole run must also stay correct; their idling errors share the same budget, so the per-step target for memory is tighter still.",
          "IBM’s November 2025 decoding claim, under 480 ns, is less than half of a 1 µs cycle (0.48 of it). A 1 µs cycle is the assumption in both Gidney factoring estimates; IBM’s release does not state a cycle time, so this comparison only shows the scale.",
          "Google’s 2024 abstract reports a real-time decoder latency of 63 µs on average at distance 5 with a 1.1 µs cycle, about 57 cycles of delay. The two numbers come from different codes, hardware and definitions of latency, so they should not be read as a ranking."
        ),
        callout("Plans versus results", "A roadmap is useful because its steps are concrete and can be checked one by one. It is not evidence that the steps will arrive on time. The test for each step is a published measurement, such as a logical error rate for a stated code on real hardware, ideally with the decoder and any post-selection described."),
      ],
    },
    {
      id: "bets",
      heading: "Two bets side by side",
      blocks: [
        p("The two roadmaps place different bets, and it helps to state them plainly without ranking them."),
        table(
          ["Question", "Google (as published and stated)", "IBM (as stated)"],
          [
            ["Code", "Surface code, measured below threshold up to d = 7", "Bivariate bicycle qLDPC codes (gross, two-gross)"],
            ["Connectivity", "Nearest neighbours on a square grid", "Up to six partners per qubit, with long-range c-couplers"],
            ["Strongest result in the sources here", "Λ = 2.14, 0.143% per cycle at d = 7 (measured)", "Real-time qLDPC decoding under 480 ns (company claim)"],
            ["Main risk", "Qubit count grows as d²; needs much higher Λ or many qubits", "Long links must reach low error; qLDPC memory not yet reported on hardware"],
            ["Stated large-machine goal", "About one million physical qubits (milestone 6)", "200 logical qubits, 10⁸ gates (Starling, 2029)"],
          ],
          "Comparison drawn from Google’s 2024 paper and roadmap page and IBM’s 2025 blog and press release. Not a ranking."
        ),
        p("Other platforms place their own bets. The Harvard neutral-atom paper reports hypercube connectivity among its logical qubits on reconfigurable atom arrays, the kind of non-local connection qLDPC codes need. Its abstract also reports that a logical two-qubit gate on surface codes improved as the distance went from 3 to 7, a step towards rung 4 for that platform. Cycle speed for atom arrays is an open question that this lesson’s sources do not quantify, so no figure is given here."),
      ],
    },
    {
      id: "estimates",
      heading: "The finish line moved: factoring estimates",
      blocks: [
        p("A less visible part of the path is that the requirement itself has come down. Two estimates for factoring a 2048-bit RSA number with Shor’s algorithm share one set of hardware assumptions, stated in both abstracts: a square grid with nearest-neighbour connections, 0.1% gate error, a 1 µs surface-code cycle and a 10 µs control reaction time. The resource-estimation lesson takes such estimates apart layer by layer; here only the headline comparison matters."),
        table(
          ["Estimate", "Physical qubits", "Run time", "Main reasons given"],
          [
            ["Gidney and Ekerå, 2019", "About 20 million", "About 8 hours", "Spacetime volume a hundredfold below earlier estimates, per the abstract"],
            ["Gidney, 2025", "Under 1 million", "Under 1 week", "Approximate residue arithmetic, yoked surface codes for idle qubits, magic-state cultivation"],
          ],
          "Headline figures from the two papers’ titles and abstracts."
        ),
        example(
          "Space traded for time",
          "Qubits fell from about 20 million to under 1 million, more than a factor of 20.",
          "Time rose from about 8 hours to under 168 hours, up to 21 times longer. The 2025 abstract says why: the design performs more Toffoli gates and uses fewer magic-state factories.",
          "Space-time volume from the headlines: 2 × 10⁷ × 8 = 1.6 × 10⁸ qubit-hours in 2019, and at most 10⁶ × 168 = 1.68 × 10⁸ in 2025. Both are about 10⁸ qubit-hours.",
          "So the 2025 result is best read as fitting a similar amount of work onto a machine 20 times smaller that runs longer. Because the 2025 figures are upper bounds, its true volume may be lower.",
          "For the roadmap question, the drop matters more than the exact volume: a machine of under a million qubits is in the range Google names for milestone 6."
        ),
        callout("Assumptions to look for in any estimate", "Physical error rate, cycle time, reaction time, connectivity, which code, how magic states are made, whether routing is counted, and whether the run time includes repeats for a probabilistic algorithm. Change any of these and the headline changes."),
      ],
    },
    {
      id: "bottlenecks",
      heading: "Magic states and decoding: two bottlenecks in brief",
      blocks: [
        p("Clifford gates are cheap in the surface code, but a universal computer also needs non-Clifford gates such as T, which the code cannot apply directly. They are made by preparing and purifying magic states and consuming them; the magic-states-and-decoders lesson covers distillation and cultivation in detail. For the roadmap, the point is that factories take space and time. The 2025 factoring abstract credits part of its qubit saving to magic-state cultivation, which needs less space than distillation, and gives fewer factories as one reason its run is longer than the 2019 estimate. IBM’s blog places magic-state injection across modules in 2028, a year before Starling’s full target."),
        p("Decoding is the classical side of the machine. Every cycle produces syndrome bits that a decoder must turn into corrections, and the companion lesson shows how a decoder that is even slightly too slow builds a backlog. Here the useful number is the raw data rate, because it shows why decoders have become a hardware topic."),
        example(
          "Syndrome data from one large patch",
          "A rotated distance-63 patch has 63² − 1 = 3,968 measure qubits, each giving one bit per cycle.",
          "At Google’s reported 1.1 µs cycle: 3,968 / 1.1 µs = 3.6 × 10⁹ bits per second for one logical qubit.",
          "For 1,000 logical qubits at that distance: 3.6 × 10¹² bits per second, which must be processed with low delay.",
          "This is an illustration with an assumed distance and cycle time; it shows the scale, not any company’s design."
        ),
        p("Two reported points frame the problem. Google’s 2024 abstract reports real-time decoding at distance 5 with 63 µs average latency over runs of up to a million cycles, while staying below threshold. IBM’s November 2025 release claims real-time decoding of qLDPC codes in under 480 ns on classical hardware. Neither is yet a decoder running inside a large fault-tolerant computation."),
      ],
    },
    {
      id: "logical-ops",
      heading: "Computing, not just storing: logical operations so far",
      blocks: [
        p("A memory holds a logical qubit; a computer acts on it. Rung 4 needs logical gates whose errors fall as the code grows. A July 2026 paper from the University of Science and Technology of China and collaborators, on a 107-qubit processor named Zuchongzhi 3.2, shows where this stands for superconducting surface codes. Using distance-3 rotated patches, lattice surgery (merge and split) and code deformation, the authors report logical routing, CNOT, Hadamard and S gates, decoded by a neural network with no post-selection, from 100,000 shots per circuit."),
        table(
          ["Logical operation (d = 3)", "Reported average gate fidelity", "Infidelity"],
          [
            ["CNOT", "0.643(2)", "0.357"],
            ["Hadamard", "0.854(1)", "0.146"],
            ["S", "0.846(1)", "0.154"],
          ],
          "Values reported by Lin, Guo, Ma, Yi and colleagues (arXiv 2607.01473), including state-preparation and measurement errors. Infidelity is 1 minus the reported value."
        ),
        example(
          "How far is a 0.643 logical CNOT from a 10⁸-gate budget?",
          "Infidelity 1 − 0.643 = 0.357.",
          "Target from the budget section: about 10⁻⁹ per operation.",
          "Ratio: 0.357 / 10⁻⁹ = 3.6 × 10⁸, more than eight orders of magnitude.",
          "The comparison is unfair to the experiment in one way: its numbers include preparation and measurement errors, which the authors list as something a later benchmark should separate out. It is fair in another: these are the measured logical gate numbers on that platform, and the authors state that suppression with growing distance for these operations is not yet demonstrated and would need physical errors roughly halved."
        ),
        p("The same authors list what is still missing: non-Clifford operations through distilled or cultivated magic states, scalable real-time decoding with feed-forward, and benchmarks insensitive to preparation and measurement errors. That list is a good summary of rung 4 as a whole, and it agrees with the Google milestone page, which does not mark its logical-gate milestone as achieved."),
      ],
    },
    {
      id: "scorecard",
      heading: "What has and has not been shown",
      blocks: [
        p("The pieces above fit in one table. Each row names a requirement, the best result or statement found in this lesson’s sources, and the gap in this lesson’s arithmetic. Nothing in it is a forecast."),
        table(
          ["Requirement", "Shown or stated", "Gap, from this lesson’s arithmetic"],
          [
            ["Logical error per cycle", "0.143% at d = 7, Λ = 2.14 (Google, measured)", "Factor 1.4 × 10⁹ to 10⁻¹²; about 28 more steps of two in d at that Λ"],
            ["Error suppression Λ", "2.14 ± 0.02 (measured)", "About 8.2 would reach 10⁻¹² by d = 27"],
            ["Logical lifetime", "2.4 times the best physical qubit (Google)", "Milestone 3 asks for below one error per million steps"],
            ["Many logical qubits", "Up to 48 with error detection (Harvard, abstract)", "Hundreds to thousands, corrected rather than post-selected"],
            ["Logical gates", "d = 3 CNOT 0.643, H 0.854, S 0.846, no suppression with d yet (USTC)", "About 10⁻⁹ per operation for 10⁸ operations"],
            ["Qubit overhead", "288 qubits for 12 logical in simulation (Bravyi and colleagues)", "qLDPC memory with long links still to be reported on hardware"],
            ["Real-time decoding", "63 µs latency at d = 5 (Google); under 480 ns for qLDPC (IBM claim)", "Inside a full logical computation, at scale"],
            ["Correlated errors", "About one per hour in d = 29 repetition codes (Google)", "A floor near 3 × 10⁻¹⁰ per cycle unless removed"],
          ],
          "Measured values from the cited papers, claims from company pages, gaps from QuantumAtlas arithmetic."
        ),
        h3("What to watch next"),
        ul(
          "A surface-code memory at distance 9 or more, which tests whether Λ holds as codes grow.",
          "A measured Λ well above 2.14, from lower physical error or better decoders.",
          "Logical gates whose error falls as distance rises, reported with the decoder used and without post-selection.",
          "A qLDPC memory on hardware with its measured logical error rate, not only a chip with the couplers.",
          "Magic states made at the logical level with a measured error rate.",
          "Updated resource estimates that state their assumptions as clearly as the two Gidney abstracts do."
        ),
        p("Each of these will appear as a paper or technical release with numbers that can be set against the tables above. Following those events tells you more than following dates."),
      ],
    },
    {
      id: "timelines",
      heading: "How to read a timeline claim",
      blocks: [
        p("Dates for fault-tolerant machines appear often. A few habits keep them in proportion."),
        ul(
          "Place the claim on the ladder. A logical-qubit demonstration is not a logical computer.",
          "Separate targets from measurements. “Planned for 2029” is intent; a logical error rate with an error bar is data.",
          "Find the metric and its unit: per cycle, per operation or per gate, the code distance, the number of logical qubits and the number of operations completed.",
          "Ask what was post-selected. Detection discards runs; correction keeps them all.",
          "Check whether the result is a memory or a processor.",
          "Note which decoder was used and whether it ran in real time, since both change the quoted error."
        ),
        example(
          "Checking an invented headline",
          "Suppose a headline says a company “reached fault tolerance with 100 logical qubits”. This is a made-up example for practice.",
          "Rung: were errors detected and discarded, or corrected? The Harvard abstract reports 48 logical qubits under error detection, so a larger count of that kind would sit on rung 2.",
          "Metric: what logical error per cycle or per operation, at what distance? The best measured memory in this lesson is 1.43 × 10⁻³ per cycle, and a 10⁸-operation run needs about 10⁻⁹ per operation.",
          "Memory or processor: were gates run between the 100 logical qubits, and with what fidelity? The d = 3 logical CNOT in this lesson’s sources has fidelity 0.643.",
          "Decoder: real time or offline?",
          "If the release does not answer these, the safe reading is that it describes progress on a lower rung than the words suggest. That is not a criticism of the work, only a way to place it."
        ),
        callout("The honest summary", "Error correction has been shown to work: codes below threshold get better as they grow. What has not been shown is the scale-up by many orders of magnitude in logical error, logical gates with suppression, and the real-time classical machinery for a long computation. Company roadmaps put dates on these steps; the dates are plans and could move either way."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      blocks: [
        table(
          ["Mistake", "Correction"],
          [
            ["“Below threshold means the problem is solved.”", "It means bigger codes help. The best measured memory is about nine orders of magnitude above a 10⁻¹² per-cycle target."],
            ["“A logical qubit is a logical computer.”", "A memory stores qubits. A computer also needs logical gates, magic states and real-time decoding."],
            ["“Qubit counts measure progress.”", "Error rates, Λ, connectivity, cycle time and the decoder can matter more than the raw count."],
            ["“A roadmap is a forecast.”", "It is a plan. A step counts as done when a measurement is published."],
            ["“qLDPC codes are simply better.”", "They save qubits in simulation but need long links and have not yet been reported as hardware memories in the sources here."],
            ["“Estimates only go down.”", "The RSA-2048 estimate fell under fixed assumptions. Worse noise, slower cycles or slower decoders raise it."],
            ["“Per-cycle and per-operation errors are the same.”", "An operation takes about d cycles, so the units differ by a factor of tens."],
          ],
          "Misreadings of fault-tolerance news."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["Starting from 1.43 × 10⁻³ at d = 7 with Λ = 2.14, what does the scaling law give at d = 11?", "Two steps of two, so divide by 2.14² = 4.58: 1.43 × 10⁻³ / 4.58 = 3.1 × 10⁻⁴."],
          ["How many physical qubits does a rotated distance-15 patch use, and why did Google’s distance-7 code use 101 rather than 97?", "2 × 15² − 1 = 449. The paper’s supplement lists 49 data, 48 measure and 4 leakage-removal qubits; 49 + 48 = 97 is the textbook patch and the extra 4 make 101."],
          ["Google’s milestone 3 asks for under one error in a million steps. At Λ = 2.14, which odd distance first meets 10⁻⁶, and how many qubits is that?", "d = 25 gives 1.5 × 10⁻⁶, too high; d = 27 gives 7.1 × 10⁻⁷. That is 2 × 27² − 1 = 1,457 qubits, matching the paper’s own projection."],
          ["What Λ would bring the measured d = 7 point down to 10⁻¹² by d = 27?", "Ten steps of two: Λ¹⁰ = 1.43 × 10⁻³ / 10⁻¹² = 1.43 × 10⁹, so Λ = (1.43 × 10⁹)^(1/10) = 8.2."],
          ["What is the success chance of 10⁸ operations at 10⁻⁹ each, and what error per operation gives 90% for 10⁹ operations?", "exp(−0.1) = 0.905. For 10⁹ operations, ε = −ln(0.9)/10⁹ = 1.05 × 10⁻¹⁰."],
          ["With d cycles per lattice-surgery operation, what per-cycle error matches 10⁻⁹ per operation at d = 27?", "10⁻⁹ / 27 = 3.7 × 10⁻¹¹ per cycle."],
          ["How many gross-code blocks and memory qubits hold 100 logical qubits?", "⌈100/12⌉ = 9 blocks, 9 × 288 = 2,592 physical qubits, before logic, adapters and factories."],
          ["A machine has 10⁶ physical qubits used only as memory. How many logical qubits at d = 63, and at d = 27?", "10⁶ / 7,937 = 126 and 10⁶ / 1,457 = 686, rounded down."],
          ["Using the headline figures, compare the space-time volumes of the 2019 and 2025 RSA-2048 estimates.", "2019: 2 × 10⁷ × 8 h = 1.6 × 10⁸ qubit-hours. 2025: at most 10⁶ × 168 h = 1.68 × 10⁸. Same order; the 2025 design is far smaller and runs up to 21 times longer."],
          ["A rotated distance-31 patch with a 1 µs cycle has how many measure qubits, and how many syndrome bits per second?", "31² − 1 = 960 measure qubits, and 960 / 10⁻⁶ s = 9.6 × 10⁸ bits per second."],
          ["Google reports correlated errors about once per hour at a 1.1 µs cycle. Roughly what floor does that set per cycle?", "One hour is 3,600 s / 1.1 µs = 3.3 × 10⁹ cycles, so the floor is about 1/(3 × 10⁹) ≈ 3 × 10⁻¹⁰ per cycle for that experiment."],
          ["The 2026 d = 3 logical CNOT had average fidelity 0.643. By what factor must its error fall to reach 10⁻⁹, and what two caveats apply?", "0.357 / 10⁻⁹ = 3.6 × 10⁸. The figure includes preparation and measurement errors, and it was measured at one distance, so it says nothing yet about suppression with growing d."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI and collaborators, arXiv:2408.13687 (2024)", note: "Opened 22 December 2026 (abstract page and full text PDF at arxiv.org/pdf/2408.13687). Checked in the abstract: a 101-qubit distance-7 code at 0.143% ± 0.003% per cycle, Λ = 2.14 ± 0.02, lifetime 2.4 ± 0.3 times the best physical qubit, real-time decoding at distance 5 with 63 µs average latency and a 1.1 µs cycle, repetition codes to distance 29 limited by correlated events about once an hour (about 3 × 10⁹ cycles). Checked in the full text: 49 data, 48 measure and 4 leakage-removal qubits; 10⁻⁶ would need d = 27 and 1,457 qubits; doubled component fidelity would allow d = 13 and 337 qubits; a 105-qubit processor for d = 7 and a 72-qubit processor for real-time decoding." },
    { title: "Our quantum computing roadmap", url: "https://quantumai.google/frame/root_b9c49010497461f2a74a86cccd3f6169fd80a8921ed1087d13e67f9daec84155.frame", publisher: "Google Quantum AI", note: "Opened 22 December 2026. Checked the six milestones and their wording: beyond-classical (marked achieved 2019), error correction with a logical qubit prototype (marked achieved 2023), a long-lived logical qubit with fewer than one error in a million steps, a logical gate, engineering scale-up to about 100 logical qubits, and a large error-corrected computer of about one million physical qubits. The page gives no logical error numbers for milestones 4 to 6." },
    { title: "How IBM will build the world’s first large-scale, fault-tolerant quantum computer", url: "https://www.ibm.com/quantum/blog/large-scale-ftqc", publisher: "IBM Quantum blog, 10 June 2025", note: "Opened 22 December 2026. Checked IBM’s statements: the gross code [[144,12,12]] with 144 data and 144 check qubits (288 per block); the two-gross code [[288,12,18]]; the claim of 10 times fewer qubits than the surface code; Loon 2025, Kookaburra 2026, Cockatoo 2027, magic-state injection across modules in 2028 and Starling in 2029 with 100 million gates on 200 logical qubits; the Relay-BP decoder for FPGA or ASIC with a stated 5 to 10 times reduction. All are company plans and claims." },
    { title: "IBM Delivers New Quantum Processors, Software, and Algorithm Breakthroughs on Path to Advantage and Fault Tolerance", url: "https://newsroom.ibm.com/2025-11-12-IBM-Delivers-New-Quantum-Processors,-Software,-and-Algorithm-Breakthroughs-on-Path-to-Advantage-and-Fault-Tolerance", publisher: "IBM Newsroom, 12 November 2025", note: "Opened 22 December 2026. Checked IBM’s claims: Loon announced as an experimental processor with c-couplers linking distant qubits on one chip (no qubit count given); real-time qLDPC decoding in under 480 ns, which IBM says came a year ahead of schedule; a fault-tolerant computer targeted by 2029. Kookaburra is not mentioned in this release." },
    { title: "High-threshold and low-overhead fault-tolerant quantum memory", url: "https://arxiv.org/abs/2308.07915", publisher: "S. Bravyi, A. W. Cross, J. M. Gambetta, D. Maslov, P. Rall, T. J. Yoder, arXiv:2308.07915 (2023)", note: "Opened 22 December 2026 (abstract page). Checked: a 0.8% threshold under circuit noise; a depth-7 syndrome cycle; degree-6 connectivity from two planar layers; 12 logical qubits preserved for nearly one million syndrome cycles with 288 physical qubits at 0.1% error; the authors’ estimate of nearly 3,000 physical qubits for the surface code to do the same." },
    { title: "Logical quantum processor based on reconfigurable atom arrays", url: "https://arxiv.org/abs/2312.03982", publisher: "D. Bluvstein et al., arXiv:2312.03982 (2023)", note: "Opened 22 December 2026 (abstract page). Checked: up to 280 physical qubits; up to 48 logical qubits in sampling circuits with hypercube connectivity; improved algorithmic performance with error detection; a surface-code logical two-qubit gate that improved from d = 3 to d = 7; color-code qubits at break-even fidelities." },
    { title: "Surface code logical operations on a superconducting quantum processor", url: "https://arxiv.org/pdf/2607.01473", publisher: "W. Lin, S. Guo, Y. Ma, Z. Yi et al., arXiv:2607.01473 (2026)", note: "Opened 22 December 2026 (full text PDF). Checked: a 107-qubit Zuchongzhi 3.2 processor; distance-3 rotated patches with lattice surgery and code deformation; neural-network decoding with no post-selection and 100,000 shots per circuit; average logical gate fidelities 0.643(2) CNOT, 0.854(1) Hadamard and 0.846(1) S, including preparation and measurement errors; the authors’ list of what is not yet shown (suppression with distance, which they say needs roughly halved physical errors; non-Clifford magic states; scalable real-time decoding with feed-forward)." },
    { title: "Surface code quantum computing by lattice surgery", url: "https://arxiv.org/pdf/1111.4022", publisher: "C. Horsman, A. G. Fowler, S. Devitt, R. Van Meter, arXiv:1111.4022 (2012)", note: "Opened 22 December 2026 (full text PDF). Checked: Sections 3.1 and 4.1 state that a merge needs d rounds of error correction for a distance-d code; Section 6 concludes the logical CNOT can be done in d rounds in total." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", url: "https://arxiv.org/abs/1905.09749", publisher: "C. Gidney and M. Ekerå, arXiv:1905.09749 (2019)", note: "Opened 22 December 2026 (abstract page). Checked: the 20 million qubit and 8 hour figures in the title; assumptions of 10⁻³ gate error, a 1 µs surface-code cycle, a 10 µs reaction time and a planar nearest-neighbour grid; a spacetime volume a hundredfold below earlier estimates." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "C. Gidney, arXiv:2505.15917 (2025)", note: "Opened 22 December 2026 (abstract page). Checked: fewer than one million noisy qubits and under a week; the same assumptions as 2019 (0.1% gate error, 1 µs cycle, 10 µs reaction time, square nearest-neighbour grid); savings from approximate residue arithmetic, yoked surface codes and magic-state cultivation; a longer runtime because of more Toffoli gates and fewer magic-state factories." },
  ],
};
