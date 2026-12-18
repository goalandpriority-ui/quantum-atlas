import type { Person } from "../people";

export const person: Person = {
  slug: "steven-girvin",
  name: "Steven M. Girvin",
  nationality:
    "Not stated in the sources we opened; educated and employed in the United States, with postdoctoral time at Chalmers University of Technology in Göteborg, Sweden",
  field: "Theoretical physics: condensed matter, quantum optics and quantum information (circuit QED)",
  affiliations: [
    "Yale University",
    "Brookhaven National Laboratory (Co-design Center for Quantum Advantage)",
    "Indiana University",
    "National Bureau of Standards",
    "Princeton University",
  ],
  era: "modern",
  shortBio:
    "Yale theorist who helped invent circuit QED, co-designed the transmon qubit, explained collective modes of the fractional quantum Hall effect and founded the DOE’s C2QA centre.",
  whyTheyMatter:
    "Superconducting quantum processors are commonly built by coupling qubits to on-chip microwave resonators and reading them out through a resonator’s frequency shift, a layout Yale describes as the industry standard. Girvin is a co-author of the 2004 proposal that set out this layout, the 2004 experiment that showed a single microwave photon strongly coupled to a superconducting qubit, and the 2007 paper that introduced the transmon. Before that he had spent two decades on electrons in strong magnetic fields, and his 1986 magnetoroton theory gave a simple, testable picture of the collective excitations of the fractional quantum Hall effect. He is a theorist who worked inside an experimental programme.",
  life: [
    { year: "1971", event: "Graduates BS in physics, magna cum laude, from Bates College." },
    { year: "1973", event: "Completes an MS in physics at the University of Maine." },
    { year: "1977", event: "Receives a PhD in theoretical physics from Princeton University; his thesis supervisor was J. J. Hopfield." },
    { year: "1977–1979", event: "Postdoctoral research associate at Indiana University and at Chalmers University of Technology in Göteborg, working with G. D. Mahan." },
    { year: "1979–1987", event: "Physicist at the US National Bureau of Standards; receives the Department of Commerce Bronze Medal for Superior Federal Service in 1983." },
    { year: "1986", event: "Publishes, with A. H. MacDonald and P. M. Platzman, the magneto-roton theory of collective excitations in the fractional quantum Hall effect (Physical Review B, 15 February 1986)." },
    { year: "1987–2001", event: "Professor of physics at Indiana University, named Distinguished Professor in 1992; adjunct professor of chemistry there from 1999 to 2001." },
    { year: "2001", event: "Joins Yale as professor of physics, with a secondary appointment in applied physics." },
    { year: "2004", event: "Co-authors the circuit QED architecture proposal (submitted February 2004) and the experiment that observed a single photon coherently coupled to a Cooper pair box (submitted July 2004)." },
    { year: "2005", event: "Named Eugene Higgins Professor of Physics at Yale." },
    { year: "2006", event: "Elected a member of the US National Academy of Sciences." },
    { year: "2007", event: "Shares the APS Oliver E. Buckley Prize with Allan H. MacDonald and James P. Eisenstein, becomes a Foreign Member of the Royal Swedish Academy of Sciences and starts as Yale’s deputy provost for science and technology." },
    { year: "2009", event: "Co-authors the demonstration of Grover search and Deutsch-Jozsa algorithms on a two-qubit superconducting processor built at Yale." },
    { year: "2017", event: "Receives an honorary doctorate from Chalmers University of Technology and completes two years as Yale’s deputy provost for research." },
    { year: "2020", event: "Becomes founding director of the Co-design Center for Quantum Advantage (C2QA), led by Brookhaven National Laboratory and announced on 26 August 2020." },
    { year: "2024", event: "Named Sterling Professor of Physics and professor of applied physics at Yale (announced September 2024)." },
  ],
  story: [
    {
      heading: "From Brant Lake to Princeton",
      paras: [
        "Steven Girvin’s Yale faculty page opens with a detail that most physics biographies leave out: he graduated from a high school class of five students in Brant Lake, a small community in New York State. From there he went to Bates College, where his curriculum vitae records a Charles M. Dana scholarship from 1968 to 1971, election to Phi Beta Kappa and a BS in physics, magna cum laude, in 1971. The summer before his final year, in 1970, he worked as a plasma physics research assistant at Yale, the university he would join three decades later.",
        "He then took an unusual route through graduate school. He earned an MS in physics at the University of Maine in 1973, then a second MS at Princeton in 1974, and a Princeton PhD in theoretical physics in 1977. His thesis supervisor, according to his vita, was J. J. Hopfield. A National Science Foundation graduate fellowship supported him from 1971 to 1974.",
        "The sources we opened do not state his date or place of birth, or his nationality. They place his schooling and almost all of his career in the United States, with one exception: Sweden. His first postdoctoral post was split between Indiana University and Chalmers University of Technology in Göteborg, and his links to Sweden continued for the rest of his career, through a foreign membership of the Royal Swedish Academy of Sciences in 2007, an honorary doctorate from Chalmers in 2017 and, from 2018, the chair of the scientific advisory board of the Wallenberg Center for Quantum Technology.",
      ],
    },
    {
      heading: "Postdoc, the Bureau of Standards and Indiana",
      paras: [
        "From 1977 to 1979 Girvin was a postdoctoral research associate with the theorist G. D. Mahan, working at Indiana University and at Chalmers. In 1979 he moved to the National Bureau of Standards, the US federal measurement laboratory, as a staff physicist. He stayed eight years, and in 1983 the Department of Commerce gave him its Bronze Medal for Superior Federal Service.",
        "A standards laboratory was a natural home for a theorist interested in the quantum Hall effect. The integer effect gives a resistance that is fixed by the ratio of fundamental constants h/e² divided by a whole number, independent of the sample’s size or shape. That makes it a resistance standard as well as a physics puzzle. The fractional effect showed plateaus at fractional filling factors such as one third, and it could not be explained by electrons acting independently. It was a pure many-body problem, and it occupied a large part of Girvin’s work in the 1980s.",
        "In 1987 he returned to Indiana University as a professor of physics. He was named Distinguished Professor in 1992 and held an adjunct professorship in chemistry from 1999 to 2001. The vita also records service that shows how the condensed matter community viewed him in this period: fellowship of the American Physical Society in 1989, chairing the advisory board of the institute his vita lists as KITP in 1997–1998, co-founding the Boulder Summer School in Condensed Matter and Materials Physics in 2000, and serving as a divisional associate editor of Physical Review Letters from 2000 to 2002. Yale’s 2024 Sterling announcement lists his research topics of this period as the quantum Hall effect, the superconductor-insulator transition and quantum spin chains, all problems in which quantum mechanics shows up in the collective behaviour of many particles.",
      ],
    },
    {
      heading: "Electrons in a strong magnetic field",
      paras: [
        "To see what Girvin worked on in the 1980s, picture electrons trapped in a very thin layer at the interface between two semiconductors, so that they can move only in two dimensions. Apply a strong magnetic field at right angles to the layer. Quantum mechanically the allowed energies collapse into evenly spaced, highly degenerate levels called Landau levels, and each level can hold a fixed number of electrons per unit area that grows in proportion to the field.",
        "The filling factor ν (the Greek letter nu) counts how many Landau levels the electrons fill. When ν is a whole number, the integer quantum Hall effect appears. When the lowest level is only partly full, say one third full, kinetic energy is the same for every arrangement of the electrons, and the only thing that decides their state is their mutual repulsion. The fractional quantum Hall effect is what happens when that repulsion drives the electrons into a highly correlated liquid with an energy gap: it costs a finite amount of energy to make any excitation at all.",
        "Two scales set everything. The magnetic length, written l, is the square root of ħ/(eB); it is roughly the radius of the smallest cyclotron orbit. The natural interaction energy is the Coulomb energy of two electrons one magnetic length apart, e²/(εl), where ε is the dielectric constant of the semiconductor. Theories of the fractional effect, including Girvin’s, quote their gaps as numbers times this Coulomb energy, which makes the results independent of any particular sample.",
      ],
      worked: {
        title: "Electron density and Coulomb energy at filling factor one third in a 10 tesla field",
        steps: [
          "The number of states per unit area in one Landau level is eB/h. With e = 1.602 × 10⁻¹⁹ C, B = 10 T and h = 6.626 × 10⁻³⁴ J s, this is about 2.42 × 10¹⁵ per square metre.",
          "At ν = 1/3 the electron density is one third of that: about 8.06 × 10¹⁴ m⁻², or 8.1 × 10¹⁰ electrons per square centimetre.",
          "The magnetic length is l = √(ħ/eB) = √(1.055 × 10⁻³⁴ / (1.602 × 10⁻¹⁹ × 10)) ≈ 8.1 nm.",
          "The Coulomb energy e²/(4πε₀εl) uses the textbook dielectric constant of gallium arsenide, ε ≈ 12.9. The value e²/(4πε₀) is 1.44 eV nm, so the energy is 1.44 / (12.9 × 8.11) eV ≈ 13.8 meV.",
          "Any gap quoted as a fraction of e²/(εl) can now be turned into an energy. A gap of 0.1 e²/(εl) at this field would be about 1.4 meV, which corresponds to a temperature of roughly 16 K.",
        ],
      },
    },
    {
      heading: "The magnetoroton: borrowing Feynman’s helium idea",
      paras: [
        "In September 1985 Girvin, A. H. MacDonald and P. M. Platzman submitted a paper to Physical Review B that was published on 15 February 1986. Its abstract states the approach directly: a theory of the collective excitations of the fractional quantum Hall liquid, built by analogy with Feynman’s theory of superfluid helium.",
        "Feynman’s argument goes like this. Take the ground state of the liquid and create a density wave of wave vector k on top of it. If that single density wave is the main excitation, its energy is fixed by two quantities: an exact sum rule, which gives the total oscillator strength f(k), and the static structure factor s(k), which measures how strongly the ground state is already correlated at that wavelength. The excitation energy is their ratio. Where s(k) has a peak, which marks the typical spacing between particles, the energy dips. In helium that dip is the famous roton minimum.",
        "Girvin and his co-authors applied the same idea, called the single-mode approximation, inside the lowest Landau level. They wrote the gap as Δ(k) = f(k)/s̄(k), using versions of both quantities projected onto the lowest level. Because the projected structure factor of the Laughlin liquid grows only as the fourth power of k at small k, the predicted spectrum has a large gap at long wavelength. Because it peaks near the spacing of a would-be Wigner crystal, the spectrum dips at finite k. They named that dip the magneto-roton minimum.",
        "The paper compared the theory with small-system numerical calculations by Haldane and Rezayi and with preliminary Monte Carlo results. Near the roton minimum, the lowest excitation in the numerics carried 98 per cent of the oscillator strength, which is exactly the condition under which the single-mode picture should work. The abstract also argues that the deepening minimum at lower fillings foreshadows the collapse of the gap, and a Wigner crystal instability, near filling factor one seventh.",
      ],
      table: {
        caption: "Gap estimates in the 1986 magneto-roton paper, in units of e²/(εl), as reported in its text",
        head: ["Quantity", "Value", "Comparison given in the paper"],
        rows: [
          ["Large-k gap at ν = 1/3 (single-mode estimate)", "0.106", "Haldane–Rezayi extrapolation 0.105 ± 0.005"],
          ["Large-k gap at ν = 1/3", "0.106", "Morf–Halperin preliminary Monte Carlo 0.099 ± 0.009"],
          ["Large-k gap at ν = 1/5", "0.025", "No numerical comparison given"],
          ["k = 0 gap at ν = 1/3", "About 20% above numerics", "Roughly twice the roton minimum energy"],
        ],
      },
    },
    {
      heading: "From the quantum Hall liquid to qubits",
      paras: [
        "His Yale faculty page names the fractional quantum Hall effect as the basis of the 2007 Oliver E. Buckley Prize of the American Physical Society, which he shared with Allan H. MacDonald and James P. Eisenstein. Yale’s announcement gives the citation as research on correlated many-electron states in low-dimensional systems.",
        "In 2001 he moved to Yale as professor of physics, with a secondary appointment in applied physics at the School of Engineering and Applied Science. At Yale he worked closely with experimentalists on superconducting circuits, especially Robert Schoelkopf and Michel Devoret. The Sterling announcement describes the result plainly: with Schoelkopf and Devoret, his Yale team built the first all-electronic quantum processor and ran two-qubit quantum algorithms on it.",
        "Superconducting circuits offered a theorist from condensed matter something new. A small loop of superconducting metal interrupted by a Josephson junction, a thin insulating barrier, behaves like an artificial atom: it has discrete energy levels set by its capacitance and by the junction, and the spacing between the lowest two levels can be tuned into the microwave range. The levels are a collective property of the whole circuit. The same tools Girvin had used on quantum Hall liquids, collective modes, effective Hamiltonians and noise, applied directly.",
        "The practical question was how to read and connect such circuits without destroying their states. The Yale answer in 2004 borrowed from atomic physics and gave the approach its name: circuit quantum electrodynamics, or circuit QED.",
      ],
    },
    {
      heading: "Cavity QED on a chip: the 2004 proposal",
      paras: [
        "Cavity quantum electrodynamics studies one atom interacting with one mode of light trapped between mirrors. If the atom and the light exchange energy faster than either loses it, the system enters the strong coupling regime, and atom and photon behave as a single combined quantum object. Atomic physicists had reached this regime with optical cavities and with atoms passing through superconducting microwave cavities, but, as the 2004 proposal’s comparison table shows, each atom stays in the cavity only for a limited transit time.",
        "On 7 February 2004 Alexandre Blais, Ren-Shou Huang, Andreas Wallraff, Girvin and Schoelkopf posted a proposal that replaced both halves of that experiment with circuits. The cavity became a one-dimensional superconducting transmission line resonator on a chip, a strip of metal whose length fixes a standing-wave resonance at microwave frequency. The atom became a superconducting qubit placed in the gap of the line, where the electric field of a single photon is concentrated. The paper, published in Physical Review A in 2004, argued that the tiny volume of the line and the huge effective dipole of the qubit would push the coupling far into the strong regime.",
        "The abstract lists the uses: suppressing spontaneous emission, reading out several qubits at once without destroying their states, entangling qubits centimetres apart along the same resonator, and generating microwave photon states for communication. It was an architecture for a processor, not only a physics demonstration.",
        "The paper’s Table I, summarised below, shows why circuits were attractive: coupling relative to frequency more than ten thousand times larger, and an artificial atom that never leaves the cavity.",
      ],
      table: {
        caption: "Design comparison from Table I of Blais et al. (2004): optical and microwave atomic cavity QED versus the proposed 1D circuit",
        head: ["Parameter", "Optical 3D cavity", "Microwave 3D cavity", "1D circuit (proposed)"],
        rows: [
          ["Transition frequency", "350 THz", "51 GHz", "10 GHz"],
          ["Coupling g/π", "220 MHz", "47 kHz", "100 MHz"],
          ["Coupling relative to frequency", "3 × 10⁻⁷", "1 × 10⁻⁷", "5 × 10⁻³"],
          ["Cavity lifetime 1/κ", "10 ns", "1 ms", "160 ns"],
          ["Atom lifetime 1/γ", "61 ns", "30 ms", "2 µs (assumed)"],
          ["Atom transit time", "≥ 50 µs", "100 µs", "Unlimited"],
          ["Vacuum Rabi flops", "About 10", "About 5", "About 100"],
        ],
      },
    },
    {
      heading: "The 2004 experiment: one photon, one artificial atom",
      paras: [
        "Five months later, on 13 July 2004, the Yale team posted the experiment. The author list runs A. Wallraff, D. I. Schuster, A. Blais, L. Frunzio, R.-S. Huang, J. Majer, S. Kumar, S. M. Girvin and R. J. Schoelkopf. The paper, published in Nature, reported a Cooper pair box qubit coupled to an on-chip coplanar waveguide resonator 24 mm long, folded into a meander, resonating near 6.04 GHz.",
        "The signature of strong coupling is vacuum Rabi splitting. When the qubit is tuned into resonance with the empty cavity, the single resonance line splits into two, separated by twice the coupling strength. Seeing two separate peaks requires the splitting to be larger than the widths of the lines, which are set by the loss rates of cavity and qubit. The team measured a splitting of about 11.6 MHz, with a cavity decay rate κ/2π of 0.8 MHz and a qubit decoherence rate γ/2π of 0.7 MHz. The experiment ran below 100 mK, where the thermal photon number in the cavity was under 0.06, so the splitting came from the vacuum, not from thermal light.",
        "In atomic terms, the vacuum electric field in the resonator was about a hundred times larger than in atomic microwave cavity QED, and the effective dipole moment of the Cooper pair box was more than ten thousand times that of an alkali atom in its ground state.",
        "The measured coupling was smaller than the proposal’s design point, but the essential claim held: the coherent exchange of a single photon outran dissipation in a solid-state device.",
      ],
      worked: {
        title: "Is the 2004 device strongly coupled? Checking the ratios",
        steps: [
          "The paper defines the vacuum Rabi frequency as g/π, so a splitting of 11.6 MHz means g/2π ≈ 5.8 MHz.",
          "Compare with the cavity loss: g/κ = 5.8 / 0.8 ≈ 7.3. The coupling is about seven times faster than photons leak out.",
          "Compare with qubit decoherence: g/γ = 5.8 / 0.7 ≈ 8.3.",
          "Use the figure of merit from the 2004 proposal, the number of vacuum Rabi flops, 2g/(κ + γ) = 11.6 / 1.5 ≈ 7.7. Roughly seven to eight exchanges of the photon happen before it is lost.",
          "For comparison, Table I of the proposal lists about 5 such flops for the best microwave atomic experiment and about 10 for optical cavities, so the first circuit device was already in the same range as atomic physics.",
        ],
      },
    },
    {
      heading: "Listening without touching: dispersive readout",
      paras: [
        "The most widely used idea in the 2004 proposal is not the resonant splitting but what happens when the qubit is deliberately detuned from the cavity. If the qubit frequency differs from the resonator frequency by an amount Δ much larger than the coupling g, the two no longer exchange real energy. Instead each pulls the other’s frequency slightly. The resonator frequency shifts by +g²/Δ if the qubit is in one state and by −g²/Δ if it is in the other.",
        "That shift is a measurement handle. Send a weak microwave tone through the resonator and look at its phase or amplitude on the way out: the answer depends on the qubit state, but the photons never have the right energy to flip the qubit. Blais and co-authors called this a quantum non-demolition measurement, because measuring again gives the same answer. Because several qubits can share one resonator and each shifts it by a different amount, the same scheme reads several qubits at once.",
        "Detuning brings a second benefit. A qubit next to a resonator can lose its energy through the resonator into the outside line. When the two are far apart in frequency, that channel is suppressed by the factor (g/Δ)². The proposal used this to argue that the cavity would protect the qubit from spontaneous emission rather than shorten its life.",
        "Readout is not instantaneous. The paper estimated a measurement time of tens of microseconds for about one photon in the cavity, with errors dominated by qubit relaxation during the measurement.",
      ],
      worked: {
        title: "The proposal’s dispersive shift and Purcell-limited lifetime",
        steps: [
          "Design values from Blais et al. (2004): resonator at 10 GHz with quality factor 10⁴, so the linewidth κ/2π is 10 GHz / 10⁴ = 1 MHz; coupling g/2π = 50 MHz; detuning Δ/2π = 0.1 × 10 GHz = 1 GHz.",
          "Dispersive shift: g²/Δ = (50 MHz)² / 1000 MHz = 2.5 MHz in units of frequency.",
          "Compared with the linewidth, 2.5 MHz / 1 MHz = 2.5. The two qubit states move the resonance by 2.5 linewidths each way, which is easy to resolve. The paper quotes the same 2.5.",
          "Emission through the cavity: the rate is (g/Δ)²κ = (0.05)² × 2π × 1 MHz ≈ 1.57 × 10⁴ s⁻¹.",
          "The corresponding lifetime is 1/(1.57 × 10⁴ s⁻¹) ≈ 64 µs, matching the paper’s value, and much longer than the 2 µs intrinsic qubit lifetime it assumed. The cavity was not the limiting loss.",
        ],
      },
    },
    {
      heading: "The transmon: trading one weakness for another",
      paras: [
        "The Cooper pair box used in 2004 had a serious problem: its energy levels depended on the electric charge on a nearby metal island, and stray charges in the materials drift constantly. Each drift moved the qubit frequency and scrambled its phase. Experimenters could operate at a sweet spot where the first-order sensitivity vanished, but dephasing was still the main limit.",
        "On 28 February 2007 Jens Koch posted a paper with Terri M. Yu, Jay Gambetta, A. A. Houck, D. I. Schuster, J. Majer, Alexandre Blais, M. H. Devoret, Girvin and Schoelkopf that introduced the transmon. It is the same basic circuit, a Josephson junction and a superconducting island, operated at a much larger ratio of Josephson energy E_J to charging energy E_C. The charging energy is e²/2C, so a small E_C means a large capacitance.",
        "The paper’s key result is a pair of scaling laws. The charge dispersion, meaning how much the qubit frequency changes as the offset charge varies, falls exponentially with √(8E_J/E_C). The anharmonicity, meaning the difference between the first and second transition frequencies, falls only as a weak power law: it approaches −E_C, so its size relative to the qubit frequency goes as (8E_J/E_C)^(−1/2). Raising the ratio makes the qubit almost blind to charge while keeping enough anharmonicity to address only the lowest two levels with microwave pulses. The paper also found larger coupling to resonator photons and argued that the other known noise channels did not cancel the gains.",
        "The paper suggested ratios from several tens to several hundreds. Its Table I compared a transmon at E_J/E_C = 85 with a Cooper pair box at E_J/E_C = 1 and estimated a charge-noise T2 of 400,000 ns against 1,000 ns. The Wallraff 2004 device, for comparison, had E_J,max/h = 8.0 GHz and E_C/h = 5.2 GHz, a ratio of about 1.5.",
      ],
      table: {
        caption: "Charge sensitivity versus E_J/E_C in the transmon paper (Koch et al. 2007): largest slope of the qubit frequency with offset charge",
        head: ["E_J/E_C", "√(8E_J/E_C)", "e^(−√(8E_J/E_C))", "Max |∂E01/∂n_g| reported"],
        rows: [
          ["20", "12.6", "3.2 × 10⁻⁶", "7.3 × 10⁻² E_C"],
          ["50", "20.0", "2.1 × 10⁻⁹", "1.5 × 10⁻⁴ E_C"],
          ["100", "28.3", "5.2 × 10⁻¹³", "8.9 × 10⁻⁸ E_C"],
        ],
      },
      worked: {
        title: "Transmon frequencies for the paper’s example E_J = 30 GHz, E_C = 0.35 GHz",
        steps: [
          "The ratio is E_J/E_C = 30 / 0.35 ≈ 86, inside the paper’s suggested range.",
          "The plasma energy is √(8E_J E_C) = √(8 × 30 × 0.35) = √84 ≈ 9.17 GHz.",
          "From the paper’s large-ratio level formula, the first transition is E01 ≈ √(8E_J E_C) − E_C ≈ 9.17 − 0.35 = 8.82 GHz.",
          "The anharmonicity is about −E_C, so the second transition E12 sits near 8.82 − 0.35 = 8.47 GHz.",
          "Relative anharmonicity: −(8 × 86)^(−1/2) ≈ −0.038, under 4 per cent. Pulses must therefore be slow and shaped enough not to excite the 1 to 2 transition, which is the price paid for charge insensitivity.",
        ],
      },
    },
    {
      heading: "A quantum bus and the first two-qubit algorithms",
      paras: [
        "The 2004 proposal described the resonator as a bus: several qubits placed along it could exchange virtual photons, giving a controllable interaction between qubits that were not touching. In March 2009 the Yale group posted a test of that idea at the level of algorithms. L. DiCarlo was first author, with J. M. Chow, J. M. Gambetta, Lev S. Bishop, B. R. Johnson, D. I. Schuster, J. Majer, A. Blais, L. Frunzio, Girvin and Schoelkopf. The paper appeared in Nature later that year.",
        "Two transmon qubits shared one resonator. By tuning the qubit frequencies, the team could switch their interaction strength over two orders of magnitude on nanosecond timescales. They used the interaction to produce entangled states with a concurrence, a standard measure of two-qubit entanglement running from 0 to 1, of up to 94 per cent, and then ran two textbook algorithms: Grover’s search, which with two qubits searches four possible inputs, and the Deutsch-Jozsa algorithm.",
        "The paper was also candid about what it did not show. Two qubits are far from a useful computer, and the abstract states that longer coherence, better gates and larger registers would be needed for a scalable technology. The importance of the result was that the main components, transmon qubits, a resonator bus with a tunable interaction and readout through the resonator, now worked together in one circuit.",
      ],
    },
    {
      heading: "Oscillators as qubits: bosonic codes and break-even",
      paras: [
        "Error correction normally spreads one logical qubit across many physical qubits. A different strategy, developed strongly at Yale, stores the logical qubit in a single harmonic oscillator, a superconducting microwave cavity, whose infinitely many energy levels leave room for redundancy. Girvin’s faculty page lists several papers in this line, including the stabilisation of finite-energy Gottesman-Kitaev-Preskill (GKP) states in 2020.",
        "The clearest result is a 2023 Nature paper first posted on 16 November 2022, with Volodymyr Sivak as first author and Girvin, Schoelkopf and Devoret among the thirteen authors. The team encoded a logical qubit in GKP grid states of a cavity and ran error correction continuously in real time. A model-free reinforcement learning agent, using the proximal policy optimisation algorithm, tuned the correction circuit’s parameters on the hardware itself.",
        "The figure of merit is break-even. A code is only worth running if the protected qubit lives longer than the best unprotected qubit built from the same parts. The paper compared its logical qubit with two candidates: the transmon used as the ancilla, and a qubit made of the cavity’s two lowest levels, which was the better of the two. The corrected logical qubit beat that best component by a factor of 2.27 ± 0.07. The steady state was maintained for at least a hundred thousand correction cycles in the longest run.",
        "The limit is equally clear: this is one logical qubit in one cavity, not a fault-tolerant computer, and logical gates between such qubits are a separate problem.",
      ],
      table: {
        caption: "Lifetimes reported in the real-time GKP error-correction experiment (Sivak et al., arXiv November 2022)",
        head: ["Component", "Value reported", "Role"],
        rows: [
          ["Transmon qubit {g, e}", "Decay time 250 µs", "Ancilla used to measure errors"],
          ["Cavity relaxation T1", "610 µs", "Physical oscillator loss"],
          ["Cavity dephasing T2", "980 µs", "Physical oscillator dephasing"],
          ["Cavity Fock qubit {0, 1}", "Decay time 800 µs", "Best uncorrected component"],
          ["Corrected GKP qubit", "Decay time 1.82 ms", "Logical qubit"],
          ["Logical Pauli lifetimes", "T_X = T_Z = 2.20 ms, T_Y = 1.36 ms", "Per-axis breakdown"],
        ],
      },
      worked: {
        title: "What a gain of 2.27 means in practice",
        steps: [
          "The gain is a ratio of decay rates: G = Γ01/ΓGKP = (1/800 µs)/(1/1820 µs) = 1820/800 ≈ 2.27.",
          "Treat both as simple exponential decays and ask how much of the stored information survives 1 ms. Uncorrected: e^(−1000/800) ≈ 0.29.",
          "Corrected: e^(−1000/1820) ≈ 0.58, about twice as much.",
          "One full correction cycle took 2 × 4.924 µs ≈ 9.85 µs, so 1 ms contains about 102 cycles, and one logical lifetime contains about 185 cycles.",
          "Each cycle therefore has to remove more error than it introduces, using a transmon whose own decay time, 250 µs, is shorter than the cavity’s. That is why beating the best component, and not just the worst, is the meaningful test.",
        ],
      },
    },
    {
      heading: "Building a national centre: C2QA",
      paras: [
        "On 26 August 2020 the US Department of Energy announced five National Quantum Information Science Research Centers. One of them, the Co-design Center for Quantum Advantage, is led by Brookhaven National Laboratory, with Girvin as its founding director on a dual appointment between Yale and Brookhaven’s Energy and Photon Sciences Directorate. Brookhaven’s release gave the funding as $115 million over five years, with later years subject to congressional appropriations, and listed 23 partner institutions, among them universities, national laboratories, NASA’s Ames Research Center and IBM.",
        "The word co-design describes the plan: develop materials, devices, system integration and algorithms together rather than in sequence. Its goals ran from the materials that limit coherence to error correction and algorithms for scientific problems in physics, chemistry and materials science. Girvin was quoted saying, “Achieving these objectives will set the foundation for a new generation of quantum computers.”",
        "His vita and Yale’s Sterling announcement date the directorship to 2020–2021. His Yale faculty page gives 2019–2021; we use the dates from the vita and the Sterling announcement. In November 2025 Yale’s engineering school reported that the DOE had renewed C2QA with $125 million for a further five years. That report names Girvin as founding director, describes Brookhaven as the lead laboratory, and lists the renewed centre’s themes as coherence-driven materials design across superconducting, neutral-atom and diamond platforms, and modular architectures that join smaller quantum modules into one system.",
        "C2QA was not his first large administrative role: from 2007 to 2015 he was Yale’s deputy provost for science and technology, then deputy provost for research until 2017. Teaching runs alongside. In 2003 he was the first recipient of Yale’s Conde Award for Teaching Excellence in physics, and with Kun Yang he wrote the textbook Modern Condensed Matter Physics (Cambridge University Press, 2019). His vita also lists membership of the scientific advisory board of Quantum Circuits, Inc. from 2021; the sources we opened describe only that advisory role and make no statements about the company’s technology, so we make none here.",
      ],
    },
    {
      heading: "What the work did not show, and where things stand",
      paras: [
        "The magnetoroton theory is an approximation that assumes one collective mode dominates. Its own comparison with numerics shows where it is good, near the roton minimum where that mode carries almost all the oscillator strength, and where it is rougher, at long wavelength, where its gap came out about 20 per cent high.",
        "The 2004 circuit QED papers proved that strong coupling was reachable and proposed readout and coupling schemes; they did not deliver long-lived qubits. The first device’s qubit decoherence rate was close to its cavity loss rate. The transmon paper predicted a large drop in charge noise but explicitly checked only the noise channels then known. The 2009 processor had two qubits, and its own abstract called for better coherence, gates and scale. The 2022–2023 GKP result beat break-even for a single stored qubit, which is a necessary step toward fault tolerance, not fault tolerance itself.",
        "What changed afterwards is visible in the same sources. Circuit QED is, in the words of Girvin’s Yale faculty page, the industry-standard architecture for superconducting microwave quantum computers; that is Yale’s description rather than an independent survey. C2QA’s renewal in November 2025 shifted emphasis toward materials that limit coherence and toward modular systems that link smaller processors, which are the problems that remain after the basic circuit has been made to work. Yale also reported that Devoret, Girvin’s long-time collaborator, shared the 2025 Nobel Prize in Physics.",
        "His most recent listed topics are quantum random access memory (QRAM) architectures, from a 2019 proposal using hybrid quantum acoustic systems to a 2024 design using 3D superconducting cavities, and dual-rail cavity qubits.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Magneto-roton theory of the fractional quantum Hall effect",
      year: "1986",
      description:
        "With A. H. MacDonald and P. M. Platzman, adapted Feynman’s single-mode theory of superfluid helium to electrons in the lowest Landau level. The theory predicted a large gap at long wavelength and a deep minimum at finite wave vector, matched small-system numerics, and linked the deepening minimum to a Wigner crystal instability near filling one seventh.",
    },
    {
      title: "Circuit QED architecture",
      year: "2004",
      description:
        "Co-authored the proposal to couple superconducting qubits to on-chip transmission line resonators, reaching strong coupling with coupling strengths roughly ten thousand times larger, relative to frequency, than atomic cavity QED. The paper laid out dispersive non-demolition readout of several qubits, protection from spontaneous emission and entanglement over centimetre distances. Yale’s faculty page describes circuit QED as the industry-standard architecture for superconducting quantum computers.",
    },
    {
      title: "Strong coupling of a single photon to a superconducting qubit",
      year: "2004",
      description:
        "Co-authored the Yale experiment that observed a vacuum Rabi splitting of about 11.6 MHz between a Cooper pair box and a 6.04 GHz on-chip resonator. It showed that a single microwave photon could coherently exchange energy with a circuit faster than either was lost.",
    },
    {
      title: "The transmon qubit",
      year: "2007",
      description:
        "Co-authored the paper that introduced the transmon, a Cooper pair box run at large E_J/E_C. Charge dispersion falls exponentially with √(8E_J/E_C) while anharmonicity shrinks only as a weak power law, so the qubit becomes nearly insensitive to charge noise while staying controllable. The paper estimated a charge-noise T2 of about 400 µs against about 1 µs for a Cooper pair box.",
    },
    {
      title: "Two-qubit algorithms on a superconducting processor",
      year: "2009",
      description:
        "Co-authored the demonstration of Grover search and the Deutsch-Jozsa algorithm on two transmons coupled through a resonator bus. The interaction could be tuned over two orders of magnitude in nanoseconds and produced entanglement with concurrence up to 94 per cent. Yale describes it as the first all-electronic quantum processor.",
    },
    {
      title: "Founding direction of C2QA",
      year: "2020",
      description:
        "Served as founding director of the Co-design Center for Quantum Advantage, one of five DOE national quantum research centres, led by Brookhaven with $115 million over five years and 23 partner institutions. The centre aimed to develop materials, devices and algorithms together, and was renewed with $125 million in 2025.",
    },
  ],
  honors: [
    { year: "1971", name: "Phi Beta Kappa, Bates College" },
    { year: "1983", name: "Department of Commerce Bronze Medal for Superior Federal Service" },
    { year: "1989", name: "Fellow, American Physical Society" },
    { year: "2003", name: "First recipient of Yale’s Conde Award for Teaching Excellence in physics" },
    { year: "2004", name: "Fellow, American Academy of Arts and Sciences" },
    { year: "2006", name: "Member, US National Academy of Sciences" },
    { year: "2007", name: "Oliver E. Buckley Prize of the American Physical Society (shared with A. H. MacDonald and J. P. Eisenstein)" },
    { year: "2007", name: "Fellow, American Association for the Advancement of Science" },
    { year: "2007", name: "Foreign Member, Royal Swedish Academy of Sciences" },
    { year: "2007", name: "Member, Connecticut Academy of Sciences" },
    { year: "2017", name: "Honorary doctorate, Chalmers University of Technology" },
    { year: "2024", name: "Sterling Professorship of Physics, Yale University" },
  ],
  publications: [
    {
      title: "Magneto-roton theory of collective excitations in the fractional quantum Hall effect",
      year: "1986",
      venue: "Physical Review B 33, 2481",
      url: "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.33.2481",
    },
    {
      title: "Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation",
      year: "2004",
      venue: "Physical Review A 69, 062320",
      url: "https://arxiv.org/abs/cond-mat/0402216",
    },
    {
      title: "Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box (arXiv title)",
      year: "2004",
      venue: "Nature (DOI 10.1038/nature02851)",
      url: "https://arxiv.org/abs/cond-mat/0407325",
    },
    {
      title: "Charge insensitive qubit design derived from the Cooper pair box",
      year: "2007",
      venue: "Physical Review A 76, 042319",
      url: "https://arxiv.org/abs/cond-mat/0703002",
    },
    {
      title: "Demonstration of Two-Qubit Algorithms with a Superconducting Quantum Processor",
      year: "2009",
      venue: "Nature (DOI 10.1038/nature08121)",
      url: "https://arxiv.org/abs/0903.2030v2",
    },
    {
      title: "Circuit Quantum Electrodynamics",
      year: "2021",
      venue: "Reviews of Modern Physics 93, 025005",
      url: "https://arxiv.org/abs/2005.12667",
    },
    {
      title: "Real-time quantum error correction beyond break-even",
      year: "2023",
      venue: "Nature (arXiv:2211.09116)",
      url: "https://export.arxiv.org/abs/2211.09116",
    },
  ],
  legacy: [
    "Circuit QED gave superconducting qubits a common working pattern: a resonator, a weak microwave tone and an amplifier, with the qubit state inferred from a frequency shift and other qubits reached through the same resonator. The 2004 proposal and experiment that Girvin co-authored set out that pattern, and the 2021 review he co-wrote describes circuit QED as having grown from a branch of atomic cavity QED into an independent field.",
    "The transmon is the most visible piece of this legacy. By showing that charge sensitivity falls exponentially while anharmonicity falls only slowly, the 2007 paper predicted that drifting charges would stop being the main limit on coherence, leaving other loss channels as the targets. C2QA’s renewed programme in 2025, with its emphasis on coherence-driven materials design, works on exactly those remaining limits.",
    "In condensed matter, the magnetoroton theory gave a picture of collective excitations in fractional quantum Hall liquids that could be checked against numerics, and the Buckley Prize citation for correlated many-electron states in low-dimensional systems recognises that body of work. ",
  ],
  misconceptions: [
    {
      myth: "Girvin built the first circuit QED devices himself.",
      fact: "He is a theorist. The devices were built and measured by the Yale experimental team, with first authors such as A. Wallraff and L. DiCarlo, and Schoelkopf as a co-author.",
    },
    {
      myth: "Circuit QED is a type of qubit.",
      fact: "Circuit QED is an architecture: a way of coupling qubits to microwave resonators so they can be controlled, read out and linked. The qubit used in 2004 was a Cooper pair box; the transmon, introduced in 2007, was designed as an improved version of it for use in the same architecture.",
    },
    {
      myth: "Beating break-even means quantum error correction is solved.",
      fact: "The 2022–2023 GKP experiment showed one logical qubit lasting 2.27 times longer than its best physical component. That is a required milestone, but it involves one qubit in one cavity, not logical gates between many qubits or a fault-tolerant computer.",
    },
    {
      myth: "C2QA is a Yale centre.",
      fact: "C2QA is a Department of Energy centre led by Brookhaven National Laboratory. Girvin directed it on a dual appointment between Yale and Brookhaven, and Yale is one of its many partner institutions.",
    },
  ],
  faq: [
    {
      q: "What is Steven Girvin best known for?",
      a: "In quantum computing, as a co-author of the 2004 proposal and experiment that created circuit quantum electrodynamics and of the 2007 paper that introduced the transmon qubit. In condensed matter physics he is known for the 1986 magneto-roton theory of collective excitations in the fractional quantum Hall effect, written with A. H. MacDonald and P. M. Platzman, and for the 2007 Buckley Prize he shared for work on correlated electrons in low dimensions.",
    },
    {
      q: "What is circuit QED in simple terms?",
      a: "It is the circuit version of an atom in a mirrored box. A superconducting qubit is the artificial atom, and an on-chip transmission line resonator is the box holding microwave photons. Strongly coupled, they exchange energy coherently. When they are detuned, the resonator’s frequency shifts depending on the qubit state, which allows the qubit to be read out without being flipped, and lets several qubits talk through the same resonator.",
    },
    {
      q: "What is the transmon, and what was Girvin’s part in it?",
      a: "The transmon is a superconducting qubit derived from the Cooper pair box but operated with a much larger ratio of Josephson energy to charging energy. That makes it nearly insensitive to drifting electric charges while keeping its energy levels unevenly spaced enough to control. Girvin is one of ten co-authors of the 2007 paper by Jens Koch and colleagues that introduced and analysed the design, together with Schoelkopf, Devoret, Blais and others.",
    },
    {
      q: "What is a magnetoroton?",
      a: "It is the lowest collective excitation of a fractional quantum Hall liquid at finite wavelength. Girvin, A. H. MacDonald and P. M. Platzman borrowed Feynman’s theory of superfluid helium, where a dip in the excitation spectrum is called a roton, and applied it to electrons in the lowest Landau level. Their theory predicted a large gap at long wavelength and a pronounced minimum at a wavelength near the spacing of a possible Wigner crystal; they called that minimum the magneto-roton.",
    },
    {
      q: "What was the Co-design Center for Quantum Advantage?",
      a: "C2QA is one of five National Quantum Information Science Research Centers announced by the US Department of Energy on 26 August 2020. It is led by Brookhaven National Laboratory and started with $115 million over five years and 23 partner institutions. Girvin was its founding director. The DOE renewed it with $125 million in late 2025.",
    },
    {
      q: "What is his nationality?",
      a: "None of the sources we opened state his nationality, so we do not give one. They do record that he went to high school in Brant Lake, New York, studied at Bates College, the University of Maine and Princeton, and worked at Indiana University, the National Bureau of Standards, Yale and Brookhaven, all in the United States, with a postdoctoral period partly at Chalmers University of Technology in Sweden.",
    },
    {
      q: "Did circuit QED immediately produce good qubits?",
      a: "No. The 2004 experiment proved strong coupling, but its qubit decoherence rate of 0.7 MHz was almost as large as its cavity loss rate. The next step within the architecture was a better qubit, the transmon of 2007, designed to remove charge noise as the main limit. The 2022 break-even experiment still credits advances in fabrication among the reasons it succeeded.",
    },
    {
      q: "What is Girvin working on now?",
      a: "His Yale faculty page lists recent work on bosonic codes and error correction, including dual-rail encoding with superconducting cavities and error-detectable bosonic entangling gates, both published in 2023, and on quantum random access memory, with architecture papers in 2019, 2023 and 2024. He is also a co-author of the 2023 Nature paper on real-time error correction beyond break-even with GKP states in a superconducting cavity.",
    },
  ],
  famousQuote: {
    text: "Achieving these objectives will set the foundation for a new generation of quantum computers.",
    source: "Quoted in Brookhaven National Laboratory’s news release announcing C2QA, 26 August 2020",
  },
  related: [
    { label: "Transmon", href: "/dictionary/transmon" },
    { label: "Dispersive readout", href: "/dictionary/dispersive-readout" },
    { label: "Readout resonator", href: "/dictionary/readout-resonator" },
    { label: "Charge qubit", href: "/dictionary/charge-qubit" },
    { label: "Charge noise", href: "/dictionary/charge-noise" },
    { label: "Anharmonicity", href: "/dictionary/anharmonicity" },
    { label: "GKP qubit", href: "/dictionary/gkp-qubit" },
    { label: "Bosonic code", href: "/dictionary/bosonic-code" },
    { label: "Quantum memory break-even", href: "/dictionary/quantum-memory-break-even" },
    { label: "QRAM architecture", href: "/algorithms/qram-architecture" },
  ],
  relatedPeople: ["robert-schoelkopf", "michel-devoret", "jay-gambetta", "yasunobu-nakamura", "serge-haroche", "john-preskill"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Steven M. Girvin: curriculum vitae (1 July 2024), Yale",
      url: "https://girvin.sites.yale.edu/sites/default/files/files/Girvin_vita_2024_07_01.pdf",
      note: "Degrees and years (Bates 1971, Maine 1973, Princeton MS 1974 and PhD 1977 with J. J. Hopfield), postdoc with G. D. Mahan at Indiana and Chalmers, NBS 1979–1987, Indiana and Yale posts, deputy provost roles, C2QA dates 2020–2021, honours with years, service and the Quantum Circuits, Inc. advisory role. No birth date, birthplace or citizenship is given.",
    },
    {
      title: "Steven Girvin: faculty profile, Yale Department of Physics",
      url: "https://physics.yale.edu/profile/steven-girvin",
      note: "Brant Lake high school class of five, degrees, 2001 move to Yale, C2QA directorship given as 2019–2021, Buckley Prize and Chalmers honorary degree, the 2019 textbook with Kun Yang, the description of circuit QED as industry standard, and the list of recent papers on bosonic codes and QRAM.",
    },
    {
      title: "Steven Girvin named Sterling Professor of Physics (Yale Physics, 4 September 2024)",
      url: "https://physics.yale.edu/node/7588",
      note: "Sterling appointment, secondary appointment in applied physics, deputy provost dates, C2QA 2020–2021, research topics (quantum Hall effect, superconductor-insulator transition, spin chains), first all-electronic processor with Schoelkopf and Devoret, 300 papers, 600 talks, two books, Buckley citation wording and service roles.",
    },
    {
      title: "Brookhaven Lab to Lead Quantum Research Center (Brookhaven National Laboratory news, 26 August 2020)",
      url: "https://www.bnl.gov/newsroom/news.php?a=217392",
      note: "C2QA announcement date, $115 million over five years with $15 million in fiscal 2020, 23 partner institutions, Girvin as director with a dual appointment, the centre’s goals and the quotation used on this page.",
    },
    {
      title: "Yale to continue leadership role in $125M DOE quantum center (Yale Engineering, 4 November 2025)",
      url: "https://engineering.yale.edu/news-and-events/news/yale-continue-leadership-role-dollar-125m-doe-quantum-center",
      note: "C2QA renewal with $125 million for five years, Girvin as founding director in 2020, Brookhaven as lead, renewed themes (materials, modular architectures) and the statement that Devoret shared the 2025 Nobel Prize in Physics.",
    },
    {
      title: "Girvin, MacDonald and Platzman, Magneto-roton theory of collective excitations in the fractional quantum Hall effect (Physical Review B abstract page)",
      url: "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.33.2481",
      note: "Authors, received and published dates, Feynman helium analogy, large k = 0 gap, roton minimum and Wigner crystal near 1/7. Gap values (0.106, 0.025, 20% k = 0 excess, 98% oscillator strength) were read in a full-text copy hosted on a UC San Diego physics course page.",
    },
    {
      title: "Blais, Huang, Wallraff, Girvin, Schoelkopf, Cavity quantum electrodynamics for superconducting electrical circuits (arXiv:cond-mat/0402216)",
      url: "https://arxiv.org/abs/cond-mat/0402216",
      note: "Abstract page for submission date, authors and journal reference (Phys. Rev. A 69, 062320); the arXiv full text for Table I, the 10 GHz and Q = 10⁴ design, g/2π = 50 MHz, the 2.5-linewidth dispersive shift and the 64 µs Purcell figure.",
    },
    {
      title: "Wallraff et al., Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box (arXiv:cond-mat/0407325)",
      url: "https://arxiv.org/abs/cond-mat/0407325",
      note: "Abstract page for authors, July 2004 submission and Nature DOI; full text for the 24 mm resonator at 6.04 GHz, 11.6 MHz vacuum Rabi splitting, κ/2π = 0.8 MHz, γ/2π = 0.7 MHz, T below 100 mK, E_J and E_C values and the comparison with atomic cavity QED.",
    },
    {
      title: "Koch et al., Charge insensitive qubit design derived from the Cooper pair box (arXiv:cond-mat/0703002)",
      url: "https://arxiv.org/abs/cond-mat/0703002",
      note: "Abstract page for the ten authors, February 2007 submission and DOI; full text for the charge dispersion and anharmonicity formulas, suggested E_J/E_C range, slope values at ratios 20, 50 and 100, the E_J = 30 GHz example and the Table I T2 comparison.",
    },
    {
      title: "DiCarlo et al., Demonstration of Two-Qubit Algorithms with a Superconducting Quantum Processor (arXiv:0903.2030)",
      url: "https://arxiv.org/abs/0903.2030v2",
      note: "Authors, March 2009 submission, Nature DOI, Grover and Deutsch-Jozsa algorithms, interaction tunable over two orders of magnitude in nanoseconds, concurrence up to 94% and the stated need for better coherence, gates and size.",
    },
    {
      title: "Blais, Grimsmo, Girvin, Wallraff, Circuit Quantum Electrodynamics (arXiv:2005.12667)",
      url: "https://arxiv.org/abs/2005.12667",
      note: "Authors, May 2020 submission, journal reference Rev. Mod. Phys. 93 (2021), and the scope of the review: Jaynes-Cummings model, dispersive regime, environment coupling and dispersive readout.",
    },
    {
      title: "Sivak et al., Real-time quantum error correction beyond break-even (arXiv:2211.09116)",
      url: "https://export.arxiv.org/abs/2211.09116",
      note: "Abstract page for the 16 November 2022 submission and the gain G = 2.27 ± 0.07. The author list and lifetimes (250 µs, 610 µs, 980 µs, 800 µs, 1.82 ms) were read in the arXiv full text hosted on Yale’s Schoelkopf lab site.",
    },
  ],
};
