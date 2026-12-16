import type { Person } from "../people";

export const person: Person = {
  slug: "sergey-bravyi",
  name: "Sergey Bravyi",
  nationality: "Not given in the sources checked (works at IBM Research in New York, United States)",
  field: "Quantum error correction, fault-tolerant quantum computing, quantum complexity theory, simulation of quantum systems",
  affiliations: [
    "IBM T.J. Watson Research Center, New York (research staff member; named an IBM Fellow in 2021)",
    "California Institute of Technology, Institute for Quantum Information (postdoctoral researcher; dates not given in the sources checked)",
  ],
  era: "modern",
  shortBio:
    "IBM theorist who co-invented the planar surface code and magic state distillation with Alexei Kitaev, and led the 2024 gross-code paper on low-overhead qLDPC memory.",
  whyTheyMatter:
    "Most plans for a large error-corrected quantum computer rest on three ideas, and Sergey Bravyi co-wrote the founding paper for each. With Alexei Kitaev in 1998 he showed how to cut Kitaev’s toric code down to a flat patch with edges, the layout now built on superconducting chips as the surface code. With Kitaev again in 2004 he showed how cheap Clifford operations plus noisy extra qubits can be distilled into the “magic” states that make a computer universal. And in 2023–2024 he led the IBM team that found a family of quantum low-density parity-check codes storing 12 logical qubits in 288 physical qubits, about a tenth of the surface-code cost for similar protection. He has also proved where two-dimensional codes must fail.",
  life: [
    { year: "1998", event: "On 20 November, posts “Quantum codes on a lattice with boundary” with Alexei Kitaev (arXiv, author listed as S. B. Bravyi), the paper that introduces the planar version of the surface code." },
    { year: "2000", event: "On 29 March, posts “Fermionic quantum computation” with Kitaev, a model of computing with local fermionic modes and its translation to and from qubits." },
    { year: "2004", event: "On 3 March, posts “Universal quantum computation with ideal Clifford gates and noisy ancillas” with Kitaev, introducing magic state distillation (arXiv, author listed as Sergei Bravyi)." },
    { year: "2005", event: "The magic state paper appears in Physical Review A, volume 71, article 022316." },
    { year: "2008", event: "On 11 October, posts a no-go theorem with Barbara Terhal: two-dimensional stabilizer codes cannot give a self-correcting quantum memory." },
    { year: "2009", event: "On 28 September, posts “Tradeoffs for reliable quantum information storage in 2D systems” with David Poulin and Terhal, proving the bound kd² = O(n); published in Physical Review Letters volume 104." },
    { year: "2012", event: "On 11 September, posts “Magic state distillation with low overhead” with Jeongwan Haah, based on triorthogonal codes; published in Physical Review A." },
    { year: "2016", event: "With David Gosset, posts (27 January) and publishes (Physical Review Letters 116, 250501) a faster classical simulator for circuits dominated by Clifford gates." },
    { year: "2017", event: "On 3 April, posts “Quantum advantage with shallow circuits” with David Gosset and Robert König, later published in Science." },
    { year: "2020", event: "Visiting scientist in the Simons Institute programme “The Quantum Wave in Computing” at Berkeley (spring)." },
    { year: "2021", event: "Listed among the 2021 IBM Fellows (IBM’s page spells the name “Sergey Bravyy”)." },
    { year: "2022", event: "Visiting scientist at the Simons Institute’s summer “Extended Reunion: The Quantum Wave in Computing”." },
    { year: "2023", event: "On 15 August, posts “High-threshold and low-overhead fault-tolerant quantum memory” as first author with five IBM colleagues." },
    { year: "2024", event: "On 27 March, the gross-code paper is published in Nature as the issue’s cover story, according to IBM." },
    { year: "2025", event: "On 10 June, IBM announces a plan for a fault-tolerant machine called Starling by 2029 built on bivariate bicycle codes; IBM’s technical blog cites his 2024 Nature paper and his 2004 magic state paper as foundations." },
  ],
  story: [
    {
      heading: "What the record shows about his career",
      paras: [
        "Sergey Bravyi is a theoretical physicist at IBM’s Thomas J. Watson Research Center in New York. The Simons Institute for the Theory of Computing at Berkeley describes him as a research staff member there whose interests are algorithms for simulating many-body quantum systems, quantum complexity theory and quantum error correction, and says his recent focus has been classical algorithms for simulating quantum circuits. That list is a fair map of his papers: some build better quantum codes, some prove what codes cannot do, and some ask how far an ordinary computer can go in imitating a quantum one.",
        "Before IBM he was a postdoctoral researcher at the Institute for Quantum Information at the California Institute of Technology; Caltech’s alumni table lists him as a postdoc of that institute now at IBM Research, New York, without dates. The sources checked for this profile do not give his date or place of birth, his nationality, his schooling or where and when he took his doctorate, so this profile leaves all of those out rather than guess.",
        "IBM’s list of its Fellows, the company’s highest technical title, includes him under 2021, spelled “Sergey Bravyy”. The Simons Institute records him as a visiting scientist in the spring 2020 programme “The Quantum Wave in Computing” and in its summer 2022 reunion programme. Those are the honours and appointments an opened source confirms; others may exist.",
        "His name appears in several forms on his own papers. The 1998 lattice paper lists “S. B. Bravyi”, the 2004 magic state paper “Sergei Bravyi” and most later papers “Sergey Bravyi”. Anyone searching for his work should try all three, and IBM’s technical blog in 2025 cites the 2004 paper under the spelling Sergei.",
      ],
    },
    {
      heading: "Three papers with Alexei Kitaev, 1998–2004",
      paras: [
        "The core of Bravyi’s early reputation is a run of joint papers with Alexei Kitaev. Kitaev had earlier proposed the toric code: qubits placed on the edges of a square grid wrapped around a doughnut-shaped surface, protected by checks that each touch only four neighbouring qubits. The idea was elegant, but nobody builds chips shaped like doughnuts. The first Bravyi–Kitaev paper, posted on 20 November 1998, solved that problem by putting the same kind of code on a flat patch with edges.",
        "The second paper, posted on 29 March 2000, turned to a different question: what if the basic carriers of information were fermions, such as electrons, rather than qubits? Fermions obey a sign rule when two of them are swapped, which makes them awkward to simulate with qubits. The paper defined a model of computation with “local fermionic modes” and measured the cost of translating in each direction.",
        "The third, posted on 3 March 2004, attacked the gap between operations that are easy to protect and operations that are needed for a universal computer. It introduced magic state distillation, a method of feeding in many noisy copies of a special single-qubit state and getting out fewer, cleaner copies using only easy operations. The journal version appeared in Physical Review A in 2005.",
      ],
    },
    {
      heading: "From the toric code to the planar code",
      paras: [
        "A stabilizer code stores information in the shared pattern of many physical qubits rather than in any single one. A set of check operators, the stabilizers, are measured over and over. In the absence of errors every check returns +1. A flipped qubit makes some nearby checks return −1, and that pattern, the syndrome, tells a decoder where the damage probably is, without ever reading out the stored information itself.",
        "In the toric code, the qubits sit on edges of a square grid. Each vertex check multiplies the X operators of the four edges meeting at a vertex; each face check multiplies the Z operators of the four edges around a square face. On a torus there are no edges to the grid, so every check is identical, and the code stores two logical qubits. A logical error is a chain of physical errors that wraps all the way around one of the torus’s loops. Because that loop is as long as the grid, an L-by-L torus has code distance L.",
        "Bravyi and Kitaev asked what happens if you cut the grid open. Their abstract describes a lattice whose boundary is split into alternating segments with two kinds of boundary condition, and says the logical operators are described by relative homology groups. In plain terms: along one kind of edge, called a rough boundary, a chain of Z errors can end without leaving any check unhappy; along the other, a smooth boundary, a chain of X errors can. A logical Z operator is a chain running from one rough edge to the opposite rough edge; a logical X runs between the smooth edges. A square patch with two rough and two smooth sides stores one logical qubit, with distance equal to the width of the patch.",
        "That flat layout, usually in a compact “rotated” form, is the one used in superconducting error-correction experiments. Every check still touches at most four qubits, and every qubit talks only to near neighbours on a flat grid. Those two properties are what made the code buildable, and the boundary trick is what made it flat.",
      ],
      worked: {
        title: "Counting qubits in a planar code patch",
        steps: [
          "In the original planar layout with distance d, data qubits sit on the edges of the patch. For d = 5 there are d² = 25 edges in one direction and (d − 1)² = 16 in the other, so 25 + 16 = 41 data qubits store one logical qubit.",
          "The rotated layout needs only d² data qubits: 25 for d = 5.",
          "Each of the d² − 1 checks needs one measurement (ancilla) qubit, so a rotated d = 5 patch uses 25 + 24 = 49 physical qubits in total.",
          "At d = 12 the rotated patch needs 144 data qubits and 143 ancillas, 287 physical qubits for one logical qubit.",
          "A distance-d code can correct any pattern of up to (d − 1)/2 errors, rounded down: 2 errors at d = 5, 5 errors at d = 12. The price of each extra unit of distance is roughly 4d extra physical qubits, which is why surface-code machines need hundreds of physical qubits per logical qubit.",
        ],
      },
    },
    {
      heading: "Why the surface code became the default",
      paras: [
        "For almost two decades after 1998 the planar surface code was the scheme that most hardware roadmaps aimed at. Bravyi’s own 2023 paper with IBM colleagues says the surface code had held the lead in error threshold for nearly 20 years. The threshold is the physical error rate below which making the code bigger makes the stored information safer rather than worse. A code whose threshold is near 1 percent tolerates physical gates that fail about one time in a hundred.",
        "The price is the poor ratio of logical to physical qubits. The planar code always stores exactly one logical qubit per patch, however large. In the language of coding theory it has parameters [[n, 1, d]] with n growing like d². IBM’s 2024 blog post on the gross code puts the practical cost at hundreds of physical qubits for every encoded qubit; the worked example above gives 287 for one logical qubit at distance 12. Much of Bravyi’s later work, including two proofs about limits and the 2024 gross code, can be read as an investigation of whether that price is a law of nature or a consequence of insisting on a flat grid.",
      ],
    },
    {
      heading: "Fermionic quantum computation",
      paras: [
        "Electrons, protons and neutrons are fermions. A system of fermions is described by occupation numbers (each mode is either filled or empty), but with an extra rule: swapping two fermions multiplies the state by −1. Qubits have no such rule. To simulate a molecule on a qubit computer, you must encode the fermionic modes into qubits in a way that keeps track of all those minus signs.",
        "The textbook method, the Jordan–Wigner transformation, lines the modes up in a row and stores each mode’s occupation in one qubit. The sign rule is handled by attaching a string of Z operators to every fermionic operator, running over all the modes earlier in the row. The encoding is simple, but an operator acting on the last mode in a row of n modes touches n qubits.",
        "Bravyi and Kitaev’s 2000 paper set up a cleaner way to ask the question. They defined “local fermionic modes” as the units of a fermionic computer and measured the cost of simulating fermionic gates with qubit gates, and the reverse. Their abstract reports that the cost depends on the encoding and that nearest-neighbour fermionic gates on a graph of bounded degree can be simulated at constant cost per gate. The paper also identified a universal set of fermionic gates and discussed computing with Majorana fermions, and linked the problem to qubit codes.",
        "The encoding developed in this line of work is now usually called the Bravyi–Kitaev transformation and is one of the standard alternatives to Jordan–Wigner. In the version usually taught, each qubit stores a partial sum of occupations arranged like a binary tree, so a typical fermionic operator touches about log₂ n qubits instead of up to n. For a modest molecule with 64 spin orbitals that means operators acting on roughly 6 qubits rather than up to 64, which shortens the circuits for each simulation step.",
      ],
    },
    {
      heading: "The Clifford problem",
      paras: [
        "To understand magic state distillation, start with the gates that error-correcting codes handle well. The Clifford gates are the Hadamard gate, the phase gate S and the CNOT, and everything built from them. They map Pauli operators to Pauli operators, which means that on a stabilizer code they can often be applied directly to the encoded data, either qubit by qubit (transversally) or by simple code deformations, without spreading errors uncontrollably.",
        "There is a catch, and it is a deep one. The Gottesman–Knill theorem says that a circuit using only Clifford gates, preparation of |0⟩ states and Pauli measurements can be simulated efficiently on an ordinary computer. However large such a circuit is, it offers no quantum advantage. A universal quantum computer needs at least one gate outside the Clifford group, and the standard choice is the T gate, a rotation of π/4 about the Z axis.",
        "Bravyi and Kitaev’s 2004 paper frames the problem as a model of computation. The only elementary operations are ideal Clifford unitaries and preparation of |0⟩, plus the ability to make many copies of one noisy single-qubit mixed state ρ. The question is: for which ρ does this model become universal? If ρ is a stabilizer state or close to a mixture of them, the whole thing stays classically simulable. If ρ points far enough in a special direction, the paper shows, then Clifford operations can turn many copies of ρ into near-perfect copies of a pure non-stabilizer state, and those can be consumed to perform T gates.",
      ],
    },
    {
      heading: "Magic state distillation",
      paras: [
        "A single-qubit mixed state can be drawn as a point inside the Bloch sphere. Pure states lie on the surface; the maximally mixed state sits at the centre. The stabilizer states, the ones Clifford circuits can make for free, are the six points where the X, Y and Z axes meet the surface, and their mixtures fill an octahedron inside the sphere. A magic state is a pure state outside that octahedron, and a noisy magic state is a point between the octahedron’s faces and the surface.",
        "Bravyi and Kitaev considered two families of special directions, one of them the direction of the state used to perform T gates. Their protocols take several noisy copies, run a Clifford circuit that encodes them into a small error-detecting code, measure the code’s checks, and keep the output only when every check passes. When the checks pass, the surviving qubit is closer to the ideal state. The abstract reports that this works whenever the polarisation along a magic direction exceeds about 65 percent, and that repeating the procedure yields a pure magic state in the limit.",
        "The best-known protocol from this work uses the 15-qubit quantum Reed–Muller code, on which the T gate is transversal. Fifteen noisy T-type states go in, one comes out. Because the code detects any one or two errors, the leading way for a bad state to slip through needs three faulty inputs arranged in one of 35 particular patterns, so the output error is about 35p³ when each input has error p.",
      ],
      worked: {
        title: "Two rounds of 15-to-1 distillation",
        steps: [
          "Start with raw T-type states that each have error p = 0.01 (1 percent), a round number chosen for illustration.",
          "One round of 15-to-1 gives output error about 35 × p³ = 35 × (0.01)³ = 35 × 10⁻⁶ = 3.5 × 10⁻⁵.",
          "Feed 15 of those outputs into a second round: 35 × (3.5 × 10⁻⁵)³ ≈ 1.5 × 10⁻¹².",
          "Cost: 15 × 15 = 225 raw states per final state, ignoring the occasional rejected batch.",
          "An algorithm that needs 10⁹ T gates, each with error 1.5 × 10⁻¹², expects about 10⁹ × 1.5 × 10⁻¹² = 0.0015 failures from bad magic states, so two rounds are enough in this example.",
          "If the raw error were 0.001 instead, one round already gives 35 × 10⁻⁹ = 3.5 × 10⁻⁸, showing how strongly the factory size depends on the quality of the raw states.",
        ],
      },
    },
    {
      heading: "Cheaper distillation: triorthogonal codes with Jeongwan Haah",
      paras: [
        "In September 2012 Bravyi and Jeongwan Haah posted “Magic state distillation with low overhead”. The question was whether the 15-to-1 approach was close to the best possible, or whether a smarter choice of code could cut the cost.",
        "Their answer used a family of error-detecting stabilizer codes with encoding rate approaching 1/3, each allowing the T gate to be applied transversally to all of its logical qubits at once. The codes come from what they called triorthogonal matrices: binary matrices in which every pair of rows and every triple of rows overlap in an even number of positions. That parity condition is exactly what makes a layer of T gates on the physical qubits act as T gates on the logical ones, up to Clifford corrections.",
        "A convenient way to compare protocols is an overhead exponent, often written γ. If each round takes n noisy states to k better states, and the code’s distance d means the error drops roughly to the d-th power, then the number of raw states per output state grows like (log 1/ε)^γ with γ = log(n/k) / log d, where ε is the target error. For the 15-to-1 protocol, n/k = 15 and d = 3, giving γ = log 15 / log 3 ≈ 2.46. For the Bravyi–Haah family, n/k approaches 3 and d = 2, giving γ approaching log 3 / log 2 ≈ 1.58; the abstract quotes log₂ 3 ≈ 1.6.",
        "The abstract also reports a concrete gain: at a target accuracy of 10⁻¹², their methods roughly halve the overhead compared with the best previously known protocol. The paper proposed a numerical method for finding new triorthogonal matrices, which later authors extended.",
      ],
    },
    {
      heading: "Limits of flat codes: the 2008 no-go theorem with Barbara Terhal",
      paras: [
        "A classical hard drive does not need active error correction to keep a bit for years. A magnetic domain is a ferromagnet: flipping the stored bit requires flipping a whole region, which costs energy that grows with the region’s size, so thermal noise almost never manages it. Physicists call such a system a self-correcting memory. A natural question is whether a quantum memory can work the same way, keeping a qubit safe just by sitting at low temperature, with no measurements and no decoder.",
        "In October 2008 Bravyi and Barbara Terhal posted a negative answer for a large class of systems. They considered stabilizer codes whose checks are local Pauli operators, each fitting inside a box of fixed size on a D-dimensional lattice of linear size L, covering both ordinary (subspace) and subsystem codes. They proved that the code distance can grow at most like L to the power D − 1, a bound that is tight for D = 1 and D = 2. For the planar surface code on an L × L patch, the distance is L, which already saturates the bound.",
        "The more striking part concerns energy. Turn the code into a Hamiltonian by giving an energy penalty to every violated check. The protected states are then the ground states. Bravyi and Terhal showed that for D = 1 and D = 2, there is always a path of single-qubit errors from one logical state to another along which the energy never rises above a constant that does not depend on L. Thermal noise can therefore walk across the barrier at a rate that does not improve as the system grows.",
        "Their conclusion is that a self-correcting quantum memory cannot be built from stabilizer codes in one or two dimensions. This is a sharp contrast with the two-dimensional classical Ising ferromagnet, which does self-correct. The abstract explicitly leaves open two-dimensional subsystem codes and three-dimensional codes.",
      ],
    },
    {
      heading: "The kd² = O(n) trade-off and why the gross code needs long wires",
      paras: [
        "In September 2009 Bravyi, David Poulin and Terhal pushed the analysis further. They asked how much information a two-dimensional local code can store at all. Their result, published in Physical Review Letters, is a trade-off between three numbers: n physical particles, k logical qubits and code distance d. For codes whose checks are local and commuting on a two-dimensional lattice, they proved kd² = O(n), with a constant that depends only on the locality of the checks and the size of each particle. The same paper notes that classical codes obey a weaker limit of the form k√d = O(n).",
        "Read the bound as a budget. In two dimensions you can have many logical qubits or a large distance, but not both, for a fixed number of physical qubits. The surface code spends the whole budget on distance: k = 1 and d² ≈ n. Storing more logical qubits at the same distance means using proportionally more physical qubits, which is exactly what laying out many separate surface-code patches does.",
        "The bound also explains the design of the 2024 gross code. That code has n = 144 data qubits, k = 12 and d = 12, so it breaks the two-dimensional budget by a large factor. It can only do so because it is not two-dimensional and local: IBM’s description says each qubit needs connections to six others and that some of those links must reach across the chip. The Bravyi–Poulin–Terhal theorem says no clever arrangement of short-range checks on a flat grid could achieve the same parameters at scale.",
      ],
      worked: {
        title: "Testing codes against the 2D budget kd²/n",
        steps: [
          "Rotated surface code at distance 12: n = 144 data qubits, k = 1, d = 12. Then kd²/n = 1 × 144 / 144 = 1.",
          "Gross code [[144, 12, 12]]: kd²/n = 12 × 144 / 144 = 12.",
          "Two-gross code [[288, 12, 18]] described by IBM in 2025: kd²/n = 12 × 324 / 288 = 13.5.",
          "In a growing family of 2D local codes, kd²/n must stay below a fixed constant. A family whose ratio keeps rising cannot be built with short-range checks on a flat grid.",
          "This is why the gross code needs a degree-6 connection graph with longer links, which the 2023 paper lays out as two planar layers of wiring.",
        ],
      },
    },
    {
      heading: "How hard is it to fake a quantum computer?",
      paras: [
        "A second strand of Bravyi’s work asks the opposite question to error correction: when can an ordinary computer reproduce what a quantum circuit does? The answer sets the bar any claim of quantum advantage must clear.",
        "The Gottesman–Knill theorem handles circuits with no T gates at all. In January 2016 Bravyi and David Gosset posted an extension for circuits that are mostly Clifford with a limited number t of T gates, published that year in Physical Review Letters. Their method writes the circuit’s state as a sum of stabilizer states, each of which is cheap to handle, and the key quantity is how many terms the sum needs. The abstract gives running times of poly(n, m) + 2^(0.5t) t³ for computing one output probability and poly(n, m) + 2^(0.23t) t³ w³ for sampling from the output distribution, where n is the number of qubits, m the number of gates and w the number of measured qubits. Crucially, the cost grows exponentially only in t, not in n. They demonstrated the method on a 40-qubit hidden-shift circuit with a few hundred Clifford gates and nearly 50 T gates.",
        "In April 2017 Bravyi, Gosset and Robert König posted a result in the other direction, later published in Science. They defined the two-dimensional Hidden Linear Function problem: given a quadratic form that maps n-bit strings to integers modulo four, find a linear Boolean function describing its behaviour on a particular subset of inputs. A quantum circuit of constant depth, using one- and two-qubit gates between neighbours on a 2D grid, solves it with certainty. They proved that classical circuits made of bounded fan-in gates need depth growing logarithmically with n to solve it with high probability.",
        "That is a proof, without unproven assumptions from complexity theory, that quantum circuits can do something classical circuits provably cannot, under the specific resource of circuit depth. The separation is modest, constant against logarithmic, and it says nothing about running time on real machines, but it is unconditional.",
      ],
      table: {
        caption: "Scaling terms from the Bravyi–Gosset 2016 abstract, evaluated for different numbers of T gates t (polynomial terms omitted)",
        head: ["T gates (t)", "Probability: 2^(0.5t) × t³", "Sampling: 2^(0.23t) × t³ (w³ omitted)"],
        rows: [
          ["20", "about 8.2 × 10⁶", "about 1.9 × 10⁵"],
          ["50", "about 4.2 × 10¹²", "about 3.6 × 10⁸"],
          ["100", "about 1.1 × 10²¹", "about 8.4 × 10¹²"],
        ],
      },
      worked: {
        title: "Why 50 T gates on 40 qubits is within reach classically",
        steps: [
          "A brute-force state-vector simulation of 40 qubits stores 2⁴⁰ ≈ 1.1 × 10¹² complex amplitudes. At 16 bytes each that is about 17.6 terabytes of memory.",
          "The Bravyi–Gosset sampling cost depends on t, not on n. For t = 50, 2^(0.23 × 50) = 2^11.5 ≈ 2,900.",
          "Multiply by t³ = 125,000: about 3.6 × 10⁸ basic steps, before the polynomial terms and the w³ factor. That fits on a workstation.",
          "Double the T count to 100 and the leading factor 2^(0.23t) rises from about 2,900 to about 8.4 × 10⁶. Exponential growth in t is what eventually stops the method, which is why T count is a common measure of how “quantum” a circuit really is.",
        ],
      },
    },
    {
      heading: "The gross code: high-rate memory on 288 qubits",
      paras: [
        "On 15 August 2023 Bravyi posted, as first author with Andrew Cross, Jay Gambetta, Dmitri Maslov, Patrick Rall and Theodore Yoder, “High-threshold and low-overhead fault-tolerant quantum memory”. Nature published it on 27 March 2024, and IBM says it was the issue’s cover story.",
        "The paper builds a complete error-correction protocol for a quantum memory using a family of high-rate low-density parity-check (LDPC) codes, which IBM calls bivariate bicycle codes. LDPC means each check involves only a few qubits and each qubit takes part in only a few checks, as in the surface code; the difference is that the checks are not confined to a flat neighbourhood. According to the abstract, a full round of syndrome measurement for a code of length n needs n ancilla qubits and a depth-7 circuit of CNOT gates between connected qubits, on a degree-6 connection graph made of two edge-disjoint planar subgraphs. That last property is what makes the wiring plausible on a chip with two routing layers.",
        "Under the standard circuit-level noise model, the protocol has an error threshold of 0.8 percent, comparable to the surface code. The headline example is the code IBM calls the gross code, with parameters [[144, 12, 12]]: 144 data qubits, 12 logical qubits, distance 12. With 144 more qubits for checks, 288 physical qubits in total keep 12 logical qubits safe for nearly a million syndrome cycles at a physical error rate of 0.1 percent. The abstract states that reaching the same error suppression for 12 logical qubits with the surface code would need nearly 3,000 physical qubits.",
        "The limits are stated in the work itself. IBM’s blog post on the paper notes that it describes a memory: it encodes and stores information but does not yet perform logical computation on the encoded qubits. The numbers come from simulation under a noise model, not from a device. And the long-range links the code needs had not been built at the time of publication.",
      ],
      table: {
        caption: "Codes discussed in this profile, compared on qubit counts (ancilla counts for the rotated surface code assume one per check; the gross-code totals are from the 2023 paper and IBM’s blog)",
        head: ["Code", "Data qubits n", "Logical qubits k", "Distance d", "Total physical qubits"],
        rows: [
          ["Rotated surface code, d = 12", "144", "1", "12", "287"],
          ["12 separate surface-code patches, d = 12", "1,728", "12", "12", "3,444"],
          ["Gross code [[144, 12, 12]]", "144", "12", "12", "288"],
          ["Two-gross code [[288, 12, 18]] (IBM, 2025)", "288", "12", "18", "576 if one ancilla per data qubit, as in the 2023 scheme"],
        ],
      },
    },
    {
      heading: "From memory to a computer: IBM’s 2025 plan",
      paras: [
        "On 10 June 2025 IBM announced a plan to build a large fault-tolerant quantum computer called Starling at a new data centre in Poughkeepsie, New York, by 2029. The company says Starling is designed to run 100 million quantum operations on 200 logical qubits, and that a later system called Blue Jay would target 1 billion operations on 2,000 logical qubits. These are company plans, not results. IBM’s press release lists intermediate processors: Loon, expected in 2025, to test qLDPC components including longer-range “C-couplers”; Kookaburra, expected in 2026, as a first module to store and process encoded information; and Cockatoo, expected in 2027, to link two Kookaburra modules. The sources checked for this profile do not report whether those milestones were met.",
        "IBM’s technical blog post on the same day explains that the architecture is built on the bivariate bicycle codes from Bravyi’s 2024 Nature paper. It describes the larger two-gross code [[288, 12, 18]], logical processing units that measure encoded operators through a generalised form of lattice surgery, and magic-state factories feeding T gates into the computation. It cites the 2004 Bravyi–Kitaev paper as the invention of magic state distillation. So a single 2025 design document draws on Bravyi’s work at both ends: the memory and the non-Clifford gate supply.",
        "IBM’s press release claims that qLDPC codes cut overhead by about 90 percent compared with other leading codes; the checkable version is the 2023 paper’s example of 288 qubits against nearly 3,000.",
      ],
    },
    {
      heading: "What the work did not show, and open questions",
      paras: [
        "It is easy to over-read Bravyi’s results, so it helps to list what they do not claim. The abstract of the 1998 planar code paper describes the code and its logical operators; it does not report a threshold or a decoder. The 2004 distillation paper assumes perfect Clifford operations; in a real machine the Clifford gates are themselves encoded and imperfect, and the factory must be designed with that in mind. The 2012 triorthogonal codes lower the asymptotic exponent, but the gain at practical accuracy is a factor of about two, not an order of magnitude.",
        "On the complexity side, the 2016 simulator is exponential in the number of T gates, so it does not threaten circuits with thousands of T gates. The 2017 shallow-circuit separation is unconditional but small, and it concerns depth rather than wall-clock time; it does not prove that any near-term device outperforms a supercomputer on a useful task.",
        "The 2024 gross-code result is a simulation of a memory. Turning it into a computer requires the logical operations, decoders and long-range couplers that IBM’s roadmap describes as future work. Those are the questions on which his recent papers, and the field’s attention, are concentrated.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Planar surface code (with Alexei Kitaev)",
      year: "1998",
      description:
        "Showed how to place Kitaev’s toric code on a flat lattice by giving its boundary alternating segments of two types, so that logical operators run between opposite edges. The result keeps every check local to four neighbouring qubits on a flat grid and stores one logical qubit per patch with distance set by the patch width. This is the layout that superconducting error-correction experiments use today, usually in rotated form.",
    },
    {
      title: "Magic state distillation (with Kitaev)",
      year: "2004",
      description:
        "Proved that ideal Clifford operations plus many noisy copies of a single-qubit state become universal when the state’s polarisation along a magic direction exceeds about 65 percent, by distilling them with Clifford circuits into nearly pure magic states. This split between a protected Clifford core and separate magic-state factories underlies nearly every fault-tolerant architecture, and IBM’s 2025 design cites the paper as its source.",
    },
    {
      title: "Limits of two-dimensional codes (with Terhal and Poulin)",
      year: "2008–2009",
      description:
        "Proved that local stabilizer codes in one and two dimensions cannot form a self-correcting memory, because the energy barrier between logical states stays bounded, and that 2D local commuting codes obey kd² = O(n). Together the results explain why flat codes need active correction and many physical qubits per logical qubit, and why higher-rate codes need longer-range connections.",
    },
    {
      title: "Low-overhead distillation with triorthogonal codes (with Jeongwan Haah)",
      year: "2012",
      description:
        "Introduced error-detecting codes with rate approaching 1/3 and transversal T gates on all logical qubits, built from binary matrices whose rows overlap evenly in pairs and triples. The distillation cost grows with exponent log₂ 3 ≈ 1.6 in log(1/ε), and the paper reports about a twofold saving at accuracy 10⁻¹² compared with the best earlier protocol.",
    },
    {
      title: "Classical simulation and shallow-circuit advantage (with Gosset and König)",
      year: "2016–2017",
      description:
        "With Gosset, gave a stabilizer-sum simulator whose cost is exponential only in the number of T gates, simulating a 40-qubit circuit with nearly 50 T gates. With Gosset and König, proved without complexity assumptions that constant-depth quantum circuits on a 2D grid solve the Hidden Linear Function problem, which bounded fan-in classical circuits cannot solve in constant depth.",
    },
    {
      title: "Bivariate bicycle codes and the gross code (with IBM colleagues)",
      year: "2023–2024",
      description:
        "Led an end-to-end design for a fault-tolerant memory using high-rate qLDPC codes with a 0.8 percent circuit-noise threshold and depth-7 syndrome circuits on a degree-6, two-layer connection graph. The [[144, 12, 12]] gross code keeps 12 logical qubits for nearly a million cycles on 288 physical qubits at 0.1 percent physical error, against nearly 3,000 for the surface code.",
    },
  ],
  honors: [
    { year: "2021", name: "IBM Fellow (listed on IBM’s Fellows page as “Sergey Bravyy”)" },
  ],
  publications: [
    { title: "Quantum codes on a lattice with boundary (with A. Yu. Kitaev)", year: "1998", venue: "arXiv:quant-ph/9811052", url: "https://arxiv.org/abs/quant-ph/9811052" },
    { title: "Fermionic quantum computation (with Alexei Kitaev)", year: "2000", venue: "arXiv:quant-ph/0003137; journal version DOI 10.1006/aphy.2002.6254", url: "https://arxiv.org/abs/quant-ph/0003137" },
    { title: "Universal quantum computation with ideal Clifford gates and noisy ancillas (with Alexei Kitaev)", year: "2005", venue: "Physical Review A 71, 022316 (arXiv:quant-ph/0403025, 2004)", url: "https://arxiv.org/abs/quant-ph/0403025" },
    { title: "A no-go theorem for a two-dimensional self-correcting quantum memory based on stabilizer codes (with Barbara Terhal)", year: "2008", venue: "arXiv:0810.1983; journal DOI 10.1088/1367-2630/11/4/043029", url: "https://arxiv.org/abs/0810.1983" },
    { title: "Tradeoffs for reliable quantum information storage in 2D systems (with David Poulin and Barbara Terhal)", year: "2009", venue: "Physical Review Letters 104, 050503 (arXiv:0909.5200)", url: "https://arxiv.org/abs/0909.5200" },
    { title: "Magic state distillation with low overhead (with Jeongwan Haah)", year: "2012", venue: "Physical Review A, DOI 10.1103/PhysRevA.86.052329 (arXiv:1209.2426)", url: "https://arxiv.org/abs/1209.2426" },
    { title: "Improved classical simulation of quantum circuits dominated by Clifford gates (with David Gosset)", year: "2016", venue: "Physical Review Letters 116, 250501 (arXiv:1601.07601)", url: "https://arxiv.org/abs/1601.07601" },
    { title: "High-threshold and low-overhead fault-tolerant quantum memory (with A. W. Cross, J. M. Gambetta, D. Maslov, P. Rall, T. J. Yoder)", year: "2024", venue: "Nature, DOI 10.1038/s41586-024-07107-7 (arXiv:2308.07915, 2023)", url: "https://arxiv.org/abs/2308.07915" },
  ],
  legacy: [
    "Bravyi’s papers are unusual in how directly they reach hardware. The planar code from 1998 is the layout of most superconducting error-correction experiments; the 2004 distillation scheme defines how T gates are supplied in almost every resource estimate for a fault-tolerant computer; and the 2024 bivariate bicycle codes are, by IBM’s own account, the basis of its plan for a machine called Starling by 2029. Few theorists have their constructions taken up this literally, decades apart.",
    "His no-go theorems have been just as useful, because they tell engineers where not to look. The 2008 result with Barbara Terhal ruled out passive, self-correcting memories built from flat stabilizer codes, and the 2009 bound with David Poulin and Terhal showed that a flat code cannot store many logical qubits at large distance. The gross code’s two-layer wiring is, in effect, a response to those limits.",
    "In complexity theory, his work with David Gosset and Robert König helped define what counts as quantum advantage. The stabilizer-sum simulator sets a concrete bar that circuits with few T gates must clear, and the shallow-circuit result gave one of the first unconditional separations between quantum and classical circuits.",
  ],
  misconceptions: [
    {
      myth: "Bravyi and Kitaev invented the toric code together.",
      fact: "The toric code is Kitaev’s own earlier proposal. Bravyi and Kitaev’s 1998 paper adapted it to a flat lattice with boundaries, which is the planar form now called the surface code.",
    },
    {
      myth: "Magic state distillation makes noisy hardware good enough on its own.",
      fact: "The 2004 scheme assumes the Clifford operations are already ideal, which in practice means already error-corrected. Distillation cleans up the special states used for T gates; it does not fix errors in the rest of the computer.",
    },
    {
      myth: "The gross code result showed a working error-corrected quantum computer.",
      fact: "The 2023–2024 paper describes a memory protocol tested in simulation under a standard noise model. IBM’s own blog notes it stores information but does not yet compute on it, and the long-range couplers it needs were future hardware.",
    },
  ],
  faq: [
    {
      q: "Who is Sergey Bravyi?",
      a: "Sergey Bravyi is a theoretical physicist at IBM’s T.J. Watson Research Center in New York, named an IBM Fellow in 2021. He works on quantum error correction, quantum complexity theory and classical simulation of quantum systems. He co-wrote, with Alexei Kitaev, the 1998 paper that introduced the planar surface code and the 2004 paper that introduced magic state distillation, and he led the 2024 Nature paper on the gross code. He was earlier a postdoctoral researcher at Caltech’s Institute for Quantum Information.",
    },
    {
      q: "What is the surface code, and what was Bravyi’s part in it?",
      a: "The surface code is a quantum error-correcting code in which qubits on a flat grid are checked by small groups of four neighbours. It descends from Kitaev’s toric code, which needed a doughnut-shaped surface. Bravyi and Kitaev’s 1998 paper showed how to give the grid edges of two kinds so that it works on a flat patch, storing one logical qubit with distance equal to the patch width. That planar version is what superconducting chips implement today.",
    },
    {
      q: "What is a magic state?",
      a: "A magic state is a single-qubit state that Clifford gates cannot produce on their own, such as the state used to apply a T gate by teleportation. Clifford circuits alone can be simulated efficiently on a classical computer, so a quantum computer needs a supply of something non-Clifford. Bravyi and Kitaev showed in 2004 that noisy copies of such states can be purified into nearly perfect ones using only Clifford operations, provided the raw states are good enough.",
    },
    {
      q: "What is the gross code?",
      a: "The gross code is IBM’s name for a quantum low-density parity-check code with parameters [[144, 12, 12]]: 144 data qubits store 12 logical qubits at distance 12. With 144 extra qubits for checks, the 2023 paper led by Bravyi shows in simulation that 288 physical qubits can protect 12 logical qubits for nearly a million cycles at 0.1 percent physical error. The paper says the surface code would need nearly 3,000 qubits for similar protection.",
    },
    {
      q: "Why can’t every quantum chip just use high-rate codes instead of the surface code?",
      a: "High-rate codes such as the gross code need some connections between qubits that are far apart on the chip. Bravyi, Poulin and Terhal proved in 2009 that codes with only short-range checks on a flat lattice obey kd² = O(n), which caps how many logical qubits and how much distance you can get. Beating that cap means building longer-range couplers, a harder hardware problem that IBM’s roadmap lists as future work.",
    },
    {
      q: "What is a self-correcting quantum memory, and what did Bravyi prove about it?",
      a: "A self-correcting memory would protect stored information passively, like a magnet holding a bit, because flipping the stored state would cost energy that grows with the system’s size. In 2008 Bravyi and Barbara Terhal proved that stabilizer codes with local checks in one or two dimensions cannot do this: some path between logical states always has an energy barrier that does not grow. Flat quantum memories therefore need active, repeated error correction.",
    },
    {
      q: "Did Bravyi prove that quantum computers are faster than classical ones?",
      a: "In a narrow sense, yes. In 2017 Bravyi, David Gosset and Robert König proved that constant-depth quantum circuits on a 2D grid can solve the Hidden Linear Function problem, while classical circuits of bounded fan-in gates need depth growing with the input size. The proof uses no unproven complexity assumptions. The gap is small and concerns circuit depth, so it does not show a practical speedup on a useful task.",
    },
    {
      q: "What is the Bravyi–Kitaev transformation?",
      a: "It is a way of encoding fermionic modes, such as electron orbitals in a molecule, into qubits while keeping track of the minus signs that fermions pick up when swapped. It grew out of Bravyi and Kitaev’s 2000 paper on fermionic quantum computation. Compared with the simpler Jordan–Wigner encoding, where an operator can touch every qubit in a row, the version usually taught makes a typical operator act on about log₂ n qubits, which shortens chemistry simulation circuits.",
    },
  ],
  related: [
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Toric code", href: "/dictionary/toric-code" },
    { label: "Magic state distillation", href: "/dictionary/magic-state-distillation" },
    { label: "Magic state", href: "/dictionary/magic-state" },
    { label: "qLDPC codes", href: "/dictionary/qldpc-code" },
    { label: "Gottesman–Knill theorem", href: "/dictionary/gottesman-knill-theorem" },
    { label: "T gate", href: "/dictionary/t-gate" },
    { label: "Surface code lab", href: "/surface-code-lab" },
    { label: "The path to fault tolerance", href: "/learn/path-to-fault-tolerance" },
    { label: "IBM Quantum", href: "/companies/ibm" },
  ],
  relatedPeople: ["alexei-kitaev", "barbara-terhal", "daniel-gottesman", "john-preskill", "robert-calderbank", "peter-shor"],
  reviewed: "December 2026",
  sources: [
    { title: "Simons Institute for the Theory of Computing: Sergey Bravyi", url: "https://simons.berkeley.edu/people/sergey-bravyi", note: "Profile: research staff member at IBM’s Watson Research Center, research interests, recent focus on classical simulation, visiting scientist in spring 2020 and summer 2022 programmes." },
    { title: "IBM Fellows (IBM Impact)", url: "https://ibm.com/impact/fellows", note: "Lists him among the 2021 IBM Fellows, under the spelling “Sergey Bravyy”; no citation text given." },
    { title: "Caltech IQIM: alumni", url: "https://iqim.caltech.edu/people/alumni/", note: "Alumni table lists him as a postdoc of the Institute for Quantum Information, now at IBM Research, New York; no dates given." },
    { title: "arXiv:quant-ph/9811052, Quantum codes on a lattice with boundary", url: "https://arxiv.org/abs/quant-ph/9811052", note: "Checked authors (S. B. Bravyi, A. Yu. Kitaev), posting date 20 November 1998 and the abstract’s description of boundaries and relative homology." },
    { title: "arXiv:quant-ph/0003137, Fermionic quantum computation", url: "https://arxiv.org/abs/quant-ph/0003137", note: "Checked authors, posting date 29 March 2000, the constant-cost result for bounded-degree graphs, Majorana discussion and journal DOI." },
    { title: "arXiv:quant-ph/0403025, Universal quantum computation with ideal Clifford gates and noisy ancillas", url: "https://arxiv.org/abs/quant-ph/0403025", note: "Checked authors, posting date 3 March 2004, the model, the 65 percent polarisation threshold and the reference Phys. Rev. A 71, 022316 (2005)." },
    { title: "arXiv:0810.1983, A no-go theorem for a two-dimensional self-correcting quantum memory based on stabilizer codes", url: "https://arxiv.org/abs/0810.1983", note: "Checked authors (with Barbara Terhal), date 11 October 2008, the O(L^(D−1)) distance bound, constant energy barrier in D = 1, 2 and the open cases." },
    { title: "arXiv:0909.5200, Tradeoffs for reliable quantum information storage in 2D systems", url: "https://arxiv.org/abs/0909.5200", note: "Checked authors (with Poulin and Terhal), date 28 September 2009, the bound kd² = O(n), the classical analogue and the Phys. Rev. Lett. 104, 050503 DOI." },
    { title: "arXiv:1209.2426, Magic state distillation with low overhead", url: "https://arxiv.org/abs/1209.2426", note: "Checked authors (with Jeongwan Haah), date 11 September 2012, rate-1/3 codes, triorthogonal matrices, exponent log₂ 3 and the twofold saving at 10⁻¹²." },
    { title: "arXiv:1601.07601, Improved classical simulation of quantum circuits dominated by Clifford gates", url: "https://arxiv.org/abs/1601.07601", note: "Checked authors (with David Gosset), date 27 January 2016, the runtime formulas, the 40-qubit hidden-shift demonstration and Phys. Rev. Lett. 116, 250501." },
    { title: "arXiv:1704.00690, Quantum advantage with shallow circuits", url: "https://arxiv.org/abs/1704.00690", note: "Checked authors (with Gosset and König), date 3 April 2017, the 2D Hidden Linear Function problem, the depth separation and the Science DOI." },
    { title: "arXiv:2308.07915, High-threshold and low-overhead fault-tolerant quantum memory", url: "https://arxiv.org/abs/2308.07915", note: "Checked the six authors, date 15 August 2023, 0.8 percent threshold, depth-7 syndrome circuit, degree-6 two-layer graph, 288 qubits for 12 logical qubits and the nearly 3,000 surface-code comparison; Nature DOI." },
    { title: "IBM Quantum blog: IBM’s qLDPC error correction paper in Nature (27 March 2024)", url: "https://ibm.com/quantum/blog/nature-qldpc-error-correction", note: "Checked the Nature publication date and cover story, the [[144,12,12]] gross code name, the six-connection layout and the statement that the work is a memory, not yet computation." },
    { title: "IBM Quantum blog: large-scale fault-tolerant quantum computing (10 June 2025)", url: "https://www.ibm.com/quantum/blog/large-scale-ftqc", note: "Checked that the architecture builds on bivariate bicycle codes from the 2024 paper, the two-gross code [[288,12,18]], logical processing units, and its citation of the 2004 paper for magic state distillation." },
    { title: "IBM Newsroom: IBM sets the course to build a large-scale, fault-tolerant quantum computer (10 June 2025)", url: "https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center", note: "Checked IBM’s stated plans: Starling by 2029 with 200 logical qubits and 100 million operations, Blue Jay, the Loon, Kookaburra and Cockatoo processors and the claimed 90 percent overhead reduction." },
  ],
};
