import type { Lesson } from "../lessonTypes";
import { p, h3, math, example, callout, table, check } from "../lessonBuild";

export const dailyLifeLesson: Lesson = {
  slug: "quantum-physics-in-daily-life",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Quantum Physics in Daily Life",
  seoTitle: "Quantum Physics in Everyday Life: Atomic Clocks and GPS Relativity, LEDs, Solar Cells, Lasers, MRI and Microscopes, With Real Numbers",
  description:
    "Where quantum physics already works in daily life, with numbers you can rerun: the caesium second and the 38.5 µs per day GPS clock correction, silicon’s 1.12 eV gap and the solar-cell edge, LED colours, population inversion in lasers, MRI polarisation, electron and tunnelling microscopes.",
  intro: [
    "The quantum rules in this level are not confined to laboratories: a large part of the technology around you is built on them. The timing signals that let a phone find its place on a map, the colour of an LED lamp, the edge of what a silicon solar panel can absorb, the narrow line of a laser and the radio signal in an MRI scanner each come from a quantum rule you can write down and check with a calculator.",
    "This lesson takes those devices one at a time and attaches a number to each. The constants come from the NIST CODATA 2022 listing, the silicon gap from the Ioffe Institute’s semiconductor database, and the GPS numbers from Neil Ashby’s review of relativity in the Global Positioning System. Every result is computed in NumPy, and two short scripts at the end reproduce the main ones.",
    "The deeper physics of several topics now has its own lesson: atomic spectra and the caesium hyperfine line, blackbody radiation and the photoelectric effect, tunnelling, and decoherence. Here those ideas are summarised in a line or two, and the space goes to what the devices themselves teach: why a satellite clock is set to run slow on purpose, why heat can never make a laser, and why only about one proton in 100,000 contributes to an MRI signal.",
  ],
  youWillLearn: [
    "How the SI second rests on a caesium transition and why a nanosecond of clock error costs about 30 cm of range.",
    "How to compute the 38.5 µs per day relativistic rate difference of GPS satellite clocks from the orbit radius and Earth’s GM.",
    "How a band gap in electronvolts becomes a wavelength edge in nanometres, including how silicon’s gap shifts with temperature.",
    "How much of each photon’s energy a single-gap solar cell can keep, and why blue LEDs need wider gaps than red ones.",
    "Why a laser needs population inversion, and why no temperature can produce it thermally.",
    "Why the MRI signal comes from a polarisation near 10⁻⁵ and how the number of protons in a body makes up for it.",
    "How the de Broglie wavelength sets the scale for electron microscopes, and how exponential tunnelling gives a scanning tunnelling microscope its height sensitivity.",
    "How these ‘first quantum revolution’ devices differ from quantum technologies that control individual quantum states.",
  ],
  prerequisites: [
    { slug: "what-is-quantum-mechanics", title: "What Is Quantum Mechanics?" },
    { slug: "blackbody-radiation-and-the-photoelectric-effect", title: "Blackbody Radiation and the Photoelectric Effect" },
    { slug: "atomic-spectra", title: "Atomic Spectra" },
    { slug: "quantum-tunnelling", title: "Quantum Tunnelling" },
  ],
  next: [
    { slug: "decoherence-and-the-quantum-to-classical-transition", title: "Decoherence and the Quantum-to-Classical Transition" },
    { slug: "what-is-a-qubit", title: "What Is a Qubit?" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site with NumPy 2.5.3; the two code listings were run on 23 December 2026 and their output is quoted exactly. Physical constants are the NIST CODATA 2022 values (h, c, e and k_B are exact in the SI). Each reference below was opened on 23 December 2026, and its note says what was checked on that page. Device and market figures (LED efficacy and lifetime, MRI examinations, microscope resolutions) are the values the source reported at its own date, attributed in the text. Values marked as illustrations were chosen for the example and are not measurements.",
  sections: [
    {
      id: "clock",
      heading: "The second is a quantum transition",
      blocks: [
        p("The BIPM defines the SI second by fixing the caesium frequency ΔνCs, the unperturbed ground-state hyperfine transition frequency of the caesium-133 atom, at exactly 9,192,631,770 Hz. In plain words, one second is the time taken by 9,192,631,770 oscillations of the radiation that matches the energy difference between two particular levels of a caesium atom."),
        p("Why choose an atom? Because every caesium-133 atom has the same pair of levels, so the standard does not depend on how a particular object was made. Where that hyperfine splitting comes from is worked out in the Atomic Spectra lesson, together with the 21 cm hydrogen line, which is the same kind of transition. Here we only need the number."),
        example(
          "One caesium period and the wavelength of the clock radiation",
          "The frequency is fixed at f = 9,192,631,770 Hz.",
          "The period is 1/f = 1.0878 × 10⁻¹⁰ s = 108.78 ps.",
          "The wavelength is c/f = 299,792,458 / 9,192,631,770 = 0.032612 m, about 3.26 cm. This is microwave radiation.",
          "A clock that counts these cycles and is off by one part in 10¹⁴ gains or loses 86,400 s × 10⁻¹⁴ = 0.86 ns in a day."
        ),
        p("That last line is the bridge to satellite navigation. Ashby’s review of relativity in GPS states that a caesium clock, initialised and left alone for a day, should be correct to within about 5 parts in 10¹⁴, or 4 nanoseconds. Multiplying gives 86,400 s × 5 × 10⁻¹⁴ = 4.3 ns, so the review’s two numbers agree with each other. The next section shows why nanoseconds are the unit that matters."),
      ],
    },
    {
      id: "gps",
      heading: "Satellite navigation: timing becomes distance",
      blocks: [
        p("Ashby describes the GPS space segment as essentially 24 satellites carrying atomic clocks, four in each of six orbital planes inclined at 55° to the equator, so that four or more satellites are almost always above the horizon from any point on Earth. A receiver picks up time-stamped signals from four of them. Four signals give four equations, enough to solve for the receiver’s three position coordinates and its own clock offset. The review calls extremely accurate, stable atomic clocks the technological basis of the system."),
        p("The signals travel at the speed of light, c = 299,792,458 m/s (exact in the SI). A timing error δt therefore becomes a range error c·δt. Ashby puts it directly: timing errors of one nanosecond lead to positioning errors of the order of 30 cm."),
        table(
          ["Timing error", "Range error c·δt", "Where this size of error appears"],
          [
            ["1 ns", "0.30 m", "Ashby’s rule of thumb"],
            ["4 ns", "1.2 m", "A caesium clock left alone for a day (Ashby’s figure)"],
            ["10 ns", "3.0 m", "Illustration"],
            ["1 µs", "300 m", "Illustration"],
            ["38.5 µs", "11.5 km", "One day of uncorrected relativistic rate difference (computed below)"],
          ],
          "Range errors computed from c = 299,792,458 m/s. The 4 ns and 1 ns rows use figures from Ashby’s review; the others are chosen to show the scale."
        ),
        p("The table explains why GPS needs atomic clocks rather than quartz. A clock that drifts by a microsecond would put you 300 m away, and the error would keep growing. The quantum part of the story is the identity of atoms: every satellite carries its own clock, and they agree because the atoms inside them are the same. The relativistic part, which is not quantum but is just as necessary, comes next."),
      ],
    },
    {
      id: "gps-relativity",
      heading: "Worked example: why satellite clocks are set to run slow",
      blocks: [
        p("A clock’s rate depends on where it is and how fast it moves. Compared with a clock at rest far from Earth, a clock deeper in Earth’s gravitational potential runs slow by about Φ/c² (with Φ = GM/r as a positive number here), and a clock moving at speed v runs slow by about v²/(2c²). Ashby’s review notes that clocks at rest on the rotating geoid run slow, compared with clocks at infinity, by about seven parts in 10¹⁰, and that gravitational and second-order Doppler shifts must be taken into account together. With the constants the review quotes, we can compute the whole effect."),
        math([
          "GM = 3.986004418 × 10¹⁴ m³ s⁻²   (Earth, WGS-84 value in Ashby)",
          "a₁ = 6.3781370 × 10⁶ m   (equatorial radius),   a₀ = 2.656175 × 10⁷ m   (GPS orbit semi-major axis)",
          "ω_E = 7.291151467 × 10⁻⁵ s⁻¹   (Earth’s rotation rate)",
          "Ground clock:  GM/(a₁c²) + (ω_E a₁)²/(2c²) = 6.9535 × 10⁻¹⁰ + 0.0120 × 10⁻¹⁰ = 6.9655 × 10⁻¹⁰",
          "Satellite, gravity:  GM/(a₀c²) = 1.6697 × 10⁻¹⁰",
          "Satellite, motion:  v²/(2c²) = GM/(2a₀c²) = 0.8349 × 10⁻¹⁰   (circular orbit, v² = GM/a₀)",
          "Net: satellite clock runs fast by 6.9655 − 1.6697 − 0.8349 = 4.4610 × 10⁻¹⁰",
        ]),
        example(
          "Turning the fractional rate into microseconds and kilometres",
          "Gravity alone: (6.9655 − 1.6697) × 10⁻¹⁰ × 86,400 s = +45.76 µs per day. The satellite sits higher in the potential, so its clock gains.",
          "Orbital motion alone: −0.8349 × 10⁻¹⁰ × 86,400 s = −7.21 µs per day. The orbital speed is √(GM/a₀) = 3.874 km/s.",
          "Net: 4.4610 × 10⁻¹⁰ × 86,400 s = +38.54 µs per day.",
          "Range drift if ignored: 38.54 µs × c = 11.55 km per day.",
          "Correction used: Ashby explains that the satellite clocks are adjusted lower in frequency so that, seen from the geoid, they beat at the chosen 10.23 MHz. With the fractional offset above, the factory setting comes out as 10.23 MHz × (1 − 4.4610 × 10⁻¹⁰) = 10,229,999.99544 Hz."
        ),
        p("Two checks keep the arithmetic honest. First, the ground term 6.9655 × 10⁻¹⁰ agrees with Ashby’s ‘about seven parts in 10¹⁰’; my version leaves out Earth’s quadrupole (flattening) term, which the review handles with a fuller potential. Second, the review reports that the first orbiting caesium clock, on the NTS-2 satellite, showed a measured offset of +442.5 parts in 10¹², against +446.5 parts in 10¹² predicted by general relativity. NTS-2 was not in exactly the GPS orbit used above, so the match with my 446.1 parts in 10¹² should not be pushed further than ‘the same size and sign’."),
      ],
    },
    {
      id: "gaps",
      heading: "Bands, gaps and the hc/λ conversion",
      blocks: [
        p("In a crystal the discrete levels of single atoms merge into bands. In a semiconductor such as silicon, a filled band and an empty band are separated by an energy gap E_g. An electron can be lifted across the gap by absorbing a photon whose energy is at least E_g (a solar cell), and an electron falling back across the gap can emit a photon of about that energy (an LED). The photoelectric effect, covered in the blackbody lesson, is the same one-photon-one-electron rule with a metal surface instead of a gap."),
        p("Photon energy and wavelength are tied by E = hc/λ. NIST lists the inverse metre to electronvolt relationship as exactly 1.239841984… × 10⁻⁶ eV, which gives the working form used throughout this lesson:"),
        math([
          "E (eV) = 1239.841984 / λ (nm)",
          "λ (nm) = 1239.841984 / E (eV)",
        ]),
        p("The Ioffe Institute’s semiconductor database lists silicon’s energy gap at 300 K as 1.12 eV, and gives a temperature dependence E_g = 1.17 − 4.73 × 10⁻⁴ · T²/(T + 636) eV with T in kelvin. That formula lets us see how a material constant shifts with temperature."),
        table(
          ["Temperature", "E_g from the Ioffe fit", "Absorption edge λ = 1239.84 / E_g"],
          [
            ["0 K", "1.1700 eV", "1060 nm"],
            ["77 K (liquid nitrogen)", "1.1661 eV", "1063 nm"],
            ["300 K (room)", "1.1245 eV", "1103 nm"],
            ["350 K (a hot panel, illustration)", "1.1112 eV", "1116 nm"],
          ],
          "Computed from the Ioffe fit. The database’s tabulated 300 K value, 1.12 eV, gives an edge of 1107 nm; the fit gives 1.1245 eV and 1103 nm. The two differ by rounding."
        ),
        example(
          "Is a 1550 nm photon absorbed by silicon?",
          "Photon energy: 1239.84 / 1550 = 0.800 eV.",
          "Silicon’s gap at 300 K is 1.12 eV. Since 0.800 < 1.12, one photon cannot lift an electron across the gap.",
          "So silicon is nearly transparent to this light, while a 633 nm photon (1.959 eV) is absorbed. The edge sits at 1239.84 / 1.12 = 1107 nm."
        ),
        table(
          ["Light", "Wavelength", "Photon energy", "Above silicon’s 1.12 eV gap?"],
          [
            ["Violet", "405 nm", "3.061 eV", "Yes"],
            ["Blue", "450 nm", "2.755 eV", "Yes"],
            ["Green", "532 nm", "2.331 eV", "Yes"],
            ["Red", "633 nm", "1.959 eV", "Yes"],
            ["Near infrared", "1064 nm", "1.165 eV", "Yes, just"],
            ["Infrared", "1550 nm", "0.800 eV", "No"],
          ],
          "Computed from E = 1239.841984 / λ. The wavelengths are chosen to span the visible and near infrared."
        ),
      ],
    },
    {
      id: "solar",
      heading: "Solar cells: one photon, one electron, one gap",
      blocks: [
        p("A photon with energy E above the gap lifts one electron across it. The electron and the hole it leaves behind quickly lose any energy above the band edges as heat in the crystal, so the most a single photon can deliver to the circuit is about E_g. The usable fraction of that photon’s energy is therefore at most E_g / E, and photons below the gap deliver nothing at all."),
        table(
          ["Wavelength", "Photon energy", "Upper limit on usable fraction (1.12 / E)"],
          [
            ["400 nm", "3.100 eV", "36%"],
            ["500 nm", "2.480 eV", "45%"],
            ["700 nm", "1.771 eV", "63%"],
            ["1000 nm", "1.240 eV", "90%"],
            ["1200 nm", "1.033 eV", "0 (below the gap, not absorbed)"],
          ],
          "Computed with E_g = 1.12 eV. These are per-photon upper limits before any other loss, not cell efficiencies."
        ),
        p("The table is the whole design trade-off in five rows. Lower the gap and more of the spectrum is absorbed, but each blue photon wastes a bigger share as heat. Raise the gap and each absorbed photon wastes less, but more of the red and infrared passes straight through. A single-gap cell cannot win at both ends at once, which is why combining layers with different gaps is attractive. Computing the best single gap for real sunlight needs the full solar spectrum and a careful treatment of recombination, which this lesson does not attempt."),
        example(
          "What does brightness change, and what does it not?",
          "Shine twice as many 1200 nm photons on silicon. Each still carries 1.033 eV, below 1.12 eV, so the current stays at zero.",
          "Shine twice as many 700 nm photons. Each still delivers at most 1.12 eV, so the photocurrent roughly doubles while the energy kept per photon stays at 63%.",
          "Colour decides whether a photon counts; brightness decides how many count. That is the photoelectric rule in a rooftop panel."
        ),
      ],
    },
    {
      id: "led",
      heading: "LEDs: the gap sets the colour",
      blocks: [
        p("An LED runs the solar cell backwards. Electrons are pushed into the upper band, fall across the gap and emit photons with energies close to E_g. A red LED therefore needs a narrower gap than a blue one."),
        table(
          ["Colour", "Gap (illustration)", "Wavelength λ = 1239.84 / E_g", "Rough minimum forward voltage"],
          [
            ["Red", "1.9 eV", "653 nm", "about 1.9 V"],
            ["Green", "2.3 eV", "539 nm", "about 2.3 V"],
            ["Blue", "2.7 eV", "459 nm", "about 2.7 V"],
          ],
          "Computed. The gaps are round illustrative values; real LEDs emit over a band of wavelengths around these."
        ),
        p("The voltage column follows from energy conservation. Each electron that crosses the junction gains energy e·V from the supply; to make a photon of energy E_g it needs at least that much, so V must be at least E_g / e. A 2.7 eV photon needs at least 2.7 V per electron. Real diodes are not ideal, so treat the column as a floor set by energy conservation, not as a specification."),
        h3("Why blue mattered"),
        p("The 2014 Nobel Prize in Physics went to Isamu Akasaki, Hiroshi Amano and Shuji Nakamura for the invention of efficient blue light-emitting diodes, which enabled bright and energy-saving white light sources. The Nobel press release explains why blue was the missing piece: red and green diodes had been around for a long time, but without blue light, white lamps could not be made. It dates the bright blue LEDs to the early 1990s."),
        example(
          "Energy for the same light, using the Nobel press release’s figures",
          "The release gives the most recent LED record as just over 300 lumens per watt, against about 16 lm/W for regular light bulbs and close to 70 lm/W for fluorescent lamps.",
          "Power to produce 1000 lumens: LED 1000 / 300 = 3.3 W; incandescent 1000 / 16 = 62.5 W; fluorescent 1000 / 70 = 14.3 W.",
          "The record LED needs 1/18.75 of the incandescent power for the same light, and about 1/4.3 of the fluorescent power.",
          "Lifetimes in the release: LEDs up to 100,000 hours, incandescent bulbs 1,000 hours, fluorescent lights 10,000 hours. At an illustrative 3 hours a day these are 91 years, 0.9 years and 9.1 years."
        ),
        p("The release also states that about one fourth of world electricity consumption goes to lighting, which is why the prize committee stressed efficiency. Note that 300 lm/W is what the release calls a record, not the rating of a typical lamp."),
      ],
    },
    {
      id: "laser",
      heading: "Lasers: stimulated emission and why heat cannot make one",
      blocks: [
        p("The 1964 Nobel Prize in Physics recognised work in quantum electronics that led to oscillators and amplifiers based on the maser-laser principle. The award ceremony speech gives the key ingredients. Maser stands for microwave amplification by stimulated emission of radiation, and laser replaces microwave with light. The idea rests on stimulated emission, which Einstein introduced in 1917: a photon of the right energy can make an excited atom emit a second, matching photon. The speech also says that under all normal conditions absorption is the completely dominating process, and that amplification needs more atoms in a high-energy state than in a lower one, a condition it calls an inverted population."),
        p("Thermal physics shows how unnatural inversion is. In equilibrium at temperature T, the ratio of populations of an upper and a lower level separated by ΔE (taking equal numbers of states in each level) is the Boltzmann factor:"),
        math([
          "N₂ / N₁ = exp(−ΔE / k_B T)",
          "k_B = 8.617333262 × 10⁻⁵ eV/K (NIST, exact)   →   k_B T at 300 K = 0.025852 eV",
        ]),
        example(
          "The excited fraction for a red 633 nm transition at room temperature",
          "ΔE = 1239.84 / 633 = 1.9587 eV.",
          "ΔE / k_B T = 1.9587 / 0.025852 = 75.76.",
          "N₂ / N₁ = e^(−75.76) = 1.25 × 10⁻³³.",
          "In a mole of atoms (6.022 × 10²³, the exact Avogadro number in NIST’s listing), the expected number of thermally excited atoms is 6.022 × 10²³ × 1.25 × 10⁻³³ = 7.5 × 10⁻¹⁰. Effectively none."
        ),
        table(
          ["Temperature", "N₂/N₁ for ΔE = 1.9587 eV"],
          [
            ["300 K", "1.25 × 10⁻³³"],
            ["3,000 K", "5.1 × 10⁻⁴"],
            ["30,000 K", "0.469"],
            ["1,000,000 K", "0.978"],
          ],
          "Computed from exp(−ΔE/k_BT). The ratio climbs towards 1 but never passes it."
        ),
        p("The table carries the main point. For any positive temperature, ΔE/k_BT is positive, so e^(−ΔE/k_BT) is less than 1: heating alone can make the two levels nearly equally full, but it can never put more atoms in the upper level. Inversion, and therefore laser gain, needs a pump that drives atoms up by some route other than heat. The speech dates the optical maser, the laser, to 1958 as an idea, with the first laser operating two years later."),
        callout("The same exponential sets a qubit’s starting point", "A qubit is a two-level system too. To start a computation in |0⟩ you want N₂/N₁ close to zero, so the gap must be large compared with k_BT. The section on thermal factors below puts numbers on this for a microwave-frequency two-level system."),
      ],
    },
    {
      id: "photon-counts",
      heading: "How many photons are in a beam?",
      blocks: [
        p("A beam of power P made of photons of energy E carries P/E photons per second. Converting the photon energy to joules uses the exact elementary charge, e = 1.602176634 × 10⁻¹⁹ C."),
        example(
          "Photon rates for three beams (powers chosen as illustrations)",
          "633 nm: E = 1.9587 eV × 1.602176634 × 10⁻¹⁹ J/eV = 3.138 × 10⁻¹⁹ J. A 1 mW beam carries 10⁻³ / 3.138 × 10⁻¹⁹ = 3.19 × 10¹⁵ photons per second.",
          "532 nm: E = 2.3305 eV = 3.734 × 10⁻¹⁹ J. A 5 mW beam carries 1.34 × 10¹⁶ photons per second.",
          "A very faint 1 pW beam at 633 nm still carries 3.19 × 10⁶ photons per second.",
          "At these rates the graininess of light is invisible. The quantum nature of the beam shows up in what each photon can do, not in any flicker you could see."
        ),
        p("The same arithmetic shows why the photon picture matters for low-energy radiation. A microwave photon at 2.45 GHz (a frequency chosen for illustration) carries h·f = 1.01 × 10⁻⁵ eV, about 1/2,500 of k_BT at room temperature. Such photons are far too weak, one at a time, to cross silicon’s gap or to excite an atom’s electron, and a beam of them acts on matter collectively rather than photon by photon. At the other end, an X-ray photon at 0.1 nm carries 12.4 keV, more than ten thousand times the silicon gap."),
        table(
          ["Radiation", "Frequency or wavelength", "Energy per photon", "Compared with k_BT at 300 K"],
          [
            ["MRI signal, protons at 3 T", "127.73 MHz", "5.28 × 10⁻⁷ eV", "2.0 × 10⁻⁵ of k_BT"],
            ["Microwave (illustration)", "2.45 GHz", "1.01 × 10⁻⁵ eV", "3.9 × 10⁻⁴ of k_BT"],
            ["Silicon edge", "1107 nm", "1.12 eV", "43 k_BT"],
            ["Red light", "633 nm", "1.96 eV", "76 k_BT"],
            ["Ultraviolet", "300 nm", "4.13 eV", "160 k_BT"],
            ["X-ray", "0.1 nm", "12.4 keV", "4.8 × 10⁵ k_BT"],
          ],
          "Computed from E = hf and E = hc/λ with k_BT = 0.025852 eV. The MRI row is derived in the next section."
        ),
      ],
    },
    {
      id: "mri",
      heading: "MRI: a spin resonance with a tiny polarisation",
      blocks: [
        p("The 2003 Nobel Prize in Physiology or Medicine went to Paul C. Lauterbur and Peter Mansfield for their discoveries concerning magnetic resonance imaging. The press release describes the principle in a few steps: in a strong magnetic field, atomic nuclei rotate at a frequency that depends on the field strength; their energy can be raised by absorbing radio waves of the same frequency (resonance); hydrogen nuclei act as microscopic compass needles; and when the nuclei return to their earlier state they emit a signal that a computer turns into an image reflecting the water content of tissue. The Spin and Stern–Gerlach lesson and the angular momentum lesson treat spin-½ in detail; here we need only the frequency and the energy gap."),
        p("NIST lists the proton gyromagnetic ratio as 42.577478461 MHz per tesla (and 42.57638543 MHz/T for a shielded proton, a slightly smaller value). The resonance frequency is that ratio times the field."),
        example(
          "Resonance frequency, gap and polarisation for protons at 3 T and 300 K",
          "f = 42.577478461 MHz/T × 3 T = 127.73 MHz. At 1.5 T it is 63.87 MHz.",
          "Gap: ΔE = h·f = 6.62607015 × 10⁻³⁴ J s × 1.2773 × 10⁸ Hz = 8.46 × 10⁻²⁶ J = 5.28 × 10⁻⁷ eV.",
          "Ratio to thermal energy: x = ΔE / k_BT = 2.043 × 10⁻⁵.",
          "Net polarisation, the fractional excess of spins in the lower level: tanh(x/2) = 1.022 × 10⁻⁵. Only about 1 spin in 98,000 is uncancelled."
        ),
        p("Why does MRI work with such a weak excess? Because the body holds an enormous number of protons. The press release states that water makes up about two thirds of human body weight. Take an illustrative 70 kg adult: that is 46.7 kg of water. Using mass numbers 1 and 16 for hydrogen and oxygen, water’s molar mass is about 18 g/mol, so the body holds about 46,700 / 18 = 2,590 mol of water and 2 × 2,590 × 6.022 × 10²³ = 3.1 × 10²⁷ hydrogen nuclei in water alone. Multiply by the polarisation: 3.1 × 10²⁷ × 1.02 × 10⁻⁵ = 3.2 × 10²² uncancelled spins. That is a measurable magnetisation."),
        p("The release adds two scale figures: more than 60 million MRI investigations a year worldwide, and about 22,000 MRI scanners in use in 2002. Both are the release’s numbers at its 2003 date."),
        callout("Why stronger magnets help", "For small x, tanh(x/2) ≈ x/2 = hf/(2k_BT), and f is proportional to the field. Doubling the field from 1.5 T to 3 T doubles the polarisation, from 5.1 × 10⁻⁶ to 1.02 × 10⁻⁵, at the same temperature."),
      ],
    },
    {
      id: "thermal",
      heading: "One factor, three regimes: lasers, MRI and cold two-level systems",
      blocks: [
        p("The laser and MRI sections used the same Boltzmann factor at opposite extremes. Putting them side by side with a microwave two-level system shows when a quantum system sits in its ground state on its own and when it does not. For a two-level system the excited-state probability in equilibrium is p_exc = 1/(1 + e^x), with x = ΔE/k_BT."),
        table(
          ["System", "Gap", "Temperature", "x = ΔE/k_BT", "Excited probability"],
          [
            ["Red optical transition", "1.9587 eV", "300 K", "75.8", "1.2 × 10⁻³³"],
            ["Proton spin at 3 T", "127.73 MHz", "300 K", "2.0 × 10⁻⁵", "0.499995"],
            ["5 GHz two-level system (illustration)", "5 GHz = 0.240 K × k_B", "300 K", "8.0 × 10⁻⁴", "0.4998"],
            ["Same 5 GHz system", "5 GHz", "0.1 K (illustration)", "2.40", "0.083"],
            ["Same 5 GHz system", "5 GHz", "0.02 K (illustration)", "12.0", "6.2 × 10⁻⁶"],
          ],
          "Computed from p_exc = 1/(1 + e^x). The 5 GHz frequency and the two low temperatures are illustrative values, not specifications of any device."
        ),
        p("Read the last three rows as a design argument. A two-level system with a 5 GHz gap has h·f/k_B = 0.240 K. At room temperature it is a coin toss between the two levels, so it cannot be prepared in a definite state by waiting. At 0.1 K it still spends about 8% of the time excited. Only when T is a small fraction of 0.24 K, as in the 0.02 K row, does the thermal excited probability fall to parts per million. This is arithmetic that any microwave-frequency qubit has to respect; the Quantum Hardware lesson covers the platforms, and the Decoherence lesson covers what happens when such a system talks to its surroundings."),
      ],
    },
    {
      id: "microscopes",
      heading: "Seeing atoms: electron waves and tunnelling currents",
      blocks: [
        p("The 1986 Nobel Prize in Physics was shared between Ernst Ruska, for his fundamental work in electron optics and for the design of the first electron microscope, and Gerd Binnig and Heinrich Rohrer, for their design of the scanning tunnelling microscope. The press release says Ruska built what can be called the first electron microscope in the modern sense in 1933. One prize, two quantum effects: the wave nature of electrons and tunnelling."),
        h3("Electron wavelength"),
        p("The release notes that a light microscope cannot resolve detail smaller than the wavelength of its light and gives its resolution as some 4,000 Å (400 nm). An electron of momentum p has de Broglie wavelength λ = h/p. After acceleration through a voltage V its kinetic energy is eV, and at 100 kV that is 0.196 of the electron’s rest energy, so the relativistic momentum is needed:"),
        math([
          "p = √(2 m_e e V (1 + eV / (2 m_e c²)))",
          "m_e = 9.1093837139 × 10⁻³¹ kg (NIST CODATA 2022)",
        ]),
        example(
          "The wavelength of a 100 kV electron",
          "Non-relativistic: λ = h / √(2 m_e e V) = 3.878 pm.",
          "With the relativistic correction: λ = 3.701 pm, about 4.6% shorter.",
          "Compared with 500 nm light, that is 135,000 times shorter.",
          "The release gives electron microscope resolutions down to about 1 Å = 100 pm, which is 27 times the 100 kV wavelength. So something other than the wavelength sets that limit (the release does not say what), and the electron wave has room to spare."
        ),
        table(
          ["Accelerating voltage", "Electron wavelength (relativistic)"],
          [["150 V", "1.00 Å = 100 pm"], ["10 kV", "12.20 pm"], ["100 kV", "3.701 pm"], ["200 kV", "2.508 pm"], ["300 kV", "1.969 pm"]],
          "Computed from λ = h/p with the relativistic momentum. About 150.4 V already gives a wavelength of 1 Å."
        ),
        h3("Tunnelling current"),
        p("The release describes the scanning tunnelling microscope this way: a voltage between a sharp tip and a surface drives a current between them even though they do not touch, the current depends strongly on the distance, and the instrument keeps the gap at about 1 nm while scanning. It reports a horizontal resolution of about 2 Å and a vertical resolution of about 0.1 Å. The Quantum Tunnelling lesson derives why the current falls exponentially with distance; here we use the result. Through a barrier of height φ above the electron energy, the wavefunction decays as e^(−κd) with κ = √(2 m_e φ)/ħ, and the current, which goes as the square, as e^(−2κd)."),
        example(
          "How sensitive is the current to height? (barrier φ = 4.5 eV, an illustrative value)",
          "κ = √(2 × 9.109 × 10⁻³¹ kg × 4.5 × 1.602 × 10⁻¹⁹ J) / 1.0546 × 10⁻³⁴ J s = 1.087 × 10¹⁰ m⁻¹.",
          "Widen the gap by 0.1 nm: the current is multiplied by e^(−2κ × 10⁻¹⁰ m) = e^(−2.17) = 0.114, a drop by a factor of 8.8.",
          "Narrow it by 0.01 nm, the release’s 0.1 Å vertical resolution: the current rises by e^(0.217) = 1.24, a 24% change that electronics can easily detect.",
          "With φ = 3.0 eV instead, κ = 8.87 × 10⁹ m⁻¹ and the factor per 0.1 nm is 5.9. Either way, one atomic step changes the current by a large factor."
        ),
        p("The release says the tip ends in a single atom, and the exponential shows why that is enough: an atom a fraction of a nanometre closer to the surface than its neighbours carries a much larger share of the current."),
      ],
    },
    {
      id: "transistors",
      heading: "Transistors and thin insulators",
      blocks: [
        p("The 1956 Nobel Prize in Physics went to William Shockley, John Bardeen and Walter Brattain for their researches on semiconductors and their discovery of the transistor effect. The gap is what makes silicon a semiconductor rather than a metal. At room temperature the Boltzmann factor for crossing 1.12 eV is e^(−1.12/0.025852) = e^(−43.3) = 1.5 × 10⁻¹⁹, so heat alone lifts very few electrons into the upper band."),
        p("The STM numbers also show why thickness matters so much for any thin insulating barrier. Using the same formula with an illustrative 3 eV barrier and the free-electron mass, the tunnelling factor e^(−2κd) is 2.0 × 10⁻⁸ for d = 1 nm and 3.8 × 10⁻¹⁶ for d = 2 nm. Halving the thickness raises the leakage by about eight orders of magnitude. Electrons in a real insulator have an effective mass different from the free value and barriers are not rectangular, so these figures show the scaling, not a device specification."),
        table(
          ["Barrier thickness (3 eV, illustration)", "e^(−2κd)", "Relative to 2 nm"],
          [["2 nm", "3.8 × 10⁻¹⁶", "1"], ["1.5 nm", "2.7 × 10⁻¹²", "7.1 × 10³"], ["1 nm", "2.0 × 10⁻⁸", "5.1 × 10⁷"]],
          "Computed with κ = 8.874 × 10⁹ m⁻¹. Free-electron mass, rectangular barrier."
        ),
      ],
    },
    {
      id: "revolutions",
      heading: "First and second quantum revolutions",
      blocks: [
        p("Jonathan Dowling and Gerard Milburn open their 2002 review ‘Quantum Technology: The Second Quantum Revolution’ with the sentence that we are in the midst of a second quantum revolution. In their account the first revolution gave us the rules of quantum physics and, with them, an understanding of the periodic table, semiconductor electronics, the photoelectric effect and the laser. The second is about engineering: they define quantum technology as technology that lets us organise and control the components of a complex system governed by quantum physics, and they describe making quantum coherent or entangled states of matter and energy that likely existed nowhere else in the Universe."),
        table(
          ["", "Devices in this lesson", "Quantum technologies of the second kind"],
          [
            ["What is quantum", "Energy levels and bands shared by huge numbers of particles", "States of individual, controlled systems"],
            ["Superposition and entanglement", "Present in the microscopic physics, but not used as a resource", "Prepared, controlled and used as the resource"],
            ["Examples", "Atomic clock, LED, solar cell, laser, transistor, MRI, electron microscope", "Quantum information technology, coherent quantum electronics, quantum optics (areas named by Dowling and Milburn)"],
            ["What limits them", "Materials, efficiency, engineering", "Keeping individual quantum states coherent (see the Decoherence lesson)"],
          ],
          "A rough contrast following Dowling and Milburn’s distinction; the boundary is not sharp."
        ),
      ],
    },
    {
      id: "code",
      heading: "Reproduce the numbers",
      blocks: [
        p("The first script computes the headline numbers of the lesson from the NIST constants and the Ioffe gap formula. Change the temperature, the wavelength or the field and see how the outputs move."),
        math([
          "import numpy as np",
          "h, c, e = 6.62607015e-34, 299792458.0, 1.602176634e-19   # exact SI",
          "kB, me = 1.380649e-23, 9.1093837139e-31                   # NIST CODATA 2022",
          "hc = h * c / e * 1e9                                      # eV nm",
          "kT = kB * 300 / e                                         # eV at 300 K",
          "Eg = lambda T: 1.17 - 4.73e-4 * T**2 / (T + 636)          # Ioffe Si fit",
          "print(f\"hc = {hc:.6f} eV nm, kT(300 K) = {kT:.5f} eV\")",
          "print(f\"Si gap 300 K: {Eg(300):.4f} eV, edge {hc/Eg(300):.0f} nm\")",
          "print(f\"633 nm photon: {hc/633:.4f} eV, N2/N1 = {np.exp(-hc/633/kT):.2e}\")",
          "f = 42.577478461e6 * 3                                    # protons, 3 T",
          "x = h * f / (kB * 300)",
          "print(f\"MRI 3 T: {f/1e6:.2f} MHz, polarisation {np.tanh(x/2):.3e}\")",
          "V = 100e3",
          "lam = h / np.sqrt(2*me*e*V*(1 + e*V/(2*me*c**2)))",
          "print(f\"100 kV electron: {lam*1e12:.3f} pm\")",
          "",
          "# output:",
          "# hc = 1239.841984 eV nm, kT(300 K) = 0.02585 eV",
          "# Si gap 300 K: 1.1245 eV, edge 1103 nm",
          "# 633 nm photon: 1.9587 eV, N2/N1 = 1.25e-33",
          "# MRI 3 T: 127.73 MHz, polarisation 1.022e-05",
          "# 100 kV electron: 3.701 pm",
        ], "Run on 23 December 2026 with Python 3 and NumPy 2.5.3. Output quoted exactly."),
        p("The second script does the GPS clock budget from the constants quoted in Ashby’s review. It leaves out Earth’s quadrupole term, so the ground-clock value is slightly simpler than the review’s full treatment."),
        math([
          "import numpy as np",
          "c, GM = 299792458.0, 3.986004418e14       # GM: WGS-84 value quoted by Ashby",
          "a1, a0 = 6.3781370e6, 2.656175e7          # equatorial radius, GPS orbit",
          "w = 7.291151467e-5                        # Earth rotation rate, rad/s",
          "ground = GM/(a1*c**2) + (w*a1)**2/(2*c**2)  # no quadrupole term",
          "sat_grav = GM/(a0*c**2)",
          "sat_vel = GM/a0/(2*c**2)                  # v^2/(2c^2) with v^2 = GM/a0",
          "net = ground - sat_grav - sat_vel",
          "day = 86400",
          "print(f\"gravity  {(ground-sat_grav)*day*1e6:+.2f} us/day\")",
          "print(f\"velocity {-sat_vel*day*1e6:+.2f} us/day\")",
          "print(f\"net      {net*day*1e6:+.2f} us/day = {net:.4e}\")",
          "print(f\"range drift if ignored: {net*day*c/1e3:.1f} km/day\")",
          "print(f\"clock set to {10.23e6*(1-net):.5f} Hz\")",
          "",
          "# output:",
          "# gravity  +45.76 us/day",
          "# velocity -7.21 us/day",
          "# net      +38.54 us/day = 4.4610e-10",
          "# range drift if ignored: 11.6 km/day",
          "# clock set to 10229999.99544 Hz",
        ], "Run on 23 December 2026 with Python 3 and NumPy 2.5.3. Output quoted exactly."),
        p("A good exercise is to replace the orbit radius a0 with that of a satellite in low Earth orbit, about 6.8 × 10⁶ m (an illustrative value). The gravity term shrinks and the velocity term grows, and the sign of the net effect flips: such a clock runs slow compared with the ground."),
      ],
    },
    {
      id: "day",
      heading: "A day with quantum physics",
      blocks: [
        table(
          ["Moment", "What happens", "The quantum rule", "The number from this lesson"],
          [
            ["Checking a map", "The receiver times signals from four satellites carrying atomic clocks", "Identical atomic transitions", "1 ns ≈ 30 cm; 38.5 µs per day relativistic correction"],
            ["Switching on an LED lamp", "Electrons fall across a gap and emit photons", "E = hc/λ with a band gap", "2.7 eV gap → 459 nm blue"],
            ["Walking past solar panels", "Photons above the gap lift electrons across it", "One photon, one electron", "Edge at 1107 nm; at most 45% of a 500 nm photon kept"],
            ["Using a laser", "Stimulated emission amplifies light in an inverted medium", "Inversion is impossible thermally", "N₂/N₁ = 1.25 × 10⁻³³ at 300 K for 633 nm"],
            ["A hospital scan", "Proton spins resonate in a strong field", "Spin-½ in a magnetic field", "127.73 MHz at 3 T; polarisation 1.02 × 10⁻⁵"],
            ["A materials lab", "Electron beams and tunnelling tips image atoms", "de Broglie waves; tunnelling", "3.70 pm at 100 kV; 8.8× per 0.1 nm at 4.5 eV"],
          ],
          "A tour of one day. None of these steps uses entanglement as a resource, which is the difference from quantum computing."
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        p("Use E (eV) = 1239.841984 / λ (nm), k_BT = 0.025852 eV at 300 K and c = 299,792,458 m/s. Every answer was checked in NumPy."),
        check(
          ["1. A semiconductor has a gap of 1.4 eV. What is its absorption edge, and is 900 nm light absorbed?", "λ = 1239.84 / 1.4 = 885.6 nm. A 900 nm photon carries 1239.84 / 900 = 1.378 eV, below 1.4 eV, so it is not absorbed. Light at 885 nm or shorter is."],
          ["2. A material has a gap of 3.4 eV. Is it transparent to visible light?", "Its edge is 1239.84 / 3.4 = 364.7 nm, in the ultraviolet. Violet light at 400 nm carries 3.10 eV, below the gap, so single visible photons cannot cross it, and the material absorbs only ultraviolet."],
          ["3. Using the Ioffe fit, what is silicon’s gap at 77 K, and by how many nanometres does the edge move compared with 300 K?", "E_g(77) = 1.17 − 4.73 × 10⁻⁴ × 77²/(77 + 636) = 1.17 − 0.00393 = 1.1661 eV, edge 1063.3 nm. At 300 K the fit gives 1.1245 eV and 1102.6 nm. The edge moves 39 nm towards shorter wavelengths on cooling."],
          ["4. At most what fraction of a 500 nm photon’s energy can a 1.12 eV cell keep? And of a 1300 nm photon?", "500 nm: E = 2.480 eV, so 1.12 / 2.480 = 45%. 1300 nm: E = 0.954 eV, below the gap, so 0%: the photon is not absorbed at all."],
          ["5. A caesium clock drifts by 5 parts in 10¹⁴. What range error does one day of drift cause?", "Time error: 5 × 10⁻¹⁴ × 86,400 s = 4.32 ns. Range error: 4.32 × 10⁻⁹ s × 299,792,458 m/s = 1.30 m."],
          ["6. Using the numbers in the GPS worked example, how many microseconds per day would a GPS clock gain if the velocity effect were ignored, and what range error would that leave after one day?", "Gravity alone gives +45.76 µs per day. The true net is +38.54 µs, so ignoring the velocity term overcorrects by 7.21 µs per day, which is 7.21 × 10⁻⁶ × 299,792,458 = 2.16 km of range error per day."],
          ["7. Compute N₂/N₁ at 300 K for ΔE = 0.1 eV, and say whether a 0.1 eV transition could be inverted by heating.", "e^(−0.1 / 0.025852) = e^(−3.868) = 0.0209. Heating raises the ratio towards 1 but never above it, because e^(−ΔE/k_BT) < 1 for any positive T. No."],
          ["8. How many photons per second does a 1 mW beam at 532 nm carry?", "E = 2.3305 eV × 1.602176634 × 10⁻¹⁹ J/eV = 3.734 × 10⁻¹⁹ J. Rate = 10⁻³ / 3.734 × 10⁻¹⁹ = 2.68 × 10¹⁵ photons per second."],
          ["9. What is the proton resonance frequency at 1.5 T, and what is the polarisation at 300 K?", "f = 42.577478461 × 1.5 = 63.87 MHz. x = h f / k_BT = 1.022 × 10⁻⁵, so tanh(x/2) = 5.11 × 10⁻⁶, half the 3 T value, as the small-x formula predicts."],
          ["10. A two-level system has a 5 GHz gap. At what temperature is its thermal excited probability 1%?", "Need 1/(1 + e^x) = 0.01, so e^x = 99 and x = ln 99 = 4.595. With h f / k_B = 0.2400 K, T = 0.2400 / 4.595 = 0.0522 K, about 52 mK."],
          ["11. What accelerating voltage gives an electron wavelength of 2.508 pm, and how much shorter is that than the 100 kV wavelength?", "From the voltage table, 200 kV gives 2.508 pm (relativistic). Compared with 3.701 pm at 100 kV, it is 32% shorter, not the 29% that the non-relativistic 1/√V rule would give (1 − 1/√2 = 0.293)."],
          ["12. For an STM with an illustrative 4.5 eV barrier, by what factor does the current change when the tip moves 0.2 nm further away?", "κ = 1.087 × 10¹⁰ m⁻¹. Factor = e^(−2κ × 2 × 10⁻¹⁰ m) = e^(−4.35) = 0.0129, a drop by a factor of 77 (which is 8.79², as expected for two 0.1 nm steps)."],
        ),
      ],
    },
  ],
  refs: [
    { title: "SI base unit: second (s)", url: "https://www.bipm.org/en/si-base-units/second", publisher: "BIPM", note: "Opened 23 December 2026. Checked the definition: the second is defined by fixing the caesium frequency ΔνCs, the unperturbed ground-state hyperfine transition frequency of the caesium-133 atom, at 9,192,631,770 when expressed in Hz." },
    { title: "Fundamental Physical Constants: Complete Listing (2022 CODATA adjustment)", url: "https://physics.nist.gov/cuu/Constants/Table/allascii.txt", publisher: "NIST", note: "Opened 23 December 2026. Checked the header (2022 CODATA adjustment) and the values used here: Planck constant, speed of light, Boltzmann constant (also in eV/K), elementary charge and Avogadro constant (all exact), electron mass 9.1093837139e-31 kg, inverse metre to electronvolt relationship 1.239841984e-6 eV, proton gyromagnetic ratio 42.577478461 MHz/T and shielded proton value 42.57638543 MHz/T." },
    { title: "Relativity in the Global Positioning System (N. Ashby, Living Reviews in Relativity)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894", publisher: "PubMed Central (Living Reviews in Relativity)", note: "Opened 23 December 2026 (full text). Checked: 24 satellites carrying atomic clocks, four in each of six planes at 55°; four signals solved for space-time coordinates; 1 ns timing error ≈ 30 cm position error; a caesium clock left for a day correct to about 5 parts in 10¹⁴ or 4 ns; geoid clocks slow by about seven parts in 10¹⁰; clocks adjusted to beat at 10.23 MHz seen from the geoid; GM = 3.986004418e14 m³ s⁻², a₁ = 6.3781370e6 m, ω_E = 7.291151467e-5 s⁻¹, a₀ = 2.656175e7 m; NTS-2 measured +442.5 vs predicted +446.5 parts in 10¹²." },
    { title: "Silicon (Si): Band structure and carrier concentration", url: "https://www.ioffe.ru/SVA/NSM/Semicond/Si/bandstr.html", publisher: "Ioffe Institute, NSM semiconductor database", note: "Opened 23 December 2026. Checked the energy gap 1.12 eV at 300 K and the temperature dependence Eg = 1.17 − 4.73·10⁻⁴·T²/(T + 636) eV." },
    { title: "The Nobel Prize in Physics 2014: Press release", url: "https://nobelprize.org/prizes/physics/2014/press-release", publisher: "NobelPrize.org (Nobel Prize Outreach)", note: "Opened 23 December 2026. Checked the citation (efficient blue LEDs enabling bright, energy-saving white light), that red and green diodes existed long before blue, bright blue LEDs in the early 1990s, the record of just over 300 lm/W against about 16 (bulbs) and close to 70 (fluorescent), lifetimes of 100,000, 1,000 and 10,000 hours, and about one fourth of world electricity used for lighting." },
    { title: "The Nobel Prize in Physics 1964: Award ceremony speech", url: "https://www.nobelprize.org/prizes/physics/1964/ceremony-speech/", publisher: "NobelPrize.org (Nobel Prize Outreach)", note: "Opened 23 December 2026. Checked: stimulated emission introduced by Einstein in 1917; absorption dominating under normal conditions; amplification needing more atoms in the high-energy state, called an inverted population; the meaning of maser and laser; the optical maser dating from 1958 with the first laser operating two years later." },
    { title: "The Nobel Prize in Physics 1986: Press release", url: "https://nobelprize.org/prizes/physics/1986/press-release", publisher: "NobelPrize.org (Nobel Prize Outreach)", note: "Opened 23 December 2026. Checked the citations for Ruska and for Binnig and Rohrer, Ruska’s first modern electron microscope in 1933, light microscope resolution of some 4,000 Å and electron microscope resolution down to about 1 Å, and the STM description: current without contact, strongly dependent on distance, gap about 1 nm, single-atom tip, horizontal resolution about 2 Å and vertical about 0.1 Å." },
    { title: "The Nobel Prize in Physiology or Medicine 2003: Press release", url: "https://nobelprize.org/prizes/medicine/2003/press-release", publisher: "NobelPrize.org (Nobel Prize Outreach)", note: "Opened 23 December 2026. Checked the citation (Lauterbur and Mansfield, magnetic resonance imaging), the description of nuclei rotating at a field-dependent frequency and absorbing radio waves at resonance, hydrogen nuclei as compass needles, water as about two thirds of body weight, more than 60 million MRI investigations a year and about 22,000 scanners in 2002." },
    { title: "The Nobel Prize in Physics 1956: Summary", url: "https://www.nobelprize.org/prizes/physics/1956/summary/", publisher: "NobelPrize.org (Nobel Prize Outreach)", note: "Opened 23 December 2026. Checked the laureates (Shockley, Bardeen, Brattain, one third each) and the citation for researches on semiconductors and the discovery of the transistor effect." },
    { title: "Quantum Technology: The Second Quantum Revolution (J. P. Dowling and G. J. Milburn)", url: "https://arxiv.org/pdf/quant-ph/0206091", publisher: "arXiv:quant-ph/0206091 (2002)", note: "Opened 23 December 2026 (full text PDF). Checked the opening claim of a second quantum revolution, the introduction’s list of first-revolution results (periodic table, semiconductor electronics, photoelectric effect, laser), and the definition of quantum technology as organising and controlling the components of a complex system governed by quantum physics." },
  ],
};
