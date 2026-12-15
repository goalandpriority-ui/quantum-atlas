import type { Person } from "../people";

export const person: Person = {
  slug: "isaac-chuang",
  name: "Isaac Chuang",
  nationality: "Based in the United States (MIT)",
  field: "Quantum information science, experimental quantum computing",
  affiliations: [
    "Massachusetts Institute of Technology (Physics; Electrical Engineering and Computer Science)",
    "MIT Research Laboratory of Electronics",
    "MIT-Harvard Center for Ultracold Atoms",
    "IBM Almaden Research Center (before 2000)",
    "Los Alamos National Laboratory (postdoctoral)",
    "University of California, Berkeley (postdoctoral)",
  ],
  era: "algorithms",
  shortBio:
    "MIT physicist and engineer who co-wrote the standard quantum computing textbook and led the NMR experiments that ran Grover search and factored 15 with Shor's algorithm.",
  whyTheyMatter:
    "Isaac Chuang sits where the theory of the 1990s met the first laboratory hardware. With Neil Gershenfeld he proposed using the nuclear spins of ordinary liquid samples as qubits, and his groups at IBM Almaden then ran some of the earliest quantum algorithms on real molecules, ending with a seven-spin run of Shor's algorithm that split 15 into 3 and 5 in 2001. With Michael Nielsen he wrote Quantum Computation and Quantum Information, a standard graduate text that its publisher calls one of the most cited physics books of all time. His theory papers gave the field a recipe for characterising an unknown quantum process and showed that teleportation can carry out gates. Both ideas are still in daily use.",
  life: [
    { year: "1990", event: "Listed by the MIT physics department as a member of MIT's class of 1990; he earned two bachelor's degrees and a master's degree at MIT in physics and electrical engineering." },
    { year: "1996", event: "Posts, with Michael Nielsen, a prescription for experimentally determining the dynamics of an unknown quantum process (arXiv, 1 October 1996), the paper behind quantum process tomography." },
    { year: "1997", event: "Publishes “Bulk Spin-Resonance Quantum Computation” with Neil Gershenfeld in Science (17 January 1997), proposing liquid-state NMR as a route to small quantum computers." },
    { year: "1998", event: "With Neil Gershenfeld and Mark Kubinec, reports a complete run of Grover's search over four states on chloroform molecules (Physical Review Letters, 13 April 1998)." },
    { year: "1998", event: "From IBM Almaden, publishes with Vandersypen, Zhou, Leung and Lloyd an NMR solution of a Deutsch-type problem using fewer function calls than a classical computer needs (Nature, 14 May 1998)." },
    { year: "1999", event: "Named by Technology Review as one of its 100 top innovators under 35." },
    { year: "1999", event: "With Daniel Gottesman, shows that quantum teleportation through prepared entangled states can carry out gates, including fault-tolerant ones (Nature 402)." },
    { year: "2000", event: "First edition of Quantum Computation and Quantum Information, written with Michael Nielsen, published by Cambridge University Press." },
    { year: "2000", event: "Reports, with the IBM Almaden NMR team and Richard Cleve, an order-finding algorithm on a five-qubit molecule (arXiv, July 2000; Physical Review Letters)." },
    { year: "2000", event: "Leaves his research staff post at IBM and joins the MIT faculty." },
    { year: "2001", event: "Factoring of 15 with Shor's algorithm on seven nuclear spins of a single molecule, with Vandersypen and colleagues (Nature 414, 883–887)." },
    { year: "2005", event: "A Japan Science and Technology Agency grant funds a new ion-trap quantum computing programme he leads at MIT's Research Laboratory of Electronics (RLE news item, 8 December 2005)." },
    { year: "2010", event: "Elected a Fellow of the American Physical Society for his breadth and leadership in quantum information science." },
    { year: "2010", event: "The 10th anniversary edition of the Nielsen and Chuang textbook appears, with a new introduction by the authors dated March 2010 (Cambridge lists the edition as January 2011)." },
    { year: "2015", event: "Co-authors, with Thomas Monz, Rainer Blatt and colleagues, a trapped-ion run of a scalable form of Shor's algorithm for 15 (arXiv, July 2015; published in Science)." },
    { year: "2018", event: "Teaches the three-part MITx course 8.370x, Quantum Information Science I, with Peter Shor; it is archived free on MIT's Open Learning Library." },
  ],
  story: [
    {
      heading: "Training at MIT and Stanford",
      paras: [
        "Chuang's university education began at MIT, where he collected two bachelor's degrees and a master's degree across physics and electrical engineering. The MIT physics department lists him with the class of 1990. That double grounding, in the physics of atoms and spins and in the engineering of circuits and signals, shows up in almost everything he later did. Many of his papers read as if written by someone who wants both the Hamiltonian and the wiring diagram on the same page.",
        "He then took a doctorate in electrical engineering at Stanford University, where he held a Hertz Foundation fellowship. The MIT pages that describe his career do not give the year of the doctorate or the title of the thesis, so we do not state them here. What they do record is the route that followed: postdoctoral positions at Los Alamos National Laboratory and at the University of California, Berkeley, and then a post as a research staff member at IBM's Almaden Research Center.",
        "Those settings shaped the collaborations that followed. Michael Nielsen, his later co-author, also worked at Los Alamos at some point in his career, according to the author notes in their book. At IBM the work drew on colleagues who could both make molecules and run spectrometers: Chuang's experimental papers from 1998 to 2001 list IBM co-authors Gregory Breyta, Costantino Yannoni and Mark Sherwood. The 1998 Nature paper gives Stanford affiliations for Lieven Vandersypen, Xinlan Zhou and Debbie Leung, and Matthias Steffen joined Vandersypen as a lead author on the later five- and seven-qubit experiments.",
        "It is worth being clear about what the sources do not say. None of the pages we opened gives his date or place of birth, so this profile leaves both out. The MIT physics page calls him a pioneer of quantum information science; we prefer to let the papers below show what he did and let readers judge.",
      ],
    },
    {
      heading: "IBM Almaden and a liquid that computes",
      paras: [
        "In 1996 most physicists thought a quantum computer would need single atoms held one at a time in traps, or single photons in cavities. Both approaches were promising, but as the 1998 Nature paper by Chuang and colleagues put it, they had not yet run a quantum algorithm. Chuang's contribution, worked out with Neil Gershenfeld, was to look at a technology that already existed in every chemistry department: nuclear magnetic resonance.",
        "In an NMR spectrometer a test tube of liquid sits in a strong, steady magnetic field. Every nucleus with spin one half, such as hydrogen-1, carbon-13 or fluorine-19, behaves like a tiny bar magnet that can point with or against the field. Those two orientations have slightly different energies, and the difference corresponds to a radio frequency. Pulses of radio waves at the right frequency rotate the spins, which is exactly what a single-qubit gate does. Inside one molecule, neighbouring spins feel each other through the chemical bonds, an effect called scalar or J coupling, and that coupling lets one spin's evolution depend on another's. Conditional evolution is the raw material for a controlled-NOT gate.",
        "Nuclear spins in a liquid are also unusually well isolated. Their coherence can last for seconds, while the radio pulses that manipulate them last about a tenth of a millisecond. Gershenfeld and Chuang estimated in their Science paper that this ratio leaves room for a few thousand basic operations before the quantum information fades. For the late 1990s that was a generous budget.",
        "The catch was obvious to everyone, the authors included. A test tube holds something like 10^23 molecules, all tumbling and all at room temperature. You cannot address one molecule; you only see the sum of all of them as a faint oscillating magnetic signal picked up by a coil. The Science paper's central argument was that this does not have to stop you. If every molecule runs the same program, the ensemble average carries the answer, provided you can arrange the starting state cleverly. The next section explains how.",
      ],
    },
    {
      heading: "The signal problem and pseudo-pure states",
      paras: [
        "A qubit algorithm normally begins with every qubit in the state 0. At room temperature, nuclear spins are almost perfectly random. The energy gap between up and down for a fluorine nucleus in a strong magnet is tiny compared with the thermal energy of the liquid, so the excess of spins pointing along the field is a few parts in a hundred thousand. The Shor experiment paper states the population formula directly: the probability of the lower state is one half plus a small correction proportional to the transition frequency and inversely proportional to temperature.",
        "Gershenfeld and Chuang's insight was that the thermal state can be split into two pieces: a large part that is completely random (proportional to the identity matrix) and a small deviation. Unitary gates do nothing to the random part, and the random part produces no NMR signal. Only the deviation evolves and only the deviation is measured. If you can rearrange the populations so that the deviation looks like the deviation of a pure state, the experiment behaves as if it started in that pure state, just with a much weaker signal. Such a state is called an effective pure or pseudo-pure state.",
        "There are several ways to build one. In the 2001 Shor experiment the team used temporal averaging: they ran the same algorithm many times, each time starting with a different permutation of the thermal populations, and added the recorded signals. For the five fluorine spins this needed nine separate experiments; repeating the set four times to treat the two carbon spins gave 36 experiments in all, every one followed by the full algorithm.",
        "The price is exponential. The fraction of molecules that start in the all-zero configuration, over and above the random background, shrinks roughly like n times the single-spin polarisation divided by 2 to the power n. Gershenfeld and Chuang's own formula has the signal scaling with the number of molecules divided by 2 to the power of the number of spins. They estimated that a 10-qubit calculation on a 15-spin molecule would lose a factor of about 100 compared with a single spin's signal, which was still detectable. The worked example and table below put numbers on the same trend.",
      ],
      worked: {
        title: "How weak is the starting signal? A room-temperature estimate",
        steps: [
          "Take the conditions of the 2001 factoring experiment: an 11.7 tesla magnet, fluorine-19 spins resonating near 470 MHz, sample at 30 °C, which is 303.15 K.",
          "Energy gap: E = h × f = 6.626 × 10^-34 J s × 4.70 × 10^8 Hz = 3.11 × 10^-25 J.",
          "Thermal energy: k × T = 1.381 × 10^-23 J/K × 303.15 K = 4.19 × 10^-21 J. So E / kT = 7.4 × 10^-5, a very small number.",
          "For small gaps the polarisation of one spin is ε ≈ E / 2kT = 3.7 × 10^-5. Equivalently, the probability of the lower state is 1/2 + 1.86 × 10^-5, which is the paper's formula 1/2 + ħω/4kT evaluated with these numbers.",
          "For carbon-13 at about 125 MHz the same steps give ε ≈ 9.9 × 10^-6, roughly four times smaller, because the gap scales with frequency.",
          "With n spins, the all-zero configuration has probability about (1 + nε)/2^n, so its excess over the random value 1/2^n is n × ε / 2^n.",
          "For n = 7 and ε = 3.7 × 10^-5 that excess is 7 × 3.7 × 10^-5 / 128 = 2.0 × 10^-6, about one ninth of a single spin's excess of 1.86 × 10^-5.",
          "For n = 20 it falls to about 7.1 × 10^-10, some 26,000 times smaller than for one spin. This is the exponential wall that limits room-temperature liquid NMR, and it is why the method stopped at about seven qubits.",
        ],
      },
      table: {
        caption: "Estimated pseudo-pure signal versus number of spins (all spins taken at ε = 3.7 × 10^-5, fluorine at 470 MHz and 30 °C; our calculation, n × ε / 2^n)",
        head: ["Spins n", "2^n", "Excess population of all-zero state", "Relative to one spin"],
        rows: [
          ["1", "2", "1.86 × 10^-5", "1"],
          ["2", "4", "1.86 × 10^-5", "1"],
          ["3", "8", "1.40 × 10^-5", "0.75"],
          ["5", "32", "5.8 × 10^-6", "0.31"],
          ["7", "128", "2.0 × 10^-6", "0.11"],
          ["10", "1,024", "3.6 × 10^-7", "0.020"],
          ["20", "1,048,576", "7.1 × 10^-10", "3.8 × 10^-5"],
          ["30", "1,073,741,824", "1.0 × 10^-12", "5.6 × 10^-8"],
        ],
      },
    },
    {
      heading: "First algorithms in a test tube, 1998",
      paras: [
        "Within about a year of the Science proposal, NMR groups were running real algorithms. Chuang was involved in two of the first, published within a month of each other in spring 1998.",
        "The Nature paper of 14 May 1998, with Lieven Vandersypen, Xinlan Zhou, Debbie Leung and Seth Lloyd, tackled a problem of the Deutsch type. You are handed a black-box function and asked a yes or no question about a global property of it, such as whether it gives the same output for every input or not. Classically you must call the function on enough inputs to tell; the quantum version needs fewer calls because one call on a superposition of inputs lets the outputs interfere. The authors describe it as the first time a quantum algorithm had been carried out on a physical system. Chuang's affiliation on the paper is IBM Almaden; Lloyd's is MIT's mechanical engineering department; the others were at Stanford.",
        "Physical Review Letters had already published, on 13 April 1998, a paper by Chuang, Neil Gershenfeld and Mark Kubinec reporting Grover's search algorithm on chloroform molecules dissolved in a solvent. Two qubits give four possible states, so the database had four entries with one marked. The team did not only read out the answer. They reconstructed the full density matrix of the two spins at stages of the computation, an early example of state tomography used as a debugging tool, and found good agreement with theory. The paper presents the work as the first full experimental cycle of preparing a starting state, running a computation in fewer steps than a classical machine, and reading the result.",
        "Four items sounds trivial, and in one sense it is. But N = 4 happens to be the size at which Grover's algorithm is exact: a single iteration lands on the marked item with certainty, which made it a clean first test. The worked example shows why.",
      ],
      worked: {
        title: "Why one Grover step finds one item in four with certainty",
        steps: [
          "Start in an equal superposition of the four states 00, 01, 10 and 11. Each amplitude is 1/2, so the amplitude on the marked item is 1/2.",
          "Write that amplitude as sin θ. Then sin θ = 1/2, so θ = 30 degrees.",
          "Each Grover iteration (oracle followed by inversion about the mean) rotates the state by 2θ towards the marked item. After k iterations the amplitude on the marked item is sin((2k + 1)θ).",
          "For k = 1 this is sin(90 degrees) = 1. The probability of reading the marked item is 1² = 1, with a single query to the oracle.",
          "Classically, checking boxes one at a time: the first check finds it with probability 1/4, the second with probability 1/4, and after two failures the third check settles which of the last two it is (probability 1/2). Expected checks = 1 × 1/4 + 2 × 1/4 + 3 × 1/2 = 2.25.",
          "So the quantum run uses 1 query against an average of 2.25 for the best sequential classical strategy. The gap is small at N = 4 but grows as the square root of N for larger searches.",
        ],
      },
    },
    {
      heading: "Writing Mike and Ike with Michael Nielsen",
      paras: [
        "While the NMR experiments were under way, Chuang and Michael Nielsen were writing a book. Their 10th anniversary introduction, dated March 2010, says they wrote it in the late 1990s, when the field's basic questions had only just taken shape. Cambridge University Press published the first edition in 2000. Among students it is often called Mike and Ike, after its authors' first names.",
        "The structure is still recognisable in most graduate courses. Part I introduces quantum mechanics and computer science for readers who know only one of them. Part II covers quantum circuits, the quantum Fourier transform and its uses, search algorithms and the physical realisation of quantum computers. Part III turns to quantum information proper: noise and quantum operations, distance measures, error correction, entropy and quantum information theory. Cambridge's page for the anniversary edition counts 598 exercises, 200 black-and-white illustrations and 10 tables, and describes the book as one of the most cited physics books of all time.",
        "What made the book unusual was that one author was a theorist trained in mathematical physics and the other ran experiments. The chapter on physical realisation discusses harmonic oscillators, optical photons, cavity QED, ion traps and NMR in the same framework, asking each time how qubits are represented, how gates are applied, how the system is measured and what destroys coherence. The chapter on quantum operations uses the operator-sum language that Chuang and Nielsen had used in their own process tomography paper. Many readers met the Kraus operator description of noise, the fidelity and trace distance, and the circuit notation still used in software kits, through this book.",
        "The book has stayed in print with corrections. The copyright page of the anniversary edition we checked lists a printing labelled version 16, July 2025. Its long life reflects how stable the foundations of the subject turned out to be, even as hardware moved on from NMR to superconducting circuits, ions and neutral atoms.",
      ],
    },
    {
      heading: "Order finding with five qubits",
      paras: [
        "Grover's and Deutsch's algorithms are useful demonstrations, but the algorithm that made governments pay attention was Peter Shor's factoring algorithm. Its quantum core is order finding, also called period finding: given a function that repeats, find how often it repeats. Before attempting factoring itself, the IBM Almaden team ran a simpler order-finding problem on a five-qubit molecule.",
        "The paper, by Vandersypen, Steffen, Breyta, Yannoni, Richard Cleve and Chuang, was posted in July 2000 and published in Physical Review Letters. Instead of modular multiplication, the black box applied a permutation of a small set of elements, and the question was the order of that permutation: the number of times you must apply it before everything returns to its starting place. The algorithm combines exponentiated permutations with a quantum Fourier transform, and the authors note that this is the same structure as Shor's algorithm. They describe the molecule as particularly well suited to the task.",
        "Why permutations? A permutation of four objects, for example, can have order 1, 2, 3 or 4. Learning the order classically requires applying the permutation repeatedly and checking. In the quantum version a register in superposition controls how many times the permutation is applied, the results become entangled with that register, and a Fourier transform on the register makes the period appear as a peak. It is the smallest version of the step that, for factoring, is replaced by multiplication modulo N. For a permutation of four objects the register only needs to count up to 4, so a couple of qubits suffice; for N = 15 the multiplication alone needs four qubits to hold its results, which is why the factoring run needed a larger molecule.",
        "The five-qubit experiment also mattered for engineering reasons. Five coupled spins meant many more radio-frequency pulses, more chances for coupling terms to go wrong, and more complicated refocusing schemes to switch interactions on and off. The same team, with two more spins and a purpose-made molecule, attempted the full factoring problem a year later.",
      ],
    },
    {
      heading: "Factoring 15 with seven nuclear spins",
      paras: [
        "The Nature paper of December 2001 by Vandersypen, Steffen, Breyta, Yannoni, Sherwood and Chuang reported the simplest case of Shor's algorithm: factoring N = 15 into 3 and 5. It remains one of the best-known experiments in quantum computing, partly because it was the first, and partly because the paper documents its own imperfections in unusual detail.",
        "The qubits were seven spin-1/2 nuclei in one custom-made molecule, a custom-synthesised perfluorobutadienyl iron complex, with two of its inner carbon atoms enriched with carbon-13. Five fluorine-19 nuclei and two carbon-13 nuclei gave seven distinguishable spins. The experiment ran in an 11.7 tesla magnet with a 500 MHz proton frequency; fluorine resonated near 470 MHz and carbon near 125 MHz. The sample was kept at 30 °C.",
        "Shor's algorithm uses two registers. Here the first register, which receives the Fourier transform, had three qubits, and the second, which holds the values of a^x mod 15, had four, because 15 needs four bits. The paper notes that two qubits in the first register would have been enough for N = 15, but three let the team see more possible periods. They ran two cases: a = 11, which they called easy, and a = 7, which they called difficult because its period is longer and the circuit for modular exponentiation is more complex.",
        "For a = 7 the pulse sequence contained about 300 spin-selective radio pulses. State preparation took about 200 ms, modular exponentiation about 400 ms and the inverse Fourier transform about 120 ms, for a total of up to roughly 720 ms of quantum computation. The spins' T2 times, which set how long phase information survives, ranged from about 1.3 to 2.5 seconds, so the computation used a sizeable fraction of the coherence budget. The table below collects these figures.",
        "The readout matched expectation: for a = 11 the first register showed peaks at 0 and 4, giving period 2; for a = 7 it showed 0, 2, 4 and 6, giving period 4. The team also built a decoherence model with no free parameters, combining amplitude damping (T1) and phase damping (T2) for each spin, and simulated the whole seven-spin sequence, including all 36 averaging runs, on an IBM computer in a few minutes. The model captured the large departures from the ideal spectra, and the paper names decoherence as the dominant source of error.",
      ],
      table: {
        caption: "The 2001 factoring experiment in numbers (from the arXiv version of Vandersypen et al., Nature 414, 883–887)",
        head: ["Quantity", "Value"],
        rows: [
          ["Qubits", "7 (five 19F and two 13C nuclei)"],
          ["Register sizes", "3 qubits (Fourier register) + 4 qubits (function register)"],
          ["Magnet and probe frequency", "11.7 T, 500 MHz proton frequency"],
          ["Spin frequencies", "about 470 MHz (19F), about 125 MHz (13C)"],
          ["Sample temperature", "30 °C"],
          ["T1 range across spins", "about 2.8 s to 45.4 s"],
          ["T2 range across spins", "about 1.3 s to 2.5 s"],
          ["Radio pulses (a = 7)", "about 300"],
          ["State preparation", "about 200 ms"],
          ["Modular exponentiation", "about 400 ms"],
          ["Inverse QFT", "about 120 ms"],
          ["Experiments summed for pseudo-pure state", "4 × 9 = 36"],
          ["Periods found", "r = 2 for a = 11; r = 4 for a = 7"],
        ],
      },
      worked: {
        title: "Order finding for N = 15 by hand, and how the factors fall out",
        steps: [
          "Choose a = 7. Compute powers modulo 15: 7^1 = 7; 7^2 = 49, and 49 − 45 = 4; 7^3 = 4 × 7 = 28, and 28 − 15 = 13; 7^4 = 13 × 7 = 91, and 91 − 90 = 1.",
          "The sequence 7, 4, 13, 1 then repeats, so the order (period) is r = 4.",
          "With a three-qubit Fourier register the possible readings are 0 to 7. A period r produces peaks at multiples of 8/r. For r = 4 that is 0, 2, 4 and 6, which is what the experiment reported.",
          "Because r is even, compute a^(r/2) = 7^2 = 49. Then gcd(49 − 1, 15) = gcd(48, 15) = 3 and gcd(49 + 1, 15) = gcd(50, 15) = 5. Both factors appear.",
          "Now choose a = 11. 11^1 = 11 and 11^2 = 121, and 121 − 120 = 1. So r = 2, and the peaks sit at multiples of 8/2 = 4, namely 0 and 4.",
          "Here a^(r/2) = 11. gcd(11 − 1, 15) = gcd(10, 15) = 5 and gcd(11 + 1, 15) = gcd(12, 15) = 3.",
          "Why 11 is easy: since 11² ≡ 1 (mod 15), the modular exponentiation only ever multiplies by 11 or by 1, which takes far fewer gates. For a = 7 all four values 7, 4, 13 and 1 occur, so the circuit is longer.",
          "A caution that applies to every small demonstration: the circuits were specialised to N = 15 and to the chosen base, which is how the a = 11 case became so short. A general-purpose factoring machine has to handle any N and any base, and cannot tailor its circuit in this way.",
        ],
      },
    },
    {
      heading: "What the NMR experiments did not show",
      paras: [
        "The NMR results were widely reported, and they were also argued over. The most pointed critique came in late 1998 from Samuel Braunstein, Carlton Caves, Richard Jozsa, Noah Linden, Sandu Popescu and Rüdiger Schack, published in Physical Review Letters as “Separability of very noisy mixed states and implications for NMR quantum computing”.",
        "They proved that every state of N qubits close enough to the completely random state is separable, meaning it can be written as a mixture of unentangled product states. The allowed distance shrinks exponentially with N. Their bound for two qubits is a polarisation of 1/15 and for three qubits 1/27, while the experiments of the day ran at about 10^-5. So the states in those two- and three-spin experiments were provably unentangled at every step. The authors argued that such experiments are better described as simulations of quantum computations than as quantum computations in the full sense, while stating plainly that they had not proved this, and they left open whether NMR could ever reach entangled states. Using the same n/2^n scaling as in our table, they estimated that pseudo-pure states leave the guaranteed-separable region at about 14 qubits.",
        "Several other limits were understood at the time. Room-temperature liquid NMR has no way to reset a qubit to 0 in the middle of a computation, which error correction needs. Measurement reads an ensemble average rather than the outcome for one system. Each additional qubit needs a molecule with one more spin of distinguishable frequency, and synthesising those molecules does not scale. Gershenfeld and Chuang themselves flagged in 1997 that going much beyond about ten qubits would need better ways of packing entropy or cooling the spins, and that bulk ensembles lack the single-system control of trapped ions.",
        "Chuang's own papers were careful on this point. The abstract of the 2001 Nature paper says that the methods could in principle extend to more qubits, but stops short of claiming they will. The scientific value lay elsewhere: in learning to control many coupled quantum systems with long pulse sequences, in modelling decoherence well enough to predict a messy spectrum, and in producing a test bed for ideas such as algorithmic cooling and composite pulses that later moved to other hardware.",
      ],
    },
    {
      heading: "Measuring a black box: quantum process tomography",
      paras: [
        "Before any of the experiments, Chuang and Michael Nielsen wrote a short theory paper with a practical aim. Suppose you have built a device that is supposed to perform a gate, but noise and imperfect control mean it does something slightly different. How do you find out exactly what it does? Their preprint of October 1996, titled “Prescription for experimental determination of the dynamics of a quantum black box”, gave the answer now called quantum process tomography.",
        "The idea rests on a fact about open quantum systems: any physical process acting on a d-dimensional system can be written as a sum of terms, each sandwiching the input density matrix between two operators drawn from a fixed basis. The weights of those terms form a d² by d² matrix, usually called the chi matrix, which completely describes the process. Measure it, and you know everything the process can do to any input.",
        "To measure it, you prepare a set of input states that between them span all density matrices, send each through the device, and reconstruct each output with state tomography. For one qubit the paper uses the inputs 0, 1, (0 + 1)/√2 and (0 + i·1)/√2, and a basis of operators made of the identity and the Pauli matrices. Linear algebra then turns the measured outputs into the chi matrix. The paper also states necessary and sufficient conditions for when this inversion works, and illustrates it on one and two qubits.",
        "The paper's count of unknowns is the striking part: a general process on a d-dimensional system has d⁴ − d² independent real parameters, which for k qubits is 16^k − 4^k. That number grows so fast that full process tomography is practical only for one or two qubits. This is exactly why later methods such as randomized benchmarking, gate set tomography and classical shadows were invented: they estimate the numbers people actually need, such as an average error rate, without paying the full exponential cost. QuantumAtlas has a tomography lab where you can try the one-qubit version.",
      ],
      worked: {
        title: "Counting the parameters of an unknown process",
        steps: [
          "A density matrix on dimension d is a d × d complex matrix with unit trace: d² real numbers minus 1 for the trace condition, so d² − 1 parameters.",
          "A general process maps density matrices to density matrices linearly, so it is described by a d² × d² real matrix acting on those parameters: d⁴ numbers.",
          "The process must preserve trace for every input, which imposes d² conditions. That leaves d⁴ − d² independent parameters, the number in the Chuang-Nielsen paper.",
          "One qubit: d = 2, so 2⁴ − 2² = 16 − 4 = 12 parameters. Four input states, each fully characterised by three numbers, give 4 × 3 = 12 measured numbers: exactly enough.",
          "Two qubits: d = 4, so 256 − 16 = 240 parameters, from 16 input states each with 15 numbers (16 × 15 = 240).",
          "Seven qubits, the size of the 2001 factoring molecule: d = 128, so 128⁴ − 128² = 268,435,456 − 16,384 = 268,419,072 parameters. Full tomography of that machine was never a realistic option.",
        ],
      },
      table: {
        caption: "Independent parameters of a general n-qubit process, d⁴ − d² with d = 2^n (equivalently 16^n − 4^n)",
        head: ["Qubits n", "Dimension d", "Input states needed (d²)", "Parameters d⁴ − d²"],
        rows: [
          ["1", "2", "4", "12"],
          ["2", "4", "16", "240"],
          ["3", "8", "64", "4,032"],
          ["4", "16", "256", "65,280"],
          ["5", "32", "1,024", "1,047,552"],
          ["7", "128", "16,384", "268,419,072"],
          ["10", "1,024", "1,048,576", "about 1.1 × 10^12"],
        ],
      },
    },
    {
      heading: "Teleporting a gate instead of applying it",
      paras: [
        "In August 1999 Daniel Gottesman and Chuang posted “Quantum Teleportation is a Universal Computational Primitive”, published that year in Nature (volume 402, pages 390–393). It is a theory paper of six pages, and its central trick has become a standard tool.",
        "Ordinary teleportation moves an unknown qubit state from one place to another. The sender and receiver share an entangled pair; the sender makes a Bell measurement on the unknown qubit and her half of the pair; two classical bits go to the receiver, who applies one of four Pauli corrections (do nothing, X, Z, or both) and ends up with the original state.",
        "Gottesman and Chuang asked what happens if the shared entangled state is not a plain Bell pair but a Bell pair with a gate U already applied to one half. Then the receiver gets U applied to the teleported state, followed by a Pauli correction that has been pushed through U. If U belongs to the Clifford group, a pushed-through Pauli is still a Pauli, so the correction is easy. Two-qubit gates such as CNOT can be done the same way using a four-qubit entangled resource. The hard part of the gate, which may be error-prone, moves into preparing the resource state offline, where it can be checked and discarded if faulty, before it ever touches the data.",
        "From this the authors showed that single-qubit operations, Bell measurements and GHZ states are enough for universal quantum computation, and they gave simple constructions of several fault-tolerant gates. A closely related idea, preparing a special state and consuming it with a teleportation-like circuit, is how magic-state methods supply the T gate in surface-code designs. Measurement-based quantum computing, where all computation is driven by measurements on a prepared entangled state, rests on the same logic.",
      ],
      worked: {
        title: "Why a teleported T gate needs a slightly harder correction",
        steps: [
          "Suppose the teleportation leaves the data in state X·T|ψ⟩, where X is the random Pauli from the Bell measurement and T is the gate we wanted. We would like T·(something)|ψ⟩ with a known fix.",
          "Rewrite X·T = T·(T†XT). So the question is what T†XT, or equivalently T X T†, looks like.",
          "With T = diag(1, e^{iπ/4}), multiply out: T X T† is the matrix with 0 on the diagonal, e^{−iπ/4} in the upper right and e^{iπ/4} in the lower left.",
          "Compare with S·X, where S = diag(1, i): S·X has 1 in the upper right and i in the lower left. Multiply by the overall phase e^{−iπ/4} and you get exactly the matrix above. So T X T† = e^{−iπ/4} S X, which we checked numerically.",
          "Interpretation: the correction for a teleported T gate is not just a Pauli but S times a Pauli. S is a Clifford gate, which is cheap in most error-correcting codes. For a Clifford gate such as H or S, the same calculation gives a pure Pauli correction, which is why those gates teleport with no extra cost.",
          "This one-line identity is why the T gate is treated separately in fault-tolerant designs: it can be supplied by a prepared resource state plus a Clifford correction chosen by the measurement result.",
        ],
      },
    },
    {
      heading: "Return to MIT and the move to trapped ions",
      paras: [
        "Chuang left IBM for MIT in 2000. The MIT physics department now lists him as the Julius A. Stratton Professor in Electrical Engineering and Physics, with research areas in atomic physics and quantum information science, and with affiliations that include the Research Laboratory of Electronics, the MIT-Harvard Center for Ultracold Atoms, the MIT Center for Quantum Engineering and MIT's office for digital learning. Earlier author notes, such as the one on Cambridge's page for the textbook, describe him as an associate professor jointly appointed in EECS and Physics and leading the quanta research group.",
        "His experimental focus shifted from molecules to trapped ions. An RLE news item of 8 December 2005 reports that the Japan Science and Technology Agency funded a new ion-trap quantum computing programme under his leadership. In an ion trap, individual charged atoms are held in vacuum by electric fields and manipulated with lasers or microwaves. Unlike NMR, each qubit is a single identifiable atom, it can be reset by optical pumping, and it can be measured individually by shining a laser and counting scattered photons. Those are precisely the features that NMR lacked.",
        "The clearest bridge between his two experimental eras is a 2015 paper with Thomas Monz, Daniel Nigg, Esteban Martinez, Matthias Brandl, Philipp Schindler, Richard Rines, Shannon Wang and Rainer Blatt, titled “Realization of a scalable Shor algorithm” and published in Science. It factored 15 again, but now on an ion-trap machine, and in a form designed to scale. The abstract describes seven working qubits plus four cache qubits, generalised modular multipliers, an approach based on Kitaev's version of the algorithm, and success probabilities above 90 percent.",
        "The difference from 2001 is in the design, not the number. In Kitaev's form of phase estimation, the large Fourier register can in principle be replaced by a single control qubit that is measured, reset and reused, with classical feed-forward adjusting later rotations. That needs individual readout and reset of qubits, which ions provide and room-temperature NMR does not. The 2015 abstract presents its result as a scalable version of the algorithm, in contrast with the earlier small demonstrations that were tailored to their one problem.",
      ],
      table: {
        caption: "Experiments with Chuang as co-author, as described in their opened abstracts or full texts",
        head: ["Year", "Platform", "Qubits", "Task", "Venue"],
        rows: [
          ["1998", "Liquid NMR, chloroform", "2 (four states)", "Grover search, density matrix tracked", "Phys. Rev. Lett. 80, 3408"],
          ["1998", "Bulk liquid NMR", "Not stated in abstract", "Deutsch-type problem with fewer function calls", "Nature 393, 143–146"],
          ["2000", "Liquid NMR, five-spin molecule", "5", "Order of a permutation", "Phys. Rev. Lett. (DOI 10.1103/PhysRevLett.85.5452)"],
          ["2001", "Liquid NMR, perfluorobutadienyl iron complex", "7", "Shor's algorithm, N = 15", "Nature 414, 883–887"],
          ["2015", "Trapped ions", "7 working + 4 cache", "Scalable Shor, N = 15, above 90% success", "Science (DOI 10.1126/science.aad9480)"],
        ],
      },
    },
    {
      heading: "Teaching quantum information at scale",
      paras: [
        "Chuang's influence on how the subject is taught goes beyond the textbook. The MIT physics department lists the MIT Office of Digital Learning among his affiliations, and it records a 2008 NSF IGERT grant, a programme that funds interdisciplinary graduate training, in its list of his awards.",
        "In spring 2018 he and Peter Shor taught 8.370x, Quantum Information Science I, as a three-part MITx course. MIT OpenCourseWare lists the parts as 8.370.1x on foundations of quantum and classical computing (quantum mechanics, reversible computation and measurement), 8.370.2x on simple protocols and algorithms (teleportation, superdense coding, Deutsch-Jozsa, Simon, Grover and Shor) and 8.370.3x on foundations of quantum communication (noise, quantum channels and key distribution). The course is archived on the free MITx Open Learning Library and recommends familiarity with linear algebra, with prior quantum mechanics helpful but not required.",
        "The pairing is worth noticing. Shor devised the factoring algorithm; Chuang co-led the first experiment that ran it. A student taking the second part of that course meets both the algorithm and a teacher who had to compile it into radio pulses for a real molecule. QuantumAtlas lists the course on its MIT quantum information science page.",
        "For readers who want to follow the same path, the order of topics in 8.370x and in the Nielsen and Chuang book is a sensible one: linear algebra and qubits first, then reversible logic and measurement, then the oracle algorithms, then the Fourier transform and Shor, and only then noise and error correction. Many of the worked examples in this profile, from Grover on four items to process tomography on one qubit, are standard exercises at those points in the sequence. Working them by hand, with nothing more than matrix multiplication and modular arithmetic, is still one of the quickest ways to see where a quantum speed-up comes from and where it does not.",
      ],
    },
    {
      heading: "Where the field stands, December 2026",
      paras: [
        "The questions Chuang worked on in the 1990s have not gone away; they have changed scale. Characterising what a device actually does is now a whole subfield, because the d⁴ − d² count rules out full tomography for anything but tiny systems. Gate teleportation survives in the closely related magic-state methods that fault-tolerant designs use for T gates. Both the 2001 and the 2015 Shor experiments in which Chuang took part factored 15, and the gap between demonstrations of that size and factoring a cryptographic key remains very large, a point worth remembering when headlines appear.",
        "Liquid-state NMR is no longer a contender for large-scale quantum computing, for the reasons in the separability and signal sections above: the exponential loss of starting signal, the absence of reset and single-system readout, and the need for a new molecule every time a qubit is added. Its legacy is in technique: shaped and composite pulses, refocusing, careful decoherence modelling and the habit of simulating the entire control sequence before trusting a result. Those ideas are visible in today's superconducting and ion-trap control stacks.",
        "Chuang himself has continued to work on trapped ions and on the case for error correction. The MIT physics page, last modified in July 2026, links a news item headlined “Error Correction Is Key to Quantum Computing, MIT Professor Says”, describing a keynote he gave at the Quantum Korea event. We did not read that item, so we do not summarise its content here.",
        "Living researchers' careers are not finished stories, and this section will be revised as new work appears. For a dated, sourced picture of the experiments described here, the publications list and the sources at the end of this page are the best starting point.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Bulk spin-resonance quantum computation",
      year: "1997",
      description:
        "With Neil Gershenfeld, proposed treating each molecule in a liquid NMR sample as a small quantum computer and reading the ensemble average. They showed that the random thermal background does not evolve or produce signal, so rearranged populations can mimic a pure starting state. The paper also identified the exponential loss of signal with qubit number that later limited the method.",
    },
    {
      title: "Early NMR algorithm demonstrations",
      year: "1998",
      description:
        "Co-authored two of the first experimental runs of quantum algorithms: Grover search over four states on chloroform, with the density matrix reconstructed during the computation, and a Deutsch-type problem solved with fewer function calls than a classical computer needs. Together they showed that preparation, computation and readout could all be done on a real quantum system.",
    },
    {
      title: "Shor's algorithm on seven spins",
      year: "2001",
      description:
        "With Vandersypen and colleagues at IBM Almaden, factored 15 into 3 and 5 using seven nuclear spins in a custom molecule and about 300 radio pulses. The paper's parameter-free decoherence model reproduced the experiment's large departures from ideal behaviour, setting a standard for honest, quantitative modelling of imperfect quantum hardware.",
    },
    {
      title: "Quantum process tomography",
      year: "1996",
      description:
        "With Michael Nielsen, gave an explicit recipe for determining the complete dynamics of an unknown quantum process from prepared inputs and tomography of the outputs, with conditions for when it works. The paper's count of d⁴ − d² parameters explains both why the method is used for one or two qubits and why scalable alternatives were later needed.",
    },
    {
      title: "Gate teleportation",
      year: "1999",
      description:
        "With Daniel Gottesman, showed that teleporting a qubit through a suitably prepared entangled state applies a gate to it, so that single-qubit operations, Bell measurements and GHZ states suffice for universal computation. Moving the difficult part of a gate into offline state preparation became a core tool of fault-tolerant designs.",
    },
    {
      title: "Quantum Computation and Quantum Information",
      year: "2000",
      description:
        "Co-wrote with Michael Nielsen the textbook that set the vocabulary and notation of the field for a generation of students. It covers circuits, algorithms, physical realisations, noise, error correction and information theory, with nearly six hundred exercises, and remains in print in its anniversary edition with corrected printings into 2025.",
    },
  ],
  honors: [
    { year: "1997", name: "Hertz Foundation Fellow (as listed by the MIT physics department)" },
    { year: "1999", name: "Technology Review list of top 100 innovators under 35" },
    { year: "2010", name: "Fellow of the American Physical Society" },
  ],
  publications: [
    { title: "Prescription for experimental determination of the dynamics of a quantum black box (with M. A. Nielsen)", year: "1996", venue: "arXiv quant-ph/9610001; journal version DOI 10.1080/09500349708231894", url: "https://arxiv.org/abs/quant-ph/9610001" },
    { title: "Experimental Implementation of Fast Quantum Searching (with N. Gershenfeld and M. Kubinec)", year: "1998", venue: "Physical Review Letters 80, 3408", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.80.3408" },
    { title: "Experimental realization of a quantum algorithm (with L. M. K. Vandersypen, X. Zhou, D. W. Leung and S. Lloyd)", year: "1998", venue: "Nature 393, 143–146", url: "https://www.nature.com/articles/30181" },
    { title: "Quantum Teleportation is a Universal Computational Primitive (with D. Gottesman)", year: "1999", venue: "Nature 402, 390–393", url: "https://www.arxiv.org/abs/quant-ph/9908010" },
    { title: "Experimental Realization of an Order-Finding Algorithm with an NMR Quantum Computer (Vandersypen et al.)", year: "2000", venue: "Physical Review Letters (DOI 10.1103/PhysRevLett.85.5452)", url: "https://arxiv.org/abs/quant-ph/0007017" },
    { title: "Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance (Vandersypen et al.)", year: "2001", venue: "Nature 414, 883–887", url: "https://www.nature.com/articles/414883a" },
    { title: "Realization of a scalable Shor algorithm (Monz et al.)", year: "2015", venue: "arXiv 1507.08852; Science (DOI 10.1126/science.aad9480)", url: "https://arxiv.org/abs/1507.08852v1" },
  ],
  legacy: [
    "The experiments Chuang led or co-led between 1998 and 2001 turned quantum algorithms from blackboard objects into things that had been run, measured and compared with a model. The machines were tiny and, as the separability analysis showed, never entangled in the two- and three-spin cases, but they forced the field to confront pulse errors, coupling control and decoherence on real hardware years before other platforms could run a full algorithm.",
    "His theory papers with Nielsen and Gottesman have outlasted the NMR platform entirely. Process tomography is the reference against which every cheaper characterisation method is defined, and gate teleportation is built into the standard picture of how a fault-tolerant machine performs its non-Clifford gates.",
    "Through the Nielsen and Chuang textbook, and later the MITx course with Peter Shor, he has shaped how quantum information is taught. Many students have met the circuit model, the operator-sum description of noise and the basic algorithms through those materials.",
    "His career also illustrates a useful habit for reading claims about quantum hardware: publish the timing budget, the relaxation times and a model of the errors alongside the headline result. The 2001 factoring paper did that, and it is one reason the result is still trusted at face value for what it showed and no more.",
  ],
  misconceptions: [
    {
      myth: "The 2001 IBM experiment proved that NMR quantum computers could factor large numbers.",
      fact: "It factored 15, with circuits simplified using knowledge of the answer's structure. Its own abstract says the methods could in principle extend to more qubits without claiming they will, and the signal of room-temperature pseudo-pure states falls roughly as n/2^n, which makes large NMR machines impractical.",
    },
    {
      myth: "The early NMR demonstrations must have used entanglement, since they ran quantum algorithms.",
      fact: "Braunstein and co-authors proved in 1998 that states so close to complete randomness are separable. At polarisations around 10^-5, the two- and three-spin states of the time contained no entanglement at any step, which is why the authors called such runs simulations of quantum computations while noting they had not proved that.",
    },
    {
      myth: "Process tomography is a practical way to check any quantum processor.",
      fact: "A general process on n qubits has 16^n − 4^n parameters: 12 for one qubit, 240 for two, and over 268 million for seven. Full tomography is therefore used for one or two qubits, and larger devices rely on benchmarking and other scalable methods.",
    },
    {
      myth: "Gate teleportation is just teleportation used for communication.",
      fact: "In the Gottesman and Chuang scheme the point is computation. The gate is built into the shared entangled state, so the difficult operation happens during offline preparation, which can be checked before use. The receiver's correction stays simple for Clifford gates and needs an extra Clifford step for the T gate.",
    },
  ],
  faq: [
    {
      q: "Who is Isaac Chuang?",
      a: "He is a physicist and electrical engineer at MIT, listed by the physics department as the Julius A. Stratton Professor in Electrical Engineering and Physics. He studied at MIT and Stanford, held postdoctoral posts at Los Alamos and Berkeley, and worked at IBM's Almaden Research Center before joining MIT in 2000. He is best known for NMR quantum computing experiments, for co-writing the Nielsen and Chuang textbook and for theory work on process tomography and gate teleportation.",
    },
    {
      q: "What did the 2001 factoring experiment actually do?",
      a: "It ran the simplest instance of Shor's algorithm, finding the factors 3 and 5 of 15. The qubits were seven nuclear spins, five fluorine and two carbon, in one custom molecule studied by liquid-state NMR at 30 °C. The team found the period 2 for base 11 and the period 4 for base 7, and greatest common divisors then gave the factors. A model with no adjustable parameters explained most of the errors as decoherence.",
    },
    {
      q: "Why did NMR quantum computing stop at about seven qubits?",
      a: "Room-temperature nuclear spins are almost completely random, with polarisations around a few parts in a hundred thousand. Building an effective pure starting state from that background costs signal that shrinks roughly as n divided by 2^n. By ten qubits the usable signal is about a fiftieth of a single spin's, and by twenty it is tens of thousands of times smaller. NMR also lacks mid-circuit reset and single-system readout, which error correction needs.",
    },
    {
      q: "Was there entanglement in the NMR experiments?",
      a: "Not in the two- and three-spin experiments of the late 1990s. Braunstein, Caves, Jozsa, Linden, Popescu and Schack proved that all states sufficiently close to the maximally mixed state are separable, with bounds of 1/15 and 1/27 for two and three qubits against experimental polarisations near 10^-5. They estimated that pseudo-pure states leave the guaranteed-separable region at about 14 qubits but never reach the region where entanglement is guaranteed.",
    },
    {
      q: "What is the Nielsen and Chuang textbook?",
      a: "Quantum Computation and Quantum Information, by Michael Nielsen and Isaac Chuang, published by Cambridge University Press in 2000 with a 10th anniversary edition around 2010–2011. It moves from introductions to quantum mechanics and computer science, through circuits, the Fourier transform, search and physical realisations, to noise, error correction, entropy and quantum information theory. Cambridge counts 598 exercises and calls it one of the most cited physics books of all time.",
    },
    {
      q: "What is quantum process tomography in simple terms?",
      a: "It is a way to find out exactly what an unknown quantum device does. You feed in a complete set of known input states, measure each output thoroughly, and solve linear equations for the matrix that describes the process. Chuang and Nielsen's 1996 prescription showed how, and noted that a process on k qubits has 16^k − 4^k parameters, which is 12 for a single qubit and 240 for two.",
    },
    {
      q: "What is gate teleportation?",
      a: "It is a way of applying a gate by teleporting a qubit through an entangled state that already has the gate built into it. Gottesman and Chuang showed in 1999 that this makes single-qubit operations, Bell measurements and GHZ states sufficient for universal quantum computation, and that it gives simple routes to fault-tolerant gates. The hard step moves into preparing the resource state, which can be checked before it touches the data.",
    },
    {
      q: "Did Chuang work only on NMR?",
      a: "No. NMR was his main experimental platform at IBM, but after moving to MIT he turned to trapped ions, beginning with an ion-trap programme funded by the Japan Science and Technology Agency in 2005. In 2015 he co-authored a trapped-ion run of a scalable form of Shor's algorithm with seven working and four cache qubits and success probabilities above 90 percent. His theory work spans tomography, teleportation-based gates and textbook-level foundations.",
    },
    {
      q: "Which online courses has he taught?",
      a: "With Peter Shor he taught 8.370x, Quantum Information Science I, as a three-part MITx course in spring 2018. The parts cover foundations of quantum and classical computing, simple protocols and algorithms including Grover and Shor, and foundations of quantum communication including channels and key distribution. The course is archived on MIT's free Open Learning Library and is listed on MIT OpenCourseWare, so anyone can work through it at their own pace.",
    },
    {
      q: "Who were his main collaborators on the early experiments?",
      a: "The 1997 proposal was with Neil Gershenfeld. The 1998 Grover experiment was with Gershenfeld and Mark Kubinec, and the 1998 Nature paper with Lieven Vandersypen, Xinlan Zhou, Debbie Leung and Seth Lloyd. The five-qubit and seven-qubit experiments were led with Vandersypen and Matthias Steffen and included IBM colleagues Gregory Breyta, Costantino Yannoni and Mark Sherwood, plus Richard Cleve on the order-finding paper.",
    },
  ],
  related: [
    { label: "Shor's algorithm", href: "/algorithms/shors-algorithm" },
    { label: "Grover's algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Deutsch-Jozsa algorithm", href: "/algorithms/deutsch-jozsa" },
    { label: "NMR quantum computing", href: "/dictionary/nmr-quantum-computing" },
    { label: "Quantum process tomography", href: "/dictionary/quantum-process-tomography" },
    { label: "Gate teleportation", href: "/dictionary/gate-teleportation" },
    { label: "Period finding", href: "/dictionary/period-finding" },
    { label: "Trapped-ion qubits", href: "/dictionary/trapped-ion-qubit" },
    { label: "Tomography lab", href: "/tomography-lab" },
    { label: "MIT Quantum Information Science course", href: "/courses/mit-quantum-information-science" },
  ],
  relatedPeople: ["peter-shor", "lov-grover", "david-deutsch", "daniel-gottesman", "seth-lloyd"],
  reviewed: "December 2026",
  sources: [
    { title: "MIT Physics: Isaac Chuang faculty page", url: "https://physics.mit.edu/faculty/isaac-chuang", note: "Current title (Julius A. Stratton Professor), MIT and Stanford degrees, Hertz fellowship, Los Alamos and Berkeley postdocs, IBM before MIT in 2000, NMR machines of 2 to 7 qubits, honours (1997, 1999, 2010), affiliations and the Quantum Korea news headline." },
    { title: "MIT Research Laboratory of Electronics: Isaac L. Chuang", url: "https://www.rle.mit.edu/people/isaac-l-chuang/", note: "Joint professorship in Physics and EECS, IBM Almaden background, 1999 Technology Review recognition, 8 December 2005 JST-funded ion-trap programme and 2010 APS fellowship news items." },
    { title: "Cambridge University Press: Quantum Computation and Quantum Information, 10th Anniversary Edition", url: "https://www.cambridge.org/universitypress/subjects/physics/quantum-physics-quantum-information-and-quantum-computation/quantum-computation-and-quantum-information-10th-anniversary-edition", note: "Authors, January 2011 listing, table of contents, 598 exercises, 200 illustrations and 10 tables, and the author note on Chuang's joint EECS and Physics appointment." },
    { title: "Cambridge University Press: front matter of the 10th Anniversary Edition (PDF)", url: "https://assets.cambridge.org/97811070/02173/frontmatter/9781107002173_frontmatter.pdf", note: "Copyright page giving first publication in 2000 and the anniversary edition in 2010 (printing version 16, July 2025), and the authors' March 2010 introduction on writing the book in the late 1990s." },
    { title: "Gershenfeld and Chuang, Bulk Spin-Resonance Quantum Computation, Science 275 (1997), MIT-hosted PDF", url: "https://fab.cba.mit.edu/classes/862.16/notes/computation/Gershenfeld-1997.pdf", note: "Date (17 January 1997), effective pure state argument, signal scaling as 1/2^N, 10-qubit on 15-spin estimate of about 0.01 relative signal, pulse and coherence timescales, and the authors' stated limits." },
    { title: "Nature: Experimental realization of a quantum algorithm (1998)", url: "https://www.nature.com/articles/30181", note: "Authors and affiliations, Nature 393, 143–146, publication on 14 May 1998, and the abstract's description of solving a Deutsch-type problem with fewer function calls using bulk NMR." },
    { title: "Physical Review Letters: Experimental Implementation of Fast Quantum Searching (1998)", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.80.3408", note: "Authors, volume 80 page 3408, 13 April 1998 date, chloroform sample, four-state Grover search and density matrix reconstruction during the computation." },
    { title: "arXiv: Chuang and Nielsen, Prescription for experimental determination of the dynamics of a quantum black box", url: "https://arxiv.org/abs/quant-ph/9610001", note: "Abstract page and full text: submission date 1 October 1996, DOI, N^4 − N^2 and 16^k − 4^k parameter counts, one-qubit input states and Pauli operator basis." },
    { title: "arXiv: Gottesman and Chuang, Quantum Teleportation is a Universal Computational Primitive", url: "https://www.arxiv.org/abs/quant-ph/9908010", note: "Submission date 2 August 1999, journal reference Nature 402, 390–393, and the abstract's claims on single-qubit operations, Bell measurements, GHZ states and fault-tolerant gates." },
    { title: "arXiv: Experimental Realization of an Order-Finding Algorithm with an NMR Quantum Computer", url: "https://arxiv.org/abs/quant-ph/0007017", note: "Authors including Richard Cleve, July 2000 submission, PRL DOI, five-qubit molecule, and the link between exponentiated permutations, the QFT and Shor's algorithm." },
    { title: "arXiv full text: Vandersypen et al., Experimental realization of Shor's quantum factoring algorithm using NMR", url: "https://arxiv.org/pdf/quant-ph/0112176v1.pdf", note: "Molecule, five 19F and two 13C spins, register sizes, periods for a = 7 and a = 11, about 300 pulses, timing, T1 and T2 ranges, 11.7 T magnet, 30 °C, 36 averaging experiments and the decoherence model." },
    { title: "Nature: Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance", url: "https://www.nature.com/articles/414883a", note: "Journal details, Nature 414, 883–887 (2001), DOI and the abstract's description of seven spin-1/2 nuclei and room-temperature liquid-state NMR." },
    { title: "arXiv: Braunstein et al., Separability of very noisy mixed states and implications for NMR quantum computing", url: "https://arxiv.org/abs/quant-ph/9811018", note: "Abstract page and full text: separability near the maximally mixed state, bounds of 1/15 and 1/27, polarisations near 10^-5, the 14-qubit estimate and the authors' caveat that they had not proved the simulation claim." },
    { title: "arXiv: Monz et al., Realization of a scalable Shor algorithm", url: "https://arxiv.org/abs/1507.08852v1", note: "Author list including Chuang, July 2015 submission, Science DOI, seven working plus four cache qubits, Kitaev-based approach and success probabilities above 90 percent." },
    { title: "MIT OpenCourseWare: 8.370x Quantum Information Science I, Spring 2018", url: "https://ocw.mit.edu/courses/physics/8-370x-quantum-information-science-i-spring-2018/", note: "Instructors Isaac Chuang and Peter Shor, graduate level, three parts and their topics, and archiving on the MITx Open Learning Library." },
  ],
};
