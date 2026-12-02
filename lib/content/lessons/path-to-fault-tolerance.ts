import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const pathLesson: Lesson = {
  slug: "path-to-fault-tolerance",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "The Path to Fault Tolerance",
  seoTitle: "Path to Fault-Tolerant Quantum Computing: Error Rates, qLDPC Codes, Resource Estimates and Honest Timelines",
  description:
    "What stands between today’s quantum devices and a fault-tolerant computer: the measured gap in logical error rates, the qubit-count arithmetic, IBM’s qLDPC roadmap compared with surface codes, Google’s milestones, falling resource estimates for factoring, magic states, decoding, and how to read a timeline without being misled.",
  intro: [
    "Earlier lessons showed that error correction works in principle and that one experiment has seen the logical error fall as the code grows. This lesson asks the practical question: how far is that from a machine that can run a long, useful computation, and what has to improve to close the gap?",
    "We keep to numbers that can be checked. The gap between measured and required logical error rates is computed from published values. The IBM and Google plans are described as plans, with their own stated dates. The resource estimates for factoring are compared to show how fast the requirements have fallen, and the last section explains how to read any timeline claim, including the ones here.",
    "You need the error-correction and hardware lessons first, since this page reuses their numbers. The lesson is deliberately about engineering arithmetic and not about predictions.",
  ],
  youWillLearn: [
    "The gap between a measured logical error rate and the rate a long computation needs.",
    "A status ladder from physical qubits to a full fault-tolerant machine.",
    "Why a computation with 100 million operations needs a logical error rate near 10⁻⁹ or lower.",
    "What qLDPC codes promise compared with surface codes, with the arithmetic.",
    "What IBM and Google have said about their roadmaps, and what I could and could not verify.",
    "How resource estimates for factoring RSA-2048 fell from 20 million to under 1 million qubits.",
    "Why magic states and decoding are separate bottlenecks.",
    "How to read a timeline claim critically.",
  ],
  prerequisites: [
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
  ],
  next: [
    { slug: "from-simulator-to-real-hardware", title: "From Simulator to Real Hardware" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the Google Quantum AI below-threshold paper (arXiv 2408.13687), the 2019 and 2025 Gidney resource-estimate papers (1905.09749 and 2505.15917), the abstract of the Harvard logical processor paper (2312.03982) and IBM’s June 2025 announcement and roadmap blog. The Starling and gross-code numbers come from IBM’s own statements, which are plans and not measurements. I could not retrieve Google’s full list of six milestones, so only the milestone I confirmed is named. The success-probability calculations, the qubit-count comparison and the distance estimates are my own arithmetic on stated assumptions. I did not reopen the bivariate bicycle code paper, so its details are background. Dates on this page are the companies’ own targets, and I did not check whether the 2026 milestone devices have been delivered.",
  sections: [
    {
      id: "gap",
      heading: "Where we are and where we need to be",
      blocks: [
        p("Three kinds of progress are needed at once, and it is easy to confuse them."),
        ul(
          "Better physical qubits: lower error per operation, which makes every code work better.",
          "Better codes and decoders: more logical qubits per physical qubit, and faster classical processing of the syndrome data.",
          "Scale and engineering: enough qubits, wiring and cooling to hold thousands of logical qubits, and logic operations between them, not only a memory."
        ),
        p("Experiments so far demonstrate the first two in small form. The Google experiment reached a distance-7 surface code with a logical error of 1.43 × 10⁻³ per cycle and an error suppression factor Λ = 2.14, so that each step of two in the code distance divides the logical error by about 2.14. That is a genuine below-threshold result, and it is also far from the logical error rates that long computations require."),
        example(
          "The size of the gap",
          "Measured: 1.43 × 10⁻³ per cycle at distance 7 (Google, as in the error-correction lesson).",
          "Target used for factoring-size computations: about 10⁻¹² per cycle, the figure that appears in the earlier budget.",
          "Ratio: 10⁻¹² / 1.43 × 10⁻³ = 7.0 × 10⁻¹⁰, so the logical error must fall by a factor of 1.4 billion.",
          "With Λ = 2.14, each step of 2 in distance buys a factor of 2.14, so we need ln(1.43 × 10⁹)/ln(2.14) = 27.7 steps. That means about 55 more units of distance, from 7 to about 63.",
          "A distance-63 surface-code patch uses 2 × 63² − 1 = 7,937 physical qubits per logical qubit.",
          "This is an extrapolation of an idealised scaling law, and it assumes Λ stays at 2.14 as the code grows. Real devices may behave differently, which is exactly why experiments at larger distance matter."
        ),
        p("This calculation is the central reason that the field’s attention is on raising Λ. At Λ = 10 the same target needs distance 27 and 1,457 qubits per logical qubit, 5.4 times fewer. Raising Λ means lower physical error rates, and fewer correlated errors and leakage events, and better decoders."),
      ],
    },
    {
      id: "ladder",
      heading: "A status ladder",
      blocks: [
        p("It helps to place results on a ladder, because headlines often compare things from different rungs."),
        diagram("ft-ladder", "A five-step ladder from good physical qubits to a useful fault-tolerant computer. Each step has been reached in some systems and not in others."),
        ol(
          "Good physical qubits and gates: two-qubit fidelities around 99.8% have been reported in some trapped-ion systems, and superconducting devices are somewhat lower. This is the base layer.",
          "Error detection or small codes: encoded qubits whose errors are detected and discarded. The Harvard processor reported up to 48 logical qubits using error detection (abstract opened). Detection throws away runs, and that does not scale to long computations.",
          "A single logical qubit below threshold: the Google result, where bigger codes gave lower logical errors. One memory, not a computation.",
          "Logical operations and many logical qubits: gates between encoded qubits with errors suppressed, which requires lattice surgery or similar methods, plus magic states for non-Clifford gates.",
          "Useful fault-tolerant computation: thousands of logical qubits, billions of operations, with decoding fast enough to keep up in real time."
        ),
        p("Each rung is a different kind of problem. A statement that a company has “demonstrated fault tolerance” may refer to rung 2 or 3, while a requirement such as “enough for Shor” refers to rung 5."),
      ],
    },
    {
      id: "budget",
      heading: "How low must the logical error be?",
      blocks: [
        p("A long computation fails if any operation fails. If each of N operations fails independently with probability ε, the chance that the whole run succeeds is about (1 − ε)ᴺ ≈ exp(−Nε). This simple formula sets the required logical error rate."),
        example(
          "A 100-million-operation computation",
          "IBM’s stated Starling target is 100 million logical operations on 200 logical qubits. Take N = 10⁸.",
          "If ε = 10⁻⁷ per operation, the success chance is exp(−10) = 4.5 × 10⁻⁵, which is hopeless.",
          "If ε = 10⁻⁸, it is exp(−1) = 0.37. If ε = 10⁻⁹, it is exp(−0.1) = 0.905. If ε = 10⁻¹⁰, it is 0.990.",
          "So a 10⁸-operation run needs a logical error of about 10⁻⁹ per operation for a high success chance. Repetition can help for some algorithms, but each failed run costs the full run time.",
          "This ignores that “operation” and “cycle” differ: one logical operation takes many error-correction cycles, so the per-cycle rate must be lower than the per-operation rate by roughly the number of cycles per operation."
        ),
        table(
          ["Logical error per operation", "Success chance for 10⁸ operations"],
          [
            ["10⁻⁷", "4.5 × 10⁻⁵"],
            ["10⁻⁸", "0.37"],
            ["10⁻⁹", "0.90"],
            ["10⁻¹⁰", "0.99"],
          ],
          "Success chance exp(−Nε) for N = 10⁸. My arithmetic."
        ),
        p("The measured 1.43 × 10⁻³ is therefore about six orders of magnitude above what a 10⁸-operation program needs, and about nine above the 10⁻¹² used for the largest factoring estimates. The ratio is the reason for the multi-year timelines that follow."),
      ],
    },
    {
      id: "qldpc",
      heading: "Fewer qubits per logical qubit: qLDPC codes",
      blocks: [
        p("The surface code needs about 2d² − 1 physical qubits for one logical qubit at distance d, and it uses only local connections. Its cost grows as d², and a low rate (one logical qubit per patch) is the price of its simplicity. Quantum low-density parity-check (qLDPC) codes aim to store several logical qubits in one block with fewer physical qubits, at the cost of needing longer-range connections between qubits."),
        p("IBM’s roadmap uses a family called bivariate bicycle codes. The best-known member, which IBM calls the gross code, is written [[144, 12, 12]]: 144 data qubits encode 12 logical qubits with distance 12. IBM counts 144 additional check qubits, so one block uses 288 physical qubits for 12 logical qubits. A larger two-gross code, [[288, 12, 18]], raises the distance to 18. These details are from IBM’s own statements; I did not independently verify the code parameters."),
        example(
          "Comparing with the surface code at the same distance",
          "Twelve separate surface-code patches at distance 12 need 12 × (2 × 12² − 1) = 12 × 287 = 3,444 physical qubits.",
          "The gross code stores the same 12 logical qubits at distance 12 in 288 physical qubits.",
          "Ratio: 3,444 / 288 = 11.96, about 12 times fewer. IBM’s own summary is a factor of about 10 fewer physical qubits for a similar logical error rate, which is consistent with this count.",
          "Caveats: (1) distance alone does not determine the logical error rate, since the number of minimum-weight logical errors and the decoder also matter; (2) the gross code needs connections that are not nearest-neighbour on a plane, which is a hardware challenge; (3) a memory holds qubits, but computing needs logical gates between blocks, which adds extra qubits and complexity."
        ),
        diagram("qldpc-compare", "Physical qubits for 12 logical qubits at distance 12: twelve surface patches against one gross-code block. Bars are my arithmetic from the stated parameters."),
        h3("What 200 logical qubits would take"),
        example(
          "Sizing the Starling target",
          "200 logical qubits at 12 per block need ⌈200/12⌉ = 17 blocks.",
          "17 × 288 = 4,896 physical qubits for the memory blocks alone.",
          "The same 200 logical qubits as surface-code patches at distance 12 would be 200 × 287 = 57,400 physical qubits, 11.7 times more.",
          "IBM’s plan includes extra hardware for logical operations, magic states and decoding that this count excludes, so this is a lower bound on the machine size, not its total."
        ),
        p("The trade-off is connectivity. The surface code was chosen partly because it needs only neighbouring qubits on a 2D grid. qLDPC codes need qubits to interact over longer distances, which on a chip means extra wiring layers or couplers, and in a larger machine means links between modules. This is why the hardware lesson’s section on modular systems and this lesson’s codes belong together."),
      ],
    },
    {
      id: "ibm",
      heading: "IBM’s stated roadmap",
      blocks: [
        p("IBM announced in June 2025 a plan for a fault-tolerant system called Starling, targeted for 2029, with the stated goal of 100 million operations on 200 logical qubits. According to the roadmap, intermediate devices test the components: a processor named Loon in 2025, Kookaburra in 2026 and Cockatoo in 2027. IBM describes these as tests of the long-range couplers, the qLDPC memory and the logical processing units in turn. IBM also describes a real-time decoder, called Relay-BP, intended to run on dedicated hardware, and a system of up to 12 cryogenic modules."),
        table(
          ["Item", "IBM’s stated plan", "How to treat it"],
          [
            ["Target machine", "Starling, 2029", "A target date, not a measurement"],
            ["Logical qubits / operations", "200 / 100 million", "A design goal"],
            ["Code", "Bivariate bicycle (gross) qLDPC", "Parameters from IBM"],
            ["Qubit saving", "About 10× versus surface code", "Consistent with my count: 12×"],
            ["Intermediate chips", "Loon 2025, Kookaburra 2026, Cockatoo 2027", "I did not check delivery"],
            ["Decoder", "Relay-BP on dedicated hardware", "Described, not independently tested here"],
          ],
          "IBM’s roadmap as announced in 2025. All entries are company statements."
        ),
        callout("Plans versus results", "A roadmap shows what a team intends to build and when. It is useful because the steps are concrete and checkable, and it is not evidence that the steps will be met on time. The proper test for each stage is a published measurement, such as a logical error rate for a given code on real hardware."),
      ],
    },
    {
      id: "google",
      heading: "Google’s milestones",
      blocks: [
        p("Google Quantum AI describes its path as a sequence of six milestones. I could confirm one placement: the first logical qubit prototype is its Milestone 2, and the Willow below-threshold experiment is the work it presents for that step. I could not retrieve the full list of six milestones from a source, so I do not reproduce the others here."),
        p("What the Willow paper does provide is a set of measured numbers that anchor the arithmetic of this lesson: the 105-qubit chip, the distance-3, 5 and 7 codes, Λ = 2.14 (2.04 with the matching decoder), a logical error of 1.43 × 10⁻³ per cycle at distance 7, and a real-time decoding result at distance 5. These are the values used in the gap calculation above."),
        example(
          "Google versus IBM: different bets",
          "Google’s published result is a surface-code memory with nearest-neighbour connections and a measured Λ. The cost of going to low logical error is the d² growth: 7,937 qubits per logical qubit at Λ = 2.14.",
          "IBM’s plan bets on a code with a much lower qubit cost but long-range connections that are still to be demonstrated at scale.",
          "Neither is clearly ahead on all counts: one has a measured below-threshold memory, the other a design with lower projected overhead. Both must still show logical operations at scale.",
          "Other platforms, trapped ions and neutral atoms, can connect distant qubits more easily, so they may suit qLDPC-like codes well, and their challenge is speed and scale."
        ),
      ],
    },
    {
      id: "distance-table",
      heading: "Distance, error and cost in one table",
      blocks: [
        p("The scaling law behind the gap calculation is simple enough to tabulate. Anchor it on the measured point, 1.43 × 10⁻³ per cycle at distance 7, and divide by Λ for every step of 2 in distance. The qubit count is 2d² − 1. Only the Λ = 2.14 column is based on a measurement. The Λ = 4 and Λ = 10 columns are what-if columns that keep the same starting point, to show what better hardware would buy."),
        table(
          ["Distance d", "Physical qubits", "Error, Λ = 2.14 (measured)", "Error, Λ = 4 (what-if)", "Error, Λ = 10 (what-if)"],
          [
            ["7", "97", "1.4 × 10⁻³", "1.4 × 10⁻³", "1.4 × 10⁻³"],
            ["15", "449", "6.8 × 10⁻⁵", "5.6 × 10⁻⁶", "1.4 × 10⁻⁷"],
            ["27", "1,457", "7.1 × 10⁻⁷", "1.4 × 10⁻⁹", "1.4 × 10⁻¹³"],
            ["45", "4,049", "7.5 × 10⁻¹⁰", "5.2 × 10⁻¹⁵", "1.4 × 10⁻²²"],
            ["63", "7,937", "8.0 × 10⁻¹³", "2.0 × 10⁻²⁰", "1.4 × 10⁻³¹"],
          ],
          "Logical error per cycle from ε_d = 1.43 × 10⁻³ / Λ^((d−7)/2). My arithmetic on an idealised law."
        ),
        p("Three lessons can be read from the table. First, at the measured Λ the 10⁻¹² target is reached only at about d = 63, matching the earlier estimate. Second, at Λ = 10 the target is passed at d = 27, and at d = 63 the formula gives a value so small that it would never matter, which shows how steeply the cost depends on Λ. Third, the numbers below about 10⁻¹⁵ are not credible predictions for any real device: the idealised law ignores rare correlated events such as cosmic-ray strikes, which would set a floor. Treat those cells as arithmetic only."),
        example(
          "Per-cycle versus per-operation, with times",
          "A logical operation by lattice surgery is commonly described as taking on the order of d cycles. This is standard background, and I did not extract it from a source here, so treat the factor as approximate.",
          "At d = 27 and a 1 µs cycle, one operation takes about 27 µs. A run of 10⁸ operations done one after another takes 27 µs × 10⁸ = 2,700 s, which is 45 minutes. At d = 63 and a 1.1 µs cycle, one operation takes about 69 µs, so 10⁸ operations take about 6,930 s, nearly two hours.",
          "To keep 10⁻⁹ per operation at d = 27, the error per cycle must be about 10⁻⁹/27 = 3.7 × 10⁻¹¹. Only the Λ = 10 column of the table gets there, at d = 27 with 1.4 × 10⁻¹³.",
          "A different way of seeing the 10⁻¹² target: at one cycle per microsecond, 10¹² cycles is 10⁶ seconds, about 11.6 days. A memory with 10⁻¹² error per cycle would survive on average for that long.",
          "Real machines run many operations in parallel, so the wall-clock time could be shorter, and routing and factories could make it longer."
        ),
      ],
    },
    {
      id: "estimates",
      heading: "How fast the requirements have fallen",
      blocks: [
        p("A less obvious part of the path is that the finish line itself has moved closer. Resource estimates for breaking RSA-2048 with Shor’s algorithm, using the same family of hardware assumptions (a square grid of qubits, surface code, physical error of 10⁻³, a 1 µs cycle), have dropped sharply through better algorithms and better code constructions."),
        table(
          ["Estimate", "Physical qubits", "Run time", "Source"],
          [
            ["Gidney and Ekerå, 2019", "About 20 million", "About 8 hours", "arXiv 1905.09749"],
            ["Gidney, 2025", "Under 1 million", "Under 1 week", "arXiv 2505.15917"],
          ],
          "Two published estimates for factoring RSA-2048 under similar hardware assumptions."
        ),
        example(
          "Reading the change",
          "Qubits: 20 million to under 1 million, a drop of more than a factor of 20.",
          "Time: from 8 hours to under a week. A week is 168 hours, so the run is at least 21 times longer. The estimate traded time for space.",
          "A fair summary is that fewer qubits are needed if one is willing to wait, and the space-time cost, qubits multiplied by time, did not fall by as much as the qubit count alone suggests. I computed this from the two headline numbers and did not recompute the papers’ own space-time costs.",
          "The point for this lesson is the direction: the requirement moved from far beyond any plausible near-term device to a figure that is large but conceivable, and it did so through algorithm and code design, not through new hardware."
        ),
        p("This is why estimates should always be quoted with their assumptions. A million qubits at 10⁻³ error with a 1 µs cycle is a different machine from a million qubits at 10⁻² error, and neither is the same as a machine with 10⁻⁴ error where fewer qubits would suffice."),
        callout("Assumptions to look for", "Physical error rate, cycle time, connectivity, which code, whether magic states are included, how long the decoder takes, and whether the run time includes the retries needed for a probabilistic success."),
      ],
    },
    {
      id: "magic",
      heading: "Magic states: the non-Clifford cost",
      blocks: [
        p("Most of what a surface code does cheaply belongs to the Clifford group. Clifford gates alone can be simulated efficiently on a classical computer, so a useful computation needs at least one non-Clifford gate, usually the T gate. These cannot be applied transversally in the surface code. The standard solution is to prepare special states, called magic states, in noisy form, purify them to high quality, and consume them to apply the gate. This is called magic state distillation, or cultivation in newer proposals."),
        p("The cost matters because algorithms like Shor’s need a very large number of T-type operations, and each one requires a distilled state. The factories that make the states occupy space on the chip and take time. In the resource estimates above, a large share of the qubits and run time goes to these factories and to moving data, not only to the memory patches. I give this as background from the estimate papers’ general structure and did not extract a numerical breakdown here."),
        example(
          "Why factories change the qubit count",
          "Suppose a computation needs 200 logical qubits at 4,896 physical qubits for memory, as in the gross-code count above.",
          "If the same chip also needs factories producing states at a rate that keeps pace with the algorithm, the factory area is added on top. The size of that area depends on how many T operations per second are needed.",
          "A machine that has the memory for the computation but too few factories will run slowly, because the logic stalls waiting for states.",
          "So the qubit count alone does not determine the capability. The mix of memory, factories and routing space determines the speed, which is why headline qubit numbers are not enough."
        ),
      ],
    },
    {
      id: "decoding",
      heading: "Decoding is a classical bottleneck",
      blocks: [
        p("Every cycle, the code produces syndrome bits, and a classical decoder must infer the errors from them. If the decoder falls behind, unprocessed data accumulates, and the computation must wait. This means the classical side of the machine must scale with the quantum side."),
        example(
          "How much data a large surface code produces",
          "A distance-63 patch has 63² − 1 = 3,968 check qubits (half of the 7,937 total, up to the boundary count).",
          "With the 1.1 µs cycle of the Google device, that is 3,968 / 1.1 µs ≈ 3.6 × 10⁹ syndrome bits per second for one logical qubit.",
          "For 1,000 logical qubits it is 3.6 × 10¹² bits per second, which is 3.6 terabits per second, to be processed with a delay short enough not to stall the logic.",
          "This is an illustration with an assumed distance and cycle time, but it shows why decoder design has become a hardware problem, with specialised chips such as the one IBM describes."
        ),
        p("The Google paper showed a real-time decoder keeping up at distance 5 with a measured latency, and also showed that more accurate but slower decoders gave a better Λ. That trade-off, accuracy against speed, will remain until decoders improve. It is one more reason to treat the logical error rate quoted in an experiment as depending on the decoder that was used."),
      ],
    },
    {
      id: "timelines",
      heading: "How to read a timeline",
      blocks: [
        p("Dates for fault-tolerant machines appear often. A few habits help in reading them."),
        ul(
          "Check which rung of the ladder the claim refers to. A logical-qubit demonstration is not a logical computer.",
          "Separate targets from measurements. “Planned for 2029” is a statement of intent. A published logical error rate is data.",
          "Look for the metric: logical error per cycle or per operation, the code distance, the number of logical qubits, and the number of operations completed.",
          "Ask what was post-selected. Error detection throws away runs with detected errors, and that is not the same as correction.",
          "Check whether the claim concerns a memory (storing qubits) or a processor (computing with them).",
          "Notice dependence on the decoder and on assumptions about the noise, since results can change with both."
        ),
        callout("My own caution", "Every number in this lesson is either a measurement, a company target, or my own arithmetic. They are labelled as such, and the targets could slip in either direction. The honest summary of the field is that the physics of error correction has been shown to work in small cases, and the engineering to scale it by several orders of magnitude has not yet been demonstrated."),
      ],
    },
    {
      id: "spacetime",
      heading: "Space-time volume: qubits times time",
      blocks: [
        p("Comparing two machines by qubit count alone can hide a trade between space and time. A more honest measure is the space-time volume, the number of physical qubits multiplied by how long they are in use. It is a rough measure of total work and is how resource-estimate papers often discuss trade-offs."),
        example(
          "The two factoring estimates by volume",
          "2019: 20 million qubits for about 8 hours is 20 × 10⁶ × 8 = 1.6 × 10⁸ qubit-hours.",
          "2025: under 1 million qubits for under a week, which is at most 10⁶ × 168 = 1.68 × 10⁸ qubit-hours.",
          "As upper bounds from the headline figures, the two volumes are the same order of magnitude, about 10⁸ qubit-hours. The 2025 result is best read as moving the same work onto a much smaller machine that runs longer, with some of the algorithmic improvements also reducing the work.",
          "I computed these from the headline numbers only. The papers give detailed cost breakdowns that I did not extract, so the true volumes may differ, and the 2025 figure is a ceiling since the paper says under a million and under a week.",
          "Why does this matter? A machine that can hold fewer qubits is easier to build, and a week-long run needs a memory that stays correct for a week, which makes the 10⁻¹² logical error and the decoder’s steady operation requirements, not just the qubit count."
        ),
        h3("What can go wrong at scale"),
        ul(
          "Correlated errors: events that hit many qubits at once break the independence assumed by the scaling law and may set an error floor. Experiments check for this by testing at larger distances.",
          "Leakage: a qubit leaves the two computational states. Codes need active ways to remove it, and unremoved leakage spreads errors.",
          "Yield and uniformity: a chip with a million qubits will have a spread of quality, and a few bad qubits or couplers can force a layout to avoid them.",
          "Wiring and cooling: every qubit needs control lines, and in superconducting systems the cryogenic hardware is a major constraint, as the hardware lesson showed.",
          "Classical control: the data rate computed in the decoding section must be handled by electronics operating at low latency."
        ),
        p("None of these is a law of physics against fault tolerance. They are engineering problems of different sizes. The reason it is hard to give a single date is that they must all be solved together, and a delay in any one delays the whole."),
      ],
    },
    {
      id: "scorecard",
      heading: "A scorecard of the gaps",
      blocks: [
        p("The pieces above can be gathered into one table. Each row names a requirement, what has been shown or stated, and the size of the gap using the numbers in this lesson. Nothing in it is a forecast."),
        table(
          ["Requirement", "Shown or stated", "Gap, from this lesson’s arithmetic"],
          [
            ["Logical error per cycle", "1.43 × 10⁻³ at d = 7, Λ = 2.14 (measured)", "Factor 1.4 × 10⁹ to reach 10⁻¹²; about 27.7 further steps of Λ"],
            ["Error suppression Λ", "2.14 (measured)", "About 5× to reach the Λ ≈ 10 assumed in older budgets"],
            ["Qubits per logical qubit", "97 at d = 7 (measured code size)", "7,937 at d = 63 and Λ = 2.14; 1,457 at d = 27 and Λ = 10"],
            ["Logical qubits", "Up to 48 with error detection (Harvard); one below-threshold memory (Google)", "Hundreds to thousands of corrected logical qubits"],
            ["Operations", "Memory experiments", "10⁸ operations at about 10⁻⁹ each, per the budget table"],
            ["Qubit overhead", "Surface code: 3,444 for 12 logical at d = 12", "qLDPC plan: 288 for the same, about 12× fewer, not yet shown at scale"],
            ["Decoder throughput", "Real-time at d = 5 (Google)", "About 3.6 × 10⁹ bits/s per distance-63 patch"],
            ["Run time", "Not applicable yet", "Hours to a week for factoring estimates"],
          ],
          "Where each requirement stands. Measured values come from the cited papers, targets from company statements, gaps from my arithmetic."
        ),
        example(
          "Sanity-checking a headline",
          "Suppose a headline says a company has “reached fault tolerance with 100 logical qubits”. Run the checklist.",
          "Which rung? If it uses error detection, runs with detected errors are discarded. The Harvard result was of that kind, with up to 48 logical qubits, so the figure should be accompanied by the discard rate.",
          "Which metric? Ask for the logical error per cycle or per operation and the code distance. A logical error near 10⁻³ is the measured level, and a computation of 10⁸ operations needs about 10⁻⁹.",
          "Memory or processor? Storing 100 logical qubits is not the same as running gates among them.",
          "Which decoder, and at what speed? The result may rely on offline decoding that could not run in real time.",
          "If the headline does not answer these, the safest conclusion is that it describes progress on a lower rung than the words suggest. That is not a criticism of the work, only a way to place it on the ladder."
        ),
        h3("What to watch next"),
        ul(
          "Logical error rates at distances larger than 7 on any platform, which test whether Λ holds as codes grow.",
          "A measured Λ well above 2.14, from lower physical errors or better decoders.",
          "Logical gates and magic states with error rates reported, not only memories.",
          "Any qLDPC code demonstrated on hardware with its logical error rate, rather than a design or a chip with the couplers alone.",
          "Decoders that run in real time at larger distances.",
          "Updated resource estimates that state their assumptions, as the Gidney papers do."
        ),
        p("These are checkable events. Each will be reported in a paper or a technical release, and each can be compared with the numbers in this lesson. That is a better way to follow the field than tracking dates."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      blocks: [
        table(
          ["Mistake", "Correction"],
          [
            ["“Below threshold means the problem is solved.”", "Below threshold means bigger codes help. The measured logical error is still about nine orders of magnitude above the 10⁻¹² used for factoring-size estimates."],
            ["“A logical qubit is a logical computer.”", "A memory holds qubits. A computer applies gates between them, needs magic states, and must decode in real time."],
            ["“Qubit counts alone measure progress.”", "Error rates, connectivity, code type and cycle time can matter more than the raw count."],
            ["“A company roadmap is a prediction.”", "It is a plan. Only a published measurement shows a stage was reached."],
            ["“qLDPC codes are strictly better.”", "They save qubits but need long-range connections and are less proven. Distance alone does not give the whole comparison."],
            ["“Estimates only go down.”", "They fell for RSA-2048 under stated assumptions, but they depend on those assumptions. Worse noise or slower decoders raise them."],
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
          ["Starting from 1.43 × 10⁻³ at d = 7 with Λ = 2.14, what is the logical error at d = 11?", "Two steps of 2: divide by 2.14² = 4.58, giving about 3.1 × 10⁻⁴."],
          ["How many physical qubits does a distance-15 surface-code patch use?", "2 × 15² − 1 = 449."],
          ["Twelve distance-12 surface patches versus one 288-qubit gross-code block: what is the ratio?", "12 × 287 = 3,444, and 3,444/288 = 11.96, about 12."],
          ["How many gross-code blocks hold 100 logical qubits, and how many physical qubits?", "⌈100/12⌉ = 9 blocks, 9 × 288 = 2,592."],
          ["Success chance of a run of 10⁸ operations with 10⁻⁹ error per operation?", "exp(−0.1) = 0.905."],
          ["For a run of 10⁹ operations, what per-operation error gives a success chance of about 0.9?", "ε ≈ 0.105/10⁹ ≈ 10⁻¹⁰."],
          ["By what factor did the headline qubit estimate for RSA-2048 fall from 2019 to 2025?", "From 20 million to under 1 million, more than a factor of 20."],
          ["Why is a 10⁸-operation program’s error budget per cycle smaller than per operation?", "One logical operation takes many error-correction cycles, so the per-cycle error must be correspondingly lower."],
          ["A distance-31 patch with a 1 µs cycle has how many check qubits, and how many syndrome bits per second?", "31² − 1 = 960 checks, and 960/10⁻⁶ s = 9.6 × 10⁸ bits per second."],
          ["Name two reasons a roadmap date can slip even if the physics works.", "Decoder speed at scale, wiring and cooling, magic-state factory size, yield and the cost of connectivity."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv 2408.13687, Google Quantum AI, 2024", note: "Opened. Λ = 2.14, logical error 1.43 × 10⁻³ per cycle at d = 7, 1.1 µs cycle, real-time decoding at d = 5." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", url: "https://arxiv.org/abs/1905.09749", publisher: "arXiv 1905.09749, C. Gidney and M. Ekerå, 2019", note: "Opened. The 20 million qubit, 8 hour estimate." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv 2505.15917, C. Gidney, 2025", note: "Opened. Under 1 million qubits, under a week." },
    { title: "Logical quantum processor based on reconfigurable atom arrays", url: "https://arxiv.org/abs/2312.03982", publisher: "arXiv 2312.03982, Bluvstein et al., Nature 2023", note: "Abstract opened. Up to 48 logical qubits using error detection." },
    { title: "IBM Sets the Course to Build World’s First Large-Scale, Fault-Tolerant Quantum Computer", url: "https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center", publisher: "IBM Newsroom, June 10, 2025", note: "Starling target and dates. A company statement of plans." },
    { title: "High-threshold and low-overhead fault-tolerant quantum memory", url: "https://arxiv.org/abs/2308.07915", publisher: "arXiv 2308.07915, S. Bravyi et al., 2023", note: "The bivariate bicycle code paper behind IBM’s gross code. Not reopened for this page." },
  ],
};
