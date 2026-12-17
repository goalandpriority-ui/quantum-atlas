import type { Person } from "../people";

export const person: Person = {
  slug: "barbara-terhal",
  name: "Barbara Terhal",
  born: "1969",
  nationality: "Not given in the sources checked (works in the Netherlands, at TU Delft and QuTech)",
  field: "Quantum information theory, quantum error correction and fault tolerance, entanglement detection, quantum complexity theory",
  affiliations: [
    "Delft University of Technology (Professor of Quantum Computing, EEMCS faculty; Delft Institute of Applied Mathematics)",
    "QuTech, Delft (staff member since 2017)",
    "Forschungszentrum Jülich (2015–2022)",
    "RWTH Aachen University (Professor of theoretical physics from 2010)",
    "IBM Research, Yorktown Heights, New York (postdoc; research staff member from 2001)",
    "California Institute of Technology (postdoc; dates not given in the sources checked)",
    "Perimeter Institute for Theoretical Physics (Distinguished Visiting Research Chair since 2014)",
  ],
  era: "modern",
  shortBio:
    "Theorist at TU Delft and QuTech who introduced entanglement witnesses in her 1999 PhD work and wrote a standard review of quantum error correction for quantum memories.",
  whyTheyMatter:
    "Barbara Terhal’s work sits at two points that every quantum computer has to pass. The first is proof that a device is doing something quantum at all: her PhD work introduced the entanglement witness, a single measurable quantity that is negative only for entangled states, and showed how it relates to a Bell inequality. The second is keeping fragile quantum information alive long enough to compute with it. She proved, with Guido Burkard, that fault tolerance can survive noise with memory; with Sergey Bravyi, that two-dimensional stabilizer codes cannot protect themselves passively; and her 2015 review in Reviews of Modern Physics became a standard entry point to surface codes. At QuTech she works on decoders and codes for real superconducting chips.",
  life: [
    { year: "1969", event: "Born, according to TU Delft’s 2020 KNAW announcement; no source checked gives a place of birth." },
    { year: "1999", event: "Receives her PhD cum laude from the University of Amsterdam with the thesis “Quantum Algorithms and Quantum Entanglement”; TU Delft describes her as the first person in the Netherlands to earn a PhD in quantum computing." },
    { year: "1999", event: "On 12 November, posts “Bell Inequalities and the Separability Criterion” to arXiv, showing that a Bell inequality violation can be written as an entanglement witness." },
    { year: "2000", event: "The witness paper appears in Physics Letters A, volume 271, pages 319–326." },
    { year: "2001", event: "Returns to IBM Research as a research staff member, after postdoctoral positions at IBM in Yorktown Heights and at Caltech (dates of the postdocs not given in the sources checked)." },
    { year: "2002", event: "On 21 May, posts “Adaptive Quantum Computation, Constant Depth Quantum Circuits and Arthur-Merlin Games” with David DiVincenzo." },
    { year: "2004", event: "On 16 February, posts “Fault-Tolerant Quantum Computation For Local Non-Markovian Noise” with Guido Burkard, a threshold result for noise baths with memory." },
    { year: "2007", event: "Becomes a Fellow of the American Physical Society, according to her QuTech profile." },
    { year: "2008", event: "On 11 October, posts with Sergey Bravyi a no-go theorem: stabilizer codes cannot give a self-correcting quantum memory in one or two dimensions." },
    { year: "2010", event: "Leaves IBM to become Professor of theoretical physics at RWTH Aachen University." },
    { year: "2013", event: "On 14 February, posts the review “Quantum Error Correction for Quantum Memories” to arXiv." },
    { year: "2014", event: "Named Distinguished Visiting Research Chair at the Perimeter Institute, according to her QuTech profile." },
    { year: "2015", event: "The review is published in Reviews of Modern Physics, volume 87, page 307 (April). The same year she takes up a position at Forschungszentrum Jülich, held until 2022." },
    { year: "2017", event: "Joins QuTech in Delft as a staff member; TU Delft lists her as Professor of Quantum Computing in the EEMCS faculty." },
    { year: "2020", event: "On 11 May, TU Delft reports her election as a member of the Royal Netherlands Academy of Arts and Sciences (KNAW). That spring she is a visiting scientist at the Simons Institute in Berkeley." },
    { year: "2021", event: "On 25 February, co-authors with J. F. Marques, Leonardo DiCarlo and others “Logical-qubit operations in an error-detecting surface code”, published in Nature Physics volume 18 (2022)." },
  ],
  story: [
    {
      heading: "Amsterdam and a first Dutch PhD in quantum computing",
      paras: [
        "Barbara Terhal was born in 1969, according to the Delft University of Technology. The university’s announcement of her election to the Royal Netherlands Academy of Arts and Sciences, dated 11 May 2020, gives her doctorate as a PhD from the University of Amsterdam in 1999, awarded cum laude, with the thesis title “Quantum Algorithms and Quantum Entanglement”. The same page, and the Simons Institute’s profile of her, describe her as the first person in the Netherlands to earn a PhD in quantum computing.",
        "The thesis title names the two threads that run through her career. One is what quantum computers can do that ordinary ones cannot; the other is how to tell, from measurements, whether a state is entangled at all. Her QuTech profile says that her PhD work introduced the entanglement witness as an alternative to a Bell inequality test for detecting entanglement, and TU Delft adds that the concept is now widely used in both theory and experiment.",
        "The sources checked do not give her place of birth, her nationality, her earlier schooling or the name of her supervisor, so they are left out here.",
      ],
    },
    {
      heading: "IBM, Caltech and the return to Yorktown Heights",
      paras: [
        "After her doctorate Terhal held two postdoctoral positions, one at IBM Research in Yorktown Heights, New York, and one at the California Institute of Technology. Her QuTech profile lists both without dates and says she returned to IBM in 2001 as a research staff member. She stayed at IBM until 2010. Her co-authors in these years included David DiVincenzo, with whom she wrote a 2002 paper on shallow quantum circuits.",
        "The QuTech profile lists the subjects she worked on in this period. One was the power of low-depth quantum circuits, in which every qubit takes part in only a fixed small number of gate layers. Another was stoquastic Hamiltonians, quantum systems whose matrix elements have no troublesome signs and are therefore easier to simulate with classical Monte Carlo methods. A third was perturbative gadgets, which build an effective many-qubit interaction out of weaker two-qubit ones and are used in complexity proofs and simulation proposals.",
        "The same list names three protocols in which entanglement changes the accounting of information: remote state preparation, creating a known state in a distant laboratory using shared entanglement and classical messages; quantum data hiding, storing a bit in a shared state so that local measurements cannot read it; and quantum locking, where a few classical bits unlock a much larger amount of correlation.",
      ],
    },
    {
      heading: "Aachen, Jülich and Delft, 2010–2026",
      paras: [
        "In 2010 Terhal left IBM for a professorship in theoretical physics at RWTH Aachen University in Germany, according to her QuTech profile. From 2015 to 2022 the same profile lists a position at Forschungszentrum Jülich. In 2017 she joined QuTech in Delft, where her profile places her in the Quantum Computing Division, and TU Delft lists her as Professor of Quantum Computing in its Electrical Engineering, Mathematics and Computer Science faculty. Her university profile places her in the Delft Institute of Applied Mathematics.",
        "In Delft her work moved closer to devices. Her university profile lists her interests as quantum error correction, superconducting qubits, approximation algorithms for quantum problems and quantum complexity. She teaches Quantum Error Correction and Modelling of Superconducting Devices (2025 and 2026).",
        "Her QuTech page says she has held a Distinguished Visiting Research Chair at the Perimeter Institute in Waterloo, Canada, since 2014. TU Delft’s list of side activities adds a Perimeter position from 2 January 2024 to 31 December 2027 and a post at the company Riverlane, listed under industry, from 1 December 2025 to 30 November 2027.",
        "Two honours appear on opened sources. The American Physical Society made her a Fellow in 2007, according to her QuTech profile. On 11 May 2020 TU Delft reported that the Royal Netherlands Academy of Arts and Sciences had selected eighteen new members, four from Delft, and that she was one of them. The announcement called her an authority on quantum information theory and an international expert on quantum error correction. Other prizes may exist; this profile lists only those a checked page names.",
      ],
      table: {
        caption: "Positions and appointments named on the sources checked",
        head: ["Years", "Institution", "Role"],
        rows: [
          ["1999", "University of Amsterdam", "PhD, cum laude"],
          ["Not given", "IBM Research, Yorktown Heights", "Postdoctoral researcher"],
          ["Not given", "California Institute of Technology", "Postdoctoral researcher"],
          ["2001–2010", "IBM Research", "Research staff member"],
          ["From 2010", "RWTH Aachen University", "Professor of theoretical physics"],
          ["From 2014", "Perimeter Institute", "Distinguished Visiting Research Chair"],
          ["2015–2022", "Forschungszentrum Jülich", "Position (title not given)"],
          ["From 2017", "QuTech and TU Delft", "Staff member; Professor of Quantum Computing"],
          ["2024–2027", "Perimeter Institute", "Scientific employee (side activity)"],
          ["2025–2027", "Riverlane", "Employee (side activity, industry)"],
        ],
      },
    },
    {
      heading: "What an entanglement witness is",
      paras: [
        "Two qubits are in a separable state if two people could prepare it, each working on their own qubit and coordinating only through ordinary random numbers; mathematically, it is a mixture of product states. Every other state is entangled. Checking the definition is hard: given the numbers describing a state, there is no obvious way to tell whether some mixture of product states reproduces them, and for large systems the general question is computationally difficult.",
        "An entanglement witness turns the question into a single measurement. It is an observable W, something you can measure in the laboratory, chosen so that its average value is zero or positive for every separable state, but negative for at least one entangled state. If an experiment finds a negative average, the state must be entangled. If it finds a positive average, nothing is concluded: that particular witness simply did not catch this state. Geometrically, the set of separable states is a convex blob, and a witness is a flat plane with the whole blob on one side. A state found on the other side cannot be in the blob.",
        "A full description of a two-qubit state takes 15 real numbers, and measuring them all, known as state tomography, takes many measurement settings; for larger systems the count grows exponentially. A witness needs only the few correlations that enter W. For the Bell state |Φ+⟩ = (|00⟩ + |11⟩)/√2, a standard witness uses three products of single-qubit Pauli measurements. It rests on one fact: no separable state has more than 50 percent overlap, or fidelity, with a maximally entangled two-qubit state.",
      ],
      worked: {
        title: "Testing a noisy Bell state with a fidelity witness",
        steps: [
          "Take the witness W = ½·I − |Φ+⟩⟨Φ+|. Its average in a state ρ is ½ minus the fidelity F of ρ with the Bell state. Because no separable state has F above ½, every separable state gives ⟨W⟩ ≥ 0.",
          "Write the Bell projector in Pauli products: |Φ+⟩⟨Φ+| = (II + XX − YY + ZZ)/4. So W = (II − XX + YY − ZZ)/4. Each laboratory measures X, Y or Z on its own qubit and the results are multiplied.",
          "Model a noisy source as a Werner state: with probability p it emits |Φ+⟩, otherwise a completely random pair. Then ⟨XX⟩ = p, ⟨YY⟩ = −p and ⟨ZZ⟩ = p.",
          "Substitute: ⟨W⟩ = (1 − p − p − p)/4 = (1 − 3p)/4. Equivalently, F = (1 + 3p)/4.",
          "For p = 0.5: ⟨W⟩ = (1 − 1.5)/4 = −0.125, so three measurement settings certify entanglement.",
          "The witness is negative whenever p > 1/3, which for Werner states is exactly the boundary of entanglement.",
        ],
      },
    },
    {
      heading: "Witnesses and Bell inequalities: the 1999 paper",
      paras: [
        "Before witnesses, the best-known test for entanglement was a Bell inequality. A Bell test asks whether measurement results could be explained by any local hidden variable theory, a model in which each particle carries a predetermined instruction set. The CHSH form of the test combines four correlations into a number S; every local hidden variable model gives |S| ≤ 2, while quantum mechanics allows up to 2√2 ≈ 2.83. A violation proves entanglement, but the test was designed for a much bigger question.",
        "Terhal’s paper “Bell Inequalities and the Separability Criterion” was first posted to arXiv on 12 November 1999 and published in Physics Letters A in 2000, volume 271, pages 319–326. Its arXiv abstract makes two points. First, a Bell inequality violation can be written formally as a witness for entanglement: the Bell operator, shifted by the classical bound, is a particular witness. Second, if the local hidden variable theories are restricted to those that quantum mechanics itself can produce, the separability criterion and the existence of a local hidden variable description become the same thing.",
        "Put more plainly, a Bell test asks “could any classical story explain these statistics?”, while a witness asks “could two separate quantum laboratories have prepared this state?”. The second question is narrower, because it assumes quantum mechanics is correct and that the measuring devices do what they are said to do. In exchange it is much more sensitive. The table shows the gap for the noisy Bell state of the previous section: at p = 0.5 the witness certifies entanglement while the best CHSH value is only √2 ≈ 1.41, well inside the classical limit.",
        "Laboratories that trust their own detectors usually find a witness the cheaper and stronger tool; Bell tests remain necessary when the devices themselves are not trusted. The table makes the gap concrete: Werner states between p = 1/3 and p ≈ 0.707 are entangled but never violate CHSH.",
      ],
      table: {
        caption: "Werner states: fidelity witness versus the largest CHSH value (computed from the formulas in the worked example and S max = 2√2·p)",
        head: ["Mixing p", "Witness ⟨W⟩ = (1 − 3p)/4", "Largest CHSH value", "Entangled?", "Violates CHSH (> 2)?"],
        rows: [
          ["0.20", "+0.100", "0.57", "No", "No"],
          ["0.333", "0.000", "0.94", "Boundary", "No"],
          ["0.50", "−0.125", "1.41", "Yes", "No"],
          ["0.707", "−0.280", "2.00", "Yes", "Boundary"],
          ["0.90", "−0.425", "2.55", "Yes", "Yes"],
        ],
      },
    },
    {
      heading: "Shallow circuits that resist classical simulation",
      paras: [
        "On 21 May 2002 Terhal and David DiVincenzo posted “Adaptive Quantum Computation, Constant Depth Quantum Circuits and Arthur-Merlin Games”. The arXiv record lists six versions, the last dated 11 March 2004, and the subjects quant-ph and cs.CC, the computational complexity section. The paper’s question was how little quantum computation is needed before a classical computer can no longer keep up.",
        "Depth is the number of time steps in a circuit if gates that touch different qubits run in parallel. A constant-depth circuit has a fixed number of layers, say four, however many qubits it acts on. Such circuits look weak, since each output qubit depends on only a handful of input qubits. The abstract reports evidence that this is not so for some constant-depth circuits built from two-qubit gates, if the simulation must reproduce the output probabilities with high accuracy.",
        "The evidence is a conditional proof. The authors show that if those circuits could be simulated efficiently on a classical computer, then BQP, the class of problems that quantum computers solve efficiently, would be contained in AM, the class of problems solvable by an Arthur-Merlin game. In an Arthur-Merlin game a computationally limited verifier, Arthur, flips random coins and exchanges a short message with an all-powerful but untrusted prover, Merlin. Most complexity theorists consider that containment unlikely.",
        "The structure of the argument, “if a classical computer could sample this quantum distribution, some complexity class would collapse”, is the form that later quantum advantage proposals took. The 2002 result did not show a practical speed-up, did not involve a useful problem, and rested on an assumption about complexity classes. Its value was to show that hardness could appear in very shallow circuits, the kind that early, noisy hardware could actually run.",
      ],
    },
    {
      heading: "Noise with memory: the 2004 threshold result",
      paras: [
        "The threshold theorem is the reason large quantum computers are thought possible. It says that if each elementary operation fails with probability below some constant, then error-correcting codes stacked inside one another can make the overall computation as reliable as desired, at a cost that grows only slowly. The early proofs, however, assumed that errors were Markovian: each gate fails independently with a fixed probability, and the environment forgets each interaction immediately.",
        "Real qubits do not live in such forgetful environments. A superconducting qubit couples to defects in its materials; a spin qubit couples to nuclear spins that change slowly. These baths can carry correlations from one time step to the next, which is what physicists call non-Markovian noise. A sceptic could ask whether the threshold theorem survives when errors are correlated in time through a shared bath.",
        "Terhal and Guido Burkard posted “Fault-Tolerant Quantum Computation For Local Non-Markovian Noise” on 16 February 2004; the second version is dated 11 October 2004, and the journal DOI points to Physical Review A, volume 71, article 012336. Their abstract states a threshold result for local non-Markovian noise models. In their analysis the quantity that must be small is an error amplitude equal to the elementary gate time multiplied by the spectral width of the Hamiltonian coupling the system to its bath. “Local” means that each qubit, or each small group of qubits, couples to its own part of the bath during a gate.",
        "The move from probabilities to amplitudes is the important technical feature. With a coherent bath coupling one must add amplitudes, which can interfere, rather than probabilities; a probability is roughly the square of an amplitude. An amplitude of 10⁻² corresponds to a probability near 10⁻⁴, so the condition is stricter than it looks, but it is stated in terms of physical parameters of the device and its bath rather than an assumed error model.",
      ],
    },
    {
      heading: "Why a flat stabilizer code cannot protect itself",
      paras: [
        "Ordinary computer memory is self-correcting. A bit stored in the magnetisation of a small ferromagnet stays put because flipping it requires many spins to flip together, and thermal fluctuations almost never supply enough energy for that. A natural question is whether a quantum material could store a qubit the same way, with its energy landscape pushing errors back automatically.",
        "The toric code, invented by Alexei Kitaev, looked promising. Its qubits sit on the edges of a two-dimensional grid and its checks become the terms of a Hamiltonian. The trouble is that an error can be created as a pair of point-like defects, which can then wander across the grid at no extra energy cost and complete a logical error. The energy barrier between logical states is a constant, however large the grid.",
        "On 11 October 2008 Sergey Bravyi and Terhal posted a theorem saying this is not a flaw of one code but a property of all of them. For stabilizer codes whose check operators are local on a D-dimensional lattice of linear size L, the code distance is at most of order L to the power D − 1, and they say the bound is tight in one and two dimensions. For D = 1 and D = 2 the energy barrier between logical states is bounded by a constant independent of L. So, unlike the classical two-dimensional ferromagnet, such codes cannot give a self-correcting quantum memory.",
        "The abstract states what was left open: two-dimensional subsystem codes and three-dimensional codes. Those gaps shaped a decade of research into three-dimensional and fractal codes. The practical lesson for chip designers was more direct: on a flat chip, a quantum memory must be actively corrected, with repeated measurement and a classical decoder, which is what every superconducting error-correction experiment now does.",
      ],
      worked: {
        title: "Energy barriers: toric code versus a classical ferromagnet",
        steps: [
          "Toric code Hamiltonian: H = −J·ΣA − J·ΣB, where each check A or B equals +1 in the ground state. A violated check changes its term from −J to +J, costing 2J.",
          "A single Z error on one edge violates the two vertex checks at its ends: energy cost 2 × 2J = 4J.",
          "A Z on a neighbouring edge moves one defect at no extra cost. The defects can travel around the grid and annihilate, leaving a logical error. Barrier: 4J, for any L.",
          "Classical two-dimensional Ising ferromagnet with open edges, H = −J·Σ sᵢsⱼ: reversing the magnetisation requires a domain wall across the grid. A straight wall breaks L bonds at 2J each, so the barrier is 2JL.",
          "Take J/kT = 2, so thermal activation over a barrier E is suppressed by about exp(E/kT). Toric code: exp(4 × 2) = exp(8) ≈ 2,981 for any size. Ising, L = 10: exp(2 × 10 × 2) = exp(40) ≈ 2.4 × 10¹⁷. Ising, L = 20: exp(80) ≈ 5.5 × 10³⁴.",
          "The classical memory improves exponentially with size; the toric code does not, and by the Bravyi–Terhal theorem no 2D stabilizer code can.",
        ],
      },
    },
    {
      heading: "A map of the field: the review for quantum memories",
      paras: [
        "On 14 February 2013 Terhal posted “Quantum Error Correction for Quantum Memories”, a single-author review published in Reviews of Modern Physics, volume 87, page 307, in April 2015. Its abstract describes two parts: stabilizer and subsystem codes, fault tolerance, thresholds and the role of Clifford gates; then two-dimensional topological codes, above all the surface code, with the complexity of decoding and self-correcting memories. It is written without reference to any particular hardware.",
        "The framing in the title is deliberate. A quantum memory is the simplest task in fault tolerance: keep one qubit, or a few, intact for a long time while errors keep arriving. Every larger computation needs this first. By treating memory as the core problem, the review could explain stabilizer codes, syndromes, decoders and thresholds without having to cover every gate construction.",
        "A stabilizer code works by measuring check operators, products of Pauli operators on a few qubits, that all equal +1 on the encoded states. An error that anticommutes with a check flips its result to −1. The list of flipped checks is the syndrome. A decoder is the classical algorithm that guesses, from the syndrome, which correction to apply. The crucial property is that the checks reveal where errors probably are without revealing the encoded information, so measuring them does not destroy the superposition being protected.",
      ],
    },
    {
      heading: "The surface code on a chip: counting qubits",
      paras: [
        "The surface code is the flat, bounded version of the toric code and the code most superconducting groups have chosen to build. In its compact rotated layout a code of distance d uses a square of d × d data qubits and d² − 1 measurement qubits that repeatedly check groups of four, or two along the edges. The distance is the smallest number of physical errors that can produce an undetected logical error. A code of distance d can correct any pattern of up to (d − 1)/2 errors, rounded down.",
        "The smallest useful patch has distance two. It can detect a single error but not correct it. On 25 February 2021 a 13-author team that included Terhal and Leonardo DiCarlo posted “Logical-qubit operations in an error-detecting surface code”, later published in Nature Physics, volume 18, pages 80–86 (2022). The journal abstract describes a distance-two logical qubit built from seven physical qubits and kept stable by repeated error-detection cycles.",
        "The paper did more than store the logical qubit. Its arXiv abstract lists preparation of arbitrary logical states, measurement in the cardinal bases of the Bloch sphere and a universal set of single-qubit logical gates. For each kind of operation the team compared a fault-tolerant version with a non-fault-tolerant one and found that the fault-tolerant version performed better, quantifying the gap. They also characterised logical gates by process tomography of the logical qubit. The authors present the work as a step towards higher-distance superconducting surface codes.",
      ],
      worked: {
        title: "Physical qubits needed for a rotated surface-code patch",
        steps: [
          "Data qubits: d². Measurement qubits: d² − 1. Total: 2d² − 1.",
          "d = 2: 4 data + 3 measurement = 7 physical qubits. This matches the seven qubits in the 2021 experiment. It detects any single error but cannot correct it.",
          "d = 3: 9 + 8 = 17 qubits. Corrects any one error, since (3 − 1)/2 = 1.",
          "d = 5: 25 + 24 = 49 qubits. Corrects any two errors.",
          "d = 7: 49 + 48 = 97 qubits by the formula. Corrects any three errors. Google’s 2024 distance-7 experiment reports using 101 qubits of a 105-qubit processor; its abstract does not break down the difference from the minimal count.",
          "Going from d = 3 to d = 7 multiplies the qubit count by 97/17 ≈ 5.7 while raising the number of correctable errors from one to three.",
        ],
      },
    },
    {
      heading: "Bosonic codes and the GKP qubit",
      paras: [
        "A different route to error correction stores a qubit not in many two-level systems but in a single harmonic oscillator, such as a microwave mode in a superconducting cavity. Its many energy levels leave room to spread one qubit’s information redundantly; such codes are called bosonic codes. The best-known example, proposed by Daniel Gottesman, Alexei Kitaev and John Preskill, is the GKP code.",
        "In the ideal GKP code the logical states are combs of sharp peaks in the oscillator’s position variable. Logical zero has peaks at even multiples of √π and logical one at odd multiples, with matching combs in the momentum variable. A small random shift of position or momentum moves the peaks slightly. As long as the shift is smaller than half the spacing, √π/2 ≈ 0.886 in these units, measuring the position modulo √π tells you how far the state was pushed and lets you push it back. Real GKP peaks have a finite width, set by the amount of squeezing.",
        "On 25 February 2020 Terhal, Jonathan Conrad and Christophe Vuillot posted “Towards Scalable Bosonic Quantum Error Correction”, with a journal DOI recorded on its arXiv page. The abstract describes a review of efforts to engineer bosonic qubits in superconducting devices, with emphasis on the GKP qubit, together with new results on decoding repeated GKP error correction when the helper GKP states used in each round are themselves only finitely squeezed. The paper also discusses controlled-Z gates between GKP qubits in circuit QED and ways to use GKP and ordinary qubits together in a surface-code architecture.",
        "The appeal of combining the two layers is that the GKP layer can do part of the correcting before the surface code sees anything. Each GKP qubit also reports how close a shift came to the decision boundary, which the outer decoder can use. The cost is that well-squeezed GKP states and fast gates between oscillators are hard to make; the title’s “towards” marks a road map, not a demonstration.",
      ],
      worked: {
        title: "How squeezing sets the GKP error rate (simple Gaussian model)",
        steps: [
          "Model the residual shift after a round as Gaussian with standard deviation σ in units where the GKP peak spacing is √π ≈ 1.772.",
          "A logical error happens if the shift exceeds √π/2 ≈ 0.886 in either direction. Probability: erfc(0.886 / (√2·σ)).",
          "σ = 0.2: erfc(3.13) ≈ 9.4 × 10⁻⁶.",
          "σ = 0.3: erfc(2.09) ≈ 3.1 × 10⁻³.",
          "σ = 0.4: erfc(1.57) ≈ 2.7 × 10⁻².",
          "Doubling the width from 0.2 to 0.4 raises the error probability by a factor of about 2,800. This steepness is why squeezing is the main figure of merit, and why noisy helper states, the case studied in the 2020 paper, change the picture.",
        ],
      },
    },
    {
      heading: "Where the field stands in 2026",
      paras: [
        "The surface-code programme that Terhal’s review described reached a milestone on 24 August 2024, when a team of more than 200 authors listed as Google Quantum AI and Collaborators posted “Quantum error correction below the surface code threshold”. The abstract reports a distance-7 surface code on 101 qubits with a logical error rate of 0.143 percent per error-correction cycle, and a suppression factor Λ of 2.14 each time the distance increases by two. The logical qubit lived 2.4 times longer than the best physical qubit on the chip, with a cycle time of 1.1 microseconds and a real-time decoder averaging 63 microseconds of latency at distance five. Rare correlated error events occurred about once an hour, or once in 3 × 10⁹ cycles.",
        "That result answered the question that a distance-two experiment such as the 2021 one Terhal co-authored could only point towards: whether increasing the distance actually lowers the logical error rate on real hardware. It did, by a factor of about two per step.",
        "Terhal’s recent papers, as listed on her TU Delft profile, sit in the engineering layer of this programme. A 2025 paper with Boris Varbanov, Marc Serra-Peralta and David Byfield develops a neural-network decoder for near-term surface-code experiments. A 2026 paper with Marc Serra Peralta and Mackenzie Shaw studies decoding across transversal Clifford gates in the surface code, where errors can spread between logical qubits. A 2025 paper with Shaw uses “morphing circuits” to lower the connectivity that bivariate bicycle codes, a family of quantum low-density parity-check codes, demand from hardware.",
      ],
      worked: {
        title: "What a constant Λ = 2.14 would imply (an extrapolation, not a result)",
        steps: [
          "Start from Google’s reported 0.143 percent, or 1.43 × 10⁻³, logical errors per cycle at d = 7.",
          "Each step of +2 in distance divides the rate by 2.14. At d = 9: 1.43 × 10⁻³ / 2.14 ≈ 6.7 × 10⁻⁴. At d = 11: ≈ 3.1 × 10⁻⁴. At d = 13: ≈ 1.5 × 10⁻⁴.",
          "Target 10⁻⁶ per cycle. Number of steps n needed: 2.14ⁿ ≥ 1,430, so n ≥ ln(1,430)/ln(2.14) ≈ 9.5, rounded up to 10.",
          "Distance: 7 + 2 × 10 = 27. Predicted rate: 1.43 × 10⁻³ / 2.14¹⁰ ≈ 7.1 × 10⁻⁷.",
          "Qubits by the 2d² − 1 formula: 2 × 27² − 1 = 1,457 for one logical qubit.",
          "Caveat: this assumes Λ stays at 2.14 and ignores the rare correlated errors the same paper reports, which would set a floor. It shows the scale of the challenge, not a forecast.",
        ],
      },
      table: {
        caption: "Surface-code patch sizes and logical error per cycle extrapolated from Google’s 2024 figures (d = 7 measured; larger d assume constant Λ = 2.14)",
        head: ["Distance d", "Qubits (2d² − 1)", "Logical error per cycle", "Status"],
        rows: [
          ["7", "97 (101 used)", "1.43 × 10⁻³", "Measured, 2024"],
          ["9", "161", "6.7 × 10⁻⁴", "Extrapolated"],
          ["11", "241", "3.1 × 10⁻⁴", "Extrapolated"],
          ["13", "337", "1.5 × 10⁻⁴", "Extrapolated"],
          ["15", "449", "6.8 × 10⁻⁵", "Extrapolated"],
          ["27", "1,457", "7.1 × 10⁻⁷", "Extrapolated"],
        ],
      },
    },
    {
      heading: "What the work did not show",
      paras: [
        "Each result has a clear boundary, and the papers state most of them. An entanglement witness certifies entanglement only if the measurement devices are trusted and quantum mechanics is assumed; a miscalibrated detector can fake a negative value. A witness also detects only some entangled states, so a positive value does not show a state is separable.",
        "The 2002 constant-depth result is conditional. It says classical simulation with high accuracy would imply that BQP is inside AM, which most researchers doubt but nobody has disproved. It also concerns exact or near-exact reproduction of output probabilities. It does not say that approximate sampling is hard, and it does not identify a useful problem that shallow circuits solve faster.",
        "The 2004 threshold result covers local baths, where each qubit’s environment acts on its own during a gate; noise that couples distant qubits through a shared bath falls outside it. The no-go theorem with Bravyi limits stabilizer codes in one and two dimensions and leaves three-dimensional codes and two-dimensional subsystem codes open. And the experiments remain small: QuTech’s distance-two code detected but could not correct errors, and one logical qubit at 0.143 percent per cycle is far from what long algorithms need.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Entanglement witnesses and their link to Bell inequalities",
      year: "1999–2000",
      description:
        "In her PhD work and the paper “Bell Inequalities and the Separability Criterion” (Physics Letters A, 2000) she introduced the entanglement witness, an observable whose negative average certifies that a state is entangled, and showed that a Bell inequality violation is formally a special witness. Witnesses need only a few local measurements rather than full tomography, and TU Delft describes the concept as now widely used in theory and experiment.",
    },
    {
      title: "Hardness of simulating constant-depth quantum circuits",
      year: "2002",
      description:
        "With David DiVincenzo she gave evidence that some constant-depth circuits of two-qubit gates cannot be simulated classically with high accuracy: an efficient simulation would put BQP inside the Arthur-Merlin class AM. The conditional, complexity-theoretic form of the argument foreshadowed later arguments for quantum advantage in shallow circuits.",
    },
    {
      title: "Threshold theorem for non-Markovian noise",
      year: "2004",
      description:
        "With Guido Burkard she proved a fault-tolerance threshold for local noise baths with memory. The condition is stated in terms of an error amplitude, the gate time multiplied by the spectral width of the system–bath coupling, connecting the threshold theorem to measurable physical parameters rather than an assumed independent-error model.",
    },
    {
      title: "No self-correcting quantum memory from 2D stabilizer codes",
      year: "2008",
      description:
        "With Sergey Bravyi she proved that local stabilizer codes on a D-dimensional lattice have distance at most of order L to the power D − 1, and that in one and two dimensions the energy barrier between logical states is a constant. Flat stabilizer codes therefore cannot protect themselves passively the way a ferromagnet protects a classical bit.",
    },
    {
      title: "Review: Quantum Error Correction for Quantum Memories",
      year: "2013–2015",
      description:
        "Her single-author review in Reviews of Modern Physics (2015) covers stabilizer and subsystem codes, fault tolerance, thresholds and the role of Clifford gates, then gives a detailed treatment of the surface code, its decoding and self-correcting memories. It is written independently of any hardware platform and is widely used as an entry point to the field.",
    },
    {
      title: "Bosonic codes, surface-code experiments and decoders",
      year: "2020–2026",
      description:
        "Since joining QuTech she has co-authored a 2020 study of scalable GKP-based error correction with finitely squeezed helper states, the 2021 distance-two error-detecting surface code experiment with Leonardo DiCarlo and colleagues, and recent work on neural-network decoders, decoding across transversal Clifford gates and lower-connectivity circuits for bivariate bicycle codes.",
    },
  ],
  honors: [
    { year: "2007", name: "Fellow of the American Physical Society" },
    { year: "2014", name: "Distinguished Visiting Research Chair, Perimeter Institute for Theoretical Physics" },
    { year: "2020", name: "Member, Royal Netherlands Academy of Arts and Sciences (KNAW)" },
  ],
  publications: [
    { title: "Bell Inequalities and the Separability Criterion", year: "2000", venue: "Physics Letters A 271, 319–326 (arXiv:quant-ph/9911057)", url: "https://arxiv.org/abs/quant-ph/9911057" },
    { title: "Adaptive Quantum Computation, Constant Depth Quantum Circuits and Arthur-Merlin Games (with D. P. DiVincenzo)", year: "2002", venue: "arXiv:quant-ph/0205133", url: "https://arxiv.org/abs/quant-ph/0205133" },
    { title: "Fault-Tolerant Quantum Computation For Local Non-Markovian Noise (with G. Burkard)", year: "2004", venue: "arXiv:quant-ph/0402104; journal DOI 10.1103/PhysRevA.71.012336", url: "https://arxiv.org/abs/quant-ph/0402104" },
    { title: "A no-go theorem for a two-dimensional self-correcting quantum memory based on stabilizer codes (with S. Bravyi)", year: "2008", venue: "arXiv:0810.1983; journal DOI 10.1088/1367-2630/11/4/043029", url: "https://arxiv.org/abs/0810.1983" },
    { title: "Quantum Error Correction for Quantum Memories", year: "2015", venue: "Reviews of Modern Physics 87, 307 (arXiv:1302.3428)", url: "https://arxiv.org/abs/1302.3428v1" },
    { title: "Towards Scalable Bosonic Quantum Error Correction (with J. Conrad and C. Vuillot)", year: "2020", venue: "arXiv:2002.11008; journal DOI 10.1088/2058-9565/ab98a5", url: "https://arxiv.org/abs/2002.11008v3" },
    { title: "Logical-qubit operations in an error-detecting surface code (Marques et al., with L. DiCarlo)", year: "2022", venue: "Nature Physics 18, 80–86", url: "https://www.nature.com/articles/s41567-021-01423-9" },
  ],
  legacy: [
    "The entanglement witness became a routine laboratory tool. When an experiment needs to show that two or more qubits are entangled without reconstructing the whole state, it typically measures a witness built from a handful of local observables. The link Terhal drew between witnesses and Bell inequalities also clarified a distinction that is now standard: certifying entanglement with trusted devices is a different, easier task from ruling out every local hidden variable model.",
    "Her proofs set limits that redirected research. The Bravyi–Terhal theorem closed off the simplest route to a self-correcting quantum memory and pointed attention to three-dimensional and subsystem constructions. Together with the threshold result for non-Markovian noise, it helped make clear what active error correction must do and under what physical conditions it can work.",
    "Her 2015 review gave the field a shared vocabulary at the moment the surface code became an engineering target. Students and experimental groups could learn stabilizer codes, syndromes, decoders and thresholds from one consistent source that did not depend on a particular qubit technology.",
    "Since 2017 her work has moved closer to hardware: a distance-two surface-code experiment, GKP qubits as building blocks, and decoders and circuits for codes that real chips can run.",
  ],
  misconceptions: [
    {
      myth: "An entanglement witness and a Bell test measure the same thing.",
      fact: "A Bell test asks whether any local hidden variable model could explain the data and needs no trust in the devices. A witness assumes quantum mechanics and trusted measurements and asks only whether the state is separable. A well-chosen witness detects entanglement that no CHSH test can, as Werner states with mixing between 1/3 and about 0.707 show.",
    },
    {
      myth: "If an entanglement witness gives a positive value, the state is not entangled.",
      fact: "A positive value proves nothing. Each witness detects only the entangled states on the far side of its particular plane. A different witness might still detect the same state, which is why experiments choose a witness suited to the state they intend to make.",
    },
    {
      myth: "The Bravyi–Terhal theorem shows that two-dimensional quantum error correction cannot work.",
      fact: "It shows that two-dimensional stabilizer codes cannot be self-correcting, meaning they cannot protect a qubit passively through an energy barrier that grows with size. Active error correction, with repeated measurement and decoding, works on flat chips and is exactly what surface-code experiments do.",
    },
    {
      myth: "The threshold theorem only holds for perfectly independent errors.",
      fact: "Early proofs assumed independent errors, but Terhal and Burkard proved a threshold for local non-Markovian noise in 2004, with the condition stated as an error amplitude. Strongly correlated noise across distant qubits remains outside such results.",
    },
  ],
  faq: [
    {
      q: "Who is Barbara Terhal?",
      a: "Barbara Terhal is a theoretical physicist, Professor of Quantum Computing at Delft University of Technology and a QuTech staff member since 2017. Born in 1969, she received her PhD cum laude from the University of Amsterdam in 1999. She then worked at IBM Research, held a professorship at RWTH Aachen University from 2010 and a position at Forschungszentrum Jülich from 2015 to 2022. She is known for entanglement witnesses and for work on quantum error correction.",
    },
    {
      q: "Why is the 1999 paper about Bell inequalities important?",
      a: "It placed two ideas in one framework. Terhal showed that the violation of a Bell inequality can be written formally as an entanglement witness, and that if local hidden variable models are restricted to those quantum mechanics can produce, separability and local realism coincide. This made clear that Bell tests answer a broader and harder question than entanglement detection, and that witnesses can detect entanglement in states that never violate a Bell inequality.",
    },
    {
      q: "What did Terhal and DiVincenzo show about shallow circuits?",
      a: "In 2002 they gave evidence that some quantum circuits with only a constant number of layers of two-qubit gates cannot be simulated classically with high accuracy. The argument is conditional: an efficient classical simulation would imply that BQP is contained in AM, which complexity theorists consider unlikely. The result did not solve a useful problem faster, but it showed that classical hardness can arise in very shallow circuits, an idea later used in quantum advantage proposals.",
    },
    {
      q: "What is non-Markovian noise, and why did the 2004 result matter?",
      a: "Non-Markovian noise comes from an environment with memory, so that errors at one time are correlated with errors at later times through the bath. Early threshold proofs assumed errors were independent. Terhal and Guido Burkard proved a threshold for local non-Markovian noise, with the requirement expressed as an error amplitude equal to the gate time multiplied by the spectral width of the system–bath coupling. This tied fault tolerance to physical parameters of real devices.",
    },
    {
      q: "What is a self-correcting quantum memory?",
      a: "It would be a physical system that stores a qubit and corrects errors through its own energetics, as a ferromagnet keeps a classical bit, without measurements or a decoder. In 2008 Terhal and Sergey Bravyi proved that local stabilizer codes in one or two dimensions cannot achieve this, because the energy barrier between logical states stays constant as the system grows. Three-dimensional codes and two-dimensional subsystem codes were left open.",
    },
    {
      q: "What does her review in Reviews of Modern Physics cover?",
      a: "“Quantum Error Correction for Quantum Memories”, posted in 2013 and published in April 2015, has two parts. The first covers stabilizer and subsystem codes, fault tolerance, example codes, error-correction conditions, noise thresholds and Clifford gates. The second treats two-dimensional topological codes, especially the surface code, including decoding complexity and self-correcting memories. It does not depend on any one hardware platform, which makes it useful across the field.",
    },
    {
      q: "What is the GKP qubit and why did she study it?",
      a: "The GKP qubit, named after Gottesman, Kitaev and Preskill, encodes a qubit in a harmonic oscillator, such as a superconducting cavity mode, as a grid of peaks in position and momentum. Small shifts can be measured and undone. In 2020 Terhal, Jonathan Conrad and Christophe Vuillot studied repeated GKP error correction with imperfectly squeezed helper states, controlled-Z gates in circuit QED, and how GKP qubits could serve as building blocks in a surface-code architecture.",
    },
    {
      q: "What is she working on now?",
      a: "Her TU Delft profile lists recent papers on a neural-network decoder for near-term surface-code experiments (2025), decoding across transversal Clifford gates in the surface code (2026), lower-connectivity circuits for bivariate bicycle codes (2025), the complexity of fermionic 2-SAT (2025) and lecture notes on quantum electrical circuits (2025). The same page lists side positions at the Perimeter Institute and the company Riverlane.",
    },
  ],
  related: [
    { label: "Entanglement witness", href: "/dictionary/entanglement-witness" },
    { label: "Bell inequality", href: "/dictionary/bell-inequality" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Toric code", href: "/dictionary/toric-code" },
    { label: "Stabilizer code", href: "/dictionary/stabilizer-code" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Non-Markovian noise", href: "/dictionary/non-markovian-noise" },
    { label: "GKP qubit", href: "/dictionary/gkp-qubit" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "Surface code lab", href: "/surface-code-lab" },
  ],
  relatedPeople: ["sergey-bravyi", "david-divincenzo", "alexei-kitaev", "daniel-gottesman", "john-preskill", "john-bell"],
  reviewed: "December 2026",
  sources: [
    { title: "QuTech: Barbara Terhal", url: "https://qutech.nl/people/barbara-terhal/", note: "Profile: postdocs at IBM Yorktown Heights and Caltech, return to IBM in 2001, RWTH Aachen professorship from 2010, FZ Jülich 2015–2022, APS Fellow 2007, Perimeter chair since 2014, PhD work on entanglement witnesses and list of IBM-period topics." },
    { title: "TU Delft: Prof.dr. B.M. (Barbara) Terhal", url: "https://tudelft.nl/ewi/over-de-faculteit/afdelingen/applied-mathematics/people/profdr-bm-barbara-terhal", note: "University profile: Applied Mathematics (DIAM), research interests, side activities at Perimeter (2024–2027) and Riverlane (2025–2027), courses taught, and recent publications from 2025 and 2026." },
    { title: "TU Delft news (11 May 2020): Royal Academy selects Barbara Terhal as a member", url: "https://tudelft.nl/en/2020/ewi/awards/royal-academy-selects-barbara-terhal-as-a-member", note: "KNAW election, birth year 1969, PhD cum laude Amsterdam 1999 and thesis title, first Dutch PhD in quantum computing, QuTech since 2017, entanglement witness description." },
    { title: "Simons Institute for the Theory of Computing: Barbara Terhal", url: "https://simons.berkeley.edu/people/barbara-terhal", note: "Confirms TU Delft professorship, QuTech since 2017, PhD details, and visiting scientist in the spring 2020 programme “The Quantum Wave in Computing”." },
    { title: "arXiv:quant-ph/9911057, Bell Inequalities and the Separability Criterion", url: "https://arxiv.org/abs/quant-ph/9911057", note: "Checked single authorship, first posting 12 November 1999, the abstract’s claims about witnesses and local hidden variables, and the journal DOI." },
    { title: "TU Delft research portal: Bell inequalities and the separability criterion", url: "https://research.tudelft.nl/en/publications/bell-inequalities-and-the-separability-criterion/", note: "Journal details: Physics Letters A, volume 271, issue 5–6, pages 319–326, 2000." },
    { title: "arXiv:quant-ph/0205133, Adaptive Quantum Computation, Constant Depth Quantum Circuits and Arthur-Merlin Games", url: "https://arxiv.org/abs/quant-ph/0205133", note: "Checked authors (with David DiVincenzo), first posting 21 May 2002, v6 of 11 March 2004, and the BQP in AM conditional result." },
    { title: "arXiv:quant-ph/0402104, Fault-Tolerant Quantum Computation For Local Non-Markovian Noise", url: "https://arxiv.org/abs/quant-ph/0402104", note: "Checked authors (with Guido Burkard), dates 16 February and 11 October 2004, the error amplitude as gate time times spectral width, and the Physical Review A DOI." },
    { title: "arXiv:0810.1983, A no-go theorem for a two-dimensional self-correcting quantum memory based on stabilizer codes", url: "https://arxiv.org/abs/0810.1983", note: "Checked authors (with Sergey Bravyi), date 11 October 2008, the O(L^(D−1)) distance bound, constant energy barrier for D = 1, 2 and the open cases." },
    { title: "arXiv:1302.3428, Quantum Error Correction for Quantum Memories", url: "https://arxiv.org/abs/1302.3428v1", note: "Checked single authorship, posting date 14 February 2013, the two-part scope of the review and the Reviews of Modern Physics DOI." },
    { title: "NASA ADS: Quantum error correction for quantum memories (2015RvMP...87..307T)", url: "https://ui.adsabs.harvard.edu/abs/2015RvMP...87..307T", note: "Journal record: Reviews of Modern Physics, volume 87, starting page 307, April 2015." },
    { title: "arXiv:2002.11008, Towards Scalable Bosonic Quantum Error Correction", url: "https://arxiv.org/abs/2002.11008v3", note: "Checked authors (with Conrad and Vuillot), posting date 25 February 2020, the GKP focus, finite-squeezing decoding results, CZ gates and surface-code scenarios." },
    { title: "arXiv:2102.13071, Logical-qubit operations in an error-detecting surface code", url: "https://arxiv.org/abs/2102.13071", note: "Checked the 13 authors including B. M. Terhal and L. DiCarlo, posting date 25 February 2021, and the operations compared in fault-tolerant and non-fault-tolerant form." },
    { title: "Nature Physics: Logical-qubit operations in an error-detecting surface code", url: "https://www.nature.com/articles/s41567-021-01423-9", note: "Journal record: Nature Physics 18, 80–86 (2022); distance-two logical qubit built from seven physical qubits." },
    { title: "arXiv:2408.13687 (HTML full text), Quantum error correction below the surface code threshold", url: "https://arxiv.org/html/2408.13687v1", note: "Opened with the abstract page (arxiv.org/abs/2408.13687). Posted 24 August 2024 by Google Quantum AI and Collaborators; 105-qubit processor; distance-7 code on 101 qubits, 0.143% error per cycle, Λ = 2.14, 2.4 times lifetime gain, 63 μs decoder latency, 1.1 μs cycle, rare correlated errors." },
  ],
};
