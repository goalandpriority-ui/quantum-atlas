import type { Person } from "../people";

export const person: Person = {
  slug: "daniel-loss",
  name: "Daniel Loss",
  born: "1958",
  birthplace: "Winterthur, Switzerland",
  nationality: "Swiss",
  field: "Theoretical condensed matter physics: spin qubits in quantum dots, spin coherence, Majorana and topological matter",
  affiliations: [
    "University of Basel (Professor of Theoretical Physics since 1996)",
    "Center for Quantum Computing and Quantum Coherence (QC2), University of Basel (director)",
    "Swiss Nanoscience Institute, University of Basel (co-director)",
    "RIKEN Center for Emergent Matter Science, Japan (honorary position since 2012)",
    "Max Planck Institute of Microstructure Physics, Halle (External Scientific Member since 2021)",
    "Simon Fraser University, Vancouver (1993–1996)",
    "IBM Research, Yorktown, New York (1991–1993)",
    "University of Zurich (studies, PhD and postdoctoral work)",
  ],
  era: "algorithms",
  shortBio:
    "Basel theorist who, with David DiVincenzo, proposed using the spin of one electron in a quantum dot as a qubit, and who later worked on spin decoherence, Majorana and parafermion proposals.",
  whyTheyMatter:
    "In January 1997 Loss and David DiVincenzo posted a paper that turned a semiconductor nanostructure into a qubit design. Each qubit is the spin of one electron held in a quantum dot; a single-qubit gate is a local magnetic field; a two-qubit gate is made by lowering the tunnel barrier between neighbouring dots so the two electrons feel the exchange interaction for a controlled time. That recipe, now called the Loss-DiVincenzo proposal, became the reference design for spin-qubit work in gallium arsenide and silicon. Loss then spent years on the questions the proposal raised: how exchange depends on fields and geometry, how nuclear spins destroy coherence, and which materials work better. Later, with Jelena Klinovaja, he proposed ways to create Majorana states for topological qubits.",
  life: [
    { year: "1958", event: "Born on 25 February in Winterthur, Switzerland, according to the King Faisal Prize biography, which also gives his nationality as Swiss." },
    { year: "1985", event: "After studying theoretical physics in Zurich from 1979 and completing the Diploma in 1983, receives his PhD from the University of Zurich; the King Faisal Prize biography describes the doctorate as being in statistical mechanics. He then stays in Zurich as a postdoctoral researcher until 1989." },
    { year: "1989", event: "Moves to Urbana in the United States as a postdoctoral researcher with A. J. Leggett, staying until 1991." },
    { year: "1991", event: "Joins IBM’s research centre at Yorktown, New York, where he works until 1993." },
    { year: "1993", event: "Becomes an assistant professor, then associate professor, at Simon Fraser University in Vancouver, Canada." },
    { year: "1996", event: "Returns to Switzerland as full professor (Ordinarius) of theoretical physics at the University of Basel." },
    { year: "1997", event: "With David DiVincenzo, posts “Quantum computation with quantum dots” to arXiv on 10 January; it appears in Physical Review A volume 57 in 1998." },
    { year: "1998", event: "With Guido Burkard and DiVincenzo, posts “Coupled quantum dots as quantum gates” on 3 August, a detailed calculation of the exchange coupling between two dots." },
    { year: "2002", event: "With Alexander Khaetskii and Leonid Glazman, posts on 17 January the analysis of how nuclear spins decohere one electron spin in a dot." },
    { year: "2005", event: "Receives the Humboldt Research Prize; the same year Basel’s Center for Quantum Computing and Quantum Coherence (QC2), which he now directs, is established." },
    { year: "2010", event: "Receives the Marcel Benoist Prize, described by the University of Basel as Switzerland’s most prestigious science prize." },
    { year: "2013", event: "With Jelena Klinovaja, Peter Stano and Ali Yazdani, posts on 4 July a proposal for self-tuning topological superconductivity and Majorana states in chains of magnetic moments." },
    { year: "2014", event: "Awarded the Blaise Pascal Medal in Physics of the European Academy of Sciences and elected to the German Academy of Sciences Leopoldina." },
    { year: "2017", event: "Receives the King Faisal Prize in Science (physics), shared with L. Molenkamp, for pioneering the theory of spin dynamics and spin coherence in quantum dots." },
    { year: "2021", event: "Appointed an External Scientific Member of the Max Planck Institute of Microstructure Physics in Halle, announced on 23 July." },
    { year: "2025", event: "Named a Clarivate Citation Laureate in physics together with David DiVincenzo for the Loss-DiVincenzo model; the University of Basel reported it on 26 September." },
  ],
  story: [
    {
      heading: "Zurich: a training in statistical mechanics",
      paras: [
        "Daniel Loss was born in Winterthur on 25 February 1958. The King Faisal Prize biography gives his nationality as Swiss, and almost all of his education took place in one city. He studied theoretical physics at the University of Zurich from 1979, earned the Diploma in 1983 and the PhD in 1985. The prize biography describes the doctorate as a PhD in statistical mechanics, the branch of physics that explains how the behaviour of very many particles, such as heat flow or magnetisation, follows from the rules for single particles.",
        "That choice matters for the rest of the story. Statistical mechanics is the natural language for asking how a small quantum system loses its quantum behaviour when it is coupled to a large environment, and that question runs through Loss’s later work on qubits. The 1997 proposal with DiVincenzo, for example, does not stop at describing ideal gates. It adds a model environment, writes a master equation for the two spins, and estimates how quickly they lose coherence while a gate is running.",
        "After the PhD, Loss stayed in Zurich for four more years as a postdoctoral researcher, from 1985 to 1989, according to both the University of Basel and the King Faisal Prize biography. Neither page names his doctoral supervisor, and we have not found an opened source that does, so this profile leaves that out. The Basel page lists his main research interests today as the quantum theory of condensed matter, with emphasis on spin-dependent and phase-coherent effects in semiconductor nanostructures and molecular magnets, spin qubits, and topological matter such as Majorana states and parafermions.",
      ],
    },
    {
      heading: "Urbana, IBM and Vancouver",
      paras: [
        "In 1989 Loss moved to the United States. The University of Basel’s profile says he spent 1989 to 1991 as a postdoctoral researcher in Urbana with A. J. Leggett, whom the page describes as a Nobel laureate. The 1997 qubit paper, written a few years later, models the environment of each spin with a bath of oscillators and labels the coupling as being of Caldeira-Leggett type.",
        "From 1991 to 1993 Loss worked at IBM’s research centre in New York; the Max Planck Institute in Halle names the site as IBM Yorktown. In 1993 he took an academic post at Simon Fraser University in Vancouver, first as assistant professor and then as associate professor. In 1996 he returned to Switzerland as full professor of theoretical physics at the University of Basel, a position the Max Planck announcement calls Ordinarius, the traditional German-language title for a full chair.",
        "The sources we opened do not describe how the collaboration with David DiVincenzo began or how the quantum dot idea first came up, so we do not tell that story here. What the record does show is timing. The arXiv version of “Quantum computation with quantum dots” was first submitted on 10 January 1997, a few months after Loss arrived in Basel, and revised on 22 July 1997. The DOI attached to it points to Physical Review A, volume 57, page 120, which is the 1998 journal version. This is why some pages date the proposal to 1997 and others to 1998: both are right, for different versions.",
      ],
    },
    {
      heading: "Basel: building a centre and a network",
      paras: [
        "Basel has been Loss’s base for three decades. According to the Max Planck Institute’s 2021 announcement, after arriving he established a centre for quantum science and quantum computing at the university. The Basel Quantum Center’s page states that the Center for Quantum Computing and Quantum Coherence, known as QC2, was set up in 2005 by theoretical and experimental condensed matter groups at the university. It lists Loss and Jelena Klinovaja as its directors, alongside experimental groups such as Dominik Zumbühl’s.",
        "The QC2 page states its long-term goal plainly: to find out whether a scalable quantum computer is possible under realistic physical conditions. Its topics include semiconductors with confined electrons, superconductors, topological materials, light-matter interaction, magnetic insulators and quantum transport. The same page says QC2 works closely with the Swiss National Centre of Competence in Research “Spin Qubits in Silicon”, known as NCCR SPIN, which the University of Basel leads together with IBM Zurich, ETH Zurich and EPFL. Loss is also co-director of the Swiss Nanoscience Institute at Basel, according to his university profile.",
        "His links reach beyond Switzerland. Since 2012 he has held an honorary position at the RIKEN Center for Emergent Matter Science in Japan, and on 23 July 2021 the Max Planck Institute of Microstructure Physics in Halle announced his appointment as an External Scientific Member. In that announcement Loss credited Stuart Parkin for making the appointment possible and described the plan as bringing together topological quantum magnetism and quantum computing, combining Basel theory with Halle experiments.",
      ],
    },
    {
      heading: "The proposal in one picture: a spin in a dot",
      paras: [
        "A quantum dot is a tiny region of a semiconductor, typically tens of nanometres across, in which electrons are trapped by electric fields from metal gates or by the shape of the material. Because the region is so small, the electron’s allowed energies come in separate levels, much as in an atom. By tuning gate voltages, experimenters can choose how many electrons sit in a dot, down to exactly one.",
        "Every electron carries spin, a built-in angular momentum that behaves like a tiny bar magnet. Measured along any chosen axis, the spin of an electron gives one of two results, up or down. That makes it a natural qubit: call spin up 0 and spin down 1, and the electron can be in any superposition of the two. The King Faisal Prize committee described the key idea of Loss’s work as using the spin of electrons, rather than their charge, as the quantum bit.",
        "Why spin rather than charge? An electron’s charge couples strongly to every stray electric field in a chip, from fluctuating impurities to noise on the gate wires, so a qubit stored in the position of an electron loses its phase quickly. Spin couples to electric fields only weakly and indirectly. In a material where few other magnetic moments are around, a spin can keep its quantum state for much longer. The price is that spin is harder to control and harder to measure, and much of the 1997 paper is about solving exactly those two problems.",
        "The proposal can be summarised in three rules. First, each qubit is one electron spin in one dot. Second, a one-qubit gate rotates that spin using a magnetic field that acts on one dot but not its neighbours. Third, a two-qubit gate briefly lowers the barrier between two neighbouring dots, letting the electrons’ wavefunctions overlap so that their spins interact, and then raises it again. This is the part of the work that the 2025 Clarivate citation names: the Loss-DiVincenzo model, using electron spins in quantum dots as qubits.",
      ],
    },
    {
      heading: "Exchange: how two spins talk",
      paras: [
        "The heart of the proposal is the exchange interaction. When two electrons can tunnel between neighbouring dots, the Pauli principle makes their energy depend on how their spins are arranged. If the spins form a singlet, the antisymmetric combination of up-down and down-up, the electrons may share the same orbital and lower their energy by brief virtual hops. If they form a triplet, they cannot. The result is an effective interaction between the two spins, written in the 1997 paper as H = J(t) S1 · S2, the Heisenberg form familiar from magnetism.",
        "With this Hamiltonian the four two-spin states split into a singlet with energy minus three quarters of J and three triplet states with energy plus one quarter of J. The gap between them is exactly J. Nothing else is needed for a two-qubit gate: leave J on for a chosen time and the singlet picks up a different phase from the triplets, which entangles the spins.",
        "How big is J, and how can it be switched? Loss and DiVincenzo used the Hubbard model, a standard description in which an electron can tunnel between sites with amplitude t0 and two electrons on the same site cost an extra charging energy u. When tunnelling is weak compared with charging, the exchange coupling is J = 4t0²/u. The tunnelling amplitude depends exponentially on the height and width of the barrier, which is set by a gate voltage. So a small change in voltage switches J from essentially zero to a useful value and back.",
      ],
      worked: {
        title: "How exchange depends on the barrier (illustrative numbers)",
        steps: [
          "Use the Hubbard estimate from the 1997 paper: J = 4t0²/u, where t0 is the tunnelling amplitude between dots and u is the charging energy of one dot.",
          "Pick illustrative values (our choice, not the paper’s): t0 = 0.5 meV and u = 5 meV. Then J = 4 × 0.25 / 5 = 0.2 meV.",
          "Now raise the barrier so that t0 halves to 0.25 meV. J becomes 4 × 0.0625 / 5 = 0.05 meV, a quarter of the original value. Because J goes as t0 squared, halving the tunnelling quarters the coupling.",
          "Halve t0 again to 0.125 meV and J falls to 0.0125 meV, one sixteenth of the start. Since t0 itself depends exponentially on barrier height, a modest gate-voltage change is enough to move J over orders of magnitude, which is what makes exchange a practical on-off switch.",
        ],
      },
    },
    {
      heading: "From swap to a controlled-NOT gate",
      paras: [
        "Turning on exchange for a fixed time does something simple and useful. If the integral of J over the pulse equals π (in units where Planck’s reduced constant is one), the two spins swap states: up-down becomes down-up and the reverse. The paper writes this as U_sw|ij⟩ = |ji⟩. A swap alone does not entangle anything, but half of a swap does. Pulsing for half the time gives the square root of swap, which turns up-down into an equal superposition of up-down and down-up with a relative phase, an entangled state.",
        "The paper then shows how to build the controlled-NOT, which it calls XOR, from two square-root-of-swap pulses and single-spin rotations about the z axis. Their recipe gives a conditional phase gate; a change of basis on the second qubit turns this into the textbook controlled-NOT. Since one-qubit rotations plus controlled-NOT form a universal gate set, this establishes that the whole quantum circuit model can be run with nothing but exchange pulses and local fields.",
        "One-qubit gates come from the Zeeman effect. A magnetic field along z shifts spin up and spin down in opposite directions by an amount proportional to the field and the electron’s g-factor. If dot 1 sees a different field from dot 2, a pulse rotates the two spins by different angles.",
        "The authors were frank about the numbers. Using a model environment, they found switching times around 25 picoseconds and a decoherence time around 1.4 nanoseconds for their example parameters, and they noted that these values fell far short of the 0.99999 fidelity level often cited as desirable.",
      ],
      worked: {
        title: "Timing a swap gate with the 1997 numbers",
        steps: [
          "The swap condition is J0 × τs = πħ, where J0 is the exchange energy during the pulse and τs is its length.",
          "The paper’s example uses J0 = 80 μeV. With ħ = 6.582 × 10⁻¹⁶ eV s, τs = π × 6.582 × 10⁻¹⁶ / (80 × 10⁻⁶) s.",
          "That gives τs ≈ 2.58 × 10⁻¹¹ s, or about 26 picoseconds, which matches the paper’s quoted switching time of about 25 ps.",
          "A square-root-of-swap needs half the phase, so it takes about 13 ps at the same exchange.",
          "Compare with decoherence: the paper’s example decoherence time is 1.4 ns. Dividing 1.4 ns by 25 ps gives 56, so roughly 56 swap gates fit in one decoherence time. Its plotted value Γτs = 0.017 is the same ratio the other way up (25 ps / 1.4 ns ≈ 0.018).",
        ],
      },
      table: {
        caption: "Example numbers in the Loss-DiVincenzo paper (arXiv cond-mat/9701055)",
        head: ["Quantity", "Value in the paper", "What it means"],
        rows: [
          ["Exchange during a pulse, J0", "80 μeV (about 1 K)", "Sets how fast spins swap"],
          ["Swap pulse length, τs", "About 25 ps", "One full swap of two spins"],
          ["Decoherence time, Γ⁻¹", "About 1.4 ns", "From a model magnetic environment"],
          ["Ratio Γτs used in Fig. 2", "0.017", "Error-like quantity per gate"],
          ["Field for a fast π/2 spin rotation", "About 0.6 T", "To rotate a spin in about 25 ps"],
          ["Readout reliability, paramagnetic dot", "About 75%", "Simple hemisphere interpretation"],
          ["Readout reliability, spin-valve scheme", "100% (claimed in the paper)", "Spin-selective barrier plus electrometer"],
        ],
      },
    },
    {
      heading: "Writing, reading and resetting a spin",
      paras: [
        "A qubit is useless if it cannot be prepared and measured. The 1997 paper treated both. For preparation, the simplest idea is to cool the dots in a uniform magnetic field: at low enough temperature every electron spin relaxes to the lower-energy direction, which sets all qubits to 0. To write an arbitrary pattern, the paper proposes running its readout apparatus in reverse.",
        "Reading a single electron spin is hard because its magnetic moment is tiny. The paper’s main answer is to convert spin into charge. In the spin-valve scheme, a barrier that lets only spin-up electrons through separates the qubit dot from a third dot. If the electron is spin up, it can tunnel; if it is spin down, it stays. A sensitive electrometer then checks whether a charge has moved. Electrical charge is far easier to detect than spin, and the paper cites electrometers sensitive to about one hundred-millionth of an electron charge.",
        "The principle of spin-to-charge conversion turned out to be the right one. Later experiments, summarised in Loss’s 2012 review with Christoph Kloeffel, read out spins by checking whether tunnelling is allowed or blocked, using nearby charge sensors. That review lists single-shot readout of a singlet-triplet qubit with fidelity of 97 per cent using a single-dot sensor, and silicon devices with 88 per cent single-shot visibility, among other results.",
      ],
    },
    {
      heading: "Making the model realistic: Burkard, Loss and DiVincenzo",
      paras: [
        "The Hubbard estimate J = 4t0²/u is a sketch. To design real devices one needs J as a function of things an experimenter controls: the distance between dots, the magnetic field, the electric field. In August 1998 Guido Burkard, Loss and DiVincenzo posted “Coupled quantum dots as quantum gates”, published in Physical Review B volume 59. It calculated the exchange coupling of two electrons in two coupled dots using methods borrowed from molecular physics: the Heitler-London approximation, which treats the pair like the two electrons of a hydrogen molecule, and the Hund-Mulliken method, which builds molecular orbitals and leads to an extended Hubbard description.",
        "Their example used gallium arsenide parameters: an effective electron mass of 0.067 times the free mass, a dielectric constant of 13.1 and a g-factor of about minus 0.44. With a confinement energy of 3 meV, the effective Bohr radius of each dot is about 20 nanometres, and the dots in the example sit 0.7 Bohr radii from the centre, so the two dot centres are about 30 nanometres apart.",
        "The most striking result is in the magnetic field dependence. As the magnetic field increases, J falls, crosses zero, changes sign and then decays exponentially. At the crossing the ground state switches from singlet to triplet, which shows up as a jump in magnetisation. In the simplest Heitler-London model the crossing sits near 1.3 tesla; including sp hybridisation moves it to about 0.4 tesla. This gave experimenters a second handle on J besides the barrier gate, and a concrete prediction to check.",
      ],
    },
    {
      heading: "The nuclear-spin problem",
      paras: [
        "Gallium arsenide, the material of the early spin-qubit experiments, has a hidden weakness. Every gallium and arsenic nucleus carries its own spin, and the electron in a dot overlaps with tens or hundreds of thousands of them. Through the hyperfine interaction, these nuclear spins add up to an effective magnetic field, called the Overhauser field, that acts on the electron. Because the nuclear spins point in random directions, that field is random too.",
        "In January 2002 Alexander Khaetskii, Loss and Leonid Glazman posted an analysis of this problem, published in Physical Review Letters volume 88. They studied a single electron in an isolated dot over times shorter than the nuclear spins’ own relaxation time. A key point in the abstract is that the hyperfine coupling is not uniform: the electron’s wavefunction is strongest at the centre of the dot, so nuclei there count more than nuclei at the edge. This non-uniformity drives the decay of the electron’s precession.",
        "Their results were unusual. Instead of the exponential decay that many simple models assume, the precession amplitude decays as a power law, and for fully polarised nuclei at zero field as an inverse power of a logarithm. Part of the amplitude never decays at all. The time scale of the decay is ħN/A, where N is the number of nuclei and A is the hyperfine constant. The paper estimates this at about a microsecond, or several microseconds, in gallium arsenide dots.",
        "Just as important, they pointed out that the decoherence time of one dot differs strikingly from the dephasing time of an ensemble. If one averages over many dots, or over many repetitions with different nuclear fields, the signal dies on a much shorter time scale, of order ħ√N/A. This split between a fast averaged dephasing time and a longer intrinsic one is why spin-echo pulses, which undo a static random field, recover so much coherence.",
      ],
      worked: {
        title: "Two time scales from the same nuclei",
        steps: [
          "Take the hyperfine constant for gallium arsenide listed in the Kloeffel and Loss review: A ≈ 90 μeV. Take N = 10⁵ nuclei, the typical number used by Khaetskii, Loss and Glazman.",
          "Single-dot decay time: ħN/A = 6.582 × 10⁻¹⁶ eV s × 10⁵ / (90 × 10⁻⁶ eV) ≈ 7.3 × 10⁻⁷ s, about 0.7 μs. This matches the paper’s estimate of order a microsecond.",
          "Ensemble dephasing time: ħ√N/A. The square root of 10⁵ is about 316, so this time is 7.3 × 10⁻⁷ s / 316 ≈ 2.3 × 10⁻⁹ s, about 2.3 ns.",
          "The ratio between the two is √N ≈ 316. Averaging over random nuclear configurations makes the signal vanish hundreds of times faster than the intrinsic single-dot decay.",
          "Cross-check with the typical nuclear field the 2002 paper gives, about 100 gauss (10 mT). With |g| = 0.44 and the Bohr magneton 57.88 μeV per tesla, the Zeeman energy is 0.44 × 57.88 × 0.01 ≈ 0.25 μeV.",
          "That energy corresponds to a precession frequency of about 62 MHz. One radian of random phase builds up in 1/(2π × 62 MHz) ≈ 2.6 ns, the same few-nanosecond scale as the ensemble estimate, and the same scale as the T2* of a few nanoseconds that the review reports for electrons in GaAs dots.",
        ],
      },
    },
    {
      heading: "What experiments found",
      paras: [
        "An early experimental test of exchange-based spin control came from a team of nine authors including J. R. Petta, A. Yacoby, M. D. Lukin and C. M. Marcus. Their paper, published in Science on 30 September 2005, reported coherent manipulation of two electron spins in coupled gallium arsenide quantum dots. The Princeton research portal entry for the paper records a dephasing time T2* of about 10 nanoseconds, limited by the host nuclei, and a spin-echo coherence time of more than 1 microsecond for two-electron spin states.",
        "By 2012, when Kloeffel and Loss wrote their review for Annual Reviews, the numbers had moved a long way. The review reports a coherence time of 276 microseconds for two-electron spin states, single-spin relaxation times T1 above 1 second in lateral dots, swap operations faster than half a nanosecond in singlet-triplet qubits, and a hyperfine-limited T2* of 360 nanoseconds in silicon-germanium. Its abstract states that decoherence “no longer seems to be the stumbling block it had originally been considered.”",
        "A further step came from a team whose authors include Xiao Xue, Giordano Scappucci and Lieven Vandersypen. Their arXiv paper of 1 July 2021, later published under a Nature DOI, reported a spin-based processor in silicon with gate fidelities above 99.5 per cent, compared against the roughly 1 per cent error threshold of the surface code, and used it to run a small variational eigensolver for a molecular ground state. A small processor is a long way from a useful machine, but the result showed that the basic Loss-DiVincenzo building blocks, single spins and exchange gates, can reach error rates in the range error correction needs.",
      ],
      table: {
        caption: "Dated milestones for spin qubits from the sources we opened",
        head: ["Year", "Result", "Source"],
        rows: [
          ["1997", "Swap time about 25 ps, decoherence about 1.4 ns (theory example)", "Loss and DiVincenzo, arXiv cond-mat/9701055"],
          ["2002", "Single-dot hyperfine decay time of order 1 μs in GaAs (theory)", "Khaetskii, Loss and Glazman, arXiv cond-mat/0201303"],
          ["2005", "T2* about 10 ns, echo coherence over 1 μs, GaAs double dot", "Petta et al., Science 309"],
          ["2012", "Singlet-triplet coherence 276 μs; single-spin T1 above 1 s", "Kloeffel and Loss review, arXiv 1204.5917"],
          ["2012", "Hyperfine-limited T2* of 360 ns in Si/SiGe", "Kloeffel and Loss review, arXiv 1204.5917"],
          ["2021", "One- and two-qubit gate fidelities above 99.5% in silicon", "Xue et al., arXiv 2107.00628"],
        ],
      },
    },
    {
      heading: "Beyond gallium arsenide: holes, nanowires and silicon",
      paras: [
        "Once the nuclear problem was understood, a natural response was to change the material. The Max Planck announcement lists the platforms to which Loss extended the spin-qubit idea: carbon nanotubes, graphene, semiconducting nanowires, topological insulators, silicon FinFETs and molecular magnets.",
        "The 1998 paper with Burkard and DiVincenzo had already pointed to two remedies for nuclear dephasing in gallium arsenide: polarise the nuclei, or apply a magnetic field. Changing the host material is a third. The 2012 review gives one measure of what silicon offers: a hyperfine-limited T2* of 360 nanoseconds in silicon-germanium devices, roughly a hundred times the few nanoseconds it lists for electrons in gallium arsenide dots. Silicon is also the focus of the Swiss NCCR SPIN programme, whose name is Spin Qubits in Silicon.",
        "Another route is to use holes, the missing-electron states of the valence band, instead of electrons. The Kloeffel and Loss review explains that a hole’s coupling to nuclear spins is of Ising type and about an order of magnitude weaker than an electron’s contact coupling. Holes also have strong spin-orbit interaction, which links spin to motion. That sounds like a problem, but it can be used: an oscillating electric field from a gate can then rotate the spin directly, a technique called electric-dipole spin resonance, which avoids the need for local magnetic fields.",
        "The review highlights germanium-silicon core-shell nanowires as a case where theory predicts very strong and tunable spin-orbit coupling for holes, with a spin-orbit energy above 1.5 meV, about 15 times larger than in indium arsenide nanowires, and a g-factor of about 5. For comparison it lists indium arsenide nanowires with a spin-orbit length of about 130 nanometres and g-factors of 7 to 9.",
      ],
    },
    {
      heading: "Majorana states and parafermions with Jelena Klinovaja",
      paras: [
        "A growing part of Loss’s later work concerns topological matter, much of it with Jelena Klinovaja, now his fellow director of QC2. The Max Planck announcement credits the two of them with contributions to topological qubits, including proposals for Majorana fermions and parafermions.",
        "The motivation is error protection built into the hardware. In certain one-dimensional superconductors, theory predicts zero-energy states bound to the two ends of a wire, called Majorana bound states. A pair of them together stores one fermion state, either occupied or empty, but the information is shared between two ends that may be far apart. A local disturbance at one end cannot read or change that shared information. Qubits built from such pairs would, in principle, resist many local errors.",
        "A widely discussed recipe needs three ingredients in a wire: strong spin-orbit coupling, a magnetic field and proximity to an ordinary superconductor, with the chemical potential tuned into a narrow window. In July 2013 Klinovaja, Peter Stano, Ali Yazdani and Loss posted a proposal that removes some of that tuning. In a chain of localised magnetic moments, such as magnetic atoms or nuclear spins, next to an s-wave superconductor, the moments interact through the conduction electrons by the RKKY interaction. In one dimension this interaction has a sharp peak at wavevector 2kF, twice the Fermi wavevector, and drives the moments into a helix with exactly that period.",
        "The helix does two jobs at once. To the electrons it looks like a uniform magnetic field plus a very strong spin-orbit interaction, with an effective spin-orbit length of 1/(2kF). And because the helix adjusts itself to 2kF, the system lands in the topological phase without anyone tuning the chemical potential. The abstract calls such systems generically topological and names atomic chains and semiconducting nanowires with magnetic atoms or nuclear spins as candidates.",
        "Topology also enters Loss’s work on magnetic insulators, where spin is carried by magnons, the quantised waves of spin precession. The Max Planck announcement of 2021 states that in 2003 he showed magnon transport can be quantised, laying groundwork for a magnon version of the Hall effect, and that later work gave magnon bands Chern numbers and chiral edge states, proposed skyrmion crystals in magnetic insulators as platforms, and identified higher-order topological states at hinges and corners. The same announcement describes his plan in Halle as bringing together topological quantum magnetism and quantum computing with Stuart Parkin’s experimental group.",
      ],
      worked: {
        title: "How strong is the effective spin-orbit coupling of a helix?",
        steps: [
          "The 2013 paper gives the effective spin-orbit length of the helical phase as 1/(2kF), where kF is the Fermi wavevector of the electrons in the chain.",
          "Take an illustrative value (our choice): kF = 0.1 per nanometre. Then 2kF = 0.2 per nm and the spin-orbit length is 1/0.2 = 5 nm.",
          "Compare with a real material: the Kloeffel and Loss review lists a spin-orbit length of about 130 nm for indium arsenide nanowires, a material it discusses for nanowire spin qubits.",
          "The ratio is 130 / 5 = 26. A shorter spin-orbit length means stronger coupling, so in this example the helix acts like a spin-orbit interaction about 26 times stronger than in indium arsenide.",
        ],
      },
    },
    {
      heading: "What the work did not show, and where things stand",
      paras: [
        "The 1997 proposal was a design, not a device. It showed that a complete gate set could in principle be built from single electron spins, exchange pulses and local fields, and it estimated time scales. It did not show that dots could be made uniform enough to tune hundreds of them, or that the many control lines needed for dense arrays could be wired in. The paper’s own estimates fell far short of the 0.99999 fidelity level then often cited as desirable, and the authors said so.",
        "The Majorana proposals carry a different caution. The 2013 RKKY paper predicts that certain systems should be generically topological; it is not a report of a topological qubit. The sources we opened for this profile do not establish a working topological qubit based on these proposals, so this profile makes no claim that one exists.",
        "As of the sources we checked, the spin-qubit field has passed the milestone of gate fidelities above 99.5 per cent in silicon, reported in 2021, and the next tasks are larger arrays with uniform performance. The Loss-DiVincenzo picture remains the reference design: one spin, one dot, exchange between neighbours. Its author is still working in Basel, where the university leads a national programme on spin qubits in silicon.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "The Loss-DiVincenzo spin qubit proposal",
      year: "1997",
      description:
        "With David DiVincenzo, Loss proposed using the spin of a single electron in a semiconductor quantum dot as a qubit. Single-qubit gates come from local magnetic fields, and two-qubit gates come from switching on the exchange interaction by lowering the tunnel barrier between neighbouring dots. The paper showed how to build a controlled-NOT from square-root-of-swap pulses, discussed spin-to-charge readout and estimated decoherence with a master equation. It was posted in January 1997 and published in Physical Review A in 1998.",
    },
    {
      title: "Exchange coupling in realistic double dots",
      year: "1998",
      description:
        "With Guido Burkard and DiVincenzo, Loss calculated how the exchange coupling between two electrons in coupled gallium arsenide dots depends on inter-dot distance, magnetic field and electric field, using Heitler-London and Hund-Mulliken methods from molecular physics. They predicted that the exchange changes sign at a finite field, near 1.3 tesla in the simplest model, causing a jump in magnetisation, and they estimated switching times and the effect of nuclear spins.",
    },
    {
      title: "Hyperfine decoherence of a single electron spin",
      year: "2002",
      description:
        "With Alexander Khaetskii and Leonid Glazman, Loss showed that the hyperfine coupling of an electron to the nuclei in a dot causes non-exponential, power-law-like decay of spin precession, with a time scale ħN/A of about a microsecond in gallium arsenide. The work separated the intrinsic decoherence of one dot from the much faster dephasing seen when averaging over random nuclear fields, a distinction central to later spin-echo experiments.",
    },
    {
      title: "Self-tuning Majorana states in magnetic chains",
      year: "2013",
      description:
        "With Jelena Klinovaja, Peter Stano and Ali Yazdani, Loss proposed that chains of magnetic moments next to an s-wave superconductor order into a helix through the RKKY interaction. The helix tunes itself to twice the Fermi wavevector and acts like a strong spin-orbit interaction plus a magnetic field, so the system is generically in a topological phase with Majorana states, without fine-tuning the chemical potential.",
    },
  ],
  honors: [
    { year: "2005", name: "Humboldt Research Prize" },
    { year: "2010", name: "Marcel Benoist Prize" },
    { year: "2014", name: "Blaise Pascal Medal in Physics, European Academy of Sciences" },
    { year: "2014", name: "Member, German Academy of Sciences Leopoldina" },
    { year: "2017", name: "King Faisal Prize in Science (physics), shared with L. Molenkamp" },
    { year: "2021", name: "External Scientific Member, Max Planck Institute of Microstructure Physics" },
    { year: "2025", name: "Clarivate Citation Laureate in physics, with David DiVincenzo" },
  ],
  publications: [
    {
      title: "Quantum computation with quantum dots (with D. P. DiVincenzo)",
      year: "1998",
      venue: "Physical Review A 57, 120 (arXiv January 1997)",
      url: "https://arxiv.org/abs/cond-mat/9701055",
    },
    {
      title: "Coupled quantum dots as quantum gates (with G. Burkard and D. P. DiVincenzo)",
      year: "1999",
      venue: "Physical Review B 59, 2070 (arXiv August 1998)",
      url: "https://arxiv.org/abs/cond-mat/9808026",
    },
    {
      title: "Electron spin decoherence in quantum dots due to interaction with nuclei (with A. Khaetskii and L. Glazman)",
      year: "2002",
      venue: "Physical Review Letters 88, 186802",
      url: "https://arxiv.org/abs/cond-mat/0201303",
    },
    {
      title: "Prospects for spin-based quantum computing in quantum dots (with C. Kloeffel)",
      year: "2012",
      venue: "arXiv April 2012; Annual Reviews (DOI 10.1146/annurev-conmatphys-030212-184248)",
      url: "https://arxiv.org/abs/1204.5917",
    },
    {
      title: "Topological superconductivity and Majorana fermions in RKKY systems (with J. Klinovaja, P. Stano and A. Yazdani)",
      year: "2013",
      venue: "Physical Review Letters 111, 186805",
      url: "https://arxiv.org/abs/1307.1442",
    },
  ],
  legacy: [
    "The Loss-DiVincenzo proposal set the template for semiconductor spin qubits: one electron per dot, gate-defined tunnel barriers, exchange for two-qubit gates and spin-to-charge conversion for readout. Experiments in gallium arsenide and silicon that followed used exactly these elements, even when they encoded a qubit in a pair of spins. The 2025 Clarivate Citation Laureate recognition, shared with DiVincenzo, names this model specifically.",
    "His follow-up calculations turned a sketch into an engineering problem. The 1998 work with Burkard and DiVincenzo gave experimenters formulas for exchange as a function of field, distance and voltage, and the 2002 work with Khaetskii and Glazman explained why spin coherence in gallium arsenide looked short in averaged measurements yet could be recovered with echoes.",
    "Loss also helped build an institutional base for the field in Switzerland. QC2 at Basel, set up in 2005, combines theory and experiment under one roof, and its partner programme NCCR SPIN, led by Basel with IBM Zurich, ETH Zurich and EPFL, aims specifically at spin qubits in silicon.",
  ],
  misconceptions: [
    {
      myth: "Loss and DiVincenzo built the first spin qubit.",
      fact: "Their 1997 paper was a theoretical proposal with estimates, not an experiment. The first coherent exchange control of electron spins in coupled dots that we cite here was reported by a team including J. R. Petta and C. M. Marcus in Science in 2005, with dephasing times of about 10 ns and echo coherence above 1 μs.",
    },
    {
      myth: "A Clarivate Citation Laureate is a kind of Nobel Prize.",
      fact: "It is a recognition by Clarivate’s Institute for Scientific Information, based on Web of Science citation data and expert judgement, of research it considers to be of Nobel class. It is separate from the Nobel Prize itself.",
    },
    {
      myth: "Loss’s Majorana papers showed that topological qubits work.",
      fact: "His 2013 paper with Klinovaja, Stano and Yazdani is a proposal for how to create Majorana states with less fine-tuning. It predicts behaviour; it does not report a qubit. The sources we opened do not establish a working topological qubit.",
    },
  ],
  faq: [
    {
      q: "Who is Daniel Loss?",
      a: "Daniel Loss is a theoretical physicist at the University of Basel, where he has been full professor of theoretical physics since 1996. He was born in Winterthur in 1958, studied and earned his PhD at the University of Zurich, then worked in Urbana with A. J. Leggett, at IBM in New York and at Simon Fraser University in Vancouver. He is best known for proposing, with David DiVincenzo, that electron spins in quantum dots can serve as qubits, and he directs Basel’s Center for Quantum Computing and Quantum Coherence.",
    },
    {
      q: "What is the Loss-DiVincenzo proposal in simple terms?",
      a: "It is a recipe for a quantum computer on a semiconductor chip. Each qubit is the spin of one electron trapped in a tiny quantum dot. To change one qubit, apply a magnetic field that acts on that dot. To make two qubits interact, lower the barrier between their dots for a precise time so that the electrons’ spins feel the exchange interaction, which can swap them or, with half the time, entangle them. To read a qubit, convert its spin into a movement of charge and detect that charge.",
    },
    {
      q: "What is the exchange interaction and why is it useful for gates?",
      a: "When two electrons can tunnel between neighbouring dots, the Pauli principle makes their energy depend on whether their spins form a singlet or a triplet. The result is an effective coupling J between the spins. In the Hubbard picture J = 4t0²/u, where t0 is the tunnelling amplitude and u the charging energy. Because t0 depends exponentially on the barrier set by a gate voltage, J can be switched on and off quickly and precisely. A pulse of the right length swaps the spins; half of it entangles them.",
    },
    {
      q: "Why did nuclear spins become such an important topic?",
      a: "In gallium arsenide, every nucleus has a spin, and an electron in a dot overlaps roughly 100,000 of them. Their combined hyperfine field acts like a random magnetic field on the electron, different every time. Khaetskii, Loss and Glazman showed in 2002 that this leads to non-exponential decay over about a microsecond for one dot, while averaging over random nuclear fields kills the signal hundreds of times faster. A 2005 experiment then measured a matching pattern: a T2* of about 10 ns and echo coherence above a microsecond.",
    },
    {
      q: "How close have spin qubits come to the requirements of error correction?",
      a: "A 2021 paper by Xiao Xue, Lieven Vandersypen and co-authors reported a silicon spin processor with single- and two-qubit gate fidelities above 99.5 per cent, compared against the roughly 1 per cent error threshold of the surface code. That means error per gate of about half a per cent, a factor of two below threshold. It shows the basic building blocks can be good enough, but large arrays with uniform performance, wiring and control are still to be demonstrated.",
    },
    {
      q: "What are Majorana states, and what did Loss propose about them?",
      a: "Majorana bound states are zero-energy states predicted at the ends of certain one-dimensional superconductors. A pair of them stores one qubit’s worth of information non-locally, which should protect it from local noise. Usually creating them needs a careful balance of spin-orbit coupling, magnetic field and electron density. In 2013 Klinovaja, Stano, Yazdani and Loss proposed that a chain of magnetic moments on a superconductor orders into a helix that tunes itself, so the system becomes topological without fine-tuning.",
    },
    {
      q: "Did Loss work on anything besides spin qubits in dots?",
      a: "Yes. With Jelena Klinovaja and others he proposed ways to create Majorana states and parafermions, the building blocks of proposed topological qubits, including a 2013 scheme in which magnetic moments on a superconductor tune themselves into a topological phase. He has also worked on magnons in magnetic insulators, where the Max Planck Institute in Halle credits him with showing in 2003 that magnon transport can be quantised, and on spin physics in nanowires, graphene, carbon nanotubes and molecular magnets.",
    },
    {
      q: "What is QC2 and how is Loss involved?",
      a: "QC2, the Center for Quantum Computing and Quantum Coherence, is a University of Basel centre established in 2005 by theoretical and experimental condensed matter groups. Loss and Jelena Klinovaja are its directors. Its stated long-term goal is to find out whether a scalable quantum computer is possible under realistic physical conditions, and it works closely with NCCR SPIN, a Swiss national programme on spin qubits in silicon led by Basel with IBM Zurich, ETH Zurich and EPFL.",
    },
  ],
  related: [
    { label: "Spin qubit", href: "/dictionary/spin-qubit" },
    { label: "Quantum dot", href: "/dictionary/quantum-dot" },
    { label: "Singlet-triplet qubit", href: "/dictionary/singlet-triplet-qubit" },
    { label: "Hubbard model", href: "/dictionary/hubbard-model" },
    { label: "Spin echo", href: "/dictionary/spin-echo" },
    { label: "Majorana zero mode", href: "/dictionary/majorana-zero-mode" },
    { label: "Topological qubit", href: "/dictionary/topological-qubit" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Spin and the Stern-Gerlach experiment", href: "/learn/spin-and-stern-gerlach" },
    { label: "Spin qubit lab", href: "/spin-qubit-lab" },
  ],
  relatedPeople: ["david-divincenzo", "lieven-vandersypen", "andrea-morello", "bruce-kane", "michelle-simmons", "alexei-kitaev"],
  reviewed: "December 2026",
  sources: [
    {
      title: "University of Basel, Department of Physics: Prof. Dr. Daniel Loss",
      url: "https://physik.unibas.ch/en/persons/daniel-loss/",
      note: "Diploma 1983 and PhD 1985 in Zurich, four further years as postdoc, Urbana with A. J. Leggett 1989–1991, IBM 1991–1993, Simon Fraser 1993, Basel full professor 1996, QC2 director, SNI co-director, prizes 2005, 2010, 2014, 2017, APS Fellow and academy memberships, research interests.",
    },
    {
      title: "King Faisal Prize: Professor Daniel Loss, 2017 laureate in science (physics)",
      url: "https://kingfaisalprize.org/professor-daniel-loss/",
      note: "Birth date 25 February 1958 in Winterthur, nationality given as Switzerland, studies 1979–1983, PhD in statistical mechanics 1985, Zurich postdoc 1985–1989, and the prize citation on spin dynamics and spin coherence in quantum dots.",
    },
    {
      title: "Max Planck Institute of Microstructure Physics: Welcome our new External Scientific Member, Daniel Loss",
      url: "https://www.mpi-halle.mpg.de/daniel-loss-new-external-scientific-member",
      note: "Announcement of 23 July 2021: career summary, RIKEN CEMS honorary post since 2012, materials list for spin qubits, Majorana and parafermion work with Klinovaja, 2003 magnon result, magnon topology, output figures, and prizes including Leopoldina 2014 and the 2017 prize shared with Molenkamp.",
    },
    {
      title: "University of Basel, Department of Physics news: Daniel Loss and David P. DiVincenzo selected as Citation Laureates 2025",
      url: "https://physik.unibas.ch/en/news/details/daniel-loss-and-david-p-divincenzo-have-been-selected-as-a-citation-laureate-2025/",
      note: "News item dated 26 September 2025: Citation Laureate recognition by Clarivate’s Institute for Scientific Information, shared with DiVincenzo, for the Loss-DiVincenzo model, and Clarivate’s description of the selection method.",
    },
    {
      title: "Basel Quantum Center: Center for Quantum Computing and Quantum Coherence (QC2)",
      url: "https://bqc.unibas.ch/en/network/qc2-center",
      note: "Founding year 2005, directors Loss and Klinovaja, member list, research topics, long-term goal, and the partnership with NCCR SPIN led by Basel with IBM Zurich, ETH Zurich and EPFL.",
    },
    {
      title: "arXiv cond-mat/9701055: Quantum computation with quantum dots (Loss and DiVincenzo)",
      url: "https://arxiv.org/abs/cond-mat/9701055",
      note: "Abstract page: first submission 10 January 1997, revision 22 July 1997, DOI for Physical Review A 57, 120. Full-text PDF read for the Heisenberg Hamiltonian, J = 4t0²/u, swap and XOR constructions, example numbers, validity conditions and readout schemes.",
    },
    {
      title: "arXiv cond-mat/9808026: Coupled quantum dots as quantum gates (Burkard, Loss and DiVincenzo)",
      url: "https://arxiv.org/abs/cond-mat/9808026",
      note: "Abstract page: submitted 3 August 1998, DOI for Physical Review B 59, 2070. Full-text PDF read for GaAs parameters, confinement energy, Bohr radius, the 1.3 T and 0.4 T sign changes, typical J, switching times and nuclear-spin estimates.",
    },
    {
      title: "arXiv cond-mat/0201303: Electron spin decoherence in quantum dots due to interaction with nuclei (Khaetskii, Loss and Glazman)",
      url: "https://arxiv.org/abs/cond-mat/0201303",
      note: "Abstract page: submitted 17 January 2002, DOI for Physical Review Letters 88, 186802. Full-text PDF read for N ≈ 10⁵, the ħN/A time scale of about a microsecond, the 100 gauss nuclear field and the power-law decay forms.",
    },
    {
      title: "arXiv 1204.5917: Prospects for spin-based quantum computing (Kloeffel and Loss)",
      url: "https://arxiv.org/abs/1204.5917",
      note: "Abstract page: submitted 26 April 2012, Annual Reviews DOI and the quoted line on decoherence. Full-text PDF read for the GaAs hyperfine constant, coherence and relaxation times, readout fidelities, InAs spin-orbit length and Ge/Si hole predictions.",
    },
    {
      title: "arXiv 1307.1442: Topological superconductivity and Majorana fermions in RKKY systems (Klinovaja, Stano, Yazdani and Loss)",
      url: "https://arxiv.org/abs/1307.1442",
      note: "Submitted 4 July 2013, DOI for Physical Review Letters 111, 186805. Abstract checked for the 2kF helix, effective spin-orbit length 1/(2kF), self-tuning and candidate systems.",
    },
    {
      title: "arXiv 2107.00628: Computing with spin qubits at the surface code error threshold (Xue et al.)",
      url: "https://arxiv.org/abs/2107.00628v1",
      note: "Version 1 submitted 1 July 2021 with a Nature DOI. Checked the gate fidelities above 99.5 per cent in silicon, the 1 per cent surface code threshold and the variational eigensolver demonstration.",
    },
    {
      title: "Princeton University research portal: Coherent manipulation of coupled electron spins in semiconductor quantum dots (Petta et al., Science 2005)",
      url: "https://collaborate.princeton.edu/en/publications/applied-physics-coherent-manipulation-of-coupled-electron-spins-i/",
      note: "Authors, Science 309, 2180–2184, published 30 September 2005, T2* of about 10 ns limited by nuclei, and spin-echo coherence above 1 μs in gallium arsenide.",
    },
  ],
};
