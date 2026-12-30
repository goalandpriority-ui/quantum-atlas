import type { DeepProfile } from "../deepTypes";

export const bombinMartinDelgadoColorCodes2006Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The letter’s claims one by one, and where each stands now",
      body: [
        "The letter packs a definition, a counting formula, a new boundary construction and a gate theorem into a short Physical Review Letters paper. Several properties that are now attached to colour codes, such as qubit-count formulas, thresholds and named lattices like 4.8.8 or 6.6.6, are not in it. The table separates what the paper states from what later papers added, so that a reader can tell which source to cite for which fact.",
      ],
      table: {
        caption: "Claims as read in the arXiv full text (version 3) and later papers named in the last column, all opened on 30 December 2026.",
        headers: ["Claim", "Where in the letter", "Later status (source)"],
        rows: [
          ["Two checks per face, X type and Z type, on a 3-valent, 3-colourable lattice", "Equation (1), Figure 1", "Standard definition, used unchanged by Landahl et al. (2011) and Google Quantum AI (2024)"],
          ["k = 4 − 2χ logical qubits on a closed surface", "Equation (3)", "Reproduced for tori in this page’s check (k = 4 for 18, 72 and 162 qubits)"],
          ["Triangular code with three coloured borders stores one qubit, distance can grow", "Triangular-code section, Figures 3 and 4", "The form used in every colour-code experiment found for this page"],
          ["Transversal H and CNOT", "Equations (9)–(11)", "Confirmed; Google reports transversal single-qubit Cliffords at d = 3 (2024)"],
          ["Transversal K if every face has v = 4m sites", "K̂ formula and Figure 4(b)", "Landahl et al. name 4.8.8 as the lattice of their three with the whole Clifford group transversal"],
          ["Universality through magic states, no braiding", "Final section, citing Bravyi and Kitaev", "Still the standard 2D route; 3D colour codes offer code switching instead (Kubica and Beverland, 2014)"],
          ["Code space is the gapped ground space of H = −Σ B_p^X − Σ B_p^Z", "Equation (13)", "Developed in later work on topological order; no gap value is given in the letter"],
          ["Threshold, decoder, qubit-count formula", "Not in the letter", "Katzgraber et al. 2009, Landahl et al. 2011, Chamberland et al. 2019"],
        ],
      },
    },
    {
      heading: "The 19-qubit honeycomb triangle, built and checked",
      body: [
        "Computed for this page on 30 December 2026 with check.py. The letter shows its triangular codes only as figures, so the distance-5 code was constructed explicitly to see the definition at work. The construction uses the dual picture: faces sit on the points of a triangular lattice, coloured by (a − b) mod 3 for lattice coordinates (a, b), and qubits sit on the small triangles, which are the sites of the honeycomb. Every small triangle has one corner of each colour, so every site touches one red, one green and one blue face, which is the three-colour condition. The patch is cut by three lines that run through face centres of a single colour, which halves each face on the border.",
        "Step 1, the counts. The patch has 19 qubits and 9 faces: 3 full hexagons with 6 qubits each and 6 half-faces on the borders with 4 qubits each, 3 faces of each colour. Each face gives an X check and a Z check, 18 checks in all.",
        "Step 2, commutation. Any two faces share 0 or 2 qubits, so an X check and a Z check always overlap on an even number of qubits and commute. The script checks all 81 pairs.",
        "Step 3, encoded qubits. Over GF(2), the 9 rows of the face matrix are independent, so the X checks have rank 9 and the Z checks rank 9. The number of logical qubits is 19 − 9 − 9 = 1.",
        "Step 4, distance. A logical X operator is a set of qubits that meets every face an even number of times but is not itself a product of faces. A brute-force search over all subsets finds none of weight 4 or less and 36 of weight 5, so the distance is 5. The all-ones string, X on all 19 qubits, is also a logical operator; it has odd weight, which is why X̂ and Ẑ on all qubits anticommute, the point the letter makes about an odd qubit count.",
        "Step 5, the small case. The same recipe one size down gives 7 qubits and 3 four-qubit faces that pairwise share 2 qubits and all meet in 1. Relabelling the qubits by the permutation (1, 3, 5, 7, 6, 2, 4) turns the three faces into {4,5,6,7}, {2,3,6,7} and {1,3,5,7}, the rows of the Hamming parity-check matrix, so this is Steane’s code. Sizes 7 and 9 of the recipe give 37 and 61 qubits with one logical qubit each, matching the formula (3d² + 1)/4 that the site’s colour-code entry quotes.",
      ],
      table: {
        caption: "Triangular honeycomb colour codes built for this page (check.py, 30 December 2026). Distances for d = 7 and 9 were not brute-forced.",
        headers: ["Target d", "Qubits", "Faces (4-site, 6-site)", "Rank of X checks", "Logical qubits", "Distance found"],
        rows: [
          ["3", "7", "3 (3, 0)", "3", "1", "3, with 7 weight-3 logicals"],
          ["5", "19", "9 (6, 3)", "9", "1", "5, with 36 weight-5 logicals"],
          ["7", "37", "18 (9, 9)", "18", "1", "not searched"],
          ["9", "61", "30 (12, 18)", "30", "1", "not searched"],
        ],
      },
    },
    {
      heading: "Why the phase gate wants faces of 4m sites",
      body: [
        "The letter’s condition on K comes from one line of Pauli algebra, traced here with numbers. K = diag(1, i) maps X to K X K† = Y, and on one qubit Y = iXZ. Apply K to all v qubits around a face and the X check becomes the product of v copies of Y, which is i^v times X on all v qubits times Z on all v qubits, that is i^v B_p^X B_p^Z. Since i^v = (−1)^(v/2) for even v, this is the paper’s formula.",
        "Now plug in face sizes. For v = 4, i⁴ = 1, so the X check goes to B_p^X B_p^Z, which is in the stabilizer group: fine. For v = 8, i⁸ = 1: fine. For v = 6, i⁶ = −1, so the X check goes to −B_p^X B_p^Z. The stabilizer group contains +B_p^X B_p^Z, so it would also have to contain −1, which is impossible: the gate takes code states out of the code. That is why the honeycomb lattice, with its six-site faces, fails the letter’s rule, and why a square-octagon lattice, with faces of 4 and 8 sites, passes it.",
        "The honeycomb has a way out that the letter does not discuss. Its sites split into two sublattices (the up and down triangles of the construction above), and every hexagon has 3 sites of each kind while every four-site border face has 2 of each. Applying K on one sublattice and K† on the other gives the face a factor i³ × (−i)³ = 1 for a hexagon and i² × (−i)² = 1 for a border face, so every check maps back into the group. The listing below confirms both statements with explicit matrices.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (listing.py). It prints c in G B_p^X G† = c · B_p^X B_p^Z for one face.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1])",
          "K = np.diag([1, 1j]); Kd = K.conj().T",
          "kron = lambda ms: reduce(np.kron, ms)",
          "def coeff(gates):",
          "    v = len(gates); G = kron(gates)",
          "    BX = kron([X] * v); BZ = kron([Z] * v)",
          "    out = G @ BX @ G.conj().T",
          "    return np.vdot((BX @ BZ).ravel(), out.ravel()).real / 2**v",
          "for v in (4, 6, 8):",
          "    print(\"K on all\", v, \"sites:\", round(coeff([K] * v)))",
          "print(\"hexagon, K and K† alternating:\", round(coeff([K, Kd] * 3)))",
          "# output:",
          "# K on all 4 sites: 1",
          "# K on all 6 sites: -1",
          "# K on all 8 sites: 1",
          "# hexagon, K and K† alternating: 1",
        ],
      },
      after: [
        "Which logical gate results also depends on the code. The logical |0̄⟩ is an equal superposition of the bit strings generated by the X faces, and |1̄⟩ is the same set shifted by the all-ones string. A diagonal transversal gate is a logical gate exactly when it puts one common phase on every string of |0̄⟩ and one common phase on every string of |1̄⟩. The table lists what check.py found by going through all 8 strings of each word for the 7-qubit code and all 512 for the 19-qubit code.",
      ],
      table: {
        caption: "Phases that a transversal phase-type gate puts on the codeword strings (check.py, 30 December 2026). Up and down are the two honeycomb sublattices.",
        headers: ["Code", "Gate on the qubits", "Phases on |0̄⟩ strings", "Phases on |1̄⟩ strings", "Logical result"],
        rows: [
          ["7 qubits (n ≡ 3 mod 4)", "K on all", "all +1", "all −i", "logical K†, as the letter says for n ≡ 3 mod 4"],
          ["7 qubits", "K on up (4 sites), K† on down (3)", "all +1", "all +i", "logical K"],
          ["19 qubits (n ≡ 3 mod 4)", "K on all", "256 at +1, 256 at −1", "256 at +i, 256 at −i", "not a logical gate"],
          ["19 qubits", "K on up (10 sites), K† on down (9)", "all +1", "all +i", "logical K"],
        ],
      },
    },
    {
      heading: "Counting encoded qubits with the Euler characteristic",
      body: [
        "Equation (3) of the letter, k = 4 − 2χ, says the number of logical qubits is fixed by the surface alone. A torus has χ = 0, so k = 4; a sphere has χ = 2, so k = 0; a two-handled surface has χ = −2, so k = 8. The toric code on the same surfaces stores 2, 0 and 4, so a colour code always stores twice as many, consistent with Kubica, Yoshida and Pastawski’s later result that a colour code is equivalent to decoupled copies of the toric code.",
        "The formula was tested for this page on honeycomb colour codes wrapped on a torus. A torus of L × L hexagons, with L a multiple of 3 so that the colouring closes up, has 2L² qubits and L² faces. Every qubit lies on exactly three faces and every face has six qubits. The rank of the face matrix is two less than the number of faces, the two missing ranks per check type being the four redundancies the letter describes (the products over red, green and blue faces coincide), so k = 2L² − 2(L² − 2) = 4 for every size.",
      ],
      table: {
        caption: "Honeycomb colour codes on a torus, computed with check.py on 30 December 2026. Ranks are over GF(2).",
        headers: ["L", "Qubits 2L²", "Faces L²", "Rank of X checks", "Redundant X checks", "Logical qubits"],
        rows: [
          ["3", "18", "9", "7", "2", "4"],
          ["6", "72", "36", "34", "2", "4"],
          ["9", "162", "81", "79", "2", "4"],
        ],
      },
      after: [
        "The triangle stores one qubit for a related reason. Cutting the sphere code (k = 0) open at one site, as the letter does, removes one qubit and three faces, but because of the colour redundancies only one independent X check and one independent Z check are lost: qubits drop by 1, independent constraints by 2, and 0 logical qubits become 1. The 19-qubit count above, 19 − 2 × 9 = 1, is the same fact seen from the other side.",
      ],
    },
    {
      heading: "Lattice choices and what they cost in qubits",
      body: [
        "The letter’s rule for K favours lattices with faces of 4m sites, and Landahl, Anderson and Rice’s 2011 paper used the square-octagon lattice, which they call 4.8.8, writing its data-qubit count as ½d² + d − ½ (equivalently (d + 1)²/2 − 1). They state that technically it is transversal S† that acts as an encoded S on that code, the same kind of detail the letter mentions. The honeycomb lattice, which later hardware papers prefer because every bulk check has the same weight, needs (3d² + 1)/4 data qubits and the sublattice version of K traced above.",
        "The table compares data qubits for the two triangular colour codes and the rotated surface code, together with the total that Chamberland, Kubica, Yoder and Zhu give for their hexagonal design with syndrome and flag qubits, (3d − 1)²/4 for d ≥ 5. It shows a fact that is easy to miss: at equal distance the square-octagon code uses fewer data qubits than the honeycomb code, tending to half the surface code’s count against three quarters. The price is checks on eight qubits, which make syndrome circuits deeper.",
      ],
      table: {
        caption: "Data-qubit counts from the formulas named in the text, evaluated with check.py on 30 December 2026. The last column includes measurement and flag qubits and is given by its authors for d ≥ 5 only.",
        headers: ["d", "Honeycomb (3d² + 1)/4", "4.8.8 (d² + 2d − 1)/2", "Rotated surface d²", "Hexagonal with flags, total (3d − 1)²/4"],
        rows: [
          ["3", "7", "7", "9", "formula not stated for d = 3"],
          ["5", "19", "17", "25", "49"],
          ["7", "37", "31", "49", "100"],
          ["9", "61", "49", "81", "169"],
          ["11", "91", "71", "121", "256"],
        ],
      },
      after: [
        "Layouts differ in their overheads. Google Quantum AI’s distance-5 honeycomb code used 19 data and 18 auxiliary qubits, 37 in all, against the 49 that the flag-qubit design of Chamberland and colleagues needs at the same distance; 18 is twice the code’s 9 faces. At d = 3 the two colour lattices coincide: both give the seven-qubit Steane code, whose four-site faces satisfy the letter’s rule without any sublattice trick.",
      ],
    },
    {
      heading: "Thresholds: 10.9% with perfect checks, 0.082% with real circuits",
      body: [
        "Because the letter gives no threshold, the colour code’s reputation for noise tolerance comes from three later papers that used different noise models. The threshold is the physical error rate below which making the code larger lowers the logical error. Numbers from different models cannot be compared directly, so the table states the model next to each value.",
        "Katzgraber, Bombin and Martin-Delgado mapped error correction with perfect syndrome measurements to a disordered three-body Ising model and found p_c = 0.109(2) in 2009. Landahl, Anderson and Rice then built a decoder that finds the most likely error with an integer program, and reported 10.56(1)% for the same idealised setting on the 4.8.8 code, 3.05(4)% when syndrome bits can also flip, and 0.082(3)% when every gate in the measurement circuit is noisy. Under the same restrictions they cite 0.75% to 1.1% for the surface code, a gap of 9 to 13 times (QuantumAtlas arithmetic: 0.75/0.082 ≈ 9.1, 1.1/0.082 ≈ 13.4). Chamberland and colleagues’ 2019 flag-qubit circuits and adapted decoder raised the circuit-level figure for hexagonal codes to 0.2%, about 2.4 times Landahl’s value, with 12.6% for perfect measurements.",
      ],
      table: {
        caption: "Threshold estimates as reported by their authors, from the papers opened on 30 December 2026. Different lattices and decoders, so treat comparisons across rows with care.",
        headers: ["Year", "Authors", "Code", "Noise model", "Reported threshold"],
        rows: [
          ["2009", "Katzgraber, Bombin, Martin-Delgado", "Colour code (stat-mech mapping)", "Bit flips, perfect measurements", "10.9(2)%"],
          ["2011", "Landahl, Anderson, Rice", "4.8.8", "Perfect measurements, most-likely-error decoder", "10.56(1)%"],
          ["2011", "Landahl, Anderson, Rice", "4.8.8", "Noisy syndrome bits (phenomenological)", "3.05(4)%"],
          ["2011", "Landahl, Anderson, Rice", "4.8.8", "Full circuit noise", "0.082(3)%"],
          ["2011", "Same paper, citing earlier work", "Surface code", "Same restrictions", "0.75% to 1.1%"],
          ["2019", "Chamberland, Kubica, Yoder, Zhu", "Hexagonal, flag qubits", "Circuit-level depolarizing", "0.2%"],
          ["2019", "Same", "Hexagonal", "Perfect measurements", "12.6%"],
        ],
      },
    },
    {
      heading: "Colour codes on hardware, 2021 and 2024",
      body: [
        "Two experiments opened for this page show the code family at small sizes. Ryan-Anderson and 16 co-authors reported in July 2021 real-time fault-tolerant error correction on a ten-qubit trapped-ion machine with a quantum charge-coupled device architecture, using one logical qubit in the [[7,1,3]] colour code. Their abstract gives a logical state-preparation-and-measurement error of 1.7(6) × 10⁻³ against an average physical one of 2.4(8) × 10⁻³.",
        "Google Quantum AI’s December 2024 preprint, with Nathan Lacroix as first author and about 215 names in total, describes a hexagonal colour code embedded in the square grid of a 72-qubit Willow processor, with weight-6 checks in the bulk and weight-4 checks on the border. Going from distance 3 to distance 5, the reported logical error per cycle fell from 0.0171(3) to 0.0110(2) with a neural-network decoder, a ratio Λ₃/₅ = 1.56(4); dividing the two central values gives 1.55, consistent within the stated uncertainty. The same paper gives Λ = 2.31(2) for the surface code on that processor and a simulated colour-code value of 1.680(4). It also reports an added error of 0.0027(3) per transversal logical Clifford gate from randomized benchmarking, post-selected magic-state infidelities as low as 0.0008 for one state and 0.0086 for |T⟩ with about 75% of runs kept, and teleportation between two distance-3 codes with state fidelities of 86.5(1)% to 90.7(1)%.",
      ],
      table: {
        caption: "Reported values as stated by the authors in the papers opened on 30 December 2026; company results are the company’s claims.",
        headers: ["Year", "Team and platform", "Code", "Main reported numbers", "What it shows about the 2006 construction"],
        rows: [
          ["2021", "Ryan-Anderson et al., ten-qubit trapped-ion QCCD machine", "[[7,1,3]] colour code, 1 logical qubit", "Logical SPAM error 1.7(6) × 10⁻³ against physical 2.4(8) × 10⁻³", "The smallest triangle runs with real-time decoding"],
          ["2024", "Google Quantum AI (Lacroix et al.), 72-qubit Willow", "Hexagonal colour code, d = 3 and 5 (37 qubits at d = 5)", "Λ₃/₅ = 1.56(4); 0.0027(3) added error per transversal Clifford", "Errors fall with distance; transversal single-qubit Cliffords work"],
          ["2024", "Same", "Two d = 3 codes", "Teleported-state fidelity 86.5(1)% to 90.7(1)%; |T⟩ infidelity 0.0086 with 75.7% kept", "Logical states and lattice-surgery teleportation on colour codes"],
        ],
      },
    },
    {
      heading: "What the paper is often taken to say, and what it says",
      body: [
        "Short descriptions of colour codes often compress the letter in ways that change its meaning. The points below compare common statements with the text.",
      ],
      bullets: [
        "“Every colour code has a transversal phase gate.” The letter requires faces of 4m sites for K on every qubit. Hexagonal codes need the two-sublattice variant computed above, which the letter does not state.",
        "“Colour codes were the first codes with transversal Clifford gates.” Steane’s seven-qubit code already had them in 1996. What was new was a topological family, with local checks and growing distance, keeping that property.",
        "“Colour codes give a universal transversal gate set.” Not in two dimensions; the letter itself relies on magic states for universality.",
        "“The paper showed colour codes tolerate as much noise as surface codes.” It gives no threshold at all. The 10.9% figure from 2009 is for perfect measurements, and circuit-level estimates since then are lower than the surface code’s.",
        "“The title means magic-state distillation.” It refers first to entanglement distillation, whose protocols are Clifford circuits; magic states enter at the end as the route to universality.",
        "“Fewer data qubits means a cheaper machine.” Data counts are lower than the surface code’s, but measurement and flag qubits, deeper circuits and harder decoding change the total, as the 37-qubit and 49-qubit layouts above show.",
      ],
    },
    {
      heading: "Questions still open twenty years later",
      body: [
        "Decoding remains the central practical question. The colour code’s syndromes do not reduce directly to matching pairs of defects, as the surface code’s do, and the 2024 Google experiment used a neural-network decoder for its main result and a separate decoder for magic-state injection. Kubica, Yoshida and Pastawski’s equivalence with copies of the toric code suggests decoders can be borrowed, but the reported circuit-level thresholds, 0.082% in 2011 and 0.2% in 2019, are still below the surface-code range quoted in those papers.",
        "Whether transversal gates pay for their heavier checks is a system-level question that no single paper opened here settles. On hardware where qubits can be moved or connected at a distance, transversal Clifford gates take one step; on fixed planar chips, the transversal CNOT is not local. Campbell, Terhal and Vuillot’s 2017 review sets colour-code techniques beside magic-state distillation and other approaches and compares their resource costs without declaring a single winner, and the hardware results since then cover distances of 5 or less.",
        "The three-dimensional branch that Bombin and Martin-Delgado opened in October 2006 offers a universal set without distillation through code switching, as Kubica and Beverland described in 2014, but needs a three-dimensional array of qubits or a way to emulate one. How these options compare in total qubits and time for a useful computation is still being worked out, and this page does not predict which will prevail.",
      ],
    },
  ],
  refs: [
    {
      title: "Topological Quantum Distillation (arXiv abstract page)",
      url: "https://arxiv.org/abs/quant-ph/0605138",
      publisher: "arXiv (H. Bombin and M. A. Martin-Delgado)",
      note: "Opened 30 December 2026. Checked the title, the two authors, first submission 16 May 2006, version 3 dated 29 March 2007, DOI 10.1103/PhysRevLett.97.180501, and the abstract: topological codes for entanglement distillation that implement the whole Clifford group without selective addressing, with uses in teleportation, dense coding and magic-state computation.",
    },
    {
      title: "Topological Quantum Distillation (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0605138",
      publisher: "arXiv (H. Bombin and M. A. Martin-Delgado)",
      note: "Opened 30 December 2026. Full text read: affiliation (Departamento de Física Teórica I, Universidad Complutense, Madrid); equation (1) face generators; colour redundancy; k = 4 − 2χ in equation (3); string operators and equations (4)–(8); borders and triangular codes; the three-string operator; H, K, CNOT in equations (9)–(11); K̂ B_p^X K̂† = (−1)^(v/2) B_p^X B_p^Z and the v = 4m condition; the K† remark for 3 mod 4; equations (12) and (13); 16 references; no threshold or named lattice.",
    },
    {
      title: "Universal Quantum Computation with ideal Clifford gates and noisy ancillas",
      url: "https://arxiv.org/abs/quant-ph/0403025",
      publisher: "arXiv (S. Bravyi and A. Kitaev); Physical Review A 71, 022316 (2005)",
      note: "Opened 30 December 2026. Abstract page: Clifford operations plus noisy one-qubit ancillas; distillation of magic states when polarisation along a magic direction exceeds about 65%; Clifford gates plus magic states give universal computation; journal reference and DOI.",
    },
    {
      title: "Topological Computation without Braiding",
      url: "https://arxiv.org/abs/quant-ph/0610024",
      publisher: "arXiv (H. Bombin and M. A. Martin-Delgado); DOI 10.1103/PhysRevLett.98.160502",
      note: "Opened 30 December 2026. Abstract page: submitted 4 October 2006; universal computation in the ground state of a topologically ordered system built on 3-colexes, without selective addressing and without braiding quasiparticles.",
    },
    {
      title: "Error Threshold for Color Codes and Random 3-Body Ising Models",
      url: "https://arxiv.org/abs/0902.4845",
      publisher: "arXiv (H. G. Katzgraber, H. Bombin, M. A. Martin-Delgado); DOI 10.1103/PhysRevLett.103.090501",
      note: "Opened 30 December 2026. Abstract page: submitted 27 February 2009, version 2 of 24 August 2009; the mapping to a random three-body Ising model and the threshold p_c = 0.109(2).",
    },
    {
      title: "Fault-tolerant quantum computing with color codes",
      url: "https://arxiv.org/pdf/1108.5738",
      publisher: "arXiv (A. J. Landahl, J. T. Anderson, P. R. Rice)",
      note: "Opened 30 December 2026. Abstract page and full text: submitted 29 August 2011; 4.8.8 codes; data-qubit count ½d² + d − ½, also written (d + 1)²/2 − 1; d = 3 equal to Steane’s code; 4.8.8 the only one of their three lattices with the whole Clifford group transversal, with transversal S† acting as encoded S; thresholds 10.56(1)%, 3.05(4)% and 0.082(3)%; surface-code range 0.75% to 1.1%; integer-program decoder.",
    },
    {
      title: "Universal transversal gates with color codes: a simplified approach",
      url: "https://arxiv.org/abs/1410.0069",
      publisher: "arXiv (A. Kubica and M. E. Beverland); DOI 10.1103/PhysRevA.91.032330",
      note: "Opened 30 December 2026. Abstract page: submitted 30 September 2014; colour codes in any dimension; transversal phase gate R_n; Hadamard by code switching; a universal fault-tolerant set in three dimensions without state distillation.",
    },
    {
      title: "Unfolding the color code",
      url: "https://arxiv.org/abs/1503.02065",
      publisher: "arXiv (A. Kubica, B. Yoshida, F. Pastawski); DOI 10.1088/1367-2630/17/8/083026",
      note: "Opened 30 December 2026. Abstract page: submitted 6 March 2015; a colour code on a closed manifold is equivalent to decoupled copies of the toric code up to local unitaries and ancillas; the 2D triangular code corresponds to a folded toric code with boundaries.",
    },
    {
      title: "Roads towards fault-tolerant universal quantum computation",
      url: "https://arxiv.org/abs/1612.07330",
      publisher: "arXiv (E. T. Campbell, B. M. Terhal, C. Vuillot); DOI 10.1038/nature23460",
      note: "Opened 30 December 2026. Abstract page: submitted 21 December 2016, version 2 of 12 November 2018; review comparing magic-state distillation, colour-code techniques and other routes to a universal gate set, with resource costs and no-go results for low-dimensional topological codes.",
    },
    {
      title: "Triangular color codes on trivalent graphs with flag qubits",
      url: "https://arxiv.org/pdf/1911.00355",
      publisher: "arXiv (C. Chamberland, A. Kubica, T. J. Yoder, G. Zhu)",
      note: "Opened 30 December 2026. Full text: IBM and Perimeter Institute affiliations; hexagonal triangular colour code with weight-4 and weight-6 checks; total data, syndrome and flag qubits (3d − 1)²/4 for d ≥ 5; circuit-level threshold 0.2% with the Restriction Decoder; 12.6% for code-capacity noise.",
    },
    {
      title: "Realization of real-time fault-tolerant quantum error correction",
      url: "https://arxiv.org/abs/2107.07505",
      publisher: "arXiv (C. Ryan-Anderson and 16 others)",
      note: "Opened 30 December 2026. Abstract page: submitted 15 July 2021; ten-qubit QCCD trapped-ion computer; one logical qubit in the [[7,1,3]] colour code; logical SPAM error 1.7(6) × 10⁻³ against physical 2.4(8) × 10⁻³.",
    },
    {
      title: "Scaling and logic in the color code on a superconducting quantum processor",
      url: "https://arxiv.org/pdf/2412.14256",
      publisher: "arXiv (N. Lacroix, A. Bourassa, F. J. H. Heras and others, Google Quantum AI); DOI 10.1038/s41586-025-09061-4",
      note: "Opened 30 December 2026. Abstract page and full text: submitted 18 December 2024; hexagonal code on a 72-qubit Willow processor; d = 5 with 19 data and 18 auxiliary qubits; ε₃ = 0.0171(3), ε₅ = 0.0110(2), Λ₃/₅ = 1.56(4), simulated 1.680(4), surface code Λ = 2.31(2); 0.0027(3) per transversal Clifford; magic-state infidelities 0.0008 to 0.0086 with about 75% kept; teleportation fidelities 86.5(1)% to 90.7(1)%.",
    },
  ],
};
