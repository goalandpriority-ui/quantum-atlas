import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const duplexLesson: Lesson = {
  slug: "wave-particle-duality-double-slit",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Waves, Particles and the Double-Slit Experiment",
  seoTitle: "The Double-Slit Experiment Explained: Wave-Particle Duality, Single Electrons, C60 Molecules and Which-Way Information",
  description:
    "The double-slit experiment explained step by step: the fringe pattern for light, the build-up from one electron at a time, the carbon-60 molecule experiment, why watching which slit destroys the pattern, and how amplitudes add. With worked numbers and a simulation.",
  intro: [
    "The double-slit experiment is the standard way to show that the quantum world does not behave like either little balls or ordinary waves. Richard Feynman is often quoted as saying it contains the only mystery of quantum mechanics. Whatever one thinks of that, it is the best single experiment for seeing the central rule of the theory: when there are two indistinguishable ways for something to happen, you add amplitudes, not probabilities.",
    "This lesson builds the experiment from the beginning. First we see what balls and waves would each do. Then we compute the fringes for light and see how they arise. Then comes the surprising part: the same pattern builds up even when particles go through one at a time, and even for large molecules. We simulate the build-up and look at the numbers. Finally we see what happens when the path is known, why that kills the pattern, and how this connects to decoherence and to quantum computing.",
    "You should read the previous lesson on what quantum mechanics is, though the ideas here need only school algebra. Everything calculated is computed by me, and claims about specific experiments are limited to what I could verify. Where I could open only a title or an abstract, I say so.",
  ],
  youWillLearn: [
    "What balls and waves each predict for two slits, and how to calculate fringe spacing for light.",
    "How a pattern builds up one detection at a time, with a simulation and its statistics.",
    "What the carbon-60 experiment showed, with its numbers.",
    "Why learning which slit a particle used destroys the pattern, and a formula relating path knowledge to fringe visibility.",
    "The rule: add amplitudes when paths are indistinguishable, probabilities when they are not.",
    "How this rule underlies interference in quantum algorithms and decoherence in hardware.",
  ],
  prerequisites: [{ slug: "what-is-quantum-mechanics", title: "What Is Quantum Mechanics?" }],
  next: [
    { slug: "schrodingers-cat-and-measurement", title: "Schrödinger’s Cat and the Measurement Problem" },
    { slug: "uncertainty-principle", title: "The Uncertainty Principle" },
    { slug: "superposition", title: "Superposition" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the Physics World report on the 1999 carbon-60 experiment of Arndt, Zeilinger and colleagues, which gives the grating, speed, wavelength and the interpretation quoted below. I could open only the title and citation of Tonomura and colleagues’ 1989 single-electron paper, not its body, so I give no numbers from it. All calculations and the simulation are my own, made with numpy. The relation between which-way information and fringe visibility, the history of Young’s experiment, and statements about later experiments are standard background that I did not look up, and the text says so.",
  sections: [
    {
      id: "expect",
      heading: "What balls and waves would do",
      blocks: [
        p("Imagine a wall with two narrow slits, a source on one side and a screen on the other. What appears on the screen depends on what the source sends."),
        table(
          ["Source", "Prediction", "Pattern on the screen"],
          [
            ["Small balls (bullets, grains of sand)", "Each ball goes through one slit or the other, and the counts from the two slits add", "Two broad bumps, one behind each slit"],
            ["Water waves or light waves", "A wave goes through both slits, and the two outgoing waves overlap and add with their signs", "Alternating bright and dark bands called fringes"],
          ],
          "Two classical expectations."
        ),
        p("Light gave the first clear answer: shining light through two slits produces fringes, which supports the wave picture. This experiment is usually credited to Thomas Young in the early 1800s, which I give as background. For waves, the bands appear because of interference. At a point on the screen the two waves travel different distances, and if the path difference is a whole number of wavelengths they arrive in step and add up, while if it is a half-integer number of wavelengths they arrive out of step and cancel."),
      ],
    },
    {
      id: "light",
      heading: "Fringes for light, worked",
      blocks: [
        p("Let the slits be a distance d apart and the screen a distance L away. At height y on the screen, the path difference between the two slits is about d y / L when y is small compared with L. Bright fringes occur where this equals mλ, for m = 0, 1, 2, and so on. So neighbouring bright fringes are separated by"),
        math(["Δy = λ L / d"], "Fringe spacing for two narrow slits, when d is much smaller than L."),
        example(
          "Red laser light",
          "Wavelength λ = 633 nm (a helium–neon laser), slit separation d = 0.25 mm, screen at L = 1.0 m.",
          "Δy = 633 × 10⁻⁹ m × 1.0 m / 0.25 × 10⁻³ m = 2.53 mm.",
          "The fringes are about 2.5 mm apart, easy to see on a wall. If you halve the slit separation the spacing doubles, and if you use blue light with a shorter wavelength the fringes move closer together.",
          "The brightness at height y follows I = I₀ cos²(π d y / (λ L)), where I₀ is the maximum brightness. At the centre (y = 0) the waves are in step and the screen is brightest, and half a fringe away it is dark."
        ),
        p("That is the wave story, and it is complete for light as long as we have lots of light. The quantum puzzle begins when we turn the source down so low that only one particle is in the apparatus at a time."),
      ],
    },
    {
      id: "single",
      heading: "One particle at a time",
      blocks: [
        p("When the source is dimmed, light and electrons both arrive at the screen one particle at a time, each making a single spot. Each spot is a localised hit, like a particle. Yet the spots do not land at random: they accumulate into the fringe pattern. A paper by Tonomura and colleagues in the American Journal of Physics in 1989, titled “Demonstration of single-electron buildup of an interference pattern”, reports this for electrons. I could open only its title and citation, so I give no numbers from it."),
        diagram("fringe-buildup", "Detections building up a two-slit pattern. Each dot is one particle. The pattern is simulated with the probability rule I derived above, using my own code."),
        p("To see what the build-up looks like in numbers, I simulated particles landing with probability proportional to 1 + cos(2πx / period), the pattern for two slits, over one fringe period. The bright half of the fringe (within a quarter period of the centre) should receive a fraction 1/2 + 1/π = 0.818 of the particles."),
        table(
          ["Particles detected N", "In the bright half", "In the dark half", "Fraction in bright half"],
          [
            ["10", "9", "1", "0.90"],
            ["100", "83", "17", "0.83"],
            ["1,000", "824", "176", "0.824"],
            ["100,000", "81,878", "18,122", "0.819"],
          ],
          "Simulated counts with seed 5, computed with numpy. The expected fraction is 0.818, and the statistical spread for N = 100 is about 3.9 counts."
        ),
        p("With 10 particles the pattern is invisible, and with 100 it is just visible in the counts. With 100,000 it matches the prediction to three digits. Each individual particle gives no hint of the pattern; the pattern exists only in the statistics of many."),
        callout("The key fact", "Whether one particle goes through at a time or a million, the distribution of where particles land is the same. A particle “knows” about both slits even though it makes only one spot. That is what is meant by saying the particle interferes with itself."),
      ],
    },
    {
      id: "envelope",
      heading: "Real slits: the single-slit envelope",
      blocks: [
        p("Real slits have a width a, not zero, and each slit on its own spreads light by diffraction. The two-slit fringes therefore sit inside a broad envelope given by the single-slit pattern, I ∝ sinc²(π a y / λL), which first falls to zero at y = λL / a."),
        example(
          "The same laser, with slits 0.05 mm wide",
          "Keep λ = 633 nm, d = 0.25 mm and L = 1.0 m, and let each slit be a = 0.05 mm wide.",
          "The envelope’s first zero is at y = 633 × 10⁻⁹ × 1.0 / 0.05 × 10⁻³ = 12.7 mm. The fringes are 2.53 mm apart, and the ratio d / a = 5.",
          "Relative brightness of the bright fringes, counted from the centre: m = 0 is 1.00, m = 1 is 0.875, m = 2 is 0.573, m = 3 is 0.255, m = 4 is 0.055, and m = 5 falls exactly on the envelope’s zero, so it is missing.",
          "So the central diffraction peak holds 9 bright fringes, from m = −4 to m = 4, and the fringe at m = ±5 is absent. This is the pattern you see on a wall."
        ),
        p("The envelope is also a reminder that everything here is about amplitudes. The envelope comes from adding amplitudes across the width of each slit, and the fringes come from adding amplitudes from the two slits. The same rule, applied twice, gives the whole pattern."),
      ],
    },
    {
      id: "sim",
      heading: "A short simulation you can run",
      blocks: [
        p("The build-up above is easy to reproduce. The simulation below draws random positions and accepts each with probability proportional to the two-slit intensity (rejection sampling), the same way a detector “selects” where a particle lands. Counting the hits in the bright half of one fringe, I got the table in the previous section."),
        math([
          "import numpy as np",
          "rng = np.random.default_rng(5)",
          "",
          "def bright_half(N):",
          "    hits = []",
          "    while len(hits) < N:",
          "        x = rng.uniform(-0.5, 0.5, 4 * N)      # position in one fringe period",
          "        u = rng.uniform(0, 2, 4 * N)",
          "        hits.extend(x[u < 1 + np.cos(2 * np.pi * x)])   # accept with prob ~ I(x)",
          "    x = np.array(hits[:N])",
          "    return (abs(x) < 0.25).sum()                # bright half of the fringe",
          "",
          "for N in (10, 100, 1000, 100000):",
          "    b = bright_half(N); print(N, b, N - b, round(b / N, 3))",
        ], "The simulation behind the table. Run with seed 5, it prints 9, 83, 824 and 81,878 bright-half hits, as in the table."),
        p("Try a different seed and you will get slightly different counts, with a spread of about √(N p (1 − p)). The pattern is not in any single detection. It lives in the probabilities, and the simulation only reveals it once N is large enough."),
      ],
    },
    {
      id: "c60",
      heading: "Not just electrons: carbon-60 molecules",
      blocks: [
        p("Is this a property of tiny particles only? Markus Arndt, Anton Zeilinger and colleagues at the University of Vienna tested it with a molecule that is anything but tiny: carbon-60, a hollow cage of sixty carbon atoms. According to the Physics World report on the 1999 experiment, they sent a narrow beam of C60 through a silicon nitride grating with slits 50 nm wide and a period of 100 nm, and detected the molecules by ionising them with a laser and counting the ions. They saw a central maximum and two first-order diffraction peaks."),
        table(
          ["Quantity", "Value", "Source"],
          [
            ["Molecule", "C60, mass about 720 atomic mass units (1.20 × 10⁻²⁴ kg)", "Computed from the atomic mass"],
            ["Most probable speed", "220 m/s", "Physics World report"],
            ["de Broglie wavelength", "2.5 pm (computed 2.52 pm)", "Report, and my calculation from λ = h / m v"],
            ["Grating period and slit width", "100 nm and 50 nm", "Physics World report"],
            ["Wavelength relative to the molecule’s size", "about 400 times smaller than its diameter", "Report, and my calculation using a diameter of about 1 nm"],
            ["First-order diffraction angle", "λ / d = 2.5 × 10⁻⁵ rad", "My calculation"],
          ],
          "The C60 experiment. The computed values agree with the report."
        ),
        p("Two features deserve comment. First, the wavelength is hundreds of times smaller than the molecule, yet the molecule still diffracts. The interference is not about the size of the object relative to its wavelength but about the coherence of the molecule’s path, which is the next topic. Second, the report says interference appeared even with only one molecule in the apparatus at a time, and quotes the team: “each carbon-60 molecule interferes with itself only”."),
        p("The report also says the researchers expected thermally excited molecules to emit photons, and that such emission, which could reveal which slit a molecule used, would destroy the pattern. The mere possibility of such knowledge is enough. The experiment therefore doubles as a measurement of how well the molecules were isolated from their surroundings. According to the report, the team planned to test larger molecules, possibly even viruses, to see where quantum behaviour gives way to classical behaviour. I did not open a source for what later experiments achieved."),
      ],
    },
    {
      id: "which",
      heading: "What happens if you find out which slit",
      blocks: [
        p("Suppose you try to find out which slit each particle uses, for example by placing a detector near one slit. Then the fringes disappear and the two-bump pattern of balls appears. The loss of fringes is not caused by a clumsy kick that scrambles the particles. It occurs because the record of the path, in principle available, makes the two routes distinguishable."),
        p("The rule is a clean one:"),
        ul(
          "If the two paths are indistinguishable, even in principle, you add the amplitudes for the two paths and then square: P = |a₁ + a₂|².",
          "If the paths are distinguishable, you square each amplitude and then add: P = |a₁|² + |a₂|²."
        ),
        example(
          "Adding amplitudes, with numbers",
          "Let each path have amplitude 1/√2 in magnitude, and let the two paths differ in phase by Δ at a point on the screen. The first rule gives P = |1/√2 + e^{iΔ}/√2|² = (1 + cos Δ).",
          "Normalised so that the maximum is 1: P = (1 + cos Δ) / 2.",
          "At Δ = 0 (in step), P = 1. At Δ = π/2, P = 0.5. At Δ = π (opposite), P = 0, a dark fringe.",
          "With the paths distinguishable, P = 1/2 + 1/2 = 0.5 at every point, a flat distribution. The fringes are gone."
        ),
        p("Notice what changed between the two cases: nothing about the particle’s own motion. What changed is whether the world contains a record of the path. In the carbon-60 experiment, an emitted photon would be such a record."),
        h3("A formula for partial knowledge"),
        p("What if you gain only partial path information? A standard result, which I give as background and did not look up, relates the visibility of the fringes V to a measure D of how well you can tell the paths apart (0 for no information, 1 for complete knowledge): V² + D² ≤ 1, with equality for a pure state. Taking equality, V = √(1 − D²)."),
        table(
          ["Path distinguishability D", "Fringe visibility V = √(1 − D²)"],
          [
            ["0 (no information)", "1.00"],
            ["0.6", "0.80"],
            ["0.8", "0.60"],
            ["1 (complete knowledge)", "0"],
          ],
          "The trade-off between path knowledge and fringe visibility, computed from the formula."
        ),
        p("So the pattern does not switch off suddenly. It fades as information leaks, and this gradual fading is exactly what the lessons on decoherence and noise describe in the language of density matrices and channels."),
      ],
    },
    {
      id: "duality",
      heading: "Wave, particle, or neither?",
      blocks: [
        p("The phrase “wave–particle duality” suggests an object that switches between two forms. A better way to say it is that quantum objects are neither classical waves nor classical particles. They are described by amplitudes. Between the source and the detector the amplitudes propagate and add like waves. At the detector, the object is found at one place, like a particle, with a probability given by the squared amplitude."),
        table(
          ["Stage", "What happens", "Described by"],
          [
            ["Emission", "A single quantum object is prepared", "A state (a vector of amplitudes)"],
            ["Passage through the slits", "Amplitudes for both routes exist and propagate", "The Schrödinger equation, which is linear"],
            ["Overlap", "Amplitudes add, with their phases", "Linear superposition"],
            ["Detection", "One spot appears at random", "Born’s rule: probability = |amplitude|²"],
            ["Many repetitions", "The spots form fringes", "The statistics of the probability rule"],
          ],
          "The same description covers every stage. There is no point at which the object becomes a wave and then a particle."
        ),
      ],
    },
    {
      id: "qc",
      heading: "Why this matters for quantum computing",
      blocks: [
        p("Every quantum algorithm is a double-slit experiment with more slits. A Hadamard gate splits a qubit into two paths, a phase gate changes the relative phase, and a second Hadamard recombines the paths so that they interfere. The superposition lesson showed that this is exactly what a Mach–Zehnder interferometer does with light. In a larger algorithm the same idea is used with 2ⁿ paths, and the algorithm is designed so that wrong answers interfere destructively and right answers constructively."),
        p("The which-way rule is also the physical meaning of decoherence. A qubit loses its ability to interfere when information about its state leaks into the environment, for example when a stray photon or a vibration records which path it took. The visibility formula above becomes, in a circuit, the loss of a qubit’s coherence over time. The coherence times T₁ and T₂ in the hardware lessons are measurements of how long a qubit’s paths remain indistinguishable."),
        table(
          ["Double-slit idea", "In a quantum computer"],
          [
            ["Two indistinguishable paths", "A superposition of two basis states"],
            ["Relative phase at the screen", "A phase gate or the phase from an oracle"],
            ["Overlapping of waves", "A second Hadamard gate"],
            ["Which-way information in the environment", "Decoherence, which reduces T₂"],
            ["Fringe visibility", "How well an interference-based algorithm works"],
            ["Statistics of many spots", "Counts over many shots"],
          ],
          "A dictionary between the experiment and quantum circuits."
        ),
      ],
    },
    {
      id: "scale",
      heading: "Wavelengths from electrons to dust",
      blocks: [
        p("The de Broglie relation λ = h / (m v) tells you how hard it is to see interference with a given object. A bigger mass or a faster speed means a smaller wavelength, and a smaller wavelength means a finer grating is needed and the pattern is harder to resolve."),
        table(
          ["Object", "Mass and speed", "de Broglie wavelength"],
          [
            ["Electron accelerated through 54 V", "9.11 × 10⁻³¹ kg, about 4.4 × 10⁶ m/s", "0.167 nm"],
            ["Thermal neutron", "1.67 × 10⁻²⁷ kg at 2,200 m/s", "0.180 nm"],
            ["Helium atom at room temperature", "6.6 × 10⁻²⁷ kg at about 1,260 m/s", "79 pm"],
            ["C60 molecule", "1.20 × 10⁻²⁴ kg at 220 m/s", "2.5 pm"],
            ["A 1 nanogram speck of dust moving at 1 mm/s", "10⁻¹² kg at 10⁻³ m/s", "6.6 × 10⁻²⁰ m"],
            ["A baseball", "0.145 kg at 40 m/s", "1.1 × 10⁻³⁴ m"],
          ],
          "Wavelengths computed with SciPy’s constants. The helium speed is the mean thermal speed at 300 K, an approximation."
        ),
        p("Even a nanogram speck of dust drifting at 1 mm/s has a de Broglie wavelength about five orders of magnitude smaller than an atomic nucleus (roughly 10⁻¹⁵ m, a figure I give as background). The experiments that show interference for molecules are hard not because the wavelengths are impossible to resolve, though they are small, but because every extra atom is another chance for something to record the path."),
        callout("Why bigger is harder", "A molecule with many atoms has many internal motions that can emit photons, collide with gas, or be disturbed by fields. Each such event is a potential which-way record. The practical limit on matter-wave interference is isolation, not size."),
      ],
    },
    {
      id: "decay",
      heading: "From fringes to coherence times",
      blocks: [
        p("In a quantum computer the same idea appears as a decay. Suppose a qubit’s ability to interfere, its fringe visibility, shrinks exponentially with time as V(t) = e^{−t/T₂}, where T₂ is the coherence time. This is the simplest model of dephasing."),
        table(
          ["Time t / T₂", "Visibility V = e^(−t/T₂)"],
          [
            ["0", "1.00"],
            ["1", "0.37"],
            ["2", "0.14"],
            ["3", "0.05"],
          ],
          "A simple dephasing model. After three coherence times only about 5% of the interference contrast remains."
        ),
        p("A circuit that takes longer than a few T₂ to run therefore gives results in which the interference that the algorithm needs has largely washed out. This is the reason gate speed compared with T₂ is one of the most important numbers for any quantum hardware, and the reason the double-slit experiment is the right place to start thinking about it."),
      ],
    },
    {
      id: "mzi",
      heading: "The same physics in a circuit: the Mach–Zehnder interferometer",
      blocks: [
        p("The double-slit experiment has a cleaner cousin in which the two paths are explicit. In a Mach–Zehnder interferometer, a beam splitter sends a photon into a superposition of two arms. A phase shifter delays one arm by an angle φ. A second beam splitter recombines the arms, and two detectors record where the photon exits. For qubits, this is the circuit H, then a phase gate, then H."),
        math([
          "|0⟩  →  H  →  (|0⟩ + |1⟩)/√2  →  phase on arm 1  →  (|0⟩ + e^{iφ}|1⟩)/√2  →  H  →  output",
          "P(exit 0) = cos²(φ/2),     P(exit 1) = sin²(φ/2)",
        ], "The interferometer as a circuit. The first H is the first beam splitter, the phase gate is the delay, and the second H is the second beam splitter."),
        table(
          ["Phase φ", "P(detector 0)", "P(detector 1)", "In 10,000 simulated photons, detector 0 fires"],
          [
            ["0", "1.000", "0.000", "10,000"],
            ["π/2", "0.500", "0.500", "5,004"],
            ["2π/3", "0.250", "0.750", "–"],
            ["π", "0.000", "1.000", "0"],
          ],
          "Computed with 2×2 matrices (the Hadamard gate for the beam splitters) and a seeded random simulation for the last column."
        ),
        p("The table shows the whole logic of quantum interference in four rows. With no phase difference, the two paths add at detector 0 and cancel at detector 1, so every photon is detected at 0. A half-wave of delay (φ = π) flips this completely. This circuit is the pattern behind the Hadamard test, phase estimation, and Deutsch–Jozsa, all of which write information into a phase and then use interference to turn it into a probability."),
        callout("Which path did it take?", "If each photon took just one arm, the second beam splitter would send it to either detector with probability ½, so detector 1 would fire half the time. With φ = 0 it never fires. That requires both arms to contribute amplitudes."),
      ],
    },
    {
      id: "bomb",
      heading: "Using interference to detect a bomb without setting it off",
      blocks: [
        p("A famous thought experiment, usually named after Elitzur and Vaidman (background), shows how strange the rules are. Suppose an arm of the interferometer may or may not contain a bomb that explodes when a photon enters it. With the bomb absent, the previous section says every photon ends at detector 0. Now see what happens when the bomb is present."),
        ol(
          "The first beam splitter sends the photon into a superposition of the two arms, with probability ½ each.",
          "If the photon goes into the arm with the bomb (probability ½), the bomb explodes and the experiment ends.",
          "If it goes into the other arm (probability ½), the photon reaches the second beam splitter alone, with no partner to interfere with. It exits at detector 0 or detector 1 with probability ½ each."
        ),
        table(
          ["Outcome with the bomb present", "Probability"],
          [
            ["The bomb explodes", "0.50"],
            ["Click at detector 0 (this also happens with no bomb, so no information)", "0.25"],
            ["Click at detector 1 (impossible with no bomb, so the bomb must be there)", "0.25"],
          ],
          "Computed with the same 2×2 matrices, with the bomb arm removed from the state."
        ),
        p("In a quarter of the runs, a click at detector 1 proves that a bomb is present, although the photon never touched it. The information comes from the fact that the interference would have been there if the bomb had been absent. Interaction-free detection of this kind is real physics, but as stated it works only part of the time; I do not describe the refinements that raise the success probability, since I did not look them up."),
      ],
    },
    {
      id: "eraser",
      heading: "Erasing the which-way information",
      blocks: [
        p("Earlier I said that learning which slit the particle used destroys the fringes. What if you learn the path and then ‘un-learn’ it? Tag the two paths with orthogonal polarisations, say horizontal for slit 1 and vertical for slit 2. Since the tags are perfectly distinguishable, the fringe visibility drops to zero and the screen shows a flat pattern."),
        p("Now put a polariser at 45° in front of the detector, which can no longer tell H from V. Counting only the photons that pass a diagonal polariser, the fringes return. Counting only those that pass the anti-diagonal polariser, the fringes return too, but shifted by half a period (bright where the other was dark)."),
        table(
          ["Phase φ (position on the screen)", "Diagonal subset, ½(1 + cos φ)", "Anti-diagonal subset, ½(1 − cos φ)", "Sum of both, no sorting"],
          [
            ["0", "1.00", "0.00", "1.00"],
            ["π/2", "0.50", "0.50", "1.00"],
            ["π", "0.00", "1.00", "1.00"],
            ["3π/2", "0.50", "0.50", "1.00"],
          ],
          "Computed from the two subset formulas. Each subset shows full fringes, but the sum is flat, as if the tags had been left in place."
        ),
        p("The message is that the interference never disappeared: it was hidden in correlations between the screen position and the tag, and a measurement that does not reveal the tag brings it out in each subset. If you do not sort the photons, you see only the flat sum. This is the same bookkeeping as in the cat lesson, where the coherence moved into correlations with an apparatus. It also means that the ‘erasure’ cannot be used to send a message, because the unsorted pattern is flat whatever the experimenter does at the polariser."),
      ],
    },
    {
      id: "partial",
      heading: "Partial information: the visibility table",
      blocks: [
        p("Between ‘no which-way information’ and ‘complete which-way information’ there is a continuum. If the path distinguishability is D (0 means the paths are indistinguishable, 1 means perfectly distinguishable), the best possible fringe visibility is V = √(1 − D²), and I computed the values below."),
        table(
          ["Distinguishability D", "Maximum visibility V = √(1 − D²)", "Meaning"],
          [
            ["0", "1.000", "Full fringes"],
            ["0.2", "0.980", "A weak hint of the path costs 2% of the contrast"],
            ["0.5", "0.866", "Even moderate knowledge leaves most of the contrast"],
            ["0.8", "0.600", "Substantial knowledge, 60% contrast left"],
            ["0.9", "0.436", "Little contrast left"],
            ["1", "0.000", "No fringes"],
          ],
          "Computed from the relation. It shows that the loss is gradual and quadratic for small D: a small amount of which-way information costs very little contrast."
        ),
        p("This table is why practical interferometers can tolerate a little stray coupling to the environment, and why the demand on isolation becomes sharp only as the coupling approaches full which-way information. It is also the continuous version of the decoherence coherence factor of the previous lesson."),
      ],
    },
    {
      id: "summary",
      heading: "Summary of the numbers",
      blocks: [
        table(
          ["Idea", "Number or formula"],
          [
            ["Fringe spacing", "Δy = λL/d; 633 nm, 0.25 mm, 1 m gives 2.53 mm"],
            ["Single-slit envelope zero", "y = λL/a; 12.7 mm for a = 0.05 mm"],
            ["Build-up with N particles", "Bright-half hits: 9, 83, 824, 81,878 for N = 10, 100, 1000, 100,000"],
            ["C60 molecule", "220 m/s, wavelength 2.5 pm"],
            ["Which-way information", "V = √(1 − D²)"],
            ["Mach–Zehnder", "P(0) = cos²(φ/2)"],
            ["Bomb tester (ideal)", "½ explodes, ¼ no information, ¼ bomb detected"],
            ["Dephasing model", "V = e^(−t/T₂): 0.37, 0.14, 0.05 at 1, 2, 3 T₂"],
          ],
          "The main results of the lesson."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Does the particle really go through both slits?"),
        p("The statement is shorthand. The calculation uses amplitudes from both slits, and the particle is never found split in two: a detector at a slit always finds the whole particle in one place. Whether anything more should be said about ‘what the particle really does’ is the subject of the interpretations lesson."),
        h3("Does consciousness matter for the double slit?"),
        p("The mathematics of which-way information does not involve consciousness: any physical record that distinguishes the paths reduces the contrast, whether or not anyone reads it. The eraser example shows that what matters is whether the information could in principle be recovered from the system, not whether a person looks."),
        h3("Why do we see a pattern with one particle at a time?"),
        p("Each particle’s amplitude spreads through both slits and interferes with itself. One detection gives one dot, and the probability of where it lands follows the interference pattern. Only many dots reveal the pattern, as the simulation of 10, 200 and 6,000 detections shows."),
        h3("Could a hidden mechanism explain the pattern?"),
        p("Some interpretations (such as pilot-wave theory) provide one, with definite trajectories. Others do not. They agree on the pattern, so the experiment cannot choose among them."),
        h3("How does this connect to quantum computing?"),
        p("Every algorithm is an interferometer: gates create superpositions, phases encode information, and further gates make wrong answers cancel. The Mach–Zehnder circuit above is the smallest example."),
      ],
    },
    {
      id: "more-practice",
      heading: "More practice",
      blocks: [
        check(
          ["Light of 450 nm passes two slits 0.2 mm apart onto a screen 1.5 m away. What is the fringe spacing?", "450 × 10⁻⁹ × 1.5 / 0.2 × 10⁻³ = 3.375 mm."],
          ["In a Mach–Zehnder interferometer, what phase φ sends 75% of the photons to detector 1?", "sin²(φ/2) = 0.75, so φ/2 = 60° and φ = 120° = 2π/3."],
          ["With the bomb present, what is the probability that a click at detector 1 occurs?", "0.25."],
          ["In the eraser table, what is the diagonal-subset probability at φ = π?", "0.00. The fringe is dark there, while the anti-diagonal subset is bright."],
          ["If D = 0.6, what is the maximum visibility?", "√(1 − 0.36) = 0.80."],
          ["A thermal neutron (1.675 × 10⁻²⁷ kg at 2,200 m/s) has what de Broglie wavelength?", "6.626 × 10⁻³⁴ / (1.675 × 10⁻²⁷ × 2200) = 0.180 nm."],
          ["After how many coherence times is the visibility e^(−t/T₂) below 0.1?", "t/T₂ > ln 10 = 2.30, so just over 2.3 coherence times."],
        ),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Claim", "Better statement"],
          [
            ["“The electron splits in two and goes through both slits”", "The electron is always detected whole. Its state includes amplitude for both routes, and a statement about “which route” has no definite answer unless it is measured."],
            ["“Observing the electron changes it by disturbing it”", "Disturbance is not the central point. What kills the fringes is the existence of path information, even without any physical kick."],
            ["“Consciousness decides whether there is a pattern”", "The pattern depends on whether a record exists in the world, for example in a detector or an emitted photon. It does not require a person to read it."],
            ["“Only electrons do this”", "Light, electrons, neutrons, atoms and molecules such as C60 have shown interference. The question is how well the object is isolated, not what it is made of."],
            ["“Quantum objects can be in two places, so they can be everywhere”", "The amplitudes are limited by the geometry and the energy. The fringe pattern has dark places where the probability is zero."],
          ],
          "Misconceptions about the double-slit experiment."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["Laser light of wavelength 500 nm passes through slits 0.10 mm apart and falls on a screen 2.0 m away. What is the fringe spacing?", "Δy = λ L / d = 500 × 10⁻⁹ × 2.0 / 0.10 × 10⁻³ = 0.010 m = 10 mm."],
          ["If the slit separation doubles, what happens to the fringe spacing?", "It halves."],
          ["Why do balls make two bumps while waves make fringes?", "Balls’ counts from each slit add. Waves from each slit add with signs, so they can cancel."],
          ["A simulation with N = 100 particles gives 83 in the bright half. Is that consistent with 82 expected?", "Yes. The spread is about √(100 × 0.818 × 0.182) = 3.9, so 83 is well within one spread."],
          ["The C60 molecule has speed 220 m/s and mass 1.196 × 10⁻²⁴ kg. What is its de Broglie wavelength?", "λ = h / m v = 6.626 × 10⁻³⁴ / (1.196 × 10⁻²⁴ × 220) = 2.52 pm."],
          ["For paths with amplitude magnitude 1/√2 and phase difference π/2, what is the normalised probability?", "(1 + cos(π/2)) / 2 = 0.5."],
          ["If path distinguishability D is 0.6, what is the maximum fringe visibility?", "V = √(1 − 0.36) = 0.80."],
          ["Name the double-slit analogue of a Hadamard gate in a quantum circuit.", "The element that splits one path into two, or recombines two paths, for example the slits or a beam splitter."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Wave-particle duality seen in carbon-60 molecules", url: "https://physicsworld.com/a/wave-particle-duality-seen-in-carbon-60-molecules/", publisher: "Physics World", note: "Opened. The Vienna experiment of Arndt, Zeilinger and colleagues: 50 nm slits, 100 nm period, 220 m/s, 2.5 pm wavelength, interference with one molecule at a time." },
    { title: "Demonstration of single-electron buildup of an interference pattern", url: "https://www.famaf.unc.edu.ar/~gcas/cuantica1/tonomura89-young_e-.pdf", publisher: "A. Tonomura et al., American Journal of Physics 57, 117 (1989)", note: "Only the title and citation could be opened, so no numbers from this paper are used." },
    { title: "Quantum Mechanics", url: "https://plato.stanford.edu/Entries/qm/", publisher: "Stanford Encyclopedia of Philosophy", note: "Opened in the previous lesson. The rules for states, composition, dynamics and Born’s rule used here." },
  ],
};
