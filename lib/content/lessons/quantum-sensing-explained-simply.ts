import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const quantumSensingExplainedSimplyLesson: Lesson = {
  slug: "quantum-sensing-explained-simply",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Quantum Sensing, Explained Simply",
  seoTitle: "Quantum Sensing Explained Simply: Atomic Clocks, GPS Timing, Optical Clocks, Diamond NV Magnetometers, Atom Gravimeters, SQUID Brain Scans and LIGO Squeezed Light, with Worked Numbers",
  description:
    "A plain-English guide to quantum sensors: why a quantum system whose energy levels shift is a natural measuring device, how a phase becomes a probability (P(0) = cos²(φ/2), shown in a circuit), the caesium second, why GPS needs atomic clocks (1 ns of timing ≈ 30 cm of distance), optical clocks at 5.5 parts in 10¹⁹, diamond NV magnetometers, atom-interferometer gravimeters, SQUIDs in brain scanners, squeezed light in LIGO, the standard quantum limit versus the Heisenberg limit with a √N table, what is already sold versus still in the lab, and India’s National Quantum Mission sensing targets.",
  intro: [
    "Most talk about quantum technology is about quantum computers, which are still mostly experimental. Quantum sensors are different: some of them have been working quietly for decades. The second on your phone’s clock is defined by a quantum measurement on caesium atoms, every GPS satellite carries atomic clocks, and hospitals have used superconducting quantum devices to record the magnetic fields of the human brain.",
    "The idea behind all of them is simple. A small quantum system, such as an atom, an electron spin or a loop of superconductor, has energy levels that move slightly when the world around it changes: a magnetic field, a gravitational pull, a passing rotation. The size of that move can be read as a frequency, and frequency is the quantity physicists can measure most precisely of all. A quantum sensor is a way of turning a hard measurement (a tiny field) into an easy one (counting cycles).",
    "This lesson explains, with numbers you can redo on a calculator, how that works in clocks, satellite navigation, diamond magnetometers, falling-atom gravity meters, brain scanners and the LIGO gravitational-wave detectors. It also explains what ‘beating the standard quantum limit’ means, which sensors you can already buy, which are still lab results, and what India’s National Quantum Mission says it aims for. Device numbers are the reported values of the opened sources at their dates; numbers I chose myself are labelled as illustrations.",
  ],
  youWillLearn: [
    "What makes a sensor ‘quantum’, using the three definitions in the Degen, Reinhard and Cappellaro review.",
    "How a Ramsey sequence turns a tiny energy shift into a phase and then into a measured probability, P(0) = cos²(φ/2).",
    "How the SI second is defined by caesium, and why a clock error of one billionth of a second means about 30 cm of GPS position error.",
    "What the reported 5.5 × 10⁻¹⁹ uncertainty of NIST’s aluminium-ion clock means in everyday terms, including clocks that can sense a height change of a few millimetres.",
    "How diamond NV centres, falling-atom interferometers and SQUIDs measure magnetic fields and gravity, and how to read units like pT/√Hz.",
    "How squeezed light lowered quantum noise in the LIGO detectors, and how to convert the reported decibels into plain factors.",
    "The difference between the standard quantum limit (1/√N) and the Heisenberg limit (1/N), with a worked table.",
    "Which quantum sensors are already commercial, which are lab results, and what India’s National Quantum Mission targets for sensing.",
  ],
  prerequisites: [
    { slug: "quantum-computing-explained-simply", title: "Quantum Computing Explained Simply (Like You’re 12)" },
  ],
  next: [
    { slug: "atomic-spectra", title: "Atomic Spectra" },
    { slug: "spin-and-stern-gerlach", title: "Spin and the Stern–Gerlach Experiment" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every calculated value (periods and cycle counts, photon energies, light-travel distances, clock-error budgets, the redshift per metre, Ramsey probabilities, averaging times from sensitivities, √N tables, decibel conversions, gravimeter phases and flux-quantum values) was checked in NumPy 2.5.3 (QuantumAtlas calculation). The circuit widget is a QuantumAtlas simulation, which is noiseless. Each reference below was opened on 23 December 2026, and its note says what was checked there; for arXiv and publication-record pages that show only an abstract, only the abstract is relied on. Hardware figures are the authors’ or institutions’ reported values at the date of each source, not rankings.",
  sections: [
    {
      id: "what-is-a-quantum-sensor",
      heading: "What a quantum sensor is",
      blocks: [
        p("An ordinary sensor turns one thing into another thing that is easier to read. A mercury thermometer turns temperature into the length of a column. A bathroom scale turns weight into the bend of a spring. A quantum sensor does the same, but the thing that changes is the energy of a tiny quantum system, and the readout is almost always a frequency."),
        p("Here is the chain in plain words. Quantum systems such as atoms can only have certain energies, called energy levels. When a system jumps between two levels, it absorbs or gives out light or radio waves of one exact frequency f, set by the energy gap ΔE through Planck’s relation. If something outside pushes on the system, for example a magnetic field acting on an electron’s tiny built-in magnet, the gap changes a little, and so does the frequency. Measure the frequency precisely and you have measured the push."),
        math([
          "ΔE = h · f",
          "h = 6.62607015 × 10⁻³⁴ J·s   (exact in the SI)",
          "a field that changes ΔE changes f, and f can be counted",
        ], "Planck’s relation links an energy gap to a frequency. In the SI, h has an exact fixed value."),
        p("Why go through frequency at all? Because counting cycles is the most precise measurement humans know how to do. You can count oscillations for as long as you like, and the longer you count, the smaller your fractional error becomes. A distance or a voltage cannot be improved that way so easily. Turning everything into a frequency is the core trick of the whole field."),
        h3("Three meanings of “quantum sensing”"),
        p("Christian Degen, Friedemann Reinhard and Paola Cappellaro, in their review “Quantum sensing” in Reviews of Modern Physics, separate three meanings that people mix up. Type I is using a quantum object to measure something, for example reading a field from the energy levels of an atom. Type II is using quantum coherence, the ability of a system to sit in a superposition of two levels, which is what makes the very precise Ramsey method of the next section possible. Type III, the strictest, is using entanglement between many particles to beat a limit that independent particles cannot beat. Most sensors in daily use today are type I or II. Type III is mostly a research goal, and the section on limits explains why."),
        table(
          ["Kind of quantum system", "Examples of what it can measure", "Where it shows up in this lesson"],
          [
            ["Neutral atoms (vapour cells, cold clouds)", "Time, magnetic field, acceleration, gravity", "Atomic clocks, gravimeters"],
            ["Trapped ions", "Time, electric field, force", "Optical aluminium-ion clock"],
            ["Electron spins in solids (NV centres in diamond)", "Magnetic field, temperature, strain", "Diamond magnetometers"],
            ["Superconducting circuits (SQUIDs)", "Magnetic flux", "Brain scanners (MEG)"],
            ["Light (photons) in interferometers", "Length changes, phase", "LIGO with squeezed light"],
          ],
          "Some of the families of quantum sensors listed in Table I of the Degen, Reinhard and Cappellaro review, with the applications covered here."
        ),
        example(
          "How big is the energy gap that defines the second?",
          "The caesium frequency that defines the second is f = 9,192,631,770 Hz (see the clocks section).",
          "Energy gap: ΔE = h·f = 6.62607015 × 10⁻³⁴ × 9,192,631,770 = 6.09 × 10⁻²⁴ J.",
          "In electronvolts (divide by the exact electron charge 1.602176634 × 10⁻¹⁹): 3.80 × 10⁻⁵ eV, about 38 millionths of an electronvolt.",
          "For comparison, the typical thermal energy at room temperature is k_B·T = 1.380649 × 10⁻²³ × 300 = 0.0259 eV, about 680 times bigger.",
          "So heat alone shuffles caesium atoms between these two levels all the time. That is why clocks first sort or pump the atoms into one level with lasers or magnets before they measure. QuantumAtlas calculation.",
        ),
        callout("What this does not mean", "A quantum sensor is not a small quantum computer. It usually uses one qubit-like system, or many identical ones working side by side, and it does no computation. The connection is that both rely on keeping a superposition intact, which is why the same physics (and the same enemy, decoherence) appears in both. The lesson T1, T2 and Decoherence covers that enemy in detail."),
      ],
    },
    {
      id: "phase-to-probability",
      heading: "The core trick: turning a tiny shift into a probability",
      blocks: [
        p("A frequency shift of a few hertz is far too small to see directly. The method many quantum sensors use to amplify it is called Ramsey interferometry, named after the physicist Norman Ramsey (the lesson Spin and the Stern–Gerlach Experiment tells part of that story). The Degen review calls the Ramsey measurement the canonical approach for measuring an energy splitting. It has four steps, and each one is simple."),
        ul(
          "Prepare: put the two-level system in its lower level, which we call |0⟩.",
          "Split: apply a short pulse (a π/2 pulse, which acts like a Hadamard gate H) that puts it in an equal superposition of |0⟩ and |1⟩.",
          "Wait: leave it alone for a time t. The two parts of the superposition tick at slightly different rates, and a relative angle, called the phase φ, builds up. If the energy gap is off from your reference by Δf, then φ = 2π·Δf·t.",
          "Recombine and read: apply a second π/2 pulse and measure. The phase has become a probability of finding |0⟩.",
        ),
        math([
          "φ = 2π · Δf · t",
          "P(0) = cos²(φ/2)        P(1) = sin²(φ/2)",
          "Hadamard, wait (phase φ), Hadamard = H · RZ(φ) · H",
        ], "The Ramsey recipe. The Degen review writes the same result as the transition probability p = sin²(ω₀t/2), which is P(1) here."),
        p("The waiting step is where the sensitivity comes from. A shift of 10 Hz is tiny compared with 9 GHz, but if you wait 25 milliseconds, the phase grows to 2π × 10 × 0.025 = 1.571 radians, which is π/2, and P(0) drops from 1 to one half. A tiny frequency difference has become a 50% change in a probability that you estimate by repeating the measurement and counting outcomes. The longer you can wait without the superposition being disturbed, the smaller the shift you can see."),
        diagram("mz-interferometer", "A Mach–Zehnder interferometer: a photon is split at the first beam splitter, picks up a phase φ in one arm, and recombines at the second, giving P(D0) = cos²(φ/2) and P(D1) = sin²(φ/2). The diagram notes that this is equivalent to H, phase, H, exactly the Ramsey sequence for an atom or spin."),
        p("The same picture applies to light, which is why LIGO, atom gravimeters and atomic clocks are cousins. In each case something is split into two paths (two arms of an interferometer, or two energy levels), one path picks up extra phase from the thing being measured, and recombining the paths turns that phase into a brightness or a count."),
        circuit({
          title: "A Ramsey measurement with phase φ = π/3",
          n: 1,
          cols: [[g.H(0)], [g.RZ(0, Math.PI / 3)], [g.H(0)]],
          shots: 1024,
          predict: "H splits the qubit into an equal superposition, RZ(π/3) adds a phase of π/3 between the two parts (standing in for the phase a field adds during the wait), and the second H recombines them. Using P(0) = cos²(φ/2), what fraction of shots should read 0?",
          explain: "About 75% read 0 and 25% read 1, since cos²(π/6) = 0.75 exactly; the same circuit computed in NumPy gives P(0) = 0.7500 and P(1) = 0.2500. With 1,024 shots, expect a spread of about ±1.4 percentage points between runs. Change the angle in your head: φ = π/2 gives 50/50 and φ = π gives all 1s. The simulator is noiseless, so it shows the ideal fringe a real sensor would see with a perfectly stable superposition. QuantumAtlas simulation.",
        }),
        table(
          ["Phase φ (radians)", "P(0) = cos²(φ/2)", "P(1)", "What it means for a sensor"],
          [
            ["0", "1.000", "0.000", "No shift: the reading stays at 0"],
            ["π/6 ≈ 0.524", "0.933", "0.067", "Small shift, small change"],
            ["π/4 ≈ 0.785", "0.854", "0.146", ""],
            ["π/3 ≈ 1.047", "0.750", "0.250", "The widget above"],
            ["π/2 ≈ 1.571", "0.500", "0.500", "Steepest point: most sensitive"],
            ["2π/3 ≈ 2.094", "0.250", "0.750", ""],
            ["π ≈ 3.142", "0.000", "1.000", "Full flip"],
            ["2π ≈ 6.283", "1.000", "0.000", "Back to the start: phase is ambiguous by 2π"],
          ],
          "Ramsey fringe values computed with NumPy for the circuit H · RZ(φ) · H acting on |0⟩. QuantumAtlas calculation."
        ),
        example(
          "Why sensors like to sit at φ = π/2",
          "The probability curve P(0) = cos²(φ/2) has slope dP/dφ = −½·sin φ.",
          "At φ = 0 the slope is 0: a small extra phase barely changes the reading, so the sensor is nearly blind.",
          "At φ = π/2 the slope is −½, its steepest value: an extra phase of 0.01 radians changes P(0) by about 0.005.",
          "Practical sensors therefore tune their reference so that they work near the middle of a fringe, where any change in the measured quantity produces the largest change in the counts.",
          "Catch: the fringe repeats every 2π, so a very large shift can look like a small one. Real devices use several waiting times, short ones for a rough answer and long ones for precision. QuantumAtlas calculation.",
        ),
        example(
          "How many repeats do you need to read the probability?",
          "Each run gives only a 0 or a 1. Estimating P from N runs has a statistical spread of √(P(1 − P)/N).",
          "At P = 0.5 with N = 100 runs: √(0.25/100) = 0.05, so the estimate is 0.50 ± 0.05.",
          "With N = 1,024: 0.0156. With N = 10,000: 0.005.",
          "Ten times more precision costs a hundred times more runs. This square-root rule is the ‘standard quantum limit’ discussed later, and it governs every sensor in this lesson. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "atomic-clocks",
      heading: "Atomic clocks: the oldest quantum sensor",
      blocks: [
        p("A clock needs two things: something that repeats regularly, and a way to count the repeats. A pendulum swings, a quartz crystal vibrates, and an atom has a transition frequency. The advantage of the atom is that every caesium-133 atom in the universe is identical, so two laboratories that build caesium clocks are, in principle, measuring the same natural frequency. A quartz crystal, by contrast, depends on how it was cut and how warm it is."),
        p("That is why the world’s unit of time is tied to caesium. The International Bureau of Weights and Measures (BIPM) states that the second is defined by fixing the caesium frequency ΔνCs, the unperturbed ground-state hyperfine transition frequency of the caesium-133 atom, at exactly 9,192,631,770 when expressed in hertz. In plain words: one second is the time it takes for 9,192,631,770 cycles of the radiation that matches that particular caesium transition. ‘Hyperfine’ means the two levels differ only in how the spin of the outer electron lines up with the spin of the nucleus, a very small and very stable energy difference."),
        math([
          "1 s = 9,192,631,770 cycles of the caesium-133 hyperfine radiation",
          "one cycle lasts 1 / 9,192,631,770 s = 108.78 ps",
          "wavelength = c / f = 299,792,458 / 9,192,631,770 = 3.26 cm",
        ], "The defining number from the BIPM page, with its period and wavelength computed. A picosecond (ps) is 10⁻¹² s. The speed of light c is exact in the SI. QuantumAtlas calculation."),
        p("A wavelength of 3.26 cm puts the caesium line in the microwave range, a band also used by some radar systems. That is convenient: microwave electronics can generate and count such signals directly. The clock works as a feedback loop. An electronic oscillator produces microwaves near 9.19 GHz, the microwaves are sent through caesium atoms, and a detector reports how many atoms changed level. If the oscillator drifts off the atomic resonance, fewer atoms respond, and the electronics nudge the oscillator back. The Degen review describes an atomic clock in exactly these terms: a quantum sensor that measures and stabilises the phase drift of a local oscillator."),
        example(
          "How many ticks in a day, and what does a small error cost?",
          "Cycles in one day: 9,192,631,770 × 86,400 s = 7.94 × 10¹⁴ cycles.",
          "Suppose a clock’s rate is wrong by one part in 10¹³ (a fractional error of 10⁻¹³). After one day it is off by 86,400 × 10⁻¹³ = 8.6 × 10⁻⁹ s, about 8.6 nanoseconds.",
          "At one part in 10¹⁵, the daily error is 86 picoseconds. At one part in 10¹⁸, it is 0.086 picoseconds.",
          "These fractional figures are illustrations chosen to show the pattern: every factor of 10 in the fractional error is a factor of 10 in time lost per day. QuantumAtlas calculation.",
        ),
        h3("Small clocks you can buy"),
        p("Atomic clocks are no longer room-sized. NIST’s success story on the chip-scale atomic clock (CSAC) says that the company Symmetricom, a participant in a programme funded by the US defence research agency DARPA, launched the first commercial CSAC in 2011, and that the device has been in high-volume production since; Symmetricom later became part of Microsemi, now part of Microchip. NIST’s page describes the chip-scale version as about one-seventh the overall size of its ancestors and using about one-fiftieth as much power, and lists uses such as oil and gas exploration, underwater seismic timing and military equipment including tamper-proof GPS receivers. These are the figures as NIST reports them."),
        callout("Quartz versus atoms, in one line", "A quartz watch is a mechanical vibration whose frequency depends on its crystal; an atomic clock is steered by a frequency that nature fixes for every atom of that type. That is why atomic clocks define time and quartz clocks are checked against them."),
      ],
    },
    {
      id: "gps",
      heading: "Why GPS is really a clock system",
      blocks: [
        p("A GPS receiver does not measure distance with a tape. Each satellite broadcasts its position and the time the signal left, according to the satellite’s own clock. The receiver notes when the signal arrives and multiplies the travel time by the speed of light. Light covers almost 30 cm in a single nanosecond, so a tiny timing error becomes a large distance error."),
        p("The US government’s GPS.gov page on timing states that each GPS satellite contains multiple atomic clocks contributing very precise time data to the signals, and that users can determine time to within 100 billionths of a second without owning atomic clocks. The same page lists who depends on that time: wireless telephone and data networks that keep base stations synchronised, power companies that need time and frequency for the grid, and financial institutions that timestamp transactions."),
        math([
          "distance = c × travel time,   c = 299,792,458 m/s (exact)",
          "1 ns × c = 0.2998 m ≈ 30 cm",
          "100 ns × c = 29.98 m",
        ], "Why nanoseconds matter. The 100 ns figure is the timing performance GPS.gov states for users; the distances are computed. QuantumAtlas calculation."),
        table(
          ["Timing error", "Distance light travels in that time", "What that would mean for position"],
          [
            ["1 ns", "0.30 m", "About the length of a ruler"],
            ["10 ns", "3.0 m", "Wrong lane on a motorway"],
            ["100 ns", "30 m", "Wrong building"],
            ["1 µs", "300 m", "Wrong neighbourhood"],
            ["1 ms", "300 km", "Wrong city"],
          ],
          "Timing error converted to light-travel distance with the exact speed of light. The everyday comparisons are rough illustrations. QuantumAtlas calculation."
        ),
        example(
          "Why a receiver can use a cheap clock but satellites cannot",
          "Your phone’s clock is quartz, far worse than an atomic clock. How can it work?",
          "The receiver has four unknowns: its three position coordinates and its own clock error. Each satellite signal gives one equation, so four satellites give four equations for the four unknowns, and the receiver’s clock error drops out as one of the answers.",
          "The satellites’ clocks cannot be fixed this way, because their time is the reference everyone shares. If a satellite clock ran with a fractional error of one part in a million (a quartz-like figure chosen here for illustration), it would gain 0.0864 s in a day, and 0.0864 s × c is about 25,900 km of range error.",
          "That is why GPS needs atomic clocks on the satellites and not in your pocket. QuantumAtlas calculation.",
        ),
        example(
          "How long does a GPS signal travel?",
          "Take an illustrative distance of 20,000 km between a satellite and the receiver, a round figure chosen for easy arithmetic.",
          "Travel time = 2 × 10⁷ m ÷ 299,792,458 m/s = 0.0667 s, about 67 milliseconds.",
          "To get position to about 3 m, the receiver must know that 67 ms travel time to about 10 ns, which is roughly 1.5 parts in 10⁷ of the travel time.",
          "Clocks on the ground and in orbit also run at slightly different rates because of relativity; the lesson Quantum Physics in Daily Life works through that correction with Neil Ashby’s numbers. QuantumAtlas calculation.",
        ),
        callout("What this does not mean", "GPS is not ‘a quantum computer in space’, and your phone does not contain a quantum sensor for navigation. The quantum part is the atomic clock on each satellite. Everything else is radio engineering and geometry."),
      ],
    },
    {
      id: "optical-clocks",
      heading: "Optical clocks: ticking tens of thousands of times faster",
      blocks: [
        p("If counting more cycles gives a more precise clock, why not use a faster ticking? Visible light oscillates far faster than microwaves. Light of wavelength 600 nm has a frequency of c ÷ 600 nm = 5.0 × 10¹⁴ Hz, about 54,000 times the caesium frequency. A clock whose ‘pendulum’ is an optical transition in an atom or ion can, in principle, divide time much more finely. The Degen review notes that the most advanced clocks today use optical transitions in single ions or in atomic clouds held in an optical lattice, a grid of laser light."),
        p("Counting optical cycles directly was impossible for a long time, because no electronics can follow 10¹⁴ oscillations per second. Optical clocks therefore need an extra stage that links the fast optical oscillation to a slower signal electronics can count, which is one reason they are more complex machines than caesium clocks. Optical clocks are still laboratory instruments, and the SI second is still defined by caesium."),
        p("NIST lists a 2025 paper in Physical Review Letters by Mason Marshall, David Hume and colleagues, “High-Stability Single-Ion Clock with 5.5 × 10⁻¹⁹ Systematic Uncertainty”. According to its abstract, the clock is based on a single aluminium-27 ion (²⁷Al⁺), with a magnesium-25 ion trapped alongside it for cooling and readout by quantum logic, and it reaches a fractional frequency uncertainty of 5.5 × 10⁻¹⁹ and a frequency stability of 3.5 × 10⁻¹⁶ divided by the square root of the averaging time in seconds. These are the authors’ reported values."),
        example(
          "What does 5.5 parts in 10¹⁹ mean in human terms?",
          "Systematic uncertainty is how well the scientists understand every small effect that could shift the clock’s frequency, such as stray fields or motion of the ion. It is not a promise that the clock never drifts, but it is a fair way to picture the scale.",
          "If a clock’s rate were wrong by 5.5 × 10⁻¹⁹, it would take 1 ÷ (5.5 × 10⁻¹⁹) = 1.8 × 10¹⁸ seconds to be off by one second.",
          "Divide by the seconds in a year (365.25 × 86,400 = 31,557,600): about 5.8 × 10¹⁰ years, roughly 58 billion years.",
          "Per day the error would be 86,400 × 5.5 × 10⁻¹⁹ = 4.8 × 10⁻¹⁴ s, about 48 femtoseconds. QuantumAtlas calculation.",
        ),
        example(
          "How long must the clock average to reach that level?",
          "The reported stability is 3.5 × 10⁻¹⁶/√τ, where τ is the averaging time in seconds. Averaging longer beats down random noise like the square root of time.",
          "After 1 s: 3.5 × 10⁻¹⁶. After 100 s: 3.5 × 10⁻¹⁷. After one hour (3,600 s): 5.8 × 10⁻¹⁸. After one day: 1.2 × 10⁻¹⁸.",
          "To reach 5.5 × 10⁻¹⁹: τ = (3.5 × 10⁻¹⁶ ÷ 5.5 × 10⁻¹⁹)² = 4.0 × 10⁵ s, about 4.7 days.",
          "So even a clock this good needs days of averaging to show its full precision. This √τ behaviour is the same square-root rule as in the repeats example earlier. QuantumAtlas calculation from the abstract’s figures.",
        ),
        h3("A clock that feels height"),
        p("Einstein’s general relativity says clocks run slightly faster higher up in a gravitational field. Near Earth’s surface, the fractional rate difference between two clocks separated by a height h is about g·h/c², where g is the acceleration of gravity, roughly 9.81 m/s². With these numbers, one metre of height changes a clock’s rate by 9.81 ÷ (299,792,458)² = 1.09 × 10⁻¹⁶."),
        table(
          ["Fractional clock uncertainty", "Height change that shifts the rate by that much"],
          [
            ["1 × 10⁻¹⁶", "about 0.92 m"],
            ["1 × 10⁻¹⁷", "about 9.2 cm"],
            ["1 × 10⁻¹⁸", "about 9.2 mm"],
            ["5.5 × 10⁻¹⁹", "about 5.0 mm"],
          ],
          "Height h = (fractional uncertainty) × c² ÷ g, with g = 9.81 m/s². QuantumAtlas calculation."
        ),
        p("This is why optical clocks are now discussed as sensors and not only as timekeepers. Two clocks at the 10⁻¹⁸ level, compared over a fibre, can in principle tell whether one sits a centimetre higher than the other. Turning that into routine surveying is still research, and it needs the clocks to be compared without adding their own noise."),
      ],
    },
    {
      id: "diamond-magnetometers",
      heading: "Diamond magnetometers: a spin that feels magnetic fields",
      blocks: [
        p("An electron behaves like a tiny bar magnet, a property called spin. In a magnetic field its two spin directions have slightly different energies, and the gap grows in proportion to the field. Measure that gap with a Ramsey sequence and you have a magnetometer. The hard part is finding electron spins that stay in a clean superposition long enough, at room temperature, inside something you can hold."),
        p("The nitrogen-vacancy (NV) centre in diamond is such a spin: one nitrogen atom next to a missing carbon atom in the crystal. The Degen review describes NV centres as spin defects in diamond that can be optically initialised and read out, and names convenient room-temperature optical detection as a reason they are so widely used. Green laser light resets the spin, microwaves manipulate it, and the brightness of the red glow tells you its state. The lesson NV Centres and Other Defect Qubits derives the energy levels and the sensitivity formula; here we only read the reported numbers."),
        p("Thomas Wolf, Jörg Wrachtrup and colleagues reported in their paper “Subpicotesla diamond magnetometry” a sensitivity of 0.9 pT/√Hz at room temperature, using an ensemble of 10¹¹ defect centres in an effective sensor volume of 8.5 × 10⁻⁴ mm³. The Degen review cites this work as reaching about 1 pT/√Hz with advanced devices, several orders of magnitude above the theoretical limit."),
        h3("How to read a unit like pT/√Hz"),
        p("A tesla (T) is the unit of magnetic field; a picotesla (pT) is 10⁻¹² T and a femtotesla (fT) is 10⁻¹⁵ T. The Degen review defines sensitivity as the smallest signal you can detect with a signal-to-noise ratio of one in one second of measurement, and says that for a measurement time T the smallest detectable signal shrinks like 1/√T. So ‘0.9 pT/√Hz’ means: average for 1 s and the noise is 0.9 pT; average for t seconds and the noise is 0.9 pT ÷ √t."),
        example(
          "Could Wolf’s diamond sensor hear a brain?",
          "The Degen review says clinical brain scanners measure stray fields of about 100 fT from electric currents in the brain.",
          "Diamond sensor noise after 1 s: 0.9 pT = 900 fT, nine times larger than the signal.",
          "To bring the noise down to 100 fT: t = (900 ÷ 100)² = 81 s of averaging, for a signal that changes in milliseconds.",
          "So a diamond sensor at this level is not yet a brain scanner. The square-root rule makes every factor of 10 in sensitivity worth a factor of 100 in time. QuantumAtlas calculation from the reported figures.",
        ),
        example(
          "How small is the sensor?",
          "The reported effective volume is 8.5 × 10⁻⁴ mm³. If it were a cube, its side would be (8.5 × 10⁻⁴)^(1/3) = 0.095 mm, about 95 micrometres, roughly the thickness of a sheet of paper.",
          "Density of defects: 10¹¹ ÷ 8.5 × 10⁻⁴ mm³ = 1.2 × 10¹⁴ per mm³, or 1.2 × 10¹⁷ per cubic centimetre.",
          "Smallness is the selling point: a diamond sensor can sit close to the source, and magnetic fields fall off fast with distance. QuantumAtlas calculation; the cube shape is an illustration.",
        ),
      ],
    },
    {
      id: "atom-interferometers",
      heading: "Falling atoms that weigh the Earth",
      blocks: [
        p("Atoms are waves as well as particles, so a cloud of very cold atoms can be split and recombined like light in an interferometer. In a gravimeter, laser pulses split each falling atom into two paths, redirect them, and recombine them. Gravity pulls on both paths, but not identically, and the leftover phase depends on the acceleration of gravity g. The Degen review notes that freely falling atoms have enabled atomic gravimeters, with the atom cloud sensing acceleration through the phase of a laser beam."),
        p("Vincent Ménoret and colleagues, working with the company Muquans, describe in “Gravity measurements below 10⁻⁹ g with a transportable absolute quantum gravimeter” an instrument using rubidium-87 atoms that they say can be operated under real-world conditions by non-specialists. They report a sensitivity of 500 nm/s² per √Hz, a long-term stability below 10 nm/s² (which they write as 1 µGal), and an interrogation time T = 60 ms, with k_eff = 4π/λ ≈ 16 × 10⁶ per metre for the laser. These are the authors’ reported values."),
        math([
          "phase ≈ k_eff × g × T²",
          "16 × 10⁶ m⁻¹ × 9.81 m/s² × (0.060 s)² ≈ 5.65 × 10⁵ rad",
          "a change of 10 nm/s² in g changes the phase by 16 × 10⁶ × 10⁻⁸ × 0.0036 = 5.8 × 10⁻⁴ rad",
        ], "Simplified version of the paper’s phase formula; the paper also includes a laser frequency sweep α that is tuned to cancel the large phase, so g is read from α. QuantumAtlas calculation."),
        example(
          "What does 10 nm/s² mean, and how long does it take?",
          "As a fraction of g: 10 × 10⁻⁹ ÷ 9.81 = 1.0 × 10⁻⁹, which matches the ‘below 10⁻⁹ g’ in the paper’s title.",
          "Time to average from 500 nm/s² (in 1 s) down to 10 nm/s²: (500 ÷ 10)² = 2,500 s, about 42 minutes.",
          "Gravity differs very slightly from place to place and changes over time; detecting such small differences, without carrying a lab, is the job a transportable instrument like this is built for. QuantumAtlas calculation.",
        ),
        callout("Where navigation comes in", "The same split-and-recombine idea responds to acceleration and rotation, which is why atom interferometers are studied for navigation without satellites. The opened sources here report a gravimeter, not a navigation system, so treat atom-based navigation as development work."),
      ],
    },
    {
      id: "squids-and-brain-scans",
      heading: "SQUIDs: superconducting loops in brain scanners",
      blocks: [
        p("A SQUID (superconducting quantum interference device) is a ring of superconducting metal interrupted by one or two thin barriers called Josephson junctions. In a superconductor, the electric current behaves like a single quantum wave around the ring, and the magnetic flux through the ring responds in units of the flux quantum h/2e. The device turns a minute change in magnetic flux into a measurable voltage."),
        math([
          "flux quantum Φ₀ = h / 2e = 6.62607015 × 10⁻³⁴ / (2 × 1.602176634 × 10⁻¹⁹)",
          "Φ₀ = 2.068 × 10⁻¹⁵ Wb   (webers: tesla × square metre)",
        ], "Computed from the exact SI values of h and e. QuantumAtlas calculation."),
        p("Rainer Körber and colleagues, in the roadmap “SQUIDs in biomagnetism: a roadmap towards improved healthcare” (Superconductor Science and Technology, 2016), say biomagnetic fields are often in the femtotesla range. They describe brain scanners (magnetoencephalography, MEG) with typically about 300 sensors cooled to liquid-helium temperature, 4.2 K, field noise of typically a few fT/√Hz, commercial systems commonly limited to about 2 fT/√Hz, and about 250 commercial systems installed with over 50,000 SQUID sensors. They state that liquid helium is the main running cost, about 80 litres a week for a modern system. The Degen review gives SQUID sensitivity down to 10 aT/√Hz (attotesla, 10⁻¹⁸ T) for the best devices."),
        example(
          "SQUID versus diamond on the same brain signal",
          "Signal: about 100 fT (Degen review). SQUID noise: about 2 fT/√Hz (Körber and colleagues).",
          "In 1 s a SQUID reaches 2 fT noise, so the signal-to-noise ratio is 100 ÷ 2 = 50; the diamond sensor in the last section had 0.9 pT, a ratio of about 0.11.",
          "That factor of about 450 explains why hospitals use SQUIDs, despite the helium: 80 L a week is 80 × 52 = 4,160 litres a year. QuantumAtlas calculation from the reported figures.",
        ),
        p("The need for 4.2 K is the same kind of reason quantum computers need extreme cold, covered in Why Quantum Computers Must Be So Cold and Cryogenics and Dilution Refrigerators. Körber and colleagues also describe high-temperature superconductor SQUIDs cooled with liquid nitrogen to about 77 K, which can sit less than 1 mm from a room-temperature surface."),
      ],
    },
    {
      id: "ligo-squeezed-light",
      heading: "LIGO and squeezed light: quieting the quantum hiss",
      blocks: [
        p("LIGO detects gravitational waves by measuring tiny changes in the lengths of its long arms with laser light. At high frequencies its sensitivity is limited by shot noise: light arrives as photons, at random moments, like rain on a roof. Squeezed light is a special quantum state in which this randomness is reduced in the property that matters for the measurement, at the cost of extra randomness in another property that matters less. The lessons The Uncertainty Principle and The Quantum Harmonic Oscillator explain why such a trade is allowed."),
        p("The LIGO paper “Broadband quantum enhancement of the LIGO detectors with frequency-dependent squeezing” (Physical Review X, 2023) reports adding a 300 m filter cavity to each detector as part of the A+ upgrade. Its abstract reports that squeezing reduced detector noise amplitude by a factor of 1.6 (4.0 dB) near 1 kHz at Hanford and 1.9 (5.8 dB) at Livingston, increased the range by 15–18% compared with no squeezing, and could raise the astrophysical detection rate by up to 65%. These are the collaboration’s reported values."),
        table(
          ["Reported figure", "Plain factor", "How it was converted"],
          [
            ["4.0 dB noise reduction (Hanford)", "1.58 in amplitude", "10^(4.0/20)"],
            ["5.8 dB noise reduction (Livingston)", "1.95 in amplitude", "10^(5.8/20)"],
            ["15% more range", "1.52 times the volume of space", "1.15³"],
            ["18% more range", "1.64 times the volume of space", "1.18³"],
          ],
          "Decibels to amplitude, and range to surveyed volume (detections scale roughly with volume). The volume factors line up with the paper’s ‘up to 65%’. QuantumAtlas calculation."
        ),
        callout("Why squeezing beats more laser power", "Shot noise relative to the signal falls like 1/√(number of photons), so cutting noise by a factor 1.6 with brute force needs 1.6² ≈ 2.6 times the light power, and more power brings its own technical problems. Squeezing reaches a similar gain by changing the quantum state of the light."),
      ],
    },
    {
      id: "quantum-limits",
      heading: "The standard quantum limit and the Heisenberg limit",
      blocks: [
        p("Every sensor above repeats a measurement and averages. If you use N independent atoms, photons or runs, the random scatter of the average shrinks like 1/√N. The Degen review calls this the standard quantum limit (SQL) and states that going beyond it requires entangled states. The best scaling quantum mechanics allows, using N probes entangled together, is called the Heisenberg limit and shrinks like 1/N."),
        table(
          ["Number of probes N", "Standard quantum limit 1/√N", "Heisenberg limit 1/N", "Possible gain √N"],
          [
            ["1", "1", "1", "1"],
            ["100", "0.1", "0.01", "10"],
            ["10,000", "0.01", "0.0001", "100"],
            ["1,000,000", "0.001", "0.000001", "1,000"],
            ["10¹⁰", "0.00001", "10⁻¹⁰", "100,000"],
          ],
          "Relative uncertainty for N probes, computed in NumPy. QuantumAtlas calculation."
        ),
        example(
          "Why entanglement is not used everywhere",
          "With a million atoms, the table promises a thousandfold gain. But an entangled state of N particles is far more fragile than N separate particles: losing one can spoil the shared phase for all.",
          "Matching the Heisenberg result with independent atoms would need N² of them: 10¹² atoms in place of 10⁶.",
          "In practice, sensors gain most by using more particles and longer waiting times. LIGO’s squeezed light is a working example of beating the shot-noise limit, and its gain is a factor of 1.6 to 1.9, not thousands. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "commercial-versus-lab",
      heading: "What you can buy today, and what is still in the lab",
      blocks: [
        table(
          ["Sensor", "Status in the opened sources", "Source"],
          [
            ["Caesium clocks and the SI second", "Define the unit of time; atomic clocks fly on every GPS satellite", "BIPM; GPS.gov"],
            ["Chip-scale atomic clock", "Commercial since 2011, in high-volume production", "NIST success story"],
            ["SQUID brain scanners (MEG)", "About 250 commercial systems installed (as of 2016)", "Körber et al."],
            ["Transportable atom gravimeter", "Field instrument built with the company Muquans", "Ménoret et al."],
            ["Squeezed light in LIGO", "In use in a working observatory", "LIGO, Phys. Rev. X 2023"],
            ["Diamond NV magnetometer at 0.9 pT/√Hz", "Laboratory result", "Wolf et al."],
            ["Optical clock at 5.5 × 10⁻¹⁹", "Laboratory result", "Marshall et al. (NIST)"],
          ],
          "Snapshot from the opened sources at their dates; ‘commercial’ means the source says the device is sold or installed. Not a ranking."
        ),
        h3("India’s National Quantum Mission and sensing"),
        p("A Press Information Bureau release from the Ministry of Science & Technology, dated 17 March 2025, gives the National Quantum Mission a budget of ₹6,003.65 crore for 2023–24 to 2030–31, with four thematic hubs, one of them for sensing and metrology. Its sensing targets include magnetometers with 1 fT/√Hz sensitivity in atomic systems, better than 1 pT/√Hz in NV centres, and atomic clocks with 10⁻¹⁹ fractional instability. For scale: 1 fT/√Hz is about 1,000 times finer than 1 pT/√Hz, and the NV target is close to the 0.9 pT/√Hz that Wolf and colleagues reported as a laboratory result in 2015. The release states targets, not results. The explainer on India’s National Quantum Mission covers the rest."),
        h3("Common questions"),
        ul(
          "Does a quantum sensor need entanglement? No. Clocks, SQUIDs and NV magnetometers mostly use single systems or independent ones (types I and II in the Degen review).",
          "Is quantum sensing the same as quantum computing? No. A sensor protects a superposition so it can pick up a signal; a computer manipulates many qubits to calculate. See Quantum Computing Explained Simply.",
          "Does my phone use quantum sensing? Its GPS position depends on atomic clocks carried by the satellites, as the GPS section explains.",
          "Why do numbers have ‘per √Hz’? Because noise falls with the square root of averaging time, the unit tells you the noise for one second of averaging.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        check(
          ["How many caesium cycles make up one minute?", "One second is 9,192,631,770 cycles by definition, so one minute is 9,192,631,770 × 60 = 5.52 × 10¹¹ cycles."],
          ["A clock is wrong by 2 parts in 10¹⁴. How far off is it after one day?", "A day has 86,400 s, and the clock gains or loses 2 × 10⁻¹⁴ of each second: 86,400 × 2 × 10⁻¹⁴ = 1.7 × 10⁻⁹ s, about 1.7 ns. Multiplying by the speed of light gives about 52 cm, which is the GPS range error such a satellite clock would cause after a day."],
          ["A GPS timing error is 40 ns. What distance does that correspond to?", "40 × 10⁻⁹ × 299,792,458 = 12.0 m."],
          ["In the Ramsey circuit, what fraction of shots reads 0 when φ = π/2, and when φ = 2π/3?", "cos²(π/4) = 0.5, and cos²(π/3) = 0.25."],
          ["A reference is off by 1 Hz and the wait is 100 ms. What is the phase and P(0)?", "The phase grows as 2π × (frequency offset) × (time): φ = 2π × 1 × 0.1 = 0.628 rad. Then P(0) = cos²(φ/2) = cos²(0.314) = 0.905, so about 9.5% of runs would read 1. A longer wait would make the same 1 Hz easier to see."],
          ["The aluminium-ion clock’s stability is 3.5 × 10⁻¹⁶/√τ. What is it after 10,000 s?", "3.5 × 10⁻¹⁶ ÷ 100 = 3.5 × 10⁻¹⁸."],
          ["Two clocks differ in height by 10 cm. What fractional rate difference does g·h/c² give?", "9.81 × 0.1 ÷ (299,792,458)² = 1.1 × 10⁻¹⁷."],
          ["A sensor reads 0.9 pT/√Hz. What is its noise after 100 s?", "Noise falls with the square root of averaging time, and √100 = 10, so 0.9 pT ÷ 10 = 0.09 pT = 90 fT, just under the 100 fT brain signal from the Degen review."],
          ["The gravimeter’s sensitivity is 750 nm/s² per √Hz at one site. How long to reach 10 nm/s²?", "The noise must drop by a factor of 750 ÷ 10 = 75, and averaging time grows with the square of that factor: 75² = 5,625 s, about 94 minutes."],
          ["Convert LIGO’s 5.8 dB reduction into a power factor.", "10^(5.8/10) = 3.8; in amplitude it is 10^(5.8/20) = 1.95."],
          ["With N = 10,000 independent atoms, what is the SQL relative uncertainty, and what would the Heisenberg limit give?", "Independent atoms give 1/√10,000 = 1/100 = 0.01. Fully entangled atoms could in principle give 1/10,000 = 0.0001, a 100-fold improvement, if the fragile entangled state survived."]
        ),
      ],
    },
  ],
  refs: [
    { title: "SI base unit: second (s)", url: "https://bipm.org/en/si-base-units/second", publisher: "BIPM (International Bureau of Weights and Measures)", note: "Opened 23 December 2026. Checked the definition of the second by fixing the caesium-133 unperturbed ground-state hyperfine transition frequency ΔνCs at exactly 9 192 631 770 Hz." },
    { title: "Timing", url: "https://www.gps.gov/applications/timing", publisher: "GPS.gov, US government", note: "Opened 23 December 2026. Checked that each GPS satellite contains multiple atomic clocks, that users can determine time to within 100 billionths of a second, and the listed users: wireless networks, power utilities and financial institutions." },
    { title: "Quantum sensing", url: "https://arxiv.org/pdf/1611.02427", publisher: "C. L. Degen, F. Reinhard, P. Cappellaro, Rev. Mod. Phys. 89, 035002 (2017), arXiv:1611.02427 (full text)", note: "Opened 23 December 2026 (full-text PDF). Checked the three definitions (types I–III), Table I of sensor implementations, the Ramsey sequence and p = sin²(ω₀t/2), the clock as a sensor stabilising a local oscillator, optical ion and lattice clocks, SQUIDs down to 10 aT/√Hz and the ~100 fT brain fields in clinical MEG, NV ensembles at ~1 pT/√Hz, atomic gravimeters, the sensitivity definition and 1/√T scaling, the N^(−1/2) standard quantum limit and the statement that entangled states are needed to go beyond it." },
    { title: "High-Stability Single-Ion Clock with 5.5 × 10⁻¹⁹ Systematic Uncertainty", url: "https://nist.gov/publications/high-stability-single-ion-clock-55-x-10-19-systematic-uncertainty", publisher: "NIST publication record; M. Marshall et al., Phys. Rev. Lett. 135 (2025)", note: "Opened 23 December 2026 (publication record with abstract). Checked the single ²⁷Al⁺ ion with a co-trapped ²⁵Mg⁺ ion, the fractional frequency uncertainty 5.5 × 10⁻¹⁹, the stability 3.5 × 10⁻¹⁶/√τ, the 1 s probe duration and the July 2025 publication date." },
    { title: "Success Story: Chip-Scale Atomic Clock", url: "https://www.nist.gov/node/1647191", publisher: "NIST", note: "Opened 23 December 2026. Checked that Symmetricom launched the first commercial CSAC in 2011 after the DARPA programme, high-volume production, the later Microsemi and Microchip ownership, the one-seventh size and one-fiftieth power comparison, and the listed uses including tamper-proof GPS receivers." },
    { title: "Subpicotesla diamond magnetometry", url: "https://www.arxiv.org/abs/1411.6553", publisher: "T. Wolf, P. Neumann, K. Nakamura, H. Sumiya, J. Isoya, J. Wrachtrup, Phys. Rev. X 5, 041001 (2015), arXiv:1411.6553", note: "Opened 23 December 2026 (abstract). Checked the sensitivity of 0.9 pT/√Hz at room temperature, the ensemble of 10¹¹ defect centres and the effective sensor volume of 8.5 × 10⁻⁴ mm³." },
    { title: "Gravity measurements below 10⁻⁹ g with a transportable absolute quantum gravimeter", url: "https://arxiv.org/pdf/1809.04908", publisher: "V. Ménoret et al., Scientific Reports (2018), arXiv:1809.04908 (full text)", note: "Opened 23 December 2026 (full-text PDF). Checked operation by non-specialists, ⁸⁷Rb atoms, sensitivity 500 nm/s² per √Hz, long-term stability below 10 nm/s² (1 µGal), interrogation time T = 60 ms, k_eff = 4π/λ ≈ 16 × 10⁶ m⁻¹, the phase formula with chirp α, and the credit to the Muquans team." },
    { title: "SQUIDs in biomagnetism: a roadmap towards improved healthcare", url: "https://research.chalmers.se/publication/246190/file/246190_Fulltext.pdf", publisher: "R. Körber et al., Superconductor Science and Technology 29, 113001 (2016)", note: "Opened 23 December 2026 (full text). Checked biomagnetic fields in the femtotesla range, about 300 sensors at 4.2 K in MEG systems, pick-up-loop noise of a few fT/√Hz and commercial systems limited to about 2 fT/√Hz, liquid helium as the main running cost at about 80 litres per week, about 250 commercial systems with over 50,000 SQUIDs, and high-Tc SQUIDs at about 77 K with standoff below 1 mm." },
    { title: "Broadband quantum enhancement of the LIGO detectors with frequency-dependent squeezing", url: "https://par.nsf.gov/biblio/10435873", publisher: "NSF Public Access Repository record; LIGO O4 Detector Collaboration (D. Ganapathy et al.), Phys. Rev. X 13, 041021 (2023)", note: "Opened 23 December 2026 (record with abstract). Checked the 300 m filter cavities added under the A+ upgrade, noise amplitude reduction by 1.6 (4.0 dB) near 1 kHz at Hanford and 1.9 (5.8 dB) at Livingston, 15–18% range increase and up to 65% higher detection rate." },
    { title: "National Quantum Mission (press release, 17 March 2025)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2111953", publisher: "Press Information Bureau, Ministry of Science & Technology, Government of India", note: "Opened 23 December 2026. Checked the budget of ₹6,003.65 crore, the period 2023–24 to 2030–31, the sensing targets of magnetometers with 1 fT/√Hz in atomic systems and better than 1 pT/√Hz in NV centres, atomic clocks with 10⁻¹⁹ fractional instability, and the four thematic hubs including sensing and metrology." },
  ],
};
