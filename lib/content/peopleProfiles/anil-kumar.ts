import type { Person } from "../people";

export const person: Person = {
  slug: "anil-kumar",
  name: "Anil Kumar",
  born: "1941",
  died: "2024",
  nationality: "Indian (the TWAS fellows directory lists his nationality as India); career in India, the United States and Switzerland",
  field: "Nuclear magnetic resonance: multidimensional NMR spectroscopy, NMR imaging, relaxation and NMR quantum information processing",
  affiliations: [
    "Indian Institute of Science, Bangalore (Department of Physics and NMR Facility, from January 1977; Professor 1990–2003; Honorary Professor 2003–08)",
    "ETH Zurich (research associate with R. R. Ernst, 1973–76; with Ernst and K. Wüthrich, 1979–80)",
    "Indian Institute of Technology Kanpur (PhD, 1964–1969)",
    "Meerut College, Meerut (MSc 1961; Lecturer in Physics 1961–64)",
    "Georgia Institute of Technology, Atlanta (postdoctoral researcher, 1969–70)",
    "University of North Carolina at Chapel Hill (postdoctoral researcher 1970–72; visiting professor 1989–90)",
    "National Academy of Sciences, India (Senior Scientist, 2012–16; Platinum Jubilee Fellow)",
  ],
  era: "experiments",
  shortBio:
    "IISc Bangalore NMR physicist who helped pioneer 2D NMR imaging and protein NOESY at ETH Zurich, then led early NMR quantum computing experiments in India.",
  whyTheyMatter:
    "Anil Kumar worked at two turning points in nuclear magnetic resonance. In Richard Ernst’s Zurich laboratory in the 1970s he co-authored the 1975 paper on NMR Fourier zeugmatography, the two-dimensional Fourier method for imaging, and in 1979–80 he ran the first two-dimensional NOESY experiment on a protein, a step towards solving protein structures in solution. Back at the Indian Institute of Science, his group turned the spectroscopist’s tools into a quantum computing toolkit: transition-selective pulses for logic gates and pseudo-pure states, the Deutsch–Jozsa algorithm on two and three qubits, strongly coupled spins in liquid crystals, a five-qubit oriented molecule and quadrupolar nuclei carrying two qubits in one nucleus. His papers also show where NMR qubits run out of room.",
  life: [
    { year: "1941", event: "Born on 25 June 1941, according to his IISc CV and the ISMAR obituary; neither gives a birthplace." },
    { year: "1961", event: "First-class MSc at Meerut College, then part of Agra University; Lecturer in Physics there until 1964." },
    { year: "1964\u20131969", event: "Doctoral work at IIT Kanpur under B. D. N. Rao; PhD in 1969." },
    { year: "1969\u201372", event: "Postdoctoral research at Georgia Tech with Sydney Gordon, then at the University of North Carolina at Chapel Hill with Charles Johnson." },
    { year: "1973\u201376", event: "Research associate with Richard R. Ernst at ETH Zurich." },
    { year: "1975", event: "Publishes “NMR Fourier zeugmatography” with Dieter Welti and Ernst in the Journal of Magnetic Resonance." },
    { year: "1977", event: "Joins the IISc Department of Physics in January as Senior Scientific Officer and Resident-in-Charge of the NMR facility." },
    { year: "1979\u201380", event: "Back at ETH on a joint Ernst and Wüthrich project, runs the first 2D NOESY experiment on a protein, BPTI." },
    { year: "1982\u20131990", event: "Promoted at IISc to Assistant Professor (1982), Associate Professor (1984) and Professor (1990)." },
    { year: "1994\u201397", event: "Chairman of the IISc Department of Physics and MSIL Chair Professor." },
    { year: "1999", event: "With Kavita Dorai and Arvind, posts the selective-pulse quantum logic and Deutsch–Jozsa preprint, published in Physical Review A in 2000." },
    { year: "2000\u201303", event: "President of the National Magnetic Resonance Society of India." },
    { year: "2003\u201308", event: "Honorary Professor at IISc and Raja Ramanna Fellow of the Department of Atomic Energy." },
    { year: "2004", event: "With Ranabir Das and Rangeet Bhattacharyya, reports a five-qubit processor in an oriented molecule." },
    { year: "2024", event: "Dies on 9 November 2024, aged 83, after a brief illness." },
  ],
  story: [
    {
      heading: "Education, postdoctoral years and Zurich",
      paras: [
        "The sources we opened say little about Anil Kumar’s early life. His IISc curriculum vitae gives his date of birth as 25 June 1941 but no birthplace, and the IISc and ISMAR obituaries add none, so we leave it out. He took a first-class MSc at Meerut College, then affiliated to Agra University, in 1961 and taught there as a Lecturer in Physics until 1964. He then did doctoral work at IIT Kanpur, receiving his PhD in 1969; ISMAR names his supervisor as B. D. N. Rao.",
        "Most of the 1970s were spent abroad. His CV lists postdoctoral posts at the Georgia Institute of Technology (1969–70) and the University of North Carolina at Chapel Hill (1970–72); ISMAR names his hosts as Sydney Gordon and Charles Johnson. From 1973 to 1976 he was a research associate with Richard R. Ernst at ETH Zurich. ISMAR credits him with two firsts there: the first observation of transient oscillations in cross-polarisation dynamics in solids, and, with Ernst, the first two-dimensional Fourier imaging experiment.",
        "The imaging work appeared in 1975 as “NMR Fourier zeugmatography” by Kumar, Dieter Welti and Ernst in the Journal of Magnetic Resonance, volume 18, pages 69–83. Its abstract stresses high sensitivity and simplicity in both the experiment and the computation. Kumar joined IISc in January 1977 but returned to ETH from August 1979 to July 1980, for a project shared by Ernst and Kurt Wüthrich.",
        "That background shapes the rest of this profile. Kumar was a physicist trained in spectroscopy. When his group took up quantum computing in the late 1990s, it thought in terms of individual transitions between energy levels, selective pulses that touch one line and leave its neighbours alone, and two-dimensional experiments that map which lines share a level. Those habits decided how it built logic gates and why it used molecules that other groups tended to avoid.",
      ],
    },
    {
      heading: "A primer: what an NMR spectrometer actually measures",
      paras: [
        "Many atomic nuclei carry spin. A proton, carbon-13 or fluorine-19 nucleus has spin one half, so in a strong magnetic field it has two energy levels, often called up and down. The gap corresponds to a radio frequency, the Larmor frequency, about 42.58 MHz per tesla for protons. Spectrometers are named by their proton frequency: a 400 MHz instrument has a field of about 9.4 tesla and a 500 MHz instrument about 11.7 tesla.",
        "The exact frequency of each nucleus depends slightly on its chemical surroundings. This chemical shift, measured in parts per million (ppm), tells apart protons in different parts of a molecule; in the 1999 IISc paper on selective pulses, the three protons of 2,3-dibromopropionic acid sit at 3.91, 3.69 and 4.48 ppm. Nuclei in the same molecule also feel each other through the chemical bonds. This scalar or J coupling, a few hertz to a few hundred hertz, splits each line into a multiplet that reveals which nuclei are neighbours.",
        "In the language of quantum computing, each spin-half nucleus is a qubit, the two Zeeman levels are its basis states, and the J coupling is a built-in two-qubit interaction. Radio-frequency pulses rotate spins on the Bloch sphere, so a pulse that turns a spin through 180 degrees is a NOT gate and a 90 degree pulse makes an equal superposition. Free evolution under the J coupling produces a conditional phase, which is the raw material for a controlled-NOT gate.",
        "Two features make NMR unlike a textbook quantum computer. The sample is an ensemble of an enormous number of identical molecules, each a small processor, and the spectrometer records their summed signal. And the spins are barely polarised at room temperature: the population excess is set by hν/kT, below one part in ten thousand for protons at 500 MHz and 300 K. Every technique in Kumar’s quantum computing papers is a way of working with that tiny excess.",
      ],
      worked: {
        title: "How small is the thermal signal in a 500 MHz magnet?",
        steps: [
          "The polarisation of spin-half nuclei at high temperature is roughly hν/2kT, and the population excess per level pair scales with hν/kT. We compute hν/kT.",
          "Planck’s constant h = 6.626 × 10^-34 J s and the proton frequency ν = 500 × 10^6 Hz give hν = 3.31 × 10^-25 J.",
          "Boltzmann’s constant k = 1.381 × 10^-23 J/K at T = 300 K gives kT = 4.14 × 10^-21 J.",
          "The ratio hν/kT = 3.31 × 10^-25 / 4.14 × 10^-21 ≈ 8.0 × 10^-5. At 400 MHz the same calculation gives about 6.4 × 10^-5.",
          "So only about 4 molecules in every 100,000 contribute a net excess per spin. The rest cancel. This is why NMR quantum computing needs special preparation steps, called pseudo-pure states, before it can imitate a pure quantum register.",
        ],
      },
    },
    {
      heading: "Fourier zeugmatography: imaging with two Fourier transforms",
      paras: [
        "The 1975 paper by Kumar, Welti and Ernst solved a practical problem: how to turn NMR signals from an extended object into a picture. A nucleus precesses at a frequency proportional to the field it feels. If a field gradient makes the field rise steadily along one direction, position along that direction becomes frequency, and a Fourier transform of the signal gives a profile of the object. For scale: protons shift by about 42.58 MHz per tesla, so a gradient of 10 millitesla per metre spreads their frequencies by about 4,260 Hz across each centimetre.",
        "Getting a two-dimensional image needs a second encoding. The paper applies a sequence of pulsed gradients during a series of free induction decays. In modern terms, a gradient along one axis is switched on for a variable time before acquisition, imprinting a phase that depends on position along that axis, while a gradient along a second axis during acquisition turns the second coordinate into frequency. Repeating with different evolution times builds a two-dimensional data set, and a two-dimensional Fourier transform turns it into an image; a third gradient gives three dimensions.",
        "The same logic, an evolution period that encodes one quantity and a detection period that records another, underlies two-dimensional NMR spectroscopy. The phase and frequency encoding described here remains the backbone of how MRI scanners form images.",
        "Kumar’s later group used gradients for another purpose: to destroy unwanted coherence. A gradient pulse makes spins in different parts of the tube precess at different rates, so transverse magnetisation fans out and averages to zero while populations are untouched. The logical labelling method described later depends on this trick.",
      ],
    },
    {
      heading: "The 1979–80 NOESY experiment on a protein",
      paras: [
        "Kumar joined IISc in January 1977 as Senior Scientific Officer in the Department of Physics and Resident-in-Charge of the NMR facility. During his 1979–80 return to Zurich he ran, according to the ISMAR obituary, the first two-dimensional NOESY experiment on a protein: basic pancreatic trypsin inhibitor (BPTI), measured on a 360 MHz spectrometer between 23 December 1979 and 3 January 1980. The obituary says this opened the way to determining three-dimensional structures of biomolecules in solution.",
        "NOESY stands for nuclear Overhauser effect spectroscopy. The nuclear Overhauser effect is a transfer of magnetisation between nuclei that are close in space, driven by their fluctuating dipolar interaction as the molecule tumbles. Its strength falls off very steeply with distance, roughly as the inverse sixth power, so in practice it is seen only between protons a few ångströms apart. In a two-dimensional NOESY spectrum, a cross peak between two proton frequencies says that those two protons are near each other in the folded molecule, even if they are far apart along the chain.",
        "Earlier methods found such contacts one at a time, by saturating one line and watching others change. A 2D NOESY experiment records the whole network in one measurement. Collect enough contacts, assign each peak to a specific proton, and the folded structure can be computed.",
        "The habit these experiments trained, treating a spin system as a network of levels and transitions that two-dimensional experiments can map, reappears twenty years later in his group’s Z-COSY maps of qubit energy levels.",
      ],
    },
    {
      heading: "Building a career and a community at IISc",
      paras: [
        "Kumar spent the rest of his formal career at IISc: Senior Scientific Officer (1977–82), Assistant Professor (1982–84), Associate Professor (1984–90) and Professor (1990–2003), according to his CV. He chaired the Department of Physics from 1994 to 1997, held the MSIL Chair Professorship in those years, and was Joint Convener (1984–94) and Convener (1998–2003) of the NMR facility. The IISc condolence note confirms the appointment, the promotions and both roles.",
        "He held visiting professorships at Chapel Hill (1989–90), Indiana University–Purdue University Indianapolis (1994), the École Normale Supérieure in Paris on a Chaire Condorcet (1998) and the University of Michigan (1998–99). After formal retirement he was Honorary Professor at IISc and a Raja Ramanna Fellow of the Department of Atomic Energy (both 2003–08), then held a Ramanna Fellowship of the Department of Science and Technology (2008–10), honorary professorships at the Centre for Bio-Medical Research in Lucknow and at IISER Mohali, and a post as Senior Scientist of the National Academy of Sciences, India (2012–16).",
        "His service included the councils of ISMAR (2004–13) and the Indian National Science Academy (2013–15), the editorial boards of Concepts in Magnetic Resonance and the Indian Academy of Sciences journal Resonance, and the presidency of the National Magnetic Resonance Society of India (2000–03).",
        "ISMAR credits him with popularising modern NMR methods in India. The IISc note lists his research themes: multiple-quantum phenomena, cross-correlated relaxation, multidimensional NMR, strong-coupling effects and quantum computation with NMR; ISMAR adds solid-state sideband suppression, transition-selective pulses and nuclear quadrupole resonance. Malcolm Levitt, quoted by ISMAR, called him “one of the most outstanding Indian NMR spectroscopists” and the “owner of the most infectious chuckle in NMR”.",
      ],
    },
    {
      heading: "From spectroscopy to qubits: how NMR became a quantum computer",
      paras: [
        "The 2002 IISc preprint on strongly coupled spins notes that NMR had led in demonstrating quantum algorithms with coupled nuclear spins as qubits. The reasons are visible in the primer. Nuclear spins are well isolated: the 1999 IISc paper quotes T1 of about 3.4 to 4.6 seconds and T2 of about 1 second for its molecules. Pulses give precise single-qubit rotations, and J couplings provide two-qubit interactions.",
        "The obstacle is the starting state. An algorithm expects a definite register state such as |000⟩, but a room-temperature sample is almost maximally mixed. Jonathan Jones’s 2010 review, Quantum Computing with NMR, describes the standard answer: a pseudo-pure state, equal to (1 − ε) times the identity divided by 2^n plus ε times a pure state. The identity part gives no signal and is unchanged by gates, so the signal behaves as if the register were pure, scaled down by ε. Jones notes that no unitary operation alone turns thermal equilibrium into such a state; some averaging or non-unitary step is needed.",
        "By the late 1990s three routes were in use: temporal averaging, which adds experiments with permuted starting populations; spatial averaging, which uses gradients to cancel unwanted parts; and logical labelling, where an extra qubit marks a subsystem that behaves as pure. Kumar’s group added a spectroscopist’s tool: transition-selective pulses, long weak pulses tuned to one spectral line, which move population between exactly two energy levels.",
        "Seen from the energy-level diagram, many logic operations are permutations of populations. A controlled-NOT swaps the populations of |10⟩ and |11⟩ and leaves |00⟩ and |01⟩ alone. In the spectrum that swap is a single line of the target spin, the one belonging to the control in state 1, so a selective 180 degree pulse on that line is a controlled-NOT.",
      ],
    },
    {
      heading: "Transition-selective pulses, pseudo-pure states and portmanteau gates",
      paras: [
        "The approach was set out in the 1999 preprint “Implementing quantum logic operations, pseudo-pure states and the Deutsch–Jozsa algorithm using non-commuting selective pulses in NMR” by Kavita Dorai, Arvind and Anil Kumar, published in Physical Review A in 2000 (volume 61, article 042306). Dorai and Kumar were at the IISc Department of Physics, Kumar also at its Sophisticated Instruments Facility, and Arvind at the Department of Physics of Guru Nanak Dev University, Amritsar.",
        "The paper prepared pseudo-pure states by logical labelling, with one spin, A, as the label, and proposed three selective-pulse routes: inverting two unconnected single-quantum transitions of A; inverting a double-quantum and then a single-quantum transition; or a single-quantum followed by a zero-quantum transition. Each leaves the other spins, within one value of the label, with the population pattern of a pure state. The experiments used three protons in 2,3-dibromopropionic acid, and two protons plus a fluorine in 4-fluoro,7-nitro benzofurazan, with J couplings of 8.1, 8.01 and 3.81 Hz.",
        "The paper also introduced “portmanteau” gates: single pulse sequences that perform two or three operations at once, such as SWAP with XOR, or XOR, SWAP and NOT together. A SWAP exchanges the populations of |01⟩ and |10⟩, an inversion of a zero-quantum transition, built here from a cascade of three selective 180 degree pulses. Selective pulses on transitions that share a level do not commute, so their order matters, as the title flags. These gates ran on the two-spin molecule coumarin and were read out with small 10 degree detection pulses.",
        "The price of selectivity is time. To hit one line without disturbing its neighbour, a pulse must be long enough that its frequency spread is smaller than the smallest line spacing. The paper reports rectangular selective pulses of 100 to 263 ms for couplings of 9.55 Hz down to 3.8 Hz.",
      ],
      worked: {
        title: "A decoherence budget for selective pulses",
        steps: [
          "A rectangular pulse of length t has a frequency spread of order 1/t. To resolve a line spacing J, the pulse length should be at least about 1/J.",
          "For J = 9.55 Hz: 1/9.55 ≈ 0.105 s, matching the 100 ms end of the reported range. For J = 3.8 Hz: 1/3.8 ≈ 0.263 s, matching the 263 ms end.",
          "With T2 ≈ 1 s, transverse coherence decays roughly as exp(−t/T2). After one 263 ms pulse, about exp(−0.263) ≈ 0.77 of it remains.",
          "A SWAP built from three such pulses takes about 3 × 0.263 ≈ 0.79 s, after which about exp(−0.79) ≈ 0.45 remains, if coherence were at stake throughout.",
          "Population transfers are limited by the longer T1 (3.4 to 4.6 s here) rather than T2, which helps, but the estimate shows why selective-pulse circuits must stay short and why stronger couplings were attractive.",
        ],
      },
    },
    {
      heading: "Deutsch–Jozsa with spins, and when entanglement is really needed",
      paras: [
        "The Deutsch–Jozsa problem is the standard first quantum algorithm. A function of N bits is promised to be constant or balanced (0 on exactly half the inputs). A classical program that must be certain may need 2^(N−1) + 1 evaluations, because one answer on half the inputs does not yet rule out a balanced function. The quantum algorithm decides with one evaluation, by putting the inputs into superposition, applying the function as a unitary and interfering the results.",
        "The 1999 IISc paper ran the one-bit case on 5-nitro furaldehyde on a 400 MHz spectrometer. Of the four one-bit functions, two are constant and two balanced (f(x) = x and NOT x). Each became a unitary built from selective pulses: nothing for constant 0, a spin-selective 180 degree pulse for constant 1, and transition-selective pulses for the balanced pair. The answer showed as the presence or absence of lines. The abstract reports two- and three-qubit versions.",
        "A companion preprint, “Quantum entanglement in the NMR implementation of the Deutsch–Jozsa algorithm” by Arvind, Dorai and Kumar (September 1999), asked when the algorithm actually creates entanglement. For the one-bit and two-bit problems, they found, the qubits stay unentangled, so no spin–spin interaction is needed. Entanglement becomes essential only for three bits, where the team used the molecule’s J couplings to entangle.",
        "This is a useful caution for readers. A successful small Deutsch–Jozsa demonstration does not by itself show any quantum advantage, because the smallest instances can be run without entanglement. The paper locates the boundary concretely, which is the kind of result that helps separate what an experiment tests from what it is sometimes said to test.",
      ],
      table: {
        caption: "Size of the Deutsch–Jozsa problem for N input bits (counts computed from the definitions; the classical query count and the 2 constant and 6 balanced functions for N = 2 match the IISc papers)",
        head: ["Input bits N", "Inputs 2^N", "Constant functions", "Balanced functions", "Classical worst-case queries 2^(N−1)+1", "Quantum queries"],
        rows: [
          ["1", "2", "2", "2", "2", "1"],
          ["2", "4", "2", "6", "3", "1"],
          ["3", "8", "2", "70", "5", "1"],
          ["4", "16", "2", "12,870", "9", "1"],
        ],
      },
    },
    {
      heading: "Spatially averaged logical labelling",
      paras: [
        "In 2001 T. S. Mahesh and Anil Kumar, both listed at the IISc Department of Physics and the Sophisticated Instruments Facility, published “Ensemble quantum-information processing by NMR: Spatially averaged logical labeling technique for creating pseudopure states” in Physical Review A (volume 64, article 012307; received 21 December 2000, published 6 June 2001). Later papers from the group refer to the method by the acronym SALLT.",
        "The method borrows from two older ideas. As in logical labelling, one qubit acts as a label and the pseudo-pure state is prepared inside the subsystem for one value of that label, for any number of remaining qubits. As in spatial averaging, a gradient cleans away the rest. The abstract describes three steps: a non-selective 90 degree pulse on the non-label qubits equalises populations within each subsystem; one transition-selective 180 degree pulse on the label qubit moves population between a single pair of levels; and a gradient pulse destroys the leftover transverse magnetisation. What survives is one level standing out from a uniform background, a subsystem pseudo-pure state, demonstrated on three qubits.",
        "The attraction is economy. Temporal averaging needs several experiments added together, while SALLT works in a single experiment, so it is less sensitive to drifts between runs. The cost, shared by all labelling schemes, is that one qubit is spent as a label and the signal comes from only part of the population.",
        "The method stayed in use. In the group’s 2004 five-qubit experiment, described below, subsystem pseudo-pure states were prepared with SALLT, alongside a pair-of-pseudopure-states (POPS) method that used a selective 180 degree pulse on one fluorine transition. Building a toolkit and reusing it across molecules is a large part of how the group got from two qubits to five.",
      ],
    },
    {
      heading: "Strongly coupled spins and liquid crystals",
      paras: [
        "J couplings are small, so gates that rely on them take tens or hundreds of milliseconds. Dissolving the molecule in a liquid crystal gives it a slight average orientation, so the much larger direct dipolar coupling between nuclei no longer averages to zero. The 2002 preprint “Quantum Information Processing by NMR using strongly coupled spins” by T. S. Mahesh, Neeraj Sinha, Arindam Ghosh, Ranabir Das, N. Suryaprakash, Malcolm H. Levitt, K. V. Ramanathan and Anil Kumar gives typical dipolar couplings of around 10^3 Hz.",
        "The difficulty is that identical nuclei with large couplings become strongly coupled. The paper describes homonuclear spins as strongly coupled when the dipolar couplings become comparable to or larger than the differences in their Larmor frequencies. In that regime the energy eigenstates are no longer simple products like |01⟩ and |10⟩ but mixtures of them, and, in the abstract’s words, the spins “loose their individual identity of being qubits”. Jones’s review likewise notes that early liquid-crystal work used weakly coupled systems and later work strongly coupled ones.",
        "The IISc group proposed to accept strong coupling and redefine the qubit. An N-spin system still has 2^N energy levels. If every transition can be assigned to a definite pair of levels, the 2^N eigenstates can serve as the basis states of an N-qubit register, driven by transition-selective pulses as before. Energy levels of the three- and four-spin systems came from a 2D Z-COSY experiment, and the paper reports pseudo-pure states, entangled states, gates and Deutsch–Jozsa in two-, three- and four-spin systems.",
        "The samples were trisodium citrate in heavy water as an isotropic two-spin system, and 1-bromo-2,3-dichlorobenzene (three spins) and 2-chloroiodobenzene (four spins) oriented in the liquid crystal ZLI-1132, measured on a Bruker DRX-500 spectrometer at 300 K.",
      ],
      worked: {
        title: "How mixed are the eigenstates of a strongly coupled pair?",
        steps: [
          "For two coupled spin-half nuclei the eigenstates |01⟩ and |10⟩ mix through an angle Θ given by Θ = ½ arctan(2πJ / (ω_A − ω_B)), where ω_A − ω_B is the difference of Larmor frequencies in angular units.",
          "For trisodium citrate the paper gives J = 15 Hz and a shift difference Δf = 55.5 Hz. Since ω_A − ω_B = 2π × 55.5, the ratio is 15 / 55.5 ≈ 0.270.",
          "arctan(0.270) ≈ 15.1 degrees, so Θ ≈ 7.6 degrees, which is the value quoted in the paper.",
          "The eigenstates are cos Θ |01⟩ + sin Θ |10⟩ and its partner. The weight of the wrong product state is sin²Θ ≈ sin²(7.6°) ≈ 0.017, or about 1.7 percent.",
          "For weakly coupled spins Θ is close to zero. In the oriented samples, with dipolar couplings of order 10^3 Hz, the mixing is far stronger, which is why the group stopped treating individual spins as qubits and used the energy eigenstates instead.",
        ],
      },
    },
    {
      heading: "Five qubits in an oriented molecule",
      paras: [
        "The strongly coupled approach reached five qubits in “Quantum information processing by NMR using a 5-qubit system formed by dipolar coupled spins in an oriented molecule” by Ranabir Das, Rangeet Bhattacharyya and Anil Kumar, posted to arXiv in September 2004 (DOI 10.1016/j.jmr.2004.07.008). The molecule was 1-chloro-2-fluorobenzene dissolved in ZLI-1132. Its four protons are strongly coupled to one another, and all are weakly coupled to the single fluorine.",
        "Five spins give 2^5 = 32 energy levels, split into two domains of 16 by the fluorine state, and the paper finds 82 significant transitions: 60 proton lines and 22 fluorine lines. Each line must be assigned to the levels it connects before computing starts. For this the authors developed a heteronuclear Z-COSY, HET-Z-COSY, run once observing protons and once fluorine, with a Matlab program building the energy-level diagram. One fluorine line could not be assigned.",
        "With the map in hand, the gates are short to describe. A C4-NOT gate, which flips one qubit only if the other four are all 1, was a single selective 180 degree pulse on proton transition 60, and a C3-SWAP used three selective pulses. The group also made an EPR pair between the second and third qubits and moved that entanglement to the first and fourth with three pulses, reporting about 85 percent fidelity for the transfer.",
        "The paper is candid about what it did not do. Evolution under the molecule’s own internal Hamiltonian was not explored, so every operation came from selective pulses. The authors mention preliminary work towards an eight-qubit system, which we could not check. The table below collects the systems used across the IISc papers discussed here.",
      ],
      table: {
        caption: "Spin systems used in the IISc NMR quantum computing papers opened for this profile",
        head: ["Paper (arXiv year)", "Sample", "Nuclei and medium", "Register"],
        rows: [
          ["Dorai, Arvind, Kumar (1999)", "5-nitro furaldehyde", "Two spins, isotropic liquid, 400 MHz", "2 qubits (one-bit Deutsch–Jozsa)"],
          ["Dorai, Arvind, Kumar (1999)", "2,3-dibromopropionic acid", "Three protons, isotropic liquid", "3 qubits"],
          ["Dorai, Arvind, Kumar (1999)", "4-fluoro,7-nitro benzofurazan", "Two protons and one fluorine", "3 qubits"],
          ["Mahesh et al. (2002)", "Trisodium citrate", "Two spins in D2O (isotropic), J = 15 Hz", "2 qubits"],
          ["Mahesh et al. (2002)", "1-bromo-2,3-dichlorobenzene", "Three protons in ZLI-1132", "3 qubits"],
          ["Mahesh et al. (2002)", "2-chloroiodobenzene", "Four protons in ZLI-1132", "4 qubits"],
          ["Das and Kumar (2003)", "Sodium-23 in a liquid crystalline phase", "One spin-3/2 nucleus", "2 qubits"],
          ["Das, Bhattacharyya, Kumar (2004)", "1-chloro-2-fluorobenzene", "Four protons and one fluorine in ZLI-1132", "5 qubits"],
        ],
      },
    },
    {
      heading: "Quadrupolar nuclei: two qubits in one nucleus",
      paras: [
        "Dipolar couplings were one way to get more qubits out of a liquid crystal sample. Quadrupolar nuclei were the other, and that route was reported in “Use of Quadrupolar Nuclei for Quantum Information processing by Nuclear Magnetic Resonance: Implementation of a Quantum Algorithm” by Ranabir Das and Anil Kumar, posted in June 2003 (Physical Review A, volume 68, article 032304, by its DOI).",
        "A nucleus with spin I has 2I + 1 energy levels; for spin 3/2 that is four, the same as two qubits. Such nuclei also have an electric quadrupole moment. In an isotropic liquid its interaction averages away, but in a partially ordered liquid crystal it survives in scaled-down form and splits the line into three, one per neighbouring pair of levels, each addressable separately.",
        "The paper used sodium-23, a spin-3/2 nucleus, as a two-qubit register. It describes the bare quadrupolar coupling as of the order of several megahertz and the effective splitting after scaling by the liquid crystal’s order parameter as several kilohertz, with line widths of only a few hertz. The team implemented the Deutsch–Jozsa algorithm on this register and a controlled-NOT gate by letting the system evolve under the quadrupolar Hamiltonian, which they describe as a first for quadrupolar systems.",
        "The authors were clear about the trade-off: the scaled quadrupolar coupling is about three orders of magnitude larger than typical J couplings, but relaxation times are about two orders of magnitude shorter. As a rough illustration, a controlled-NOT needing about 1/(2 × coupling) takes 50 ms with a 10 Hz J coupling and 0.1 ms with a 5 kHz splitting; if T2 falls from about 1 s to 0.01 s, the gates that fit rise only from about 20 to 100. With only 2I + 1 levels per nucleus, the idea is closer to a qudit than to a scalable array.",
      ],
    },
    {
      heading: "What NMR quantum computing could not do",
      paras: [
        "Jonathan Jones’s 2010 review sets out the general limits. The first is signal: the largest pseudo-pure signal from n thermally polarised spins is roughly (n / 2^n) × (hν/kT), so each added qubit roughly halves it, and the review concludes that this limits NMR quantum computing to around 10 to 20 qubits. Every pseudo-pure method in this profile, SALLT included, pays this price.",
        "The second limit is entanglement. A result summarised in the review shows that all pseudo-pure states with ε at or below 1/(1 + 2^(2n−1)) are separable, describable without entanglement, while states above roughly 1/(1 + 2^(n/2)) are provably entangled; between the two the question is open. Jones notes that the quantum nature of NMR computing has been debated. The IISc finding that small Deutsch–Jozsa runs need no entanglement fits this picture.",
        "The third limit is addressing. In the weakly coupled case, N spins give N × 2^(N−1) single-quantum lines, so five spins give 80 and eight spins 1,024. The five-qubit IISc experiment had to assign 82 lines before it could start, and selective pulses get longer as lines crowd together. Strong coupling and quadrupolar splittings spread the lines out, which is why the group pursued them, but they do not change the exponential count.",
        "Where the field stood in 2010: the Jones review cites 12 spins, six protons and six carbon-13 nuclei in labelled benzene, as the largest liquid-crystal system, and describes sodium-23 and lithium-7 used as two-qubit systems. On the review’s numbers, liquid-state NMR is a laboratory for control methods and small algorithms rather than a route to large quantum computers, and the IISc papers sit within that role.",
      ],
      table: {
        caption: "Rough pseudo-pure signal fraction (n/2^n) × hν/kT at 500 MHz and 300 K, compared with the separability bound 1/(1 + 2^(2n−1)) summarised by Jones (2010); values computed by QuantumAtlas",
        head: ["Qubits n", "Signal fraction ε (approx.)", "All states separable if ε ≤", "Below the separable bound?"],
        rows: [
          ["2", "4.0 × 10^-5", "0.11", "Yes"],
          ["3", "3.0 × 10^-5", "0.030", "Yes"],
          ["5", "1.2 × 10^-5", "0.0019", "Yes"],
          ["10", "7.8 × 10^-7", "1.9 × 10^-6", "Yes"],
          ["12", "2.3 × 10^-7", "1.2 × 10^-7", "No, but far below the entanglement bound of about 0.015"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Two-dimensional Fourier imaging (NMR Fourier zeugmatography)",
      year: "1975",
      description:
        "With Dieter Welti and Richard Ernst at ETH Zurich, Kumar described forming two- and three-dimensional NMR images by applying pulsed field gradients during a series of free induction decays and taking a direct multidimensional Fourier transform. The ISMAR obituary calls this the first 2D Fourier imaging experiment. Phase and frequency encoding of position remains central to how MRI scanners form images.",
    },
    {
      title: "First 2D NOESY experiment on a protein",
      year: "1979–80",
      description:
        "During a 1979–80 sabbatical in Zurich on a joint Ernst and Wüthrich project, Kumar ran the first two-dimensional nuclear Overhauser effect experiment on a protein, basic pancreatic trypsin inhibitor, on a 360 MHz spectrometer. A NOESY spectrum maps which protons are close in space in one measurement, and obituaries credit it with opening the way to solving three-dimensional biomolecular structures in solution by NMR.",
    },
    {
      title: "Selective-pulse logic gates, pseudo-pure states and Deutsch–Jozsa",
      year: "1999–2000",
      description:
        "With Kavita Dorai and Arvind, Kumar showed that transition-selective pulses can prepare pseudo-pure states by logical labelling, implement logic gates as population permutations, combine several operations into single portmanteau gates, and run the Deutsch–Jozsa algorithm on two and three qubits. A companion paper showed that the one- and two-bit Deutsch–Jozsa cases need no entanglement, while the three-bit case does.",
    },
    {
      title: "Spatially averaged logical labelling technique (SALLT)",
      year: "2001",
      description:
        "With T. S. Mahesh, Kumar combined logical labelling with gradient-based spatial averaging to make subsystem pseudo-pure states in one experiment: a non-selective 90 degree pulse on the non-label qubits, one transition-selective 180 degree pulse on the label qubit, then a gradient pulse. Demonstrated on three qubits, it was reused in the group’s five-qubit work.",
    },
    {
      title: "Quantum information processing with strongly coupled and dipolar coupled spins",
      year: "2002–2004",
      description:
        "Kumar’s group treated the energy eigenstates of strongly coupled spins, mapped by Z-COSY and HET-Z-COSY experiments, as qubit basis states. They demonstrated gates, entangled states and Deutsch–Jozsa in two-, three- and four-spin systems, then a five-qubit processor in 1-chloro-2-fluorobenzene oriented in a liquid crystal, with a C4-NOT gate and entanglement transfer at about 85 percent fidelity.",
    },
    {
      title: "Quadrupolar nuclei as multi-qubit registers",
      year: "2003",
      description:
        "With Ranabir Das, Kumar used a single spin-3/2 sodium-23 nucleus in a liquid crystalline phase as a two-qubit register, ran the Deutsch–Jozsa algorithm on it and implemented a controlled-NOT by evolution under the quadrupolar Hamiltonian. The paper notes that couplings about a thousand times larger than J allow faster gates, but relaxation about a hundred times faster limits the gain.",
    },
  ],
  honors: [
    { year: "1987", name: "Fellow, Indian Academy of Sciences" },
    { year: "1989", name: "Fellow, National Academy of Sciences, India" },
    { year: "1991", name: "Fellow, Indian National Science Academy" },
    { year: "1993", name: "Sir C. V. Raman Award, Hari Om Ashram Trust (UGC)" },
    { year: "1994", name: "Platinum Jubilee Lecture, Indian Science Congress Association" },
    { year: "1996", name: "K. Rangadhama Rao Memorial Lecture, Indian National Science Academy" },
    { year: "1996–97", name: "FICCI Award for Physical Sciences" },
    { year: "1997", name: "Fellow, Third World Academy of Sciences (TWAS)" },
    { year: "2000", name: "IISc Alumni Award for Research Excellence" },
    { year: "2001", name: "Goyal Prize in Chemistry, Kurukshetra University" },
    { year: "2003", name: "DAE-Raja Ramanna Prize Lecture, JNCASR" },
    { year: "2006", name: "Prof. J. C. Ghosh Memorial Award, Indian Chemical Society" },
    { year: "2009", name: "Fellow, International Society of Magnetic Resonance" },
    { year: "2011", name: "Lifetime Achievement Award, Indian Chemical Society" },
    { year: "2014", name: "J. C. Bose Memorial Lecture, Indian Association for the Cultivation of Science" },
  ],
  publications: [
    {
      title: "NMR Fourier zeugmatography (with D. Welti and R. R. Ernst)",
      year: "1975",
      venue: "Journal of Magnetic Resonance 18, 69–83",
      url: "https://repository.ias.ac.in/833",
    },
    {
      title: "Implementing quantum logic operations, pseudo-pure states and the Deutsch-Jozsa algorithm using non-commuting selective pulses in NMR (with K. Dorai and Arvind)",
      year: "2000",
      venue: "Physical Review A 61, 042306 (arXiv:quant-ph/9906027)",
      url: "https://arxiv.org/abs/quant-ph/9906027",
    },
    {
      title: "Quantum entanglement in the NMR implementation of the Deutsch-Jozsa algorithm (with Arvind and K. Dorai)",
      year: "1999",
      venue: "arXiv:quant-ph/9909067 (journal DOI 10.1007/s12043-001-0095-8)",
      url: "https://arxiv.org/abs/quant-ph/9909067",
    },
    {
      title: "Ensemble quantum-information processing by NMR: Spatially averaged logical labeling technique for creating pseudopure states (with T. S. Mahesh)",
      year: "2001",
      venue: "Physical Review A 64, 012307",
      url: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.64.012307",
    },
    {
      title: "Quantum Information Processing by NMR using strongly coupled spins (with T. S. Mahesh and others)",
      year: "2002",
      venue: "arXiv:quant-ph/0212123",
      url: "https://arxiv.org/abs/quant-ph/0212123",
    },
    {
      title: "Use of Quadrupolar Nuclei for Quantum Information processing by Nuclear Magnetic Resonance: Implementation of a Quantum Algorithm (with R. Das)",
      year: "2003",
      venue: "Physical Review A 68, 032304 (arXiv:quant-ph/0306100)",
      url: "https://arxiv.org/abs/quant-ph/0306100",
    },
    {
      title: "Quantum information processing by NMR using a 5-qubit system formed by dipolar coupled spins in an oriented molecule (with R. Das and R. Bhattacharyya)",
      year: "2004",
      venue: "arXiv:quant-ph/0409186 (journal DOI 10.1016/j.jmr.2004.07.008)",
      url: "https://arxiv.org/abs/quant-ph/0409186",
    },
  ],
  legacy: [
    "Kumar’s name sits on two methods that changed NMR well beyond quantum computing. The 1975 Fourier zeugmatography paper set out the two-dimensional Fourier approach to imaging, and the 1979–80 NOESY run on BPTI showed that the full network of proton contacts in a protein could be recorded in one experiment. Both were done in Richard Ernst’s Zurich laboratory, the second with Kurt Wüthrich’s group.",
    "From 1977 he worked from IISc to build NMR as a working discipline in India: running the NMR facility in different roles until 2003, chairing the physics department, teaching graduate courses in NMR and quantum mechanics and leading the National Magnetic Resonance Society of India from 2000 to 2003. The ISMAR obituary credits him with popularising modern NMR methods in the country, and the IISc note says many students he mentored reached leading positions in academia and industry.",
    "His quantum computing work shows a spectroscopy group bringing its own tools to a new field: transition-selective pulses, logical labelling with gradients, Z-COSY maps and oriented molecules became gates, pseudo-pure states and registers of up to five qubits. The papers are also frank about limits, from selective pulses of hundreds of milliseconds against one-second coherence to quadrupolar gains eaten by faster relaxation and Deutsch–Jozsa runs that need no entanglement. Read with reviews such as Jones (2010), they show why liquid-state NMR was a laboratory for quantum control rather than a path to large machines.",
  ],
  misconceptions: [
    {
      myth: "Because he co-authored the 1975 imaging paper, Anil Kumar was mainly a medical imaging researcher.",
      fact: "Imaging was one strand of a much broader career in NMR spectroscopy. The IISc condolence note lists his research themes as multiple-quantum phenomena, cross-correlated relaxation, multidimensional NMR, strong-coupling effects and quantum computation with NMR, and the ISMAR obituary adds solid-state NMR, transition-selective pulses and nuclear quadrupole resonance. His best-known biological result, the first protein NOESY, is a spectroscopy experiment.",
    },
    {
      myth: "Running the Deutsch–Jozsa algorithm on an NMR spectrometer proves a quantum speed-up.",
      fact: "Kumar’s own group showed that the one-bit and two-bit Deutsch–Jozsa problems can be run without any entanglement; it becomes essential only from three bits. More generally, Jones’s 2010 review summarises results showing that pseudo-pure states with very small ε are separable, so small NMR demonstrations test control and algorithms rather than establishing a speed-up.",
    },
    {
      myth: "Strongly coupled spins are useless for quantum computing.",
      fact: "Strongly coupled spins cannot be treated as individual qubits, as the 2002 IISc preprint says. But the group showed that the 2^N energy eigenstates can serve as a register if every transition is assigned to a pair of levels, and used this to run gates and algorithms in up to five spins.",
    },
  ],
  faq: [
    {
      q: "Who was Anil Kumar?",
      a: "Anil Kumar (1941–2024) was an NMR physicist at the Indian Institute of Science, Bangalore. He trained at Meerut College and IIT Kanpur, worked as a postdoctoral researcher in the United States and with Richard Ernst at ETH Zurich, and joined IISc in January 1977. He is known for early two-dimensional NMR imaging, the first protein NOESY experiment and a series of NMR quantum computing experiments at IISc from 1999.",
    },
    {
      q: "What was his nationality?",
      a: "The TWAS fellows directory, which lists him as a 1997 fellow at the Indian Institute of Science, gives his nationality and country of residence as India. His career took place mainly in India, at Meerut College, IIT Kanpur and IISc, with postdoctoral and visiting periods in the United States, Switzerland and France. The sources we opened do not give his birthplace.",
    },
    {
      q: "What did the 1979–80 NOESY experiment show?",
      a: "Run on basic pancreatic trypsin inhibitor on a 360 MHz spectrometer between 23 December 1979 and 3 January 1980, it was, according to the ISMAR obituary, the first 2D NOESY experiment on a protein. A NOESY spectrum shows a cross peak for each pair of protons close in space, so one measurement records many distance contacts, from which folded structures can be calculated.",
    },
    {
      q: "How does an NMR quantum computer work?",
      a: "Each spin-half nucleus in a molecule is a qubit, with its two energy levels in a strong field as basis states. Radio-frequency pulses give single-qubit gates and couplings between nuclei give two-qubit gates. The sample holds an enormous number of identical molecules, so results are read from the ensemble’s summed signal. Because the spins are barely polarised at room temperature, experiments first prepare pseudo-pure states, which act like a pure register with a much weaker signal.",
    },
    {
      q: "What is a transition-selective pulse and why did Kumar’s group use it?",
      a: "It is a long, weak radio-frequency pulse tuned to one spectral line, so it moves population between exactly two energy levels. Many gates are population permutations: a controlled-NOT swaps two levels, which is one line of the target spin, so a selective 180 degree pulse on that line is the gate. The IISc papers used such pulses for gates, pseudo-pure states and algorithms, at the cost of pulses 100 to 263 ms long.",
    },
    {
      q: "How many qubits did his group control?",
      a: "Among the papers opened for this profile, the largest register is five qubits, in 1-chloro-2-fluorobenzene oriented in the liquid crystal ZLI-1132 (arXiv, September 2004). The register used four strongly coupled protons and one fluorine, with 32 energy levels and 82 significant transitions. Earlier papers used two, three and four spins, and a 2003 paper used one sodium-23 nucleus as two qubits. The five-qubit paper mentions preliminary work towards eight qubits that we could not check.",
    },
    {
      q: "What limits liquid-state NMR quantum computing?",
      a: "The main limit is signal: Jones’s 2010 review gives the best pseudo-pure signal as roughly n/2^n times hν/kT, so each extra qubit roughly halves it, capping practical systems at around 10 to 20 qubits. Pseudo-pure states with very small ε are also provably separable. And spectra crowd as spins are added, so selective pulses lengthen and line assignment gets harder. Kumar’s papers meet each limit explicitly.",
    },
    {
      q: "Which honours did he receive?",
      a: "His IISc CV lists fellowships of the Indian Academy of Sciences (1987), the National Academy of Sciences, India (1989), the Indian National Science Academy (1991), TWAS (1997) and ISMAR (2009). Awards include the Sir C. V. Raman Award (1993), the FICCI Award for Physical Sciences (1996–97), the Goyal Prize in Chemistry (2001), the J. C. Ghosh Memorial Award (2006) and the Indian Chemical Society’s Lifetime Achievement Award (2011).",
    },
  ],
  related: [
    { label: "NMR quantum computing", href: "/dictionary/nmr-quantum-computing" },
    { label: "Nuclear spin qubit", href: "/dictionary/nuclear-spin-qubit" },
    { label: "Deutsch–Jozsa algorithm", href: "/algorithms/deutsch-jozsa" },
    { label: "Qudit", href: "/dictionary/qudit" },
    { label: "T1 and T2 times", href: "/dictionary/t1-t2-times" },
    { label: "CNOT gate", href: "/dictionary/cnot-gate" },
    { label: "SWAP gate", href: "/dictionary/swap-gate" },
    { label: "Entanglement", href: "/dictionary/entanglement" },
    { label: "Spin echo", href: "/dictionary/spin-echo" },
    { label: "India’s National Quantum Mission explained", href: "/learn/india-national-quantum-mission-explained" },
  ],
  relatedPeople: ["isaac-chuang", "raymond-laflamme", "lieven-vandersypen", "david-deutsch", "richard-jozsa", "apoorva-patel"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Anil Kumar: curriculum vitae (NMR Research Centre, Indian Institute of Science)",
      url: "https://nrc.iisc.ac.in/anil/alma.htm",
      note: "Date of birth (25 June 1941), MSc 1961 and PhD 1964–69, all positions with dates, visiting posts, later fellowships, academy fellowships, awards and lectures with years, and service roles.",
    },
    {
      title: "Condolence note on the passing of Prof Anil Kumar (Indian Institute of Science)",
      url: "https://iisc.ac.in/events/54109/",
      note: "Institute notice confirming PhD IIT Kanpur 1969, MSc Meerut College 1961, joining IISc in January 1977 and later promotions, chair of department, NMR facility convener, research themes and mentoring.",
    },
    {
      title: "Anil Kumar 1941–2024 (International Society of Magnetic Resonance)",
      url: "https://ismar.org/2024/11/10/anil-kumar-1941-2024/",
      note: "Birth and death dates, PhD supervisor B. D. N. Rao, postdoctoral hosts, 1979–80 sabbatical, first protein NOESY on BPTI at 360 MHz with dates, first 2D Fourier imaging, later research areas and Malcolm Levitt’s remarks.",
    },
    {
      title: "Kumar, Anil (TWAS fellows directory)",
      url: "https://twas.org/directory/kumar-anil",
      note: "Year of election as fellow (1997), physics section, nationality India, country of residence India and institution IISc as NASI Senior Scientist Platinum Jubilee Fellow; used for nationality.",
    },
    {
      title: "NMR Fourier zeugmatography (Indian Academy of Sciences repository record)",
      url: "https://repository.ias.ac.in/833",
      note: "Authors Kumar, Welti and Ernst, Journal of Magnetic Resonance 18, 69–83 (1975), and the abstract describing pulsed gradients and direct 2D or 3D Fourier transformation.",
    },
    {
      title: "arXiv:quant-ph/9906027, Implementing quantum logic operations, pseudo-pure states and the Deutsch-Jozsa algorithm using non-commuting selective pulses in NMR",
      url: "https://arxiv.org/abs/quant-ph/9906027",
      note: "Abstract, DOI for Physical Review A 61, 042306 and the full text: affiliations, molecules, chemical shifts, J couplings, T1 and T2, selective pulse durations, labelling schemes, portmanteau gates and the Deutsch–Jozsa encoding.",
    },
    {
      title: "arXiv:quant-ph/9909067, Quantum entanglement in the NMR implementation of the Deutsch-Jozsa algorithm",
      url: "https://arxiv.org/abs/quant-ph/9909067",
      note: "Authors, September 1999 date, journal DOI, and the finding that one- and two-bit Deutsch–Jozsa need no entanglement while the three-bit case uses J couplings to entangle.",
    },
    {
      title: "Ensemble quantum-information processing by NMR: Spatially averaged logical labeling technique (Physical Review A abstract page)",
      url: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.64.012307",
      note: "Authors Mahesh and Kumar with IISc affiliations, received and published dates, and the three-step pulse and gradient procedure demonstrated on three qubits.",
    },
    {
      title: "arXiv:quant-ph/0212123, Quantum Information Processing by NMR using strongly coupled spins",
      url: "https://arxiv.org/abs/quant-ph/0212123",
      note: "Author list, abstract on strongly coupled spins in liquid crystals and Z-COSY, and the full text: samples, ZLI-1132, DRX-500 at 300 K, citrate J and shift values and the strong-coupling angle of 7.6 degrees.",
    },
    {
      title: "arXiv:quant-ph/0306100, Use of Quadrupolar Nuclei for Quantum Information processing by NMR",
      url: "https://arxiv.org/abs/quant-ph/0306100",
      note: "Authors Das and Kumar, June 2003 date and DOI for Physical Review A 68, 032304; full text (ar5iv) for sodium-23, coupling magnitudes, Deutsch–Jozsa and CNOT, and the relaxation trade-off.",
    },
    {
      title: "arXiv:quant-ph/0409186, Quantum information processing by NMR using a 5-qubit system formed by dipolar coupled spins in an oriented molecule",
      url: "https://arxiv.org/abs/quant-ph/0409186",
      note: "Authors, September 2004 date and DOI; full text for 1-chloro-2-fluorobenzene in ZLI-1132, 32 levels, 82 transitions, HET-Z-COSY, C4-NOT, C3-SWAP and 85 percent entanglement transfer fidelity.",
    },
    {
      title: "arXiv:1011.1382, Quantum Computing with NMR (J. A. Jones, review)",
      url: "https://arxiv.org/abs/1011.1382",
      note: "Review used for general limits: pseudo-pure state definition, the n/2^n signal bound and the 10 to 20 qubit estimate, separability bounds, the 12-spin benzene system and quadrupolar examples.",
    },
  ],
};
