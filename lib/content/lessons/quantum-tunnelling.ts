import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const tunnelLesson: Lesson = {
  slug: "quantum-tunnelling",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Quantum Tunnelling",
  seoTitle: "Quantum Tunnelling Explained: How Particles Cross Barriers, With Worked Numbers, the Scanning Tunnelling Microscope and Josephson Qubits",
  description:
    "Quantum tunnelling explained with real numbers: why a wave leaks into a barrier, the exact transmission for an electron, why the effect is exponentially sensitive to width and mass, how the scanning tunnelling microscope uses it, and where it appears in qubits.",
  intro: [
    "A ball rolling toward a hill that is too high for its energy rolls back. A quantum particle in the same situation has a small but non-zero chance of appearing on the far side. This is quantum tunnelling, and it is not a metaphor: it limits how small transistors can be, it makes certain radioactive decays possible, and it lets a microscope image single atoms.",
    "This lesson explains tunnelling from the wave description, calculates the probability for an electron meeting a barrier, shows how violently the answer depends on the barrier width and on the mass of the particle, and then connects to the scanning tunnelling microscope and to the superconducting qubits used in many quantum computers.",
    "The mathematics is one exponential. Every number was computed by me with SciPy’s constants, and the claims about instruments come from the sources listed at the end or are marked as background.",
  ],
  youWillLearn: [
    "Why a wave does not stop at the edge of a forbidden region but decays inside it.",
    "The formula for the decay constant κ and the approximate transmission e^(−2κL).",
    "The exact transmission for a rectangular barrier, and how close the approximation is.",
    "How enormously the probability changes with width and mass.",
    "How a scanning tunnelling microscope turns this sensitivity into atomic resolution.",
    "Where tunnelling appears in quantum computing hardware.",
  ],
  prerequisites: [
    { slug: "what-is-quantum-mechanics", title: "What Is Quantum Mechanics?" },
    { slug: "wave-particle-duality-double-slit", title: "Waves, Particles and the Double-Slit Experiment" },
  ],
  next: [
    { slug: "spin-and-stern-gerlach", title: "Spin and the Stern–Gerlach Experiment" },
    { slug: "quantum-interpretations", title: "Interpretations of Quantum Mechanics" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the Nobel Prize press release for the 1986 physics prize (scanning tunnelling microscope), from which the instrument’s gap and resolution figures are taken as the release states them. The barrier calculations are my own, using SciPy’s constants and the textbook transmission formula for a rectangular barrier, which I give as standard background. Statements about alpha decay, flash memory and Josephson junctions are standard background that I did not look up in a source for this lesson.",
  sections: [
    {
      id: "idea",
      heading: "The idea: a wave does not stop at a wall",
      blocks: [
        p("A particle with energy E meets a barrier of height V, where V > E. Classically it cannot enter, because it would need negative kinetic energy. Quantum mechanically, its state is a wave. Where the wave meets the barrier, the equation for the wave inside the barrier has a solution that decays exponentially instead of oscillating:"),
        math(["ψ(x) ∝ e^(−κ x),     κ = √(2 m (V − E)) / ħ"], "Inside the barrier the amplitude falls off exponentially. Larger mass or a bigger gap V − E makes it fall faster."),
        p("If the barrier is thick, the wave is essentially zero by the far side, and nothing gets through. If it is thin enough, some amplitude is left when the barrier ends, and there the wave oscillates again, with a smaller amplitude. The probability of finding the particle there is the probability that it “tunnelled”."),
        diagram("tunnel-barrier", "A wave meeting a barrier. Inside it decays exponentially, and a small amplitude emerges on the other side."),
        callout("It does not ‘borrow energy’", "A common phrase says the particle borrows energy to climb the barrier. That is not what the equation says. The particle’s energy E is unchanged throughout. What is non-classical is that its wave extends into the region where classical kinetic energy would be negative."),
      ],
    },
    {
      id: "numbers",
      heading: "A worked example: an electron and a 1 nm barrier",
      blocks: [
        example(
          "Electron of 1 eV meets a barrier of 2 eV and width 1 nm",
          "Take E = 1 eV and V = 2 eV, so V − E = 1 eV = 1.602 × 10⁻¹⁹ J, and L = 1 nm.",
          "κ = √(2 × 9.109 × 10⁻³¹ × 1.602 × 10⁻¹⁹) / 1.0546 × 10⁻³⁴ = 5.12 × 10⁹ m⁻¹ = 5.12 nm⁻¹.",
          "Approximate transmission: e^(−2κL) = e^(−10.25) = 3.5 × 10⁻⁵.",
          "The exact result for a rectangular barrier is T = 1 / (1 + V² sinh²(κL) / (4E(V − E))), which gives T = 1.42 × 10⁻⁴.",
          "So about 1 electron in 7,000 gets through. The simple exponential underestimates the exact answer by a factor of about four, because it drops the prefactor. It is only reliable for the dependence on L, not for the absolute value."
        ),
        p("The more important lesson is how the answer changes when you vary the width. I computed the exact transmission for the same electron and barrier at three widths:"),
        table(
          ["Barrier width L", "Exact T", "Compared with L = 1 nm"],
          [
            ["0.5 nm", "0.0235", "about 165 times larger"],
            ["1 nm", "1.42 × 10⁻⁴", "reference"],
            ["2 nm", "5.0 × 10⁻⁹", "about 28,000 times smaller"],
          ],
          "Exact transmission for an electron with E = 1 eV and a barrier V = 2 eV. Every 0.5 nm changes the probability by a factor of order 100 to 10,000."
        ),
        p("Tunnelling is therefore a short-range effect. It is common across a nanometre and absent across a micrometre."),
      ],
    },
    {
      id: "mass",
      heading: "Why mass matters so much",
      blocks: [
        p("Since κ is proportional to √m, a heavier particle has a larger κ and a far smaller transmission. Using the same barrier (V − E = 1 eV, L = 1 nm), I computed the approximate transmission e^(−2κL) for a proton. It is about 2 × 10⁻¹⁹¹. Compare 3.5 × 10⁻⁵ for the electron. Even though the proton’s wave is also not zero, the chance is so low that it never happens."),
        p("For everyday objects the exponent is hundreds of orders of magnitude larger still. That is the quantitative reason you do not tunnel through a wall: it is allowed by the equation, and its probability is smaller than any number that could matter in the lifetime of the universe."),
        table(
          ["Particle", "Mass", "Approx. transmission for 1 eV gap, 1 nm"],
          [
            ["Electron", "9.11 × 10⁻³¹ kg", "3.5 × 10⁻⁵"],
            ["Proton", "1.67 × 10⁻²⁷ kg", "about 2 × 10⁻¹⁹¹"],
          ],
          "Mass enters through κ ∝ √m, and then the transmission is exponential in κ."
        ),
      ],
    },
    {
      id: "matching",
      heading: "How the exact result is built: matching waves at the walls",
      blocks: [
        p("The exact transmission for a rectangular barrier comes from a short, mechanical procedure, and seeing it removes the sense that the formula is magic. There are three regions: before the barrier, inside it, and after it."),
        ol(
          "Before the barrier (x < 0) the wave is an incoming wave plus a reflected wave, both oscillating with wave number k = √(2mE)/ħ.",
          "Inside (0 < x < L) the solutions are growing and decaying exponentials, e^(κx) and e^(−κx), with κ = √(2m(V − E))/ħ. Both are allowed, because the barrier has a finite width and so the growing one never becomes infinite.",
          "After the barrier (x > L) there is only an outgoing wave with the same wave number k, since nothing comes back from the right.",
          "At each wall the wave and its slope must join smoothly. That gives four conditions for four unknown amplitudes, and solving them gives the transmitted amplitude and hence T."
        ),
        p("The result is the formula used in the example, T = 1 / (1 + V² sinh²(κL) / (4E(V − E))). For a thick barrier sinh(κL) is close to e^(κL)/2, so T ≈ [16 E (V − E) / V²] e^(−2κL), which is the exponential with its prefactor. For the example in this lesson, the prefactor is 16 × 1 × 1 / 4 = 4, which is exactly the factor of four by which the exact value was found to exceed e^(−2κL)."),
        callout("A check you can do", "In the example, the thick-barrier form gives 4 × 3.55 × 10⁻⁵ = 1.42 × 10⁻⁴, matching the exact value 1.42 × 10⁻⁴ to three figures. At L = 1 nm the barrier is already thick enough for the approximation with its prefactor to be accurate."),
      ],
    },
    {
      id: "energy",
      heading: "How the probability depends on the particle’s energy",
      blocks: [
        p("Keep the barrier fixed (V = 2 eV, L = 1 nm) and change the electron’s energy E. A particle with more energy sees a lower effective barrier V − E, so κ is smaller and the wave decays less."),
        table(
          ["Energy E (eV)", "κ (nm⁻¹)", "Exact transmission T"],
          [
            ["0.2", "6.87", "1.5 × 10⁻⁶"],
            ["0.5", "6.28", "1.1 × 10⁻⁵"],
            ["1.0", "5.12", "1.4 × 10⁻⁴"],
            ["1.5", "3.62", "2.1 × 10⁻³"],
            ["1.8", "2.29", "1.5 × 10⁻²"],
          ],
          "Computed from the exact formula. Raising the energy from 0.2 to 1.8 eV raises T by about four orders of magnitude, even though the barrier never gets any thinner."
        ),
        p("Notice that T never becomes 1 while E < V. Even at E = 1.8 eV, only about 1.5% gets through, because the barrier is 1 nm wide. Only when E rises above V does the particle go over the barrier in the classical sense, and even then there is a small reflection, which has no classical counterpart either."),
        p("Here is the code that produced the table, in a form you can run:"),
        math([
          "import numpy as np",
          "from scipy import constants as c",
          "",
          "def T(E_eV, V_eV, L_m, m=c.m_e):",
          "    E, V = E_eV * c.e, V_eV * c.e",
          "    kappa = np.sqrt(2 * m * (V - E)) / c.hbar",
          "    return 1 / (1 + V**2 * np.sinh(kappa * L_m) ** 2 / (4 * E * (V - E)))",
          "",
          "for E in (0.2, 0.5, 1.0, 1.5, 1.8):",
          "    print(E, T(E, 2.0, 1e-9))",
        ], "Exact transmission through a rectangular barrier for E < V. Valid only for E below V; above V the sinh becomes a sin."),
      ],
    },
    {
      id: "orders",
      heading: "Why exponentials produce astronomical ranges",
      blocks: [
        p("Because T is an exponential, small changes in the exponent produce huge changes in T. A change of 1 in the exponent 2κL multiplies T by e = 2.7. A change of about 46 multiplies it by 10²⁰, since ln(10²⁰) = 46.05. For κ of order 5 nm⁻¹, a change of 46 in the exponent needs only a change in width of 46 / (2 × 5) = 4.6 nm."),
        p("So a family of barriers whose widths differ by a few nanometres can have transmissions spanning twenty orders of magnitude. This is the reason tunnelling-based quantities (decay rates, tunnelling currents, switching rates) can range over enormous scales while the underlying parameters change by modest factors. I mention this for the claim often made that nuclear half-lives range over many orders of magnitude: the exponential sensitivity of tunnelling is the standard explanation (background, not looked up), and the arithmetic above shows how a modest change in barrier parameters can produce such a spread."),
      ],
    },
    {
      id: "stm",
      heading: "Using the sensitivity: the scanning tunnelling microscope",
      blocks: [
        p("The scanning tunnelling microscope (STM) places a very sharp metal tip a fraction of a nanometre above a surface. The gap is a barrier. A small voltage makes electrons tunnel across, and the resulting current is measured. Because the current depends exponentially on the gap, a tiny change in height gives a large change in current, and that is what makes atomic resolution possible."),
        p("The Nobel Prize press release for 1986, which I opened, describes the instrument as keeping the tip about 10 ångström from the surface, with resolution of about 2 ångström horizontally and 0.1 ångström vertically (1 ångström is 0.1 nm)."),
        example(
          "How sensitive is the current?",
          "For a work-function barrier of about 4.5 eV (a typical metal value, which I assume), κ = √(2mΦ)/ħ = 1.09 × 10¹⁰ m⁻¹.",
          "The current scales as e^(−2κd). Changing the gap d by 1 ångström (10⁻¹⁰ m) changes it by e^(−2 × 1.087 × 10¹⁰ × 10⁻¹⁰) = e^(−2.17) = 0.114.",
          "So moving the tip 1 ångström farther cuts the current by a factor of about 8.8. Moving it 1 ångström closer raises it by the same factor.",
          "A 0.1 ångström change in height therefore changes the current by about 20%, large enough to detect. That is why the vertical resolution can be better than the size of an atom."
        ),
        p("The 4.5 eV figure is my assumption for illustration, and real values depend on the materials. The structure of the argument, an exponential with an atomic-scale length, is what matters."),
      ],
    },
    {
      id: "where",
      heading: "Where tunnelling appears",
      blocks: [
        ul(
          "Radioactive alpha decay: in the standard account, an alpha particle inside a nucleus tunnels through the barrier that holds it, which explains why half-lives vary over many orders of magnitude (background, not looked up).",
          "Transistors and memory: as insulating layers get a few nanometres thick, electrons leak across by tunnelling, which is a design problem for small transistors and a feature in flash memory (background).",
          "The Sun: fusion of protons in the Sun’s core depends on tunnelling through their mutual repulsion (background).",
          "Superconducting qubits: the Josephson junction, the key element of the transmon qubits used by several companies, is two superconductors separated by a thin insulating barrier through which pairs of electrons tunnel (background)."
        ),
        p("The last point is the link to this course. The non-linear inductance that turns a superconducting circuit into a usable qubit comes from tunnelling across a barrier a couple of nanometres thick, so everything above, including the exponential sensitivity to thickness, shows up as a manufacturing tolerance for qubit frequencies."),
      ],
    },
    {
      id: "stm-detail",
      heading: "Reading an atomic surface with a tunnelling current",
      blocks: [
        p("The STM scans its tip across the surface while a feedback loop holds the current constant by raising or lowering the tip. The record of the tip’s height is the image. In the numbers above, κ = 1.09 × 10¹⁰ m⁻¹ for a 4.5 eV barrier (my illustrative assumption), so the current changes by a factor of e^(−2κ d)."),
        example(
          "What happens at a step one atomic layer high?",
          "Suppose the tip passes over a step of height 2 ångström (2 × 10⁻¹⁰ m), a typical order of magnitude for an atomic layer (an assumption of mine).",
          "If the tip stays at the same height, the gap grows by 2 Å and the current falls by e^(−2 × 1.087 × 10¹⁰ × 2 × 10⁻¹⁰) = e^(−4.35) = 0.0129.",
          "That is a drop by a factor of about 77. The signal changes by nearly two orders of magnitude at a one-atom step, which is easy to detect.",
          "In constant-current mode the feedback raises the tip by about 2 Å to restore the current. The tip’s motion therefore traces the surface profile with a sensitivity far below an atom’s width."
        ),
        p("The exponential also explains why the measurement is dominated by the single closest atom of the tip. A neighbouring atom that is 2 Å farther away contributes about 1% as much current, so the current effectively flows through one atom, which is why lateral resolution can be as fine as the Nobel release’s figure of about 2 Å."),
        callout("Why vibration isolation matters", "A vibration of 0.1 Å changes the current by about 20%, as computed earlier. An instrument that works at this level must be isolated from footsteps, building vibrations and even sound, which is why STMs are mounted on elaborate damping systems (background)."),
      ],
    },
    {
      id: "leak",
      heading: "Tunnelling as a design problem: leakage in thin insulators",
      blocks: [
        p("In a transistor, a thin insulating layer separates the gate from the channel. For electrons in the gate, the insulator is a barrier. If it is thick the leakage is negligible. If it is thin, electrons tunnel through even though the device is supposed to be off."),
        p("To see the scaling, I take a toy barrier with V − E = 3 eV for the electron (my illustrative choice, not a measured value for any real material). Then κ = 8.87 nm⁻¹ and the approximate transmission is e^(−2κL)."),
        table(
          ["Insulator thickness", "Transmission e^(−2κL)", "Relative to 3 nm"],
          [
            ["1 nm", "2.0 × 10⁻⁸", "about 2.6 × 10¹⁵ times larger"],
            ["2 nm", "3.8 × 10⁻¹⁶", "about 5 × 10⁷ times larger"],
            ["3 nm", "7.5 × 10⁻²⁴", "reference"],
          ],
          "A toy calculation. Each nanometre of thinning raises the tunnelling probability by about eight orders of magnitude."
        ),
        p("The same toy model shows the cost of shaving one ångström: the factor e^(2κ × 0.1 nm) = e^1.77 = 5.9. Every 0.1 nm removed makes the leakage about six times bigger. This sensitivity is why the industry changed insulator materials once layers became only a few atoms thick (background, not investigated here), and why a transistor cannot be made arbitrarily small with the same design."),
        p("Flash memory turns the same effect into a feature. A thin layer is thick enough to hold charge for years with the voltage off, and a high voltage lowers and thins the barrier enough for electrons to tunnel in or out on purpose (background)."),
      ],
    },
    {
      id: "sun",
      heading: "The Sun runs on tunnelling",
      blocks: [
        p("Two protons repel each other. To fuse they must get within about a femtometre (10⁻¹⁵ m), where the strong force takes over. The electric potential energy of two protons at 1 fm is e² / (4π ε₀ r) = 1.44 MeV, which I computed from the constants."),
        p("The temperature at the centre of the Sun is of order 1.5 × 10⁷ K (background). The typical thermal energy there is kT = 1.29 keV. So the barrier is about 1.44 MeV / 1.29 keV ≈ 1,100 times larger than the typical thermal energy of a proton."),
        table(
          ["Quantity", "Value"],
          [
            ["Coulomb barrier for two protons at 1 fm", "1.44 MeV"],
            ["Thermal energy kT at 1.5 × 10⁷ K", "1.29 keV"],
            ["Ratio", "about 1,100"],
          ],
          "Computed from SciPy constants. The core temperature is a background figure that I did not look up."
        ),
        p("Classically, only protons far out on the high-energy tail of the thermal distribution could climb that barrier, and there are far too few of them to power a star. The standard account is that tunnelling lets protons get through at energies far below the top, making fusion possible at the Sun’s temperature (background). The rate remains very small for any pair of protons, which is the reason the Sun burns slowly over billions of years rather than exploding. I do not quote the rate."),
      ],
    },
    {
      id: "josephson",
      heading: "Tunnelling in a superconducting qubit",
      blocks: [
        p("The Josephson junction in a transmon qubit consists of two thin superconducting layers separated by an oxide only about a nanometre or two thick (background). Pairs of electrons tunnel across it. The junction behaves like a non-linear inductor, and that non-linearity makes the energy levels of the circuit unevenly spaced, so a microwave pulse can address the 0–1 transition without also driving 1–2."),
        p("The practical problem is the same exponential sensitivity we computed for the insulator. Use a toy value κ = 10 nm⁻¹ for the oxide. A thickness error of 0.1 nm changes the tunnelling by e^(2 × 10 × 0.1) = e^2 = 7.4. The junction’s properties, and hence the qubit’s frequency, therefore change by a large factor for a thickness change smaller than an atom."),
        p("This is a toy number, not a measured one, but the lesson stands: qubit frequencies on a chip vary from device to device because the oxide thickness cannot be controlled to a fraction of an atom, and manufacturers have to calibrate each qubit separately, or tune the junctions after fabrication. The exponential of the tunnelling lesson turns directly into a manufacturing difficulty (my reading of the physics, as background)."),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        table(
          ["Idea", "Formula or number", "Remember"],
          [
            ["Decay constant", "κ = √(2m(V − E))/ħ", "Electron, 1 eV gap: 5.12 nm⁻¹"],
            ["Thick-barrier transmission", "T ≈ 16E(V − E)/V² · e^(−2κL)", "Exponential in width"],
            ["Electron, 1 nm, E = 1 eV, V = 2 eV", "T = 1.42 × 10⁻⁴", "1 in 7,000"],
            ["Width dependence", "0.5 nm: 0.0235; 2 nm: 5.0 × 10⁻⁹", "Short range"],
            ["Mass dependence", "κ ∝ √m", "Proton: about 10⁻¹⁹¹"],
            ["STM", "Current changes by a factor of about 8.8 per ångström", "Atomic-scale vertical sensitivity"],
            ["Fusion in the Sun", "1.44 MeV barrier versus 1.29 keV thermal energy", "Tunnelling makes it possible"],
          ],
          "The numbers of the lesson in one table."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Is the particle ‘inside’ the barrier?"),
        p("The wave has a non-zero amplitude there, so there is a probability density inside. Measuring the particle’s position inside the barrier is possible in principle, but a measurement that finds it there gives it kinetic energy that does not match the original E, so such a measurement changes the situation. I do not give numbers for that."),
        h3("Why is the probability exponential in width and not linear?"),
        p("Because the wave inside obeys an equation whose solutions are exponentials. Each additional slab of barrier multiplies the amplitude by the same factor, and repeated multiplication gives an exponential."),
        h3("Can tunnelling be used to send signals faster than light?"),
        p("No. The standard analysis of tunnelling times does not allow faster-than-light signalling. I do not give any timing figure because I did not look one up."),
        h3("Does tunnelling happen in a quantum computer?"),
        p("It is built into the hardware of superconducting qubits through the Josephson junction. In a circuit diagram, however, the algorithm does not ‘use’ tunnelling in the sense of a gate. It is part of how the physical qubit works."),
        h3("Is tunnelling only for particles?"),
        p("The same mathematics applies to any wave. Light shows an optical analogue called frustrated total internal reflection, in which light leaks into a gap that classical optics says is forbidden (background)."),
      ],
    },
    {
      id: "more-practice",
      heading: "More practice",
      blocks: [
        check(
          ["Using the thick-barrier form T ≈ [16E(V − E)/V²] e^(−2κL), find T for E = 0.5 eV, V = 2 eV, L = 1 nm (κ = 6.28 nm⁻¹).", "Prefactor 16 × 0.5 × 1.5 / 4 = 3.0. e^(−12.55) = 3.5 × 10⁻⁶. T ≈ 1.1 × 10⁻⁵, matching the exact value in the table."],
          ["For κ = 5 nm⁻¹, by what width increase does T fall by a factor of 10?", "ln 10 = 2.30 = 2κΔL, so ΔL = 0.23 nm."],
          ["A toy insulator has κ = 9 nm⁻¹. By what factor does the tunnelling change if the layer is 0.2 nm thinner?", "e^(2 × 9 × 0.2) = e^3.6 ≈ 37."],
          ["Why is tunnelling hardly seen for a heavy particle?", "κ ∝ √m, so a heavy particle has a much larger κ and e^(−2κL) is vastly smaller."],
          ["In the STM example a step of 2 Å lowers the current by about 77 times. What does the feedback loop do?", "It raises the tip by about 2 Å to restore the original current."],
          ["What is the ratio of the 1 fm proton–proton Coulomb energy (1.44 MeV) to kT = 1.29 keV?", "About 1,100."],
          ["Does the particle’s energy change while tunnelling?", "No."],
        ),
      ],
    },
    {
      id: "above",
      heading: "Above the barrier: reflection with no classical counterpart",
      blocks: [
        p("Tunnelling is the quantum surprise for E < V. There is a mirror-image surprise for E > V. Classically a particle with energy above the barrier always goes over. Quantum mechanically, part of the wave is reflected at the barrier’s edges, just as light partly reflects from a pane of glass."),
        example(
          "An electron with 2.5 eV meets the 2 eV, 1 nm barrier",
          "Now E = 2.5 eV is above V = 2 eV. The wave inside the barrier oscillates instead of decaying, with a smaller wave number.",
          "Solving the same matching conditions numerically gives a transmission T = 0.854.",
          "So about 15% of the electrons bounce back even though each has more than enough energy to cross. Classically the figure would be zero."
        ),
        p("The reflection depends on how the wave number changes at the edge, and on the interference between the waves reflected from the two edges. So T oscillates with energy above the barrier, reaching 1 when the barrier’s width is a whole number of half-wavelengths inside it. These “transmission resonances” are the quantum cousin of the colours seen in a thin soap film."),
      ],
    },
    {
      id: "double",
      heading: "Two barriers: resonant tunnelling",
      blocks: [
        p("What if there are two barriers with a gap between them? Naively, the probability to cross both would be the product of the two single-barrier probabilities. That is the answer if the electron’s phase is random, but for a wave the two barriers can form a cavity, and the wave inside the gap has its own standing-wave resonances."),
        p("I computed the transmission of a double barrier numerically with the transfer-matrix method. Each barrier is V = 2 eV and 0.5 nm thick, separated by a 1 nm gap, and the electron’s energy is varied from near 0 to just below 2 eV."),
        table(
          ["Quantity", "Result"],
          [
            ["One 0.5 nm barrier at E = 1 eV", "T = 0.0235"],
            ["Product of two such barriers (random-phase estimate)", "T ≈ 0.0235² = 5.5 × 10⁻⁴"],
            ["Double barrier at E = 1 eV (exact, with interference)", "T = 8.9 × 10⁻⁴"],
            ["Resonance peak near E = 0.229 eV", "T = 0.81"],
            ["Resonance peak near E = 0.887 eV", "T = 0.9999 (essentially 1)"],
            ["Resonance peak near E = 1.85 eV", "T = 1.00"],
          ],
          "Numerical results from my transfer-matrix calculation. The peaks are found by scanning the energy in 4,000 steps."
        ),
        p("At the resonance energies, the electron passes through two barriers, each of which alone would block it almost completely at that energy, with a probability very near 1. A stack of two thin barriers is nearly transparent at specific energies and opaque at the others. This is called resonant tunnelling, and the effect is used in certain electronic devices (background, not investigated here)."),
        p("It also gives a useful picture for the Josephson junction and other circuit elements: the quantum behaviour is not always monotonic, and adding a second barrier can make transmission better, not just smaller, because waves interfere."),
        math([
          "def T_multi(E_eV, regions):",
          "    # regions: list of (V_eV, width_m). Free space (V = 0) on both sides.",
          "    k = lambda V: np.sqrt(2*c.m_e*(E_eV - V)*c.e + 0j) / c.hbar",
          "    pots = [0] + [r[0] for r in regions] + [0]",
          "    xs = np.cumsum([0] + [r[1] for r in regions])",
          "    def Mat(kk, x):",
          "        return np.array([[np.exp(1j*kk*x),      np.exp(-1j*kk*x)],",
          "                         [1j*kk*np.exp(1j*kk*x), -1j*kk*np.exp(-1j*kk*x)]])",
          "    M = np.eye(2, dtype=complex)",
          "    for i in range(len(pots) - 1):",
          "        M = np.linalg.solve(Mat(k(pots[i+1]), xs[i]), Mat(k(pots[i]), xs[i])) @ M",
          "    t = M[0,0] - M[0,1]*M[1,0]/M[1,1]",
          "    return abs(t)**2",
        ], "Transfer-matrix calculation used for the above-barrier and double-barrier numbers (matching ψ and ψ′ at every boundary). For the single barrier at 1 eV it reproduces the exact value 1.419 × 10⁻⁴."),
      ],
    },
    {
      id: "wkb",
      heading: "Barriers that are not rectangles: the WKB integral",
      blocks: [
        p("Real barriers have curved or sloping shapes. When the barrier varies slowly compared with the wavelength, there is a standard approximation (usually called WKB, a name I give as background) that treats each thin slice as a small rectangle and multiplies the decay factors. The result is"),
        math(["T ≈ exp( −2 ∫ κ(x) dx ),     κ(x) = √(2m(V(x) − E)) / ħ"], "The integral runs over the region where V(x) > E. For a rectangle it reduces to e^(−2κL)."),
        p("This is the same exponential as before, with κL replaced by the area under the κ(x) curve. It is accurate for the exponent and, as with the rectangle, less so for the prefactor."),
        example(
          "An electron pulled out of a metal by an electric field",
          "Take an electron at the top of the metal’s energy distribution, bound by a work function φ = 4.5 eV (an illustrative value). An electric field F outside the surface tilts the barrier into a triangle: V(x) − E = φ − eFx, which reaches zero at x = φ / (eF).",
          "Doing the integral exactly gives an exponent 2∫κ dx = (4/3) √(2m) φ^(3/2) / (ħ e F). I checked this closed form against numerical integration for F = 5 V/nm, and both give 13.04.",
          "For F = 3, 5 and 10 V/nm the exponent is 21.7, 13.0 and 6.5, so T ≈ 3.6 × 10⁻¹⁰, 2.2 × 10⁻⁶ and 1.5 × 10⁻³.",
          "The barrier’s exit point is at x = φ/(eF) = 1.5, 0.9 and 0.45 nm respectively.",
          "Tripling the field from 3 to 10 V/nm raises the tunnelling probability by about six million times (1.5 × 10⁻³ / 3.6 × 10⁻¹⁰ = 4 × 10⁶). The field both lowers the effective barrier and thins it."
        ),
        p("This is the structure behind field emission, in which strong electric fields pull electrons out of a metal tip even at room temperature (background). The same exponential-in-1/F dependence is the signature that experimenters look for. I give the calculation for the scaling, not as a model of any particular device."),
        table(
          ["Barrier shape", "Exponent 2∫κ dx", "Used in"],
          [
            ["Rectangle (height V − E, width L)", "2κL", "Thin insulators, STM gap"],
            ["Triangle (field F, work function φ)", "(4/3)√(2m) φ^(3/2) / (ħeF)", "Field emission"],
            ["Any slowly varying V(x)", "2∫√(2m(V − E)) dx / ħ", "General WKB estimate"],
          ],
          "The same exponential idea applied to three different shapes."
        ),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Misconception", "Better statement"],
          [
            ["“The particle goes faster than light through the barrier”", "Standard analysis finds no signal faster than light. The timing question is subtle, and I do not give a figure."],
            ["“The particle digs through”", "There is no tunnel. The wave extends into the barrier and has a non-zero amplitude beyond it."],
            ["“People can tunnel through walls”", "The probability is smaller than 10⁻¹⁹¹ even for a proton over 1 nm, and incomparably smaller for a body."],
            ["“The particle loses energy inside the barrier”", "Its energy does not change."],
            ["“The exponential gives the exact probability”", "It gives the right scaling. In the example the exact value was four times larger."],
          ],
          "Misconceptions about tunnelling."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["For a barrier of 1 nm and κ = 5.12 nm⁻¹, what is e^(−2κL)?", "e^(−10.24) = 3.6 × 10⁻⁵, to rounding."],
          ["If the width doubles, how does e^(−2κL) change?", "It is squared. For an exponent of −10.25, the new value is e^(−20.5)."],
          ["Why is tunnelling stronger for lighter particles?", "κ ∝ √m, so a lighter particle has smaller κ and the wave decays more slowly."],
          ["In the STM example, by what factor does the current change for a 1 ångström increase of the gap?", "It falls by a factor of about 8.8."],
          ["Why does the exact transmission exceed the exponential estimate in the example?", "The estimate drops the prefactor in the exact formula, which is larger than 1 here."],
          ["Is tunnelling a violation of energy conservation?", "No. The particle’s energy is the same on both sides."],
          ["Name one place tunnelling shows up in a superconducting qubit.", "The Josephson junction."],
        ),
      ],
    },
  ],
  refs: [
    { title: "The Nobel Prize in Physics 1986: Press release", url: "https://www.nobelprize.org/prizes/physics/1986/press-release/", publisher: "NobelPrize.org", note: "Opened. Describes the scanning tunnelling microscope, a gap of about 10 ångström and resolution of about 2 ångström horizontally and 0.1 ångström vertically." },
    { title: "SciPy physical constants (CODATA)", url: "https://docs.scipy.org/doc/scipy/reference/constants.html", publisher: "SciPy documentation", note: "Constants used in the calculations; values obtained by running scipy.constants locally." },
  ],
};
