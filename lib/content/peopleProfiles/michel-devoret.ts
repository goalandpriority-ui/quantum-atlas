import type { Person } from "../people";

export const person: Person = {
  slug: "michel-devoret",
  name: "Michel H. Devoret",
  born: "1953",
  birthplace: "Paris, France",
  nationality: "French",
  field: "Experimental physics: superconducting quantum circuits",
  affiliations: [
    "CEA Saclay (Quantronics group)",
    "Yale University",
    "Collège de France",
    "University of California, Santa Barbara",
    "Google Quantum AI",
  ],
  era: "experiments",
  shortBio:
    "French experimental physicist who helped show in 1985 that an electric circuit obeys quantum mechanics, then spent four decades turning such circuits into qubits. Nobel Prize in Physics 2025.",
  whyTheyMatter:
    "Superconducting qubits, the kind used by Google, IBM and many university labs, rest on a simple claim: a circuit you can see under a microscope can behave like a single atom with discrete energy levels. Devoret was one of three people who tested that claim carefully at Berkeley in the mid-1980s, and the measurements earned a share of the 2025 Nobel Prize in Physics. He then built much of the toolkit that followed: the quantronium qubit at Saclay, co-authorship of the transmon design, the fluxonium, near-quantum-limited Josephson amplifiers and error-corrected qubits stored in microwave light. His career is a useful map of how a physics question became an engineering programme.",
  life: [
    { year: "1953", event: "Born in Paris, France." },
    { year: "1975", event: "Graduates from the École Nationale Supérieure des Télécommunications in Paris, trained first as a telecommunications engineer." },
    { year: "1982", event: "Receives his doctorate in Paris after graduate study in quantum optics, atomic physics and condensed matter physics." },
    { year: "1982–1984", event: "Postdoctoral researcher in John Clarke’s laboratory at the University of California, Berkeley, working on the quantum behaviour of Josephson junctions." },
    { year: "1985", event: "With John Martinis and John Clarke, publishes measurements of macroscopic quantum tunnelling out of the zero-voltage state of a Josephson junction (Physical Review Letters, 28 October 1985)." },
    { year: "1991", event: "Shares the Prix Ampère of the French Academy of Sciences with Daniel Esteve, his co-founder of the Quantronics group at CEA Saclay." },
    { year: "1995", event: "Promoted to director of research at CEA Saclay." },
    { year: "1999", event: "Spends a sabbatical year at Yale University." },
    { year: "2002", event: "The Saclay team publishes the quantronium, a superconducting circuit operated as a two-level system with programmable microwave pulses. The same year he joins Yale as a full professor of applied physics." },
    { year: "2003", event: "Elected to the American Academy of Arts and Sciences." },
    { year: "2004", event: "Shares the Europhysics-Agilent Prize of the European Physical Society with Daniel Esteve, Hans Mooij and Yasunobu Nakamura." },
    { year: "2007–2012", event: "Holds the chair of mesoscopic physics at the Collège de France and gives yearly lecture cycles there, while keeping his Yale laboratory." },
    { year: "2022", event: "Elected to the US National Academy of Sciences and begins advising Google Quantum AI part time." },
    { year: "2023", event: "Appointed chief scientist of Google Quantum AI." },
    { year: "2024", event: "Leaves the full-time Yale faculty in mid-2024 and moves part of his laboratory to the University of California, Santa Barbara." },
    { year: "2025", event: "Awarded one third of the Nobel Prize in Physics, shared with John Clarke and John M. Martinis." },
  ],
  story: [
    {
      heading: "An engineer’s start in Paris",
      paras: [
        "Michel Devoret was born in Paris in 1953. His first degree was not in physics at all: he graduated in 1975 from the École Nationale Supérieure des Télécommunications, the French grande école for telecommunications engineering. That training matters to the rest of the story. Much of his later work treats a quantum circuit the way a radio engineer treats a receiver, with impedances, resonators, amplifiers and noise budgets, rather than the way an atomic physicist treats an isolated atom.",
        "After the engineering degree he moved to the science faculty at Orsay, then part of the University of Paris-Sud. The Collège de France biography lists a postgraduate diploma (DEA) in quantum optics, a third-cycle thesis in atomic and molecular physics and finally a doctorate in condensed matter physics. The doctoral work was carried out in the condensed matter department at CEA Saclay, the French atomic and alternative energies commission’s large research campus south of Paris, and he completed it in 1982.",
        "That mix of optics, atomic physics and low-temperature electronics was unusual. Atomic physicists of the period knew how to drive transitions between discrete levels with tuned radiation and how to read out which level an atom was in. Condensed matter physicists knew how to make superconducting junctions and cool them to a fraction of a kelvin. Very few people were fluent in both, and the experiments that made Devoret’s name required exactly that combination: atomic-style spectroscopy carried out on an electrical device.",
      ],
    },
    {
      heading: "Berkeley, 1982–1984: the postdoc in John Clarke’s group",
      paras: [
        "In 1982 Devoret went to the University of California, Berkeley, as a postdoctoral researcher in the group of John Clarke, a British-born physicist who had been at Berkeley since 1969 and specialised in superconducting devices such as SQUIDs. John Martinis was a graduate student in the same group. A third physicist from Saclay, Daniel Esteve, also spent time in the lab and appears as a co-author on the first of the key papers.",
        "The group took on a question posed by the theorist Anthony Leggett in 1978. Quantum mechanics had been checked for electrons, atoms and small molecules. Did it also govern a single collective variable describing billions of particles at once? A superconducting junction offered a clean test, because the superconducting electrons, bound into Cooper pairs, move together and the whole circuit can be described by one number, the phase difference across the junction. If that phase behaved quantum mechanically, it could tunnel through an energy barrier and it would sit on discrete energy levels, just as an electron in an atom does.",
        "Earlier attempts by other groups had produced suggestive data, but critics pointed out that stray electrical noise could heat the junction and mimic the signatures being looked for. The Berkeley team’s contribution was to make the measurement airtight. They characterised every parameter of their junction in place, using the junction itself as the measuring instrument, so that the quantum prediction could be compared with the data without any adjustable constants. The Nobel committee’s popular summary places Devoret in the group as a postdoc by the mid-1980s, and the Collège de France biography dates his Berkeley stay to 1982–1984, the period in which he first measured the quantised levels of a junction.",
        "The papers came out in 1984 and 1985. A 1988 review in Science by Clarke, Andrew Cleland, Devoret, Esteve and Martinis gathered the results and described the junction, memorably, as a macroscopic nucleus with wires attached.",
      ],
    },
    {
      heading: "The physics: a ball in a tilted washboard",
      paras: [
        "To see what was measured, picture the phase difference across the junction as the position of a ball. The junction’s Josephson energy makes the ball’s potential a cosine, a row of identical hills and valleys. Passing a bias current through the junction tilts that row, so the landscape looks like a washboard leaning to one side. The Nobel scientific background writes the potential as proportional to minus the sum of cos δ and (I/I₀)δ, where δ is the phase, I is the bias current and I₀ is the junction’s critical current.",
        "While the ball rests in one of the valleys, the phase is constant in time and, by the Josephson relations, the voltage across the junction is zero. If the ball escapes over the lower lip of its valley it runs down the tilted washboard, the phase winds continuously and a voltage appears. So the experiment reduces to a stopwatch: raise the current, wait, and record how long the junction stays at zero voltage before it switches.",
        "There are two ways out of the valley. At higher temperature, thermal kicks occasionally lift the ball over the barrier, and the escape rate falls steeply as the temperature drops. At low enough temperature, quantum mechanics allows the ball to tunnel straight through the barrier, and the rate stops depending on temperature at all. The signature of macroscopic quantum tunnelling is therefore a flattening: below a crossover temperature, the measured escape rate stays put however much colder the sample gets.",
        "The second signature is spectroscopy. If the motion in the valley is quantised, the ball can only sit on discrete levels. A microwave signal tuned to the spacing between two levels is absorbed and lifts the system to a higher level, from which tunnelling is much faster. Sweeping the microwave frequency and watching the escape rate jump at particular frequencies maps out the level structure, in exactly the way an atomic physicist maps an atom’s spectrum.",
      ],
      worked: {
        title: "Why the experiment had to run at millikelvin temperatures",
        steps: [
          "The spectroscopy used microwaves near 2 GHz (Nobel scientific background). The energy of one 2 GHz photon is hf = 6.626 × 10⁻³⁴ J s × 2 × 10⁹ Hz ≈ 1.33 × 10⁻²⁴ J.",
          "Convert that to a temperature by dividing by Boltzmann’s constant, 1.381 × 10⁻²³ J/K: hf/k_B ≈ 0.096 K, or about 96 mK.",
          "At liquid helium temperature, 4.2 K, the thermal energy k_BT is about 44 times larger than hf. Thermal noise would wash out any level structure on that scale.",
          "The background quotes a ratio k_BT/hf = 0.29 for the spectroscopy run. Multiplying, T ≈ 0.29 × 96 mK ≈ 28 mK.",
          "At that ratio the Boltzmann factor for occupying a level one photon higher is exp(−1/0.29) = exp(−3.45) ≈ 0.03. The first excited level is still noticeably populated, which is why the analysis had to account for escape from more than one level.",
          "Lesson: level spacings of a few gigahertz correspond to a few tenths of a kelvin, so a circuit only shows its quantum ladder clearly when cooled into the tens of millikelvin and shielded from hotter electrical noise.",
        ],
      },
    },
    {
      heading: "Making the 1985 measurements believable",
      paras: [
        "The hard part was not the idea but the plumbing. Wires that run from a room-temperature laboratory into a dilution refrigerator carry electrical noise, and noise at gigahertz frequencies is just as good at pushing the ball over the barrier as real heat. The Berkeley group built filter stages, including copper-powder filters, that the Nobel background credits with more than 200 dB of attenuation between 0.1 and 12 GHz. A 200 dB cut reduces power by a factor of 10²⁰.",
        "The second safeguard was in-situ calibration. In the thermal regime the escape rate depends on the junction’s plasma frequency and damping in a known way, and in the 1984 resonant-activation paper the team used microwave absorption to read off those parameters directly. The 1985 tunnelling paper reports a junction quality factor of about 30, meaning an underdamped junction in which an excited state rings for many cycles before losing its energy. With every parameter measured, the predicted low-temperature tunnelling rate became a hard number rather than a fit.",
        "Each data point needed statistics. Tunnelling is random, so the team ramped the current thousands of times and built histograms of the current at which the junction switched. The background mentions 10³ to 10⁵ repetitions per temperature. From the histograms they extracted escape rates, and below the crossover those rates stopped changing with temperature and matched the zero-temperature macroscopic tunnelling prediction without free parameters, as the abstract of the October 1985 paper states.",
        "A companion paper, led by Martinis, reported the level structure: tunnelling from the first, second and third excited states once microwaves populated them. Together, the two results showed both halves of the Nobel citation, tunnelling and energy quantisation, in the same device.",
      ],
      table: {
        caption: "Key facts about the Berkeley junction experiments, as reported in the 1985 abstract and the Nobel scientific background",
        head: ["Item", "Value or description"],
        rows: [
          ["Device", "Current-biased, underdamped Josephson tunnel junction on a chip about 1 cm across"],
          ["Junction quality factor Q", "About 30"],
          ["Microwave filtering", "More than 200 dB of damping from 0.1 to 12 GHz"],
          ["Spectroscopy drive", "Microwaves near 2 GHz, with k_BT/hf = 0.29"],
          ["Repetitions per temperature", "Typically 10³ to 10⁵ switching events"],
          ["Low-temperature result", "Escape rate independent of temperature and in line with tunnelling theory, no adjustable parameters"],
          ["Key papers", "PRL 53, 1260 (1984); PRL 55, 1543 (1985); PRL 55, 1908 (1985)"],
        ],
      },
    },
    {
      heading: "Back at Saclay: founding Quantronics",
      paras: [
        "After Berkeley, Devoret returned to CEA Saclay and, with Daniel Esteve and Cristian Urbina, founded a research group they called Quantronics, at the Orme des Merisiers laboratory. The name combines quantum and electronics, and it describes the programme well: build electrical circuits whose behaviour is fully quantum, then learn to control and measure them.",
        "Through the late 1980s and the 1990s the group worked on circuits that move charge one carrier at a time. The Collège de France biography lists three achievements from this period: an electron pump, which transfers single electrons around a circuit in step with an applied clock signal; a direct observation that the charge carriers in a superconductor carry two electron charges, as Cooper pairs; and later the quantronium qubit. The single-electron work earned Devoret and Esteve the 1991 Prix Ampère of the French Academy of Sciences, and Devoret was promoted to director of research at CEA in 1995.",
        "The single-charge work also prepared the ground for qubits. A tiny superconducting island connected to a reservoir through a junction, called a Cooper pair box, has quantised states labelled by how many extra pairs sit on the island. In 1999 Yasunobu Nakamura and colleagues at NEC in Japan showed coherent oscillations between two such states, but the coherence lasted only about 3 nanoseconds according to the Nobel background. The open question at the turn of the century was whether a circuit qubit could be made to last long enough to be useful.",
        "In 1996 Devoret received the Descartes-Huygens Prize, and in 2004 he shared the Europhysics-Agilent Prize with Esteve, Hans Mooij and Nakamura, a grouping that reflects how small and closely linked the superconducting qubit community was at the time.",
      ],
    },
    {
      heading: "The quantronium: sitting where noise cannot reach",
      paras: [
        "The Quantronics answer to the 3 ns problem was the quantronium, published in Science in 2002 by Denis Vion, Abdel Aassime, Audrey Cottet, Philippe Joyez, Hugues Pothier, Cristian Urbina, Daniel Esteve and Devoret. The device is a Cooper pair box whose single junction is split into two, forming a loop with a third, much larger junction used for readout.",
        "The central idea is the optimal working point. The qubit frequency depends on two control knobs: the gate charge applied to the island and the magnetic flux through the loop. Noise on either knob shifts the frequency at random and scrambles the qubit’s phase. The Saclay team chose a bias point (gate charge of one half, zero flux, zero bias current) where the frequency is at a saddle point with respect to both knobs. There, small wiggles in charge or flux change the frequency only to second order, the way a marble at the bottom of a bowl barely changes height when nudged sideways.",
        "Readout used the big junction as a switch. A short current pulse, 100 ns long, was applied so that the large junction would switch to a finite voltage with a probability that depended on the qubit state. That is a direct descendant of the Berkeley switching measurements, now used as a detector rather than as the object of study.",
        "The numbers from the paper show the leap. The transition frequency sat near 16.5 GHz, the energy relaxation time T₁ was 1.8 µs and the Ramsey dephasing time was about 0.5 µs, measured at 15 mK. The abstract reports a coherence quality factor of 25,000. Compared with the 1999 Cooper pair box this was more than a hundredfold longer coherence, and it was enough for the authors to suggest that a solid-state processor based on such circuits could be envisaged.",
      ],
      worked: {
        title: "From a dephasing time to a quality factor",
        steps: [
          "The quantronium paper defines the coherence quality factor as Q_φ = π ν₀₁ T_φ, where ν₀₁ is the qubit frequency and T_φ the Ramsey dephasing time.",
          "Measured values: ν₀₁ ≈ 16.46 GHz and T_φ ≈ 0.50 µs.",
          "Q_φ = π × 16.46 × 10⁹ Hz × 0.50 × 10⁻⁶ s ≈ 3.1416 × 8,230 ≈ 25,900, which the abstract rounds to 25,000.",
          "Another reading of the same numbers: during T_φ the qubit phase advances ν₀₁ T_φ ≈ 8,200 full turns before it is lost, matching the paper’s statement of about 8,000 free precession turns.",
          "Why this matters: a gate takes a few to tens of oscillation periods. Thousands of periods of coherence means room for many operations, whereas 3 ns at a similar frequency allows only a few dozen periods in total.",
        ],
      },
    },
    {
      heading: "Yale and circuit quantum electrodynamics",
      paras: [
        "Devoret spent a sabbatical year at Yale in 1999 and joined the faculty in 2002 as a full professor of applied physics, with a secondary appointment in physics. At Yale he worked closely with Robert Schoelkopf and Steven Girvin. The three became the core of a superconducting quantum computing effort there, and Devoret was later a founding member of the Yale Quantum Institute, according to Yale’s announcement of his Nobel Prize.",
        "Their shared framework was circuit quantum electrodynamics, usually shortened to circuit QED. In cavity QED, an atom sits between two mirrors and exchanges energy with a single mode of light. Circuit QED replaces the atom with a superconducting qubit and the mirrors with a microwave resonator, a length of superconducting line that holds standing waves at gigahertz frequencies. The Nobel background dates the first circuit QED demonstrations to 2004, in papers by the Yale group. Devoret’s name is not on those first two papers, but the framework became the setting for nearly all of his later work.",
        "Circuit QED changed how qubits are read out. Instead of switching a junction, which destroys the state and heats the chip, one sends a weak microwave tone through the resonator. The resonator’s frequency shifts slightly depending on the qubit state, so the phase of the transmitted tone carries the answer. This dispersive readout can, in principle, leave the qubit in the state that was measured, a quantum non-demolition measurement. The catch is that the signal is tiny, a handful of microwave photons, which is why Devoret later put so much effort into amplifiers.",
        "From 2007 to 2012 Devoret also held the chair of mesoscopic physics at the Collège de France in Paris, giving a lecture cycle each year, before resigning the chair in 2013. Yale credits his group in this period with the first rudimentary solid-state quantum processor, work on predicting quantum jumps and an error-corrected memory that outlived its parts.",
      ],
    },
    {
      heading: "The transmon: trading charge sensitivity for anharmonicity",
      paras: [
        "The most widely used superconducting qubit today is the transmon, proposed in a 2007 Physical Review A paper by Jens Koch, Terri Yu, Jay Gambetta, Andrew Houck, David Schuster, Johannes Majer, Alexandre Blais, Devoret, Steven Girvin and Robert Schoelkopf. It is a Cooper pair box with a large capacitor in parallel, which raises the ratio of Josephson energy E_J to charging energy E_C from about one to several tens or hundreds.",
        "The trade-off is quantitative. Raising E_J/E_C makes the energy levels insensitive to stray charge on the island, because the dependence on gate charge, called the charge dispersion, falls off exponentially with the square root of 8E_J/E_C. The price is that the qubit becomes more like a plain harmonic oscillator, with nearly equal spacing between levels. That spacing difference, the anharmonicity, shrinks only as a weak power law. Because exponential beats power law, there is a broad window where charge noise is negligible but the levels are still distinct enough to address one transition at a time.",
        "Why does anharmonicity matter? In a perfectly harmonic oscillator every step of the ladder has the same energy, so a pulse tuned to lift the system from level 0 to level 1 would equally well lift it from 1 to 2 and onwards. You could never isolate two levels as a qubit. A Josephson junction is a nonlinear inductor, which makes each step slightly smaller than the one below, and that small mismatch is what lets a carefully shaped pulse talk only to the bottom pair.",
        "The quantronium, for comparison, operated at E_J/E_CP = 1.27, where E_CP is the charging energy for a Cooper pair. Since a Cooper pair carries twice the electron charge, E_CP is four times the single-electron E_C used in the transmon paper, so the quantronium ratio corresponds to E_J/E_C of about 5. The transmon paper’s own suggested range is roughly 20 up to well below 5 × 10⁴, with a worked device example at E_J/E_C = 85.",
      ],
      worked: {
        title: "Level spacings of a transmon and why a qubit can be isolated",
        steps: [
          "Use the example device from the transmon paper: E_J/h = 30 GHz and E_C/h = 0.35 GHz, so E_J/E_C ≈ 85.",
          "The plasma frequency is √(8E_J E_C)/h = √(8 × 30 × 0.35) GHz = √84 GHz ≈ 9.17 GHz.",
          "The paper’s approximate level formula gives a first transition f₀₁ ≈ √(8E_J E_C)/h − E_C/h ≈ 9.17 − 0.35 = 8.82 GHz.",
          "The next transition is smaller by E_C: f₁₂ ≈ 9.17 − 2 × 0.35 = 8.47 GHz. The anharmonicity is therefore about −350 MHz.",
          "A control pulse of duration τ has a frequency spread of roughly 1/τ. A 10 ns pulse spans about 100 MHz, comfortably narrower than the 350 MHz gap, so it can drive 0 ↔ 1 without strongly exciting 1 ↔ 2.",
          "Relative anharmonicity from the paper’s formula: −(8 × 85)^(−1/2) = −(680)^(−1/2) ≈ −0.038, or about 4 per cent of the qubit frequency.",
        ],
      },
      table: {
        caption: "Transmon charge sensitivity and anharmonicity versus E_J/E_C (maximum slope values from Koch et al. 2007; Hz values assume E_C/h = 0.35 GHz; anharmonicity from the formula −(8E_J/E_C)^(−1/2))",
        head: ["E_J/E_C", "Max |∂E₀₁/∂n_g| in units of E_C", "Same slope in hertz per unit gate charge", "Relative anharmonicity"],
        rows: [
          ["20", "7.3 × 10⁻²", "about 26 MHz", "−0.079"],
          ["50", "1.5 × 10⁻⁴", "about 53 kHz", "−0.050"],
          ["100", "8.9 × 10⁻⁸", "about 31 Hz", "−0.035"],
        ],
      },
    },
    {
      heading: "Fluxonium: a giant inductance made of junctions",
      paras: [
        "The transmon solves the charge-noise problem by drowning the island in capacitance. In 2009 Vladimir Manucharyan, Jens Koch, Leonid Glazman and Devoret, all then at Yale, published a different route in Science: the fluxonium. Here a small junction is shunted not by a capacitor but by a very large inductance. An inductor connects the island to ground for slow signals, so any offset charge simply drains away. The circuit becomes completely insensitive to the offset charges that plague the Cooper pair box, while keeping strong anharmonicity.",
        "The difficulty is that an ordinary coil of wire with the required inductance would be enormous and would carry its own stray capacitance. The Yale team built the inductance from a chain of 43 larger Josephson junctions in series. Each big junction behaves as a nearly lossless inductor at the qubit’s frequencies, because its Josephson energy is large and phase slips across it are suppressed. The paper reports that the 20 µm array had a microwave inductance about 10⁴ times the geometric inductance of a wire of the same length, a reactance near 20 kΩ at 10 GHz and a resistance below 1 Ω.",
        "The fitted energies were E_J ≈ 8.9 GHz, E_C ≈ 2.4 GHz and an inductive energy E_L ≈ 0.52 GHz, all in frequency units. The authors saw no charge jumps or drifts over 72 hours of data. The first coherence numbers were modest, with lower bounds of a few hundred nanoseconds, but the design has since become one of the main alternatives to the transmon, valued for its low transition frequencies and large anharmonicity.",
        "Fluxonium shows a habit that runs through Devoret’s work: when a component does not exist, build it from junctions. The same move appears in his amplifiers, which are also arrays and rings of junctions arranged to give a precise nonlinear response.",
      ],
      worked: {
        title: "How big is the fluxonium inductance?",
        steps: [
          "The inductive energy of a superconducting loop is E_L = (Φ₀/2π)²/L, where Φ₀ = h/2e ≈ 2.068 × 10⁻¹⁵ Wb is the flux quantum. So Φ₀/2π ≈ 3.29 × 10⁻¹⁶ Wb.",
          "The paper gives E_L/h ≈ 0.52 GHz, so E_L ≈ 6.626 × 10⁻³⁴ × 0.52 × 10⁹ ≈ 3.45 × 10⁻²⁵ J.",
          "Rearranging: L = (Φ₀/2π)²/E_L ≈ (1.08 × 10⁻³¹)/(3.45 × 10⁻²⁵) ≈ 3.1 × 10⁻⁷ H, or about 310 nH.",
          "Shared over 43 array junctions, that is roughly 7.3 nH per junction.",
          "Check against the paper: the reactance at 10 GHz is 2π × 10¹⁰ × 3.1 × 10⁻⁷ ≈ 2.0 × 10⁴ Ω, matching the reported value of about 20 kΩ.",
          "For scale, a straight 20 µm wire has an inductance of order tens of picohenries, thousands of times smaller, which is why the array is needed.",
        ],
      },
      table: {
        caption: "Three circuit qubits from Devoret’s groups, with parameters reported in the original papers",
        head: ["Qubit (year)", "Key parameters", "Coherence reported", "Main protection"],
        rows: [
          ["Quantronium (2002)", "ν₀₁ ≈ 16.5 GHz; E_J/E_CP = 1.27; 15 mK", "T₁ = 1.8 µs; T_φ ≈ 0.5 µs; Q_φ ≈ 25,000", "Optimal working point, first-order insensitive to charge and flux"],
          ["Transmon (2007 design paper)", "Example E_J = 30 GHz, E_C = 0.35 GHz (ratio 85)", "Design study; predicted large reduction in charge dephasing", "Large E_J/E_C makes charge dispersion exponentially small"],
          ["Fluxonium (2009)", "E_J ≈ 8.9 GHz, E_C ≈ 2.4 GHz, E_L ≈ 0.52 GHz; 43-junction array", "Lower bounds 350 ns (0–1), 250 ns (0–2), 80 ns (0–3)", "Inductive shunt removes offset-charge sensitivity"],
        ],
      },
    },
    {
      heading: "Listening at the quantum limit: Josephson amplifiers",
      paras: [
        "Dispersive readout sends only a few microwave photons through the resonator, and the first amplifier in the chain decides how much of that signal survives. A conventional transistor amplifier at a few kelvin adds noise equal to many photons, so for years superconducting qubits could not be read out in a single shot. Devoret’s group spent much of the 2000s and 2010s building amplifiers out of Josephson junctions that approach the fundamental limit set by quantum mechanics.",
        "That limit depends on what the amplifier does. A phase-sensitive amplifier boosts one quadrature of the signal and squeezes the other, and in principle it can add no noise. A phase-preserving amplifier boosts both quadratures equally, as an ordinary audio amplifier does, and quantum mechanics then requires it to add at least half a photon of noise at the signal frequency, ½hf. The extra half photon is the price of measuring both quadratures at once, which the uncertainty principle forbids doing perfectly.",
        "In 2010 Nicolas Bergeal, Flavius Schackert, Michael Metcalfe, R. Vijay, Vladimir Manucharyan, Luigi Frunzio, Daniel Prober, Robert Schoelkopf, Steven Girvin and Devoret reported a phase-preserving amplifier built around a Josephson ring modulator, a ring of four junctions that mixes three microwave modes. A pump at 8.85 GHz supplied energy, a signal near 1.63 GHz was amplified and an idler appeared near 7.22 GHz, with the pump frequency equal to the sum of the other two. The paper reports gains up to 44 dB, a system noise temperature of 125 mK against an ideal quantum-limit value of 37 mK, about 3.4 times the limit, and a noise level 20 to 40 times lower than the best commercial transistor amplifiers.",
        "Later versions of these Josephson parametric amplifiers became standard equipment. They are what made it routine to read a superconducting qubit in a single shot, and fast single-shot readout is a precondition for repeated error-correction cycles.",
      ],
      worked: {
        title: "Half a photon of noise in kelvin",
        steps: [
          "Take a typical qubit readout frequency of 6 GHz. One photon has energy hf = 6.626 × 10⁻³⁴ × 6 × 10⁹ ≈ 3.98 × 10⁻²⁴ J.",
          "Half a photon is ½hf ≈ 1.99 × 10⁻²⁴ J. Dividing by k_B = 1.381 × 10⁻²³ J/K gives an equivalent noise temperature of about 0.144 K, or 144 mK.",
          "So a perfect phase-preserving amplifier at 6 GHz behaves like a resistor at roughly 0.14 K. Nothing that amplifies both quadratures can do better.",
          "Gain in decibels converts as G = 10^(dB/10). The 44 dB peak gain in the 2010 paper is a power gain of about 25,000; 40 dB is 10,000.",
          "The paper’s measured noise ratio: 125 mK divided by 37 mK ≈ 3.4, matching its statement that the device worked within a factor of about three of the quantum limit.",
        ],
      },
    },
    {
      heading: "Cats in a box: storing qubits in microwave light",
      paras: [
        "A transmon has two useful levels and many ways to lose them. A microwave resonator, by contrast, has an infinite ladder of levels and one dominant error: losing a photon. From the early 2010s Devoret and his colleagues, including the theorist Mazyar Mirrahimi and Zaki Leghtas, pursued the idea of storing a qubit in a resonator’s states of light and using that larger space to build in protection. This is called a bosonic code.",
        "The best-known version is the cat qubit. A coherent state, written |α⟩, is the quantum version of a classical oscillating field with amplitude α and mean photon number |α|². The states |+α⟩ and |−α⟩ point in opposite directions in phase space. Superpositions of the two are named after Schrödinger’s cat because they combine two distinguishable classical fields. In 2013 Mirrahimi, Leghtas, Victor Albert, Steven Touzard, Schoelkopf, Liang Jiang and Devoret proposed stabilising such states with engineered two-photon driven dissipation: a process that adds and removes photons in pairs, so the resonator is pulled back towards the two-state space whenever it drifts. In their analysis this protects the encoded qubit against dephasing, while single-photon loss remains as an error to handle separately; a four-photon variant protects against photon loss as well.",
        "The key consequence is biased noise. Flipping |+α⟩ into |−α⟩ requires the field to travel all the way across phase space, and the stabilising process fights every step. The rate of such bit flips falls exponentially as |α|² grows. Phase flips, by contrast, are caused by single photon loss and grow only linearly with |α|². A qubit whose errors are overwhelmingly of one type can be protected by a much simpler outer code, such as a repetition code, instead of a full surface code.",
        "The idea was tested in steps. A 2015 Science paper with Devoret as senior author showed a resonator confined by two-photon loss. In 2020, a Paris group led by Leghtas reported the exponential suppression directly; Devoret was not an author of that paper, which built on the earlier proposals. Companies have since adopted cat qubits as their main hardware approach.",
      ],
      worked: {
        title: "How fast does a cat qubit’s bit-flip time grow?",
        steps: [
          "The 2020 experiment by Lescanne and colleagues measured that each added photon in the cat state multiplied the bit-flip time by about 4.2.",
          "Exponential growth means the factor compounds: going from |α|² = 1 to |α|² = 3.5 multiplies the time by 4.2^2.5 ≈ 36.",
          "The paper reports a bit-flip time of about 0.8 ms at |α|² ≈ 3.5. Working backwards, the time at |α|² = 1 would be roughly 0.8 ms / 36 ≈ 22 µs.",
          "Phase flips grow linearly: the paper models their rate as Γ = 2|α|²/T₁,eff with T₁,eff ≈ 2.0 µs. At |α|² = 3.5, Γ = 7/(2.0 µs) = 3.5 per microsecond, a phase-flip time of about 0.29 µs.",
          "The ratio of bit-flip to phase-flip time is then about 0.8 ms / 0.29 µs ≈ 2,800. That bias is what allows a simple repetition code to handle the remaining phase flips.",
          "The trade-off is explicit: more photons buy exponentially rarer bit flips but linearly more phase flips, so the photon number is a design choice, not something to push without limit.",
        ],
      },
      table: {
        caption: "Cat-qubit bit-flip and phase-flip figures from Lescanne et al., Nature Physics 2020 (arXiv:1907.11729)",
        head: ["Quantity", "Reported value"],
        rows: [
          ["Bit-flip time gain per added photon", "About ×4.2 (simulation: ×3.7)"],
          ["Bit-flip time at |α|² ≈ 3.5", "About 0.8 ms"],
          ["Saturation", "About 1 ms for |α|² ≥ 5"],
          ["Resonator intrinsic lifetime T₁", "3.0 µs"],
          ["Improvement over intrinsic lifetime", "About 300-fold"],
          ["Phase-flip rate model", "Γ = 2|α|²/T₁,eff with T₁,eff ≈ 2.0 µs"],
        ],
      },
    },
    {
      heading: "Beyond break-even",
      paras: [
        "Quantum error correction has a simple scorecard that is hard to meet. An encoded qubit is only worth the trouble if it lasts longer than the best physical component used to build it. Below that break-even point, the extra parts and operations add more errors than the code removes. For many years experiments demonstrated pieces of error correction without crossing that line.",
        "Devoret’s Yale group, working with Schoelkopf and Girvin, approached break-even with bosonic codes stored in high-quality three-dimensional microwave cavities, where photons can live for milliseconds. Yale’s Nobel announcement credits the group with the first system to preserve a qubit longer than the lifetime of its constituent parts, and with a device that combined cat-state superpositions with the correction of errors.",
        "The clearest number comes from a 2023 Nature paper by Volodymyr Sivak, Alec Eickbusch, Baptiste Royer, Suhas Singh, Ioannis Tsioutsios, Suhas Ganjam, Alessandro Miano, Benjamin Brock, Andy Ding, Luigi Frunzio, Steven Girvin, Robert Schoelkopf and Devoret, titled “Real-time quantum error correction beyond break-even”. The abstract reports a fully stabilised logical qubit whose coherence exceeded that of the best imperfect component in its correction loop by a gain of G = 2.27 ± 0.07. The authors credit two ingredients: improvements in superconducting circuit fabrication and the use of model-free reinforcement learning to tune the control.",
        "A gain of 2.27 means the logical qubit lived more than twice as long as the best thing it was made from. That is a single logical qubit, not a computer, and it does not by itself show that errors keep shrinking as codes are made larger. But it was a direct demonstration that active correction can pay for itself in a superconducting device, which is the premise on which every fault-tolerant roadmap depends.",
      ],
    },
    {
      heading: "Google, Santa Barbara and the Nobel Prize",
      paras: [
        "In 2022 Devoret was elected to the US National Academy of Sciences and began advising Google Quantum AI part time. In 2023 he was appointed the team’s chief scientist; the Nobel popular summary lists his role as chief scientist for quantum hardware. In mid-2024 he left the full-time Yale faculty, keeping the title of professor emeritus and research professor, and part of his laboratory moved to the University of California, Santa Barbara, where he holds a part-time professorship in physics. His UCSB group lists quantum sensing and quantum measurement as its interests.",
        "On 7 October 2025 the Royal Swedish Academy of Sciences awarded the Nobel Prize in Physics in equal thirds to John Clarke, Devoret and John M. Martinis, “for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit”. The Nobel facts page lists Devoret’s affiliations at the time as Yale University, the University of California, Santa Barbara, and Google Quantum AI in Santa Barbara. Martinis, the graduate student of 1985, went on to lead Google’s hardware effort before founding his own company; Clarke, the group leader, was by then emeritus at Berkeley.",
        "The citation is narrow on purpose. It honours the mid-1980s measurements, not the qubits that followed. The popular summary makes the connection explicit, noting that the lowest energy level of such a circuit and the first step above it can serve as the zero and one of a qubit. The prize also brought attention to how long the path was: four decades separate the Berkeley histograms from error-corrected memories, and almost every step in between required a new device rather than a new idea.",
        "Yale’s announcement quotes a principle Devoret has given for his work: results should be true, novel and meaningful. His career shows the first of those most clearly. The 1985 result was persuasive because the group removed every free parameter, and the same insistence on calibrated, quantitative comparison runs through the quantronium, the amplifier papers and the break-even measurements.",
      ],
    },
    {
      heading: "What the work did not show, and where things stand",
      paras: [
        "The 1985 experiments showed that one collective variable of a superconducting circuit is quantised and can tunnel. They did not show a superposition of two macroscopically distinct states that could be observed coherently, and they did not involve any qubit operations. The junction was a single, fixed system measured destructively by switching. The coherent control of circuit states came more than a decade later, from Nakamura’s 1999 experiment and from the quantronium and phase qubits of 2002.",
        "The quantronium proved coherence could reach microseconds but was hard to operate: its readout was destructive, its efficiency was 0.6 rather than the 0.95 expected and its parameters were sensitive to fabrication. Most groups moved to transmons. The fluxonium’s first coherence times were short, and it took further materials work before the design was competitive. The 2010 ring-modulator amplifier was within a factor of about three of the quantum limit but had narrow bandwidth, and the paper itself names a target of 20 dB gain over 10 MHz as the next step.",
        "Cat qubits suppress bit flips exponentially, but the 2020 experiment saw the gain saturate near 1 ms, which the authors trace to imperfections in the measurement apparatus, and phase flips still need an outer code. The 2023 beyond-break-even result concerned one logical qubit. None of these results is a working fault-tolerant computer, and claims by companies about timelines for such machines remain claims rather than demonstrated results.",
        "As of late 2026, superconducting circuits are one of several leading hardware platforms alongside trapped ions, neutral atoms and photonics. The transmon remains the workhorse, fluxonium and cat qubits are active alternatives, and Josephson parametric amplifiers sit at the front of nearly every readout chain. All of them descend from the same starting point Devoret helped establish: an electrical circuit can be treated, measured and engineered as an artificial atom.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Macroscopic quantum tunnelling and energy levels in a Josephson junction",
      year: "1984–1985",
      description:
        "With John Martinis and John Clarke at Berkeley, Devoret measured how a current-biased Josephson junction escapes its zero-voltage state. Below a crossover temperature the escape rate stopped depending on temperature and matched the quantum tunnelling prediction with no adjustable parameters, and microwave spectroscopy revealed discrete energy levels. Every junction parameter was measured in place, which removed the objections that had dogged earlier experiments. This work is the basis of the 2025 Nobel Prize.",
    },
    {
      title: "The quantronium qubit",
      year: "2002",
      description:
        "With the Quantronics group at CEA Saclay, Devoret helped build a Cooper pair box operated at an optimal working point where its frequency is insensitive to first order to charge and flux noise. The device reached a coherence quality factor of about 25,000, a Ramsey dephasing time near 0.5 µs and T₁ of 1.8 µs at 15 mK. It was the first circuit qubit with coherence long enough to suggest a practical processor.",
    },
    {
      title: "Co-author of the transmon design",
      year: "2007",
      description:
        "Devoret was one of ten authors of the Physical Review A paper that proposed the transmon, led by Jens Koch with the Yale theory and experiment groups. The design raises E_J/E_C so that charge dispersion falls exponentially while anharmonicity falls only as a power law. The transmon became the most widely used superconducting qubit, including in Google and IBM processors.",
    },
    {
      title: "The fluxonium qubit",
      year: "2009",
      description:
        "With Vladimir Manucharyan, Jens Koch and Leonid Glazman, Devoret introduced a qubit that shunts a small junction with a very large inductance made from an array of 43 larger junctions. The inductive shunt makes the circuit completely insensitive to offset charges while keeping strong anharmonicity. Fluxonium is now one of the main alternatives to the transmon.",
    },
    {
      title: "Near-quantum-limited Josephson amplification",
      year: "2010",
      description:
        "Devoret’s group built phase-preserving amplifiers from Josephson junctions, including the Josephson ring modulator reported in Nature in 2010. That device reached gains up to 44 dB with a noise temperature about 3.4 times the quantum limit of half a photon. Amplifiers of this family made single-shot dispersive readout of superconducting qubits routine.",
    },
    {
      title: "Dissipatively protected cat qubits",
      year: "2013–2015",
      description:
        "With Mazyar Mirrahimi, Zaki Leghtas and colleagues, Devoret proposed storing a qubit in superpositions of coherent states of a microwave resonator and stabilising them with engineered two-photon dissipation. The scheme gives a qubit whose bit flips are suppressed exponentially with photon number, producing strongly biased noise. The group demonstrated the confining two-photon loss in a 2015 Science paper.",
    },
    {
      title: "Error correction beyond break-even",
      year: "2023",
      description:
        "In a 2023 Nature paper led by Volodymyr Sivak with Devoret as senior author, a fully stabilised logical qubit outlived the best physical component in its correction loop by a factor of 2.27 ± 0.07. The work combined improved fabrication with reinforcement-learning control, and showed that active error correction can pay for itself in superconducting hardware.",
    },
  ],
  honors: [
    { year: "1991", name: "Prix Ampère of the French Academy of Sciences (shared with Daniel Esteve)" },
    { year: "1996", name: "Descartes-Huygens Prize" },
    { year: "2003", name: "Member, American Academy of Arts and Sciences" },
    { year: "2004", name: "Europhysics-Agilent Prize of the European Physical Society (shared with Daniel Esteve, Hans Mooij and Yasunobu Nakamura)" },
    { year: "2022", name: "Member, US National Academy of Sciences" },
    { year: "2025", name: "Nobel Prize in Physics (shared with John Clarke and John M. Martinis)" },
  ],
  publications: [
    {
      title: "Measurements of Macroscopic Quantum Tunneling out of the Zero-Voltage State of a Current-Biased Josephson Junction",
      year: "1985",
      venue: "Physical Review Letters 55, 1908",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1908",
    },
    {
      title: "Manipulating the Quantum State of an Electrical Circuit",
      year: "2002",
      venue: "Science",
      url: "https://arxiv.org/abs/cond-mat/0205343",
    },
    {
      title: "Charge-insensitive qubit design derived from the Cooper pair box",
      year: "2007",
      venue: "Physical Review A 76, 042319",
      url: "https://arxiv.org/abs/cond-mat/0703002",
    },
    {
      title: "Fluxonium: single Cooper pair circuit free of charge offsets",
      year: "2009",
      venue: "Science",
      url: "https://arxiv.org/pdf/0906.0831",
    },
    {
      title: "Phase-preserving amplification near the quantum limit with a Josephson ring modulator",
      year: "2010",
      venue: "Nature",
      url: "https://arxiv.org/pdf/0912.3407",
    },
    {
      title: "Dynamically protected cat-qubits: a new paradigm for universal quantum computation",
      year: "2014",
      venue: "New Journal of Physics 16, 045014",
      url: "https://arxiv.org/abs/1312.2017",
    },
    {
      title: "Real-time quantum error correction beyond break-even",
      year: "2023",
      venue: "Nature 616, 50–55",
      url: "https://ideas.repec.org/a/nat/nature/v616y2023i7955d10.1038_s41586-023-05782-6.html",
    },
  ],
  legacy: [
    "Devoret’s first legacy is evidential. Before 1985 it was reasonable to doubt that a collective variable of a large electrical circuit would obey quantum mechanics cleanly, because the circuit is coupled to wires, heat and noise. The Berkeley measurements, with every parameter calibrated in place, settled the question and made the idea of a circuit as an artificial atom respectable. Without that, nobody would have invested decades in superconducting qubits.",
    "His second legacy is a set of devices and design principles that other labs use daily. The optimal working point from the quantronium, the large E_J/E_C of the transmon, the inductive shunt of the fluxonium and the junction-based parametric amplifier are all standard vocabulary in superconducting hardware. Each answered a specific noise problem with a specific circuit change, and each came with numbers that could be checked.",
    "Third, he pushed the field towards treating error correction as a hardware design problem. The cat-qubit and bosonic-code work argued that the physical system itself can be shaped so that its errors are biased or easier to correct, reducing the overhead an outer code must carry. That line of thinking now shapes several commercial efforts and research programmes on biased-noise architectures.",
    "Finally, his career connects three institutions that trained a large share of the superconducting qubit community: the Quantronics group at Saclay, the Yale applied physics groups he shared with Schoelkopf and Girvin, and Google Quantum AI. Many people who went on to lead hardware groups passed through one of those labs, and the habits of careful calibration and quantitative comparison travelled with them.",
  ],
  misconceptions: [
    {
      myth: "The 2025 Nobel Prize was awarded for building a quantum computer.",
      fact: "The citation is for the discovery of macroscopic quantum tunnelling and energy quantisation in an electric circuit, based on experiments at Berkeley in 1984–1985. The committee noted that such circuits later became the basis of superconducting qubits, but the prize honours the original measurements, not any processor.",
    },
    {
      myth: "Macroscopic here means a quantum effect you could see with the naked eye, like a cat being both alive and dead.",
      fact: "The circuit sat on a chip about a centimetre across. What was macroscopic was the variable being measured: the phase difference across the junction, a single quantity shared by billions of Cooper pairs. The experiment measured tunnelling of that variable and its discrete energy levels, not a visible superposition.",
    },
    {
      myth: "Devoret invented the transmon by himself in 2002.",
      fact: "The transmon was proposed in a 2007 Physical Review A paper with ten authors, led by Jens Koch, with Devoret as one co-author alongside Girvin, Schoelkopf and others. In 2002 Devoret’s Saclay group published the quantronium, a different Cooper-pair-box design, and he moved to Yale.",
    },
    {
      myth: "Cat qubits remove the need for error correction.",
      fact: "Cat qubits suppress bit flips exponentially with photon number, but phase flips increase linearly with it. A 2020 experiment also saw the bit-flip time saturate near 1 ms. The intended use is a biased-noise qubit protected further by an outer code such as a repetition code.",
    },
    {
      myth: "A perfect amplifier adds no noise at all.",
      fact: "An amplifier that boosts both quadratures of a signal equally must add at least half a photon of noise at the signal frequency, about 0.14 K of noise temperature at 6 GHz. Only a phase-sensitive amplifier, which boosts one quadrature and squeezes the other, can in principle add none.",
    },
  ],
  faq: [
    {
      q: "What did Michel Devoret win the Nobel Prize for?",
      a: "He shared the 2025 Nobel Prize in Physics with John Clarke and John M. Martinis, each receiving one third, for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit. The work was done at Berkeley in 1984 and 1985, when Devoret was a postdoc in Clarke’s group and Martinis a graduate student. They showed that a superconducting junction escapes its zero-voltage state by tunnelling at low temperature, and that microwaves are absorbed only at frequencies matching discrete energy levels.",
    },
    {
      q: "Where was Devoret working when he received the prize?",
      a: "The Nobel facts page lists three affiliations: Yale University in New Haven, the University of California, Santa Barbara, and Google Quantum AI in Santa Barbara. He had left the full-time Yale faculty in mid-2024 but kept emeritus and research professor titles there. His UCSB page describes a part-time professorship in physics from 2024, and he has been chief scientist of Google Quantum AI since 2023 after advising the team from 2022.",
    },
    {
      q: "What was Devoret’s role in the 1985 experiments?",
      a: "He was the postdoctoral researcher in John Clarke’s Berkeley group from 1982 to 1984 and is first author of the October 1985 tunnelling paper in Physical Review Letters, with Martinis and Clarke. The Collège de France biography says he first measured the quantised levels of a junction during that stay. Martinis led the companion paper on energy-level quantisation. The Nobel materials present the work as a joint effort of the three.",
    },
    {
      q: "What is the Quantronics group?",
      a: "Quantronics is a research group at CEA Saclay, near Paris, founded by Devoret, Daniel Esteve and Cristian Urbina after Devoret returned from Berkeley. It studies electrical circuits that behave quantum mechanically. Its results include an electron pump that moves single electrons in step with a clock signal, a direct observation that superconducting charge carriers have twice the electron charge, and the 2002 quantronium qubit. Devoret became a CEA director of research in 1995.",
    },
    {
      q: "What is the quantronium and why was it important?",
      a: "The quantronium is a superconducting qubit published by the Saclay group in 2002. It is a Cooper pair box with a split junction in a loop, operated at a bias point where its frequency is insensitive to first order to charge and flux noise. It reached a coherence quality factor of about 25,000, with a dephasing time near 0.5 µs, more than a hundred times longer than the first Cooper pair box oscillations of 1999. That made circuit qubits look practical.",
    },
    {
      q: "Did Devoret invent the transmon?",
      a: "He was a co-author, not the sole inventor. The transmon was proposed in 2007 by Jens Koch and nine co-authors, including Devoret, Girvin and Schoelkopf at Yale. The paper showed that adding a large shunt capacitance to a Cooper pair box makes its levels exponentially insensitive to stray charge while keeping enough anharmonicity to address one transition. The transmon is now the most common superconducting qubit design.",
    },
    {
      q: "How is fluxonium different from a transmon?",
      a: "A transmon suppresses charge noise with a large capacitor; a fluxonium removes it with a large inductor. In the 2009 fluxonium paper the inductor was a chain of 43 Josephson junctions with an inductance around 300 nH, enough to drain away offset charge completely. Fluxonium keeps a much larger anharmonicity than a transmon and can operate at low transition frequencies, which is why it has become a leading alternative for high-fidelity gates.",
    },
    {
      q: "Why are Josephson parametric amplifiers important for quantum computers?",
      a: "Superconducting qubits are read by sending a few microwave photons through a resonator. The signal is so weak that the first amplifier decides whether a single measurement can tell zero from one. Transistor amplifiers add the equivalent of many photons of noise. Josephson amplifiers, developed in part by Devoret’s group, approach the quantum limit of half a photon for phase-preserving amplification, making fast single-shot readout and repeated error-correction cycles possible.",
    },
    {
      q: "What is a cat qubit?",
      a: "A cat qubit stores information in superpositions of two coherent states of a microwave resonator with opposite phase, named after Schrödinger’s cat. Devoret, Mirrahimi, Leghtas and colleagues proposed stabilising these states with two-photon driven dissipation. The resulting qubit has bit flips that become exponentially rarer as the photon number grows, at the cost of phase flips that grow linearly. The strongly biased noise allows simpler error-correcting codes on top.",
    },
    {
      q: "What does beyond break-even mean?",
      a: "Break-even is the point where an error-corrected logical qubit lasts as long as the best physical part used to build it. Beyond break-even, the correction does more good than the extra hardware does harm. In 2023 a Yale team with Devoret as senior author reported a logical qubit whose coherence exceeded its best component by a factor of 2.27 ± 0.07. It was a single qubit, not a scalable processor.",
    },
    {
      q: "Is Devoret a physicist or an engineer by training?",
      a: "Both. His first degree, in 1975, was from the École Nationale Supérieure des Télécommunications in Paris, an engineering school. He then trained in quantum optics, atomic physics and condensed matter physics, completing his doctorate in 1982. At Yale he was a professor of applied physics. The engineering background shows in his work’s attention to impedance, noise and amplifier design.",
    },
  ],
  famousQuote: {
    text: "You do the best work that you can. The results of that work have to be true, novel, and meaningful.",
    source: "Attributed to Devoret by Yale President Maurie McInnis, Yale News, 7 October 2025",
  },
  related: [
    { label: "Transmon", href: "/dictionary/transmon" },
    { label: "Fluxonium", href: "/dictionary/fluxonium" },
    { label: "Cat qubit", href: "/dictionary/cat-qubit" },
    { label: "Josephson junction", href: "/dictionary/josephson-junction" },
    { label: "Josephson parametric amplifier", href: "/dictionary/josephson-parametric-amplifier" },
    { label: "Anharmonicity", href: "/dictionary/anharmonicity" },
    { label: "Quantum tunnelling", href: "/learn/quantum-tunnelling" },
    { label: "Quantum memory break-even", href: "/dictionary/quantum-memory-break-even" },
    { label: "Dispersive readout", href: "/dictionary/dispersive-readout" },
    { label: "Transmon lab", href: "/transmon-lab" },
  ],
  relatedPeople: ["john-clarke", "john-martinis", "serge-haroche", "david-wineland", "john-preskill"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Michel H. Devoret: Facts (Nobel Prize in Physics 2025)",
      url: "https://www.nobelprize.org/prizes/physics/2025/devoret/facts/",
      note: "Nobel facts page: birth year 1953 and birthplace Paris, prize motivation, one-third prize share, and affiliations at the time of the award (Yale, UC Santa Barbara, Google Quantum AI).",
    },
    {
      title: "The Nobel Prize in Physics 2025: Popular information",
      url: "https://www.nobelprize.org/prizes/physics/2025/popular-information/2",
      note: "Checked the outline of the Berkeley experiment (chip about 1 cm, zero-voltage state, microwave absorption), Devoret’s role as a postdoc after a Paris doctorate, and his listed role as chief scientist for quantum hardware at Google Quantum AI.",
    },
    {
      title: "Scientific background to the Nobel Prize in Physics 2025 (Royal Swedish Academy of Sciences)",
      url: "https://www.kva.se/app/uploads/2025/10/nobel-physics-2025-scientific-background_ed8rhfgb03.pdf",
      note: "Washboard potential, Leggett 1978 proposal, filtering above 200 dB from 0.1 to 12 GHz, 2 GHz spectroscopy with k_BT/hf = 0.29, 10³ to 10⁵ repetitions, the 1984–1985 PRL references, Nakamura 1999 coherence of about 3 ns, circuit QED 2004 and transmon 2007.",
    },
    {
      title: "Yale’s Michel H. Devoret wins 2025 Nobel Prize in Physics (Yale News)",
      url: "https://news.yale.edu/2025/10/07/yales-michel-h-devoret-wins-2025-nobel-prize-physics",
      note: "Sabbatical year at Yale in 1999, joining the faculty in 2002, retirement from full-time faculty in mid-2024, collaboration with Schoelkopf and Girvin, Yale Quantum Institute, list of honours and the quote attributed to Devoret. Its statement that the transmon was designed in 2002 was not used because the transmon paper dates from 2007.",
    },
    {
      title: "Michel Devoret: biography, Collège de France",
      url: "https://www.college-de-france.fr/en/chair/michel-devoret-mesoscopic-physics-statutory-chair/biography",
      note: "Born Paris 1953; DEA in quantum optics at Orsay; postdoc in Clarke’s Berkeley lab 1982–1984; co-founding of Quantronics with Esteve and Urbina; electron pump, Cooper pair charge and quantronium; mesoscopic physics chair and resignation in 2013; prizes of 1991, 1996, 2003 and 2004.",
    },
    {
      title: "Michel H. Devoret, QumuLab, UC Santa Barbara",
      url: "https://qumulab.physics.ucsb.edu/people/michel-h-devoret",
      note: "Dated career: 1975 engineering degree, 1982 PhD, two postdoc years at Berkeley, 1995 CEA director of research, 2002 Yale, 2007–2012 Collège de France lectures, 2022 NAS and Google advising, 2023 chief scientist, 2024 move to UCSB, research interests.",
    },
    {
      title: "Devoret, Martinis and Clarke, Phys. Rev. Lett. 55, 1908 (1985), abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1908",
      note: "Title, authors, publication date of 28 October 1985, in-situ parameter measurement, temperature-independent escape rate matching tunnelling theory with no adjustable parameters, and junction Q of about 30.",
    },
    {
      title: "Vion et al., Manipulating the quantum state of an electrical circuit (arXiv:cond-mat/0205343)",
      url: "https://arxiv.org/abs/cond-mat/0205343",
      note: "Abstract page and full text: authors, Q_φ of 25,000, 16.5 GHz transition, E_J/E_CP of 1.27, T₁ of 1.8 µs, T_φ of 0.5 µs, 15 mK, optimal working point, 100 ns readout pulse and readout efficiency of 0.6.",
    },
    {
      title: "Koch et al., Charge-insensitive qubit design derived from the Cooper pair box (arXiv:cond-mat/0703002)",
      url: "https://arxiv.org/abs/cond-mat/0703002",
      note: "Abstract page and full text: author list including Devoret, Phys. Rev. A 76, 042319, charge dispersion and anharmonicity formulas, slope values at E_J/E_C of 20, 50 and 100, and the example device with E_J = 30 GHz and E_C = 0.35 GHz.",
    },
    {
      title: "Manucharyan, Koch, Glazman and Devoret, Fluxonium (arXiv:0906.0831)",
      url: "https://arxiv.org/pdf/0906.0831",
      note: "Full text: 43-junction array, fitted E_J, E_C and E_L, inductance about 10⁴ times geometric, reactance near 20 kΩ at 10 GHz, coherence lower bounds and 72 hours without charge jumps.",
    },
    {
      title: "Bergeal et al., Phase-preserving amplification near the quantum limit with a Josephson ring modulator (arXiv:0912.3407)",
      url: "https://arxiv.org/pdf/0912.3407",
      note: "Full text: author list, pump 8.85 GHz, signal 1.631 GHz, idler 7.219 GHz, gain up to 44 dB, noise temperature 125 mK versus 37 mK quantum limit, half-photon minimum added noise and future bandwidth target.",
    },
    {
      title: "Mirrahimi et al., Dynamically protected cat-qubits (arXiv:1312.2017)",
      url: "https://arxiv.org/abs/1312.2017",
      note: "Authors including Devoret, submission date December 2013, DOI for New Journal of Physics, and the two-photon and four-photon driven dissipation schemes and which errors each protects against.",
    },
    {
      title: "Sivak et al., Real-time quantum error correction beyond break-even (arXiv:2211.09116)",
      url: "https://export.arxiv.org/abs/2211.09116",
      note: "Abstract: fully stabilised logical qubit, coherence gain G = 2.27 ± 0.07 over the best component, fabrication advances and model-free reinforcement learning; submitted 16 November 2022.",
    },
    {
      title: "Real-time quantum error correction beyond break-even, Nature 616 (2023), RePEc record",
      url: "https://ideas.repec.org/a/nat/nature/v616y2023i7955d10.1038_s41586-023-05782-6.html",
      note: "Journal record: full author list with Devoret as last author, Nature volume 616, issue 7955, pages 50 to 55, April 2023.",
    },
    {
      title: "Lescanne et al., Exponential suppression of bit-flips in a qubit encoded in an oscillator (arXiv:1907.11729)",
      url: "https://arxiv.org/pdf/1907.11729",
      note: "Full text: author list (Devoret not an author), bit-flip time multiplied by 4.2 per photon, 0.8 ms at |α|² of 3.5, saturation near 1 ms, resonator T₁ of 3.0 µs and phase-flip rate model.",
    },
  ],
};
