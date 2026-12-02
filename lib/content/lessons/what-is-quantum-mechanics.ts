import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const whatIsQmLesson: Lesson = {
  slug: "what-is-quantum-mechanics",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "What Is Quantum Mechanics?",
  seoTitle: "What Is Quantum Mechanics? A Plain-Language Guide with the Key Experiments, Equations and Worked Numbers",
  description:
    "What quantum mechanics is, why it was needed, and how it works: energy quanta and the photoelectric effect, the hydrogen spectrum, matter waves, and the four rules of the theory, with every number computed. A starting point for quantum physics and for quantum computing.",
  intro: [
    "Quantum mechanics is the theory that describes how matter and light behave at the scale of atoms and below. It is also the most precisely tested theory in physics, and the foundation for lasers, transistors, atomic clocks and, in this course, quantum computers. People often call it strange or mysterious. A better description is that it is unfamiliar: its rules are simple to state, but they disagree with everyday intuition, which was formed at a scale where the effects average out.",
    "This lesson explains what the theory says, why physicists were forced to invent it, and what its basic rules are. We do not rely on slogans. Each idea comes with a calculation you can check, such as the energy of a photon of blue light, the wavelength of the red line in hydrogen’s spectrum, and the wavelength of an electron accelerated by 54 volts. Where a statement is a historical fact I did not look up, I say so.",
    "This is the first lesson of the Quantum Physics Foundations level. It has no prerequisites beyond school algebra. It is not required for the quantum computing lessons, but it explains where their rules come from. The next lessons take the key ideas one at a time: waves and particles, Schrödinger’s cat and measurement, the uncertainty principle, tunnelling, spin, the interpretations, and quantum physics in everyday technology.",
  ],
  youWillLearn: [
    "What quantum mechanics is, and the scale at which it matters.",
    "Why energy comes in quanta, with the photon energy formula and a worked photoelectric example.",
    "How hydrogen’s spectral lines follow from a simple formula, with three lines computed.",
    "What a matter wave is, and why an electron has a measurable wavelength but a baseball does not.",
    "The four rules of quantum mechanics: states, observables, composition and dynamics with measurement.",
    "What quantum mechanics does not say, and the common misreadings.",
    "How each rule becomes a piece of quantum computing.",
  ],
  prerequisites: [],
  next: [
    { slug: "wave-particle-duality-double-slit", title: "Waves, Particles and the Double-Slit Experiment" },
    { slug: "schrodingers-cat-and-measurement", title: "Schrödinger’s Cat and the Measurement Problem" },
    { slug: "what-is-quantum-computing", title: "What is Quantum Computing?" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the Stanford Encyclopedia of Philosophy entry on quantum mechanics for the four postulates and the statement of the measurement problem, the BIPM definition of the second, and the Nobel Prize page for Einstein’s 1921 prize motivation. All numbers were computed by me with numpy and SciPy’s CODATA constants. The historical dates for Planck, Einstein, Bohr, de Broglie, Heisenberg and Schrödinger, the sodium work function of 2.28 eV, and the Davisson–Germer experiment are standard textbook background that I did not open a source for, and are marked as such in the text. My attempt to open the NIST page for the Planck constant failed, so I give its value from SciPy and note that it is fixed by definition in the 2019 SI, which I state as background.",
  sections: [
    {
      id: "what",
      heading: "What quantum mechanics is",
      blocks: [
        p("Quantum mechanics is a set of rules for predicting the behaviour of physical systems, especially small ones. It gives a way to describe the state of a system, a way to calculate how that state changes in time, and a way to calculate the probabilities of the results of measurements. Its predictions have been checked in a huge range of experiments and no confirmed experiment has contradicted them. That includes the experiments behind the modern definition of the second, which relies on a transition in a caesium atom."),
        p("The word “quantum” means a discrete amount. In the early twentieth century it became clear that some physical quantities, such as the energy exchanged between light and matter, come in indivisible packets. The theory that grew out of this does more than count packets, though. Its central objects are waves of probability, written as vectors in a space, and the rules for combining and measuring them."),
        table(
          ["Scale", "Typical size", "Which theory is needed"],
          [
            ["A galaxy, a planet, a person", "10⁷ to 10²¹ m", "Classical physics (relativity at the extremes)"],
            ["A grain of sand", "10⁻³ m", "Classical physics, in practice"],
            ["A bacterium, a virus", "10⁻⁶ to 10⁻⁷ m", "Mostly classical, with quantum effects inside its molecules"],
            ["A molecule", "10⁻⁹ m", "Quantum mechanics"],
            ["An atom", "about 10⁻¹⁰ m", "Quantum mechanics"],
            ["An electron", "no measured size", "Quantum mechanics"],
          ],
          "Rough sizes. The boundary is not sharp: quantum effects can show up in large systems when they are cold and well isolated, as the lessons on the double-slit experiment and Schrödinger’s cat explain."
        ),
        callout("Quantum mechanics is not a theory of only small things", "The rules apply to everything. Large objects follow classical physics to a very good approximation because their quantum effects average out and are quickly washed away by their surroundings. A later lesson shows how fast."),
      ],
    },
    {
      id: "why",
      heading: "Why it was needed",
      blocks: [
        p("By 1900, classical physics, meaning Newton’s mechanics, Maxwell’s electromagnetism and thermodynamics, explained an enormous amount. A few problems did not fit. These are the standard textbook story, and I give the dates from background knowledge, not from a source I opened."),
        ul(
          "Black-body radiation (1900). Heated objects glow with a characteristic spectrum. Classical theory predicted that the energy radiated would grow without limit at short wavelengths, which is wrong. Max Planck found a formula that matched the data by assuming that energy is exchanged in packets of size hf, where f is the frequency and h is a constant now called Planck’s constant.",
          "The photoelectric effect (1905). Light shining on a metal can knock out electrons. The energy of the electrons depends on the colour of the light, not on its brightness, which waves of light should not do. Einstein explained this by treating light itself as packets of energy hf. The 1921 Nobel Prize in Physics was awarded to Einstein, according to the Nobel Committee, “for his services to Theoretical Physics, and especially for his discovery of the law of the photoelectric effect”. He received it in 1922.",
          "Atomic spectra. Atoms emit and absorb light only at specific colours. Niels Bohr’s 1913 model of hydrogen explained the pattern by letting the electron occupy only certain energy levels.",
          "Matter waves (1924–27). Louis de Broglie proposed that particles of matter have wavelengths, and experiments such as the diffraction of electrons from crystals (the Davisson–Germer experiment) confirmed it."
        ),
        p("In 1925 and 1926 Werner Heisenberg and Erwin Schrödinger produced two mathematically different but equivalent formulations of a complete theory, and Max Born proposed that the wave in Schrödinger’s equation gives probabilities. Those dates are also background knowledge. The rest of this lesson turns each of these historical pieces into a calculation."),
      ],
    },
    {
      id: "quanta",
      heading: "Energy comes in quanta",
      blocks: [
        p("Planck’s relation gives the energy of one quantum of light, called a photon, in terms of its frequency f or its wavelength λ:"),
        math(["E = h f = h c / λ", "h = 6.62607015 × 10⁻³⁴ J·s", "h c = 1239.84 eV·nm"], "Planck’s relation. The value of h is from SciPy’s CODATA table; in the 2019 SI it is fixed by definition, which I give as background."),
        p("The electronvolt (eV) is a convenient energy unit for atoms. It is the energy an electron gains going through a potential difference of one volt, 1.602 × 10⁻¹⁹ J. With energies in eV and wavelengths in nanometres, the relation simplifies to E = 1239.84 / λ."),
        table(
          ["Light", "Wavelength", "Photon energy"],
          [
            ["Violet-blue", "400 nm", "3.10 eV"],
            ["Green", "550 nm", "2.25 eV"],
            ["Red", "700 nm", "1.77 eV"],
          ],
          "Photon energies from E = 1239.84 / λ, computed with SciPy constants."
        ),
        p("Notice that a photon of visible light carries a few electronvolts, which is the same scale as the energy binding electrons in atoms and solids. That is why light interacts with matter in such a distinctive way: one photon can change one electron’s state, and a quantum jump is the natural unit."),
      ],
    },
    {
      id: "photo",
      heading: "The photoelectric effect, worked",
      blocks: [
        p("Suppose light shines on a clean sodium surface. To free an electron, the metal needs a minimum energy called the work function φ. For sodium, a typical textbook value is about 2.28 eV. This number is standard background, and I did not look up a source for it, so treat it as an illustration. Einstein’s equation says that if one photon gives all its energy to one electron, the electron’s maximum kinetic energy is"),
        math(["K_max = h f − φ"], "Einstein’s photoelectric equation."),
        example(
          "Sodium with violet and orange light",
          "The threshold wavelength is where the photon energy equals φ: λ = 1239.84 / 2.28 = 544 nm, which is green-yellow light.",
          "Light at 400 nm has photon energy 3.10 eV. The maximum kinetic energy of the freed electrons is 3.10 − 2.28 = 0.82 eV.",
          "Light at 600 nm has photon energy 2.07 eV, which is below 2.28 eV. No electrons are freed, however bright the light is, because one photon cannot supply enough energy. Many photons cannot combine in the ordinary regime, because each electron interacts with one photon at a time.",
          "Doubling the brightness of the 400 nm light doubles the number of electrons freed per second, but leaves the maximum energy at 0.82 eV."
        ),
        p("This pattern, a sharp threshold set by colour and not by intensity, was the evidence that light’s energy is delivered in packets. Classical wave theory predicts the opposite: a bright enough red light should eventually free electrons."),
      ],
    },
    {
      id: "atom",
      heading: "Atoms: why hydrogen has a spectrum",
      blocks: [
        p("Bohr’s model, and the full quantum theory after it, say the electron in hydrogen can only have certain energies, E_n = −13.6 eV / n², where n = 1, 2, 3, and so on. The number 13.6 eV is the ionisation energy of hydrogen, computed from the Rydberg constant as 13.606 eV. When the electron drops from level n to level 2, it emits a photon with the energy difference, and the wavelength follows from the Rydberg formula:"),
        math(["1 / λ = R (1/2² − 1/n²)", "R = 1.0968 × 10⁷ per metre"], "The Balmer series, the visible lines of hydrogen."),
        table(
          ["Transition", "Computed wavelength (vacuum)", "Colour"],
          [
            ["n = 3 to 2", "656.1 nm", "Red"],
            ["n = 4 to 2", "486.0 nm", "Blue-green"],
            ["n = 5 to 2", "433.9 nm", "Violet"],
          ],
          "Balmer lines computed from the Rydberg formula. Tables of measured wavelengths in air give 656.3 nm for the red line, because light is slightly slower in air."
        ),
        p("The sizes work out too. The “Bohr radius”, the most probable distance of the electron from the proton in the lowest state, is 0.0529 nm. Atoms are therefore about a tenth of a nanometre across, and that is the scale where we expect quantum effects to dominate."),
        callout("What this shows", "A theory with continuous energies cannot explain why hydrogen emits only certain colours. The formula above, which uses nothing but whole numbers and one measured constant, predicts them to three or four digits."),
      ],
    },
    {
      id: "waves",
      heading: "Matter has wavelengths too",
      blocks: [
        p("De Broglie’s proposal was that a particle with momentum p has a wavelength λ = h / p. For a particle of mass m and speed v much less than the speed of light, p = m v. An electron accelerated through a potential difference of V volts gains kinetic energy eV, so its momentum is p = √(2 m e V)."),
        example(
          "An electron at 54 volts and a baseball",
          "Electron: p = √(2 × 9.109 × 10⁻³¹ kg × 1.602 × 10⁻¹⁹ C × 54 V). The wavelength is λ = h / p = 0.167 nm.",
          "That is comparable to the spacing between atoms in a crystal, so a crystal can diffract the electrons, as light is diffracted by a grating. This is the experiment, associated with Davisson and Germer, that I mention as background and did not look up.",
          "Baseball: mass 0.145 kg, speed 40 m/s. Its wavelength is h / (m v) = 1.1 × 10⁻³⁴ m, about 10¹⁹ times smaller than an atomic nucleus. No experiment could ever see it, so baseballs behave classically."
        ),
        p("So waves of matter are real, and the same relation explains why they are invisible in daily life: wavelength is inversely proportional to momentum, and everyday objects have enormous momentum on the scale of h. The next lesson shows what happens when the object is a large molecule: even there, matter waves appear."),
      ],
    },
    {
      id: "photons",
      heading: "Counting photons: why the graininess is invisible",
      blocks: [
        p("If light comes in packets, why does a lamp look smooth? Because the packets are so small and so many. The energy of a visible photon is about 3 × 10⁻¹⁹ joules, so an ordinary amount of light contains a vast number of them."),
        table(
          ["Source", "Energy per second", "Photons per second"],
          [
            ["A 1 mW helium–neon laser (632.8 nm, 1.96 eV per photon)", "1 mW", "3.2 × 10¹⁵"],
            ["1 joule of green light (550 nm)", "1 J total", "2.8 × 10¹⁸ photons in all"],
            ["A 60 W bulb, assuming 5% of its power is visible light at 560 nm (my assumption)", "3 W visible", "about 8.5 × 10¹⁸"],
          ],
          "Photon counts from N = P / (h c / λ), computed with SciPy constants. The 5% figure for the bulb is an assumption for illustration."
        ),
        p("With 10¹⁵ photons a second arriving at a detector, the count fluctuates by about the square root, a relative change of 3 × 10⁻⁸, far too small to see. Only at extremely low intensities, when you count single photons, does the graininess show. That is the same reason you do not see the grains of sand when you view a beach from a distance: the grains are real but small compared with what you measure."),
      ],
    },
    {
      id: "levels",
      heading: "Hydrogen’s energy ladder",
      blocks: [
        p("The formula E_n = −13.606 eV / n² gives a whole ladder of energies. The negative sign means the electron is bound: you must supply energy to free it. The levels crowd together as n increases, and they converge on zero, which is the energy at which the electron escapes."),
        table(
          ["Level n", "Energy (eV)"],
          [
            ["1 (ground state)", "−13.606"],
            ["2", "−3.401"],
            ["3", "−1.512"],
            ["4", "−0.850"],
            ["5", "−0.544"],
          ],
          "Hydrogen energy levels from E_n = −13.606 / n², computed with SciPy’s Rydberg constant."
        ),
        p("Jumps that end on the same lower level form a series. Because the spacing is different for each lower level, the series fall in different parts of the spectrum:"),
        table(
          ["Series", "Lower level", "First line", "Series limit", "Region"],
          [
            ["Lyman", "1", "121.5 nm (n = 2 to 1)", "91.1 nm", "Ultraviolet"],
            ["Balmer", "2", "656.1 nm (n = 3 to 2)", "364.5 nm", "Visible and near-ultraviolet"],
            ["Paschen", "3", "1874.6 nm (n = 4 to 3)", "820.1 nm", "Infrared"],
          ],
          "Hydrogen series, computed from the Rydberg formula in vacuum wavelengths."
        ),
        p("Everything above follows from one integer and one constant, and the pattern was predicted before most of these lines were measured. That is why the hydrogen spectrum was such an important test, and why the same ideas, with more care, explain the colours of stars and the light from neon signs."),
      ],
    },
    {
      id: "heat",
      heading: "Heat is light too: the colour of hot objects",
      blocks: [
        p("Every warm object glows. The wavelength at which it glows most strongly follows Wien’s displacement law, λ_peak = b / T, with b = 2.898 × 10⁻³ m·K. This is the black-body radiation that Planck explained, and it is another place where quantum mechanics shows up in daily life."),
        table(
          ["Object", "Temperature", "Peak wavelength", "Where that is"],
          [
            ["Surface of the Sun (about 5,772 K, a standard background value)", "5,772 K", "502 nm", "Green, in the visible range"],
            ["A human body", "310 K", "9.35 µm", "Infrared, which thermal cameras detect"],
            ["The cosmic microwave background (2.725 K, background value)", "2.725 K", "1.06 mm", "Microwaves"],
          ],
          "Wien’s law, computed with SciPy’s constants. The temperatures are standard background values that I did not look up."
        ),
        p("The peak photon energy for sunlight is 2.47 eV, so a typical solar photon carries about as much energy as a visible photon needs to move an electron in a semiconductor. That is the starting point of the solar-cell discussion in the lesson on everyday technology."),
        p("At room temperature, 300 K, the thermal energy scale k_B T is 0.0259 eV, which is about a hundred times smaller than a visible photon’s energy. This is why heat does not normally produce visible light from room-temperature objects, and also why many quantum devices must be cooled: thermal energy comparable to a quantum energy gap destroys the effects."),
      ],
    },
    {
      id: "uv",
      heading: "The failure in numbers: classical light from a hot object",
      blocks: [
        p("The heat section said that classical theory fails for the colour of hot objects. Here is the failure in numbers. The classical prediction for the spectrum of a hot body, the Rayleigh–Jeans law (background), is B(λ) = 2 c k T / λ⁴, which grows without limit as the wavelength shrinks. Planck’s law replaces this by B(λ) = (2 h c² / λ⁵) / (e^(hc/λkT) − 1). The two agree at long wavelengths, where each photon carries little energy compared with kT, and diverge at short ones."),
        table(
          ["Wavelength", "Rayleigh–Jeans ÷ Planck at 5,800 K"],
          [
            ["10,000 nm (infrared)", "1.14"],
            ["2,000 nm", "1.98"],
            ["1,000 nm", "4.4"],
            ["500 nm (visible)", "28.6"],
            ["300 nm (ultraviolet)", "472"],
            ["100 nm", "2.4 × 10⁹"],
            ["50 nm", "7.1 × 10¹⁹"],
          ],
          "Computed at 5,800 K, roughly the temperature of the Sun’s surface (background). The classical law overestimates the radiation by an ever larger factor at short wavelengths."
        ),
        p("The classical formula is already off by a factor of about 29 in the middle of the visible range. At 50 nm it overestimates by twenty orders of magnitude, so a hot body would radiate an infinite total power, the so-called ultraviolet catastrophe. Planck’s fix was to say that the energy exchanged at frequency f comes in lumps of size hf. At short wavelengths hf is much larger than kT, lumps are too expensive to make, and the emission is suppressed. The exponential in Planck’s formula is exactly that suppression."),
        callout("Why this was the beginning", "The only change needed to make the theory match experiment was the lump size E = hf. The same constant h then explained the photoelectric effect and the spectra of atoms, which is why a single number started the whole subject."),
      ],
    },
    {
      id: "box",
      heading: "The simplest quantised system: a particle in a box",
      blocks: [
        p("The hydrogen atom is complicated by the shape of the electric force. The simplest model that shows quantisation is a particle confined between two hard walls a distance L apart. The wave of the particle must fit the box with zero amplitude at the walls, like a guitar string. The allowed wavelengths are λ = 2L/n for n = 1, 2, 3…, and with the de Broglie relation this gives energies Eₙ = n² h² / (8 m L²)."),
        table(
          ["Box width L (electron)", "E₁", "E₂ − E₁ = 3E₁", "Wavelength of a photon with that energy"],
          [
            ["0.5 nm", "1.50 eV", "4.51 eV", "275 nm (ultraviolet)"],
            ["1 nm", "0.376 eV", "1.13 eV", "1,099 nm (infrared)"],
            ["2 nm", "0.094 eV", "0.28 eV", "4,396 nm (infrared)"],
          ],
          "Computed from Eₙ = n²h²/(8mL²). A wider box has more closely spaced levels and its transitions move to longer wavelengths."
        ),
        p("Two features of this toy are general. The level spacing shrinks as the system gets bigger (here as 1/L²), which is why large objects look continuous, and the lowest level is not zero, which is the ‘zero-point energy’ that the uncertainty lesson discusses. Conjugated organic molecules, whose electrons are free to move along a chain, are sometimes treated with exactly this model to estimate their colour, and a wider chain absorbs at longer wavelengths (background, with no numbers from a source)."),
      ],
    },
    {
      id: "correspondence",
      heading: "When does quantum behaviour fade into classical?",
      blocks: [
        p("A good theory should reduce to the old one where the old one worked. For hydrogen, this is the correspondence principle (background): at high energy levels, the frequency of light emitted when the electron drops from level n to n − 1 should approach the orbital frequency of the electron, as it would classically. I checked this with the Rydberg frequency, using the orbital frequency 2 R c / n³ of the Bohr model and the emission frequency R c (1/(n−1)² − 1/n²)."),
        table(
          ["Level n", "Emission frequency ÷ orbital frequency"],
          [["2", "3.00"], ["10", "1.17"], ["100", "1.015"], ["1000", "1.0015"]],
          "Computed from the Bohr-model formulas. For low levels the two differ by a factor of 3, but at n = 1000 they agree to 0.15%."
        ),
        p("This is the quantitative form of an everyday fact: quantum effects are conspicuous for small, cold, isolated systems with few quanta, and fade when the quantum numbers are large. A pendulum in a clock has quantum numbers of the order of 10³⁰, so its energy steps are far too fine to see."),
      ],
    },
    {
      id: "rules",
      heading: "The four rules",
      blocks: [
        p("The Stanford Encyclopedia of Philosophy entry on quantum mechanics sets out the theory’s basic postulates. In my own words, with its structure, they are:"),
        ol(
          "States. Every isolated physical system is associated with a complex vector space, and each unit vector in it represents a possible state of the system. The vector is a list of complex numbers called amplitudes.",
          "Quantities. Each measurable quantity, such as position, energy or spin, is represented by a Hermitian operator, which for a finite system is a matrix. The possible results of a measurement are the eigenvalues of that matrix.",
          "Composition. The space for a composite system is built from the spaces of its parts by the tensor product. This is where entanglement comes from.",
          "Dynamics. Between measurements, the state changes according to the Schrödinger equation, which is deterministic and linear and corresponds to a unitary transformation. At a measurement, the state is updated to an eigenstate of the quantity measured, and Born’s rule gives the probability of each result as the squared size of the amplitude."
        ),
        p("That the rule for dynamics (smooth, reversible) and the rule for measurement (abrupt, random) are different is the origin of the measurement problem, which the entry states: a measuring device that is itself treated by the smooth rule would end up in a superposition of showing both results, while experience shows a single result. The lesson on Schrödinger’s cat is about exactly this."),
        example(
          "The rules in one qubit",
          "State: the spin of an electron has a two-dimensional space. The vector (0.6, 0.8) means amplitude 0.6 for “up” and 0.8 for “down”. It is a unit vector because 0.6² + 0.8² = 1.",
          "Quantity: the spin along the z axis is represented by the matrix with rows (1, 0) and (0, −1) (in units of ħ/2). Its eigenvalues, +1 and −1, are the possible results, “up” and “down”.",
          "Born’s rule: P(up) = 0.6² = 0.36 and P(down) = 0.8² = 0.64.",
          "Dynamics: applying a unitary matrix, such as a rotation, changes the amplitudes but keeps the sum of squares equal to 1.",
          "Composition: two such particles live in a four-dimensional space, with basis states up-up, up-down, down-up and down-down."
        ),
        p("If you know the qubit lessons, you have seen all four rules already. A qubit is the simplest quantum system, a state in a two-dimensional space, and a quantum computer is a machine that applies a controlled sequence of unitary transformations to a composite state and then measures."),
      ],
    },
    {
      id: "compute",
      heading: "From physics to computing",
      blocks: [
        table(
          ["Rule of quantum mechanics", "What it becomes in quantum computing", "Where to read more"],
          [
            ["States are unit vectors", "A register of n qubits is a vector of 2ⁿ amplitudes", "What is a Qubit? and Linear Algebra for Quantum Computing"],
            ["Quantities are Hermitian operators", "Measurement in a basis; expectation values of Pauli operators", "The Math of a Qubit"],
            ["Composition is the tensor product", "Multi-qubit states, entanglement, exponential simulation cost", "Multi-Qubit Systems and Tensor Products"],
            ["Dynamics is unitary", "Gates are unitary matrices; circuits are products of them", "Quantum Gates"],
            ["Measurement follows Born’s rule", "Shots, counts, and sampling noise", "Your First Qiskit Circuit"],
          ],
          "How the four rules map to the quantum computing lessons."
        ),
        p("This is also why the field’s language can seem to switch between physics and linear algebra. The two are the same thing: physics supplies the rules, and linear algebra is the notation in which the rules are written."),
      ],
    },
    {
      id: "precision",
      heading: "A test of the theory: the second",
      blocks: [
        p("Since 1967 (a date I give as background) the unit of time has been defined in terms of an atomic transition. The BIPM, the international body that maintains the SI, defines the second by taking the fixed value of the caesium frequency, the unperturbed ground-state hyperfine transition frequency of the caesium-133 atom, to be exactly 9,192,631,770 hertz. Equivalently, a second is the duration of 9,192,631,770 periods of the radiation from that transition."),
        example(
          "What that means in numbers",
          "One period of the caesium radiation lasts 1 / 9,192,631,770 s = 108.78 picoseconds.",
          "A clock that counts these oscillations is relying on a fact that is purely quantum: the atom has two sharply defined energy levels, and every caesium-133 atom in the universe has the same spacing between them.",
          "The Nobel Prize press release for 2012, on measuring and manipulating individual quantum systems, says the work also led to clocks that could become a future time standard, with more than a hundred-fold greater precision than the caesium clocks in use."
        ),
        p("The point is that quantum mechanics is no longer only a topic for physics labs. A definition of the second that relies on quantum energy levels is the basis of every GPS signal and network timestamp, and I return to this in the lesson on everyday technology."),
      ],
    },
    {
      id: "not",
      heading: "What quantum mechanics does not say",
      blocks: [
        table(
          ["Common claim", "What the theory actually says"],
          [
            ["“Particles are in two places at once”", "A particle can be in a state that is a superposition of positions. That is a precise statement about amplitudes, not a statement that two copies exist."],
            ["“Consciousness causes collapse”", "The theory’s rules say a measurement updates the state. They do not say a mind is required, and in practice any irreversible interaction with the environment can play that role. The lesson on measurement returns to this."],
            ["“Anything can happen”", "Quantum mechanics gives sharp probabilities, and some events have probability zero. Conservation laws and selection rules still apply."],
            ["“Everything is probability, so nothing is certain”", "Probabilities are exact and reproducible. The spectrum of hydrogen is predicted to many digits."],
            ["“It only applies to tiny things”", "The rules apply to everything. Large objects look classical because their quantum effects average out and decohere quickly."],
            ["“It proves we create reality by observing it”", "No such statement follows from the four rules. Interpretations differ on what the rules mean, and a later lesson surveys them."],
          ],
          "Common claims about quantum mechanics, with the more careful statement."
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary of the numbers",
      blocks: [
        table(
          ["Idea", "Number"],
          [
            ["Planck’s relation", "hc = 1239.84 eV·nm"],
            ["Hydrogen ground-state energy", "−13.6 eV"],
            ["Rayleigh–Jeans over Planck at 500 nm, 5,800 K", "28.6"],
            ["Electron in a 1 nm box", "E₁ = 0.376 eV"],
            ["Emission over orbital frequency, n = 1000", "1.0015"],
            ["Caesium-133 frequency defining the second", "9,192,631,770 Hz"],
          ],
          "Selected numbers from the lesson."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Is quantum mechanics only for small things?"),
        p("It is believed to apply to everything. But for large objects the effects are hidden by decoherence and by the huge number of quanta involved, as the correspondence table and the cat lesson indicate."),
        h3("What is Planck’s constant ‘for’?"),
        p("It sets the scale at which quantum effects matter. The combination h/(mv) is the wavelength of a particle, and hf is the energy of a quantum, so both are small unless the mass is tiny or the frequency high."),
        h3("Was quantum mechanics a single discovery?"),
        p("No. It built up from the 1900 black-body result, the 1905 photoelectric effect and the 1913 Bohr atom to the full theory in the mid-1920s (background dates)."),
        h3("Does a quantum computer need all of this?"),
        p("It needs the rules: states as vectors, unitary evolution, Born’s rule and composition by tensor products. The physics of atoms and light matters mainly for building the hardware."),
      ],
    },
    {
      id: "more-practice",
      heading: "Further problems",
      blocks: [
        check(
          ["An electron is in a box of width 0.8 nm. What is E₁?", "0.376 / 0.8² = 0.588 eV."],
          ["At what wavelength does a photon of 3.5 eV lie?", "1239.84 / 3.5 = 354 nm, ultraviolet."],
          ["What happens to the box spacing E₂ − E₁ if L doubles?", "It falls to a quarter."],
          ["Why does the Rayleigh–Jeans law fail at short wavelengths?", "It lets the emission grow like 1/λ⁴ without limit, ignoring that energy at frequency f comes in lumps of hf, which become too expensive to make at short wavelengths."],
          ["Why is the emission frequency larger than the orbital frequency at n = 2?", "At low n the Bohr model’s levels are far apart, so the transition frequency differs from the classical orbital frequency by a factor of 3."],
          ["A photon of 1.5 eV hits a metal with φ = 1.0 eV. What is K_max?", "0.5 eV."],
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["What is the energy, in eV, of a photon of wavelength 500 nm?", "E = 1239.84 / 500 = 2.48 eV."],
          ["A metal has work function 3.0 eV. What is the threshold wavelength?", "λ = 1239.84 / 3.0 = 413 nm. Light with longer wavelength cannot free electrons."],
          ["Light of wavelength 300 nm hits the same metal. What is the maximum electron energy?", "Photon energy 1239.84 / 300 = 4.13 eV, so K_max = 4.13 − 3.0 = 1.13 eV."],
          ["Which hydrogen transition gives the 486.0 nm line?", "n = 4 to n = 2, from 1/λ = R(1/4 − 1/16)."],
          ["An electron goes through 100 V. What is its de Broglie wavelength?", "λ = h / √(2 m e V) = 0.123 nm."],
          ["Why does a baseball not show interference?", "Its wavelength, about 10⁻³⁴ m, is far too small to resolve with any slit or grating."],
          ["A qubit state is (0.8, 0.6i). What is P(second state)?", "|0.6i|² = 0.36. The factor i changes the phase, not the probability."],
          ["Which rule of quantum mechanics produces entanglement?", "Composition: the tensor product of the parts’ spaces contains states that cannot be written as products."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Mechanics", url: "https://plato.stanford.edu/Entries/qm/", publisher: "Stanford Encyclopedia of Philosophy", note: "Opened. The four postulates (states, quantities, composition, dynamics with Born’s rule) and the statement of the measurement problem." },
    { title: "Second (SI base unit)", url: "https://www.bipm.org/en/si-base-units/second", publisher: "BIPM", note: "Opened. The second is defined by the caesium-133 hyperfine frequency, exactly 9,192,631,770 Hz." },
    { title: "The Nobel Prize in Physics 1921", url: "https://www.nobelprize.org/prizes/physics/1921/summary/", publisher: "Nobel Prize Outreach", note: "Opened. Einstein’s motivation: services to theoretical physics, especially the law of the photoelectric effect. The prize was awarded in 1922." },
    { title: "The Nobel Prize in Physics 2012: press release", url: "https://www.nobelprize.org/prizes/physics/2012/press-release/", publisher: "Nobel Prize Outreach", note: "Opened. Haroche and Wineland, measuring and manipulating individual quantum systems; the remark on future optical clocks." },
  ],
};
