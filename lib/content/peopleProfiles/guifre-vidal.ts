import type { Person } from "../people";

export const person: Person = {
  slug: "guifre-vidal",
  name: "Guifré Vidal",
  nationality: "Australian (naturalised, as he said in a 2022 Caltech oral history; other citizenship not stated in our sources)",
  field: "Theoretical physics: quantum information, entanglement theory and tensor network methods for quantum many-body systems",
  affiliations: [
    "University of Barcelona",
    "University of Innsbruck",
    "California Institute of Technology (Institute for Quantum Information)",
    "University of Queensland",
    "Perimeter Institute for Theoretical Physics",
    "X, the Moonshot Factory (Alphabet)",
    "Google Quantum AI",
  ],
  era: "modern",
  shortBio:
    "Theoretical physicist who measured entanglement in mixed states, linked it to classical simulation cost, and created the TEBD algorithm and the MERA tensor network.",
  whyTheyMatter:
    "Vidal turned a slogan into a working rule: the hard part of simulating a quantum system is its entanglement, and if the entanglement is small an ordinary computer can keep up. His 2003 papers made that precise for quantum circuits and for one-dimensional spin chains, and the algorithm that came out of them, time-evolving block decimation, became a standard tool for simulating quantum dynamics. He then asked what to do when entanglement grows with size, as it does at a critical point, and answered with entanglement renormalization and the MERA network. Earlier he co-defined the negativity, an entanglement measure that can be computed for any mixed state. Anyone who uses a tensor network simulator, or asks whether a quantum device is doing something classically hard, is working on ground he helped map.",
  life: [
    { year: "1996", event: "Completes a BSc in physics at the University of Barcelona and begins doctoral work there under Rolf Tarrach, a high-energy physicist who steered him towards quantum computing." },
    { year: "1999", event: "Receives his PhD in physics from the University of Barcelona." },
    { year: "1999–2001", event: "Postdoctoral researcher with Ignacio Cirac at the University of Innsbruck, holding a Marie Curie Postdoctoral Fellowship from the European Union." },
    { year: "2001", event: "On 22 February posts “A computable measure of entanglement” with Reinhard F. Werner, introducing the negativity. Moves to Caltech’s Institute for Quantum Information to work with John Preskill." },
    { year: "2002", event: "On 13 November posts “Entanglement in quantum critical phenomena” with José Ignacio Latorre, Enrique Rico and Alexei Kitaev." },
    { year: "2003", event: "On 15 January posts “Efficient classical simulation of slightly entangled quantum computations” (Physical Review Letters 91, 147902). On 14 October posts the spin-chain simulation paper that introduced the method now called TEBD." },
    { year: "2003–2005", event: "Sherman Fairchild Postdoctoral Fellow at Caltech." },
    { year: "2005", event: "On 8 December posts “Entanglement renormalization”, the paper that introduced the multi-scale entanglement renormalization ansatz (MERA)." },
    { year: "2006", event: "Posts the infinite-chain version of his simulation method (iTEBD) in May and, with a University of Queensland address, a full account of MERA in October. Begins an Australian Research Council Federation Fellowship, held until 2011." },
    { year: "2010–2011", event: "Distinguished Research Chair at the Perimeter Institute for Theoretical Physics in Canada." },
    { year: "2011", event: "Joins the Perimeter Institute as a senior faculty member." },
    { year: "2015", event: "Speaks on tensor network renormalization at the inaugural symposium of Caltech’s Walter Burke Institute for Theoretical Physics, 23–24 February." },
    { year: "2019", event: "In September leaves academia to join X, the Moonshot Factory, at Alphabet, where he later held the title Senior Staff Research Scientist." },
    { year: "2022", event: "Appointed ICFO Distinguished Invited Professor (announced 28 January). Posts the TPU density functional theory paper on 2 February, and moves to Google Quantum AI, a move he said in January was planned for the end of February." },
  ],
  story: [
    {
      heading: "Barcelona: a suggestion from a particle physicist",
      paras: [
        "Guifré Vidal Bonafont studied physics at the University of Barcelona, completing his BSc in 1996 and his PhD in 1999. His doctoral adviser was Rolf Tarrach, whose own background was in high-energy physics. In a January 2022 oral history recorded for the Caltech Heritage Project, Vidal recalled that it was Tarrach who pointed him towards quantum computing. In the mid 1990s that was an unusual choice for a PhD student. Shor’s factoring algorithm had appeared in 1994 and quantum error correction a year or two later, but the field had few dedicated groups, few textbooks and no working machines worth the name.",
        "His thesis years overlapped with the period when quantum information theory was working out its basic vocabulary. What counts as entanglement? When can one entangled state be turned into another using only local operations and ordinary communication? How much entanglement does a mixed, noisy state really contain? These questions did not need a laboratory. They needed linear algebra, probability and a willingness to define things carefully. That is a fair description of the style that runs through most of Vidal’s later work: take a quantity that people talk about loosely, such as entanglement, and turn it into something that can be computed and used to make a prediction.",
        "One small point about the name. In Catalan and Spanish usage people carry two surnames, and the ICFO announcement in 2022 gives his full name as Guifré Vidal Bonafont. His papers are signed G. Vidal or Guifre Vidal, and that is how he is cited throughout the literature. This profile uses Guifré Vidal, with the accent, as the CIFAR and ICFO pages do.",
      ],
    },
    {
      heading: "Innsbruck and Caltech: two postdocs, two styles",
      paras: [
        "After the PhD, Vidal moved to the University of Innsbruck from 1999 to 2001 to work with Ignacio Cirac, supported by a Marie Curie Postdoctoral Fellowship from the European Union. He said in the Caltech interview that Cirac offered him the position after his doctorate. Innsbruck at the time was a centre of what might be called physical quantum information: schemes for trapped ions, cold atoms and quantum networks, designed by theorists who knew exactly what experimental groups could do.",
        "In 2001 he moved to the Institute for Quantum Information (IQI) at Caltech, led by John Preskill, where he stayed until 2005. From 2003 to 2005 he held a Sherman Fairchild Postdoctoral Fellowship there. The IQI was built to bring computer scientists and physicists into the same rooms, and it was a natural place to ask questions about how hard quantum systems are to simulate. Vidal told the interviewer that when he asked Preskill what he ought to be working on, Preskill’s answer was simply “What you’re doing.”",
        "Looking back in 2022, Vidal named three contributions from his Caltech years that he valued most. One was work on the entanglement structure of quantum phase transitions. Another was a technique for simulating time evolution with matrix product states. The third, and his favourite, was the multi-scale entanglement renormalization ansatz, which he described as a modern reformulation of the renormalization group. All three are explained in later sections.",
        "He also explained his motive for turning towards simulation. He did not think large, useful quantum computers were close. Rather than wait, he wanted to use what quantum information theory had learned about entanglement to answer questions that other fields, especially condensed matter physics, were already asking. In his words, he preferred that to writing yet another chapter of an increasingly elaborate series of thought experiments about Alice and Bob. That choice is why his name is better known today among people who simulate spin chains and materials than among people who design cryptographic protocols.",
        "The collaborators named on his papers from this period include Reinhard F. Werner, José Ignacio Latorre, Enrique Rico and Alexei Kitaev. In the 2022 interview he also credited Frank Verstraete and others with the joint understanding of ground-state entanglement that made the time-evolution methods possible.",
      ],
    },
    {
      heading: "Measuring entanglement in noisy states: the negativity",
      paras: [
        "For a pure state of two systems, entanglement is easy to quantify. Write the state in its Schmidt form, read off the probabilities, and compute their entropy. For a mixed state, the kind every real experiment produces, it is much harder. A mixed state can be written as a blend of pure states in infinitely many ways, and most proposed entanglement measures in 2000 required an optimisation over all of them. Some, like the entanglement of formation, could be computed only for two qubits or for special families of states.",
        "In February 2001 Vidal and Reinhard F. Werner posted a paper with a deliberately plain title: “A computable measure of entanglement”. It appeared in Physical Review A volume 65. The quantity they studied, the negativity, rests on a test found a few years earlier by Asher Peres. Take the density matrix of two systems, A and B, and apply the transpose to the B part only. This operation is called the partial transpose. For any unentangled state the result is still a valid density matrix, so all its eigenvalues are zero or positive. If an eigenvalue comes out negative, the state must be entangled.",
        "Vidal and Werner turned the yes or no test into a number. The negativity is the total size of the negative eigenvalues of the partially transposed matrix. Its logarithmic version, usually written E_N, is the base-2 logarithm of the trace norm of that matrix. Their key results were that this number can be computed efficiently for any mixed state of any bipartite system, that it does not increase under local operations and classical communication (the property that makes a quantity a sensible entanglement monotone), and that it gives upper bounds on how much entanglement can be distilled from a state and on how well the state can be used for teleportation.",
        "The limitation is also important. The negativity is zero for some entangled states, the so-called bound entangled states whose partial transpose has no negative eigenvalues. So zero negativity does not prove a state is unentangled. In practice the measure became popular because it is cheap: one matrix operation and one eigenvalue computation, with no optimisation. It is now one of the standard quantities reported in studies of entanglement in many-body systems, open systems and field theories.",
      ],
      worked: {
        title: "Negativity of a noisy Bell pair",
        steps: [
          "Mix the Bell state |Φ+⟩ = (|00⟩ + |11⟩)/√2 with white noise: ρ = p |Φ+⟩⟨Φ+| + (1 − p) I/4, where I/4 is the maximally mixed state of two qubits. Take p = 0.8.",
          "The partial transpose of |Φ+⟩⟨Φ+| equals half the swap operator, whose eigenvalues are +1/2 (three times) and −1/2 (once). The partial transpose of I/4 is still I/4.",
          "So the partially transposed ρ has eigenvalues p/2 + (1 − p)/4 = (1 + p)/4 three times, and −p/2 + (1 − p)/4 = (1 − 3p)/4 once. With p = 0.8 these are 0.45, 0.45, 0.45 and −0.35.",
          "The negative eigenvalue appears whenever 1 − 3p < 0, that is for p > 1/3. This mixture is entangled exactly in that range, a known result for two qubits.",
          "Trace norm = sum of absolute values = 3 × 0.45 + 0.35 = 1.70. Negativity N = (1.70 − 1)/2 = 0.35, which equals the size of the negative eigenvalue.",
          "Logarithmic negativity E_N = log₂(1.70) ≈ 0.766. For a pure Bell pair (p = 1) the trace norm is 2 and E_N = 1, one full unit of entanglement. At p = 1/3 the trace norm is 1 and E_N = 0.",
        ],
      },
    },
    {
      heading: "Entanglement at a quantum critical point",
      paras: [
        "A quantum phase transition happens at zero temperature when a parameter in the Hamiltonian, such as a magnetic field, is tuned through a critical value. At that point the ground state develops correlations at all length scales. Thermal fluctuations play no role, so the long-range correlations must be carried by the structure of the ground state itself. In November 2002 Vidal, José Ignacio Latorre, Enrique Rico and Alexei Kitaev posted “Entanglement in quantum critical phenomena”, later published in Physical Review Letters volume 90, which asked how much entanglement that structure contains.",
        "Their measure was simple. Take a block of L neighbouring spins in a long chain, trace out everything else, and compute the von Neumann entropy of the block’s reduced density matrix. This number measures how entangled the block is with the rest of the chain. For a chain away from criticality, the entropy rises with L and then levels off: only spins near the two edges of the block are strongly entangled with the outside. At a critical point the authors found that the entropy keeps growing, logarithmically in L, and that the coefficient in front of the logarithm is set by the central charge, a number that labels the conformal field theory describing the transition.",
        "That result connected two vocabularies. Condensed matter physicists already classified critical points by their central charge. Quantum information theorists now had a way to read the same number off an entanglement entropy. The paper also used the result to explain something practitioners had noticed: the density matrix renormalization group (DMRG), the leading numerical method for one-dimensional chains, struggles near criticality. The reason, in this language, is that DMRG stores states with a fixed amount of entanglement across each cut, while a critical ground state needs an amount that grows with the size of the block.",
        "This observation fed directly into the next two pieces of Vidal’s work. If entanglement is what makes simulation hard, then simulation methods should be organised around entanglement. And if critical states have entanglement that grows logarithmically, a method that can handle a logarithm, rather than a constant, would be needed. MERA, described below, was designed for exactly that.",
      ],
      worked: {
        title: "How much entanglement must a simulator carry at criticality?",
        steps: [
          "For a critical chain with central charge c, the block entropy grows as S(L) ≈ (c/3) log₂ L plus a constant (in bits, for a block inside a long chain). The transverse-field Ising chain has c = 1/2, so S(L) ≈ (1/6) log₂ L.",
          "For L = 1,024 = 2¹⁰: S ≈ 10/6 ≈ 1.67 bits. For L = 16,384 = 2¹⁴: S ≈ 14/6 ≈ 2.33 bits.",
          "A matrix product state with bond dimension χ can carry at most log₂ χ bits of entanglement across any cut. So it needs χ ≥ 2^S.",
          "For L = 1,024 that lower bound is 2^1.67 ≈ 3.2. For L = 16,384 it is 2^2.33 ≈ 5.0. The bound grows as L^(1/6): slowly, but without limit.",
          "For a chain with c = 1, such as the spin-1/2 Heisenberg chain, the bound becomes L^(1/3): about 10 for L = 1,024. These are only lower bounds from entropy; accurate simulations need χ well above them.",
          "The lesson: away from criticality χ can stay fixed as the chain grows; at criticality it must grow with L. That is the gap MERA was built to close.",
        ],
      },
    },
    {
      heading: "When can a classical computer keep up with a quantum one?",
      paras: [
        "In January 2003 Vidal posted a single-author paper, “Efficient classical simulation of slightly entangled quantum computations”, published later that year in Physical Review Letters volume 91. The question was basic to the whole field. Quantum computers are supposed to be powerful because an n-qubit state needs 2ⁿ complex amplitudes to describe in general. But plenty of quantum states, such as a register of qubits that are not entangled with each other, need only a handful of numbers. Where exactly is the line?",
        "Vidal’s answer was to measure entanglement across every cut of the register. Line the qubits up from 1 to n. For each place you could cut the line in two, write the state in Schmidt form across that cut and count how many terms appear, the Schmidt rank. Call the largest such count χ. Vidal showed that a pure state can then be stored with a number of parameters that grows linearly in n and polynomially in χ, and that one- and two-qubit gates can be applied to that stored form with a cost of the same kind. The abstract summarises it: the resources grow linearly in n and exponentially in the entanglement.",
        "The consequence is a clean statement about speed-ups. If a pure-state quantum computation never builds up more than a small amount of entanglement across any cut, a classical computer can follow it step by step at modest cost. So any exponential quantum speed-up for a pure-state computation must involve entanglement that grows with the size of the problem. The paper also gave a lower bound on how fast that growth must be.",
        "The result does not say that entanglement alone produces a speed-up. Highly entangled states can still be easy to simulate by other means, as stabilizer circuits show. It is a necessary condition, not a sufficient one. It also does not say that low-entanglement circuits are useless; they simply cannot be the source of an exponential advantage. What it gave the field was a quantitative bridge between an information-theoretic quantity and a computational cost, and a data structure for exploiting it.",
      ],
      worked: {
        title: "Schmidt rank and entanglement entropy for two qubits",
        steps: [
          "Take the state |ψ⟩ = √0.9 |00⟩ + √0.1 |11⟩. It is already in Schmidt form across the cut between the two qubits, with Schmidt coefficients √0.9 and √0.1.",
          "The Schmidt rank is 2, so this cut needs χ = 2. An unentangled state such as |00⟩ would have χ = 1.",
          "The entanglement entropy is S = −0.9 log₂ 0.9 − 0.1 log₂ 0.1 = 0.137 + 0.332 = 0.469 bits. A Bell pair, with both weights 0.5, has S = 1 bit.",
          "Truncating to χ = 1 means keeping only the larger term and renormalising, giving |00⟩. The discarded weight is 0.1, the square of the dropped Schmidt coefficient. The overlap of the truncated state with the original is √0.9 ≈ 0.949, so the fidelity is 0.9.",
          "This is the trade at the heart of Vidal’s methods: drop the smallest Schmidt coefficients at each cut, keep track of the discarded weight, and you get a smaller description whose error you can measure.",
        ],
      },
    },
    {
      heading: "TEBD: simulating a spin chain one gate at a time",
      paras: [
        "The 2003 circuit result had an obvious physical application. A chain of interacting spins with only nearest-neighbour couplings evolves in time under a Hamiltonian that is a sum of local terms. In October 2003, while at Caltech, Vidal posted “Efficient simulation of one-dimensional quantum many-body systems”, published in Physical Review Letters volume 93. It described the algorithm that later became known as time-evolving block decimation, or TEBD.",
        "The recipe has three ingredients. First, store the state of n sites as a chain of small tensors, one per site, with Schmidt coefficients sitting on each bond between neighbours. This is a matrix product state with bond dimension χ, and it needs about n d χ² numbers, where d is the number of states per site (2 for a qubit). Second, split the Hamiltonian into two groups: terms on even bonds and terms on odd bonds. Terms within each group act on different pairs of sites, so they commute and can be applied at the same time. A Suzuki–Trotter decomposition then approximates the evolution over a small time step δ as a product of layers of two-site gates, alternating even and odd. Third, after each two-site gate, merge the two affected tensors, apply the gate, split them again with a singular value decomposition, and keep only the χ largest Schmidt coefficients.",
        "The truncation in the third step is where approximation enters, and it is controlled: the weight of the discarded coefficients tells you how much accuracy was lost. Increase χ and the error falls, at a higher cost. Shrink the time step and the Trotter error falls, at the cost of more steps. Both errors can be monitored during a run.",
        "Vidal’s numerical tests indicated that the method could compute time-dependent properties of low-energy dynamics efficiently in a wide class of regular one-dimensional systems. Low-energy states of local one-dimensional Hamiltonians tend to have limited entanglement, which is why the method works in practice. Quantities such as time-dependent correlation functions and dynamic structure factors, which can be compared with neutron-scattering experiments, are natural targets.",
        "In the 2022 interview Vidal put the work in context. Steven White’s DMRG had handled ground states of one-dimensional chains for more than a decade before him. Understanding the entanglement structure of those ground states, work he credited to Frank Verstraete and others as well as himself, is what allowed DMRG-style methods to be extended to time evolution. Closely related time-dependent DMRG algorithms appeared shortly afterwards in other groups.",
      ],
      worked: {
        title: "Cost of one TEBD step on a 100-qubit chain",
        steps: [
          "Chain: n = 100 qubits (d = 2), bond dimension χ = 256.",
          "Memory for the matrix product state: about n × d × χ² = 100 × 2 × 65,536 = 13,107,200 complex numbers. At 16 bytes each that is about 210 MB.",
          "Memory for the full state vector: 2¹⁰⁰ ≈ 1.27 × 10³⁰ complex numbers, about 2 × 10³¹ bytes. No computer can hold this.",
          "Each two-site gate needs a singular value decomposition of a matrix of size dχ × dχ = 512 × 512. That costs on the order of (dχ)³ = 512³ ≈ 1.3 × 10⁸ arithmetic operations.",
          "One first-order Trotter step applies one gate to each of the 99 bonds, so about 99 × 1.3 × 10⁸ ≈ 1.3 × 10¹⁰ operations. A run of 1,000 steps (for example total time T = 10 with δ = 0.01) is about 1.3 × 10¹³ operations: minutes to hours on a workstation.",
          "Doubling χ to 512 multiplies memory by 4 and the per-gate cost by 8. That cubic growth, together with entanglement that grows over time, is the practical ceiling on TEBD runs.",
        ],
      },
      table: {
        caption: "Memory to store an n-qubit state: full state vector versus matrix product state (16 bytes per complex number; MPS size taken as n × 2 × χ²)",
        head: ["Qubits n", "Full state vector", "MPS, χ = 32", "MPS, χ = 256", "MPS, χ = 1,024"],
        rows: [
          ["30", "2³⁰ ≈ 1.07 × 10⁹ numbers, about 17 GB", "61,440 numbers, about 1 MB", "3.9 million numbers, about 63 MB", "62.9 million numbers, about 1.0 GB"],
          ["50", "2⁵⁰ ≈ 1.13 × 10¹⁵ numbers, about 18 PB", "102,400 numbers, about 1.6 MB", "6.6 million numbers, about 105 MB", "105 million numbers, about 1.7 GB"],
          ["100", "2¹⁰⁰ ≈ 1.27 × 10³⁰ numbers, about 2 × 10³¹ bytes", "204,800 numbers, about 3.3 MB", "13.1 million numbers, about 210 MB", "210 million numbers, about 3.4 GB"],
        ],
      },
    },
    {
      heading: "Infinite chains and the limits of the method",
      paras: [
        "In May 2006 Vidal posted “Classical simulation of infinite-size quantum lattice systems in one spatial dimension”, published in Physical Review Letters volume 98. Many questions in condensed matter physics concern the bulk of a material, where edges should not matter. A finite chain always has edges, and removing their effects needs long chains and careful extrapolation. The new paper used translation invariance instead: if every site is equivalent, the state can be described by a small repeating unit of tensors, and the simulation can be done directly in the limit of an infinite chain. The method, usually called iTEBD, handles both ground states (by evolving in imaginary time, which suppresses excited states) and real-time evolution.",
        "It is just as important to be clear about what these methods do not do. TEBD and its relatives are efficient only while the entanglement across every cut stays bounded. Several common situations break that assumption. After a sudden change of the Hamiltonian, a so-called quench, entanglement in a one-dimensional chain typically grows linearly in time, so the χ needed grows exponentially in time and simulations stop after a finite window. Critical ground states need χ to grow with system size, as the worked example above showed. And in two dimensions, even a ground state obeying an area law has entanglement across a cut that grows with the length of the cut, which a one-dimensional chain of tensors handles badly.",
        "These limits are not failures of the papers. They are the same statement as the main result, read in the other direction: cost follows entanglement. Much of the later work in the field, including Vidal’s own MERA and the two-dimensional networks developed by Verstraete, Cirac and others, can be read as an effort to find network shapes whose built-in entanglement matches the physics of a wider class of states.",
      ],
    },
    {
      heading: "Renormalization without throwing away the wrong things",
      paras: [
        "The renormalization group is one of the central ideas of twentieth-century physics. It explains why systems with very different microscopic details can behave identically near a critical point. The real-space version is easy to picture: group neighbouring sites into blocks, replace each block with a single effective site, and repeat. After each step the lattice looks coarser, and one watches how the effective description changes.",
        "For quantum systems this picture runs into trouble. A block of spins has a Hilbert space whose dimension grows exponentially with the block size, so one must keep only a few states per block. The natural choice is to keep the states that matter most for the block’s reduced density matrix. But the block is entangled with its neighbours across its boundary, and each round of blocking adds to the entanglement that must be carried. At a critical point the number of states one needs keeps growing with each step, so the truncation either fails or becomes expensive.",
        "Vidal’s December 2005 paper, “Entanglement renormalization”, later published in Physical Review Letters volume 99, proposed a fix. Before blocking, apply small unitary operations across the boundaries between neighbouring blocks to remove short-range entanglement. He called these operations disentanglers. Only then group the sites and truncate. Because the short-range entanglement has been removed first, much less needs to be kept.",
        "The numbers in the paper made the case. Working with the transverse-field Ising chain at its critical point, he reached blocks of 2¹⁴ = 16,384 spins. With disentanglers, an effective site of dimension 8 was enough to keep the truncation error below 5 × 10⁻⁷ at every step. Without them, he estimated that the same accuracy would need a dimension of roughly 500 to 1,000 for the largest blocks. The block entropy followed the expected critical law, approximately (1/6) log₂ L. The paper’s abstract describes the cost as growing only logarithmically with system size, which is what allows tens of thousands of spins to be treated almost exactly.",
        "The paper also drew a physical picture. Entanglement in a ground state is organised in layers, one per length scale, and at a critical point each length scale contributes about the same amount to a block’s entanglement with its surroundings. The logarithmic growth of the critical block entropy is just the count of those layers.",
      ],
    },
    {
      heading: "MERA: a network shaped like the physics",
      paras: [
        "In October 2006 Vidal posted “A class of quantum many-body states that can be efficiently simulated”, which set out the multi-scale entanglement renormalization ansatz, or MERA, as a tensor network in its own right. Read from the bottom up, a MERA is the renormalization procedure of the previous section. Read from the top down, it is a quantum circuit that builds a many-body state out of a few qubits by adding detail at successively smaller length scales.",
        "The network has two kinds of tensors. Disentanglers are unitary and act across the boundaries between pairs of sites, removing short-range entanglement. Isometries merge two neighbouring sites into one, halving the number of sites per layer. For a chain of N sites the layers repeat about log₂ N times, so the network is a circuit of logarithmic depth with 2N − 1 tensors in the version analysed in the paper, each described by at most χ⁴ numbers.",
        "Two properties make MERA useful. The first is entanglement. Count how many wires of the network must be cut to separate a block of l sites from the rest: because each layer contributes a bounded number of cut wires and there are about log l layers that matter, the block entropy can grow as log l. That is exactly the critical scaling that a matrix product state cannot match with fixed χ. The second is cost. To compute an expectation value of a local operator, only a narrow region of the network matters, called its causal cone. In one dimension that cone contains at most a small fixed number of wires per layer, so the work grows only with the number of layers, that is, logarithmically in N, times a power of χ.",
        "MERA also reproduces the power-law decay of correlations seen at critical points, and its layered structure gives a direct way to extract scaling dimensions, the numbers that characterise a critical point. In two and more dimensions, MERA can carry entanglement that grows with the boundary of a region, matching the area law.",
        "The cost is the price of the extra structure. The power of χ that appears in MERA algorithms is much higher than for matrix product states, so the bond dimensions that can be used in practice are smaller. Optimising the disentanglers and isometries is also harder than optimising an MPS. MERA is a precise tool for critical and scale-invariant systems rather than a universal replacement.",
      ],
      worked: {
        title: "Counting a MERA for the 16,384-spin chain",
        steps: [
          "Chain length N = 16,384 = 2¹⁴. Each layer of isometries halves the number of sites, so after 14 layers one site remains.",
          "Tensor count in the binary MERA described in the 2006 paper: 2N − 1 = 2 × 16,384 − 1 = 32,767.",
          "With χ = 8 (the effective dimension Vidal found sufficient for the critical Ising chain), each tensor has at most χ⁴ = 4,096 numbers. Upper bound on storage: 32,767 × 4,096 ≈ 1.34 × 10⁸ numbers, about 2.1 GB at 16 bytes each.",
          "If the state is translation invariant and scale invariant, the same disentangler and isometry can be reused in every position and every layer, so only a handful of distinct tensors must be stored: a few times 4,096 numbers.",
          "Cost of a local expectation value: only the causal cone matters, which touches a fixed number of tensors in each of the 14 layers. Doubling N to 32,768 adds one layer, not double the work.",
        ],
      },
    },
    {
      heading: "Queensland: building a group",
      paras: [
        "By 2006 Vidal’s papers list the School of Physical Sciences at the University of Queensland in Brisbane as his address; the revised version of the entanglement renormalization paper gives both Queensland and the Caltech IQI. From 2006 to 2011 he held a Federation Fellowship from the Australian Research Council.",
        "In the Caltech interview he described his Australian years warmly. He built a research group, hiring PhD students and postdoctoral researchers, and enjoyed both living and working there. He also said that he became an Australian citizen, which is the only statement about nationality that appears in the sources we opened. We have not inferred any other citizenship from his place of study.",
        "The Queensland period is when the two papers on infinite chains and on MERA as a network were posted. It is also when tensor networks moved from a handful of groups to a broad research area. Matrix product states had become the language for one-dimensional problems; projected entangled-pair states, developed by Verstraete and Cirac, offered a two-dimensional analogue; MERA offered a way to handle criticality and scale invariance. Much of the period’s work, by Vidal and many others, went into turning those ideas into algorithms that could be run for real models: optimisation methods for MERA tensors, ways of extracting critical data from them, and extensions to fermions and to two dimensions.",
        "We do not list his Queensland students or postdocs by name, because our sources do not. Glen Evenbly, named as a collaborator on Vidal’s 2015 Caltech talk slides, is one co-author who appears in the opened sources.",
      ],
    },
    {
      heading: "Perimeter Institute: tensor networks as a research programme",
      paras: [
        "Vidal held a Distinguished Research Chair at the Perimeter Institute for Theoretical Physics, in Waterloo, Canada, in 2010–2011, and joined it as a senior faculty member in 2011. In the 2022 interview he said the move offered better connections to researchers in North America, which mattered in the years before the pandemic made remote collaboration routine, and he described Perimeter as a leading centre for theoretical physics.",
        "At Perimeter he led an institute initiative on tensor networks, planned to run for five years. According to Perimeter’s announcement, the initiative would bring Distinguished Visiting Research Chairs and Visiting Fellows to the institute, hire several postdoctoral researchers in the area, and run regular workshops and summer schools. The announcement named Bianca Dittrich, Zheng-Cheng Gu and Roger Melko as other researchers involved, and quoted Vidal: “Tensor networks are a new language for describing the behaviour of quantum many-body systems.” The mix of names says something about where the methods had spread: Dittrich works on quantum gravity, Gu on topological phases, Melko on numerical many-body physics and machine learning.",
        "He was also a principal investigator in the Simons Collaboration on the Many Electron Problem, a project funded by the Simons Foundation that brought together groups working on numerical methods for strongly interacting electrons.",
        "His research in this period included tensor network renormalization (TNR), the subject of his February 2015 talk at the inaugural symposium of Caltech’s Walter Burke Institute for Theoretical Physics. TNR applies the lesson of entanglement renormalization to classical statistical models and to path integrals: when coarse-graining a network, remove short-range correlations before truncating, or they accumulate and spoil the flow towards the right fixed point. The talk slides credit Glen Evenbly as collaborator.",
        "CIFAR’s profile, which lists him as an Associate Fellow in its Quantum Information Science programme, records how far MERA travelled from its starting point. It was first developed for quantum critical spin chains, and has since been applied in statistical mechanics, quantum error correction, quantum chemistry, applied mathematics, quantum gravity and holography, and machine learning. The holography connection, in which the extra layered dimension of a MERA is compared with the extra spatial dimension of anti-de Sitter space, was largely developed by others, but it rests on the structure he introduced.",
      ],
    },
    {
      heading: "Alphabet: tensor processors as scientific computers",
      paras: [
        "In September 2019 Vidal left academia and joined X, the Moonshot Factory, Alphabet’s research unit. His project there, as he described it in 2022, was to repurpose Google’s Tensor Processing Units (TPUs) for scientific computing. TPUs are chips designed for machine learning, which is dominated by large dense matrix multiplications. Many problems in physics and chemistry are dominated by the same operations, along with other dense linear algebra such as eigenvalue problems, so the question was whether hardware built for neural networks could be turned into a scientific supercomputer.",
        "The clearest published result is a 2022 paper, “Large scale quantum chemistry with Tensor Processing Units”, posted on 2 February 2022 with Ryan Pederson as first author and Vidal as last author among eleven, with the journal DOI 10.1021/acs.jctc.2c00876. The team ran conventional, cubic-scaling density functional theory (DFT), the workhorse method of computational chemistry, on Google’s cloud TPUs. Using 512 TPU cores they treated a cluster of 10,327 water molecules with 103,270 electrons and 247,848 orbitals, which the authors described as the largest such DFT computation to date. That is a claim by the authors about their own result, and we report it as such.",
        "The link to his earlier work is less direct than it might seem. DFT is not a tensor network method, and this was not quantum computing. What carries over is the habit of asking which part of a calculation is the real bottleneck, and then matching the algorithm to the hardware. In the interview he listed the applications he had in mind: simulating quantum computers, quantum physics, chemistry, drug discovery and nanotechnology.",
        "In January 2022 ICFO, the Institute of Photonic Sciences near Barcelona, named him an ICFO Distinguished Invited Professor, an appointment meant to support visits and collaboration. The announcement described him as a research scientist at Google, a pioneer of tensor network methods such as MPS, PEPS and MERA, and someone who had recently worked on adapting TPUs to quantum chemistry and materials science.",
      ],
      table: {
        caption: "Numbers reported in the 2022 TPU density functional theory paper (arXiv 2202.01255)",
        head: ["Quantity", "Reported value"],
        rows: [
          ["TPU cores used", "512"],
          ["System", "Cluster of 10,327 water molecules"],
          ["Electrons treated explicitly", "103,270"],
          ["Orbitals", "247,848"],
          ["Method", "Conventional cubic-scaling density functional theory"],
          ["First posted on arXiv", "2 February 2022 (version 3: 13 December 2022)"],
        ],
      },
    },
    {
      heading: "Google Quantum AI and a careful view of timelines",
      paras: [
        "The Caltech oral history was recorded on 10 January 2022, while Vidal was a Senior Staff Research Scientist at X. He said then that he would join Google Quantum AI at the end of February 2022, and the ICFO announcement later that month described him as a Google Quantum AI scientist. Our sources do not describe his specific projects there, so we do not speculate about them.",
        "His stated views on the future of quantum computing are notably cautious. In the interview he said he had never been good at predicting the future, and that he did not expect engineering to reach fault-tolerant machines with thousands of error-corrected qubits within his lifetime. He described the noisy devices of 2022, with more than 50 qubits, as useful for quantum simulation but as having no practical commercial application yet. He expected classical simulation methods, tensor networks among them, to keep improving alongside the hardware.",
        "That view is consistent with the logic of his own research. If quantum advantage requires entanglement that classical methods cannot track, then every improvement in tensor network algorithms raises the bar that a quantum device must clear. Researchers who build classical simulators are, in effect, setting the target for hardware groups.",
        "It is worth separating what his work established from what it did not. It established that low entanglement implies easy classical simulation, gave practical algorithms for chains with limited entanglement, and gave a network built for scale-invariant states. It did not prove that any particular quantum device is hard to simulate, and it did not give efficient classical methods for arbitrary two-dimensional or highly entangled dynamics. Those questions are still open as of 2026.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Negativity, a computable entanglement measure",
      year: "2001",
      description:
        "With Reinhard F. Werner, Vidal showed that the negative eigenvalues of a partially transposed density matrix give an entanglement measure that can be computed efficiently for any mixed state of two systems, does not increase under local operations and classical communication, and bounds distillable entanglement and teleportation capacity. Its main limitation is that it vanishes on some entangled states. Its main strength is that it needs only one eigenvalue calculation, which is why it is still widely used for mixed and many-body states.",
    },
    {
      title: "Entanglement scaling at quantum critical points",
      year: "2002",
      description:
        "With Latorre, Rico and Kitaev, he computed the entropy of a block of L spins in critical one-dimensional chains and found logarithmic growth with a coefficient fixed by the central charge of the underlying conformal field theory. The result linked an information-theoretic quantity to a standard label of critical points, and explained in entanglement terms why DMRG loses accuracy near criticality: the entanglement it must carry keeps growing with block size.",
    },
    {
      title: "Low entanglement implies efficient classical simulation",
      year: "2003",
      description:
        "Vidal showed that a pure n-qubit state with bounded Schmidt rank across every cut can be stored and updated with resources linear in n and polynomial in that rank, exponential only in the entanglement. Therefore any exponential speed-up of a pure-state quantum computation needs entanglement that grows with problem size. The result turned a widely held intuition into a theorem with a lower bound on the required growth.",
    },
    {
      title: "Time-evolving block decimation (TEBD) and iTEBD",
      year: "2003–2006",
      description:
        "He turned the 2003 data structure into an algorithm for one-dimensional chains: store the state as a matrix product state, split the Hamiltonian into even and odd bonds, apply two-site gates from a Trotter decomposition, and truncate small Schmidt coefficients after each gate. The 2006 infinite-chain version used translation invariance to work directly in the thermodynamic limit, for both ground states and real-time dynamics.",
    },
    {
      title: "Entanglement renormalization and MERA",
      year: "2005–2006",
      description:
        "Vidal added disentanglers to real-space renormalization so that short-range entanglement is removed before truncation. For the critical Ising chain this kept the effective dimension at 8 for blocks of 16,384 spins, where he estimated 500 to 1,000 would otherwise be needed. The resulting network, MERA, carries logarithmic block entropy, has logarithmic depth, and allows local expectation values at cost logarithmic in system size.",
    },
    {
      title: "TPUs for large-scale quantum chemistry",
      year: "2022",
      description:
        "At X, Vidal led work to repurpose Google’s Tensor Processing Units for dense linear algebra in science. The team ran conventional density functional theory for 10,327 water molecules, with 103,270 electrons and 247,848 orbitals, on 512 TPU cores, which the authors described as the largest such calculation to date. The work showed that hardware designed for machine learning can serve as a scientific computer for some problems.",
    },
  ],
  honors: [
    { year: "1999–2001", name: "Marie Curie Postdoctoral Fellowship (European Union)" },
    { year: "2003–2005", name: "Sherman Fairchild Postdoctoral Fellowship, Caltech" },
    { year: "2006–2011", name: "Federation Fellowship, Australian Research Council" },
    { year: "2010–2011", name: "Distinguished Research Chair, Perimeter Institute for Theoretical Physics" },
    { year: "2022", name: "ICFO Distinguished Invited Professor" },
  ],
  publications: [
    { title: "A computable measure of entanglement (with R. F. Werner)", year: "2001", venue: "Physical Review A 65, 032314", url: "https://arxiv.org/abs/quant-ph/0102117" },
    { title: "Entanglement in quantum critical phenomena (with J. I. Latorre, E. Rico, A. Kitaev)", year: "2002", venue: "Physical Review Letters 90, 227902", url: "https://arxiv.org/abs/quant-ph/0211074" },
    { title: "Efficient classical simulation of slightly entangled quantum computations", year: "2003", venue: "Physical Review Letters 91, 147902", url: "https://arxiv.org/abs/quant-ph/0301063" },
    { title: "Efficient simulation of one-dimensional quantum many-body systems", year: "2003", venue: "Physical Review Letters 93, 040502", url: "https://arxiv.org/abs/quant-ph/0310089" },
    { title: "Entanglement renormalization", year: "2005", venue: "Physical Review Letters 99, 220405", url: "https://arxiv.org/abs/cond-mat/0512165" },
    { title: "Classical simulation of infinite-size quantum lattice systems in one spatial dimension", year: "2006", venue: "Physical Review Letters 98, 070201", url: "https://arxiv.org/abs/cond-mat/0605597" },
    { title: "A class of quantum many-body states that can be efficiently simulated", year: "2006", venue: "arXiv quant-ph/0610099", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0610099" },
    { title: "Large scale quantum chemistry with Tensor Processing Units (R. Pederson et al., Vidal last author)", year: "2022", venue: "Journal article, DOI 10.1021/acs.jctc.2c00876", url: "https://arxiv.org/abs/2202.01255v3" },
  ],
  legacy: [
    "The most lasting idea in Vidal’s work is a change of viewpoint: treat entanglement as the resource that sets the cost of a classical simulation. Before 2003 that was an intuition. After his circuit paper it was a theorem with an explicit data structure, and after the spin-chain paper it was an algorithm. Today, when a hardware group claims that a quantum device has done something classically hard, one of the first questions asked is how much entanglement the device generated and whether a tensor network with a feasible bond dimension could follow it.",
    "TEBD and its infinite-chain version became standard tools for real-time dynamics in one dimension. They sit alongside, and were developed in conversation with, time-dependent extensions of White’s DMRG, and the shared language of matrix product states now underlies both. Many open-source tensor network libraries implement TEBD-style gate application and truncation as a basic operation, and the same step is used inside simulators of noisy quantum circuits.",
    "MERA opened a different line. It showed that a tensor network could be designed around a physical principle, in this case scale invariance, rather than chosen only for convenience. CIFAR’s summary lists the fields it has since reached: statistical mechanics, error correction, quantum chemistry, applied mathematics, quantum gravity and holography, and machine learning. The holography connection in particular brought tensor networks into conversations between condensed matter and high-energy theorists, and Perimeter’s tensor network initiative, which he led, deliberately mixed those communities.",
    "The negativity has had a quieter but very wide life. Because it can be computed for any mixed state, it is a default choice when entanglement must be quantified in open systems, at finite temperature or between non-complementary regions of a many-body system.",
  ],
  misconceptions: [
    {
      myth: "Vidal showed that entanglement is what makes quantum computers powerful.",
      fact: "He showed that growing entanglement is necessary for an exponential speed-up in pure-state computations, because low-entanglement computations can be simulated efficiently. He did not show it is sufficient. Some highly entangled circuits, such as stabilizer circuits, are still easy to simulate classically.",
    },
    {
      myth: "TEBD can simulate any one-dimensional quantum system efficiently.",
      fact: "It is efficient only while entanglement across every cut stays bounded. After a quench, entanglement in a chain typically grows linearly in time, so the required bond dimension grows exponentially and simulations stop after a finite time window. Critical ground states also need bond dimension that grows with system size.",
    },
    {
      myth: "Zero negativity means a state is not entangled.",
      fact: "The negativity detects only entanglement that shows up under partial transposition. Bound entangled states have zero negativity but are still entangled. Positive negativity proves entanglement; zero negativity proves nothing on its own, except for two qubits or a qubit and a qutrit.",
    },
    {
      myth: "MERA replaced matrix product states and DMRG.",
      fact: "MERA was designed for critical and scale-invariant states, where it captures logarithmic entanglement growth naturally. Its algorithms cost a higher power of the bond dimension than matrix product state methods, so for gapped one-dimensional systems matrix product states and DMRG usually remain the more practical choice.",
    },
  ],
  faq: [
    {
      q: "What is Guifré Vidal best known for?",
      a: "He is best known for three linked contributions. The first is the 2003 result that quantum computations with limited entanglement can be simulated efficiently on classical computers. The second is the algorithm that came out of it, time-evolving block decimation (TEBD), for simulating the dynamics of one-dimensional quantum systems. The third is entanglement renormalization and the MERA tensor network, introduced in 2005 and 2006 for critical systems. Earlier, with Reinhard Werner, he defined the negativity, a widely used measure of entanglement in mixed states.",
    },
    {
      q: "What is MERA in simple terms?",
      a: "MERA, the multi-scale entanglement renormalization ansatz, is a tensor network built like a tree with extra connections. Read upwards, it coarse-grains a lattice step by step, first removing short-range entanglement with unitary disentanglers and then merging pairs of sites with isometries. Read downwards, it is a circuit that builds a many-body state from a few qubits, adding detail at smaller and smaller scales. Its layered structure lets it carry the logarithmically growing entanglement of critical states, which a matrix product state with fixed bond dimension cannot.",
    },
    {
      q: "Why does entanglement make quantum systems hard to simulate?",
      a: "Across any cut of a system, the state can be written as a sum of products, the Schmidt decomposition. The number of terms needed, the Schmidt rank, measures how entangled the two sides are. A simulator must keep track of all those terms. If the rank stays small everywhere, the state can be stored with a number of parameters that grows linearly in system size. If it grows exponentially, as it does in generic highly entangled states, so does the memory. Vidal’s 2003 paper made this connection precise.",
    },
    {
      q: "Where has Vidal worked?",
      a: "According to the sources we opened, he studied at the University of Barcelona (BSc 1996, PhD 1999), was a postdoctoral researcher at the University of Innsbruck (1999–2001) and at Caltech’s Institute for Quantum Information (2001–2005), then worked at the University of Queensland in Australia, where he held a Federation Fellowship from 2006 to 2011. He joined the Perimeter Institute in Canada as senior faculty in 2011, moved to X at Alphabet in September 2019, and joined Google Quantum AI in 2022.",
    },
    {
      q: "How is his work related to DMRG?",
      a: "DMRG, the density matrix renormalization group introduced by Steven White, was the leading method for ground states of one-dimensional chains well before Vidal’s work, a point Vidal himself made in 2022. Its success is explained by the low entanglement of such ground states, and it works with what are now called matrix product states. Vidal’s 2002 work explained why DMRG struggles at critical points, and his TEBD algorithm, together with related time-dependent DMRG methods, extended the same framework to real-time dynamics.",
    },
    {
      q: "Did Vidal build quantum computers?",
      a: "No. His work is theoretical and computational. He studies how to measure entanglement and how to simulate quantum systems efficiently on classical computers. At Alphabet his published work focused on using Google’s Tensor Processing Units for large classical calculations, such as density functional theory for more than ten thousand water molecules. He joined Google Quantum AI in 2022, but our sources do not describe specific hardware projects, and none of his key papers reports building a device.",
    },
    {
      q: "What does his work mean for quantum advantage claims?",
      a: "It sets a basic test. If a quantum device never generates much entanglement across any cut, a matrix product state simulation can follow it, so it cannot be showing an exponential advantage. Devices that claim advantage must therefore generate large entanglement, and classical researchers look for other structure, such as noise or limited depth, that tensor network methods might exploit. Improvements in those classical methods raise the bar that hardware must clear.",
    },
    {
      q: "What does Vidal think about when quantum computers will be useful?",
      a: "In a January 2022 Caltech oral history he was cautious. He said he did not expect engineering to produce fault-tolerant machines with thousands of error-corrected qubits in his lifetime, and that noisy devices with more than 50 qubits were useful for quantum simulation but had no practical commercial application yet. He expected classical simulation methods, including tensor networks, to keep improving alongside hardware. These are his personal views from that date, not a forecast by his employer.",
    },
  ],
  related: [
    { label: "Matrix product state", href: "/dictionary/matrix-product-state" },
    { label: "Tensor network simulator", href: "/dictionary/tensor-network-simulator" },
    { label: "Schmidt decomposition", href: "/dictionary/schmidt-decomposition" },
    { label: "Entanglement entropy", href: "/dictionary/entanglement-entropy" },
    { label: "Von Neumann entropy", href: "/dictionary/von-neumann-entropy" },
    { label: "Density matrix", href: "/dictionary/density-matrix" },
    { label: "Entanglement measures lab", href: "/entanglement-measures-lab" },
    { label: "Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
    { label: "Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
    { label: "Google Quantum AI", href: "/companies/google" },
  ],
  relatedPeople: ["ignacio-cirac", "john-preskill", "alexei-kitaev", "asher-peres", "richard-feynman"],
  reviewed: "December 2026",
  sources: [
    { title: "Caltech Heritage Project: interview with Guifré Vidal (10 January 2022)", url: "https://heritageproject.caltech.edu/interviews/guifre-vidal", note: "Oral history by David Zierler. Checked PhD in Barcelona 1996–1999 under Rolf Tarrach, Innsbruck postdoc with Cirac 1999–2001, Caltech IQI 2001–2005 with Preskill, Australian citizenship, move to Perimeter, X from September 2019, planned move to Google Quantum AI, TPU work and his views on timelines." },
    { title: "CIFAR: Guifré Vidal biography", url: "https://cifar.ca/bios/guifre-vidal/", note: "Checked BSc 1996 and PhD 1999 from the University of Barcelona, fellowships (Marie Curie, Sherman Fairchild, ARC Federation Fellowship, Perimeter Distinguished Research Chair) with years, Associate Fellow status and the list of fields MERA has reached." },
    { title: "Simons Foundation: Guifre Vidal", url: "https://www.simonsfoundation.org/team/guifre-vidal/", note: "Checked senior faculty position at Perimeter Institute since 2011 and his role as principal investigator in the Simons Collaboration on the Many Electron Problem." },
    { title: "ICFO: Guifré Vidal named ICFO Distinguished Invited Professor (28 January 2022)", url: "https://www.icfo.eu/news/1981/icfo-distinguished-invited-professor/", note: "Checked full name Guifré Vidal Bonafont, the list of previous institutions including the University of Queensland, the Google Quantum AI description and the date of the appointment." },
    { title: "Perimeter Institute: Tensor networks initiative to boost promising approach", url: "https://perimeterinstitute.ca/news/tensor-networks-initiative-boost-promising-approach", note: "Checked that Vidal led the five-year tensor network initiative, the other researchers named, the initiative’s plans and his quoted sentence on tensor networks." },
    { title: "Walter Burke Institute, Caltech: Vidal talk slides, Tensor network renormalization (February 2015)", url: "https://burkeinstitute.caltech.edu/documents/8068/vidal_02242015_SRB8jaE.pdf", note: "Checked the talk title, the 23–24 February 2015 inaugural symposium, the Sherman Fairchild fellowship 2003–2005 and Glen Evenbly as collaborator." },
    { title: "arXiv: A computable measure of entanglement (Vidal and Werner)", url: "https://arxiv.org/abs/quant-ph/0102117", note: "Checked authors, submission date 22 February 2001, DOI for Physical Review A 65, 032314, and the abstract’s claims on computability, monotonicity and bounds." },
    { title: "arXiv: Entanglement in quantum critical phenomena", url: "https://arxiv.org/abs/quant-ph/0211074", note: "Checked authors (Vidal, Latorre, Rico, Kitaev), submission date 13 November 2002, DOI for Physical Review Letters 90, 227902, logarithmic block entropy tied to the central charge and the DMRG explanation." },
    { title: "arXiv: Efficient classical simulation of slightly entangled quantum computations", url: "https://arxiv.org/abs/quant-ph/0301063", note: "Checked single author, submission date 15 January 2003, DOI for Physical Review Letters 91, 147902, and the abstract’s statement that resources grow linearly in n and exponentially in entanglement." },
    { title: "arXiv: Efficient simulation of one-dimensional quantum many-body systems", url: "https://arxiv.org/abs/quant-ph/0310089", note: "Checked submission date 14 October 2003, DOI for Physical Review Letters 93, 040502, and the abstract’s description of the time-evolution method for local one-dimensional Hamiltonians." },
    { title: "arXiv: Entanglement renormalization", url: "https://arxiv.org/abs/cond-mat/0512165", note: "Checked submission date 8 December 2005, revision 5 December 2006, DOI for Physical Review Letters 99, 220405, and the abstract’s claims on logarithmic cost and tens of thousands of spins." },
    { title: "ar5iv full text: Entanglement renormalization", url: "https://ar5iv.labs.arxiv.org/html/cond-mat/0512165", note: "Checked the critical Ising results: blocks of 2^14 spins, effective dimension 8 with truncation error below 5 × 10⁻⁷, estimated 500–1,000 without disentanglers, block entropy about (1/6) log₂ L, and affiliations at Queensland and Caltech." },
    { title: "arXiv: Classical simulation of infinite-size quantum lattice systems in one spatial dimension", url: "https://arxiv.org/abs/cond-mat/0605597", note: "Checked submission date 24 May 2006, DOI for Physical Review Letters 98, 070201, and the use of translation invariance for ground states and time evolution." },
    { title: "ar5iv full text: A class of quantum many-body states that can be efficiently simulated", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0610099", note: "Checked the University of Queensland affiliation, MERA structure (disentanglers and isometries), 2N − 1 tensors with at most χ⁴ parameters, logarithmic depth and log l block entropy." },
    { title: "arXiv: Large scale quantum chemistry with Tensor Processing Units", url: "https://arxiv.org/abs/2202.01255v3", note: "Checked author list with Vidal last, submission date 2 February 2022, and the reported 512 TPU cores, 10,327 water molecules, 103,270 electrons and 247,848 orbitals." },
  ],
};
