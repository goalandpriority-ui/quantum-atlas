import type { Person } from "../people";

export const person: Person = {
  slug: "john-clarke",
  name: "John Clarke",
  born: "1942",
  birthplace: "Cambridge, United Kingdom",
  nationality: "Born and educated in the United Kingdom; career in the United States",
  field: "Experimental condensed-matter physics: superconducting devices, SQUIDs and quantum measurement",
  affiliations: [
    "University of California, Berkeley",
    "Lawrence Berkeley National Laboratory",
    "University of Cambridge (Christ’s College and Darwin College)",
  ],
  era: "experiments",
  shortBio:
    "Cambridge-trained Berkeley physicist who spent decades building SQUID sensors and shared the 2025 Nobel Prize for showing that an electric circuit can tunnel and has quantised energy.",
  whyTheyMatter:
    "Superconducting qubits assume that a circuit on a chip, whose behaviour is set by a huge number of paired electrons, can act as a single quantum object. In 1985 that was still an open question. Clarke’s Berkeley group, with Michel Devoret and John Martinis, answered it by calibrating a Josephson junction so thoroughly that its quantum escape rate could be predicted with nothing left to fit, and by reading its energy ladder with microwaves. That result sits inside a much longer career spent making SQUIDs quieter and finding uses for them, from magnetic resonance at microtesla fields to amplifiers for dark-matter searches. Both the question he helped settle and the low-noise instruments he built feed directly into today’s superconducting quantum hardware.",
  life: [
    { year: "1942", event: "Born in Cambridge, England. He later attends the Perse School on an academic scholarship." },
    { year: "1965", event: "After reading Natural Sciences at Christ’s College, Cambridge, joins Darwin College as one of its first cohort of PhD students, working on the Josephson effect." },
    { year: "1966", event: "Publishes “A superconducting galvanometer employing Josephson tunnelling” in Philosophical Magazine, reporting a voltmeter with a sensitivity of about 10⁻¹⁴ volt at a one-second time constant." },
    { year: "1968", event: "Completes his PhD at the Cavendish Laboratory, Cambridge, and takes up a research position at the University of California, Berkeley." },
    { year: "1969", event: "Joins the Berkeley physics faculty and Lawrence Berkeley National Laboratory." },
    { year: "1972", event: "Elected to a Fellowship at Christ’s College, Cambridge." },
    { year: "1977", event: "With Claudia Tesche publishes “dc SQUID: Noise and optimization”, a widely used analysis of how to design a dc SQUID for the lowest noise." },
    { year: "1984", event: "With Devoret, Martinis and Daniel Esteve, reports resonant activation of a current-biased Josephson junction, a way of measuring its parameters in place." },
    { year: "1985", event: "Physical Review Letters publishes the group’s energy-quantisation paper on 7 October and its macroscopic-tunnelling paper on 28 October." },
    { year: "1987", event: "Named California Scientist of the Year." },
    { year: "2003", event: "Awarded the ScD, Cambridge’s higher doctorate." },
    { year: "2004", event: "With Robert McDermott, Alexander Pines and colleagues, reports magnetic resonance imaging at 132 microtesla detected with a SQUID, in PNAS." },
    { year: "2010", event: "Co-authors the ADMX dark-matter axion search that used a SQUID as its first-stage amplifier; retires from Berkeley Lab as a faculty senior scientist in the Materials Sciences Division." },
    { year: "2023", event: "Elected an Honorary Fellow of Darwin College, Cambridge." },
    { year: "2025", event: "Shares the Nobel Prize in Physics with Michel Devoret and John Martinis, one third each, announced on 7 October." },
  ],
  story: [
    {
      heading: "A Cambridge childhood and a new college",
      paras: [
        "John Clarke was born in Cambridge in 1942 and stayed close to home for his education. Cambridge University’s announcement of his prize says he won an academic scholarship to the Perse School and then read Natural Sciences at Christ’s College. In other words, school, undergraduate degree and doctorate all happened within a few miles of where he was born.",
        "For his doctorate he joined Darwin College, which was brand new. Darwin’s own account says he arrived in 1965 as one of its first group of PhD students, and Clarke recalled that at the time there seemed to be more Fellows than research students. His research was done in the Cavendish Laboratory, and his subject was the Josephson effect, then only a few years old.",
        "That timing matters. Brian Josephson had predicted a few years earlier that paired electrons could tunnel through a thin barrier between two superconductors with no voltage across it, and that a voltage would make the current oscillate at a frequency fixed by fundamental constants. By the mid-1960s experimenters were trying to turn this odd effect into instruments. Clarke belonged to the first generation of students who treated a Josephson junction not as a curiosity to confirm but as a tool to build with.",
        "He finished the PhD in 1968 but kept his Cambridge ties: a Fellowship at Christ’s in 1972, later visiting and by-fellowships at Clare Hall and Churchill, the ScD in 2003 and an honorary fellowship at Darwin in 2023. In his Nobel interview he also described a 1960s bicycle trip across Europe and said it taught him how much talking to people and sharing ideas matters, a habit that shaped how he ran a research group.",
      ],
    },
    {
      heading: "The SLUG: a blob of solder that measured femtovolts",
      paras: [
        "Clarke’s first well-known device was almost comically simple. In the Nobel interview he explains that a fellow student, Paul Wraight, suggested he freeze a blob of solder onto a niobium wire. Both metals superconduct at liquid-helium temperature, and the contacts between solder and wire behave as Josephson junctions. Clarke gave the device a deliberately playful name, the Superconducting Low-inductance Undulatory Galvanometer, or SLUG.",
        "The 1966 paper in Philosophical Magazine describes the principle. The solder blob and wire form a structure with two junction-like contacts, and the maximum supercurrent it can carry depends on the magnetic flux threading between them. Pass the current you want to measure along the niobium wire and its magnetic field changes that maximum supercurrent. Reading the change tells you the current, and if the current comes from a small voltage driving a known resistance, you have a voltmeter. The abstract reports a sensitivity of 10⁻¹⁴ volt with a one-second time constant, and notes that a longer averaging time would improve it further in proportion.",
        "Ten femtovolts is far below what an ordinary room-temperature voltmeter can resolve, because thermal noise in its input resistor swamps signals that small. In the interview Clarke says the SLUG transformed the size of voltages that could be measured. The Darwin College account credits his doctoral years with both the SLUG and work on the SQUID, the superconducting quantum interference device that would occupy much of his career.",
        "A note on credit is useful here. The Nobel scientific background records that a SQUID magnetometer was developed at Ford Research Laboratories in 1964, before Clarke’s first paper. His contribution, as the Cambridge announcement puts it, lies in the theory, design and applications of SQUIDs, which is where the next sections go.",
      ],
    },
    {
      heading: "Berkeley: a group built around low noise",
      paras: [
        "In 1968 Clarke moved to a research position at the University of California, Berkeley, and in 1969 he joined the Berkeley physics faculty and Lawrence Berkeley National Laboratory. He stayed for the rest of his career, becoming professor and later Professor Emeritus of the Graduate School. Berkeley Lab says he retired from the laboratory in 2010 as a faculty senior scientist in its Materials Sciences Division.",
        "The Nobel scientific background summarises his early Berkeley programme as work on superconducting junctions and their applications, naming very sensitive magnetometry and bolometry. The common thread is noise. Any sensor is limited by random fluctuations in its own parts, and a superconducting sensor has unusually few: no resistance in the superconducting parts, little thermal agitation at a few kelvin, and a response tied to a fundamental constant.",
        "That habit suited a different problem in the early 1980s. Testing whether a circuit obeys quantum mechanics is at bottom a noise problem, because stray interference can imitate the quantum signal, and a lab used to hunting down spurious noise in SQUIDs had the right instincts.",
        "Berkeley Lab lists the uses of SQUIDs that Clarke pioneered or exploited: nuclear magnetic resonance at ultralow frequencies, geophysics, non-destructive testing of materials, biosensors, dark-matter detection and reading out qubits. In the Nobel interview Clarke mentions searching for minerals and low-field MRI as applications he worked on. Several of these are taken up below, after a look at how a SQUID works.",
      ],
    },
    {
      heading: "How a SQUID turns flux into voltage",
      paras: [
        "A dc SQUID is a superconducting ring interrupted by two Josephson junctions. A bias current enters on one side, splits between the two junctions and recombines on the other. Because the superconducting electrons share a single quantum phase around the ring, the two paths interfere, much as light does through two slits. Magnetic flux through the ring shifts the relative phase of the two paths, and the maximum current the pair of junctions can carry without a voltage rises and falls as the flux changes.",
        "The pattern repeats every time the flux through the ring changes by one flux quantum, Φ₀ = h/2e. The 2e is there because the charge carriers are Cooper pairs, two electrons bound together. If the SQUID is biased just above its critical current, the voltage across it oscillates with applied flux with the same period. A small change in flux near the steepest part of that curve gives a measurable change in voltage.",
        "In practice nobody reads the raw curve. The SQUID sits in a flux-locked loop: electronics feed back a compensating flux that holds the SQUID at a fixed working point, and the feedback current becomes the output. This makes the response linear over many flux quanta. The 2004 MRI system described below used this mode with 2 MHz modulation. A superconducting flux transformer, a larger pickup coil wired to a small input coil on the SQUID, collects flux from a bigger area and concentrates it onto the device.",
        "Sensitivity is quoted as flux noise per square root of bandwidth, in units of Φ₀. A noise of 7 micro-flux-quanta per √Hz, the figure reported for the SQUID in the PNAS MRI paper, means that in a one-hertz bandwidth the rms noise is seven millionths of the flux quantum. The worked example puts that into ordinary units.",
      ],
      worked: {
        title: "The flux quantum, and what 7 µΦ₀/√Hz means in tesla",
        steps: [
          "Planck’s constant h = 6.626 × 10⁻³⁴ J·s and the electron charge e = 1.602 × 10⁻¹⁹ C. So Φ₀ = h/2e = 6.626 × 10⁻³⁴ / (3.204 × 10⁻¹⁹) ≈ 2.068 × 10⁻¹⁵ weber.",
          "Flux is field times area. One flux quantum through a 1 mm × 1 mm loop corresponds to a field of 2.068 × 10⁻¹⁵ / 10⁻⁶ ≈ 2.07 × 10⁻⁹ T, about 2 nanotesla. Through 1 cm², it is about 21 picotesla.",
          "The PNAS paper quotes SQUID flux noise of 7 µΦ₀/√Hz. In webers that is 7 × 10⁻⁶ × 2.068 × 10⁻¹⁵ ≈ 1.45 × 10⁻²⁰ Wb/√Hz.",
          "The same paper converts this to 1.6 fT/√Hz at its gradiometer pickup coil. Dividing flux noise by field noise gives an effective collecting area of 1.45 × 10⁻²⁰ / 1.6 × 10⁻¹⁵ ≈ 9 × 10⁻⁶ m², about 9 mm². The physical pickup loop, 65 mm across, has an area near 3,300 mm², so the flux transformer delivers only a small fraction of the captured flux to the SQUID. That loss is a normal design trade-off.",
          "For scale, a typical textbook value for the Earth’s field is about 50 µT. A field noise of 1.6 fT/√Hz is roughly 3 × 10¹⁰ times smaller.",
        ],
      },
    },
    {
      heading: "Designing the quietest SQUID: the 1977 noise analysis",
      paras: [
        "Anyone designing a dc SQUID faces the same questions: how large should the loop inductance be, how big a critical current should the junctions have, how much shunt resistance should be added? The 1977 paper by Claudia Tesche and Clarke in the Journal of Low Temperature Physics answered these questions with a detailed simulation of a SQUID made of two resistively shunted junctions, including the Johnson noise generated in the shunt resistors.",
        "Two results became standard design guidance. First, resolution is best when the dimensionless parameter β = 2LI₀/Φ₀ is about 1, where L is the loop inductance and I₀ the critical current of each junction. Second, when thermal noise in the shunts dominates, the energy resolution per unit bandwidth is roughly 4k_BT√(LC), with C the junction capacitance, provided the shunt resistance is chosen near its optimum. Smaller, lower-capacitance junctions and lower temperatures therefore give a quieter SQUID. The paper also compared its prediction with an existing device by Clarke, Goubau and Ketchen, calculating a flux resolution of about 1.6 × 10⁻⁵ Φ₀/√Hz, roughly half the measured value.",
        "Energy resolution is a useful figure because it lets SQUIDs of different sizes be compared on one scale and set against the quantum limit. The abstract notes that when shot noise in the junctions rather than thermal noise in the shunts takes over, the energy resolution at β = 1 approaches about h/2 per hertz, which is the order of the fundamental floor. That connection between practical sensors and quantum limits recurs throughout Clarke’s later work, from MRI detectors to axion amplifiers.",
      ],
      worked: {
        title: "Sizing a dc SQUID with the Tesche–Clarke rules (illustrative numbers)",
        steps: [
          "Pick a loop inductance L = 100 pH (1 × 10⁻¹⁰ H), a common order of magnitude for thin-film SQUIDs. These values are for illustration only.",
          "Set β = 2LI₀/Φ₀ = 1. Then I₀ = Φ₀/(2L) = 2.068 × 10⁻¹⁵ / (2 × 10⁻¹⁰) ≈ 1.03 × 10⁻⁵ A, about 10 µA per junction.",
          "Take a junction capacitance C = 0.5 pF and operate in liquid helium at T = 4.2 K. Then √(LC) = √(10⁻¹⁰ × 5 × 10⁻¹³) ≈ 7.07 × 10⁻¹² s.",
          "Energy resolution ≈ 4k_BT√(LC) = 4 × 1.381 × 10⁻²³ × 4.2 × 7.07 × 10⁻¹² ≈ 1.6 × 10⁻³³ J/Hz.",
          "Compare with Planck’s constant: 1.6 × 10⁻³³ / 6.626 × 10⁻³⁴ ≈ 2.5, so this SQUID would sit at about 2.5h per hertz, or roughly five times the h/2 floor mentioned in the paper.",
        ],
      },
    },
    {
      heading: "Leggett’s question comes to Berkeley",
      paras: [
        "In 1978 the theorist Anthony Leggett proposed that superconducting circuits at millikelvin temperatures were the natural place to look for quantum tunnelling of a macroscopic variable, and in 1981 he and Amir Caldeira calculated how coupling to a lossy environment should suppress such tunnelling. In the Nobel interview Clarke paraphrases the question as whether a circuit the size of a thumb could still obey quantum mechanics, and he says most people expected the answer to be no.",
        "Other groups tried first: the Nobel scientific background lists Voss and Webb and Jackel and colleagues in 1981, and Washburn and colleagues in 1985. Their escape rates levelled off at low temperature, as tunnelling predicts, but the background notes that excess noise hotter than the thermometer reading can cause the same levelling. The data were suggestive, not decisive.",
        "Clarke’s group had two assets. One was the noise expertise described above. The other was people. In the interview Clarke recalls that John Martinis, a Berkeley undergraduate, stayed on as a graduate student in 1980 to work with him, and that Michel Devoret came from France as a postdoc a couple of years later; the 1985 tunnelling paper lists Devoret as on leave from CEN Saclay, and UC Berkeley’s announcement says the same. Daniel Esteve, also from Saclay, joined them on the 1984 paper. Clarke describes the combination as extraordinary and credits each person’s distinct strengths.",
        "The strategy was to remove the ambiguity that had dogged earlier work. Every parameter the quantum prediction needed would be measured on the same junction in the classical, thermal regime, using the 1984 resonant-activation method. Only then would the sample be cooled further, so that the low-temperature escape rate could be compared with a prediction containing no free parameters. The profiles of Devoret and Martinis on this site cover the filtering and the washboard picture; the next two sections use the junction numbers from the 1985 letters.",
      ],
    },
    {
      heading: "Two junctions on a chip: the numbers behind October 1985",
      paras: [
        "The energy-quantisation letter by Martinis, Devoret and Clarke (received 14 June 1985, published 7 October) reports data from two tunnel junctions of quite different size. The larger, 80 × 10 µm², had a critical current of 30.572 µA and a capacitance of 47.0 pF and was measured at 28 mK with 2.0 GHz microwaves. The smaller, 10 × 10 µm², had a critical current of 9.489 µA and a capacitance of 6.35 pF; for it the paper reports an escape rate that did not change between 18 and 25 mK and microwave spectroscopy at 3.7, 4.1 and 4.5 GHz.",
        "The precision of the critical currents, to a few parts in ten thousand, is the point. The quantum escape rate depends exponentially on the barrier height, and the barrier depends steeply on how close the bias is to the critical current, so a sloppy I₀ would make any comparison with theory meaningless. The tunnelling letter, published on 28 October, stresses that the parameters were found in situ and that the low-temperature rate matched the zero-temperature quantum prediction without adjustable parameters. Its abstract gives the junction’s quality factor as about 30.",
        "The most basic number for each junction is its plasma frequency, the frequency at which the phase oscillates at the bottom of a well in the tilted washboard. It is set by the critical current, which acts like a spring, and the capacitance, which acts like a mass. The group described its system as a kind of macroscopic nucleus, one with wires attached, and the plasma frequency sets the spacing of its lowest levels. The worked example computes it from the published values, and the table collects the results.",
      ],
      worked: {
        title: "Plasma frequency of the smaller 1985 junction",
        steps: [
          "Published values: I₀ = 9.489 µA and C = 6.35 pF (Phys. Rev. Lett. 55, 1543). Constants: e = 1.602 × 10⁻¹⁹ C, ħ = 1.055 × 10⁻³⁴ J·s.",
          "At zero bias, ω_p0 = √(2eI₀ / ħC) = √(2 × 1.602 × 10⁻¹⁹ × 9.489 × 10⁻⁶ / (1.055 × 10⁻³⁴ × 6.35 × 10⁻¹²)) ≈ 6.74 × 10¹⁰ rad/s, so f_p0 = ω_p0/2π ≈ 10.7 GHz.",
          "Biasing near I₀ softens the well. The standard approximation is f_p = f_p0 × (1 − x²)^(1/4), with x = I/I₀. At I = 9.40 µA, x = 0.9906 and 1 − x² ≈ 0.0187, so f_p ≈ 10.7 × 0.370 ≈ 3.96 GHz.",
          "That sits right in the 3.7 to 4.5 GHz range of microwave frequencies used on this junction, as it should if the microwaves were driving transitions between the lowest levels.",
          "Barrier height, from the cubic approximation: ΔU ≈ (4√2/3) × (I₀Φ₀/2π) × (1 − x)^(3/2). With I₀Φ₀/2π ≈ 3.12 × 10⁻²¹ J and (1 − x)^(3/2) ≈ 9.1 × 10⁻⁴, ΔU ≈ 5.3 × 10⁻²⁴ J, about 0.39 K in temperature units.",
          "Ratio ΔU/ħω_p ≈ 5.3 × 10⁻²⁴ / (1.055 × 10⁻³⁴ × 2.49 × 10¹⁰) ≈ 2.0. The paper quotes ΔU/ħω_p ≈ 2 for this junction, so our bias of 9.40 µA reproduces its operating point. Only about two levels fit in the well.",
          "These are our calculations from the published parameters using textbook formulas that ignore damping; they are checks on consistency, not new measurements.",
        ],
      },
      table: {
        caption: "The two junctions in Martinis, Devoret and Clarke, Phys. Rev. Lett. 55, 1543 (1985): published values, with zero-bias plasma frequency calculated by us from I₀ and C",
        head: ["Quantity", "Larger junction", "Smaller junction"],
        rows: [
          ["Area (published)", "80 × 10 µm²", "10 × 10 µm²"],
          ["Critical current I₀ (published)", "30.572 ± 0.017 µA", "9.489 ± 0.007 µA"],
          ["Capacitance C (published)", "47.0 ± 3.0 pF", "6.35 ± 0.4 pF"],
          ["Damping (published)", "Q ≈ 80", "Q = 30 ± 15"],
          ["Barrier ratio ΔU/ħω_p (published)", "About 6", "About 2"],
          ["Microwaves used (published)", "2.0 GHz at 28 mK", "3.7, 4.1 and 4.5 GHz"],
          ["Zero-bias plasma frequency (calculated)", "About 7.1 GHz", "About 10.7 GHz"],
        ],
      },
    },
    {
      heading: "Heat versus tunnelling: finding the crossover",
      paras: [
        "A trapped phase can leave its well in two ways. Thermal activation needs a random kick of energy at least as large as the barrier, so its rate carries a factor exp(−ΔU/k_BT) and falls steeply as the sample cools. Quantum tunnelling needs no energy from outside; for a weakly damped junction its rate carries a factor close to exp(−7.2ΔU/ħω_p), which does not depend on temperature at all. Whichever exponent is smaller wins.",
        "Setting the two exponents equal gives a rough crossover temperature of ħω_p/(7.2k_B). The more careful textbook result for weak damping is ħω_p/(2πk_B), slightly higher because the prefactors also matter. Above the crossover the escape rate tracks the temperature; below it the rate flattens. Damping lowers the crossover a little further, which is one reason the Berkeley analysis had to include the measured quality factor.",
        "This is also why the experiment was hard. For gigahertz plasma frequencies the crossover lands at a few tens of millikelvin, so the junction must sit in a dilution refrigerator, and any electrical noise that heats the phase above the refrigerator temperature will fake a flat curve. In his Nobel interview Clarke puts the working temperature at around 20 millikelvin, consistent with the 18 to 25 mK range in the paper.",
      ],
      worked: {
        title: "Crossover temperature for the smaller junction at 9.40 µA bias",
        steps: [
          "From the previous example: f_p ≈ 3.96 GHz and ΔU ≈ 0.39 K × k_B.",
          "ħω_p/k_B = h·f_p/k_B = 6.626 × 10⁻³⁴ × 3.96 × 10⁹ / 1.381 × 10⁻²³ ≈ 0.19 K.",
          "Weak-damping crossover: T_cr ≈ ħω_p/(2πk_B) ≈ 0.19 / 6.28 ≈ 30 mK. The cruder equal-exponent estimate, ħω_p/(7.2k_B), gives about 26 mK.",
          "Tunnelling exponent: 7.2 × ΔU/ħω_p ≈ 7.2 × 2.04 ≈ 14.7, the same at every temperature.",
          "Thermal exponent ΔU/k_BT at 40 mK: 0.387/0.040 ≈ 9.7, smaller than 14.7, so heat dominates. At 18 mK: 0.387/0.018 ≈ 21.5, larger than 14.7, so tunnelling dominates by roughly e^(21.5 − 14.7) ≈ e^6.8, nearly a factor of a thousand in the exponential factor.",
          "The paper’s temperature-independent escape rate between 18 and 25 mK lies below our estimated 26 to 30 mK crossover, which is what a tunnelling interpretation requires. Prefactors and damping shift these numbers somewhat, so this is a sanity check, not the paper’s analysis.",
        ],
      },
    },
    {
      heading: "What 1985 showed, and what it left for others",
      paras: [
        "The two letters established that one collective coordinate of a circuit, the phase difference across a junction, behaves like a quantum particle: it tunnels, and it occupies discrete energy levels whose spacings match a calculation using parameters measured in the classical regime. The Nobel Committee’s motivation, “for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit”, names exactly those two findings. A 1988 review in Science by Clarke, Andrew Cleland, Devoret, Esteve and Martinis drew the results together.",
        "The experiments did not show coherent control. Escape is destructive: once the junction switches to the voltage state, it dissipates energy and the quantum state is lost. The Nobel scientific background marks the next steps. In 1999 Nakamura, Pashkin and Tsai at NEC saw coherent oscillations in a Cooper-pair box that lasted only about 3 ns. Later came phase qubits read out by the very tunnelling process studied in 1985, circuit quantum electrodynamics, which coupled qubits to microwave resonators, and the transmon of 2007, designed to be insensitive to charge noise.",
        "The comparison with theory also depended on a measured environment. Caldeira and Leggett had shown that damping suppresses tunnelling, so the Berkeley prediction included the junction’s measured quality factor. The agreement therefore concerned a quantum variable coupled to a characterised dissipative bath, which is the realistic situation for every superconducting qubit since.",
      ],
      table: {
        caption: "Selected papers with Clarke as author, with dates from the journal or bibliographic pages we opened",
        head: ["Year", "Paper and venue", "What it reported"],
        rows: [
          ["1966", "Clarke, Philosophical Magazine 13, 115–127", "SLUG voltmeter, sensitivity about 10⁻¹⁴ V at a 1 s time constant"],
          ["1977", "Tesche and Clarke, J. Low Temp. Phys. 29, 301–331", "dc SQUID noise; best resolution near β = 1; energy resolution about 4k_BT√(LC)"],
          ["1985", "Martinis, Devoret, Clarke, Phys. Rev. Lett. 55, 1543 (7 October)", "Discrete energy levels of the junction phase"],
          ["1985", "Devoret, Martinis, Clarke, Phys. Rev. Lett. 55, 1908 (28 October)", "Low-temperature escape rate matches macroscopic tunnelling, no free parameters"],
          ["2004", "McDermott and others, PNAS 101, 7857–7861", "SQUID-detected MRI at 132 µT with about 1 mm resolution"],
          ["2010", "Asztalos and others (ADMX), Phys. Rev. Lett. 104, 041301", "Axion search with a SQUID first-stage amplifier; 3.3–3.53 µeV excluded"],
        ],
      },
    },
    {
      heading: "MRI at microtesla fields",
      paras: [
        "Conventional magnetic resonance needs a strong magnet for two reasons. The nuclear magnetisation that produces the signal grows with the field, and a coil detector picks up a voltage proportional to the rate of change of flux, so higher precession frequencies give larger signals. Clarke and the chemist Alexander Pines asked what happens if both reasons are removed. If the sample is first magnetised in a separate, stronger pulse, the signal no longer depends on the measurement field; and a SQUID responds to flux itself rather than its rate of change, so it is equally sensitive at kilohertz as at megahertz.",
        "The 2004 PNAS paper by Robert McDermott, SeungKyun Lee, Bennie ten Haken, Andreas Trabesinger, Pines and Clarke took the method to imaging. Samples were prepolarised in about 300 mT, the pulse was switched off in about 20 ms, and the protons then precessed in a measurement field of 132 µT at about 5.6 kHz. A second-order gradiometer fed a low-temperature niobium dc SQUID with 7 µΦ₀/√Hz noise; the whole system reached about 3 fT/√Hz, limited mainly by thermal noise in the copper of the polarising coil rather than by the SQUID.",
        "The low field has real advantages. Field inhomogeneity broadens resonance lines in proportion to the field, so at 132 µT a cheap, imperfect magnet still gives narrow lines, and modest gradients of 100 to 200 µT/m produced images with about 1 mm resolution of an oil phantom and a pepper. The authors also showed enhanced relaxation contrast, using a contrast agent in water.",
        "The paper is frank about limits. Images took minutes, from 3 to 7.5 minutes for the examples shown; only phantoms and a vegetable were imaged; the system needed liquid helium and a shielded room; and the authors wrote that low-field MRI “will never supplant” high-field scanners. They pointed instead to possible niches, such as combining MRI with magnetic source imaging of the brain, tumour screening and imaging of joints.",
      ],
      worked: {
        title: "Proton frequencies at 132 µT and 1.5 T, and why prepolarisation is needed",
        steps: [
          "The proton precesses at γ × B, with γ/2π ≈ 42.58 MHz per tesla.",
          "At 132 µT: 42.58 × 10⁶ × 132 × 10⁻⁶ ≈ 5,620 Hz, matching the 5.6 kHz in the PNAS paper.",
          "At 1.5 T, a common clinical field: 42.58 × 1.5 ≈ 63.9 MHz, matching the 64 MHz the paper cites. The ratio of fields is about 11,400.",
          "Equilibrium magnetisation is proportional to the field. Prepolarising at 300 mT rather than letting the spins align in 132 µT raises the magnetisation by 0.300 / 0.000132 ≈ 2,300 times.",
          "So the prepolarised signal starts about 1.5 / 0.3 = 5 times weaker than it would be at 1.5 T, not 11,400 times weaker. The SQUID’s frequency-independent response removes the remaining penalty that a pickup coil would suffer at 5.6 kHz.",
          "What is lost is time: the sample must be repolarised before each acquisition, which is one reason the published images took several minutes.",
        ],
      },
    },
    {
      heading: "Listening for axions with a SQUID amplifier",
      paras: [
        "Axions are hypothetical light particles that could make up dark matter. The ADMX experiment looks for them in a cold microwave cavity inside a strong magnetic field: if axions are present, a tiny fraction would convert into photons at a frequency set by the axion mass, and the cavity, tuned slowly across frequencies, would ring very faintly when it matched. The signal is so weak that the search speed is limited by the noise temperature of the first amplifier.",
        "Ordinary SQUIDs lose gain at hundreds of megahertz, because the input coil and the SQUID washer couple parasitically. UC Berkeley’s announcement of Clarke’s prize says that for ADMX he developed a low-noise SQUID-based amplifier, and the 2010 ADMX paper, on which Clarke is the final author, describes the microstrip design: the input coil is turned into a resonant microstrip line, giving about 10 dB of gain across the scanned range. The paper reports that at the lowest temperatures such amplifiers reached noise temperatures of 47 ± 5 mK near 684 and 702 MHz, about 1.4 times the quantum limit of 33 mK.",
        "In the 2010 search itself the cavity and SQUID ran at about 2 K, cooled by pumped liquid helium, in a 7.6 T field, so the amplifier’s noise during the run was comparable to earlier runs rather than near the quantum limit. The bibliographic record describes it as the first such search with a SQUID as the first-stage amplifier, in place of a transistor amplifier, and it excluded realistic axion models for masses between 3.3 and 3.53 µeV at 90 per cent confidence, assuming a local dark-matter density of 0.45 GeV per cubic centimetre. The authors presented it as groundwork for a search with near-quantum-limited SQUID amplifiers at lower temperature.",
        "Berkeley Lab and UC Berkeley both note that amplifiers of this kind went on to be used for reading out superconducting qubits, so the line from Clarke’s amplifier work to quantum computing is direct as well as conceptual.",
      ],
      worked: {
        title: "Quantum-limited noise at 693 MHz and the axion search frequency",
        steps: [
          "A phase-insensitive amplifier must add noise; the standard quantum-limited noise temperature is T_Q = h·f/k_B.",
          "Midway between 684 and 702 MHz, f ≈ 693 MHz: T_Q = 6.626 × 10⁻³⁴ × 6.93 × 10⁸ / 1.381 × 10⁻²³ ≈ 0.0333 K, about 33 mK, matching the figure in the paper.",
          "The measured 47 mK is 47/33 ≈ 1.4 times that limit.",
          "Axion mass to frequency: f = m·c²/h. For 3.3 µeV, f = 3.3 × 10⁻⁶ × 1.602 × 10⁻¹⁹ / 6.626 × 10⁻³⁴ ≈ 798 MHz; for 3.53 µeV, about 854 MHz. These are our conversions, placing the 2010 exclusion window between about 0.80 and 0.85 GHz.",
        ],
      },
    },
    {
      heading: "The Nobel Prize, and where the field stands",
      paras: [
        "The Royal Swedish Academy announced the prize on 7 October 2025, with one third each to Clarke, Devoret and Martinis. In the Nobel interview, recorded in Stockholm on 6 December 2025, Clarke notes that the call came at two in the morning on the 40th anniversary of the first 1985 letter. UC Berkeley quotes him calling the news the surprise of his life, saying the possibility had not occurred to the team in any way, and adding that although he led the group in principle, the contributions of Martinis and Devoret were overwhelming.",
        "By then he was a Professor Emeritus with a long list of honours. Berkeley Lab lists fellowship of the Royal Society, the American Physical Society, the American Association for the Advancement of Science and the Institute of Physics; membership of the National Academy of Sciences; the 1987 California Scientist of the Year award; the Fritz London Memorial Award; the Comstock Prize; a University of California Distinguished Teaching Award; and a place on the first Scientific American 50 list in 2002.",
        "The Nobel scientific background, written for the 2025 prize, lists what the artificial-atom idea has made possible beyond computing, including quantum optics with circuits, control of micromechanical resonators and a loophole-free Bell test run across a 30-metre-long cryostat. On the sensing side, the 2018 Department of Energy report quoted by Berkeley Lab says SQUIDs can detect fields 100 billion times smaller than a refrigerator magnet’s.",
        "The background also stresses what remained hard after 1985: coherence times that started at a few nanoseconds, readout that did not destroy the state, and sensitivity to charge noise. Those problems were largely addressed by other groups in the years that followed, using circuits whose quantum character the Berkeley experiments had established.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "The SLUG voltmeter",
      year: "1966",
      description:
        "As a Cambridge PhD student Clarke turned a blob of solder frozen onto a niobium wire into a superconducting galvanometer. The flux from a current in the wire changes the supercurrent the junction structure can carry, giving a voltmeter sensitive to about 10⁻¹⁴ volt at a one-second time constant. It showed that Josephson junctions could beat conventional electronics by orders of magnitude at low frequency.",
    },
    {
      title: "Theory and design of the low-noise dc SQUID",
      year: "1977",
      description:
        "With Claudia Tesche, Clarke simulated a dc SQUID with resistively shunted junctions and thermal noise, finding that resolution is best near β = 2LI₀/Φ₀ ≈ 1 and that energy resolution scales roughly as 4k_BT√(LC). These rules guided thin-film SQUID design for decades and linked practical sensitivity to the quantum limit.",
    },
    {
      title: "Macroscopic quantum tunnelling and energy levels in a circuit",
      year: "1985",
      description:
        "Clarke led the Berkeley group in which Devoret and Martinis measured junction parameters in place, then showed that the escape rate became temperature independent at low temperature and matched quantum theory with no adjustable parameters, and that microwaves revealed discrete energy levels. This is the work cited by the 2025 Nobel Prize.",
    },
    {
      title: "SQUID-detected MRI at microtesla fields",
      year: "2004",
      description:
        "With Alexander Pines, Clarke combined prepolarisation with an untuned SQUID detector to record magnetic resonance at microtesla fields. The 2004 PNAS paper produced images with about 1 mm resolution at 132 µT and a 5.6 kHz proton frequency, showing narrow lines with cheap magnets and enhanced relaxation contrast, while stating plainly that it would not replace high-field scanners.",
    },
    {
      title: "Microstrip SQUID amplifiers for dark-matter searches",
      year: "2010",
      description:
        "For the ADMX axion experiment Clarke’s group developed SQUID amplifiers with a resonant microstrip input that work at hundreds of megahertz. They reached about 1.4 times the quantum-limited noise temperature in tests, and the 2010 search used one as its first-stage amplifier. Such amplifiers were later used to read out superconducting qubits.",
    },
  ],
  honors: [
    { year: "1987", name: "California Scientist of the Year" },
    { year: "2002", name: "Named to the first Scientific American 50 list" },
    { year: "2023", name: "Honorary Fellow, Darwin College, Cambridge" },
    { year: "2025", name: "Nobel Prize in Physics (one third), with Michel H. Devoret and John M. Martinis" },
  ],
  publications: [
    {
      title: "A superconducting galvanometer employing Josephson tunnelling",
      year: "1966",
      venue: "Philosophical Magazine 13, 115–127",
      url: "https://scilit.com/publications/9b1721f3773187a19bfdf0de0540cbbd",
    },
    {
      title: "dc SQUID: Noise and optimization (with C. D. Tesche)",
      year: "1977",
      venue: "Journal of Low Temperature Physics 29, 301–331",
      url: "https://link.springer.com/doi/10.1007/BF00655097",
    },
    {
      title: "Energy-Level Quantization in the Zero-Voltage State of a Current-Biased Josephson Junction (Martinis, Devoret, Clarke)",
      year: "1985",
      venue: "Physical Review Letters 55, 1543",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1543",
    },
    {
      title: "Measurements of Macroscopic Quantum Tunneling out of the Zero-Voltage State of a Current-Biased Josephson Junction (Devoret, Martinis, Clarke)",
      year: "1985",
      venue: "Physical Review Letters 55, 1908",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1908",
    },
    {
      title: "Microtesla MRI with a superconducting quantum interference device",
      year: "2004",
      venue: "Proceedings of the National Academy of Sciences 101, 7857–7861",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC419521/",
    },
    {
      title: "SQUID-Based Microwave Cavity Search for Dark-Matter Axions (ADMX collaboration)",
      year: "2010",
      venue: "Physical Review Letters 104, 041301",
      url: "https://ui.adsabs.harvard.edu/abs/2010PhRvL.104d1301A",
    },
  ],
  legacy: [
    "The 1985 experiments supplied the evidence that a deliberately engineered circuit can be treated as an artificial atom, with a quantum variable that tunnels and an energy ladder that microwaves can address. Every superconducting qubit, from the early phase qubits to transmons, builds on that premise. Clarke’s part was to set the question inside a group that knew how to make noise measurements trustworthy, and to let two exceptional younger physicists run with it.",
    "His larger body of work is about measurement itself. The SLUG, the Tesche–Clarke noise analysis and decades of SQUID refinements made superconducting sensors routine tools for anyone needing to detect tiny magnetic flux, and they gave experimenters a way to state a sensor’s performance against the quantum limit. Berkeley Lab’s list of the uses he pioneered or exploited, from geophysics and materials testing to biosensors, shows how far the devices travelled from the cryostat where they began.",
    "Several of his applications opened lines of research that others continue: ultra-low-field NMR and MRI with SQUID detectors, and SQUID-based microwave amplifiers for axion searches. The amplifier work is a good example of how instruments travel. Designed to hear a hypothetical particle, low-noise superconducting amplifiers became part of the readout chain for superconducting qubits.",
  ],
  misconceptions: [
    {
      myth: "Clarke invented the SQUID.",
      fact: "The Nobel scientific background records a SQUID magnetometer developed at Ford Research Laboratories in 1964. Clarke’s early device was the SLUG, a related solder-blob galvanometer from his Cambridge PhD, and his lasting contribution was to the theory, design and applications of SQUIDs, as Cambridge’s announcement describes it.",
    },
    {
      myth: "The 2025 Nobel Prize was awarded for SQUIDs.",
      fact: "The motivation is the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit, the 1984–1985 Berkeley experiments. The sensor work is part of why Clarke’s lab could do those experiments, but it is not what the prize cites.",
    },
    {
      myth: "The 1985 experiments built a working qubit.",
      fact: "They showed tunnelling and discrete levels, but each measurement ended with the junction switching to a dissipative voltage state. Coherent control of a superconducting circuit came later; the Nobel background cites a 1999 NEC experiment whose oscillations lasted about 3 ns.",
    },
    {
      myth: "SQUID-based low-field MRI was meant to replace hospital scanners.",
      fact: "The 2004 PNAS authors wrote that it would never supplant high-field MRI. They imaged phantoms and a pepper over several minutes and suggested possible niche uses, such as combining MRI with magnetic source imaging of the brain.",
    },
  ],
  faq: [
    {
      q: "What did John Clarke win the Nobel Prize for?",
      a: "He shared the 2025 Nobel Prize in Physics, one third each, with Michel Devoret and John Martinis, “for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit”. The work was done in Clarke’s group at UC Berkeley and Lawrence Berkeley Laboratory in 1984 and 1985, when Devoret was a postdoc and Martinis a graduate student. They showed that the phase difference across a Josephson junction tunnels out of a trapped state and has discrete energy levels, matching quantum theory with parameters measured independently.",
    },
    {
      q: "What is a SQUID, in one paragraph?",
      a: "A superconducting quantum interference device is a superconducting loop containing one or two Josephson junctions. Because the superconducting electrons share one quantum phase, the loop’s electrical response repeats every time the magnetic flux through it changes by one flux quantum, h/2e, about 2.07 × 10⁻¹⁵ weber. Electronics lock the SQUID at a sensitive working point and report the flux. Good devices resolve a few millionths of a flux quantum in a one-hertz bandwidth, which makes them among the most sensitive magnetic sensors available.",
    },
    {
      q: "What was the SLUG?",
      a: "The Superconducting Low-inductance Undulatory Galvanometer was Clarke’s PhD-era instrument: a blob of solder frozen onto a niobium wire, forming Josephson contacts whose supercurrent depends on the flux from a current in the wire. In the Nobel interview Clarke credits fellow student Paul Wraight with the solder suggestion. His 1966 Philosophical Magazine paper reported a voltage sensitivity of about 10⁻¹⁴ volt with a one-second time constant.",
    },
    {
      q: "Why did the 1985 experiment need to be so cold?",
      a: "Quantum tunnelling only shows up once thermal escape over the barrier becomes rarer than tunnelling through it. For the smaller 1985 junction the plasma frequency at the operating bias was a few gigahertz, which puts the crossover near 30 mK by our estimate. The paper reports a temperature-independent escape rate between 18 and 25 mK, and Clarke recalls working at about 20 mK. Electrical noise from warmer parts of the apparatus had to be filtered out so it could not imitate the same flattening.",
    },
    {
      q: "How is Clarke’s work connected to quantum computers?",
      a: "Superconducting qubits are circuits whose energy levels are used as the 0 and 1 of a qubit, so they rely on the fact, established in 1985, that a circuit variable can be quantised and behave quantum mechanically. The Nobel background traces the line from those experiments to phase qubits, circuit quantum electrodynamics and the transmon. Separately, Berkeley Lab and UC Berkeley note that SQUID-based amplifiers of the kind Clarke developed for dark-matter searches were later used to read out superconducting qubits.",
    },
    {
      q: "What is ultra-low-field MRI and how good was it?",
      a: "It is magnetic resonance imaging at fields of microtesla rather than tesla. The sample is first magnetised in a stronger pulse, then precesses in a weak field and is detected with a SQUID, which is equally sensitive at low and high frequencies. In the 2004 PNAS paper, at 132 µT, Clarke’s team imaged phantoms and a pepper with about 1 mm resolution in 3 to 7.5 minutes. The authors saw it as a complement to hospital MRI, not a replacement.",
    },
    {
      q: "What did Clarke contribute to dark-matter searches?",
      a: "He developed SQUID amplifiers with a resonant microstrip input that work at hundreds of megahertz, for the ADMX axion experiment. In tests they reached 47 ± 5 mK noise temperature, about 1.4 times the quantum limit of 33 mK. The 2010 ADMX search, with Clarke as an author, used a SQUID as its first-stage amplifier at about 2 K and excluded realistic axion models between 3.3 and 3.53 µeV.",
    },
  ],
  famousQuote: {
    text: "This was an extraordinary combination of people.",
    source: "John Clarke on working with John Martinis and Michel Devoret, Nobel Prize interview, Stockholm, 6 December 2025",
  },
  related: [
    { label: "SQUID", href: "/dictionary/squid" },
    { label: "Josephson junction", href: "/dictionary/josephson-junction" },
    { label: "Quantum tunnelling (dictionary)", href: "/dictionary/quantum-tunneling" },
    { label: "Quantum tunnelling (lesson)", href: "/learn/quantum-tunnelling" },
    { label: "Superconducting qubit", href: "/dictionary/superconducting-qubit" },
    { label: "Quantum magnetometer", href: "/dictionary/quantum-magnetometer" },
    { label: "Quantum sensing", href: "/dictionary/quantum-sensing" },
    { label: "Josephson parametric amplifier", href: "/dictionary/josephson-parametric-amplifier" },
    { label: "Dilution refrigerator", href: "/dictionary/dilution-refrigerator" },
    { label: "Flux noise", href: "/dictionary/flux-noise" },
  ],
  relatedPeople: ["michel-devoret", "john-martinis", "serge-haroche", "david-wineland"],
  reviewed: "December 2026",
  sources: [
    {
      title: "John Clarke, Nobel Prize in Physics 2025 (nobelprize.org)",
      url: "https://www.nobelprize.org/prizes/physics/2025/clarke/",
      note: "Laureate page: birth year 1942 and birthplace Cambridge, UK; affiliation UC Berkeley at the time of award; prize motivation; one-third share.",
    },
    {
      title: "Transcript from an interview with John Clarke (nobelprize.org, 6 December 2025)",
      url: "https://www.nobelprize.org/prizes/physics/2025/clarke/1929768-interview-transcript/",
      note: "Solder-blob SLUG and Paul Wraight’s suggestion; Martinis from 1980 and Devoret later; working temperature about 20 mK; paper dates 7 and 28 October 1985; the 2 a.m. call; the quoted line about the team.",
    },
    {
      title: "Scientific background to the Nobel Prize in Physics 2025 (Royal Swedish Academy of Sciences, PDF)",
      url: "https://www.kva.se/app/uploads/2025/10/nobel-physics-2025-scientific-background_ed8rhfgb03.pdf",
      note: "Clarke at Berkeley from 1969 on magnetometry and bolometry; 1964 Ford SQUID; Leggett 1978 and Caldeira–Leggett 1981; earlier experiments and the excess-noise problem; later developments (1999 NEC, transmon); reference list.",
    },
    {
      title: "Former Berkeley Lab scientist John Clarke wins 2025 Nobel Prize in Physics (Berkeley Lab News Center)",
      url: "https://newscenter.lbl.gov/2025/10/07/former-berkeley-lab-scientist-john-clarke-wins-2025-nobel-prize-in-physics/",
      note: "Joined Berkeley Lab 1969, retired 2010 as faculty senior scientist; SQUID applications; fellowships, NAS, 1987 California Scientist of the Year, Fritz London and Comstock awards, Scientific American 50 (2002); 17th lab-associated prize.",
    },
    {
      title: "Cambridge alumnus awarded 2025 Nobel Prize in Physics (University of Cambridge)",
      url: "https://www.cam.ac.uk/research/news/cambridge-alumnus-awarded-2025-nobel-prize-in-physics",
      note: "Perse School scholarship, Natural Sciences at Christ’s, PhD 1968 at the Cavendish, ScD 2003, fellowships (Christ’s 1972, Clare Hall 1989, Churchill 1998, Darwin honorary 2023), 126th Cambridge laureate.",
    },
    {
      title: "John Clarke, UC Berkeley emeritus professor, awarded 2025 Nobel Prize in Physics (UC Berkeley College of Letters and Science)",
      url: "https://ls.berkeley.edu/node/1938",
      note: "On the Berkeley faculty since 1969; Honorary Fellow of Christ’s; Devoret from CEN Saclay; the ‘macroscopic nucleus’ description; the low-noise SQUID amplifier for ADMX later used for qubit readout; Clarke’s quoted reactions.",
    },
    {
      title: "Alumnus Professor John Clarke receives Nobel Prize in Physics (Darwin College, Cambridge)",
      url: "https://www.darwin.cam.ac.uk/news/alumnus-professor-john-clarke-receives-nobel-prize-in-physics/",
      note: "Joined Darwin in 1965 among its first PhD students; thesis on the Josephson effect; SLUG; Honorary Fellow 2023; his remark about Fellows outnumbering students.",
    },
    {
      title: "Devoret, Martinis and Clarke, Phys. Rev. Lett. 55, 1908 (1985), abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1908",
      note: "Received 26 July, published 28 October 1985; Q about 30; in-situ parameters; temperature-independent escape matching tunnelling theory with no adjustable parameters; Devoret on leave from CEN Saclay.",
    },
    {
      title: "Martinis, Devoret and Clarke, Phys. Rev. Lett. 55, 1543 (1985), abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1543",
      note: "Received 14 June, published 7 October 1985; first observation of discrete levels of the junction phase, in agreement with a calculation using classically measured parameters.",
    },
    {
      title: "Full text of Phys. Rev. Lett. 55, 1543 (1985), course copy hosted by the University of Maryland physics department",
      url: "https://www.physics.umd.edu/courses/Phys798C/AnlageFall25/Martinis-1985-Energy-Level%20Quantization%20in%20the.pdf",
      note: "Junction areas, critical currents, capacitances and quality factors; 28 mK and 2.0 GHz for the larger junction; 18 to 25 mK and 3.7 to 4.5 GHz for the smaller; barrier ratios of about 6 and 2.",
    },
    {
      title: "Clarke, A superconducting galvanometer employing Josephson tunnelling, Philosophical Magazine 13 (1966), Scilit record",
      url: "https://scilit.com/publications/9b1721f3773187a19bfdf0de0540cbbd",
      note: "Volume, pages and year; abstract reporting 10⁻¹⁴ V sensitivity at a 1 s time constant and a new method for double-junction specimens.",
    },
    {
      title: "Tesche and Clarke, dc SQUID: Noise and optimization, J. Low Temp. Phys. 29 (1977), Springer page",
      url: "https://link.springer.com/doi/10.1007/BF00655097",
      note: "Authors and reference; abstract results: optimum near β = 1, energy resolution about 4k_BT√(LC), about h/2 in the shot-noise case, 1.6 × 10⁻⁵ Φ₀/√Hz calculated for an existing SQUID.",
    },
    {
      title: "McDermott and others, Microtesla MRI with a superconducting quantum interference device, PNAS 101 (2004), PubMed Central",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC419521/",
      note: "132 µT field, 5.6 kHz, 300 mT prepolarisation, 7 µΦ₀/√Hz and 1.6 fT/√Hz, system noise about 3 fT/√Hz, gradients, 1 mm resolution, imaging times and the authors’ stated limits.",
    },
    {
      title: "ADMX collaboration, A SQUID-based microwave cavity search for dark-matter axions (arXiv:0910.5914, PDF)",
      url: "https://arxiv.org/pdf/0910.5914",
      note: "Author list including J. Clarke; microstrip SQUID amplifier; 47 ± 5 mK versus 33 mK quantum limit near 684 and 702 MHz; 7.6 T, about 2 K; exclusion of 3.3 to 3.53 µeV; 0.45 GeV/cm³.",
    },
    {
      title: "SQUID-Based Microwave Cavity Search for Dark-Matter Axions, Phys. Rev. Lett. 104, 041301 (2010), NASA ADS record",
      url: "https://ui.adsabs.harvard.edu/abs/2010PhRvL.104d1301A",
      note: "Journal reference and January 2010 date; abstract describing the first such search with a SQUID first-stage amplifier replacing a transistor amplifier.",
    },
  ],
};
