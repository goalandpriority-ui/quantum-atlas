import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const uncertaintyLesson: Lesson = {
  slug: "uncertainty-principle",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "The Uncertainty Principle",
  seoTitle: "The Heisenberg Uncertainty Principle Explained: Δx Δp, Worked Numbers, Why Atoms Are Stable, and Qubit Examples",
  description:
    "The uncertainty principle explained correctly: what Δx·Δp ≥ ħ/2 does and does not say, worked numbers for an electron and a baseball, the wave-packet reason behind it, the general rule for any two observables, and a qubit example.",
  intro: [
    "The uncertainty principle is often described as “you cannot measure something without disturbing it”. That is a real effect, but it is not what the principle says. The principle is a statement about the states themselves: a particle prepared in a state cannot have both a sharply defined position and a sharply defined momentum, and the product of the two spreads has a minimum.",
    "This lesson states the principle precisely, explains it from the wave nature of states (so it stops looking like a mysterious rule), computes what it means for an electron in an atom and for a baseball, shows the general version for any pair of observables, and applies it to qubits. All numbers are calculated with SciPy’s physical constants.",
    "The lesson assumes the earlier lessons in this level. The mathematics is limited to multiplication and a little calculus-free reasoning about waves.",
  ],
  youWillLearn: [
    "The exact statement Δx Δp ≥ ħ/2, and what Δ means here.",
    "Why it follows from the wave description rather than being a separate law.",
    "Numbers for an electron confined to an atom and for a baseball, to see when it matters.",
    "The general form for any two observables, and why only some pairs conflict.",
    "A concrete qubit version using Pauli operators.",
    "What the principle does not say: it is not about clumsy instruments.",
  ],
  prerequisites: [
    { slug: "what-is-quantum-mechanics", title: "What Is Quantum Mechanics?" },
    { slug: "wave-particle-duality-double-slit", title: "Waves, Particles and the Double-Slit Experiment" },
  ],
  next: [
    { slug: "quantum-tunnelling", title: "Quantum Tunnelling" },
    { slug: "spin-and-stern-gerlach", title: "Spin and the Stern–Gerlach Experiment" },
    { slug: "the-math-of-a-qubit", title: "The Math of a Qubit" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "All numbers in this lesson are my own calculations with SciPy’s CODATA constants (ħ = 1.0546 × 10⁻³⁴ J·s, electron mass 9.109 × 10⁻³¹ kg). The Gaussian-packet product was checked numerically. The history (Heisenberg 1927, the general inequality usually credited to Robertson) and the distinction between preparation and measurement-disturbance readings are standard background that I did not look up; the Stanford Encyclopedia of Philosophy entry on quantum mechanics, opened in an earlier lesson, covers the formalism.",
  sections: [
    {
      id: "statement",
      heading: "The statement, exactly",
      blocks: [
        p("Take many identical copies of a particle, all prepared in the same state. Measure the position of each and compute the spread (standard deviation) of the results, Δx. On other, identical copies measure the momentum and compute its spread, Δp. Then, always,"),
        math(["Δx · Δp ≥ ħ / 2"], "The position–momentum uncertainty relation. ħ = h / 2π = 1.0546 × 10⁻³⁴ J·s."),
        p("Three points are easy to miss. First, Δx and Δp are spreads over a population of identical preparations, not errors of a single instrument. Second, the two measurements are made on different copies, so one measurement does not disturb the other. Third, the inequality is a property of the state: it holds even for perfect instruments."),
        callout("Not the “observer effect”", "Disturbance by measurement is a separate topic. The uncertainty relation above would hold even if you could make each measurement without any disturbance, because it describes how spread out the prepared state is."),
      ],
    },
    {
      id: "waves",
      heading: "Why it follows from waves",
      blocks: [
        p("A state of a particle is described by a wave. A wave with one exact wavelength, a pure sine wave, has a definite momentum (p = ħk, with k = 2π/λ) but extends forever, so its position is completely undetermined. To make a wave localised to a small region you must add up sine waves of many different wavelengths, so that they cancel away from the region. Many wavelengths means many momenta."),
        p("This is not special to quantum mechanics. A short radio pulse also needs a wide range of frequencies, and a musical note that lasts a very short time cannot have a precisely defined pitch. What quantum mechanics adds is that momentum is the wave number of the state, so the same trade-off applies to a particle."),
        p("For the most compact packet, a Gaussian shape, the spreads satisfy σₓ · σₖ = ½ exactly, which gives Δx Δp = ħ/2, the minimum allowed. I checked this numerically by sampling a Gaussian wave and computing both spreads, and the product came out at 0.500. Any other shape gives a larger product."),
        table(
          ["Packet", "Position spread", "Wave-number spread", "Product σₓσₖ"],
          [
            ["Wide Gaussian", "large", "small", "0.50"],
            ["Narrow Gaussian", "small", "large", "0.50"],
            ["Non-Gaussian shapes", "any", "any", "greater than 0.50"],
          ],
          "The trade-off: squeezing one spread widens the other. The Gaussian is the best compromise."
        ),
      ],
    },
    {
      id: "numbers",
      heading: "Numbers: an electron in an atom, and a baseball",
      blocks: [
        example(
          "An electron confined to an atom",
          "An atom is about 0.1 nm across, so take the electron’s position uncertainty to be Δx = 0.05 nm = 5 × 10⁻¹¹ m.",
          "Δp ≥ ħ / (2 Δx) = 1.0546 × 10⁻³⁴ / (2 × 5 × 10⁻¹¹) = 1.05 × 10⁻²⁴ kg·m/s.",
          "Dividing by the electron mass, Δv ≥ 1.05 × 10⁻²⁴ / 9.109 × 10⁻³¹ = 1.16 × 10⁶ m/s.",
          "For comparison, the electron’s speed in the lowest Bohr orbit of hydrogen is about 2.19 × 10⁶ m/s. So the spread forced by confinement is the same order as the speed itself. This is why you cannot picture an electron in an atom as a tiny ball in a definite small orbit: confining it that tightly forces it to move fast."
        ),
        example(
          "A baseball",
          "Mass 0.145 kg, and let its position be known to Δx = 1 mm = 10⁻³ m.",
          "Δp ≥ 1.0546 × 10⁻³⁴ / (2 × 10⁻³) = 5.3 × 10⁻³² kg·m/s.",
          "Δv ≥ 5.3 × 10⁻³² / 0.145 = 3.6 × 10⁻³¹ m/s.",
          "This is far below anything measurable. The relation is true for the baseball too, but the minimum spread is irrelevant for everyday objects."
        ),
        p("The pattern is that the relation matters when ħ/(2Δx) is comparable to the momentum scale of the system. For atoms, that is the case. For visible objects, it is not."),
      ],
    },
    {
      id: "stable",
      heading: "A consequence: why atoms do not collapse",
      blocks: [
        p("A classical electron orbiting a nucleus would radiate and spiral in. The uncertainty relation gives a rough quantum answer. Squeezing the electron closer to the nucleus lowers its potential energy (it falls into the attractive well), but by the relation it raises its momentum spread and hence its kinetic energy, which grows as 1/Δx². The total energy has a minimum at some size, and that size sets the size of the atom. This standard argument gives the right order of magnitude for hydrogen, about 0.05 nm for the scale of the lowest orbit, which I give as an estimate, not a derivation."),
        p("This is a typical use of the principle: not as a limit on measuring, but as a reason that the ground state of a system has a minimum size and a minimum energy (the zero-point energy)."),
      ],
    },
    {
      id: "two-readings",
      heading: "Two different things people call “uncertainty”",
      blocks: [
        p("The popular story starts with Heisenberg’s thought experiment of looking at an electron with a gamma-ray microscope: a photon short enough to pin down the position kicks the electron and changes its momentum. That story is historically important (I give it as background, not from a source I opened) but it mixes up two separate statements."),
        table(
          ["Statement", "What it says", "Where it holds"],
          [
            ["Preparation uncertainty", "No state has arbitrarily small spreads in both x and p. Measured on separate copies of the same state, Δx Δp ≥ ħ/2.", "Always. It is a theorem of the formalism."],
            ["Measurement disturbance", "A measurement of x necessarily changes the state, so a later measurement of p on the same particle is affected.", "True in a certain sense, but the exact trade-off between error and disturbance is a different inequality from the one above, and it is subtle."],
          ],
          "Two different claims share one name. This lesson is about the first."
        ),
        p("Keeping them apart avoids a lot of confusion. The first is a fact about waves: the more a wave is squeezed in space, the wider its range of wave numbers. The second is about what a measuring device does. You can see the first without any microscope at all, which is what the next sections do with a diffraction pattern and with the way a squeezed wave spreads."),
      ],
    },
    {
      id: "slit",
      heading: "The same rule in a single slit",
      blocks: [
        p("A beam of particles or light passes through a slit of width a. Right after the slit, the sideways position is known to within about a, so the sideways momentum must have a spread of at least the order of h/a. A sideways momentum spread means the beam fans out. For waves of wavelength λ the first dark fringe is at an angle θ ≈ λ/a, which is the same statement written as a diffraction angle (the single-slit minimum, introduced in the double-slit lesson)."),
        example(
          "The red laser through a 0.05 mm slit",
          "Take λ = 633 nm and a = 0.05 mm = 5 × 10⁻⁵ m.",
          "The first minimum is at θ ≈ λ / a = 633 × 10⁻⁹ / 5 × 10⁻⁵ = 0.01266 rad.",
          "On a screen 1.0 m away, that is 12.66 mm from the centre, exactly the envelope zero found in the double-slit lesson.",
          "In momentum terms, a photon has p = h/λ, and the sideways kick it can receive is of order p × θ = h / a = 6.626 × 10⁻³⁴ / 5 × 10⁻⁵ = 1.3 × 10⁻²⁹ kg·m/s.",
          "Narrow the slit to 0.01 mm and the angle becomes 0.0633 rad (63.3 mm at 1 m) and the sideways kick scales up fivefold to 6.6 × 10⁻²⁹ kg·m/s. A narrower slit pins the position more tightly and so spreads the momentum more."
        ),
        p("This is why you can check the uncertainty principle on a lab bench with a laser pointer and a slit. Close the slit and the spot grows wider, not narrower. It is the clearest everyday demonstration that squeezing in space spreads in direction."),
      ],
    },
    {
      id: "spreading",
      heading: "Wave packets spread out: how fast?",
      blocks: [
        p("If a free particle starts as a narrow Gaussian packet of width σ₀, its momentum spread is at least ħ/(2σ₀), so its velocity spread is at least ħ/(2mσ₀). A velocity spread means that the different parts of the packet drift apart, and the packet widens. For a free Gaussian packet the width at time t is exactly"),
        math(["σ(t) = σ₀ √( 1 + (t / τ)² ),     τ = 2 m σ₀² / ħ"], "Spreading of a free Gaussian packet that starts at the minimum uncertainty. τ is the characteristic spreading time."),
        table(
          ["Object", "Initial width σ₀", "Spreading time τ", "What it means"],
          [
            ["Electron", "1 nm", "1.7 × 10⁻¹⁴ s", "After 1 ns its width is about 58 μm, about 58,000 times larger"],
            ["Electron", "0.1 nm", "1.7 × 10⁻¹⁶ s", "Spreads a hundred times faster: confinement to an atom’s size is unstable without a force"],
            ["Baseball (0.145 kg)", "1 mm", "2.7 × 10²⁷ s", "About 9 × 10¹⁹ years, roughly six billion times the age of the universe (a figure I give as background)"],
          ],
          "Computed from τ = 2mσ₀²/ħ with SciPy constants. After a time much longer than τ, the width grows linearly as σ₀ t/τ."
        ),
        p("The table shows, with one formula, why the electron is a spreading wave and the baseball is a point with a path. The same arithmetic with ħ set to zero gives τ → ∞, which is classical mechanics. Nothing special is added for large objects: the equation simply gives a spreading time much longer than anything we can observe."),
      ],
    },
    {
      id: "zero-point",
      heading: "Zero-point energy: a minimum size means a minimum energy",
      blocks: [
        p("If a particle is confined to a region of size L, then its momentum spread is at least of order ħ/L, and so its kinetic energy is at least of order ħ²/(2mL²). So the smaller the box, the higher the minimum energy. The exact solution for a particle in a one-dimensional box with hard walls is E₁ = h² / (8 m L²), which is the same scaling."),
        table(
          ["Electron in a box of width L", "Lowest energy E₁ = h² / 8mL²"],
          [
            ["1 nm", "0.376 eV"],
            ["0.1 nm (atomic size)", "37.6 eV"],
          ],
          "Computed with SciPy constants. Shrinking L tenfold raises E₁ by a factor of 100."
        ),
        p("An electron squeezed to atomic size has a minimum kinetic energy of tens of eV, which is the scale of atomic binding energies (hydrogen’s is 13.6 eV). This is no accident. Binding is a competition between the attraction that wants the electron close and this “confinement energy” that resists it."),
        example(
          "A rough estimate that gets hydrogen right",
          "Let the electron be at distance r from the proton. Take its momentum to be about ħ/r (from the uncertainty relation, ignoring factors of 2). Then",
          "E(r) ≈ ħ² / (2 m r²) − e² / (4π ε₀ r).",
          "The first term (confinement) falls with r like 1/r², and the second (attraction) like 1/r. Their sum has a minimum. Setting dE/dr = 0 gives r = 4π ε₀ ħ² / (m e²) = 5.29 × 10⁻¹¹ m, the Bohr radius.",
          "At that radius the energy is E = −13.6 eV. I confirmed the minimum numerically by scanning r, finding it at 5.28 × 10⁻¹¹ m with E = −13.606 eV.",
          "The value of this estimate is that it uses only the uncertainty relation and the Coulomb energy, yet it reproduces the known size of the hydrogen atom and its binding energy. It works as a heuristic because of the choice p ≈ ħ/r, and the agreement with the exact answer should not be oversold: the factors that were ignored happen to cancel."
        ),
      ],
    },
    {
      id: "bloch",
      heading: "Uncertainty for a qubit on the Bloch sphere",
      blocks: [
        p("For any pure single-qubit state, the Bloch vector (⟨X⟩, ⟨Y⟩, ⟨Z⟩) has length 1. Each Pauli measurement gives ±1, so its variance is 1 − ⟨P⟩², and the spread is ΔP = √(1 − ⟨P⟩²). Adding the three variances gives"),
        math(["ΔX² + ΔY² + ΔZ² = 3 − (⟨X⟩² + ⟨Y⟩² + ⟨Z⟩²) = 2"], "For every pure state the three Pauli variances add up to exactly 2."),
        table(
          ["State", "(⟨X⟩, ⟨Y⟩, ⟨Z⟩)", "ΔX", "ΔY", "ΔZ"],
          [
            ["|0⟩", "(0, 0, 1)", "1.000", "1.000", "0.000"],
            ["|+⟩", "(1, 0, 0)", "0.000", "1.000", "1.000"],
            ["Tilted 45° from z toward x", "(0.707, 0, 0.707)", "0.707", "1.000", "0.707"],
            ["Equal along all three axes", "(0.577, 0.577, 0.577)", "0.816", "0.816", "0.816"],
          ],
          "Computed from ΔP = √(1 − ⟨P⟩²). The sum of squares is 2 in every row."
        ),
        p("This is the qubit version of the principle in its starkest form. There is a fixed budget of 2 units of variance to be shared among three directions. You can make one direction perfectly sharp (a variance of 0), but then the other two share a total variance of 2. There is no state with all three sharp."),
        p("It also explains why learning a qubit’s state, called tomography, needs measurements in three bases, each on many identically prepared copies. One measurement tells you only one component of the Bloch vector."),
      ],
    },
    {
      id: "bb84",
      heading: "Putting it to work: why an eavesdropper is caught",
      blocks: [
        p("In the BB84 key distribution protocol, a sender encodes each bit in a randomly chosen basis, Z or X. An eavesdropper must guess the basis to measure. The states in one basis are completely random in the other, which is exactly the Z–X trade-off above."),
        example(
          "The error rate caused by an intercept-and-resend attacker",
          "Suppose the eavesdropper guesses the basis correctly half the time and wrongly half the time, then resends what she saw.",
          "When she guesses correctly (probability 1/2), the receiver sees no error.",
          "When she guesses wrongly (probability 1/2), the resent state is in the wrong basis, so if the receiver then measures in the sender’s basis, the result is random: a 1/2 chance of error.",
          "So the error rate on the bits where sender and receiver used the same basis is 1/2 × 1/2 = 25%.",
          "A 25% error rate on the compared bits is huge compared with the typical error of a good channel, so even a modest sample of compared bits reveals her. The security rests on the uncertainty relation: she cannot know both bases’ answers at once."
        ),
      ],
    },
    {
      id: "linewidth",
      heading: "Energy and time: lifetimes and linewidths",
      blocks: [
        p("There is a related statement for how long something lasts and how sharply its energy is defined. A state that exists only for a time τ cannot have a perfectly sharp energy: its energy spread is at least about ħ/(2τ). In frequency terms the spread is about Δf = 1/(4πτ). I use this as a working rule for linewidths, with the caveat from earlier that time is not an operator, so this is a statement about decay and Fourier transforms rather than the commutator rule."),
        table(
          ["Lifetime τ", "Frequency spread Δf ≈ 1/(4πτ)", "Example context"],
          [
            ["10 ns", "8.0 MHz", "An excited atomic state decaying quickly (illustrative value)"],
            ["100 μs", "796 Hz", "A qubit whose coherence lasts about 100 μs (illustrative value)"],
          ],
          "Computed from Δf = 1/(4πτ). Both lifetimes are illustrative, not measured values from any source."
        ),
        p("This tells you something practical. A qubit that decoheres in 100 μs can only be addressed with a frequency precision of the order of a kilohertz, and the longer the coherence time, the narrower the resonance. It is the same mathematics as the packet: a short event has a broad spectrum."),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Does the principle mean the world is random?"),
        p("It means that the state does not have sharp values for all quantities at once. The outcomes of individual measurements are random in a precise sense (Born’s rule), while the probabilities are exactly predictable. Whether there is something underneath, such as hidden variables, is an interpretation question covered in a later lesson."),
        h3("Why is the bound ħ/2 and not ħ?"),
        p("It comes from the mathematics of the commutator, [x, p] = iħ, which gives ½|⟨[x, p]⟩| = ħ/2. Different authors define the spreads differently, and then a different constant appears, but with standard deviations the minimum is ħ/2 and the Gaussian reaches it."),
        h3("Can a particle have sharp position?"),
        p("In the idealisation, yes, but then its momentum spread is infinite. Real states are always wave packets of finite width, and the packet starts spreading immediately, as the table of spreading times showed."),
        h3("Does the principle limit what technology can do?"),
        p("It sets design limits. Atomic clocks need long observation times to narrow the linewidth, microscopes have resolution limits tied to wavelength, and quantum sensors can squeeze one quantity at the expense of another. Squeezed states of light, for example, reduce the noise in one variable below the symmetric value while increasing it in the other (background: used in gravitational wave detectors, which I did not look up here)."),
        h3("How is this different from the observer effect?"),
        p("The observer effect says that interacting with a system changes it. The uncertainty relation is about the spreads of a state, which exist before any measurement and would exist even if a measurement caused no disturbance at all."),
      ],
    },
    {
      id: "why-half",
      heading: "Where the exact bound comes from (a sketch)",
      blocks: [
        p("You do not need this derivation to use the principle, but it shows that nothing mysterious is hidden in the ħ/2. Here is the logic in four steps, without the full algebra."),
        ol(
          "Take any state. Define the shifted operators A′ = A − ⟨A⟩ and B′ = B − ⟨B⟩, so that their mean values are zero and their spreads are ΔA and ΔB.",
          "Treat the states A′|ψ⟩ and B′|ψ⟩ as two vectors. The length of the first is ΔA and the length of the second is ΔB.",
          "For any two vectors, the Cauchy–Schwarz inequality says that the product of their lengths is at least the size of their inner product. This gives ΔA · ΔB ≥ |⟨A′B′⟩|.",
          "The inner product ⟨A′B′⟩ has an imaginary part equal to ½i⟨[A, B]⟩ times a sign, and the size of a complex number is at least the size of its imaginary part, so |⟨A′B′⟩| ≥ ½|⟨[A, B]⟩|."
        ),
        p("Putting these together gives ΔA · ΔB ≥ ½|⟨[A, B]⟩|. For position and momentum [x, p] = iħ, so ½|iħ| = ħ/2. The inequality is therefore a consequence of two facts: vectors obey Cauchy–Schwarz, and x and p do not commute. The first is pure geometry. The second is the quantum input, and it is the same non-commutation that makes the order of gates matter in a circuit."),
        callout("What the sketch shows", "The principle is not an extra postulate. It follows from describing states as vectors and observables as operators. Any theory with that structure and a non-zero commutator has an uncertainty relation."),
      ],
    },
    {
      id: "worked",
      heading: "More worked problems, with full solutions",
      blocks: [
        example(
          "A proton in a nucleus",
          "A proton is confined to a region of about Δx = 10⁻¹⁵ m. What is its minimum momentum spread, and the kinetic energy scale it implies?",
          "Δp ≥ ħ / (2Δx) = 1.0546 × 10⁻³⁴ / (2 × 10⁻¹⁵) = 5.27 × 10⁻²⁰ kg·m/s.",
          "Taking p about equal to Δp, the kinetic energy is p² / 2m = (5.27 × 10⁻²⁰)² / (2 × 1.673 × 10⁻²⁷) = 8.3 × 10⁻¹³ J = 5.2 MeV.",
          "So confinement to the size of a nucleus implies energies in the MeV range, a million times the eV scale of atoms. This matches the general fact (background) that nuclear energy scales are of the order of MeV, and it follows from the same relation with a much smaller Δx and a heavier particle."
        ),
        example(
          "A dust grain",
          "A grain of mass 1 μg (10⁻⁹ kg) has its position known to 1 μm. What is the velocity spread forced by the principle?",
          "Δv ≥ ħ / (2 m Δx) = 1.0546 × 10⁻³⁴ / (2 × 10⁻⁹ × 10⁻⁶) = 5.3 × 10⁻²⁰ m/s.",
          "In a year (3.16 × 10⁷ s) that would shift the position by about 1.7 × 10⁻¹² m, about 1/60 of an atom’s diameter (taking 10⁻¹⁰ m), so even over a year nothing observable happens."
        ),
        example(
          "An electron located to a micrometre",
          "Now the same position knowledge for an electron.",
          "Δv ≥ 1.0546 × 10⁻³⁴ / (2 × 9.109 × 10⁻³¹ × 10⁻⁶) = 57.9 m/s.",
          "That is about 17% of the speed of sound in air (340 m/s). Even a loosely confined electron has a noticeable velocity spread, and the packet spreads accordingly, which is why electron beams need focusing."
        ),
        example(
          "A Gaussian packet specified by its width",
          "An electron has a Gaussian wave of position spread σₓ = 2 nm. What are σₖ and Δp for the minimum-uncertainty case?",
          "For a Gaussian σₓ σₖ = 1/2, so σₖ = 1/(2 × 2 nm) = 0.25 nm⁻¹.",
          "Δp = ħ σₖ = 1.0546 × 10⁻³⁴ × 0.25 × 10⁹ = 2.64 × 10⁻²⁶ kg·m/s, and Δx Δp = 2 × 10⁻⁹ × 2.64 × 10⁻²⁶ = 5.27 × 10⁻³⁵ = ħ/2, as required."
        ),
        example(
          "A slit and a screen",
          "Light of wavelength 500 nm passes through a slit 0.02 mm wide onto a screen 2.0 m away. Where is the first dark fringe?",
          "θ ≈ λ / a = 500 × 10⁻⁹ / 2 × 10⁻⁵ = 0.025 rad.",
          "y = L θ = 2.0 × 0.025 = 0.050 m = 50 mm from the centre. So the central bright band is about 100 mm wide, five thousand times the slit’s width."
        ),
      ],
    },
    {
      id: "algorithms",
      heading: "Where non-commuting measurements show up in algorithms",
      blocks: [
        p("The qubit version of the principle is not only a curiosity. Several standard algorithmic ideas rest on it."),
        ul(
          "Hadamard gates change basis. A state that is sharp in Z (|0⟩) becomes sharp in X (|+⟩) and fully random in Z. Interference-based algorithms use exactly this: they spread information into a basis where it can interfere, then rotate back.",
          "Phase information is invisible to Z measurements. The states |+⟩ and |−⟩ give the same Z statistics (a 50–50 split), yet they are perfectly distinguishable in X. Algorithms such as Deutsch–Jozsa and phase estimation encode the answer in phase and rotate it into the measured basis at the end.",
          "Readout errors and basis choice. Measuring in the wrong basis gives randomness, a common source of confusing results for beginners, and one of the first things to check when a circuit gives a flat histogram.",
          "State tomography needs all three Pauli bases, as the Bloch table showed. The number of measurement settings grows with the number of qubits, which is one reason full tomography is only practical for a few qubits."
        ),
        example(
          "How many copies to distinguish |+⟩ from |−⟩ in the Z basis?",
          "Both states give 0 and 1 with probability ½ each when measured in Z.",
          "No number of Z measurements can tell them apart, because the statistics are identical.",
          "A single X measurement tells them apart with certainty: |+⟩ always gives +1 and |−⟩ always gives −1.",
          "So the information was there all along, just in a variable that does not commute with the one being measured. This is the practical meaning of ΔX = 0 and ΔZ = 1 for |+⟩."
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary table",
      blocks: [
        table(
          ["Idea", "Statement", "Number to remember"],
          [
            ["Position–momentum", "Δx Δp ≥ ħ/2", "ħ = 1.0546 × 10⁻³⁴ J·s"],
            ["Wave packets", "Gaussian σₓσₖ = 1/2 (the minimum)", "Squeezing one spread widens the other"],
            ["Spreading time", "τ = 2mσ₀²/ħ", "Electron at 1 nm: 1.7 × 10⁻¹⁴ s; baseball at 1 mm: about 10²⁷ s"],
            ["General rule", "ΔA ΔB ≥ ½|⟨[A, B]⟩|", "Only non-commuting pairs trade off"],
            ["Qubit", "ΔX² + ΔY² + ΔZ² = 2", "Fixed budget shared among three axes"],
            ["Zero-point energy", "Confinement raises the minimum energy", "Electron in 0.1 nm box: 37.6 eV"],
            ["Eavesdropping", "Wrong basis gives a random result", "25% error for intercept-and-resend"],
          ],
          "The main results of the lesson in one table."
        ),
        p("If you remember one thing, remember that the principle is about states and spreads, that it comes from describing states as waves (or vectors), and that it matters exactly when ħ/(2Δx) is comparable to the momentum scale of the system. Everything else is that statement applied to particular cases."),
      ],
    },
    {
      id: "more-practice",
      heading: "More practice",
      blocks: [
        check(
          ["An electron is in a Gaussian packet with σₓ = 0.5 nm. What are the minimum σₖ and Δv?", "σₖ = 1 nm⁻¹. Δp = ħσₖ = 1.05 × 10⁻²⁵ kg·m/s, so Δv = 1.16 × 10⁵ m/s."],
          ["How long does it take a 1 nm electron packet to double in width? (Use σ(t) = σ₀√(1 + (t/τ)²).)", "Doubling needs √(1 + (t/τ)²) = 2, so t = √3 τ = 1.73 × 1.73 × 10⁻¹⁴ s = 3.0 × 10⁻¹⁴ s."],
          ["A qubit has Bloch vector (0.6, 0, 0.8). Find ΔX, ΔY and ΔZ, and check the sum of squares.", "ΔX = √(1 − 0.36) = 0.8, ΔY = 1, ΔZ = √(1 − 0.64) = 0.6. Squares: 0.64 + 1 + 0.36 = 2."],
          ["In intercept-and-resend with an eavesdropper who guesses the basis at random, what error rate appears on sifted bits?", "25%."],
          ["A slit narrows from 0.1 mm to 0.05 mm. What happens to the angle of the first diffraction minimum?", "It doubles, since θ ≈ λ/a."],
          ["An electron is confined in a 0.5 nm box. Is E₁ larger or smaller than for 1 nm, and by what factor?", "Larger, by a factor of 4, because E₁ ∝ 1/L²: 0.376 × 4 = 1.50 eV."],
          ["Why does the baseball’s spreading time of about 10²⁷ s mean ‘no spreading’ in practice?", "That is about 10¹⁹ years, far longer than any experiment or the age of the universe, so the width stays at its starting value."],
          ["A state of lifetime 1 μs has what minimum frequency spread by Δf = 1/(4πτ)?", "1/(4π × 10⁻⁶) = 79.6 kHz."],
        ),
      ],
    },
    {
      id: "general",
      heading: "The general rule for any two observables",
      blocks: [
        p("The position–momentum relation is one case of a general inequality. For two observables A and B, with commutator [A, B] = AB − BA,"),
        math(["ΔA · ΔB ≥ ½ |⟨[A, B]⟩|"], "General uncertainty relation (usually credited to Robertson, a fact I give as background)."),
        p("If the two observables commute, [A, B] = 0, the right side is zero and there is no such trade-off. They can be sharp together. This is why position and position-in-another-direction can both be known, but position and momentum along the same axis, where [x, p] = iħ, cannot."),
        table(
          ["Pair", "Commutator", "Can both be sharp?"],
          [
            ["x and p (same axis)", "iħ", "No"],
            ["x and y", "0", "Yes"],
            ["Spin along x and along z", "2i × (spin along y), in Pauli units", "Not in general"],
            ["Energy and time-evolution of a stationary state", "0", "Yes, for energy eigenstates"],
          ],
          "Only non-commuting pairs trade off."
        ),
        p("Some people state “energy–time uncertainty”. Time is not an operator in the same way, and the relation has several different meanings, so I do not use it as a rule here."),
      ],
    },
    {
      id: "qubit",
      heading: "A qubit example",
      blocks: [
        p("For a qubit, the Pauli matrices X, Y, Z satisfy [X, Y] = 2iZ. The general inequality then gives ΔX · ΔY ≥ |⟨Z⟩|."),
        example(
          "A qubit in |0⟩",
          "The state |0⟩ has ⟨Z⟩ = 1, so the bound says ΔX · ΔY ≥ 1.",
          "Measuring X on |0⟩ gives +1 or −1 with equal probability, so ⟨X⟩ = 0 and ΔX = 1. The same holds for Y, giving ΔY = 1.",
          "So ΔX · ΔY = 1, exactly the minimum. The state |0⟩ is perfectly sharp for Z (ΔZ = 0) but as uncertain as possible for X and Y."
        ),
        p("This is the same fact as the Bloch-sphere picture: a state pointing along z has no information about x or y, so measuring those gives random results. Preparing a qubit that is sharp in all three directions is impossible, which is why the three Pauli measurements together are needed to learn a state (tomography)."),
        callout("Why this matters for quantum computing", "Algorithms rely on states that are sharp in one basis and spread out in another. Measuring in the wrong basis gives random results, and this is exactly the uncertainty relation at work. It is also why quantum key distribution can detect eavesdropping: an eavesdropper cannot measure in two incompatible bases at once."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Misconception", "Better statement"],
          [
            ["“It is about clumsy instruments disturbing the particle”", "It is a property of the state. Even perfect instruments obey it, because the spreads are over identical preparations."],
            ["“The particle really has a position and momentum, we just can’t know them”", "That is one interpretation. In standard theory the state does not have sharp values for both."],
            ["“It means everything is fuzzy”", "For large objects the minimum spreads are far below anything measurable, as the baseball shows."],
            ["“It forbids measuring position very precisely”", "You can measure position as precisely as you like. The momentum spread of the state afterwards is then large."],
            ["“Energy can be borrowed for short times”", "That is a loose popular phrase that I do not endorse. Use the commutator rule instead."],
          ],
          "Misconceptions about uncertainty."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["A proton is confined to Δx = 10⁻¹⁵ m (the size of a nucleus). What is the minimum Δp?", "Δp ≥ 1.0546 × 10⁻³⁴ / (2 × 10⁻¹⁵) = 5.3 × 10⁻²⁰ kg·m/s."],
          ["If you halve Δx, what happens to the minimum Δp?", "It doubles."],
          ["A 1 g bead has Δx = 1 μm. What is the minimum Δv?", "Δp ≥ 5.3 × 10⁻²⁹, so Δv ≥ 5.3 × 10⁻²⁶ m/s."],
          ["Why can x and y be both sharp but x and p_x cannot?", "x and y commute, so the commutator is zero. [x, p_x] = iħ."],
          ["A qubit is in |0⟩. What is the minimum ΔX · ΔY, and what is the actual value?", "1 and 1."],
          ["What is the product σₓσₖ for a Gaussian packet?", "0.5."],
          ["Does the uncertainty relation depend on how good the detector is?", "No. It is about the spread of results over identically prepared states."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Mechanics", url: "https://plato.stanford.edu/Entries/qm/", publisher: "Stanford Encyclopedia of Philosophy", note: "Opened in an earlier lesson. Formalism for states, observables and commutation." },
    { title: "SciPy physical constants (CODATA)", url: "https://docs.scipy.org/doc/scipy/reference/constants.html", publisher: "SciPy documentation", note: "Source of the constants used in the calculations; the values were obtained by running scipy.constants locally, not by quoting the page." },
  ],
};
