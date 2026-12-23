import type { Lesson } from "../lessonTypes";
import { p, h3, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const duplexLesson: Lesson = {
  slug: "wave-particle-duality-double-slit",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Waves, Particles and the Double-Slit Experiment",
  seoTitle: "The Double-Slit Experiment Explained: Wave-Particle Duality, Single Electrons, C60 Molecules and Which-Way Information",
  description:
    "The double-slit experiment worked step by step: fringe spacing for light, Hitachi’s one-electron-at-a-time build-up with its numbers, the 1999 carbon-60 experiment, which-way information and the visibility trade-off, a polarisation quantum eraser, the Elitzur–Vaidman bomb test, and the link to qubit coherence. With run code and a circuit simulation.",
  intro: [
    "The double-slit experiment is the cleanest place to see the central rule of quantum mechanics. In the first chapter of the third volume of his Lectures on Physics, Richard Feynman says the two-slit behaviour of electrons has in it the heart of quantum mechanics, and that it contains the only mystery. Whatever one thinks of that claim, the rule it exposes is simple to state: when something can happen in two ways that nothing in the world distinguishes, you add the amplitudes for the two ways and then square; when the ways are distinguishable, you square first and then add.",
    "This lesson builds the experiment up from classical expectations. We compute fringes for light, including the single-slit envelope, then look at what happens when particles pass one at a time, using the numbers Hitachi publishes for its electron experiment and a seeded simulation of the build-up. We then turn to the 1999 carbon-60 experiment, to a table of de Broglie wavelengths computed from CODATA constants, and to the quantitative trade-off between path knowledge and fringe visibility.",
    "The second half shows the same physics in forms a quantum computing reader will recognise: a polarisation quantum eraser, the Mach–Zehnder interferometer as the circuit H, phase, H, the Elitzur–Vaidman bomb test, and the link between fringe visibility and the T₂ times reported for real qubits.",
  ],
  youWillLearn: [
    "What balls and waves each predict for two slits, and how to compute fringe spacing and the single-slit envelope.",
    "How a fringe pattern builds up one detection at a time, using Hitachi’s published electron numbers and a seeded simulation.",
    "What the 1999 carbon-60 experiment reported, and how its 2.5 pm wavelength follows from λ = h / (m v).",
    "Why which-way information destroys fringes, and how the inequality D² + V² ≤ 1 makes this quantitative.",
    "How a polarisation quantum eraser recovers fringes and anti-fringes, with a circuit you can run.",
    "How the Mach–Zehnder interferometer and the Elitzur–Vaidman bomb test map onto the circuit H, phase, H.",
    "How fringe visibility connects to the T₂ coherence times in a stored IBM device snapshot.",
  ],
  prerequisites: [
    { slug: "what-is-quantum-mechanics", title: "What Is Quantum Mechanics?" },
    { slug: "blackbody-radiation-and-the-photoelectric-effect", title: "Blackbody Radiation and the Photoelectric Effect" },
  ],
  next: [
    { slug: "the-wavefunction-and-the-born-rule", title: "The Wavefunction and the Born Rule" },
    { slug: "decoherence-and-the-quantum-to-classical-transition", title: "Decoherence and the Quantum-to-Classical Transition" },
    { slug: "uncertainty-principle", title: "The Uncertainty Principle" },
    { slug: "schrodingers-cat-and-measurement", title: "Schrödinger’s Cat and the Measurement Problem" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "Explanations, examples and numbers on this page were written and computed for this site (NumPy 2.5.3; code listings run with the versions named in their captions; the circuit widget is a QuantumAtlas simulation). Each reference below was opened on 23 December 2026, and its note says what was checked on that page. Experimental figures are the authors’ or institutions’ reported values at the date of the source, and the T₂ figures come from a stored device snapshot shipped with qiskit-ibm-runtime 0.53.0, not live data.",
  sections: [
    {
      id: "expect",
      heading: "What balls and waves would do",
      blocks: [
        p("Picture a wall with two narrow slits, a source on one side and a screen on the other. Feynman’s chapter runs the experiment three times, first with bullets, then with water waves, then with electrons, and the contrast between the first two sets up the puzzle of the third."),
        table(
          ["Source", "What adds", "Pattern on the screen"],
          [
            ["Bullets or grains of sand", "Counts: each object goes through one slit, so P₁₂ = P₁ + P₂", "Two broad bumps, one behind each slit, merging in the middle"],
            ["Water or light waves", "Wave heights, with their signs, before the intensity is taken", "Bright and dark bands (fringes), because the waves can cancel"],
            ["Electrons, one at a time", "Amplitudes: P₁₂ = |φ₁ + φ₂|²", "Single spots, like bullets, that build into fringes, like waves"],
          ],
          "The three runs of the experiment in Feynman’s Lectures, Volume III, chapter 1, sections 1–2 to 1–5."
        ),
        p("For light, the wave answer came first. The American Physical Society’s history column dates Thomas Young’s basic idea to May 1801 and his presentation to the Royal Society to November 1801. Its account of the first version has no pair of slits at all: a thin beam from a small hole in a paper-covered window was split by a thin card, and light passing on either side of the card formed fringes. The double-slit form appeared in Young’s published lectures of 1807. The same column records resistance from those unwilling to believe Newton had been wrong about light."),
        p("The wave explanation is geometric. At a point on the screen the two waves have travelled different distances. If the difference is a whole number of wavelengths they arrive in step and reinforce; if it is a half-integer number they arrive out of step and cancel. The rest of this lesson keeps that picture for the propagation and asks what happens at detection."),
      ],
    },
    {
      id: "light",
      heading: "Fringes for light, worked",
      blocks: [
        p("Let the slit centres be a distance d apart and the screen a distance L away. At height y the path difference is about d y / L when y is much smaller than L. Bright fringes sit where this equals mλ for integer m, so neighbouring bright fringes are separated by a fixed amount."),
        math([
          "path difference ≈ d y / L",
          "bright fringes: d y / L = m λ   →   y_m = m λ L / d",
          "Δy = y_(m+1) − y_m = λ L / d",
          "I(y) = I₀ cos²(π d y / (λ L))",
        ], "Two narrow slits, small angles (d and y much smaller than L)."),
        example(
          "Red light on a wall",
          "Illustrative values chosen for this page: wavelength λ = 633 nm, slit separation d = 0.25 mm, screen at L = 1.0 m.",
          "Δy = 633 × 10⁻⁹ m × 1.0 m / (0.25 × 10⁻³ m) = 2.532 × 10⁻³ m.",
          "The fringes are about 2.5 mm apart, easy to see by eye. Halving d doubles the spacing; shorter (bluer) wavelengths pull the fringes closer together.",
          "Brightness follows I = I₀ cos²(π d y / (λ L)): maximum at y = 0, zero at y = 1.27 mm (half a spacing), maximum again at 2.53 mm."
        ),
        p("This is the complete wave story as long as there is plenty of light. The quantum puzzle starts when the source is turned down until only one particle is in the apparatus at a time."),
      ],
    },
    {
      id: "envelope",
      heading: "Real slits: the single-slit envelope",
      blocks: [
        p("Real slits have a width a. Each slit on its own spreads the beam by diffraction, so the two-slit fringes sit under an envelope I ∝ sinc²(π a y / (λ L)), whose first zero is at y = λ L / a. At the m-th bright fringe, y = mλL/d, so the envelope factor is sinc²(π m a / d): it depends only on the ratio d / a."),
        example(
          "The same light, with slits 0.05 mm wide",
          "Keep λ = 633 nm, d = 0.25 mm, L = 1.0 m and let a = 0.05 mm, so d / a = 5.",
          "First zero of the envelope: y = 633 × 10⁻⁹ × 1.0 / (0.05 × 10⁻³) = 12.66 mm, which is exactly five fringe spacings of 2.532 mm.",
          "Relative brightness of bright fringe m, sinc²(π m / 5): m = 0 gives 1.000, m = 1 gives 0.875, m = 2 gives 0.573, m = 3 gives 0.255, m = 4 gives 0.055, and m = 5 gives 0.",
          "So the central diffraction peak holds 9 bright fringes (m = −4 to 4), and the fringes at m = ±5 are missing because they fall on the envelope’s zero."
        ),
      ],
    },
    {
      id: "single",
      heading: "One electron at a time",
      blocks: [
        p("Hitachi’s research pages describe an electron version of the experiment run in an electron microscope. Instead of two slits it uses an electron biprism: two parallel plates with a fine filament between them, the filament thinner than one micrometre. Electrons accelerated through 50,000 V pass on either side of the filament and overlap beyond it. Hitachi reports an emission rate of only 10 electrons per second, a detector modified from a Hamamatsu photon-counting system that registers single electrons with almost 100% efficiency, and clear fringes after 20 minutes."),
        example(
          "How alone is each electron?",
          "Hitachi gives the electron speed as about 40% of the speed of light, about 120,000 km/s, and the microscope as about one metre long.",
          "Check the speed: for 50 kV, γ = 1 + eV/(m_e c²) = 1.0978, so v/c = √(1 − 1/γ²) = 0.413 and v = 123,700 km/s, consistent with Hitachi’s rounded figure.",
          "Spacing between successive electrons at 10 per second: 1.2 × 10⁸ m/s ÷ 10 s⁻¹ = 1.2 × 10⁷ m, about 12,000 km. Transit time through 1 m: 1 / (1.2 × 10⁸) = 8.3 ns.",
          "Expected number of other electrons in the microscope while one is in flight: 10 s⁻¹ × 8.3 × 10⁻⁹ s ≈ 8 × 10⁻⁸. If the rate held at 10 per second throughout, 20 minutes corresponds to about 12,000 electrons (my estimate from Hitachi’s figures, not a count Hitachi states).",
          "Each electron is effectively alone in the apparatus, so the fringes cannot come from electrons interfering with one another."
        ),
        p("The electron wavelength at 50 kV also follows from the constants. With the relativistic momentum p = √(2 m_e eV (1 + eV/(2 m_e c²))), λ = h/p = 5.355 pm; the non-relativistic formula would give 5.485 pm, a 2.4% error. A wavelength this short explains why a biprism and an electron microscope’s magnification are needed to make the fringes visible."),
        diagram("fringe-buildup", "A simulated build-up: rows of 10 and 200 single detections drawn as dots, and 6,000 detections drawn as a histogram across four fringe periods. Each detection is sampled from the two-slit intensity 1 + cos(2πx/period). QuantumAtlas drawing, not experimental data."),
        p("To put numbers on the build-up, I sampled detections with probability proportional to 1 + cos(2πx), over one fringe period from x = −0.5 to 0.5. The bright half of the fringe, |x| < 0.25, should collect a fraction 1/2 + 1/π = 0.818 of the hits."),
        table(
          ["Detections N", "Bright half", "Dark half", "Fraction in bright half"],
          [
            ["10", "9", "1", "0.90"],
            ["100", "83", "17", "0.83"],
            ["1,000", "824", "176", "0.824"],
            ["100,000", "81,878", "18,122", "0.819"],
          ],
          "Seeded simulation (seed 5), produced by the listing in the next section. Expected fraction 0.818; the binomial spread for N = 100 is √(100 × 0.818 × 0.182) = 3.9 hits."
        ),
        p("With 10 detections nothing can be concluded. With 100, the 83 bright-half hits sit (83 − 50)/√(100 × 0.25) = 6.6 standard deviations above the 50 expected if there were no fringes. With 100,000 the fraction matches 0.818 to three digits. No single detection carries the pattern; it is a property of the distribution."),
        callout("The key fact", "The landing distribution is the same whether particles come one per minute or a million per second. A single particle makes one spot, yet where that spot can land depends on both open paths. Close either slit and the dark fringes fill in."),
      ],
    },
    {
      id: "sim",
      heading: "The build-up simulation, as run",
      blocks: [
        p("The listing draws trial positions uniformly across one fringe period and keeps each with probability proportional to the two-slit intensity, a method called rejection sampling. It then counts how many kept hits fall in the bright half."),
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
          "",
          "# output:",
          "# 10 9 1 0.9",
          "# 100 83 17 0.83",
          "# 1000 824 176 0.824",
          "# 100000 81878 18122 0.819",
        ], "Run on 23 December 2026 with Python 3 and NumPy 2.5.3, seed 5. Another seed gives different counts with a spread of about √(N p (1 − p))."),
        p("The acceptance step is where the physics enters: u < 1 + cos(2πx) keeps a trial point with probability (1 + cos 2πx)/2, which is the normalised two-path intensity. Replace that test by u < 1 (a flat distribution, the result with distinguishable paths) and the bright-half fraction settles at 0.5 instead of 0.818."),
      ],
    },
    {
      id: "c60",
      heading: "Not just electrons: carbon-60 molecules",
      blocks: [
        p("In 1999 Markus Arndt, Olaf Nairz, Julian Vos-Andreae and colleagues at the University of Vienna reported in Nature the wave interference of C60 molecules diffracted at a material absorption grating. Their abstract places this beside earlier matter-wave work with electrons, atoms, small clusters and neutrons, and notes that C60, with its many internal states coupled to the environment, is close to a classical object, which makes it useful for studying how quantum behaviour gives way to classical behaviour."),
        p("Physics World’s report of 15 October 1999 gives the working numbers: a silicon nitride grating with 50 nm slits and a 100 nm period, a most probable molecular speed of 220 m/s, a de Broglie wavelength of 2.5 pm, about 400 times smaller than the molecule’s diameter, and detection by laser ionisation followed by ion counting. The detector picked up the central maximum and the two first-order diffraction peaks."),
        table(
          ["Quantity", "Value", "Where it comes from"],
          [
            ["Mass of C60", "720 u = 1.196 × 10⁻²⁴ kg", "60 × 12 u for carbon-12, with the CODATA 2022 atomic mass constant"],
            ["Most probable speed", "220 m/s", "Physics World report"],
            ["de Broglie wavelength", "2.5 pm (computed 2.519 pm)", "Report; computed from λ = h / (m v)"],
            ["Grating period and slit width", "100 nm and 50 nm", "Physics World report"],
            ["Implied diameter", "about 1.0 nm", "Computed: 2.519 pm × 400"],
            ["First-order diffraction angle", "λ / d = 2.52 × 10⁻⁵ rad", "Computed"],
            ["First-order peak offset 1 m downstream", "about 25 µm", "Computed: 2.52 × 10⁻⁵ rad × 1 m"],
          ],
          "The C60 numbers. Computed values agree with the report to its stated precision."
        ),
        p("Two statements in the report matter for what follows. First, the interference appears even when only one molecule is in the apparatus at a time, and the team is quoted as concluding that each carbon-60 molecule interferes with itself only. Second, the report says the molecules’ interactions with their environment, including photons that thermally excited molecules emit spontaneously, could not reveal which slit a molecule passed through, and it notes that even the mere possibility of that knowledge would destroy the pattern. The team planned to repeat the work with larger molecules and possibly viruses. What that line of work later reached, molecules of up to 2,000 atoms, is covered with its sources in the decoherence lesson."),
      ],
    },
    {
      id: "scale",
      heading: "de Broglie wavelengths from electrons to baseballs",
      blocks: [
        p("The de Broglie relation λ = h / (m v) sets the scale of any matter-wave experiment: heavier or faster objects have shorter wavelengths, which need finer gratings and longer flight paths to resolve. The listing below computes a ladder of examples from CODATA 2022 values. The electron, neutron, dust and baseball speeds are illustrations chosen for this page; the helium speed is the mean thermal speed √(8kT/(πm)) at 300 K; the C60 speed is the reported one."),
        math([
          "import numpy as np",
          "h, e, c, k = 6.62607015e-34, 1.602176634e-19, 299792458.0, 1.380649e-23",
          "u  = 1.66053906892e-27            # atomic mass constant (CODATA 2022)",
          "me = 9.1093837139e-31             # electron mass (CODATA 2022)",
          "mn = 1.00866491606 * u            # neutron mass",
          "mHe = 4.001506179129 * u + 2 * me # alpha particle + two electrons",
          "",
          "def lam_electron(V):              # relativistic, accelerated through V volts",
          "    p = np.sqrt(2 * me * e * V * (1 + e * V / (2 * me * c**2)))",
          "    return h / p",
          "",
          "vHe = np.sqrt(8 * k * 300 / (np.pi * mHe))   # mean thermal speed, 300 K",
          "rows = [('electron, 54 V', lam_electron(54)),",
          "        ('electron, 50 kV', lam_electron(50e3)),",
          "        ('neutron, 2200 m/s', h / (mn * 2200)),",
          "        ('helium-4, 300 K', h / (mHe * vHe)),",
          "        ('C60, 220 m/s', h / (720 * u * 220)),",
          "        ('1 ng dust, 1 mm/s', h / (1e-12 * 1e-3)),",
          "        ('baseball, 40 m/s', h / (0.145 * 40))]",
          "for name, lam in rows:",
          "    print(f'{name:18s} {lam:.3e} m')",
          "print('helium mean speed', round(vHe), 'm/s')",
        ], "Run on 23 December 2026 with NumPy 2.5.3. Constants from the NIST CODATA 2022 wall chart; h, e, c and k are exact SI values. The helium-4 atom mass is approximated as the alpha-particle mass plus two electron masses, ignoring the electrons’ binding energy."),
        table(
          ["Object (speed or energy)", "Printed wavelength", "Comment"],
          [
            ["Electron through 54 V", "1.669 × 10⁻¹⁰ m", "About 3.2 Bohr radii"],
            ["Electron through 50 kV", "5.355 × 10⁻¹² m", "The Hitachi biprism energy"],
            ["Neutron at 2,200 m/s", "1.798 × 10⁻¹⁰ m", "Close to the 54 V electron"],
            ["Helium-4 at 300 K (1,260 m/s)", "7.914 × 10⁻¹¹ m", "Mean thermal speed"],
            ["C60 at 220 m/s", "2.519 × 10⁻¹² m", "Matches the reported 2.5 pm"],
            ["1 ng dust speck at 1 mm/s", "6.626 × 10⁻¹⁹ m", "About 10⁻⁸ of the Bohr radius"],
            ["Baseball, 0.145 kg at 40 m/s", "1.142 × 10⁻³⁴ m", "Far below any measurable length"],
          ],
          "Output of the listing above, with comments."
        ),
        p("The dust speck makes the point sharply. Its wavelength, 6.6 × 10⁻¹⁹ m, divided by the CODATA Bohr radius of 5.29 × 10⁻¹¹ m is 1.25 × 10⁻⁸. Such a wavelength is small but not meaningless; the practical barrier to seeing interference with large objects is that every extra atom is another way for the environment to pick up a record of the path, which is the subject of the next section."),
        callout("Why bigger is harder", "A large molecule has many internal motions that can emit or scatter photons, and a large cross-section for collisions with gas. Each such event can leave a which-path record. The C60 report’s check that thermal photons carried no path information was exactly a check of this kind."),
      ],
    },
    {
      id: "which",
      heading: "What happens if you find out which slit",
      blocks: [
        p("Feynman’s section 1–6, “Watching the electrons”, places a light source behind the slits so that scattered light shows which hole each electron used. With the light on, the pattern becomes the sum of the two single-slit patterns and the fringes vanish; with it off, they return. His summary of first principles in section 1–7 states the rule this lesson uses throughout: when the alternatives cannot be distinguished, the amplitudes add, φ = φ₁ + φ₂ and P = |φ₁ + φ₂|²; when the experiment determines which alternative occurred, P = P₁ + P₂."),
        example(
          "Adding amplitudes, with numbers",
          "Give each path amplitude magnitude 1/√2 and let the paths differ in phase by Δ at a point on the screen.",
          "Indistinguishable paths: |1/√2 + e^{iΔ}/√2|² = 1 + cos Δ. Normalised so the maximum is 1, P = (1 + cos Δ) / 2.",
          "Δ = 0 gives P = 1, Δ = π/2 gives 0.5, Δ = π gives 0: a dark fringe.",
          "Distinguishable paths: |1/√2|² + |1/√2|² = 1, which after the same normalisation is P = 0.5 at every point. The distribution is flat."
        ),
        p("Feynman explains the loss of fringes in that section through the jolt each scattered photon gives the electron, and dimmer light does not help because each photon still gives the same jolt. That account is correct for his setup, but the quantum eraser in the next section shows that a kick is not required: a record stored in an internal degree of freedom, such as polarisation, kills the fringes just as well, and the fringes can be recovered from the correlations afterwards. What matters is whether the world holds information that distinguishes the paths."),
        h3("Partial information: the duality inequality"),
        p("Vathsan and Qureshi’s review of complementarity makes this quantitative. Let the which-way detector end in state |d₁⟩ if the particle took path 1 and |d₂⟩ for path 2. They define the path distinguishability as D = √(1 − |⟨d₁|d₂⟩|²), zero when the detector states are identical and one when they are orthogonal, and the fringe visibility as V = (I_max − I_min)/(I_max + I_min). They derive the relation D² + V² ≤ 1, which they call the Englert–Greenberger–Yasin duality relation, citing Englert’s 1996 Physical Review Letters paper and Greenberger and Yasin’s 1988 neutron-interferometer analysis."),
        math([
          "state after the slits:   (|path 1⟩|d₁⟩ + e^{iφ}|path 2⟩|d₂⟩) / √2",
          "intensity at the screen: I(φ) ∝ 1 + Re(e^{iφ} ⟨d₁|d₂⟩)",
          "ideal slits:  V = |⟨d₁|d₂⟩|,   D = √(1 − |⟨d₁|d₂⟩|²)   →   D² + V² = 1",
        ], "With pure detector states and otherwise perfect fringes, the inequality becomes an equality. I checked this numerically for detector overlaps of 1, 0.5 and 0: V² + D² = 1.000000 each time."),
        table(
          ["Distinguishability D", "Largest visibility √(1 − D²)", "Reading"],
          [
            ["0", "1.000", "No path record: full fringes"],
            ["0.2", "0.980", "A faint record costs 2% of the contrast"],
            ["0.5", "0.866", "A moderate record still leaves most of the contrast"],
            ["0.8", "0.600", "Strong record, 60% contrast left"],
            ["0.9", "0.436", "Little contrast left"],
            ["1", "0.000", "Complete record: no fringes"],
          ],
          "Computed from the duality relation. Small amounts of path information cost very little contrast, because the loss is quadratic for small D."
        ),
        p("The decoherence lesson derives the same relation by coupling a qubit to one environment qubit and then shows how many weak records add up to an essentially complete one. Here the point is only that fringes do not switch off at a threshold: they fade as path information accumulates."),
      ],
    },
    {
      id: "eraser",
      heading: "Erasing the which-way information",
      blocks: [
        p("If fringes vanish because the world holds a path record, can they come back if the record is made unreadable? Walborn, Terra Cunha, Pádua and Monken built a double-slit quantum eraser to test exactly this. Their source was an argon laser at 351.1 nm pumping a 1 mm BBO crystal cut for type-II down-conversion, which produced entangled photon pairs at 702.2 nm, twice the pump wavelength, as energy conservation requires for two photons of equal frequency. One photon, s, went through a double slit with slits 200 µm wide; the other, p, went to a separate detector."),
        p("In front of the two slits they placed quarter-wave plates with fast axes at +45° and −45°. Because photon s was polarised, each plate turned its polarisation circular, left-handed for one slit and right-handed for the other, which marks the slit and, as the authors write, destroys the interference. They then placed a linear polariser in the path of the partner photon p and recorded coincidence counts. With the polariser at one plate’s fast-axis angle they saw fringes; at the other angle, anti-fringes shifted by half a period. The average of the two was close to the pattern without interference. In a second run they moved detector p to 2 m from the crystal, so that photon s was detected first, and reported comparable fringes and anti-fringes."),
        table(
          ["Phase φ at the screen", "Fringe subset (1 + cos φ)/2", "Anti-fringe subset (1 − cos φ)/2", "Both subsets, unsorted"],
          [
            ["0", "1.00", "0.00", "1.00"],
            ["π/2", "0.50", "0.50", "1.00"],
            ["π", "0.00", "1.00", "1.00"],
            ["3π/2", "0.50", "0.50", "1.00"],
          ],
          "Idealised eraser, computed. Each subset shows full fringes; their sum is flat, as if the tags had never been touched."
        ),
        p("The interference never left. It sits in correlations between where photon s lands and what the partner reveals, and only sorting the data by the partner’s result brings it out. Because the unsorted pattern is flat whatever is done to photon p, the eraser cannot send a signal. Walborn and colleagues say they use the phrase delayed choice loosely, since no observer chooses between the detections; their aim was to show that the order of detection does not change the results."),
        circuit({
          title: "A which-path tag and its erasure",
          n: 2,
          cols: [[g.H(0)], [g.RZ(0, Math.PI / 3)], [g.CX(0, 1)], [g.H(0), g.H(1)]],
          shots: 1024,
          predict: "q0 is the path qubit and q1 is the tag. H splits the path, RZ(π/3) gives the two paths a relative phase of π/3, CX copies the path into the tag, the final H on q0 recombines the paths and the H on q1 reads the tag in the ± basis, which reveals nothing about the path. Results show q0 as the rightmost bit. Ignoring q1, what is P(q0 = 0)? What is it among the shots where q1 = 0?",
          explain: "Exact probabilities: 00 is 0.375, 01 is 0.125, 10 is 0.125 and 11 is 0.375. Unsorted, P(q0 = 0) = 0.375 + 0.125 = 0.5, a flat pattern. Sorted by the tag: with q1 = 0, P(q0 = 0) = 0.375/0.5 = 0.75 = cos²(π/6), the fringe; with q1 = 1, P(q0 = 0) = 0.25, the anti-fringe. The tag qubit stands for the polarisation mark in the Walborn experiment; the simulation is noiseless and models no real optics. QuantumAtlas simulation.",
        }),
        p("The same three circuits, an untagged interferometer, a tagged one and a tagged one with the tag read in the ± basis, can be sampled with Qiskit’s Aer simulator. The phase gate p(φ) here differs from RZ(φ) in the widget only by a global phase, which changes no probability."),
        math([
          "import numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit_aer import AerSimulator",
          "",
          "sim = AerSimulator(seed_simulator=7)",
          "phi = np.pi / 3                       # phase between the two paths",
          "",
          "mz = QuantumCircuit(1)                # Mach-Zehnder: BS, phase, BS",
          "mz.h(0); mz.p(phi, 0); mz.h(0); mz.measure_all()",
          "",
          "tag = QuantumCircuit(2)               # same, but q1 records the path",
          "tag.h(0); tag.p(phi, 0); tag.cx(0, 1); tag.h(0); tag.measure_all()",
          "",
          "erase = QuantumCircuit(2)             # read the tag in the +/- basis",
          "erase.h(0); erase.p(phi, 0); erase.cx(0, 1); erase.h(0); erase.h(1)",
          "erase.measure_all()",
          "",
          "for name, qc in (('mz', mz), ('tag', tag), ('erase', erase)):",
          "    counts = sim.run(qc, shots=10000).result().get_counts()",
          "    print(name, dict(sorted(counts.items())))",
          "",
          "# output:",
          "# mz {'0': 7515, '1': 2485}",
          "# tag {'00': 2513, '01': 2499, '10': 2503, '11': 2485}",
          "# erase {'00': 3759, '01': 1253, '10': 1249, '11': 3739}",
        ], "Run on 23 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4, seed_simulator = 7, 10,000 shots each. Bit strings are q1q0, with q0 on the right."),
        p("Reading the output: the untagged interferometer sends 75.2% of shots to 0, against the exact cos²(π/6) = 0.75. Tagging spreads the shots almost evenly over all four outcomes. In the erase run, the shots with q1 = 0 split 3,759 to 1,253, so 75.0% have q0 = 0; those with q1 = 1 split 1,249 to 3,739, so 25.0% have q0 = 0. Unsorted, 5,008 of 10,000 shots have q0 = 0."),
      ],
    },
    {
      id: "mzi",
      heading: "The Mach–Zehnder interferometer as a circuit",
      blocks: [
        p("The double slit has a tidier cousin in which the two paths are explicit. In a Mach–Zehnder interferometer a beam splitter sends a photon into two arms, a phase shifter delays one arm by φ, and a second beam splitter recombines them before two detectors. For a qubit, this is the circuit H, phase, H."),
        math([
          "|0⟩  →  H  →  (|0⟩ + |1⟩)/√2  →  phase on arm 1  →  (|0⟩ + e^{iφ}|1⟩)/√2  →  H",
          "output: ((1 + e^{iφ})/2) |0⟩ + ((1 − e^{iφ})/2) |1⟩",
          "P(detector 0) = cos²(φ/2),     P(detector 1) = sin²(φ/2)",
        ], "The first H is the first beam splitter, the phase gate is the delay, the second H is the second beam splitter."),
        table(
          ["Phase φ", "P(detector 0)", "P(detector 1)"],
          [
            ["0", "1.000", "0.000"],
            ["π/3", "0.750", "0.250"],
            ["π/2", "0.500", "0.500"],
            ["2π/3", "0.250", "0.750"],
            ["π", "0.000", "1.000"],
          ],
          "Computed with 2×2 matrices in NumPy. The φ = π/3 row matches the 7,515 of 10,000 shots in the Aer run above."
        ),
        p("With φ = 0 the two arms add at detector 0 and cancel at detector 1, so every photon arrives at 0. A delay of half a wave, φ = π, reverses this. The circuit is the skeleton of the Hadamard test and of phase estimation, which write information into a relative phase and use interference to turn it into a probability; the superposition lesson builds the same interferometer from the qubit side."),
        callout("Did it take one arm?", "If each photon took one arm only, the second beam splitter would send it to either detector with probability ½, so detector 1 would fire half the time at every φ. At φ = 0 it never fires. Both arms must contribute amplitude."),
      ],
    },
    {
      id: "bomb",
      heading: "Detecting a bomb without setting it off",
      blocks: [
        p("Elitzur and Vaidman turned the Mach–Zehnder interferometer into a test that finds an object without a photon touching it. In their example, each bomb has a sensor that explodes it if a single photon hits it; a dud has a sensor with a hole, so photons pass straight through. The sensor is put in one arm, and photons are sent one at a time. With a dud, the interferometer is undisturbed and, set to φ = 0, every photon goes to the detector we call 0 here (their D1). With a live bomb, the bomb absorbs the arm."),
        ol(
          "The first beam splitter gives each arm amplitude 1/√2.",
          "With probability ½ the photon is found in the bomb arm and the bomb explodes.",
          "Otherwise the photon reaches the second beam splitter alone, with nothing to interfere with, and exits at either detector with probability ½."
        ),
        table(
          ["Outcome with a live bomb, one photon, 50/50 splitters", "Probability"],
          [
            ["Bomb explodes", "0.50"],
            ["Detector 0 clicks (also happens with a dud: no information)", "0.25"],
            ["Detector 1 clicks (impossible with a dud: bomb is live and intact)", "0.25"],
          ],
          "Computed by removing the bomb arm from the state and applying the second H. These match the probabilities in Elitzur and Vaidman’s paper."
        ),
        p("When detector 0 clicks, the test is inconclusive, so Elitzur and Vaidman send another photon. The success probability then sums as a geometric series, ¼ + ¼ × ¼ + ¼ × (¼)² + … = (¼)/(1 − ¼) = 1/3, the value their paper gives for identifying a live bomb without exploding it. They then make the first beam splitter nearly transparent and the second nearly reflective. With transmission probability a² and reflection b² = 1 − a², they give the per-photon probabilities for a live bomb as a⁴ for the uninformative detector, a²b² for the informative one and b² for an explosion."),
        example(
          "How close to one half?",
          "With repeated photons, only the informative click and the explosion end the test, so the success fraction is a²b² / (a²b² + b²) = a² / (1 + a²).",
          "a² = 0.5 (ordinary 50/50 splitters): 0.5 / 1.5 = 0.333.",
          "a² = 0.9: 0.9 / 1.9 = 0.474. a² = 0.99: 0.99 / 1.99 = 0.497.",
          "The fraction approaches ½ as a² approaches 1, matching the paper’s statement that about half of the good bombs can be tested without destroying them. The price is many photons per bomb, since each photon is informative only with probability a²b², which is 0.0099 for a² = 0.99."
        ),
        p("The information comes from the absence of interference that would have occurred with a dud. It is the double-slit rule again: blocking one path makes the paths distinguishable, and the change in the statistics at the detectors reveals that one path was blocked."),
      ],
    },
    {
      id: "duality",
      heading: "Wave, particle, or neither?",
      blocks: [
        p("The phrase wave–particle duality suggests an object that switches between two forms. A more accurate summary is that the standard theory describes the object by amplitudes. Between source and detector the amplitudes propagate and add like waves; at the detector one localised event occurs, with probability equal to the squared magnitude of the total amplitude. The wavefunction lesson develops that probability rule, the Born rule, in its own right."),
        table(
          ["Stage", "What happens", "Described by"],
          [
            ["Emission", "One quantum object is prepared", "A state (a vector of amplitudes)"],
            ["Passage through the slits", "Amplitudes for both routes evolve", "The Schrödinger equation, which is linear"],
            ["Overlap", "Amplitudes add with their phases", "Superposition"],
            ["Detection", "One spot appears at random", "Probability = |amplitude|²"],
            ["Many repetitions", "The spots form fringes", "Statistics of that probability rule"],
          ],
          "No stage requires the object to turn from a wave into a particle."
        ),
        p("The pattern does not single out one interpretation. In Goldstein’s Stanford Encyclopedia entry on Bohmian mechanics, particles have actual positions at all times and move along trajectories guided by the wave function; the entry states that each trajectory passes through only one slit while the wave passes through both, and that the theory accounts for all the phenomena of nonrelativistic quantum mechanics. Other interpretations give no trajectories. Since they predict the same distribution of spots, the double slit cannot decide between them; the interpretations lesson takes up that question."),
      ],
    },
    {
      id: "qc",
      heading: "From fringes to qubit coherence times",
      blocks: [
        p("For a quantum computing reader, the double slit is a one-qubit interference experiment. A Hadamard gate splits a basis state into two paths, a phase gate sets their relative phase, and a second Hadamard makes them interfere. Algorithms extend this to 2ⁿ paths and arrange the phases so that wrong answers cancel. The which-way rule then becomes the meaning of decoherence: a qubit loses its ability to interfere when its surroundings acquire information about which basis state it is in."),
        table(
          ["Double-slit idea", "In a quantum computer"],
          [
            ["Two indistinguishable paths", "A superposition of |0⟩ and |1⟩"],
            ["Relative phase at the screen", "A phase gate, or the phase written by an oracle"],
            ["Recombining the waves", "A second Hadamard before measurement"],
            ["Which-way record in the environment", "Decoherence, measured by T₂"],
            ["Fringe visibility", "The contrast of a Ramsey or interferometer experiment"],
            ["Spots accumulating on the screen", "Counts over many shots"],
          ],
          "A dictionary between the experiment and quantum circuits."
        ),
        p("In the simplest dephasing model the visibility decays as V(t) = e^(−t/T₂), giving 0.368, 0.135 and 0.050 after one, two and three T₂. To see what T₂ values look like on a real device, the listing reads the calibration snapshot stored in Qiskit’s fake backend for the 127-qubit IBM Brisbane processor and applies that model to its median T₂."),
        math([
          "import numpy as np",
          "from qiskit_ibm_runtime.fake_provider import FakeBrisbane",
          "",
          "backend = FakeBrisbane()                     # stored calibration snapshot",
          "props = backend.properties()",
          "n = backend.num_qubits",
          "t2 = np.array([props.t2(q) for q in range(n)]) * 1e6                  # µs",
          "sx = np.array([props.gate_length('sx', [q]) for q in range(n)]) * 1e9 # ns",
          "print(backend.name, n, 'qubits, snapshot dated', props.last_update_date.date())",
          "print('T2 quartiles (µs):', np.round(np.percentile(t2, [25, 50, 75]), 1))",
          "print('median sx length (ns):', round(float(np.median(sx)), 1))",
          "for t in (1, 10, 50, 150):                   # idle time in µs",
          "    print(t, 'µs ->', round(float(np.exp(-t / np.median(t2))), 3))",
          "",
          "# output:",
          "# fake_brisbane 127 qubits, snapshot dated 2025-02-26",
          "# T2 quartiles (µs): [ 92.6 150.  220.2]",
          "# median sx length (ns): 60.0",
          "# 1 µs -> 0.993",
          "# 10 µs -> 0.936",
          "# 50 µs -> 0.717",
          "# 150 µs -> 0.368",
        ], "Run on 23 December 2026 with qiskit-ibm-runtime 0.53.0 and NumPy 2.5.3, offline. FakeBrisbane carries a stored calibration snapshot dated 26 February 2025 that ships with the package; it is not live data from the device."),
        p("In this snapshot the median qubit has T₂ = 150 µs and a single-qubit sx gate lasts 60 ns, so 2,500 such gate durations fit in one median T₂. A circuit whose qubits sit in superposition for 50 µs keeps, in this simple model, about 72% of its interference contrast; at 150 µs only 37% is left. The spread across the chip matters as much as the median: a quarter of the qubits in the snapshot have T₂ below 92.6 µs. Real dephasing is not always exponential, as the decoherence lesson shows with Gaussian decay, so these figures illustrate the scale rather than predict a particular circuit."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Claim", "Better statement"],
          [
            ["“The electron splits in two and goes through both slits”", "The electron is always detected whole. Its state has amplitude for both routes, and which route it took has no definite answer in the standard theory unless something records it."],
            ["“Observing changes the electron by kicking it”", "A kick can destroy the fringes, as in Feynman’s scattered-light version, but it is not needed. A polarisation tag with no kick does it too, and the eraser shows the fringes are recoverable."],
            ["“A conscious observer decides whether there is a pattern”", "The pattern depends on whether a distinguishing record exists, for example in a detector, an emitted photon or a polarisation state."],
            ["“Only electrons and light do this”", "The C60 paper lists earlier matter-wave interference with electrons, atoms, small clusters and neutrons, and adds a 720 u molecule."],
            ["“A tiny wavelength means interference is impossible”", "C60’s 2.5 pm wavelength is about 400 times smaller than the molecule, and it still diffracts. Isolation from the environment is the harder requirement."],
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
          ["Light of wavelength 500 nm passes through slits 0.10 mm apart onto a screen 2.0 m away. What is the fringe spacing?", "Δy = λL/d = 500 × 10⁻⁹ × 2.0 / (0.10 × 10⁻³) = 0.010 m = 10 mm."],
          ["Slits of width a sit a distance d = 4a apart. Which bright fringe is missing first, and how many fringes lie inside the central diffraction peak?", "The envelope factor at fringe m is sinc²(π m a / d) = sinc²(π m / 4), which is zero at m = 4. So m = ±4 are missing, and the central peak holds m = −3 to 3: 7 fringes."],
          ["Hitachi reports 10 electrons per second at about 1.2 × 10⁸ m/s. What is the average spacing between electrons, and how many arrive in 20 minutes at that rate?", "Spacing = 1.2 × 10⁸ / 10 = 1.2 × 10⁷ m = 12,000 km. Number = 10 × 20 × 60 = 12,000 electrons, assuming the rate stays constant."],
          ["A C60 molecule (720 u, with u = 1.66053906892 × 10⁻²⁷ kg) moves at 110 m/s, half the reported most probable speed. What is its de Broglie wavelength?", "m = 720 × 1.66053906892 × 10⁻²⁷ = 1.1956 × 10⁻²⁴ kg. λ = 6.62607015 × 10⁻³⁴ / (1.1956 × 10⁻²⁴ × 110) = 5.04 × 10⁻¹² m, double the 2.52 pm at 220 m/s, since λ is inversely proportional to v."],
          ["A thermal neutron (mass 1.00866491606 u) moves at 2,200 m/s. What is its de Broglie wavelength?", "m = 1.00866491606 × 1.66053906892 × 10⁻²⁷ = 1.67493 × 10⁻²⁷ kg. λ = 6.62607015 × 10⁻³⁴ / (1.67493 × 10⁻²⁷ × 2200) = 1.798 × 10⁻¹⁰ m = 0.180 nm."],
          ["What kinetic energy, in eV, gives an electron a de Broglie wavelength of 0.1 nm (non-relativistic)?", "p = h/λ = 6.62607015 × 10⁻³⁴ / 10⁻¹⁰ = 6.626 × 10⁻²⁴ kg m/s. E = p²/(2 m_e) = (6.626 × 10⁻²⁴)² / (2 × 9.1093837139 × 10⁻³¹) = 2.410 × 10⁻¹⁷ J = 150.4 eV."],
          ["A which-way detector ends in states with overlap ⟨d₁|d₂⟩ = 0.6. What are D and the largest visibility V?", "V = |⟨d₁|d₂⟩| = 0.6 and D = √(1 − 0.36) = 0.8. Check: D² + V² = 0.64 + 0.36 = 1."],
          ["In a Mach–Zehnder interferometer, what phase sends 75% of photons to detector 1?", "sin²(φ/2) = 0.75 gives φ/2 = π/3, so φ = 2π/3 (120°). Then cos²(φ/2) = 0.25 go to detector 0."],
          ["In the Elitzur–Vaidman test with beam splitters of transmission a² = 0.9, what fraction of live bombs is identified without an explosion when photons are repeated until a conclusive result?", "Per photon: informative click a²b² = 0.9 × 0.1 = 0.09, explosion b² = 0.1. Success fraction = 0.09 / (0.09 + 0.1) = 0.474, which is a²/(1 + a²) = 0.9/1.9."],
          ["In the erase circuit with phase π/3, the tag reads q1 = 1. What is P(q0 = 0) in that subset, and why does the unsorted P(q0 = 0) stay at 0.5?", "P(q0 = 0 | q1 = 1) = sin²(π/6) = 0.25, the anti-fringe. The q1 = 0 subset has cos²(π/6) = 0.75, and the two subsets are equally likely, so the unsorted value is (0.75 + 0.25)/2 = 0.5."],
          ["With V(t) = e^(−t/T₂) and the FakeBrisbane snapshot’s median T₂ of 150 µs, after how long does the visibility fall below 0.1?", "e^(−t/150 µs) < 0.1 requires t > 150 µs × ln 10 = 150 × 2.303 = 345 µs."],
        ),
      ],
    },
  ],
  refs: [
    { title: "The Feynman Lectures on Physics, Volume III, Chapter 1: Quantum Behavior", url: "https://www.feynmanlectures.caltech.edu/III_01.html", publisher: "California Institute of Technology (online edition)", note: "Opened 23 December 2026. Checked: section 1–1 describing the two-slit electron behaviour as having in it the heart of quantum mechanics and containing the only mystery; sections 1–2 to 1–5 on bullets, water waves and electrons; P₁₂ = |φ₁ + φ₂|² for electrons; section 1–6, where watching the electrons with light removes the interference and dimmer light does not help; section 1–7 stating that amplitudes add for indistinguishable alternatives and probabilities add when the alternative is determined." },
    { title: "May 1801: Thomas Young and the Nature of Light", url: "https://aps.org/publications/apsnews/200805/physicshistory.cfm", publisher: "American Physical Society, APS News, May 2008 (This Month in Physics History)", note: "Opened 23 December 2026. Checked: Young’s idea dated to May 1801 and his presentation to the Royal Society in November 1801; the first version used a thin card splitting a narrow beam from a hole in a paper-covered window, not two slits; the double-slit version appearing in his 1807 lectures; resistance from those unwilling to believe Newton wrong." },
    { title: "Double-slit experiment (Quantum Measurement)", url: "https://www.hitachi.com/rd/research/materials/quantum/doubleslit/index.html", publisher: "Hitachi, Ltd., Research & Development", note: "Opened 23 December 2026. Checked: electrons emitted one by one in an electron microscope; 50,000 V acceleration; speed about 40% of light, about 120,000 km/s; about one metre of microscope crossed in about 1/100,000,000 s; only 10 electrons emitted per second; biprism of two parallel plates and a filament thinner than 1 µm; Hamamatsu-based detector with almost 100% single-electron efficiency; clear fringes after 20 minutes. The page gives no electron counts per frame." },
    { title: "Wave–particle duality of C60 molecules", url: "https://link.springer.com/article/10.1038/44348", publisher: "M. Arndt, O. Nairz, J. Vos-Andreae et al., Nature 401, 680–682 (1999)", note: "Opened 23 December 2026 (abstract page). Checked: de Broglie wave interference of C60 diffracted at a material absorption grating; earlier matter-wave experiments listed as electrons, atoms, small clusters and neutrons; C60 described as nearly classical because of its many internal states and their coupling to the environment, and so suited to decoherence studies; DOI 10.1038/44348." },
    { title: "Wave-particle duality seen in carbon-60 molecules", url: "https://physicsworld.com/a/wave-particle-duality-seen-in-carbon-60-molecules/", publisher: "Physics World, 15 October 1999", note: "Opened 23 December 2026. Checked: 50 nm slits and 100 nm grating period; most probable speed 220 m/s; de Broglie wavelength 2.5 pm, about 400 times smaller than the molecular diameter; detection by laser ionisation and ion counting; central maximum and two first-order peaks; interference with one molecule in the apparatus at a time; the team’s statement that each molecule interferes with itself only; thermally emitted photons unable to reveal the slit; plans for larger molecules and possibly viruses; reference Arndt et al., Nature 401, 680." },
    { title: "CODATA Internationally Recommended 2022 Values of the Fundamental Physical Constants (wall chart)", url: "https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf", publisher: "National Institute of Standards and Technology", note: "Opened 23 December 2026. Checked: h = 6.626 070 15 × 10⁻³⁴ J/Hz (exact); e = 1.602 176 634 × 10⁻¹⁹ C (exact); k = 1.380 649 × 10⁻²³ J/K (exact); c = 299 792 458 m/s (exact); electron mass 9.109 383 7139(28) × 10⁻³¹ kg; atomic mass constant 1.660 539 068 92(52) × 10⁻²⁷ kg; neutron mass 1.008 664 916 06(40) u; alpha-particle mass 4.001 506 179 129(62) u; Bohr radius 5.291 772 105 44(82) × 10⁻¹¹ m." },
    { title: "Aspects of Complementarity and Uncertainty", url: "https://arxiv.org/pdf/1407.6326", publisher: "R. Vathsan and T. Qureshi, Int. J. Quantum Inf. 14, 1640031 (2016), arXiv:1407.6326", note: "Opened 23 December 2026 (full text). Checked: distinguishability defined as D = √(1 − |⟨d₁|d₂⟩|²) for which-way detector states; visibility V = (I_max − I_min)/(I_max + I_min); the derivation of D² + V² ≤ 1, called the Englert–Greenberger–Yasin duality relation; citations to Englert, Phys. Rev. Lett. 77, 2154 (1996) and Greenberger and Yasin, Phys. Lett. A 128, 391 (1988); perfect distinguishability giving zero visibility." },
    { title: "A double-slit quantum eraser", url: "https://www.arxiv.org/pdf/quant-ph/0106078", publisher: "S. P. Walborn, M. O. Terra Cunha, S. Pádua and C. H. Monken, arXiv:quant-ph/0106078", note: "Opened 23 December 2026 (full text). Checked: argon laser at 351.1 nm pumping a 1 mm type-II BBO crystal, entangled pairs at 702.2 nm; slits 200 µm wide; quarter-wave plates at ±45° in front of the slits marking the path with circular polarisation and destroying the interference; a linear polariser on the partner photon restoring fringes or anti-fringes in coincidence counts, whose average is about the no-interference pattern; the delayed version with detector p moved to 2 m; the authors’ loose use of the term delayed choice." },
    { title: "Quantum mechanical interaction-free measurements", url: "https://arxiv.org/pdf/hep-th/9305002", publisher: "A. C. Elitzur and L. Vaidman, arXiv:hep-th/9305002 (to appear in Foundations of Physics, as stated on the preprint)", note: "Opened 23 December 2026 (full text). Checked: bombs with a single-photon sensor, duds with a hole; the sensor in one arm of a Mach–Zehnder interferometer; with 50/50 splitters, ½ explosion, ¼ informative click, ¼ no information; repeated photons giving 1/3; unequal splitters with per-photon probabilities a⁴, a²b² and b²; the statement that about half of the good bombs can be tested without destroying them." },
    { title: "Bohmian Mechanics", url: "https://plato.stanford.edu/entries/qm-bohm/", publisher: "S. Goldstein, Stanford Encyclopedia of Philosophy (revised 20 September 2025)", note: "Opened 23 December 2026. Checked: particles with actual positions whose motion is choreographed by the wave function through a guiding equation; the statement that the theory accounts for all phenomena of nonrelativistic quantum mechanics; the two-slit section stating that each trajectory passes through only one slit while the wave passes through both." },
  ],
};
