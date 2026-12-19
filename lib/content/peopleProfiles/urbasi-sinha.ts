import type { Person } from "../people";

export const person: Person = {
  slug: "urbasi-sinha",
  name: "Urbasi Sinha",
  nationality:
    "Not stated in the sources we checked; her schooling and first degree were in New Delhi and Kolkata, her graduate training in Cambridge, UK, her postdoctoral work in Waterloo, Canada, and her laboratory is at the Raman Research Institute, Bangalore, with a University of Calgary chair since 2024",
  field: "Experimental quantum optics and photonic quantum information: tests of the Born rule, quantum communication, Leggett–Garg tests and certified randomness",
  affiliations: [
    "Raman Research Institute, Bangalore (Light and Matter Physics; Quantum Information and Computing lab)",
    "University of Calgary (Canada Excellence Research Chair in Photonic Quantum Science and Technologies)",
    "Institute for Quantum Computing, University of Waterloo",
    "Perimeter Institute for Theoretical Physics",
    "Cavendish Laboratory, University of Cambridge",
  ],
  era: "experiments",
  shortBio:
    "Experimental physicist at the Raman Research Institute who led the 2010 triple-slit test of the Born rule and set up one of India’s first entangled-photon labs.",
  whyTheyMatter:
    "Sinha’s best-known experiment asked whether quantum interference ever involves three paths at once. In 2010 her Waterloo team sent photons through three slits and found any such effect to be below one per cent of ordinary two-path interference, which put a number on how well the Born rule holds. Her group in Bangalore then showed that a small non-zero signal is expected anyway, from looped paths, and moved on to tools: reading a qubit’s state from one interference pattern, turning Leggett–Garg violations into certified random bits, and laying groundwork for free-space and satellite quantum key distribution in India.",
  life: [
    { year: "1997", event: "Finishes school at Ashok Hall Girls’ Higher Secondary School, Kolkata, after Class X at Carmel Convent School, New Delhi; starts a B.Sc. in physics at Jadavpur University." },
    { year: "2000", event: "Graduates from Jadavpur with first class honours and distinction; a Chevening-Nehru Cambridge Scholarship takes her to Cambridge." },
    { year: "2002", event: "Completes Part III of the Natural Sciences Tripos with a first; starts a Ph.D. in physics and materials science on a Gates Cambridge Scholarship." },
    { year: "2006", event: "Completes the Ph.D. (supervisors Mark Blamire and Edward Tarte); postdoc at the Cavendish Laboratory on an industry soft-matter project." },
    { year: "2007", event: "Joins the Institute for Quantum Computing, Waterloo, as a postdoctoral fellow in September." },
    { year: "2010", event: "Lead author of the triple-slit paper in Science, bounding three-path interference below 10⁻² of two-path interference." },
    { year: "2012", event: "Joins the Raman Research Institute in March as Associate Professor and sets up the QuIC lab." },
    { year: "2014", event: "Physical Review Letters publishes the RRI–IISc paper on looped paths in slit interference." },
    { year: "2017", event: "Receives a Homi Bhabha Fellowship; an ISRO grant for quantum experiments using satellite technology begins in September." },
    { year: "2018", event: "Receives the ICTP-ICO Gallieno Denardo Award." },
    { year: "2020", event: "Becomes Professor at RRI; Quantum State Interferography and the qkdSim toolkit are published." },
    { year: "2021", event: "Lab demonstrates entanglement-based free-space communication between two RRI buildings." },
    { year: "2022", event: "PRX Quantum publishes the lab’s loophole-free interferometric test of macrorealism." },
    { year: "2023", event: "Free-space link to a moving receiver at RRI; on 22 November Calgary announces her Canada Excellence Research Chair." },
    { year: "2024", event: "Receives the Rashtriya Vigyan Puraskar Yuva Shanti Swarup Bhatnagar award in physics; certified-randomness paper in Physical Review Letters." },
    { year: "2025", event: "Named in January among eight winners of the inaugural Gates Cambridge Impact Prize." },
  ],
  story: [
    {
      heading: "From Kolkata and Cambridge to Waterloo",
      paras: [
        "The curriculum vitae on Sinha’s University of Calgary profile is the fullest record of her early years that we found. It lists Class X at Carmel Convent School in New Delhi in 1995, Class XII at Ashok Hall Girls’ Higher Secondary School in Kolkata in 1997, and a B.Sc. in physics at Jadavpur University from 1997 to 2000, with first class honours and distinction. None of the pages we checked gives a date or place of birth or states her nationality, so this profile leaves those out and describes where the work happened.",
        "A Chevening-Nehru Cambridge Scholarship took her to Cambridge in 2000, where she completed the Natural Sciences Tripos up to Part III, the research-oriented fourth year, with a first. A Gates Cambridge Scholarship followed in 2002 for a doctorate in physics and materials science, supervised by Mark Blamire and Edward Tarte, completed in 2006. The CV does not give the thesis title. From July 2006 to August 2007 she was a postdoc at the Cavendish Laboratory on an industry-funded soft condensed matter project on thinner, whiter paper. Whiteness comes from light scattered by fibres and fillers, so it was still a problem about light, but in a disordered material rather than one photon at a time.",
        "In September 2007 she moved to the Institute for Quantum Computing (IQC) at the University of Waterloo, staying as a postdoc until February 2012. The CV lists two lines of work there: quantum optics tests and fabrication of solid-state qubits. The first produced the triple-slit experiment, with co-authors Christophe Couteau, Thomas Jennewein, Raymond Laflamme and Gregor Weihs, from IQC, the Perimeter Institute, the Université de Technologie de Troyes and the University of Innsbruck. The arXiv record dates it 23 July 2010, the same date as the Science issue. She remains affiliate faculty at IQC and associate faculty at the Perimeter Institute, where the CV also records an Emmy Noether Fellowship from 2021 to 2023.",
      ],
    },
    {
      heading: "The Born rule, and why interference should stop at pairs",
      paras: [
        "Quantum mechanics gives each route a particle can take a complex number called an amplitude. To get the probability of an outcome you add the amplitudes of all routes leading to it and take the squared magnitude of the total. That last step is the Born rule.",
        "Squaring a sum has a specific consequence. With two routes A and B open, the probability |ψA + ψB|² expands into |ψA|² + |ψB|² plus a cross term 2Re(ψA*ψB). The cross term is interference, and it makes bright and dark fringes. With three routes open, the square of ψA + ψB + ψC contains three single-route terms and three pairwise cross terms, and nothing that involves A, B and C together.",
        "In 1994 Sorkin turned this into a hierarchy. With P_X the probability when only the slits in X are open, the two-path term is I_AB = P_AB − P_A − P_B, and the three-path term is what remains of P_ABC after all single and pairwise contributions are removed. Sinha’s paper writes it as ε = P_ABC − P_AB − P_AC − P_BC + P_A + P_B + P_C − P₀, where P₀ is the background with every slit closed. Under the Born rule ε is zero for any geometry, wavelength or detector position. A rule with a different power, or a theory that adds genuinely three-way terms, could make it non-zero.",
        "Most tests of quantum mechanics compare data with a prediction that depends on many details of the apparatus. Here the prediction is zero whatever the details, so a reliable non-zero value would point beyond the theory. The catch is that ε is a sum of eight measured numbers with alternating signs, so a small drift in any one of them can fake a signal. The team divided ε by δ = |I_AB| + |I_BC| + |I_CA|, the size of ordinary two-path interference, to get κ = ε/δ. A value of κ = 0.01 would mean third-order interference at one per cent of the second-order kind.",
      ],
      worked: {
        title: "Checking that three-path interference vanishes under the Born rule",
        steps: [
          "Pick amplitudes at one detector position: ψA = 1, ψB = e^{iπ/3} = 0.5 + 0.866i, ψC = 0.5, with no background.",
          "Single slits: P_A = 1, P_B = 1, P_C = 0.25.",
          "Pairs: P_AB = |1.5 + 0.866i|² = 2.25 + 0.75 = 3; P_BC = |1 + 0.866i|² = 1.75; P_AC = |1.5|² = 2.25.",
          "All three: P_ABC = |2 + 0.866i|² = 4 + 0.75 = 4.75.",
          "Sorkin term: ε = 4.75 − 3 − 1.75 − 2.25 + 1 + 1 + 0.25 = 0, exactly.",
          "Two-path terms: I_AB = 1, I_BC = 0.5, I_AC = 1, so δ = 2.5.",
          "If nature added a three-path term raising P_ABC to 4.775, then ε = 0.025 and κ = 0.025 / 2.5 = 0.01, the size of effect the 2010 experiment ruled out.",
        ],
      },
    },
    {
      heading: "Three slits, eight masks and two kinds of light",
      paras: [
        "In the 2010 apparatus, three slits were cut into a 25 µm thick steel membrane. A second, movable membrane 50 µm away acted as a blocking mask, so any combination of slits could be opened. A cylindrical lens condensed the light vertically, and a multimode fibre with a 62.5 µm core, about 180 mm from the slits, could be scanned across the pattern.",
        "Two sources were used. A periodically poled KTP crystal pumped by a 405 nm laser diode made photon pairs at 810 nm; detecting one photon heralded its partner on the way to the slits, at about 40,000 photons per second. A pulsed Ti:sapphire laser, attenuated to about 200 femtowatts, gave roughly single-photon-level light. Detection used either a silicon avalanche photodiode that counts photons or an optical power meter.",
        "The eight configurations were measured in random order at the central maximum, for up to 100 runs per data set; with heralded photons, each was counted until the herald detector had seen 30 million triggers. Count rates stayed below 100,000 per second to limit detector dead time. Random ordering keeps slow drifts in power or alignment from piling up in whichever terms are measured last.",
        "Every result was consistent with zero within about one per cent, and the authors stated |κ| < 0.01. Using both laser light and heralded photons showed that the bound held in a semi-classical regime and when light arrives one quantum at a time.",
      ],
      table: {
        caption: "Normalised three-path term κ in the 2010 triple-slit experiment (arXiv:1007.4193)",
        head: ["Light source", "Detector", "κ"],
        rows: [
          ["Attenuated pulsed laser", "Power meter", "0.0073 ± 0.0018"],
          ["Attenuated laser at single-photon level", "Avalanche photodiode", "0.0034 ± 0.0038"],
          ["Heralded single photons, 810 nm", "Avalanche photodiode", "0.0064 ± 0.0119"],
          ["Overall bound stated by the authors", "All", "|κ| < 0.01"],
        ],
      },
    },
    {
      heading: "What limited the bound, and what it did not show",
      paras: [
        "The laser and power-meter value, 0.0073 ± 0.0018, is about four standard errors from zero. The paper does not present it as a violation; it notes that systematic errors can vary with detector position and discusses which ones can shift κ. The largest was the blocking mask. If an opening is shifted relative to its slit, that slit lets through a different amount of light in configurations using that opening, and the cancellation in ε fails. For the BC combination, an 8 µm shift changed transmission by about 3 per cent and moved |κ| by 0.01. Moving the membranes closer would help, but below 50 µm they stuck together.",
        "Detector nonlinearity came next. A power meter that is 0.5 per cent nonlinear gives a spurious |κ| of about 0.003 at the central maximum, where P_ABC is several times the single-slit signal. Photon counters have a dead time during which they are blind, and the paper warns that saturation could produce a deviation indistinguishable from a Born-rule violation. Source drift, membrane vibration and counting noise went into the error analysis.",
        "The experiment tested one system, 810 nm photons in one geometry, and bounded a three-path term below one per cent. It did not show that the Born rule is exact or test massive particles; the paper proposes neutrons, C60 molecules, electrons and Bose–Einstein condensates. A bound on ε also rules out only theories that predict third-order interference above that level.",
      ],
      table: {
        caption: "Systematic errors discussed in the 2010 paper",
        head: ["Source of error", "Mechanism", "Stated effect"],
        rows: [
          ["Blocking-mask misalignment", "8 µm shift changes transmission by about 3%", "|κ| shift of about 0.01"],
          ["Power-meter nonlinearity", "0.5% nonlinearity", "|κ| of about 0.003"],
          ["Photon-counter dead time", "Under-counting at high rates", "Rates kept below 100,000 per second"],
          ["Mask spacing", "Membranes stick below 50 µm", "Limits how far mask error can be cut"],
        ],
      },
    },
    {
      heading: "Building the QuIC lab at the Raman Research Institute",
      paras: [
        "Sinha joined the Raman Research Institute (RRI) in Bangalore in March 2012 as Associate Professor I, became Associate Professor II in 2015 and Professor in 2020, according to her CV. RRI’s faculty page now lists her as Senior Professor in Light and Matter Physics and head of the Quantum Information and Computing (QuIC) lab, which marked its tenth anniversary in 2022.",
        "RRI describes QuIC as one of the first labs in India to make and use entangled and heralded single-photon sources. Both rely on spontaneous parametric down-conversion: a violet pump photon splits in a nonlinear crystal into two near-infrared photons. Detecting one heralds the other, and with the right crystal arrangement the pair can share entangled polarisations. The photon-pair papers from the lab that we read use a 405 nm pump and 810 nm pairs.",
        "The CV’s grants trace a widening agenda: a John Templeton Foundation grant (2015–2018) for foundational tests; an ISRO grant for quantum experiments using satellite technology from September 2017, which RRI calls India’s first funded project on satellite-based quantum communication; a SERB VAJRA project; a DST network grant in 2019; an Indo-Italian collaborative grant on quantum communications from 2019; and a Ministry of Electronics and IT grant for a Centre of Excellence in Quantum Technology in 2020. RRI lists the lab’s areas as QKD in free space, fibre and integrated photonics, teleportation, device-independent random numbers, higher-dimensional photonic quantum information, tests of quantum mechanics and the dynamics of entanglement.",
      ],
    },
    {
      heading: "Looped paths: when superposition is only approximate",
      paras: [
        "Back in Bangalore, Sinha returned to the triple slit with Rahul Sawant, Joseph Samuel and Supurna Sinha of RRI and Aninda Sinha of the Centre for High Energy Physics at IISc. Their paper, posted in August 2013 and published in Physical Review Letters (113, 120406), questioned an assumption the 2010 analysis shared with textbooks: that the amplitude with slits A and B open equals the amplitude with A open plus the amplitude with B open.",
        "The objection is about boundary conditions. Opening a second slit changes the screen the wave must pass, so the one-slit and two-slit problems are different and their solutions need not add exactly. In Feynman’s path integral, the amplitude sums over every path from source to detector. Most weight comes from near-straight paths through one slit, but some paths leave through one slit, curl round and pass through another. Those exist only when two slits are open, so ψ_AB = ψ_A + ψ_B + ψ_L, with ψ_L the looped part.",
        "The authors computed ψ_L with the free-particle propagator, excluding paths through the metal. Paths through a single slit cancel from κ; only those using two or more slits survive. They also normalised ε by the intensity at the central maximum rather than by δ, which can approach zero and produce false spikes.",
        "For the Waterloo geometry (810 nm, 30 µm slits, 100 µm apart, 18 cm from source to slits and from slits to detector) they found κ of about 10⁻⁶, four orders below the 2010 bound. The conceptual point is larger: a small non-zero κ in a future test cannot be read at once as a Born-rule failure, because ordinary quantum mechanics predicts one. With other parameters fixed, the paper finds that κ grows with wavelength.",
      ],
      worked: {
        title: "Fringe spacing and wavelength ratios in the Waterloo geometry",
        steps: [
          "For slits a distance d apart viewed at distance L, bright fringes are about Δy = λL/d apart in the far field.",
          "With λ = 810 nm, L = 0.18 m and d = 100 µm: Δy = (810 × 10⁻⁹ × 0.18) / (100 × 10⁻⁶) ≈ 1.46 × 10⁻³ m, about 1.5 mm.",
          "A 62.5 µm fibre core therefore samples about 4 per cent of one fringe period, so scanning it resolves the pattern.",
          "Light bends through angles of order λ/d = 0.0081 and λ/w = 810 nm / 30 µm = 0.027, so little of the wave reaches back to a neighbouring slit.",
          "The paper’s microwave case (λ = 4 cm, slit width 120 cm, spacing 400 cm) has λ/d = 0.01, similar to the optical case, yet predicts κ of about 10⁻³: with other things fixed, κ grows with wavelength.",
        ],
      },
    },
    {
      heading: "Measuring the deviation with microwaves",
      paras: [
        "The 2014 paper proposed a microwave version, where the predicted κ is about 10⁻³. The QuIC group took it up. A preprint posted in October 2016 and revised in November 2017, by G. Rengaraj, U. Prathwiraj, Surya Narayan Sahoo, R. Somashekhar and Sinha, reports a classical microwave experiment using antennas as sources and detectors.",
        "According to the abstract, the design includes a control parameter that turns the contribution of non-classical paths up or down. That matters because a non-zero κ alone could be blamed on misalignment, the problem that limited the 2010 run; a signal that tracks the parameter is much harder to dismiss. The abstract reports a deviation from the superposition principle as large as 6 per cent, the first in the microwave domain, and the lab’s news page calls it the first measurement of a non-zero Sorkin parameter.",
        "This is a classical-wave result, and the abstract says the effect is not limited to quantum systems. A deviation from naive superposition is not a deviation from the Born rule: probabilities still come from squared amplitudes; the amplitudes were simply computed too crudely. The 2010, 2014 and 2016 papers form a sequence: a bound, a calculation of the background standard theory predicts, and a measurement of that background where it is large.",
      ],
    },
    {
      heading: "Quantum state interferography",
      paras: [
        "Finding a qubit’s state normally needs quantum state tomography: measure many copies along different axes and fit. A qubit needs three Bloch-sphere components; a mixed d-level state needs d² − 1 real numbers. Each axis is a separate setting, and changing settings costs time and invites drift.",
        "In 2020 Surya Narayan Sahoo, Sanchari Chakraborti and Sinha at RRI, with Arun K. Pati of the Harish-Chandra Research Institute, proposed quantum state interferography (QSI) in Physical Review Letters (125, 123601). The unknown state enters a two-path interferometer with a projector onto |0⟩ in one arm and a bit flip σx in the other. The recombined fringes have an average intensity, a visibility and a phase shift. For a mixed qubit, the average intensity fixes the polar angle on the Bloch sphere, the visibility fixes the Bloch vector’s length and the phase shift fixes the azimuthal angle, so one pattern gives the whole state.",
        "The demonstration used polarisation of 632.8 nm helium–neon laser light in a displaced Sagnac interferometer, in which the two beams share the same mirrors; the paper chose it over a Mach–Zehnder for robustness against vibration. Crossing the beams at an angle put the whole fringe pattern on a camera in one shot. Average fidelity exceeded 98 per cent when the states were assumed pure. Visibilities came out systematically low, from a polarisation-dependent beam-splitter ratio of about 3 per cent and wave-plate misalignment, so mixed-state reconstructions were less faithful, and the phase was hard to read near the Bloch sphere’s poles.",
        "The method extends to pure qudits with d − 1 interferograms, and for a pure two-qubit state it yields the entanglement entropy from one qubit’s measurement. The single-photon version is argued in theory rather than shown. The lab’s news page records that this work and its QKD results were among the DST’s top 20 success stories of 2020.",
      ],
      table: {
        caption: "Measurements needed to reconstruct a state, as compared in the 2020 QSI paper",
        head: ["System", "Standard tomography", "Interferography"],
        rows: [
          ["Pure qubit", "At least 2 measurements", "1 interferogram"],
          ["Mixed qubit", "At least 3 measurements", "1 interferogram"],
          ["Pure qudit, d = 4", "5d − 7 = 13 observables", "d − 1 = 3"],
          ["Pure qudit, d = 8", "5d − 7 = 33 observables", "d − 1 = 7"],
        ],
      },
    },
    {
      heading: "Leggett–Garg tests: is a photon’s path definite between looks?",
      paras: [
        "Bell tests ask whether two distant particles carry pre-set answers. The Leggett–Garg inequality asks a parallel question about one system over time: does it have a definite value at each moment, and can it be looked at without disturbance? Together these assumptions are called macrorealism. Measure Q = ±1 at times t₁, t₂ and t₃ and form K = ⟨Q₁Q₂⟩ + ⟨Q₂Q₃⟩ − ⟨Q₁Q₃⟩. Macrorealism caps K at 1; quantum mechanics allows 1.5.",
        "The weak point of such tests is non-disturbance: if the first measurement disturbs the system, a violation shows only a clumsy measurement. Kaushik Joarder, Debashis Saha, Dipankar Home and Sinha addressed this in PRX Quantum in 2022 (3, 010307). The qubit was the path of a heralded 810 nm photon through an asymmetric Mach–Zehnder followed by a displaced Sagnac. Measurements were by negative result: a metal blocker in one path, so a photon detected downstream must have taken the other path without touching it.",
        "No-signalling-in-time controls compared later statistics with and without an earlier measurement. All three were consistent with zero (0.002 to 0.004, uncertainties about 0.016), bounding disturbance to about one per cent. K came out at 1.32 ± 0.04, close to the quantum prediction of 1.34 ± 0.06 including imperfections. A Wigner-form inequality was violated at about five standard errors.",
        "The paper claims to close the clumsiness, detection-efficiency, multiphoton, coincidence and preparation-state loopholes. Multiphoton emission was estimated at γ = 0.0023, shifting the bound only to 1.0046. The arms were about 1 cm apart, which the paper expresses as a macroscopicity of about 1.2 × 10⁴, though a single photon is not macroscopic in the everyday sense.",
      ],
      worked: {
        title: "Why the Leggett–Garg value tops out at 1.5, and how far 1.32 is from the bound",
        steps: [
          "For a qubit rotating steadily, the correlation between measurements separated by rotation angle θ is cos θ, so with equal spacing K = 2cos θ − cos 2θ.",
          "θ = 30°: K = 1.732 − 0.5 = 1.232. θ = 45°: K = 1.414 − 0 = 1.414. θ = 60°: K = 1 + 0.5 = 1.5. θ = 90°: K = 0 + 1 = 1.",
          "The maximum, 1.5 at θ = 60°, is the quantum limit quoted in the papers.",
          "Measured K = 1.32 ± 0.04 sits (1.32 − 1) / 0.04 = 8 standard errors above 1. The Wigner-form value 0.10 ± 0.02 sits 0.10 / 0.02 = 5 standard errors above its bound of 0.",
        ],
      },
    },
    {
      heading: "From a violation to certified random numbers",
      paras: [
        "A software random number generator follows a program, so its output is predictable to anyone who knows the program and seed. A quantum measurement can be unpredictable, but a user must trust the device. Certified randomness reduces that trust: if the outputs violate an inequality no predetermined model can violate, they cannot all have been fixed in advance, and the violation sets a minimum unpredictability, the min-entropy.",
        "Many schemes use Bell tests, which need two entangled particles. Pingal Pratyush Nath, Debashis Saha, Dipankar Home and Sinha, with affiliations at IISc, IISER Thiruvananthapuram, the Bose Institute and RRI, used the Leggett–Garg test on a single photon instead, in Physical Review Letters in 2024 (133, 020802), with the same type of setup as the 2022 test: a 10 mW, 405 nm pump, heralded 810 nm photons, a path qubit and avalanche detectors.",
        "The violation was again 1.32 ± 0.04. Of two min-entropy bounds, the one secure against an adversary who controls state preparation gives about 0.415 bits per run at maximal violation and 0.054 bits at the observed 1.31. Allowing for device memory at 99 per cent confidence leaves 3,673 certified bits per 100,000 runs. Across eight strings the team produced 919,118 bits at an average of 3,865 bits per second, and each string passed the NIST SP 800-90B entropy test.",
        "RRI’s highlight page of 3 October 2025 describes a three-paper line ending with a 2025 paper in Frontiers in Quantum Science and Technology, by Nath (an IISc doctoral student, per the page), A. Sinha and Urbasi Sinha, that ran the same idea on one qubit of a cloud-accessible IBM superconducting quantum computer. She is quoted: “Our trilogy turns discovery into device.”",
      ],
      worked: {
        title: "How much certified randomness the data buys",
        steps: [
          "Secure bound at the observed violation: about 0.05406 bits per run, so 100,000 runs certify about 5,406 bits before corrections.",
          "With memory effects at 99 per cent confidence the paper gives 3,673 bits per 100,000 runs, about 68 per cent of that.",
          "At maximal violation (K = 1.5) the bound is about 0.415 bits per run, about 41,500 bits per 100,000 runs: nearly eight times more.",
          "At 3,865 bits per second, 919,118 bits take about 919,118 / 3,865 ≈ 238 s, roughly four minutes.",
        ],
      },
    },
    {
      heading: "Quantum key distribution: simulation first, then free space",
      paras: [
        "Quantum key distribution (QKD) lets two parties build a shared secret key from single photons, relying on the fact that measuring a quantum state disturbs it. An eavesdropper raises the quantum bit error rate (QBER), the fraction of positions where the raw keys disagree; below a protocol-dependent threshold, a secure key can still be distilled.",
        "The group’s first QKD paper, posted in December 2019 and published in Physical Review Applied (14, 024036), had two parts. Rishab Chatterjee, Kaushik Joarder, Sourav Chatterjee, Barry C. Sanders and Sinha built a B92 system with heralded photons. B92 encodes the two bit values in two non-orthogonal states, so no single measurement can identify both with certainty. They measured 51 ± 0.5 kbit/s at a QBER of 4.79 per cent. They then wrote qkdSim, a simulator designed to include the imperfections of a real setup so performance can be judged before resources are committed. It gave 52.83 ± 0.36 kbit/s and the same QBER, within about 3.6 per cent on key rate.",
        "The lab’s news page records two free-space milestones, each called a first in India: entanglement-based secure communication between two RRI buildings in 2021, and between a stationary source and a moving receiver in 2023. We did not find distances in the sources we checked, so we quote none. The page also lists a 2022 preprint on polarisation correction for satellite-based QKD without active feedback.",
      ],
    },
    {
      heading: "A link budget for satellite QKD from Indian sites",
      paras: [
        "Fibre loss grows exponentially with length, which limits QKD over fibre without relay nodes. Satellites avoid most of that, since a beam crosses dense air only near the ground, but diffraction spreads it over hundreds of kilometres. Before building hardware one needs a link budget: every loss along the way, added in decibels.",
        "In EPJ Quantum Technology in 2024 (11, 66, per the CV), Satya Ranjan Behera and Sinha modelled an uplink from Indian ground stations to a satellite in a 500 km orbit, for the Indian Astronomical Observatory at Hanle, ARIES Nainital and Mount Abu, using NASA atmospheric data for 2015 and checking the method against the 144 km Canary Islands free-space experiment.",
        "For 810 nm light at Hanle the budget combines a transmitter gain of 109.03 dB, path loss of 257.79 dB, receiver gain of 121.32 dB for a 30 cm satellite telescope, and smaller optics, pointing, absorption and beam-wander losses: 35.91 dB in all. Losses rose by about 5 dB up to 45° from zenith and about 10 dB at 60°. A 10 MHz weak-coherent-pulse source gave a modelled QBER of 2.29 per cent and 122.48 bits per second; an entangled source with BBM92 gave 5.62 per cent and 14.08 bits per second, all below the paper’s 11 per cent threshold. Hanle, at about 4,500 m, came out best.",
        "This is a model, not a measurement. Uplinks suffer because turbulence distorts the beam at the start of its path, a pass lasts about 8 minutes, and the budget assumes clear sky and good pointing.",
      ],
      table: {
        caption: "Modelled uplink losses and key rates (Behera and Sinha, arXiv:2401.02303)",
        head: ["Site", "Signal loss (dB)", "WCP key rate (bit/s)", "Entangled key rate (bit/s)"],
        rows: [
          ["IAO Hanle", "35.91", "122.48", "14.08"],
          ["ARIES Nainital", "37.78", "73.55", "8.75"],
          ["Mount Abu", "37.19", "86.63", "10.2"],
        ],
      },
      worked: {
        title: "Turning decibels into photons and a key per pass",
        steps: [
          "A loss of L dB means the transmitted fraction is 10^(−L/10).",
          "Hanle: 10^(−3.591) ≈ 2.56 × 10⁻⁴, about one photon in 3,900.",
          "Nainital: 10^(−3.778) ≈ 1.67 × 10⁻⁴, about one in 6,000; under 2 dB is a factor of about 1.5 in photons.",
          "Check: 2.20 + 257.79 + 1.84 + 0.40 + 2.20 + 1.83 − 109.03 − 121.32 = 35.91 dB.",
          "If 122.48 bit/s held for an 8-minute (480 s) pass, one pass would give about 58,800 bits, an upper estimate since the rate falls away from overhead.",
        ],
      },
    },
    {
      heading: "Calgary, committees and where the work stands",
      paras: [
        "On 22 November 2023 the University of Calgary announced two Canada Excellence Research Chairs, one being Sinha’s in Photonic Quantum Science and Technologies, with $8 million over eight years for the two chairs together and her arrival set for mid-2024. Plans listed include a qudit testbed for quantum computing and communication, quantum memory architectures, including solid-state quantum memories, for repeaters and quantum computing, satellite payload platforms and integrated photonics. The CV also lists editorial board roles at Optica and New Journal of Physics, a place on the steering committee of the journal Quantum, India’s Inter-Ministerial Committee on Quantum Communications from 2022, the ITU focus group on quantum networks (2019–2020), IUPAP’s C15 commission and an OECD expert group.",
        "Each strand has limits the papers state. The Born-rule bound covers photons in one geometry and was set by mask alignment. The looped-path background is about 10⁻⁶ optically, far below the 2010 bound, and the 6 per cent microwave deviation is a classical-wave preprint without a journal reference on its arXiv page. Interferography was shown with laser light and pure-state assumptions. The macrorealism and randomness results depend on how convincingly measurements are shown to be non-invasive, and the secure yield per run is small. The satellite work is so far a model plus ground demonstrations.",
        "The common method is to take a principle usually assumed, write down the number that would change if it failed, and measure that number along with the effects that could fake it.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Triple-slit bound on higher-order interference",
      year: "2010",
      description:
        "Led the Waterloo experiment that measured Sorkin’s three-path interference term with heralded single photons and an attenuated laser, measuring eight slit configurations in random order. The normalised term κ was consistent with zero, with |κ| below 0.01 of two-path interference, a quantitative bound on deviations from the Born rule for photons, with mask alignment and detector linearity identified as the limits.",
    },
    {
      title: "Looped paths in slit interference",
      year: "2014",
      description:
        "With RRI and IISc colleagues, showed with Feynman’s path integral that the two-slit amplitude is not exactly the sum of one-slit amplitudes, because looped paths through more than one slit contribute. For the 2010 geometry this gives κ of about 10⁻⁶, so a small non-zero Sorkin term is expected in standard quantum mechanics and must be subtracted in future tests.",
    },
    {
      title: "Microwave measurement of the superposition deviation",
      year: "2016",
      description:
        "With her RRI group, ran a classical microwave slit-interference experiment with antennas and a parameter that tunes the contribution of non-classical paths. The preprint reports a deviation from naive superposition of up to 6 per cent, showing that the boundary-condition effect predicted in 2014 is real and belongs to waves in general rather than signalling a Born-rule violation.",
    },
    {
      title: "Quantum state interferography",
      year: "2020",
      description:
        "With Arun K. Pati and RRI colleagues, proposed and demonstrated reading a qubit’s full state from one interference pattern, using its average intensity, visibility and phase shift, instead of several tomography settings. The polarisation demonstration reached average fidelity above 98 per cent for pure states, and the method extends to pure qudits with d − 1 interferograms.",
    },
    {
      title: "Leggett–Garg tests and certified randomness from one system",
      year: "2022–2024",
      description:
        "Reported a Leggett–Garg violation of 1.32 ± 0.04 with heralded photons and negative-result measurements, checked by no-signalling-in-time controls. The 2024 follow-up used the violation to certify randomness from a single system rather than an entangled pair, producing 919,118 bits at about 3,865 bits per second that passed the NIST SP 800-90B entropy test.",
    },
    {
      title: "Groundwork for quantum communication in India",
      year: "2019–2024",
      description:
        "Built a heralded-photon B92 QKD system giving 51 kbit/s at 4.79 per cent QBER, matched by the qkdSim simulator; demonstrated entanglement-based free-space links between RRI buildings (2021) and to a moving receiver (2023); and modelled satellite uplinks from Indian observatories, with about 36 dB total loss at Hanle, alongside the lab’s ISRO-funded satellite quantum communication project.",
    },
  ],
  honors: [
    { year: "2000", name: "Chevening-Nehru Cambridge Scholarship" },
    { year: "2002", name: "Gates Cambridge Scholarship (Ph.D.)" },
    { year: "2017", name: "Homi Bhabha Fellowship" },
    { year: "2018", name: "ICTP-ICO Gallieno Denardo Award" },
    { year: "2019", name: "Asian Scientist 100" },
    { year: "2021", name: "Emmy Noether Fellowship, Perimeter Institute (2021–2023)" },
    { year: "2023", name: "Canada Excellence Research Chair in Photonic Quantum Science and Technologies, University of Calgary" },
    { year: "2023", name: "SIES Sri Chandrasekarendra Saraswathi National Eminence Award" },
    { year: "2024", name: "Rashtriya Vigyan Puraskar: Vigyan Yuva Shanti Swarup Bhatnagar Award (physics)" },
    { year: "2024", name: "Distinguished International Associate, Royal Academy of Engineering (UK)" },
    { year: "2025", name: "Gates Cambridge Impact Prize (inaugural)" },
  ],
  publications: [
    { title: "Ruling Out Multi-Order Interference in Quantum Mechanics", year: "2010", venue: "Science 329, 418–421", url: "https://arxiv.org/abs/1007.4193" },
    { title: "Nonclassical Paths in Quantum Interference Experiments", year: "2014", venue: "Physical Review Letters 113, 120406", url: "https://arxiv.org/abs/1308.2022" },
    { title: "Measuring the deviation from the superposition principle in interference experiments", year: "2016", venue: "arXiv preprint 1610.09143", url: "https://arxiv.org/abs/1610.09143" },
    { title: "qkdSim: an experimenter’s simulation toolkit for QKD with imperfections, with a B92 demonstration using heralded photons", year: "2020", venue: "Physical Review Applied 14, 024036", url: "https://arxiv.org/abs/1912.10061" },
    { title: "Quantum State Interferography", year: "2020", venue: "Physical Review Letters 125, 123601", url: "https://arxiv.org/abs/2002.07446v1" },
    { title: "Loophole-free interferometric test of macrorealism using heralded single photons", year: "2022", venue: "PRX Quantum 3, 010307", url: "https://arxiv.org/pdf/2105.11881" },
    { title: "Single-system-based generation of certified randomness using Leggett–Garg inequality", year: "2024", venue: "Physical Review Letters 133, 020802", url: "https://arxiv.org/html/2402.03712v2" },
    { title: "Estimating the link budget of satellite-based quantum key distribution for uplink transmission through the atmosphere", year: "2024", venue: "EPJ Quantum Technology 11, 66", url: "https://arxiv.org/html/2401.02303v2" },
  ],
  legacy: [
    "The 2010 triple-slit paper turned Sorkin’s hierarchy of interference terms into a measured quantity with a bound. Its method, randomised measurement of eight configurations with two light sources and a published list of the systematic errors that set the floor, is the starting point for anyone repeating the test with better masks, other particles or other wavelengths.",
    "The looped-path work changed how such tests are read. Before 2014 a non-zero Sorkin term would have looked like new physics; afterwards it has a predicted background from ordinary quantum mechanics, which the 2016 microwave experiment showed directly where it is large. Bound, correction, then measurement of the correction is a careful way to settle a foundations question.",
    "In Bangalore, Sinha built a photonics group that RRI describes as one of the first in India to make and use entangled and heralded single-photon sources. Its output spans foundations, tools such as interferography and qkdSim, and applications from certified randomness to free-space and satellite QKD. Whether the Calgary qudit and satellite plans reach working hardware is for future sources to record.",
  ],
  misconceptions: [
    {
      myth: "The triple-slit experiment proved that the Born rule is exactly right.",
      fact: "It bounded three-path interference below about one per cent of two-path interference, for 810 nm photons in one geometry. No finite experiment can prove an exact rule, and the paper itself proposes repeating the test with neutrons, molecules, electrons and condensates.",
    },
    {
      myth: "Any non-zero Sorkin parameter would mean quantum mechanics is wrong.",
      fact: "The 2014 paper showed that ordinary quantum mechanics predicts a small non-zero value from looped paths: about 10⁻⁶ for the Waterloo geometry and much more for microwaves, where the group later measured a deviation of up to 6 per cent.",
    },
    {
      myth: "Certified randomness always needs two entangled particles and a Bell test.",
      fact: "The 2024 experiment certified randomness from a single photon measured at three times, using a Leggett–Garg violation. The certification rests on showing that the measurements are non-invasive, and the secure yield per run is small.",
    },
    {
      myth: "India’s satellite quantum key distribution is already running from this work.",
      fact: "The 2024 paper is a link-budget model for uplinks from Hanle, Nainital and Mount Abu. The experiments on the lab’s news page are ground-based free-space demonstrations at RRI in 2021 and 2023. The lab’s ISRO-funded project, which RRI calls India’s first funded project on satellite-based quantum communication, works towards satellite links.",
    },
  ],
  faq: [
    {
      q: "Who is Urbasi Sinha?",
      a: "An experimental physicist who heads the Quantum Information and Computing lab at the Raman Research Institute in Bangalore, where she is Senior Professor in Light and Matter Physics. Since 2024 she has also held a Canada Excellence Research Chair at the University of Calgary. She studied at Jadavpur University and Cambridge and was a postdoc at Waterloo’s Institute for Quantum Computing, where she led the 2010 triple-slit test of the Born rule.",
    },
    {
      q: "Why does a triple-slit experiment test the Born rule?",
      a: "If probabilities are squared amplitudes, the three-slit pattern can always be built from single-slit and two-slit patterns, so a combination of eight measurements, the Sorkin term, must be zero. A rule with a different power could leave a remainder. Sinha’s team measured all eight configurations and found the remainder below about one per cent of two-slit interference, consistent with the Born rule at that level.",
    },
    {
      q: "What are looped or non-classical paths?",
      a: "In the path-integral picture a particle’s amplitude sums over every route from source to detector. Some routes leave through one slit and return through another, which is possible only when two slits are open. So the two-slit amplitude is not exactly the sum of one-slit amplitudes. Sinha and colleagues calculated in 2014 that this gives a Sorkin term of about 10⁻⁶ for the Waterloo setup.",
    },
    {
      q: "Does the microwave experiment mean the Born rule fails?",
      a: "No. The 2016 preprint reports that adding single-slit waves does not exactly reproduce the multi-slit wave, by up to 6 per cent with microwaves. That follows from boundary conditions and holds for classical waves too, as the abstract says. The Born rule concerns turning amplitudes into probabilities, which the experiment does not challenge.",
    },
    {
      q: "How does quantum state interferography work?",
      a: "The unknown qubit enters a two-path interferometer with a projector in one arm and a bit flip in the other. The recombined fringes’ average brightness, contrast and sideways shift encode the three numbers that fix a qubit on the Bloch sphere, so one pattern replaces several tomography settings. The RRI team demonstrated it with polarised laser light in 2020.",
    },
    {
      q: "What did the lab’s Leggett–Garg test measure?",
      a: "If a system always has a definite value and can be observed without disturbance, a combination K of correlations at three times cannot exceed 1; quantum mechanics allows 1.5. Using heralded photons and blocker-based measurements, the group measured K = 1.32 ± 0.04, eight standard errors above 1, with control runs bounding measurement disturbance to about one per cent.",
    },
    {
      q: "What quantum key distribution work has her lab done?",
      a: "A heralded-photon B92 system gave 51 kbit/s at 4.79 per cent error, reproduced by the qkdSim simulator. The lab’s news page records entanglement-based free-space communication between two RRI buildings in 2021 and to a moving receiver in 2023. The lab also has an ISRO-funded project on satellite quantum communication, and a 2024 link-budget model found Hanle the best of three Indian sites.",
    },
    {
      q: "What is her nationality?",
      a: "None of the sources we checked states it, so we do not give one. They record where her career took place: schooling in New Delhi and Kolkata, a physics degree at Jadavpur, study and a postdoc at Cambridge, a postdoc at Waterloo, a faculty career at the Raman Research Institute from 2012, and a University of Calgary chair from 2024.",
    },
  ],
  famousQuote: {
    text: "I have always believed that science is global",
    source: "Urbasi Sinha, quoted in the University of Calgary news release on its two new Canada Excellence Research Chairs, 22 November 2023",
  },
  related: [
    { label: "Born rule", href: "/dictionary/born-rule" },
    { label: "Wave–particle duality and the double slit", href: "/learn/wave-particle-duality-double-slit" },
    { label: "Spontaneous parametric down-conversion", href: "/dictionary/spontaneous-parametric-down-conversion" },
    { label: "Quantum state tomography", href: "/dictionary/quantum-state-tomography" },
    { label: "Qudit", href: "/dictionary/qudit" },
    { label: "Quantum random number generator", href: "/dictionary/quantum-random-number-generator" },
    { label: "Satellite QKD", href: "/dictionary/satellite-qkd" },
    { label: "BB84 quantum key lab", href: "/bb84-quantum-key-lab" },
    { label: "India’s National Quantum Mission explained", href: "/learn/india-national-quantum-mission-explained" },
    { label: "Photonic lab", href: "/photonic-lab" },
  ],
  relatedPeople: ["raymond-laflamme", "arun-kumar-pati", "wojciech-zurek", "richard-feynman", "apoorva-patel", "jian-wei-pan"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Urbasi Sinha, curriculum vitae (University of Calgary profile, February 2025)",
      url: "https://profiles.ucalgary.ca/sites/default/files/2025-02/Urbasi%20Sinha%20CV.pdf",
      note: "Schooling, degrees and years, Ph.D. supervisors, Cambridge and Waterloo postdoctoral posts, RRI ranks and years, Calgary chair, editorial and committee roles, grants with start dates, awards with years and selected publications. Gives no birth date, birthplace or nationality.",
    },
    {
      title: "Urbasi Sinha, faculty page, Raman Research Institute",
      url: "https://www.rri.res.in/people/faculty/urbasi-sinha",
      note: "Current title of Senior Professor in Light and Matter Physics, head of the QuIC lab, the lab’s entangled and heralded photon sources, research areas and the ISRO-funded satellite quantum communication project. No birth date, birthplace or nationality.",
    },
    {
      title: "QuIC lab news, Raman Research Institute",
      url: "https://www.rri.res.in/quic/news.php",
      note: "Dated milestones: 2021 inter-building and 2023 moving-receiver free-space demonstrations, the 2016 non-zero Sorkin parameter preprint, the 2022 tenth anniversary, the DST success stories of 2020, and awards including the 2025 Gates Cambridge Impact Prize.",
    },
    {
      title: "UCalgary awarded 2 prestigious Canada Excellence Research Chairs (University of Calgary news, 22 November 2023)",
      url: "https://www.ucalgary.ca/news/ucalgary-awarded-2-prestigious-canada-excellence-research-chairs",
      note: "Announcement date, chair title, programme funding of $8 million over eight years for two chairs, arrival in mid-2024, planned research directions and the sentence used as the profile quote.",
    },
    {
      title: "Ruling Out Multi-Order Interference in Quantum Mechanics, arXiv:1007.4193",
      url: "https://arxiv.org/abs/1007.4193",
      note: "Authors, submission date of 23 July 2010 and the Science citation; full text read via the arXiv PDF for the Sorkin term, apparatus, sources, measured κ values and systematic errors.",
    },
    {
      title: "Non-classical paths in interference experiments, arXiv:1308.2022",
      url: "https://arxiv.org/abs/1308.2022",
      note: "Authors, posting dates and DOI for Physical Review Letters 113, 120406; full text read on ar5iv for the looped-path decomposition, normalisation, and κ estimates of about 10⁻⁶ (optical) and 10⁻³ (microwave).",
    },
    {
      title: "Measuring the deviation from the superposition principle in interference experiments, arXiv:1610.09143",
      url: "https://arxiv.org/abs/1610.09143",
      note: "Authors, dates (October 2016, revised November 2017) and abstract: microwave setup with antennas, tunable non-classical path contribution and a deviation of up to 6 per cent. No journal reference shown.",
    },
    {
      title: "qkdSim: an experimenter’s simulation toolkit for QKD with imperfections, arXiv:1912.10061",
      url: "https://arxiv.org/abs/1912.10061",
      note: "Authors, December 2019 date, DOI for Physical Review Applied 14, 024036, and the measured and simulated B92 key rates and QBER.",
    },
    {
      title: "Quantum State Interferography, arXiv:2002.07446",
      url: "https://arxiv.org/abs/2002.07446v1",
      note: "Authors, February 2020 date and DOI for Physical Review Letters 125, 123601; full text read on ar5iv for the method, the helium–neon displaced Sagnac demonstration, fidelity above 98 per cent, error sources and measurement counts.",
    },
    {
      title: "Loophole free interferometric test of macrorealism using heralded single photons, arXiv:2105.11881",
      url: "https://arxiv.org/pdf/2105.11881",
      note: "Authors and affiliations, setup (10 mW 405 nm pump, 810 nm heralded photons, Mach–Zehnder plus displaced Sagnac), LGI and Wigner-form results, NSIT controls, loopholes addressed, multiphoton estimate and macroscopicity. Journal reference (PRX Quantum 3, 010307) confirmed in the CV.",
    },
    {
      title: "Single system based generation of certified randomness using Leggett-Garg inequality, arXiv:2402.03712",
      url: "https://arxiv.org/html/2402.03712v2",
      note: "Authors, the four institutions listed (not mapped to individual authors), setup, measured violation, min-entropy bounds, bits per 100,000 runs with memory effects, the 919,118-bit total, 3,865 bits per second and the NIST SP 800-90B test.",
    },
    {
      title: "Estimating the link budget of satellite-based QKD for uplink transmission through the atmosphere, arXiv:2401.02303",
      url: "https://arxiv.org/html/2401.02303v2",
      note: "Sites and altitudes, 500 km orbit, 810 nm budget terms summing to 35.91 dB at Hanle, zenith-angle losses, site comparison, modelled key rates and QBER, and the 8-minute pass.",
    },
    {
      title: "Certified Quantum Randomness, One Qubit at a Time (RRI highlight, 3 October 2025)",
      url: "https://www.rri.res.in/highlights/certified-quantum-randomness-one-qubit-time",
      note: "Publication date, the three-paper line from the 2022 macrorealism test through the 2024 PRL to the 2025 single-qubit run on an IBM cloud processor, and the quoted line attributed to Sinha.",
    },
  ],
};
