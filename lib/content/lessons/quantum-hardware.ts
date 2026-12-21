import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const hardwareLesson: Lesson = {
  slug: "quantum-hardware",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Quantum Hardware",
  seoTitle: "Quantum Hardware Explained: Superconducting, Trapped-Ion, Neutral-Atom, Spin and Photonic Qubits",
  description:
    "An overview of how quantum computers are physically built: the DiVincenzo criteria, the main qubit platforms compared on like-for-like numbers from opened papers, what changed between a 2010 review and 2024 results, connectivity and SWAP costs, error budgets, and how far today’s machines are from a published RSA-2048 resource estimate.",
  intro: [
    "A qubit is an idea. To build one, you need a physical object with two states that you can prepare, control, couple to its neighbours and read out, while keeping it isolated from everything else. Many physical systems have been tried, and each one gives something up. This lesson is the map for the hardware half of Level 4: it sets out the checklist every platform is judged by, compares the platforms on the same quantities, and points you to the lesson that goes deep on each one.",
    "I do not crown a winner here. The lesson keeps to numbers that the cited papers report, labels makers’ statements as claims, and does the arithmetic that turns a fidelity, a cycle time or a qubit count into an answer to a practical question: how many operations fit before an error, how long a computation would take, and how far a device is from a published estimate for a useful task.",
    "You should know qubits and gates from Levels 1 and 2, and the idea of error correction from the Quantum Error Correction lesson, because the benchmark every platform now faces is whether it can run error correction well enough for the logical error to shrink as the code grows.",
  ],
  youWillLearn: [
    "The seven DiVincenzo criteria and the ratio of coherence time to gate time that DiVincenzo singled out.",
    "How each major platform makes and couples a qubit, in one paragraph each, with links to the deep-dive lessons.",
    "How to compare platforms on the same quantities: error per operation, time per step and qubit count.",
    "Why superconducting qubits need millikelvin temperatures, from the Boltzmann factor.",
    "What connectivity costs in SWAP gates, with a routed-CNOT circuit you can run.",
    "How to turn a gate fidelity or an error-suppression factor into a circuit-size or qubit budget.",
    "How far reported hardware sits from Gidney’s 2025 RSA-2048 estimate, and how to read hardware news critically.",
  ],
  prerequisites: [
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "what-is-a-qubit", title: "What Is a Qubit?" },
  ],
  next: [
    { slug: "superconducting-qubits", title: "Superconducting Qubits" },
    { slug: "trapped-ion-qubits", title: "Trapped-Ion Qubits" },
    { slug: "t1-t2-and-decoherence", title: "T1, T2 and Decoherence" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers in this lesson were written and computed for this site; every calculation was checked in NumPy 2.5.3, and the circuit widget is a QuantumAtlas simulation. Each reference below was opened on 21 December 2026, and its note says what was checked on that page. Hardware figures are the authors’ or companies’ reported values at the date of each source, not current specifications, and the field moves quickly.",
  sections: [
    {
      id: "criteria",
      heading: "The checklist: DiVincenzo’s criteria",
      blocks: [
        p("In 2000 David DiVincenzo set out what a physical system needs in order to serve as a quantum computer (arXiv quant-ph/0002077). The paper lists five requirements for computation and two more for communication. The wording in the middle column below is the wording of the paper’s headings."),
        table(
          ["#", "Criterion (as stated)", "What it means in practice"],
          [
            ["1", "A scalable physical system with well characterized qubits", "You can make many qubits and you know their properties, such as frequencies and couplings."],
            ["2", "The ability to initialize the state of the qubits to a simple fiducial state, such as |000…⟩", "Every run starts from a known state."],
            ["3", "Long relevant decoherence times, much longer than the gate operation time", "Many gates fit inside the coherence time."],
            ["4", "A ‘universal’ set of quantum gates", "Single-qubit rotations plus an entangling two-qubit gate."],
            ["5", "A qubit-specific measurement capability", "You can read out each qubit individually."],
            ["6", "The ability to interconvert stationary and flying qubits", "A link from a qubit that stays put to one that travels, usually a photon."],
            ["7", "The ability faithfully to transmit flying qubits between specified locations", "The travelling qubits arrive without being lost or scrambled."],
          ],
          "Criteria 1 to 5 are DiVincenzo’s requirements for computation; 6 and 7 are his requirements for communication."
        ),
        p("Criterion 3 is the one most often misquoted. It is not ‘long coherence’ but coherence long relative to the gate time. DiVincenzo gives a number: error correction can succeed if the decoherence time is 10⁴ to 10⁵ times the ‘clock time’, the time to execute one gate."),
        example(
          "The ratio that matters",
          "Illustrative values, chosen only to show the arithmetic: a coherence time of 100 µs and a gate time of 50 ns.",
          "Ratio = 100 µs / 50 ns = 100,000 ns / 50 ns = 2,000 gate times per coherence time.",
          "A second, also illustrative, platform has a coherence time of 1 s and a gate time of 100 µs. Its ratio is 1 s / 100 µs = 10,000.",
          "The second system’s coherence is ten thousand times longer in absolute terms, but its ratio is only five times larger, because its gates are also slower. Against DiVincenzo’s 10⁴ to 10⁵ guide, the first system falls short and the second sits at the bottom of the range.",
          "The ratio is a first screen. What finally limits a circuit is the error per operation, so the rest of this lesson works with error rates."
        ),
        p("Ladd and colleagues, in a 2010 review of quantum computing in Nature (arXiv 1009.2267), restate the criteria as three broader requirements: scalability, universal logic and correctability, the last meaning that entropy must be removable so that errors can be corrected. They also point out that the three pull against each other. A qubit isolated well enough to keep its state is hard to couple strongly to a neighbour or to read out quickly, and every platform in this lesson is a different compromise between those demands."),
      ],
    },
    {
      id: "map",
      heading: "The platforms on one page",
      blocks: [
        p("The table gives one line per platform on how the qubit is made and how two qubits interact, drawn from the Ladd review and the papers cited in each later section. Each platform has its own Level 4 lesson, named in the last column, which covers the physics, the gates and the current records in depth."),
        table(
          ["Platform", "The qubit", "How two qubits interact", "Deep-dive lesson"],
          [
            ["Superconducting circuits", "Two energy levels of a circuit made anharmonic by a Josephson junction", "Direct coupling, tunable couplers or a shared microwave resonator", "Superconducting Qubits; The Transmon Qubit"],
            ["Trapped ions", "Two internal levels of a single ion held by electric fields", "Laser-driven forces that act through the shared motion of the ions", "Trapped-Ion Qubits"],
            ["Neutral atoms", "Two hyperfine levels of an atom held in an optical tweezer", "Two-qubit gates between atoms that the tweezers can move into place", "Neutral-Atom Qubits"],
            ["Spins in semiconductors", "Spin of an electron or nucleus in a quantum dot or bound to a donor", "Exchange interaction between neighbouring spins", "Spin Qubits in Silicon"],
            ["Defects in diamond and similar", "Spin of a defect such as the NV centre", "Coupling to nearby nuclear spins", "NV Centres and Other Defect Qubits"],
            ["Photons", "Polarisation of a single photon", "No direct interaction; measurement and linear optics do the work", "Photonic Qubits"],
            ["Topological (proposed)", "A parity shared by Majorana zero modes", "Parity measurements", "Topological Qubits: Claims and Status"],
          ],
          "Descriptions follow the Ladd review (superconducting, ions, spins, defects, photons), the Caltech and Harvard papers (neutral atoms) and the APS Physics report (topological)."
        ),
        p("Two rows deserve a word now. For trapped ions the Ladd review describes measurement as nearly 100% efficient, by state-dependent fluorescence. For photons it notes that conventional optical materials offer no strong photon–photon interaction, so the field relies on schemes that turn measurement into effective gates. The 2001 Knill–Laflamme–Milburn scheme showed this can scale in principle with single-photon sources, detectors and linear optics, though with gates that succeed only some of the time, and the review says measurement-based approaches dramatically reduced its overhead."),
      ],
    },
    {
      id: "superconducting",
      heading: "Superconducting circuits in brief",
      blocks: [
        p("The Ladd review describes superconducting qubits as circuits in which a Josephson junction supplies the anharmonicity needed to single out two levels, operated at about 10 mK with qubit frequencies of 5 to 10 GHz and single-qubit gates made from resonant microwave pulses of 1 to 10 ns. Google’s error-correction paper below uses this platform. The circuit types, the transmon in particular, and the coupling schemes are the subject of the Superconducting Qubits and The Transmon Qubit lessons; here we need only a few reported numbers."),
        h3("What Google Quantum AI reports (arXiv 2408.13687)"),
        ul(
          "A distance-7 surface-code memory on a 105-qubit processor, using 49 data qubits, 48 measure qubits and 4 leakage-removal qubits.",
          "A cycle time of 1.1 µs, and a logical error of 0.143% per cycle at distance 7.",
          "An error-suppression factor Λ = 2.14 ± 0.02 each time the code distance grows by two.",
          "A mean operating T1 of 68 µs and a T2 (measured with a CPMG echo sequence) of 89 µs.",
          "A logical-qubit lifetime of 291 ± 6 µs, against 119 ± 13 µs for the best physical qubit and 85 ± 7 µs for the median physical qubit.",
          "On a separate 72-qubit processor, real-time decoding at distance 5 with an average decoder latency of 63 µs."
        ),
        h3("Why the cold? A worked example"),
        p("A qubit must start in its ground state. At temperature T, thermal energy populates the excited state of a transition at frequency f in the ratio exp(−hf/kT) relative to the ground state, the Boltzmann factor. With the exact SI values of h and k, h/k = 4.7992 × 10⁻¹¹ K·s."),
        math([
          "excited / ground = exp(−hf / kT)",
          "hf/k at 5 GHz = 4.7992 × 10⁻¹¹ × 5 × 10⁹ = 0.240 K",
        ], "The Boltzmann factor for a two-level system, and the characteristic temperature of a 5 GHz transition."),
        example(
          "Thermal population of a 5 GHz qubit",
          "At 300 K: exp(−0.240/300) = 0.9992. The two levels are almost equally populated.",
          "At 1 K: exp(−0.240) = 0.79. Still useless as a starting state.",
          "At 100 mK: exp(−2.40) = 0.091, so the excited level holds about 9% as much population as the ground level.",
          "At 10 mK, the operating temperature quoted in the Ladd review: exp(−24.0) = 3.8 × 10⁻¹¹. Negligible."
        ),
        diagram("thermal-occupation", "The Boltzmann factor exp(−hf/kT) for a 5 GHz qubit against temperature, with hf/k ≈ 0.24 K. It is about 0.09 at 100 mK and about 4 × 10⁻¹¹ at 10 mK."),
        p("How a dilution refrigerator reaches that temperature, and how much heat each stage can absorb, is the subject of the Cryogenics and Dilution Refrigerators lesson; how the microwave signals reach the chip is covered in Control Electronics for Qubits."),
      ],
    },
    {
      id: "ions",
      heading: "Trapped ions in brief",
      blocks: [
        p("The Ladd review describes trapped-ion qubits as two internal levels of an ion, with entangling gates driven by lasers that apply forces depending on the qubit state; the force acts through the shared vibration of the ions in the trap, which carries the interaction from one ion to another. The review names scaling as the main problem and points to two answers: shuttling ions between zones of a ‘quantum CCD’ trap, and linking traps with photons. The Trapped-Ion Qubits lesson works through the gate mechanism in detail."),
        h3("What Quantinuum reports (arXiv 2406.02501)"),
        p("The paper’s full text reports an upgraded H2 machine with up to 56 ¹⁷¹Yb⁺ qubits, ¹³⁸Ba⁺ ions for sympathetic cooling, and arbitrary connectivity, used for random circuit sampling. Its Table I gives the component errors, which makes it unusually good for like-for-like comparison."),
        table(
          ["Quantity (H2, N = 56)", "Reported value", "As a fidelity or rate"],
          [
            ["Two-qubit gate error", "1.57 × 10⁻³", "99.843% fidelity"],
            ["Single-qubit gate error", "2.9 × 10⁻⁵", "about 99.997% fidelity"],
            ["State preparation and measurement error", "1.47 × 10⁻³", "about 1 in 680"],
            ["Memory error per qubit per layer", "4.0 × 10⁻⁴", "rises from 2.2 × 10⁻⁴ at N = 32"],
            ["Time for one layer of 28 gate pairs", "80 ms at N = 56 (53 ms at N = 32)", "12.5 layers per second"],
          ],
          "Values from the text and Table I of arXiv 2406.02501 as reported by the authors. The authors claim the sampling task is at a scale beyond current state-of-the-art classical algorithms."
        ),
        example(
          "What 99.843% means for an uncorrected circuit",
          "The error per two-qubit gate is 1 − 0.99843 = 0.00157, or about 1 in 637.",
          "If errors are independent, the chance that n gates all work is 0.99843ⁿ. The chance falls to one half at n = ln 0.5 / ln 0.99843 ≈ 441 gates.",
          "A circuit with 1,000 two-qubit gates succeeds with probability 0.99843¹⁰⁰⁰ ≈ 0.21.",
          "So even at this fidelity, an uncorrected circuit is limited to a few hundred two-qubit gates. Fidelity sets how deep a circuit can be; qubit count sets only how wide."
        ),
        p("A separate result shows how long a single ion can hold a state when it is well protected. Wang and colleagues (arXiv 2008.00251) kept a single ¹⁷¹Yb⁺ hyperfine qubit coherent for over an hour, using two layers of mu-metal magnetic shielding and suppression of other noise sources. Their full text reports 5,487 ± 668 s for superposition states and a dephasing time T2 of 4,235 ± 576 s, which are about 91 and 71 minutes. They describe this as an order-of-magnitude improvement on a previous record of about 10 minutes. It is one shielded ion, not a processor."),
      ],
    },
    {
      id: "atoms",
      heading: "Neutral atoms in brief",
      blocks: [
        p("Neutral-atom machines hold uncharged atoms in arrays of tightly focused laser beams called optical tweezers, with the qubit stored in two hyperfine levels of each atom. Because atoms can be moved, as both papers below report, they can be rearranged during a computation, which gives flexible connectivity without a fixed wiring diagram. The mechanism used for entangling gates and the details of loading and moving atoms are in the Neutral-Atom Qubits lesson."),
        h3("What the sources report"),
        ul(
          "Caltech (Manetsch and colleagues, arXiv 2403.12021): an optical-tweezer array trapping over 6,100 neutral atoms in around 12,000 sites, a hyperfine-qubit coherence time of 12.6 s, imaging survival of 99.98952%, and transport of qubits that preserves coherence, which the authors propose for zone-based computing.",
          "Harvard and collaborators (Bluvstein and colleagues, arXiv 2312.03982): a programmable processor based on encoded logical qubits in reconfigurable atom arrays, with up to 280 physical qubits, tests of surface and colour codes with better performance at larger code distance, and circuits on up to 48 logical qubits in which the abstract reports that error detection gave better results than the physical qubits."
        ),
        example(
          "Reading the Caltech numbers as a budget",
          "About 6,100 atoms in about 12,000 sites is a filling fraction of 6,100 / 12,000 ≈ 0.51, so roughly half the sites hold an atom at a time.",
          "Imaging survival of 99.98952% means a loss probability per atom per image of 1 − 0.9998952 = 1.048 × 10⁻⁴.",
          "Across 6,100 atoms, the expected number lost in one image is 6,100 × 1.048 × 10⁻⁴ ≈ 0.64, and the chance that no atom is lost is 0.9998952⁶¹⁰⁰ ≈ 0.53.",
          "So even with a survival figure that looks perfect to three decimal places, about half of all images of the full array lose at least one atom. At this scale, detecting and refilling losses has to be routine."
        ),
        callout("A count is not a computer", "The Caltech paper reports trapping, imaging, coherence and transport. It does not report two-qubit gates on all 6,100 atoms, and it should not be read as a 6,100-qubit processor. The Harvard work, with many fewer atoms, is the one that runs logical circuits, and its abstract describes error detection rather than full error correction."),
      ],
    },
    {
      id: "spins-photons",
      heading: "Spins, defects and photons in brief",
      blocks: [
        h3("Spin qubits"),
        p("The Ladd review describes spin qubits in electrostatically defined quantum dots, which need temperatures below 1 K from dilution refrigerators, with exchange gates between neighbouring electrons that take hundreds of picoseconds. It also notes that interactions are nearest-neighbour only, which constrains fault-tolerant layouts. Mills and colleagues (arXiv 2111.11937, published in Science Advances) report a two-qubit silicon–germanium (Si/SiGe) processor with state preparation and readout fidelity over 97% and single- and two-qubit control fidelities over 99%, characterised by gate set tomography and randomised benchmarking. Their abstract argues that these had not previously been shown together and calls silicon spin qubits a possible leading technology for intermediate-scale processors, which is a forward-looking claim. The Spin Qubits in Silicon lesson follows the work since then."),
        h3("Defect qubits"),
        p("For the nitrogen-vacancy (NV) centre in diamond, the Ladd review lists room-temperature operation, readout by spin-dependent fluorescence, initialisation in about 250 ns, and a T2 of 2 ms in diamond enriched in carbon-12. It also reports entanglement between an NV electron spin and nearby nuclear spins. The NV Centres and Other Defect Qubits lesson covers what defect qubits are used for and where their limits lie."),
        h3("Photons"),
        p("The Ladd review encodes photonic qubits in polarisation, with waveplates as single-qubit gates, and names the loss of a photon as a typical error. Detectors matter as much as sources: the review quotes peak efficiencies of about 70% for silicon avalanche photodiodes, 67% for NbN superconducting detectors and 95% for tungsten detectors that must be cooled below 100 mK. Those are 2010 figures, quoted here to show why efficiency compounds, not as today’s records; the Photonic Qubits lesson has current work."),
        example(
          "Why detector efficiency compounds",
          "Suppose a computation needs every one of n photons to be detected, and each detector has the 95% efficiency quoted in the 2010 review.",
          "For n = 10: 0.95¹⁰ ≈ 0.60. For n = 50: 0.95⁵⁰ ≈ 0.077. For n = 100: 0.95¹⁰⁰ ≈ 0.0059.",
          "A 5% inefficiency per photon, which sounds small, leaves under 1% of 100-photon events complete. A photonic machine therefore has to be designed to tolerate missing photons, and every percentage point of detector and source efficiency matters.",
          "The same arithmetic, (1 − ε)ⁿ, appears again below for gate errors. Whatever the platform, independent small losses multiply."
        ),
      ],
    },
    {
      id: "topological",
      heading: "Topological qubits: a claim still being tested",
      blocks: [
        p("A topological qubit would store information in a parity shared between separated Majorana zero modes, so that a local disturbance could not easily change it. If that worked, the hardware error rate could be low enough to cut the overhead of error correction sharply. The physics, the proposals and the debate are in the Topological Qubits: Claims and Status lesson."),
        p("Matteo Rini’s APS Physics report of 21 March 2025 describes what followed Microsoft’s February 2025 press release about a chip it said was powered by topological qubits; the report notes that the press release went beyond the peer-reviewed work. Nature’s editors noted that the accompanying paper’s results ‘do not represent evidence for topological modes’. At the March 2025 APS meeting, Chetan Nayak of Microsoft presented data on an H-shaped device called a tetron, including a processed measurement signal that switched between two values, as expected from a qubit; he conceded the signal is not visible to the naked eye. A critic quoted in the report argued that Microsoft’s topological gap protocol is likely to give false positives, and Microsoft’s Roman Lutchyn conceded that it can, while calling their likelihood negligible."),
        table(
          ["Point", "Status according to that report"],
          [
            ["The tetron device was built and measured", "Reported by Microsoft and presented at the meeting"],
            ["A two-valued signal consistent with qubit interference", "Shown after processing; not visible by eye"],
            ["The modes are topological", "Disputed; Nature’s editors did not treat the paper as evidence of it"],
            ["The gap protocol cannot give false positives", "Microsoft conceded false positives are possible, calling them negligible in likelihood"],
            ["A controllable qubit with a measured error rate", "Not reported in that article"],
          ],
          "Summary of the APS Physics report (Physics 18, 68, March 2025). Later developments are covered in the topological-qubits lesson."
        ),
        p("The test to apply to any announcement in this area is short: what independent evidence shows the modes are topological, and has a qubit been operated with a measured error rate?"),
      ],
    },
    {
      id: "then-now",
      heading: "Then and now: a 2010 table against 2024 results",
      blocks: [
        p("The Ladd review contains a table of measured coherence times and gate errors across platforms. Setting a few of its rows beside the numbers above shows where the field has moved. The review also lists a quality factor Q for each system; I checked that its values agree, to within the power of ten, with ω₀T₂ = 2πf·T₂, the number of radians the qubit’s phase turns through within its coherence time."),
        table(
          ["System", "2010 review (Ladd et al.)", "Later opened source", "Ratio"],
          [
            ["Superconducting coherence", "T2 of 350 ns (phase), 2 µs (charge), 4 µs (flux) qubits", "T2 (CPMG) of 89 µs, Google 2024", "About 250×, 45× and 22×"],
            ["Trapped-ion two-qubit error", "0.7% (⁴⁰Ca⁺, by tomography)", "0.157%, Quantinuum H2 2024", "About 4.5× lower"],
            ["Trapped-ion coherence", "T2 of 10 s (⁹Be⁺)", "T2 of 4,235 s for one ¹⁷¹Yb⁺ ion, Wang et al. 2020", "About 420×"],
            ["Neutral-atom coherence", "T2 of 3 s (⁸⁷Rb)", "12.6 s in a 6,100-atom array, Caltech 2024", "About 4×"],
            ["Neutral-atom two-qubit error", "No entry", "Logical circuits on up to 48 logical qubits, Harvard 2023", "Not comparable"],
          ],
          "The ratios are my arithmetic on the reported figures. Different devices, methods and definitions sit on each side, so treat each ratio as an order of magnitude."
        ),
        example(
          "Checking the review’s quality factors",
          "Superconducting phase qubit: 2π × 10 GHz × 350 ns = 2.2 × 10⁴. The review lists 10⁴.",
          "Trapped ⁹Be⁺ ion on a 300 MHz transition: 2π × 300 MHz × 10 s = 1.9 × 10¹⁰. The review lists 10¹⁰.",
          "NV centre: 2π × 3 GHz × 2 ms = 3.8 × 10⁷. The review lists 10⁷.",
          "Q counts phase oscillations, not gates, so it is not DiVincenzo’s ratio. It does show how far apart the platforms started: the review’s superconducting entries sit five to eight powers of ten below its ion entries."
        ),
        p("The larger change is in the kind of result. In 2010 the review’s table lists single-qubit and two-qubit figures from small experiments. By 2023 and 2024 the opened papers report logical qubits: a distance-7 code whose logical lifetime beats the best physical qubit by a factor of 291/119 ≈ 2.4, and logical circuits on dozens of encoded qubits. The question asked of hardware has shifted from ‘how good is one qubit?’ to ‘does error correction improve as the code grows?’"),
      ],
    },
    {
      id: "compare",
      heading: "Comparing platforms on the same quantities",
      blocks: [
        p("Headline numbers mix qubit counts, fidelities and coherence times that cannot be compared. A fair comparison puts the same quantities side by side for every platform, as below, and says so when a source does not give a figure."),
        table(
          ["Quantity", "Google (superconducting)", "Quantinuum H2 (ions)", "Caltech / Harvard (atoms)"],
          [
            ["Physical qubits", "105 on the chip", "56", "6,100 trapped (Caltech); up to 280 in logical circuits (Harvard)"],
            ["Two-qubit error", "Not stated in the paper’s text", "1.57 × 10⁻³", "Not stated in the abstracts"],
            ["Time per step", "1.1 µs per error-correction cycle", "80 ms per layer of gates at N = 56", "Not stated in the abstracts"],
            ["Measurement error", "Not stated in the paper’s text", "1.47 × 10⁻³ (state preparation and measurement)", "Not stated in the abstracts"],
            ["Connectivity", "Nearest neighbours on a grid", "Arbitrary", "Reconfigurable by moving atoms"],
            ["Error correction", "Distance 7, Λ = 2.14", "Not the subject of this paper", "Logical circuits with error detection (Harvard)"],
          ],
          "From arXiv 2408.13687, 2406.02501, 2403.12021 and 2312.03982 as read for this lesson. A missing figure means the opened page did not state it, not that it is bad."
        ),
        example(
          "Time per step, compared honestly",
          "Google: 1.1 µs per surface-code cycle, which is 1 / 1.1 µs ≈ 909,000 cycles per second.",
          "Quantinuum H2: 80 ms per layer of 28 two-qubit gates at 56 qubits, including the ion transport between zones, which is 1 / 80 ms = 12.5 layers per second.",
          "The ratio is 80 ms / 1.1 µs ≈ 73,000.",
          "These are not the same operation. A Google cycle is a full round of syndrome extraction on a fixed grid; a Quantinuum layer is a set of arbitrary pairings that would need many SWAPs on a grid. The ratio overstates the gap for algorithms with irregular wiring and is closer for grid-friendly ones. It is still the order of magnitude to keep in mind: one platform measures time in microseconds per step and the other in tens of milliseconds."
        ),
        p("The honest summary is that each platform leads on a different column. The ion paper gives the most complete error table and full connectivity; the superconducting chip gives the fastest steps and a working error-correction trend; the atom arrays give the largest number of trapped qubits and movable connectivity. The Gate Fidelity and Benchmarking lesson explains how error figures are measured, and why two numbers with the same name can mean different things."),
      ],
    },
    {
      id: "connectivity",
      heading: "Connectivity and the cost of moving information",
      blocks: [
        p("A two-qubit gate can act only on qubits that physically interact. On Google’s chip that means nearest neighbours on a grid. Quantinuum’s abstract reports arbitrary connectivity, and the Harvard abstract describes flexible connectivity from reconfigurable arrays. When two qubits that must interact are not neighbours, a compiler inserts SWAP gates to bring them together, and each SWAP is three CNOTs."),
        circuit({
          title: "A CNOT routed through a SWAP on a line of three qubits",
          n: 3,
          cols: [[g.H(0)], [g.SWAP(0, 1)], [g.CX(1, 2)], [g.SWAP(0, 1)]],
          shots: 1024,
          predict: "Suppose q0 and q2 cannot interact directly, only through q1. H puts q0 into an equal superposition, SWAP moves its state onto q1, the CNOT from q1 acts on q2, and a second SWAP moves the state back. Which bit strings appear, and how often?",
          explain: "About half the shots read 000 and half read 101 (q0 is the rightmost bit), exactly as for a direct CNOT from q0 to q2 after H: the two outer qubits share a Bell state and q1 is back in 0. A NumPy simulation of the same four steps gives probabilities 0.5 and 0.5. On hardware each SWAP costs three CNOTs, so this routed gate uses seven two-qubit gates where a direct one uses one. The simulator is noiseless, so it shows the logic of routing, not its error cost. QuantumAtlas simulation.",
        }),
        example(
          "A gate across a grid",
          "On a 10 × 10 grid, we want a CNOT between qubits at opposite corners. The Manhattan distance between them is 9 + 9 = 18 steps.",
          "To make them neighbours we move one qubit 17 steps, using 17 SWAPs, which is 17 × 3 = 51 CNOTs, plus the 1 we wanted: 52 two-qubit gates.",
          "At Quantinuum’s reported 99.843% fidelity, all 52 succeed with probability 0.99843⁵² ≈ 0.92. At an illustrative 99%, 0.99⁵² ≈ 0.59. At an illustrative 99.9%, 0.999⁵² ≈ 0.95.",
          "With arbitrary connectivity the same operation is one gate. The point is that connectivity is part of the fidelity story: a lower-error gate that needs fifty helpers can lose to a higher-error gate that needs none."
        ),
        p("The surface code was designed for nearest-neighbour hardware, and Gidney’s 2025 RSA-2048 estimate explicitly assumes a square grid with nearest-neighbour connections. Codes that use fewer qubits per logical qubit generally need longer-range connections, which a fixed planar chip lacks but movable atoms and shuttled ions can supply. The Surface Code lesson discusses that trade-off."),
      ],
    },
    {
      id: "budget",
      heading: "Fidelity and Λ as budgets",
      blocks: [
        p("The most useful way to read hardware numbers is as an error budget. If each operation fails with probability ε and errors are independent, n operations all succeed with probability (1 − ε)ⁿ ≈ e^(−nε). The expected number of errors, nε, is the quantity to watch."),
        math([
          "P(no error in n operations) = (1 − ε)ⁿ ≈ e^(−nε)",
          "n at which P falls to 1/2:  n = ln 0.5 / ln(1 − ε) ≈ ln 2 / ε",
        ], "The halving point is about 0.69/ε operations, so the largest useful uncorrected circuit is of order 1/ε."),
        diagram("fidelity-budget", "Chance that a circuit runs with no error, fidelity to the power n, for 99%, 99.9% and 99.99%, assuming independent errors. The halfway points are about 69, 693 and 6,931 gates."),
        table(
          ["Gate fidelity", "Error ε", "Gates for 50% success", "Success at 1,000 gates"],
          [
            ["99%", "10⁻²", "69", "4.3 × 10⁻⁵"],
            ["99.843%", "1.57 × 10⁻³", "441", "0.21"],
            ["99.9%", "10⁻³", "693", "0.37"],
            ["99.99%", "10⁻⁴", "6,931", "0.90"],
          ],
          "Computed from (1 − ε)ⁿ in NumPy. The 99.843% row uses Quantinuum’s reported figure; the others are round illustrative values."
        ),
        p("Useful algorithms need far more than a thousand operations, so error correction is the only route, and the hardware’s job becomes making error correction cheap. Google’s paper gives the two numbers needed for a first estimate: a distance-7 logical error ε₇ = 1.43 × 10⁻³ per cycle, and Λ = 2.14, the factor by which the logical error falls each time the distance rises by two. A rotated surface code of distance d uses d² data qubits and d² − 1 measure qubits, 2d² − 1 in all; at d = 7 that is 97, matching the 49 + 48 in the paper before the 4 leakage-removal qubits."),
        math([
          "ε_d ≈ ε₇ / Λ^((d − 7)/2)",
          "qubits per logical qubit ≈ 2d² − 1",
        ], "A simple extrapolation that assumes Λ stays constant as d grows. That is an assumption, not a result of the paper."),
        example(
          "How Λ sets the qubit bill",
          "Target: a logical error of 10⁻¹² per cycle, an illustrative figure for a long computation. We need Λ^m ≥ 1.43 × 10⁻³ / 10⁻¹² = 1.43 × 10⁹, where m = (d − 7)/2.",
          "At Λ = 2.14: m = 28 steps, so d = 7 + 56 = 63 and 2 × 63² − 1 = 7,937 qubits per logical qubit.",
          "At Λ = 4: m = 16, d = 39, and 2 × 39² − 1 = 3,041 qubits.",
          "At Λ = 10: m = 10, d = 27, and 2 × 27² − 1 = 1,457 qubits.",
          "Raising Λ from 2.14 to 10 cuts the qubits per logical qubit by 7,937 / 1,457 ≈ 5.4. Better physical qubits and fewer physical qubits are the same goal seen from two sides. How decoders, magic states and code choices change this picture is the subject of The Surface Code and Magic States and Decoders lessons."
        ),
      ],
    },
    {
      id: "readout",
      heading: "Measurement and reset: the other half of the budget",
      blocks: [
        p("Error correction measures constantly: every cycle reads every measure qubit and resets it, so measurement enters the budget alongside gates. The Readout and Measurement Errors lesson covers how readout works on each platform; two quick calculations show why it matters at the overview level."),
        example(
          "Measurement errors per cycle",
          "A distance-7 patch has 48 measure qubits. As an illustration, give each measurement the state-preparation-and-measurement error that Quantinuum reports for H2, 1.47 × 10⁻³, even though that figure comes from a different platform.",
          "Expected wrong readings per cycle: 48 × 0.00147 ≈ 0.071. The chance that at least one is wrong: 1 − (1 − 0.00147)⁴⁸ ≈ 0.068.",
          "So roughly one cycle in fifteen would contain a misread check. A decoder copes because a misread shows up as a flip that appears for one round and disappears, while a real data error persists across rounds. Decoding therefore works in space and time together."
        ),
        example(
          "How busy a decoder is",
          "Google reports a detection probability of 8.7% for its distance-7 code: the chance that a given check reports a change between rounds.",
          "With 48 checks per cycle, that is about 48 × 0.087 ≈ 4.2 detection events per cycle, and with one cycle every 1.1 µs, roughly 3.8 million events per second.",
          "A below-threshold memory still produces a steady stream of detections to be matched in real time. Google’s real-time decoder on the 72-qubit processor had an average latency of 63 µs at distance 5, and Gidney’s estimate assumes a control-system reaction time of 10 µs: a factor of 6.3 between a reported figure and an assumed one, though the two measure slightly different things."
        ),
      ],
    },
    {
      id: "scale-gap",
      heading: "The gap between today and a useful machine",
      blocks: [
        p("Gidney’s 2025 paper (arXiv 2505.15917) estimates the resources to factor a 2048-bit RSA integer. Its full text states the hardware assumptions: a uniform gate error of 0.1%, a surface-code cycle time of 1 µs, a control-system reaction time of 10 µs, and a square grid with nearest-neighbour connections. Under these assumptions it counts 897,864 physical qubits, quoted as under a million, and an expected 4.96 days per factoring, quoted as under a week. Setting the opened hardware numbers beside those assumptions gives a list of gaps."),
        table(
          ["Dimension", "Reported in opened sources", "Gidney 2025 assumption or result", "Gap"],
          [
            ["Physical qubits", "105 (Google chip); 6,100 trapped atoms (Caltech); 56 (Quantinuum)", "897,864", "About 8,600×, 150× and 16,000×"],
            ["Physical error", "1.57 × 10⁻³ two-qubit (Quantinuum)", "1 × 10⁻³ for every operation", "1.6× on the two-qubit figure, with every other operation also held to 0.1%"],
            ["Cycle time", "1.1 µs (Google)", "1 µs", "1.1×"],
            ["Reaction time", "63 µs decoder latency at d = 5 (Google)", "10 µs", "About 6×"],
            ["Stability", "Rare correlated error bursts about once an hour, or every 3 × 10⁹ cycles, in Google’s repetition-code runs", "About 4.3 × 10¹¹ cycles in 4.96 days", "The run spans about 140 such intervals"],
          ],
          "Gap columns are my arithmetic on the reported and assumed figures."
        ),
        example(
          "Computing the gaps",
          "Qubits: 897,864 / 105 ≈ 8,550; 897,864 / 6,100 ≈ 147; 897,864 / 56 ≈ 16,030.",
          "Run length: 4.96 days × 86,400 s per day ≈ 4.29 × 10⁵ s, which at one cycle per µs is about 4.3 × 10¹¹ cycles, or about 143 intervals of 3 × 10⁹ cycles.",
          "Cycle time as a hypothetical: if every cycle took 80 ms instead of 1 µs, the same 4.96-day computation would stretch by a factor of 80,000 to about 397,000 days, roughly 1,090 years. That is not an estimate for trapped ions, whose 80 ms layer includes transport and whose best codes would differ, but it shows why the cycle time sits among the assumptions at all.",
          "The superconducting row is closest on speed and error and furthest on count; the atom array is closest on count but has not reported gates across the array. No row meets all the assumptions at once."
        ),
        p("A careful reader of any hardware news asks which of these rows the news moves, and by how much. The budget section showed that the error rows act on the qubit row: a better Λ shrinks the count needed."),
      ],
    },
    {
      id: "reading",
      heading: "How to read a hardware announcement",
      blocks: [
        p("Hardware news mixes real progress with favourable framing. The checklist below turns this lesson’s tools into questions."),
        ol(
          "Physical or logical? A logical qubit at distance d costs about 2d² − 1 physical qubits in a surface code: 97 at d = 7, 7,937 at d = 63. A large physical count is not a large logical count.",
          "Which error figure, and how was it measured? Ask for the two-qubit error, the measurement error and the method. The Gate Fidelity and Benchmarking lesson explains why different methods can give different numbers for the same device.",
          "Correction or detection? Detection with discarded runs is weaker than correction. The Harvard abstract is careful to say error detection; read announcements as carefully as that.",
          "Is there a trend? One point at one size says little. Google’s result is persuasive because it reports the logical error falling by a steady factor Λ as the distance rose.",
          "What was the task? Random circuit sampling is a test of how hard a device is to simulate, as the Quantinuum paper frames it. It is not a useful computation in itself.",
          "Is there a paper, and what does it say? The APS report on the topological chip notes a press release going further than the peer-reviewed paper behind it."
        ),
        callout("A test for any claim of advantage", "Ask: advantage in what task, over which classical method, by how much, and could a better classical algorithm close the gap? The Quantinuum abstract itself frames its result as a contest with improving tensor-network simulations."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["More qubits always means a more powerful computer", "Error per operation sets circuit depth: at 99.843% the halving point is about 441 gates, however many qubits there are."],
            ["All quantum computers need millikelvin temperatures", "The Ladd review places superconducting circuits at about 10 mK and gate-defined dots below 1 K, while NV centres operate at room temperature."],
            ["A trapped-atom count is a processor size", "The Caltech paper reports trapping, imaging, coherence and transport of 6,100 atoms, not gates across them."],
            ["Topological qubits have been demonstrated", "In the APS report, Nature’s editors said the paper was not evidence for topological modes, and no qubit error rate was reported."],
            ["Headline numbers from different companies are comparable", "Put the same quantities side by side, and say so when a source does not give one."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["A qubit has coherence time 200 µs and a gate takes 40 ns. How many gate times fit in the coherence time, and does it meet DiVincenzo’s 10⁴ to 10⁵ guide?", "200 µs / 40 ns = 200,000 ns / 40 ns = 5,000. That is below 10⁴, so by DiVincenzo’s rough guide it falls short by at least a factor of two."],
          ["Compute the Boltzmann factor for a 6 GHz qubit at 20 mK, then at 1 K. Use h/k = 4.7992 × 10⁻¹¹ K·s.", "hf/k = 4.7992 × 10⁻¹¹ × 6 × 10⁹ = 0.288 K. At 20 mK: exp(−0.288/0.02) = exp(−14.4) ≈ 5.6 × 10⁻⁷. At 1 K: exp(−0.288) ≈ 0.75, so the excited state is populated three-quarters as much as the ground state and the qubit is unusable."],
          ["A device has two-qubit fidelity 99.5%. About how many gates before the chance of an error-free run drops to 50%?", "ε = 0.005. The approximation gives ln 2 / 0.005 ≈ 139; the exact value is ln 0.5 / ln 0.995 ≈ 138."],
          ["Quantinuum reports a memory error of 4.0 × 10⁻⁴ per qubit per layer at 56 qubits. What is the chance that at least one of the 56 qubits suffers a memory error in one layer?", "1 − (1 − 0.0004)⁵⁶ ≈ 0.022, close to the simple estimate 56 × 0.0004 = 0.0224. Idling adds about 2% failure chance per layer across the machine, on top of gate errors."],
          ["On a 6 × 6 grid, two qubits sit in opposite corners. How many SWAPs and CNOTs does a CNOT between them need?", "The distance is 5 + 5 = 10 steps, so 9 SWAPs to make them neighbours. That is 27 CNOTs plus the 1 wanted, 28 in all."],
          ["Using Google’s ε₇ = 1.43 × 10⁻³ and the extrapolation ε_d = ε₇ / Λ^((d − 7)/2), what distance and qubit count reach 10⁻¹² at Λ = 4?", "Need 4^m ≥ 1.43 × 10⁹, so m = 16 (4¹⁶ ≈ 4.3 × 10⁹, while 4¹⁵ ≈ 1.1 × 10⁹ is too small). d = 7 + 32 = 39, and 2 × 39² − 1 = 3,041 qubits per logical qubit, about 2.6 times fewer than the 7,937 at Λ = 2.14."],
          ["The Caltech array has imaging survival 99.98952%. If an array of 3,000 atoms is imaged once, what is the chance that none is lost?", "0.9998952³⁰⁰⁰ = exp(3,000 × ln 0.9998952) ≈ exp(−0.314) ≈ 0.73."],
          ["A photonic step needs 20 photons to be detected, each with probability 0.95. What is the chance that all are detected, and how many attempts are expected per success?", "0.95²⁰ ≈ 0.358, so about 1 / 0.358 ≈ 2.8 attempts per success on average."],
          ["Which DiVincenzo criteria concern networking, and which platform does the Ladd review link to photonic links as a scaling route?", "Criteria 6 and 7, interconverting stationary and flying qubits and transmitting flying qubits. The review names photonic links, alongside shuttling, as answers to the scaling problem of trapped ions."],
          ["What did the Harvard abstract say its logical-circuit improvement used, and why does the word matter?", "Error detection. Detection flags errors and those runs are discarded; correction fixes them and keeps going. A detection result does not by itself show that a long computation could run."]
        ),
      ],
    },
  ],
  refs: [
    { title: "The Physical Implementation of Quantum Computation", url: "https://arxiv.org/pdf/quant-ph/0002077", publisher: "arXiv quant-ph/0002077, D. P. DiVincenzo, 2000", note: "Opened 21 December 2026. Full text: checked the wording of the five computation and two communication requirements, and the statement that error correction can succeed if the decoherence time is 10⁴ to 10⁵ times the gate time." },
    { title: "Quantum Computing (review)", url: "https://arxiv.org/pdf/1009.2267", publisher: "arXiv 1009.2267, T. D. Ladd, F. Jelezko, R. Laflamme, Y. Nakamura, C. Monroe, J. L. O’Brien; Nature 464, 45–53 (2010)", note: "Opened 21 December 2026. Full text: checked the descriptions of photonic, ion, atom, quantum-dot, defect and superconducting qubits; superconducting operation at about 10 mK, 5–10 GHz and 1–10 ns pulses; dots below 1 K; NV figures; detector efficiencies; photon loss as an error; the T2, Q and gate-error table; and the restated criteria. Journal reference from the abstract page." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/pdf/2408.13687", publisher: "arXiv 2408.13687, Google Quantum AI and collaborators, 2024", note: "Opened 21 December 2026. Full text: checked the 105-qubit processor, 49 + 48 + 4 qubit layout, 1.1 µs cycle, 0.143% logical error per cycle, Λ = 2.14, mean T1 68 µs and T2,CPMG 89 µs, logical and physical lifetimes, 8.7% detection probability, 63 µs decoder latency on the 72-qubit processor, and the repetition-code error bursts about once an hour (3 × 10⁹ cycles)." },
    { title: "The computational power of random quantum circuits in arbitrary geometries", url: "https://arxiv.org/pdf/2406.02501", publisher: "arXiv 2406.02501, M. DeCross et al., Quantinuum, 2024", note: "Opened 21 December 2026. Full text: checked 56 qubits with arbitrary connectivity, ¹⁷¹Yb⁺ qubits with ¹³⁸Ba⁺ coolants, Table I errors (two-qubit 1.57 × 10⁻³, single-qubit 2.9 × 10⁻⁵, SPAM 1.47 × 10⁻³, memory 4.0 × 10⁻⁴ per qubit per layer) and the 53 ms and 80 ms depth-1 layer times." },
    { title: "A tweezer array with 6100 highly coherent atomic qubits", url: "https://arxiv.org/abs/2403.12021", publisher: "arXiv 2403.12021, H. J. Manetsch et al., Caltech, 2024", note: "Opened 21 December 2026. Abstract page: checked over 6,100 atoms in around 12,000 sites, 12.6 s hyperfine coherence, 99.98952% imaging survival and coherence-preserving transport." },
    { title: "Logical quantum processor based on reconfigurable atom arrays", url: "https://arxiv.org/abs/2312.03982", publisher: "arXiv 2312.03982, D. Bluvstein et al., 2023", note: "Opened 21 December 2026. Abstract page: checked up to 280 physical qubits, surface and colour codes improving with distance, flexible connectivity, and circuits on up to 48 logical qubits with error detection outperforming physical qubits." },
    { title: "Two-qubit silicon quantum processor with operation fidelity exceeding 99%", url: "https://arxiv.org/abs/2111.11937", publisher: "arXiv 2111.11937, A. R. Mills et al., Science Advances, 2022", note: "Opened 21 December 2026. Abstract page: checked a two-qubit Si/SiGe processor with preparation and readout fidelity over 97%, single- and two-qubit control fidelities over 99%, gate set tomography and randomised benchmarking, and the authors’ outlook." },
    { title: "Single ion-qubit exceeding one hour coherence time", url: "https://arxiv.org/pdf/2008.00251", publisher: "arXiv 2008.00251, P. Wang et al., 2020", note: "Opened 21 December 2026. Full text: checked the ¹⁷¹Yb⁺ hyperfine qubit, 5,487 ± 668 s for superposition states, T2 of 4,235 ± 576 s, two-layer mu-metal shielding, and the previous record of about 10 minutes." },
    { title: "APS Physics report on Microsoft’s topological qubit claim", url: "https://physics.aps.org/articles/pdf/10.1103/Physics.18.68", publisher: "APS Physics 18, 68, M. Rini, 21 March 2025", note: "Opened 21 December 2026. Checked the remark that the press release went beyond the peer-reviewed work, the Nature editorial note, the tetron presentation by Chetan Nayak, the processed two-valued signal, criticism of the topological gap protocol and Roman Lutchyn’s concession that false positives are possible." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/pdf/2505.15917", publisher: "arXiv 2505.15917, C. Gidney, 2025", note: "Opened 21 December 2026. Full text: checked the assumptions (0.1% uniform gate error, 1 µs cycle, 10 µs reaction time, nearest-neighbour square grid), the total of 897,864 physical qubits and the 4.96 days expected per factoring." },
  ],
};
