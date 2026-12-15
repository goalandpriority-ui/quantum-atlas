import type { Person } from "../people";

export const person: Person = {
  slug: "david-wineland",
  name: "David J. Wineland",
  born: "1944",
  birthplace: "Milwaukee, Wisconsin, United States (his Nobel autobiography names Wauwatosa, near Milwaukee)",
  nationality: "United States",
  field: "Experimental atomic physics: trapped ions, laser cooling, quantum logic and atomic clocks",
  affiliations: [
    "University of California, Berkeley (BA 1965)",
    "Harvard University (PhD 1970)",
    "University of Washington, Seattle (postdoctoral work with Hans Dehmelt)",
    "National Bureau of Standards, later the National Institute of Standards and Technology (NIST), Boulder, 1975–2017",
    "University of Colorado Boulder",
    "University of Oregon",
  ],
  era: "experiments",
  shortBio:
    "Experimental physicist who led the NIST trapped-ion group for over four decades, laser-cooled ions in 1978, built the first quantum logic gate in 1995 and shared the 2012 Nobel Prize.",
  whyTheyMatter:
    "Wineland’s group at the National Bureau of Standards, later NIST, in Boulder turned a single charged atom held in a trap into something that could be cooled, prepared, steered and read out almost at will. Three lines of work came from that control. In 1978 his team was one of the first two to cool trapped ions with laser light. In 1995 it ran the first quantum logic gate, a controlled-NOT acting inside one beryllium ion. And from 2005 it used the same logic tricks to read out an aluminium ion that cannot be observed directly, producing clocks with systematic uncertainty first near 10⁻¹⁷ and later below 10⁻¹⁸. Trapped-ion quantum computers and the best single-ion clocks both rest on these methods.",
  life: [
    { year: "1944", event: "Born on 24 February; the Nobel facts page gives Milwaukee, and his own Nobel autobiography says Wauwatosa, near Milwaukee." },
    { year: "1947", event: "The family moves to Sacramento, California, where he grows up building model aeroplanes and taking apart cars." },
    { year: "1961", event: "Enters the University of California, Davis, as a mathematics major, then transfers to Berkeley to study physics." },
    { year: "1965", event: "Takes his BA at the University of California, Berkeley, and starts graduate study in physics at Harvard." },
    { year: "1970", event: "Completes his Harvard PhD in Norman Ramsey’s group, with a thesis measuring hyperfine frequencies of deuterium using maser techniques; postdoctoral work with Hans Dehmelt in Seattle follows." },
    { year: "1975", event: "Joins the Time and Frequency Division of the National Bureau of Standards in Boulder, Colorado, and starts the group on trapped atomic ions that he leads until the end of 2017." },
    { year: "1978", event: "With Robert Drullinger and Fred Walls, reports radiation-pressure cooling of magnesium ions in a Penning trap to below 40 K (Physical Review Letters 40, 1639, published 19 June)." },
    { year: "1984–1985", event: "With John Bollinger and John Prestage, laser-cools beryllium ions to about 100 millikelvin and runs the first atomic clock that uses laser cooling." },
    { year: "1995", event: "With Monroe, Meekhof, King and Itano, demonstrates a controlled-NOT gate between the motion and the hyperfine state of one ⁹Be⁺ ion (Physical Review Letters 75, 4714, published 18 December)." },
    { year: "2002", event: "With David Kielpinski and Chris Monroe, proposes in Nature an architecture of many trap zones between which ions are moved, aiming at large-scale ion-trap quantum computing." },
    { year: "2005", event: "His group reports quantum logic spectroscopy in Science: a beryllium ion cools and reads out an aluminium ion held in the same trap." },
    { year: "2010", event: "Co-author of the Physical Review Letters comparison of two aluminium-ion clocks, the newer one with a fractional inaccuracy of 8.6 × 10⁻¹⁸." },
    { year: "2012", event: "Shares the Nobel Prize in Physics equally with Serge Haroche, listed as affiliated with NIST and the University of Colorado, Boulder." },
    { year: "2017", event: "In August NIST announces that he will leave after 42 years for the University of Oregon, where he becomes a research professor and Philip H. Knight Distinguished Research Chair in physics." },
  ],
  story: [
    {
      heading: "Sacramento, Berkeley and Norman Ramsey’s Harvard group",
      paras: [
        "Wineland was born in February 1944 near Milwaukee, the second child of a family that moved west in 1947; his father, a Caltech-trained engineer, became a civil engineer with the Bureau of Reclamation. He grew up in Sacramento, and his Nobel autobiography describes a boyhood of model aircraft, surplus wartime aeroplanes and cars; he bought his first car at 14 and still builds free-flight model aeroplanes.",
        "He began at the University of California, Davis, in 1961 as a mathematics student, moved to Berkeley in his junior year to study physics, and graduated in 1965. A Berkeley teacher of classical mechanics, Fredrick Byron, pushed him towards Harvard for graduate school, and he arrived there in 1965 in a class of 26. He started with theory in mind and drifted towards the laboratory.",
        "At Harvard he joined Norman Ramsey, whose group with Daniel Kleppner and Mark Goldenberg had built the first hydrogen masers. Ramsey’s separated-oscillatory-fields method, used in every caesium clock, probes an atom with two short pulses separated by a long free period instead of one long pulse. During the gap the atom’s internal state evolves like a clock hand, the second pulse turns the accumulated phase into a measurable population, and the longer the gap, the sharper the frequency measurement. Wineland used the idea for the rest of his career.",
        "Wineland’s thesis applied maser methods to deuterium, the heavy isotope of hydrogen, measuring its ground-state hyperfine frequencies. He finished his PhD in 1970. In his autobiography he credits Ramsey’s intuitive, picture-based way of reasoning, and the mutual support among students in a group whose leader was often away running the organisation that managed Fermilab.",
      ],
    },
    {
      heading: "Seattle: one electron in a trap, and a move to Boulder",
      paras: [
        "From Harvard he went as a postdoctoral researcher to the University of Washington in Seattle, to the group of Hans Dehmelt, a pioneer of ion traps. The project was a measurement of the electron’s magnetic moment, started by Dehmelt with Fred Walls. The team concluded that the cleanest measurement would use a single electron held in a trap, because one particle has the smallest systematic shifts from its neighbours, and that became Wineland’s main task. The idea of working with exactly one trapped particle, and of treating its environment as the main enemy, is the thread that runs through everything he did afterwards.",
        "In Seattle he also developed with Dehmelt the laser-cooling idea he would test in Boulder, and he met and married his wife, Sedna; they have two sons.",
        "Academic offers did not come with enough money for the experiment he wanted, so in 1975 he joined the Time and Frequency Division of the National Bureau of Standards in Boulder, headed by Helmut Hellwig, who had earlier hired Fred Walls. His first big job was not about ions: with David Glaze he spent about a year and a half calibrating NBS-6, the caesium beam clock that realised the official second for the United States. His Nobel lecture records that the 1976 evaluation of NBS-6, with a Ramsey region 3.75 m long, reached a fractional accuracy of 0.9 × 10⁻¹³.",
        "The bureau became NIST in 1988, and Wineland stayed for 42 years. Wayne Itano and James Bergquist joined the ion work early, followed by John Bollinger; later key members included Chris Monroe (1992–2000), Dietrich Leibfried, who arrived after 1995, and Till Rosenband, who joined the staff in 2006 and built the aluminium-ion clock. Wineland credits his managers and the laboratory director Katharine Gebbie, under whom four NIST scientists won Nobel prizes.",
      ],
    },
    {
      heading: "1978: cooling ions with laser light",
      paras: [
        "Once NBS-6 was running, Wineland and Robert Drullinger set up a laser-cooling experiment in an empty laboratory in the summer of 1977, and by the spring of 1978 they had a result. Their paper with Fred Walls, published in Physical Review Letters on 19 June 1978, describes magnesium ions in a Penning trap, which holds charged particles with magnetic and static electric fields, lit by 8 microwatts of ultraviolet light from a frequency-doubled dye laser. The ions were cooled below 40 K, a temperature inferred from the currents their motion induced in the trap electrodes, and the authors suggested that about a thousandth of a kelvin should be reachable.",
        "There was a near tie. Dehmelt, visiting Peter Toschek’s laboratory in Heidelberg, was cooling barium ions by the same method, and the two papers reached the journal within a day of each other, Heidelberg’s first. NIST’s retrospective quotes Wineland on what mattered at the time: “The big thrill for us was just to see the effect.”",
        "The physics is the Doppler effect. An ion moving towards a laser sees the light shifted up in frequency; an ion moving away sees it shifted down. If the laser is tuned slightly below the atomic resonance, ions moving into the beam are pushed closer to resonance and scatter more photons. Each absorbed photon carries momentum opposite to the ion’s motion, while the re-emitted photons go off in random directions and average to zero. The net effect is a friction force. In a trap the ion oscillates back and forth, so a single beam is enough: on every half-cycle the ion runs into the light.",
        "The friction cannot remove all the motion, because the random kicks from spontaneous emission heat the ion. The balance between cooling and this recoil heating sets the Doppler limit, which depends only on the natural linewidth Γ of the transition: k_B T_D = ħΓ/2. In 1979 Wineland and Itano published a theory of laser cooling that treated these limits in detail.",
      ],
      worked: {
        title: "The Doppler cooling limit for beryllium and mercury ions",
        steps: [
          "Formula: T_D = ħΓ/(2k_B), where Γ is the decay rate of the cooling transition in s⁻¹, ħ = 1.0546 × 10⁻³⁴ J s and k_B = 1.3806 × 10⁻²³ J/K.",
          "Beryllium: the 1995 NIST gate paper gives the linewidth of the ⁹Be⁺ detection and cooling transition as Γ/2π ≈ 19.4 MHz, so Γ = 2π × 19.4 × 10⁶ ≈ 1.22 × 10⁸ s⁻¹.",
          "T_D = (1.0546 × 10⁻³⁴ × 1.22 × 10⁸)/(2 × 1.3806 × 10⁻²³) ≈ 4.7 × 10⁻⁴ K, about 0.47 millikelvin.",
          "Mercury: the Nobel lecture gives the ²P₁/₂ lifetime of Hg⁺ as about 2.9 ns, so Γ = 1/τ ≈ 3.4 × 10⁸ s⁻¹ (Γ/2π ≈ 55 MHz), and T_D ≈ 1.3 millikelvin.",
          "What the limit means in a trap: for a vibration frequency ω, the mean number of motional quanta is roughly n̄ ≈ k_B T_D/(ħω) = Γ/(2ω). For beryllium in an 11.2 MHz trap this is 19.4/(2 × 11.2) ≈ 0.87, so the ion sits in its motional ground state only about 1/(1 + 0.87) ≈ 54% of the time.",
          "Lesson: Doppler cooling gets a tightly trapped ion close to the quantum regime but not into it. A gate that uses the motion as a qubit needs a further cooling step, which is the subject of the next section.",
        ],
      },
    },
    {
      heading: "Below the Doppler limit: sideband cooling and the Lamb–Dicke regime",
      paras: [
        "When an ion is held in a stiff trap, its motion is quantised like any harmonic oscillator. The energy comes in steps of ħω, where ω is the trap’s vibration frequency, and the state can be labelled by the number of quanta n, called phonons. An 11.2 MHz vibrational quantum corresponds to a temperature of about half a millikelvin, which is why the Doppler limit leaves roughly one phonon behind.",
        "If the transition used for cooling is much narrower than ω, the trapped ion’s spectrum splits into a central carrier line and sidebands spaced by ω. Tuning the laser to the lower, red sideband means each absorbed photon must take one phonon from the motion, and the ion usually decays without giving it back. Repeating this removes phonons one at a time until the ion reaches n = 0, where the red sideband can no longer be driven. The Nobel lecture records near-ground-state sideband cooling in two dimensions by Diedrich and co-workers in 1989, and its extension to three dimensions by Monroe and colleagues in 1995 using two-photon stimulated Raman transitions in beryllium.",
        "Raman transitions matter because a hyperfine qubit has no strong optical line of its own. Two laser beams whose frequency difference equals the hyperfine splitting drive the transition through a far-detuned virtual level. The push the ion gets depends on the difference between the two beams’ wave vectors, so the beam geometry sets how strongly light couples to motion.",
        "That coupling is measured by the Lamb–Dicke parameter η = Δk × x₀, where Δk is the relevant wave-vector component and x₀ = √(ħ/2mω) is the spread of the ground-state wave packet. When η is small and the ion is cold, the ion is localised to much less than a wavelength, the carrier dominates, and sideband transitions have a Rabi frequency smaller by a factor of about η. Too small an η and sideband operations become slow; too large and every carrier pulse disturbs the motion. Every trapped-ion gate is designed around this number.",
      ],
      worked: {
        title: "Lamb–Dicke parameter for the 1995 beryllium ion",
        steps: [
          "Data from the 1995 paper: a ⁹Be⁺ ion, trap frequency along x of ωx/2π ≈ 11.2 MHz, Raman beams near 313 nm, and a quoted η_x ≈ 0.2 with ground-state spread x₀ ≈ 7 nm.",
          "Mass: m = 9.012 × 1.6605 × 10⁻²⁷ kg ≈ 1.497 × 10⁻²⁶ kg. Angular frequency: ω = 2π × 11.2 × 10⁶ ≈ 7.04 × 10⁷ s⁻¹.",
          "Ground-state spread: x₀ = √(ħ/2mω) = √(1.0546 × 10⁻³⁴ / (2 × 1.497 × 10⁻²⁶ × 7.04 × 10⁷)) ≈ √(5.0 × 10⁻¹⁷ m²) ≈ 7.1 nm. This matches the paper’s 7 nm.",
          "One beam’s wave number: k = 2π/λ = 2π/(313 × 10⁻⁹ m) ≈ 2.01 × 10⁷ m⁻¹. Using a single beam, η would be k x₀ ≈ 0.14.",
          "With two Raman beams whose wave vectors differ by √2 k along x, as happens for beams crossing at right angles with their difference along the trap axis, η = √2 × 0.142 ≈ 0.20, which reproduces the quoted value.",
          "Effect on speed: the paper gives a carrier Rabi frequency of about 140 kHz and sideband Rabi frequencies of about 30 kHz, a ratio of about 0.21, close to η as expected.",
          "Check against the Nobel lecture’s own example for ⁴⁰Ca⁺ at 3 MHz and 729 nm: x₀ = √(ħ/2mω) ≈ 6.5 nm and η = (2π/729 nm) × 6.5 nm ≈ 0.056, the values the lecture gives.",
        ],
      },
      table: {
        caption: "Ground-state spread and Lamb–Dicke parameter for the three trap axes of the 1995 ⁹Be⁺ experiment (trap frequencies from the paper; x₀ and η computed here, assuming an effective wave vector √2 × 2π/313 nm along each axis for comparison)",
        head: ["Axis", "Trap frequency (MHz)", "x₀ (nm)", "η", "η²"],
        rows: [
          ["x", "11.2", "7.1", "0.20", "0.040"],
          ["y", "18.2", "5.6", "0.16", "0.025"],
          ["z", "29.8", "4.3", "0.12", "0.015"],
        ],
      },
    },
    {
      heading: "1995: a controlled-NOT gate inside one atom",
      paras: [
        "In 1995 Ignacio Cirac and Peter Zoller proposed that a string of trapped ions could form a quantum computer: qubits in the ions’ internal states, linked through a shared vibrational mode that acts as a data bus. Wineland’s group realised that they already had the pieces for the central step. Their paper, received by Physical Review Letters on 14 July 1995 and published on 18 December, has five authors: Chris Monroe, Dawn Meekhof, Brian King, Wayne Itano and Wineland.",
        "The experiment used one ion and two qubits stored in different degrees of freedom of it. The target qubit was the hyperfine state of ⁹Be⁺, with |↓⟩ = |F=2, m_F=2⟩ and |↑⟩ = |F=1, m_F=1⟩, split by about 1.250 GHz. The control qubit was the ion’s motion along x, restricted to the two lowest states n = 0 and n = 1. Sideband cooling put the ion in n = 0 about 95% of the time. A third hyperfine level, |F=2, m_F=0⟩, sat about 2.5 MHz away in a 0.18 mT field and served as an auxiliary state.",
        "The gate had three Raman pulses. A π/2 pulse on the carrier put the target qubit into an equal superposition. Then came a full 2π cycle on the sideband that links |↑⟩ with one phonon to the auxiliary level with none. Only the combination |↑⟩|n=1⟩ is resonant with that pulse; a full cycle returns it to where it started but multiplies it by −1. The combination |↑⟩|n=0⟩ has nothing to couple to, because there is no motional state below zero, and the |↓⟩ states are off resonance. So the middle pulse applies a sign flip only when the control qubit is 1 and the target is ↑, which is a controlled-phase gate. A final π/2 carrier pulse with its phase shifted by π turns that sign flip into a bit flip: the target changes state if and only if the ion is moving with one phonon. That is a controlled-NOT.",
        "The team checked the truth table by preparing each of the four input states and measuring the outputs, reading the hyperfine state with a laser on a cycling transition that makes |↓⟩ glow and leaves |↑⟩ dark. The paper reports no single fidelity figure. It blames the deviations from perfect 0s and 1s on imperfect cooling, preparation and detection, lists laser power fluctuations, beam-position drifts, magnetic-field noise and trap-drive instability as decoherence sources, and estimates decoherence rates of a few kilohertz.",
        "Two limits are worth stating plainly. The control qubit was a motional state, not a second ion, so this demonstrated the logic step of the Cirac–Zoller scheme rather than a gate between two atoms; the Nobel lecture notes that the full two-ion version was carried out in Innsbruck in 2003. And a single-atom gate cannot scale by itself. Its significance was proof that the ingredients worked together in a real laboratory soon after the proposal.",
      ],
      table: {
        caption: "Published parameters of the 1995 NIST controlled-NOT experiment (Monroe, Meekhof, King, Itano and Wineland)",
        head: ["Quantity", "Value in the paper"],
        rows: [
          ["Ion", "Single ⁹Be⁺ in a radio-frequency trap"],
          ["Target qubit", "Hyperfine |F=2, m_F=2⟩ and |F=1, m_F=1⟩, about 1.250 GHz apart"],
          ["Control qubit", "Motional states n = 0 and n = 1 along x"],
          ["Trap frequencies", "About 11.2, 18.2 and 29.8 MHz"],
          ["Raman beams", "About 313 nm, about 50 GHz below the ²P₁/₂ level"],
          ["Carrier and sideband Rabi frequencies", "About 140 kHz and about 30 kHz"],
          ["Ground-state occupation after cooling", "About 95%"],
          ["Estimated decoherence rate", "A few kHz"],
        ],
      },
    },
    {
      heading: "A cat made of one atom",
      paras: [
        "The same toolkit let the group test the most famous puzzle in quantum mechanics. Schrödinger’s 1935 thought experiment imagines a cat whose life is tied to the state of a single atom, so that the cat ends up in a superposition of alive and dead. In 1996 Monroe, Meekhof, King and Wineland published in Science a version in which the cat is the position of the ion itself.",
        "The method entangles the ion’s internal state with its motion. Laser beams exert a force that depends on the hyperfine state, pushing the ion one way if it is in |↓⟩ and the other way if it is in |↑⟩. Starting from a superposition of the two internal states, the ion ends up in two wave packets at different places, each tied to a different internal state. The Nobel lecture gives each packet a size of about 7.1 nm and the largest separation about 83 nm, more than ten times the packet size. Bringing the packets back together and watching the internal states interfere showed that the superposition was real, not a mixture of two positions.",
        "The experiment also showed why such states are hard to make bigger. The coherence of the cat was limited by noisy electric fields in the surroundings, which push on the ion’s charge. A larger separation makes the state more sensitive to such fields, so it decoheres faster. This is the same lesson that Serge Haroche’s group, with whom Wineland shared the 2012 prize, drew from cat states of microwave light: the bigger the superposition, the faster the environment destroys it.",
        "For quantum computing the cat experiment had a practical side. State-dependent forces of this kind became the basis of later two-qubit gates, in which spin-dependent pushes on several ions create entanglement without needing the motion to start in its ground state. The Nobel lecture reports that a two-qubit phase gate in Innsbruck produced a Bell state with fidelity 0.993 in 2008.",
      ],
    },
    {
      heading: "Scaling up: moving ions between trap zones",
      paras: [
        "A chain of ions in one trap works well for a few qubits but runs into trouble as it grows. More ions mean more vibrational modes crowded into the same frequency range, slower gates, and more ways for noise to spread. Wineland’s group spent much of the late 1990s and 2000s on this problem, and the answer they proposed is now central to the field.",
        "In 2002 David Kielpinski, Chris Monroe and Wineland set it out in a short Nature paper. The idea is to build an array of small trapping zones on one chip and move ions between them by changing electrode voltages, with some zones for storage and others for gates or measurement. Only a few ions share a zone at any moment, so each gate involves a small, well-controlled crystal, and many gates can run in parallel. The paper also argues that encoding qubits in decoherence-free subspaces protects them during transport and removes the need to keep separate interaction regions synchronised.",
        "The architecture is now usually called the quantum charge-coupled device, by analogy with the way a camera chip moves charge from pixel to pixel. It required years of work on trap fabrication, on moving ions without heating them, and on cooling with a second ion species, a technique that also underpins the clock work described below.",
        "What the 2002 paper did not do is show a working large machine. It was a design study built on techniques that had worked for a few ions, and it left open how fast ions could be moved without heating them and how many zones could be wired and controlled. The NIST legacy page notes that Chris Monroe, who later moved to the University of Maryland, joined a Duke University colleague to launch what may have been the first private company aimed at a trapped-ion quantum computer.",
      ],
    },
    {
      heading: "From microwave to optical clocks",
      paras: [
        "Clocks were the reason Wineland’s group existed. The NBS Time and Frequency Division’s job was to keep time, and the ion work was meant to make better clocks. The first payoff came in late 1984, when Wineland, John Bollinger and postdoc John Prestage laser-cooled beryllium ions to about 100 millikelvin and measured a hyperfine transition similar to the one in caesium clocks. That device, reported in 1985, was the first atomic clock to use laser cooling, and its precision was comparable to NBS-6.",
        "Cooling matters for clocks because a moving atom sees its transition shifted by the Doppler effect and, through special relativity, slowed by time dilation. A cold atom held still in a trap can be probed for a long time with almost no motional shift. Ions are particularly suited because the trap holds them without disturbing their internal levels much, and because one ion can be interrogated for seconds; the Nobel lecture reports single-ion coherence times above one second and ion-ensemble coherence times above ten minutes.",
        "The bigger leap was from microwave to optical frequencies. A transition at hundreds of terahertz offers about a hundred thousand times more oscillations per second to count than one at a few gigahertz, but it needs a laser stable enough to probe a very narrow line. Members of the NIST group, in work by Young and colleagues, reported in 1999 a 563 nm laser with a linewidth below 0.2 Hz over 20 seconds; doubled in frequency, such light drives the 282 nm clock transition of a single mercury ion. In 2006, in work led by James Bergquist, the ¹⁹⁹Hg⁺ optical clock reached a systematic uncertainty of 7.2 × 10⁻¹⁷, the first clock of any kind to beat caesium on that measure.",
      ],
    },
    {
      heading: "Quantum logic spectroscopy and the aluminium clock",
      paras: [
        "Some ions would make excellent clocks but are almost impossible to use directly. The singly charged aluminium ion has a clock transition that is very insensitive to stray electric and magnetic fields, including thermal radiation from the room. But it has no convenient transition that can be driven by available lasers for cooling or for fast fluorescent readout.",
        "The group’s answer, published in Science on 29 July 2005 by Piet Schmidt, Till Rosenband, Christian Langer, Wayne Itano, James Bergquist and Wineland, borrows directly from quantum computing. A beryllium ion, the logic ion, shares the trap with an aluminium ion, the spectroscopy ion. The two are coupled through their shared motion, just as two qubits in an ion-trap processor are. The beryllium ion is laser-cooled, and through the Coulomb coupling it cools the aluminium ion too; this is sympathetic cooling. After the aluminium ion is probed on its clock line, a sequence of sideband pulses maps its internal state onto the shared motion and then onto the beryllium ion, which is read out by fluorescence. The aluminium ion is never observed directly.",
        "Readout was not perfect at first. The Nobel lecture records an initial fidelity of about 0.85, raised to 0.9994 by 2007 by repeating the mapping many times and analysing the photon counts in real time with Bayesian statistics, which works because the mapping leaves the aluminium clock state undisturbed. In 2008 NIST compared mercury and aluminium clocks to set one of the strictest limits then available on changes in the fine-structure constant. In 2010 Chou, Hume, Koelemeij, Wineland and Rosenband compared two aluminium clocks: the newer had a fractional frequency inaccuracy of 8.6 × 10⁻¹⁸, and the two agreed within 1.8 × 10⁻¹⁷, a comparison limited by the older clock.",
        "The 2019 version, with Wineland as one of eight authors, reported a systematic uncertainty of 9.4 × 10⁻¹⁹ and a stability of 1.2 × 10⁻¹⁵ divided by the square root of the averaging time in seconds. The aluminium clock was not alone at the top. The NIST legacy page notes that a strontium lattice clock at JILA overtook it in 2014 and that PTB in Germany reported a ytterbium-ion clock in 2016.",
      ],
      worked: {
        title: "What a fractional uncertainty means over the age of the universe",
        steps: [
          "A fractional frequency uncertainty δ means the clock’s rate could be wrong by a fraction δ. After a time T, the accumulated time error is at most about δ × T.",
          "Take the age of the universe as about 13.8 billion years: 13.8 × 10⁹ × 365.25 × 86,400 s ≈ 4.35 × 10¹⁷ s.",
          "NBS-6, 1976 (δ = 0.9 × 10⁻¹³): error ≈ 0.9 × 10⁻¹³ × 4.35 × 10¹⁷ ≈ 39,000 s, about 11 hours.",
          "Hg⁺ optical clock, 2006 (δ = 7.2 × 10⁻¹⁷): error ≈ 31 s.",
          "Al⁺ clock, 2010 (δ = 8.6 × 10⁻¹⁸): error ≈ 3.7 s.",
          "Al⁺ clock, 2019 (δ = 9.4 × 10⁻¹⁹): error ≈ 0.41 s, less than half a second over the whole history of the universe.",
          "Caution: this is a way of picturing a number, not a claim that any clock could run that long. The uncertainty describes how well the clock’s systematic shifts are known; real clocks are compared over hours or days.",
        ],
      },
      table: {
        caption: "Fractional uncertainties of clocks connected to Wineland’s group, with the time error they imply over about 4.35 × 10¹⁷ s (uncertainties from the sources listed; time errors computed here)",
        head: ["Clock", "Year", "Fractional uncertainty", "Implied error over the age of the universe"],
        rows: [
          ["NBS-6 caesium beam", "1976", "0.9 × 10⁻¹³", "About 11 hours"],
          ["¹⁹⁹Hg⁺ microwave clock", "1998", "About 4 × 10⁻¹⁴", "About 4.8 hours"],
          ["¹⁹⁹Hg⁺ optical clock", "2006", "7.2 × 10⁻¹⁷", "About 31 s"],
          ["²⁷Al⁺ quantum-logic clock", "2010", "8.6 × 10⁻¹⁸", "About 3.7 s"],
          ["²⁷Al⁺ quantum-logic clock", "2019", "9.4 × 10⁻¹⁹", "About 0.4 s"],
        ],
      },
    },
    {
      heading: "Relativity on a laboratory bench",
      paras: [
        "A clock good to a few parts in 10¹⁸ notices effects that used to need aircraft or rockets. A clock moving at speed v runs slow by a fraction of about v²/2c², and a clock raised by a height Δh runs fast by about gΔh/c². For Δh = 30 cm, gΔh/c² = 9.81 × 0.3/(3.00 × 10⁸)² ≈ 3.3 × 10⁻¹⁷; for motion at 4 m/s, a gentle cycling pace, v²/2c² ≈ 8.9 × 10⁻¹⁷. Both sit just above the uncertainty of the 2010 aluminium clocks.",
        "The Nobel lecture states that these clocks were used to see time dilation at speeds comparable to cycling and the gravitational shift for a height change of about 30 cm. Such measurements did not test relativity in a new regime, since the predictions were already confirmed at larger scales. Their value was in showing what the clocks can sense: comparing the best clocks in different laboratories now requires knowing their heights to the centimetre, a practical issue for any future redefinition of the second based on optical transitions.",
      ],
    },
    {
      heading: "The 2012 Nobel Prize and the move to Oregon",
      paras: [
        "On 9 October 2012 the Royal Swedish Academy of Sciences announced that Wineland and Serge Haroche would share the Nobel Prize in Physics, of SEK 8 million, in equal halves, “for ground-breaking experimental methods that enable measuring and manipulation of individual quantum systems.” The press release contrasted his trapping of ions controlled by light with Haroche’s trapping of light probed by atoms, and tied the work to clocks and to the first steps towards quantum computers. He was 68. His Nobel lecture, Superposition, entanglement, and raising Schrödinger’s cat, notes that more than 30 groups were then working on trapped-ion quantum information.",
        "His other honours include the US National Medal of Science in 2007, fellowship of the American Physical Society and the Optical Society, and membership of the National Academy of Sciences. David Hume, a NIST physicist and former group member, is quoted on NIST’s legacy page describing Wineland’s philosophy as getting good people into the lab and letting them do what they do best.",
        "In August 2017 NIST announced that he would leave that autumn, after 42 years in Boulder, for the University of Oregon, for family reasons. Former members had by then built much of NIST’s timekeeping: Steve Jefferts and Dawn Meekhof built the NIST-F1 caesium clock, unveiled in 1999, and Jefferts and Tom Heavner built NIST-F2, which debuted in 2014.",
        "At Oregon his directory entry lists him as the Philip H. Knight Distinguished Research Chair and a research professor of physics, with continuing roles as a NIST research associate and an adjunct professor at the University of Colorado.",
      ],
    },
    {
      heading: "What the work did not show, and where it stands",
      paras: [
        "Wineland’s experiments demonstrated control, not a useful quantum computer. The 1995 gate involved one atom and two qubits with no reported fidelity; the cat state was smaller than 100 nm; the 2002 architecture was a design. He has been candid about the distance left to travel. The NIST legacy page quotes him comparing quantum computing to a marathon in which the runners can still turn round and see the start line.",
        "Trapped ions kept their reputation for high quality per qubit. Wineland’s lecture cites the 2008 Innsbruck Bell state with fidelity 0.993, and the NIST legacy page notes that Innsbruck made a logical qubit from seven ion qubits in 2014 and that John Bollinger’s NIST team entangled hundreds of ions in a Penning-trap simulator in 2016. The weaknesses are speed and size: the 1995 sideband steps ran at tens of kilohertz, and moving ions between zones adds time. Companies building ion-trap machines describe multi-zone designs of the kind his group proposed, but their roadmaps are company claims, and no ion trap has yet run a large fault-tolerant computation.",
        "On the clock side the picture is clearer. Single-ion and neutral-atom optical clocks have passed caesium by orders of magnitude in systematic uncertainty, and the aluminium quantum-logic clock below 10⁻¹⁸ is one of the leading examples. The precision is real and documented in the papers listed here; what remains open is how these clocks will be used, for a new definition of the second, for geodesy, or for searches for slowly changing constants of nature.",
        "The logic-ion idea, a well-behaved ion reading out a difficult partner through shared motion, is not tied to aluminium. In principle it works for any charged species that lacks good cooling or detection transitions, and the NIST legacy page lists a 2017 method for quantum control of charged molecular ions among the group’s last results under Wineland.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Laser cooling of trapped ions",
      year: "1978",
      description:
        "With Robert Drullinger and Fred Walls, Wineland cooled magnesium ions in a Penning trap below 40 K using a frequency-doubled dye laser tuned just below resonance. It was one of the first two demonstrations of radiation-pressure cooling of bound particles, alongside the Heidelberg barium experiment, and the method became the starting point for every later trapped-ion clock and quantum computer.",
    },
    {
      title: "First laser-cooled atomic clock",
      year: "1985",
      description:
        "With John Bollinger and John Prestage, he laser-cooled beryllium ions to about 100 millikelvin and measured a hyperfine transition similar to the caesium clock transition. The result, achieved in late 1984, was the first clock to use laser cooling. It showed that cold trapped ions could match the established caesium standard and pointed towards the optical ion clocks that followed.",
    },
    {
      title: "First quantum logic gate",
      year: "1995",
      description:
        "With Monroe, Meekhof, King and Itano, he ran a controlled-NOT gate in which the motional state of one sideband-cooled ⁹Be⁺ ion controlled a flip of its hyperfine state. The demonstration used three Raman pulses and an auxiliary hyperfine level, followed quickly on the Cirac–Zoller proposal, and showed that the steps needed for an ion-trap quantum computer worked in practice.",
    },
    {
      title: "Schrödinger cat state of an ion",
      year: "1996",
      description:
        "With Monroe, Meekhof and King, he placed a single beryllium ion in a superposition of two wave packets separated by up to about 83 nm, each linked to a different internal state. Interference between the packets confirmed the superposition, and the experiment showed how ambient electric-field noise limits the size of such states.",
    },
    {
      title: "Multi-zone ion-trap architecture",
      year: "2002",
      description:
        "With David Kielpinski and Chris Monroe, he proposed building an ion-trap quantum computer from many small trapping zones linked by ion transport, with separate regions for storage, gates and readout. The design, now known as the quantum charge-coupled device, allows gates in parallel and avoids the problems of very long single ion chains.",
    },
    {
      title: "Quantum logic spectroscopy and aluminium-ion clocks",
      year: "2005–2019",
      description:
        "His group used a beryllium logic ion to cool and read out an aluminium ion through their shared motion. The resulting clocks reached a fractional inaccuracy of 8.6 × 10⁻¹⁸ in 2010 and a systematic uncertainty of 9.4 × 10⁻¹⁹ in 2019, and resolved relativistic shifts from a height change of about 30 cm.",
    },
  ],
  honors: [
    { year: "2007", name: "US National Medal of Science" },
    { year: "2012", name: "Nobel Prize in Physics (shared equally with Serge Haroche)" },
  ],
  publications: [
    {
      title: "Radiation-Pressure Cooling of Bound Resonant Absorbers (Wineland, Drullinger, Walls)",
      year: "1978",
      venue: "Physical Review Letters 40, 1639",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.40.1639",
    },
    {
      title: "Demonstration of a Fundamental Quantum Logic Gate (Monroe, Meekhof, King, Itano, Wineland)",
      year: "1995",
      venue: "Physical Review Letters 75, 4714",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.75.4714",
    },
    {
      title: "Architecture for a Large-Scale Ion-Trap Quantum Computer (Kielpinski, Monroe, Wineland)",
      year: "2002",
      venue: "Nature 417, 709–711",
      url: "https://www.nist.gov/node/557581",
    },
    {
      title: "Spectroscopy Using Quantum Logic (Schmidt, Rosenband, Langer, Itano, Bergquist, Wineland)",
      year: "2005",
      venue: "Science 309, 749–752",
      url: "https://www.nist.gov/publications/spectroscopy-using-quantum-logic",
    },
    {
      title: "Frequency Comparison of Two High-Accuracy Al⁺ Optical Clocks (Chou, Hume, Koelemeij, Wineland, Rosenband)",
      year: "2010",
      venue: "Physical Review Letters 104, 070802",
      url: "https://arxiv.org/abs/0911.4527v2",
    },
    {
      title: "Superposition, entanglement, and raising Schrödinger’s cat (Nobel lecture)",
      year: "2012",
      venue: "Nobel lecture, published by the Nobel Foundation",
      url: "https://www.nobelprize.org/uploads/2018/06/wineland-lecture.pdf",
    },
    {
      title: "An ²⁷Al⁺ quantum-logic clock with systematic uncertainty below 10⁻¹⁸ (Brewer, Chen, Hankin, Clements, Chou, Wineland, Hume, Leibrandt)",
      year: "2019",
      venue: "arXiv:1902.07694",
      url: "https://arxiv.org/abs/1902.07694v1",
    },
  ],
  legacy: [
    "Wineland’s most direct legacy is a set of laboratory techniques that are now standard wherever ions are trapped: Doppler cooling followed by resolved-sideband Raman cooling to the motional ground state, hyperfine qubits driven by Raman beams, state readout by fluorescence on a cycling transition, and gates that use the shared motion of the ions as a bus. Almost every trapped-ion quantum computing experiment, in universities or companies, uses some version of this toolkit.",
    "His group showed that quantum information and precision measurement are one discipline seen from two sides. The logic operation that maps one ion’s state onto another is a computing step in a processor and a measurement tool in the aluminium clock, and the long coherence that makes an ion a good qubit also makes it a good clock.",
    "The group trained many of the field’s experimentalists. Chris Monroe moved on to the University of Maryland and a trapped-ion company; Dietrich Leibfried, Till Rosenband and David Hume became NIST staff scientists who led experiments described here; and NIST’s timekeeping clocks NIST-F1 and NIST-F2 were built by former members. Wineland’s style, as colleagues describe it on NIST’s pages, was to hire good people and leave them room to work.",
  ],
  misconceptions: [
    {
      myth: "Wineland invented laser cooling.",
      fact: "His 1978 experiment with Drullinger and Walls was one of the first two demonstrations of laser cooling of trapped ions, reported within a day of the Heidelberg barium experiment involving Hans Dehmelt and Peter Toschek. The idea had been discussed earlier, including by Wineland and Dehmelt. Laser cooling of neutral atoms is a separate line of work by other groups.",
    },
    {
      myth: "The 1995 NIST experiment was a gate between two ions.",
      fact: "It used one ion. The control qubit was the ion’s motion (zero or one phonon) and the target was its hyperfine state. It demonstrated the key step of the Cirac–Zoller proposal; the full two-ion gate was carried out in Innsbruck in 2003.",
    },
    {
      myth: "Wineland’s Nobel Prize was for building a quantum computer.",
      fact: "The prize was for experimental methods that measure and manipulate individual quantum systems. The press release mentioned quantum computers as a direction the methods opened, alongside more precise clocks, but no working large quantum computer existed in 2012 or exists in fault-tolerant form now.",
    },
  ],
  faq: [
    {
      q: "What did David Wineland win the Nobel Prize for?",
      a: "He shared the 2012 Nobel Prize in Physics with Serge Haroche for experimental methods that make it possible to measure and manipulate individual quantum systems. In his case the systems were single ions held in electromagnetic traps and controlled with laser light. The prize was split equally, and the Nobel facts page lists his affiliations at the time as NIST and the University of Colorado, Boulder. The work behind it spans laser cooling, quantum logic and optical clocks.",
    },
    {
      q: "Where and when was he born, and where did he study?",
      a: "The Nobel facts page gives his birth as 24 February 1944 in Milwaukee, Wisconsin; his autobiography specifies Wauwatosa, near Milwaukee. He grew up in Sacramento, California, started at UC Davis in 1961, took his BA at UC Berkeley in 1965 and earned his PhD at Harvard in 1970 in Norman Ramsey’s group. He then worked as a postdoc with Hans Dehmelt at the University of Washington.",
    },
    {
      q: "Why did the 1995 gate use the ion’s motion as a qubit?",
      a: "In the Cirac–Zoller scheme the ions talk to each other through a shared vibrational mode. The key step is a gate between an ion’s internal state and that mode. By treating the motion itself as the control qubit, with zero or one phonon, the NIST group could test exactly that step in a single ion, using sideband cooling to prepare the motion and Raman pulses to act on it, without needing a second ion.",
    },
    {
      q: "What is the Lamb–Dicke parameter and why does it matter?",
      a: "It is the product of the light’s effective wave number and the size of the ion’s ground-state wave packet. It measures how strongly a laser pulse can change the ion’s motion. For the 1995 beryllium experiment it was about 0.2, which made sideband transitions about five times slower than carrier transitions. Gate designers choose trap frequency and beam geometry to keep it small enough for clean operations but large enough for fast gates.",
    },
    {
      q: "What is quantum logic spectroscopy?",
      a: "It is a way to measure an ion that cannot be cooled or read out easily by pairing it with a second, easy ion in the same trap. The easy ion cools both, and after the difficult ion is probed, laser pulses transfer its state through the shared motion onto the easy ion, which is then read by fluorescence. Wineland’s group introduced it in 2005 with beryllium and aluminium, and it made the aluminium-ion clock possible.",
    },
    {
      q: "What is sympathetic cooling?",
      a: "It is cooling one ion by laser-cooling a different ion held in the same trap. The two repel each other through the Coulomb force, so they share vibrational modes, and removing energy from those modes through the easy-to-cool ion also cools its partner. In Wineland’s aluminium clocks a beryllium ion did this job, because aluminium lacks a convenient cooling transition.",
    },
    {
      q: "How accurate are the aluminium-ion clocks he worked on?",
      a: "The 2010 comparison reported a fractional frequency inaccuracy of 8.6 × 10⁻¹⁸ for the newer clock. The 2019 paper, of which he was a co-author, reported a systematic uncertainty of 9.4 × 10⁻¹⁹. These numbers describe how well every known shift of the clock frequency is accounted for. Clocks of this class can detect the gravitational shift from raising one clock by about 30 cm.",
    },
    {
      q: "Why did he move to the University of Oregon?",
      a: "NIST’s August 2017 announcement says he left Boulder for family reasons, after 42 years at the institute. At Oregon he holds a research professorship in physics and the Philip H. Knight Distinguished Research Chair, and works with the Oregon Center for Optical, Molecular and Quantum Science. He kept ties to NIST as a research associate and to the University of Colorado as an adjunct professor.",
    },
  ],
  famousQuote: {
    text: "The big thrill for us was just to see the effect.",
    source: "Wineland on the first laser cooling of ions in 1978, quoted in NIST’s “Context of a Discovery” page",
  },
  related: [
    { label: "Trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
    { label: "Laser cooling", href: "/dictionary/laser-cooling" },
    { label: "Sideband cooling", href: "/dictionary/sideband-cooling" },
    { label: "Paul trap", href: "/dictionary/paul-trap" },
    { label: "Hyperfine qubit", href: "/dictionary/hyperfine-qubit" },
    { label: "CNOT gate", href: "/dictionary/cnot-gate" },
    { label: "QCCD architecture", href: "/dictionary/qccd-architecture" },
    { label: "Atomic clock", href: "/dictionary/atomic-clock" },
    { label: "Trapped-ion lab", href: "/trapped-ion-lab" },
  ],
  relatedPeople: ["serge-haroche", "ignacio-cirac", "peter-zoller", "david-divincenzo", "andrew-steane"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Nobel Prize in Physics 2012: David J. Wineland, facts",
      url: "https://www.nobelprize.org/prizes/physics/2012/wineland/facts/",
      note: "Birth date and place (24 February 1944, Milwaukee), prize motivation, one-half share, and affiliation at the time of the award (NIST and University of Colorado, Boulder).",
    },
    {
      title: "David J. Wineland, biographical (Nobel autobiography)",
      url: "https://www.nobelprize.org/prizes/physics/2012/wineland/biographical/",
      note: "Childhood in Sacramento from 1947, UC Davis 1961, Berkeley, Harvard from 1965, Ramsey group and deuterium thesis, Dehmelt postdoc, NBS-6 work, 1977–1978 cooling experiment, 1985 clock, group members and years, 38 years at NBS/NIST by 2012.",
    },
    {
      title: "Nobel Prize press release, 9 October 2012",
      url: "https://www.nobelprize.org/prizes/physics/2012/press-release/",
      note: "Announcement date, SEK 8 million shared equally with Haroche, description of trapping ions and controlling them with light, statements on clocks and quantum computing.",
    },
    {
      title: "Wineland, Nobel lecture: Superposition, entanglement, and raising Schrödinger’s cat (PDF)",
      url: "https://www.nobelprize.org/uploads/2018/06/wineland-lecture.pdf",
      note: "NBS-6 accuracy 0.9 × 10⁻¹³, 1989 and 1995 sideband cooling, Ca⁺ Lamb–Dicke example, 1996 cat numbers (7.1 nm, 83 nm), Hg⁺ lifetimes and 2006 clock uncertainty, Al⁺ readout fidelities, 30 cm redshift, Innsbruck 0.993 Bell state, group counts.",
    },
    {
      title: "NIST: Context of a Discovery, Dave Wineland",
      url: "https://www.nist.gov/nist-and-nobel/dave-wineland/context-discovery-dave-wineland",
      note: "1978 magnesium-ion cooling to about 40 K, the near tie with Heidelberg, the quoted “big thrill” remark, the 1979 Itano theory paper and the late-1984 beryllium clock at about 100 mK.",
    },
    {
      title: "NIST: The Prize’s Legacy, Dave Wineland",
      url: "https://nist.gov/nist-and-nobel/dave-wineland/prizes-legacy-dave-wineland",
      note: "2008 Hg⁺/Al⁺ fine-structure-constant limit, NIST-F1 and NIST-F2 and their builders, 2014 and 2016 clock and ion results, 2017 group results, August 2017 departure after 42 years, quotes from Wineland and David Hume.",
    },
    {
      title: "NIST news (1 August 2017): Nobel laureate Wineland to leave NIST, accepts position at University of Oregon",
      url: "https://www.nist.gov/news-events/news/2017/08/nobel-laureate-wineland-leave-nist-accepts-position-university-oregon",
      note: "Planned departure in autumn 2017, family reasons, 42 years in Boulder, 2007 National Medal of Science, quotes from Wineland and Kent Rochford.",
    },
    {
      title: "University of Oregon, OMQ directory: David Wineland",
      url: "https://omq.uoregon.edu/directory/faculty/all/djw34",
      note: "BA Berkeley 1965, PhD Harvard 1970, joined NBS Time and Frequency Division in 1975 and led the ion group to the end of 2017, current titles, research interests, APS, OSA and NAS memberships.",
    },
    {
      title: "Physical Review Letters 40, 1639 (1978): Radiation-Pressure Cooling of Bound Resonant Absorbers",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.40.1639",
      note: "Authors, received 26 April and published 19 June 1978, Mg ions in a Penning trap, 8 µW doubled dye laser, cooling below 40 K, expectation of about 1 mK.",
    },
    {
      title: "Physical Review Letters 75, 4714 (1995): Demonstration of a Fundamental Quantum Logic Gate",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.75.4714",
      note: "Five authors, received 14 July and published 18 December 1995, CNOT between internal and motional states of one laser-cooled atom.",
    },
    {
      title: "NIST full text of Monroe et al. (1995), Demonstration of a Fundamental Quantum Logic Gate (PDF)",
      url: "https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=105032",
      note: "Experimental parameters: ⁹Be⁺ hyperfine levels and 1.250 GHz splitting, trap frequencies, 313 nm Raman beams, η ≈ 0.2, x₀ ≈ 7 nm, Rabi frequencies, 95% ground state, 19.4 MHz linewidth, decoherence sources.",
    },
    {
      title: "NIST publication record: Architecture for a Large-Scale Ion-Trap Quantum Computer (Nature 417, 2002)",
      url: "https://www.nist.gov/node/557581",
      note: "Authors Kielpinski, Monroe and Wineland, Nature volume and pages, abstract on multi-zone arrays, parallel gates and decoherence-free subspaces for transport.",
    },
    {
      title: "NIST publication record: Spectroscopy Using Quantum Logic (Science 309, 2005)",
      url: "https://www.nist.gov/publications/spectroscopy-using-quantum-logic",
      note: "Six authors, publication date 29 July 2005, beryllium logic ion and aluminium spectroscopy ion, sympathetic cooling and state mapping.",
    },
    {
      title: "arXiv:0911.4527: Frequency Comparison of Two High-Accuracy Al⁺ Optical Clocks",
      url: "https://arxiv.org/abs/0911.4527v2",
      note: "Authors, submission November 2009, inaccuracy 8.6 × 10⁻¹⁸, comparison-clock uncertainty 7.0 × 10⁻¹⁸, difference −1.8 × 10⁻¹⁷, stability 2.8 × 10⁻¹⁵/√τ.",
    },
    {
      title: "arXiv:1902.07694: An ²⁷Al⁺ quantum-logic clock with systematic uncertainty below 10⁻¹⁸",
      url: "https://arxiv.org/abs/1902.07694v1",
      note: "Eight authors including Wineland, submitted 20 February 2019, systematic uncertainty 9.4 × 10⁻¹⁹ and stability 1.2 × 10⁻¹⁵/√τ.",
    },
  ],
};
