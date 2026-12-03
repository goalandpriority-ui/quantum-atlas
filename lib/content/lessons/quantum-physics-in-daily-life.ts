import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const dailyLifeLesson: Lesson = {
  slug: "quantum-physics-in-daily-life",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Quantum Physics in Daily Life",
  seoTitle: "Quantum Physics in Everyday Life: Atomic Clocks and GPS, LEDs, Solar Cells, Lasers, Transistors and MRI, With Real Numbers",
  description:
    "Where quantum physics already works in daily life, with numbers: atomic clocks and GPS timing, the energy gap behind LED colours and solar cells, lasers, transistors and MRI. Each example links a quantum idea to a calculation you can check.",
  intro: [
    "Quantum mechanics is not only a theory for laboratories. Technologies you use every day depend on it: the timing signals that make satellite navigation work, the colour of an LED, the silicon in a solar panel and the radio signal in an MRI scanner. Each one is a direct use of an idea from this level.",
    "This lesson goes through these applications and attaches a number to each. The numbers come from SciPy’s physical constants and a simple formula, E = hc/λ, so you can verify them. Where a statement is background that I did not look up for this lesson, the text says so.",
    "It is the last lesson of this level, and it closes the circle: what we learned about quanta, waves, tunnelling and spin explains the hardware, and the same principles that power these devices are the ones that quantum computers push to their limit.",
  ],
  youWillLearn: [
    "How the definition of the second depends on an atomic transition, and what that means for timing and GPS.",
    "How the energy gap of a semiconductor sets the colour of an LED and the wavelength limit of a silicon solar cell.",
    "How a laser line is tied to an energy difference.",
    "Where tunnelling and spin appear in transistors and MRI.",
    "How to turn a gap in electronvolts into a wavelength in nanometres.",
    "Why these are ‘first quantum revolution’ technologies and how they differ from quantum computing.",
  ],
  prerequisites: [
    { slug: "what-is-quantum-mechanics", title: "What Is Quantum Mechanics?" },
    { slug: "quantum-tunnelling", title: "Quantum Tunnelling" },
    { slug: "spin-and-stern-gerlach", title: "Spin and the Stern–Gerlach Experiment" },
  ],
  next: [
    { slug: "what-is-a-qubit", title: "What Is a Qubit?" },
    { slug: "superposition", title: "Superposition" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "The definition of the second (the caesium-133 frequency of 9,192,631,770 Hz) is the one I opened at the BIPM in the first lesson of this level. All the arithmetic is mine, using SciPy’s constants. The typical gap values for silicon (1.12 eV) and a blue LED (about 2.7 eV) are round figures I use for illustration. The role of the 21 cm hydrogen line, the use of atomic clocks in satellite navigation, and the descriptions of the devices are standard background that I did not look up for this lesson.",
  sections: [
    {
      id: "clock",
      heading: "Atomic clocks and satellite navigation",
      blocks: [
        p("The SI second is defined by a quantum transition. It is the duration of 9,192,631,770 periods of the radiation corresponding to a transition between two levels of the caesium-133 atom (the definition I opened at the BIPM in the first lesson of this level). Every caesium atom is identical, so the transition frequency is the same everywhere, which is what makes it a good standard."),
        example(
          "One period of the caesium clock, and what a nanosecond means for position",
          "The frequency is f = 9,192,631,770 Hz.",
          "The period is 1/f = 1.0878 × 10⁻¹⁰ s = 108.78 ps.",
          "Satellite navigation works by timing radio signals that travel at the speed of light, c = 299,792,458 m/s (background on how the system works). In 1 ns, light travels 0.2998 m, about 30 cm.",
          "So a clock error of 1 nanosecond translates to a distance error of about 30 cm in a range measurement. To fix a position to metres, the satellites’ clocks must be good to a few nanoseconds, which needs a standard based on atoms rather than on quartz oscillators or pendulums alone."
        ),
        p("In ordinary life this means that a phone locating you on a map is using, indirectly, a quantum transition in an atom. The first lesson of this level discussed why atoms are identical and what the quantisation of energy means. This is the economy-scale consequence."),
      ],
    },
    {
      id: "gap",
      heading: "Energy gaps: LEDs, solar cells and colour",
      blocks: [
        p("In a semiconductor, electrons occupy bands of energy, separated by a gap. A photon whose energy equals the gap can be emitted when an electron drops across it (as in an LED) or absorbed when an electron is lifted across it (as in a solar cell). The photon’s wavelength follows from E = hc/λ, so λ = hc/E, or numerically λ (nm) = 1239.84 / E (eV)."),
        table(
          ["Device or source", "Energy (eV)", "Wavelength", "Colour"],
          [
            ["Silicon absorption edge", "1.12", "1107 nm", "Infrared, just beyond visible"],
            ["Helium–neon laser line", "1.96", "633 nm", "Red"],
            ["Blue LED (typical gap)", "2.7", "459 nm", "Blue"],
          ],
          "Computed from λ = hc/E. The gap values are round figures I use for illustration; real devices vary."
        ),
        example(
          "What wavelength can a silicon solar cell use?",
          "A silicon cell has a gap near 1.12 eV.",
          "Photons with less energy than the gap cannot lift an electron across it. The longest useful wavelength is λ = 1239.84 / 1.12 = 1107 nm.",
          "Light with a wavelength longer than that, which is infrared, passes through without being absorbed, and the extra energy of shorter-wavelength photons beyond the gap is mostly lost as heat. This is part of why a single-junction cell cannot convert all sunlight to electricity (background)."
        ),
        p("The same relation tells you why a blue LED needs a wider gap than a red one: blue photons carry more energy. Designing a material with a gap of 2.7 eV rather than 2 eV is exactly the work of finding the right atomic composition."),
      ],
    },
    {
      id: "laser",
      heading: "Lasers",
      blocks: [
        p("A laser emits light whose photons have the same energy, set by the difference between two levels of the material, plus a mechanism that makes emitted photons match each other. The helium–neon laser used in the double-slit lesson has the red line at 633 nm, which corresponds to 1.96 eV by E = hc/λ. The sharp colour is the visible trace of quantised levels."),
        p("Laser light is also the standard source for experiments such as the double-slit pattern in an earlier lesson, where the 633 nm line produced fringes 2.53 mm apart under the stated geometry."),
      ],
    },
    {
      id: "spectrum",
      heading: "Photon energy across the spectrum",
      blocks: [
        p("Many everyday facts about light and radiation follow from one number: the energy of one photon, E = hf = hc/λ. The table lists it across the spectrum, computed from SciPy’s constants. Energies in electronvolts are convenient because the energies that matter for chemistry and semiconductors are a few eV."),
        table(
          ["Radiation", "Frequency or wavelength", "Energy per photon"],
          [
            ["MRI radio signal (3 T protons)", "127.7 MHz", "5.3 × 10⁻⁷ eV"],
            ["Microwave oven (typical 2.45 GHz, background)", "2.45 GHz", "1.0 × 10⁻⁵ eV"],
            ["Silicon absorption edge", "1107 nm", "1.12 eV"],
            ["Red light", "700 nm", "1.77 eV"],
            ["Green-yellow light", "550 nm", "2.25 eV"],
            ["Violet light", "400 nm", "3.10 eV"],
            ["Ultraviolet", "300 nm", "4.13 eV"],
            ["X-ray", "0.1 nm", "12.4 keV"],
          ],
          "Computed from E = hf and E = hc/λ. The 2.45 GHz oven frequency is a background figure I did not look up."
        ),
        p("The pattern is the reason different kinds of radiation have different effects. Chemical bonds, which hold molecules together, have energies of the order of a few eV (background). A visible or ultraviolet photon carries about that much, so one photon can drive a chemical change, such as the one that darkens skin or fades a dye. A microwave photon carries about a hundred-thousandth of an eV, far too little to break a bond, so microwaves heat by making molecules rotate and jostle, collectively and not photon by photon. An X-ray photon carries thousands of times more than a bond energy and can knock electrons out of atoms."),
        callout("This is quantisation at work", "If light were only a classical wave, its effect would depend on intensity alone. The fact that colour, not brightness, decides whether a bond breaks or an electron is released from a metal is the photoelectric effect that appeared in the first lesson of this level."),
      ],
    },
    {
      id: "solar-detail",
      heading: "Solar cells: how much of each photon’s energy can be used?",
      blocks: [
        p("A photon with energy E above the silicon gap Eg = 1.12 eV lifts one electron across the gap, and the leftover energy E − Eg is shed as heat within a short time. So the most that one photon can contribute is Eg, and the fraction of its energy that is usable is at most Eg / E."),
        table(
          ["Wavelength", "Photon energy", "Usable fraction ≤ 1.12 / E"],
          [
            ["400 nm", "3.10 eV", "36%"],
            ["500 nm", "2.48 eV", "45%"],
            ["700 nm", "1.77 eV", "63%"],
            ["1000 nm", "1.24 eV", "90%"],
            ["1200 nm", "1.03 eV", "0 (below the gap, so not absorbed)"],
          ],
          "Computed from the gap of 1.12 eV. These are upper limits per photon, before any other losses."
        ),
        p("This single table explains the shape of the trade-off in solar-cell design. A material with a smaller gap absorbs more of the spectrum but wastes more of each blue photon as heat, while one with a larger gap wastes less per photon but ignores the red and infrared. The well-known calculation of the best compromise for a single gap (usually attributed to Shockley and Queisser) is more involved, and I do not reproduce its result here because I did not look it up."),
        p("Stacking cells with different gaps (tandem cells) is a response to the same table: let the blue photons be absorbed by a wide-gap layer and the red by a narrow-gap one (background)."),
      ],
    },
    {
      id: "led-colours",
      heading: "LED colours from the gap",
      blocks: [
        table(
          ["LED colour", "Gap used (illustrative)", "Wavelength λ = 1239.84 / E"],
          [["Red", "1.9 eV", "653 nm"], ["Green", "2.3 eV", "539 nm"], ["Blue", "2.7 eV", "459 nm"]],
          "Computed. The gap values are round figures I use for illustration, and real LEDs emit over a band of wavelengths around these."
        ),
        p("The practical consequence is that each colour needs a different semiconductor composition. Blue LEDs were harder to make than red ones, and there was a separate Nobel Prize for them (background, not looked up here for details). White LED lamps usually combine a blue LED with a material that absorbs some of the blue and re-emits at longer wavelengths (background)."),
        p("The gap tells you the minimum voltage in a similar way. An electron must be given at least the gap energy to produce a photon, so a 2.7 eV LED will not light until the applied voltage is of the order of 2.7 V (a rough guide, ignoring other effects). This is the reason blue LEDs have a higher turn-on voltage than red ones."),
      ],
    },
    {
      id: "devices",
      heading: "Transistors, memory and MRI",
      blocks: [
        ul(
          "Transistors: the behaviour of electrons in a crystal, the band structure that makes silicon a semiconductor, is a quantum result. As layers get a few nanometres thick, tunnelling leaks current, as computed in the tunnelling lesson (a factor of order 10⁻⁴ for a 1 nm barrier in the example there).",
          "Flash memory: stores bits as charge held behind an insulating barrier, with tunnelling used to write and erase (background).",
          "MRI: uses the spin resonance of hydrogen nuclei. In the spin lesson I computed 127.7 MHz for protons at 3 T.",
          "The 21 cm line of hydrogen: radio astronomers observe the spin-flip transition of hydrogen at 1420.4 MHz, which has a wavelength of 21.1 cm (the wavelength is my calculation, and the frequency is background)."
        ),
        table(
          ["Technology", "Quantum idea", "Where it is in this level"],
          [
            ["Atomic clock, GPS", "Identical atoms with fixed energy levels", "What is quantum mechanics"],
            ["LED, solar cell, laser", "Energy gaps and photons E = hf", "What is quantum mechanics"],
            ["Transistor leakage, flash memory", "Tunnelling", "Quantum tunnelling"],
            ["MRI", "Spin resonance", "Spin and Stern–Gerlach"],
            ["Electron microscopes, STM", "Wave nature, tunnelling", "Double slit, tunnelling"],
          ],
          "Where each everyday technology maps onto the level’s lessons."
        ),
      ],
    },
    {
      id: "revolutions",
      heading: "First and second quantum revolutions",
      blocks: [
        p("The devices above use quantum mechanics to control the bulk properties of materials and the energy of photons. Physicists sometimes call this the first quantum revolution. A quantum computer is part of the second: it uses superposition and entanglement of individual systems as the resource itself, which the first generation of devices does not need."),
        table(
          ["", "First revolution (everyday)", "Second revolution (quantum computing, sensing, communication)"],
          [
            ["What is quantum", "Energy levels and band structure of huge numbers of particles", "States of individual, controlled systems"],
            ["Superposition and entanglement used?", "Not as a resource", "Yes, as the resource"],
            ["Typical example", "LED, solar cell, laser, transistor", "Qubits, quantum sensors, quantum key distribution"],
            ["Biggest challenge", "Materials and efficiency", "Isolation from noise (decoherence)"],
          ],
          "A rough contrast. The boundary is not sharp, and the labels are a convention."
        ),
        p("Understanding the first revolution is useful for the second. Superconducting qubits use tunnelling in junctions, trapped-ion clocks and qubits use the same atomic transitions as atomic clocks, and spin qubits use the resonance idea behind MRI."),
      ],
    },
    {
      id: "laser-detail",
      heading: "Why lasers need an unusual state: population inversion",
      blocks: [
        p("An atom in thermal equilibrium at temperature T has the ratio of excited to ground-state populations N₂/N₁ = e^(−ΔE/kT). At room temperature kT = 0.02585 eV."),
        example(
          "How many atoms are excited for a 633 nm transition at room temperature?",
          "The transition energy is ΔE = 1.96 eV.",
          "ΔE / kT = 1.96 / 0.02585 = 75.8.",
          "N₂/N₁ = e^(−75.8) = 1.2 × 10⁻³³.",
          "That is effectively zero: in a gas sample of a mole of atoms, about 10²³ of them, the chance of finding even one excited atom from thermal motion alone is about 10⁻¹⁰."
        ),
        p("A laser works by amplifying light: an incoming photon of the right energy can stimulate an excited atom to emit a second identical photon (a quantum process, background). But a ground-state atom absorbs photons of that energy as readily as an excited atom emits them. For net amplification there must be more atoms in the excited state than in the lower state, which is called population inversion. The number above shows how far from thermal equilibrium that is: a laser must pump atoms into the excited state by an external process, such as an electric discharge, because heat will never do it at room temperature."),
        p("This is also an instructive contrast with qubits. A qubit in its excited state is similarly out of equilibrium, and to initialise it a superconducting qubit is cooled until the thermal factor e^(−ΔE/kT) is tiny. I do not give a figure for a specific chip, since I did not look it up."),
      ],
    },
    {
      id: "mri-weak",
      heading: "Why the MRI signal is so weak: thermal polarisation",
      blocks: [
        p("The same thermal factor limits MRI. Proton spins in a 3 T field have a frequency gap of 127.7 MHz, so ΔE = hf = 5.3 × 10⁻⁷ eV, and ΔE / kT at room temperature (300 K) is 2.04 × 10⁻⁵. For such a small ratio the two populations are almost equal. The net polarisation, the fractional excess of spins in the lower state, is tanh(ΔE / 2kT) = 1.0 × 10⁻⁵."),
        p("In other words, only about 1 spin in 100,000 contributes to the net signal. The reason MRI works at all is the enormous number of protons in the body, around 10²⁷ hydrogen nuclei in a person (an order-of-magnitude figure that I did not look up). Even a polarisation of 10⁻⁵ gives a measurable total magnetisation when multiplied by such numbers."),
        table(
          ["Spin system", "Gap", "ΔE/kT at 300 K", "Net polarisation"],
          [
            ["Protons at 3 T", "127.7 MHz (5.3 × 10⁻⁷ eV)", "2.0 × 10⁻⁵", "1.0 × 10⁻⁵"],
            ["Photon-emitting atoms (633 nm line)", "1.96 eV", "75.8", "effectively fully in the ground state"],
          ],
          "Computed. The two cases are at opposite extremes of the thermal factor."
        ),
        p("The lesson from the table is that whether a quantum system is ‘thermally excited’ depends entirely on whether its energy gap is large or small compared with kT. Radio-frequency spins at room temperature are nearly random. Visible-light transitions are nearly all in the ground state. Superconducting qubits, with gaps around a few GHz, need to be cooled to millikelvin temperatures to be nearly all in the ground state, which is why they sit in dilution refrigerators (background)."),
      ],
    },
    {
      id: "electron-microscope",
      heading: "Electron microscopes: using the wave nature of matter",
      blocks: [
        p("A light microscope cannot resolve detail much smaller than the wavelength of light, which is around 500 nm. But electrons are waves too, with de Broglie wavelength λ = h/p. Accelerated through 100 kV, an electron’s speed is a large fraction of the speed of light, so the relativistic momentum should be used: λ = h / √(2 m e V (1 + eV/(2mc²)))."),
        example(
          "The wavelength of a 100 kV electron",
          "V = 100,000 V.",
          "Without the relativistic correction, λ = h / √(2 m e V) = 3.88 pm. With it, λ = 3.70 pm = 3.7 × 10⁻¹² m.",
          "Compared with 500 nm light, that is 135,000 times shorter."
        ),
        p("The wavelength is not the resolution of a real instrument, because lens aberrations limit the practical resolution far above the wavelength (background). But the point is that the wave nature of the electron, demonstrated in the double-slit lesson, is a working tool in laboratories around the world. The instrument also bears out the central lesson of that experiment: the particle and the wave are one object, used here as a wave to form an image and detected as particles one at a time."),
      ],
    },
    {
      id: "clock-detail",
      heading: "Timing and satellite navigation, in more detail",
      blocks: [
        p("The nanosecond example shows why clocks matter. There is a further point, which I give as background because I did not look up the figures: the satellites’ clocks run at slightly different rates from clocks on the ground because of relativity, and the commonly quoted net effect is about 38 microseconds per day. If it were uncorrected, the navigation system would accumulate range errors of 38 μs × c = 11.4 km per day. That arithmetic is my own, using the speed of light, and it shows that the system depends on understanding physics at the level of parts in 10¹⁰."),
        table(
          ["Timing error", "Range error (c × Δt)"],
          [["1 ns", "0.30 m"], ["10 ns", "3.0 m"], ["1 μs", "300 m"], ["38 μs", "11.4 km"]],
          "Computed from c = 299,792,458 m/s."
        ),
        p("The quantum part of the story is why atomic clocks are available at all. The clock’s frequency reference is an atomic transition, which every atom of the same isotope shares, and the clock’s precision depends on how sharply the transition can be resolved, which links back to the Ramsey fringes and the linewidth discussion in the spin and uncertainty lessons: a longer interrogation time gives a narrower line."),
      ],
    },
    {
      id: "photon-numbers",
      heading: "Do the numbers: how much energy is in a photon?",
      blocks: [
        p("Several topics in this lesson (lasers, LEDs, solar cells) depend on one formula: a photon of wavelength λ carries energy E = hc/λ. In convenient units hc ≈ 1239.84 eV·nm, a standard value that I used in my own arithmetic. The table converts some familiar wavelengths into photon energies, which can then be compared with the energy gaps that decide how a material behaves."),
        table(
          ["Light", "Wavelength (nm)", "Photon energy (eV)"],
          [
            ["Violet laser diode", "405", "3.06"],
            ["Blue LED", "450", "2.76"],
            ["Green laser pointer", "532", "2.33"],
            ["Helium–neon laser", "633", "1.96"],
            ["Red", "650", "1.91"],
            ["Nd:YAG laser", "1064", "1.17"],
            ["Telecom fibre light", "1550", "0.80"],
          ],
          "Photon energy E = 1239.84 / λ (eV, with λ in nm). My own arithmetic."),
        p("Now use the table. A silicon solar cell has an energy gap of about 1.12 eV (a standard figure I use from general knowledge; I did not open a source for it here). A photon can free an electron only if its energy exceeds the gap. The cutoff wavelength is 1239.84 / 1.12 = 1107 nm. Light with a longer wavelength passes through or is absorbed as heat without making current, and light with a shorter wavelength makes current but wastes the energy above the gap. So a solar cell is a quantum device with a built-in threshold, which the 'solar-detail' section explains in words and the numbers here make concrete."),
        p("The same arithmetic explains why a blue LED is harder to make than a red one. A blue photon at 450 nm carries 2.76 eV, so the material must have a gap of about that size. A red photon at 650 nm needs only 1.91 eV. Materials with larger gaps are harder to grow with low defects, which is one reason the blue LED was a late achievement. I say this from general knowledge and did not open a source here."),
        h3("Telecom light and the choice of 1550 nm"),
        p("Fibre-optic systems use light near 1550 nm, whose photons carry 0.80 eV. The choice is not because of the photon energy itself, but because glass fibre loses the least light near that wavelength, which is also why the photon-loss figure of about 0.16 dB per km appears in the quantum networking lessons. Single photons for quantum communication are therefore often chosen near this wavelength."),
      ],
    },
    {
      id: "why-numbers-matter",
      heading: "Why these devices are quantum, in one sentence each",
      blocks: [
        p("A device is 'quantum' in the useful sense if its behaviour cannot be explained without quantum rules. The numbers in this lesson make that concrete, and a short summary of each device keeps the thread clear."),
        ul(
          "A laser works because photons stimulate more photons of the same energy, and the energy levels of the material fix the colour. Without discrete levels there would be no single colour.",
          "An LED emits photons whose energy is roughly the material's gap. The table shows the red-to-blue range from 1.9 to 2.8 eV.",
          "A solar cell absorbs only photons above the gap. For silicon the cutoff is near 1107 nm, so infrared beyond it is lost.",
          "An atomic clock counts the oscillations of light tied to an energy difference in atoms, which is the same for every atom of that kind. That sameness is a quantum fact.",
          "An MRI scanner uses the spin of hydrogen nuclei, which are quantum two-level systems in a magnetic field.",
          "An electron microscope uses the wave nature of electrons, whose wavelength can be far shorter than that of light, which is why it sees finer detail.",
        ),
        p("Notice that every item rests on discreteness (levels and gaps), on wave behaviour or on spin. Those are the three quantum features that the qubit lessons build on. Seeing them at work in a pocket device is a good answer to the question 'is quantum mechanics only for laboratories?'"),
      ],
    },
    {
      id: "summary",
      heading: "Summary of the numbers",
      blocks: [
        table(
          ["Topic", "Key number", "Computed from"],
          [
            ["Caesium clock period", "108.78 ps", "1 / 9,192,631,770 Hz"],
            ["1 ns timing error", "0.30 m", "c × 1 ns"],
            ["Silicon cell cut-off", "1107 nm", "hc / 1.12 eV"],
            ["Blue LED wavelength", "459 nm", "hc / 2.7 eV"],
            ["Laser line", "633 nm = 1.96 eV", "hc / λ"],
            ["Thermal excited fraction for 1.96 eV at 300 K", "1.2 × 10⁻³³", "e^(−ΔE/kT)"],
            ["MRI proton polarisation at 3 T, 300 K", "1.0 × 10⁻⁵", "tanh(ΔE/2kT)"],
            ["100 kV electron wavelength", "3.7 pm", "h / p, relativistic"],
            ["21 cm line", "21.1 cm", "c / 1420.4 MHz"],
          ],
          "All from SciPy constants. Frequencies given as background are marked in the text."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Is a quantum computer just a faster version of these devices?"),
        p("No. These devices use quantum mechanics to set material properties, and their behaviour can be described by averaging over huge numbers of particles. A quantum computer uses the states of a few well-controlled systems, including entanglement among them, as the thing it computes with. Building one needs many of the same ingredients, such as precise frequencies, cold temperatures and clean materials."),
        h3("Why do phones not fail from quantum effects such as tunnelling?"),
        p("Quantum effects are used by design. Leakage by tunnelling is a managed engineering problem, as the tunnelling lesson showed with its exponential dependence on thickness."),
        h3("Does a microwave oven use quantum physics?"),
        p("Its microwave source and its heating mechanism are described mostly by classical electromagnetism. The photon-energy table shows why individual microwave photons cannot break chemical bonds. I do not claim more than that."),
        h3("Is everything in a smartphone quantum?"),
        p("The transistors depend on the band structure of silicon, the display and camera on the interaction of light with semiconductors, and the flash memory on tunnelling. Much of the rest, such as the radio and battery management, can be modelled classically, though the materials in a battery also rest on quantum chemistry (background)."),
      ],
    },
    {
      id: "more-practice",
      heading: "More practice",
      blocks: [
        check(
          ["What is the energy of a 450 nm photon?", "1239.84 / 450 = 2.76 eV."],
          ["A semiconductor has a gap of 1.4 eV. What is its absorption edge?", "1239.84 / 1.4 = 886 nm."],
          ["What fraction of a 2.48 eV photon’s energy can a 1.12 eV cell use at most?", "1.12 / 2.48 = 45%."],
          ["Compute N₂/N₁ at 300 K for ΔE = 0.1 eV.", "e^(−0.1 / 0.02585) = e^(−3.87) = 0.021."],
          ["How far does light travel in 3 ns?", "0.899 m, about 90 cm."],
          ["Why does a longer interrogation time make a clock better?", "It narrows the resonance line, so the frequency can be determined more precisely."],
          ["Why are superconducting qubits cooled so far below room temperature?", "Their gaps of a few GHz are small compared with kT at room temperature, so they would be thermally excited."],
          ["What is the wavelength of a photon with energy 12.4 keV?", "About 0.1 nm."],
        ),
      ],
    },
    {
      id: "code",
      heading: "Reproduce the tables yourself",
      blocks: [
        p("Every number in this lesson comes from a few lines of Python. Here they are, so that you can change the inputs and see how the results move."),
        math([
          "import numpy as np",
          "from scipy import constants as c",
          "",
          "def E_from_wavelength(nm):      # photon energy in eV",
          "    return c.h * c.c / (nm * 1e-9) / c.e",
          "",
          "def wavelength_from_E(eV):      # wavelength in nm",
          "    return c.h * c.c / (eV * c.e) * 1e9",
          "",
          "print(wavelength_from_E(1.12))            # silicon edge: 1107 nm",
          "print(wavelength_from_E(2.7))             # blue LED: 459 nm",
          "print(1 / 9_192_631_770)                  # caesium period: 1.0878e-10 s",
          "print(c.c * 1e-9)                         # 1 ns of light travel: 0.2998 m",
          "",
          "kT = c.k * 300 / c.e                      # 0.02585 eV",
          "print(np.exp(-1.96 / kT))                 # laser transition at 300 K: 1.2e-33",
          "x = c.h * 127.7e6 / (c.k * 300)",
          "print(np.tanh(x / 2))                     # proton polarisation: 1.0e-5",
          "",
          "V = 100e3                                  # electron-microscope voltage",
          "lam = c.h / np.sqrt(2*c.m_e*c.e*V*(1 + c.e*V/(2*c.m_e*c.c**2)))",
          "print(lam)                                 # 3.70e-12 m",
        ], "The calculations behind the lesson’s tables, using scipy.constants."),
        p("Try changing kT to the value for 20 millikelvin (T = 0.02 K) in the polarisation line, with the gap of a 5 GHz qubit, and see what the ratio becomes. That is the thought behind cooling qubits, which the hardware lessons cover."),
      ],
    },
    {
      id: "day",
      heading: "A day with quantum physics",
      blocks: [
        p("To bring the pieces together, here is an ordinary day in which each step depends on an idea from this level."),
        table(
          ["Moment", "What is happening", "The idea"],
          [
            ["Phone alarm", "The processor’s transistors switch using the band structure of silicon", "Energy bands, from the levels of the first lesson"],
            ["Turning on an LED lamp", "Electrons drop across a gap and emit photons of energy hc/λ", "Quantised levels and E = hf"],
            ["Checking the map", "The phone fixes position from timing signals referenced to atomic clocks", "Identical atoms and fixed transition frequencies"],
            ["Saving a photo to memory", "Electrons tunnel through a thin insulator onto a storage layer", "Tunnelling, with its exponential dependence on thickness"],
            ["Walking past solar panels", "Photons with energy above 1.12 eV lift electrons across the gap", "Absorption edge, usable-energy fraction"],
            ["A hospital scan", "Proton spins resonate at 42.577 MHz per tesla", "Spin and magnetic resonance"],
            ["Scanning a barcode", "A red diode laser reads the pattern (a typical use, background)", "Stimulated emission and population inversion"],
          ],
          "A tour of one day. None of the steps needs superposition or entanglement as a resource. That is the difference from quantum computing."
        ),
        p("The point of the tour is to show that the quantum ideas of this level are not exotic. They are the ones the devices around you already use, and a good grasp of them makes the next step, treating individual quantum systems as computing elements, a smaller leap than it appears."),
      ],
    },
    {
      id: "why-qm-needed",
      heading: "Why classical physics cannot explain these devices",
      blocks: [
        p("Each device in this lesson has a feature that classical physics gets wrong, and it is useful to say which."),
        table(
          ["Device", "Classical expectation", "What is observed", "Quantum explanation"],
          [
            ["Atomic clock", "Oscillators differ from one to the next", "Every atom of an isotope has the same transition frequency", "Identical quantised levels"],
            ["LED", "Light of any colour from any material", "Fixed colour set by the material", "Energy gap, E = hf"],
            ["Solar cell", "Any light would eventually deliver energy", "Light below the gap delivers none, however bright", "One photon, one electron"],
            ["Laser", "Hot gas would emit at all frequencies", "One sharp line", "Discrete levels and stimulated emission"],
            ["Transistor leakage", "A barrier that cannot be climbed blocks all charge", "Measurable leakage through thin insulators", "Tunnelling"],
            ["MRI", "A compass needle aligns with the field and stops", "Resonant absorption at one frequency", "Two-level spin and Larmor precession"],
          ],
          "A table of contrasts. In every row the classical expectation fails in a way you can measure."
        ),
        p("Notice that the solar-cell row is the photoelectric effect again, from the first lesson of the level. A single idea, that light arrives in quanta, is behind panels on roofs and the failure of classical physics in 1905."),
      ],
    },
    {
      id: "numbers-of-photons",
      heading: "How many photons are involved?",
      blocks: [
        p("Another way to feel the scale is to count photons. A 1 mW red laser pointer emits light at 633 nm, where each photon has 1.96 eV = 3.14 × 10⁻¹⁹ J. The number of photons per second is power divided by energy per photon."),
        example(
          "A laser pointer and a phone flash",
          "For the 1 mW pointer: 10⁻³ W / 3.14 × 10⁻¹⁹ J = 3.2 × 10¹⁵ photons per second.",
          "For a 5 mW green pointer at 532 nm (2.33 eV = 3.73 × 10⁻¹⁹ J): 5 × 10⁻³ / 3.73 × 10⁻¹⁹ = 1.3 × 10¹⁶ photons per second.",
          "For a very dim signal of 1 pW at 633 nm: 10⁻¹² / 3.14 × 10⁻¹⁹ = 3.2 × 10⁶ photons per second, still millions each second.",
          "In each case the graininess of light is invisible to the eye, as the photon-counting section of the first lesson explained, but single-photon detectors can count the individual quanta, and that is the starting point for quantum communication."
        ),
      ],
    },
    {
      id: "extra-check",
      heading: "Extra practice: photons and gaps",
      blocks: [
        p("Use E = 1239.84 / λ (eV, λ in nm). All answers were computed."),
        check(
          ["P1. What is the photon energy of green light at 532 nm?", "1239.84 / 532 = 2.33 eV."],
          ["P2. A material has a gap of 3.4 eV. What is the longest wavelength of light that can lift an electron across it?", "λ = 1239.84 / 3.4 = 364.7 nm, in the ultraviolet. Longer wavelengths, such as visible light, do not carry enough energy for a single photon to cross the gap."],
          ["P3. A silicon cell has a gap of about 1.12 eV. Does a 1550 nm photon free an electron?", "The photon carries 0.80 eV, which is less than 1.12 eV, so no. The cutoff for silicon is about 1107 nm."],
          ["P4. Why do red LEDs use materials with smaller gaps than blue LEDs?", "A red photon (about 1.9 eV) has less energy than a blue photon (about 2.8 eV), and an LED's emitted photon energy is set roughly by the material gap."],
          ["P5. A 1 mW green laser at 532 nm emits how many photons per second?", "Power divided by photon energy: 1 × 10⁻³ W ÷ (2.33 eV × 1.602 × 10⁻¹⁹ J/eV) = 1 × 10⁻³ ÷ 3.73 × 10⁻¹⁹ = 2.7 × 10¹⁵ photons per second."],
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["What wavelength corresponds to a gap of 1.8 eV?", "1239.84 / 1.8 = 689 nm, red."],
          ["How far does light travel in 5 ns?", "5 × 0.2998 = 1.50 m."],
          ["What is the period of a 9,192,631,770 Hz oscillation?", "108.78 ps."],
          ["Why can a silicon cell not use light of wavelength 1300 nm?", "Its photon energy is 0.95 eV, below the 1.12 eV gap."],
          ["Why does a blue LED need a larger gap than a red one?", "Blue photons carry more energy, so the gap must be larger."],
          ["Name the quantum idea behind MRI.", "Spin resonance of hydrogen nuclei."],
          ["Is a standard LED using superposition and entanglement as a resource?", "No. It uses energy levels and photons, a first-revolution use."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Second (SI base unit)", url: "https://www.bipm.org/en/si-base-units/second", publisher: "BIPM", note: "Opened in the first lesson of this level. The caesium-133 definition, 9,192,631,770 periods." },
    { title: "SciPy physical constants (CODATA)", url: "https://docs.scipy.org/doc/scipy/reference/constants.html", publisher: "SciPy documentation", note: "Constants used in the calculations; values obtained by running scipy.constants locally." },
  ],
};
