import type { Person } from "../people";

export const person: Person = {
  slug: "r-vijay",
  name: "R. Vijay (Rajamani Vijayaraghavan)",
  nationality:
    "Not stated in the sources we opened. His education and career took place in India (St Stephen’s College, Delhi; TIFR, Mumbai), the United Kingdom (University of Cambridge) and the United States (Yale University; University of California, Berkeley).",
  field:
    "Experimental quantum physics: superconducting qubits, quantum-limited parametric amplifiers, quantum measurement and quantum feedback",
  affiliations: [
    "Tata Institute of Fundamental Research, Mumbai: Department of Condensed Matter Physics and Materials Science; Principal Investigator of the Quantum Measurement and Control (QuMaC) Laboratory since December 2012",
    "University of California, Berkeley: postdoctoral researcher in the Quantum Nanoelectronics Laboratory",
    "Yale University: PhD, 2008",
    "University of Cambridge: two years of study for a BA in Natural Sciences",
    "St Stephen’s College, University of Delhi: bachelor’s degree in physics, 1999",
  ],
  era: "experiments",
  shortBio:
    "TIFR Mumbai physicist who used near-quantum-limited amplifiers to watch superconducting qubits jump and to steer them with feedback, and who since 2012 has built qubit hardware in India.",
  whyTheyMatter:
    "R. Vijay works on the measurement side of superconducting quantum computing: how to read a qubit fast, with little added noise and without wrecking it. As a Yale graduate student he co-authored the 2004 paper that introduced the Josephson bifurcation amplifier. As a postdoc at Berkeley he used a near-noiseless parametric amplifier to watch a superconducting qubit jump between states in real time, and then to keep its Rabi oscillations going with continuous analogue feedback. Since December 2012 he has led the Quantum Measurement and Control Laboratory at TIFR Mumbai, whose papers include a broadband impedance-engineered amplifier, the three-qubit trimon, a ring-resonator coupler and the quantromon, and he leads one of the superconducting-qubit teams of India’s National Quantum Mission.",
  life: [
    { year: "1999", event: "Completes a bachelor’s degree in physics at St Stephen’s College, University of Delhi (Outlook Business; BioSpectrum)." },
    { year: "After 1999", event: "Spends two years at the University of Cambridge, studying for a BA in Natural Sciences, before starting a PhD at Yale (Outlook Business; BioSpectrum)." },
    { year: "2004", event: "The bifurcation amplifier paper, posted to arXiv in December 2003, is published in Physical Review Letters (volume 93, article 207002)." },
    { year: "2008", event: "Receives his PhD from Yale University (RQC conference biography)." },
    { year: "2011", event: "As a postdoc in the Quantum Nanoelectronics Laboratory at UC Berkeley, publishes with D. H. Slichter and I. Siddiqi the observation of quantum jumps in a superconducting qubit (Physical Review Letters 106, 110502)." },
    { year: "2012", event: "Feedback-stabilised Rabi oscillations in a superconducting qubit are posted to arXiv in May and published in Nature, volume 490, pages 77–80." },
    { year: "2012", event: "Joins TIFR’s Department of Condensed Matter Physics and Materials Science in December and becomes Principal Investigator of the Quantum Measurement and Control Laboratory." },
    { year: "2013–18", event: "Holds a Department of Science and Technology Ramanujan Fellowship (BioSpectrum)." },
    { year: "2015", event: "His TIFR group reports an impedance-engineered parametric amplifier with a 640 MHz band (Applied Physics Letters 107)." },
    { year: "2018", event: "On 3 September his group posts the trimon three-qubit processor to arXiv; it is later published in Physical Review Applied (volume 14, article 014072)." },
    { year: "2024", event: "On 28 August, the government reports end-to-end testing of a 6-qubit superconducting processor by DRDO’s DYSL-QT, TIFR and TCS; Outlook Business places it in his lab." },
    { year: "2025", event: "In January, his group posts the quantromon preprint, reporting 98.3% single-shot readout without a parametric amplifier." },
    { year: "2025", event: "On 31 July, he is felicitated at Quantum India Bengaluru 2025; BioSpectrum reports that he was recently elected a Fellow of the Indian Academy of Sciences." },
  ],
  story: [
    {
      heading: "Who he is, and how the sources name him",
      paras: [
        "The papers this profile draws on are signed “R. Vijay”. Conference and press pages use his full name. The speaker page of the Russian Quantum Center’s international conference gives it as Rajamani Vijayaraghavan, at the Department of Condensed Matter Physics and Materials Science of the Tata Institute of Fundamental Research (TIFR). A BARC newsletter article from July–August 2024 lists “R. Vijayaraghavan” at the Quantum Measurement and Control (QuMaC) Laboratory in the same TIFR department, and his TIFR papers list “R. Vijay” in that department. Because other Indian scientists have similar names, every page used here was checked for one of these anchors: TIFR’s condensed matter department, the QuMaC laboratory, or the Yale and Berkeley superconducting-circuit papers.",
        "The outline of his education comes from two 2025 articles. Outlook Business (7 April 2025) says he took a bachelor’s degree in physics at St Stephen’s College, University of Delhi, in 1999, then spent two years at the University of Cambridge before starting a PhD at Yale. BioSpectrum (2 August 2025) gives the same 1999 degree and adds that at Cambridge he was pursuing a BA in Natural Sciences. The RQC page dates the Yale PhD to 2008 and says that at Yale he developed a measurement technique for superconducting quantum bits.",
        "None of the pages we opened gives a year or place of birth or states his nationality, so this profile leaves those out. They do show the shape of the career: undergraduate study in Delhi and Cambridge, a Yale doctorate, a Berkeley postdoc and, from December 2012, a laboratory at TIFR in Mumbai. The RQC page and BioSpectrum list his title as Associate Professor; Outlook Business calls him a professor.",
      ],
    },
    {
      heading: "Yale: the Josephson bifurcation amplifier",
      paras: [
        "At Yale, on 24 December 2003, I. Siddiqi, R. Vijay, F. Pierre, C. M. Wilson, M. Metcalfe, C. Rigetti, L. Frunzio and M. H. Devoret posted “An RF-Driven Josephson Bifurcation Amplifier for Quantum Measurements” to arXiv. It appeared in Physical Review Letters in 2004 as volume 93, article 207002. The authors list the Departments of Applied Physics and Physics at Yale.",
        "The problem was readout. Earlier readouts often switched a junction or SQUID into a voltage state, which, the paper notes, generates quasiparticles that recombine slowly at low temperature, limiting the measurement rate and adding noise near the qubit. The bifurcation amplifier (JBA) stays superconducting. It is driven with microwaves and switches between two oscillation states of different amplitude and phase, and the only dissipation is in a matched load far from the chip.",
        "The devices were aluminium junctions with a critical current of 1.17 µA, shunted by a 27.3 pF on-chip capacitor, giving a plasma frequency of 1.80 GHz, measured at 280 mK. The drive was pulsed. In the first protocol it ramped up for 40 ns and held for 40 ns, with only the last 20 ns used to read the phase. In the latching protocol it ramped for 40 ns, settled for 20 ns and was then lowered by 20%, so that the chosen state stayed put for a 300 ns measurement window, giving a slower follow-on amplifier time to read it.",
        "The paper reports a discrimination between the two states of 57% at 280 mK and 49% at 480 mK, and predicts better than 95% if the effective escape temperature can be brought down to 60 mK or less, a prediction the paper did not test. The RQC biography’s phrase “a measurement technique for superconducting quantum bits” fits this line of work, although the RQC page does not name the JBA.",
      ],
    },
    {
      heading: "How a driven junction ends up with two possible answers",
      paras: [
        "A Josephson junction behaves like an inductor whose inductance depends on how much current flows through it. Put it in parallel with a capacitor and you get an oscillator, but not a perfectly linear one: the larger the oscillation, the lower its resonant frequency. Physicists call this a softening nonlinearity, and a driven oscillator of this type is a textbook example of the Duffing oscillator.",
        "Drive the circuit a little below its natural frequency. As the drive grows, the softening pulls the resonance towards the drive, and past a certain point there are two stable ways to oscillate: a low-amplitude state and a high-amplitude state with a different phase. At the edge of this region, the bifurcation point, a tiny change in the junction’s critical current, such as one caused by a qubit in 0 or 1, decides which branch the circuit falls into.",
        "This turns a small analogue difference into a yes-or-no answer: did the oscillator switch? The paper calculated a phase shift of 89° in the reflected signal between the two states; the measured state-1 histogram peaked near 74°. Thermal and quantum fluctuations blur the threshold, which is why discrimination fell at higher temperature.",
        "Bistability only exists if the oscillator is underdamped enough. The paper states the condition in terms of the detuning α = 1 − ω/ω_p, the fractional distance of the drive frequency ω below the plasma frequency ω_p, and the quality factor Q: you need αQ greater than √3/2.",
      ],
      worked: {
        title: "Checking the bistability condition for the 2004 device",
        steps: [
          "Condition from the paper: α > √3 / (2Q), with Q = ω_p R C. For the calculated example the paper uses Q = 20 (R = 50 Ω).",
          "√3 ≈ 1.732, so √3 / (2 × 20) = 1.732 / 40 ≈ 0.0433. The drive must sit at least about 4.3% below the plasma frequency.",
          "The paper’s detuning is α = 0.122, which is about 2.8 times the minimum, so the device is well inside the bistable regime.",
          "Drive frequency (our arithmetic, not stated in the paper): ω/2π = 1.80 GHz × (1 − 0.122) = 1.80 × 0.878 ≈ 1.58 GHz.",
        ],
      },
    },
    {
      heading: "Berkeley: watching a qubit as it jumps",
      paras: [
        "After his PhD, Vijay moved to the Quantum Nanoelectronics Laboratory in the Department of Physics at the University of California, Berkeley, where his papers were co-authored with Irfan Siddiqi, first author of the Yale JBA paper. The RQC biography credits his Berkeley work with the first observation of quantum jumps and the first demonstration of quantum feedback in a solid-state quantum system; the papers’ own claims are stated below.",
        "A quantum jump is what you see when you watch a single quantum system continuously and it changes state abruptly. Put a qubit in its excited state and measure it continuously. An ensemble decays smoothly with time constant T1, but a single qubit sits in the excited state for a random time and then drops in a step; averaging many steps gives back the exponential. Seeing the steps needs a measurement that is fast compared with T1, causes no transitions itself (a quantum non-demolition measurement) and separates the two states in a single shot.",
        "In circuit quantum electrodynamics, a transmon is read by dispersive readout: the qubit is detuned from a microwave resonator, so the resonator’s frequency, and the phase of a reflected probe tone, shift slightly with the qubit state. The probe must be weak, a few to a few tens of photons, or it disturbs the qubit, and such weak signals are buried in the noise of a conventional cryogenic amplifier. The Berkeley approach was to put a parametric amplifier, itself a nonlinear superconducting resonator, directly after the readout cavity.",
        "The quantum jumps paper by R. Vijay, D. H. Slichter and I. Siddiqi was posted on 15 September 2010 and published in Physical Review Letters in 2011 as volume 106, article 110502. Its abstract presents the result as the first observation of quantum jumps in a macroscopic quantum system, here a superconducting qubit coupled to a microwave cavity. The experiment ran with the mixing chamber of a dilution refrigerator at 30 mK and was funded in part by the US Air Force Office of Scientific Research.",
      ],
    },
    {
      heading: "The quantum jump experiment in numbers",
      paras: [
        "The qubit was a transmon at 4.753 GHz with a Josephson energy of 11.4 GHz and a charging energy of 280 MHz (both in frequency units). Its relaxation time T1 was 320 ns and its Ramsey dephasing time T2* was 290 ns, short by later standards. The readout cavity was a quasi-lumped resonator, a meander inductor of 1.25 nH in parallel with an interdigitated capacitor of 575 fF, with a bare frequency of 5.923 GHz and a linewidth κ/2π of 4.9 MHz. The qubit-cavity coupling g/2π was 109 MHz, and the state-dependent frequency shift 2χ/2π was 4.3 MHz, roughly equal to κ, so that, as the paper notes, photons leaving the cavity pick up a qubit-dependent phase difference of about 180°.",
        "The paramp’s measurement bandwidth was about 20 MHz and the signal was digitised every 10 ns. With about 30 readout photons the measured signal-to-noise ratio was about 3.75, which the paper says is 2.3 times below its theoretical 8.5, mainly because the paramp saturated.",
        "After a π pulse, a trace sits high and then drops in one step at a random time; under continuous drive it switches back and forth like a telegraph signal. From 2 × 10⁴ single-shot measurements after a π pulse, the ensemble decay time was 290 ns. Fitting the distribution of jump times gave 270 ns. The authors point out that these two numbers agree with each other and with the measured T1, which is what a quantum non-demolition measurement should give: the measurement reveals the decay but does not speed it up.",
        "The maximum readout fidelity was about 70%. The main loss was not amplifier noise but the qubit itself: roughly 30% of the excited-state population decayed before the measurement could register it, because the cavity needs time to respond (its rise time 2/κ is 65 ns) and T1 was only 320 ns.",
      ],
      table: {
        caption: "Key parameters of the 2011 quantum jumps experiment (Vijay, Slichter and Siddiqi, arXiv 1009.2969)",
        head: ["Quantity", "Value"],
        rows: [
          ["Qubit frequency", "4.753 GHz (transmon)"],
          ["Readout cavity frequency (bare)", "5.923 GHz"],
          ["Cavity linewidth κ/2π", "4.9 MHz"],
          ["Dispersive shift 2χ/2π", "4.3 MHz"],
          ["Qubit T1 / T2*", "320 ns / 290 ns"],
          ["Paramp measurement bandwidth", "about 20 MHz"],
          ["Ensemble decay / jump-time constant", "290 ns / 270 ns"],
          ["Maximum readout fidelity", "about 70%"],
        ],
      },
    },
    {
      heading: "Why amplifier noise decided the outcome",
      paras: [
        "Every amplifier adds noise. A useful way to express it is as a noise temperature: the temperature of a resistor that would produce the same noise at the amplifier’s input. Quantum mechanics sets a floor. For a signal at frequency f there is an irreducible noise equivalent to half a photon, T_Q = hf / (2k_B), where h is Planck’s constant and k_B is Boltzmann’s constant. The 2011 paper quotes T_Q ≈ 142 mK for its readout and states that its paramp, in principle, adds no noise beyond this.",
        "The paper compares this with system noise temperatures of 10 to 30 K for typical microwave amplification chains. With such a chain, earlier circuit QED experiments had to repeat the measurement many times and average, which is fine for an ensemble property like T1 but useless for seeing a single jump. The paramp did not improve the qubit; it made the record clean enough to follow one qubit as it changed.",
      ],
      worked: {
        title: "The quantum noise floor and what a 10 K amplifier costs you",
        steps: [
          "At the 5.932 GHz readout frequency, hf / k_B = (6.626 × 10⁻³⁴ J s × 5.932 × 10⁹ Hz) / (1.381 × 10⁻²³ J/K) ≈ 0.285 K.",
          "Half of this is T_Q ≈ 0.142 K = 142 mK, matching the value in the paper.",
          "A system noise temperature of 10 K is 10 / 0.142 ≈ 70 times higher; 30 K is about 211 times higher.",
          "For a fixed signal power, the integration time needed to reach a given signal-to-noise ratio grows in proportion to the system noise temperature (the standard radiometer rule). A measurement that takes about 100 ns with a quantum-limited chain would need roughly 7 to 21 µs with a 10 to 30 K chain.",
          "With T1 = 320 ns, the qubit would decay long before such a measurement finished, so for this qubit the paramp decides whether jumps can be seen at all.",
        ],
      },
    },
    {
      heading: "Weak measurement and a feedback loop",
      paras: [
        "A continuous, weak measurement stretches the textbook collapse out in time: each short stretch of the record carries a little information about the qubit and disturbs it a little, so the record lets you follow how the state is being nudged. The feedback paper models this with Bayesian equations for single-qubit trajectories. A qubit driven on resonance undergoes Rabi oscillations between 0 and 1, which in an ensemble die away through decoherence and measurement-induced dephasing. The team asked whether they could watch the oscillation, notice when its phase drifted, and correct the drive, like a phase-locked loop.",
        "The paper was posted to arXiv on 24 May 2012 as “Quantum feedback control of a superconducting qubit: Persistent Rabi oscillations” and published in Nature in 2012 (volume 490, pages 77–80) as “Stabilizing Rabi oscillations in a superconducting qubit using quantum feedback”. The authors were R. Vijay, C. Macklin, D. H. Slichter, S. J. Weber, K. W. Murch, R. Naik, A. N. Korotkov and I. Siddiqi, with Korotkov at UC Riverside and the rest at Berkeley.",
        "The qubit was a transmon at 5.4853 GHz in a three-dimensional cavity at 7.2756 GHz, driven at a Rabi frequency of 3 MHz. The amplified signal was multiplied by a 3 MHz reference in an analogue multiplier, filtered to give an error signal proportional to the sine of the phase error, and fed back to change the amplitude of the Rabi drive. The loop had a delay of 250 ns and a bandwidth of 10 MHz.",
        "Without feedback, the averaged oscillations decayed. With feedback, they persisted through the longest acquisition recorded, 20 ms, and the spectrum of the record narrowed from a broad bump to a spike at 3 MHz. The authors suggested the approach as a step towards continuous error correction based on parity measurements.",
      ],
    },
    {
      heading: "How good was the feedback?",
      paras: [
        "The paper measures feedback quality with a number D: the time-averaged overlap between the Bloch vector the experimenters wanted and the one they actually had. D = 1 would be perfect tracking; D = 0 means the feedback does nothing on average. The best measured value was D = 0.45.",
        "That figure has a ceiling set by how much of the qubit’s information actually reaches the feedback electronics. The authors call this the measurement efficiency η and measured η = 0.40, which they split into a detection efficiency of 0.46 and an environmental part of 0.87, the latter reflecting dephasing from sources other than the measurement. Their theory gives D_max = √η for an ideal loop; the measured D sits below that because of the 250 ns delay and finite bandwidth. The authors name signal attenuation and loop delay as the main limits, and point to on-chip paramps and cryogenic electronics as the fixes.",
      ],
      worked: {
        title: "From amplifier efficiency to the feedback ceiling",
        steps: [
          "Total efficiency: η = η_det × η_env = 0.46 × 0.87 ≈ 0.400, as reported.",
          "Added noise: the paper models η_det = 1 / (1 + 2n_add). Rearranging, n_add = (1/η_det − 1) / 2 = (1/0.46 − 1) / 2 = (2.174 − 1) / 2 ≈ 0.59 noise photons added by the amplification chain (our calculation; the paper does not quote n_add).",
          "Ceiling: D_max = √η = √0.40 ≈ 0.632.",
          "Measured: D = 0.45, which is 0.45 / 0.632 ≈ 71% of the ceiling.",
          "Why the shortfall? The Rabi period at 3 MHz is 1 / (3 × 10⁶ Hz) ≈ 333 ns. A 250 ns loop delay is 250 / 333 = 0.75 of a period, or 270° of oscillation phase, before a correction arrives. A loop correcting a fast oscillation that late loses much of its benefit.",
          "Over the 20 ms record, the qubit completed 0.020 s × 3 × 10⁶ Hz = 60,000 Rabi cycles while remaining phase-locked.",
        ],
      },
    },
    {
      heading: "Setting up the QuMaC laboratory at TIFR",
      paras: [
        "In December 2012 Vijay joined TIFR’s Department of Condensed Matter Physics and Materials Science as Principal Investigator of the QuMaC Laboratory (RQC page; BioSpectrum). BioSpectrum lists a Department of Science and Technology Ramanujan Fellowship for 2013–18, and the 2018 trimon preprint acknowledges the Ramanujan Fellowship, through the Department of Science and Technology, and the Nanomission programme.",
        "Outlook Business interviewed him in April 2025 about building the lab. He described the decision to return in terms of whether the work could continue: “The critical question for me was: can I continue my research in India?” He recalled that when he started there were no other labs working on superconducting qubits, and that his start had been smooth because TIFR was cooperative. According to the article, a basic lab then cost about a million US dollars, of which he received nearly 80% within two years; he put the cost of a comparable lab today at close to five million.",
        "The article also describes later friction: it says DST launched the QuEST programme in 2017 with Rs 200 crore, that the first funds reached some scientists by 2019 and the rest only in late 2020, after the pandemic had disrupted supply chains, and that import and procurement rules slow equipment purchases. These are his and the magazine’s accounts; we have not checked them against government documents.",
        "The group’s TIFR papers acknowledge the Department of Atomic Energy, the DST QuEST programme and TIFR’s nanofabrication facility. The RQC page summarises the lab’s aims as building better quantum processors and stabilising quantum states against decoherence; BioSpectrum lists DAE, DRDO, TCS and DST funding for small and medium-scale processors.",
      ],
    },
    {
      heading: "Beyond the gain-bandwidth product",
      paras: [
        "A simple Josephson parametric amplifier pumps a nonlinear resonator so that energy flows from the pump into the signal. The more gain you ask for, the narrower the amplified band; for a standard design the paper writes bandwidth as falling with the square root of the maximum gain. A narrow band is a problem if several qubits at different frequencies share one amplifier.",
        "In October 2015 Tanay Roy, Suman Kundu, Madhavi Chand, A. M. Vadiraj, A. Ranadive, N. Nehra, Meghan P. Patankar, J. Aumentado (NIST), A. A. Clerk (McGill) and R. Vijay posted “Broadband parametric amplification with impedance engineering: Beyond the gain-bandwidth product”, published in Applied Physics Letters later in 2015. The idea is to shape the impedance that the amplifier sees. Instead of a flat 50 Ω environment, they used a λ/4 transmission-line section to transform 50 Ω down to about 30 Ω and an auxiliary λ/2 resonator to add a frequency slope to the reactive part of the impedance, while keeping the resistive part fixed at the pump frequency.",
        "The nonlinear element was a capacitively shunted SQUID with a total critical current of about 2.8 µA and a 3.4 pF shunt, tunable with a coil so that the pump frequency could range from 5 to 7.25 GHz. Operated near 5.93 GHz at 20 mK, the device gave a nearly flat gain of 20 dB across 640 MHz, with noise close to the quantum limit and a mean 1 dB compression point of about −110 dBm. With the slope added, the paper’s theory has bandwidth falling only with the fourth root of the gain.",
        "The limit worth noting is saturation: a compression point near −110 dBm restricts how much readout power, and so how many simultaneous tones, the amplifier can take before its gain drops.",
      ],
      table: {
        caption: "Bandwidth of the TIFR impedance-engineered paramp at 20 dB gain (Roy et al., arXiv 1510.03065)",
        head: ["Configuration", "−3 dB bandwidth", "Note"],
        rows: [
          ["Standard 50 Ω environment", "about 112 MHz", "Our estimate: 640 MHz divided by the paper’s factor of about 5.7"],
          ["Transformer only, no auxiliary resonator (R = 31 Ω)", "180 MHz", "Stated in the paper"],
          ["Transformer plus auxiliary resonator", "640 MHz", "Measured; about 3.6 times the 180 MHz case"],
        ],
      },
      worked: {
        title: "Square root versus fourth root at 20 dB",
        steps: [
          "20 dB of power gain is a factor G = 10^(20/10) = 100.",
          "Standard design: bandwidth ∝ G^(−1/2) = 1/√100 = 1/10.",
          "Impedance-engineered design: bandwidth ∝ G^(−1/4) = 1/100^(1/4) = 1/3.16.",
          "Improvement factor for the same resonator: 10 / 3.16 ≈ 3.2, the G^(1/4) enhancement the paper derives.",
          "The measured improvement from adding the auxiliary resonator was 640 / 180 ≈ 3.6, close to this simple estimate.",
        ],
      },
    },
    {
      heading: "The trimon: three qubits in one circuit",
      paras: [
        "Most superconducting processors place separate transmon qubits side by side and couple neighbours with capacitors, resonators or tunable couplers. The trimon takes a different route: a single circuit with three coupled nonlinear modes, each acting as a qubit. In a preprint posted on 3 September 2018 and later published in Physical Review Applied (volume 14, article 014072), Tanay Roy, Sumeru Hazra, Suman Kundu, Madhavi Chand, Meghan P. Patankar and R. Vijay describe four superconducting arms on a ring, two holding SQUIDs and two holding single junctions, connected to unequal, asymmetric capacitor pads.",
        "Every qubit is coupled to every other one through a longitudinal (cross-Kerr) interaction that comes from the circuit’s own nonlinearity, so each qubit’s frequency depends on the states of the other two. A pulse at a precisely chosen frequency therefore flips one qubit only if the other two are in a particular state, and a Toffoli gate becomes a single pulse. The paper calls these native generalised controlled-controlled rotations and reports an average Toffoli fidelity of 99.1% across transitions. Controlled-controlled phase gates are done in software as phase shifts.",
        "Readout was through a shared three-dimensional copper cavity at 7.2742 GHz with κ/2π of 3.3 MHz, with a mean measurement error of 10.5%. The team ran three-qubit versions of four textbook algorithms. Deutsch–Jozsa succeeded 95.5% of the time for balanced functions and 79.3% for constant ones; Bernstein–Vazirani reached 63.1%; a single Grover iteration on eight items found the marked item 49.2% of the time against an ideal of 78.125%; and quantum Fourier transform tests reached mean fidelities around 81–84%. The introduction quotes 92% for Deutsch–Jozsa overall, which differs from the body figures above; we report the body.",
        "Coupling that comes from the circuit itself makes some operations cheap, but every pulse has to account for the states of the other two qubits, and the design is a three-qubit unit; the authors present it as a building block for larger systems.",
      ],
      table: {
        caption: "Trimon qubit parameters (Roy et al., arXiv 1809.00668; later Physical Review Applied 14, 014072)",
        head: ["Qubit", "Frequency (GHz)", "T1 (µs)", "T2* (µs)", "Anharmonicity (MHz)"],
        rows: [
          ["A", "4.9278", "43.7", "38.9", "−107.9"],
          ["B", "4.5146", "43.5", "43.3", "−113.1"],
          ["C", "5.6864", "26.3", "13.6", "−138.0"],
        ],
      },
      worked: {
        title: "Where the 78.125% Grover target comes from",
        steps: [
          "Three qubits give N = 2³ = 8 items with one marked. The starting amplitude on the marked item is 1/√8, so sin θ = 1/√8 ≈ 0.354 and θ ≈ 20.7°.",
          "Each Grover iteration rotates the state by 2θ, so after one iteration the marked amplitude is sin(3θ).",
          "Using sin 3θ = 3 sin θ − 4 sin³ θ: 3/√8 − 4/(8√8) = (3 − 0.5)/√8 = 2.5/2.828 ≈ 0.884.",
          "Probability: 0.884² = 0.78125, the ideal value quoted in the paper.",
          "The trimon measured 49.2%, well above a random guess (1/8 = 12.5%) but about 29 points below ideal.",
        ],
      },
    },
    {
      heading: "A ring as a bus: long-range connectivity",
      paras: [
        "On a chip with only nearest-neighbour links, a gate between distant qubits needs chains of swaps, each adding error. In December 2020 Sumeru Hazra, Anirban Bhattacharjee, Madhavi Chand, Kishor V. Salunkhe, Sriram Gopalakrishnan, Meghan P. Patankar and R. Vijay posted a proposal and test of a different layout, “Long-range connectivity in a superconducting quantum processor using a ring resonator”, later published in Physical Review Applied (volume 16, article 024018).",
        "The idea is to place qubits around a ring-shaped resonator. A signal between two qubits can go clockwise or anticlockwise, and the two paths interfere. Operating the qubits between the ring’s first two modes (measured at 3.127 GHz and about 6.240 GHz) makes the effective coupling depend on the angle between the two qubits in a predictable way. In the 12-slot design, with slots 30° apart, coupling is largest for pairs 60°, 180° and 300° apart and vanishes at 120° and 240°. The paper reports that the coupling changes by less than ±10% over ±100 MHz of qubit tuning.",
        "The experimental device was a three-dimensional circuit QED package with a 12-slot ring; four qubit chips were installed and dummy silicon chips filled the other slots. Measured couplings agreed well with simulation. The paper did not demonstrate a two-qubit gate or an algorithm on this device. It proposes scaling to a 1 GHz ring with 36 qubits at 10° spacing, each linked to 27 others, and to a 42-qubit multi-ring layout.",
        "The Press Information Bureau’s release of 28 August 2024 on the six-qubit DRDO–TIFR–TCS processor says its architecture uses a ring-resonator design invented at TIFR. The release does not cite a paper, so connecting it to this publication is our reading, though the description matches.",
      ],
      worked: {
        title: "Counting the connections in the 12-slot ring",
        steps: [
          "Twelve slots around 360° gives a spacing of 360 / 12 = 30°.",
          "From any one qubit, the other 11 sit at 30°, 60°, 90°, … , 330°.",
          "The paper says coupling is zero at 120° and 240°. Removing those two leaves 11 − 2 = 9 coupled partners, matching the paper’s statement that each qubit connects to nine others.",
          "Operating point: the mean of the first two modes is (3.127 + 6.240) / 2 ≈ 4.68 GHz, which is where the qubits are placed in frequency.",
        ],
      },
    },
    {
      heading: "The quantromon: readout without a paramp",
      paras: [
        "In standard dispersive readout, qubit and resonator are separate circuits and the state-dependent shift χ is a second-order effect. χ falls off with detuning, the resonator opens a decay channel for the qubit (the Purcell effect) that usually needs a filter, and strong readout can push the qubit into unwanted states.",
        "The quantromon, posted to arXiv on 29 January 2025 by Kishor V. Salunkhe, Suman Kundu (then at Aalto University), Srijita Das, Jay Deshmukh, Meghan P. Patankar and R. Vijay, builds qubit and resonator into one circuit with two orthogonal modes. In the qubit mode charge moves between two outer nodes and ground; in the resonator mode, between the two outer nodes. With symmetric junctions the modes do not exchange energy directly, yet the qubit’s state still shifts the resonator frequency through a cross-Kerr term that exists by design rather than as a perturbation.",
        "The paper reports three consequences. First, in one device the dispersive shift 2χ/2π changed only from 2.2 to 1.4 MHz while the detuning grew from 0.398 to 3.288 GHz. Second, in another device T1 was longest where the junction asymmetry was smallest (−1.52%), which the authors read as intrinsic Purcell protection from orthogonality. Third, a third device reached 98.3% single-shot readout fidelity in a 1.8 µs integration without any parametric amplifier. BioSpectrum says Vijay presented this at Quantum India Bengaluru in July 2025.",
        "What the preprint does not show is also worth stating. It reports no T2 values, does not directly measure measurement-induced transitions, and studies single qubits only.",
      ],
      worked: {
        title: "How flat is the quantromon’s dispersive shift?",
        steps: [
          "Detuning range: 3.288 / 0.398 ≈ 8.3 times.",
          "For a conventional transmon far from the resonator, χ scales roughly as g²/Δ (a textbook approximation that ignores anharmonicity corrections), so an 8.3-fold increase in detuning would cut χ by roughly the same factor.",
          "Quantromon: 2χ/2π went from 2.2 MHz to 1.4 MHz, a drop of only 2.2 / 1.4 ≈ 1.57 times.",
          "Readout budget from the paper: the overlap (ideal) error was 0.3%, giving an ideal fidelity of 99.85%. Two combined preparation-and-mixing errors, 2.4% and 0.6%, account for most of the gap to the measured 98.3%; the paper used no heralding, so it cannot separate preparation from mixing.",
        ],
      },
    },
    {
      heading: "Six qubits, a national mission and where things stand",
      paras: [
        "On 28 August 2024 the Press Information Bureau announced that scientists of DRDO’s Young Scientists Laboratory for Quantum Technologies (DYSL-QT, Pune) and TIFR had completed end-to-end testing of a 6-qubit quantum processor based on superconducting circuits, in a project executed at TIFR’s Colaba campus. A circuit was submitted through a cloud interface, run and returned. The release splits the roles: DYSL-QT built the control and measurement apparatus, TIFR designed and fabricated the qubits, and TCS built the cloud interface. It names no individual scientists. Outlook Business, in April 2025, says this DRDO-funded six-qubit system is in Vijay’s lab and was in final testing with no official launch date.",
        "The July–August 2024 BARC newsletter describes a prototype control and measurement system built by BARC’s Accelerator Control Division with the QuMaC lab and tested on one superconducting qubit. It reports T1 = 65.75 µs, a Ramsey T2 of 37.14 µs, a qubit at 4.96064 GHz, a resonator at 7.13416 GHz and a π pulse of 152.34 ns. Handling more qubits is listed as future work.",
        "At the national level, Outlook Business says the National Quantum Mission was launched in 2023 with Rs 6,000 crore and that Vijay leads one of the teams selected to build quantum computers with superconducting qubits; BioSpectrum calls him Lead Principal Investigator of the mission’s technical group for superconducting quantum computers. He told Outlook Business in April 2025 that India now had five dedicated labs.",
        "On scale, as of the sources we opened (up to August 2025): the published devices have three qubits in the trimon, four installed qubits in the ring test and one in the quantromon study, and the six-qubit processor is described in a press release rather than a peer-reviewed paper. None reports an error-corrected logical qubit. The 2012 feedback result, likewise, tracked and steered one qubit but was not error correction.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Josephson bifurcation amplifier",
      year: "2004",
      description:
        "With I. Siddiqi, M. H. Devoret and colleagues at Yale, co-authored the Physical Review Letters paper introducing a readout amplifier that uses the switching of a microwave-driven Josephson junction between two oscillation states. It dissipates no power on the chip, creates no quasiparticles and can latch its answer.",
    },
    {
      title: "Quantum jumps of a superconducting qubit seen in real time",
      year: "2011",
      description:
        "At Berkeley, with D. H. Slichter and I. Siddiqi, placed a parametric amplifier with about 20 MHz bandwidth after a transmon’s readout cavity and recorded single-shot traces in which the qubit dropped from its excited state in a single step. The jump statistics (270 ns) matched the ensemble decay (290 ns) and T1 (320 ns), the signature of a non-demolition measurement.",
    },
    {
      title: "Continuous feedback that keeps Rabi oscillations going",
      year: "2012",
      description:
        "First author of the Nature paper on an experiment that monitored a driven transmon weakly and continuously, then fed the signal through an analogue phase-locked loop to correct the drive. The oscillations persisted for the full 20 ms acquisition, with a feedback efficiency D of 0.45 against a ceiling of about 0.63 set by the measured efficiency η = 0.40.",
    },
    {
      title: "Impedance-engineered broadband parametric amplifier",
      year: "2015",
      description:
        "His TIFR group, with collaborators at NIST and McGill, shaped the impedance seen by a SQUID-based amplifier using transmission-line sections and an auxiliary resonator. The amplifier gave about 20 dB of gain across 640 MHz with near-quantum-limited noise, and the theory replaces the usual square-root gain-bandwidth trade-off with a fourth-root one.",
    },
    {
      title: "The trimon processor",
      year: "2018",
      description:
        "With his TIFR group, designed and operated a single superconducting circuit hosting three qubits with all-to-all longitudinal coupling, which makes Toffoli-type gates single microwave pulses. The group reported an average Toffoli fidelity of 99.1% and ran small three-qubit algorithms.",
    },
    {
      title: "Ring-resonator coupling architecture",
      year: "2020",
      description:
        "With his TIFR group, proposed and tested a layout in which qubits sit around a ring resonator and couple through interference of two paths. In a 12-slot design each qubit can link to nine others. The government’s 2024 release on the six-qubit DRDO–TIFR–TCS processor says it uses a ring-resonator design invented at TIFR.",
    },
    {
      title: "The quantromon",
      year: "2025",
      description:
        "Introduced a two-mode circuit in which qubit and readout resonator are orthogonal modes of one structure, so their cross-Kerr coupling is built in. The preprint reports a dispersive shift that changes only from 2.2 to 1.4 MHz over a wide detuning range, Purcell protection tied to junction symmetry, and 98.3% single-shot readout without a paramp.",
    },
  ],
  honors: [
    { year: "2013–18", name: "Ramanujan Fellowship, Department of Science and Technology, India (BioSpectrum; also acknowledged in the 2018 trimon preprint)" },
    { year: "By 2025", name: "Fellow of the Indian Academy of Sciences, Bengaluru (BioSpectrum, August 2025, says he was recently elected; year not given)" },
    { year: "2025", name: "Felicitated at Quantum India Bengaluru 2025 for leadership in quantum computing (BioSpectrum)" },
  ],
  publications: [
    {
      title: "RF-Driven Josephson Bifurcation Amplifier for Quantum Measurement",
      year: "2004",
      venue: "Physical Review Letters 93, 207002 (I. Siddiqi, R. Vijay, et al.)",
      url: "https://arxiv.org/abs/cond-mat/0312623",
    },
    {
      title: "Observation of quantum jumps in a superconducting artificial atom",
      year: "2011",
      venue: "Physical Review Letters 106, 110502 (R. Vijay, D. H. Slichter, I. Siddiqi)",
      url: "https://arxiv.org/abs/1009.2969",
    },
    {
      title: "Stabilizing Rabi oscillations in a superconducting qubit using quantum feedback",
      year: "2012",
      venue: "Nature 490, 77–80 (R. Vijay et al.)",
      url: "https://arxiv.org/abs/1205.5591",
    },
    {
      title: "Broadband parametric amplification with impedance engineering: Beyond the gain-bandwidth product",
      year: "2015",
      venue: "Applied Physics Letters 107 (T. Roy et al.)",
      url: "https://arxiv.org/abs/1510.03065v1",
    },
    {
      title: "A programmable three-qubit superconducting processor with all-to-all connectivity",
      year: "2018",
      venue: "arXiv 1809.00668; later Physical Review Applied 14, 014072 (T. Roy et al.)",
      url: "https://arxiv.org/abs/1809.00668",
    },
    {
      title: "Long-range connectivity in a superconducting quantum processor using a ring resonator",
      year: "2020",
      venue: "arXiv 2012.09463; later Physical Review Applied 16, 024018 (S. Hazra et al.)",
      url: "https://arxiv.org/abs/2012.09463v1",
    },
    {
      title: "The quantromon: A qubit-resonator system with orthogonal qubit and readout modes",
      year: "2025",
      venue: "arXiv preprint 2501.17439 (K. V. Salunkhe et al.)",
      url: "https://arxiv.org/abs/2501.17439",
    },
  ],
  legacy: [
    "The Berkeley experiments are a clear example of how a better amplifier changes what questions can be asked. Before near-quantum-limited paramps were routine, superconducting qubit readout was an averaged measurement. The quantum jumps and feedback papers showed single-shot, real-time tracking of one qubit, and the feedback paper explicitly framed this as a step towards continuous error correction.",
    "At TIFR, Vijay’s laboratory has worked on parts of the stack that are often treated as plumbing: amplifiers, couplers and readout circuits. The trimon, the ring resonator and the quantromon each try to get more from a circuit by designing the modes rather than adding components. Their value at scale is not yet shown in the sources we opened, but each is published with numbers others can test.",
    "The lab’s other legacy is institutional. By his own account to Outlook Business, there were no other superconducting-qubit labs in India when he started in 2012, and by 2025 there were five dedicated ones. Several co-authors on his TIFR papers list later affiliations at the University of Waterloo and Aalto University.",
  ],
  misconceptions: [
    {
      myth: "“R. Vijay” on superconducting qubit papers and “R. Vijayaraghavan” at TIFR are two different people.",
      fact: "They are the same person. The RQC conference page gives the full name Rajamani Vijayaraghavan, places him in TIFR’s condensed matter department, and describes the Yale PhD and the Berkeley quantum jumps and feedback work published under the name R. Vijay. BioSpectrum gives the same full name, department, Yale PhD and Berkeley postdoc.",
    },
    {
      myth: "The 2012 feedback experiment made the qubit immune to decoherence.",
      fact: "It kept the phase of Rabi oscillations locked for the 20 ms acquisition, but the averaged state was imperfect: the feedback efficiency was D = 0.45, below the ceiling of about 0.63 set by the measured efficiency of 0.40. It was not error correction.",
    },
    {
      myth: "The TIFR six-qubit processor is a finished, launched quantum computer.",
      fact: "The 28 August 2024 government release reports end-to-end testing via a cloud interface. Outlook Business said in April 2025 that the system was in final testing with no official launch date. We found no peer-reviewed performance figures for the six-qubit device in the sources we opened.",
    },
  ],
  faq: [
    {
      q: "What is R. Vijay’s full name and where does he work?",
      a: "The Russian Quantum Center conference page and BioSpectrum give his full name as Rajamani Vijayaraghavan. He is a faculty member in the Department of Condensed Matter Physics and Materials Science at the Tata Institute of Fundamental Research in Mumbai, where he has been Principal Investigator of the Quantum Measurement and Control Laboratory since December 2012. Both pages list him as Associate Professor; Outlook Business calls him a professor. His research papers are signed R. Vijay.",
    },
    {
      q: "Where did he study?",
      a: "According to Outlook Business and BioSpectrum, he took a bachelor’s degree in physics at St Stephen’s College, University of Delhi, in 1999. He then spent two years at the University of Cambridge, where BioSpectrum says he was pursuing a BA in Natural Sciences. He received his PhD from Yale University in 2008, according to the RQC page, and then did postdoctoral work at the University of California, Berkeley.",
    },
    {
      q: "What is his nationality?",
      a: "None of the sources we opened states his nationality, so we do not give one. What they do show is where his career took place: undergraduate study in Delhi and at Cambridge, a PhD at Yale, a postdoctoral position at Berkeley and, from December 2012, a laboratory at TIFR in Mumbai. None of the pages gives a birth year or birthplace either.",
    },
    {
      q: "What is a Josephson bifurcation amplifier?",
      a: "It is a readout amplifier made from a Josephson junction driven by microwaves just below its resonant frequency. Because the junction is nonlinear, there is a range of drive strength where it can oscillate in either of two stable states. Near the edge of that range, a tiny change, such as the one caused by a qubit, decides which state it falls into. The 2004 Yale paper co-authored by Vijay showed it works without on-chip dissipation and can latch its result.",
    },
    {
      q: "Why did seeing quantum jumps in a superconducting qubit matter?",
      a: "Seeing a single qubit jump in real time requires a measurement that is fast, does not disturb the qubit’s state, and has enough signal in one shot to tell 0 from 1. In 2011 Vijay, Slichter and Siddiqi showed all three with a transmon and a parametric amplifier. Single-shot, real-time readout is what feedback and error correction need.",
    },
    {
      q: "What does quantum feedback mean in the 2012 experiment?",
      a: "The qubit was driven so that it oscillated between 0 and 1, and it was measured weakly and continuously. The measurement signal was compared electronically with a 3 MHz reference to estimate how far the oscillation’s phase had drifted, and the drive strength was adjusted to correct it. With this loop running, the oscillations stayed phase-locked for the full 20 ms recording instead of dying away.",
    },
    {
      q: "What is a parametric amplifier, and why is noise measured in millikelvin?",
      a: "A parametric amplifier pumps energy into a nonlinear resonator so that a weak signal is amplified. Superconducting versions can come close to the quantum limit, which corresponds to adding half a photon of noise. Expressed as a temperature, that limit is hf divided by twice Boltzmann’s constant, about 142 mK for the 5.9 GHz readout in the 2011 paper, compared with the 10 to 30 K the paper gives for typical amplification chains.",
    },
    {
      q: "What is his role in India’s National Quantum Mission?",
      a: "Outlook Business reports that the National Quantum Mission was launched in 2023 with Rs 6,000 crore and that Vijayaraghavan leads one of the teams selected to build quantum computers using superconducting qubits. BioSpectrum, in August 2025, describes him as Lead Principal Investigator of the mission’s technical group for superconducting quantum computers. The sources we opened do not give the date he took on that role.",
    },
  ],
  famousQuote: {
    text: "The critical question for me was: can I continue my research in India?",
    source: "Rajamani Vijayaraghavan, interviewed by Outlook Business, 7 April 2025",
  },
  related: [
    { label: "Superconducting qubit", href: "/dictionary/superconducting-qubit" },
    { label: "Transmon", href: "/dictionary/transmon" },
    { label: "Josephson parametric amplifier", href: "/dictionary/josephson-parametric-amplifier" },
    { label: "Dispersive readout", href: "/dictionary/dispersive-readout" },
    { label: "Quantum non-demolition measurement", href: "/dictionary/quantum-non-demolition-measurement" },
    { label: "Weak measurement", href: "/dictionary/weak-measurement" },
    { label: "Rabi oscillation", href: "/dictionary/rabi-oscillation" },
    { label: "India’s National Quantum Mission explained", href: "/learn/india-national-quantum-mission-explained" },
    { label: "Transmon lab", href: "/transmon-lab" },
  ],
  relatedPeople: ["michel-devoret", "robert-schoelkopf", "steven-girvin", "john-martinis", "yasunobu-nakamura"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Rajamani Vijayaraghavan, speaker page, International Conference on Quantum Technologies (Russian Quantum Center)",
      url: "https://conference.rqc.ru/speaker/85",
      note: "Full name, TIFR department, PhD from Yale in 2008, Berkeley postdoc, PI of the Quantum Measurement and Control Laboratory since December 2012, and the page’s description of his Berkeley results.",
    },
    {
      title: "Outlook Business: Building India’s First Quantum Computer, a Foreign-Returned Physicist Battles the Bureaucracy (7 April 2025)",
      url: "https://www.outlookbusiness.com/news/building-indias-first-quantum-computer-a-foreign-returned-physicist-battles-the-bureaucracy",
      note: "Identifies Rajamani Vijayaraghavan of TIFR; bachelor’s in physics at St Stephen’s 1999, two years at Cambridge, Yale PhD, Berkeley postdoc; lab start in 2012, lab costs, QuEST and procurement accounts, six-qubit system status, National Quantum Mission team; source of the quotes used.",
    },
    {
      title: "BioSpectrum: Karnataka honours Dr R Vijayaraghavan at Quantum India Bengaluru 2025 (2 August 2025)",
      url: "https://www.biospectrumindia.com/article/pdf/26473",
      note: "Felicitation on 31 July 2025; Associate Professor at TIFR and QuMaC PI since December 2012; Ramanujan Fellowship 2013–18; recent election to the Indian Academy of Sciences; two years at Cambridge pursuing a BA in Natural Sciences; NQM lead PI role; quantromon talk.",
    },
    {
      title: "Press Information Bureau (Ministry of Defence): DRDO’s young scientists complete end-to-end testing of 6-qubit quantum processor (28 August 2024)",
      url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2049356",
      note: "Date, partners (DYSL-QT, TIFR, TCS), roles, the project being executed at TIFR’s Colaba campus, and ring-resonator architecture invented at TIFR. The release names no individuals; the link to Vijayaraghavan’s lab comes from Outlook Business.",
    },
    {
      title: "BARC Newsletter, July–August 2024: Control and Measurement System for Superconducting Qubits",
      url: "https://barc.gov.in/barc_nl/2024/2024070817.pdf",
      note: "Author list including R. Vijayaraghavan at the QuMaC Laboratory, TIFR; single-transmon test results (T1 65.75 µs, T2 37.14 µs, frequencies, π-pulse length, 75.85% readout without a paramp).",
    },
    {
      title: "arXiv cond-mat/0312623: An RF-Driven Josephson Bifurcation Amplifier for Quantum Measurements (Siddiqi, Vijay, et al.)",
      url: "https://arxiv.org/abs/cond-mat/0312623",
      note: "Abstract and authors; full text read on arXiv’s ar5iv rendering for device parameters, pulse timing, sensitivity, discrimination and the bistability condition. Journal details (PRL 93, 2004) checked on the Indian Academy of Sciences repository record; the DOI gives article 207002.",
    },
    {
      title: "arXiv 1009.2969: Observation of quantum jumps in a superconducting artificial atom (Vijay, Slichter, Siddiqi)",
      url: "https://arxiv.org/abs/1009.2969",
      note: "Dates, DOI and abstract; full text read on ar5iv for qubit and cavity parameters, paramp bandwidth, noise floor, jump statistics, fidelity and Berkeley affiliation. PRL volume 106, article 110502 from the DOI; the year 2011 confirmed in the reference list of the 2012 feedback paper (arXiv 1205.5591).",
    },
    {
      title: "arXiv 1205.5591: Quantum feedback control of a superconducting qubit: Persistent Rabi oscillations (Vijay et al.)",
      url: "https://arxiv.org/abs/1205.5591",
      note: "Authors, submission date, DOI and abstract; full text read on ar5iv for parameters, loop delay and bandwidth, η and D values and the 20 ms acquisition. Nature 490, 77–80 (2012) and the published title confirmed on the Indian Academy of Sciences repository record listed below.",
    },
    {
      title: "arXiv 1510.03065: Broadband parametric amplification with impedance engineering (Roy et al.)",
      url: "https://arxiv.org/abs/1510.03065v1",
      note: "Authors, date and DOI; full text read on ar5iv for TIFR affiliation, design, 20 dB gain, 640 MHz bandwidth, saturation and scaling laws. Applied Physics Letters volume 107 (2015) confirmed on the Indian Academy of Sciences repository record listed below.",
    },
    {
      title: "arXiv 1809.00668: A programmable three-qubit superconducting processor with all-to-all connectivity (Roy et al.)",
      url: "https://arxiv.org/abs/1809.00668",
      note: "Abstract and DOI; full text read on ar5iv for trimon design, qubit parameters, Toffoli fidelity, algorithm results and acknowledgements (Ramanujan Fellowship, Nanomission, DAE). The DOI gives Physical Review Applied 14, 014072.",
    },
    {
      title: "arXiv 2012.09463: Long-range connectivity in a superconducting quantum processor using a ring resonator (Hazra et al.)",
      url: "https://arxiv.org/abs/2012.09463v1",
      note: "Abstract and DOI; full text read on ar5iv for ring modes, slot geometry, connectivity, experimental device scaling proposals and acknowledgements (DAE, DST QuEST). The DOI gives Physical Review Applied 16, 024018.",
    },
    {
      title: "arXiv 2501.17439: The quantromon: A qubit-resonator system with orthogonal qubit and readout modes (Salunkhe et al.)",
      url: "https://arxiv.org/abs/2501.17439",
      note: "Abstract, authors and date; full HTML text read for affiliations (Kundu at Aalto), circuit design, dispersive shift versus detuning, Purcell protection, 98.3% readout without a paramp, the error budget and the absence of T2 data.",
    },
    {
      title: "Indian Academy of Sciences repository: RF-driven Josephson bifurcation amplifier for quantum measurement",
      url: "https://repository.ias.ac.in/139280",
      note: "Record giving the published title, the eight authors, Physical Review Letters volume 93 (issue 20) and the year 2004.",
    },
    {
      title: "Indian Academy of Sciences repository: Stabilizing Rabi oscillations in a superconducting qubit using quantum feedback",
      url: "https://repository.ias.ac.in/139258",
      note: "Record giving the published Nature title, the eight authors, volume 490, pages 77–80 and the year 2012.",
    },
    {
      title: "Indian Academy of Sciences repository: Broadband parametric amplification with impedance engineering",
      url: "https://repository.ias.ac.in/139242",
      note: "Record giving Applied Physics Letters volume 107, issue 26, year 2015, the ten authors and the DOI.",
    },
  ],
};
