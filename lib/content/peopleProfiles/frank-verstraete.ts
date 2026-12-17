import type { Person } from "../people";

export const person: Person = {
  slug: "frank-verstraete",
  name: "Frank Verstraete",
  nationality: "Not stated in the sources we opened (PhD in Leuven; career in Germany, the United States, Austria, Belgium and the United Kingdom)",
  field: "Theoretical physics: quantum information, entanglement theory and tensor network methods for quantum many-body systems",
  affiliations: [
    "Katholieke Universiteit Leuven",
    "Max Planck Institute for Quantum Optics",
    "California Institute of Technology (Institute for Quantum Information)",
    "University of Vienna",
    "Ghent University",
    "University of Cambridge (DAMTP)",
  ],
  era: "modern",
  shortBio:
    "Theoretical physicist who, with Ignacio Cirac, introduced projected entangled pair states (PEPS) and helped turn matrix product states into a general tensor network toolkit.",
  whyTheyMatter:
    "Verstraete helped answer a practical question: how can an ordinary computer store and work with a quantum state of hundreds of interacting particles when the full description needs more numbers than there are atoms on Earth? His answer, worked out largely with Ignacio Cirac, was to describe the state as a network of small tensors joined by bonds that carry entanglement. In one dimension that gave matrix product states a firm theoretical footing. In two dimensions it produced projected entangled pair states, or PEPS. The same language later fed into simulation algorithms, into the classification of quantum phases, into a dissipative model of quantum computing and into today’s tests of whether quantum hardware outruns classical simulation.",
  life: [
    { year: "2001", event: "On 6 September posts “Four qubits can be entangled in nine different ways” with J. Dehaene, B. De Moor and H. Verschelde, later published in Physical Review A 65, 052112." },
    { year: "2002", event: "Completes his doctoral thesis, “A Study of Entanglement in Quantum Information Theory”, in the Department of Electrical Engineering at the Katholieke Universiteit Leuven, with B. De Moor and H. Verschelde as promoters." },
    { year: "2002–2004", event: "Research Fellow at the Max Planck Institute for Quantum Optics, working with Ignacio Cirac." },
    { year: "2004", event: "On 2 July posts “Renormalization algorithms for quantum-many body systems in two and higher dimensions” with Cirac, the paper that introduced projected entangled pair states." },
    { year: "2004–2006", event: "Research Scholar at the Institute for Quantum Information, Caltech, working with John Preskill." },
    { year: "2005", event: "On 5 May posts “Matrix product states represent ground states faithfully” with Cirac, later published in Physical Review B (DOI 10.1103/PhysRevB.73.094423)." },
    { year: "2006", event: "Becomes Professor of Physics at the University of Vienna, where he led the theoretical quantum physics group until 2019. In January posts “Criticality, the area law, and the computational power of PEPS” (Physical Review Letters 96, 220601)." },
    { year: "2008", event: "On 10 March posts the dissipative quantum computation paper with Michael M. Wolf and Cirac, published in Nature Physics 5, 633–636 (2009)." },
    { year: "2011", event: "On 4 March posts “Time-dependent variational principle for quantum lattices” with Jutho Haegeman and others (Physical Review Letters 107, 070601)." },
    { year: "2012", event: "Becomes Professor of Theoretical Physics at Ghent University and founds its Quantum Group." },
    { year: "2014", event: "Visiting scientist and program organiser for the Quantum Hamiltonian Complexity program at the Simons Institute, Berkeley, in the spring semester." },
    { year: "2018", event: "Awarded the Francqui Prize. The jury report is dated 16 April and King Philippe presented the prize on 12 June at the Fondation Universitaire." },
    { year: "2020", event: "On 24 November posts the review “Matrix Product States and Projected Entangled Pair States: Concepts, Symmetries, and Theorems” with Cirac, Pérez-García and Schuch (Reviews of Modern Physics 93, 045003)." },
    { year: "2022", event: "Interviewed on 10 January by David Zierler for the Caltech Heritage Project. Becomes Leigh Trapnell Professor of Quantum Physics at DAMTP, University of Cambridge." },
    { year: "2023", event: "Visiting scientist in the Summer Cluster on Quantum Computing at the Simons Institute." },
    { year: "2026", event: "His Cambridge publication list includes work on dualities in lattice models, tensor network renormalization for 2D quantum systems, Gibbs state preparation for the toric code and Les Houches lecture notes on tensor networks." },
  ],
  story: [
    {
      heading: "Leuven: an engineer who learned entanglement from lecture notes",
      paras: [
        "Frank Verstraete did not start out as a physicist in the usual sense. In his January 2022 interview for the Caltech Heritage Project he described himself as an engineer by training, with a strong grounding in linear algebra. That background matters for everything that followed. Tensor networks, the subject he is best known for, are at bottom a way of organising very large arrays of numbers so that a computer can handle them, and an engineer who is fluent in matrices and their decompositions has a head start.",
        "His doctorate was in applied sciences at the Katholieke Universiteit Leuven, in the Department of Electrical Engineering. The thesis, dated 2002, is titled “A Study of Entanglement in Quantum Information Theory”, and its two promoters are listed as B. De Moor of Leuven and H. Verschelde of Ghent. In the interview he recalled that his adviser came from control theory and first wanted him to work on quantum control, then suggested around 1998–1999 that he look at the newer field of quantum information instead. He also said that much of what he learned as a graduate student came from John Preskill’s lecture notes on quantum information, which Preskill had made freely available online.",
        "The thesis itself is split into two parts. The first part is about entanglement as an object of study: entanglement of pure states of two parties, of states of many parties, and of mixed states of two qubits. The second part is about information: how much classical information can be extracted by quantum measurements, and how quantum channels behave. This is the vocabulary of quantum information theory around 2000, a time when researchers were still working out what entanglement is, how to measure it and how to compare one entangled state with another.",
        "Two features of this early work carried over into his later career. One is an interest in classification: sorting states into families according to what local operations can and cannot do to them. The other is a habit of treating entanglement as a resource with a definite structure, rather than as a vague property that a state either has or lacks. Both ideas sit at the centre of tensor networks, where the structure of entanglement decides how a state should be written down and how much it costs to store.",
        "The thesis lists Verschelde with Ghent University, the institution Verstraete would join as a professor ten years later. A Henri Verschelde is also among the co-authors of the 2011 paper on time evolution described below, though the sources we opened say nothing about how that collaboration developed.",
      ],
    },
    {
      heading: "Four qubits, nine families: classifying entanglement",
      paras: [
        "Verstraete’s best-known paper from his doctoral years, posted on 6 September 2001 with J. Dehaene, B. De Moor and H. Verschelde, has a title that states its result: “Four qubits can be entangled in nine different ways”. To see what that means, start with the question it answers. Two states are considered equivalent if one can be turned into the other, with some nonzero chance of success, using only local quantum operations on each qubit and ordinary classical communication between the holders. This rule is called SLOCC, short for stochastic local operations and classical communication. If no such process connects two states, they hold entanglement of a genuinely different kind.",
        "For two qubits the answer is simple: a pure state is either a product state or entangled, and every entangled pure state is SLOCC-equivalent to every other one. For three qubits there are two inequivalent kinds of genuine three-party entanglement, the type of the GHZ state and the type of the W state. Four qubits are harder because the number of parameters grows faster than local operations can absorb. The paper showed that the pure states nevertheless fall into nine families. The generic family carries GHZ-like entanglement, while the other eight mostly contain entanglement that is really shared in pairs or triples among the four parties.",
        "The paper went further than sorting. It extended two known entanglement measures, the concurrence and the three-tangle, to mixed states of four qubits, giving a seven-parameter family of quantities that cannot increase under local operations. It then found the local operations that maximise these quantities, which amounts to an optimal recipe for distilling entanglement from a single copy of a state. The worked example below uses the simplest member of this family of ideas, the two-qubit concurrence, to show how a single number can tell you whether a state is entangled and how strongly.",
        "Classification by local operations might look like a purely mathematical exercise, but it later reappeared in his tensor network work. When a quantum state is written as a network of tensors, the freedom to change each tensor by local transformations without changing the state is the same kind of question. Much of the theory reviewed in his 2020 Reviews of Modern Physics paper, including the so-called fundamental theorem of matrix product vectors, is about exactly when two different tensor networks describe the same physical state.",
      ],
      worked: {
        title: "Worked example: the concurrence of a two-qubit pure state",
        steps: [
          "Write a two-qubit pure state as a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩. For pure states the concurrence is C = 2|ad − bc|. It runs from 0 for a product state to 1 for a maximally entangled state.",
          "Product state check: |+⟩|+⟩ = ½(|00⟩ + |01⟩ + |10⟩ + |11⟩), so a = b = c = d = ½. Then ad − bc = ¼ − ¼ = 0 and C = 0, as expected for a state with no entanglement.",
          "Bell state check: (|00⟩ + |11⟩)/√2 has a = d = 1/√2 and b = c = 0. Then ad − bc = ½ and C = 2 × ½ = 1, the maximum.",
          "Partly entangled state: cos θ|00⟩ + sin θ|11⟩ with θ = π/8 (22.5°). Here a = cos θ ≈ 0.924 and d = sin θ ≈ 0.383, so C = 2 × 0.924 × 0.383 ≈ 0.707.",
          "The same state has Schmidt coefficients cos² θ ≈ 0.854 and sin² θ ≈ 0.146. Its entanglement entropy is −0.854 log₂ 0.854 − 0.146 log₂ 0.146 ≈ 0.60 bits, less than the 1 bit of a Bell state.",
          "Link to tensor networks: the state has two nonzero Schmidt coefficients, so cutting it into two halves needs a bond of dimension 2. Bond dimension is the tensor network name for the Schmidt rank across a cut.",
        ],
      },
    },
    {
      heading: "Munich, 2002–2004: tensor networks “by coincidence”",
      paras: [
        "After his doctorate Verstraete moved to the Max Planck Institute for Quantum Optics, which the interview places in Munich, where he was a Research Fellow from 2002 to 2004 in the group of Ignacio Cirac. In the Caltech interview he recalled sitting in the office next to Cirac and talking with him almost every day. He also said that he began working on tensor networks there by coincidence, not as part of a plan. The sources we opened do not describe the exact chain of events, so we do not try to reconstruct it here.",
        "What the record does show is the output. Within two years Verstraete and Cirac had published a stream of papers on how to represent quantum many-body states efficiently. The best known, posted on 2 July 2004, is “Renormalization algorithms for quantum-many body systems in two and higher dimensions”. It introduced projected entangled pair states as the natural extension of matrix product states to two and more dimensions, gave an efficient algorithm for computing correlation functions and built numerical methods for ground states, finite temperature and time evolution of spin systems on top of it.",
        "The setting helps explain why this happened in a quantum optics institute. Quantum optics and quantum information groups at the time were proposing to simulate many-body physics with cold atoms in optical lattices. Such proposals raised a direct question: if you build a lattice of hundreds of interacting atoms, how would you check what it does? An ordinary computer cannot store the full wavefunction, so any check needs a compressed description that keeps the physics. Quantum information theory, with its focus on entanglement, suggested where the compression should come from.",
        "The key observation was not new to Verstraete. Physicists already used the density matrix renormalization group, or DMRG, introduced by Steven White, to compute ground states of one-dimensional chains with remarkable accuracy, and it was known that DMRG implicitly works with a class of states called matrix product states. What the Munich work added was a quantum information view of why this works and how to generalise it. In this view, each tensor is a small machine that takes in entanglement through its bonds and passes it on, and the bond dimension sets how much entanglement can flow through any cut. Once the problem is described that way, moving from a chain to a square lattice becomes a question of how to lay out the bonds, and PEPS was the answer.",
        "Verstraete and Cirac later wrote this view up, with Valentin Murg, as a long review titled “Matrix Product States, Projected Entangled Pair States, and variational renormalization group methods for quantum spin systems”. It appeared as a journal article with the DOI 10.1080/14789940801912366 and was posted to arXiv on 16 July 2009. It became a standard entry point for students learning the field.",
      ],
    },
    {
      heading: "What a matrix product state is",
      paras: [
        "Consider a chain of N spins, each of which can be up or down. A general quantum state of the chain needs one complex amplitude for every one of the 2^N patterns of ups and downs. For 50 spins that is about 1.1 × 10^15 numbers, and for 100 spins about 1.3 × 10^30. No computer can hold the second list, and the first already needs around 18 petabytes in double precision.",
        "A matrix product state, or MPS, replaces that single enormous list with one small tensor per site. Each tensor has one physical index, which says whether that spin is up or down, and two bond indices that connect it to its left and right neighbours. Fixing the physical index turns each tensor into a D × D matrix, where D is the bond dimension. The amplitude for a given pattern of spins is obtained by picking the matching matrix at every site and multiplying the matrices together along the chain. That is where the name comes from: every amplitude is literally a product of matrices.",
        "The bond dimension controls everything. With D = 1 the matrices are just numbers and the state is a product state with no entanglement at all. Raising D allows more entanglement to pass from one half of the chain to the other. The amount is capped: if you cut the chain at any bond, the entanglement entropy across that cut can be at most log₂ D bits. Some useful states need only a tiny bond dimension. The GHZ state (|00…0⟩ + |11…1⟩)/√2 is an MPS with D = 2: use the matrix diag(1, 0) for a 0 and diag(0, 1) for a 1, take the trace of the product and normalise.",
        "The payoff is in the parameter count. An MPS with N sites, two states per site and bond dimension D has about 2ND² numbers, which grows linearly in N rather than exponentially. Algorithms such as DMRG improve the tensors one at a time, and the cost of each step grows roughly as D³, so bond dimensions of a few hundred or a few thousand are routine on a workstation. The table below shows the gap between the exact description and an MPS with a fixed bond dimension of 64.",
        "The table also shows the catch. An MPS with D = 64 is not exact for 50 or 100 spins; the exact state could need a bond dimension of up to 2^(N/2) at the middle of the chain. Whether a small D is good enough depends on how much entanglement the true state carries, and answering that question for the states physicists care about is where Verstraete’s 2005 paper with Cirac came in.",
      ],
      table: {
        caption: "Numbers needed to describe N spin-½ particles: the full state vector versus a matrix product state with bond dimension D = 64 (complex numbers, 16 bytes each in double precision)",
        head: ["Spins N", "Full state: 2^N amplitudes", "Full state memory", "MPS with D = 64: 2 × N × 64²", "MPS memory"],
        rows: [
          ["20", "1,048,576", "about 17 MB", "163,840", "about 2.6 MB"],
          ["50", "about 1.13 × 10^15", "about 18 petabytes", "409,600", "about 6.6 MB"],
          ["100", "about 1.27 × 10^30", "about 2 × 10^22 GB", "819,200", "about 13 MB"],
        ],
      },
    },
    {
      heading: "Why a small bond dimension is enough: the 2005 faithfulness result",
      paras: [
        "By the early 2000s DMRG had a strong record in practice, but the reason it worked so well was only partly understood. If ground states of physical models could carry any amount of entanglement, then an MPS with a modest bond dimension would be a poor approximation, and DMRG would fail far more often than it did. The paper Verstraete and Cirac posted on 5 May 2005, “Matrix product states represent ground states faithfully”, addressed this directly.",
        "The paper relates how well an MPS can approximate a true ground state to two things: the number of spins and the entanglement entropy of blocks of spins. If the entropy of every block is bounded, or grows only slowly with the block size, then an MPS with a bond dimension that grows only polynomially with the system size can reproduce the state to good accuracy. In the authors’ words, this offers a theoretical justification for the “high accuracy of renormalization group algorithms”, and it justifies using them even for critical systems, where the entanglement of a block grows logarithmically with its length.",
        "The reason ground states have limited entanglement is a principle now called the area law. For a gapped ground state with local interactions, the entanglement between a region and the rest of the system scales with the size of the region’s boundary, not with its volume. In one dimension the boundary of a block is just two points, so the entanglement stays bounded however long the block is. A later theorem by Matthew Hastings proved the one-dimensional area law for gapped systems, closing the argument from the physics side.",
        "Put together, these results turn a practical observation into a chain of reasoning. Physically realistic states are low-entanglement states. Low-entanglement states in one dimension are well approximated by an MPS with small bond dimension. Such an MPS can be stored and optimised efficiently. Verstraete put the underlying idea plainly in the Caltech interview: physically relevant states occupy only a tiny, low-dimensional corner of the enormous space of all possible quantum states, and that is why efficient classical descriptions exist at all.",
        "The 2005 paper also studied the set of reduced density operators that can arise for translation-invariant systems. That question links to a deep problem in quantum chemistry and condensed matter theory: which local reduced states are compatible with some global state. Tensor networks give one practical way to explore that set from the inside.",
      ],
      worked: {
        title: "Worked example: how much bond dimension does a given entanglement need?",
        steps: [
          "Rule: across any single cut, an MPS with bond dimension D can carry at most log₂ D bits of entanglement entropy. So a cut that carries S bits needs D ≥ 2^S.",
          "Gapped chain: suppose the true ground state has about 2 bits of entanglement across every cut, whatever the chain length. Then D ≥ 2² = 4 is the floor, and in practice a modest multiple of that gives very high accuracy. The cost does not depend on whether the chain has 100 or 10,000 sites.",
          "Critical chain: at a critical point the entropy of a half-chain grows as (c/6) log₂ L bits for an open chain of length L, where c is the central charge. For the critical Ising chain c = ½.",
          "Take L = 1,024. Then S ≈ (0.5/6) × log₂ 1,024 = (1/12) × 10 ≈ 0.83 bits, and the floor is 2^0.83 ≈ 1.8. The entropy grows slowly, so the required bond dimension grows only polynomially in L, which is what the 2005 paper used to justify DMRG for critical systems.",
          "Random state: a typical random state of 100 spins has close to 50 bits of entanglement across the middle cut. Then D ≥ 2^50 ≈ 1.1 × 10^15, and the MPS gains nothing. This is why tensor networks are tools for physical states, not for arbitrary ones.",
        ],
      },
    },
    {
      heading: "From chains to planes: projected entangled pair states",
      paras: [
        "The trouble with two dimensions is easy to state. You can lay an MPS through a square lattice like a snake, row by row, and many early DMRG studies of two-dimensional systems did exactly that. But a single cut through the snake now separates two halves of the lattice along a whole row, and the area law says that the entanglement across that cut grows with the length of the row. An MPS is forced to push all of it through one bond, so the bond dimension it needs grows exponentially with the width of the lattice.",
        "Projected entangled pair states fix this by matching the shape of the network to the shape of the lattice. The construction in the 2004 paper with Cirac reads almost like a recipe for an experiment. Place a maximally entangled pair of auxiliary particles, each of dimension D, on every bond of the lattice. Each lattice site now holds one auxiliary particle from each of its bonds: four of them on a square lattice. Then apply a linear map at each site that projects the four auxiliary particles onto the physical spin. The result is a state in which entanglement can only reach a site through its bonds, so the entanglement across any cut is at most the number of cut bonds times log₂ D bits. That is an area law built into the definition.",
        "Each PEPS tensor on a square lattice has one physical index and four bond indices, so it holds d × D⁴ numbers, where d is the number of states of one spin. For d = 2 and D = 4 that is 512 numbers per site, and a 10 × 10 lattice needs 100 × 512 = 51,200 numbers in all. The count still grows only linearly with the number of sites, and the bond dimension needed for a given ground state no longer has to grow with the width of the lattice.",
        "The same construction extends to three dimensions and to other lattice geometries, which is why the 2004 paper speaks of “two and higher dimensions”. It also covers states that had been studied separately. The cluster state used in measurement-based quantum computing, resonating valence bond states and the ground state of Kitaev’s toric code can all be written as PEPS with small bond dimension. This gave the field one language for states that had previously needed separate special-purpose descriptions.",
      ],
      worked: {
        title: "Worked example: why a snake MPS fails on a square lattice and PEPS does not",
        steps: [
          "Take an L × L square lattice and assume the ground state carries about 1 bit of entanglement for every lattice bond cut by a straight line, a simple form of the area law.",
          "A straight cut across the middle of the lattice crosses L bonds, so it carries about L bits.",
          "Snake MPS: the whole cut is crossed at a single bond of the snake, so the MPS needs D ≥ 2^L. For L = 10 that is 2^10 = 1,024. For L = 20 it is 2^20 ≈ 1.05 million. Each doubling of the width squares the requirement.",
          "PEPS: the same cut crosses L bonds of the PEPS, each of which can carry log₂ D bits. With D = 2 each bond carries 1 bit, so L bonds carry L bits, enough for the area law at any width.",
          "Storage: with d = 2 and D = 2 each PEPS tensor holds 2 × 2⁴ = 32 numbers. A 20 × 20 lattice needs 400 × 32 = 12,800 numbers, compared with the 2^400 amplitudes of the full state.",
        ],
      },
    },
    {
      heading: "The price of PEPS: contraction",
      paras: [
        "PEPS solve the storage problem, but they move the difficulty somewhere else. To compute anything useful from a tensor network, such as the energy or a correlation function, you have to contract it: sum over all the bond indices to turn the network into a single number. For an MPS this is cheap, because a chain can be contracted from one end to the other, and the intermediate objects never get bigger than a D × D matrix. For a PEPS on a square lattice the intermediate objects grow as you sweep across the lattice.",
        "A common strategy, used from the start, is to contract the lattice row by row. After absorbing the first row you are left with a row of tensors that can be read as an MPS, called the boundary state. Absorbing the next row multiplies the bond dimension of that boundary state, and after a few rows it is already too large to store exactly. The 2004 paper’s answer was to compress the boundary state back to a fixed bond dimension after each row, which keeps the cost polynomial at the price of a controlled approximation. Later work showed that exact contraction of a general PEPS is computationally hard in the worst case, so some form of approximation is unavoidable.",
        "This trade-off defines much of the practical work in the field. Higher PEPS bond dimensions describe more entangled states but make contraction far more expensive, and the costs of standard PEPS algorithms grow as high powers of D. The Ghent group’s research page still lists robust optimisation of PEPS, especially by gradient methods, as a major open problem. Two decades after the first paper, PEPS calculations for frustrated magnets and fermion models remain demanding, while MPS calculations in one dimension have become close to routine.",
        "Infinite versions of PEPS, which assume a repeating unit cell and describe an infinite lattice directly, avoid finite-size effects and are now widely used. The 2026 papers on Verstraete’s Cambridge list include “Global Tensor Network Renormalization for 2D Quantum systems”, which aims at universal data from thermal transitions, and work on gauge-covariant PEPS for interacting systems in a magnetic field. Both show that PEPS methods are still being extended to harder physics.",
      ],
      worked: {
        title: "Worked example: how fast the boundary state grows",
        steps: [
          "To compute the norm ⟨ψ|ψ⟩ of a PEPS, stack the PEPS on top of its complex conjugate. Each bond of the combined network has dimension D × D = D².",
          "Contract the first row of an L × L lattice. You get a row of L tensors whose downward legs each have dimension D². Read as a state, this boundary object has (D²)^L = D^(2L) components if stored exactly.",
          "With D = 2 and L = 10: 2^20 ≈ 1.05 million components, which fits in memory.",
          "With D = 2 and L = 20: 2^40 ≈ 1.1 × 10^12 components, about 17.6 terabytes at 16 bytes each. With D = 4 and L = 10 it is already 4^20 ≈ 1.1 × 10^12.",
          "The fix: keep the boundary as an MPS of bond dimension χ and compress it back to χ after each row. Storage then grows only as L × D² × χ², at the cost of an approximation error that is checked by raising χ until results stop changing.",
        ],
      },
    },
    {
      heading: "Caltech, 2004–2006: classical spins hidden inside PEPS",
      paras: [
        "From 2004 to 2006 Verstraete was a Research Scholar at Caltech’s Institute for Quantum Information, which John Preskill led. He told the Caltech Heritage Project that Hideo Mabuchi had invited him, that he shared an office with Guifré Vidal, and that the people he interacted with there included Matthew Hastings, Sergey Bravyi, Andrew Childs, David Poulin, Yi-Kai Liu and Alexei Kitaev. Vidal had just introduced his own time evolution method for matrix product states, so two of the main developers of tensor network ideas were working in the same room. Asked what he took from the period, Verstraete said: “I think the most important thing I learned at Caltech is probably the real joy of doing theoretical physics.”",
        "One paper from this period shows how much structure was hidden inside the PEPS idea. “Criticality, the area law, and the computational power of PEPS”, posted on 11 January 2006 with Michael M. Wolf, David Pérez-García and Cirac and published in Physical Review Letters 96, 220601, argued that PEPS form a hierarchy ordered by bond dimension, and that the lowest levels already contain a wide range of states: critical states, states with topological order and resonating valence bond states.",
        "The central construction maps classical statistical physics onto quantum states. Take any classical spin model on a two-dimensional lattice with local interactions, such as the Ising model, at some temperature. Its Boltzmann weights define a probability for every configuration. Now form a quantum state whose amplitudes are the square roots of those probabilities, a “coherent” version of the thermal state. The paper showed that such a state is a PEPS and that it is the ground state of a local quantum Hamiltonian. Thermal fluctuations in the classical model become quantum fluctuations in the ground state.",
        "This mapping has a surprising consequence. At the critical temperature of the classical model, correlations decay as a power law. The matching quantum state therefore has power-law correlations too, yet because it is a PEPS with fixed bond dimension it obeys a strict area law for entanglement. Before this paper a common intuition was that power-law correlations in two dimensions would require more entanglement than an area law allows. The construction gave explicit counterexamples.",
        "The same paper also pointed in the opposite direction, towards hardness. It noted that some PEPS in the same class as the cluster state could serve as resources for solving NP-hard problems, a sign that computing properties of general PEPS cannot be easy. This is the formal reason behind the contraction difficulty described in the previous section.",
      ],
    },
    {
      heading: "Vienna, 2006–2019: a group and a new research area",
      paras: [
        "In 2006 Verstraete became Professor of Physics at the University of Vienna, a position his Cambridge page lists from 2006 to 2019. The Simons Institute biography says that he led the theoretical quantum physics group there for that whole period. The sources we opened do not give the names of his Vienna students or the size of the group, so we leave those out.",
        "The same biography credits him with three lines of work that grew in this period. The first is quantum Hamiltonian complexity, which asks how hard it is, in the sense of computational complexity theory, to find or describe the ground state of a quantum Hamiltonian. The biography describes him as having pioneered the topic. In the spring of 2014 he was a visiting scientist and program organiser for the Quantum Hamiltonian Complexity program at the Simons Institute in Berkeley, a semester that brought physicists and theoretical computer scientists together on these questions.",
        "Quantum Hamiltonian complexity sits naturally next to tensor networks. Tensor network results say that some ground states are easy to describe. Complexity results say that others are hard: finding the ground state energy of a general local Hamiltonian is believed to be intractable even for a quantum computer. The interesting physics lives between these two statements, in asking which natural classes of systems fall on which side, and why.",
        "The second line is dissipative quantum computation, described in the next section. The third is quantum simulation: the Simons biography says he developed algorithms for simulating strongly correlated systems on quantum computers, including approaches aimed at the sign problem. The sign problem is the obstacle that makes classical Monte Carlo methods fail for many fermion and frustrated spin models, because positive and negative contributions cancel and the statistical error explodes. It is one of the main reasons physicists expect quantum simulators to be useful.",
        "Over the Vienna years he also held European Research Council funding. The Simons biography lists an ERC Starting Grant named QUERG and an ERC Consolidator Grant named QUTE, without dates, and an Odysseus grant of 3.8 million euros.",
      ],
      table: {
        caption: "Positions held, as listed on Frank Verstraete’s University of Cambridge page and the Simons Institute biography",
        head: ["Years", "Position", "Institution"],
        rows: [
          ["2002–2004", "Research Fellow (with Ignacio Cirac)", "Max Planck Institute for Quantum Optics"],
          ["2004–2006", "Research Scholar (with John Preskill)", "Institute for Quantum Information, Caltech"],
          ["2006–2019", "Professor of Physics; led the theoretical quantum physics group", "University of Vienna"],
          ["2012–present", "Professor of Theoretical Physics; founded the Quantum Group", "Ghent University"],
          ["2022–present", "Leigh Trapnell Professor of Quantum Physics", "DAMTP, University of Cambridge"],
        ],
      },
    },
    {
      heading: "Computing with dissipation",
      paras: [
        "Most designs for quantum computers treat the environment as the enemy. Every stray coupling to the outside world causes decoherence, and the DiVincenzo criteria, a widely used checklist for building a quantum computer, ask for long coherence times, reliable state preparation and gates that are switched on and off in sequence. A paper posted on 10 March 2008 by Verstraete, Michael M. Wolf and Ignacio Cirac, published in Nature Physics 5, 633–636 in 2009, turned this picture around.",
        "The paper considers a system coupled to a memoryless environment through couplings that are local and do not change in time. Such a system is described by a Lindblad master equation, and after a long time it relaxes to a steady state. The authors showed that by engineering the couplings, the steady state can be made to encode the result of any efficient quantum computation. You do not run gates one after another. You switch on the right dissipation and wait.",
        "The claimed advantages follow from the setup. Because the computation is the endpoint of a relaxation process, it does not depend on precise timing and does not need the initial state to be prepared perfectly: the system flows to the steady state from anywhere. The authors described the scheme as inherently robust and as a departure from some of the DiVincenzo criteria. A natural class of problems for this model is preparing ground states of frustration-free Hamiltonians, those whose ground state minimises every local term at once. That class includes states with topological order and many PEPS, so the paper linked directly back to tensor networks.",
        "The paper also proposed that dissipative systems can show new kinds of phase transition, in the steady state rather than the ground state, and suggested that they could be tested with optical lattice technology available at the time. The Simons biography calls dissipatively driven quantum computation a paradigm shift. That is the biography’s description; what the paper itself establishes is a model of computation and an argument for its robustness, not a working machine.",
        "This idea has limits that are worth stating. Engineering dissipation with the required local structure is itself hard, and the time to reach the steady state depends on the spectral gap of the dissipative dynamics, which can be small. Dissipative state preparation has since become an active research topic in its own right, including as a way to prepare useful initial states and to stabilise encoded qubits, but the gate-based model remains the main route to fault-tolerant hardware.",
      ],
    },
    {
      heading: "Ghent: time evolution on the tangent space",
      paras: [
        "In 2012 Verstraete became Professor of Theoretical Physics at Ghent University, a post his Cambridge page still lists as current, and founded the Quantum Group there. The group’s research page describes its focus as strongly correlated quantum many-body systems studied with tensor networks, with work reaching into quantum field theory, lattice gauge theories, quantum error correction, quantum algorithms, non-equilibrium dynamics, the mathematics of symmetries and categories, and even a cold-atom laboratory under construction with a rubidium-87 Bose-Einstein condensate to serve as a quantum simulator and a benchmark for tensor network methods.",
        "The method most closely linked with the Ghent group is the time-dependent variational principle, or TDVP, for matrix product states. The paper “Time-dependent variational principle for quantum lattices” was posted on 4 March 2011 by Jutho Haegeman, J. Ignacio Cirac, Tobias J. Osborne, Iztok Pižorn, Henri Verschelde and Verstraete, and published in Physical Review Letters 107, 070601.",
        "The idea is geometric. The set of all MPS with a fixed bond dimension forms a curved surface, a manifold, inside the space of all quantum states. The exact Schrödinger equation would push the state off this surface, because time evolution usually increases entanglement. TDVP keeps the state on the surface by projecting the exact time derivative onto the tangent plane at the current point, at every instant. The resulting equations describe the best possible evolution within the chosen class of states.",
        "The paper lists several properties that follow. The method applies to infinite one-dimensional lattices directly. It handles both real-time and imaginary-time evolution. It does not rely on a Trotter decomposition, the standard trick of splitting the evolution into small steps of alternating two-site gates, so it has no Trotter error. It preserves the symmetries and conservation laws of the model, including energy, and its computational cost is low. The authors described it as optimal within the variational class.",
        "From this starting point the Ghent group built a family of tangent-space methods. Its research page names VUMPS, a variational algorithm for uniform MPS in the thermodynamic limit, and tangent-space methods for low-energy excitations, including plane-wave excitations above a ground state and the scattering of the resulting quasiparticles. The group also develops open-source tensor network libraries in Julia and Matlab designed to handle arbitrary symmetries and particle statistics. These tools have made it possible to compute dispersion relations and scattering data directly from tensor networks.",
      ],
      worked: {
        title: "Worked example: what Trotter error costs and why TDVP avoids it",
        steps: [
          "A standard way to evolve an MPS splits the Hamiltonian into two parts A and B (for example, even and odd bonds) and approximates e^(−iHδt) by e^(−iAδt)e^(−iBδt). The error per step is of order δt² times the size of the commutator [A, B].",
          "To reach time t you need t/δt steps, so the first-order errors add up to an error of order t × δt.",
          "Example: to reach t = 10 (in units of 1/J, where J is the coupling) with δt = 0.01 you need 1,000 steps, and the accumulated error scales like 10 × 0.01 = 0.1 times the commutator size. Halving δt to 0.005 doubles the steps to 2,000 and halves that error.",
          "Higher-order splittings reduce the error to order t × δt² or better, but always at the cost of more steps or more gates per step.",
          "TDVP integrates the projected equations without splitting the Hamiltonian, so this particular error does not appear. Its remaining approximation is the projection onto the MPS manifold, which is controlled by the bond dimension, plus the ordinary error of the numerical integrator.",
        ],
      },
    },
    {
      heading: "Theorems, symmetries and the 2020 review",
      paras: [
        "Tensor networks began as numerical tools, but much of Verstraete’s later work treats them as mathematical objects whose structure says something about the physics. That side of the field is summarised in “Matrix Product States and Projected Entangled Pair States: Concepts, Symmetries, and Theorems”, posted on 24 November 2020 by Ignacio Cirac, David Pérez-García, Norbert Schuch and Verstraete, and published in Reviews of Modern Physics 93, 045003.",
        "The review’s framing is that entanglement theory provides a new language for many-body physics, with qubits and entangled pairs as its building blocks and tensor networks as its grammar. Local tensors describe how entanglement is routed through a state. Their symmetries reflect the global entanglement pattern of the whole system, and so the tensors can act as order parameters for phases that have no local order parameter in the usual sense, such as topologically ordered phases.",
        "A central result covered in the review is the fundamental theorem of matrix product vectors. It says, roughly, that two MPS that describe the same state are related by a change of basis on the bonds, an invertible matrix inserted between every pair of neighbouring tensors and its inverse. This sounds technical, but it has a direct physical consequence. If a state has a symmetry, applying the symmetry to every site must leave the state unchanged, so the theorem forces the symmetry to act on the bonds in a specific way. Classifying the possible actions on the bonds classifies the symmetry-protected phases of one-dimensional systems.",
        "The same reasoning applies to topological order in two dimensions, where symmetries of PEPS tensors encode anyons and their braiding. The Simons biography mentions his work on the representation theory of tensor categories, and his recent Cambridge list includes papers on symmetry-enriched topological order in tensor networks, on dualities in one-dimensional lattice models and on perfect particle transmission through duality defects. These show the mathematical programme still under way.",
      ],
      table: {
        caption: "Selected papers by Frank Verstraete and co-authors, with arXiv posting dates and publication details as shown on the arXiv pages we opened",
        head: ["Posted", "Paper", "Co-authors", "Published"],
        rows: [
          ["6 Sep 2001", "Four qubits can be entangled in nine different ways", "Dehaene, De Moor, Verschelde", "Phys. Rev. A 65, 052112"],
          ["2 Jul 2004", "Renormalization algorithms for quantum-many body systems in two and higher dimensions", "Cirac", "arXiv cond-mat/0407066"],
          ["5 May 2005", "Matrix product states represent ground states faithfully", "Cirac", "Phys. Rev. B, DOI 10.1103/PhysRevB.73.094423"],
          ["11 Jan 2006", "Criticality, the area law, and the computational power of PEPS", "Wolf, Pérez-García, Cirac", "Phys. Rev. Lett. 96, 220601"],
          ["10 Mar 2008", "Quantum computation, quantum state engineering, and quantum phase transitions driven by dissipation", "Wolf, Cirac", "Nature Physics 5, 633–636 (2009)"],
          ["4 Mar 2011", "Time-dependent variational principle for quantum lattices", "Haegeman, Cirac, Osborne, Pižorn, Verschelde", "Phys. Rev. Lett. 107, 070601"],
          ["24 Nov 2020", "Matrix Product States and Projected Entangled Pair States: Concepts, Symmetries, and Theorems", "Cirac, Pérez-García, Schuch", "Rev. Mod. Phys. 93, 045003"],
        ],
      },
    },
    {
      heading: "Cambridge and the present: tensor networks beside quantum hardware",
      paras: [
        "Since 2022 Verstraete has been Leigh Trapnell Professor of Quantum Physics in the Department of Applied Mathematics and Theoretical Physics (DAMTP) at the University of Cambridge, where he belongs to the Centre for Quantum Information and Foundations. His Cambridge page lists his research interests as the role of entanglement in quantum computation and in interacting many-body systems, the theory and optimisation of tensor networks, and applications in condensed matter physics, quantum field theory, atomic physics, statistical physics and quantum computing. In the summer of 2023 he was a visiting scientist in the Simons Institute’s Summer Cluster on Quantum Computing.",
        "The 2026 entries on his Cambridge publication list give a picture of the current work. They include efficient preparation of the Gibbs state of the two-dimensional toric code using a duality to classical Ising chains; a global tensor network renormalization method for 2D quantum systems at thermal transitions; the renormalization group flow of a non-Hermitian five-state Potts model, published in Physical Review B 113, 205106; a paper connecting gauging and duality in one-dimensional lattice models, published in SciPost Physics 20, 113; and a set of Les Houches lecture notes on tensor networks.",
        "Tensor networks now play two roles next to quantum hardware. They are a classical simulation method that sets the bar a quantum device has to clear before it can be said to do something classically hard: if a circuit generates little entanglement, or entanglement with a simple structure, a tensor network can often reproduce its output. They are also a design language for quantum algorithms and codes, since many states that quantum computers are asked to prepare, from cluster states to topological code states, have exact tensor network descriptions. The Ghent group lists both quantum error correction built from tensor networks and quantum algorithms for many-body simulation among its topics.",
        "On the prospects for quantum computing, Verstraete was measured in the 2022 interview. He said that a real quantum computer requires fault tolerance, expressed doubt that the ion-trap and superconducting approaches would scale to a million qubits, and noted that the promise of a scalable machine within ten years had been repeated for decades. He described a quantum computer as a kind of universal laboratory for simulating quantum systems, with the clearest near-term impact in many-body physics. He also argued that simulation by itself does not produce understanding, and that theory is still needed to explain what simulations show.",
      ],
    },
    {
      heading: "What tensor networks do not do",
      paras: [
        "It is easy to overstate what this body of work shows, so its limits are worth setting out. First, tensor networks are efficient only for states whose entanglement is limited and structured. The 2005 faithfulness result applies to states with bounded or slowly growing block entropy. Random states, the states produced by long chaotic time evolution and the states in the middle of a deep random circuit carry entanglement that grows with volume, and for them an MPS or PEPS with small bond dimension is no better than the full state vector.",
        "Second, real-time dynamics remains hard. After a sudden change in a Hamiltonian, entanglement in a one-dimensional chain typically grows linearly in time, so the bond dimension needed grows exponentially in time. TDVP and other methods make the most of a given bond dimension, but they cannot remove this growth. Simulations of long-time dynamics therefore stop at a time set by available memory, and much current research looks for ways around this, for example by representing operators or mixed states instead of pure states.",
        "Third, two-dimensional calculations remain approximate and expensive. Exact contraction of a general PEPS is computationally hard, and the 2006 PEPS paper pointed out that some PEPS are rich enough to encode hard problems. Approximate contraction works well in many cases, but its errors are harder to control than those of one-dimensional MPS methods, and the Ghent group’s own research page describes robust PEPS optimisation as a major open problem.",
        "Fourth, the area law itself is proved in full only in one dimension for gapped systems. In two and three dimensions it is strongly supported but not proved in general, so the justification for PEPS rests partly on physical evidence rather than theorem.",
        "None of these limits undercuts the results. They mark where classical tensor network methods stop and where other approaches, including quantum simulators and eventually fault-tolerant quantum computers, would be needed. Mapping that boundary precisely is itself a large part of what the field, Verstraete’s own work included, is now about.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Projected entangled pair states (PEPS)",
      year: "2004",
      description:
        "With Ignacio Cirac he introduced PEPS, a tensor network for two and higher dimensions built from entangled pairs on the bonds of a lattice and a local projection at each site. The construction obeys an area law by design, avoiding the exponential bond dimension that a snake-shaped MPS would need in two dimensions. The same paper gave methods for ground states, finite temperature and time evolution of 2D spin systems.",
    },
    {
      title: "Why matrix product states work",
      year: "2005",
      description:
        "In “Matrix product states represent ground states faithfully” he and Cirac related the accuracy of MPS approximations to the number of spins and the entropy of blocks of spins. The result gave a theoretical reason for the accuracy of DMRG and justified its use even at critical points, where block entropy grows only logarithmically with size.",
    },
    {
      title: "Entanglement structure and criticality in PEPS",
      year: "2006",
      description:
        "With Wolf, Pérez-García and Cirac he showed that coherent versions of classical thermal states are PEPS and ground states of local quantum Hamiltonians. This mapped thermal fluctuations onto quantum ones and produced critical quantum states with power-law correlations but a strict area law for entanglement. The paper also noted that some PEPS can serve as resources for NP-hard problems.",
    },
    {
      title: "Quantum computation driven by dissipation",
      year: "2008",
      description:
        "With Michael M. Wolf and Cirac he showed that the steady state of a system with engineered local, time-independent dissipation can encode the result of any efficient quantum computation. The authors argued that the scheme is inherently robust and departs from some DiVincenzo criteria, and they proposed dissipative phase transitions that could be tested in optical lattices.",
    },
    {
      title: "Time-dependent variational principle for MPS",
      year: "2011",
      description:
        "With Jutho Haegeman and co-authors he applied the time-dependent variational principle to matrix product states of infinite chains. The method projects the Schrödinger equation onto the tangent space of the MPS manifold, has no Trotter error and preserves symmetries and conservation laws. It became the base of the Ghent group’s tangent-space methods for ground states, excitations and scattering.",
    },
    {
      title: "Classification of four-qubit entanglement",
      year: "2001",
      description:
        "With Dehaene, De Moor and Verschelde he showed that pure four-qubit states fall into nine families under stochastic local operations and classical communication. The paper also extended the concurrence and three-tangle to mixed four-qubit states and gave an optimal single-copy distillation protocol, an early example of his interest in the structure of entanglement.",
    },
  ],
  honors: [
    { year: "2018", name: "Francqui Prize, awarded for a tensor network framework for quantum states of matter" },
  ],
  publications: [
    { title: "Four qubits can be entangled in nine different ways (with J. Dehaene, B. De Moor, H. Verschelde)", year: "2001", venue: "Physical Review A 65, 052112", url: "https://arxiv.org/abs/quant-ph/0109033" },
    { title: "Renormalization algorithms for quantum-many body systems in two and higher dimensions (with J. I. Cirac)", year: "2004", venue: "arXiv cond-mat/0407066", url: "https://arxiv.org/abs/cond-mat/0407066" },
    { title: "Matrix product states represent ground states faithfully (with J. I. Cirac)", year: "2005", venue: "Physical Review B, DOI 10.1103/PhysRevB.73.094423", url: "https://arxiv.org/abs/cond-mat/0505140" },
    { title: "Criticality, the area law, and the computational power of PEPS (with M. M. Wolf, D. Pérez-García, J. I. Cirac)", year: "2006", venue: "Physical Review Letters 96, 220601", url: "https://arxiv.org/abs/quant-ph/0601075" },
    { title: "Quantum computation, quantum state engineering, and quantum phase transitions driven by dissipation (with M. M. Wolf, J. I. Cirac)", year: "2008", venue: "Nature Physics 5, 633–636 (2009)", url: "https://arxiv.org/abs/0803.1447" },
    { title: "Matrix Product States, Projected Entangled Pair States, and variational renormalization group methods for quantum spin systems (with J. I. Cirac, V. Murg)", year: "2009", venue: "Review article, DOI 10.1080/14789940801912366", url: "https://arxiv.org/abs/0907.2796" },
    { title: "Time-dependent variational principle for quantum lattices (J. Haegeman et al.)", year: "2011", venue: "Physical Review Letters 107, 070601", url: "https://arxiv.org/abs/1103.0936" },
    { title: "Matrix Product States and Projected Entangled Pair States: Concepts, Symmetries, and Theorems (with I. Cirac, D. Pérez-García, N. Schuch)", year: "2020", venue: "Reviews of Modern Physics 93, 045003", url: "https://arxiv.org/abs/2011.12127" },
  ],
  legacy: [
    "The most visible part of Verstraete’s legacy is a vocabulary. Terms such as bond dimension, PEPS, area law and tangent space are now standard in condensed matter theory, quantum chemistry, quantum information and parts of high-energy physics. Many of the ideas behind them were shared with others, notably Ignacio Cirac, Guifré Vidal and the DMRG community, but the PEPS construction and the quantum information account of why MPS work carry his name as a lead author.",
    "A second part is methodological. The 2004 PEPS paper, the review with Cirac and Murg and the 2011 TDVP paper gave researchers concrete algorithms, not just concepts. The Ghent group continues this with open-source libraries and with tangent-space methods for excitations and scattering, which turn tensor networks from tools for ground states into tools for spectroscopy-like questions.",
    "A third part is the use of tensor networks as mathematics. The 2020 review with Cirac, Pérez-García and Schuch, the work on symmetries and topological order, and the more recent papers on dualities and tensor categories treat the tensors as carriers of physical structure. This line of work has fed into the classification of quantum phases of matter and into the design of quantum error-correcting codes.",
    "For quantum computing in particular, his work sits on both sides of the question of advantage. Tensor networks are among the strongest classical methods for simulating quantum circuits and quantum materials, so they set the bar that hardware must clear. His 2008 paper on dissipative computation and his work on quantum simulation algorithms address what quantum devices could do once they clear it. The 2018 Francqui Prize jury summed up the reach of the framework by noting that it applies to many areas of quantum physics, naming high-temperature superconductors, topological phases and engineered quantum many-body systems.",
  ],
  misconceptions: [
    {
      myth: "Frank Verstraete invented matrix product states.",
      fact: "Matrix product states existed before his work, both in exactly solvable models and implicitly inside the DMRG method. His contributions were to explain from the quantum information side why they approximate ground states so well, to recast them in terms of entangled pairs and to extend the idea to two and more dimensions as PEPS.",
    },
    {
      myth: "Tensor networks can efficiently simulate any quantum computer.",
      fact: "They are efficient only when entanglement is limited and structured. Deep random circuits and long chaotic dynamics produce entanglement that grows with volume, and then a tensor network needs about as many numbers as the full state. The 2006 PEPS paper also noted that some PEPS are rich enough to encode NP-hard problems.",
    },
    {
      myth: "PEPS make two-dimensional problems as easy as one-dimensional ones.",
      fact: "PEPS store two-dimensional states efficiently, but contracting them to compute energies or correlations is hard in general and has to be approximated. The Ghent group’s own research page still calls robust PEPS optimisation a major open problem.",
    },
    {
      myth: "Dissipative quantum computing means quantum computers no longer need error correction.",
      fact: "The 2008 paper showed that engineered dissipation can encode a computation in a steady state and argued that this is inherently robust. It did not show that dissipation replaces fault tolerance in practice, and in 2022 Verstraete himself said that a real quantum computer needs fault tolerance.",
    },
  ],
  faq: [
    {
      q: "What is Frank Verstraete known for?",
      a: "He is known for his work on tensor networks, a way of describing quantum states of many particles with small, connected tensors whose bonds carry entanglement. With Ignacio Cirac he introduced projected entangled pair states (PEPS) in 2004 and showed in 2005 why matrix product states approximate one-dimensional ground states so accurately. He also co-authored a 2008 paper on quantum computation driven by dissipation and a 2011 paper on the time-dependent variational principle for matrix product states.",
    },
    {
      q: "Where does Frank Verstraete work?",
      a: "His University of Cambridge page lists him as Leigh Trapnell Professor of Quantum Physics at DAMTP from 2022, in the Centre for Quantum Information and Foundations, and as Professor of Theoretical Physics at Ghent University from 2012. Before that he was Professor of Physics at the University of Vienna from 2006 to 2019, a Research Scholar at Caltech’s Institute for Quantum Information from 2004 to 2006 and a Research Fellow at the Max Planck Institute for Quantum Optics from 2002 to 2004.",
    },
    {
      q: "What is a projected entangled pair state in simple terms?",
      a: "Imagine putting a maximally entangled pair of auxiliary particles on every bond of a lattice, so each site holds one half of every pair that touches it. At each site, a local map then squeezes those auxiliary particles down into the real physical spin. The result is a quantum state in which entanglement can reach a site only through its bonds. That built-in limit matches the area law obeyed by ground states of local Hamiltonians, which is why PEPS suit two-dimensional problems.",
    },
    {
      q: "What did the 2005 paper “Matrix product states represent ground states faithfully” show?",
      a: "Verstraete and Cirac related how well an MPS can approximate a ground state to the number of spins and the entanglement entropy of blocks of spins. When block entropy is bounded or grows slowly, a bond dimension that grows only polynomially is enough. This gave a theoretical justification for the accuracy of DMRG and for using it even at critical points, where block entropy grows logarithmically. It also studied which local reduced states can arise in translation-invariant systems.",
    },
    {
      q: "What is dissipative quantum computation?",
      a: "It is a model, proposed by Verstraete, Michael M. Wolf and Ignacio Cirac in a 2008 paper published in Nature Physics in 2009, in which a system coupled to an engineered environment relaxes to a steady state that encodes the result of a quantum computation. Because the answer is where the system ends up, the authors argued the scheme is inherently robust. They noted that it suits preparing ground states of frustration-free Hamiltonians, including PEPS and topologically ordered states.",
    },
    {
      q: "What prizes has Frank Verstraete received?",
      a: "The sources we opened document the 2018 Francqui Prize. The jury report, dated 16 April 2018, cited a self-consistent theoretical framework based on tensor networks that explains quantum states of matter, and the prize was presented by King Philippe on 12 June 2018. The Simons Institute biography also lists European Research Council Starting and Consolidator Grants and an Odysseus grant of 3.8 million euros, which are research grants rather than prizes.",
    },
    {
      q: "Does Frank Verstraete think quantum computers will soon outperform classical ones?",
      a: "In his January 2022 Caltech Heritage Project interview he said that a real quantum computer needs fault tolerance and expressed scepticism that ion-trap and superconducting approaches would scale to a million qubits. He noted that the ten-year timeline for scalable machines had been repeated for decades. He described a quantum computer as a universal laboratory for simulating quantum systems, with its most tangible near-term impact in many-body physics.",
    },
    {
      q: "How does tensor network research relate to quantum computing?",
      a: "In two ways. Tensor networks are a leading classical method for simulating quantum circuits and materials, so they test claims that a quantum device does something classically hard: low-entanglement circuits can often be reproduced. Tensor networks also describe many states that quantum computers aim to prepare, such as cluster states and topological code states, and they are used to build quantum error-correcting codes. The Ghent group lists both quantum error correction and quantum algorithms among its research topics.",
    },
  ],
  famousQuote: {
    text: "From my point of view, a quantum computer will only be there if you have a fault-tolerant quantum computer",
    source: "Interview with David Zierler for the Caltech Heritage Project, 10 January 2022",
  },
  related: [
    { label: "Matrix product state", href: "/dictionary/matrix-product-state" },
    { label: "Tensor network simulator", href: "/dictionary/tensor-network-simulator" },
    { label: "Entanglement entropy", href: "/dictionary/entanglement-entropy" },
    { label: "Ground state", href: "/dictionary/ground-state" },
    { label: "Quantum simulator", href: "/dictionary/quantum-simulator" },
    { label: "Lindblad master equation", href: "/dictionary/lindblad-master-equation" },
    { label: "Cluster state", href: "/dictionary/cluster-state" },
    { label: "Toric code", href: "/dictionary/toric-code" },
    { label: "GHZ and W states", href: "/learn/ghz-and-w-states" },
    { label: "Fault tolerance", href: "/dictionary/fault-tolerance" },
  ],
  relatedPeople: ["ignacio-cirac", "guifre-vidal", "john-preskill", "sergey-bravyi", "alexei-kitaev"],
  reviewed: "December 2026",
  sources: [
    { title: "University of Cambridge, Faculty of Mathematics: Frank Verstraete", url: "https://www.maths.cam.ac.uk/node/1575", note: "Checked the Leigh Trapnell Professorship at DAMTP from 2022, membership of the Centre for Quantum Information and Foundations, the career list (Ghent 2012–present, Vienna 2006–2019, Caltech IQI 2004–2006, MPQ 2002–2004) and stated research interests." },
    { title: "University of Cambridge: Frank Verstraete publication list (page 2)", url: "https://www.maths.cam.ac.uk/person/fv285?page=1", note: "Checked the 2026 publications on toric code Gibbs states, global tensor network renormalization, the non-Hermitian five-state Potts model (Phys. Rev. B 113, 205106), gauging and duality (SciPost Physics 20, 113), gauge-covariant PEPS and the Les Houches lecture notes." },
    { title: "Simons Institute for the Theory of Computing: Frank Verstraete", url: "https://simons.berkeley.edu/people/frank-verstraete", note: "Checked PhD at Leuven, postdocs with Cirac and Preskill, leadership of the Vienna group 2006–2019, founding of the Ghent Quantum Group in 2012, the 2014 and 2023 Simons Institute visits, ERC and Odysseus grants, and the research areas the biography credits to him." },
    { title: "Caltech Heritage Project: interview with Frank Verstraete (10 January 2022)", url: "https://heritageproject.caltech.edu/interviews/frank-verstraete", note: "Oral history by David Zierler. Checked his engineering background, his adviser’s suggestion around 1998–1999 to study quantum information, the Munich and Caltech postdocs, office sharing with Vidal, colleagues named, and his views on fault tolerance, scaling and tensor networks, including the two quotes used." },
    { title: "Francqui Foundation: 2018 jury report, Frank Verstraete", url: "https://www.francquifoundation.be/2018-jury-frank-verstraete/", note: "Checked the 2018 Francqui Prize, the jury report date of 16 April 2018, the ceremony with King Philippe on 12 June 2018 and the citation’s wording on a tensor network framework and its applications." },
    { title: "KU Leuven doctoral thesis: A Study of Entanglement in Quantum Information Theory (via CORE)", url: "https://core.ac.uk/download/188621158.pdf", note: "Checked the thesis title, the degree (doctorate in applied sciences), the Department of Electrical Engineering at KU Leuven, the year 2002, the promoters B. De Moor and H. Verschelde, and the chapter structure." },
    { title: "Ghent University Quantum Group: research", url: "https://quantumghent.github.io/research", note: "Checked the group’s research topics, the MPS, PEPS, TDVP, VUMPS and tangent-space methods it develops, its Julia and Matlab libraries, the planned rubidium-87 BEC lab and the statement that robust PEPS optimisation is a major open problem." },
    { title: "arXiv: Four qubits can be entangled in nine different ways", url: "https://arxiv.org/abs/quant-ph/0109033", note: "Checked authors, submission date 6 September 2001, DOI for Physical Review A 65, 052112, and the abstract’s claims on nine SLOCC families, generalised concurrence and three-tangle, and optimal single-copy distillation." },
    { title: "arXiv: Renormalization algorithms for quantum-many body systems in two and higher dimensions", url: "https://arxiv.org/abs/cond-mat/0407066", note: "Checked authors (Verstraete, Cirac), submission date 2 July 2004, and the abstract’s introduction of PEPS with algorithms for correlations, ground states, finite temperature and time evolution." },
    { title: "arXiv: Matrix product states represent ground states faithfully", url: "https://arxiv.org/abs/cond-mat/0505140", note: "Checked authors, submission date 5 May 2005, DOI 10.1103/PhysRevB.73.094423, and the abstract’s link between approximation quality, system size and block entropy, including the quoted phrase on renormalization group accuracy." },
    { title: "arXiv: Criticality, the area law, and the computational power of PEPS", url: "https://arxiv.org/abs/quant-ph/0601075", note: "Checked authors, submission date 11 January 2006, Physical Review Letters 96, 220601, and the abstract’s claims on the PEPS hierarchy, the classical-to-quantum mapping, critical states with a strict area law and NP-hard resources." },
    { title: "arXiv: Quantum computation, quantum state engineering, and quantum phase transitions driven by dissipation", url: "https://arxiv.org/abs/0803.1447", note: "Checked authors (Verstraete, Wolf, Cirac), submission date 10 March 2008, Nature Physics 5, 633–636 (2009), and the abstract’s claims on steady-state computation, robustness, DiVincenzo criteria, frustration-free ground states and dissipative phase transitions." },
    { title: "arXiv: Matrix Product States, Projected Entangled Pair States, and variational renormalization group methods for quantum spin systems", url: "https://arxiv.org/abs/0907.2796", note: "Checked authors (Verstraete, Cirac, Murg), arXiv posting date 16 July 2009 and the journal DOI 10.1080/14789940801912366; the page does not name the journal." },
    { title: "arXiv: Time-dependent variational principle for quantum lattices", url: "https://arxiv.org/abs/1103.0936", note: "Checked the six authors, submission date 4 March 2011, DOI for Physical Review Letters 107, 070601, and the abstract’s claims on infinite chains, no Trotter error, preserved symmetries and low cost." },
    { title: "arXiv: Matrix Product States and Projected Entangled Pair States: Concepts, Symmetries, and Theorems", url: "https://arxiv.org/abs/2011.12127", note: "Checked authors, submission date 24 November 2020, DOI for Reviews of Modern Physics 93, 045003, and the abstract’s framing of tensors as non-local order parameters, topological order and the fundamental theorem of matrix product vectors." },
  ],
};
