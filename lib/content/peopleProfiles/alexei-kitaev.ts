import type { Person } from "../people";

export const person: Person = {
  slug: "alexei-kitaev",
  name: "Alexei Kitaev",
  nationality:
    "Not stated in the sources checked (a 2008 Caltech news release says he was born and educated in Russia; he has worked in the United States since the late 1990s)",
  field: "Theoretical physics and mathematics: quantum computation, quantum error correction and topological phases of matter",
  affiliations: [
    "California Institute of Technology (Ronald and Maxine Linde Professor of Theoretical Physics and Mathematics since 2013; Professor 2002–13; Senior Research Associate 2001–02; Visiting Associate and Lecturer 1998–99)",
    "Institute for Quantum Information and Matter (IQIM), Caltech (member, as of 2012)",
    "Microsoft Research (researcher, 1999–2001)",
    "Microsoft Station Q (2005–2006)",
    "Landau Institute for Theoretical Physics (PhD 1989; worked there until 1998)",
  ],
  era: "algorithms",
  shortBio:
    "Caltech theorist behind phase estimation, the toric code, computing with anyons, the Majorana wire model and the quantum version of NP called QMA.",
  whyTheyMatter:
    "Alexei Kitaev’s papers from 1995 to 2005 supply several of the basic parts of quantum computing as it is pursued today. His 1995 measurement procedure, now called phase estimation, is the step that reads out an eigenvalue and sits inside factoring and simulation algorithms. His 1997 proposal to compute with anyons was built around the toric code, and his 1998 paper with Sergey Bravyi cut that code down to a flat patch with boundaries, the ancestor of the surface-code layout that Google used in 2024 to show errors falling as the code grew. His 2000 wire model with unpaired Majorana modes describes the kind of end-of-wire states that Microsoft’s topological qubit programme pursues, and his 1999 definition of QMA gave quantum complexity theory its version of NP.",
  life: [
    { year: "1986", event: "Receives a diploma from the Moscow Institute of Physics and Technology." },
    { year: "1989", event: "Completes a PhD at the Landau Institute for Theoretical Physics, where, according to Caltech, he continued to work until 1998." },
    { year: "1995", event: "On 20 November posts “Quantum measurements and the Abelian Stabilizer Problem”, which introduced the eigenvalue measurement now called phase estimation." },
    { year: "1997", event: "On 9 July posts “Fault-tolerant quantum computation by anyons”, proposing a two-dimensional system with anyonic excitations as a quantum computer." },
    { year: "1998", event: "First comes to Caltech as Visiting Associate and Lecturer (1998–99)." },
    { year: "1998", event: "On 20 November posts “Quantum codes on a lattice with boundary” with Sergey Bravyi, the planar version of the toric code." },
    { year: "1999", event: "Defines QMA, the quantum analogue of NP, and shows that local Hamiltonians are QMA-complete; a 2002 survey by Aharonov and Naveh dates this result to 1999." },
    { year: "1999–2001", event: "Works at Microsoft Research." },
    { year: "2000", event: "On 27 October posts “Unpaired Majorana fermions in quantum wires”, the one-dimensional model now usually called the Kitaev chain." },
    { year: "2001", event: "Returns to Caltech as Senior Research Associate (2001–02); on 24 October posts “Topological quantum memory” with Dennis, Landahl and Preskill." },
    { year: "2005", event: "On 17 June posts “Anyons in an exactly solved model and beyond”, the honeycomb model; spends 2005–2006 at Microsoft Station Q." },
    { year: "2008", event: "Named a MacArthur Fellow, one of 25 that year; the fellowship was a five-year grant of $500,000." },
    { year: "2012", event: "Receives the $3 million Fundamental Physics Prize, which Caltech’s faculty page lists as the Breakthrough Prize in Fundamental Physics, for robust quantum memories and fault-tolerant computation using topological phases." },
    { year: "2013", event: "Becomes Ronald and Maxine Linde Professor of Theoretical Physics and Mathematics at Caltech." },
    { year: "2015–2026", event: "Receives the ICTP Dirac Medal (2015) and the APS Oliver E. Buckley Prize (2017), is elected to the US National Academy of Sciences (2021), and receives the Poincaré Prize of the International Association of Mathematical Physics (2024) and a Frontiers of Science Award in Physics (2026)." },
  ],
  story: [
    {
      heading: "Training in Moscow and the Landau Institute",
      paras: [
        "Caltech’s faculty page lists a diploma from the Moscow Institute of Physics and Technology in 1986 and a PhD from the Landau Institute for Theoretical Physics in 1989. Caltech’s 2012 news release adds that he stayed on at the Landau Institute and kept working there until 1998, close to a decade after his PhD, before moving to the United States.",
        "His early work was not in quantum computing. Caltech’s 2008 MacArthur announcement described important theoretical contributions to condensed-matter physics and named two topics in particular: quasicrystals, which are solids with order but no repeating unit cell, and quantum chaos, the study of how quantum systems behave when their classical counterparts are chaotic.",
        "The same 2008 release says he was born and educated in Russia. None of the sources checked for this profile gives his year or city of birth, or states his citizenship, so this profile leaves those out rather than guessing. The record does show a career split between academic physics and an industrial lab: the Landau Institute until 1998, then Caltech and Microsoft.",
      ],
    },
    {
      heading: "A second route to factoring (1995)",
      paras: [
        "Peter Shor had found the first quantum algorithm for factoring large integers efficiently. Caltech’s 2008 release says that after hearing about the first quantum factoring algorithm, Kitaev devised a different method of his own, based on what is now called phase estimation, and that his method applies to a broader range of calculations.",
        "The paper appeared on arXiv on 20 November 1995 under the title “Quantum measurements and the Abelian Stabilizer Problem”. Its abstract makes three claims. First, there is a polynomial-time quantum algorithm for the Abelian stabilizer problem, a group-theoretic task that contains both factoring and discrete logarithms as special cases, so the result extends Shor’s. Second, the method rests on a procedure for measuring an eigenvalue of a unitary operator. Third, the same procedure gives a polynomial-time quantum Fourier transform for any finite Abelian group, not only for the cyclic groups used in Shor’s algorithm. The paper also contains a fairly detailed introduction to quantum computation.",
        "The important shift is in the second claim. Kitaev’s framing isolates a reusable subroutine: given a unitary operator U and one of its eigenvectors, find the eigenvalue. Once that subroutine exists, factoring is one application among many. Finding the period of a function, estimating the energy of a molecule and counting solutions to a search problem can all be written as eigenvalue questions about a suitable U.",
        "The name comes from the fact that every eigenvalue of a unitary operator can be written as e^(2πiφ) for a phase φ between 0 and 1, so measuring the eigenvalue means estimating φ.",
      ],
    },
    {
      heading: "How phase estimation works",
      paras: [
        "The building block is a small circuit often called the Hadamard test. Take one control qubit in state |0⟩ and a register holding an eigenvector |u⟩ of U, so that U|u⟩ = e^(2πiφ)|u⟩. Put the control qubit into an equal superposition with a Hadamard gate, apply U to the register only when the control is 1, then apply a second Hadamard to the control and measure it. Because |u⟩ is an eigenvector, the register is unchanged; all the information about φ moves into the relative phase of the control qubit. This effect, called phase kickback, is the core of the method.",
        "Working through the algebra, the probability of reading 0 is (1 + cos 2πφ)/2. Repeating the circuit many times and counting zeros gives an estimate of cos 2πφ. A cosine alone cannot tell an angle from its mirror image, so a second version of the test inserts a quarter-turn phase gate on the control and gives (1 − sin 2πφ)/2, which fixes the sign. Applying U^2, U^4, U^8 and so on in place of U doubles the phase each time, which reads out successively finer binary digits of φ, and rough single-qubit estimates at each power can be combined into a precise answer. The common textbook version runs many control qubits at once and ends with an inverse quantum Fourier transform.",
        "Each extra binary digit halves the uncertainty, but needs U raised to a power twice as high. If U can only be applied as a black box, n digits cost about 2^n applications, as the table after the worked example shows. Factoring escapes this because its U is modular multiplication, and high powers can be computed by repeated squaring in polynomially many steps; that shortcut is what makes Kitaev’s 1995 algorithm efficient. For simulation, where U is a burst of time evolution, no such shortcut is known in general, so high precision means long circuits.",
      ],
      worked: {
        title: "Reading a phase of 0.375 with the Hadamard test",
        steps: [
          "Suppose the eigenvalue is e^(2πi × 0.375), so φ = 0.375 and the angle is 2π × 0.375 = 0.75π radians, or 135 degrees.",
          "Cosine test: P(0) = (1 + cos 135°)/2 = (1 − 0.7071)/2 = 0.1464. About 15 runs in 100 should give 0.",
          "Sine test (with the quarter-turn phase gate): P(0) = (1 − sin 135°)/2 = (1 − 0.7071)/2 = 0.1464 again. The cosine is negative and the sine is positive, so the angle lies between 90 and 180 degrees, ruling out the mirror angle of 225 degrees.",
          "Statistical precision: with N = 1,000 runs of the cosine test, the standard error on P(0) is the square root of 0.1464 × 0.8536 / 1,000, which is 0.0112. That pins the angle to within a few degrees, which is not enough for factoring.",
          "Finer digits: in binary, 0.375 is 0.011. Running the test with U^4 multiplies the phase by 4, giving 1.5, whose fractional part 0.5 is read cleanly as the third binary digit 1. Using U^2 gives 0.75, whose leading digit 1 is the second digit. Working down from the highest power reads 0.011 bit by bit.",
          "Result: a handful of rough single-qubit tests at powers U, U^2 and U^4 recover φ = 0.375 exactly, because this phase has only three binary digits.",
        ],
      },
      table: {
        caption: "Precision against cost in phase estimation when U can only be applied directly (arithmetic from the doubling rule, not experimental data)",
        head: ["Binary digits of φ (n)", "Accuracy about 2^(−n)", "Controlled-U applications (2^n − 1)"],
        rows: [
          ["3", "0.125", "7"],
          ["6", "0.0156", "63"],
          ["10", "0.00098", "1,023"],
          ["20", "0.00000095", "1,048,575"],
        ],
      },
    },
    {
      heading: "Anyons as hardware (1997)",
      paras: [
        "On 9 July 1997 Kitaev posted “Fault-tolerant quantum computation by anyons”. Its short abstract proposes that a two-dimensional quantum system whose excitations are anyons can itself be the computer. Unitary operations are performed by moving excitations around one another, and measurements are performed by bringing excitations together in pairs and observing the result of their fusion. The abstract ends with the claim that such computation is “fault-tolerant by its physical nature.”",
        "Anyons are a feature of two dimensions. In three dimensions, swapping two identical particles twice is the same as doing nothing, which leaves only two possibilities: bosons and fermions. In a flat system the path of one particle looping around another cannot be shrunk away without crossing, so a double swap can leave a nontrivial mark on the quantum state. For Abelian anyons the mark is a phase factor; for non-Abelian anyons it is a matrix that can rotate the state within a space of several degenerate states, and a sequence of such exchanges acts as a quantum gate.",
        "The fault-tolerance claim rests on where the information is kept. In a system of anyons, the encoded state depends on the topology of the paths the particles have taken, not on their exact positions or the fine details of the motion. A small local disturbance cannot change which particle went around which. Errors happen only if the system creates new pairs of excitations that wander far enough to change the topology, and in a gapped system at low temperature such processes are suppressed.",
        "The paper’s main example is the toric code, which it names as a quantum code from two other Kitaev papers of the period, a contribution to a September 1996 conference and a Russian Mathematical Surveys article. Here it becomes a Hamiltonian whose ground state is the code space, 4-fold degenerate on a torus and 4^g-fold on a surface of genus g. Its Abelian anyons cannot perform arbitrary gates by braiding alone.",
      ],
    },
    {
      heading: "The toric code, check by check",
      paras: [
        "The toric code places qubits on the edges of a square grid of L by L cells wrapped onto a torus, so the top edge joins the bottom and the left joins the right. Such a grid has L^2 vertices, L^2 faces and 2L^2 edges, and therefore 2L^2 physical qubits. At every vertex there is a check that multiplies the X operators of the four edges meeting there; on every face there is a check that multiplies the Z operators of the four edges around it. All these checks commute with one another, and the code space is the set of states in which every check reads +1.",
        "An error shows up as a pair of flipped checks. A Z error on one edge flips the two vertex checks at its ends; a chain of Z errors flips only the checks at the two ends of the chain. These flipped checks are the model’s anyons. Correction means pairing up the flipped checks and applying operators along paths that join them. The logical information is safe as long as the combined path of errors and corrections does not wrap all the way around the torus, because only a loop around a handle can change the encoded state. That is why the code’s distance, the size of the smallest undetectable error, is L.",
        "Counting the encoded qubits is a neat exercise in topology. The product of all vertex checks is the identity, because each edge appears in exactly two vertex checks, and the same holds for faces. So of the 2L^2 checks only 2L^2 − 2 are independent. Each independent check halves the space, leaving 2^2 = 4 states, which is two logical qubits, one for each independent loop around the torus.",
      ],
      worked: {
        title: "Sizing a toric code with L = 5",
        steps: [
          "Physical qubits: one per edge, 2 × 5^2 = 50.",
          "Checks: 25 vertex checks and 25 face checks, 50 in total.",
          "Independent checks: the product of all vertex checks is the identity, and so is the product of all face checks, so 50 − 2 = 48 are independent.",
          "Encoded qubits: 50 physical qubits minus 48 independent checks leaves 2 logical qubits, matching the two independent loops around a torus.",
          "Distance: a logical operator must run around the torus, which takes at least 5 edges, so d = 5.",
          "Errors corrected: a distance-5 code can always correct any (5 − 1)/2 = 2 single-qubit errors, whatever their positions.",
        ],
      },
      table: {
        caption: "Toric code sizes on an L × L torus (counting rules from the lattice; not experimental data)",
        head: ["L (= distance)", "Physical qubits 2L^2", "Independent checks", "Errors always corrected"],
        rows: [
          ["3", "18", "16", "1"],
          ["5", "50", "48", "2"],
          ["7", "98", "96", "3"],
          ["9", "162", "160", "4"],
        ],
      },
    },
    {
      heading: "Cutting the torus open: the planar code and its threshold",
      paras: [
        "Nobody builds a chip on a torus. On 20 November 1998 Sergey Bravyi and Kitaev posted “Quantum codes on a lattice with boundary”, which keeps the local checks of the toric code but places them on a flat patch. Qubits again sit on edges, with checks on faces and vertices. The key move is the boundary: it alternates between segments with two different types of boundary condition. Along one type, chains of one kind of error can end without being detected; along the other, chains of the other kind can. The abstract describes the logical operators with relative homology, which counts paths that may begin and end on chosen parts of a boundary.",
        "With one pair of opposite sides of the first type and the other pair of the second type, the patch encodes one logical qubit. One logical operator is a chain running between the first pair of sides and the other a chain running between the second pair, so the distance is set by the size of the patch. Only nearest-neighbour checks on a flat grid are needed, which is the property that made this family attractive for superconducting chips. In the original layout a distance-d patch uses d^2 + (d − 1)^2 data qubits, for example 41 at d = 5; later engineers rotated the layout to use d^2 data qubits and d^2 − 1 measurement qubits.",
        "The question that remained was whether such codes work when every check measurement is itself noisy. On 24 October 2001 Eric Dennis, Kitaev, Andrew Landahl and John Preskill posted “Topological quantum memory”, which analyses what its abstract calls surface codes, topological codes introduced by Kitaev. The paper finds an order-disorder phase transition at a nonzero critical error rate. Below that accuracy threshold, information can be protected arbitrarily well by making the code block larger. The transition maps onto a three-dimensional Z2 lattice gauge theory with quenched disorder, which turned an engineering question into a problem in statistical mechanics.",
        "The threshold estimate assumes local gates, fast measurement and instantaneous classical computation, and the abstract notes that a procedure needing none of these has local gates only in four or more spatial dimensions.",
      ],
    },
    {
      heading: "Microsoft, Caltech and Station Q",
      paras: [
        "Caltech’s faculty page lists him as Visiting Associate and Lecturer in 1998–99. Caltech’s 2012 release says he worked at Microsoft Research from 1999 to 2001; he then returned to Caltech as a Senior Research Associate in 2001–02 and was named professor in 2002. Caltech’s news releases describe the 2002 appointment as professor of theoretical physics and computer science, joint between physics and engineering; by 2012 he was also a member of the Institute for Quantum Information and Matter.",
        "The 2012 release also records a year at Microsoft Station Q, from 2005 to 2006. Station Q remains linked to Microsoft’s topological qubit work: the company’s 2025 Majorana 1 announcement describes some of its data as shared at a Station Q meeting. The 2008 MacArthur release notes that although he works mainly at the conceptual level, he also takes part in hands-on efforts to build working quantum computers.",
        "In September 2008 he was one of 25 MacArthur Fellows; Andrew Lange, then chair of Caltech’s Division of Physics, Mathematics and Astronomy, called him “a stunningly original thinker.” In August 2012 he was one of nine physicists who received the first Fundamental Physics Prizes, funded by Yuri Milner at $3 million each. His citation, as quoted by Caltech, read: “For the theoretical idea of implementing robust quantum memories and fault-tolerant quantum computation using topological quantum phases with anyons and unpaired Majorana modes.” In 2013 Caltech named him Linde Professor. Later honours are listed below.",
      ],
    },
    {
      heading: "QMA: a quantum version of NP",
      paras: [
        "Classical complexity theory has a famous class called NP: problems where a claimed solution can be checked quickly, even if finding one is hard. The Cook-Levin theorem shows that Boolean satisfiability, and in particular 3-SAT, is NP-complete, meaning every problem in NP can be translated into it. Kitaev asked what the right quantum analogue is. In the class now called QMA (Quantum Merlin-Arthur), a quantum verifier receives a quantum state as the proof and must accept true claims with high probability and reject false ones whatever proof is supplied.",
        "The survey “Quantum NP”, posted by Dorit Aharonov and Tomer Naveh on 11 October 2002, describes Kitaev’s 1999 result in its abstract. He defined QMA and showed that the local Hamiltonian problem, which the survey calls a natural extension of 3-SAT, is complete for it. The survey says the proof builds on the classical Cook-Levin proof but departs from it in several fundamental ways, and it lists open problems that the result raised in complexity, algorithms and entanglement.",
        "In 3-SAT, each clause involves three variables and is either satisfied or not; the question is whether all clauses can be satisfied at once. In the local Hamiltonian problem, each term is an energy penalty acting on a few qubits, and the question is whether the lowest energy of the sum lies below one threshold or above another. A classical clause is a special case: a diagonal penalty that costs one unit of energy for the single bad assignment of its three bits. Quantum terms can also penalise superpositions, which is where the extra difficulty comes from.",
        "This matters because finding ground-state energies of local Hamiltonians is what chemistry and materials simulation try to do. QMA-completeness means that, in the worst case, even a quantum computer is not expected to do this efficiently.",
      ],
    },
    {
      heading: "Majorana modes at the ends of a wire (2000)",
      paras: [
        "On 27 October 2000 Kitaev posted “Unpaired Majorana fermions in quantum wires”. The model it introduced, now usually called the Kitaev chain, is a one-dimensional system of fermions with a superconducting gap in its bulk. The abstract states that its boundary carries states described by a single Majorana operator at each end. A Majorana operator is, loosely, half of an ordinary fermion: two of them, one at each end of the wire, together make one fermionic mode that can be empty or filled.",
        "This splitting is what makes the model interesting for qubits. A finite wire of length L has two ground states that differ in fermion parity, that is, in whether the shared mode is empty or filled. The abstract gives the energy difference between them as falling off like exp(−L/l0), where l0 is a microscopic length. Because the two halves of the mode sit at opposite ends, a disturbance at one end cannot easily flip the state. The abstract describes such systems as qubits that are intrinsically protected from decoherence.",
        "The paper also gives a recipe for finding the effect in real materials. Whether a wire hosts boundary Majorana modes depends on a condition on its bulk electron spectrum. The condition holds even with an arbitrarily small induced gap, from contact with a three-dimensional p-wave superconductor, as long as the normal-state spectrum has an odd number of Fermi points in each half of the Brillouin zone, with each spin component counted separately. Microsoft’s 2025 devices, described below, combine indium arsenide with aluminium in pursuit of such states.",
      ],
      worked: {
        title: "How fast does the protection grow with wire length?",
        steps: [
          "The splitting between the two parity states scales as exp(−L/l0). Take a wire five times the microscopic length, L = 5 l0.",
          "Splitting factor: exp(−5) = 0.0067, so the two states differ in energy by under 1% of the natural energy scale.",
          "Double the wire to L = 10 l0: exp(−10) = 0.000045, a further reduction by a factor of exp(−5), or about 150.",
          "Double again to L = 20 l0: exp(−20) = 0.0000000021.",
          "Lesson: each added length l0 multiplies the protection by e, about 2.718, so a modest increase in length gives a very large gain. This assumes the idealised model; it says nothing about disorder or stray quasiparticles, which limit real devices.",
        ],
      },
    },
    {
      heading: "The honeycomb model (2005)",
      paras: [
        "On 17 June 2005 Kitaev posted “Anyons in an exactly solved model and beyond”. The model places spin-1/2 particles on a honeycomb lattice, and each pair of neighbours interacts in a way that depends on the direction of the bond between them: XX coupling along one direction, YY along the second and ZZ along the third, with possibly different strengths. That simple rule makes the model exactly solvable. The abstract explains that it reduces to free fermions moving in a static Z2 gauge field, which allows a full phase diagram to be worked out.",
        "The phase diagram has two kinds of region. One phase has an energy gap and supports Abelian anyons. The other phase is gapless, but a magnetic field opens a gap, and the resulting excitations are non-Abelian anyons whose braiding follows the conformal blocks of the Ising model. In other words, a model with only two-spin interactions produces the kind of non-Abelian particles that the 1997 paper had imagined as hardware.",
        "The paper goes further, giving a general theory of gapped free-fermion systems in terms of a spectral Chern number ν, an integer that counts a kind of twisting in the band structure. The Abelian and non-Abelian phases correspond to ν = 0 and ν = ±1. The abstract states that the anyonic properties depend only on ν modulo 16, giving sixteen distinct possibilities, while ν itself controls heat flow along the edge. The paper also contains mathematical background on anyons. The 2005 preprint was later published under the DOI 10.1016/j.aop.2005.10.005.",
      ],
    },
    {
      heading: "Surface codes in the laboratory (2024)",
      paras: [
        "The planar code family descended from Bravyi and Kitaev’s 1998 paper is the one that superconducting-qubit groups have taken into the laboratory. A clear recent result is “Quantum error correction below the surface code threshold”, posted to arXiv on 24 August 2024 by an author list headed “Google Quantum AI and Collaborators” and later published under the DOI 10.1038/s41586-024-08449-y. The abstract reports a distance-7 surface code memory on 101 qubits and a distance-5 memory running with a real-time decoder; the full text describes 105-qubit and 72-qubit processors.",
        "The headline numbers are these. The logical error per cycle for the distance-7 memory was 0.143% ± 0.003%. Each increase of the code distance by two reduced the logical error by a factor Λ = 2.14 ± 0.02. The logical memory outlived the best physical qubit on the chip by a factor of 2.4 ± 0.3. The error-correction cycle took 1.1 microseconds, and the real-time decoder had an average latency of 63 microseconds at distance 5, over runs of up to a million cycles. The team also ran repetition codes up to distance 29 and found rare correlated error events about once an hour, or roughly once in 3 × 10^9 cycles.",
        "A Λ greater than 1 is what the 2001 threshold analysis predicted below threshold: growing the code makes the logical qubit better, not worse. For comparison, a rotated surface code of distance d uses 2d^2 − 1 qubits by the standard count, which gives 97 at d = 7; the paper’s figure of 101 is the abstract’s own number for its device.",
      ],
      worked: {
        title: "A naive extrapolation of Google’s Λ = 2.14",
        steps: [
          "Start from the measured value: 0.143% logical error per cycle at distance 7.",
          "Each step of +2 in distance divides the error by 2.14. At d = 9: 0.143% / 2.14 = 0.067%. At d = 11: 0.031%. At d = 13: 0.015%.",
          "Target: one error per million cycles, 10^(−6). The required reduction is 0.00143 / 0.000001 = 1,430.",
          "Number of steps: log(1,430) / log(2.14) = 7.27 / 0.761 = 9.5, so 10 steps of +2, giving d = 27.",
          "Qubit count by the standard rotated-code formula 2d^2 − 1: 2 × 729 − 1 = 1,457 qubits for one logical qubit.",
          "Caveat: this assumes Λ stays fixed and ignores the correlated events the paper saw about once per hour. It is a teaching estimate, not a forecast.",
        ],
      },
      table: {
        caption: "Logical error per cycle if Λ stayed at 2.14 (d = 7 measured by Google in 2024; larger distances are arithmetic extrapolation)",
        head: ["Code distance d", "Qubits (2d^2 − 1)", "Logical error per cycle", "Status"],
        rows: [
          ["7", "97 (device used 101)", "0.143%", "Measured, 2024"],
          ["9", "161", "0.067%", "Extrapolated"],
          ["11", "241", "0.031%", "Extrapolated"],
          ["13", "337", "0.015%", "Extrapolated"],
          ["27", "1,457", "0.00007%", "Extrapolated"],
        ],
      },
    },
    {
      heading: "Topological qubits: claims and caution (2025)",
      paras: [
        "The other branch of Kitaev’s work, computing with Majorana modes and anyons, has a more contested record. On 19 February 2025 Microsoft announced a chip called Majorana 1. In a company blog post, Chetan Nayak, Microsoft’s Corporate Vice President of Quantum Hardware, claimed that it was “the world’s first Quantum Processing Unit (QPU) powered by a Topological Core,” built from a material the company calls a topoconductor, made of indium arsenide and aluminium. Microsoft claimed it had placed eight topological qubits on a chip designed to hold a million. These are company claims.",
        "The same post is specific about limits. It gives the initial readout error as 1% and says parity flips caused by external radiation occur about once per millisecond on average. It lists entanglement and braiding on a pair of qubits, and error detection on two logical qubits, as future steps rather than achievements. Some of the data were described as shared at a Station Q meeting rather than in the accompanying Nature paper. The post also says Microsoft was selected for the final phase of DARPA’s US2QC programme.",
        "Independent physicists were cautious. A Nature news report by Davide Castelvecchi, republished by Scientific American on the same day, noted that the paper’s own authors warned that their measurements did not by themselves guarantee the presence of two Majorana quasiparticles, and that the paper contained intermediate results rather than proof of topological qubits. Steven Simon of Oxford was cautiously positive, Daniel Loss of Basel questioned announcing a qubit before publishing detailed evidence, and Vincent Mourik of Jülich argued that the approach will not work at a fundamental level. The report also recalled that a 2021 Majorana claim by a Microsoft-funded team in Delft was retracted, partly after concerns raised by Mourik.",
        "None of this tests Kitaev’s 2000 model, which is a correct calculation about an idealised system. The open question is experimental: whether real devices realise the conditions the model needs, and can be shown to do so beyond reasonable doubt.",
      ],
    },
    {
      heading: "Limits, open questions and later work",
      paras: [
        "The 1995 paper gave a general, efficient procedure for measuring eigenvalues, but it did not make every eigenvalue problem easy; efficiency depends on implementing high powers of U cheaply. The 1999 QMA result points the other way, indicating that finding ground-state energies is hard in the worst case even for a quantum computer. Together they explain why simulation algorithms need good starting states and problem structure.",
        "The 1997 anyon paper showed that topology can protect information in principle, but the toric code’s Abelian anyons cannot perform universal computation by braiding alone, and the 2001 analysis found that a recovery procedure needing no measurement or fast classical processing would have local gates only in four or more spatial dimensions, so a flat chip cannot rely on the physics alone. Active measurement and decoding on Bravyi and Kitaev’s planar layout is what Google tested in 2024. Even there, the 2024 paper reported rare correlated errors that the simple threshold picture does not capture.",
        "Kitaev’s own interests have moved on. Caltech’s faculty page lists his current research as topological quantum phases and related mathematics, quantum holography and protected qubits. His 2026 Frontiers of Science Award was for work on the soft mode in the Sachdev-Ye-Kitaev model and its gravity dual, part of the holography theme. Protected qubits, the third item on that list, continue the line of work that began with the 1997 anyon paper.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Phase estimation",
      year: "1995",
      description:
        "In “Quantum measurements and the Abelian Stabilizer Problem” Kitaev gave a procedure for measuring an eigenvalue of a unitary operator. It yields polynomial-time algorithms for the Abelian stabilizer problem, which includes factoring and discrete logarithms, and a quantum Fourier transform for any finite Abelian group. When U is time evolution under a Hamiltonian, the same subroutine estimates energies, so it appears in simulation proposals too.",
    },
    {
      title: "Toric code and computing with anyons",
      year: "1997",
      description:
        "“Fault-tolerant quantum computation by anyons” proposed that a two-dimensional system with anyonic excitations could act as a quantum computer, with gates done by moving excitations around each other and measurements done by fusing them. Its central example, the toric code, is a lattice of qubits with four-body vertex and face checks that encodes two logical qubits on a torus, with distance equal to the lattice size.",
    },
    {
      title: "Planar codes with boundaries (with Sergey Bravyi)",
      year: "1998",
      description:
        "“Quantum codes on a lattice with boundary” kept the toric code’s local checks but placed them on a flat patch whose boundary alternates between two types. Logical operators run between boundaries of the same type and are described by relative homology. This is the ancestor of the surface code layouts used by superconducting-qubit groups, including Google’s 2024 below-threshold experiment.",
    },
    {
      title: "QMA and the local Hamiltonian problem",
      year: "1999",
      description:
        "Kitaev defined QMA, a quantum analogue of NP in which the proof is a quantum state, and proved that the local Hamiltonian problem is complete for it, a quantum counterpart of the Cook-Levin theorem for 3-SAT. The result explains why finding ground-state energies is believed hard even for quantum computers in the worst case, and it opened a large literature in quantum complexity theory.",
    },
    {
      title: "Majorana modes in quantum wires",
      year: "2000",
      description:
        "“Unpaired Majorana fermions in quantum wires” showed that certain one-dimensional superconducting systems carry a Majorana mode at each end, giving two ground states of opposite fermion parity whose energy difference falls as exp(−L/l0). The paper proposed these as qubits intrinsically protected from decoherence and gave a bulk spectral condition for spotting the effect. Microsoft’s nanowire devices pursue the same kind of end-of-wire Majorana states.",
    },
    {
      title: "Exactly solvable honeycomb model",
      year: "2005",
      description:
        "“Anyons in an exactly solved model and beyond” introduced a spin-1/2 honeycomb model with bond-dependent XX, YY and ZZ couplings that reduces to free fermions in a static Z2 gauge field. It has a phase with Abelian anyons and, in a magnetic field, a phase with Ising-type non-Abelian anyons, classified by a Chern number whose value modulo 16 fixes the anyon type.",
    },
  ],
  honors: [
    { year: "2008", name: "MacArthur Fellowship, MacArthur Foundation" },
    { year: "2012", name: "Breakthrough Prize in Fundamental Physics (awarded that year as the Fundamental Physics Prize)" },
    { year: "2015", name: "Dirac Medal, International Centre for Theoretical Physics" },
    { year: "2017", name: "Oliver E. Buckley Prize, American Physical Society" },
    { year: "2021", name: "Elected to the National Academy of Sciences" },
    { year: "2024", name: "Poincaré Prize, International Association of Mathematical Physics" },
    { year: "2024", name: "Basic Science Lifetime Award, International Congress of Basic Science, China" },
    { year: "2026", name: "Frontiers of Science Award in Physics, for work on the soft mode in the Sachdev-Ye-Kitaev model and its gravity dual" },
  ],
  publications: [
    {
      title: "Quantum measurements and the Abelian Stabilizer Problem",
      year: "1995",
      venue: "arXiv preprint quant-ph/9511026",
      url: "https://arxiv.org/abs/quant-ph/9511026",
    },
    {
      title: "Fault-tolerant quantum computation by anyons",
      year: "1997",
      venue: "arXiv preprint quant-ph/9707021; later journal version DOI 10.1016/S0003-4916(02)00018-0",
      url: "https://arxiv.org/abs/quant-ph/9707021",
    },
    {
      title: "Quantum codes on a lattice with boundary (with S. B. Bravyi)",
      year: "1998",
      venue: "arXiv preprint quant-ph/9811052",
      url: "https://arxiv.org/abs/quant-ph/9811052",
    },
    {
      title: "Unpaired Majorana fermions in quantum wires",
      year: "2000",
      venue: "arXiv preprint cond-mat/0010440; journal version DOI 10.1070/1063-7869/44/10S/S29",
      url: "https://arxiv.org/abs/cond-mat/0010440",
    },
    {
      title: "Topological quantum memory (with E. Dennis, A. Landahl and J. Preskill)",
      year: "2001",
      venue: "arXiv preprint quant-ph/0110143; journal version DOI 10.1063/1.1499754",
      url: "https://arxiv.org/abs/quant-ph/0110143",
    },
    {
      title: "Anyons in an exactly solved model and beyond",
      year: "2005",
      venue: "arXiv preprint cond-mat/0506438; journal version DOI 10.1016/j.aop.2005.10.005",
      url: "https://arxiv.org/abs/cond-mat/0506438",
    },
  ],
  legacy: [
    "Phase estimation is one of a small number of subroutines that recur across quantum algorithms. Kitaev’s 1995 framing isolated eigenvalue measurement as a general tool rather than a step inside one algorithm, which makes factoring, period finding and energy estimation look like variations on one idea. Caltech’s 2008 release made the same point when it said his method applies to a broader range of calculations than the first factoring algorithm.",
    "The toric code and its planar descendant are the reference point for quantum error correction. The idea that local checks on a two-dimensional grid can protect a qubit whose information is spread over the whole patch, and that a threshold exists below which bigger is better, has been carried from the 1997, 1998 and 2001 papers into hardware. Google’s 2024 experiment, with logical errors falling 2.14-fold per step in distance, tested that prediction directly.",
    "Kitaev’s definition of QMA gave quantum complexity theory its central class for hard verification problems, and the local Hamiltonian problem plays the role for it that 3-SAT plays for NP. It also connects complexity theory with condensed-matter physics, because the ground states of local Hamiltonians are what physicists study.",
    "The Majorana wire and honeycomb models turned topological phases into exactly solvable examples with concrete predictions, such as the exp(−L/l0) splitting and the ν modulo 16 rule. The wire model describes the kind of state Microsoft’s topological qubit programme pursues; whether that search succeeds was still debated in 2025.",
  ],
  misconceptions: [
    {
      myth: "Kitaev only reworked Shor’s algorithm.",
      fact: "His 1995 paper solved the more general Abelian stabilizer problem, which contains factoring and discrete logarithms, and it isolated eigenvalue measurement as a reusable procedure. It also gave a fast quantum Fourier transform for any finite Abelian group. Phase estimation is used far beyond factoring.",
    },
    {
      myth: "The toric code and the surface code used on chips are the same thing.",
      fact: "The toric code lives on a torus and encodes two logical qubits. The 1998 paper with Bravyi placed the same checks on a flat patch with two kinds of boundary, encoding one logical qubit; that planar family is what laboratories build.",
    },
    {
      myth: "Topological qubits have been demonstrated.",
      fact: "In February 2025 Microsoft claimed eight topological qubits on its Majorana 1 chip, but the accompanying paper’s authors said their measurements did not by themselves guarantee Majorana modes, and independent physicists quoted by Nature remained divided. Braiding and error detection were listed by Microsoft as future steps.",
    },
    {
      myth: "Topological protection means no error correction is needed.",
      fact: "Real devices still see readout errors and, as Microsoft reported, radiation-induced parity flips about once per millisecond. The Dennis, Kitaev, Landahl and Preskill paper found that recovery without measurement and fast classical processing would need four or more spatial dimensions for local gates, so a flat chip relies on active measurement and decoding.",
    },
  ],
  faq: [
    {
      q: "What is Alexei Kitaev best known for?",
      a: "He is best known for several foundational ideas in quantum computing: phase estimation (1995), the toric code and computing with anyons (1996–97), the planar surface code with Sergey Bravyi (1998), the complexity class QMA (1999) and the Majorana wire model (2000). His 2012 Fundamental Physics Prize citation singles out robust quantum memories and fault-tolerant computation using topological phases with anyons and unpaired Majorana modes. He holds the Linde chair in theoretical physics and mathematics at Caltech.",
    },
    {
      q: "What nationality is Alexei Kitaev?",
      a: "None of the sources checked for this profile states his nationality or citizenship, so QuantumAtlas does not give one. A 2008 Caltech news release says he was born and educated in Russia, and his career since 1998 has been mainly in the United States, at Caltech and Microsoft. Birthplace and nationality are different facts, and we do not infer one from the other. The sources checked also do not give his year or city of birth.",
    },
    {
      q: "What is phase estimation, in one paragraph?",
      a: "Every eigenvalue of a unitary operator U can be written as e^(2πiφ). Phase estimation finds φ by applying U, controlled by an auxiliary qubit, to one of its eigenvectors. The eigenvector is unchanged, but the phase is kicked back onto the auxiliary qubit, where an interference measurement reads it out. Using U, U^2, U^4 and higher powers gives successive binary digits of φ. It powers factoring and is used to read out energies in quantum simulation proposals.",
    },
    {
      q: "What is the toric code and why does it matter?",
      a: "The toric code places qubits on the edges of a square grid wrapped onto a torus, with checks at every vertex and face. An L by L torus uses 2L^2 qubits, encodes two logical qubits and has distance L, so it corrects up to (L − 1)/2 arbitrary errors. Errors appear as pairs of flipped checks, which behave as anyons. Its planar descendant, the surface code, is the code Google used in its 2024 below-threshold experiment.",
    },
    {
      q: "How is the surface code related to Kitaev?",
      a: "The 2001 paper “Topological quantum memory” by Dennis, Kitaev, Landahl and Preskill describes surface codes as topological codes introduced by Kitaev. His 1997 anyon paper is built on the toric code, and his 1998 paper with Sergey Bravyi showed how to place it on a flat lattice with boundaries. The 2001 paper then showed that below a nonzero error rate, larger codes protect information better; Google’s 2024 experiment saw errors fall 2.14-fold per step in distance.",
    },
    {
      q: "What is QMA?",
      a: "QMA, short for Quantum Merlin-Arthur, is the quantum version of NP. A problem is in QMA if a quantum computer can check a proposed answer, given as a quantum state, so that true claims are accepted with high probability and false claims are rejected whatever state is offered. Kitaev defined the class and showed, in a result a 2002 survey dates to 1999, that the local Hamiltonian problem, a natural extension of 3-SAT, is QMA-complete.",
    },
    {
      q: "What is the Kitaev chain?",
      a: "It is the model from his October 2000 paper “Unpaired Majorana fermions in quantum wires”: a one-dimensional superconducting system with a Majorana mode at each end. Together the two end modes form one fermionic mode, giving two ground states of opposite parity whose energy splitting falls off as exp(−L/l0) with wire length. Because the information is shared between distant ends, local noise has trouble flipping it, which is why the paper proposed such wires as protected qubits.",
    },
    {
      q: "Has Microsoft built a topological qubit based on Kitaev’s ideas?",
      a: "Microsoft claimed in February 2025 that its Majorana 1 chip contains eight topological qubits built from indium arsenide and aluminium. That is a company claim. The accompanying paper’s authors cautioned that their measurements did not by themselves guarantee Majorana modes, Microsoft listed braiding and error detection as future steps, and physicists quoted by Nature ranged from cautiously positive to sceptical. A 2021 Majorana claim by a Microsoft-funded team was retracted.",
    },
  ],
  famousQuote: {
    text: "It was a great surprise and honor to learn that I was a recipient of the prize",
    source: "Alexei Kitaev, quoted in Caltech News, 1 August 2012, on receiving the Fundamental Physics Prize",
  },
  related: [
    { label: "Toric code", href: "/dictionary/toric-code" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Quantum phase estimation (algorithm)", href: "/algorithms/quantum-phase-estimation" },
    { label: "QFT and phase estimation lab", href: "/qft-phase-estimation-lab" },
    { label: "QMA", href: "/dictionary/qma" },
    { label: "Majorana zero mode", href: "/dictionary/majorana-zero-mode" },
    { label: "Topological qubit", href: "/dictionary/topological-qubit" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
  ],
  relatedPeople: ["john-preskill", "sergey-bravyi", "peter-shor", "dorit-aharonov", "daniel-gottesman", "michael-freedman"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Caltech PMA: Alexei Kitaev",
      url: "https://pma.caltech.edu/people/alexei-kitaev",
      note: "Faculty page: Linde Professor title, diploma (MIPT 1986) and PhD (Landau Institute 1989), Caltech positions by year (1998–99, 2001–02, 2002–13, 2013 on), research interests, and the honours list from the 2008 MacArthur to the 2026 Frontiers of Science Award.",
    },
    {
      title: "Caltech news (22 September 2008): MacArthur Foundation Names Alexei Kitaev Latest Caltech “Genius”",
      url: "https://www.pma.caltech.edu/news/macarthur-foundation-names-alexei-kitaev-latest-caltech-genius-1467",
      note: "MacArthur grant terms ($500,000 over five years, 25 Fellows), born and educated in Russia (no year or city), Microsoft Research 1999–2001, quasicrystals and quantum chaos, phase estimation and the topological quantum computer, Andrew Lange’s quote.",
    },
    {
      title: "Caltech news (1 August 2012): Caltech Physicist Wins $3 Million Fundamental Physics Prize",
      url: "https://www.caltech.edu/news/caltech-physicist-wins-3-million-fundamental-physics-prize-23604",
      note: "Prize amount and the nine recipients, citation wording, work at the Landau Institute until 1998, Microsoft Station Q 2005–2006, IQIM membership, joint appointment, and Kitaev’s own quote used on this page.",
    },
    {
      title: "arXiv:quant-ph/9511026, Quantum measurements and the Abelian Stabilizer Problem",
      url: "https://arxiv.org/abs/quant-ph/9511026",
      note: "Single author, posted 20 November 1995; abstract claims on the Abelian stabilizer problem, eigenvalue measurement, Fourier transform for any finite Abelian group, and the tutorial introduction.",
    },
    {
      title: "arXiv:quant-ph/9707021, Fault-tolerant quantum computation by anyons",
      url: "https://arxiv.org/abs/quant-ph/9707021",
      note: "Single author, posted 9 July 1997; abstract on computing by moving and fusing anyons and “fault-tolerant by its physical nature”; full text checked for the toric code on a k × k torus, its citations [6] and [8], and the 4-fold and 4^g degeneracy; DOI 10.1016/S0003-4916(02)00018-0.",
    },
    {
      title: "arXiv:quant-ph/9811052, Quantum codes on a lattice with boundary",
      url: "https://arxiv.org/abs/quant-ph/9811052",
      note: "Authors S. B. Bravyi and A. Yu. Kitaev, posted 20 November 1998; qubits on edges, face and vertex stabilizers, alternating boundary types and relative homology.",
    },
    {
      title: "arXiv:quant-ph/0110143, Topological quantum memory",
      url: "https://arxiv.org/abs/quant-ph/0110143",
      note: "Authors Dennis, Kitaev, Landahl and Preskill, posted 24 October 2001; surface codes attributed to Kitaev, threshold as an order-disorder transition, 3D Z2 gauge theory mapping, assumptions, four-dimensional robust recovery, DOI 10.1063/1.1499754.",
    },
    {
      title: "arXiv:cond-mat/0010440, Unpaired Majorana fermions in quantum wires",
      url: "https://arxiv.org/abs/cond-mat/0010440",
      note: "Single author, v1 27 October 2000 and v2 30 October 2000; boundary Majorana operators, exp(−L/l0) splitting, protected qubits, odd-number-of-Fermi-points condition; DOI 10.1070/1063-7869/44/10S/S29.",
    },
    {
      title: "arXiv:cond-mat/0506438, Anyons in an exactly solved model and beyond",
      url: "https://arxiv.org/abs/cond-mat/0506438",
      note: "Single author, submitted 17 June 2005; honeycomb model with bond-dependent couplings, free fermions in a Z2 gauge field, Abelian and Ising-type phases, Chern number ν and ν mod 16; DOI 10.1016/j.aop.2005.10.005.",
    },
    {
      title: "arXiv:quant-ph/0210077, Quantum NP: A Survey (Aharonov and Naveh)",
      url: "https://arxiv.org/abs/quant-ph/0210077",
      note: "Posted 11 October 2002; abstract dates Kitaev’s definition of QMA and the QMA-completeness of local Hamiltonians to 1999, relates it to Cook-Levin and 3-SAT, and mentions the 2001 Tel Aviv course notes.",
    },
    {
      title: "arXiv:2408.13687v1 (HTML full text), Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/html/2408.13687v1",
      note: "Author header “Google Quantum AI and Collaborators” (Google Research affiliation), 105-qubit processor, posted 24 August 2024; distance-7 code on 101 qubits, Λ = 2.14 ± 0.02, 0.143% error per cycle, 2.4× lifetime gain, 1.1 µs cycle, 63 µs decoder latency, correlated events; DOI 10.1038/s41586-024-08449-y.",
    },
    {
      title: "Microsoft Azure Quantum blog (19 February 2025): Microsoft unveils Majorana 1",
      url: "https://azure.microsoft.com/en-us/blog/quantum/2025/02/19/microsoft-unveils-majorana-1-the-worlds-first-quantum-processor-powered-by-topological-qubits/",
      note: "Company claims by Chetan Nayak: topological core, topoconductor of InAs and Al, eight qubits on a chip designed for a million; stated 1% readout error, parity flips about once per millisecond, future steps, DARPA US2QC selection.",
    },
    {
      title: "Scientific American (Nature news, 19 February 2025): Microsoft Claims Quantum-Computing Breakthrough, but Some Physicists Are Sceptical",
      url: "https://scientificamerican.com/article/microsoft-claims-quantum-computing-breakthrough-but-some-physicists-are",
      note: "Davide Castelvecchi’s report: authors’ caveat that measurements do not by themselves guarantee Majoranas, views of Simon, Loss, Katsaros and Mourik, and the retracted 2021 Delft claim.",
    },
  ],
};
