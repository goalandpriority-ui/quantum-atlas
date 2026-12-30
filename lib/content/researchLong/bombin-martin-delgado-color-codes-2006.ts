import type { ResearchLong } from "../researchTypes";

export const bombinMartinDelgadoColorCodes2006Long: ResearchLong = {
  background: [
    "By 2006 there were two well-developed ways to protect quantum information. Concatenated codes such as Steane’s seven-qubit code had convenient logical gates: CNOT, Hadamard and the phase gate could each be applied by acting on every qubit of a block with the same single-qubit or two-qubit gate, so one fault could never spread to two qubits of the same block. But they needed interactions between distant qubits and their error thresholds were low. Kitaev’s toric code and its planar version by Bravyi and Kitaev had the opposite profile: checks on four neighbouring qubits, a natural picture as a lattice, and good thresholds, but logical gates that were awkward. A Hadamard on every qubit of a toric code swaps the X checks on vertices with the Z checks on faces, so it maps the code to a shifted copy of itself rather than to itself, and no phase gate applied qubit by qubit preserves the code.",
    "Topological protection was also tied in most people’s minds to anyons: in Kitaev’s 2003 proposal, computing meant creating quasiparticle excitations and moving them around each other. For the codes known then, braiding gives only some gates, and a universal set needs extra resources. A second line of work, started by Bravyi and Kitaev in 2004, showed that perfect Clifford gates plus a supply of noisy “magic” states, purified by distillation, are enough for universal computation. That moved the question to which codes give the Clifford group cheaply and fault-tolerantly.",
    "A third motivation, the one in the title, came from quantum communication. Protocols that purify noisy entangled pairs, known as entanglement distillation, are built from Clifford operations: the paper notes that the most general description of such protocols relies on Clifford unitaries. A code that applies the whole Clifford group without touching qubits one at a time would let those protocols run on protected qubits, together with teleportation and dense coding.",
    "H. Bombin and M. A. Martin-Delgado, of the Departamento de Física Teórica I of the Universidad Complutense de Madrid, posted the paper to arXiv on 16 May 2006 as quant-ph/0605138. It appeared in Physical Review Letters 97, article 180501, later in 2006. The letter has 16 references and gave the construction its name, colour codes.",
  ],
  whatTheyDid: [
    "The authors start from a two-dimensional lattice drawn on a closed surface, such as a torus, with two properties: exactly three links meet at every site, and the faces (plaquettes) can be coloured red, green and blue so that faces sharing a link differ in colour. A qubit sits on every site. Each plaquette p gets two stabilizer generators, B_p^X, the product of X on every qubit around p, and B_p^Z, the same with Z. Because two plaquettes always share an even number of sites, all these checks commute.",
    "To count encoded qubits they use shrunk lattices. The red shrunk lattice has a site for each red plaquette and a link for each red link of the original lattice; the green and blue versions are built the same way. The products of B_p^X over all plaquettes of one colour are the same operator for all three colours, and likewise for Z, which makes four generators redundant on a closed surface. Counting with the Euler characteristic χ of a shrunk lattice then gives the paper’s equation (3), k = 4 − 2χ: four logical qubits on a torus (χ = 0) and none on a sphere (χ = 2). The count depends only on the surface.",
    "Logical operators are string operators: products of X or Z along a closed path in one of the shrunk lattices. Strings of the same colour commute, and so do strings in the same homology class; the product of a red, a green and a blue string with the same homology acts trivially on the code. On a torus the authors match these strings to the Pauli operators of four qubits, X₁ to X₄ and Z₁ to Z₄, in their equations (7) and (8).",
    "Next comes the construction that later work kept: triangular codes. Removing a plaquette of a given colour leaves a border of that colour, on which only strings of that colour can end. Starting from a colour code on a sphere, the authors remove one site, its three links and the three plaquettes around it, which leaves a triangle with one red, one green and one blue border and two fewer independent generators than the sphere code, so the patch stores one logical qubit. A nontrivial logical operator must touch all three borders, for instance a three-string operator T made of one string of each colour meeting at a point, so the distance grows with the size of the triangle.",
    "Finally they show which gates act transversally. With H, K = diag(1, i) and CNOT as generators of the Clifford group, they check how each gate, applied to every qubit (or to matching pairs of qubits in two stacked codes for CNOT), transforms the generators and the logical operators X̂ and Ẑ, which here can be taken as X or Z on all qubits. They also write down the logical basis states, describe a destructive measurement of Ẑ by measuring every qubit in the Z basis, and note that the Hamiltonian H = −Σ_p B_p^X − Σ_p B_p^Z has the code space as its gapped ground space, so the code also describes a topologically ordered phase.",
  ],
  results: [
    "Hadamard and CNOT work on every colour code. Since B_p^X and B_p^Z act on the same qubits, a Hadamard on every qubit swaps each face’s two checks with each other and leaves the stabilizer group unchanged, while turning X̂ into Ẑ and back. A CNOT between corresponding qubits of two stacked codes maps checks of the pair to checks of the pair, as for any CSS code with matching layouts.",
    "The phase gate needs a condition, and the paper states it exactly. Applying K to all v sites of a plaquette turns B_p^X into (−1)^(v/2) B_p^X B_p^Z. That operator is in the stabilizer group only when the sign is +1, so every plaquette must have v = 4m sites for some integer m. The authors say Figure 4(b) shows triangular codes of any size with that property, and add that when the total number of qubits is 3 mod 4, K on every qubit acts as logical K† rather than K, which they call a minor detail. With H, K and CNOT all transversal on such lattices, every Clifford operation is available qubit by qubit.",
    "The consequence they emphasise is for distillation and universality. Entanglement distillation, teleportation and dense coding need only Clifford operations and measurements, so they can run on these codes with no selective addressing of physical qubits. Adding magic states, distilled as Bravyi and Kitaev proposed, gives a universal gate set without braiding any quasiparticles, which the paper presents as a different route to topological quantum computing from the anyon-based one.",
    "For this page the d = 3 and d = 5 triangular codes on the honeycomb lattice were built and checked in Python. They have 7 and 19 qubits and one logical qubit each, a brute-force search confirms distances 3 and 5, and the 7-qubit one is the Steane code after relabelling its qubits. The paper itself gives no qubit-count formula, no explicit distance and no threshold.",
  ],
  limitations: [
    "The letter proves code properties, not fault tolerance under realistic noise. It reports no threshold, no decoder and no circuit for measuring the weight-4, weight-6 or weight-8 checks; those came later, and they turned out to be the weak point. Katzgraber, Bombin and Martin-Delgado estimated a 10.9% threshold in 2009 for the idealised case of perfect check measurements, but Landahl, Anderson and Rice found 0.082% in 2011 for a 4.8.8 colour code with full circuit noise, against 0.75% to 1.1% that they cite for the surface code under the same restrictions.",
    "Transversal gates do not make a universal set. The Clifford group can be simulated efficiently on a classical computer, so the non-Clifford part still has to come from magic states (with their distillation cost) or from three-dimensional codes. The paper does not estimate what distillation would cost in a colour-code machine.",
    "The phase-gate rule as written covers lattices whose faces all have a multiple of 4 sites, such as the square-octagon tiling. The honeycomb lattice, now the most common choice, has hexagons with 6 sites, and uniform K maps a hexagon’s X check to minus its allowed partner. A check for this page shows that applying K on one sublattice of the honeycomb and K† on the other fixes this; that variant is still a product of single-qubit gates, but it is not stated in the letter.",
    "Transversal CNOT needs every qubit of one block to interact with its partner in another block. On a flat chip with nearest-neighbour couplings this is not local, so platforms with fixed planar wiring usually fall back on lattice surgery or similar methods. The letter assumes two stacked blocks rather than engineering them.",
  ],
  legacy: [
    "The construction spread fast. In October 2006 Bombin and Martin-Delgado posted Topological Computation without Braiding, which extends the idea to three-dimensional lattices they call 3-colexes and claims a universal gate set without selective addressing. Kubica and Beverland’s 2014 paper later gave a simpler account of how three-dimensional colour codes give a transversal T-type gate and obtain the Hadamard by code switching, a universal set without distillation. In 2015 Kubica, Yoshida and Pastawski showed that a colour code is equivalent, up to local operations and extra qubits, to decoupled copies of the toric code, and that the triangular code corresponds to a folded toric code.",
    "Error-threshold work followed the same arc as for the surface code. The 2009 stat-mech mapping gave 10.9% for perfect measurements, Landahl and colleagues’ 2011 circuit study gave 0.082%, and Chamberland, Kubica, Yoder and Zhu’s 2019 design for hexagonal codes on three-valent hardware graphs with flag qubits reported 0.2% for circuit-level noise. The gap to the surface code narrowed but did not close in those studies.",
    "Experiments began with the smallest triangle. Ryan-Anderson and colleagues reported in 2021 real-time fault-tolerant error correction of one logical qubit in the [[7,1,3]] colour code on a ten-qubit trapped-ion machine, with a logical state-preparation-and-measurement error of 1.7(6) × 10⁻³ against 2.4(8) × 10⁻³ physical. Google Quantum AI’s 2024 preprint, published in Nature, ran distance-3 and distance-5 hexagonal colour codes on its Willow chip and reported that the logical error per cycle fell from 0.0171(3) to 0.0110(2), a suppression factor of 1.56(4).",
    "The paper’s question, which code gives cheap logical gates, now drives much of the field. Campbell, Terhal and Vuillot’s 2017 review in Nature compares magic-state distillation, colour-code techniques and other routes to a universal gate set, and the site’s summaries of the Eastin–Knill theorem and of magic-state cultivation follow the same thread.",
  ],
  keyNumbers: [
    { label: "Encoded qubits on a closed surface", value: "k = 4 − 2χ (paper, equation 3); 4 on a torus" },
    { label: "Checks per face", value: "2 (one X type, one Z type, same qubits)" },
    { label: "Phase-gate condition", value: "every face has v = 4m sites; K on all qubits maps B_p^X to (−1)^(v/2) B_p^X B_p^Z (paper)" },
    { label: "Qubits in triangular honeycomb codes, d = 3, 5, 7", value: "7, 19, 37 (built and checked for this page)" },
    { label: "Qubits in triangular 4.8.8 codes, d = 3, 5, 7", value: "7, 17, 31, from Landahl, Anderson and Rice’s ½d² + d − ½ (2011)" },
    { label: "Threshold, perfect measurements", value: "10.9(2)% (Katzgraber, Bombin and Martin-Delgado, 2009)" },
    { label: "Threshold, circuit noise, 4.8.8 code", value: "0.082(3)% (Landahl, Anderson and Rice, 2011)" },
    { label: "Threshold, circuit noise, hexagonal code with flags", value: "0.2% (Chamberland, Kubica, Yoder and Zhu, 2019)" },
    { label: "Google colour code, logical error per cycle", value: "0.0171(3) at d = 3, 0.0110(2) at d = 5; Λ = 1.56(4) (authors’ values, 2024)" },
    { label: "References in the letter", value: "16" },
  ],
  howToRead: [
    "The letter is short and dense. Read the first section on colour codes with Figure 1 open: the definition of the lattice, equation (1) for the generators and the idea of shrunk lattices. Then read the triangular-code section with Figures 3 and 4, and the paragraph on Clifford gates with equations (9) to (11) and the K̂ formula. That is the part that later papers build on. The torus strings in equations (4) to (8) and the Hamiltonian in equation (13) can wait for a second reading.",
    "Notation to know: the paper writes K for the phase gate diag(1, i) that most texts call S, Λ(X) for CNOT, hats for the same gate applied to every qubit, and B_p^X, B_p^Z for the face checks. χ is the Euler characteristic, faces plus sites minus links, and homology is the idea of closed paths that cannot be shrunk to a point. The site’s lessons on the stabilizer formalism and the Clifford group cover the background.",
    "To see the paper in action, draw the seven-qubit triangle (three four-site faces meeting at one central site), write out its six checks and confirm by hand that H on every qubit keeps them, and that K on every qubit does too because each face has four sites. The deep sections below repeat this for the 19-qubit honeycomb triangle, where the simple rule fails.",
  ],
  faq: [
    {
      q: "What is a colour code, in one sentence?",
      a: "A stabilizer code with one qubit on each site of a lattice where three links meet at every site and faces can be coloured with three colours, with one X check and one Z check on the qubits around every face.",
    },
    {
      q: "Is the Steane code a colour code?",
      a: "Yes. The smallest triangular colour code has seven qubits and three four-site faces, and after relabelling the qubits its faces are exactly the rows of the Hamming parity-check matrix, as checked for this page. The 2006 letter does not mention Steane’s code by name.",
    },
    {
      q: "Why are colour codes better than the surface code for logical gates?",
      a: "Because each face’s X and Z checks sit on the same qubits, a Hadamard on every qubit maps the code to itself, and with suitable face sizes so does the phase gate. In the surface code the X and Z checks are on different sets of qubits, so these gates need extra steps such as lattice surgery or code deformation.",
    },
    {
      q: "Does the paper give a threshold?",
      a: "No. Later work did: 10.9% with perfect measurements (Katzgraber, Bombin and Martin-Delgado, 2009), 0.082% with full circuit noise for a 4.8.8 code (Landahl, Anderson and Rice, 2011) and 0.2% for hexagonal codes with flag qubits (Chamberland and colleagues, 2019).",
    },
    {
      q: "Why is the paper called Topological Quantum Distillation?",
      a: "Entanglement distillation protocols are built from Clifford operations, and these codes apply every Clifford operation transversally inside a topologically protected code. The title points to running distillation, and also magic-state distillation, on protected qubits.",
    },
    {
      q: "Can colour codes do a T gate transversally?",
      a: "Not in two dimensions. The 2D codes give the Clifford group, and T must come from magic states. Three-dimensional colour codes have a transversal T-type gate, with Hadamard done by code switching, as Kubica and Beverland explained in 2014. The Eastin–Knill theorem, summarised elsewhere on this site, rules out a fully transversal universal set for any code that detects all single-qubit errors.",
    },
    {
      q: "How many qubits does a distance-5 colour code need?",
      a: "19 data qubits on the honeycomb lattice and 17 on the square-octagon (4.8.8) lattice, against 25 for a rotated surface code. Measurement qubits come on top: Google’s 2024 distance-5 experiment used 19 data and 18 auxiliary qubits, 37 in all.",
    },
    {
      q: "Has a colour code been run on real hardware?",
      a: "Yes. The seven-qubit colour code was run with real-time correction on a ten-qubit trapped-ion machine (Ryan-Anderson and colleagues, 2021), and Google Quantum AI reported distance-3 and distance-5 colour codes on a superconducting processor in 2024.",
    },
  ],
  relatedAlgorithms: ["quantum-error-correction-codes", "magic-state-distillation", "lattice-surgery"],
  relatedHardware: ["google-willow"],
  relatedTerms: ["color-code", "steane-code", "transversal-gate", "eastin-knill-theorem", "magic-state"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "repetition-code-and-steane-code", title: "The Repetition Code and the Steane Code" },
    { slug: "the-clifford-group", title: "The Clifford Group" },
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
    { slug: "the-surface-code", title: "The Surface Code" },
  ],
  relatedPapers: ["steane-error-correcting-codes-1996", "bravyi-kitaev-magic-states-2005", "eastin-knill-transversal-gates-2009", "bravyi-kitaev-codes-lattice-with-boundary-1998", "gidney-magic-state-cultivation-2024"],
};
