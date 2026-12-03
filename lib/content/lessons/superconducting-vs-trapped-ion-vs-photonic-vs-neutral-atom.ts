import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const hardwareCompareLesson: Lesson = {
  slug: "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Superconducting vs Trapped Ion vs Photonic vs Neutral Atom: Which Quantum Hardware Wins?",
  seoTitle: "Superconducting vs Trapped Ion vs Photonic vs Neutral Atom Qubits: Fidelity, Speed, Connectivity, Scaling and Honest Trade-offs",
  description:
    "A sourced comparison of the four leading quantum hardware platforms: how each qubit is made, published fidelity, speed and coherence numbers, connectivity, scaling obstacles, error-correction milestones, and a computed look at how gate errors accumulate in each.",
  intro: [
    "Ask which quantum computer is the best and you will get a different answer from every company, because each of them has built a different kind of qubit. Superconducting circuits, trapped ions, neutral atoms and photons are all serious contenders, and none has clearly won. They differ in speed, in how accurate their operations are, in how freely qubits can interact, and in what is hard about making them bigger. The right way to compare them is not to pick a winner but to understand the trade-offs, so that headlines about ‘the most powerful quantum computer’ can be read in context.",
    "This lesson builds that understanding from published sources. For trapped ions and neutral atoms we use two end-user surveys that list performance tables. For superconducting qubits we use a review of Josephson-junction processors and Google's published error-correction results. For photonics we use an announcement of a 12-qubit photonic machine and an industry assessment. We then do our own arithmetic on those numbers to see what they mean when a circuit has many gates.",
    "One caution applies to everything below: hardware numbers change fast. The surveys I opened give a snapshot (one is from 2024, and the neutral-atom one cites references up to 2023 without stating its date), and companies have improved since. Treat the tables as a way to understand the differences between platforms, and check current figures before relying on any single number.",
  ],
  youWillLearn: [
    "How each of the four qubit types is built and controlled, in plain terms",
    "The published performance numbers for ions and neutral atoms, side by side",
    "Why fast gates and long coherence are different things, and how to compare them",
    "How small differences in gate fidelity turn into large differences in circuit success",
    "What the Google error-correction experiment showed, with computed projections",
    "What stops each platform from scaling, and what photonics changes",
  ],
  prerequisites: [
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
  ],
  next: [
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
    { slug: "cost-of-a-quantum-computer", title: "The Cost of a Quantum Computer" },
    { slug: "quantum-computing-stocks-explained", title: "Quantum Computing Stocks Explained" },
  ],
  checkedOn: "December 2026",
  refsNote: "Numbers are from the surveys and announcements opened in this project and are snapshots. Computed values are my own arithmetic from those numbers.",
  sections: [
    {
      id: "what-to-compare",
      heading: "What should we compare?",
      blocks: [
        p("Before looking at the platforms, we need a list of things worth comparing. Five properties matter most, and they reappear in every comparison."),
        ol(
          "Gate fidelity. The probability that an operation does what it should. A two-qubit gate with fidelity 0.99 fails about 1 time in 100. Two-qubit gates are usually the worst operations, so their fidelity is the headline number.",
          "Speed. How long a gate takes. Faster gates mean more operations before the qubits lose their information, and shorter total run times.",
          "Coherence time. How long a qubit keeps its quantum state. It is only meaningful relative to the gate time, so we use the ratio between the two.",
          "Connectivity. Which qubits can interact directly. If only neighbours can interact, moving information around costs extra gates, and every extra gate adds error.",
          "Scalability. What stops you from building 1,000 or 1,000,000 of them: control electronics, cooling, fabrication, laser power, or something else."
        ),
        p("A sixth question hangs over all five: how well does the platform support error correction? Error correction needs many qubits, very high fidelity and fast repeated measurement. The McKinsey article that I opened, published on 1 December 2023, uses a similar list of six criteria (fidelity at scale, computation speed, multiqubit networking, individual qubit control at scale, cooling and environmental control, and manufacturing), and it is explicit that its assessment is not a ranking or an endorsement. That is a good attitude to carry through this lesson."),
        table(
          ["Platform", "The qubit is", "Controlled with"],
          [
            ["Superconducting", "An electrical circuit made from superconducting metal and Josephson junctions, cooled close to absolute zero", "Microwave pulses"],
            ["Trapped ion", "An individual charged atom held in place by electric fields in a vacuum", "Lasers or microwaves"],
            ["Neutral atom", "An individual uncharged atom held by a focused laser beam (an optical tweezer)", "Lasers; interactions through highly excited Rydberg states"],
            ["Photonic", "A particle of light or a mode of the light field, moving through optical components", "Optical components, detectors, and (for the photons themselves) sources and interferometers"],
          ],
          "The four platforms in one line each. These are general descriptions, consistent with the surveys cited later in the lesson."),
      ],
    },
    {
      id: "superconducting",
      heading: "Superconducting qubits",
      blocks: [
        p("A superconducting qubit is a tiny electrical circuit etched on a chip. At very low temperatures certain metals carry current without resistance, and a component called a Josephson junction makes the circuit behave like an atom with discrete energy levels, of which the two lowest are used as 0 and 1. The review of Josephson-junction processors that I opened says these devices operate at extremely low cryogenic temperatures inside dilution refrigerators."),
        p("The McKinsey article lists three advantages: coherence, processing speed and ease of manufacturing, noting that automated chip production is already in place. Its challenges are scaling, calibration, control electronics and cooling, and it says plainly that fidelity in these systems decreases as the number of qubits and successive gates increase. The Josephson-junction review gives the same picture in its own words: gate speed is fast because microwave pulses manipulate the qubits quickly, connectivity is limited (it mentions star-shaped coupling as an example), and the main scaling challenges are crosstalk between closely packed qubits, growing control and compilation complexity, variation in how junctions come out of fabrication, and the large number of physical qubits needed for error correction."),
        p("That review gives no numerical fidelity or coherence values for superconducting devices, and I will not quote any I did not read. What I can quote is a primary source on what a superconducting processor achieved in error correction. Google Quantum AI's paper, whose abstract I opened (arXiv 2408.13687), reports a distance-7 surface code using 101 qubits on a 105-qubit processor, with a logical error of 0.143 percent per cycle, an error suppression factor of 2.14 each time the code distance grows by two, a cycle time of 1.1 microseconds, and a real-time decoder with an average latency of 63 microseconds at distance 5, holding up for a million cycles."),
        example("What 0.143 percent per cycle means (my arithmetic)",
          "The cycle time is 1.1 µs, so the machine runs about 909,000 cycles per second. A logical error rate of 0.143 percent means one error in about 1 ÷ 0.00143 ≈ 699 cycles on average, which is about 0.77 milliseconds of operation. That sounds short, and it is: this is a memory experiment, not a useful algorithm. The point of the experiment is the trend. Each increase of the code distance by two divided the logical error by 2.14, so if that factor stayed constant (an assumption I am making for illustration, not a result of the paper), a distance-9 code would have about 0.143 ÷ 2.14 ≈ 0.067 percent, distance-11 about 0.031 percent and distance-13 about 0.015 percent. The error falls as the code grows, which is the key property of error correction working below its threshold."),
        callout("Why this result mattered", "For the first time at this scale the logical error went down, not up, as the code was made larger. That is the behaviour fault tolerance requires. The paper does not claim the machine is useful yet; it shows the necessary trend on one platform."),
        p("In the Shor resource estimate from the earlier cryptography lessons, Gidney's figure of fewer than a million noisy qubits for RSA-2048 assumes exactly this kind of superconducting-style hardware: a square grid, a gate error rate of 0.1 percent and a one-microsecond cycle. That is why superconducting designs set the reference assumptions for many resource estimates, even when other platforms might prove better in the end."),
      ],
    },
    {
      id: "trapped-ion",
      heading: "Trapped-ion qubits",
      blocks: [
        p("A trapped-ion qubit is a single atom that has lost an electron, so it carries a charge, and electric fields hold it in place in a vacuum chamber. The two qubit states are two energy levels of the atom, chosen to be very stable. All ions of one element are identical, which removes the problem of fabrication variation that superconducting circuits face. The McKinsey article notes that trapped ions show the lowest error rates among the technologies examined for small systems and need less cooling than other atom-based approaches."),
        p("The survey by Strohm and coauthors (arXiv 2405.11450), written from an industrial end-user perspective, gives a performance table. Its current-state values, as I read them, are the following."),
        table(
          ["Property", "Value in the survey's Table 1", "What it means"],
          [
            ["Qubit count", "About 32 to 36 (about 1,000 extrapolated)", "Small today"],
            ["Connectivity", "All-to-all", "Any qubit can interact with any other in the same trap"],
            ["Decoherence", "T1 about 10 to 100 s; T2 about 1 s", "Very long compared with gate times"],
            ["Single-qubit gate fidelity", "0.9996 to 0.999999", "Extremely accurate"],
            ["Two-qubit gate fidelity", "0.985 to 0.9982", "The best values are very good; the range is wide"],
            ["Readout fidelity (single shot)", "0.995", ""],
            ["Single-qubit gate time", "1 to 110 µs", ""],
            ["Two-qubit gate time", "15 to 900 µs", "Slow compared with superconducting or neutral-atom gates"],
            ["Readout time", "300 to 1,000 µs", ""],
            ["Coherence to gate time", "more than about 10^3", "Many gates fit inside the coherence time"],
          ],
          "Trapped-ion performance from Table 1 of Strohm et al. The survey also notes that its section 4.3 gives slightly different ranges for two-qubit fidelity (0.996 to 0.999), so the exact spread is uncertain."),
        p("The pattern is a platform that is accurate and fully connected but slow, and small. The survey lists the obstacles to making it larger. The heating rate increases drastically as more ions are added, especially for low-frequency vibration modes. Those modes become crowded, which makes them hard to resolve, and entangling gate times may grow as N squared for radial modes. The spacing between ions shrinks, which makes it harder to address one ion alone. Collisions with background gas rise with the number of ions, and the survey expects ion loss at least once per second for systems with thousands of ions. Long chains can become unstable. Shuttling ions between zones, a route to scaling, is slow (the survey gives about 10 microseconds to move an ion 200 micrometres) and adds decoherence."),
        p("The survey also does a sobering estimate: factoring a 2048-bit number with Shor's algorithm would take about 110 days using about 2 × 10^9 ions. Comparing it with Gidney's fewer than a million superconducting-style qubits in under a week is instructive (my arithmetic: 2 × 10^9 ÷ 10^6 = 2,000 times as many qubits, and about 110 days instead of under 7). The two estimates use different assumptions about error correction, speed and architecture and are not a fair race, but they show how gate speed and qubit count trade against each other."),
      ],
    },
    {
      id: "neutral-atom",
      heading: "Neutral-atom qubits",
      blocks: [
        p("Neutral-atom machines also use single atoms, but uncharged ones, held by tightly focused laser beams called optical tweezers. A device can create a two-dimensional array of tweezers with a spatial light modulator, load one atom into each, and then rearrange them with moving tweezers (acousto-optic deflectors) to produce a defect-free pattern. To make two atoms interact, a laser excites them to a highly excited Rydberg state, in which the atoms are so large that they strongly affect their neighbours. The survey that I opened (arXiv 2304.14360) describes exactly this approach."),
        p("The survey's current-values table is as follows. The paper does not state its date; its most recent references are from 2023, so read it as a 2023-era snapshot."),
        table(
          ["Property", "Value in the survey's Table 1", "What it means"],
          [
            ["Qubit count", "About 100 today; about 1,000 extrapolated", "Larger arrays than ions"],
            ["Connectivity", "10:1 to 20:1 (50:1 to 100:1 possible in principle)", "Each atom can reach a number of neighbours, and atoms can be moved"],
            ["Decoherence (electronic spin)", "T1 about 4 s, T2 about 1 s, T2* about 4 ms", "Long compared with gate times"],
            ["Single-qubit gate fidelity", "0.996 to 0.999", ""],
            ["Two-qubit gate fidelity", "0.955 to 0.995", "Lower than the best ion values; highest demonstrated about 0.995"],
            ["Readout fidelity", "About 0.95 or better", ""],
            ["Single-qubit gate time", "About 2 µs", ""],
            ["Two-qubit (CZ) gate time", "About 400 ns", "Much faster than ion gates"],
            ["Preparation including rearrangement", "About 400 ms", "Slow set-up for each run"],
            ["Readout", "About 10 ms by imaging", "Slow"],
          ],
          "Neutral-atom performance from Table 1 of the end-user survey, with near-future values omitted. Values are the survey's, quoted as I read them."),
        p("The challenges the survey lists are specific. Rearranging atoms gets slower and more complex at larger sizes. Two-qubit fidelity is limited by the finite temperature of the atoms and by off-resonant scattering of light. Decay from the Rydberg state causes correlated errors, which standard error-correction methods handle poorly. Atoms are lost after measurement, so the array has to be prepared again for each run. And gate operations are slower than those of superconducting qubits in some respects, which the survey says explicitly. The McKinsey article adds that scaling to about 1,000 physical qubits should be relatively straightforward, but that it is unclear whether arrays beyond 100,000 atoms with individual qubit control are achievable."),
        callout("Speed has two meanings", "A neutral-atom entangling gate takes about 400 nanoseconds, but preparing the array takes about 400 milliseconds and reading it out about 10 milliseconds. So a single gate is fast and a single run is slow. For an algorithm that needs millions of repeated runs, the run-time overheads can dominate. The survey's end-to-end wall-clock discussion is the right frame; gate time alone is only part of the story."),
      ],
    },
    {
      id: "photonic",
      heading: "Photonic qubits",
      blocks: [
        p("A photonic quantum computer uses particles of light. Information is encoded in a property of the light, such as which path a photon takes or the state of an optical mode, and gates are performed with optical components such as beam splitters and phase shifters. The McKinsey article highlights massive entanglement potential, speed and the ability to operate at room temperature as the advantages. The main challenge it names is fidelity at scale: photon loss during a computation is the largest source of error, and two-qubit gates are probabilistic rather than deterministic, so a gate may simply fail and has to be repeated or heralded."),
        p("A concrete data point is Xanadu's Aurora machine, announced on 22 January 2025. The Quantum Insider's report describes a universal photonic quantum computer with a modular architecture of four interconnected server racks, 12 qubits, 35 photonic chips and 13 kilometres of optical fibre, operating at room temperature. The same report is careful about what has not been achieved. Photon loss is not solved; the team says it quantified loss tolerances and is concentrating on reducing optical loss to reach fault-tolerant quantum computing. The machine is described as handling real-time error correction and decoding, but the report does not claim fault-tolerant operation. The statement that the design could in principle scale to thousands of racks and millions of qubits is a possibility, not an achievement."),
        p("The photonic case highlights something the other three platforms share less: the interconnect is built in. Light travels easily through fibre, so modular designs that link many small units are natural. The price is that every component must lose almost no light, because loss is the error. A rough sense of the difficulty (my own illustration): if each photon passes through 100 components and each component transmits 99.9 percent of the light, the chance that a given photon survives is 0.999^100 ≈ 0.905, so about 9.5 percent of photons are lost. For error correction to work, a computation must survive many more steps than that, which is why reducing loss is the central engineering target."),
        table(
          ["Aspect", "Photonic strength", "Photonic weakness (from the sources opened)"],
          [
            ["Temperature", "Room-temperature operation", "Detectors and some sources may still need cooling, which the sources I opened do not discuss in detail"],
            ["Networking", "Natural fibre links between modules", "Every link and component adds loss"],
            ["Gates", "Fast optical operations", "Two-qubit gates are probabilistic"],
            ["Errors", "Photons do not decohere in the way matter qubits do", "Photon loss is the largest error source"],
            ["Maturity", "12-qubit universal machine reported in 2025", "Fault-tolerant operation not yet reported"],
          ],
          "Photonic strengths and weaknesses, from the McKinsey article and the Aurora report. The detectors remark is flagged because those sources do not give detail."),
      ],
    },
    {
      id: "side-by-side",
      heading: "Side by side",
      blocks: [
        p("Putting the numbers from the two surveys into one table shows the main trade-off clearly: ions are accurate but slow; neutral atoms are fast and larger but less accurate and slow to reset. Superconducting and photonic platforms appear with only the qualitative information I could verify."),
        table(
          ["Property", "Trapped ion (2024 survey)", "Neutral atom (survey, 2023-era)", "Superconducting", "Photonic"],
          [
            ["Qubits today (survey)", "About 32 to 36", "About 100", "105-qubit processor used in the Google experiment", "12 qubits (Aurora, 2025)"],
            ["Two-qubit fidelity", "0.985 to 0.9982", "0.955 to 0.995", "Not quoted (not in the sources opened)", "Not quoted"],
            ["Two-qubit gate time", "15 to 900 µs", "About 400 ns", "Fast (qualitative); error-correction cycle 1.1 µs", "Fast optical, but gates probabilistic"],
            ["Coherence", "T2 about 1 s", "T2 about 1 s (T2* about 4 ms)", "Relatively short (qualitative)", "Not applicable in the same sense; loss limits"],
            ["Connectivity", "All-to-all", "10:1 to 20:1, movable atoms", "Limited (qualitative)", "Network of modules"],
            ["Operating condition", "Vacuum, often cooled traps", "Vacuum, laser cooling", "Dilution refrigerator, near absolute zero", "Room temperature"],
            ["Main scaling obstacle", "Heating, mode crowding, slow shuttling", "Rearrangement, atom loss, laser power", "Crosstalk, control wiring, cooling, fabrication variation", "Photon loss"],
          ],
          "A combined comparison. Cells marked ‘not quoted’ mean that the sources I opened gave no number, not that none exists."),
        h3("Fast gates against long coherence"),
        p("Two quantities are easy to confuse. A platform can have a very long coherence time and slow gates, or short coherence and very fast gates, and what matters for computation is how many gates fit inside the coherence time. Using the numbers in the tables, my own arithmetic gives the following."),
        table(
          ["Platform", "Coherence used", "Two-qubit gate time used", "Gates per coherence time (my arithmetic)"],
          [
            ["Trapped ion", "T2 about 1 s", "900 µs (slowest) to 15 µs (fastest)", "About 1,100 to about 67,000 (the survey says more than about 10^3)"],
            ["Neutral atom", "T2* about 4 ms", "About 400 ns", "About 10,000"],
            ["Neutral atom", "T2 about 1 s", "About 400 ns", "About 2.5 million"],
          ],
          "Gates that fit inside one coherence time. For neutral atoms the answer depends strongly on whether you use T2 or the shorter T2*, so the quoted figure should always say which one is used."),
        p("The lesson from that table is that coherence time by itself is not decisive. Fidelity, set by control errors rather than by memory time, is usually what limits a circuit, as the next section shows."),
      ],
    },
    {
      id: "errors-accumulate",
      heading: "Why a few percent matters: errors accumulate",
      blocks: [
        p("A fidelity of 0.995 sounds almost perfect. Over a real circuit it is not. If each two-qubit gate succeeds independently with probability F, then a circuit of n two-qubit gates succeeds with probability about F^n. That is a simplification: it ignores single-qubit errors, readout and the possibility that errors cancel, but it captures the main point. The values below use the ends of the two-qubit fidelity ranges from the surveys (my arithmetic)."),
        table(
          ["Two-qubit fidelity F", "10 gates", "50 gates", "100 gates", "1,000 gates"],
          [
            ["0.9982 (best ion value in the survey)", "0.982", "0.914", "0.835", "0.165"],
            ["0.995 (best neutral-atom value in the survey)", "0.951", "0.778", "0.606", "0.0067"],
            ["0.985 (lowest ion value)", "0.860", "0.470", "0.221", "about 0"],
            ["0.955 (lowest neutral-atom value)", "0.631", "0.100", "0.0099", "about 0"],
            ["0.999 (a hypothetical value for comparison)", "0.990", "0.951", "0.905", "0.368"],
          ],
          "Probability that every gate in a circuit works, F raised to the number of gates. Rounded to three significant figures. This is a rough model for building intuition, not a prediction for any real machine."),
        p("Look at the 1,000-gate column. Even with the best ion fidelity in the survey, the chance that no gate fails is only about 16.5 percent; with 0.995 it is below 1 percent. Useful algorithms need millions or billions of gates. That arithmetic is the whole reason quantum error correction exists: it is not an optional improvement but the only known way to run deep circuits at all. It is also why the exact fidelity matters less than the distance to the error-correction threshold: platforms with the highest fidelity need fewer physical qubits per logical qubit."),
        h3("Speed against accuracy"),
        p("Now combine speed and accuracy. Suppose a circuit has 1,000 sequential two-qubit gates, ignoring everything else (my illustration). With a gate time of about 400 ns, the neutral-atom gates alone take 1,000 × 400 ns = 0.4 ms. With ion gate times of 15 µs to 900 µs the same gates take 15 ms to 0.9 s, which is 37.5 to 2,250 times longer. That does not make the ion machine worse for every task: if the algorithm needs fewer, more accurate gates, then high fidelity can outweigh slow speed. If the algorithm needs millions of repeated runs, the speed of the gates and the reset time both matter. The best platform depends on the algorithm and on the error-correction scheme, and the surveys themselves frame the question as end-to-end wall-clock time, not gate time."),
        callout("A common error", "Comparing platforms by qubit count alone is misleading. A machine with 100 qubits at 0.955 fidelity can run a shallower circuit than one with 30 qubits at 0.998. The question is how many good operations you can do, not how many qubits you can list."),
      ],
    },
    {
      id: "error-correction-fit",
      heading: "How well does each platform suit error correction?",
      blocks: [
        p("Different error-correcting codes need different things from the hardware. The surface code, the leading choice for superconducting chips, needs a two-dimensional grid with nearest-neighbour interactions and very fast repeated measurement, and the Google experiment shows that it can be run at distance 7 with a real-time decoder. Platforms with all-to-all connectivity, such as trapped ions, can in principle use codes that need more non-local connections. The neutral-atom survey notes a particular complication: Rydberg decay causes correlated errors, which standard error correction handles poorly. The photonic route to fault tolerance depends on bringing optical loss down far enough that error correction can keep up."),
        p("The honest summary from the sources I opened is that only the superconducting platform has a published below-threshold demonstration at this scale in this lesson's sources, and that the other platforms have their own routes that are not equally mature. I did not open comparable error-correction results for the other platforms, and some exist; check recent literature before concluding that any platform is behind."),
        table(
          ["Platform", "Natural error-correction approach (general)", "Main open issue (from sources opened)"],
          [
            ["Superconducting", "Surface code on a 2D grid", "Wiring, cooling and fabrication variation as the machine grows"],
            ["Trapped ion", "Codes that exploit all-to-all connectivity or moving ions between zones", "Slow gates and shuttling; heating as chains grow"],
            ["Neutral atom", "Codes that use movable atoms for flexible connectivity", "Correlated Rydberg errors; atom loss; slow reset"],
            ["Photonic", "Codes built from entangled optical states, with loss as the key error", "Photon loss; probabilistic gates"],
          ],
          "Error-correction fit by platform. The second column is a general description; the third summarises what the sources opened say."),
        h3("Resources needed for a real task"),
        p("The best comparison is a single task costed on each platform. The Shor estimates from the cryptography lessons give the only apples-to-oranges comparison I have. Gidney's estimate for RSA-2048 is fewer than a million noisy qubits in under a week under superconducting-style assumptions; the ion survey's estimate is about 110 days and about 2 × 10^9 ions. These come from different papers with different assumptions, and one is not a refutation of the other. Their value for a learner is the reminder that gate speed, error rate and architecture can change the required machine size by orders of magnitude."),
      ],
    },
    {
      id: "overhead",
      heading: "The overhead: how many physical qubits per logical qubit?",
      blocks: [
        p("Every platform ultimately needs to turn many noisy physical qubits into a few reliable logical ones. For the surface code, a common rule of thumb is that a code of distance d uses about 2d² − 1 physical qubits per logical qubit (data qubits plus measurement qubits). This formula is general knowledge about the rotated surface code, not something I verified in this project. The Google abstract reports 101 qubits for its distance-7 code, while the formula gives 97, so treat the formula as an approximation; I do not know the reason for the difference. The table applies the formula (my arithmetic)."),
        table(
          ["Code distance d", "Physical qubits per logical qubit (2d² − 1)", "For 1,000 logical qubits"],
          [
            ["3", "17", "17,000"],
            ["5", "49", "49,000"],
            ["7", "97", "97,000"],
            ["9", "161", "161,000"],
            ["11", "241", "241,000"],
            ["13", "337", "337,000"],
          ],
          "Approximate surface-code overhead. Distance 7 is the size of the Google experiment. Real machines also need qubits for other purposes, so these are lower bounds on the total."),
        p("Combine this with the projection above. If the suppression factor of 2.14 per two steps of distance continued (an assumption), going from distance 7 to distance 13 means three steps, so the logical error per cycle would fall by 2.14³ ≈ 9.8 times, from 0.143 percent to about 0.0146 percent, at the price of 337 ÷ 97 ≈ 3.5 times as many physical qubits per logical qubit. That trade, a few times more qubits for an order of magnitude fewer errors, is the economic core of fault tolerance, and it only works if the physical error rate is below the threshold. The platform with better physical fidelity needs a smaller distance for the same logical error, and so fewer qubits; the platform with more qubits can afford a larger distance. This is why both fidelity and scale appear on every comparison."),
      ],
    },
    {
      id: "three-tasks",
      heading: "Three tasks, three different answers",
      blocks: [
        p("To make the trade-offs concrete, consider three imaginary tasks. The reasoning below is my own application of the numbers above, not a result from any paper, and real choices depend on details that the sources do not give."),
        h3("Task 1: a short, accurate circuit with many connections"),
        p("Suppose a circuit needs 100 two-qubit gates between arbitrary pairs of 30 qubits. All-to-all connectivity avoids extra gates for moving information, and high fidelity matters because each extra gate costs success probability. From the tables, a trapped-ion machine with fidelity 0.9982 would succeed with probability about 0.835 on 100 gates, against about 0.606 at 0.995. The slow gates (15 to 900 microseconds) cost little here: 100 gates take at most 90 milliseconds. This is the kind of task where ions are attractive."),
        h3("Task 2: a large, shallow, many-qubit circuit"),
        p("Suppose a task uses hundreds of qubits but only a few layers of gates, for example simulating a lattice model on a grid. A neutral-atom array of about 100 or more qubits, with geometry that matches the problem and fast 400-nanosecond gates, fits well, provided the slow preparation (about 400 ms) and the fact that atoms are lost on measurement are acceptable. The lower fidelity matters less because the circuit is shallow."),
        h3("Task 3: a long, repeated error-correction cycle"),
        p("Suppose the task is to run many rounds of syndrome measurements on a surface code. The cycle must be fast, because errors accumulate while you wait and a classical decoder must keep up. A superconducting processor with a 1.1-microsecond cycle and a decoder with 63-microsecond average latency is the published example. This is where speed and manufacturing maturity matter most."),
        table(
          ["Task", "Key requirement", "Platform that looks natural (my reasoning)", "Why"],
          [
            ["Short accurate circuit, many connections", "Fidelity and connectivity", "Trapped ion", "0.9982 best fidelity and all-to-all connections; slow gates matter little"],
            ["Large shallow circuit on a grid", "Qubit count and geometry", "Neutral atom", "About 100 or more qubits, flexible arrays, fast gates; shallow circuit tolerates lower fidelity"],
            ["Repeated error-correction cycles", "Speed and a fast decoder", "Superconducting", "1.1 µs cycle and demonstrated below-threshold behaviour"],
            ["Networked modular machine", "Low-loss links between modules", "Photonic", "Natural fibre connections, if loss can be reduced"],
          ],
          "Four example tasks and the platform that looks natural for each. This is an illustration of reasoning, not a recommendation."),
        p("The point of the exercise is the method. Write down what the task needs (depth, width, connectivity, speed), look up the numbers, and compute what each platform would do. The answer often changes with the task, which is why serious projects keep several platforms in play."),
        h3("Platforms we did not cover in depth"),
        p("The McKinsey article also lists spin qubits, which are built from electrons or nuclei in solid-state devices and could borrow manufacturing methods from the classical chip industry, but which share the superconducting platform's fidelity and control problems and have a harder cooling task because heat concentrates in a smaller area. It also mentions emerging ideas such as electrons on solid neon or over superfluid helium, which it describes as still theoretical, and Majorana-based qubits, which it calls the leading emerging option because of their potential for high-fidelity, topologically protected qubits, though breakthroughs are still needed. I did not open primary papers on these, so I treat them as items to watch, not as established results."),
      ],
    },
    {
      id: "who-wins",
      heading: "So which one wins?",
      blocks: [
        p("The sources I opened do not crown a winner, and I will not invent one. They do show a pattern. Superconducting qubits lead in speed, in manufacturing maturity and, among the sources opened, in a published below-threshold error-correction result, at the cost of cooling, wiring and fidelity that falls as machines grow. Trapped ions lead in accuracy and connectivity for small systems and struggle to grow. Neutral atoms scale to hundreds or more atoms in flexible arrays and have lower two-qubit fidelity and slow reset. Photonic systems offer room-temperature operation and natural networking and wrestle with photon loss and probabilistic gates."),
        p("Three points of reasoning help when you read news. First, ask which metric a claim uses: qubits, fidelity, speed or logical qubits. Second, ask whether the claim is for a small special-purpose demonstration or a general machine. Third, remember that a platform which is behind today can leapfrog on one key issue; the surveys' own near-future extrapolations show how quickly the numbers move. The McKinsey article lists spin qubits and emerging technologies such as Majorana-based qubits as further candidates, and says the latter still need research breakthroughs. The race is open."),
        callout("A good question for any hardware announcement", "How many logical qubits, at what logical error rate, running how many operations? If the announcement gives only the number of physical qubits, it has not yet answered the question that matters for useful computing."),
      ],
    },
    {
      id: "check-yourself",
      heading: "Check your understanding",
      blocks: [
        check(
          ["Which platform in the two surveys has all-to-all connectivity, and what is its main scaling difficulty?", "Trapped ions. Heating, crowded vibration modes, shrinking ion spacing, ion loss and slow, decoherence-prone shuttling all make longer chains harder."],
          ["A circuit has 100 two-qubit gates at fidelity 0.995. What is the chance that every gate works?", "0.995^100 ≈ 0.606, about 61 percent (a simplified model that ignores other error sources)."],
          ["Neutral-atom CZ gates take about 400 ns and ion gates 15 to 900 µs. How many times faster are the neutral-atom gates?", "From 15 µs ÷ 0.4 µs = 37.5 times to 900 µs ÷ 0.4 µs = 2,250 times."],
          ["What did Google's distance-7 surface code show, and what was the logical error per cycle?", "That logical error fell as the code grew larger: a suppression factor of 2.14 per increase of distance by two, with 0.143 percent logical error per cycle for distance 7 on a 105-qubit processor."],
          ["Why is photon loss so important for photonic computers?", "It is the largest source of error, and fault tolerance requires reducing loss far enough that error correction can keep up; Xanadu's report says it is concentrating on this."],
          ["Why is comparing platforms by qubit count misleading?", "Because the number of good operations depends on fidelity and speed too. More qubits at lower fidelity may run a shallower circuit than fewer qubits at higher fidelity."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Neutral Atom Quantum Computing Hardware: Performance and End-User Perspective", url: "https://arxiv.org/pdf/2304.14360", publisher: "arXiv (2023-era survey; date not shown in the text I read)", note: "Opened. Table 1 of typical values, challenges and scaling approach." },
    { title: "Ion-Based Quantum Computing Hardware: Performance and End-User Perspective", url: "https://arxiv.org/pdf/2405.11450", publisher: "arXiv (Strohm et al., 2024)", note: "Opened. Table 1 values, scaling challenges and the Shor estimate of about 110 days with about 2×10^9 ions." },
    { title: "An Overview of Josephson Junctions Based QPUs", url: "https://arxiv.org/pdf/2504.02500", publisher: "arXiv (2025)", note: "Opened. Qualitative comparison; challenges of crosstalk, control complexity, fabrication variability and error-correction overhead; no numeric superconducting values." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv (Google Quantum AI, 2024)", note: "Abstract opened. 101-qubit distance-7 code on a 105-qubit processor; 0.143% logical error per cycle; suppression factor 2.14; 1.1 µs cycle; 63 µs decoder latency at distance 5." },
    { title: "Potential and challenges of quantum computing hardware technologies", url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/tech-forward/potential-and-challenges-of-quantum-computing-hardware-technologies", publisher: "McKinsey & Company, 1 December 2023", note: "Opened. Six criteria; advantages and challenges of photonic, superconducting, spin, neutral-atom and trapped-ion platforms; explicitly not a ranking." },
    { title: "Xanadu Announces Aurora, A Universal Photonic Quantum Computer", url: "https://thequantuminsider.com/2025/01/22/xanadu-announces-aurora-a-universal-photonic-quantum-computer/", publisher: "The Quantum Insider, 22 January 2025", note: "Opened. 12 qubits, 35 chips, four racks, 13 km of fibre; room temperature; photon loss not yet solved; fault tolerance not reported." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv (C. Gidney, 2025)", note: "Abstract opened earlier in this project. Fewer than a million noisy qubits, under a week, with stated superconducting-style assumptions." },
  ],
};
