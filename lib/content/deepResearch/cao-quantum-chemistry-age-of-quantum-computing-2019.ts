import type { DeepProfile } from "../deepTypes";

export const caoQuantumChemistryAgeOfQuantumComputing2019Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Where the 152 pages go",
      body: [
        "A review’s priorities show in how it spends its pages. The table lists the chapters of arXiv version 2 with the page ranges printed in its table of contents; for chapters 4 to 6 the descriptions follow the subsection titles.",
      ],
      table: {
        caption: "Chapter layout of Cao et al., arXiv:1812.09976v2. Page ranges from the printed table of contents; page counts computed for this page.",
        headers: ["Chapter", "Pages", "Count", "What it does"],
        rows: [
          ["1 Introduction and historical overview", "5–10", "6", "From Manin and Feynman to Lloyd’s 1996 proposal, early chemistry algorithms and variational methods"],
          ["2 Quantum chemistry in the age of quantum computing", "11–34", "24", "Classical static and dynamic methods and where each fails; what phase estimation and VQE change"],
          ["3 Computational complexity", "35–45", "11", "Complexity classes, Table 2 of electronic-structure results, vibronic spectra as permanents"],
          ["4 Algorithms for fault-tolerant machines", "46–73", "28", "Hamiltonian simulation from Trotter to qubitization, phase estimation, state preparation, measurement"],
          ["5 Algorithms for noisy devices", "74–126", "53", "VQE (41 pages: ansätze, measurement, optimisers, experiments, excited states), variational dynamics, adiabatic, linear optics"],
          ["6 Summary and outlook", "127–130", "4", "Closing chapter"],
          ["Appendices A–C", "132–152", "21", "Basis sets; Jordan–Wigner and Bravyi–Kitaev mappings; H₂ from integrals to a VQE circuit"],
        ],
      },
      after: [
        "Two things stand out. Chapter 5 is nearly five times the length of chapter 3 (53 pages against 11), and inside it the ansatz subsection alone runs from page 78 to page 99. That reflects 2018, when variational methods were where the experiments were. Second, the review spends real space on classical dynamics (section 2.2.2 runs from page 21 to page 25) and on vibronic spectra (section 3.3, pages 41 to 44), the two topics that most later reviews compress. This page concentrates on those parts.",
      ],
    },
    {
      heading: "Table 2 read carefully: worst case against everyday chemistry",
      body: [
        "Chapter 3 is the review’s most quoted part and its most misread. It gathers results that place chemistry problems in complexity classes. A problem is in BQP if a quantum computer solves it with high probability in time polynomial in the input size. It is NP-complete if it is among the hardest problems whose answers can be checked quickly by a classical computer, and QMA-complete if it is among the hardest whose answers can be checked quickly by a quantum computer given a quantum state as a witness. Completeness is always a worst-case statement: it says that some instances are as hard as anything in the class, not that typical ones are.",
        "The review’s Table 2 sorts its results into three columns, BQP, NP-complete and QMA-complete. The bullets below restate each entry with the reason it matters to a chemist.",
      ],
      bullets: [
        "BQP, time evolution. Following e^(−iHt) for a local Hamiltonian is efficient on a quantum computer. This is the formal core of the claim that dynamics is the natural quantum application.",
        "BQP, the time-dependent Kohn–Sham potential. Computing the effective potential of time-dependent density functional theory is also in BQP, which the review contrasts with the hardness of the ground-state functional.",
        "NP-complete, the three-dimensional Ising model. The classic example of a classical spin problem whose ground state is hard to find.",
        "NP-complete, Hartree–Fock, both for general systems and for translationally invariant ones. Finding the best single determinant is hard in the worst case, yet self-consistent field iterations converge for most molecules, which the review notes explicitly.",
        "QMA-complete, N-representability. Deciding whether a two-electron reduced density matrix could come from a real N-electron wavefunction. This is why variational 2-RDM methods are not expected to be both exact and efficient in general.",
        "QMA-complete, the universal functional of density functional theory. An efficient exact functional would let a classical computer solve QMA-complete problems, which is not expected.",
        "QMA-complete, the Bose–Hubbard ground state. A bosonic lattice model whose ground energy is as hard as any quantum-verifiable problem.",
      ],
      after: [
        "A careless reading of this list is “chemistry is QMA-hard, so even quantum computers cannot do it”. The review says something narrower. Ground-state problems are hard in the worst case for every computer, quantum included, and so a quantum advantage for ground states must come from structure in real molecules, such as a good initial state, not from complexity theory alone. Dynamics, by contrast, sits in BQP, which is a positive statement about quantum computers. That asymmetry, easy dynamics against worst-case-hard ground states, is the chapter’s most useful idea.",
      ],
    },
    {
      heading: "From a vibronic band to a permanent",
      body: [
        "When a molecule absorbs light and jumps to an excited electronic state, its nuclei find themselves in a new potential well. The absorption band therefore splits into a comb of vibrational lines, the vibronic structure, and the intensity of each line is a Franck–Condon factor, the squared overlap between a vibrational state of the old well and one of the new. The review’s section 3.3 sets this up in the harmonic approximation for a molecule with M = 3N − 6 vibrational modes.",
        "The simplest case shows the idea with numbers. Take one mode whose new well is the old one shifted sideways, with the same frequency. The shift is measured by the Huang–Rhys factor S, and the factor for ending in level n from the old ground state is e^(−S) Sⁿ/n!, a Poisson distribution. For an illustrative S = 0.5 the first three lines carry weights 0.607, 0.303 and 0.076; for S = 1 they are 0.368, 0.368 and 0.184. These values were computed for this page twice, from the formula and by exponentiating a truncated displacement operator in NumPy, and the two agree to five decimals once 40 levels are kept. With only 2 levels the S = 1 ground-line weight comes out as 0.292 instead of 0.368; with 6 levels it is exact to five decimals.",
        "Real molecules are harder because the new normal modes are not just shifted but also rotated and stretched relative to the old ones. The Duschinsky relation writes the new coordinates as q′ = Uq + d, a rotation U plus a shift d, and Doktorov’s construction turns that relation into a unitary operator on the bosonic modes built from displacements, squeezings and rotations. The review then explains the key step: once modes mix, each Franck–Condon amplitude becomes a sum over ways of distributing quanta among modes, and that sum is a permanent, the determinant’s cousin with every sign set to plus.",
        "Permanents are expensive. The review cites Ryser’s algorithm at of order n·2ⁿ operations against n³ for a determinant. For n = 20 that is about 2.1 × 10⁷ against 8,000, a ratio of about 2,600; for n = 50 it is about 5.6 × 10¹⁶ against 125,000 (both computed for this page). Because a linear-optics network naturally produces permanent-weighted outputs, Huh and colleagues proposed in 2014, in work whose published version carries a Nature Photonics DOI, that a modified boson sampler could generate vibronic spectra including Duschinsky effects.",
      ],
      after: [
        "The review stops short of claiming advantage. It notes that hardness proofs for boson sampling concern Haar-random or Gaussian-random unitaries, that chemical Duschinsky matrices are not random draws from those sets, and that whether chemically relevant instances are hard remains unclear. That sentence turned out to be the most important one in the section, as the later-work table below shows.",
      ],
    },
    {
      heading: "Worked example: storing one vibrational mode in qubits",
      body: [
        "A digital quantum computer has no native boson, so a vibrational mode with d kept levels must be written in qubits. The review discusses bosons mainly through linear optics; the digital question was worked out a year later by Sawaya and colleagues, two of whom (Sawaya and Menke) were authors of the review. Their paper compares three encodings, and this page repeats the comparison for d = 8 with its own calculation.",
        "Step 1, qubit counts. In the unary or one-hot encoding, level l is the state with only qubit l set, so d levels need d qubits: 8. In the standard binary encoding, level l is the binary number l, needing ⌈log₂ d⌉ qubits: 3. The Gray code also uses 3 qubits but orders the bit strings so that neighbouring levels differ in a single bit: 000, 001, 011, 010, 110, 111, 101, 100 for levels 0 to 7.",
        "Step 2, why neighbours matter. The position operator q = (b + b†)/√2 only connects level l to l ± 1. In binary, the bit flips between neighbours are 1, 2, 1, 3, 1, 2, 1 for the pairs (0,1) to (6,7); in Gray code all seven are 1. Fewer flipped bits mean shorter Pauli strings. Sawaya and colleagues’ own example is the term |3⟩⟨4| + |4⟩⟨3|. In binary 3 = 011 and 4 = 100 differ in all three bits, and the calculation for this page gives four strings of weight 3: XXX, XYY, YXY and YYX, each with coefficient ±1/4. In Gray code 3 = 010 and 4 = 110 differ in one bit, and the same term becomes XII, XIZ, XZI and XZZ, of weights 1, 2, 2 and 3.",
        "Step 3, whole operators. Decomposing the truncated q and the number operator n = b†b into Pauli strings for each encoding gives the table below (computed for this page by brute-force projection onto all Pauli strings; unary counts checked by brute force at d = 4 and by the pattern that each |l⟩⟨l′| touches at most two qubits).",
      ],
      table: {
        caption: "One vibrational mode truncated to d = 8 levels: qubits and non-identity Pauli strings for the number operator n and the position operator q. Computed for this page with NumPy 2.5.3; total weight is the sum of string weights, a rough proxy for gate cost.",
        headers: ["Encoding", "Qubits", "Strings for n", "Strings for q", "Weights of q’s strings", "Total weight of q"],
        rows: [
          ["Unary (one-hot)", "8", "7, all weight 1", "14", "all 14 of weight 2", "28"],
          ["Standard binary", "3", "3, all weight 1", "12", "1 of weight 1, 4 of weight 2, 7 of weight 3", "30"],
          ["Gray code", "3", "3, weights 1, 2, 3", "12", "3 of weight 1, 6 of weight 2, 3 of weight 3", "24"],
        ],
      },
      after: [
        "Step 4, reading the table. Unary spends the most qubits but keeps every term short and local, which is why Sawaya and colleagues report that it usually needs fewer operations. Gray code beats binary for q, 24 against 30 in total weight, because every neighbour step is a single bit flip. Binary beats Gray code for the diagonal n, 3 against 6, because the binary digits of l add up directly to l. This matches the paper’s own conclusion that the best encoding depends strongly on the operator and on d; it reports savings of up to 33% against unary-only and up to 49% against binary-only simulation by choosing and converting encodings, and a conversion from binary to unary costing roughly 9d entangling gates. For a molecule the counts multiply by mode: water and sulfur dioxide have 3 modes each, so 8 levels per mode means 24 qubits in unary or 9 in binary, while N-methylacetamide, with 12 atoms and 30 modes, would need 240 or 90 (computed for this page).",
      ],
    },
    {
      heading: "Checking the truncation: an anharmonic mode in NumPy",
      body: [
        "Truncation is the hidden choice in every vibrational simulation. A real bond is anharmonic, so its energy levels are not equally spaced and its eigenstates spread over many harmonic levels. The listing below takes a single illustrative mode with H = n + 1/2 + 0.1 q⁴ in units of the harmonic quantum, builds q⁴ from the truncated position matrix, and compares the lowest energy for 4, 8 and 16 kept levels against a 200-level reference. It also re-counts the Pauli strings of q from the table above for the two compact encodings.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: “binary 12 strings, total weight 30”, “gray 12 strings, total weight 24”, then E0 = 0.559146 at 200 levels, 0.557806 (error −1.3e-03) at 4, 0.559134 (−1.2e-05) at 8 and 0.559146 (−8.3e-09) at 16.",
        lines: [
          "import numpy as np, itertools",
          "P = {'I': np.eye(2), 'X': np.array([[0, 1], [1, 0]]),",
          "     'Y': np.array([[0, -1j], [1j, 0]]), 'Z': np.diag([1, -1])}",
          "def q_op(d):                      # q = (a + a†)/√2, truncated to d levels",
          "    a = np.diag(np.sqrt(np.arange(1, d)), 1)",
          "    return (a + a.T) / np.sqrt(2)",
          "def weights(M, code):             # Pauli-string weights of M on log2(d) qubits",
          "    d = len(M); nq = int(np.log2(d)); f = (lambda l: l ^ (l >> 1)) if code == 'gray' else (lambda l: l)",
          "    E = np.zeros((d, d)); E[np.ix_([f(l) for l in range(d)], [f(l) for l in range(d)])] = M",
          "    out = []",
          "    for s in itertools.product('IXYZ', repeat=nq):",
          "        m = P[s[0]]",
          "        for c in s[1:]: m = np.kron(m, P[c])",
          "        if abs(np.trace(m.conj().T @ E)) > 1e-9 and set(s) != {'I'}: out.append(nq - s.count('I'))",
          "    return sorted(out)",
          "for code in ['binary', 'gray']:",
          "    w = weights(q_op(8), code); print(code, len(w), 'strings, total weight', sum(w))",
          "ref = None",
          "for d in [200, 4, 8, 16]:",
          "    q = q_op(d); H = np.diag(np.arange(d) + 0.5) + 0.1 * np.linalg.matrix_power(q, 4)",
          "    e0 = np.linalg.eigvalsh(H)[0]; ref = e0 if ref is None else ref",
          "    print(d, 'levels: E0 =', round(e0, 6), 'error', f'{e0 - ref:.1e}')",
        ],
      },
      after: [
        "The convergence is fast here, about two orders of magnitude per doubling of d from 4 to 16, because a quartic term of strength 0.1 only mildly distorts the oscillator. The errors at 4, 8 and 16 levels are negative, below the reference, but that is not a rule: at 3, 6 and 12 levels the same construction lands above it. Raising a truncated q to the fourth power is not the same as truncating the exact q⁴, so the result is not a variational bound. Building q⁴ in 220 levels and then keeping the first d rows and columns gives errors that are always positive, 4.2 × 10⁻⁴ at 4 levels, 2.0 × 10⁻⁵ at 8 and 5.3 × 10⁻⁹ at 16 (computed for this page), as the variational principle requires. For a qubit budget this is the useful lesson: 8 levels, which is 3 qubits in a compact encoding, already gets the ground energy to about 10⁻⁵ of a vibrational quantum in this model, while 4 levels, 2 qubits, misses by about 10⁻³. Stronger anharmonicity, high overtones or dissociation would need many more. The first excited level converges more slowly in the same run: its gap above the ground state is 1.2518 at 4 levels, 1.2098 at 8 and 1.2104 at 16 (computed for this page).",
      ],
    },
    {
      heading: "The dynamics argument and what it is compared against",
      body: [
        "The review’s case for dynamics rests on two statements in section 2.3.2. Simulating e^(−iHt) for an n-qubit local Hamiltonian takes time polynomial in n on a quantum computer, while exact classical propagation needs time of order 2ⁿ; and quantum simulation avoids the dynamical sign problem that makes real-time path-integral and Monte Carlo methods fail as time grows. Chapter 4 adds the cost formulas, from Lloyd’s ℓτ²/ε gates onwards.",
        "The comparison deserves care. Exact propagation, which needs the full spectrum of the Hamiltonian, is used only for tiny systems. The review’s own survey in section 2.2.2 lists the methods chemists actually use: classical molecular dynamics, whose limit is the time scale (it cites haemoglobin conformational changes as far beyond reach); path-integral, centroid and ring-polymer molecular dynamics for nuclear quantum effects; tensor-network propagation, whose bond dimension grows as entanglement builds; and MCTDH and related multireference methods for nonadiabatic events at conical intersections, where two electronic surfaces touch. An advantage in dynamics means beating these, and the review does not attempt that comparison for any molecule.",
        "Experiments since then have been small analogue or hybrid demonstrations rather than digital simulations at scale. Sparrow and colleagues reported in Nature in 2018 a reprogrammable photonic chip on which photons stand in for vibrational quanta; in the harmonic approximation they simulated vibrational dynamics of six four-atom molecules (H₂CS, SO₃, HNCO, HFHF, N₄ and P₄), energy transport in N-methylacetamide, thermal relaxation and anharmonic effects in water, and a feedback search for states that favour one dissociation pathway of ammonia. Whitlow and colleagues at Duke used five ytterbium-171 ions, with one ion as the electronic qubit and two motional modes as nuclear coordinates, to evolve a wavepacket around a simulated conical intersection for 330 μs; the crescent-shaped density they measured is the interference signature of the geometric phase, and they describe this as the first observation of that phase on a ground-state surface in a molecular-like system.",
      ],
      after: [
        "Both experiments map vibrations onto native bosons (photons or ion motion) instead of encoding them in qubits, which sidesteps the encoding costs of the worked example above. That is the route the review’s linear-optics section anticipated, but it means neither experiment tests the digital, error-corrected dynamics that the complexity argument is about.",
      ],
    },
    {
      heading: "What later work confirmed, sharpened or overturned",
      body: [
        "The table lists later results that bear directly on the review’s claims, each from a source opened for this page. Values are the authors’ reported figures at the date given.",
      ],
      table: {
        caption: "Later work against the review’s claims. Sources: the papers named, opened 29 December 2026.",
        headers: ["Year", "Authors", "Result", "Bearing on the review"],
        rows: [
          ["2015", "Huh, Guerreschi, Peropadre, McClean, Aspuru-Guzik", "Boson sampling with a modified input generates vibronic spectra including Duschinsky rotation", "The basis of section 3.3"],
          ["2018", "Sparrow and colleagues", "Photonic chip simulates vibrational dynamics of six four-atom molecules, water and N-methylacetamide", "Confirms bosonic hardware can run small vibrational dynamics; harmonic model, no advantage claimed"],
          ["2019", "McArdle, Mayorov, Shan, Benjamin, Yuan", "Unitary vibrational coupled cluster ansatz, tested numerically on water and sulfur dioxide", "Fills the digital vibrational-structure gap the review leaves"],
          ["2020", "Sawaya, Menke, Kyaw, Johri, Aspuru-Guzik, Guerreschi", "Unary, binary and Gray encodings compared; up to 33% and 49% savings by choosing encodings", "Turns bosonic modes into qubit costs"],
          ["2022", "Goings and colleagues", "58-orbital P450 active space: about 4.6 million physical qubits, 73 h, 2,158 logical qubits at 0.1% error", "Concrete fault-tolerant cost; about 2,100 physical per logical (computed), below the review’s 10,000"],
          ["2023", "Lee and colleagues (18 authors)", "No evidence yet of exponential advantage for ground-state energies across chemical space", "Sharpens the review’s initial-state caveat"],
          ["2023", "Oh, Lim, Wong, Fefferman, Jiang", "Classical algorithms solve the vibronic boson-sampling problems; “not candidates of quantum advantage”", "Overturns the hope in section 3.3 for that formulation"],
          ["2023", "Whitlow and colleagues", "Trapped-ion simulation of a conical intersection shows the geometric-phase interference pattern", "Supports dynamics as an early target, on analogue hardware"],
          ["2025", "Alexeev and colleagues (30 authors)", "25–100 logical qubits: active spaces of about 25–40 logical qubits; dynamics named as promising; FeMoco needs over 1,000", "Updates the review’s two-track outlook to an early fault-tolerant middle"],
        ],
      },
      after: [
        "The scorecard is mixed in an informative way. The review’s cautious sentences (worst-case results are not practical predictions, phase estimation needs a good starting state, chemical vibronic instances may not be hard) have all been borne out. Its hopeful framing of vibronic boson sampling as an early application has not survived in the form it described, though Oh and colleagues propose a broader vibronic problem where a sampler might still help. Its emphasis on dynamics has held up: the 2025 perspective lists photoinduced charge transfer, vibrational energy redistribution and nonadiabatic transitions as targets, while calling its own timeline a projection, not a guarantee.",
      ],
    },
    {
      heading: "Things the review is often cited for but does not say",
      body: [
        "Long, widely cited reviews get quoted for claims they do not make. Four common ones, set against the text:",
      ],
      bullets: [
        "“Quantum computers will solve chemistry exponentially faster.” The review argues that time evolution is in BQP and that phase estimation is efficient given a good initial state; it says complexity results do not settle practical difficulty and makes no claim of a general exponential speedup for ground states.",
        "“Chemistry is QMA-hard, so quantum computers cannot help.” Also wrong in the other direction: QMA-completeness concerns the worst case, and the review explicitly notes that NP-complete Hartree–Fock is solved routinely.",
        "“Boson sampling computes molecular spectra classically intractably.” The review says some Franck–Condon problems reduce to boson sampling and that it is unclear whether chemical instances are hard.",
        "“You need 10,000 physical qubits per logical qubit.” The review calls this a rough, conservative estimate that depends on hardware, noise and code; later estimates for specific molecules use smaller ratios.",
      ],
    },
    {
      heading: "Open questions the review left, and their status at the end of 2026",
      body: [
        "Is there a family of real molecules for which ground-state energies are classically hard yet a good starting state is cheap to prepare? This was implicit in the review and is the central open question of the 2023 analysis by Lee and colleagues; it remains open.",
        "Where exactly does quantum dynamics overtake the best classical approximate methods, multilayer MCTDH and tensor networks, for a named molecular process? The review made the qualitative case; the 2025 perspective names candidate processes but, like the review, gives no demonstrated crossover.",
        "Which vibrational problems keep a quantum edge once classical vibronic algorithms are counted? Oh and colleagues’ broader vibronic problem and anharmonic, strongly coupled vibrational Hamiltonians are the remaining candidates. The encoding results above show that their qubit cost depends as much on encoding and truncation as on the molecule, so any single resource estimate for them is provisional.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Chemistry in the Age of Quantum Computing (Cao, Romero, Olson and 10 others)",
      url: "https://arxiv.org/abs/1812.09976",
      publisher: "arXiv (Chemical Reviews 119, 10856, 2019; DOI 10.1021/acs.chemrev.8b00803)",
      note: "Opened 29 December 2026. Checked the title, the 13-name author list from Yudong Cao to Alán Aspuru-Guzik, submission on 24 December 2018 and version 2 of 28 December 2018, the DOI and the abstract. The full text at arxiv.org/pdf/1812.09976 was also opened and read for chapters 1 to 3 and the start of chapter 4 (the text the fetch returned ends partway through section 4.1.1): checked the table of contents, affiliations, the introduction’s milestones and closing hopes, the classical methods and limits in section 2.2 (DMRG about 50 orbitals, about 100 for linear molecules; sign problem; MD time scale; MCTDH), sections 2.3.1 and 2.3.2 (overlap requirement, polynomial versus about 2ⁿ, dynamical sign problem), Table 2 and the worst-case caveat, section 3.3 (M = 3N − 6, Duschinsky and Doktorov, permanents, Ryser n·2ⁿ, the random-unitary caveat), Lloyd’s ℓτ²/ε cost and the 10,000-to-1 estimate.",
    },
    {
      title: "Quantum Chemistry in the Age of Quantum Computing, arXiv version 2 (university repository copy)",
      url: "https://opus.lib.uts.edu.au/bitstream/10453/137264/1/1812.09976v2.pdf",
      publisher: "University of Technology Sydney OPUS repository",
      note: "Opened 29 December 2026. Checked the printed table of contents with page numbers for every chapter and subsection (chapter 5 on pages 74 to 126, section 3.3 from page 41, chapter 6 from page 127, references from page 153), and re-read section 3.3 in full, including the statement that it remains unclear whether chemically relevant instances are hard.",
    },
    {
      title: "Quantum Chemistry in the Age of Quantum Computing (library catalogue record)",
      url: "https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_osti_scitechconnect_1800883",
      publisher: "Bibliotheksverbund Bayern catalogue",
      note: "Opened 29 December 2026. Checked the journal citation: Chemical Reviews, volume 119, issue 19, pages 10856–10915, October 2019, DOI 10.1021/acs.chemrev.8b00803.",
    },
    {
      title: "Boson Sampling for Molecular Vibronic Spectra (Huh, Guerreschi, Peropadre, McClean, Aspuru-Guzik)",
      url: "https://arxiv.org/abs/1412.8427",
      publisher: "arXiv (DOI 10.1038/nphoton.2015.153)",
      note: "Opened 29 December 2026. Checked the five authors, submission on 29 December 2014, the DOI, and the abstract’s claim that a boson sampler with a modified input state can generate vibronic spectra including Duschinsky rotations.",
    },
    {
      title: "Resource-efficient digital quantum simulation of d-level systems for photonic, vibrational, and spin-s Hamiltonians (Sawaya, Menke, Kyaw, Johri, Aspuru-Guzik, Guerreschi)",
      url: "https://arxiv.org/pdf/1909.12847",
      publisher: "arXiv full text (DOI 10.1038/s41534-020-0278-0)",
      note: "Opened 29 December 2026. Read the full text, and the abstract page arxiv.org/abs/1909.12847 for the authors, the 27 September 2019 submission, version 3 of 16 July 2020 and the DOI. Checked the qubit counts d for unary and ⌈log₂ d⌉ for binary and Gray, the |3⟩⟨4| + |4⟩⟨3| example (four weight-3 strings in binary), the unit Hamming distance of Gray code, unary terms touching at most two qubits, the five Hamiltonian classes, the savings of up to 33% and 49%, and the conversion cost of roughly 9d entangling gates.",
    },
    {
      title: "Digital quantum simulation of molecular vibrations (McArdle, Mayorov, Shan, Benjamin, Yuan)",
      url: "https://arxiv.org/abs/1811.04069",
      publisher: "arXiv (DOI 10.1039/c9sc01313j)",
      note: "Opened 29 December 2026. Checked the five authors, submission on 9 November 2018 and version 3 of 23 January 2020, the DOI, and the abstract’s unitary vibrational coupled cluster ansatz tested numerically on water and sulfur dioxide.",
    },
    {
      title: "Quantum-inspired classical algorithm for molecular vibronic spectra (Oh, Lim, Wong, Fefferman, Jiang)",
      url: "https://arxiv.org/abs/2202.01861",
      publisher: "arXiv (DOI 10.1038/s41567-023-02308-9)",
      note: "Opened 29 December 2026. Checked the five authors, submission on 3 February 2022 and version 3 of 22 March 2023, the DOI, and the abstract’s claims: the Fock-state version is solved classically with accuracy comparable to a boson sampler via an extension of Gurvits’s algorithm, the Gaussian version is solved exactly, these problems are “not candidates of quantum advantage”, and a broader vibronic problem is proposed.",
    },
    {
      title: "Simulating the vibrational quantum dynamics of molecules using photonics (Sparrow and colleagues)",
      url: "https://www.nature.com/articles/s41586-018-0152-9",
      publisher: "Nature 557, 660–667 (2018)",
      note: "Opened 29 December 2026. Checked the citation and the abstract: harmonic simulations of vibrational dynamics in H₂CS, SO₃, HNCO, HFHF, N₄ and P₄, energy transport in N-methylacetamide, thermal relaxation and anharmonic effects in water, and the feedback search over states favouring an ammonia dissociation pathway.",
    },
    {
      title: "Simulating conical intersections with trapped ions (Whitlow, Jia, Wang, Fang, Kim, Brown)",
      url: "https://arxiv.org/pdf/2211.07319",
      publisher: "arXiv full text, Duke University",
      note: "Opened 29 December 2026. Read the full text, and the listing at web3.arxiv.org/abs/2211.07319 for the dates, version 1 of 14 November 2022 and version 2 of 3 February 2023. Checked the six authors, five ¹⁷¹Yb⁺ ions with one qubit and two motional modes as nuclear coordinates, the 330 μs evolution, the crescent-shaped density from geometric-phase interference, 100 shots per data point, and the authors’ claim of a first observation of the geometric phase on a ground-state surface in a molecular-like system.",
    },
    {
      title: "Is there evidence for exponential quantum advantage in quantum chemistry? (Lee and colleagues)",
      url: "https://arxiv.org/abs/2208.02199",
      publisher: "arXiv (Nature Communications 14, 1952, 2023; DOI 10.1038/s41467-023-37587-6)",
      note: "Opened 29 December 2026. Checked the 18 authors from Seunghoon Lee to Garnet Kin-Lic Chan, the dates (3 August 2022, version 3 of 14 November 2022), the journal reference, and the abstract’s conclusion that evidence for exponential advantage across chemical space has not yet been found for ground-state energy estimation.",
    },
    {
      title: "Reliably assessing the electronic structure of cytochrome P450 on today’s classical computers and tomorrow’s quantum computers (Goings and colleagues)",
      url: "https://www.arxiv.org/pdf/2202.01244",
      publisher: "arXiv full text (PNAS 119(38), e2203533119, 2022)",
      note: "Opened 29 December 2026. Read the full text, and the PubMed Central page for the citation PNAS 119, issue 38, e2203533119, DOI 10.1073/pnas.2203533119, published 12 September 2022. Checked the nine authors, the 58-orbital active space, about 4.6 million (4,624,440) physical qubits and 73 hours at 0.1% error, about 500,000 qubits and 25 hours at 0.001%, 2,158 logical qubits and about 8.5 × 10⁹ Toffolis with tensor hypercontraction, the 1 μs cycle time, and the DMRG cost of 36,564 CPU hours.",
    },
    {
      title: "A Perspective on Quantum Computing Applications in Quantum Chemistry using 25–100 Logical Qubits (Alexeev and colleagues)",
      url: "https://arxiv.org/abs/2506.19337",
      publisher: "arXiv (DOI 10.1021/acs.jctc.5c01038)",
      note: "Opened 29 December 2026. Read the abstract page and the HTML full text of version 2 at arxiv.org/html/2506.19337v2. Checked the 30 authors, submission on 24 June 2025 and version 2 of 30 September 2025, the DOI, the 25–100 logical-qubit framing, active spaces of about 25–40 logical qubits, real-time dynamics named as promising (charge transfer, vibrational energy redistribution, nonadiabatic transitions), FeMoco placed above 1,000 logical qubits, and the statement that the timeline is a projection, not a guarantee.",
    },
  ],
};
