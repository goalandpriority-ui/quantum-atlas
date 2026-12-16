import type { Person } from "../people";

export const person: Person = {
  slug: "robert-raussendorf",
  name: "Robert Raussendorf",
  birthplace: "Germany (no town given in the sources checked)",
  nationality: "Not given in the sources checked (born in Germany according to the Humboldt Foundation and UBC; worked in Canada 2006–2023 and in Germany since 2023)",
  field: "Theory of quantum computation: measurement-based quantum computing, fault tolerance, quantum contextuality, quantum phases of matter",
  affiliations: [
    "Leibniz University Hannover, Institute of Theoretical Physics (professor, 2023–present; Alexander von Humboldt Professorship)",
    "University of British Columbia, Vancouver (assistant professor 2008–2013, associate professor 2013–2021, professor 2021–2023)",
    "Perimeter Institute for Theoretical Physics, Waterloo (postdoctoral fellow, 2006–2007)",
    "California Institute of Technology (postdoctoral fellow, 2003–2006)",
    "Ludwig Maximilian University of Munich (PhD student, 1999–2003)",
  ],
  era: "modern",
  shortBio:
    "Theorist who, with Hans Briegel, invented the one-way quantum computer, which runs a computation by measuring single qubits of a cluster state, and then made that model fault tolerant.",
  whyTheyMatter:
    "Most people meet quantum computing as a circuit: qubits pass through gates, one after another. Robert Raussendorf showed in 2000–2001, with his doctoral adviser Hans Briegel, that this is not the only way. Prepare one large entangled state, the cluster state, and then do nothing but measure single qubits; the choice of measurements is the program. With Jim Harrington and K. Goyal he then showed how to protect such a computation against noise using a three-dimensional cluster and surface-code ideas, and with Harrington he squeezed the scheme into two dimensions with a 0.75% error threshold. Later work tied the model to contextuality, a basic feature of quantum theory, and to phases of matter that can compute.",
  life: [
    { year: "1999", event: "Begins a PhD at Ludwig Maximilian University of Munich (LMU), where Hans J. Briegel is his adviser." },
    { year: "2000", event: "On 11 April, posts “Persistent entanglement in arrays of interacting particles” with Briegel, introducing the entangled states of Ising-coupled qubit arrays later called cluster states (Physical Review Letters 86, 910)." },
    { year: "2000", event: "On 7 October, posts “Quantum computing via measurements only” with Briegel, proposing computation by single-qubit measurements on a cluster state." },
    { year: "2001", event: "On 28 May, “A One-Way Quantum Computer” with Briegel is published in Physical Review Letters 86, 5188 (received 25 October 2000)." },
    { year: "2003", event: "On 13 January, posts the long paper on measurement-based computation with cluster states with Daniel E. Browne and Briegel, published in Physical Review A 68, 022312." },
    { year: "2003", event: "Completes his doctorate at LMU Munich on the one-way quantum computer; starts as a postdoctoral fellow at Caltech (2003–2006)." },
    { year: "2005", event: "A team including P. Walther and A. Zeilinger posts (14 March) the first experiment on one-way quantum computing, with four-photon cluster states, published in Nature." },
    { year: "2005", event: "On 17 October, posts “A fault-tolerant one-way quantum computer” with Jim Harrington and K. Goyal (Annals of Physics), with thresholds of 1.4% and 0.11%." },
    { year: "2006", event: "On 11 October, posts “Fault-tolerant quantum computation with high threshold in two dimensions” with Harrington; threshold 0.75% per error source (Physical Review Letters 98, 190504, 2007). Postdoctoral fellow at the Perimeter Institute, 2006–2007." },
    { year: "2008", event: "Joins the University of British Columbia in Vancouver as an assistant professor." },
    { year: "2009", event: "Named a Sloan Research Fellow. On 31 July posts “Contextuality in measurement-based quantum computation” (Physical Review A, after a 2013 revision)." },
    { year: "2013", event: "Promoted to associate professor at UBC." },
    { year: "2018", event: "On 28 February, posts “A computationally universal phase of quantum matter” with Cihan Okay, Dong-Sheng Wang, David T. Stephen and Hendrik Poulsen Nautrup (Physical Review Letters 122, 090501, 2019)." },
    { year: "2020", event: "Physical Review A names the 2003 cluster-state paper among the 26 milestone papers of its first 50 years (UBC news, 23 November 2020)." },
    { year: "2021", event: "Promoted to full professor at UBC; receives the 2021 CAP-CRM Prize in Theoretical and Mathematical Physics (UBC news, 7 December 2021)." },
    { year: "2023", event: "Receives an Alexander von Humboldt Professorship (announced January 2023) and moves to the Institute of Theoretical Physics at Leibniz University Hannover." },
  ],
  story: [
    {
      heading: "Munich, 1999–2000: a question about entangled lattices",
      paras: [
        "Robert Raussendorf started his doctorate at Ludwig Maximilian University of Munich in 1999, in the theoretical physics group of Hans J. Briegel. The Humboldt Foundation and UBC both record that he was born in Germany; neither gives a year or a town, and the sources checked for this profile say nothing about his schooling or first degree, so those are left out here.",
        "The first paper of the pair, posted on 11 April 2000 and published in Physical Review Letters, was not about computing at all. It asked a question about entanglement in many-particle systems. Take a row or a grid of two-level particles (qubits), start each one in the same simple state, and let neighbours interact through an Ising-type coupling for a fixed time. What kind of entangled state comes out, and how robust is its entanglement?",
        "Briegel and Raussendorf found that these states are unusually hard to disentangle. They measured this with two quantities. The first, the Schmidt measure, counts entanglement in a way that works for many parties at once. The second, which they called persistency, asks a blunt question: what is the smallest number of single-qubit measurements that leaves every remaining qubit unentangled? For their states the answer grows like N/2 for N qubits. They also showed that, using only local measurements and classical messages, one can carve other useful states out of this one, including GHZ states on fewer than N/2 qubits.",
        "That second result is the seed of everything that followed. If a single, problem-independent state can be turned into many other states by measurement alone, then perhaps it can be turned into the output of any quantum computation. The states of this paper later became known as cluster states, and the lattice of qubits that produces them as a cluster. The worked example below shows why persistency is a useful number: it separates a state that one stray measurement destroys from one that survives a lot of probing.",
      ],
      worked: {
        title: "Persistency: a GHZ state against a cluster chain of 100 qubits",
        steps: [
          "A GHZ state of N qubits is (|00…0⟩ + |11…1⟩)/√2. Measure any one qubit in the 0/1 basis. If the result is 0, the rest are left in |00…0⟩; if 1, in |11…1⟩. Either way no entanglement is left. Persistency = 1.",
          "A one-dimensional cluster state of N qubits is made by putting every qubit in |+⟩ and applying a controlled-Z gate between each neighbouring pair. Each controlled-Z is one “bond” of the chain.",
          "Measuring a qubit in the 0/1 basis removes it and cuts the two bonds touching it, but leaves the rest of the chain intact. To isolate every remaining qubit you must cut every bond.",
          "For N = 100, measure qubits 2, 4, 6, …, 100. That is 50 measurements, and the surviving qubits 1, 3, …, 99 now have no neighbours left. There are 99 bonds and each measurement cuts at most 2, so at least 50 measurements are needed.",
          "So the GHZ state of 100 qubits is undone by 1 measurement and the 100-qubit chain needs 50. This matches the N/2 scaling in the 2000 paper and is the property that makes a cluster usable as a resource for many measurement steps in a row.",
        ],
      },
    },
    {
      heading: "From a resource state to a computer, 2000–2001",
      paras: [
        "Six months after the entanglement paper, on 7 October 2000, Raussendorf and Briegel posted “Quantum computing via measurements only”. A shorter version, titled “A One-Way Quantum Computer”, was received by Physical Review Letters on 25 October 2000 and published on 28 May 2001 in volume 86, page 5188. Both list the authors at the theoretical physics department of LMU Munich, so the core idea came out of his first two doctoral years.",
        "The argument in the paper starts from an engineering worry. Most quantum computing proposals of the time relied on carefully timed two-qubit interactions applied again and again, gate by gate, and scaling those up looked very hard. Raussendorf and Briegel proposed a different division of labour. All the entangling happens at the start, in one step, by switching on an Ising-type interaction across a lattice of qubits held at very low temperature. After that the only operations are measurements of single qubits, with the choice of each measurement basis allowed to depend on earlier results.",
        "In this picture the cluster state is a universal resource: the same state works for every algorithm, and the algorithm lives entirely in the list of measurements. The PRL abstract puts the conclusion in a memorable phrase, calling cluster states one-way quantum computers with the measurements as the program. The name “one-way” refers to what measurement does to the resource. Each measurement uses up part of the entanglement, so the cluster can be run through once and cannot be reused without making it again.",
        "The October 2000 preprint also looked at a physical route. It pointed to atoms in optical lattices, where controlled collisions between neighbouring atoms act like the Ising interaction, and cited an occupation of 0.44 atoms per site in three-dimensional lattices, above the 0.31 percolation threshold needed for a connected cluster. It noted that a computation too large for one cluster can be split up and run on a cluster that is entangled again and again.",
        "The University of British Columbia’s account of the work, published in 2020, quotes Raussendorf saying that the approach “bypasses the Schrödinger equation”, in the sense that no step of the computation is a designed unitary evolution of the data.",
      ],
    },
    {
      heading: "What a cluster state is",
      paras: [
        "A cluster state is defined by a graph. Put a qubit on every vertex, prepare each one in |+⟩ = (|0⟩ + |1⟩)/√2, and apply a controlled-Z gate across every edge. Controlled-Z flips the sign of the |11⟩ component and does nothing else, and all controlled-Z gates commute, so the order does not matter. For the one-way computer the graph is a square grid in two dimensions or a cubic grid in three, matching what an Ising interaction between nearest neighbours produces. The same construction on any graph gives what are now called graph states.",
        "The cleanest description uses stabilisers, the operators that leave the state unchanged. For every vertex a there is one: K_a = X_a times the product of Z_b over all neighbours b of a. On a three-qubit line 1–2–3 the three stabilisers are X₁Z₂, Z₁X₂Z₃ and Z₂X₃. The state is the only one, up to a global phase, that returns +1 for all of them. So instead of writing 2ⁿ amplitudes you can describe an n-qubit cluster state with n short operator strings.",
        "Stabilisers make the rules of the one-way computer easy to read. Measuring a qubit in the Z basis cuts it out of the graph, together with its edges, up to a known sign flip on its neighbours. That is how the shape of a circuit is carved out of a uniform grid: unwanted qubits are removed with Z measurements, leaving wires and junctions. Measuring a qubit in the X basis or at an angle in the X–Y plane of the Bloch sphere moves quantum information along a wire and applies a rotation to it, as the next section shows.",
        "Two features stand out. First, the state does not depend on the problem. The same grid serves Grover search, Shor factoring or a simulation; only the measurement pattern changes. Second, entanglement is spent, not built, during the computation. A circuit computer creates entanglement step by step as gates act. A one-way computer starts with all the entanglement it will ever have and uses it up, which is why persistency, the subject of the 2000 paper, mattered so much.",
      ],
    },
    {
      heading: "Computing by measuring: one step of a wire",
      paras: [
        "The basic move of the one-way computer is a small piece of teleportation. Take an input qubit in some unknown state |ψ⟩ and a second qubit in |+⟩, join them with a controlled-Z, and measure the first qubit in a basis rotated by an angle φ in the X–Y plane. The measurement result is random, either 0 or 1 with equal probability. Whatever it is, the second qubit ends up holding X^s H R_z(−φ)|ψ⟩, where H is the Hadamard gate, R_z is a rotation about the Z axis and s is the measured bit.",
        "Three things happened at once. The information moved one site along the chain. A gate, H R_z(−φ), was applied to it, and the measurement angle chose which gate. And a random Pauli X, the “byproduct”, may have been added. Chain several such steps and the rotations combine; with angles chosen through Euler’s decomposition, any single-qubit rotation can be built. The October 2000 preprint does this on a chain of five qubits: qubits 1 to 4 are measured, the first along X and the next three at angles set by the Euler angles, and qubit 5 carries the output.",
        "The worked example runs one step with real numbers, with φ = 0, so the measurement is simply an X measurement and the gate is the Hadamard. Following the amplitudes by hand is the quickest way to see that nothing magical is going on: it is ordinary quantum mechanics, but organised so that the measurement does the work that a designed pulse would do in a circuit computer.",
      ],
      worked: {
        title: "One-bit teleportation through a cluster bond, with numbers",
        steps: [
          "Input: |ψ⟩ = 0.6|0⟩ + 0.8|1⟩ on qubit 1 (0.6² + 0.8² = 0.36 + 0.64 = 1). Qubit 2 starts in |+⟩.",
          "Apply controlled-Z. Qubit 2 is unchanged when qubit 1 is 0 and becomes |−⟩ when qubit 1 is 1, so the joint state is 0.6|0⟩|+⟩ + 0.8|1⟩|−⟩.",
          "Measure qubit 1 in the X basis. Using |0⟩ = (|+⟩ + |−⟩)/√2 and |1⟩ = (|+⟩ − |−⟩)/√2, outcome + leaves qubit 2 in 0.6|+⟩ + 0.8|−⟩ and outcome − leaves 0.6|+⟩ − 0.8|−⟩. Each outcome has probability 1/2.",
          "Outcome +: 0.6|+⟩ + 0.8|−⟩ = (1.4/√2)|0⟩ + (−0.2/√2)|1⟩ ≈ 0.990|0⟩ − 0.141|1⟩. This is exactly H|ψ⟩.",
          "Outcome −: 0.6|+⟩ − 0.8|−⟩ = (−0.2/√2)|0⟩ + (1.4/√2)|1⟩ ≈ −0.141|0⟩ + 0.990|1⟩. This is X H|ψ⟩: the same Hadamard, with an extra bit flip.",
          "So whatever the coin toss, qubit 2 holds H|ψ⟩ up to a known Pauli X. Recording the outcome bit is enough to undo it later, or to adjust a later measurement so that it never needs undoing.",
        ],
      },
    },
    {
      heading: "Byproducts, ordering and the classical computer on the side",
      paras: [
        "The random byproduct operators are the price of using measurement as the engine. In the 2000 preprint they belong to the set {1, X, Z, XZ}, the Pauli group on one qubit up to phase. Their key property is that they can be pushed through the rest of the computation. A Pauli pushed through a Hadamard turns into another Pauli; pushed through a controlled-NOT it turns into Paulis on both qubits. So the byproducts never grow into anything complicated. A classical computer running beside the quantum device simply keeps a running record, now often called the Pauli frame.",
        "For a plain wire, the preprint notes, the record is two classical bits: one says whether an X is pending and one whether a Z is pending. Rotations are more delicate. Pushing an X through a rotation about another axis flips the sign of the rotation angle, so a measurement angle can only be fixed once the outcomes that feed into it are known. This creates a partial time order: some measurements must wait for others. It is the one place where the one-way computer has a sequence, and it means the classical side has to react quickly, feeding results forward into later measurement settings.",
        "Two-qubit gates come from junctions in the cluster. The preprint’s smallest controlled-NOT uses four qubits, with qubits 1 and 2 measured in the X basis and the target information carried along a short wire. Measurements of Pauli observables (X, Y, Z) need no angle adjustment, so every part of a computation that consists only of Clifford gates can be measured at once, in the first time step, whatever its size in the circuit picture. This is one reason the authors contrasted the model with the standard network model of gates: its natural notion of time is the dependency between measurements, not the depth of a gate sequence.",
      ],
      worked: {
        title: "Tracking the Pauli frame along a four-measurement wire",
        steps: [
          "Measure qubits 1 to 4 of a chain in the X basis (angle 0). Each step applies H and then X raised to the measured bit, so the output qubit holds X^s4 H X^s3 H X^s2 H X^s1 H |ψ⟩.",
          "Use the identity H X = Z H to move each X to the left. Working from the right: H X^s1 H = Z^s1. Then X^s2 Z^s1, then H X^s2 Z^s1 = Z^s2 X^s1 H, and so on.",
          "Collecting terms gives X^(s2 ⊕ s4) Z^(s1 ⊕ s3) H H H H |ψ⟩, and H four times is the identity. Signs from reordering X and Z are a global phase and can be ignored.",
          "Take measured bits s1 = 1, s2 = 0, s3 = 1, s4 = 1. Then s2 ⊕ s4 = 1 and s1 ⊕ s3 = 0, so the output is X|ψ⟩. A direct matrix multiplication gives the same result.",
          "So the classical computer only has to store two parity bits for the whole wire, however long it is: one XOR of the even-numbered outcomes, one of the odd-numbered outcomes.",
        ],
      },
      table: {
        caption: "Resource counts in the original one-way computer (from the October 2000 preprint and the 2005 experiment)",
        head: ["Task", "Cluster qubits used", "Qubits measured", "Notes"],
        rows: [
          ["Arbitrary single-qubit rotation", "5 (a chain)", "4", "Qubit 1 along X, qubits 2–4 at Euler-angle settings, qubit 5 holds the output"],
          ["Controlled-NOT (smallest version given)", "4", "2 in the X basis, plus the control readout", "Target carried along a short wire"],
          ["Byproduct record for a wire", "Any length", "All", "Two classical bits"],
          ["First experiment (Walther et al., 2005)", "4 photons", "Up to 4", "Universal one- and two-qubit operations and Grover search"],
        ],
      },
    },
    {
      heading: "The 2003 paper with Daniel Browne and the end of the PhD",
      paras: [
        "On 13 January 2003 Raussendorf, Daniel E. Browne and Briegel posted the long version of the theory. The arXiv listing is titled “Measurement-based quantum computation with cluster states”; the Physical Review A paper (volume 68, article 022312, 2003) is cited by UBC as “Measurement-based quantum computation on cluster states”. The paper proves that the one-way model is universal, spells out how it differs from the gate model, links measurement patterns to graphs, analyses how the resources scale and works through explicit examples including the quantum Fourier transform and a quantum adder. It ends with the practical question of what to do when the cluster is finite.",
        "Raussendorf finished his doctorate at LMU Munich the same year. The Humboldt Foundation describes his thesis as being about the one-way quantum computer. Briegel is now at the University of Innsbruck, according to the Humboldt Foundation. Raussendorf went to the California Institute of Technology as a postdoctoral fellow, from 2003 to 2006, and then to the Perimeter Institute for Theoretical Physics in Waterloo, Canada, from 2006 to 2007.",
        "The two papers aged unusually well. In 2020, for its 50th year, Physical Review A picked 26 papers as the most influential it had published, and the 2003 cluster-state paper was one of them. UBC’s news office reported at the time that the 2003 paper had been cited about 800 times and the 2001 PRL more than 2,400 times. Those counts are a snapshot from 2020 and have grown since.",
        "One practical consequence was a patent. UBC’s 2021 prize announcement lists US Patent 7,277,872 B2 for the one-way quantum computer, held jointly by Raussendorf and Briegel. It is unusual for a theoretical model of computation to be patented, and it reflects how directly the idea was framed as an architecture rather than only as a mathematical result.",
      ],
      table: {
        caption: "Citation counts reported in November 2020 (UBC Physics & Astronomy news, 23 November 2020)",
        head: ["Paper", "Journal", "Year", "Citations reported in 2020"],
        rows: [
          ["A One-Way Quantum Computer (Raussendorf, Briegel)", "Physical Review Letters 86, 5188", "2001", "more than 2,400"],
          ["Measurement-based quantum computation on cluster states (Raussendorf, Browne, Briegel)", "Physical Review A 68, 022312", "2003", "about 800"],
        ],
      },
    },
    {
      heading: "The first experiments, 2005",
      paras: [
        "Measurement-based computing turned out to suit photons. Photons are hard to make interact, so applying a long chain of two-qubit gates to them is difficult, but they are easy to measure in any polarisation basis. If an entangled photon state can be prepared once, even probabilistically, the rest of the computation needs only wave plates, beam splitters and detectors.",
        "On 14 March 2005 P. Walther, K. J. Resch, T. Rudolph, E. Schenck, H. Weinfurter, V. Vedral, M. Aspelmeyer and A. Zeilinger posted “Experimental one-way quantum computing”, published in Nature. They made four-qubit cluster states encoded in the polarisation of four photons and characterised them fully with four-qubit state tomography, which the authors described as the first such tomography. On this small cluster they showed a universal set of one- and two-qubit operations and ran Grover’s search algorithm, which fits the one-way model well because the four-item search needs only a handful of measurements.",
        "Raussendorf was not an author of this experiment. It matters to his story because it showed that the model was more than an abstraction within four years of the PRL.",
        "The 2005 experiment also exposed the main practical limit of photonic clusters: they are small and made by chance. Each attempt to create the four-photon state succeeds only rarely, and a computer would need clusters of thousands or millions of qubits. Turning one-way computing into a scalable technology therefore needed two more ingredients: a way to stitch small entangled pieces into large ones, and a way to tolerate errors and losses in the cluster. The second ingredient is where Raussendorf’s own work went next.",
      ],
    },
    {
      heading: "Fault tolerance in three dimensions, 2005",
      paras: [
        "A real cluster will have errors: qubits prepared slightly wrong, controlled-Z gates that misfire, qubits that sit idle and decohere, and measurements that give the wrong answer. On 17 October 2005 Raussendorf, Jim Harrington and K. Goyal posted “A fault-tolerant one-way quantum computer”, later published in Annals of Physics. Its central idea is that a three-dimensional cluster state already contains a quantum error-correcting code if you look at it the right way.",
        "The link is to surface codes, the family of codes in which qubits sit on a two-dimensional lattice and errors are detected by checking small groups of neighbours. Think of the third axis of a cubic cluster as time. Measuring one layer after another then plays out, slice by slice, the repeated error checks of a surface code. The parity of measurement outcomes around each small cube of the lattice is a check: in the absence of errors it always comes out the same, and an error flips the checks at the ends of its path. Finding the errors becomes a matching problem on a three-dimensional graph.",
        "Computation is done topologically. Regions of the cluster are measured in the Z basis to remove them, creating holes, called defects, that run through the lattice. Logical qubits are stored in pairs of these defects, and gates are performed by steering defects around one another, a braid in space-time. Some operations that the braiding alone cannot provide are supplied by preparing special states and checking them, an approach that connects to the magic-state methods developed in the same years.",
        "The paper reported two thresholds, the error rates below which making the lattice larger makes the computation more reliable. For local depolarising noise the threshold was 1.4%. In a stricter model where preparation, gates, storage and measurement can all fail, it was 0.11% for each source. These were simulated numbers for a specific scheme and noise model, not proofs about hardware.",
        "The 3D scheme needs only nearest-neighbour entangling interactions on a cubic lattice and single-qubit measurements. That made it a natural blueprint for hardware where qubits can be made and entangled in bulk but not easily held for long, which is the situation of photons.",
      ],
    },
    {
      heading: "Down to two dimensions: the 0.75% threshold",
      paras: [
        "A three-dimensional lattice of qubits is hard to build in many technologies, especially on chips. On 11 October 2006 Raussendorf and Harrington posted “Fault-tolerant quantum computation with high threshold in two dimensions”, published in Physical Review Letters 98, article 190504, in 2007. The abstract is two sentences long: a fault-tolerant scheme for a local architecture in two spatial dimensions, with a threshold of 0.75% for each source in a model with preparation, gate, storage and measurement errors.",
        "The trick is to translate the 3D cluster back into time. The third dimension of the cluster was always meant to be time, so instead of building the whole block at once one can keep a single 2D layer of qubits and repeatedly run on it the operations that would have created and measured each slice. What remains is a 2D grid of qubits with nearest-neighbour gates and repeated measurement of the surface-code checks, plus the defects and braiding of the 3D scheme. This is close to the layout now usually meant by surface-code quantum computing, and it is the reason the paper is often read as a starting point of the planar, defect-based surface code architecture.",
        "The number 0.75% per error source was the headline. With four error sources each allowed to fail at this rate, the scheme still corrected errors faster than they accumulated. At the time this was one of the highest thresholds reported for any scheme restricted to local interactions in a plane, and it gave experimental groups a target that looked reachable.",
        "The worked example uses a standard rule of thumb, not a result from the paper: for a distance-d surface code operated below threshold, the logical error rate per round falls roughly like (p/p_th) raised to the power (d + 1)/2. It shows why being below threshold by a clear margin matters so much.",
      ],
      worked: {
        title: "A rough error budget below the 0.75% threshold",
        steps: [
          "Suppose each error source fails with probability p = 0.1% = 0.001, and take p_th = 0.75% = 0.0075. The ratio is 0.001 / 0.0075 ≈ 0.133.",
          "Rule of thumb, ignoring constant prefactors: logical error per round ≈ (p/p_th)^((d+1)/2), where d is the code distance.",
          "d = 5: exponent 3, so 0.133³ ≈ 2.4 × 10⁻³.",
          "d = 11: exponent 6, so 0.133⁶ ≈ 5.6 × 10⁻⁶.",
          "d = 17: exponent 9, so 0.133⁹ ≈ 1.3 × 10⁻⁸.",
          "Each step of 6 in distance buys a factor of about 400 in reliability. If p were 0.5% instead, the ratio would be 0.67 and the same increase would buy only a factor of about 3, which is why physical error rates well below threshold matter more than the threshold itself.",
        ],
      },
      table: {
        caption: "Thresholds reported in Raussendorf’s fault-tolerance papers (as stated in the arXiv abstracts)",
        head: ["Paper (arXiv posting)", "Geometry", "Noise model", "Threshold"],
        rows: [
          ["Raussendorf, Harrington, Goyal (17 Oct 2005)", "3D cluster state", "Local depolarising error", "1.4%"],
          ["Raussendorf, Harrington, Goyal (17 Oct 2005)", "3D cluster state", "Preparation, gate, storage and measurement errors", "0.11% per source"],
          ["Raussendorf, Harrington (11 Oct 2006)", "2D local architecture", "Preparation, gate, storage and measurement errors", "0.75% per source"],
        ],
      },
    },
    {
      heading: "Contextuality as the engine, 2009–2013",
      paras: [
        "After moving to UBC as an assistant professor in 2008, Raussendorf turned to a question that the one-way model makes unusually sharp: where does the quantum advantage come from? In a circuit the answer is tangled up with the gates. In the one-way model the quantum part is a fixed state and a set of single-qubit measurements, while all the decisions are made by a classical computer that, in the simplest schemes, only adds bits modulo 2. So the question becomes: what can a very weak classical computer do when it is allowed to query a quantum state?",
        "His paper “Contextuality in measurement-based quantum computation”, posted on 31 July 2009 and revised in April 2013 before publication in Physical Review A, gives one answer. Contextuality is the property, proved by Kochen and Specker and by Bell, that quantum measurement outcomes cannot all be assigned in advance independent of which other compatible measurements are made alongside. Raussendorf showed that, under natural assumptions for qubits, any measurement-based computation that evaluates a non-linear Boolean function with high probability must be contextual. The arXiv abstract notes that this class includes the measurement-based version of the quantum algorithm for discrete logarithms, which has a super-polynomial speed-up over the best known classical method.",
        "The point is subtle but worth stating plainly. The classical side computer can only do linear operations (XOR). If the overall computation produces a non-linear function such as OR or AND, the non-linearity must have come from the quantum correlations. And those correlations, the paper shows, cannot be explained by any table of pre-set answers. A standard small example, shown below, makes this concrete with a three-qubit GHZ state. It is a textbook illustration of the idea rather than a construction specific to the 2009 paper.",
      ],
      worked: {
        title: "Computing OR with a GHZ state and an XOR-only classical computer",
        steps: [
          "Prepare (|000⟩ + |111⟩)/√2. It satisfies four checks on outcome products: XXX = +1, XYY = −1, YXY = −1, YYX = −1, where each letter is the Pauli measured on that qubit and ±1 are the measurement values.",
          "Inputs are bits a and b. The classical computer decides each measurement with XOR only: qubit 1 is measured in Y if a = 1 (else X), qubit 2 in Y if b = 1, qubit 3 in Y if a ⊕ b = 1. The output bit is the XOR of the three outcome bits (bit 0 for value +1, bit 1 for value −1).",
          "(a, b) = (0, 0): settings XXX, product +1, output 0. (1, 0): settings YXY, product −1, output 1. (0, 1): XYY, output 1. (1, 1): YYX, output 1.",
          "The outputs 0, 1, 1, 1 are OR(a, b), a non-linear function, computed with certainty though the side computer only used XOR.",
          "Why no pre-set answers can do this: suppose each qubit carried fixed values x_i and y_i for X and Y. Multiply the four checks. Each x_i and y_i appears exactly twice, so the left side is +1, but the right side is (+1)(−1)(−1)(−1) = −1. The contradiction shows the outcomes depend on the measurement context, which is the kind of contextuality the 2009 paper ties to computational power.",
        ],
      },
    },
    {
      heading: "Phases of matter that compute, 2018–2019",
      paras: [
        "A cluster state is one very special state. A natural worry, raised early on, was that measurement-based computing might work only if the resource state is prepared exactly. Physicists in condensed matter, meanwhile, think in terms of phases: whole families of states, such as all the ground states of slightly different magnets, that share some robust property. If computational power were a property of a phase rather than of a single state, then a resource could be made by cooling a material into that phase, without fine tuning.",
        "His profile at UBC’s Blusson Quantum Matter Institute lists the connection between quantum computation and condensed matter physics, in particular symmetry-protected topological (SPT) order, as one of his main interests. SPT phases are phases of matter that cannot be smoothly connected to a simple product state without breaking a symmetry, though they show no conventional order. Over the 2010s several groups, including his, studied how the computational power of measurement-based schemes behaves across such phases.",
        "On 28 February 2018 Raussendorf, Cihan Okay, Dong-Sheng Wang, David T. Stephen and Hendrik Poulsen Nautrup posted “A computationally universal phase of quantum matter”, published in Physical Review Letters 122, article 090501, in 2019. They reported the first symmetry-protected phase in which every ground state, not just a single finely tuned one, is a universal resource for measurement-based computation. The phase lives in two spatial dimensions, like the 2D cluster state that sits inside it.",
        "The result changed the kind of question being asked. Instead of “is this particular state universal?”, one can ask “which phases of matter compute?”, and get answers that hold throughout a region of parameter space. The 2021 CAP-CRM prize citation names this line of work, computationally universal quantum phases of matter, next to the one-way computer and fault tolerance. What the result does not do is provide a recipe for a working device: it shows that universality is robust within a phase, while the practical questions of preparing such ground states and controlling errors in them remain open.",
      ],
    },
    {
      heading: "Vancouver, patents and the move to Hannover",
      paras: [
        "Raussendorf spent fifteen years at the University of British Columbia: assistant professor from 2008, associate professor from 2013 and full professor from 2021. He was named a Sloan Research Fellow in 2009, his second year there. He was a member of UBC’s Stewart Blusson Quantum Matter Institute and led its Grand Challenge on noisy intermediate-scale quantum computing, which UBC describes as linking theory, experiment and architecture design with quantum materials. UBC quoted him summarising the aim as looking at quantum computing problems that can be solved by materials, and materials problems that quantum computing can solve.",
        "Besides the one-way computer patent with Briegel, UBC lists him as co-inventor, with Chris Monroe and Jungsang Kim of IonQ, of US Patent 9,858,531 B1 for a modular quantum computer architecture. In 2021 he received the CAP-CRM Prize in Theoretical and Mathematical Physics from the Canadian Association of Physicists and the Centre de recherches mathématiques, for contributions to the theory of quantum computing including measurement-based computation, fault tolerance and computationally universal phases of matter.",
        "In January 2023 UBC reported that he had been selected for an Alexander von Humboldt Professorship, Germany’s most highly endowed research award, which brings researchers working abroad to German universities. His host was the Institute of Theoretical Physics at Leibniz University Hannover, which had nominated him. UBC’s report says the professorship was tied to German work towards a scalable, fault-tolerant quantum computer based on ion traps, with 2025 given as the target year; that date is the stated aim of the programme at the time, not a delivered result. The Humboldt Foundation describes his recent focus as fault-tolerant quantum computing and quantum error correction.",
      ],
      table: {
        caption: "Career positions and dates (UBC Blusson QMI profile and Humboldt Foundation)",
        head: ["Years", "Position", "Institution"],
        rows: [
          ["1999–2003", "PhD student", "Ludwig Maximilian University of Munich"],
          ["2003–2006", "Postdoctoral fellow", "California Institute of Technology"],
          ["2006–2007", "Postdoctoral fellow", "Perimeter Institute for Theoretical Physics"],
          ["2008–2013", "Assistant professor", "University of British Columbia"],
          ["2013–2021", "Associate professor", "University of British Columbia"],
          ["2021–2023", "Professor", "University of British Columbia"],
          ["2023–present", "Professor (Humboldt Professorship)", "Leibniz University Hannover"],
        ],
      },
    },
    {
      heading: "What the one-way model did not show, and where it stands",
      paras: [
        "It is worth being clear about the limits. The one-way computer is not more powerful than the circuit model. Any measurement pattern can be translated into a circuit and back with at most modest overhead, so the two models solve the same problems in comparable time. Its value is architectural and conceptual: it moves all the entangling to the start, turns the program into a list of measurements, and makes the role of classical feed-forward explicit.",
        "Nor did the early papers solve the engineering. The 2000 preprint’s optical-lattice route needed every site filled with one atom and individual atoms measured in chosen bases, neither of which was easy at the time. The photon experiment of 2005 used four photons made by chance. The thresholds of 2005 and 2006 were simulations for idealised noise models; they told experimenters what to aim for, not that a device would work. And the requirement for fast classical feed-forward, which the time ordering of measurements imposes, is a real cost in any hardware.",
        "What did follow is a long line of work that uses his ideas directly. In January 2021 a 13-author team including Terry Rudolph and Naomi Nickerson posted “Fusion-based quantum computation”, which builds universal computation from entangling measurements, called fusions, on small entangled resource states of fixed size. For linear optics they reported a scheme that tolerates a 10.4% chance of photon loss in each fusion. It replaces single-qubit measurements on one big cluster with two-qubit measurements on many small states, but it keeps the one-way model’s central move: prepare entanglement first, then compute by measuring. Surface-code experiments on superconducting and other chips use the 2D layout and threshold logic that his 2006 paper with Harrington helped establish. Contextuality and SPT-phase results have made measurement-based computing a meeting point for quantum foundations and condensed matter physics.",
        "Raussendorf himself, as of 2023, works on fault-tolerant quantum computing and error correction at Hannover, according to the Humboldt Foundation. Whether the German ion-trap effort meets the timetable stated in 2023 is beyond what the sources checked here report, and this profile does not guess.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Cluster states and persistent entanglement",
      year: "2000",
      description:
        "With Hans Briegel, introduced the highly entangled states produced when a lattice of qubits interacts through an Ising-type coupling, and showed that they need about N/2 single-qubit measurements to disentangle. They also showed that other states, such as GHZ states, can be carved out of them by local measurements and classical messages. These states, later called cluster states, became the resource of the one-way computer and the prototype of graph states.",
    },
    {
      title: "The one-way quantum computer",
      year: "2001",
      description:
        "With Briegel, proposed a model of universal quantum computation in which all entangling happens once, in the preparation of a cluster state, and the computation consists only of single-qubit measurements whose bases may depend on earlier outcomes. The measurement pattern is the program and the entanglement is consumed. Published in Physical Review Letters 86, 5188, and developed in full with Daniel Browne in Physical Review A in 2003.",
    },
    {
      title: "Fault-tolerant one-way computing in three dimensions",
      year: "2005",
      description:
        "With Jim Harrington and K. Goyal, showed that a three-dimensional cluster state can carry topological error correction based on surface codes, with one axis acting as time. Logical qubits live in defects and gates are done by braiding them. Reported thresholds were 1.4% for local depolarising noise and 0.11% per source when preparation, gates, storage and measurement can all fail.",
    },
    {
      title: "High-threshold fault tolerance in two dimensions",
      year: "2006–2007",
      description:
        "With Harrington, translated the 3D scheme into a local architecture in a plane, using only nearest-neighbour gates and repeated measurement, with a threshold of 0.75% for each of four error sources. The paper, in Physical Review Letters 98, 190504, is widely read as one of the starting points of the planar surface-code architecture used in many current error-correction experiments.",
    },
    {
      title: "Contextuality and computational power",
      year: "2009–2013",
      description:
        "Showed that measurement-based computations on qubits that evaluate a non-linear Boolean function with high probability must be contextual, under natural assumptions. Because the classical side computer only performs XOR, the non-linearity must come from quantum correlations that admit no table of pre-set answers. The result links a foundational feature of quantum theory to computational advantage, including for the discrete-log algorithm.",
    },
    {
      title: "A computationally universal phase of matter",
      year: "2018–2019",
      description:
        "With Cihan Okay, Dong-Sheng Wang, David T. Stephen and Hendrik Poulsen Nautrup, reported the first symmetry-protected phase of matter in two dimensions whose ground states are all universal resources for measurement-based quantum computation. This turned universality from a property of one finely tuned state into a property of a whole phase, connecting quantum computing with condensed matter physics.",
    },
  ],
  honors: [
    { year: "2009", name: "Sloan Research Fellowship" },
    { year: "2020", name: "2003 cluster-state paper selected among Physical Review A’s 26 milestone papers of its first 50 years" },
    { year: "2021", name: "CAP-CRM Prize in Theoretical and Mathematical Physics (Canadian Association of Physicists and Centre de recherches mathématiques)" },
    { year: "2023", name: "Alexander von Humboldt Professorship, held at Leibniz University Hannover" },
  ],
  publications: [
    {
      title: "Persistent entanglement in arrays of interacting particles (with H. J. Briegel)",
      year: "2001",
      venue: "Physical Review Letters 86, 910 (arXiv:quant-ph/0004051, posted 2000)",
      url: "https://arxiv.org/abs/quant-ph/0004051",
    },
    {
      title: "A One-Way Quantum Computer (with H. J. Briegel)",
      year: "2001",
      venue: "Physical Review Letters 86, 5188",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.86.5188",
    },
    {
      title: "Measurement-based quantum computation on cluster states (with D. E. Browne and H. J. Briegel)",
      year: "2003",
      venue: "Physical Review A 68, 022312 (arXiv:quant-ph/0301052)",
      url: "https://arxiv.org/abs/quant-ph/0301052",
    },
    {
      title: "A fault-tolerant one-way quantum computer (with J. Harrington and K. Goyal)",
      year: "2006",
      venue: "Annals of Physics (arXiv:quant-ph/0510135, posted 2005)",
      url: "https://arxiv.org/abs/quant-ph/0510135",
    },
    {
      title: "Fault-tolerant quantum computation with high threshold in two dimensions (with J. Harrington)",
      year: "2007",
      venue: "Physical Review Letters 98, 190504 (arXiv:quant-ph/0610082)",
      url: "https://arxiv.org/abs/quant-ph/0610082",
    },
    {
      title: "Contextuality in measurement-based quantum computation",
      year: "2013",
      venue: "Physical Review A (arXiv:0907.5449, posted 2009)",
      url: "https://www.arxiv.org/abs/0907.5449v3",
    },
    {
      title: "A computationally universal phase of quantum matter (with C. Okay, D.-S. Wang, D. T. Stephen and H. Poulsen Nautrup)",
      year: "2019",
      venue: "Physical Review Letters 122, 090501 (arXiv:1803.00095)",
      url: "https://arxiv.org/abs/1803.00095v2",
    },
  ],
  legacy: [
    "Measurement-based quantum computation is now one of the standard models of quantum computing, taught alongside the circuit model and adiabatic computing. Its vocabulary, cluster states, graph states, byproduct operators, feed-forward and measurement patterns, comes from Raussendorf and Briegel’s papers of 2000–2003. In 2020 Physical Review A counted the 2003 paper among the 26 most influential it had published in fifty years.",
    "The fault-tolerance work of 2005–2007 is probably his most widely used contribution in practice. The idea that a 3D cluster state is a surface code unfolded in time, and the 2D scheme with a 0.75% threshold that follows from it, sit underneath much of the planning for surface-code machines: layouts of nearest-neighbour qubits on a chip, repeated rounds of check measurements, and logical operations performed by moving code boundaries or defects.",
    "For photonic quantum computing the one-way model is close to the default design. Photons are easy to measure and hard to interact, so the plan of building an entangled resource and then consuming it by measurement suits them. The first demonstration, by a team including Walther and Zeilinger in 2005, used four photons. The fusion-based scheme posted in 2021 follows the same logic of computing by measurement, using entangling measurements on many small resource states instead of single-qubit measurements on one large cluster.",
    "His later work moved measurement-based computing into two other fields. The contextuality result made it a test case in quantum foundations for asking which feature of quantum theory gives computational power. The 2019 universal-phase result made it a question in condensed matter physics about which phases of matter compute. Both lines are now pursued by many groups.",
  ],
  misconceptions: [
    {
      myth: "The one-way quantum computer is faster or more powerful than a circuit-based quantum computer.",
      fact: "The two models are equivalent in power: any measurement pattern can be rewritten as a circuit and the reverse, with modest overhead. The one-way model changes how the computation is organised (all entangling first, then measurement and feed-forward), which suits some hardware, notably photons, and makes fault tolerance easier to picture.",
    },
    {
      myth: "Because measurement outcomes are random, a measurement-based computation gives random answers.",
      fact: "Each outcome is random, but the randomness only adds known Pauli byproduct operators. A classical computer records them, often in just a couple of bits per wire, and adjusts later measurement angles or the final readout. The answer of the computation is as reliable as in the circuit model.",
    },
    {
      myth: "“One-way” means information flows in one direction through the cluster like a pipeline.",
      fact: "The name refers to the resource. Measurements consume the entanglement of the cluster state, so it can be used only once and must be prepared again for another run. Information does move along wires in the cluster, but that is not what the name describes.",
    },
    {
      myth: "Raussendorf’s 2D threshold of 0.75% means any device with errors below 0.75% is fault tolerant.",
      fact: "The 0.75% figure was found by simulation for a specific scheme, decoder and noise model with four error sources. Real devices have correlated errors, leakage and other effects outside that model, and need to be well below threshold, not just under it, to get useful logical error rates at reasonable code sizes.",
    },
  ],
  faq: [
    {
      q: "What is the one-way quantum computer in one sentence?",
      a: "It is a model of quantum computation in which you first prepare a large entangled cluster state of qubits and then carry out the whole computation by measuring single qubits one at a time, choosing each measurement basis according to the program and to the results of earlier measurements. Raussendorf and Briegel proposed it in 2000 and published it in Physical Review Letters in 2001. The name comes from the fact that measurement uses up the entanglement, so the cluster can be run only once.",
    },
    {
      q: "Who invented measurement-based quantum computing?",
      a: "Robert Raussendorf and Hans J. Briegel proposed the one-way quantum computer, the first and best-known measurement-based model, while Raussendorf was Briegel’s doctoral student at Ludwig Maximilian University of Munich. The key papers are their 2000 arXiv preprint and 2001 Physical Review Letters article, and the 2003 Physical Review A paper written with Daniel Browne. Other measurement-based schemes using different resources were developed by other researchers, but the cluster-state model is the one the term usually refers to.",
    },
    {
      q: "What is a cluster state?",
      a: "It is an entangled state made by preparing every qubit of a lattice in |+⟩ and applying a controlled-Z gate between every pair of neighbours. It can be described compactly by stabilisers: for every qubit, X on that qubit times Z on each neighbour gives +1. Briegel and Raussendorf showed in 2000 that these states are very robust in their entanglement, needing about N/2 measurements to destroy it, and that is what lets them serve as a resource for a whole computation.",
    },
    {
      q: "Why does measurement not ruin the computation?",
      a: "In ordinary quantum computing, measuring the data destroys the superposition you care about. In the one-way model you never measure the data directly. You measure neighbouring cluster qubits that are entangled with it, and that measurement teleports the data one step along while applying a gate. The randomness of the result shows up only as a known Pauli correction, which a classical computer tracks and compensates. The worked example in this profile follows one such step with numbers.",
    },
    {
      q: "Where did Robert Raussendorf study and work?",
      a: "According to UBC’s Blusson Quantum Matter Institute profile, he did his PhD at LMU Munich from 1999 to 2003, was a postdoctoral fellow at Caltech from 2003 to 2006 and at the Perimeter Institute from 2006 to 2007, and then joined the University of British Columbia as an assistant professor in 2008, becoming associate professor in 2013 and professor in 2021. Since 2023 he has been a professor at Leibniz University Hannover, through an Alexander von Humboldt Professorship.",
    },
    {
      q: "What did his fault-tolerance work show?",
      a: "With Jim Harrington and K. Goyal in 2005 he showed that a three-dimensional cluster state can be made fault tolerant using surface-code error correction, with thresholds of 1.4% for local depolarising noise and 0.11% per source in a fuller noise model. With Harrington in 2006–2007 he converted this to a two-dimensional nearest-neighbour architecture with a threshold of 0.75% per error source. These are simulated thresholds for specific noise models, but they made surface-code computing look feasible.",
    },
    {
      q: "Was the one-way computer ever built?",
      a: "Small demonstrations have been. In 2005 a team whose authors included P. Walther and A. Zeilinger made four-photon cluster states, demonstrated a universal set of one- and two-qubit operations on them and ran Grover’s search algorithm, as reported in Nature. Large fault-tolerant one-way computers have not been built. Measurement-driven photonic designs, such as the fusion-based scheme posted in 2021, remain under development.",
    },
    {
      q: "What does contextuality have to do with quantum computing?",
      a: "Contextuality means quantum measurement results cannot all be fixed in advance independent of which other compatible measurements are made. In his 2009 paper, published in Physical Review A after a 2013 revision, Raussendorf showed that measurement-based computations on qubits that compute a non-linear Boolean function with high probability must be contextual. Since the classical controller in these schemes only adds bits, contextuality is what supplies the extra computing power.",
    },
    {
      q: "What is a computationally universal phase of matter?",
      a: "It is a phase, a whole family of quantum states connected without a phase transition, in which every ground state can serve as a universal resource for measurement-based computing. In 2018–2019 Raussendorf and four co-authors reported the first such phase protected by symmetry, in two dimensions. The point is robustness: one does not need to prepare the exact cluster state, only any state in the right phase, though preparing and controlling such states in practice is still an open problem.",
    },
    {
      q: "What prizes has he received?",
      a: "The sources checked list a Sloan Research Fellowship in 2009, the CAP-CRM Prize in Theoretical and Mathematical Physics in 2021 from the Canadian Association of Physicists and the Centre de recherches mathématiques, and an Alexander von Humboldt Professorship in 2023, held at Leibniz University Hannover. In 2020 Physical Review A also selected his 2003 paper with Browne and Briegel as one of its 26 milestone papers. Other honours may exist that these sources do not mention.",
    },
  ],
  famousQuote: {
    text: "I also view it as a recognition of the fact that quantum computation needs fundamental research.",
    source: "On receiving the 2021 CAP-CRM Prize, UBC Department of Physics & Astronomy news, 7 December 2021",
  },
  related: [
    { label: "Measurement-based quantum computing", href: "/dictionary/measurement-based-quantum-computing" },
    { label: "Cluster state", href: "/dictionary/cluster-state" },
    { label: "Graph state", href: "/dictionary/graph-state" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Controlled-Z gate", href: "/dictionary/controlled-z-gate" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Quantum contextuality", href: "/dictionary/quantum-contextuality" },
    { label: "Fusion-based quantum computing", href: "/dictionary/fusion-based-quantum-computing" },
    { label: "Photonic qubit", href: "/dictionary/photonic-qubit" },
  ],
  relatedPeople: ["hans-briegel", "anton-zeilinger", "alexei-kitaev", "sergey-bravyi", "barbara-terhal", "daniel-gottesman"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Alexander von Humboldt Professorship 2023: Robert Raussendorf (Humboldt Foundation)",
      url: "https://www.humboldt-foundation.de/en/explore/newsroom/dossier-alexander-von-humboldt-professorship/robert-raussendorf",
      note: "Born in Germany (no year or town), doctorate at LMU Munich in 2003 on the one-way computer, postdocs at Caltech and Perimeter, UBC ranks with years, Sloan 2009, CAP-CRM 2021, Hannover as nominating and host university, recent focus on fault tolerance.",
    },
    {
      title: "Robert Raussendorf, team member profile (UBC Stewart Blusson Quantum Matter Institute)",
      url: "https://qmi.ubc.ca/team-member/robert-raussendorf/",
      note: "Dated career list: PhD LMU 1999–2003, Caltech 2003–2006, Perimeter 2006–2007, UBC 2008–2023 by rank, Hannover 2023–present; research interests including contextuality and symmetry-protected topological order.",
    },
    {
      title: "Robert Raussendorf receives CAP-CRM Prize in Theoretical and Mathematical Physics (UBC Physics & Astronomy, 7 December 2021)",
      url: "https://www.phas.ubc.ca/robert-raussendorf-receives-cap-crm-prize-theoretical-and-mathematical-physics",
      note: "Prize citation topics, the two US patents (with Briegel; with Monroe and Kim of IonQ), his NISQ Grand Challenge at Blusson QMI, and the quoted remark used as the famous quote.",
    },
    {
      title: "PHAS faculty Robert Raussendorf awarded Humboldt Professorship (UBC Physics & Astronomy, 6 January 2023)",
      url: "https://phas.ubc.ca/phas-faculty-robert-raussendorf-awarded-lifetime-achievement-award-quantum-research",
      note: "Humboldt Professorship at Leibniz University Hannover from summer 2023, the stated ion-trap fault-tolerant computer aim for 2025, born in Germany, PhD 2003, full professor 2021.",
    },
    {
      title: "Milestone quantum computing paper celebrated in journal’s 50-year anniversary edition (UBC Physics & Astronomy, 23 November 2020)",
      url: "https://phas.ubc.ca/milestone-quantum-computing-paper-celebrated-journals-50-year-anniversary-edition",
      note: "Physical Review A list of 26 milestone papers, citation counts of about 800 and over 2,400, paper written during his PhD with Briegel, his “bypasses the Schrödinger equation” remark.",
    },
    {
      title: "A One-Way Quantum Computer, Physical Review Letters 86, 5188 (APS abstract page)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.86.5188",
      note: "Authors and LMU affiliation, received 25 October 2000, published 28 May 2001, abstract wording on cluster states as one-way computers with measurements as the program.",
    },
    {
      title: "Quantum computing via measurements only (arXiv:quant-ph/0010033, ar5iv rendering)",
      url: "https://ar5iv.arxiv.org/html/quant-ph/0010033",
      note: "Posting date 7 October 2000 (checked on the arXiv listing), 5-qubit rotation and 4-qubit CNOT, byproduct set and two-bit record for a wire, partial time ordering, optical-lattice occupation 0.44 versus percolation threshold 0.31.",
    },
    {
      title: "Persistent entanglement in arrays of interacting particles (arXiv:quant-ph/0004051)",
      url: "https://arxiv.org/abs/quant-ph/0004051",
      note: "Posted 11 April 2000 by Briegel and Raussendorf; Schmidt measure, persistency of about N/2, GHZ states obtainable by LOCC; journal DOI for Physical Review Letters 86, 910.",
    },
    {
      title: "Measurement-based quantum computation with cluster states (arXiv:quant-ph/0301052)",
      url: "https://arxiv.org/abs/quant-ph/0301052",
      note: "Posted 13 January 2003 by Raussendorf, Browne and Briegel; universality proof, graph description, QFT and adder examples, finite clusters; DOI for Physical Review A 68, 022312.",
    },
    {
      title: "A fault-tolerant one-way quantum computer (arXiv:quant-ph/0510135)",
      url: "https://arxiv.org/abs/quant-ph/0510135",
      note: "Posted 17 October 2005 with Harrington and Goyal; 3D cluster with topological error correction via surface codes; thresholds 1.4% and 0.11%; Annals of Physics DOI.",
    },
    {
      title: "Fault-tolerant quantum computation with high threshold in two dimensions (arXiv:quant-ph/0610082)",
      url: "https://arxiv.org/abs/quant-ph/0610082",
      note: "Posted 11 October 2006 with Harrington; 2D local architecture with a 0.75% threshold per error source; DOI for Physical Review Letters 98, 190504.",
    },
    {
      title: "Contextuality in measurement-based quantum computation (arXiv:0907.5449)",
      url: "https://www.arxiv.org/abs/0907.5449v3",
      note: "Posted 31 July 2009, revised 27 April 2013; result that MBQC computing non-linear Boolean functions with high probability is contextual; discrete-log example; Physical Review A DOI.",
    },
    {
      title: "A computationally universal phase of quantum matter (arXiv:1803.00095)",
      url: "https://arxiv.org/abs/1803.00095v2",
      note: "Posted 28 February 2018 with Okay, Wang, Stephen and Poulsen Nautrup; first symmetry-protected phase with universal computational power, in 2D; DOI for Physical Review Letters 122, 090501.",
    },
    {
      title: "Experimental one-way quantum computing (arXiv:quant-ph/0503126)",
      url: "https://arxiv.org/abs/quant-ph/0503126",
      note: "Walther, Resch, Rudolph, Schenck, Weinfurter, Vedral, Aspelmeyer and Zeilinger, posted 14 March 2005; four-photon cluster states, four-qubit tomography, universal operations and Grover search; Nature DOI.",
    },
    {
      title: "Fusion-based quantum computation (arXiv:2101.09310)",
      url: "https://arxiv.org/abs/2101.09310",
      note: "Posted 22 January 2021 by 13 authors including Terry Rudolph and Naomi Nickerson; universal computation from fusions on small resource states; 10.4% photon-loss tolerance per fusion for linear optics. Used for the current state of measurement-driven photonic designs.",
    },
  ],
};
