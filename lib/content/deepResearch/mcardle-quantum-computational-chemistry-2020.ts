import type { DeepProfile } from "../deepTypes";

export const mcardleQuantumComputationalChemistry2020Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What the review claims, stated as checkable sentences",
      body: [
        "A review makes claims of a different kind from a research paper. It does not prove that something works; it asserts that certain quantities matter, that certain methods relate in a certain way, and that certain costs are what they are. Those assertions can still be checked one by one, and most of the review’s are exact enough to test with a few lines of code.",
        "Read closely, the opening sections of the review commit to the following. Each item is in the authors’ framing, with the section where it appears in the published version.",
      ],
      bullets: [
        "The target precision for molecular energies is 1.6 × 10⁻³ hartree, and reaching it lets a room-temperature reaction rate be predicted to within a factor of about ten (Section III.A).",
        "Storing a wavefunction costs N⌈log₂M⌉ qubits in a first-quantised basis-set encoding and M qubits in second quantisation (Sections III.B and IV.A).",
        "A second-quantised molecular Hamiltonian has at most order M⁴ terms; the Hubbard model has order M (Section III.B).",
        "Jordan–Wigner operators carry Pauli weight of order M, Bravyi–Kitaev operators order log₂M, and electron-number and spin conservation let two qubits be removed (Sections IV.B and IV.C).",
        "Error-corrected machines need around 10³ to 10⁴ physical qubits per logical qubit at a surface-code threshold near 1%, so near-term chemistry must rely on algorithms that tolerate noise (Section II.A).",
      ],
      after: [
        "The worked sections below test the first four of these on small molecules. The fifth is a forecast about hardware, and the section on later resource estimates shows how it has played out for one benchmark molecule.",
      ],
    },
    {
      heading: "How the review changed between the 2018 preprint and the 2020 journal version",
      body: [
        "Version 1 of the preprint (30 August 2018) and version 3 (27 January 2020, the published text) share a skeleton of eight sections, but the second half was substantially rewritten. Comparing the two contents lists shows where the field moved during those seventeen months. The reference list starts on page 38 in version 1 and on page 52 in version 3, so the main text grew by roughly 14 pages.",
      ],
      table: {
        caption: "Contents of arXiv 1808.10402 version 1 and version 3, compared for this page from the two PDFs. Headings are shortened.",
        headers: ["Topic", "Version 1 (2018)", "Version 3 (2020, published)"],
        rows: [
          ["Second-quantised encodings", "Jordan–Wigner, parity, Bravyi–Kitaev, other methods", "Jordan–Wigner, Bravyi–Kitaev, locality-preserving mappings"],
          ["Resource reduction", "Hamiltonian reduction only", "Hamiltonian reduction plus low-rank decomposition"],
          ["Phase estimation", "One subsection", "Implementation, state preparation, product formulas, advanced simulation, cost by basis type, outstanding problems"],
          ["Variational methods", "Implementation, ansätze, optimisation", "Ansätze in three families, a separate measurement subsection, optimisation"],
          ["Excited states", "Witness-assisted, SWAP test, folded spectrum, subspace expansion", "Subspace expansion, overlap-based, contraction methods"],
          ["Error mitigation", "Richardson, linear and exponential extrapolation, cancellation, subspace expansion, QVECTOR, stabiliser methods", "Extrapolation, cancellation, subspace expansion, symmetry methods, other"],
          ["Closing discussion", "Classical limits, quantum resources, near-future outlook, target problems", "Classical limits, medium-to-long-term resources, near-to-medium-term resources, outlook"],
        ],
      },
      after: [
        "Two shifts stand out. Phase estimation grew from a short subsection into a chapter that compares Gaussian orbitals, plane waves, the Hubbard model and grids, which reflects the rapid progress in fault-tolerant cost estimates in 2018 and 2019. And the low-rank factorisation of the two-electron integrals entered as its own topic; that technique is what drove the large reductions in FeMoco estimates discussed further down. The near-term chapters, by contrast, were consolidated: specific named methods were folded into broader families.",
      ],
    },
    {
      heading: "Worked example: qubits and determinants for H₂ and LiH in three basis sets",
      body: [
        "The review’s basis-set section gives the ingredients needed to count. It states that a minimal STO-3G basis for lithium contains the five functions 1s, 2s, 2px, 2py and 2pz; that cc-pVDZ gives hydrogen five basis functions and lithium 14; and it describes 6-31G as split-valence, meaning core orbitals get one function and valence orbitals two. Hydrogen in STO-3G has one function. From the 6-31G definition, hydrogen gets two (1s and 1s′) and lithium gets 1 + 2 × (1 + 3) = 9: one core 1s, and two copies each of the valence 2s and three 2p functions.",
        "Adding the atoms gives K spatial orbitals for each molecule, and M = 2K spin orbitals. The review’s formulas then give qubit counts directly: M in second quantisation, M − 2 after removing the two symmetry qubits, and N⌈log₂M⌉ in first quantisation. The number of determinants with equal numbers of up and down electrons, C(K, N/2)², measures the size of the exact problem that full configuration interaction would diagonalise.",
        "Take LiH in cc-pVDZ step by step. Lithium contributes 14 functions and hydrogen 5, so K = 19 and M = 38. Second quantisation needs 38 qubits, or 36 after tapering. LiH has N = 4 electrons and ⌈log₂38⌉ = 6, so first quantisation needs 4 × 6 = 24 qubits. With two electrons of each spin, the determinant count is C(19, 2)² = 171² = 29,241.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Basis-function counts as stated above; formulas from Sections III.B and IV of the review.",
        lines: [
          "import math",
          "rows = [(\"H2\", \"STO-3G\", 2, 2), (\"H2\", \"6-31G\", 4, 2), (\"H2\", \"cc-pVDZ\", 10, 2),",
          "        (\"LiH\", \"STO-3G\", 6, 4), (\"LiH\", \"6-31G\", 11, 4), (\"LiH\", \"cc-pVDZ\", 19, 4)]",
          "for mol, basis, K, n in rows:",
          "    M = 2 * K",
          "    first = n * math.ceil(math.log2(M))",
          "    dets = math.comb(K, n // 2) ** 2",
          "    print(mol, basis, M, M - 2, first, dets)",
          "# output (molecule, basis, 2nd-quantised, tapered, 1st-quantised, determinants):",
          "# H2 STO-3G 4 2 4 4",
          "# H2 6-31G 8 6 6 16",
          "# H2 cc-pVDZ 20 18 10 100",
          "# LiH STO-3G 12 10 16 225",
          "# LiH 6-31G 22 20 20 3025",
          "# LiH cc-pVDZ 38 36 24 29241",
        ],
      },
      after: [
        "The printed rows show two things the review’s formulas imply but do not tabulate in its early sections. First, the cheaper encoding depends on the molecule: for LiH in STO-3G, first quantisation needs 16 qubits against 12, while for LiH in cc-pVDZ it needs 24 against 38. Searching M = 2, 3, 4 and so on for the first value where N⌈log₂M⌉ < M gives M = 7 for two electrons, M = 21 for four and M = 61 for ten, so first quantisation pays only when the basis is large compared with the number of electrons. Second, all six problems are tiny for a classical computer: 29,241 determinants is a matrix any laptop diagonalises. The review’s own Section VII examples sit in this same range, chosen to teach rather than to challenge.",
      ],
    },
    {
      heading: "Counting Hamiltonian terms: from 15 Pauli strings to 189,526",
      body: [
        "Qubits are only half of the cost. The other half is the number of Pauli strings in the qubit Hamiltonian, because each must be measured in a variational algorithm and simulated in phase estimation. The review states the bound, at most order M⁴ terms. This page counted the actual strings by building every one-electron term a†ₚa_q and two-electron term a†ₚa†_q a_r a_s from the spatial integrals, mapping each ladder operator to Pauli operators with Jordan–Wigner, and collecting the distinct strings. The construction was checked against explicit 2ᴹ × 2ᴹ matrices for K = 1, 2 and 3.",
        "Two versions were counted. In the generic case the integrals are random numbers that obey only the eightfold permutation symmetry of real orbitals, which gives an upper bound for that basis size. Fitting the counts for K = 1 to 8 gives exactly 1.5K⁴ − K³ + 2.5K² + 1 strings including the identity, and the formula reproduced direct counts at K = 10 and K = 19. In the second version, integrals that point-group symmetry forces to zero were removed: for H₂, gerade and ungerade labels on the two orbitals; for LiH in STO-3G, the C₂v labels A₁ for the four σ orbitals and B₁ and B₂ for 2px and 2py.",
      ],
      table: {
        caption: "Jordan–Wigner Pauli-string counts including the identity, computed for this page. The generic column assumes no spatial symmetry; the symmetry column uses only selection rules, not real integral values.",
        headers: ["System", "Spatial orbitals K", "Qubits M", "M⁴", "Generic strings", "With symmetry selection rules"],
        rows: [
          ["H₂ STO-3G", "2", "4", "256", "27", "15"],
          ["H₂ 6-31G", "4", "8", "4,096", "361", "not counted"],
          ["LiH STO-3G", "6", "12", "20,736", "1,819", "631"],
          ["LiH STO-3G, Li 1s frozen", "5", "10", "10,000", "876", "276"],
          ["H₂ cc-pVDZ", "10", "20", "160,000", "14,251", "not counted"],
          ["LiH 6-31G", "11", "22", "234,256", "20,934", "not counted"],
          ["LiH cc-pVDZ", "19", "38", "2,085,136", "189,526", "not counted"],
        ],
      },
      after: [
        "The leading term 1.5K⁴ equals (3/32)M⁴, so the generic count approaches about 9.4% of M⁴; at K = 19 it is already 9.1%. The review’s order-M⁴ statement is therefore tight in exponent but generous in prefactor by about a factor of ten. Symmetry matters more than the prefactor at this size: it cut the count to 56% of the generic value for H₂ and to 35% for LiH. Freezing the lithium 1s orbital, an example of the orbital reduction in the review’s Section III.E, took LiH from 12 qubits and 631 strings to 10 qubits and 276 strings, and tapering would remove two more qubits. Real integral values can add a few accidental zeros; the 15 and 631 here come from symmetry alone.",
        "The jump from 631 strings in a minimal basis to roughly 190,000 in cc-pVDZ, for the same four-electron molecule, is the practical reason the review spends a full section on basis sets. A chemically meaningful basis multiplies the measurement burden of a variational algorithm by hundreds before any question of noise arises.",
      ],
    },
    {
      heading: "Chemical accuracy in five units, and the order-of-magnitude rate claim",
      body: [
        "The review fixes chemical accuracy at 1.6 × 10⁻³ hartree and quotes 1 hartree as 27.211 eV. Different communities use different units for the same target, so the table below converts it with the CODATA 2022 factors published by NIST. The site’s quantum chemistry lesson already converts it to kcal/mol (1.6 mHa is about 1.004 kcal/mol), so that unit is not repeated here.",
      ],
      table: {
        caption: "1.6 × 10⁻³ hartree expressed in other units, computed for this page from the NIST CODATA 2022 hartree relationships (1 Eh = 27.211386245981 eV = 2.1947463136314 × 10⁷ m⁻¹ = 6.5796839204999 × 10¹⁵ Hz = 3.1577502480398 × 10⁵ K).",
        headers: ["Unit", "Value of 1.6 mEh", "Who uses it"],
        rows: [
          ["electronvolt", "0.04354 eV", "physicists, band-structure work"],
          ["millielectronvolt", "43.54 meV", "materials and device physics"],
          ["wavenumber", "351.2 cm⁻¹", "spectroscopy"],
          ["temperature equivalent", "505.2 K", "thermal comparisons, E/k_B"],
          ["frequency", "10.53 THz", "phase estimation, E/h"],
        ],
      },
      after: [
        "The review’s justification can be tested with the same numbers. In transition-state theory the rate depends on exp(−ΔE/k_BT). An error of 1.6 mEh in a barrier, at 298.15 K, changes the rate by exp(505.24/298.15) = exp(1.6946) ≈ 5.44. That is within one order of magnitude, as the review says. A tenfold larger error, 16 mEh, would change the rate by a factor of about 2.3 × 10⁷, which is why a calculation that is merely qualitatively right is of little use for kinetics. The 10.53 THz frequency is a reminder of what phase estimation must resolve: energies are read as phases, and the precision target fixes how long the controlled evolutions must run.",
      ],
    },
    {
      heading: "After the review: FeMoco estimates from 2017 to 2021",
      body: [
        "The review’s long-term chapter leans on the 2017 study by Markus Reiher and colleagues, who estimated the cost of simulating the iron–molybdenum cofactor of nitrogenase (FeMoco) in an active space of 54 electrons in 54 orbitals, that is 108 spin orbitals, using Trotter-based phase estimation. Within two years of the review’s publication that estimate had been redone several times on the same Hamiltonian, each time by changing how the two-electron integrals are represented.",
        "Joonho Lee, Ryan Babbush and colleagues collected the results in Table III of their 2021 tensor-hypercontraction paper. They report Reiher’s Trotter numbers as half the T-gate count, since in the surface code a Toffoli costs roughly two T gates, so the rows below compare like with like.",
      ],
      table: {
        caption: "Resources to simulate FeMoco on the Reiher et al. Hamiltonian, as reported by Lee et al. (2021), Table III. Authors’ reported values; ratios computed for this page.",
        headers: ["Method (paper)", "Logical qubits", "Toffoli count", "Toffolis relative to 2017"],
        rows: [
          ["Trotter (Reiher et al., 2017)", "111", "5.0 × 10¹³", "1"],
          ["Single factorisation (Berry et al.)", "3,320", "9.5 × 10¹⁰", "1/526"],
          ["Sparse (Berry et al.)", "2,190", "8.8 × 10¹⁰", "1/568"],
          ["Double factorisation (von Burg et al.)", "3,725", "1.0 × 10¹⁰", "1/5,000"],
          ["Tensor hypercontraction (Lee et al.)", "2,142", "5.3 × 10⁹", "1/9,434"],
        ],
      },
      after: [
        "Three readings follow from the table. The Toffoli count fell by a factor of about 9,400, close to four orders of magnitude, through algorithmic change alone. The logical-qubit count rose by a factor of about 19 for tensor hypercontraction and 34 for double factorisation, because block encodings use large ancilla registers to load integrals. And the best estimate is still large: Lee and colleagues translate it into about four million physical qubits and under four days at 1 µs surface-code cycles and 0.1% gate error, or about one million qubits and under two days at 0.01% error.",
        "Von Burg and colleagues applied double factorisation to a ruthenium catalyst for converting carbon dioxide to methanol, with active spaces of 52 to 65 orbitals, and summarised the cost as roughly 10¹⁰ to 10¹¹ Toffoli gates and about 4,000 logical qubits; they report the cost growing as about N^3.25 in the number of orbitals. Their own comparison table lists Reiher’s 2017 approach at 1.5 × 10¹⁴ Toffolis and 142 qubits, a different accounting from Lee and colleagues’ table, so figures from different papers should not be compared without checking which convention each uses. The deeper treatment of these estimates is on this site’s pages for the Reiher, von Burg and tensor-hypercontraction papers.",
      ],
    },
    {
      heading: "Hardware runs since 2020, against the review’s near-term chapter",
      body: [
        "The review’s near-term chapter assumed variational algorithms on tens to perhaps a hundred noisy qubits, helped by error mitigation. The largest published chemistry runs since then have taken a different hybrid shape. In a study first posted in May 2024, Javier Robledo-Moreno, Mario Motta and colleagues used an IBM Heron processor to sample electron configurations and the Fugaku supercomputer to diagonalise the Hamiltonian in the subspace those samples span, a method called sample-based quantum diagonalisation. The quantum processor proposes; the classical machine computes the energy, which is therefore an upper bound on the true ground-state energy.",
      ],
      table: {
        caption: "Systems in Robledo-Moreno et al. (2024 preprint, Science Advances DOI 10.1126/sciadv.adu9991), as reported by the authors; spin-orbital counts computed for this page.",
        headers: ["System", "Active space (electrons, orbitals)", "Spin orbitals 2K", "Qubits reported", "Authors’ comparison"],
        rows: [
          ["N₂, cc-pVDZ", "(10, 26)", "52", "58", "within tens of mEh of heat-bath CI along the curve"],
          ["[2Fe-2S], TZP-DKH", "(30, 20)", "40", "45", "simulations suggest subspaces could beat heat-bath CI; not shown on hardware"],
          ["[4Fe-4S], TZP-DKH", "(54, 36)", "72", "77", "worse than other classical methods"],
        ],
      },
      after: [
        "Measured against the review, these results answer some questions and sharpen others. Circuits of 77 qubits and 10,570 gates ran, which is well past the 50-qubit simulation boundary the review cites. But the energies were tens of millihartree from the classical reference for N₂, more than ten times the 1.6 mEh target, and the authors do not claim to beat classical methods on any hardware experiment. The method also avoids estimating an energy from noisy expectation values, which is the setting the review’s error-mitigation chapter was written for. In 2020, Google Quantum AI’s Hartree–Fock experiment had used a dozen qubits; its details are on this site’s own page for that paper.",
      ],
    },
    {
      heading: "The 2023 advantage debate and what it changed in the review’s argument",
      body: [
        "The review’s case for quantum chemistry rests on a familiar picture: the exact wavefunction grows exponentially, phase estimation costs grow polynomially, so a large enough fault-tolerant machine wins. Seunghoon Lee, Garnet Chan and 16 co-authors tested that picture in a 2023 Nature Communications paper and concluded that evidence for exponential advantage across chemical space had yet to be found.",
        "Their argument has two halves. Phase estimation costs roughly poly(1/S) times a polynomial in system size, where S measures the overlap between the prepared state and the true ground state, so the cost is only polynomial if the overlap does not shrink exponentially. They report that the weight of the best single determinant falls exponentially with the number of metal centres in iron–sulfur clusters, to about 10⁻⁷ for FeMoco. As this page’s own arithmetic: if a prepared state has weight 10⁻⁷ on the ground state, phase estimation returns the ground-state energy on about one run in ten million. The second half is classical: on their test systems, coupled cluster for single-reference molecules and tensor networks for model lattices showed polynomial cost at fixed error per unit of system size.",
        "The authors stress that these are numerical experiments, not proofs, and that polynomial speedups may still be useful. The effect on the field has been to move attention from asymptotic arguments to explicit comparisons on named molecules, and to the state-preparation step that the review treats in one subsection of Section V. The 2025 perspective led by Yuri Alexeev reflects this: it targets early fault-tolerant machines of roughly 25 to 100 logical qubits and lists multireference charge-transfer and conical-intersection states as the problems where classical methods are weakest.",
      ],
    },
    {
      heading: "What the review is often cited for, and what it leaves open",
      body: [
        "Because it is long and well indexed, the review is often cited for statements it makes only in passing or not at all. Three are worth separating.",
      ],
      bullets: [
        "Cited as showing that about 100 logical qubits suffice for useful chemistry. Section IV.A says molecules and Hubbard models could be simulated with around 100 logical qubits, in a passage comparing storage with grid methods, and defers costs to Section VIII.B; storage is not the dominant cost, as the 2,142-qubit FeMoco estimate shows.",
        "Cited as recommending Bravyi–Kitaev over Jordan–Wigner. It reports one comparative study favouring Bravyi–Kitaev and explains why the advantage depends on the operator; it does not make a universal recommendation.",
        "Cited as evidence that variational methods will reach chemical accuracy on noisy hardware. It presents them as the near-term candidate and surveys mitigation, but it lists measurement cost, optimisation and noise as unresolved.",
      ],
      after: [
        "Several of the questions the review closes on remain open at the end of 2026. No experiment has computed a molecular energy to chemical accuracy for a system beyond exact classical reach. The cost of preparing a good initial state for phase estimation is still not bounded for the strongly correlated molecules that motivate the field. And the gap between the best fault-tolerant estimates, millions of physical qubits for days, and machines available today remains several orders of magnitude, a gap this page records as reported by the cited authors rather than forecasting when it closes.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum computational chemistry (arXiv abstract page, 1808.10402)",
      url: "https://arxiv.org/abs/1808.10402",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Confirmed title, the five authors, versions v1 (30 August 2018), v2 (17 January 2019) and v3 (27 January 2020), the journal reference Rev. Mod. Phys. 92, 015003 (2020), the DOI 10.1103/RevModPhys.92.015003, the v3 comment on what was revised, and the abstract.",
    },
    {
      title: "Quantum computational chemistry (full text, arXiv PDF versions 3 and 1)",
      url: "https://arxiv.org/pdf/1808.10402",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Read the full text of the current version through Section IV and the full contents list, plus the contents list of version 1. Checked affiliations, the 1.6 × 10⁻³ hartree definition and Eyring argument, the 50-qubit, 1% threshold and 10³–10⁴ overhead statements, the basis-function counts for Li and H, CCSD and CCSD(T) scalings, the N⌈log₂M⌉ and 96-qubit grid statements, Jordan–Wigner and Bravyi–Kitaev weights, the 86-molecule comparison and the M − 2 qubit reduction. Sections V to VIII were not available in the text read.",
    },
    {
      title: "Quantum Chemistry in the Age of Quantum Computing (Cao et al.)",
      url: "https://arxiv.org/abs/1812.09976",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the 13-author list including Aspuru-Guzik, submission on 24 December 2018, the DOI 10.1021/acs.chemrev.8b00803 and the abstract’s statement of its dual audience.",
    },
    {
      title: "Elucidating Reaction Mechanisms on Quantum Computers (Reiher et al.)",
      url: "https://arxiv.org/abs/1605.03590",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked authors, submission in May 2016, the PNAS DOI and the abstract’s nitrogenase test case with error-correction overhead included in the estimates.",
    },
    {
      title: "Quantum computing enhanced computational catalysis (von Burg et al.)",
      url: "https://arxiv.org/pdf/2007.14460",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Read the full text and checked Table II (Reiher 2017 Trotter listed at 1.5 × 10¹⁴ Toffolis and 142 qubits; double factorisation 2.3 × 10¹⁰ and 3,600 qubits at 1 mHa), the 52–65 orbital active spaces, the summary of 10¹⁰–10¹¹ Toffolis and about 4,000 logical qubits, and the N^3.25 scaling.",
    },
    {
      title: "Even more efficient quantum computations of chemistry through tensor hypercontraction (Lee et al.)",
      url: "https://arxiv.org/pdf/2011.03494",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Read the full text and checked Table III rows for the Reiher Hamiltonian (Trotter 111 qubits and 5.0 × 10¹³; single factorisation 3,320 and 9.5 × 10¹⁰; sparse 2,190 and 8.8 × 10¹⁰; double factorisation 3,725 and 1.0 × 10¹⁰; THC 2,142 and 5.3 × 10⁹), the footnote on halving T counts, and the four million qubits, under four days at 0.1% error and one million, under two days at 0.01% statements.",
    },
    {
      title: "Is there evidence for exponential quantum advantage in quantum chemistry? (Lee et al.)",
      url: "https://arxiv.org/pdf/2208.02199",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Read the full text and checked the Nature Communications 14, 1952 (2023) reference, the poly(1/S) cost argument, the exponential fall of best-determinant weight with metal centres to about 10⁻⁷ for FeMoco, the coupled-cluster and tensor-network scaling tests, and the conclusion that evidence across chemical space has yet to be found.",
    },
    {
      title: "Chemistry Beyond the Scale of Exact Diagonalization on a Quantum-Centric Supercomputer (Robledo-Moreno et al.)",
      url: "https://arxiv.org/pdf/2405.05068",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Read the full text and checked the Heron processor and Fugaku pairing, circuits of up to 77 qubits and 10,570 gates, active spaces (10e, 26o), (30e, 20o) and (54e, 36o) with 58, 45 and 77 qubits, the tens-of-mEh agreement with heat-bath CI for N₂, and the statement that [4Fe-4S] results were worse than other classical methods.",
    },
    {
      title: "Hartree-Fock on a superconducting qubit quantum computer (Google AI Quantum and collaborators)",
      url: "https://arxiv.org/abs/2004.04174",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the 82-author list, the Science DOI 10.1126/science.abb9811 and the abstract’s largest run of a dozen qubits, 78 two-qubit and 114 one-qubit gates on hydrogen chains and diazene.",
    },
    {
      title: "Hybrid quantum-classical algorithms and quantum error mitigation (Endo, Cai, Benjamin, Yuan)",
      url: "https://arxiv.org/abs/2011.01382",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the four authors, three of them co-authors of the 2020 review, submission on 2 November 2020, the Journal of the Physical Society of Japan DOI and the abstract’s two topics.",
    },
    {
      title: "A Perspective on Quantum Computing Applications in Quantum Chemistry using 25–100 Logical Qubits (Alexeev et al.)",
      url: "https://arxiv.org/abs/2506.19337",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the 30-author list led by Yuri Alexeev, versions of June and September 2025, the JCTC DOI 10.1021/acs.jctc.5c01038, and the abstract’s focus on 25–100 logical qubits and on charge-transfer and conical-intersection targets.",
    },
    {
      title: "CODATA 2022 energy conversion factors",
      url: "https://pml.nist.gov/cuu/pdf/factors_2022.pdf",
      publisher: "NIST",
      note: "Opened 29 December 2026. Checked the hartree relationships 1 Eh = 4.3597447222060 × 10⁻¹⁸ J, 27.211386245981 eV, 2.1947463136314 × 10⁷ m⁻¹, 6.5796839204999 × 10¹⁵ Hz and 3.1577502480398 × 10⁵ K used in the unit table.",
    },
  ],
};
