import type { Lesson } from "../lessonTypes";
import { p, h3, ol, math, example, callout, table, check, circuit, g } from "../lessonBuild";

export const whatIsQmLesson: Lesson = {
  slug: "what-is-quantum-mechanics",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "What Is Quantum Mechanics?",
  seoTitle: "What Is Quantum Mechanics? The Rules, the Experiments Behind Them and Worked Numbers",
  description:
    "What quantum mechanics is and how it works: the scale set by Planck’s constant, the experiments that forced the theory (with prize citations from the Nobel pages), and the rules for states, observables, measurement, composition and dynamics, each worked with numbers, run code and qubit circuits.",
  intro: [
    "Quantum mechanics is a set of rules for describing a physical system and predicting what measurements on it will show. It says how to write down the state of a system, how that state changes in time, how to combine systems, and how to turn a state into the probabilities of measurement results. The rules apply in principle to everything, but their consequences are only conspicuous when the numbers involved are comparable to one small constant, Planck’s constant h.",
    "This lesson is a map of the subject. It shows, with computed numbers, where that constant starts to matter; it tells the story of how the theory was forced on physicists, using the prize citations and short summaries on the Nobel Prize pages; and it then states the rules themselves, following the Stanford Encyclopedia of Philosophy’s presentation, and works each one on a qubit with exact arithmetic, a short NumPy or Qiskit listing, or a circuit you can run on this page.",
    "This is the first lesson of the Quantum Physics Foundations level and needs only school algebra and a little comfort with vectors. Where another Level 8 lesson covers a topic in depth, such as the photoelectric effect, atomic spectra or the particle in a box, this lesson gives a short summary and a link, and spends its space on the structure of the theory as a whole.",
  ],
  youWillLearn: [
    "How to judge, with one division, whether quantum effects matter for an object: compare its de Broglie wavelength with the size of an atom.",
    "Why the ratio hf/k_BT decides whether a mode of light or a circuit behaves quantum mechanically, with numbers for visible light and microwave qubits.",
    "The sequence of experiments and ideas that forced the theory, dated from the Nobel Prize pages.",
    "The five rules of quantum mechanics: states, observables, Born’s rule with state update, composition by tensor products, and unitary dynamics.",
    "Why amplitudes interfere while probabilities do not, shown on a one-qubit circuit.",
    "Why measuring one quantity can disturb another, using non-commuting matrices.",
    "How a two-state system evolves in time, and how energy levels come out of a wave equation, checked by run code.",
    "What the theory does not say, and how its rules become quantum computing.",
  ],
  prerequisites: [],
  next: [
    { slug: "the-wavefunction-and-the-born-rule", title: "The Wavefunction and the Born Rule" },
    { slug: "the-schrodinger-equation", title: "The Schrödinger Equation" },
    { slug: "blackbody-radiation-and-the-photoelectric-effect", title: "Blackbody Radiation and the Photoelectric Effect" },
    { slug: "wave-particle-duality-double-slit", title: "Waves, Particles and the Double-Slit Experiment" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "Explanations, worked examples and numbers in this lesson were written and computed for this site with NumPy 2.5.3 (SciPy 1.18.1 for the Airy-function check, Qiskit 2.6.3 for one listing); the circuit widgets are QuantumAtlas simulations. Physical constants are the CODATA 2022 values on NIST’s table. Each reference below was opened on 23 December 2026, and its note says what was checked on that page. Historical dates and prize citations come only from the opened Nobel Prize pages. The lesson reports no hardware figures; illustrative numbers chosen for the examples are labelled as illustrations.",
  sections: [
    {
      id: "what",
      heading: "What quantum mechanics is",
      blocks: [
        p("A physical theory has to say three things: what the state of a system is, how the state changes, and how the state connects to what we observe. Classical mechanics answers with positions and velocities, Newton’s laws, and the assumption that every quantity has a definite value which a careful measurement simply reads off. Quantum mechanics answers differently. The state is a vector of complex numbers called amplitudes. It changes by a linear, reversible rule. And the connection to observation is statistical: the state gives the probability of each possible result, not the result itself."),
        p("The Stanford Encyclopedia of Philosophy entry on quantum mechanics, which this lesson follows for the rules, describes the theory’s predictive record as “spectacularly successful”. The same entry is equally clear that the theory gives no satisfactory account, in its own terms, of which interactions count as measurements. Both halves of that verdict matter. The rules are not in doubt as a way of calculating; what they say about reality is still argued over, and the lesson on interpretations takes that up."),
        p("The word “quantum” means a discrete amount: some quantities, such as the energy exchanged between light and matter, come in indivisible steps. The size of those steps, fixed by Planck’s constant, decides where quantum behaviour is visible, and the next two sections make that numerical."),
      ],
    },
    {
      id: "scale",
      heading: "Where h matters: wavelengths of matter",
      blocks: [
        p("Planck’s constant is h = 6.62607015 × 10⁻³⁴ J s, exact by definition in the SI, as NIST’s CODATA table marks it. The quickest way to see what that tiny number means is the de Broglie relation λ = h/p, which assigns a wavelength to any object with momentum p = mv. Wave effects such as diffraction and interference become noticeable when λ is comparable to the structures the object meets. Inside matter the natural ruler is the Bohr radius, a₀ = 5.29177 × 10⁻¹¹ m (CODATA 2022), the length scale of the hydrogen atom."),
        math([
          "import numpy as np",
          "h, u, me, mp = 6.62607015e-34, 1.66053906892e-27, 9.1093837139e-31, 1.67262192595e-27",
          "a0 = 5.29177210544e-11              # Bohr radius, m (CODATA 2022)",
          "objects = [('electron', me, 1e6), ('proton', mp, 1e3),",
          "           ('1,000 u molecule', 1000 * u, 1e3),",
          "           ('1 microgram grain', 1e-9, 1e-3), ('0.145 kg ball', 0.145, 40.0)]",
          "for name, m, v in objects:",
          "    lam = h / (m * v)               # de Broglie wavelength",
          "    print(f'{name:18s} {lam:.3e} m  {lam / a0:.3e} a0')",
          "",
          "# output:",
          "# electron           7.274e-10 m  1.375e+01 a0",
          "# proton             3.961e-10 m  7.486e+00 a0",
          "# 1,000 u molecule   3.990e-13 m  7.541e-03 a0",
          "# 1 microgram grain  6.626e-22 m  1.252e-11 a0",
          "# 0.145 kg ball      1.142e-34 m  2.159e-24 a0",
        ], "Run on 23 December 2026 with Python 3 and NumPy 2.5.3. Masses are CODATA 2022 values from NIST; the speeds are illustrations. The output lines are what the run printed."),
        table(
          ["Object (illustrative speed)", "Mass", "λ = h/(mv)", "λ in Bohr radii"],
          [
            ["Electron at 1,000 km/s", "9.109 × 10⁻³¹ kg", "0.727 nm", "13.7"],
            ["Proton at 1 km/s", "1.673 × 10⁻²⁷ kg", "0.396 nm", "7.5"],
            ["Molecule of 1,000 u at 1 km/s", "1.661 × 10⁻²⁴ kg", "3.99 × 10⁻¹³ m", "0.0075"],
            ["Grain of 1 µg at 1 mm/s", "10⁻⁹ kg", "6.6 × 10⁻²² m", "1.3 × 10⁻¹¹"],
            ["Ball of 0.145 kg at 40 m/s", "0.145 kg", "1.1 × 10⁻³⁴ m", "2.2 × 10⁻²⁴"],
          ],
          "From the listing above. The speeds are my illustrations; the masses of the electron and proton and the atomic mass constant u are CODATA 2022 values."
        ),
        p("The electron and the proton have wavelengths several times larger than an atom, so inside matter they cannot be treated as tiny billiard balls; their wave behaviour is what Schrödinger’s 1926 equation, as his Nobel page puts it, used to calculate the energy levels of electrons in atoms. A molecule of 1,000 u at the proton’s speed has a wavelength a thousand times shorter, already far below atomic size; whether such heavy objects still interfere is a question for the double-slit and decoherence lessons. A slow microgram grain has a wavelength about 10⁻¹¹ of an atom, and a thrown ball 10⁻²⁴ of one. No grating could resolve that. This, and not any change in the rules, is why everyday objects look classical."),
        callout("One division to remember", "If λ = h/(mv) is not tiny compared with the distances the object explores, expect quantum behaviour. Mass enters in the denominator, which is why electrons in atoms are quantum objects and cars are not."),
      ],
    },
    {
      id: "energy-scale",
      heading: "Where h matters: energy steps against heat",
      blocks: [
        p("The second place h shows up is in energy. Light of frequency f is exchanged in steps of E = hf. With NIST’s exact values of h, c and the electronvolt, hc = 1239.84 eV nm, so a photon of λ nanometres carries 1239.84/λ eV. Visible photons carry 1.8 to 3.1 eV, the size of the gap between hydrogen’s n = 3 and n = 2 levels computed later (1.89 eV). The blackbody lesson builds this into a full account; the question here is narrower: when is the step hf large enough to matter?"),
        p("The answer comes from comparing hf with the typical thermal energy k_BT, where k_B = 1.380649 × 10⁻²³ J/K is exact in the SI. The ratio x = hf/(k_BT) decides almost everything. In thermal equilibrium the average number of quanta in a mode of frequency f is n̄ = 1/(eˣ − 1). When x is large, n̄ is essentially zero and the mode sits in its lowest state; when x is small, n̄ ≈ 1/x is large and the steps blur into a classical continuum."),
        table(
          ["Mode", "Temperature", "x = hf/(k_BT)", "Mean quanta n̄ = 1/(eˣ − 1)"],
          [
            ["Green light, 550 nm (f = 5.45 × 10¹⁴ Hz)", "300 K", "87.2", "1.3 × 10⁻³⁸"],
            ["Radio wave, 1 GHz", "300 K", "0.00016", "6,250"],
            ["Microwave, 1 GHz", "20 mK", "2.40", "0.0998"],
            ["Microwave, 10 GHz", "20 mK", "24.0", "3.8 × 10⁻¹¹"],
          ],
          "Computed with CODATA 2022 exact h, c and k_B. The frequencies and temperatures are illustrations chosen to span the range."
        ),
        p("Three things follow. At room temperature k_BT is 0.02585 eV, about a hundred times less than a visible photon, so a visible-light mode is in its lowest state even on a warm bench. A 1 GHz radio mode at room temperature holds thousands of quanta, so radio engineering can ignore quantisation. And a circuit whose energy step is a few gigahertz sits reliably in its lowest state only at tens of millikelvin: at 20 mK, k_BT is 1.72 µeV, while one quantum at 10 GHz is 41.4 µeV. The lessons on superconducting qubits and on cryogenics describe how hardware meets that requirement."),
        example(
          "Why a laser beam looks smooth",
          "Take an illustrative 1 mW red beam at 633 nm. Each photon carries hc/λ = 3.14 × 10⁻¹⁹ J, or 1.96 eV.",
          "Photons per second: 10⁻³ J/s ÷ 3.14 × 10⁻¹⁹ J = 3.19 × 10¹⁵.",
          "If photon arrivals are random, the count in a second fluctuates by about its square root, a relative size of 1/√(3.19 × 10¹⁵) = 1.8 × 10⁻⁸.",
          "So the graininess of light is real but hidden by enormous numbers. It becomes visible only when a detector is sensitive enough to register photons one at a time."
        ),
      ],
    },
    {
      id: "history",
      heading: "How the theory was forced on physicists",
      blocks: [
        p("Quantum mechanics was not proposed as a bold idea and then tested. It was assembled between 1900 and 1927, by the dates on the Nobel pages, because experiments kept refusing classical explanations. The Nobel Prize pages give a compact, checkable record of that assembly, with each prize’s official citation and a short account of the work. The table lists the steps this lesson relies on; the years in the second column are the ones those pages give for the work itself."),
        table(
          ["Laureate (prize year)", "Work, as dated on the Nobel page", "Official citation (excerpt)"],
          [
            ["Max Planck (1918, received 1919)", "1900: blackbody radiation explained by quanta of energy set by a new constant", "“his discovery of energy quanta”"],
            ["Albert Einstein (1921, received 1922)", "1905 and later: light comes in quanta; a photon needs a minimum frequency to free an electron", "“especially for his discovery of the law of the photoelectric effect”"],
            ["Niels Bohr (1922)", "Electrons jump between fixed orbits, emitting and absorbing fixed wavelengths (described on the Heisenberg page)", "“the structure of atoms and of the radiation emanating from them”"],
            ["Louis de Broglie (1929)", "1924: particles such as electrons can be described as waves", "“his discovery of the wave nature of electrons”"],
            ["Werner Heisenberg (1932, received 1933)", "1925: a quantum mechanics based on matrices; 1927: the uncertainty relation", "“for the creation of quantum mechanics”"],
            ["Erwin Schrödinger (1933, shared)", "1926: a wave equation that accurately calculated the energy levels of electrons in atoms", "“new productive forms of atomic theory”"],
            ["Clinton Davisson (1937, shared)", "1927: Davisson and G. P. Thomson independently showed electron diffraction; a nickel crystal gave diffraction patterns", "“the diffraction of electrons by crystals”"],
            ["Max Born (1954, shared)", "After Heisenberg’s work around 1925: showed the wave equation gives statistical predictions", "“his statistical interpretation of the wavefunction”"],
          ],
          "Dates, receipt years and citations as shown on the Nobel Prize facts and summary pages listed in the references, opened 23 December 2026. Citations are shortened; the full wording is on each page."
        ),
        p("The pages also say why each step was needed. Planck’s page explains that the physics of the day predicted infinite radiation at high frequencies from a heated black body. Einstein’s page notes that the photoelectric effect needs light above a certain frequency, while theory said intensity should count. The Heisenberg and Schrödinger pages both say Bohr’s atom described hydrogen well but needed development for more complicated atoms, the gap the 1925 and 1926 theories filled. Born’s page adds the last ingredient: the wave equation predicts statistics, not exact values. Quantised energy came first, matter waves next, and the full theory of vectors, operators and probabilities last; the rules below contain the earlier steps as special cases."),
      ],
    },
    {
      id: "clues",
      heading: "Three clues in numbers",
      blocks: [
        p("Each of the historical clues can be reduced to a two-line calculation. The deep versions are in their own lessons; the short versions below show the pattern that all of them share: a single constant, h, sets a discrete step, and the step is visible because the system is small."),
        example(
          "Clue 1: a threshold set by colour (photoelectric effect)",
          "Energy bookkeeping: a photon brings hf; the metal demands a minimum energy φ to release an electron; whatever is left can appear as the electron’s kinetic energy, so K_max = hf − φ.",
          "With an illustrative φ = 2.00 eV, the threshold wavelength is 1239.84/2.00 = 620 nm.",
          "Light at 400 nm brings 3.10 eV, so K_max = 1.10 eV. Light at 650 nm brings 1.91 eV, below φ, and frees nothing however bright it is.",
          "This is the frequency threshold that Einstein’s Nobel page describes. Blackbody Radiation and the Photoelectric Effect works through the real experiments and the straight-line test of K_max against frequency."
        ),
        example(
          "Clue 2: sharp spectral lines (atoms)",
          "Bound electrons in hydrogen have energies Eₙ = −R∞hc/n², where R∞hc = 13.605693 eV is the Rydberg energy in NIST’s CODATA table (this ignores a small correction for the proton’s finite mass).",
          "A drop from n = 3 to n = 2 releases 13.605693 × (1/4 − 1/9) = 1.8897 eV.",
          "The photon’s wavelength is 1239.84/1.8897 = 656.1 nm, a red line.",
          "Including the proton’s mass through the reduced mass, using NIST’s electron and proton masses, moves it to 656.5 nm. Atomic Spectra and The Hydrogen Atom compare such numbers with measured lines."
        ),
        example(
          "Clue 3: electrons diffract (matter waves)",
          "An electron accelerated through an illustrative 54 V gains kinetic energy eV, so p = √(2m_e eV).",
          "λ = h/p = h/√(2 × 9.1094 × 10⁻³¹ kg × 1.6022 × 10⁻¹⁹ C × 54 V) = 0.167 nm.",
          "That is about three Bohr radii, comparable to the spacing of atoms in a crystal, so a crystal acts as a diffraction grating for such electrons.",
          "The Nobel page for the 1937 prize records exactly this kind of result: an electron beam passing through a nickel crystal produced diffraction patterns."
        ),
        p("A fourth clue, the stability of atoms and the existence of a lowest energy, appears in every confined system. The simplest model is a particle between two hard walls, where fitting a whole number of half-wavelengths gives Eₙ = n²h²/(8mL²); for an electron in a 1 nm box E₁ = 0.376 eV. Particle in a Box treats that model fully, and the section on energy levels below shows that quantised levels appear with a smooth potential too."),
      ],
    },
    {
      id: "rules",
      heading: "The rules of the theory",
      blocks: [
        p("The Stanford Encyclopedia of Philosophy sets out the formal core of quantum mechanics as a short list of rules: states, physical quantities, composite systems, and dynamics with two parts, smooth evolution and measurement. The wording below is mine; I give Born’s rule its own item because it links the mathematics to the laboratory."),
        ol(
          "States. Each system is associated with a complex vector space with an inner product (a Hilbert space). Every unit vector in it represents a possible pure state. More general states, mixtures, are represented by density operators, which the lesson on density matrices covers.",
          "Observables. Each measurable quantity, such as energy, position or a spin component, is represented by a Hermitian operator. The possible results of measuring it are that operator’s eigenvalues.",
          "Born’s rule and state update. If the state is |ψ⟩ and the quantity has eigenvector |bᵢ⟩ with eigenvalue bᵢ, the probability of obtaining bᵢ is |⟨bᵢ|ψ⟩|². After the measurement the state is the eigenstate that matches the result.",
          "Composition. The space of a composite system is the tensor product of the spaces of its parts. Not every vector in that product space can be written as a product of vectors for the parts; those that cannot are entangled.",
          "Dynamics. Between measurements, the state evolves by the Schrödinger equation, iħ d|ψ⟩/dt = Ĥ|ψ⟩, where Ĥ is the Hermitian operator for energy. The resulting evolution is deterministic, linear and unitary."
        ),
        p("The encyclopedia entry is frank that the third and fifth rules sit uneasily together. Rule five is smooth, reversible and deterministic. Rule three is abrupt and random. If a measuring device is itself a physical system, rule five should apply to it, and a device that interacts with a superposition would then end up in a superposition of displaying different results. Experience shows one result. The entry calls this the measurement problem. Schrödinger’s Cat and the Measurement Problem, Decoherence and the Quantum-to-Classical Transition, and the interpretations lesson are about that tension. For calculation, nobody is in doubt about how to use the rules."),
      ],
    },
    {
      id: "one-qubit",
      heading: "States, observables and Born’s rule on one qubit",
      blocks: [
        p("A qubit is the smallest system on which every rule can be shown: its state space has two dimensions. Physically it can be any system with two levels that can be isolated and controlled; the hardware lessons describe the main candidates, and mathematically they are identical. Take the state |ψ⟩ = 0.6|0⟩ + 0.8|1⟩."),
        example(
          "Working the rules on |ψ⟩ = 0.6|0⟩ + 0.8|1⟩",
          "State: the vector is normalised because 0.6² + 0.8² = 0.36 + 0.64 = 1.",
          "Observable: Z = diag(1, −1) has eigenvectors |0⟩ (eigenvalue +1) and |1⟩ (eigenvalue −1). These are the only results a Z measurement can give.",
          "Born’s rule: P(+1) = |⟨0|ψ⟩|² = 0.36 and P(−1) = |⟨1|ψ⟩|² = 0.64.",
          "Average result: ⟨Z⟩ = ⟨ψ|Z|ψ⟩ = 0.36 × (+1) + 0.64 × (−1) = −0.28. No single shot ever gives −0.28; it is the mean of many ±1 results.",
          "Another observable: X = [[0, 1], [1, 0]] has eigenvectors |±⟩ = (|0⟩ ± |1⟩)/√2. Then ⟨+|ψ⟩ = (0.6 + 0.8)/√2, so P(+) = 1.4²/2 = 0.98 and P(−) = 0.2²/2 = 0.02, and ⟨X⟩ = 2 × 0.6 × 0.8 = 0.96."
        ),
        p("The same state gives a nearly even split for one measurement and an almost certain result for another. That is normal: a quantum state does not assign a value to every quantity in advance, it assigns a probability distribution to each possible measurement. The numbers above are fully determined by the two amplitudes, which is what makes the theory predictive despite being statistical."),
        p("Amplitudes can be complex. The state 0.8|0⟩ + 0.6i|1⟩ gives P(1) = |0.6i|² = 0.36 for a Z measurement, the same as a real 0.6. The factor i is a phase: invisible to Z, but it changes the X statistics, and that sensitivity to phase is the source of interference. The Wavefunction and the Born Rule develops these ideas for a particle on a line."),
      ],
    },
    {
      id: "interference",
      heading: "Amplitudes add, probabilities do not",
      blocks: [
        p("The single feature that most separates quantum from classical probability is that amplitudes, not probabilities, are added when there are several ways for something to happen. Consider a qubit that is split into an equal superposition by a Hadamard gate, given a relative phase φ between its two branches, and then recombined by a second Hadamard. Each branch is like one path through an interferometer."),
        math([
          "H|0⟩ = (|0⟩ + |1⟩)/√2",
          "RZ(φ): |0⟩ → e^(−iφ/2)|0⟩,  |1⟩ → e^(iφ/2)|1⟩",
          "amplitude of |0⟩ at the end = ½ (e^(−iφ/2) + e^(iφ/2)) = cos(φ/2)",
          "P(0) = cos²(φ/2),   P(1) = sin²(φ/2)",
        ], "The two paths each contribute amplitude ½ e^(∓iφ/2) to the final |0⟩; adding them gives cos(φ/2)."),
        p("If the two branches combined like classical probabilities, with each path taken at random half the time and the final Hadamard acting like a fair coin flip, the result would be P(0) = 0.5 whatever the phase. Instead the probability swings from 1 at φ = 0, through 0.75 at φ = π/3 and 0.5 at φ = π/2, to 0 at φ = π. The values at φ = 0 and φ = π are the striking ones: two paths that each lead to a result with nonzero amplitude can cancel completely."),
        circuit({
          title: "Two-path interference with a phase of π/3",
          n: 1,
          cols: [[g.H(0)], [g.RZ(0, Math.PI / 3)], [g.H(0)]],
          shots: 1024,
          predict: "A Hadamard splits the qubit into two branches, RZ(π/3) gives them a relative phase, and a second Hadamard recombines them. A classical coin model predicts 50% zeros. What does the amplitude rule predict?",
          explain: "The amplitude of |0⟩ is cos(π/6) = 0.8660, so P(0) = 0.75 and P(1) = 0.25: about 768 zeros and 256 ones in 1,024 shots, give or take about 14 from shot noise. Change the angle to π and every shot reads 1, because the two paths to 0 cancel exactly. QuantumAtlas simulation.",
        }),
        p("The listing below checks both this circuit and the entangled state of a later section with Qiskit’s exact Statevector class, which computes the amplitudes rather than sampling shots."),
        math([
          "import numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit.quantum_info import Statevector",
          "",
          "def probs(qc):",
          "    return {str(k): round(float(v), 4) for k, v in Statevector(qc).probabilities_dict().items()}",
          "",
          "interf = QuantumCircuit(1)",
          "interf.h(0)",
          "interf.rz(np.pi / 3, 0)             # relative phase between the two paths",
          "interf.h(0)",
          "print(probs(interf))",
          "",
          "bell = QuantumCircuit(2)",
          "bell.h(0)",
          "bell.cx(0, 1)",
          "a = Statevector(bell).data          # amplitudes in order 00, 01, 10, 11",
          "print(probs(bell))",
          "print('a00*a11 - a01*a10 =', np.round(a[0] * a[3] - a[1] * a[2], 4))",
          "",
          "# output:",
          "# {'0': 0.75, '1': 0.25}",
          "# {'00': 0.5, '11': 0.5}",
          "# a00*a11 - a01*a10 = (0.5+0j)",
        ], "Run on 23 December 2026 with Qiskit 2.6.3 and NumPy 2.5.3. The output lines are what the run printed."),
        p("Interference of matter waves is what the electron-diffraction experiments in the 1937 Nobel citation revealed. In quantum algorithms, circuits are designed so that the amplitudes for wrong answers cancel and those for right answers reinforce, as the lessons on interference in circuits and Grover’s algorithm show. The double-slit lesson continues the physics."),
      ],
    },
    {
      id: "measurement",
      heading: "Measurement changes the state",
      blocks: [
        p("Rule three has a second half that classical intuition finds hardest: after a measurement, the state is replaced by the eigenstate matching the result. This makes the order of measurements matter, and the cleanest way to see it is to measure two quantities whose matrices do not commute."),
        example(
          "Measuring Z before X changes the X statistics",
          "Start again with |ψ⟩ = 0.6|0⟩ + 0.8|1⟩. Measured directly, X gives + with probability 0.98, as computed above.",
          "Now measure Z first. With probability 0.36 the result is +1 and the state becomes |0⟩; with probability 0.64 it is −1 and the state becomes |1⟩.",
          "Either way, a following X measurement gives + with probability |⟨+|0⟩|² = |⟨+|1⟩|² = 0.5.",
          "So the probability of + falls from 0.98 to 0.5 just because Z was measured in between. The Z measurement erased the phase relation between the amplitudes that made X nearly certain."
        ),
        math([
          "ZX = [[0, 1], [−1, 0]],   XZ = [[0, −1], [1, 0]]",
          "ZX − XZ = [[0, 2], [−2, 0]] = 2iY,   where Y = [[0, −i], [i, 0]]",
        ], "The commutator of Z and X is not zero, so no state is an eigenvector of both. Checked in NumPy."),
        p("Because ZX − XZ ≠ 0, there is no state in which both Z and X have definite values. If the state is an eigenvector of Z, X is completely uncertain, and the reverse. This is the qubit version of the uncertainty relation that, according to his Nobel page, Heisenberg proposed in 1927 for position and velocity. The Uncertainty Principle lesson derives the general inequality and works it for position and momentum."),
        callout("What the update rule does not say", "Nothing in the rule mentions a human observer. It says what state to use after a result has been obtained. Which interactions count as obtaining a result is the part the encyclopedia entry says the theory does not settle; the decoherence lesson explains much of it, but not all."),
      ],
    },
    {
      id: "composition",
      heading: "Composition: two systems, entanglement and exponential size",
      blocks: [
        p("Two qubits have a four-dimensional state space with basis |00⟩, |01⟩, |10⟩, |11⟩, the tensor product of two two-dimensional spaces. A product state such as (a|0⟩ + b|1⟩) ⊗ (c|0⟩ + d|1⟩) has amplitudes ac, ad, bc, bd, and these always satisfy a₀₀a₁₁ − a₀₁a₁₀ = (ac)(bd) − (ad)(bc) = 0. A state that breaks this test cannot be written as a product. It is entangled: the parts have no states of their own, only the whole does."),
        circuit({
          title: "Making an entangled pair",
          n: 2,
          cols: [[g.H(0)], [g.CX(0, 1)]],
          shots: 1024,
          predict: "A Hadamard on q0 followed by a CNOT from q0 to q1. Which of the four results 00, 01, 10, 11 appear, and how often?",
          explain: "The state is (|00⟩ + |11⟩)/√2, so only 00 and 11 appear, each with probability 0.5: about 512 shots each. The two bits always agree, although each on its own is a fair coin. The product test gives a₀₀a₁₁ − a₀₁a₁₀ = 0.5, not 0, so no assignment of separate states to the two qubits reproduces this. Because 00 and 11 read the same in either bit order, the display order does not matter here. QuantumAtlas simulation.",
        }),
        p("Whether such correlations could come from hidden instructions carried by each qubit has a measurable answer, no, which is Bell’s theorem and has its own lesson. Here the important consequence is size: n qubits need 2ⁿ amplitudes, and a double-precision complex number takes 16 bytes."),
        table(
          ["Qubits n", "Amplitudes 2ⁿ", "Memory at 16 bytes each"],
          [
            ["10", "1,024", "16 KiB"],
            ["20", "1,048,576", "16 MiB"],
            ["30", "1,073,741,824", "16 GiB"],
            ["40", "1.10 × 10¹²", "16 TiB"],
            ["50", "1.13 × 10¹⁵", "16 PiB"],
          ],
          "Computed as 16 × 2ⁿ bytes. Each extra qubit doubles the memory a full state-vector simulation needs."
        ),
        p("This doubling is a direct consequence of the composition rule and nothing else. It is why a full state-vector simulation of many qubits quickly outgrows any classical memory, and why the circuits simulated on this site stay small. The lesson on multi-qubit systems and tensor products works through the bookkeeping."),
      ],
    },
    {
      id: "dynamics",
      heading: "Dynamics: a two-state system in time",
      blocks: [
        p("Rule five says how states change. For a time-independent energy operator Ĥ, the solution of the Schrödinger equation is |ψ(t)⟩ = e^(−iĤt/ħ)|ψ(0)⟩. The practical recipe is to diagonalise Ĥ: its eigenvectors are stationary states, whose probabilities never change, and each one simply picks up a phase e^(−iEt/ħ) set by its energy E. Anything else is a superposition of stationary states, and the changing relative phases between them produce motion."),
        p("A clear small example is a particle that can sit in either of two identical wells, with a coupling Δ that lets it tunnel between them. In the basis (left, right), Ĥ = [[0, −Δ], [−Δ, 0]]. Its eigenvalues are −Δ and +Δ, with stationary states (left ± right)/√2. Start the particle in the left well, which is an equal superposition of the two, and the relative phase between them grows as 2Δt/ħ. Working it through gives P(left) = cos²(Δt/ħ)."),
        math([
          "import numpy as np",
          "D = 1.0                             # coupling, in units where hbar = 1",
          "H = np.array([[0.0, -D], [-D, 0.0]])",
          "w, V = np.linalg.eigh(H)            # energies and stationary states",
          "psi0 = np.array([1.0, 0.0])         # start in the left well",
          "for t in [0, np.pi / 8, np.pi / 4, 3 * np.pi / 8, np.pi / 2]:",
          "    U = V @ np.diag(np.exp(-1j * w * t)) @ V.conj().T",
          "    psi = U @ psi0",
          "    print(f't={t:.4f}  P(left)={abs(psi[0])**2:.4f}  '",
          "          f'cos^2={np.cos(D * t)**2:.4f}  norm={np.linalg.norm(psi):.12f}')",
          "print('energies:', w)",
          "",
          "# output:",
          "# t=0.0000  P(left)=1.0000  cos^2=1.0000  norm=1.000000000000",
          "# t=0.3927  P(left)=0.8536  cos^2=0.8536  norm=1.000000000000",
          "# t=0.7854  P(left)=0.5000  cos^2=0.5000  norm=1.000000000000",
          "# t=1.1781  P(left)=0.1464  cos^2=0.1464  norm=1.000000000000",
          "# t=1.5708  P(left)=0.0000  cos^2=0.0000  norm=1.000000000000",
          "# energies: [-1.  1.]",
        ], "Run on 23 December 2026 with Python 3 and NumPy 2.5.3. Time is in units of ħ/Δ. The output lines are what the run printed."),
        p("The run confirms three statements of rule five. The evolution matrix built from the eigen-decomposition reproduces cos²(Δt/ħ). The norm stays 1 to twelve decimal places, which is what unitarity means: total probability is conserved. And the motion is regular and reversible; nothing random happens until a measurement asks where the particle is."),
        example(
          "Putting in physical units",
          "Choose an illustrative coupling Δ = 1 µeV. NIST gives ħ = 6.582119569 × 10⁻¹⁶ eV s.",
          "The particle is fully in the right well when Δt/ħ = π/2, at t = πħ/(2Δ) = 1.03 ns.",
          "It is back in the left well at t = πħ/Δ = 2.07 ns, and the cycle repeats.",
          "A smaller coupling gives a slower oscillation in direct proportion: at Δ = 1 neV the transfer takes 1.03 µs."
        ),
        p("This is the same two-level motion as a qubit swinging between |0⟩ and |1⟩. The Schrödinger Equation lesson develops the general equation and the qubit versions, precession and Rabi oscillations, including how a Rabi pulse becomes an RX gate."),
      ],
    },
    {
      id: "levels",
      heading: "Energy levels come from the wave equation",
      blocks: [
        p("Why are bound energies discrete at all? Because a confined wave must satisfy conditions at both ends of the region it can explore, and only special energies allow that. The particle in a box shows this with hard walls. To show that the result does not depend on walls, take a smooth V-shaped potential, V(x) = F|x|, in units where ħ, the mass and the force F are all 1. The Schrödinger equation for stationary states is then −½ψ″ + |x|ψ = Eψ."),
        p("This equation has an exact solution. On each side of x = 0 it becomes Airy’s equation, and the solution that dies away at large |x| is the Airy function Ai(2^(1/3)(|x| − E)). States that are odd about x = 0 need ψ(0) = 0, which puts −2^(1/3)E at a zero of Ai; even states need ψ′(0) = 0, a zero of Ai′. The listing compares those exact energies with a brute-force numerical answer: replace the second derivative by a finite difference on a grid of 2,000 points and diagonalise the resulting matrix."),
        math([
          "import numpy as np, scipy",
          "from scipy.special import ai_zeros",
          "N, L = 2000, 12.0                   # grid points on -L..L",
          "x = np.linspace(-L, L, N); dx = x[1] - x[0]",
          "T = (np.diag(np.full(N, 1.0)) - 0.5 * np.diag(np.ones(N - 1), 1)",
          "     - 0.5 * np.diag(np.ones(N - 1), -1)) / dx**2   # -1/2 d2/dx2",
          "E = np.linalg.eigvalsh(T + np.diag(np.abs(x)))[:4]",
          "a, ap, _, _ = ai_zeros(2)",
          "exact = np.sort(np.r_[-ap, -a]) / 2 ** (1 / 3)",
          "print('finite differences:', np.round(E, 5))",
          "print('Airy-function zeros:', np.round(exact, 5))",
          "print('scipy', scipy.__version__)",
          "",
          "# output:",
          "# finite differences: [0.80862 1.85574 2.57807 3.24456]",
          "# Airy-function zeros: [0.80862 1.85576 2.5781  3.24461]",
          "# scipy 1.18.1",
        ], "Run on 23 December 2026 with NumPy 2.5.3 and SciPy 1.18.1. Energies are in units of (ħ²F²/m)^(1/3). The output lines are what the run printed."),
        p("The two methods agree to four or five digits, and the lowest four energies are 0.809, 1.856, 2.578 and 3.245. Three general features are visible. The levels are discrete, with no allowed energy in between. The lowest energy is not zero, because a wave squeezed into a finite region cannot be perfectly still. And the spacing shrinks as the energy rises (1.047, then 0.722, then 0.666), unlike the box, whose spacing grows, and unlike the harmonic oscillator, whose spacing is constant. The shape of the potential sets the pattern of levels; the fact of discreteness comes from confinement alone."),
      ],
    },
    {
      id: "correspondence",
      heading: "When quantum fades into classical",
      blocks: [
        p("A new theory has to reproduce the old one where the old one worked. For hydrogen there is a sharp test. Classically, an orbiting charge radiates at its orbital frequency. Quantum mechanically, light is emitted at the frequency of a jump between levels. For large n these should agree. With Eₙ = −R∞hc/n², the jump from n to n − 1 emits at f = R∞c(1/(n − 1)² − 1/n²), while the classical orbital frequency at level n, obtained from how fast the energy changes with n, is |dEₙ/dn|/h = 2R∞c/n³. Their ratio simplifies to n(2n − 1)/(2(n − 1)²)."),
        table(
          ["Level n", "Emission frequency ÷ orbital frequency"],
          [["2", "3.000"], ["3", "1.875"], ["10", "1.173"], ["100", "1.0152"], ["1,000", "1.0015"]],
          "Computed from the formula above and checked numerically. The ratio tends to 1 roughly as 1 + 3/(2n)."
        ),
        p("At n = 2 the quantum and classical answers differ by a factor of three; at n = 1,000 they agree to 0.15%. Quantum behaviour is conspicuous when quantum numbers are small and systems are isolated and cold; it fades into classical behaviour when quantum numbers are large or when the environment keeps recording the system, the subject of the decoherence lesson."),
      ],
    },
    {
      id: "computing",
      heading: "From the rules to quantum computing",
      blocks: [
        p("Every rule above has a direct counterpart in a quantum computer. Nothing extra is added; a quantum computer is a device engineered to apply the rules on purpose, with many two-level systems, controlled unitary operations and repeated measurements."),
        table(
          ["Rule of quantum mechanics", "What it becomes in quantum computing", "Lesson to read next"],
          [
            ["States are unit vectors", "A register of n qubits is a vector of 2ⁿ amplitudes", "What is a Qubit?"],
            ["Observables are Hermitian matrices", "Measurement in a basis; expectation values of Pauli operators", "Measurement in Other Bases"],
            ["Born’s rule", "Shots, counts and sampling noise", "Measurement Basics"],
            ["Composition by tensor product", "Multi-qubit states, entanglement, exponential simulation cost", "Multi-Qubit Systems and Tensor Products"],
            ["Unitary dynamics", "Gates are unitary matrices; circuits are products of them", "Quantum Gates"],
            ["Measurement disturbs", "Mid-circuit measurement, no-cloning, why errors are hard to check", "The No-Cloning Theorem"],
          ],
          "How the rules map onto the quantum computing lessons."
        ),
        p("The physics of each platform decides which two levels become |0⟩ and |1⟩, how they are driven and how fast they lose coherence; the rules themselves are the same for all of them."),
      ],
    },
    {
      id: "not",
      heading: "What quantum mechanics does not say",
      blocks: [
        table(
          ["Common claim", "What the rules actually say"],
          [
            ["“Particles are in two places at once”", "A particle can be in a superposition of positions. That is a statement about amplitudes, which give probabilities for where it will be found; it is not a statement that two copies exist."],
            ["“Consciousness causes collapse”", "The update rule says what state to use after a result. It does not mention minds. What counts as a measurement is an open question, but nothing in the rules requires an observer’s awareness."],
            ["“Anything can happen”", "The rules give sharp probabilities, and many results have probability exactly zero, like the cancelled path in the interference circuit above."],
            ["“Everything is uncertain, so nothing can be predicted”", "Probabilities are exact and reproducible, and energy levels such as hydrogen’s are predicted to many digits."],
            ["“It only applies to tiny things”", "The rules apply to everything. Large objects look classical because their wavelengths are minute, their quantum numbers are huge and their environments keep recording them."],
          ],
          "Common claims, and the more careful statements the rules support."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Is quantum mechanics a finished theory?"),
        p("By the dates on the Nobel pages, the matrix form (1925), the wave equation (1926) and the uncertainty relation (1927) were all in place within three years, and the rules in this lesson are the ones used in every calculation on this site. What is not finished is the account of measurement and of what the state represents, which the encyclopedia entry describes as open problems."),
        h3("What is Planck’s constant for?"),
        p("It sets the scale: h/(mv) is a particle’s wavelength and hf is the energy of one quantum. Both are small unless the mass is tiny or the frequency high."),
        h3("Why complex numbers?"),
        p("Because interference needs phases. With only positive numbers, adding two paths could never give less than either one alone, and the cancellation in the interference circuit would be impossible."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["A photon has wavelength 500 nm. What is its energy?", "E = 1239.84/500 = 2.48 eV."],
          ["A metal has an illustrative work function of 3.0 eV. What is the threshold wavelength, and what is K_max for 300 nm light?", "Threshold λ = 1239.84/3.0 = 413 nm. At 300 nm the photon brings 1239.84/300 = 4.13 eV, so K_max = 4.13 − 3.0 = 1.13 eV."],
          ["An electron is accelerated through 100 V. What is its de Broglie wavelength?", "p = √(2m_e eV) with m_e = 9.1094 × 10⁻³¹ kg and eV = 1.6022 × 10⁻¹⁷ J gives p = 5.40 × 10⁻²⁴ kg m/s, so λ = h/p = 0.123 nm."],
          ["A hydrogen atom emits a photon of about 2.55 eV in a jump that ends on n = 2. Which level did it start from, and what is the wavelength?", "Try the candidates with Eₙ = −13.605693/n² eV: n = 3 gives 13.605693 × (1/4 − 1/9) = 1.8897 eV, n = 4 gives 13.605693 × (1/4 − 1/16) = 2.5511 eV, n = 5 gives 13.605693 × (1/4 − 1/25) = 2.8572 eV. So the jump is 4 to 2, and λ = 1239.84/2.5511 = 486.0 nm, a blue-green line."],
          ["For |ψ⟩ = 0.8|0⟩ + 0.6i|1⟩, find P(1) for a Z measurement.", "|0.6i|² = 0.36. The factor i is a phase and does not change Z probabilities."],
          ["For |ψ⟩ = 0.6|0⟩ + 0.8|1⟩, compute ⟨Z⟩ and ⟨X⟩.", "⟨Z⟩ = 0.36 − 0.64 = −0.28. ⟨X⟩ = 2 × 0.6 × 0.8 = 0.96."],
          ["In the interference circuit, what angle φ gives P(1) = 0.75?", "P(1) = sin²(φ/2) = 0.75 means sin(φ/2) = √3/2, so φ/2 = π/3 and φ = 2π/3 (about 2.094 rad). A NumPy check of H, RZ(2π/3), H gives P(0) = 0.25, P(1) = 0.75."],
          ["Is the two-qubit state with amplitudes (0.5, 0.5, 0.5, 0.5) on 00, 01, 10, 11 entangled?", "a₀₀a₁₁ − a₀₁a₁₀ = 0.25 − 0.25 = 0, so it passes the product test. It is |+⟩ ⊗ |+⟩, not entangled."],
          ["How much memory does a full state vector of 35 qubits need at 16 bytes per amplitude?", "16 × 2³⁵ bytes = 5.50 × 10¹¹ bytes = 512 GiB."],
          ["In the two-well example with an illustrative Δ = 2 µeV, when is the particle first fully in the right well?", "t = πħ/(2Δ) = π × 6.582 × 10⁻¹⁶ eV s / (2 × 2 × 10⁻⁶ eV) = 0.517 ns, half the 1.03 ns found for Δ = 1 µeV."],
          ["At 20 mK, what is the mean number of thermal quanta in a 5 GHz mode?", "x = hf/(k_BT) = (6.626 × 10⁻³⁴ × 5 × 10⁹)/(1.381 × 10⁻²³ × 0.02) = 12.0, so n̄ = 1/(e¹²·⁰ − 1) = 6.2 × 10⁻⁶. The mode is almost always in its lowest state."],
          ["Why does measuring Z between preparation and an X measurement change the X statistics?", "Z and X do not commute (ZX − XZ = 2iY). The Z measurement leaves the qubit in |0⟩ or |1⟩, each of which gives + and − for X with probability 0.5, so the 0.98 probability of + that the original phases produced is lost."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Mechanics", url: "https://plato.stanford.edu/Entries/qm/", publisher: "Stanford Encyclopedia of Philosophy", note: "Opened 23 December 2026. Checked the formal rules as the entry states them: unit vectors in a Hilbert space as pure states with density operators for mixtures (§3.1), Hermitian operators with eigenvalues as possible results (§3.2), tensor products for composite systems and the remark that not every vector is a product (§3.3), deterministic unitary Schrödinger evolution and collapse with Born’s rule (§3.4), the statement of the measurement problem (§4), and the phrase “spectacularly successful”." },
    { title: "CODATA Internationally recommended 2022 values of the Fundamental Physical Constants (all values, ASCII table)", url: "https://physics.nist.gov/cuu/Constants/Table/allascii.txt", publisher: "NIST", note: "Opened 23 December 2026. Read the 2022 values used here: Planck constant 6.62607015e-34 J/Hz (exact), reduced Planck constant 6.582119569e-16 eV s, speed of light, elementary charge and Boltzmann constant (exact), electron mass 9.1093837139e-31 kg, proton mass 1.67262192595e-27 kg, atomic mass constant 1.66053906892e-27 kg, Bohr radius 5.29177210544e-11 m, and Rydberg constant times hc 13.605693122990 eV." },
    { title: "Max Planck – Facts", url: "https://www.nobelprize.org/prizes/physics/1918/planck/facts/", publisher: "Nobel Prize Outreach", note: "Opened 23 December 2026. Checked the citation (“discovery of energy quanta”), that the 1918 prize was received in 1919, and the work summary: classical physics gave infinite radiation at high frequencies for a heated black body, and in 1900 Planck proposed quanta whose energy is set by a new constant." },
    { title: "Albert Einstein – Facts", url: "https://www.nobelprize.org/prizes/physics/1921/einstein/facts", publisher: "Nobel Prize Outreach", note: "Opened 23 December 2026. Checked the citation (services to theoretical physics, especially the law of the photoelectric effect) and the work summary: light must be above a certain frequency, theory said intensity should be critical, and in 1905 and later Einstein argued that light comes in quanta, a photon needing a minimum frequency to free an electron. The 1921 summary page, also opened, says the prize was received in 1922." },
    { title: "The Nobel Prize in Physics 1922", url: "https://www.nobelprize.org/prizes/physics/1922/summary/", publisher: "Nobel Prize Outreach", note: "Opened 23 December 2026. Checked the citation for Niels Bohr: services in the investigation of the structure of atoms and of the radiation emanating from them. The page gives no description of the work or dates; the description of Bohr’s theory in the text comes from the Heisenberg and Schrödinger pages." },
    { title: "Louis de Broglie – Facts", url: "https://www.nobelprize.org/prizes/physics/1929/broglie/facts/", publisher: "Nobel Prize Outreach", note: "Opened 23 December 2026. Checked the citation (“the wave nature of electrons”) and that in 1924 de Broglie proposed that particles such as electrons can be described as waves, supported by electrons reflected from crystals and passed through thin foils. The page gives no wavelength formula; λ = h/p in the text is the standard relation, used for computation." },
    { title: "Werner Heisenberg – Facts", url: "https://www.nobelprize.org/prizes/physics/1932/heisenberg/facts/", publisher: "Nobel Prize Outreach", note: "Opened 23 December 2026. Checked the citation (“for the creation of quantum mechanics”), receipt in 1933, Bohr’s theory of electrons jumping between fixed orbits with fixed wavelengths that described hydrogen well but needed development, the 1925 matrix formulation, and the 1927 uncertainty relation for position and velocity." },
    { title: "Erwin Schrödinger – Facts", url: "https://www.nobelprize.org/prizes/physics/1933/schrodinger/facts/", publisher: "Nobel Prize Outreach", note: "Opened 23 December 2026. Checked the citation (“new productive forms of atomic theory”), the 1/2 prize share, and that in 1926 Schrödinger formulated a wave equation that accurately calculated the energy levels of electrons in atoms." },
    { title: "Clinton Davisson – Facts", url: "https://www.nobelprize.org/prizes/physics/1937/davisson/facts/", publisher: "Nobel Prize Outreach", note: "Opened 23 December 2026. Checked the citation (“the diffraction of electrons by crystals”), the 1/2 share, and that in 1927 Davisson and G. P. Thomson independently showed electrons behave as waves, with a beam through a nickel crystal giving diffraction patterns." },
    { title: "Max Born – Facts", url: "https://www.nobelprize.org/prizes/physics/1954/born/facts/", publisher: "Nobel Prize Outreach", note: "Opened 23 December 2026. Checked the citation (fundamental research in quantum mechanics, especially the statistical interpretation of the wavefunction), the 1/2 share, and that following Heisenberg’s work around 1925 Born showed Schrödinger’s equation gives statistical rather than exact predictions. The page gives no year for the interpretation, so none is stated in the text." },
  ],
};
