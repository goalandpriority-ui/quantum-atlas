import type { Person } from "../people";

export const person: Person = {
  slug: "john-martinis",
  name: "John M. Martinis",
  born: "1958",
  nationality: "United States (nationality not stated on the pages we opened; all affiliations are in the US)",
  field: "Experimental physics: superconducting circuits and quantum computing hardware",
  affiliations: [
    "University of California, Berkeley (BS and PhD)",
    "National Institute of Standards and Technology (NIST)",
    "University of California, Santa Barbara",
    "Google Quantum AI",
    "Silicon Quantum Computing",
    "Qolab",
  ],
  era: "experiments",
  shortBio:
    "Experimental physicist who, as a Berkeley PhD student, helped show quantum tunnelling and quantised energy in an electric circuit, then led superconducting qubit work at UCSB and Google.",
  whyTheyMatter:
    "Martinis connects two moments that are forty years apart. In 1984 and 1985, as a doctoral student in John Clarke’s Berkeley group working with Michel Devoret, he helped prove that a whole superconducting circuit, holding billions of paired electrons, can tunnel through an energy barrier and absorb energy only in fixed steps. That result earned the three of them the 2025 Nobel Prize in Physics. Martinis then spent most of his career turning those quantised levels into qubits: the phase qubit, better materials and couplers at UC Santa Barbara, gate fidelities at the surface-code threshold in 2014, and Google’s 53-qubit Sycamore experiment in 2019, whose claim of outrunning a supercomputer IBM and later researchers challenged. His career shows how a basic physics test became a hardware platform.",
  life: [
    { year: "1958", event: "Born, according to the Nobel Prize facts page (which does not give a birthplace)." },
    { year: "1984", event: "With Devoret, Esteve and Clarke, reports resonant activation of a current-biased Josephson junction by microwaves (Physical Review Letters 53, 1260), a calibration method central to the later tests." },
    { year: "1985", event: "First author of the Physical Review Letters paper on energy-level quantisation in the zero-voltage state of a current-biased Josephson junction (volume 55, page 1543)." },
    { year: "1985", event: "Co-author, with Devoret and Clarke, of the Physical Review Letters report on macroscopic quantum tunnelling out of the zero-voltage state, published 28 October 1985." },
    { year: "1987", event: "Completes his PhD in physics at UC Berkeley under John Clarke; the long Physical Review B paper on the experiments appears on 1 April 1987." },
    { year: "1988", event: "Co-author of a Science review of the Berkeley results on the phase difference of a Josephson junction as a quantum variable." },
    { year: "2002", event: "With S. Nam, J. Aumentado and C. Urbina, reports Rabi oscillations in a large current-biased Josephson junction used as a qubit; UCSB says his research has centred on superconducting qubits since 2002." },
    { year: "2004", event: "Joins the physics faculty at UC Santa Barbara, later holding the Susan and Bruce Worster Chair in Experimental Physics." },
    { year: "2010", event: "Shares, with Andrew Cleland, the AAAS Breakthrough of the Year recognition from Science for showing quantum behaviour in a mechanical oscillator." },
    { year: "2013", event: "His UCSB group posts the Xmon qubit paper, reporting energy relaxation times of up to 44 microseconds." },
    { year: "2014", event: "Senior author of the Nature paper reporting 99.92% single-qubit and 99.4% two-qubit gate fidelity on a five-qubit chip; shares the Fritz London Memorial Prize with Devoret and Robert Schoelkopf." },
    { year: "2014", event: "Joins Google Quantum AI with his team to build a quantum computer." },
    { year: "2019", event: "Last author of the Nature paper on the 53-qubit Sycamore processor and its quantum supremacy claim (Nature 574, 505–510)." },
    { year: "2020", event: "Leaves Google and joins the Australian start-up Silicon Quantum Computing." },
    { year: "2022", event: "Co-founds Qolab and becomes its chief technology officer." },
    { year: "2025", event: "Awarded one third of the Nobel Prize in Physics, shared with John Clarke and Michel Devoret; the Nobel page lists his affiliations as UC Santa Barbara and Qolab, Los Angeles." },
  ],
  story: [
    {
      heading: "A graduate student in the Clarke group",
      paras: [
        "Martinis took both his bachelor’s degree and his doctorate in physics at the University of California, Berkeley, and his PhD, finished in 1987, was supervised by John Clarke. Clarke’s laboratory specialised in superconductors and Josephson junctions, and in the mid-1980s it had a postdoctoral researcher, Michel Devoret, who had taken his PhD in France, working alongside the students. The Nobel committee’s popular summary names exactly this group, Clarke as the professor, Devoret as the postdoc and Martinis as the doctoral student, as the team behind the experiments of 1984 and 1985.",
        "The question they took on was not new. Anthony Leggett had argued in 1978 that a superconducting circuit was a good place to look for quantum tunnelling of a large, collective variable, and in 1981 Caldeira and Leggett worked out how friction from the circuit’s surroundings should slow that tunnelling. The difficulty, which the Nobel scientific background spells out, was that a junction which escapes from its zero-voltage state for quantum reasons looks, in the raw data, much like one that is shaken out of that state by heat or stray electrical noise.",
        "So the Berkeley group set itself a stricter standard. Every parameter that enters the quantum prediction would be measured on the same junction, in the same cryostat, by a method that did not assume the answer. Only then would they cool the sample further and compare the measured escape rate with a prediction that had nothing left to adjust. That plan shaped Martinis’s whole approach to experiments: calibrate the device independently, list the noise sources, and remove them one at a time before claiming anything.",
        "The papers that came out of this period carry his name in different positions. He is first author on the 1985 letter about quantised energy levels and second author on the 1985 letter about tunnelling, and he is first author on the 1987 Physical Review B paper that set out the full analysis. That paper, received in August 1986, is the document a reader should go to for the method.",
      ],
    },
    {
      heading: "Building an experiment that noise could not fool",
      paras: [
        "The device itself was simple to describe. A Josephson junction is two pieces of superconductor separated by a very thin insulating layer. Paired electrons, called Cooper pairs, can cross the insulator without resistance, so a small current can flow with zero voltage across the junction. Above a critical current the junction switches suddenly to a state with a voltage. The Nobel summary says the chip carrying the circuit was about one centimetre across and that the current involved billions of Cooper pairs moving together, described by one shared quantum variable: the phase difference across the junction.",
        "The measurement was a timing game. The team set a bias current a little below the critical value and recorded how long the junction stayed at zero voltage before it jumped to the voltage state. Because the jump is random, they repeated it many times and built up a distribution of escape times, from which an escape rate follows. At high temperature the junction escapes by being thermally kicked over the barrier, and the rate falls as the sample cools. The quantum signature is that the rate stops falling: below a crossover temperature it flattens out, because tunnelling through the barrier does not need heat.",
        "A flat curve can also mean that something else is heating the junction. The Nobel scientific background stresses this point: excess noise, such as microwave radiation leaking down the wires, produces the same flattening. The Berkeley group fought it with heavy filtering. According to that background, the measurement lines were damped by more than 200 decibels between 0.1 and 12 gigahertz, using filters packed with copper powder, which absorbs microwaves while letting slow signals through.",
        "They also ran a control experiment that the 1987 paper describes. A magnetic field lowered the junction’s critical current, which pushed its crossover temperature down so that it should behave classically even at the lowest temperatures. That junction kept following the thermal prediction as it cooled. If stray noise had been flattening the curve, it would have flattened this one too. It did not, which told the team the flattening in the quantum case was real. The junction they analysed was underdamped, with a quality factor of about 30, so friction was weak enough for tunnelling to show clearly while still being measured and included in the theory.",
      ],
    },
    {
      heading: "Tunnelling of a whole circuit: the washboard picture",
      paras: [
        "The physics can be pictured with a marble on a corrugated surface. The phase difference across the junction behaves like the position of a particle; the junction capacitance plays the role of its mass; and the potential energy looks like a washboard, a row of dips tilted downhill. The bias current sets the tilt. With small current the dips are deep and the marble sits in one of them, which corresponds to zero voltage. As the current approaches the critical value the tilt grows, the dips become shallow, and the marble can leave. Once it rolls, the phase keeps changing in time, and a changing phase means a voltage appears.",
        "In classical physics the marble leaves only if it gets enough energy to climb over the lip of its dip. In quantum mechanics it can also pass through the lip without that energy. The rate of this tunnelling depends exponentially on the ratio of the barrier height to the energy of the small oscillations inside the dip, called the plasma energy. That exponential is what makes the experiment so sensitive: a one per cent change in bias current can change the escape rate by many orders of magnitude, so the parameters must be known precisely before any comparison is meaningful.",
        "The worked example below uses round illustrative numbers, not the actual Berkeley junction, with standard textbook formulas for a current-biased junction near its critical current. It shows why the team needed in-place calibration and why the experiment had to run at a few hundredths of a kelvin.",
      ],
      worked: {
        title: "How sharply the tunnelling rate depends on the bias (illustrative junction)",
        steps: [
          "Take a junction with critical current I0 = 10 microamperes and capacitance C = 5 picofarads. These are illustrative values chosen for easy arithmetic.",
          "The small-oscillation (plasma) frequency at zero bias is f = (1/2π) × √(2e·I0 / (ħ·C)). With e = 1.602 × 10⁻¹⁹ C and ħ = 1.055 × 10⁻³⁴ J·s this gives about 12.4 GHz.",
          "Near the critical current the plasma frequency falls as (1 − x²)^(1/4), where x = I/I0. At x = 0.99 it is about 4.66 GHz; at x = 0.98 it is about 5.53 GHz.",
          "The barrier height is about (4√2/3) × (I0·Φ0/2π) × (1 − x)^(3/2), with Φ0 = h/2e. At x = 0.99 this is about 0.45 kelvin in temperature units; at x = 0.98 it is about 1.27 kelvin.",
          "Divide the barrier by the plasma energy ħω. At x = 0.99 the ratio is about 2.0, so roughly two quantised levels fit inside the dip. At x = 0.98 it is about 4.8.",
          "The low-damping tunnelling rate is approximately f × √(864π × ratio) × exp(−7.2 × ratio). At x = 0.99 this gives about 1.8 × 10⁵ escapes per second, a lifetime near 6 microseconds. At x = 0.98 it gives about 7 × 10⁻⁴ per second, a lifetime near 25 minutes.",
          "A two-percentage-point change in bias moves the lifetime from microseconds to minutes. A small error in I0 or C would wreck the comparison, which is why the Berkeley team measured both on the same junction first.",
          "The crossover temperature below which tunnelling beats thermal escape is roughly ħω/(2π·kB). At 4.66 GHz this is about 36 millikelvin, so the experiment needed a dilution refrigerator and very clean wiring.",
        ],
      },
    },
    {
      heading: "Counting the steps: energy quantisation by microwaves",
      paras: [
        "Tunnelling alone shows that the phase obeys quantum mechanics. The second half of the Nobel citation, energy quantisation, needed a separate measurement, and the 1985 letter on which Martinis is first author supplied it. If the phase variable is quantum, the dip in the washboard does not allow any energy; it holds a ladder of discrete levels, like the energy levels of an atom. Microwaves at a frequency matching the gap between two levels should lift the system to the upper level, and from there it tunnels out faster because the barrier it faces is thinner.",
        "The team shone microwaves of varying frequency down a weakly coupled line and watched the escape rate. At particular frequencies the rate jumped. According to the Nobel scientific background, they saw tunnelling from the first, second and third excited states, and the spacings agreed with a calculation that used only the parameters measured earlier in the thermal regime.",
        "The same microwave technique had a second use. In the 1984 resonant-activation letter the group drove the junction at its classical plasma frequency while it was still in the thermal regime, and the resonance told them the plasma frequency directly. That number, together with the bias dependence of the thermal escape rate, fixed the critical current and capacitance. The 1987 paper adds that most of the capacitance came from the junction itself while most of the damping came from the bias wiring, and it measured that damping independently instead of fitting it.",
      ],
      worked: {
        title: "Energy of one step at 2 GHz, and how many systems sit above it",
        steps: [
          "The Nobel background states that spectroscopy used 2 GHz microwaves and that the ratio kB·T / (h·f) was 0.29.",
          "Energy of one microwave photon: E = h·f = 6.626 × 10⁻³⁴ J·s × 2 × 10⁹ Hz ≈ 1.33 × 10⁻²⁴ J, or about 8.3 micro-electronvolts.",
          "Express it as a temperature: E / kB = 1.33 × 10⁻²⁴ / 1.381 × 10⁻²³ ≈ 0.096 K, about 96 millikelvin.",
          "If kB·T / (h·f) = 0.29, then T ≈ 0.29 × 96 mK ≈ 28 millikelvin. This is our back-calculation from the stated ratio.",
          "In thermal equilibrium the population of the next level up, relative to the lowest, is about exp(−h·f / kB·T) = exp(−1/0.29) ≈ 0.032, so a few per cent of the time the system starts one rung up.",
          "Because excited rungs tunnel much faster, even a few per cent population shows up strongly in the escape rate. This is why the background says the lower excited levels were significantly populated.",
          "For comparison, a qubit idling at 6.661 GHz, the median idle frequency in the Sycamore supplement, has h·f / kB ≈ 320 mK, so at 20 mK its excited-state population would be about exp(−16) ≈ 10⁻⁷. Raising the frequency is how later qubits made thermal excitation negligible.",
        ],
      },
      table: {
        caption: "The Berkeley papers behind the 2025 Nobel Prize, as listed in the Nobel scientific background and the journal pages",
        head: ["Year", "Journal reference", "Authors in order", "What it established"],
        rows: [
          ["1984", "Phys. Rev. Lett. 53, 1260", "Devoret, Martinis, Esteve, Clarke", "Resonant activation by microwaves, used to measure junction parameters in place"],
          ["1985", "Phys. Rev. Lett. 55, 1543", "Martinis, Devoret, Clarke", "Discrete energy levels in the zero-voltage state"],
          ["1985", "Phys. Rev. Lett. 55, 1908 (28 October)", "Devoret, Martinis, Clarke", "Escape rate flattens at low temperature and matches tunnelling theory with no free parameters"],
          ["1987", "Phys. Rev. B 35, 4682 (1 April)", "Martinis, Devoret, Clarke", "Full analysis, including the low-critical-current control junction"],
          ["1988", "Science 239, 992", "Clarke, Cleland, Devoret, Esteve, Martinis", "Review of tunnelling and spectroscopy for near-undamped and moderately damped junctions"],
        ],
      },
    },
    {
      heading: "What the 1985 result did and did not show",
      paras: [
        "It is worth being precise about the claim. The experiments showed that one collective coordinate of an electrical circuit, the phase difference across a junction, tunnels and has quantised energy levels, and that its behaviour matches quantum theory quantitatively when the circuit’s own friction is included. That is the meaning of macroscopic here: the variable describes the joint state of an enormous number of particles, and the device is visible to the eye, but the quantum object is still a single degree of freedom.",
        "The results did not show a cat-like superposition of two clearly different macroscopic states, and they did not demonstrate coherent control. Escape measurements are a one-way process: once the junction switches to the voltage state, the quantum state is gone and the circuit dissipates energy. Nobody in 1985 drove the phase back and forth between two levels and watched it oscillate. Doing that required longer coherence and a gentler readout, and it took the field until 1999 for a charge-based circuit and 2002 for Martinis’s own current-biased design.",
        "The results also depended on a model of dissipation. Caldeira and Leggett predicted that coupling to a resistive environment would suppress tunnelling, and the Berkeley team included independently measured damping in its comparison, so the agreement is a statement about theory plus a measured environment, not about an isolated junction. The prize committee’s judgement was that the core finding stands: an engineered circuit behaves like an artificial atom, and that is the property every superconducting qubit relies on.",
      ],
    },
    {
      heading: "From escape measurement to the phase qubit",
      paras: [
        "After the Berkeley years Martinis worked at the National Institute of Standards and Technology, where, according to UCSB, he held the title of NIST Fellow. He became a Fellow of the American Physical Society as well. UCSB’s 2014 announcement says that from 2002 his research concentrated on building a quantum computer from superconducting qubits, and the first visible result of that shift was a 2002 Physical Review Letters paper with S. Nam, J. Aumentado and C. Urbina.",
        "That paper took the device from his thesis and used it differently. A large-area Josephson junction, biased with current, was operated so that only its two lowest energy levels mattered. Calling the lower one 0 and the upper one 1 gives a qubit, which the Nobel summary describes in just these terms. The team drove the transition with microwaves and saw Rabi oscillations: the probability of finding the qubit in the upper level rose and fell smoothly as the microwave pulse grew longer, which is the signature of coherent control.",
        "The readout reused the 1985 physics. To ask which level the qubit was in, the experiment briefly tilted the washboard so that the upper level could tunnel out while the lower level stayed put. A tunnelling event produced a voltage, which room-temperature electronics could see easily. The paper reports that this measurement identified the state correctly 85 per cent of the time. This design became known as the phase qubit, and the Nobel background lists it among the direct descendants of the prize-winning work, next to the Cooper-pair box that Nakamura, Pashkin and Tsai made oscillate coherently in 1999.",
        "The phase qubit’s weakness was short coherence. Much of Martinis’s next decade went into qubit quality, and the 2013 Xmon paper described below shows how far that work went: by then the remaining defects were weak enough to be studied as fine structure in the qubit’s own lifetime.",
      ],
    },
    {
      heading: "UC Santa Barbara: defects, resonators and the Xmon",
      paras: [
        "Martinis joined the UCSB physics faculty in 2004 and later held the Susan and Bruce Worster Chair in Experimental Physics. His group worked closely with Andrew Cleland, and the two shared Science magazine’s Breakthrough of the Year recognition for 2010. The underlying work, listed in the Nobel background as O’Connell and colleagues in Nature, 2010, coupled a superconducting qubit to a tiny mechanical resonator, cooled the resonator into its quantum ground state and moved single quanta of vibration in and out of it. It showed that a qubit can control a mechanical object at the level of individual phonons.",
        "The main thread of the group, though, was qubit quality. One well-known source of energy loss in these circuits is a population of microscopic two-level defects: tiny systems in the materials that can absorb energy from the qubit when their frequency happens to match its own. Another is radiation, where the qubit’s electric field leaks energy into its surroundings. The Xmon paper says its geometry was chosen to reduce both.",
        "The clearest product of that strategy was the Xmon, described in a 2013 paper from the group with Martinis as last author. It is a planar qubit whose frequency can be tuned, designed so that it connects simply to neighbouring qubits, control lines and readout. The paper reports energy relaxation times of up to 44 microseconds. At that level of coherence the team could see fine structure in the relaxation time as the qubit frequency was swept, which it attributed to a sparse set of weakly coupled two-level defects. In other words, the qubit had become clean enough to act as a probe of the defects that limited it.",
        "The Xmon paper argued that simple fabrication, easy wiring, fast control and long coherence could coexist in one design. That combination is what a large processor needs, and it set up the next test: whether a chip of such qubits could run gates accurately enough for error correction.",
      ],
    },
    {
      heading: "Gates at the surface-code threshold",
      paras: [
        "Quantum error correction spreads one logical qubit across many physical ones and repeatedly checks parities to catch errors. It only helps if the physical errors are rare enough. Above a threshold error rate, adding qubits adds more errors than it removes; below it, larger codes do better. The surface code is attractive for chip-based qubits because it needs only nearest-neighbour interactions on a square grid, and its threshold is relatively forgiving, around one per cent error per step.",
        "In 2014 Martinis’s group, with Rami Barends as first author and Martinis as last, reported in Nature a five-qubit Xmon chip arranged in a line. They reported an average single-qubit gate fidelity of 99.92 per cent and a two-qubit gate fidelity of up to 99.4 per cent. They also prepared a five-qubit GHZ state, in which all five qubits are entangled together. The paper’s framing was that superconducting qubits had reached the fault-tolerance threshold of the surface code.",
        "The phrase needs care. Reaching the threshold with individual gates is a necessary condition, not proof that error correction will work. A real code also needs fast, accurate measurement of the parity-check qubits, low crosstalk when many gates run at once, and errors that are not strongly correlated. The 2014 paper had a line of five qubits, not a two-dimensional surface code. It did show that the best gates were on the right side of the line, with some margin for the single-qubit operations and very little for the two-qubit ones.",
      ],
      table: {
        caption: "Error rates from Martinis’s papers compared with the rough one per cent surface-code threshold (error = 100% minus fidelity)",
        head: ["Year and source", "Operation", "Reported value", "Error per operation", "Margin below 1%"],
        rows: [
          ["2014, Barends et al., Nature 508", "Single-qubit gate (average)", "99.92% fidelity", "0.08%", "About 12 times below"],
          ["2014, Barends et al., Nature 508", "Two-qubit gate (best)", "99.4% fidelity", "0.6%", "About 1.7 times below"],
          ["2019, Sycamore supplement, Table II", "Single-qubit gate, simultaneous (median)", "0.14% Pauli error", "0.14%", "About 7 times below"],
          ["2019, Sycamore supplement, Table II", "Two-qubit gate, simultaneous (median)", "0.60% Pauli error", "0.60%", "About 1.7 times below"],
          ["2019, Sycamore supplement, Table II", "Readout, simultaneous (median)", "3.50% error", "3.50%", "Above 1%"],
        ],
      },
    },
    {
      heading: "Google Quantum AI and the Sycamore processor",
      paras: [
        "In 2014 Martinis and his team joined Google Quantum AI to build a quantum computer. The processor used for the 2019 experiment, called Sycamore, had 54 individually controlled qubits, according to the supplementary information, and the headline experiment used 53 of them.",
        "The supplementary information, posted on arXiv with Martinis as last of the authors, gives a detailed portrait of the chip. Two-qubit gates took 12 nanoseconds, a duration the team chose to balance decoherence, which favours fast gates, against leakage into higher energy levels, which punishes gates that are too fast. The qubits operated in a band of roughly 5 to 7 GHz, with a median idle frequency of 6.661 GHz, and the median energy relaxation time at the idle frequency was 15.54 microseconds. Dividing that relaxation time by the gate time gives about 1,300 two-qubit gate durations per relaxation time.",
        "The supplement also separates errors measured with one qubit or pair active from errors measured with everything running at once. That distinction matters. Crosstalk, frequency crowding and control-line interference often appear only when the full chip is active, and an algorithm runs on the full chip. For two-qubit gates the median Pauli error roughly doubled from 0.30 per cent in isolation to 0.60 per cent when run simultaneously, and measurement errors rose from 2.83 to 3.50 per cent.",
      ],
      table: {
        caption: "Sycamore error rates in the 2019 supplementary information, Table II (median values, Pauli errors for gates)",
        head: ["Quantity", "Isolated", "Simultaneous"],
        rows: [
          ["Single-qubit gate error e1", "0.13%", "0.14%"],
          ["Two-qubit gate error e2", "0.30%", "0.60%"],
          ["Two-qubit cycle error e2c", "0.64%", "0.89%"],
          ["Measurement error em", "2.83%", "3.50%"],
          ["Readout error, state 0 / state 1", "0.97% / 4.5%", "1.8% / 5.1%"],
          ["Energy relaxation time T1 at idle", "15.54 µs", "Not separated"],
        ],
      },
    },
    {
      heading: "Random circuit sampling and the cross-entropy benchmark",
      paras: [
        "The task chosen for the 2019 claim was random circuit sampling. The processor runs a circuit made of layers of randomly chosen single-qubit gates followed by fixed patterns of two-qubit gates, repeated for a number of cycles, then measures all qubits and records a 53-bit string. Repeating this gives samples from the output distribution of the circuit. For a deep enough random circuit, that distribution is very uneven: a few bitstrings are several times more likely than average and many are much less likely, following a pattern called the Porter–Thomas distribution.",
        "A classical computer can only check samples by computing the ideal probabilities, which means tracking a state with 2 to the power 53 amplitudes, about 9 × 10¹⁵. The test the team used, linear cross-entropy benchmarking, works like this. For each bitstring the processor returns, look up the ideal probability. Average those probabilities, multiply by the number of possible bitstrings, and subtract one. A device that outputs pure noise lands on zero. A perfect device lands near one, because it keeps landing on the high-probability strings. A noisy device lands in between, roughly in proportion to its overall fidelity.",
        "The worked example shows that proportionality on a toy distribution small enough to do by hand. The point to carry away is that the benchmark is a fidelity estimate of the whole circuit, not a measure of how useful the output is. Random circuit sampling was chosen because it is believed to be hard for classical computers, not because the bitstrings answer a practical question.",
      ],
      worked: {
        title: "Why the linear cross-entropy score tracks fidelity (toy two-qubit case)",
        steps: [
          "Take two qubits, so D = 4 possible bitstrings. Suppose the ideal output probabilities are 0.4, 0.3, 0.2 and 0.1.",
          "The score is F = D × (average ideal probability of the strings you observed) − 1.",
          "A perfect sampler picks each string with its ideal probability, so its average is 0.4² + 0.3² + 0.2² + 0.1² = 0.30. Its score is 4 × 0.30 − 1 = 0.20.",
          "A sampler that outputs uniform noise picks each string a quarter of the time. Its average is 0.25 and its score is 4 × 0.25 − 1 = 0.",
          "Model a noisy device as producing the ideal output with probability f and noise otherwise. Its average is f × 0.30 + (1 − f) × 0.25, so its score is f × 0.20. At f = 0.5 the score is 0.10; at f = 0.1 it is 0.02.",
          "The score is therefore proportional to f. For a toy distribution the scale factor is 0.20, but for a deep random circuit on many qubits the sum of squared probabilities is close to 2/D, so a perfect sampler scores close to 1 and the score reads directly as the fidelity.",
          "Using the definition given in the Sycamore supplement, F = ⟨D·p − 1⟩, the 53-qubit case has D = 2⁵³ ≈ 9.0 × 10¹⁵, so each ideal probability is around 10⁻¹⁶ and computing them is the hard part.",
        ],
      },
    },
    {
      heading: "A fidelity budget for the 53-qubit circuits",
      paras: [
        "One of the practical lessons of the Sycamore work is that a large circuit’s fidelity can be estimated from component error rates. If every gate and measurement fails independently, the probability that nothing goes wrong is the product of the success probabilities of all of them. The supplement writes this as a product over gates of a depolarisation factor, multiplied by a measurement term. The team used this simple model to predict what the benchmark should read for circuits too large to verify directly, and compared it with circuits small enough to check.",
        "The supplement’s Table IV gives the gate count for the 53-qubit, 20-cycle circuits: 1,113 single-qubit gates and 430 two-qubit gates, followed by 53 measurements. Combining those counts with the simultaneous error rates gives a back-of-the-envelope estimate of the whole-circuit fidelity. The worked example uses that simple product, which is a slightly cruder version of the supplement’s formula, so its result should be read as an order-of-magnitude check rather than the paper’s published number.",
      ],
      worked: {
        title: "Estimating Sycamore’s whole-circuit fidelity from its parts",
        steps: [
          "Inputs from the supplement: 1,113 single-qubit gates, 430 two-qubit gates, 53 measurements; simultaneous median errors e1 = 0.14%, e2 = 0.60%, em = 3.50%.",
          "Single-qubit gates: (1 − 0.0014)¹¹¹³ ≈ 0.210.",
          "Two-qubit gates: (1 − 0.0060)⁴³⁰ ≈ 0.075.",
          "Measurements: (1 − 0.0350)⁵³ ≈ 0.151.",
          "Product: 0.210 × 0.075 × 0.151 ≈ 0.0024, about 0.24 per cent.",
          "Repeat with the simultaneous mean errors (0.16%, 0.62%, 3.77%): 0.168 × 0.069 × 0.130 ≈ 0.0015, about 0.15 per cent.",
          "With isolated mean errors (0.15%, 0.36%, 3.05%) the same product gives about 0.77 per cent, roughly five times higher. Crosstalk from running everything at once costs a large factor.",
          "The two-qubit gates are the biggest single loss even though there are fewer of them, because their error rate is about four times the single-qubit rate.",
          "A fidelity of a few tenths of a per cent sounds tiny, but with D ≈ 9 × 10¹⁵ outcomes, a million samples carrying that much signal is enough for the benchmark to separate it from zero.",
        ],
      },
    },
    {
      heading: "The supremacy claim and the counter-claims",
      paras: [
        "The Nature paper, published in 2019 with Martinis as last author, states that Sycamore took about 200 seconds to sample one circuit instance a million times and estimates that a state-of-the-art classical supercomputer would need roughly 10,000 years for the same task. It describes this as quantum supremacy for this specific computational task. The 10,000-year figure was the team’s estimate of classical cost based on the simulation methods it had benchmarked; it was a claim about the best known algorithms at the time, not a proof about all possible algorithms.",
        "IBM published a response dated 22 October 2019. Its authors argued that an ideal simulation of the same task could be performed on a classical system in 2.5 days, and with far greater fidelity than the quantum device, by storing the full state vector using both memory and disk, which they said Google’s estimate had not fully accounted for. IBM described its figure as a conservative, worst-case estimate and argued that the word supremacy was misleading, because quantum computers would work alongside classical ones rather than replace them. IBM’s 2.5 days was itself an estimate.",
        "Later work went further. In a paper posted in November 2021 and published in Physical Review Letters in 2022, Feng Pan, Keyang Chen and Pan Zhang used tensor-network contraction to generate one million uncorrelated bitstrings for the 53-qubit, 20-cycle Sycamore circuit, from an approximate state with fidelity of about 0.0037. Their run took about 15 hours on 512 graphics processors, and they estimated that an efficient implementation on an exascale machine could take a few dozen seconds. That fidelity is in the same range as the estimate in the previous section.",
        "Read together, the sources support a narrower statement than the headlines of 2019. The Sycamore experiment controlled 53 superconducting qubits through circuits of about 1,500 gates with a measurable, predictable fidelity, and in 2019 the best published classical method its authors knew of was far slower. Classical algorithms then improved for this particular benchmark. Whether a lasting gap exists depends on the circuit size and the fidelity required, and none of the sources above settles that question for good.",
      ],
      table: {
        caption: "Time estimates for the 53-qubit, 20-cycle Sycamore sampling task, as stated by each source (all are claims or estimates, not head-to-head runs)",
        head: ["Date", "Who", "Method", "Stated time"],
        rows: [
          ["2019", "Google team (Nature 574)", "Sycamore processor, one circuit, one million samples", "About 200 seconds"],
          ["2019", "Google team (Nature 574)", "Their estimate for a state-of-the-art supercomputer", "About 10,000 years"],
          ["22 Oct 2019", "IBM blog (Pednault, Maslov, Gunnels, Gambetta)", "Full state vector in memory plus disk, estimate", "2.5 days"],
          ["2021–2022", "Pan, Chen and Zhang (Phys. Rev. Lett. 129)", "Tensor network, one million samples at fidelity about 0.0037", "About 15 hours on 512 GPUs"],
        ],
      },
    },
    {
      heading: "After Google: Silicon Quantum Computing, Qolab and the Nobel",
      paras: [
        "Martinis resigned from Google in 2020 and joined Silicon Quantum Computing, an Australian start-up. In 2022 he co-founded Qolab, where he is chief technology officer. The Nobel page gives Qolab’s location as Los Angeles.",
        "In 2025 the Royal Swedish Academy of Sciences awarded the Nobel Prize in Physics in three equal parts to John Clarke, Michel Devoret and Martinis, for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit. The Nobel page lists Martinis’s affiliations at the time of the award as UC Santa Barbara and Qolab.",
        "The prize recognised the 1980s physics, not the later engineering. The citation says nothing about qubits, gates or supremacy. But the committee’s popular summary draws the line explicitly: Martinis later used the quantised levels of such a circuit as the 0 and 1 of a qubit, and superconducting circuits became one of the main routes to quantum computers. The two halves of his career are linked by a single physical fact, that a carefully filtered and cooled circuit behaves like an artificial atom with energy levels you can address with microwaves.",
      ],
    },
    {
      heading: "Where superconducting error correction stood by 2024",
      paras: [
        "The 2014 threshold paper argued that the gates were good enough in principle. The decisive test is whether a larger code actually protects a logical qubit better than a smaller one. In August 2024 Google Quantum AI, without Martinis among the authors, posted a paper later published in Nature reporting surface-code memories below threshold. A distance-7 code, which the paper describes as using 101 qubits, had a logical error of 0.143 per cent per correction cycle. Each step up in code distance by two cut the logical error rate by a factor Λ of about 2.14, and the distance-7 logical memory lasted about 2.4 times longer than the best physical qubit on the chip.",
        "The same paper reports a real-time decoder keeping up at distance 5 with an average latency of 63 microseconds over up to a million cycles of 1.1 microseconds each, and it identifies rare correlated error bursts, about once an hour, as a limit on repetition codes up to distance 29. Those are exactly the kinds of system-level issues that the 2014 gate numbers could not address.",
        "The table below takes the reported distance-7 error and the reported Λ and projects forward. Only the distance-7 row and Λ come from the paper. The other rows are our extrapolation, assuming Λ stays fixed, which real devices need not do. The qubit count uses the textbook layout of a rotated surface code, d² data qubits plus d² − 1 measurement qubits; the paper’s distance-7 device used 101 qubits, a few more than the minimal 97.",
      ],
      table: {
        caption: "Surface-code logical error per cycle: one measured point (distance 7, 2024) and an extrapolation using Λ = 2.14",
        head: ["Code distance d", "Minimal qubits (2d² − 1)", "Logical error per cycle", "Status"],
        rows: [
          ["3", "17", "About 0.65%", "Back-calculated from d = 7 using Λ"],
          ["5", "49", "About 0.31%", "Back-calculated from d = 7 using Λ"],
          ["7", "97 (paper: 101)", "0.143%", "Reported in arXiv:2408.13687"],
          ["9", "161", "About 0.067%", "Extrapolation"],
          ["11", "241", "About 0.031%", "Extrapolation"],
          ["15", "449", "About 0.0068%", "Extrapolation"],
          ["21", "881", "About 0.0007%", "Extrapolation"],
        ],
      },
      worked: {
        title: "How the error-suppression factor works",
        steps: [
          "In a surface code below threshold, the logical error per cycle shrinks by a constant factor Λ each time the distance grows by 2.",
          "Reported values: error at d = 7 is 0.143% and Λ = 2.14.",
          "Distance 9: 0.143% / 2.14 ≈ 0.067%.",
          "Distance 11: 0.067% / 2.14 ≈ 0.031%.",
          "Each step costs extra qubits: going from d = 7 (97 qubits in the minimal layout) to d = 11 (241) multiplies the qubit count by about 2.5 for a gain of about 4.6 in logical error.",
          "If Λ could be raised to 4 by lowering physical errors, the same two steps would gain a factor of 16. This is why the threshold intuition is about the ratio of physical error to threshold: the further below, the cheaper each extra digit of reliability becomes.",
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Energy-level quantisation in a Josephson junction",
      year: "1985",
      description:
        "As first author with Devoret and Clarke, Martinis reported that the phase variable of a current-biased Josephson junction has discrete energy levels. Microwaves at particular frequencies raised the escape rate, and the resonant frequencies matched a quantum calculation using parameters measured beforehand on the same junction. This is the energy quantisation half of the 2025 Nobel citation, and it is the property that later let a circuit serve as a qubit.",
    },
    {
      title: "Macroscopic quantum tunnelling with no adjustable parameters",
      year: "1985–1987",
      description:
        "With Devoret and Clarke he showed that the escape rate of an underdamped junction stops depending on temperature at low temperature, and that its value agrees with tunnelling theory without fitting. Careful filtering and a control junction kept in the classical regime ruled out stray noise as the cause. The 1987 Physical Review B paper, with Martinis as first author, set out the full method.",
    },
    {
      title: "The current-biased phase qubit",
      year: "2002",
      description:
        "Martinis and co-authors used the two lowest levels of a large-area current-biased junction as a qubit and showed Rabi oscillations, the signature of coherent control. Readout reused tunnelling: the upper state was allowed to escape into a voltage, which distinguished the states correctly 85 per cent of the time. The phase qubit line led to multi-qubit experiments at UCSB.",
    },
    {
      title: "The Xmon qubit and defect studies",
      year: "2013",
      description:
        "His UCSB group designed a planar, tunable qubit with energy relaxation times up to 44 microseconds and simple connections to couplers, control and readout. The device was clean enough to reveal fine structure in relaxation versus frequency caused by sparse two-level defects. The paper argued that coherence and scalable wiring could be achieved in one design.",
    },
    {
      title: "Gates at the surface-code threshold",
      year: "2014",
      description:
        "With Barends as first author and Martinis as senior author, the group reported 99.92 per cent single-qubit and up to 99.4 per cent two-qubit gate fidelity on a five-qubit linear chip, plus a five-qubit GHZ state. These error rates sit below the roughly one per cent threshold of the surface code, a necessary step toward error correction on superconducting hardware.",
    },
    {
      title: "Sycamore and random circuit sampling",
      year: "2019",
      description:
        "Martinis led the Google Quantum AI team that produced the 53-qubit Sycamore experiment. The team sampled 20-cycle random circuits a million times in about 200 seconds and claimed a classical supercomputer would need about 10,000 years, a figure IBM and later tensor-network work disputed. The lasting technical results include a predictive error model and simultaneous error characterisation of a large chip.",
    },
  ],
  honors: [
    { year: "2010", name: "Science Breakthrough of the Year (AAAS), shared with Andrew Cleland, for quantum behaviour of a mechanical oscillator" },
    { year: "2014", name: "Fritz London Memorial Prize, shared with Michel Devoret and Robert Schoelkopf" },
    { year: "2025", name: "Nobel Prize in Physics (one third), with John Clarke and Michel Devoret" },
  ],
  publications: [
    {
      title: "Measurements of Macroscopic Quantum Tunneling out of the Zero-Voltage State of a Current-Biased Josephson Junction",
      year: "1985",
      venue: "Physical Review Letters 55, 1908 (Devoret, Martinis, Clarke)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1908",
    },
    {
      title: "Experimental tests for the quantum behavior of a macroscopic degree of freedom: The phase difference across a Josephson junction",
      year: "1987",
      venue: "Physical Review B 35, 4682 (Martinis, Devoret, Clarke)",
      url: "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.35.4682",
    },
    {
      title: "Rabi Oscillations in a Large Josephson-Junction Qubit",
      year: "2002",
      venue: "Physical Review Letters 89, 117901 (Martinis, Nam, Aumentado, Urbina)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.89.117901",
    },
    {
      title: "Coherent Josephson qubit suitable for scalable quantum integrated circuits",
      year: "2013",
      venue: "Physical Review Letters (Barends et al.), arXiv:1304.2322",
      url: "https://arxiv.org/abs/1304.2322",
    },
    {
      title: "Superconducting quantum circuits at the surface code threshold for fault tolerance (arXiv title: Logic gates at the surface code threshold)",
      year: "2014",
      venue: "Nature 508, 500–503 (Barends et al.), arXiv:1402.4848",
      url: "https://arxiv.org/abs/1402.4848",
    },
    {
      title: "Quantum supremacy using a programmable superconducting processor",
      year: "2019",
      venue: "Nature 574, 505–510 (Arute et al.)",
      url: "https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor",
    },
  ],
  legacy: [
    "The Berkeley experiments of 1984 to 1987 turned a theoretical proposal into a measured fact: an engineered electrical circuit can behave as a single quantum object with tunnelling and discrete energy levels. Superconducting qubits, including the transmon that the Nobel scientific background describes as used worldwide, depend on that fact. The experiments also set a methodological standard that Martinis carried forward, measuring every parameter independently and testing the result against a control that should behave classically.",
    "Martinis’s own route from that result to quantum computing went through the phase qubit, which reused tunnelling as a readout, and then through a decade of materials and geometry work at UCSB aimed at the defects that limit coherence. The Xmon design and the 2014 threshold-level gates came out of that period and fed directly into the processors his team built at Google.",
    "The 2019 Sycamore experiment is his most debated work. Its claim of quantum supremacy was challenged by IBM within days and by later classical simulations that sampled the same circuits in hours on GPU clusters. What remains is the engineering: a 53-qubit chip whose overall fidelity could be predicted from its component error rates, and a benchmark, linear cross-entropy, that turns a sampling run into a single fidelity number.",
    "By 2024, Google Quantum AI reported a surface-code memory that improves as the code grows, the step the 2014 gate numbers pointed toward. Martinis was by then at Qolab, building superconducting hardware of his own. His Nobel Prize, awarded in 2025 for work done as a student, recognises the start of the line that this later work continues.",
  ],
  misconceptions: [
    {
      myth: "Martinis won the 2025 Nobel Prize for Google’s quantum supremacy experiment.",
      fact: "The prize was for the 1984–1985 Berkeley experiments showing macroscopic quantum tunnelling and energy quantisation in an electric circuit. The citation does not mention qubits, Sycamore or supremacy. The Nobel summary does note that Martinis later used quantised circuit levels as a qubit.",
    },
    {
      myth: "The 1985 experiments created a large object in two places at once.",
      fact: "They showed that one collective variable of a circuit, the phase difference across a Josephson junction, tunnels and has discrete energy levels. That is a macroscopic quantum effect, but it is not a superposition of two visibly different states, and the measurements did not involve coherent control.",
    },
    {
      myth: "Sycamore proved that a classical computer would need 10,000 years.",
      fact: "The 10,000-year figure was the Google team’s estimate based on the classical methods it benchmarked. IBM estimated 2.5 days with a different method, and Pan, Chen and Zhang later produced a million samples for the same circuit in about 15 hours on 512 GPUs.",
    },
    {
      myth: "Reaching 99.4 per cent two-qubit fidelity in 2014 meant error correction was solved.",
      fact: "Gate fidelity below threshold is necessary but not sufficient. A working code also needs good measurement, low crosstalk and few correlated errors. Google reported a surface-code memory that improves with size only in 2024, and that paper still names correlated error bursts as a limit.",
    },
  ],
  faq: [
    {
      q: "What did John Martinis win the Nobel Prize for?",
      a: "He shared the 2025 Nobel Prize in Physics with John Clarke and Michel Devoret for discovering macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit. The work was done at UC Berkeley in 1984 and 1985, when Martinis was Clarke’s doctoral student and Devoret was a postdoctoral researcher. They showed that a Josephson junction circuit, about a centimetre across and carrying billions of Cooper pairs, tunnels out of its zero-voltage state and absorbs microwave energy only in discrete steps.",
    },
    {
      q: "What is a current-biased Josephson junction?",
      a: "It is a junction between two superconductors separated by a thin insulator, fed with a steady current below the value at which it would switch to a resistive state. Its behaviour is described by one variable, the phase difference across the insulator, which acts like a particle in a tilted washboard potential. With low current the particle sits in a dip and the voltage is zero. Escaping from the dip, by heat or by tunnelling, produces a voltage that is easy to detect.",
    },
    {
      q: "How did the Berkeley team know the tunnelling was not just noise?",
      a: "They measured the junction’s critical current, capacitance and damping in place while it was still in the thermal regime, using the bias dependence of thermal escape and resonant activation by microwaves. They filtered the wiring heavily, more than 200 decibels across 0.1 to 12 GHz. They also checked a junction whose critical current was lowered by a magnetic field so it should stay classical, and it did. The quantum junction’s low-temperature rate then matched theory with no fitted parameters.",
    },
    {
      q: "What is a phase qubit?",
      a: "A phase qubit uses the two lowest energy levels of a current-biased Josephson junction as the 0 and 1 of a qubit. In 2002 Martinis and co-authors showed Rabi oscillations in such a device, meaning they could rotate the qubit between its levels with microwave pulses. Readout worked by briefly lowering the barrier so the upper level could tunnel out into a voltage while the lower level stayed. That readout distinguished the two states correctly 85 per cent of the time.",
    },
    {
      q: "What was the Xmon qubit?",
      a: "The Xmon was a planar, frequency-tunable superconducting qubit described by Martinis’s UCSB group in 2013. Its layout made it simple to connect to other qubits, control lines and readout, and its geometry was chosen to reduce energy lost to radiation and to material defects. The paper reports energy relaxation times up to 44 microseconds. The group argued it combined easy fabrication, connectivity, fast control and coherence, which a large processor needs.",
    },
    {
      q: "What does reaching the surface-code threshold mean?",
      a: "The surface code protects information only if each physical operation fails less often than a threshold of roughly one per cent. In 2014 Martinis’s group reported 99.92 per cent single-qubit and up to 99.4 per cent two-qubit gate fidelity, so both gate types were below that error level. This was a necessary condition for error correction, but it did not by itself show that a full code would work, which also needs accurate measurements and low correlated noise.",
    },
    {
      q: "What did the 2019 Sycamore experiment claim?",
      a: "The Nature paper reported that Google’s Sycamore processor, using 53 working qubits, sampled one random circuit a million times in about 200 seconds. The authors estimated that a state-of-the-art classical supercomputer would need about 10,000 years for an equivalent task, and they called this quantum supremacy for that specific task. The task, random circuit sampling, was chosen to be hard for classical computers rather than to solve a practical problem.",
    },
    {
      q: "Why did IBM dispute the Sycamore result?",
      a: "In a blog post dated 22 October 2019, IBM researchers argued that an ideal classical simulation of the same task could run in 2.5 days, with far higher fidelity than the quantum chip, by storing the full quantum state across memory and disk. They said Google’s estimate did not fully account for disk storage. IBM called its own figure a conservative estimate and argued the word supremacy misled the public. It was a counter-estimate, not a completed simulation.",
    },
    {
      q: "Has a classical computer actually reproduced the Sycamore samples?",
      a: "A 2022 Physical Review Letters paper by Feng Pan, Keyang Chen and Pan Zhang reports generating one million uncorrelated bitstrings for the 53-qubit, 20-cycle Sycamore circuit using tensor networks, from an approximate state with fidelity of about 0.0037. The computation took about 15 hours on 512 GPUs. The authors estimated that an exascale supercomputer could do it in a few dozen seconds with an efficient implementation.",
    },
    {
      q: "What is linear cross-entropy benchmarking?",
      a: "It is the test used to score random circuit sampling. For each bitstring the device returns, you compute its ideal probability on a classical computer, average those probabilities, multiply by the number of possible bitstrings and subtract one. Uniform noise scores zero and an ideal sampler scores about one for large random circuits. A noisy device scores roughly its overall circuit fidelity, which is why the score can be predicted by multiplying component error rates.",
    },
    {
      q: "What is Martinis doing now?",
      a: "After leaving Google in 2020 he joined the Australian start-up Silicon Quantum Computing, and in 2022 he co-founded Qolab, where he is chief technology officer. The Nobel Prize page lists his affiliations at the time of the 2025 award as UC Santa Barbara and Qolab in Los Angeles, and UCSB describes him as a physics faculty member who has also co-founded a company.",
    },
  ],
  related: [
    { label: "Google Sycamore processor", href: "/hardware/google-sycamore" },
    { label: "Google Willow processor", href: "/hardware/google-willow" },
    { label: "Josephson junction", href: "/dictionary/josephson-junction" },
    { label: "Superconducting qubit", href: "/dictionary/superconducting-qubit" },
    { label: "Quantum tunnelling lesson", href: "/learn/quantum-tunnelling" },
    { label: "Random circuit sampling", href: "/dictionary/random-circuit-sampling" },
    { label: "Cross-entropy benchmarking", href: "/dictionary/cross-entropy-benchmarking" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Quantum advantage vs supremacy", href: "/learn/quantum-advantage-vs-supremacy" },
    { label: "Random circuit sampling lab", href: "/random-circuit-sampling-lab" },
  ],
  relatedPeople: ["john-clarke", "michel-devoret", "john-preskill", "scott-aaronson", "david-wineland"],
  reviewed: "December 2026",
  sources: [
    {
      title: "John M. Martinis, Nobel Prize in Physics 2025 (nobelprize.org)",
      url: "https://www.nobelprize.org/prizes/physics/2025/martinis/",
      note: "Nobel laureate page: birth year 1958, prize motivation, one-third share, and affiliations at the time of the award (UC Santa Barbara; Qolab, Los Angeles). No birthplace is given.",
    },
    {
      title: "Popular information: Nobel Prize in Physics 2025 (nobelprize.org)",
      url: "https://www.nobelprize.org/prizes/physics/2025/popular-information/2",
      note: "Committee’s popular summary: 1984–1985 Berkeley experiments, centimetre-sized chip, roles of Clarke, Devoret and Martinis, Martinis’s 1987 Berkeley PhD, and the link from quantised levels to qubits.",
    },
    {
      title: "Scientific background to the Nobel Prize in Physics 2025 (Royal Swedish Academy of Sciences, PDF)",
      url: "https://www.kva.se/app/uploads/2025/10/nobel-physics-2025-scientific-background_ed8rhfgb03.pdf",
      note: "Washboard potential, filtering above 200 dB from 0.1 to 12 GHz, 2 GHz spectroscopy with kT/hf = 0.29, tunnelling from three excited states, Leggett and Caldeira–Leggett history, and the reference list of the 1984–1988 papers and later work.",
    },
    {
      title: "Devoret, Martinis, Clarke, Phys. Rev. Lett. 55, 1908 (1985), abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1908",
      note: "Checked title, authors, publication date of 28 October 1985, the quality factor of about 30, and the claim of agreement with tunnelling theory without adjustable parameters.",
    },
    {
      title: "Martinis, Devoret, Clarke, Phys. Rev. B 35, 4682 (1987), abstract page",
      url: "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.35.4682",
      note: "Checked publication date of 1 April 1987, receipt date, the in-place parameter measurements, the magnetic-field control junction, and the spectroscopy of quantised levels.",
    },
    {
      title: "Martinis, Nam, Aumentado, Urbina, Phys. Rev. Lett. 89, 117901 (2002), abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.89.117901",
      note: "Checked authors, 2002 publication, use of the two lowest levels of a large current-biased junction as a qubit, Rabi oscillations, and 85% measurement fidelity.",
    },
    {
      title: "Barends et al., Coherent Josephson qubit suitable for scalable quantum integrated circuits (arXiv:1304.2322)",
      url: "https://arxiv.org/abs/1304.2322",
      note: "Xmon paper: submission date April 2013, Martinis as last author, energy relaxation times up to 44 microseconds, and fine structure attributed to two-level defects.",
    },
    {
      title: "Barends et al., Logic gates at the surface code threshold (arXiv:1402.4848; Nature 508, 500–503)",
      url: "https://arxiv.org/abs/1402.4848",
      note: "Checked five-qubit linear array, 99.92% single-qubit and 99.4% two-qubit fidelity, the roughly 99% threshold framing, the five-qubit GHZ state, and the journal reference.",
    },
    {
      title: "Quantum supremacy using a programmable superconducting processor (Google Research publication page)",
      url: "https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor",
      note: "Checked the abstract claims (53 qubits, state space about 10^16, about 200 seconds for a million samples, about 10,000 years classical estimate), Martinis as last author, and Nature 574, 505–510.",
    },
    {
      title: "Supplementary information for the Sycamore paper (arXiv:1910.11333)",
      url: "https://arxiv.org/pdf/1910.11333",
      note: "Table II error rates and frequencies, T1 median 15.54 µs, 12 ns two-qubit gates, readout errors, Table IV gate counts (1,113 single-qubit, 430 two-qubit), 20 cycles, and the fidelity formulas.",
    },
    {
      title: "On “Quantum Supremacy” (IBM Quantum blog, October 2019)",
      url: "https://www.ibm.com/quantum/blog/on-quantum-supremacy",
      note: "IBM’s counter-claim: 2.5 days for an ideal classical simulation using memory and disk, described as a conservative estimate, and IBM’s objection to the word supremacy. Authors and date checked.",
    },
    {
      title: "Pan, Chen, Zhang, Solving the sampling problem of the Sycamore quantum circuits (arXiv:2111.03011)",
      url: "https://arxiv.org/abs/2111.03011",
      note: "One million samples for the 53-qubit, 20-cycle circuit at fidelity about 0.0037, about 15 hours on 512 GPUs, exascale estimate, and Physical Review Letters 129 DOI.",
    },
    {
      title: "Google Quantum AI, Quantum error correction below the surface code threshold (arXiv:2408.13687)",
      url: "https://arxiv.org/abs/2408.13687",
      note: "Distance-7 101-qubit memory at 0.143% per cycle, Λ = 2.14, 2.4 times the best physical qubit, 63 µs decoder latency, 1.1 µs cycle, correlated error bursts. Martinis is not an author.",
    },
    {
      title: "John Martinis, UC Santa Barbara faculty and alumni page",
      url: "https://www.ucsb.edu/about/faculty-and-alumni/john-martinis",
      note: "Career dates: Berkeley PhD 1987 under Clarke, UCSB 2004, Worster Chair, 2010 Breakthrough of the Year, Google 2014, left Google 2020 for Silicon Quantum Computing, Qolab co-founder and CTO 2022.",
    },
    {
      title: "And the Fritz London Memorial Prize Goes To… (UCSB News, April 2014)",
      url: "https://news.ucsb.edu/2014/014064/and-fritz-london-memorial-prize-goes",
      note: "2014 London Prize shared with Devoret and Schoelkopf, Berkeley BS and PhD, NIST Fellow, APS Fellow, focus on superconducting qubits since 2002, and the 2010 award with Andrew Cleland.",
    },
  ],
};
