import type { Person } from "../people";

export const person: Person = {
  slug: "yasunobu-nakamura",
  name: "Yasunobu Nakamura",
  born: "1968",
  nationality: "Not stated in the sources we opened; his career has been based in Japan (NEC, RIKEN and the University of Tokyo), apart from a 2001–2002 visiting post at Delft University of Technology in the Netherlands",
  field: "Experimental physics: superconducting quantum circuits and hybrid quantum systems",
  affiliations: [
    "NEC Fundamental Research Laboratories",
    "Delft University of Technology (visiting researcher, 2001–2002)",
    "RIKEN (Frontier Research System, Advanced Science Institute, Center for Emergent Matter Science)",
    "University of Tokyo (Research Center for Advanced Science and Technology; Department of Applied Physics)",
    "RIKEN Center for Quantum Computing (director since 2021)",
  ],
  era: "experiments",
  shortBio:
    "Experimental physicist who, with Yuri Pashkin and Jaw-Shen Tsai at NEC in 1999, showed coherent control of a superconducting circuit used as a qubit. Director of the RIKEN Center for Quantum Computing.",
  whyTheyMatter:
    "Superconducting qubits are the hardware behind many of today’s quantum processors, and the first time anyone drove one through controlled quantum oscillations in the time domain was a 1999 Nature paper by Nakamura, Pashkin and Tsai. Their device was a tiny aluminium island, the “single-Cooper-pair box”, whose two lowest charge states acted as a qubit. Coherence lasted only about two nanoseconds, but it showed that a circuit made by lithography could be steered like an atom. Nakamura then helped extend the work to coupled qubits and a conditional gate, moved into hybrid systems that link qubits to magnets and microwave photons, and since 2021 has directed the RIKEN centre that built Japan’s first domestic superconducting quantum computers.",
  life: [
    { year: "1968", event: "Born. NEC’s 2023 C&C Prize profile gives the year; no opened source gives a birthplace." },
    { year: "1990", event: "Bachelor of Science in applied physics from the University of Tokyo." },
    { year: "1992", event: "Master of Science from the University of Tokyo’s Superconductivity Research Course, and joins NEC Fundamental Research Laboratories as a researcher." },
    { year: "1997", event: "Becomes a senior researcher at NEC Fundamental Research Laboratories (a title he holds until 2001)." },
    { year: "1999", event: "With Yu. A. Pashkin and J. S. Tsai, publishes “Coherent control of macroscopic quantum states in a single-Cooper-pair box” in Nature (volume 398, pages 786–788)." },
    { year: "2001–2002", event: "Visiting researcher at Delft University of Technology in the Netherlands, while a principal researcher at NEC." },
    { year: "2002", event: "Begins a parallel appointment as a researcher in RIKEN’s Frontier Research System (to 2007), alongside his NEC posts." },
    { year: "2003", event: "Co-author of two Nature papers from the NEC team: quantum oscillations in two coupled charge qubits, and a conditional (controlled-NOT) gate operation on such a pair." },
    { year: "2004", event: "Shares the Agilent Technologies Europhysics Prize with Michel Devoret, Daniel Esteve and Hans Mooij." },
    { year: "2008", event: "Shares the Simon Memorial Prize with Jaw-Shen Tsai; becomes a researcher at the RIKEN Advanced Science Institute (to 2013)." },
    { year: "2011", event: "Receives his PhD in applied physics from the University of Tokyo." },
    { year: "2012", event: "Becomes a professor at the University of Tokyo, first in the Department of Applied Physics (January to March) and then at the Research Center for Advanced Science and Technology (RCAST), where he stays until 2022." },
    { year: "2014", event: "Becomes team leader at the RIKEN Center for Emergent Matter Science and shares the Leo Esaki Prize with Jaw-Shen Tsai." },
    { year: "2015", event: "His University of Tokyo group reports coherent coupling between a magnon in a millimetre-sized magnet and a superconducting qubit, published in Science." },
    { year: "2021", event: "Becomes director of the newly established RIKEN Center for Quantum Computing (April 2021) and shares the Asahi Prize with Jaw-Shen Tsai." },
    { year: "2023", event: "RIKEN’s 64-qubit superconducting quantum computer, the first built in Japan, opens a cloud service on 27 March. He shares the 2023 C&C Prize, the Japan Academy Prize and the Hattori Hoko Award with Jaw-Shen Tsai." },
  ],
  story: [
    {
      heading: "Training in Tokyo and a research post at NEC",
      paras: [
        "Yasunobu Nakamura’s formal education took place at the University of Tokyo. His curriculum vitae lists a Bachelor of Science in applied physics in 1990 and a Master of Science in 1992 from the university’s Superconductivity Research Course. NEC’s profile, written when he received the company’s C&C Prize in 2023, gives his birth year as 1968. None of the pages we opened gives a birthplace or states his nationality, so this profile does not either. What the sources do show is that his whole career, except for one visiting year in the Netherlands, has been based at Japanese institutions.",
        "In 1992, straight after the master’s degree, he joined NEC Corporation’s Fundamental Research Laboratories as a researcher. His CV records promotion to senior researcher in 1997 and to principal researcher in 2001. He kept NEC titles, under several names of the laboratory, until 2012.",
        "NEC’s 2023 prize document names Jaw-Shen Tsai as Nakamura’s superior at the time of the qubit work. The same document says Tsai earned a PhD in physics from the State University of New York at Stony Brook in 1983 and worked at NEC for many years. The partnership between the two runs through the rest of this story: the 1999 paper, the 2003 two-qubit papers, and a string of prizes that the two shared in 2008, 2014, 2021 and 2023.",
        "Nakamura’s doctorate came much later than the experiments that made him known. The University of Tokyo awarded his PhD in applied physics in 2011, twelve years after the Nature paper. In 2012 he became a professor, briefly in the university’s Department of Applied Physics and then at the Research Center for Advanced Science and Technology (RCAST).",
      ],
    },
    {
      heading: "The problem in 1999: can a circuit hold a quantum superposition?",
      paras: [
        "By the late 1990s, theorists had already proposed that small superconducting circuits could serve as qubits. The 1999 paper cites some of these proposals in its reference list: Shnirman, Schön and Hermon on quantum manipulation of small Josephson junctions (Physical Review Letters, 1997), Averin on adiabatic quantum computation with Cooper pairs (Solid State Communications, 1998), and Makhlin, Schön and Shnirman on Josephson-junction qubits with controllable couplings (a 1998 preprint).",
        "The open question was experimental. A superconducting island contains an enormous number of electrons. The 1999 paper estimates about 100 million conduction electrons in its aluminium box. For such an object to behave as a two-level quantum system, all of those electrons must act together, and the circuit must keep a definite phase relationship between two of its states long enough to be manipulated. What nobody had shown was control in time: prepare a state, let it evolve for a chosen interval, and read out a result that oscillates with that interval as quantum mechanics predicts.",
        "The experimental difficulty was speed. The natural oscillation period of the device was tens of picoseconds, and its coherence was expected to be short. The team therefore needed voltage pulses shorter than about a hundred picoseconds, delivered down the wiring of a dilution refrigerator to a chip held at about 30 millikelvin, and a way to read the result without destroying the coherence during the pulse.",
      ],
    },
    {
      heading: "How a single-Cooper-pair box works",
      paras: [
        "In a superconductor, electrons bind into Cooper pairs, each with charge 2e. A single-Cooper-pair box is a small superconducting island connected to a larger superconducting reservoir through a Josephson junction, a thin insulating barrier through which Cooper pairs can tunnel. A nearby gate electrode, coupled to the island like one plate of a capacitor, lets the experimenter tilt the energy of having one extra pair on the island.",
        "Two energies set the physics. The charging energy E_C is the electrostatic cost of adding charge to a small object; for a tiny island, adding a single electron’s worth of charge costs a measurable energy because the island’s capacitance is so small. The Josephson energy E_J measures how strongly Cooper pairs tunnel across the junction. When E_C is large compared with the temperature, the island’s state can be labelled by how many extra pairs it holds. In the NEC device the two relevant states were written |0⟩ (no extra pair) and |2⟩ (one extra pair, so charge 2e).",
        "As the gate charge is swept, the electrostatic energies of |0⟩ and |2⟩ cross. At the crossing point, where the gate charge equals one electron charge in the paper’s units, the two states would have the same energy if nothing connected them. Josephson tunnelling does connect them, so the levels repel and form an anticrossing with a gap equal to E_J. Near that point the true energy states are equal mixtures of “no extra pair” and “one extra pair”. This is the two-level system: a qubit whose basis states differ by one Cooper pair.",
        "The NEC sample had a 700 × 50 × 15 nanometre aluminium box. Its connection to the reservoir was two parallel junctions forming a SQUID loop, so a magnetic field could tune E_J. A separate, much more resistive probe junction, about 30 megaohms, was used for readout. The design kept quasiparticle tunnelling through the probe slow enough that it would not wreck coherence during the brief manipulation.",
      ],
      table: {
        caption: "Device and operating parameters reported in the 1999 single-Cooper-pair box experiment (arXiv cond-mat/9904003)",
        head: ["Quantity", "Reported value", "What it controls"],
        rows: [
          ["Box electrode", "700 × 50 × 15 nm aluminium", "Size of the island; sets capacitance"],
          ["Conduction electrons in box", "about 10^8", "Shows the system is macroscopic"],
          ["Charging energy E_C", "117 ± 3 μeV", "Cost of adding charge to the island"],
          ["Superconducting gap Δ", "230 ± 10 μeV", "Energy needed to break a Cooper pair"],
          ["Josephson energy E_J (fit, zero flux)", "84 μeV", "Tunnel coupling; size of the anticrossing gap"],
          ["Base temperature", "about 30 mK", "Thermal energy about 3 μeV"],
          ["Probe junction resistance", "about 30 MΩ", "Slow readout channel that limits disturbance"],
          ["Pulse lengths used", "80 to 450 ps", "Time the qubit is allowed to evolve"],
          ["Pulse repetition time", "16 ns", "Sets the maximum readout current"],
        ],
      },
    },
    {
      heading: "The pulse trick: driving the qubit in the time domain",
      paras: [
        "The NEC team did not use microwaves in the 1999 experiment. They used a sudden voltage step. Most of the time the dc gate held the box at a gate charge of 0.51 (in units of e), well away from the anticrossing, where the ground state is essentially pure |0⟩. A short pulse on a second gate then shifted the gate charge by about 0.49, bringing the system abruptly to the degeneracy point at 1.00.",
        "The key word is non-adiabatic. If the gate charge were moved slowly, the state would follow the lower energy level smoothly and nothing interesting would happen. Moved quickly, the state has no time to adjust: it stays pure |0⟩ while the energy levels around it change. At the degeneracy point, |0⟩ is no longer an energy eigenstate but an equal mixture of the two eigenstates, so it begins to oscillate between |0⟩ and |2⟩ at a frequency set by E_J. When the pulse ends after a time Δt, the state is frozen into whatever mixture it reached, and the experiment reads how much |2⟩ is present.",
        "The pulse generator’s shortest pulse was 80 picoseconds, and the rise and fall times at the top of the cryostat were about 30 to 40 picoseconds. That is not much faster than the oscillation itself. The authors were frank that finite rise times cut the oscillation amplitude: their simulations put the reduction at about 0.4 of the ideal value at the operating point. They also could not measure the pulse height at the chip directly and fitted the 0.49 value instead.",
        "Sweeping Δt from 80 to 450 picoseconds, they saw the readout current rise and fall periodically. The population of |2⟩ oscillated with pulse length, as a coherent two-level system must.",
      ],
      worked: {
        title: "Worked example: the oscillation period from E_J",
        steps: [
          "At the degeneracy point the oscillation period is T = h / E_J, where h is Planck’s constant, 4.1357 × 10^-15 electronvolt-seconds.",
          "Take the E_J used in the paper’s simulations, 51.8 μeV = 51.8 × 10^-6 eV.",
          "T = (4.1357 × 10^-15) / (51.8 × 10^-6) = 7.98 × 10^-11 s, which is about 80 picoseconds.",
          "For the fitted zero-flux value E_J = 84 μeV, T = (4.1357 × 10^-15) / (84 × 10^-6) ≈ 4.9 × 10^-11 s, about 49 picoseconds.",
          "The shortest available pulse was 80 ps, comparable to one full period, so the experiment sampled the oscillation coarsely. Tuning E_J down with magnetic flux slows the oscillation and makes it easier to resolve.",
          "Oscillations were seen up to Δt of about 2 ns. Dividing 2 ns by 80 ps gives about 25 periods of coherent evolution within that window.",
        ],
      },
    },
    {
      heading: "Reading the answer with a current of a few picoamperes",
      paras: [
        "A qubit is only useful if its final state can be measured. The NEC readout relied on the probe junction. If the box ends a pulse in |2⟩, carrying one extra Cooper pair, that pair can leave through the biased probe junction. The paper describes this decay as two sequential quasiparticle tunnelling events, one after the other. Each departure is a charge e moving through the circuit. The paper reports quasiparticle lifetimes of roughly 6 and 8 nanoseconds for the two steps.",
        "One pulse produces at most one such event, far too little to see on its own. The trick was repetition. The team applied a train of pulses, one every 16 nanoseconds, long enough for the box to relax back to |0⟩ between pulses. The probe current then reflects the average probability of ending in |2⟩ after each pulse. With no pulses, a broad background feature appeared in the current at a gate charge of 1. With pulses, extra peaks appeared, and their size depended on Δt.",
        "The authors identified probe-junction quasiparticle tunnelling as the likely dominant source of decoherence in their setup, which is the price of having the detector permanently attached. They also noted that slow fluctuations of background charges, a common problem in charge-sensitive devices, blurred the signal enough that the decay envelope could not be measured. Theory suggested an intrinsic limit from spontaneous photon emission that could allow coherence longer than a microsecond, but the paper did not reach that regime.",
      ],
      worked: {
        title: "Worked example: the largest current the readout could produce",
        steps: [
          "Each successful pulse that leaves the box in |2⟩ sends one Cooper pair, charge 2e, out through the probe junction.",
          "The elementary charge e is 1.602 × 10^-19 coulombs, so 2e = 3.204 × 10^-19 C.",
          "Pulses repeat every T_r = 16 ns = 1.6 × 10^-8 s.",
          "If every pulse produced |2⟩ with certainty, the current would be I = 2e / T_r = (3.204 × 10^-19) / (1.6 × 10^-8) ≈ 2.0 × 10^-11 A, about 20 picoamperes.",
          "This matches the paper’s stated ideal maximum of about 20 pA. The measured signal was smaller, partly because finite pulse rise times reduced the oscillation amplitude to roughly 0.4 of the ideal, and partly because the box was not always fully reset within 16 ns.",
          "The lesson: the readout was sensitive enough to see a fraction of a 20 pA signal, which is why a slow, high-resistance probe could be used without measuring the qubit during the pulse itself.",
        ],
      },
    },
    {
      heading: "What the 1999 result did not show",
      paras: [
        "The NEC experiment proved that a superconducting circuit can undergo controlled coherent evolution, but its own text lists what remained open. The decoherence time was not characterised: oscillations were visible up to about 2 nanoseconds, but background-charge noise prevented the team from measuring how quickly they decayed. The authors stated that a detailed study of decoherence was needed before circuits built from such devices could be designed.",
        "Several other limits follow from the method. The pulse height at the chip was inferred, not measured. The readout was a time-averaged current, so the experiment never recorded the outcome of a single run. The qubit was continuously coupled to a dissipative probe, which helped readout but harmed coherence. Only one qubit existed; there was no second qubit to couple to, and no gate other than the single free-evolution pulse.",
        "None of this diminishes the result. Nakamura himself, writing in RIKEN’s commentary on the 2025 Nobel Prize, described the prize-winning circuit experiments of Clarke, Devoret and Martinis as “the first successful demonstration of a quantum-specific effect on a macroscopic scale” and as the base for later development. The 1999 NEC work added the next ingredient: deliberate, time-resolved control of such a circuit, the step that turned a macroscopic quantum effect into a candidate component for a computer.",
      ],
    },
    {
      heading: "Two coupled qubits and a conditional gate, 2003",
      paras: [
        "A single qubit is not a computer. The next question for the NEC group was whether two charge qubits could be coupled and made to influence each other coherently. In a paper submitted in December 2002 and published in Nature in 2003 (volume 421, page 823), Yu. A. Pashkin, T. Yamamoto, O. Astafiev, Y. Nakamura, D. V. Averin and J. S. Tsai reported a circuit with two coupled charge qubits.",
        "Using the same pulse technique as in 1999, they mixed the quantum states of the pair coherently and saw oscillations whose frequency spectrum carried the imprint of the interaction between the qubits. The abstract’s conclusion is carefully worded: it says the results demonstrate that coupling multiple solid-state qubits is feasible and that they suggest entangled two-qubit states exist. That is a claim about evidence for entanglement, not a direct measurement of it, and it matters to read it that way.",
        "Later in 2003, a second Nature paper by T. Yamamoto, Yu. A. Pashkin, O. Astafiev, Y. Nakamura and J. S. Tsai went further and reported a conditional gate. They prepared different input states of the two coupled qubits with pulses and showed that a controlled-NOT operation transformed them in amplitude: whether one qubit flipped depended on the state of the other. The abstract again flags a limit, noting that the phase evolution during the gate was still unclear. A full quantum gate must get phases right as well as amplitudes, so this was a step toward a universal gate rather than a finished one, as the authors themselves framed it.",
        "NEC’s 2023 prize document summarises the arc of the NEC and RIKEN team’s later work as including two-qubit gates, entanglement, quantum logic circuits and universal gates. The 2003 pair of papers is where that arc began for this group.",
      ],
      table: {
        caption: "The NEC charge-qubit papers with Nakamura as an author, as described on their arXiv pages",
        head: ["Paper (arXiv)", "Submitted", "Journal", "What was shown", "Open issue stated by authors"],
        rows: [
          ["cond-mat/9904003", "1 April 1999", "Nature 398, 786–788 (1999)", "Time-domain coherent oscillation of one charge qubit", "Decoherence time not characterised"],
          ["cond-mat/0212314", "13 December 2002", "Nature 421, 823 (2003)", "Oscillations reflecting coupling of two charge qubits", "Entanglement suggested, not directly measured"],
          ["cond-mat/0311067", "4 November 2003", "Nature (2003), DOI 10.1038/nature02015", "Controlled-NOT acting on amplitudes of two qubits", "Phase evolution during the gate unclear"],
        ],
      },
    },
    {
      heading: "From NEC to RIKEN and the University of Tokyo",
      paras: [
        "Nakamura’s CV shows a long period of overlapping appointments. In 2001–2002 he was a visiting researcher at Delft University of Technology in the Netherlands, while still a principal researcher at NEC. From 2002 to 2007 he was also a researcher in RIKEN’s Frontier Research System, and from 2008 to 2013 at the RIKEN Advanced Science Institute, while holding NEC research fellow titles in the company’s Fundamental and Environmental, Nanoelectronics, and Green Innovation laboratories. NEC’s 2023 document adds that Tsai led RIKEN’s Macroscopic Quantum Coherence Team from 2001 to 2012, so the NEC partnership continued inside RIKEN.",
        "In 2012 the balance shifted to academia. Nakamura became a professor at the University of Tokyo, first briefly in the Department of Applied Physics and then, from 2012 to 2022, at the Research Center for Advanced Science and Technology. At RIKEN he moved to the Center for Emergent Matter Science, as a researcher in 2013, a team leader from 2014 and a group director in 2020–2021. In 2022 he returned to the Department of Applied Physics as a professor in the Graduate School of Engineering.",
        "The University of Tokyo group, under his direction, broadened the research. Rather than only making better qubits, it used qubits as precise tools to probe and control other quantum systems, a field usually called hybrid quantum systems.",
      ],
    },
    {
      heading: "A qubit meets a magnet: quantum magnonics, 2015",
      paras: [
        "A ferromagnet is a crystal in which electron spins line up. A ripple in that alignment is a spin wave, and the quantum of a spin wave is called a magnon. In the simplest uniform mode, called the Kittel mode, all the spins in a sphere precess together. The question Nakamura’s group asked was whether a single quantum of excitation in a magnet big enough to see by eye could be coherently exchanged with a qubit.",
        "The experiment, by Y. Tabuchi, S. Ishino, A. Noguchi, T. Ishikawa, R. Yamazaki, K. Usami and Y. Nakamura and published in Science in 2015, used a sphere of yttrium iron garnet (YIG) 0.5 millimetres in diameter and a superconducting qubit, both placed in a centimetre-scale microwave cavity and cooled to about 10 millikelvin. The University of Tokyo’s announcement notes that the magnet and the qubit were separated by about 4 centimetres. They never touched. Instead, the cavity acted as a go-between: the magnon coupled to cavity photons, the qubit coupled to cavity photons, and through virtual photons in the cavity the magnon and qubit coupled to each other.",
        "The arXiv version reports the numbers. The qubit sat at 8.136 GHz and the relevant cavity mode at 8.488 GHz. The magnon-photon coupling was 21.0 MHz and the qubit-cavity coupling 121 MHz. The resulting qubit-magnon coupling was measured at 10.0 MHz, close to the calculated 11.8 MHz. The linewidths, which measure how quickly each system loses energy, were about 1.2 MHz for the qubit and 1.3 to 1.4 MHz for the magnon. Because the coupling exceeds both linewidths, an excitation can swap back and forth between magnet and qubit before it is lost. This is the strong-coupling regime.",
        "The paper also lists its limits. The static coupling had to be switched by sweeping a magnetic field, which is too slow for fast control. A parametrically driven alternative gave tunable coupling but reached only 3.4 MHz and brought unwanted side effects. Creating single-magnon states or entanglement between magnon and qubit was proposed, not demonstrated.",
      ],
      worked: {
        title: "Worked example: is the qubit-magnon coupling strong?",
        steps: [
          "Strong coupling means the coupling rate g is larger than the loss rates of both systems. All values below are given divided by 2π, in MHz, as in the paper.",
          "Coupling: g_qm = 10.0 MHz. Qubit linewidth: γ_q = 1.2 MHz. Magnon linewidth: γ_m = 1.3 MHz.",
          "Ratios: g / γ_q = 10.0 / 1.2 ≈ 8.3, and g / γ_m = 10.0 / 1.3 ≈ 7.7. The coupling beats each loss rate by a factor of about 8.",
          "On resonance the two modes split into two peaks separated by 2g = 20 MHz, while each peak is only about 1.2 to 1.3 MHz wide, so the splitting is clearly resolved in a spectrum.",
          "One common figure of merit, the cooperativity C = g^2 / (γ_q × γ_m), gives 100 / (1.2 × 1.3) ≈ 64. Definitions of C vary between papers by factors of 2 or 4, so compare only like with like; the paper itself states the result as the coupling exceeding the damping rates.",
        ],
      },
    },
    {
      heading: "Detecting single microwave photons, 2016",
      paras: [
        "Optical single-photon detectors are standard laboratory tools. Microwave photons are much harder to count because each carries tens of thousands of times less energy than a visible photon. Yet superconducting quantum computers communicate in microwaves, and a microwave photon counter would be useful for reading out qubits, linking processors and sensing faint signals.",
        "In a paper submitted in January 2016 and published in Nature Communications, Kunihiro Inomata, Zhirong Lin, Kazuki Koshino, William D. Oliver, Jaw-Shen Tsai, Tsuyoshi Yamamoto and Yasunobu Nakamura reported a detector for single microwave photons travelling in a waveguide. The detector was a driven superconducting qubit coupled to a microwave resonator. The drive created dressed states that formed an artificial Λ-type three-level system, named for the shape of its level diagram: two lower levels connected through one upper level.",
        "The design idea is impedance matching. An incoming photon is absorbed by the Λ system with high probability and, in the process, switches the system from one lower level to the other. That switch is a lasting change that can be read out afterwards, so a fleeting photon leaves a durable record. The abstract reports a single-photon detection efficiency of 0.66 ± 0.06 and a reset time of about 400 nanoseconds.",
        "NEC’s list of his honours records a 2018 Superconductivity Science and Technology Award shared with Inomata, Lin, Koshino and Yamamoto, four of the co-authors of this detector paper. The abstract does not report a dark-count rate, so this profile does not quote one.",
      ],
    },
    {
      heading: "Counting a single magnon with entanglement, 2020",
      paras: [
        "The 2015 experiment showed that a qubit and a magnet can exchange energy coherently. The natural next step was to use the qubit as a sensor that tells, in one shot, whether the magnet contains a single magnon. Dany Lachance-Quirion, Samuel Piotr Wolski, Yutaka Tabuchi, Shingo Kono, Koji Usami and Yasunobu Nakamura reported such a detector in Science in 2020, according to RCAST’s news release.",
        "The method uses the strong dispersive regime. When qubit and magnon are detuned, they no longer swap energy, but the qubit’s frequency shifts slightly depending on how many magnons are present. In this device the qubit was near 7.92 GHz, the Kittel mode near 7.79 GHz and the dispersive shift 2χ/2π about −3.82 MHz. A carefully tuned pulse flips the qubit only if the magnet is in its ground state. After the pulse the qubit and the magnon mode are entangled: “qubit excited” goes with “no magnon” and “qubit not excited” goes with “magnon present”. Reading the qubit then tells which case occurred.",
        "The reported numbers, from fits to the data, are a detection efficiency of about 0.71 and a dark-count probability of about 0.24 at the optimal detection time of 200 nanoseconds. A variant that looks specifically for exactly one magnon roughly halves the dark-count probability, to about 0.12, without a significant efficiency loss. The qubit’s coherence was modest: T1 about 0.80 μs and T2* about 0.97 μs, and readout fidelity about 0.9 because no near-quantum-limited amplifier was used.",
        "The authors are clear about limits. Qubit decoherence is the main error source. The measurement only signals whether magnons are present; it does not count how many, and it is not yet quantum non-demolition. They estimate that an improved device could reach dark counts below 0.03 and efficiency above 0.96, but that is a projection. In the RCAST release Nakamura said that “by using single-shot detection instead of averaging, we were able to make our device both highly sensitive and very fast”, and he linked the approach to future sensors in the search for hypothetical dark-matter particles called axions.",
      ],
      worked: {
        title: "Worked example: how much should one click be trusted?",
        steps: [
          "Suppose, for illustration, that in a given run the magnet contains one magnon with prior probability p = 0.1.",
          "Use the reported efficiency η = 0.71 and dark-count probability d = 0.24.",
          "Probability of a click: P(click) = p η + (1 − p) d = 0.1 × 0.71 + 0.9 × 0.24 = 0.071 + 0.216 = 0.287.",
          "Probability that a click really means a magnon (Bayes’ rule): 0.071 / 0.287 ≈ 0.25. Three clicks in four would be false alarms.",
          "Repeat with the authors’ projected improved values, η = 0.96 and d = 0.03: P(click) = 0.096 + 0.027 = 0.123, and the chance a click is genuine rises to 0.096 / 0.123 ≈ 0.78.",
          "This is why dark counts matter so much for rare-event searches such as the axion detectors Nakamura mentioned: when real events are rare, a modest false-alarm rate swamps the true signal.",
        ],
      },
    },
    {
      heading: "Directing the RIKEN Center for Quantum Computing",
      paras: [
        "In April 2021 RIKEN established the Center for Quantum Computing (RQC), with Nakamura as director; his CV dates the post from 2021 and his RIKEN commentary on the 2025 Nobel Prize gives the April 2021 founding. According to that commentary, RQC carries out fundamental research, hardware development and performance improvement for quantum computers, including approaches other than superconducting circuits, and works with universities, research institutions and companies in Japan and abroad.",
        "The centre’s most visible result came on 27 March 2023. According to JST’s Science Japan report, a quantum computer built in Japan and installed at RIKEN in Wako, Saitama Prefecture, went online through a cloud service that day. Its chip held 64 superconducting qubits arranged on a plane, with signal wires attached perpendicular to that plane, a layout intended to make adding qubits easier. JST reported that 53 of the 64 qubits were working and that the remaining 11 would be updated. Access was free for registered non-commercial research. The machine was developed by RIKEN with AIST, NICT, the University of Tokyo, Osaka University, Fujitsu, NTT and others under the national Q-LEAP programme. RIKEN’s Nobel commentary says the machine was named “A”.",
        "Nakamura was measured in how he presented it. JST quotes him at the 27 March press conference saying that “the first domestically produced quantum computer is still small and limited in what it can do.” The same report notes that full-scale practical use is said to require about one million qubits.",
        "The work continued with Fujitsu. RIKEN’s release of 22 April 2025 announced a 256-qubit superconducting machine at the RIKEN RQC-FUJITSU Collaboration Center in Wako. It credits high-density implementation and thermal design inside the dilution refrigerator for fitting four times as many qubits into the cooling system, says the machine would be offered to companies and research institutions worldwide from the first quarter of fiscal 2025, and states a plan for a 1,000-qubit computer in 2026. That release describes the 256-qubit system as building on a 64-qubit system launched in October 2023, a different date from the March 2023 launch reported by JST; the two may refer to different 64-qubit systems, which we could not confirm. We have not checked whether the 1,000-qubit machine has launched as of December 2026.",
      ],
      table: {
        caption: "RIKEN superconducting quantum computers, as described in the sources we opened",
        head: ["Date", "System", "Qubits", "Detail reported", "Source"],
        rows: [
          ["27 March 2023", "First Japan-built machine (“A”), cloud service", "64 (53 working)", "Planar qubits, perpendicular wiring; free non-commercial use", "JST Science Japan; RIKEN Nobel commentary"],
          ["22 April 2025", "RIKEN and Fujitsu machine", "256", "High-density implementation and thermal design in the refrigerator", "RIKEN news release"],
          ["2026 (planned)", "RIKEN and Fujitsu machine", "1,000", "Stated plan in the April 2025 release", "RIKEN news release"],
          ["No date given", "Full-scale practical use", "about 1,000,000", "Figure quoted in the 2023 report", "JST Science Japan"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "First time-domain coherent control of a superconducting qubit",
      year: "1999",
      description:
        "With Yu. A. Pashkin and J. S. Tsai at NEC, Nakamura used picosecond voltage pulses to drive a single-Cooper-pair box through coherent oscillations between charge states differing by one Cooper pair, and read the result with a probe junction. Coherence was visible for about 2 ns, and the decoherence time was left for future work.",
    },
    {
      title: "Coupled charge qubits and a conditional gate",
      year: "2003",
      description:
        "Two NEC papers in Nature extended the single-qubit result to pairs. The first reported oscillations whose spectrum reflected the interaction between two coupled charge qubits and suggested entangled states. The second showed a controlled-NOT operation acting on the amplitudes of prepared input states, while noting that the phase evolution during the gate was still unclear.",
    },
    {
      title: "Strong coupling between a magnon and a superconducting qubit",
      year: "2015",
      description:
        "His University of Tokyo group coupled the uniform precession mode of a 0.5 mm yttrium iron garnet sphere to a superconducting qubit through a shared microwave cavity at about 10 mK. A qubit-magnon coupling of 10.0 MHz exceeded both linewidths, near 1.2 to 1.4 MHz, placing the pair in the strong-coupling regime. Published in Science, the work helped start the field the group calls quantum magnonics.",
    },
    {
      title: "Single microwave-photon detection with an artificial Λ system",
      year: "2016",
      description:
        "With co-authors including Inomata, Koshino, Oliver, Tsai and Yamamoto, he reported a detector for itinerant microwave photons built from the dressed states of a driven qubit coupled to a resonator. Published in Nature Communications, it reported a detection efficiency of 0.66 ± 0.06 and a reset time of about 400 ns.",
    },
    {
      title: "Single-shot detection of a single magnon",
      year: "2020",
      description:
        "Using entanglement between a qubit and a magnon mode in the strong dispersive regime, his group built a detector that tells in one measurement whether a magnet holds a magnon. Reported efficiency was about 0.71 with a dark-count probability near 0.24 at 200 ns, or about 0.12 in an exactly-one-magnon variant.",
    },
    {
      title: "Leading Japan’s first domestic superconducting quantum computers",
      year: "2021–2025",
      description:
        "As founding director of the RIKEN Center for Quantum Computing from April 2021, he led the centre that opened a 64-qubit superconducting machine to cloud users on 27 March 2023, with 53 qubits working at launch. Work with Fujitsu led to a 256-qubit system announced in April 2025, with a 1,000-qubit machine planned for 2026 according to RIKEN’s release.",
    },
  ],
  honors: [
    { year: "1999", name: "JSAP Incentive Award for Excellent Presentation (Japan Society of Applied Physics)" },
    { year: "1999", name: "Sir Martin Wood Prize" },
    { year: "1999", name: "Nishina Memorial Prize" },
    { year: "2003", name: "TR100, MIT Technology Review" },
    { year: "2004", name: "Agilent Technologies Europhysics Prize (with Michel Devoret, Daniel Esteve and Hans Mooij)" },
    { year: "2008", name: "Simon Memorial Prize (with Jaw-Shen Tsai)" },
    { year: "2014", name: "Leo Esaki Prize (with Jaw-Shen Tsai)" },
    { year: "2014", name: "Thomson Reuters Highly Cited Researcher" },
    { year: "2018", name: "Superconductivity Science and Technology Award (with Kunihiro Inomata, Zhirong Lin, Kazuki Koshino and Tsuyoshi Yamamoto)" },
    { year: "2019", name: "JSAP Outstanding Achievement Award" },
    { year: "2020", name: "Fellow of the American Physical Society" },
    { year: "2020", name: "JSAP Award for Best Review Paper (with Dany Lachance-Quirion, Yutaka Tabuchi, Arnaud Gloppe and Koji Usami)" },
    { year: "2021", name: "Asahi Prize (with Jaw-Shen Tsai)" },
    { year: "2021", name: "Clarivate Highly Cited Researcher" },
    { year: "2022", name: "Micius Quantum Prize (with John Clarke and Michel Devoret)" },
    { year: "2023", name: "Japan Academy Prize (with Jaw-Shen Tsai)" },
    { year: "2023", name: "Hattori Hoko Award (with Jaw-Shen Tsai)" },
    { year: "2023", name: "C&C Prize (with Jaw-Shen Tsai)" },
  ],
  publications: [
    {
      title: "Coherent control of macroscopic quantum states in a single-Cooper-pair box",
      year: "1999",
      venue: "Nature 398, 786–788 (with Yu. A. Pashkin and J. S. Tsai)",
      url: "https://ar5iv.labs.arxiv.org/html/cond-mat/9904003",
    },
    {
      title: "Quantum oscillations in two coupled charge qubits",
      year: "2003",
      venue: "Nature 421, 823 (Pashkin, Yamamoto, Astafiev, Nakamura, Averin, Tsai)",
      url: "https://arxiv.org/abs/cond-mat/0212314",
    },
    {
      title: "Demonstration of conditional gate operation using superconducting charge qubits",
      year: "2003",
      venue: "Nature, DOI 10.1038/nature02015 (Yamamoto, Pashkin, Astafiev, Nakamura, Tsai)",
      url: "https://arxiv.org/abs/cond-mat/0311067",
    },
    {
      title: "Coherent coupling between a ferromagnetic magnon and a superconducting qubit",
      year: "2015",
      venue: "Science (Tabuchi, Ishino, Noguchi, Ishikawa, Yamazaki, Usami, Nakamura); arXiv:1410.3781",
      url: "https://ar5iv.arxiv.org/html/1410.3781",
    },
    {
      title: "Single microwave-photon detector using an artificial Λ-type three-level system",
      year: "2016",
      venue: "Nature Communications, DOI 10.1038/ncomms12303 (Inomata, Lin, Koshino, Oliver, Tsai, Yamamoto, Nakamura)",
      url: "https://arxiv.org/abs/1601.05513",
    },
    {
      title: "Entanglement-based single-shot detection of a single magnon with a superconducting qubit",
      year: "2020",
      venue: "Science (Lachance-Quirion, Wolski, Tabuchi, Kono, Usami, Nakamura); arXiv:1910.09096",
      url: "https://ar5iv.arxiv.org/html/1910.09096",
    },
  ],
  legacy: [
    "The 1999 single-Cooper-pair box experiment is the reference point for time-domain control of superconducting qubits. NEC’s 2023 prize document describes it as the first qubit demonstrated on an integrable solid-state device, and notes that later commercial and research machines, including D-Wave’s 2011 annealer and Google’s 2019 processor, used superconducting qubits. The specific charge-qubit design was not the one later machines adopted, but the method of driving a circuit with fast controls and reading out its state carried forward.",
    "His second legacy is the use of superconducting qubits as instruments. The magnon coupling of 2015, the microwave photon detector of 2016 and the single-magnon detector of 2020 treat the qubit as a sensitive probe for other quantum systems. That line connects quantum computing hardware to precision measurement, including the search for dark-matter candidates that Nakamura mentioned in 2020.",
    "His third legacy is institutional. The RIKEN Center for Quantum Computing, under his direction since April 2021, produced the first superconducting quantum computer built in Japan and opened it to researchers through the cloud in March 2023, then a 256-qubit system with Fujitsu in 2025. In his own words at the 2023 launch, the first machine was still small and limited; the stated plans run to 1,000 qubits and, eventually, far more.",
  ],
  misconceptions: [
    {
      myth: "The 1999 NEC qubit already had long coherence and could run simple algorithms.",
      fact: "Coherent oscillations were visible only up to about 2 nanoseconds, background-charge noise prevented measuring the decay envelope, and the device was a single qubit read out by averaging over many pulses. The paper itself says decoherence still had to be studied before circuits could be designed. It proved controllability, not computation.",
    },
    {
      myth: "Nakamura shared the 2025 Nobel Prize in Physics.",
      fact: "The 2025 prize went to John Clarke, Michel H. Devoret and John M. Martinis for macroscopic quantum tunnelling and energy quantisation in an electric circuit. Nakamura wrote RIKEN’s commentary on it as director of RQC. He did share the Micius Quantum Prize, listed in his CV under 2022, with Clarke and Devoret.",
    },
    {
      myth: "The 2003 two-qubit experiment directly proved entanglement between superconducting qubits.",
      fact: "The abstract states that the results demonstrate the feasibility of coupling solid-state qubits and suggest that entangled states exist. The follow-up conditional-gate paper showed amplitude transformation but said the phase evolution during the gate was still unclear.",
    },
    {
      myth: "RIKEN’s 2023 machine was a finished 64-qubit commercial product.",
      fact: "JST reported that 53 of its 64 qubits were working at launch and that cloud access was free for registered non-commercial research. Nakamura himself called it “still small and limited in what it can do.”",
    },
  ],
  faq: [
    {
      q: "What did Yasunobu Nakamura show in 1999?",
      a: "With Yu. A. Pashkin and J. S. Tsai at NEC, he showed that a superconducting circuit, a single-Cooper-pair box, could be driven through controlled quantum oscillations in time. A fast voltage pulse brought the circuit to a point where two charge states, differing by one Cooper pair, were mixed by Josephson tunnelling. The resulting current, measured as a function of pulse length from 80 to 450 picoseconds, rose and fell periodically. Published in Nature in April 1999, it was the first time-domain coherent control of a superconducting qubit.",
    },
    {
      q: "What is a single-Cooper-pair box?",
      a: "It is a small superconducting island linked to a reservoir by a Josephson junction, with a gate electrode that adjusts the electrostatic energy of the island. Because the island is tiny, adding charge costs a measurable charging energy, 117 μeV in the 1999 device. At a particular gate setting, the states with zero and one extra Cooper pair have equal electrostatic energy, and Josephson tunnelling mixes them into a two-level system that can serve as a qubit.",
    },
    {
      q: "How long did the 1999 qubit stay coherent?",
      a: "The paper reports coherent oscillations up to a pulse length of about 2 nanoseconds. It could not measure the decay envelope because slow fluctuations of background charges blurred the signal, and it identified quasiparticle tunnelling through the readout probe junction as the likely main source of decoherence in that setup. The authors noted that theory allowed much longer coherence, possibly above a microsecond, and said a detailed decoherence study was needed.",
    },
    {
      q: "Did Nakamura have a PhD when he did the 1999 experiment?",
      a: "No. According to his CV, he received a master’s degree in 1992, joined NEC the same year and earned his PhD in applied physics from the University of Tokyo in 2011, twelve years after the Nature paper. He became a University of Tokyo professor in 2012.",
    },
    {
      q: "What is quantum magnonics?",
      a: "It is the study of magnons, the quanta of spin waves in magnets, at the level of single excitations, using tools from quantum optics and superconducting circuits. Nakamura’s group showed in 2015 that a magnon in a 0.5 mm yttrium iron garnet sphere could couple strongly to a superconducting qubit through a microwave cavity, and in 2020 that a qubit could detect a single magnon in one shot. Possible uses include hybrid quantum devices and sensitive detectors.",
    },
    {
      q: "What is the RIKEN Center for Quantum Computing?",
      a: "It is a RIKEN research centre established in April 2021 with Nakamura as director. It does fundamental research, hardware development and performance improvement for quantum computers, using superconducting circuits and other approaches. In March 2023 it opened Japan’s first domestically built superconducting quantum computer, a 64-qubit machine, to cloud users, and in April 2025 RIKEN and Fujitsu announced a 256-qubit system.",
    },
    {
      q: "How many qubits did RIKEN’s 2023 quantum computer have?",
      a: "Its chip had 64 superconducting qubits arranged on a plane, with signal wiring attached perpendicular to that plane to ease expansion. JST’s Science Japan reported that 53 of the 64 were working at the 27 March 2023 launch and that the other 11 would be updated. The cloud service was free for registered non-commercial research and development.",
    },
    {
      q: "What nationality is Yasunobu Nakamura?",
      a: "None of the sources we opened for this profile states his nationality, so we do not state one. What they do show is where his career took place: education at the University of Tokyo, research at NEC from 1992, a visiting year at Delft University of Technology in 2001–2002, appointments at RIKEN from 2002, a professorship at the University of Tokyo from 2012 and the directorship of the RIKEN Center for Quantum Computing from 2021.",
    },
  ],
  famousQuote: {
    text: "The first domestically produced quantum computer is still small and limited in what it can do.",
    source: "Speaking at RIKEN’s press conference on 27 March 2023, as reported by JST Science Japan",
  },
  related: [
    { label: "Superconducting qubit", href: "/dictionary/superconducting-qubit" },
    { label: "Charge qubit", href: "/dictionary/charge-qubit" },
    { label: "Josephson junction", href: "/dictionary/josephson-junction" },
    { label: "Transmon", href: "/dictionary/transmon" },
    { label: "Rabi oscillation", href: "/dictionary/rabi-oscillation" },
    { label: "Coherence time", href: "/dictionary/coherence-time" },
    { label: "CNOT gate", href: "/dictionary/cnot-gate" },
    { label: "Dilution refrigerator", href: "/dictionary/dilution-refrigerator" },
    { label: "Quantum hardware", href: "/learn/quantum-hardware" },
  ],
  relatedPeople: ["john-clarke", "michel-devoret", "john-martinis", "robert-schoelkopf", "david-divincenzo"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Yasunobu Nakamura, curriculum vitae (University of Tokyo, Nakamura Laboratory, April 2022)",
      url: "https://www.qipe.t.u-tokyo.ac.jp/CV_Y_Nakamura/Yasunobu_Nakamura_CV_220403.pdf",
      note: "Degrees and years (BS 1990, MS 1992, PhD 2011), every position at NEC, Delft, RIKEN and the University of Tokyo with dates, and the awards list. Does not state birth date, birthplace or nationality.",
    },
    {
      title: "NEC: Profile and detailed achievements of the Group A recipients of the 2023 C&C Prize",
      url: "https://www.nec.com/en/press/202310/images/1001-01-01.pdf",
      note: "Birth year 1968, Tsai as his superior at NEC, description of the 1999 qubit and later work, Tsai’s background, and the full honours list including the 2023 Japan Academy Prize and Hattori Hoko Award. No birthplace or nationality.",
    },
    {
      title: "ar5iv full text of cond-mat/9904003",
      url: "https://ar5iv.labs.arxiv.org/html/cond-mat/9904003",
      note: "Authors, the 1 April 1999 date, device dimensions, E_C, Δ, E_J, temperature, pulse lengths and rise times, repetition time, readout mechanism, the 2 ns coherence window, the limitations the authors list, and the cited theory proposals.",
    },
    {
      title: "IDEAS/RePEc record: Nature 398, 786–788 (1999)",
      url: "https://ideas.repec.org/a/nat/nature/v398y1999i6730d10.1038_19718.html",
      note: "Journal, volume 398, issue 6730, pages 786–788 and April 1999 date for the single-Cooper-pair box paper.",
    },
    {
      title: "arXiv cond-mat/0212314: Quantum oscillations in two coupled charge qubits",
      url: "https://arxiv.org/abs/cond-mat/0212314",
      note: "Authors, December 2002 submission, Nature 421, 823 (2003) journal reference, and the abstract’s wording about feasibility of coupling and suggested entanglement.",
    },
    {
      title: "arXiv cond-mat/0311067: Demonstration of conditional gate operation using superconducting charge qubits",
      url: "https://arxiv.org/abs/cond-mat/0311067",
      note: "Authors, November 2003 date, Nature DOI, and the abstract’s statement that a C-NOT transformed amplitudes while the phase evolution was unclear.",
    },
    {
      title: "ar5iv: Coherent coupling between ferromagnetic magnon and superconducting qubit (arXiv:1410.3781)",
      url: "https://ar5iv.arxiv.org/html/1410.3781",
      note: "Authors, 0.5 mm YIG sphere, 10 mK, qubit and cavity frequencies, coupling strengths, linewidths and stated limitations of the 2015 experiment.",
    },
    {
      title: "University of Tokyo news: Quantum behaviour of millimetre-sized magnets unravelled (July 2015)",
      url: "https://www.u-tokyo.ac.jp/focus/en/articles/a_00404.html",
      note: "Publication in Science online on 10 July 2015 (Japan time) and the 4 cm separation between magnet and qubit.",
    },
    {
      title: "arXiv 1601.05513: Single microwave-photon detector using an artificial Λ-type three-level system",
      url: "https://arxiv.org/abs/1601.05513",
      note: "Authors, January 2016 submission, Nature Communications DOI, detection efficiency 0.66 ± 0.06 and reset time of about 400 ns.",
    },
    {
      title: "ar5iv: Entanglement-based single-shot detection of a single magnon with a superconducting qubit (arXiv:1910.09096)",
      url: "https://ar5iv.arxiv.org/html/1910.09096",
      note: "Authors, detection efficiency about 0.71, dark counts about 0.24 and 0.12, 200 ns detection time, qubit T1 and T2*, frequencies, dispersive shift and stated limitations.",
    },
    {
      title: "RCAST, University of Tokyo: news release on single-magnon detection (February 2020)",
      url: "https://www.rcast.u-tokyo.ac.jp/en/news/release/20200124.html",
      note: "Publication in Science, plain description of the sensor, and Nakamura’s quoted remark on single-shot detection and the link to axion searches.",
    },
    {
      title: "JST Science Japan: Japan’s first domestic quantum computer (19 May 2023)",
      url: "https://sj.jst.go.jp/stories/2023/s0519-01p.html",
      note: "27 March 2023 cloud launch, 64-qubit chip with 53 working, planar layout with perpendicular wiring, Q-LEAP partners, million-qubit figure, and Nakamura’s quoted words.",
    },
    {
      title: "RIKEN news: Fujitsu and RIKEN develop 256-qubit superconducting quantum computer (April 2025)",
      url: "https://www.riken.jp/en/news_pubs/news/2025/20250422_1/index.html",
      note: "256-qubit system at the RIKEN RQC-FUJITSU Collaboration Center, high-density implementation and thermal design, global access from Q1 FY2025, and the plan for 1,000 qubits in 2026.",
    },
    {
      title: "RIKEN news: Commentary on the 2025 Nobel Prize in Physics, by Yasunobu Nakamura (October 2025)",
      url: "https://www.riken.jp/en/news_pubs/news/2025/20251008_2/index.html",
      note: "RQC founded April 2021, the March 2023 machine named “A”, RQC’s non-superconducting approaches, and Nakamura’s quoted description of the prize-winning experiments.",
    },
  ],
};
