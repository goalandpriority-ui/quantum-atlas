import type { Person } from "../people";

export const person: Person = {
  slug: "mikhail-lukin",
  name: "Mikhail Lukin",
  nationality: "Not stated in the sources we opened (educated in Moscow, career in the United States)",
  field: "Experimental quantum optics, atomic physics and quantum information",
  affiliations: [
    "Harvard University",
    "Harvard Quantum Initiative in Science and Engineering (co-director)",
    "Harvard-MIT Center for Ultracold Atoms (co-director 2010–2023)",
    "Texas A&M University (PhD 1998)",
    "Moscow Institute of Physics and Technology (MSc 1993)",
    "QuEra Computing (co-founder, per his CV)",
  ],
  era: "experiments",
  shortBio:
    "Harvard physicist whose group turned Rydberg atoms in optical tweezers into programmable simulators and error-corrected logical processors, after early work on light storage and diamond sensors.",
  whyTheyMatter:
    "Neutral atoms held by laser light are one of the main routes to a large quantum computer, and Lukin's name runs through almost every step of that route. He co-wrote the 2000 and 2001 proposals that made strongly interacting Rydberg states the way neutral atoms talk to each other. Seventeen years later his Harvard group, with MIT collaborators, ran a 51-atom Rydberg simulator. By 2023 the same line of work reached 99.5% two-qubit gates and a processor that ran circuits on up to 48 encoded logical qubits. Along the way he also helped found two other fields: storing light in atomic gases, and sensing magnetic fields with single defects in diamond.",
  life: [
    { year: "1993", event: "Earns an MSc, summa cum laude, in applied physics and mathematics at the Moscow Institute of Physics and Technology." },
    { year: "1998", event: "Completes a PhD in physics at Texas A&M University and receives its Distinguished Graduate Research Award." },
    { year: "1998", event: "Starts as a postdoctoral fellow at the Institute for Theoretical Atomic, Molecular and Optical Physics (ITAMP), Harvard-Smithsonian Center for Astrophysics." },
    { year: "2000", event: "Receives the Adolph Lomb Medal of the Optical Society of America. Co-authors the proposal for fast neutral-atom gates using Rydberg interactions (arXiv, April 2000)." },
    { year: "2001", event: "Becomes Assistant Professor of Physics at Harvard. The DLCZ quantum repeater proposal appears in Nature 414." },
    { year: "2004", event: "Promoted to Professor of Physics at Harvard." },
    { year: "2006", event: "Receives the AAAS Newcomb Cleveland Prize and becomes co-director of ITAMP (to 2010)." },
    { year: "2008", event: "His group and collaborators report nanoscale magnetic sensing with a single nitrogen-vacancy spin in diamond (Nature 455)." },
    { year: "2009", event: "Receives the I. I. Rabi Prize of the American Physical Society." },
    { year: "2010", event: "Becomes co-director of the Harvard-MIT Center for Ultracold Atoms, a role he holds until 2023." },
    { year: "2013", event: "Co-founds Quantum Diamond Technologies, according to his CV." },
    { year: "2017", event: "Named George Vasmer Leverett Professor of Physics. The 51-atom Rydberg simulator paper is posted (arXiv:1707.04344)." },
    { year: "2018", event: "Elected to the US National Academy of Sciences and becomes co-director of the Harvard Quantum Initiative in Science and Engineering." },
    { year: "2019", event: "Co-founds QuEra Computing, where his CV lists him as board member and chief scientist." },
    { year: "2023", event: "Named Joshua and Beth Friedman University Professor. The 99.5% parallel-gate paper appears in Nature in October, and the logical quantum processor paper is posted in December." },
    { year: "2025", event: "Group reports continuous operation of a 3,000-qubit array (Nature 646) and a fault-tolerant architecture study with up to 448 atoms (Nature, 10 November 2025)." },
  ],
  story: [
    {
      heading: "Training in Moscow and Texas, career at Harvard",
      paras: [
        "He took a master's degree in applied physics and mathematics at the Moscow Institute of Physics and Technology in 1993, graduating summa cum laude, and a PhD in physics at Texas A&M University in College Station in 1998. Texas A&M gave him its Distinguished Graduate Research Award that year and its Distinguished Former Student Award in 2013. The sources we opened do not give his date or place of birth, and they do not state his nationality, so this profile leaves those out.",
        "Optica's biography describes his early research as work on electromagnetically induced transparency (EIT), the effect where one laser makes an otherwise opaque atomic gas transparent to a second laser. EIT is a story about interference between quantum pathways inside an atom, and about how many atoms can act together as one optical object. Both ideas run through his later work.",
        "From 1998 to 2001 he was a postdoctoral fellow at ITAMP, the Institute for Theoretical Atomic, Molecular and Optical Physics at the Harvard-Smithsonian Center for Astrophysics. In that window he co-authored the light storage experiment, the Rydberg gate proposal, the dipole blockade proposal and the DLCZ repeater proposal, each discussed below, several of them with Ignacio Cirac, Peter Zoller and Lu-Ming Duan. The Optical Society of America gave him the Adolph Lomb Medal in 2000 and made him a Fellow in 2001.",
        "His CV lists him as Assistant Professor of Physics at Harvard from 2001, Professor from 2004, George Vasmer Leverett Professor from 2017, and Joshua and Beth Friedman University Professor from 2023. He co-directed ITAMP (2006–2010) and the Harvard-MIT Center for Ultracold Atoms (2010–2023), chaired the scientific board of the Harvard Quantum Optics Center (2010–2018), and has co-directed the Harvard Quantum Initiative in Science and Engineering since 2018. His major atom-array papers are joint work with the groups of Markus Greiner and Vladan Vuletić.",
        "His group works on two platforms: neutral atoms, first as vapours and ensembles and later as single atoms in optical tweezers, and solid-state defects, especially the nitrogen-vacancy (NV) centre in diamond. He has also co-founded two companies: his CV lists him as co-founder and board member of Quantum Diamond Technologies from 2013, and co-founder, board member and chief scientist of QuEra Computing from 2019. The papers discussed here are peer-reviewed results; statements made by QuEra about its own products are company claims, and this profile does not assess them.",
      ],
    },
    {
      heading: "Stopping light in a warm gas",
      paras: [
        "In December 2000 D. F. Phillips, A. Fleischhauer, A. Mair, R. L. Walsworth and Lukin posted a short paper titled Storage of light in atomic vapor, later published in Physical Review Letters (volume 86). The abstract describes trapping a light pulse inside a vapour of rubidium atoms by reducing its group velocity to zero, holding it for a controlled time, and then releasing it on demand.",
        "The words \u201cstopping light\u201d invite a wrong picture: photons are not frozen in place. Under EIT conditions a strong control laser makes the gas transparent to a weak signal pulse, and the signal travels as a mixed wave that is partly light and partly a collective spin excitation of the atoms. The slower the pulse, the larger the spin share. If the control laser is turned down smoothly to zero, the light share goes to zero and the whole pulse ends up written into what the abstract calls a collective Zeeman coherence: a pattern of tiny superpositions shared across many rubidium atoms. Turning the control laser back on reverses this.",
        "Why should a quantum computing reader care? Photons are the natural carriers of quantum information between distant places, but they cannot be parked. A device that can take a photon's quantum state, hold it in matter, and give it back is a quantum memory, and memories are the core of quantum repeaters. The storage experiment showed that a collective atomic state can play that role, at least for classical pulses in a warm cell. It did not by itself show storage of single photons or of entanglement, and the abstract gives no storage time or efficiency."
      ],
    },
    {
      heading: "Rydberg atoms: a switch that acts at a distance",
      paras: [
        "Neutral atoms make excellent quantum memories because they barely interact. That same quietness makes them hard to entangle. Two ground-state rubidium atoms a few micrometres apart hardly notice each other, so a two-qubit gate between them would be painfully slow. The fix proposed in 2000 by D. Jaksch, J. I. Cirac, P. Zoller, S. L. Rolston, R. Cote and Lukin was to excite atoms briefly into Rydberg states, where the outer electron sits in an orbit with a large principal quantum number n. The abstract of Fast quantum gates for neutral atoms (Physical Review Letters 85, 2208) describes using strong dipole-dipole interactions between Rydberg atoms to make a gate much faster than the atoms' motion in their traps, and includes an analysis of imperfections.",
        "A Rydberg atom is huge by atomic standards, and its interaction with a neighbouring Rydberg atom is correspondingly strong. For two atoms in the same S state, the leading interaction is a van der Waals energy V = C6 / r^6, and textbook atomic physics says C6 grows roughly as n^11. The steep 1/r^6 dependence means the interaction falls sharply with distance: double the spacing and V drops by a factor of 64.",
        "The 2001 paper Dipole blockade and quantum information processing in mesoscopic atomic ensembles, by Lukin, Fleischhauer, Cote, Duan, Jaksch, Cirac and Zoller (Physical Review Letters 87, 037901, posted November 2000), turned this into a general principle. If a laser tries to excite two nearby atoms to the Rydberg state at once, the doubly excited state is shifted in energy by V. When V is larger than the laser's coupling strength, the second excitation is simply off resonance. Only one Rydberg excitation can exist inside a certain radius. The abstract names three uses: making controlled collective spin states, making non-classical light, and building scalable logic gates, with a cold Rydberg gas as the worked example.",
        "The radius inside which the blockade holds is set by comparing V with the laser Rabi frequency Ω. The worked example below checks it against numbers measured in 2017.",
      ],
      worked: {
        title: "Blockade radius from measured numbers",
        steps: [
          "The 2017 51-atom paper reports a nearest-neighbour interaction V = 2π × 24 MHz for rubidium atoms in the 70S state spaced 5.74 μm apart.",
          "From V = C6 / r^6: C6 = 24 MHz × (5.74 μm)^6 ≈ 8.6 × 10^5 MHz·μm^6 (in units where the 2π is carried along).",
          "The blockade radius R_b is where V equals the Rabi frequency. The paper used Ω = 2π × 2 MHz, so R_b = (C6 / 2 MHz)^(1/6) = 5.74 μm × (24/2)^(1/6).",
          "12^(1/6) ≈ 1.51, so R_b ≈ 5.74 × 1.51 ≈ 8.7 μm. The paper quotes R_b = 9 μm, which matches to the precision given.",
          "Check the steepness: at 23 μm, the spacing the paper used as a non-interacting reference, V ≈ 8.6 × 10^5 / 23^6 ≈ 0.006 MHz, about 4,000 times smaller than at 5.74 μm.",
        ],
      },
    },
    {
      heading: "How a blockade becomes a two-qubit gate",
      paras: [
        "The blockade is not yet a gate. A gate needs a phase that depends on the logical state of both qubits. A standard textbook way to get one, in the same family as the 2000 proposal, uses three laser pulses and the fact that a full 2π Rabi cycle multiplies a state by minus one.",
        "Label each atom's qubit states |0⟩ and |1⟩, and let only |1⟩ couple to the Rydberg state |r⟩. First a π pulse on the control atom sends |1⟩ to |r⟩. Second, a 2π pulse on the target atom drives |1⟩ to |r⟩ and back. Third, another π pulse returns the control from |r⟩ to |1⟩. Now follow each input. If the control started in |0⟩, it never left; the target, if in |1⟩, completed its 2π cycle and picked up a factor of minus one. If the control started in |1⟩, it sat in |r⟩ during the second pulse, which blocked the target's excitation, so the target did not get the minus one. Tracking the signs through all four inputs gives a controlled-phase gate up to single-qubit phase corrections.",
        "The exact value of V does not matter, as long as it is much larger than Ω. That makes the gate robust against small changes in atom spacing, which in a tweezer array can vary by fractions of a micrometre from shot to shot. The weakness is time spent in the Rydberg state, which can decay or dephase, and the need for very clean lasers.",
        "Making these gates accurate took many years. The 2023 Nature paper by Evered and colleagues notes that earlier neutral-atom entangling gates had reached fidelities of about 97.5%. Later sections explain how the Harvard group passed 99.5% by replacing the three-pulse sequence with a single, carefully shaped pulse applied to both atoms at once.",
      ],
    },
    {
      heading: "The DLCZ repeater: beating exponential loss",
      paras: [
        "In May 2001 Lu-Ming Duan, Lukin, Cirac and Zoller posted Long-distance quantum communication with atomic ensembles and linear optics, published in Nature 414 (pages 413–418). The proposal is known by the authors' initials, DLCZ.",
        "The problem is stated plainly in the abstract: in photonic channels, losses and decoherence make communication fidelity fall exponentially with the length of the channel. A classical signal can be amplified along the way, but an unknown quantum state cannot be copied, so classical amplifiers are useless. The DLCZ answer has three parts. First, split the long channel into short segments. Second, create entanglement between atomic ensembles at the two ends of each segment, using a weak laser pulse that occasionally scatters one photon and leaves one collective spin excitation behind; detecting that photon after a beam splitter heralds that entanglement now exists, without revealing which ensemble holds the excitation. Third, store the entanglement in the ensembles and join neighbouring segments by entanglement swapping, again with beam splitters and detectors.",
        "The abstract claims that the communication efficiency then scales polynomially, rather than exponentially, with distance, and that the components (atomic ensembles, beam splitters, single-photon detectors with moderate efficiency) fit experimental capabilities of the time. Each segment can be retried until it succeeds while its memory holds earlier successes.",
        "What the proposal did not solve: it assumes memories that hold states long enough for the slowest segment, and linear-optics swapping succeeds only part of the time. Later work has had to address those limits.",
      ],
      worked: {
        title: "Why direct transmission fails over 1,000 km (illustrative)",
        steps: [
          "Assume a fibre loss of 0.2 decibels per kilometre, a round figure used here only for illustration.",
          "Over 1,000 km the loss is 0.2 × 1,000 = 200 dB. Transmission = 10^(-200/10) = 10^-20.",
          "Even with a source emitting 10^10 single photons per second, the expected arrivals are 10^10 × 10^-20 = 10^-10 per second.",
          "That is one photon every 10^10 seconds, about 317 years.",
          "Split the same line into 20 segments of 50 km. Each segment transmits 10^(-0.2 × 50 / 10) = 10^-1 = 10%. Heralding and storage let each segment succeed on its own after about ten tries, and the total time grows polynomially with the number of segments rather than exponentially with distance, which is the scaling claim in the DLCZ abstract.",
        ],
      },
    },
    {
      heading: "A single spin in diamond as a magnetometer",
      paras: [
        "The second platform in Lukin's career is the nitrogen-vacancy centre: a nitrogen atom next to a missing carbon atom in the diamond lattice. The defect carries an electron spin that can be prepared and read out with green laser light, because its fluorescence depends on the spin state, and controlled with microwaves. This works at room temperature.",
        "In 2008 Nature published Nanoscale magnetic sensing with an individual electronic spin in diamond, by J. R. Maze, P. L. Stanwix, J. S. Hodges and others, with Lukin as last author (Nature 455, 644–647). The abstract sets the goal as detecting weak fields with nanometre resolution, so that signals from individual electron or nuclear spins could be sensed. It reports detection of 3 nT fields at kilohertz frequencies after 100 seconds of averaging using an ultra-pure diamond sample, and a sensitivity of 0.5 μT per root hertz for a diamond nanocrystal 30 nm across.",
        "The physics is a quantum interference measurement. Put the spin into a superposition of two states with different magnetic energies. A field B shifts the energy difference, so the superposition's relative phase grows at a rate proportional to B. After a waiting time, a final microwave pulse converts that phase into a population difference that the laser reads out. Longer coherence means more phase per unit field, so the sensitivity improves with purer diamond, which is why the ultra-pure sample beat the nanocrystal.",
        "Sensitivity quoted per root hertz needs care. A figure of 0.5 μT per root hertz means that one second of averaging resolves about 0.5 μT, and averaging for T seconds improves that by the square root of T. The worked example puts numbers on both the target fields and the averaging.",
      ],
      worked: {
        title: "How big is the field of one spin at 10 nm?",
        steps: [
          "A magnetic dipole m produces a field of order B ≈ (μ0 / 4π) × m / r^3, with μ0 / 4π = 10^-7 T·m/A (up to a factor of 2 along the axis).",
          "Electron: m = 9.27 × 10^-24 J/T. At r = 10 nm = 10^-8 m, r^3 = 10^-24 m^3, so B ≈ 10^-7 × 9.27 × 10^-24 / 10^-24 ≈ 0.93 μT. The Maze abstract gives about 1 μT.",
          "Proton: m = 1.41 × 10^-26 J/T, so B ≈ 1.4 nT, or about 2.8 nT on axis. The abstract says a few nanotesla.",
          "Nanocrystal sensitivity 0.5 μT/√Hz after 100 s of averaging: 0.5 / √100 = 0.05 μT = 50 nT. Enough for a single electron spin at 10 nm, not yet for a single proton.",
          "The ultra-pure sample reached 3 nT after 100 s, which is in the proton range, but bulk diamond is harder to bring within 10 nm of a sample. That trade-off between coherence and proximity shaped later NV sensing work.",
        ],
      },
    },
    {
      heading: "Atoms one by one: the 51-atom simulator",
      paras: [
        "The Rydberg proposals of 2000 and 2001 imagined atoms held at fixed positions. Turning that into hardware took most of two decades. The approach that worked was optical tweezers: tightly focused laser beams, each holding at most one atom. Loading is random, so the team used measurement and feedback, in the paper's words, to remove the entropy of probabilistic loading and form defect-free rows.",
        "The paper, Probing many-body dynamics on a 51-atom quantum simulator, by Hannes Bernien and colleagues with Markus Greiner, Vladan Vuletić and Lukin as senior authors (arXiv:1707.04344), used rubidium-87 atoms in a one-dimensional chain. A two-photon laser drive (420 nm and 1013 nm via an intermediate 6P state) coupled the ground state to the 70S Rydberg state. Each atom then acts as a two-level spin: ground or Rydberg. The Rydberg interaction forbids neighbours from both being excited, which defines the physics.",
        "By sweeping the laser detuning slowly from negative to positive, the team prepared ordered crystals of Rydberg excitations. With atoms 5.74 μm apart, every second atom was excited (Z2 order). Closer spacings gave Z3 and Z4 orders, where only every third or fourth atom is excited, because the blockade now reaches further along the chain. The table lists the reported numbers, and the steep scaling of V with spacing is exactly what a 1/r^6 law predicts.",
        "The paper states its limits. For 51 atoms the perfect Z2 pattern appeared in only 0.11% of measured shots (about 0.9% after correcting for detection errors). Detection fidelity was about 93% for the Rydberg state and 98% for the ground state. The coherent window was roughly a microsecond, limited by atomic motion once traps were switched off. This was an analogue simulator of one family of spin models, not a programmable gate-based computer.",
      ],
      table: {
        caption: "Ordered phases in the 2017 Rydberg chain (rubidium-87, 70S state), as reported in arXiv:1707.04344",
        head: ["Order", "Atom spacing", "Nearest-neighbour interaction V / 2π"],
        rows: [
          ["Z2 (every 2nd atom excited)", "5.74 μm", "24 MHz"],
          ["Z3 (every 3rd atom excited)", "3.57 μm", "414.3 MHz"],
          ["Z4 (every 4th atom excited)", "2.87 μm", "1536 MHz"],
          ["Non-interacting reference", "23 μm", "Negligible (used as a control)"],
        ],
      },
    },
    {
      heading: "A surprise: oscillations that refused to thermalise",
      paras: [
        "A second result of the 51-atom paper concerned a sudden quench. The team prepared the Z2 crystal and then abruptly set the detuning to zero. A generic interacting system would be expected to scramble the pattern and look thermal. Instead the chain oscillated between the initial pattern and its complement, with every excited atom becoming unexcited and vice versa, and kept reviving.",
        "The paper reports that the oscillation period was longer than a single atom's Rabi period by a factor of 1.38, and that the revivals decayed on a timescale of about 0.88 μs. A simplified model predicted a frequency of Ω divided by 1.51, which the authors say agrees with experiment only to within about 10%. They describe the slow thermalisation as unexpected and write that the results \u201cchallenge conventional theoretical concepts and so warrant further studies.\u201d",
        "The chain kept a memory of its starting pattern, and the authors left the explanation open. For quantum computing the lesson is practical: a Rydberg array is not just a qubit register; it is a physical system with its own dynamics, and the constraint that neighbours cannot both be excited shapes which states are easy or hard to reach.",
        "The microsecond-scale coherence window meant only a few oscillation cycles were visible. Later papers in the same line moved to individually controlled qubits, where gate fidelity became the central figure of merit.",
      ],
    },
    {
      heading: "Gates past 99.5%",
      paras: [
        "In October 2023 Nature published High-fidelity parallel entangling gates on a neutral-atom quantum computer, by Simon Evered, Dolev Bluvstein and colleagues, with Lukin as corresponding author (Nature 622, 268–272). The paper reports controlled-Z gates on rubidium-87 atoms with a fidelity of 99.5%, applied to up to 60 atoms in parallel, and argues that this exceeds the error threshold of the surface code.",
        "Two changes made the jump from about 97.5%. First, instead of separate pulses on control and target, a single global laser pulse with a smoothly varying phase drives both atoms at once. The phase profile was designed with optimal-control methods, building on a time-optimal scheme proposed by Jandura and Pupillo. Second, the team characterised and reduced error sources: decay from the Rydberg state, unwanted coupling to another Rydberg sublevel, scattering from the intermediate state, and Rydberg dephasing with T2* of about 3 μs, which the paper attributes mainly to laser light-shift fluctuations and atomic temperature. The Rydberg state was 53S, lower than the 70S used in 2017.",
        "The paper reports fidelity in several ways, summarised in the table. The raw Bell-state fidelity was 98.0%, and about 99.4% after correcting for state preparation and measurement errors, which is why benchmarks that factor out those errors give higher numbers. Single-qubit operations were better still, at 99.97%.",
        "The comparison the paper draws is also worth noting. It cites 99.4% for two-qubit gates on a 72-qubit superconducting chip and 99.4–99.6% on a 31-ion chain as state of the art in other platforms at the time. By those figures, the 2023 result put neutral atoms level with other leading platforms on two-qubit fidelity.",
      ],
      table: {
        caption: "Reported fidelities in Evered et al., Nature 622, 268 (2023)",
        head: ["Measurement", "Atoms involved", "Reported value"],
        rows: [
          ["CZ gate, Bell-state method", "Pairs", "99.52(4)%"],
          ["CZ gate, randomized benchmarking (time-optimal)", "20", "99.54(2)%"],
          ["CZ gate, randomized benchmarking (smooth-amplitude)", "20", "99.55(3)%"],
          ["CZ gate, time-optimal, large array", "60", "99.48(2)%"],
          ["CCZ gate, raw GHZ-based fidelity", "21 qubits in parallel", "97.9(2)%"],
          ["Single-qubit gates (Haar-random)", "Array", "99.97%"],
        ],
      },
      worked: {
        title: "What 99.5% buys you: a simple error budget",
        steps: [
          "If each two-qubit gate fails independently with probability p, a circuit of N gates runs without any gate error with probability about (1 − p)^N.",
          "At 99.5% fidelity, p = 0.005. For N = 100: 0.995^100 ≈ 0.61, so about 61% of runs are error-free.",
          "For N = 1,000: 0.995^1000 ≈ 0.0067, under 1%.",
          "At the older 97.5% level, p = 0.025: 0.975^100 ≈ 0.08, about 8%.",
          "Gate time: the paper gives a pulse area ΩT/2π = 1.215 and a Rabi frequency of 2π × 4.6 MHz, so T ≈ 1.215 / 4.6 MHz ≈ 264 ns (our arithmetic).",
        ],
      },
    },
    {
      heading: "Moving atoms: a logical quantum processor",
      paras: [
        "On a chip with fixed wiring a qubit talks only to its neighbours; tweezers can move atoms instead. Lukin's group used this to build what their December 2023 paper calls a logical quantum processor (arXiv:2312.03982, published in Nature with DOI 10.1038/s41586-023-06927-3), with Dolev Bluvstein as first author and collaborators including Markus Greiner, Vladan Vuletić and Michael Gullans.",
        "The abstract describes logical-level control and a zoned design in reconfigurable atom arrays, meaning different regions of the array serve different jobs and atoms are moved between them. The machine used up to 280 physical qubits and offered arbitrary connectivity, fully programmable single-qubit rotations and mid-circuit readout. Because a whole block of atoms can move together and receive the same laser pulse, a gate applied to every physical qubit of one code block and its partner acts as a logical gate in one step. Gates of this kind, called transversal, are attractive because they do not spread a single error within a block.",
        "The abstract lists several results. Scaling the surface code distance from 3 to 7 improved a logical two-qubit gate. Colour-code qubits were prepared with break-even fidelity, and 40 of them were operated together. The team created logical GHZ states fault-tolerantly and ran feedforward entanglement teleportation. Using small three-dimensional [[8,3,2]] codes, they ran sampling circuits with up to 48 logical qubits, 228 logical two-qubit gates and 48 logical CCZ gates, and found that with error detection the encoded circuits beat physical-qubit fidelities in cross-entropy benchmarking.",
        "The phrase with error detection matters. A distance-2 code can detect a single error but not correct it; runs where an error is flagged are discarded. So the 48-logical-qubit result is a demonstration of encoded computation with post-selection, not of a 48-qubit fault-tolerant computer. The authors present it as the start of early error-corrected computation. His CV lists a Physics World Breakthrough of the Year award in 2024.",
      ],
      worked: {
        title: "Counting qubits in the codes used",
        steps: [
          "An [[n, k, d]] code stores k logical qubits in n physical qubits and has distance d. It can detect up to d − 1 errors and correct up to (d − 1)/2, rounded down.",
          "[[8,3,2]]: 8 physical qubits per block, 3 logical. For 48 logical qubits you need 48 / 3 = 16 blocks, so 16 × 8 = 128 physical data qubits. Distance 2 detects one error and corrects none.",
          "Rotated surface code of distance d uses d^2 data qubits and d^2 − 1 measurement qubits. d = 3: 9 + 8 = 17. d = 7: 49 + 48 = 97.",
          "Distance 7 corrects up to 3 errors in a block, against 1 for distance 3. If physical errors are below threshold, logical errors should fall as d rises, which is the improvement the abstract reports from d = 3 to d = 7.",
        ],
      },
    },
    {
      heading: "Keeping the array alive: continuous operation",
      paras: [
        "Atoms in tweezers do not stay forever, and a lost atom is a lost qubit. Without replacement, an experiment must stop and reload once too many are gone, which does not suit long error-corrected algorithms.",
        "In June 2025 the group posted Continuous operation of a coherent 3,000-qubit system (arXiv:2506.20660), by Neng-Chun Chiu, Elias Trapp and colleagues, with Greiner, Vuletić and Lukin as senior authors. It appeared in Nature 646, pages 1075–1080. The abstract describes using two optical-lattice conveyor belts to bring in fresh atoms, reloading 300,000 atoms into tweezers per second and initialising more than 30,000 qubits per second. With this, an array of over 3,000 atoms ran continuously for more than two hours.",
        "With 30,000 initialised qubits per second and 3,000 sites, the system could in principle refresh every site about ten times per second, a large margin since only lost or used atoms need replacing.",
        "Continuous reloading connects directly to error correction. Measurement qubits in a code are reused every round and must be reset; atoms that are lost must be replaced; and fresh, cold atoms remove entropy from the system. The 2025 architecture paper treats entropy removal as a design principle.",
      ],
    },
    {
      heading: "Toward a fault-tolerant architecture",
      paras: [
        "On 10 November 2025 Nature published A fault-tolerant neutral-atom architecture for universal quantum computation (Nature 649, DOI 10.1038/s41586-025-09848-5), with Dolev Bluvstein and Alexandra Geim among the lead authors and Lukin as senior author. The abstract frames the open question as identifying which physical principles a fault-tolerant machine needs and how to combine them efficiently. The experiment used reconfigurable arrays of up to 448 neutral atoms.",
        "Four results stand out in the abstract. First, repeated rounds of surface-code error correction suppressed errors with 2.14(13)× below-threshold performance in a four-round circuit, helped by detecting atom loss and by a machine-learning decoder. Second, the team studied logical entanglement made both by transversal gates and by lattice surgery, the two main ways of joining logical qubits. Third, using transversal teleportation with three-dimensional [[15,1,3]] codes, they synthesised arbitrary rotation angles with logarithmic overhead, which is the ingredient that makes a gate set universal. Fourth, reusing qubits mid-circuit raised calibration rates by two orders of magnitude and allowed deep circuits with dozens of logical qubits and hundreds of logical teleportations on [[7,1,3]] and [[16,6,4]] codes, while keeping the internal entropy constant.",
        "The factor 2.14 is a suppression ratio. In the usual convention, it is how much the logical error falls when the surface-code distance grows by two (for example from 3 to 5). If the ratio held as the code grew, two more steps would reduce errors by about 2.14^2 ≈ 4.6 and three more by about 9.8. That is the behaviour that makes error correction worthwhile, though extrapolation is not a measurement.",
        "The table compares the codes mentioned across the 2023 and 2025 papers. High-rate codes like [[16,6,4]] store more logical qubits per atom, at the price of more complex checks.",
      ],
      table: {
        caption: "Codes named in the 2023 and 2025 Nature papers, with their encoding rate k/n (our arithmetic)",
        head: ["Code [[n,k,d]]", "Paper", "Logical per physical (k/n)", "Role described"],
        rows: [
          ["[[8,3,2]]", "2023 logical processor", "0.375", "Error-detected sampling, up to 48 logical qubits"],
          ["Surface code, d = 3 to 7", "2023 and 2025", "1 logical per block", "Logical gates and repeated correction"],
          ["[[7,1,3]]", "2025 architecture", "0.143", "Deep circuits with logical teleportation"],
          ["[[15,1,3]]", "2025 architecture", "0.067", "Transversal teleportation for arbitrary angles"],
          ["[[16,6,4]]", "2025 architecture", "0.375", "High-rate encoding in deep circuits"],
        ],
      },
    },
    {
      heading: "Limits, open problems and where things stand",
      paras: [
        "As of December 2026, the sources opened for this profile describe components of a fault-tolerant neutral-atom computer demonstrated separately or in combination, not a machine that runs a useful algorithm with full error correction at scale. The 2025 architecture paper itself presents its results as foundations and design principles.",
        "The 48-logical-qubit circuits relied on error detection with discarded runs, which does not scale to long computations. The 2025 surface-code result is 2.14 times below threshold over four rounds, a clear sign of the right behaviour but a modest margin. The 2023 gate paper lists Rydberg decay and dephasing as remaining error sources. A single 2023 gate took roughly 264 ns by our arithmetic, and the overall clock speed of an error-corrected neutral-atom machine is a question the opened papers do not settle.",
        "Because Lukin co-founded QuEra Computing, readers should keep company statements separate from papers: any roadmap or performance figure from QuEra is the company's claim, and this profile makes no statement about commercial performance.",
        "The arc itself is clear: a blockade mechanism proposed in 2000 and 2001 now underlies logical-level experiments on arrays of hundreds of atoms.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Rydberg gates and the dipole blockade",
      year: "2000–2001",
      description:
        "With Jaksch, Cirac, Zoller, Rolston, Cote, Fleischhauer and Duan, Lukin co-authored the two proposals that made Rydberg interactions the entangling mechanism for neutral atoms. The first proposed fast two-qubit gates from dipole-dipole forces between Rydberg atoms; the second introduced the dipole blockade, where one Rydberg excitation prevents others nearby, and named gates, collective spin states and non-classical light as uses. Today's tweezer-array processors rely on this mechanism.",
    },
    {
      title: "Storage of light in atomic vapour",
      year: "2000",
      description:
        "With D. F. Phillips, R. L. Walsworth and co-authors, Lukin showed that a light pulse can be brought to a halt in warm rubidium vapour by reducing its group velocity to zero, held as a collective spin coherence of the atoms, and released on demand. This established atomic ensembles as candidate quantum memories, a building block for repeaters and networks, although the original experiment used classical pulses.",
    },
    {
      title: "The DLCZ quantum repeater",
      year: "2001",
      description:
        "Duan, Lukin, Cirac and Zoller proposed a repeater built from atomic ensembles, beam splitters and moderately efficient single-photon detectors. Heralded entanglement in short segments, stored in the ensembles and joined by entanglement swapping, turns the exponential loss of direct transmission into polynomial scaling with distance. The paper set out a complete design for ensemble-based quantum networks.",
    },
    {
      title: "Single-spin magnetometry in diamond",
      year: "2008",
      description:
        "Maze, Lukin and collaborators used one nitrogen-vacancy electron spin at room temperature as a magnetic sensor. They detected 3 nT fields after 100 seconds of averaging in ultra-pure diamond and reached 0.5 μT per root hertz in a 30 nm nanocrystal. The stated aim was nanoscale sensing of single electron and nuclear spins.",
    },
    {
      title: "Programmable Rydberg atom-array simulators",
      year: "2017",
      description:
        "With Greiner, Vuletić and their teams, Lukin's group assembled defect-free chains of up to 51 rubidium atoms in optical tweezers and drove them into Rydberg-blockaded crystalline phases (Z2, Z3, Z4). A quench revealed long-lived oscillations instead of fast thermalisation, which the authors called unexpected and in need of further study.",
    },
    {
      title: "High-fidelity parallel gates and logical processors",
      year: "2023–2025",
      description:
        "The group reported 99.5% controlled-Z gates on up to 60 atoms in parallel, then a zoned processor that moved atoms to run logical circuits on up to 48 error-detected logical qubits. In 2025 it reported continuous operation of a 3,000-atom array for over two hours and a 448-atom study of fault-tolerant architecture with below-threshold surface-code performance.",
    },
  ],
  honors: [
    { year: "2000", name: "Adolph Lomb Medal, Optical Society of America" },
    { year: "2001", name: "Fellow, Optical Society of America" },
    { year: "2002", name: "David and Lucile Packard Fellowship" },
    { year: "2002", name: "NSF CAREER Award" },
    { year: "2003", name: "Alfred P. Sloan Fellowship" },
    { year: "2006", name: "AAAS Newcomb Cleveland Prize" },
    { year: "2009", name: "I. I. Rabi Prize, American Physical Society" },
    { year: "2011", name: "Fellow, American Physical Society" },
    { year: "2013", name: "Fellow, American Association for the Advancement of Science" },
    { year: "2015", name: "Julius Springer Prize for Applied Physics" },
    { year: "2017", name: "Willis Lamb Award for Quantum Optics and Laser Science" },
    { year: "2018", name: "Member, US National Academy of Sciences" },
    { year: "2020", name: "George Gamow Award" },
    { year: "2021", name: "Charles Hard Townes Award, Optical Society of America" },
    { year: "2022", name: "Norman F. Ramsey Prize, American Physical Society" },
    { year: "2022", name: "International Quantum Award" },
    { year: "2023", name: "Falling Walls Breakthrough of the Year in Physical Sciences" },
    { year: "2024", name: "Physics World Breakthrough of the Year" },
  ],
  publications: [
    {
      title: "Fast quantum gates for neutral atoms (with D. Jaksch, J. I. Cirac, P. Zoller, S. L. Rolston, R. Cote)",
      year: "2000",
      venue: "Physical Review Letters 85, 2208",
      url: "https://arxiv.org/abs/quant-ph/0004038",
    },
    {
      title: "Dipole blockade and quantum information processing in mesoscopic atomic ensembles",
      year: "2000",
      venue: "Physical Review Letters 87, 037901 (preprint November 2000)",
      url: "https://arxiv.org/abs/quant-ph/0011028",
    },
    {
      title: "Storage of light in atomic vapor (D. F. Phillips et al.)",
      year: "2000",
      venue: "Physical Review Letters 86, 783 (preprint December 2000)",
      url: "https://arxiv.org/abs/quant-ph/0012138",
    },
    {
      title: "Long-distance quantum communication with atomic ensembles and linear optics (L.-M. Duan et al.)",
      year: "2001",
      venue: "Nature 414, 413–418",
      url: "https://arxiv.org/abs/quant-ph/0105105",
    },
    {
      title: "Nanoscale magnetic sensing with an individual electronic spin in diamond (J. R. Maze et al.)",
      year: "2008",
      venue: "Nature 455, 644–647",
      url: "https://www.doi.org/10.1038/NATURE07279",
    },
    {
      title: "Probing many-body dynamics on a 51-atom quantum simulator (H. Bernien et al.)",
      year: "2017",
      venue: "arXiv:1707.04344",
      url: "https://ar5iv.arxiv.org/html/1707.04344",
    },
    {
      title: "High-fidelity parallel entangling gates on a neutral-atom quantum computer (S. J. Evered et al.)",
      year: "2023",
      venue: "Nature 622, 268–272",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10567572/",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays (D. Bluvstein et al.)",
      year: "2023",
      venue: "Nature (DOI 10.1038/s41586-023-06927-3)",
      url: "https://arxiv.org/abs/2312.03982v1",
    },
  ],
  legacy: [
    "The clearest legacy is a hardware platform. Rydberg-blockade gates between atoms in movable tweezers, proposed in part by Lukin in 2000 and 2001, are now one of the main approaches to large quantum processors. His group's papers set several of the reference points for that approach: 51 atoms in 2017, 99.5% parallel gates in 2023, 48 error-detected logical qubits in 2023, and continuous operation of more than 3,000 atoms in 2025.",
    "A second legacy is the idea that qubits should move. Fixed-layout chips connect each qubit to a few neighbours. The zoned, shuttling design of the 2023 logical processor showed that moving whole code blocks makes transversal logical gates natural and connectivity arbitrary. The 2025 architecture paper builds on that to treat entropy removal, teleportation and qubit reuse as design principles for a fault-tolerant machine.",
    "In quantum networks, the DLCZ proposal and the light-storage experiment gave the field a concrete design for repeaters and memories built from atomic ensembles. Much later work on network nodes, by many groups, started from the problem as those papers framed it: lossy channels, heralded entanglement, and memories that wait for success."
  ],
  misconceptions: [
    {
      myth: "In 2023 Lukin's group built a fault-tolerant quantum computer with 48 logical qubits.",
      fact: "The 48-logical-qubit circuits used [[8,3,2]] codes of distance 2, which detect a single error but cannot correct it. Runs with a detected error were discarded. The paper presents this as early error-corrected computation, not a fault-tolerant 48-qubit machine.",
    },
    {
      myth: "The Rydberg blockade needs atoms to touch or collide.",
      fact: "Atoms in the 2017 experiment sat 5.74 μm apart, thousands of atomic radii. The blockade comes from a long-range van der Waals interaction between Rydberg states, strong enough at that distance to shift a double excitation off resonance.",
    },
    {
      myth: "The 51-atom simulator was a 51-qubit universal quantum computer.",
      fact: "It was an analogue simulator. All atoms received the same laser drive, the coherent window was about one microsecond, and the experiment explored one family of spin models rather than running arbitrary gate sequences.",
    },
    {
      myth: "Lukin invented Rydberg quantum computing on his own.",
      fact: "The 2000 gate proposal had six authors, with D. Jaksch first, and the 2001 blockade paper had seven, with Lukin first. Cirac and Zoller co-authored both. The later experiments were led jointly with Markus Greiner and Vladan Vuletić.",
    },
  ],
  faq: [
    {
      q: "What is Mikhail Lukin best known for?",
      a: "He is best known for neutral-atom quantum computing based on Rydberg interactions. He co-authored the 2000 and 2001 proposals for Rydberg gates and the dipole blockade, and his Harvard group, with MIT collaborators, later built a 51-atom Rydberg simulator (2017), reached 99.5% parallel two-qubit gates (2023), ran circuits on up to 48 error-detected logical qubits (2023) and studied a fault-tolerant architecture with up to 448 atoms (2025). He is also known for storing light in atomic vapour and for single-spin magnetic sensing in diamond.",
    },
    {
      q: "Where did Lukin study and where has he worked?",
      a: "According to his CV, he earned an MSc in applied physics and mathematics at the Moscow Institute of Physics and Technology in 1993 and a PhD in physics at Texas A&M University in 1998. He was then a postdoctoral fellow at ITAMP at the Harvard-Smithsonian Center for Astrophysics from 1998 to 2001 and joined the Harvard physics faculty in 2001. He became a full professor in 2004 and a University Professor in 2023.",
    },
    {
      q: "What is his nationality?",
      a: "The sources we opened, including his Harvard CV and Optica's biography, do not state his nationality, date of birth or birthplace, so we do not give them. What the sources do show is the shape of his career: a master's degree in Moscow in 1993, a PhD in Texas in 1998, and every academic position since then at Harvard University in the United States.",
    },
    {
      q: "What is the Rydberg blockade, in one paragraph?",
      a: "A Rydberg atom has an electron excited into a very large orbit, which makes it interact strongly with other Rydberg atoms over micrometre distances. If a laser tries to excite two nearby atoms at once, that interaction shifts the doubly excited state out of resonance, so only one of them can be excited. This all-or-nothing behaviour lets one atom's state control whether another can be excited, which is the basis of a two-qubit gate. The blockade radius in the 2017 experiment was about 9 μm.",
    },
    {
      q: "How good are the neutral-atom gates his group reported?",
      a: "The 2023 Nature paper by Evered and colleagues reported controlled-Z gates with 99.5% fidelity on rubidium-87 atoms, applied to up to 60 atoms in parallel, and single-qubit gates at 99.97%. Specific benchmarks ranged from 99.48% on 60 atoms to 99.55% on 20 atoms. The paper notes that earlier neutral-atom gates had reached about 97.5% and argues that 99.5% exceeds the surface-code threshold.",
    },
    {
      q: "Did his group demonstrate error correction below threshold?",
      a: "The November 2025 Nature paper on a fault-tolerant neutral-atom architecture reports repeated surface-code error correction with 2.14(13)× below-threshold performance in a four-round circuit, using up to 448 atoms, atom-loss detection and a machine-learning decoder. That means errors fell as the code grew, the key sign that correction is working. It is a component demonstration, not a full fault-tolerant computer running a useful algorithm.",
    },
    {
      q: "What problem did the 3,000-qubit paper solve?",
      a: "Atoms escape from tweezers over time, and earlier experiments had to stop and reload. The 2025 paper (Nature 646) used two optical-lattice conveyor belts to feed fresh atoms continuously, reloading 300,000 atoms into tweezers per second and initialising over 30,000 qubits per second. That kept an array of more than 3,000 atoms running for more than two hours. Continuous reloading matters for error correction, which needs fresh qubits and must replace losses during long computations.",
    },
    {
      q: "What is his connection to QuEra Computing?",
      a: "His Harvard CV lists him as a co-founder, board member and chief scientist of QuEra Computing since 2019, and as co-founder and board member of Quantum Diamond Technologies since 2013. This profile describes his peer-reviewed academic work. Statements by QuEra about its own machines or plans are the company's claims, and we have not assessed them here.",
    },
  ],
  related: [
    { label: "Rydberg blockade", href: "/dictionary/rydberg-blockade" },
    { label: "Rydberg state", href: "/dictionary/rydberg-state" },
    { label: "Neutral-atom qubit", href: "/dictionary/neutral-atom-qubit" },
    { label: "Optical tweezers", href: "/dictionary/optical-tweezers" },
    { label: "Atom rearrangement", href: "/dictionary/atom-rearrangement" },
    { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Quantum memory", href: "/dictionary/quantum-memory" },
    { label: "Quantum sensing", href: "/dictionary/quantum-sensing" },
    { label: "Logical qubit", href: "/dictionary/logical-qubit" },
    { label: "Surface code", href: "/dictionary/surface-code" },
  ],
  relatedPeople: ["ignacio-cirac", "peter-zoller", "serge-haroche", "david-wineland", "john-preskill"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Mikhail D. Lukin, curriculum vitae (Harvard Department of Physics)",
      url: "https://www.physics.harvard.edu/resource/lukin-cv",
      note: "Education (MIPT 1993, Texas A&M 1998), all academic positions and dates, honours with years, centre leadership roles and company roles at QuEra and Quantum Diamond Technologies. No birth date, birthplace or nationality is stated.",
    },
    {
      title: "Fast quantum gates for neutral atoms (arXiv:quant-ph/0004038)",
      url: "https://arxiv.org/abs/quant-ph/0004038",
      note: "Author list, April 2000 submission, DOI to Physical Review Letters 85, 2208, and the abstract's proposal of fast gates from Rydberg dipole-dipole interactions.",
    },
    {
      title: "Dipole blockade and quantum information processing in mesoscopic atomic ensembles (arXiv:quant-ph/0011028)",
      url: "https://arxiv.org/abs/quant-ph/0011028",
      note: "Seven-author list with Lukin first, November 2000 submission, DOI to Physical Review Letters 87, 037901, and the three applications of the blockade named in the abstract.",
    },
    {
      title: "Storage of light in atomic vapor (arXiv:quant-ph/0012138)",
      url: "https://arxiv.org/abs/quant-ph/0012138",
      note: "Authors, December 2000 submission, DOI to Physical Review Letters 86, 783, and the abstract's description of stopping a pulse in rubidium vapour and mapping it into a collective Zeeman coherence.",
    },
    {
      title: "Long-distance quantum communication with atomic ensembles and linear optics (arXiv:quant-ph/0105105)",
      url: "https://arxiv.org/abs/quant-ph/0105105",
      note: "Authors, May 2001 submission, journal reference Nature 414, 413–418, and the abstract's claim of polynomial rather than exponential scaling with distance.",
    },
    {
      title: "Nanoscale magnetic sensing with an individual electronic spin in diamond (Nature, via DOI)",
      url: "https://www.doi.org/10.1038/NATURE07279",
      note: "Abstract figures: 3 nT after 100 s in ultra-pure diamond, 0.5 μT per root hertz in a 30 nm nanocrystal, and field scales of about 1 μT (electron) and a few nT (proton) at 10 nm.",
    },
    {
      title: "Probing many-body dynamics on a 51-atom quantum simulator (arXiv:1707.04344, ar5iv HTML)",
      url: "https://ar5iv.arxiv.org/html/1707.04344",
      note: "Full text: atom numbers, 70S Rydberg state, spacings and interaction strengths for Z2, Z3 and Z4 orders, 9 μm blockade radius, detection fidelities, the 0.11% raw Z2 probability and the quench oscillation results and caveats.",
    },
    {
      title: "High-fidelity parallel entangling gates on a neutral-atom quantum computer (Nature 622, PubMed Central)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10567572/",
      note: "Full text: 99.5% CZ fidelities by method and atom count, 60-atom parallel operation, 53S Rydberg state, pulse area and Rabi frequency, error sources, prior 97.5% figure and cross-platform comparisons.",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays (arXiv:2312.03982)",
      url: "https://arxiv.org/abs/2312.03982v1",
      note: "Author list and abstract: 280 physical qubits, zoned architecture, surface code d = 3 to 7, 40 colour-code qubits, 48 logical qubits in [[8,3,2]] codes with 228 two-qubit and 48 CCZ logical gates, and the role of error detection.",
    },
    {
      title: "Mikhail Lukin, biography (Optica History)",
      url: "https://www.optica.org/History/Biographies/bios/Mikhail_Lukin",
      note: "Confirms MSc in Moscow and PhD at Texas A&M, early research on electromagnetically induced transparency, single-photon nonlinear optics, current research areas and Optica honours. No birth date or nationality is given.",
    },
    {
      title: "Continuous operation of a coherent 3,000-qubit system (arXiv:2506.20660)",
      url: "https://arxiv.org/abs/2506.20660",
      note: "Authors, June 2025 submission, journal reference Nature 646, 1075–1080, and abstract numbers: two conveyor belts, 300,000 atoms per second, over 30,000 qubits per second, over 3,000 atoms, over two hours.",
    },
    {
      title: "A fault-tolerant neutral-atom architecture for universal quantum computation (NIST publication record)",
      url: "https://www.nist.gov/publications/fault-tolerant-neutral-atom-architecture-universal-quantum-computation",
      note: "Authors, Nature volume 649, publication date 10 November 2025, DOI, and abstract details: up to 448 atoms, 2.14(13)× below threshold, [[15,1,3]], [[7,1,3]] and [[16,6,4]] codes, and qubit reuse.",
    },
  ],
};
