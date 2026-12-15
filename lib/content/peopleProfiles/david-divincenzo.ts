import type { Person } from "../people";

export const person: Person = {
  slug: "david-divincenzo",
  name: "David P. DiVincenzo",
  born: "1959",
  birthplace: "United States",
  nationality: "American",
  field: "Theoretical physics: quantum information, solid-state qubits and quantum computer architecture",
  affiliations: [
    "IBM Thomas J. Watson Research Center, Yorktown Heights",
    "Forschungszentrum Jülich (Peter Grünberg Institute, Theoretical Nanoelectronics, and the JARA Institute for Quantum Information)",
    "RWTH Aachen University",
    "Delft University of Technology and QuTech",
    "Cornell University (postdoctoral)",
    "University of Pennsylvania (degrees)",
  ],
  era: "algorithms",
  shortBio:
    "IBM and Jülich theorist who proved two-qubit gates are enough for any quantum circuit, co-proposed electron spin qubits in quantum dots and wrote the best-known checklist for building a quantum computer.",
  whyTheyMatter:
    "DiVincenzo turned several loose questions of the 1990s into precise statements that engineers could test. In 1994 he showed that gates touching only two qubits at a time are enough to build any quantum circuit, which told hardware groups that they never need to engineer a three-body interaction. With Daniel Loss he proposed a concrete qubit, the spin of one electron trapped in a semiconductor quantum dot, switched by the exchange interaction. In 2000 he set out five requirements for a quantum computer, plus two for moving quantum information around, and those requirements are still how laboratories describe their progress. Later he helped bring surface-code thinking to superconducting circuits and spent fourteen years building a theory institute in Jülich.",
  life: [
    { year: "1959", event: "Born in the United States, according to the Humboldt Foundation’s profile." },
    { year: "1983", event: "Completes his PhD at the University of Pennsylvania; all three of his degrees there were in electrical engineering." },
    { year: "1985", event: "Joins IBM’s Thomas J. Watson Research Center in Yorktown Heights after two years as a postdoc at Cornell’s Laboratory for Atomic and Solid State Physics." },
    { year: "1993", event: "Turns to quantum computing, then a small field at IBM, where Rolf Landauer and Charles Bennett were already active." },
    { year: "1994", event: "Posts “Two-bit gates are universal for quantum computation” to arXiv on 5 July, proving that two-qubit gates suffice to build any quantum circuit." },
    { year: "1995", event: "Co-authors “Elementary gates for quantum computation” (submitted 23 March), showing that one-qubit gates plus CNOT are universal and counting the cost of larger gates." },
    { year: "1997", event: "With Daniel Loss, posts “Quantum computation with quantum dots” on 10 January, the founding paper of electron spin qubits." },
    { year: "1999", event: "Elected a Fellow of the American Physical Society." },
    { year: "2000", event: "Posts “The physical implementation of quantum computation” on 25 February, setting out the DiVincenzo criteria; in May co-authors the exchange-only universality proof." },
    { year: "2009", event: "Reviews fault-tolerant architectures for superconducting qubits, pointing to surface codes with a simulated 0.75 per cent threshold." },
    { year: "2010", event: "Granted an Alexander von Humboldt Professorship, nominated by RWTH Aachen University and Forschungszentrum Jülich." },
    { year: "2011", event: "In January leaves IBM for Jülich, as director of Theoretical Nanoelectronics at the Peter Grünberg Institute, and RWTH Aachen; becomes an Associate Editor of Reviews of Modern Physics." },
    { year: "2017", event: "Takes a secondary professorship at TU Delft and joins QuTech." },
    { year: "2023", event: "Elected a member of the US National Academy of Sciences." },
    { year: "2025", event: "Named a Clarivate Citation Laureate in physics with Daniel Loss for the spin-qubit proposal; Forschungszentrum Jülich reports that he led its Institute for Theoretical Nanoelectronics until July 2025." },
  ],
  story: [
    {
      heading: "An engineer who became a solid-state theorist",
      paras: [
        "DiVincenzo’s formal training was in electrical engineering, not physics. The National Academy of Sciences directory lists his bachelor’s, master’s and PhD as electrical engineering degrees from the University of Pennsylvania, and the Humboldt Foundation and QuTech date the doctorate to 1983. That background shows in his later work, much of which reads like a specification: what must the device do, how fast and how reliably.",
        "After Penn he spent two years as a postdoctoral fellow at Cornell University’s Laboratory for Atomic and Solid State Physics, and from 1985 he was at IBM’s Thomas J. Watson Research Center in Yorktown Heights, New York. The academy directory lists his early topics as graphite and its compounds, grain boundaries in silicon, disorder in low-temperature metallic conduction, and the quantum dynamics of small magnetic particles. None of this is quantum computing, but all of it concerns how real materials depart from textbook models, the skill needed to judge whether a proposed qubit will survive on a real chip.",
        "Looking back in 2025, he told Forschungszentrum Jülich that moving into quantum information meant he “had to unlearn some of the prejudices or narrow points of view” common in solid-state physics at the time. Condensed-matter physicists of the 1980s were used to averaging over vast numbers of electrons; quantum computing asks for control of one electron, one spin or one circuit mode at a time, with every phase tracked.",
        "QuTech gives his IBM period as 1985 to 2011. The Humboldt Foundation describes him as a research manager there, and the academy directory says he held both research and management positions, so his theory was written inside an industrial laboratory that also built devices.",
      ],
    },
    {
      heading: "IBM in the early 1990s: Landauer, Bennett and Shor",
      paras: [
        "In a 2015 IEEE Spectrum interview, DiVincenzo dated his interest in quantum computing to about 1993, when IBM already had Rolf Landauer, known for linking information to thermodynamics, and Charles Bennett, a founder of quantum cryptography. He described Landauer’s role precisely: “Landauer was quite important in the original discussions of quantum computing because he provided a skeptical point of view.” Landauer kept asking whether small errors would ruin any quantum computation, a question that later shaped the criteria.",
        "In 1994 Peter Shor found a quantum algorithm for factoring. DiVincenzo summed up its effect in one sentence: “This made it clear that quantum computing could be done.” Before Shor, a quantum computer was a thought experiment; after Shor, there was a practical target, breaking widely used public-key cryptography, and an obvious question for a solid-state physicist: what would the hardware look like?",
        "The same interview describes the setting. He contrasted IBM’s research culture with the more competitive one he saw at Bell Labs, and described IBM’s 1993 financial crisis as the moment its physics department shrank and turned towards products and customers. He stayed in the smaller group, praising IBM’s older model of open-ended research while judging that it had not proved sustainable.",
        "His contributions from this period fall into three groups: what gates are needed (1994 and 1995), what physical system could provide them (1997 and 2000), and how to judge any proposal (the 2000 criteria). The academy directory also credits him with work on quantum communication, including remote state preparation.",
      ],
    },
    {
      heading: "Why two-qubit gates are enough",
      paras: [
        "Classical reversible computing needs a three-bit gate such as the Toffoli, which flips a target bit only when two control bits are 1; one- and two-bit reversible gates cannot build every function. Early quantum computing borrowed this picture, and the best result before 1994 used a three-qubit gate. That mattered, because three-body interactions are much harder to engineer than two-body ones.",
        "DiVincenzo’s paper, posted to arXiv on 5 July 1994 and published in Physical Review A, removed the problem. Its abstract states that gates acting on two qubits at a time are enough to build a general quantum circuit, and that the proof uses the commutator algebra of the unitary Lie groups. The idea behind that phrase can be explained without the formal machinery. A quantum gate is generated by a Hamiltonian, an energy operator. If you can switch on Hamiltonians A and B, you can also generate, approximately, the operation associated with their commutator AB − BA, by alternating short pulses of A, B, minus A and minus B. Commutators of two-qubit Hamiltonians that overlap on one qubit produce terms acting on three qubits, and repeating the trick reaches every Hamiltonian on any number of qubits. So a set of two-qubit gates, chosen generically enough, can approximate any unitary operation.",
        "The quantum case escapes the classical obstruction because quantum gates are continuous. A classical reversible gate permutes bit strings, and permutations of two bits never mix in a third. Quantum gates are rotations, and small rotations compose into directions none of the originals pointed along.",
        "The abstract also suggests magnetic resonance on pairs of electron or nuclear spins as a way to perform two-qubit gates, and sketches a “gearbox quantum computer” based on atomic force microscopy. That design was never built. The lasting result is the theorem: every later hardware proposal assumes one- and two-qubit gates only, and this paper is a large part of the reason that assumption is safe.",
      ],
    },
    {
      heading: "Counting gates: the 1995 elementary-gates paper",
      paras: [
        "Universality says a construction exists. Engineers also need to know what it costs. In March 1995 DiVincenzo was one of nine authors, with Adriano Barenco, Charles Bennett, Richard Cleve, Norman Margolus, Peter Shor, Tycho Sleator, John Smolin and Harald Weinfurter, of “Elementary gates for quantum computation”. The abstract states the headline result plainly: all one-qubit gates together with a single two-qubit gate, the controlled-NOT (CNOT), form a universal set. The paper then counts how many of these elementary gates are needed for useful larger gates, including controlled operations with several control qubits, and gives upper and lower bounds and asymptotic counts.",
        "Two remarks in its opening sections stand out. It credits Sleator and Weinfurter with building the Toffoli gate from exactly five two-qubit gates, and it notes that one extra work qubit cuts the cost of gates with m controls from order m² to order m, an early case of trading qubits for shorter circuits.",
        "The CNOT result is why programming kits list CNOT, or an equivalent, as the native two-qubit gate, and why hardware papers lead with two-qubit gate fidelity. The worked example shows the counting for the Toffoli gate with two well-known constructions, both of which we checked by multiplying matrices in Python.",
      ],
      worked: {
        title: "Worked example: how many two-qubit gates does a Toffoli gate cost?",
        steps: [
          "Goal: build the Toffoli gate (controls a and b, target c) from one- and two-qubit gates.",
          "Construction 1 (Sleator and Weinfurter, cited in the 1995 paper as using exactly five two-qubit gates). Let V be a square root of NOT, so that V × V = X. One choice is V = ½ × [[1 + i, 1 − i], [1 − i, 1 + i]].",
          "Sequence: controlled-V from b to c; CNOT from a to b; controlled-V† from b to c; CNOT from a to b; controlled-V from a to c.",
          "Check the controls. a = 0, b = 0: nothing acts. a = 0, b = 1: V then V† cancel. a = 1, b = 0: step 2 sets b to 1, so step 3 applies V†, step 4 resets b, step 5 applies V; they cancel. a = 1, b = 1: step 1 applies V, step 3 is skipped because b is 0 then, step 5 applies V. The target gets V × V = X: the Toffoli gate.",
          "Count: 5 two-qubit gates (3 controlled-V type, 2 CNOTs) and no separate one-qubit gates.",
          "Construction 2 (a standard textbook form, not taken from the 1995 paper): with CNOT as the only two-qubit gate, the usual circuit uses 6 CNOTs, 7 T or T† gates and 2 Hadamards, 15 gates in all.",
          "Why the counts differ: a controlled-V would itself cost two CNOTs plus one-qubit gates on CNOT-only hardware. Gate counts are always relative to a chosen elementary set.",
          "Scaling: with m controls, one extra work qubit cuts the cost from order m² to order m; for m = 10, roughly 100 versus 10 before constant factors.",
        ],
      },
    },
    {
      heading: "A qubit in a quantum dot: the Loss–DiVincenzo proposal",
      paras: [
        "By 1997 trapped ions, nuclear spins in liquids and photons in cavities had all been proposed, and each looked hard to scale on a chip. Loss and DiVincenzo asked whether semiconductor tools could make qubits. Their paper, posted on 10 January 1997 and published in Physical Review A volume 57, makes each qubit the spin of one electron confined in a quantum dot, a tiny semiconductor island holding a controlled number of electrons.",
        "Spin was a deliberate choice. Up and down form a natural two-level system, and spin couples only weakly to the electric fields that dominate semiconductor noise, so coherence can be long. The paper derives a spin master equation to estimate how a magnetic environment degrades the gates.",
        "The two-qubit gate comes from the exchange interaction. When two neighbouring dots are separated by a barrier, an electron in one can tunnel weakly towards the other. Because of the Pauli exclusion principle, the energy of the pair depends on whether their spins form a singlet or a triplet. The paper writes the resulting coupling as a Heisenberg interaction, J(t) multiplied by the dot product of the two spin operators, with an exchange constant J = 4t₀²/u, where t₀ is the tunnelling matrix element and u is the charging energy of a single dot. Lowering the barrier raises t₀ and so raises J. A voltage on a metal gate above the barrier therefore acts as a switch for the interaction.",
        "One-qubit gates come from local magnetic fields. The paper’s conditions became engineering targets: orbital level spacing much larger than the thermal energy, pulses slow compared with ħ divided by that spacing, charging energy larger than the tunnelling energy, and decoherence much slower than switching.",
        "A drawback was the need for fast local magnetic fields. In May 2000 DiVincenzo, Bacon, Kempe, Burkard and Whaley showed in Nature that exchange alone suffices if each logical qubit is encoded in three spins, at a cost of about three times as many qubits and ten times as many two-qubit operations. Experiments took years to catch up: in 2022 Xue and colleagues reported two electron-spin qubits in silicon with an exchange-driven controlled-phase gate at 99.65 per cent fidelity, and the 2025 Clarivate Citation Laureate award to Loss and DiVincenzo was for this model.",
      ],
    },
    {
      heading: "The square root of swap and how fast it can be",
      paras: [
        "The Heisenberg interaction on its own does something simple. If it is switched on so that the time integral of J equals π (in units where ħ = 1), the two spins swap states: up-down becomes down-up. The paper notes that a full swap is not enough for computation, because it only exchanges qubits and conserves total spin. Its key observation is that switching the interaction on for half as long gives the square root of swap, and that two such half-swaps combined with single-spin rotations about the z axis produce a controlled-phase gate, which a basis change on one qubit turns into an XOR, that is a CNOT. With the 1995 result that CNOT plus one-qubit gates are universal, this completes a universal gate set from one electrical pulse shape and local magnetic fields.",
        "The physics of the swap is easy to see. Under the Heisenberg interaction the singlet state of two spins has energy −3J/4 and the three triplet states have energy +J/4, a gap of exactly J. An up-down state is an equal mixture of the singlet and one triplet. After time t the two parts have picked up a relative phase of J t/ħ. When that phase reaches π, up-down has turned into down-up: a swap. When it reaches π/2, the state is halfway, an entangling square root of swap.",
        "This gives a direct formula for gate time: J t/ħ = π/2 means t = πħ/(2J) = h/(4J). Laboratories often quote J as a frequency J/h, so t = 1/(4 × J/h).",
        "The 2022 silicon experiment by Xue and colleagues used an adiabatic controlled-phase gate of 100 nanoseconds instead, with J tunable from below 100 kHz to 20 MHz, in about 320 millitesla where the qubits resonated near 11.99 and 11.89 GHz. Large qubit frequency differences favour a controlled-phase gate, because a swap mixes states of different energy.",
      ],
      worked: {
        title: "Worked example: square-root-of-swap time for a given exchange energy",
        steps: [
          "Formula: under H = J S₁·S₂ the singlet–triplet gap is J. A full swap needs J t/ħ = π, so the square root of swap needs J t/ħ = π/2, giving t = πħ/(2J) = h/(4J).",
          "Constant: h = 4.1357 × 10⁻¹⁵ eV·s, which is the same as 4.1357 µeV·ns. That unit choice makes the arithmetic one line.",
          "Case J = 1 µeV: t = 4.1357 µeV·ns ÷ (4 × 1 µeV) = 1.034 ns. A full swap takes twice as long, about 2.07 ns.",
          "Convert to frequency: J/h = 1 µeV ÷ 4.1357 µeV·ns = 0.2418 per ns, that is 241.8 MHz. So 1 µeV of exchange corresponds to 241.8 MHz.",
          "Case J/h = 20 MHz (the top of the range reported for the 2022 silicon device): t = 1 ÷ (4 × 20 × 10⁶ per second) = 12.5 ns. The corresponding exchange energy is 20 MHz × 4.1357 × 10⁻¹⁵ eV·s = 0.083 µeV.",
          "Lesson: speed is not the bottleneck in principle. A 1 per cent error in the time integral of J gives about a 1 per cent rotation error, so charge noise on J, not speed, limits fidelity.",
        ],
      },
    },
    {
      heading: "The DiVincenzo criteria",
      paras: [
        "By the late 1990s there were many proposals and no common yardstick. IEEE Spectrum dates DiVincenzo’s first statement of five criteria to a 1996 paper. The version everyone cites, “The physical implementation of quantum computation”, was posted on 25 February 2000 for a Fortschritte der Physik special issue on experimental proposals edited by Hoi-Kwong Lo and Samuel Braunstein. Its abstract lists five requirements for computation and two for communication.",
        "The five computational requirements are: a scalable physical system with well-characterised qubits; the ability to initialise the qubits to a simple starting state such as all zeros; decoherence times much longer than the gate time; a universal set of quantum gates; and the ability to measure specific qubits. The two communication requirements are the ability to convert between stationary qubits and “flying” qubits that travel easily, and the ability to send flying qubits faithfully between chosen locations. The paper names photons, encoded in polarisation or spatial mode and sent along optical fibre, as the leading flying qubits, and it mentions electrons moving through solids as another possibility.",
        "The list looks obvious today, but in 2000 each item excluded something. “Scalable” ruled out designs that work for five qubits but not five thousand. Initialisation was a direct challenge to liquid-state NMR, which ran the best small algorithms of the time from a nearly random thermal state; the paper says NMR could not scale until cooling schemes were implemented.",
        "The criteria do not demand a particular qubit, temperature or gate. They ask for capabilities and ratios, which is why the same list has been applied to ions, atoms, spins, circuits and photons for a quarter of a century.",
      ],
      table: {
        caption: "The seven requirements of the 2000 paper, in our own wording, with the kind of figure a laboratory reports for each",
        head: ["No.", "Requirement (our paraphrase)", "Typical figure reported today"],
        rows: [
          ["1", "Scalable system with well-characterised qubits", "Qubit count; measured frequencies, couplings and leakage"],
          ["2", "Initialise qubits to a simple known state", "Reset or state-preparation error, reset time"],
          ["3", "Coherence much longer than gate time", "T1, T2 and gate duration, or error per gate"],
          ["4", "Universal set of gates", "One-qubit and two-qubit gate fidelity"],
          ["5", "Measure individual qubits", "Readout fidelity and duration, often quoted with preparation as SPAM error"],
          ["6", "Convert stationary qubits to flying qubits", "Transduction or photon-collection efficiency"],
          ["7", "Send flying qubits faithfully between places", "Link fidelity, loss per km, entanglement rate"],
        ],
      },
    },
    {
      heading: "Reading the criteria closely: the numbers inside the paper",
      paras: [
        "The 2000 paper is more quantitative than its reputation. It says the error-correction theory of the time needed decoherence times of roughly 10⁴ to 10⁵ gate times, that is random errors of about one in 10⁴ to 10⁵ per gate, and that this ratio does not grow with the size of the computation. It puts the overhead at roughly ten extra qubits per data qubit, growing only logarithmically.",
        "On initialisation, the paper stresses that error correction needs a continuous supply of fresh qubits in a known state. If reset is slow, it suggests a “qubit conveyor belt” that moves qubits out of the working region to be reset, and it notes that measurement can reset faster than natural cooling. Modern processors measure and reset ancillas in every error-correction cycle.",
        "On universality, the paper notes that stabilizer error correction needs nothing beyond one-qubit gates and CNOTs, and it compares two-qubit mechanisms: exchange for quantum dots, a shared vibrational “bus” for ion traps, a cavity photon in cavity QED, and fixed NMR couplings that must be cancelled by refocusing. It warns that a bus adds its own decoherence during the gate.",
        "On measurement, the paper makes a point that is easy to miss. Perfect detectors are not required. If a readout succeeds with efficiency q, copying the answer onto a few more qubits with CNOTs and measuring them all makes the result reliable. The worked example below reproduces the paper’s own illustration with 90 per cent efficiency and extends it.",
      ],
      worked: {
        title: "Worked example: rescuing a 90 per cent readout by copying",
        steps: [
          "Set-up: each readout reports the correct value with probability q = 0.9 and fails otherwise. We copy the answer bit onto two extra qubits with two CNOTs, giving three qubits that carry the same classical value, and measure all three. We take the majority vote.",
          "Majority is correct if all three readouts are correct, or exactly two are: P = q³ + 3q²(1 − q).",
          "Numbers: q³ = 0.729. 3 × 0.81 × 0.1 = 0.243. Total P = 0.729 + 0.243 = 0.972, about 97 per cent. This matches the 97 per cent figure in the 2000 paper.",
          "Five copies (two more CNOTs): P = q⁵ + 5q⁴(1 − q) + 10q³(1 − q)² = 0.59049 + 0.32805 + 0.0729 = 0.99144, above 99 per cent.",
          "Very poor detectors: the paper says efficiency q needs somewhat more than 1/q copies, so q = 0.01 needs a few hundred, assuming perfect CNOTs, independent failures and no other disturbance from measuring.",
        ],
      },
    },
    {
      heading: "Scoring three platforms against the criteria",
      paras: [
        "A good way to use the criteria is a scorecard filled with numbers from specific, dated papers. The table does this for three qubit types, one opened source each. It is a snapshot of single publications, not a ranking, and cells say “not stated in source” where the text gives no number.",
        "Superconducting circuits: Google Quantum AI’s paper “Quantum error correction below the surface code threshold” (arXiv, 24 August 2024) describes a 105-qubit processor with mean T1 of 68 µs and T2 (CPMG) of 89 µs. A distance-7 surface-code memory on 101 qubits had a logical error of 0.143 per cent per cycle and outlived the best physical qubit 2.4 times. Gate errors appear only as distributions in a figure, so we quote no single values.",
        "Trapped ions: a 2023 arXiv paper describes a race-track trapped-ion processor with 32 ytterbium-171 ion qubits and barium-138 ions used for cooling. Its abstract reports average one-qubit gate infidelity of 2.5 × 10⁻⁵, two-qubit gate infidelity of 1.84 × 10⁻³ and state-preparation-and-measurement error of 1.6 × 10⁻³, and the text describes T1 as several minutes. Ions move between zones, which is this design’s answer to the scalability criterion.",
        "Electron spins in silicon: Xue and colleagues, Nature volume 601 (published January 2022), used two electron spins in an isotopically enriched silicon/silicon–germanium double quantum dot, the direct descendant of the 1997 proposal. One-qubit gates averaged 99.72 per cent fidelity (in the one-qubit subspace) and the exchange-driven controlled-phase gate reached 99.65 per cent, measured by gate set tomography. Measured across the full two-qubit space, including crosstalk and idling, the one-qubit figure falls to 99.16 per cent. Two qubits is far from scalable, and the paper does not report readout fidelity for this device.",
      ],
      table: {
        caption: "Three dated publications scored against DiVincenzo’s five computational criteria (figures as stated in each source)",
        head: ["Criterion", "Superconducting, Google Quantum AI (arXiv Aug 2024)", "Trapped ion, race-track processor (arXiv 2023)", "Silicon spin, Xue et al. (Nature, Jan 2022)"],
        rows: [
          ["1. Qubit count", "105 (101 used in distance-7 code)", "32", "2"],
          ["2. Initialisation", "Not stated in source as a single number", "Combined with readout: SPAM 1.6 × 10⁻³", "Not stated in source"],
          ["3. Coherence", "Mean T1 68 µs; T2 (CPMG) 89 µs", "T1 described as several minutes; T2 not stated in source", "T2 not stated in source; CZ gate 100 ns"],
          ["4. Gates", "Shown only as distributions in a figure", "1Q infidelity 2.5 × 10⁻⁵; 2Q infidelity 1.84 × 10⁻³", "1Q 99.72%; CZ 99.65 ± 0.15%"],
          ["5. Measurement", "Repeated in every error-correction cycle; rate shown only in a figure", "Combined with preparation: SPAM 1.6 × 10⁻³", "Sensing-dot readout; fidelity not reported"],
        ],
      },
    },
    {
      heading: "Surface codes and superconducting qubits",
      paras: [
        "In 2009, while still at IBM, DiVincenzo published a short review, “Fault tolerant architectures for superconducting qubits”, in Physica Scripta. Superconducting qubits then had coherence times far shorter than today’s, and most work aimed at better individual qubits. The review asked a different question: what layout and error rates would a fault-tolerant machine need, and what demonstrations should come next?",
        "Its abstract argues that the basic codes had changed little in about fifteen years, but newer work showed how to use them efficiently. Surface codes, close relatives of Kitaev’s toric code, perform logical operations in a flat array with nearest-neighbour coupling, and simulations put their threshold at 0.75 per cent. The review stresses that no non-abelian anyons are involved, and it proposes superconducting demonstrations achievable within a couple of years.",
        "The threshold number explains why the review mattered. In 2000 DiVincenzo had quoted target error rates of 10⁻⁴ to 10⁻⁵ per gate, figures that looked distant for solid-state devices. A threshold near 1 per cent, with a planar layout that suits lithographically made chips, changed the target by more than an order of magnitude. Fifteen years later, the Google 2024 paper described above showed a superconducting surface-code memory whose logical error fell by a factor of 2.14 each time the code distance rose by two, the behaviour expected below threshold.",
        "The worked example compares the dated error rates in this profile with both targets.",
      ],
      worked: {
        title: "Worked example: how far are published two-qubit error rates from the 2000 target and the 2009 threshold?",
        steps: [
          "Targets: the 2000 paper’s error-correction target of 10⁻⁴ per gate (the easier end of its range), and the 0.75 per cent (7.5 × 10⁻³) surface-code threshold simulated in the 2009 review.",
          "Trapped-ion processor (2023): two-qubit infidelity 1.84 × 10⁻³. Compared with the 2000 target: 1.84 × 10⁻³ ÷ 10⁻⁴ = 18.4 times too high. Compared with the 2009 threshold: 7.5 × 10⁻³ ÷ 1.84 × 10⁻³ = 4.1 times below it.",
          "Silicon spins (2022): CZ fidelity 99.65 per cent means an error of 1 − 0.9965 = 0.0035 = 3.5 × 10⁻³. That is 35 times the 2000 target and 0.0035 ÷ 0.0075 = 0.47 of the 2009 threshold, a little under half.",
          "Superconducting surface code (2024): the logical memory error is 0.143 per cent per cycle, 1.43 × 10⁻³. The paper reports that each increase of the code distance by two divides the logical error by Λ = 2.14.",
          "Projection we add (not a claim in the paper): if Λ stayed at 2.14, going from distance 7 to 15 is four steps, dividing the error by 2.14⁴ ≈ 21, to about 6.8 × 10⁻⁵ per cycle. A standard patch of distance d uses about 2d² − 1 qubits (the paper’s distance-7 layout used 101, slightly more than 97), so distance 15 needs about 449.",
          "Lesson: just below threshold, error correction works but the overhead is large; lower physical error raises Λ and shrinks the code needed.",
        ],
      },
      table: {
        caption: "Dated error figures quoted in this profile, set against the 2000 target and the 2009 threshold",
        head: ["Source and date", "Quantity", "Value", "Ratio to 10⁻⁴ target", "Ratio to 0.75% threshold"],
        rows: [
          ["DiVincenzo, arXiv Feb 2000", "Target random error per gate", "10⁻⁴ to 10⁻⁵", "1 (by definition)", "0.013"],
          ["DiVincenzo, Physica Scripta 2009", "Simulated surface-code threshold", "7.5 × 10⁻³", "75", "1"],
          ["Race-track trapped ions, arXiv 2023", "Two-qubit infidelity", "1.84 × 10⁻³", "18.4", "0.25"],
          ["Xue et al., Nature Jan 2022", "CZ error (1 − fidelity)", "3.5 × 10⁻³", "35", "0.47"],
          ["Google Quantum AI, arXiv Aug 2024", "Logical error per cycle, distance 7", "1.43 × 10⁻³", "14.3", "0.19 (a logical, not physical, rate)"],
        ],
      },
    },
    {
      heading: "Jülich, Aachen and Delft",
      paras: [
        "In 2010 the Alexander von Humboldt Foundation granted DiVincenzo one of its Humboldt Professorships. The nomination came jointly from RWTH Aachen University and Forschungszentrum Jülich. The foundation’s page gives the grant year as 2010 in its biography and 2011 in its heading, and Jülich’s 2025 release also says 2011; QuTech and the academy directory give 2010 for the grant, and the foundation’s text says he moved in January 2011. He became director of Theoretical Nanoelectronics at Jülich’s Peter Grünberg Institute and professor at RWTH Aachen’s Institute for Theoretical Quantum Information, inside the Jülich Aachen Research Alliance (JARA).",
        "In the IEEE Spectrum interview he said German researchers have more freedom and flexibility than is common in American universities, and pointed to a long-standing consensus in Germany against frequent changes to science funding. Jülich lists him as director of both the Institute for Theoretical Nanoelectronics (PGI-2) and the JARA Institute for Quantum Information (PGI-11).",
        "From 2011 he also served as an Associate Editor for quantum information at Reviews of Modern Physics. In 2017 he took a secondary professorship in TU Delft’s electrical engineering, mathematics and computer science faculty and joined QuTech. The academy directory credits him with theoretical tools for scalable machines built on electrical circuit models and error correction.",
        "He was elected to the US National Academy of Sciences in 2023, in the Applied Physical Sciences section, and in September 2025 Clarivate named him and Daniel Loss Citation Laureates in physics, an award that, as Jülich explains, goes to scientists whose papers in leading journals are cited especially often. Jülich says he directed its theoretical nanoelectronics institute until July 2025, after fourteen years there, and quotes his hope that his scientific timeline would not “end after these 46 years”.",
      ],
    },
    {
      heading: "What the work did not show, and where the field stands",
      paras: [
        "The limits are worth stating. The 1994 proof is an existence result; efficient compiling came from later work, including the 1995 counting paper and the Solovay–Kitaev theorem. The 1997 paper was a proposal with estimates based on a model magnetic environment; the real noise sources, nuclear spins in the host crystal and charge noise on the gates, took two decades of experiments to understand and reduce.",
        "The 2000 criteria are necessary conditions, not a design. A device can tick all five boxes and still fail to scale because of wiring, heat, crosstalk or the cost of control electronics. DiVincenzo said as much in 2015: he noted that laser-based platforms would “require a laser system for every qubit”, and that quantum-dot machines avoid lasers but need control transistors working at about 4 kelvin, with the heat they dissipate near the qubits an unsolved problem. Those concerns are not captured by the original list, which is about the physics of one qubit and its neighbours rather than the engineering of a million.",
        "The 2000 numbers also reflect the theory of their day. Thresholds near 10⁻⁴ came from concatenated codes; surface codes moved the target to around 1 per cent. Conversely, the paper’s estimate of about ten ancillas per data qubit was optimistic for surface codes, where hundreds of physical qubits per logical qubit are normal at realistic error rates.",
        "On the present state, the dated sources here agree. A superconducting processor ran a surface-code memory below threshold (2024), a trapped-ion processor reached two-qubit errors below 2 × 10⁻³ with 32 qubits (2023), and a two-qubit silicon device reported gate fidelities above 99.5 per cent in the one-qubit subspace and for its CZ gate (2022). None is yet a large fault-tolerant computer. In 2015 DiVincenzo estimated that genuinely new machines were “a decade or so away”.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Two-qubit gates are universal",
      year: "1994",
      description:
        "Proved that gates acting on only two qubits at a time can build any quantum circuit, improving on earlier results that needed three-qubit gates. The argument uses commutators of two-qubit Hamiltonians to reach every operation on many qubits. The result told hardware designers that pairwise interactions are enough, and the paper suggested magnetic resonance on pairs of spins as one route.",
    },
    {
      title: "CNOT plus one-qubit gates, with gate counts",
      year: "1995",
      description:
        "As one of nine authors of “Elementary gates for quantum computation”, helped show that a single entangling gate, the controlled-NOT, together with arbitrary one-qubit rotations is universal. The paper counted the cost of multi-controlled gates, gave bounds for two- and three-qubit gates, and showed that one work qubit reduces the cost of m-controlled gates from order m² to order m.",
    },
    {
      title: "Electron spin qubits in quantum dots (with Daniel Loss)",
      year: "1997",
      description:
        "Proposed using the spin of one electron in a semiconductor quantum dot as a qubit, with two-qubit gates from the exchange interaction switched by gate voltages and one-qubit gates from local magnetic fields. Showed that half a swap pulse, the square root of swap, plus one-qubit rotations gives a CNOT. Silicon spin-qubit processors today follow this blueprint.",
    },
    {
      title: "The DiVincenzo criteria",
      year: "2000",
      description:
        "Set out five requirements for a quantum computer (scalable well-characterised qubits, initialisation, long coherence compared with gate time, a universal gate set, qubit-specific measurement) and two for quantum communication (converting to flying qubits and transmitting them). The paper attached quantitative targets, including coherence of 10⁴ to 10⁵ gate times, and discussed how each platform of the time measured up.",
    },
    {
      title: "Universal computation from exchange alone",
      year: "2000",
      description:
        "With Bacon, Kempe, Burkard and Whaley, showed that the Heisenberg exchange interaction alone can perform any quantum computation if each logical qubit is encoded in three spins, removing the need for fast local magnetic fields at a cost of roughly three times as many qubits and ten times as many two-qubit operations.",
    },
    {
      title: "Surface-code architecture for superconducting qubits",
      year: "2009",
      description:
        "Reviewed fault-tolerance theory for superconducting hardware, pointing to planar surface codes with a simulated threshold of 0.75 per cent and nearest-neighbour coupling as a realistic target. Proposed near-term superconducting demonstrations as steps towards that architecture, a direction later followed by several groups and reflected in surface-code memories operated below threshold in 2024.",
    },
  ],
  honors: [
    { year: "1999", name: "Fellow of the American Physical Society" },
    { year: "2010", name: "Alexander von Humboldt Professorship (nominated by RWTH Aachen University and Forschungszentrum Jülich; taken up in 2011)" },
    { year: "2023", name: "Member, US National Academy of Sciences (Section 33, Applied Physical Sciences; secondary Section 13, Physics)" },
    { year: "2025", name: "Clarivate Citation Laureate in physics, shared with Daniel Loss" },
  ],
  publications: [
    {
      title: "Two-bit gates are universal for quantum computation",
      year: "1995",
      venue: "Physical Review A 51 (arXiv July 1994)",
      url: "https://arxiv.org/abs/cond-mat/9407022",
    },
    {
      title: "Elementary gates for quantum computation (with A. Barenco, C. H. Bennett, R. Cleve, N. Margolus, P. Shor, T. Sleator, J. Smolin and H. Weinfurter)",
      year: "1995",
      venue: "Physical Review A 52",
      url: "https://arxiv.org/abs/quant-ph/9503016",
    },
    {
      title: "Quantum computation with quantum dots (with D. Loss)",
      year: "1998",
      venue: "Physical Review A 57 (arXiv January 1997)",
      url: "https://arxiv.org/abs/cond-mat/9701055",
    },
    {
      title: "The physical implementation of quantum computation",
      year: "2000",
      venue: "Fortschritte der Physik 48",
      url: "https://arxiv.org/abs/quant-ph/0002077",
    },
    {
      title: "Universal quantum computation with the exchange interaction (with D. Bacon, J. Kempe, G. Burkard and K. B. Whaley)",
      year: "2000",
      venue: "Nature",
      url: "https://arxiv.org/abs/quant-ph/0005116",
    },
    {
      title: "Fault tolerant architectures for superconducting qubits",
      year: "2009",
      venue: "Physica Scripta T137",
      url: "https://arxiv.org/abs/0905.4839v2",
    },
  ],
  legacy: [
    "The criteria are DiVincenzo’s most visible legacy. Hardware reviews and roadmaps commonly organise progress under his headings, and the list survived because it asks for capabilities and ratios rather than a particular technology.",
    "Spin qubits in silicon descend directly from the 1997 proposal: gate-defined dots, exchange-based two-qubit gates and isotopically purified silicon all extend the design he and Daniel Loss wrote down, and the 2025 Citation Laureate award was for that model.",
    "The universality results of 1994 and 1995 are absorbed so thoroughly that papers relying on them rarely cite them: every compiler that breaks a multi-qubit operation into CNOTs and rotations uses them.",
    "His 2009 review is part of the reason surface codes became the default error-correction target for superconducting hardware. And his institutional work, fourteen years building theoretical nanoelectronics and quantum information groups in Jülich and Aachen, with a further link to Delft, gave him a second career as a builder of research groups after twenty-five years in industry.",
  ],
  misconceptions: [
    {
      myth: "The DiVincenzo criteria are five rules for any quantum technology.",
      fact: "The 2000 paper lists five requirements for computation and two more for communication, seven in all. The extra two, converting between stationary and flying qubits and transmitting flying qubits faithfully, matter for quantum networks and modular machines, and are often left out of summaries.",
    },
    {
      myth: "Meeting all the DiVincenzo criteria means a platform can build a useful quantum computer.",
      fact: "The criteria are necessary conditions about qubits and gates. They do not cover wiring, heat load, control electronics, crosstalk or error-correction overhead at large scale. DiVincenzo himself pointed in 2015 to control transistors at about 4 kelvin and their heat as an unsolved problem for quantum-dot machines.",
    },
    {
      myth: "Spin qubits were invented in the 2010s by silicon chip companies.",
      fact: "The proposal to use a single electron’s spin in a quantum dot as a qubit, with exchange gates switched by electrode voltages, was posted by Loss and DiVincenzo in January 1997 and published in Physical Review A volume 57. Silicon devices of the 2020s implement that blueprint with better materials and control.",
    },
  ],
  faq: [
    {
      q: "What are the DiVincenzo criteria, in one list?",
      a: "Five requirements for computing: a scalable physical system with well-characterised qubits; the ability to initialise qubits to a simple state; decoherence times much longer than gate times; a universal set of quantum gates; and the ability to measure specific qubits. Two more for communication: the ability to convert stationary qubits into flying qubits and back, and the ability to send flying qubits faithfully between chosen places. The list appears in his 2000 paper “The physical implementation of quantum computation”, written for a Fortschritte der Physik special issue.",
    },
    {
      q: "What did the 1994 universality paper prove?",
      a: "That gates acting on just two qubits at a time are enough to construct any quantum computation. Classical reversible logic needs a three-bit gate such as the Toffoli, and earlier quantum results had also needed three-qubit gates. DiVincenzo used commutators of two-qubit operations to show that they generate every multi-qubit operation. Practically, this means no hardware ever needs a true three-body interaction, which would be far harder to engineer.",
    },
    {
      q: "How does a Loss–DiVincenzo spin qubit perform a two-qubit gate?",
      a: "Two neighbouring dots each hold one electron. Lowering the barrier between them with a gate voltage lets the electrons tunnel slightly, which switches on the exchange interaction J. Leaving J on long enough for a phase of π swaps the two spins; half that time gives the square root of swap, an entangling gate. Two square-root-of-swap pulses with one-qubit z rotations make a controlled-phase gate, and changing basis on one qubit turns it into a CNOT.",
    },
    {
      q: "What was his contribution to surface codes?",
      a: "He did not invent the surface code, which comes from Kitaev’s toric code and later work by others. His 2009 review in Physica Scripta argued that surface codes, with a simulated threshold of 0.75 per cent and only nearest-neighbour couplings in a flat array, were a realistic architecture for superconducting qubits, and it proposed near-term demonstrations. Superconducting surface-code memories operated below threshold in 2024.",
    },
    {
      q: "What is a flying qubit?",
      a: "A qubit made to travel, as opposed to a stationary qubit that stores and processes information. The 2000 paper named photons, encoded in polarisation or spatial mode and sent through optical fibre, as the leading candidate, and mentioned electrons moving through solids. Criteria six and seven ask for conversion between the two kinds and for faithful transmission.",
    },
    {
      q: "Where has DiVincenzo worked?",
      a: "He studied electrical engineering at the University of Pennsylvania (PhD 1983), spent two years as a postdoc at Cornell, and worked at IBM’s Watson Research Center from 1985 to 2011. In January 2011 he moved to Forschungszentrum Jülich, as director of Theoretical Nanoelectronics at the Peter Grünberg Institute, and to RWTH Aachen. Since 2017 he has also held a secondary professorship at TU Delft and a place at QuTech.",
    },
    {
      q: "What honours has he received?",
      a: "The sources we checked list Fellowship of the American Physical Society (1999), an Alexander von Humboldt Professorship (granted 2010, taken up 2011), membership of the US National Academy of Sciences (2023) and a 2025 Clarivate Citation Laureate award in physics shared with Daniel Loss. We list only honours an opened source names.",
    },
    {
      q: "Did DiVincenzo think large quantum computers were close?",
      a: "In 2015 he told IEEE Spectrum that he thought the field was “a decade or so away from some really new machines” that would partly fulfil what researchers had imagined since 1993. In the same interview he pointed to hard engineering problems, such as needing a laser system for every qubit in laser-based platforms and the heat from cryogenic control electronics for quantum dots.",
    },
  ],
  famousQuote: {
    text: "Landauer was quite important in the original discussions of quantum computing because he provided a skeptical point of view.",
    source: "Interview by Alexander Hellemans, IEEE Spectrum, 2 October 2015",
  },
  related: [
    { label: "Spin qubit (dictionary)", href: "/dictionary/spin-qubit" },
    { label: "Quantum dot (dictionary)", href: "/dictionary/quantum-dot" },
    { label: "Universal gate set (dictionary)", href: "/dictionary/universal-gate-set" },
    { label: "Toffoli gate (dictionary)", href: "/dictionary/toffoli-gate" },
    { label: "Surface code (dictionary)", href: "/dictionary/surface-code" },
    { label: "Threshold theorem (dictionary)", href: "/dictionary/threshold-theorem" },
    { label: "Universal gate sets (lesson)", href: "/learn/universal-gate-sets" },
    { label: "Qubit types at a glance", href: "/learn/qubit-types-at-a-glance" },
    { label: "Spin qubit lab", href: "/spin-qubit-lab" },
  ],
  relatedPeople: ["charles-bennett", "rolf-landauer", "peter-shor", "alexei-kitaev", "john-martinis", "isaac-chuang"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Alexander von Humboldt Foundation: Humboldt Professorship 2011, David DiVincenzo",
      url: "https://www.humboldt-foundation.de/en/entdecken/newsroom/dossier-alexander-von-humboldt-professur/david-divincenzo",
      note: "Birth year 1959 and country, PhD 1983 at Penn, Cornell postdoc, IBM from 1985, move in January 2011 to RWTH Aachen and Jülich, and nominating institutions. The page gives both 2010 and 2011 for the professorship.",
    },
    {
      title: "QuTech: David DiVincenzo profile",
      url: "https://qutech.nl/person/david-divincenzo/",
      note: "IBM 1985–2011, Humboldt Professorship 2010, APS Fellow 1999, Reviews of Modern Physics associate editor from 2011, TU Delft secondary appointment and QuTech membership since 2017.",
    },
    {
      title: "US National Academy of Sciences: member directory entry for David P. DiVincenzo",
      url: "https://www.nasonline.org/directory-entry/david-p-divincenzo-m0znao",
      note: "Election in 2023 with sections 33 and 13; all three degrees in electrical engineering at Penn; two-year Cornell LASSP postdoc; 25 years at IBM; early materials topics and quantum information since 1993.",
    },
    {
      title: "Forschungszentrum Jülich press release: David DiVincenzo named 2025 Clarivate Citation Laureate",
      url: "https://www.fz-juelich.de/en/news/archive/press-release/2025/david-divincenzo-named-2025-clarivate-citation-laureate",
      note: "25 September 2025 release: award shared with Daniel Loss, list of the five criteria, director until July 2025, 14 years in Jülich, PGI-2 and PGI-11, and two short quotations used in this profile.",
    },
    {
      title: "IEEE Spectrum: David DiVincenzo on his tenure at IBM and the future of quantum computing (2 October 2015)",
      url: "https://spectrum.ieee.org/david-divincenzo-on-his-tenure-at-ibm-and-the-future-of-quantum-computing",
      note: "Interview by Alexander Hellemans: interest in quantum computing from about 1993, Landauer and Bennett at IBM, effect of Shor’s algorithm, IBM’s 1993 crisis, the move to Jülich, and his views on lasers, cryogenic electronics and timelines. Source of the famous quote.",
    },
    {
      title: "arXiv cond-mat/9407022: Two-bit gates are universal for quantum computation",
      url: "https://arxiv.org/abs/cond-mat/9407022",
      note: "Submission date 5 July 1994, Physical Review A DOI, Lie-algebra commutator proof, improvement on three-bit results, magnetic-resonance and gearbox proposals.",
    },
    {
      title: "arXiv quant-ph/9503016: Elementary gates for quantum computation",
      url: "https://arxiv.org/abs/quant-ph/9503016",
      note: "Authors, 23 March 1995 submission, CNOT plus one-qubit gates universal. We also read the opening sections in arXiv’s full-text rendering for the five-gate Toffoli citation and the order m² to order m reduction with one work qubit.",
    },
    {
      title: "arXiv cond-mat/9701055: Quantum computation with quantum dots",
      url: "https://arxiv.org/abs/cond-mat/9701055",
      note: "Loss and DiVincenzo, posted 10 January 1997, Physical Review A 57 DOI. Full-text rendering read for J = 4t₀²/u, swap and square-root-of-swap conditions, XOR construction and validity conditions.",
    },
    {
      title: "arXiv quant-ph/0002077: The physical implementation of quantum computation",
      url: "https://arxiv.org/abs/quant-ph/0002077",
      note: "Posted 25 February 2000; five plus two requirements. Full-text rendering read for the 10⁴–10⁵ coherence ratio, ten ancillas per data qubit, conveyor belt, NMR remarks, 90 and 97 per cent measurement example, and flying qubits.",
    },
    {
      title: "arXiv quant-ph/0005116: Universal quantum computation with the exchange interaction",
      url: "https://arxiv.org/abs/quant-ph/0005116",
      note: "Authors, May 2000 submission, Nature DOI, and the overhead of about three times as many qubits and ten times as many two-qubit operations.",
    },
    {
      title: "arXiv 0905.4839: Fault tolerant architectures for superconducting qubits",
      url: "https://arxiv.org/abs/0905.4839v2",
      note: "Posted 29 May 2009, Physica Scripta T137 DOI; surface codes related to the toric code, simulated threshold of 0.75 per cent, no non-abelian anyons, proposed near-term demonstrations.",
    },
    {
      title: "PubMed Central: Xue et al., Quantum logic with spin qubits crossing the surface code threshold (Nature 601, 2022)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8770146",
      note: "Two electron spins in a 28Si/SiGe double dot, one-qubit fidelity 99.72 per cent, CZ 99.65 ± 0.15 per cent, 100 ns CZ gate, J range below 100 kHz to 20 MHz, about 320 mT field.",
    },
    {
      title: "arXiv 2408.13687 (HTML): Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/html/2408.13687v1",
      note: "Google Quantum AI paper submitted 24 August 2024: 105-qubit processor, mean T1 68 µs, T2 CPMG 89 µs, distance-7 memory on 101 qubits, 0.143 per cent logical error per cycle, Λ = 2.14, 2.4 times the best physical qubit lifetime.",
    },
    {
      title: "arXiv 2305.03828 (full-text rendering): A race track trapped-ion quantum processor",
      url: "https://ar5iv.labs.arxiv.org/html/2305.03828",
      note: "32 ytterbium-171 qubits with barium-138 coolant ions; one-qubit infidelity 2.5 × 10⁻⁵, two-qubit infidelity 1.84 × 10⁻³, SPAM error 1.6 × 10⁻³, T1 of several minutes.",
    },
  ],
};
