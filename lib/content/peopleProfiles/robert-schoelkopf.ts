import type { Person } from "../people";

export const person: Person = {
  slug: "robert-schoelkopf",
  name: "Robert J. Schoelkopf",
  nationality: "American (his Yale CV lists him as a U.S. citizen)",
  field: "Experimental physics: superconducting quantum circuits and circuit quantum electrodynamics",
  affiliations: [
    "Yale University (Sterling Professor of Applied Physics and Physics)",
    "Yale Quantum Institute (director since 2014)",
    "Quantum Circuits, Inc. (co-founder)",
    "NASA Goddard Space Flight Center (1986–1988)",
    "California Institute of Technology (PhD, 1995)",
  ],
  era: "experiments",
  shortBio:
    "Yale experimental physicist who co-created circuit QED, which couples superconducting qubits to microwave photons, and later built error-corrected qubits in microwave cavities.",
  whyTheyMatter:
    "Superconducting qubits are read and linked through microwave resonators on the same chip, an arrangement called circuit quantum electrodynamics or circuit QED. It was proposed in 2004 by Alexandre Blais, Ren-Shou Huang, Andreas Wallraff, Steven Girvin and Robert Schoelkopf, and demonstrated the same year in Schoelkopf’s Yale laboratory. His group then used it to count photons, run two-qubit algorithms on a superconducting chip, and keep a cavity qubit alive longer with error correction than without. In 2024 the US National Academy of Sciences gave him and Michel Devoret its Comstock Prize for developing circuit QED and putting it to practical use.",
  life: [
    { year: "1986", event: "Graduates from Princeton University with an A.B. in physics, cum laude." },
    { year: "1986–1988", event: "Works as an electrical and cryogenic engineer in the Laboratory for High-Energy Astrophysics at NASA’s Goddard Space Flight Center." },
    { year: "1988–1994", event: "Graduate research assistant in physics at the California Institute of Technology." },
    { year: "1995", event: "Receives his PhD in physics from Caltech and joins Yale’s Department of Applied Physics in January as an associate research scientist and lecturer." },
    { year: "1998", event: "Publishes the radio-frequency single-electron transistor (RF-SET) in Science. In July he becomes assistant professor of applied physics and physics at Yale." },
    { year: "2003", event: "Promoted to professor of applied physics and physics at Yale." },
    { year: "2004", event: "With Blais, Huang, Wallraff and Girvin proposes circuit QED in Physical Review A (submitted 7 February). His group then reports strong coupling of a single photon to a superconducting qubit in Nature." },
    { year: "2007", event: "His group resolves individual photon-number states of a microwave resonator using a superconducting qubit, published in Nature." },
    { year: "2008", event: "Visiting professor at the University of New South Wales, Australia, from March to June." },
    { year: "2009", event: "Named William A. Norton Professor of Applied Physics and Physics. His group reports two-qubit algorithms on a superconducting processor." },
    { year: "2013", event: "Named Sterling Professor of Applied Physics and Physics at Yale. Shares the John Stewart Bell Prize with Michel Devoret." },
    { year: "2014", event: "Becomes director of the Yale Quantum Institute. Shares the Fritz London Memorial Prize with Devoret and John Martinis and receives the Max Planck Research Prize." },
    { year: "2015", event: "Elected to the US National Academy of Sciences. Co-founds Quantum Circuits, Inc. with Devoret and Luigi Frunzio." },
    { year: "2016", event: "His team reports a cavity qubit whose lifetime with active error correction, 320 µs, exceeds that of every part of the system. Elected to the American Academy of Arts and Sciences." },
    { year: "2024", event: "Shares the National Academy of Sciences’ Comstock Prize in Physics with Devoret for the development and practical use of circuit QED." },
    { year: "2026", event: "On 7 January, Yale Ventures reports D-Wave’s announced acquisition of Quantum Circuits, naming Schoelkopf as the company’s co-founder and chief scientist." },
  ],
  story: [
    {
      heading: "Princeton, a NASA lab and Caltech",
      paras: [
        "According to his Yale curriculum vitae, revised in November 2025, Robert Schoelkopf graduated from Princeton University in 1986 with an A.B. in physics, cum laude. The CV lists him as a U.S. citizen. Neither the CV nor the other pages we opened give his date or place of birth, so this profile leaves them out.",
        "Between college and graduate school he spent two years, 1986 to 1988, as an electrical and cryogenic engineer at the Laboratory for High-Energy Astrophysics at NASA’s Goddard Space Flight Center. Getting faint signals out of cold apparatus without burying them in noise is a skill that runs through his later work.",
        "He then went to the California Institute of Technology, where the CV lists him as a graduate research assistant in physics from 1988 to 1994. He received his PhD from Caltech in 1995.",
        "In January 1995 he moved to Yale’s Department of Applied Physics as an associate research scientist and lecturer, a post he held until July 1998. The Yale RSL profile calls this joining as a postdoctoral researcher. He has remained at Yale ever since, apart from a visiting professorship at the University of New South Wales in Australia from March to June 2008.",
        "The CV dates each step: assistant professor from July 1998, full professor of applied physics and physics from 2003, William A. Norton Professor from 2009 and Sterling Professor from 2013. He was interim chair of applied physics in the second half of 2012. Since 2014 he has directed the Yale Quantum Institute. The 2024 Yale News announcement of his Comstock Prize also lists him as a member of the National Quantum Initiative Advisory Committee.",
      ],
    },
    {
      heading: "The RF-SET: listening to single electrons at radio speed",
      paras: [
        "An early Yale result was a measuring instrument. In May 1998 Science published “The Radio-Frequency Single-Electron Transistor (RF-SET): A Fast and Ultrasensitive Electrometer”, by R. J. Schoelkopf, P. Wahlgren, A. A. Kozhevnikov, P. Delsing and D. E. Prober. An electrometer measures electric charge, and a single-electron transistor is a tiny metal island joined to two leads by tunnel junctions. The island is so small that the current through it swings as nearby charge changes by a fraction of an electron.",
        "Ordinary single-electron transistors were slow. Their resistance is hundreds of kilohms, and with the capacitance of the cable this forms a low-pass filter; the paper notes that conventional devices had operated at 1 kHz or less, where slow 1/f noise also dominates.",
        "The RF-SET solved this with a trick from radio engineering. Instead of measuring a direct current, the team placed the transistor at the end of a resonant tank circuit, a 27 nH chip inductor working against about 0.33 pF of stray pad capacitance, and sent in a carrier wave at 1.7 GHz. The tank transforms the transistor’s large resistance towards the 50 Ω of the cable. A change in island charge changes the transistor’s resistance and therefore the reflected microwave power, which a low-noise amplifier can then boost.",
        "The measured charge sensitivity in the superconducting state was 1.2 × 10⁻⁵ electron charges per root hertz at 1.1 MHz, and the gain bandwidth exceeded 50 MHz. The authors describe the device as more than two orders of magnitude faster than previous single-electron devices.",
        "It also set a pattern for Schoelkopf’s career: when a quantum device is too delicate or too slow to read directly, embed it in a resonator, probe it with microwaves and read the answer from the reflected or transmitted wave. Six years later that same pattern, applied to a superconducting qubit, became circuit QED.",
      ],
      worked: {
        title: "Tank circuit resonance and charge resolution of the 1998 RF-SET",
        steps: [
          "The resonance frequency of an inductor L and capacitor C is f = 1/(2π√(LC)). The paper gives L = 27 nH and C ≈ 0.33 pF.",
          "LC = 27 × 10⁻⁹ H × 0.33 × 10⁻¹² F = 8.91 × 10⁻²¹ s², so √(LC) ≈ 9.44 × 10⁻¹¹ s.",
          "f = 1/(2π × 9.44 × 10⁻¹¹ s) ≈ 1.69 × 10⁹ Hz, which matches the 1.7 GHz carrier reported in the paper.",
          "A charge sensitivity S means that in a measurement bandwidth Δf the smallest resolvable charge is about δq = S × √(Δf). With S = 1.2 × 10⁻⁵ e/√Hz and Δf = 1 MHz (roughly a 1 µs measurement), δq ≈ 1.2 × 10⁻⁵ × 1000 = 0.012 e.",
          "The paper’s comparison figure for a conventional field-effect transistor amplifier is about 10⁻² e/√Hz. Resolving 0.01 e would then need (10⁻² / 0.01)² = 1 s of averaging, against about 1.4 µs for the RF-SET.",
        ],
      },
    },
    {
      heading: "Borrowing cavity QED from atomic physics",
      paras: [
        "The idea behind circuit QED came from atomic physics, from a field called cavity quantum electrodynamics.",
        "In cavity QED an atom is placed between two highly reflective mirrors that trap a single mode of light. The atom and the trapped light can exchange one quantum of energy back and forth. If the exchange is faster than both the rate at which light leaks out of the mirrors and the rate at which the atom loses its excitation by other routes, the system is in the strong coupling regime. Atom and photon then form joint states, half matter and half light. The signature is the vacuum Rabi splitting: a single resonance line splits into two, separated by twice the coupling strength, even when the cavity holds no photons on average.",
        "Atomic cavity QED needs very good mirrors and a carefully delivered atom. The Yale proposal replaced both. The paper “Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation”, by Alexandre Blais, Ren-Shou Huang, Andreas Wallraff, S. M. Girvin and R. J. Schoelkopf, was submitted to arXiv on 7 February 2004 and published in Physical Review A volume 69, article 062320. The atom became a superconducting qubit fabricated on a chip. The mirrors became the ends of a one-dimensional transmission line resonator: a superconducting strip with gaps at each end, which holds standing microwave waves at a few gigahertz.",
        "The Yale RSL profile describes circuit QED as a field Schoelkopf co-created with Michel Devoret and Steve Girvin. Girvin was a co-author of the 2004 proposal; Devoret, a superconducting circuit experimentalist, became a co-author on many of the group’s later papers. The 2024 Comstock Prize citation recognises Schoelkopf and Devoret for “their development and practical application of ‘Circuit QED’”.",
      ],
    },
    {
      heading: "2004: the first strong-coupling experiment",
      paras: [
        "The experimental demonstration came months after the proposal. “Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box”, by A. Wallraff, D. I. Schuster, A. Blais, L. Frunzio, R.-S. Huang, J. Majer, S. Kumar, S. M. Girvin and R. J. Schoelkopf, was posted to arXiv on 13 July 2004 and appeared in Nature later that year.",
        "The resonator was a meandering coplanar waveguide 24 mm long, resonating at 6.04 GHz, with a loaded quality factor of about 10⁴. The qubit was a Cooper pair box with a maximum Josephson energy of 8.0 GHz and a charging energy of 5.2 GHz in frequency units. The chip was cooled below 100 mK.",
        "Why does a strip of metal work as a cavity? A coplanar waveguide confines its field into a gap micrometres wide; the paper puts the mode volume at about 10⁻⁶ cubic wavelengths. Small volume means a large field per photon. The paper estimates the vacuum voltage on the centre conductor, with no photons present, at about 1 µV, and the field at about 0.2 V/m, roughly 100 times that of microwave cavity QED with atoms.",
        "The qubit side helps too: the paper states that the Cooper pair box’s effective dipole moment can be more than 10⁴ times that of an alkali atom in its ground state.",
        "With the qubit tuned into resonance with the resonator, the team measured microwave transmission with a very weak tone. Instead of one peak at 6.04 GHz they saw two, separated by about 11.6 MHz. This is the vacuum Rabi splitting, the hallmark of strong coupling. The paper reports a cavity decay rate κ/2π of 0.8 MHz and a qubit decoherence rate γ/2π of 0.7 MHz. Both are well below the splitting, which was the condition the 2004 proposal had predicted could be met.",
        "The experiment did not show a quantum computer. It established the physical regime: a solid-state qubit and a single microwave photon could exchange energy faster than either decayed.",
      ],
      worked: {
        title: "How strong was the 2004 coupling?",
        steps: [
          "In the strong coupling regime the vacuum Rabi splitting equals 2g, where g is the qubit-photon coupling. The paper reports a splitting of about 11.6 MHz, so g/2π ≈ 11.6 / 2 = 5.8 MHz. (This halving is our step; the paper reports the splitting.)",
          "Compare with losses: κ/2π = 0.8 MHz and γ/2π = 0.7 MHz. The ratios are g/κ ≈ 5.8 / 0.8 ≈ 7.3 and g/γ ≈ 5.8 / 0.7 ≈ 8.3.",
          "Turn rates into times. A rate of κ = 2π × 0.8 MHz corresponds to a photon lifetime of 1/κ ≈ 1 / (5.03 × 10⁶ s⁻¹) ≈ 199 ns, consistent with the paper’s statement that the photon lifetime exceeds 100 ns.",
          "One full exchange of energy between qubit and photon takes about 1 / 11.6 MHz ≈ 86 ns. So within one photon lifetime the energy can swing back and forth about 199 / 86 ≈ 2.3 times.",
        ],
      },
    },
    {
      heading: "Dispersive readout: measuring without absorbing",
      paras: [
        "For computing, the more useful mode is to keep qubit and resonator out of tune. When their frequencies differ by much more than g, they no longer swap energy; instead each shifts the other’s frequency slightly. The resonator frequency depends on whether the qubit is in state 0 or 1, and the qubit frequency depends on how many photons are in the resonator. This is called the dispersive regime.",
        "The shift has a simple approximate size: χ ≈ g²/Δ, where Δ is the detuning between qubit and resonator. To read a qubit, one sends a microwave tone at the resonator frequency and measures the phase or amplitude of what comes out. If the qubit is in 0, the tone sees one resonator frequency; if in 1, a slightly different one. Because the qubit does not absorb the probe photons, the measurement can in principle leave it in the state found, a quantum non-demolition measurement, which the 2004 proposal had named as a main goal.",
        "The weakness of dispersive readout is signal size. The tone carries only a few photons, otherwise it starts to disturb the qubit, so the outgoing microwave signal is extremely faint. Reading it in a single shot needs an amplifier that adds very little noise; Schoelkopf’s CV lists patents with Devoret and others on Josephson-junction amplifiers, including a low-noise directional amplifier. The underlying idea is the one behind the 1998 RF-SET.",
      ],
    },
    {
      heading: "2007: counting photons with a qubit",
      paras: [
        "“Resolving photon number states in a superconducting circuit”, by D. I. Schuster, A. A. Houck, J. A. Schreier, A. Wallraff, J. M. Gambetta, A. Blais, L. Frunzio, B. Johnson, M. H. Devoret, S. M. Girvin and R. J. Schoelkopf, was posted to arXiv on 30 August 2006 and published in Nature in 2007. It entered what the authors called the strong dispersive regime, in which a single photon has a large effect on the qubit without being absorbed.",
        "The numbers were very different from 2004. The resonator was at 5.7 GHz and the Cooper pair box qubit near 6.9 GHz, a detuning of 1.2 GHz. The coupling g/2π was 105 MHz, about 2% of the qubit and resonator frequencies, and almost twenty times larger than in the first experiment. The cavity decay rate κ/2π was 250 kHz and the qubit linewidth γ/2π 1.9 MHz. The experiment ran at 20 mK.",
        "The measured shift of the qubit frequency per photon in the resonator, written 2χ/2π, was about −17 MHz. Because this shift was larger than both the qubit linewidth and the cavity decay rate, each possible photon number produced its own separate line in the qubit’s spectrum. Filling the resonator with a coherent field produced a comb of peaks, one per photon number. The paper reports about ten resolved peaks, with higher-number peaks limited by charge noise.",
        "Comparing coherent and thermal fields with the same mean photon number, about three, the authors showed the peak heights followed the expected statistics. They also estimated that the disturbance caused by each measurement, of order (g/Δ)², was below 1%, which would allow around a hundred repeated non-demolition measurements. The paper contrasts this with about 6% in an earlier Rydberg-atom experiment.",
        "A qubit that can count photons makes a resonator usable as a quantum memory, not only as a readout channel, the direction behind the later bosonic error-correction experiments.",
      ],
      worked: {
        title: "Checking the strong dispersive numbers from the 2007 paper",
        steps: [
          "Dispersive coupling: g/2π = 105 MHz, detuning Δ/2π = 1.2 GHz = 1,200 MHz.",
          "Simple two-level estimate: χ/2π ≈ g²/Δ = 105² / 1,200 = 11,025 / 1,200 ≈ 9.2 MHz, so 2χ/2π ≈ 18.4 MHz. The paper measured about 17 MHz in magnitude and notes that the effective value includes contributions from higher qubit levels, which explains most of the gap.",
          "Can single photons be resolved? The peaks are 17 MHz apart, while the qubit linewidth is 1.9 MHz and the cavity linewidth 0.25 MHz. The spacing is several times the qubit linewidth, so neighbouring peaks do not merge. The paper itself quotes 2χ/γ ≈ 6 and 2χ/κ ≈ 70.",
          "Measurement disturbance: g/Δ = 105 / 1,200 ≈ 0.0875, so (g/Δ)² ≈ 0.0077, or 0.77%. This matches the paper’s statement that it is below 1%.",
        ],
      },
    },
    {
      heading: "The cavity as a bus: two-qubit algorithms in 2009",
      paras: [
        "A processor needs qubits that interact. Schoelkopf’s CV lists a 2007 Nature paper on coupling superconducting qubits via a cavity bus, and by 2009 the group used a bus to run small algorithms.",
        "“Demonstration of Two-Qubit Algorithms with a Superconducting Quantum Processor”, by L. DiCarlo, J. M. Chow, J. M. Gambetta, Lev S. Bishop, B. R. Johnson, D. I. Schuster, J. Majer, A. Blais, L. Frunzio, S. M. Girvin and R. J. Schoelkopf, was posted to arXiv on 11 March 2009 and published in Nature. The device had two transmon qubits coupled through a microwave resonator at 6.902 GHz with κ/2π of 1 MHz, operated at 13 mK.",
        "The transmon is a descendant of the Cooper pair box with a much larger ratio of Josephson energy to charging energy, which makes it far less sensitive to stray charge. In the DiCarlo device the two qubits had E_J/E_C ratios of about 90 and 140, compared with about 1.5 for the 2004 Cooper pair box. Their relaxation times T₁ were 1.3 µs and 0.8 µs.",
        "The two-qubit gate was a controlled-phase gate. A 30 ns flux pulse brought the qubits to a point where two of their combined energy levels nearly crossed, adding a phase to one two-qubit state. The paper reports that the interaction could be switched on and off with a ratio of about two orders of magnitude. With this gate and single-qubit microwave pulses, the team prepared entangled Bell states with fidelities between 0.87 and 0.94 and concurrence up to 94%.",
        "They then ran two textbook algorithms. Grover’s search for one marked item among four, which needs only a single query on a quantum computer, took 104 ns per run and found the right answer with probability around 81%. The Deutsch–Jozsa algorithm, which decides whether a one-bit function is constant or balanced with one query, succeeded with fidelities of 0.85 to 0.95. For comparison, the paper cites a 50% success probability for the best classical algorithms limited to a single oracle call.",
      ],
      table: {
        caption: "Results reported in the 2009 two-qubit processor paper (DiCarlo et al., arXiv:0903.2030)",
        head: ["Quantity", "Reported value"],
        rows: [
          ["Qubits", "2 transmons sharing one resonator bus"],
          ["Bus resonator", "6.902 GHz, κ/2π = 1 MHz"],
          ["T₁ (left, right qubit)", "1.3 µs, 0.8 µs"],
          ["Controlled-phase gate", "30 ns flux pulse"],
          ["Bell state fidelity", "0.87 to 0.94"],
          ["Maximum concurrence", "94%"],
          ["Grover search, one iteration", "104 ns, success about 0.81"],
          ["Deutsch–Jozsa fidelities", "0.85 to 0.95"],
          ["Temperature", "13 mK"],
        ],
      },
    },
    {
      heading: "From coupling to correction: the 2010s at Yale",
      paras: [
        "After the two-qubit algorithms, the list of selected publications in Schoelkopf’s CV traces a steady move from controlling qubits to protecting them. A 2010 Nature paper reports preparation and measurement of three-qubit entanglement, and a 2010 Nature Physics paper describes quantum non-demolition detection of single microwave photons. In 2012 Nature published three-qubit quantum error correction with superconducting circuits.",
        "The CV then shows a change of direction. From 2013 onwards most of the highlighted papers concern information stored not in transmons but in microwave cavities: a 2013 Science paper on Schrödinger cat states with around 100 photons, a 2015 Science paper on confining light to a quantum manifold through engineered two-photon loss, a 2016 Science paper on a cat state living in two separate cavities, and the 2016 Nature paper on extending the lifetime of a quantum bit with error correction.",
        "The reason for the shift is a trade-off between redundancy and quality. A standard error-correcting code built from qubits spreads one logical qubit over many physical qubits, each needing its own wiring, control and readout. A microwave cavity, by contrast, is a harmonic oscillator with many energy levels, so one well-made cavity offers a large space in which to store information redundantly. Its main error is simple: a photon leaks out. If that single error type can be detected and undone, one cavity plus one transmon to control it can do the job of several qubits. This is called hardware-efficient or bosonic error correction.",
      ],
    },
    {
      heading: "2016: a cavity qubit that lasts longer with correction",
      paras: [
        "The key bosonic result was posted to arXiv on 15 February 2016 as “Demonstrating Quantum Error Correction that Extends the Lifetime of Quantum Information”, by Nissim Ofek, Andrei Petrenko, Reinier Heeres, Philip Reinhold, Zaki Leghtas, Brian Vlastakis, Yehan Liu, Luigi Frunzio, S. M. Girvin, Liang Jiang, Mazyar Mirrahimi, M. H. Devoret and R. J. Schoelkopf. It appeared in Nature in 2016.",
        "The information was stored in a cat code. The logical states were built from Schrödinger cat states of the cavity, superpositions of coherent states with a definite photon-number parity. When a photon leaks out, the parity flips, for example from even to odd. Parity can be measured with a transmon without learning anything else about the stored state, so the error is spotted without destroying the information and can be tracked and undone.",
        "The transmon used for measurement had T₁ of about 35 µs and T₂ of about 13 µs. The cavity’s single-photon Fock state relaxed in about 250 µs. The parity measurements had a fidelity of 98.5% and took about a microsecond each, including real-time feedback from fast classical electronics. The team used a mean photon number of about 2 in the cat states.",
        "With correction running, the logical information lasted 320 µs without any post-selection. The paper compares this with three benchmarks: about 20 times longer than the transmon, more than twice as long as the same cat encoding without correction, and about 10% longer than the best uncorrected encoding available in the system, the cavity’s 0 and 1 Fock states. Beating that last benchmark is what researchers call reaching break-even.",
        "The result has clear limits. The gain over the best component was only about 10%. Only photon loss was corrected; other errors, including those from the transmon, were not. It protected a single memory, not a processor. But it showed that active correction can do more good than harm, using very little hardware.",
      ],
      worked: {
        title: "Photon-loss arithmetic for the 2016 cat code",
        steps: [
          "The cavity single-photon lifetime is τ ≈ 250 µs. A cat state with mean photon number n̄ loses photons n̄ times faster, so for n̄ = 2 the mean time between photon jumps is 250 / 2 = 125 µs.",
          "Each parity check takes about 1 µs. That is 1 / 125 ≈ 0.008, or 0.8% of the mean time between jumps, the figure quoted in the paper. Checks are fast compared with the errors they catch.",
          "The waiting time between checks was about 15 to 25 µs. For a 20 µs wait, the chance of at least one photon jump is 1 − exp(−20 / 125) ≈ 1 − 0.852 ≈ 0.148, about 15%. The chance of two jumps, which a single parity check would miss, is much smaller.",
          "Break-even benchmarks: 320 µs is 20 times the transmon figure, which implies a transmon benchmark of 320 / 20 = 16 µs. And 320 µs being 10% longer than the best Fock encoding implies that encoding lasted about 320 / 1.1 ≈ 290 µs.",
        ],
      },
    },
    {
      heading: "Dual-rail qubits and erasure errors",
      paras: [
        "The most recent line of work highlighted in Schoelkopf’s CV is the dual-rail cavity qubit, with a 2023 PNAS paper and a 2024 Nature Physics paper. We opened the arXiv preprint of the second, “Demonstrating a superconducting dual-rail cavity qubit with erasure-detected logical measurements”, which lists 35 authors from Quantum Circuits, Inc. and Yale, with Kevin S. Chou first and Robert J. Schoelkopf last and as corresponding author.",
        "The encoding is simple. Two cavities share exactly one photon. Logical 0 is the photon in the first cavity and none in the second; logical 1 is the reverse. The dominant hardware error, a photon leaking out, does not turn 0 into 1 or 1 into 0. It turns either into the state with no photons at all, which is not a valid codeword. An error that leaves the system visibly outside the code is called an erasure: the computer knows that an error happened and which qubit it hit, even though the information is lost.",
        "Erasures are easier to correct than unknown errors: a code that fixes one unknown error can typically fix two erasures, because the location is known.",
        "The paper reports the error budget. Decay, which becomes erasure, occurs with probability of about 0.2% per microsecond, and more than 99% of decay events are detected as erasures. Phase flips occur at about 0.02% per microsecond, and the paper describes them as six times less frequent than decay. Bit flips between the two codewords were at least 140 times less frequent than decay. The cavities had energy lifetimes of 350 and 592 µs, and single-qubit operations, carried out with a beamsplitter interaction through a nonlinear coupler, had an error per Clifford gate of 8.4 × 10⁻⁴ in randomized benchmarking.",
        "Quantum Circuits has turned this into a product claim. In the January 2026 Yale Ventures article, Schoelkopf is quoted saying, “We believe that no other company has a more powerful qubit with built-in error detection.” That is a company claim, not an independent comparison, and the article does not provide one.",
      ],
    },
    {
      heading: "Coherence across two decades of Yale circuits",
      paras: [
        "In 2004 the Cooper pair box in the first circuit QED experiment had a decoherence rate γ/2π of 0.7 MHz, which corresponds to a coherence time of a few hundred nanoseconds. By 2009 transmons in the two-qubit processor had T₁ around a microsecond. By 2016 the transmon in the cat-code experiment reached 35 µs, while the cavity storing the information had a single-photon lifetime of about 250 µs. In the dual-rail experiment, the transmons had T₁ of 125 and 179 µs and the cavities 350 and 592 µs.",
        "Two patterns stand out. Transmon coherence improved by roughly a factor of a hundred between the 2009 and 2023 papers listed here. And at every stage the cavities outlasted the transmons by a large margin, which helps explain the move to storing information in cavities and using transmons as controllers.",
      ],
      table: {
        caption: "Coherence and loss figures reported in Yale circuit QED papers we opened (each from the named paper)",
        head: ["Year (arXiv)", "Experiment", "Qubit or element", "Reported figure"],
        rows: [
          ["2004", "First circuit QED strong coupling (Wallraff et al.)", "Cooper pair box", "γ/2π = 0.7 MHz; resonator κ/2π = 0.8 MHz"],
          ["2006", "Photon-number resolution (Schuster et al.)", "Cooper pair box", "γ/2π = 1.9 MHz; resonator κ/2π = 250 kHz"],
          ["2009", "Two-qubit algorithms (DiCarlo et al.)", "Transmons", "T₁ = 1.3 and 0.8 µs"],
          ["2016", "Cat-code error correction (Ofek et al.)", "Transmon; cavity", "Transmon T₁ ≈ 35 µs; cavity Fock state ≈ 250 µs; corrected qubit 320 µs"],
          ["2023", "Dual-rail cavity qubit (Chou et al.)", "Transmons; cavities", "Transmon T₁ = 125 and 179 µs; cavity T₁ = 350 and 592 µs"],
        ],
      },
    },
    {
      heading: "Quantum Circuits, Inc.: from lab to company",
      paras: [
        "According to Yale News, Quantum Circuits, Inc. was founded in 2015 by Michel Devoret, Luigi Frunzio and Robert Schoelkopf. In November 2017 the company announced $18 million in venture funding, led by Canaan and Sequoia Capital, with Tribeca Venture Partners, Osage University Partners and Fitzgate Ventures also participating. The same article said that Schoelkopf planned to take a leave of absence from Yale to become the company’s chief executive in January 2018. The 2024 Comstock Prize announcement refers to him as a founding member of this Yale startup.",
        "The 2017 article quotes Schoelkopf: “Quantum computing is a new paradigm, with new rules that allow us to process information in a completely new way.” It lists target applications such as drug design and machine learning; these were stated aims, not demonstrated uses.",
        "On 7 January 2026 Yale Ventures reported that D-Wave, which the article describes as a global leader in quantum computing systems and services, had announced it would acquire Quantum Circuits. The article calls Schoelkopf the company’s co-founder and chief scientist and quotes him on combining Quantum Circuits’ dual-rail gate-model processor with D-Wave’s control and readout systems, saying fault-tolerant error-corrected quantum computing is within reach. The article describes the acquisition as announced; it gives no price and does not report completion, and we did not open a page that does.",
      ],
    },
    {
      heading: "What the work did not show, and where things stand",
      paras: [
        "Circuit QED established a way to couple, read and link superconducting qubits with microwave resonators; the 2024 Comstock citation credits it with letting quantum information travel as microwave signals on wires. The photon-number experiments established that a qubit can resolve and count photons in a resonator. The 2009 processor established that small algorithms can run on such chips. The 2016 experiment established that active correction of one kind of error can push a cavity qubit past break-even.",
        "None of these results showed a large-scale, fault-tolerant quantum computer. The 2009 algorithms used two qubits, with coherence for about ten gates. The 2016 break-even margin was about 10% and only photon loss was corrected. The dual-rail work demonstrates a qubit with a favourable error structure, but a useful machine needs many such qubits, two-qubit gates between them, and an outer error-correcting code running continuously. Those steps were described as goals in the material we opened, not as results.",
        "As of the sources we opened, dated up to January 2026, Schoelkopf remained Sterling Professor and director of the Yale Quantum Institute according to his CV revised in November 2025, and was chief scientist of Quantum Circuits according to the Yale Ventures article. The dual-rail cavity route is one approach to reducing error-correction overhead, and none of the sources we read settles how it compares with the alternatives.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Radio-frequency single-electron transistor",
      year: "1998",
      description:
        "Embedded a single-electron transistor in a 1.7 GHz resonant tank circuit and read its charge from reflected microwave power. The device reached a charge sensitivity of 1.2 × 10⁻⁵ e/√Hz with a bandwidth above 50 MHz, more than two orders of magnitude faster than earlier single-electron devices.",
    },
    {
      title: "Circuit quantum electrodynamics proposal",
      year: "2004",
      description:
        "With Blais, Huang, Wallraff and Girvin, proposed placing superconducting qubits inside on-chip transmission line resonators. The Physical Review A paper predicted strong coupling, suppression of spontaneous emission, non-demolition readout of several qubits and resonator-mediated coupling of qubits centimetres apart. The 2024 Comstock Prize recognised this architecture and its practical use.",
    },
    {
      title: "First strong coupling of a qubit to a single microwave photon",
      year: "2004",
      description:
        "His group observed a vacuum Rabi splitting of about 11.6 MHz between a Cooper pair box and a 6.04 GHz coplanar resonator, with cavity and qubit loss rates of 0.8 and 0.7 MHz. A fabricated circuit had reached the strong coupling regime of cavity QED.",
    },
    {
      title: "Photon-number resolution in the strong dispersive regime",
      year: "2007",
      description:
        "With a coupling of 105 MHz and a 1.2 GHz detuning, the qubit frequency shifted by about 17 MHz per photon, enough to resolve about ten separate photon-number peaks. The work showed that a superconducting qubit could count microwave photons with low disturbance, opening the way to using resonators as quantum memories.",
    },
    {
      title: "Two-qubit algorithms on a superconducting processor",
      year: "2009",
      description:
        "Two transmons coupled through a resonator bus ran Grover’s search and the Deutsch–Jozsa algorithm using a 30 ns controlled-phase gate. Bell-state concurrence reached 94% and algorithm fidelities exceeded 80%.",
    },
    {
      title: "Error correction beyond break-even in a cavity",
      year: "2016",
      description:
        "A cat code stored in a microwave cavity, with repeated parity checks and real-time feedback, kept quantum information for 320 µs without post-selection. That was about 20 times the transmon lifetime and about 10% longer than the best uncorrected encoding in the system, an early demonstration that active correction can extend a qubit’s life.",
    },
    {
      title: "Dual-rail cavity qubit with erasure detection",
      year: "2023–2024",
      description:
        "With Quantum Circuits and Yale colleagues, encoded a qubit in one photon shared between two cavities. Photon loss becomes a detectable erasure, with over 99% of decays flagged, while phase and bit flips are much rarer. Most errors announce themselves.",
    },
  ],
  honors: [
    { year: "2000–2005", name: "David and Lucile Packard Foundation Fellow" },
    { year: "2005", name: "Fellow, American Physical Society" },
    { year: "2007", name: "Fellow, American Association for the Advancement of Science" },
    { year: "2009", name: "APS Joseph F. Keithley Award for Advances in Measurement Science" },
    { year: "2009", name: "Member, Connecticut Academy of Science and Engineering" },
    { year: "2010", name: "Yale Science and Engineering Association Award for Advancement of Basic and Applied Science" },
    { year: "2013", name: "John Stewart Bell Prize (shared with Michel Devoret)" },
    { year: "2014", name: "Fritz London Memorial Prize (shared with Michel Devoret and John Martinis)" },
    { year: "2014", name: "Max Planck Research Prize (Max Planck Forschungspreis)" },
    { year: "2015", name: "Elected to the National Academy of Sciences" },
    { year: "2016", name: "Elected to the American Academy of Arts and Sciences" },
    { year: "2017", name: "Connecticut Medal of Science" },
    { year: "2024", name: "Comstock Prize in Physics, National Academy of Sciences (shared with Michel Devoret)" },
  ],
  publications: [
    {
      title: "The Radio-Frequency Single-Electron Transistor (RF-SET): A Fast and Ultrasensitive Electrometer",
      year: "1998",
      venue: "Science 280, 1238–1241",
      url: "https://proberlab.yale.edu/sites/default/files/rfsetscience.pdf",
    },
    {
      title: "Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation",
      year: "2004",
      venue: "Physical Review A 69, 062320",
      url: "https://arxiv.org/abs/cond-mat/0402216",
    },
    {
      title: "Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box",
      year: "2004",
      venue: "Nature (DOI 10.1038/nature02851)",
      url: "https://arxiv.org/abs/cond-mat/0407325",
    },
    {
      title: "Resolving photon number states in a superconducting circuit",
      year: "2007",
      venue: "Nature (DOI 10.1038/nature05461)",
      url: "https://arxiv.org/abs/cond-mat/0608693",
    },
    {
      title: "Demonstration of Two-Qubit Algorithms with a Superconducting Quantum Processor",
      year: "2009",
      venue: "Nature (DOI 10.1038/nature08121)",
      url: "https://arxiv.org/abs/0903.2030v2",
    },
    {
      title: "Demonstrating Quantum Error Correction that Extends the Lifetime of Quantum Information",
      year: "2016",
      venue: "arXiv:1602.04768; published in Nature in 2016 as “Extending the lifetime of a quantum bit with error correction in superconducting circuits”",
      url: "https://www.arxiv.org/abs/1602.04768",
    },
    {
      title: "Demonstrating a superconducting dual-rail cavity qubit with erasure-detected logical measurements",
      year: "2024",
      venue: "arXiv:2307.03169; Nature Physics (2024)",
      url: "https://arxiv.org/pdf/2307.03169",
    },
  ],
  legacy: [
    "The clearest legacy is architectural. Coupling superconducting qubits to on-chip microwave resonators for readout and for linking qubits, the arrangement proposed in the 2004 Blais, Huang, Wallraff, Girvin and Schoelkopf paper, is the core of circuit QED, which the Comstock announcement says has enabled growing applications in quantum computing and sensing. The National Academy of Sciences recognised this in 2024 when it gave Schoelkopf and Devoret the Comstock Prize for the development and practical application of circuit QED.",
    "A second legacy is a habit of measurement. From the 1998 RF-SET to dispersive qubit readout, Schoelkopf’s work repeatedly turned a faint quantum signal into a change in a microwave wave that standard amplifiers could handle. His 2009 APS Keithley Award, given for advances in measurement science, recognised this side of the work.",
    "A third is the bosonic route to error correction. The 2016 cat-code experiment showed that one cavity and one transmon could reach break-even, and the dual-rail qubit extends the idea by turning the main error into a flagged erasure. Whether these hardware-efficient encodings scale better than large arrays of transmons is still being tested, but they are now an established branch of the field.",
  ],
  misconceptions: [
    {
      myth: "Circuit QED is a type of qubit.",
      fact: "Circuit QED is an architecture, not a qubit. It describes how qubits are coupled to microwave resonators on a chip so that they can be read out and linked. The 2004 experiment used a Cooper pair box qubit and the 2009 processor used transmons, but both sat inside the same circuit QED arrangement.",
    },
    {
      myth: "Schoelkopf invented circuit QED alone.",
      fact: "The 2004 proposal had five authors: Blais, Huang, Wallraff, Girvin and Schoelkopf. The first experiment had nine. Yale’s RSL profile describes circuit QED as a field he co-created with Michel Devoret and Steve Girvin, and the 2024 Comstock Prize was shared with Devoret.",
    },
    {
      myth: "The 2016 experiment produced a fault-tolerant quantum computer.",
      fact: "It protected a single stored qubit against one kind of error, photon loss, and beat the best uncorrected encoding by about 10%. It did not perform logical gates between corrected qubits, and other error sources were not corrected. Its importance was showing that correction can yield a net gain, not that a full machine was built.",
    },
    {
      myth: "An erasure qubit has no errors.",
      fact: "In the dual-rail experiment, decay still occurred at about 0.2% per microsecond. The difference is that over 99% of those decays were detected and flagged. Phase flips and rare bit flips still happen without a flag, and an outer error-correcting code is still needed to protect a computation.",
    },
  ],
  faq: [
    {
      q: "What is Robert Schoelkopf known for?",
      a: "He is best known as a co-creator of circuit quantum electrodynamics, the architecture in which superconducting qubits are coupled to microwave resonators on a chip. With Blais, Huang, Wallraff and Girvin he proposed it in 2004, and his Yale laboratory demonstrated strong coupling of a single photon to a superconducting qubit the same year. His group later resolved individual photons with a qubit, ran two-qubit algorithms, and built cavity-based qubits protected by error correction.",
    },
    {
      q: "What is circuit QED in simple terms?",
      a: "It is a way to put an artificial atom and a box of light on the same chip. The atom is a superconducting qubit; the box is a microwave resonator, a superconducting line that traps standing waves at a few gigahertz. Because the resonator squeezes the field into a tiny volume and the qubit has a large dipole, they interact strongly. The resonator can then be used to read the qubit without absorbing its energy and to connect qubits to each other.",
    },
    {
      q: "Where did Schoelkopf study and work?",
      a: "His CV lists an A.B. in physics from Princeton in 1986, two years as an electrical and cryogenic engineer at NASA’s Goddard Space Flight Center from 1986 to 1988, and a PhD in physics from Caltech in 1995. He joined Yale’s applied physics department in January 1995 and became assistant professor in 1998, full professor in 2003 and Sterling Professor in 2013. He has directed the Yale Quantum Institute since 2014.",
    },
    {
      q: "What nationality is Robert Schoelkopf?",
      a: "His Yale CV, revised in November 2025, lists him as a U.S. citizen. None of the pages we opened state his date or place of birth, so we do not give them. His whole recorded career took place in the United States, at Princeton, NASA Goddard, Caltech and Yale, apart from a visiting professorship at the University of New South Wales in Australia in 2008.",
    },
    {
      q: "What was the RF-SET and why does it matter?",
      a: "The radio-frequency single-electron transistor, published in Science in 1998, is a charge sensor read out with microwaves. A single-electron transistor sits at the end of a 1.7 GHz resonant circuit, and changes in charge alter how much microwave power is reflected. It reached a sensitivity of 1.2 × 10⁻⁵ electron charges per root hertz with tens of megahertz of bandwidth. The same idea, a quantum device read through a resonator, later underpinned dispersive qubit readout.",
    },
    {
      q: "What is break-even in quantum error correction?",
      a: "Break-even is the point where an error-corrected logical qubit survives longer than the best uncorrected element in the same system. In the 2016 Yale experiment, the corrected cat-code qubit lasted 320 µs, about 10% longer than the cavity’s best uncorrected encoding and about 20 times longer than the transmon. Passing break-even shows that correction is doing more good than harm, though a large margin is needed for useful computation.",
    },
    {
      q: "What is a dual-rail cavity qubit?",
      a: "It stores one qubit as a single photon shared between two microwave cavities: photon in the first cavity means 0, photon in the second means 1. If the photon leaks out, the system ends up with no photons, which is not a valid state, so the error is detectable. In the 2023 preprint, over 99% of such decays were flagged, while phase flips were several times rarer and bit flips at least 140 times rarer.",
    },
    {
      q: "What is Quantum Circuits, Inc.?",
      a: "It is a company founded in 2015 by Michel Devoret, Luigi Frunzio and Robert Schoelkopf, according to Yale News. It raised $18 million in 2017, led by Canaan and Sequoia Capital, to build error-corrected quantum computers based on Yale’s superconducting-circuit research. Its approach centres on dual-rail cavity qubits. In January 2026 Yale Ventures reported that D-Wave had announced plans to acquire it, with Schoelkopf described as co-founder and chief scientist.",
    },
  ],
  famousQuote: {
    text: "Quantum computing is a new paradigm, with new rules that allow us to process information in a completely new way.",
    source: "Robert Schoelkopf, quoted in Yale News, 14 November 2017",
  },
  related: [
    { label: "Superconducting qubit", href: "/dictionary/superconducting-qubit" },
    { label: "Transmon", href: "/dictionary/transmon" },
    { label: "Dispersive readout", href: "/dictionary/dispersive-readout" },
    { label: "Readout resonator", href: "/dictionary/readout-resonator" },
    { label: "Quantum non-demolition measurement", href: "/dictionary/quantum-non-demolition-measurement" },
    { label: "Cat qubit", href: "/dictionary/cat-qubit" },
    { label: "Bosonic code", href: "/dictionary/bosonic-code" },
    { label: "Erasure error", href: "/dictionary/erasure-error" },
    { label: "Quantum memory break-even", href: "/dictionary/quantum-memory-break-even" },
    { label: "Transmon lab", href: "/transmon-lab" },
  ],
  relatedPeople: ["michel-devoret", "john-martinis", "yasunobu-nakamura", "jay-gambetta", "serge-haroche", "david-wineland"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Robert J. Schoelkopf, curriculum vitae (revised 12 November 2025), Yale RSL",
      url: "https://rsl.yale.edu/sites/default/files/2025-11/RJ%20Schoelkopf-CV-revised-11.12.2025.pdf",
      note: "U.S. citizenship; Princeton A.B. 1986; NASA Goddard 1986–1988; Caltech 1988–1994 and PhD 1995; every Yale position with dates; UNSW visit 2008; full honours list with years; selected publications list. No birth date or place is given.",
    },
    {
      title: "Rob Schoelkopf, profile, Robert Schoelkopf Lab (Yale)",
      url: "https://rsl.yale.edu/profile/rob-schoelkopf",
      note: "Joined Yale as a postdoc in 1995, faculty 1998, full professor 2003; circuit QED co-created with Devoret and Girvin; Keithley 2009, Bell Prize 2013 with Devoret, Fritz London 2014 with Devoret and Martinis, NAS 2015.",
    },
    {
      title: "Devoret, Schoelkopf awarded Comstock Prize in Physics for quantum advances (Yale News, 22 January 2024)",
      url: "https://news.yale.edu/2024/01/22/devoret-schoelkopf-awarded-comstock-prize-physics-quantum-advances?page=1",
      note: "Comstock Prize citation wording on circuit QED, prize frequency and amount, Schoelkopf’s titles, National Quantum Initiative Advisory Committee membership and founding-member role in Quantum Circuits.",
    },
    {
      title: "Quantum computing startup inspired by Yale expertise announces new funding (Yale News, 14 November 2017)",
      url: "https://news.yale.edu/2017/11/14/quantum-computing-startup-inspired-yale-expertise-announces-new-funding",
      note: "Quantum Circuits founded 2015 by Devoret, Frunzio and Schoelkopf; $18 million round led by Canaan and Sequoia; plan for Schoelkopf to become CEO in January 2018; the quote used on this page.",
    },
    {
      title: "Yale spinout Quantum Circuits to be acquired by D-Wave (Yale Ventures, 7 January 2026)",
      url: "https://ventures.yale.edu/news/yale-spinout-quantum-circuits-be-acquired-d-wave-expanding-quantum-rd-new-haven",
      note: "Announced acquisition of Quantum Circuits by D-Wave; Schoelkopf named co-founder and chief scientist; his quoted claim about built-in error detection. No price or completion reported.",
    },
    {
      title: "Schoelkopf et al., The Radio-Frequency Single-Electron Transistor (RF-SET), Science 280 (1998), PDF hosted by the Prober lab, Yale",
      url: "https://proberlab.yale.edu/sites/default/files/rfsetscience.pdf",
      note: "Full text: authors, 22 May 1998 date, 27 nH and 0.33 pF tank, 1.7 GHz carrier, 1.2 × 10⁻⁵ e/√Hz sensitivity, bandwidth above 50 MHz, 45 mK, FET comparison of about 10⁻² e/√Hz.",
    },
    {
      title: "Blais, Huang, Wallraff, Girvin and Schoelkopf, Cavity QED for superconducting electrical circuits (arXiv:cond-mat/0402216)",
      url: "https://arxiv.org/abs/cond-mat/0402216",
      note: "Abstract page: authors, submission on 7 February 2004, Phys. Rev. A 69, 062320, and the architecture’s predicted features (strong coupling, inhibited emission, QND readout, centimetre-scale coupling).",
    },
    {
      title: "Wallraff et al., Circuit QED: Coherent coupling of a single photon to a Cooper pair box (arXiv:cond-mat/0407325)",
      url: "https://arxiv.org/abs/cond-mat/0407325",
      note: "Abstract page and full text: authors, 13 July 2004, 24 mm resonator at 6.04 GHz, Q about 10⁴, κ/2π 0.8 MHz, γ/2π 0.7 MHz, 11.6 MHz vacuum Rabi splitting, 1 µV vacuum voltage, dipole comparisons.",
    },
    {
      title: "Schuster et al., Resolving photon number states in a superconducting circuit (arXiv:cond-mat/0608693)",
      url: "https://arxiv.org/abs/cond-mat/0608693",
      note: "Abstract page and full text: authors, 30 August 2006, g/2π 105 MHz, Δ/2π 1.2 GHz, 2χ/2π about −17 MHz, κ and γ, about ten resolved peaks, 20 mK, demolition below 1%.",
    },
    {
      title: "DiCarlo et al., Demonstration of two-qubit algorithms with a superconducting quantum processor (arXiv:0903.2030)",
      url: "https://arxiv.org/abs/0903.2030v2",
      note: "Abstract page and full text: authors, 11 March 2009, 6.902 GHz bus, E_J and E_C values, T₁ figures, 30 ns c-Phase gate, Bell fidelities and concurrence, Grover and Deutsch–Jozsa results, 13 mK.",
    },
    {
      title: "Ofek et al., Demonstrating quantum error correction that extends the lifetime of quantum information (arXiv:1602.04768)",
      url: "https://www.arxiv.org/abs/1602.04768",
      note: "Abstract page and ar5iv full text: authors, 15 February 2016, 320 µs corrected lifetime, comparisons with transmon and Fock encoding, transmon T₁ and T₂, cavity 250 µs, 98.5% syndrome fidelity, timing.",
    },
    {
      title: "Chou et al., Demonstrating a superconducting dual-rail cavity qubit with erasure-detected logical measurements (arXiv:2307.03169)",
      url: "https://arxiv.org/pdf/2307.03169",
      note: "Full text: 35 authors with Schoelkopf last, Quantum Circuits and Yale affiliations, codewords, 0.2% per µs decay, over 99% erasure detection, phase and bit-flip rates, cavity and transmon T₁, 8.4 × 10⁻⁴ error per Clifford.",
    },
  ],
};
