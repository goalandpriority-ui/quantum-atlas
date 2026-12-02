import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const hardwareLesson: Lesson = {
  slug: "quantum-hardware",
  level: 4,
  levelTitle: "Hardware & Fault Tolerance",
  title: "Quantum Hardware",
  seoTitle: "Quantum Hardware Explained: Superconducting, Trapped-Ion, Neutral-Atom, Spin and Photonic Qubits",
  description:
    "How quantum computers are physically built: the DiVincenzo criteria, superconducting, trapped-ion, neutral-atom, silicon spin, photonic and topological qubits with sourced numbers, why cryogenics matters, connectivity and SWAP costs, gate-fidelity budgets, and how to read a hardware announcement.",
  intro: [
    "A qubit is an idea. To build one, you have to find a physical object with two states that you can prepare, control, couple to its neighbours and read out, while keeping it isolated from everything else. Nature offers many candidates, and each one trades something away. This lesson tours the leading platforms, gives the real numbers reported in recent papers, and shows how to turn those numbers into questions that matter: how many gates can this machine run before it fails, how far apart can its qubits talk, and how big does it have to be?",
    "There is no winner yet. Superconducting circuits are fast and fabricated like chips. Trapped ions are the most accurate and fully connected but slower. Neutral atoms scale to thousands of qubits. Spins in silicon are tiny and could ride on semiconductor manufacturing. Photons travel and network well. A topological qubit would be protected by its own physics, but that one is still contested. We keep the evidence for each separate from the marketing.",
    "You should know qubits and gates from Level 1 and 2, and the previous lesson on error correction, because the benchmark every platform is judged against is whether it can reach and stay below the error-correction threshold.",
  ],
  youWillLearn: [
    "The DiVincenzo criteria, the checklist for any physical quantum computer.",
    "How each major platform makes a qubit, with sourced numbers for fidelity, coherence and scale.",
    "Why superconducting qubits need dilution refrigerators, with the thermal numbers worked out.",
    "What connectivity means and what a SWAP costs on a grid.",
    "How to turn a gate fidelity into a limit on circuit length.",
    "The gap between today’s qubit counts and what Shor’s algorithm needs.",
    "How to read a hardware announcement critically.",
  ],
  prerequisites: [
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "what-is-a-qubit", title: "What Is a Qubit?" },
  ],
  next: [
    { slug: "path-to-fault-tolerance", title: "Path to Fault Tolerance" },
    { slug: "from-simulator-to-real-hardware", title: "From Simulator to Real Hardware" },
    { slug: "quantum-networking-fundamentals", title: "Quantum Networking Fundamentals" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened and took numbers as stated from: Google’s error-correction paper (arXiv 2408.13687), the abstract of Quantinuum’s random-circuit-sampling paper (arXiv 2406.02501), the abstract of the Caltech 6,100-atom tweezer array paper (arXiv 2403.12021), the abstract of the Si/SiGe two-qubit paper (arXiv 2111.11937), the Tsinghua single-ion one-hour coherence paper (arXiv 2008.00251), DiVincenzo’s criteria (quant-ph/0002077), the Harvard logical-processor abstract (arXiv 2312.03982) and the APS Physics news piece on Microsoft’s topological chip. General descriptions of how each platform works, typical gate speeds, operating temperatures and photonic hardware come from standard background knowledge and were not checked against a source here; they are marked as typical. Every calculation was done directly. The field moves quickly, so check vendor roadmaps for current figures.",
  sections: [
    {
      id: "criteria",
      heading: "The checklist: DiVincenzo’s criteria",
      blocks: [
        p("In 2000, David DiVincenzo wrote down what a physical system needs in order to serve as a quantum computer. The paper (arXiv quant-ph/0002077) lists seven criteria. I opened it and quote the wording of each."),
        table(
          ["#", "Criterion (as stated)", "What it means in practice"],
          [
            ["1", "A scalable physical system with well characterized qubits", "You can make many identical two-level systems and know their properties."],
            ["2", "The ability to initialize the state of the qubits to a simple fiducial state, such as |000…⟩", "Every run starts from a known state, e.g. by cooling or optical pumping."],
            ["3", "Long relevant decoherence times, much longer than the gate operation time", "Many gates fit inside the coherence time."],
            ["4", "A ‘universal’ set of quantum gates", "Single-qubit rotations plus an entangling two-qubit gate."],
            ["5", "A qubit-specific measurement capability", "You can read out each qubit individually."],
            ["6", "The ability to interconvert stationary and flying qubits", "A link from matter qubits to photons, for networking."],
            ["7", "The ability faithfully to transmit flying qubits between specified locations", "Photons travel between modules or sites without being lost or scrambled."],
          ],
          "Criteria 1 to 5 are for a computer. Criteria 6 and 7 are added for quantum communication."
        ),
        p("Criterion 3 is the one most often misquoted. It is not ‘long coherence’ but long coherence relative to the gate time. A qubit with a coherence time of one hour and a gate that takes one minute is worse than a qubit with one millisecond and a gate that takes one microsecond. The number that matters is the ratio, roughly how many gates fit inside the coherence time."),
        example(
          "The ratio that matters",
          "Illustrative values, chosen only to show the arithmetic and not taken from a particular device: a coherence time of 100 µs and a two-qubit gate time of 50 ns.",
          "Ratio = 100 µs / 50 ns = 100,000 ns / 50 ns = 2,000 gate times per coherence time.",
          "A second platform with a coherence time of 1 s but a gate time of 100 µs has a ratio of 1 s / 100 µs = 10,000.",
          "The second system has coherence ten thousand times longer in absolute terms, but its advantage in the ratio is only fivefold, because it is also much slower. A platform can be ‘better’ on coherence and still not much better where it counts.",
          "The ratio is only a first guide. What really limits circuits is the error per gate, which also includes control errors, crosstalk and measurement. We come back to that below."
        ),
        p("The original paper focuses on what is needed for a computation. Today we add a requirement DiVincenzo did not emphasise because error correction was new: operations must be good enough, below the threshold of the previous lesson, for all of them together, including fast, accurate measurement and reset that can be repeated every cycle."),
      ],
    },
    {
      id: "superconducting",
      heading: "Superconducting qubits",
      blocks: [
        p("A superconducting qubit is a small electrical circuit made of a superconducting metal such as aluminium. It has an inductance, a capacitance and a Josephson junction, which gives the circuit unevenly spaced energy levels so that the lowest two can be isolated and used as |0⟩ and |1⟩. The commonest variety, the transmon, typically has a transition frequency of a few gigahertz. The qubits are patterned on a chip with the same kind of lithography used for ordinary chips, and neighbours are coupled by capacitors or tunable couplers."),
        p("This is the platform of Google’s Willow processor and of IBM’s machines. Its strengths are fast gates, microfabrication and a clear route to growing the chip. Its weaknesses are a short coherence time, qubits that are never exactly identical because of fabrication variation, and the need for extreme cooling."),
        h3("What the Google paper reports"),
        ul(
          "A 105-qubit processor, from which a distance-7 surface code was built using 101 qubits (49 data, 48 measure and 4 for leakage removal).",
          "A surface-code cycle of 1.1 µs.",
          "Best single physical qubit lifetime of 119 ± 13 µs, with a median of 85 ± 7 µs. The paper’s logical qubit at distance 7 lasted 291 ± 6 µs.",
          "A 72-qubit processor with a real-time decoder at distance 5."
        ),
        h3("Why the cold? A worked example"),
        p("A superconducting circuit works only if the qubit is almost always in its ground state before we start. Thermal energy kT would otherwise populate the excited state. The ratio of excited to ground population at temperature T for a transition at frequency f is the Boltzmann factor exp(−hf/kT)."),
        example(
          "Thermal population of a 5 GHz qubit",
          "Planck’s constant over Boltzmann’s constant is h/k = 4.8 × 10⁻¹¹ K·s. For f = 5 GHz, hf/k = 0.24 K.",
          "At room temperature, T = 300 K: exp(−0.24/300) = 0.9992. The two levels are almost equally populated, so the qubit is effectively a coin flip with no usable state.",
          "At T = 1 K: exp(−0.24) = 0.79. Still useless.",
          "At T = 100 mK: exp(−2.4) = 0.09, so about 9% of the time the qubit starts excited. Not good enough for error correction.",
          "At T = 10 mK: exp(−24) = 3.8 × 10⁻¹¹. The excited population is negligible.",
          "This is why these machines sit in dilution refrigerators with a base temperature of order 10 mK (a typical figure, not taken from a source here), colder than outer space. The wiring that carries control signals must be filtered and attenuated at every stage so that room-temperature noise does not reach the chip."
        ),
        diagram("thermal-occupation", "Thermal excited-state population of a 5 GHz qubit. The drop between 100 mK and 10 mK is why dilution refrigerators are used."),
        p("In practice the situation is better than the bare Boltzmann factor suggests, since active reset and other tricks can prepare the ground state, but the basic picture explains why cooling is not optional. It also explains a practical scaling problem: every extra qubit needs control wiring that runs from room temperature to the coldest stage, and the cooling power at 10 mK is very small. A million-qubit machine cannot just copy the present wiring."),
      ],
    },
    {
      id: "ions",
      heading: "Trapped ions",
      blocks: [
        p("A trapped-ion qubit is a single charged atom, held in a vacuum by electric fields, with two of its internal energy levels as |0⟩ and |1⟩. Lasers or microwaves manipulate the qubit. Entangling gates use the shared motion of the ions in the trap: a laser pulse couples each ion’s internal state to the collective vibration, which carries the interaction from one ion to another."),
        p("Every ion of one isotope is identical, because nature makes them, so there is no fabrication spread. This is a major reason for their high accuracy."),
        h3("What the sources report"),
        ul(
          "Quantinuum’s H2 system, upgraded to 56 qubits, was used for random circuit sampling on layouts with arbitrary connectivity at a two-qubit gate fidelity of about 99.843%, according to the abstract of arXiv 2406.02501. The authors claim a scale that appears to exceed what state-of-the-art classical algorithms can simulate for that task.",
          "A single ¹⁷¹Yb⁺ ion qubit held a coherence time of over one hour in the Tsinghua experiment (arXiv 2008.00251), described as an order-of-magnitude improvement on the previous record of about 10 minutes. Reported values include about 5,487 s for superposition states. This is a single ion in a carefully shielded setup, not a 56-qubit machine."
        ),
        example(
          "What 99.843% means for a circuit",
          "The error per two-qubit gate is 1 − 0.99843 = 0.00157, or about 1 in 637.",
          "If errors are independent, the chance that n gates all work is 0.99843ⁿ. The halfway point, where the chance falls to 50%, is n = ln 0.5 / ln 0.99843 ≈ 441 gates.",
          "A circuit with 1,000 two-qubit gates succeeds with probability 0.99843¹⁰⁰⁰ ≈ 0.21.",
          "So at this fidelity, with no error correction, useful circuits are limited to a few hundred two-qubit gates. This is why the fidelity matters more than the qubit count, and why the field aims for error correction rather than just better hardware."
        ),
        p("The main weakness of ions is speed. Ion gates are typically far slower than superconducting ones (hundreds of microseconds against tens of nanoseconds, as a rough typical comparison I did not verify here), and as the chain gets longer it is harder to address each ion and to control its motion. Large machines therefore break the ions into several traps and shuttle ions between zones, or link separate traps by photons."),
      ],
    },
    {
      id: "atoms",
      heading: "Neutral atoms",
      blocks: [
        p("Neutral-atom machines hold uncharged atoms in an array of tightly focused laser beams called optical tweezers. The qubit is stored in two long-lived internal states of each atom. For entangling gates, a laser briefly excites the atoms to a Rydberg state, a highly excited state in which atoms interact strongly with each other, over distances of several micrometres. When the atoms are not excited, they are almost isolated, which is why they hold information for long times."),
        p("The big advantages are numbers and reconfigurability. The tweezers can be moved in the middle of a computation, so that any atom can be brought next to any other. That gives flexible connectivity without a fixed wiring diagram."),
        h3("What the sources report"),
        ul(
          "Caltech (arXiv 2403.12021): an array of over 6,100 neutral atoms in roughly 12,000 trapping sites, imaging survival of 99.98952% and a coherence time of 12.6 seconds, described as a record for hyperfine qubits in a tweezer array.",
          "Harvard and collaborators (arXiv 2312.03982): a programmable processor using up to 280 physical qubits for encoded logical qubits in surface codes, colour codes and a 3D [[8, 3, 2]] code, with circuits of up to 48 logical qubits. The abstract states the encoded circuits outperformed physical ones with error detection, not full error correction."
        ),
        example(
          "How far is 6,100 atoms from a million?",
          "Gidney’s 2025 estimate for factoring RSA-2048 is under one million noisy qubits. The plainer error budget in the Shor lesson, without the 2025 savings, came to about 9 million.",
          "6,100 / 1,000,000 = 0.0061, so the largest array above is 0.6% of the size.",
          "Google’s 105 qubits is 105 / 10⁶ = 0.0105%, about one ten-thousandth.",
          "Qubit count alone is therefore two to four orders of magnitude short for cryptanalysis. And the Caltech array was demonstrated as an array of well-controlled atoms, with imaging and coherence results, not as a processor running two-qubit gates on all 6,100 atoms.",
          "A raw count of qubits tells us about scale of fabrication or trapping. It does not tell us about gate quality, connectivity or error correction."
        ),
        p("The weak points are gate speed (slower than superconducting circuits, as a rough typical statement), the loss of atoms during a run and the need to reload the array, and the engineering of running many lasers precisely. Whether these can be overcome at the scale of hundreds of thousands of atoms is an open question."),
      ],
    },
    {
      id: "spins",
      heading: "Spin qubits in silicon",
      blocks: [
        p("A spin qubit stores information in the spin of a single electron (or the nuclear spin of an atom) trapped in a tiny region of a semiconductor, called a quantum dot. The two spin states, up and down, are the two qubit states. Gates come from voltage pulses on electrodes and, in some designs, from microwave or magnetic fields. The qubit is a few tens of nanometres across, orders of magnitude smaller than a superconducting circuit, and the hope is that such devices can be made in the same factories that make conventional transistors."),
        p("The abstract I opened (arXiv 2111.11937) reports a two-qubit silicon device built on Si/SiGe with single- and two-qubit control fidelities ‘exceeding 99%’ and state preparation and readout fidelity over 97%, characterised by gate set tomography and randomised benchmarking. The authors say the combination of these had not previously been shown together and describe silicon spin qubits as a possible leading technology for intermediate-scale processors, which is a forward-looking claim, not a result."),
        callout("Scale of the evidence", "That paper concerns two qubits. Silicon spin work has moved on since, but this is the result I opened, and it should not be read as evidence of a large working machine. The honest summary is: very small qubits and attractive manufacturing, with the hard problems of uniformity and wiring still ahead."),
      ],
    },
    {
      id: "photons",
      heading: "Photonic qubits",
      blocks: [
        p("In photonic quantum computing the qubit is a photon, encoded in something like its polarisation, its path or the time at which it arrives. Photons do not decohere in the way a trapped atom or circuit does, and they work at room temperature, but they barely interact with each other, which makes two-qubit gates hard. The usual answer is to avoid direct gates. A large entangled resource state of photons is prepared in advance, and the computation is carried out by measuring the photons in a pattern that depends on earlier results, a scheme known as measurement-based computing."),
        p("Photon loss is the main enemy. A lost photon is an error that cannot be undone by a gate, and building large entangled states from probabilistic sources and detectors is demanding. Photons are the natural carrier for links between separate machines, which is DiVincenzo’s criteria 6 and 7. I did not open a source on photonic hardware numbers for this lesson, so I give no figures here; for current claims, read the original papers and not only the press releases."),
      ],
    },
    {
      id: "topological",
      heading: "Topological qubits: a claim still being tested",
      blocks: [
        p("A topological qubit would store information not in one fragile object but in a global property of a material, so that local disturbances cannot easily change it. The proposal is built on exotic quasiparticles called Majorana zero modes. If they could be made and controlled, the error rate could be very low even at the hardware level, which would cut the overhead of error correction enormously."),
        p("In February 2025 Microsoft announced a chip powered by what it called topological qubits. I read the APS Physics news piece on this. It states that Nature’s editors noted that the accompanying paper, on interferometric parity measurement in indium arsenide–aluminium hybrid devices, ‘does not show evidence of topological modes’ and provides a platform for manipulating such modes in the future. At the March 2025 APS meeting, Chetan Nayak presented data on an H-shaped device called a tetron."),
        table(
          ["Point", "Status according to that article"],
          [
            ["The tetron device was built and measured", "Established"],
            ["It passed Microsoft’s ‘topological gap protocol’ under some conditions", "Reported by the team"],
            ["A weak bimodal signal in measurements consistent with qubit interference", "Reported; noisy and not clearly visible without processing"],
            ["The modes are topological", "Disputed by critics, and Nature’s editors did not treat the paper as showing it"],
            ["The device is a controllable qubit", "Not established"],
            ["The gap protocol avoids false positives", "Disputed; Microsoft’s own researchers conceded false positives are possible but called them unlikely"],
          ],
          "Summary of the APS Physics report on the March 2025 presentation."
        ),
        p("The fair statement is that this approach is high-risk and high-reward, that real devices were built, and that the central claim, that they host topological qubits, has not been accepted by the community. Treat any later announcement with the same question: what independent evidence shows the modes are topological, and has a qubit been demonstrated with a measured error rate? I have not checked developments after the article I opened."),
      ],
    },
    {
      id: "compare",
      heading: "Putting the platforms side by side",
      blocks: [
        table(
          ["Platform", "Reported figures (opened sources)", "Typical strengths", "Typical challenges"],
          [
            ["Superconducting", "105 qubits; 1.1 µs cycle; best qubit lifetime 119 µs; distance-7 code (Google)", "Fast gates; chip fabrication", "Short coherence; dilution refrigerator; wiring"],
            ["Trapped ions", "56 qubits; 99.843% two-qubit fidelity; arbitrary connectivity (Quantinuum); one-hour single-ion coherence (Tsinghua)", "Highest fidelities; identical qubits; all-to-all connection in a chain", "Slow gates; hard to scale one trap"],
            ["Neutral atoms", "6,100 atoms; 12.6 s coherence (Caltech); 280 physical, 48 logical qubits with error detection (Harvard)", "Large numbers; movable qubits", "Slower gates; atom loss; laser engineering"],
            ["Silicon spins", "Two-qubit Si/SiGe device with control fidelities over 99%", "Tiny; transistor-like manufacturing", "Uniformity; wiring; scale of evidence"],
            ["Photons", "No figures opened here", "Room temperature; networking", "Loss; weak interactions"],
            ["Topological", "Contested; see above", "Possibly low intrinsic error", "Central claim unproven"],
          ],
          "The ‘typical’ columns are general background and were not verified against a source here."
        ),
        p("Notice that the numbers are not comparable. One row gives a qubit count, another a gate fidelity and another a coherence time, because each team reports what it is best at. A fair comparison needs the same quantities for each platform: number of qubits, two-qubit gate fidelity, gate time, coherence, connectivity and measurement fidelity. When a table leaves out some of these for one platform, it usually means they are not flattering."),
      ],
    },
    {
      id: "connectivity",
      heading: "Connectivity and the cost of moving information",
      blocks: [
        p("A two-qubit gate can act only on qubits that physically interact. On a superconducting chip that usually means nearest neighbours on a grid. In a trapped-ion chain, every ion can interact with every other through the shared motion, and the Quantinuum abstract describes arbitrary connectivity. In neutral atoms, moving tweezers can bring any pair together."),
        p("When two qubits that must interact are not neighbours, the compiler inserts SWAP gates to move one of them. In Level 2 we showed that a SWAP is three CNOTs."),
        example(
          "A gate across a grid",
          "On a 10 × 10 grid of qubits, we want a CNOT between two qubits at opposite corners. The Manhattan distance between them is 9 + 9 = 18 steps.",
          "To make them neighbours we must move one qubit 17 steps, using 17 SWAP gates.",
          "Each SWAP is 3 CNOTs, so the overhead is 17 × 3 = 51 extra CNOTs, plus the 1 we wanted.",
          "At two-qubit fidelity 99.843% the chance of the 52 gates all working is 0.99843⁵² ≈ 0.92; at 99% it is 0.99⁵² ≈ 0.59. At 99.9% it is 0.999⁵² ≈ 0.95.",
          "A single long-distance gate on a grid thus uses up more error budget than most of the useful logic. All-to-all connectivity would do it with 1 gate and no overhead, which is one reason ions and movable atoms are attractive for algorithms with irregular wiring."
        ),
        p("The surface code was designed to be friendly to hardware with only nearest-neighbour coupling, which is why it fits superconducting chips. But the best long-range codes, which could use far fewer qubits, require connectivity that a fixed planar chip does not have. This is a real design tension: the code that is easiest to wire is not the one with the lowest overhead."),
      ],
    },
    {
      id: "budget",
      heading: "Fidelity as a budget",
      blocks: [
        p("The most useful way to read hardware numbers is as an error budget. If each gate fails with probability ε and errors are independent, a circuit of n gates runs without any error with probability (1 − ε)ⁿ ≈ e^(−nε). The quantity nε, the expected number of errors, is the one to watch."),
        diagram("fidelity-budget", "Chance of an error-free run against the number of gates for three fidelities. Without error correction, circuit length is capped at about 1/ε."),
        table(
          ["Gate fidelity", "Error ε", "Gates for 50% success (ln 2 / ε)", "Chance of success at 1,000 gates"],
          [
            ["99%", "10⁻²", "69", "4 × 10⁻⁵"],
            ["99.843%", "1.57 × 10⁻³", "441", "0.21"],
            ["99.9%", "10⁻³", "693", "0.37"],
            ["99.99%", "10⁻⁴", "6,931", "0.90"],
          ],
          "Computed directly from (1 − ε)ⁿ."
        ),
        p("A useful rule of thumb follows: without error correction, the largest circuit you can run is of order 1/ε gates. For ε = 10⁻³ that is about a thousand gates. The error budget in the Shor lesson ran about 3 × 10¹⁰ code cycles over thousands of logical qubits and needed a logical error near 6 × 10⁻¹⁵ per qubit per cycle. No physical gate will reach that, so error correction is the only route, and the job of hardware is to push ε low enough that the correction is affordable."),
        example(
          "Why raising fidelity pays off so strongly",
          "From the previous lesson, the error suppression factor Λ is roughly the threshold divided by the physical error rate. Take a threshold of about 1% as an approximate figure.",
          "At ε = 10⁻³ the ratio is 10, and a distance-27 patch reaches about 10⁻¹² per cycle with 1,457 qubits.",
          "At ε = 5 × 10⁻³ the ratio is 2, and reaching the same target needs a distance near 69 and 9,521 qubits (from our extrapolation at Λ = 2).",
          "A fivefold improvement in physical error therefore cuts the qubits per logical qubit by a factor of 6.5. Improving fidelity and adding qubits are not independent: the better the qubit, the fewer of them you need.",
          "The 1% threshold and the ratio rule are rough guides, as noted in the previous lesson."
        ),
      ],
    },
    {
      id: "readout",
      heading: "Measurement and reset: the forgotten half of the budget",
      blocks: [
        p("Discussion of hardware focuses on gates, but error correction measures qubits constantly. Every cycle of the surface code measures every check qubit and resets it for the next round. So the quality of measurement and reset, and how fast they are, set the cycle time and add to the error budget just as gates do."),
        example(
          "Measurement errors per cycle (illustrative)",
          "A distance-7 patch has 48 measure qubits. Suppose, purely for illustration, each measurement is wrong with probability 0.5%.",
          "Expected wrong results per cycle: 48 × 0.005 = 0.24. The chance that at least one is wrong is 1 − 0.995⁴⁸ = 0.21.",
          "So on about a fifth of cycles, at least one check reads wrongly. The decoder copes because a wrong reading shows up as a flip that appears for one cycle and disappears, unlike a real data error, which persists. That is why decoding works in space and time together.",
          "The 0.5% figure is an assumption to show the effect. Real readout errors differ by platform and device, and the sources opened for this lesson report them only partly."
        ),
        p("Speed matters too. In the Google experiment the whole cycle, including gates, measurement and reset, takes 1.1 µs. A platform whose measurement alone takes much longer than that cannot run a surface code at the same rate, which feeds straight into the total run time of an algorithm. In the Shor lesson, an 8-hour run assumed a 1 µs cycle; a machine whose cycle is 1,000 times slower would need about 8,000 hours, roughly 333 days, for the same computation, if everything else were equal. That is a hypothetical to show the scaling and not a claim about any particular platform."),
      ],
    },
    {
      id: "links",
      heading: "Linking machines with photons",
      blocks: [
        p("DiVincenzo’s criteria 6 and 7 anticipate a future in which separate quantum processors are connected. Photons are the natural carrier: a matter qubit emits a photon entangled with it, the photon travels to another site, and the entanglement is passed on. Linking modules could let a machine grow beyond what one chip, one trap or one refrigerator can hold, and it is also the basis of quantum networks."),
        p("The enemy is loss. A photon sent through optical fibre has some probability of being absorbed on the way, and since quantum states cannot be amplified (no-cloning), a lost photon cannot be repaired by a repeater in the classical way."),
        example(
          "Fibre loss, with a typical attenuation figure",
          "Assume about 0.2 dB of loss per kilometre, a commonly quoted figure for telecom fibre that I have not checked against a source here.",
          "10 km gives 2 dB, a transmission of 10^(−0.2) = 0.63.",
          "50 km gives 10 dB, a transmission of 10^(−1) = 0.10.",
          "100 km gives 20 dB, a transmission of 10^(−2) = 0.01.",
          "So over 100 km only about one photon in a hundred survives. For networks this means that long links need quantum repeaters, a topic of the networking lesson. Within a single lab or building, the loss is small and modular machines look much more practical."
        ),
      ],
    },
    {
      id: "scale-gap",
      heading: "The gap between today and a useful machine",
      blocks: [
        p("Putting the sourced numbers next to the algorithm estimates shows what remains to be done."),
        table(
          ["Dimension", "Reported today (opened sources)", "Estimated need for RSA-2048 (Gidney 2025)", "Gap"],
          [
            ["Qubits in the largest chips or arrays", "105 (Google chip); 6,100 atoms in a tweezer array (Caltech)", "under 1,000,000", "About 160× to 9,500×"],
            ["Logical qubit quality", "Distance 7, about 0.14% error per cycle (Google)", "About 10⁻¹⁵ per cycle (our budget)", "About 12 orders of magnitude"],
            ["Error suppression Λ", "2.14 (Google)", "About 10 assumed", "Needs ~5× improvement"],
            ["Logical qubits in a processor", "Up to 48 with error detection (Harvard)", "Thousands", "Roughly 100×"],
            ["Run time", "Experiments of seconds", "Under a week", "A whole regime of stability"],
          ],
          "Rough orders of magnitude from the numbers quoted in this and earlier lessons. The Λ assumption is our reading of the 10⁻³ error rate and ~1% threshold."
        ),
        example(
          "Computing the gaps",
          "Qubits: 1,000,000 / 6,100 = 164 and 1,000,000 / 105 = 9,524, giving the range 160× to 9,500×.",
          "Logical error: from 1.43 × 10⁻³ to 5.6 × 10⁻¹⁵ is a factor of 2.6 × 10¹¹, which is a bit over 11 orders of magnitude. I say ‘about 12’ in the table as a round figure.",
          "Λ: 10 / 2.14 = 4.7, so about a 5× improvement.",
          "Logical qubits: ‘thousands’ over 48 is at least about 100×, taking 5,000 as a representative number; the exact ratio depends on the algorithm and design."
        ),
        p("These gaps differ in character. Raw qubit count has grown quickly over the last decade. The improvements in Λ and error rates move more slowly, because they depend on materials and control, and they have the larger effect on the qubit bill, as the previous section showed. A sensible reader asks which of these dimensions a news item moves, and by how much."),
      ],
    },
    {
      id: "reading",
      heading: "How to read a hardware announcement",
      blocks: [
        p("Hardware news is a mixture of real progress and favourable framing. A checklist helps."),
        ol(
          "Are the qubits physical or logical? A ‘1,000-qubit’ machine is not a 1,000-logical-qubit machine. A logical qubit takes hundreds to thousands of physical ones.",
          "What is the two-qubit gate fidelity, and how was it measured? Randomised benchmarking numbers can be better than the error in a real circuit.",
          "Is the error correction real? Look for the words ‘error detection’, ‘post-selection’ or ‘discarded runs’. Detecting and discarding is weaker than correcting.",
          "Is there a trend? One data point at one size says little. The Google result is persuasive because the logical error fell at each step in distance, 3 to 5 to 7.",
          "What was the task? Random circuit sampling is a benchmark for showing that a device is hard to simulate. It does not itself solve a useful problem.",
          "What is the connectivity, and how many SWAPs would a real algorithm need?",
          "Has it been checked independently, and is there a paper? Press releases are not data."
        ),
        callout("A test for any claim of ‘quantum advantage’", "Ask: advantage in what, over which classical method, by how much, and could better classical algorithms close the gap? The sampling experiments are the clearest cases, and even those are sometimes narrowed by new classical simulation methods."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["More qubits always means a more powerful computer", "Gate error, connectivity and coherence matter as much. 56 qubits at high fidelity can beat 1,000 noisy ones for some tasks."],
            ["Longest coherence wins", "Coherence relative to gate time is what counts, and error per gate is what finally limits circuits."],
            ["Quantum computers need cold because the qubits are cold", "Superconducting qubits need cold because thermal energy would otherwise excite them. Ions and atoms are laser-cooled, and photons work at room temperature."],
            ["One platform will clearly win", "Each platform trades speed, accuracy, connectivity and scale. The leader may differ by task, and several may coexist."],
            ["The topological qubit has been built", "A device has been built and measured; whether it hosts topological qubits is disputed in the source I opened."],
            ["Neutral atoms and ions are the same thing", "Ions are charged and trapped in electric fields. Neutral atoms are held by light. The gates and scaling limits differ."],
            ["A high qubit count in a table is directly comparable across companies", "Different papers report different quantities. Compare the same quantity."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["A qubit has coherence time 200 µs and a gate takes 40 ns. How many gates fit in the coherence time?", "200 µs / 40 ns = 200,000 ns / 40 ns = 5,000."],
          ["Compute the Boltzmann factor for a 6 GHz qubit at 20 mK. Use h/k = 4.8 × 10⁻¹¹ K·s.", "hf/k = 4.8 × 10⁻¹¹ × 6 × 10⁹ = 0.288 K. The factor is exp(−0.288/0.02) = exp(−14.4) ≈ 5.6 × 10⁻⁷."],
          ["Why is the same qubit at 1 K unusable?", "exp(−0.288/1) = 0.75, so the excited state is populated about three-quarters as often as the ground state."],
          ["A device has two-qubit fidelity 99.5%. About how many gates before the chance of an error-free run drops to 50%?", "ε = 0.005, so n = ln 2 / ε ≈ 0.693/0.005 ≈ 139 (more precisely ln 0.5 / ln 0.995 = 138)."],
          ["On a 6 × 6 grid, two qubits sit in opposite corners. How many SWAPs and extra CNOTs are needed for a CNOT between them?", "Distance 5 + 5 = 10 steps, so 9 SWAPs, which is 27 CNOTs, plus the 1 gate you wanted."],
          ["Why did Caltech’s 6,100 atoms not mean a 6,100-qubit computer?", "The abstract reports trapping, imaging survival and coherence. It does not report running error-corrected computation or two-qubit gates on all of them."],
          ["Which DiVincenzo criteria relate to networking separate quantum computers?", "Criteria 6 and 7: converting between stationary and flying qubits, and transmitting flying qubits between locations."],
          ["What did the Harvard abstract say its logical-qubit advantage was measured with?", "With error detection. That is weaker than full error correction, since detected errors are discarded."],
          ["If Λ rises from 2.14 to 4 and the target logical error stays 10⁻¹², how does the qubit count per logical qubit change in our extrapolation?", "From 7,937 at d = 63 to 3,041 at d = 39, a reduction by about 2.6 times."],
          ["Give two reasons a spin qubit in silicon might scale well, and one reason to be cautious.", "It is tiny and might use transistor manufacturing. Caution: the source I opened covers only two qubits, and uniformity and wiring are unsolved at scale."]
        ),
      ],
    },
  ],
  refs: [
    { title: "The Physical Implementation of Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0002077", publisher: "arXiv quant-ph/0002077, D. P. DiVincenzo, 2000", note: "Opened. The seven criteria, quoted from the paper." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv 2408.13687, Google Quantum AI, 2024", note: "Opened. Chip size, cycle time, lifetimes, distance-7 code." },
    { title: "The computational power of random quantum circuits in arbitrary geometries", url: "https://arxiv.org/abs/2406.02501", publisher: "arXiv 2406.02501, Quantinuum", note: "Abstract opened. 56 qubits, about 99.843% two-qubit fidelity, arbitrary connectivity." },
    { title: "A tweezer array with 6100 highly coherent atomic qubits", url: "https://arxiv.org/abs/2403.12021", publisher: "arXiv 2403.12021, Caltech", note: "Abstract opened. Over 6,100 atoms, 12.6 s coherence, 99.98952% imaging survival." },
    { title: "Logical quantum processor based on reconfigurable atom arrays", url: "https://arxiv.org/abs/2312.03982", publisher: "arXiv 2312.03982, Bluvstein et al., 2023", note: "Abstract opened. Up to 280 physical and 48 logical qubits, with error detection." },
    { title: "Quantum logic with spin qubits crossing the surface code threshold", url: "https://arxiv.org/abs/2111.11937", publisher: "arXiv 2111.11937, Xue et al., Nature 2022", note: "Abstract opened. Si/SiGe two-qubit device with control fidelities exceeding 99%." },
    { title: "Single ion-qubit exceeding one hour coherence time", url: "https://arxiv.org/abs/2008.00251", publisher: "arXiv 2008.00251, Wang et al.", note: "Opened. ¹⁷¹Yb⁺ single ion, coherence over one hour." },
    { title: "Microsoft’s topological qubit claim (APS Physics news)", url: "https://physics.aps.org/articles/pdf/10.1103/Physics.18.68", publisher: "APS Physics, 2025", note: "Opened. Source of the established versus disputed summary." },
    { title: "How to factor 2048 bit RSA integers in less than a week with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv 2505.15917, C. Gidney, 2025", note: "Source of the under one million qubit estimate." },
  ],
};
