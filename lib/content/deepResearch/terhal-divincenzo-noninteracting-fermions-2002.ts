import type { DeepProfile } from "../deepTypes";

export const terhalDivincenzoNoninteractingFermions2002Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What exactly stays easy: four settings and the object that computes each",
      body: [
        "The paper proves several related statements that are easy to blur. Each fixes a kind of gate, input and measurement, and names the object that gives the answer. In every case the circuit itself is replaced by a small matrix that is the product of the matrices of its gates. The cost of the simulation is the cost of multiplying those matrices and then evaluating a determinant or a Pfaffian of a submatrix.",
        "A Pfaffian needs a short definition, because it is less familiar than a determinant. Take an antisymmetric matrix A with an even number of rows, so that Aⱼᵢ = −Aᵢⱼ. Split its row labels into pairs in every possible way, multiply the entries Aᵢⱼ for the pairs, give each product the sign of the corresponding permutation, and add. For a 4 × 4 matrix there are three pairings and Pf(A) = A₁₂A₃₄ − A₁₃A₂₄ + A₁₄A₂₃. The identity Pf(A)² = det A is what makes Pfaffians fast: a determinant takes polynomial time, and the sign of the Pfaffian can be tracked by a version of elimination as well.",
      ],
      table: {
        caption: "The four settings treated by Terhal and DiVincenzo (full text, Sections II to V), with what is computed and how. Inputs are always occupation-number basis states.",
        headers: ["Setting", "Gates allowed", "Circuit summarised by", "Quantity computed", "Object used"],
        rows: [
          ["Valiant’s class, restricted form (Theorem 1)", "Parity-preserving two-qubit gates on neighbouring qubits", "Quadratic fermion Hamiltonians on neighbouring modes", "Transition probabilities, partial traces over k qubits, samples of k-qubit measurements", "Determinants and Pfaffians"],
          ["Number-conserving (Section III)", "Quadratic hopping terms between any two modes", "n × n unitary V acting on creation operators", "Amplitude ⟨y|U|x⟩ between occupation patterns", "Determinant of a submatrix of V"],
          ["Measurements on subsets (Section III.A)", "As above", "As above", "Probability of a pattern on chosen modes", "Pfaffian via Wick’s theorem, Table I"],
          ["General parity-preserving (Section IV)", "Quadratic terms including pair creation, any two modes", "2n × 2n real orthogonal R in SO(2n) acting on Majoranas", "Probabilities of occupation outcomes", "Pfaffian via Majorana contractions, Table II"],
          ["Adaptive (Section V)", "As in Section IV, chosen after earlier results", "One rotation per stage", "Samples of all measurement rounds", "Ratios of Pfaffians, dimension at most 4kn"],
        ],
      },
      after: [
        "The paper delivers both exact probabilities and samples, the strong form of classical simulation: it computes individual probabilities, not only imitates the output statistics.",
      ],
    },
    {
      heading: "Why neighbouring qubits but any pair of fermions: the sign string at work",
      body: [
        "The Jordan–Wigner transformation writes the annihilation operator for mode j as Z on every qubit before j, then the lowering operator |0⟩⟨1| on qubit j. The Z string supplies the minus sign a fermion picks up when it passes an occupied mode. For two neighbouring modes the string cancels inside quadratic terms: a hopping term a₁†a₂ + a₂†a₁ is a two-qubit operator proportional to X₁X₂ + Y₁Y₂, with nothing on any other qubit. That is why matchgates on neighbours are free fermions.",
        "For modes that are not neighbours the string does not cancel. We checked this on three qubits for this page, with Majorana operators c₂ⱼ = aⱼ + aⱼ† and c₂ⱼ₊₁ = i(aⱼ† − aⱼ), counting modes from 0. The qubit operator X₁Z₂X₃, which has a Z on the middle qubit, equals −i times the product of the second Majorana of mode 0 and the first Majorana of mode 2: a product of two Majoranas, so quadratic and free. The operator X₁X₃, with nothing on the middle qubit, equals −1 times a product of four Majoranas, c₁c₂c₃c₄. It is quartic, an interaction. X₁X₃ looks simpler to a qubit programmer and is the harder one for fermions, which is the content of the paper’s remark that the nearest-neighbour constraint is crucial.",
        "The same calculation explains the matchgate condition. Write a two-qubit gate as a 2 × 2 block A on the even-parity states |00⟩, |11⟩ and a block B on the odd-parity states |01⟩, |10⟩. Jozsa and Miyake describe the allowed gates as those with det A = det B. The table below shows four gates, checked numerically for this page.",
      ],
      table: {
        caption: "The matchgate condition det A = det B for four two-qubit gates, computed for this page. The XY rotation uses angle 0.7, an illustration; any angle gives the same determinants.",
        headers: ["Gate", "det A (on |00⟩, |11⟩)", "det B (on |01⟩, |10⟩)", "Free-fermion gate on neighbours?"],
        rows: [
          ["XY rotation exp(0.35i(XX + YY))", "1", "1", "Yes: a hopping term"],
          ["Fermionic swap, SWAP · CZ", "−1", "−1", "Yes: exchanges two modes with the fermion sign"],
          ["SWAP", "1", "−1", "No"],
          ["CZ", "−1", "1", "No: a density–density interaction"],
        ],
      },
      after: [
        "The plain SWAP fails by a single minus sign on the doubly occupied state, the point Jozsa and Miyake make when they note that det X = −det I. The fermionic swap, which Jozsa and Miyake write as G(Z, X) and attribute to Bravyi and Kitaev, passes. We confirmed that conjugating the mode-0 annihilation operator by the fermionic swap gives the mode-1 operator, while the plain SWAP does not. A circuit that can apply the plain SWAP can move qubits freely without fermion signs, and that is what makes matchgates universal once SWAP is added.",
      ],
    },
    {
      heading: "Worked example: two particles through a three-mode mirror",
      body: [
        "To see the determinant rule and the boson contrast with real numbers, take three modes and the mode matrix U = (1/3) × [[1, 2, 2], [2, 1, −2], [2, −2, 1]]. We chose it for this page because every entry is a simple fraction. Each row has squared entries adding to 1/9 + 4/9 + 4/9 = 1 and any two rows are orthogonal, for example 1·2 + 2·1 + 2·(−2) = 0, so U is orthogonal and therefore unitary. It is a mirror: U = I − 2vvᵀ with v = (1, −1, −1)/√3, and det U = −1.",
        "Put one particle in mode 1 and one in mode 2. Column k of U lists where a particle entering mode k goes: (1/3, 2/3, 2/3) from mode 1 and (2/3, 1/3, −2/3) from mode 2. Two identical particles can reach modes i and j in two ways, first to i and second to j or the reverse, and the amplitude adds the two products with a sign set by the kind of particle.",
        "For fermions the second term has a minus sign, so the amplitude is the 2 × 2 determinant of rows i and j, columns 1 and 2. Rows 1 and 2 give (1·1 − 2·2)/9 = −3/9 = −1/3. Rows 1 and 3 give (1·(−2) − 2·2)/9 = −6/9 = −2/3. Rows 2 and 3 give (2·(−2) − 1·2)/9 = −6/9 = −2/3. The probabilities are 1/9, 4/9 and 4/9, which add to exactly 1. Two fermions cannot leave in the same mode, so these three outcomes are all there is.",
        "For bosons both terms have a plus sign, so the amplitude for i ≠ j is the permanent: rows 1 and 2 give (1 + 4)/9 = 5/9, rows 1 and 3 give (−2 + 4)/9 = 2/9, rows 2 and 3 give (−4 + 2)/9 = −2/9. Bosons can also leave together. For both in mode i the two products are equal, and the amplitude is their sum divided by √2, the normalisation of a doubly occupied mode, which equals √2 times U_{i1}U_{i2}. That gives probabilities 8/81 for mode 1, 8/81 for mode 2 and 32/81 for mode 3. All six boson probabilities add to 81/81 = 1, as they must.",
      ],
      table: {
        caption: "Output probabilities for two particles entering modes 1 and 2 of the three-mode mirror, computed for this page with exact fractions.",
        headers: ["Output modes", "Fermion amplitude (determinant)", "Fermion probability", "Boson permanent", "Boson probability"],
        rows: [
          ["1 and 2", "−1/3", "1/9 = 9/81", "5/9", "25/81"],
          ["1 and 3", "−2/3", "4/9 = 36/81", "2/9", "4/81"],
          ["2 and 3", "−2/3", "4/9 = 36/81", "−2/9", "4/81"],
          ["both in 1", "not allowed", "0", "4/9", "8/81"],
          ["both in 2", "not allowed", "0", "4/9", "8/81"],
          ["both in 3", "not allowed", "0", "−8/9", "32/81"],
          ["Total", "", "1", "", "1"],
        ],
      },
      after: [
        "The same network sends the two kinds of particle to very different places. Fermions favour the outputs that include mode 3, with probability 8/9 in total; bosons end up together in one mode with probability 16/27 ≈ 0.593. With many particles the difference matters: an n-particle amplitude is an n × n determinant or permanent, each a sum of n! signed or unsigned products. Elimination computes the determinant in about n³ steps by exploiting the signs; no comparable method is known for the permanent, which the paper’s discussion describes as much harder to calculate exactly.",
      ],
    },
    {
      heading: "Checking the determinant against a qubit simulation",
      body: [
        "The paper’s Section III claims that a number-conserving free-fermion circuit, run on qubits through the Jordan–Wigner transformation, produces amplitudes equal to these determinants. We tested the claim on the mirror example by brute force. The listing builds the three Jordan–Wigner annihilation operators as 8 × 8 matrices, finds a Hermitian matrix h with U = exp(ih), forms the quadratic Hamiltonian H = Σ hⱼₖ aⱼ†aₖ, exponentiates it to get the 8 × 8 qubit unitary W, and applies W to |110⟩, the state with modes 1 and 2 occupied.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for expm and logm). The three output lines are shown at the end.",
        lines: [
          "import numpy as np",
          "from itertools import combinations",
          "from scipy.linalg import expm, logm",
          "U = np.array([[1, 2, 2], [2, 1, -2], [2, -2, 1]]) / 3   # mode transform",
          "Z, I2 = np.diag([1.0, -1.0]), np.eye(2)",
          "lower = np.array([[0.0, 1.0], [0.0, 0.0]])               # |1> -> |0>",
          "def a(j, n=3):                                           # Jordan–Wigner",
          "    m = np.array([[1.0]])",
          "    for op in [Z] * j + [lower] + [I2] * (n - j - 1):",
          "        m = np.kron(m, op)",
          "    return m",
          "h = logm(U.astype(complex)) / 1j                         # U = exp(ih)",
          "H = sum(h[j, k] * a(j).T @ a(k) for j in range(3) for k in range(3))",
          "W = expm(1j * H)                                         # 8 x 8 circuit",
          "start = a(0).T @ a(1).T @ np.eye(8)[0]                   # |110>",
          "out = W @ start",
          "for r in combinations(range(3), 2):",
          "    bits = ''.join('1' if q in r else '0' for q in range(3))",
          "    amp = out[int(bits, 2)].real",
          "    det = np.linalg.det(U[np.ix_(r, (0, 1))])",
          "    per = U[r[0], 0] * U[r[1], 1] + U[r[0], 1] * U[r[1], 0]",
          "    print(bits, f\"qubit sim {amp:+.4f}  det {det:+.4f}  perm {per:+.4f}\")",
          "# 110 qubit sim -0.3333  det -0.3333  perm +0.5556",
          "# 101 qubit sim -0.6667  det -0.6667  perm +0.2222",
          "# 011 qubit sim -0.6667  det -0.6667  perm -0.2222",
        ],
      },
      after: [
        "The qubit amplitudes match the determinants to four decimals, and the permanents, printed for comparison, do not. Our longer check script also confirms the details the listing relies on: the operators satisfy the fermion anticommutation rules, W maps each creation operator aₖ† to Σⱼ Uⱼₖ aⱼ†, the vacuum is left unchanged, all of the two-particle probability stays in the three listed states, and the three-particle state |111⟩ picks up the amplitude det U = −1.",
      ],
    },
    {
      heading: "Measuring only some modes: from Wick’s theorem to a 2 × 2 determinant",
      body: [
        "When only some detectors are read, Section III.A uses Wick’s theorem: the probability of a pattern on a chosen set of modes is the expectation value of a product of occupation operators nⱼ or 1 − nⱼ, and in a free-fermion state that expectation value reduces to a Pfaffian of two-operator contractions. When the particle number is conserved, and the measured pattern has only occupied modes, the Pfaffian collapses to a determinant of the one-particle correlation matrix Cᵢⱼ = ⟨aᵢ†aⱼ⟩.",
        "In the mirror example with fermions in modes 1 and 2, Cᵢⱼ is the sum over the two input columns of Uᵢₖ Uⱼₖ. Working it out gives 9C = [[5, 4, −2], [4, 5, 2], [−2, 2, 8]]. The diagonal gives the chance of finding a particle in each mode: 5/9 for mode 1, 5/9 for mode 2 and 8/9 for mode 3, adding to 2, the number of particles. The probability that modes 1 and 3 are both occupied is the determinant of the 2 × 2 block for those modes: (5·8 − (−2)·(−2))/81 = 36/81 = 4/9. The probability that mode 3 is occupied and mode 1 is empty is 8/9 − 4/9 = 4/9. Both agree with the full table in the worked example, where the outcome “1 and 3” has probability 4/9 and “2 and 3” also 4/9.",
        "The general case, with pair creation and pair annihilation allowed, needs the Pfaffian itself. For an illustration with integer entries, take the 4 × 4 antisymmetric matrix with A₁₂ = 1, A₁₃ = 2, A₁₄ = 3, A₂₃ = 4, A₂₄ = 5, A₃₄ = 6. Its Pfaffian is 1·6 − 2·5 + 3·4 = 8, and a direct calculation of its determinant gives 64 = 8², as the identity requires. We also checked Pf² = det on a random 6 × 6 antisymmetric matrix with a recursive Pfaffian, 15 pairings in all.",
      ],
    },
    {
      heading: "Feed-forward: why measuring and reacting does not help fermions",
      body: [
        "Section V is the part of the paper that goes furthest beyond Valiant. A circuit runs in stages. At the end of each stage some modes are measured completely in the occupation basis, those modes take no further part, and the gates of the next stage may depend on all results so far. The authors’ Figure 1 draws such a circuit. Their seven-step algorithm samples the first round from a Pfaffian distribution, fixes the results, builds the next stage’s rotation, and samples the next round from a conditional probability that is again a ratio of Pfaffians, this time with contractions that include the earlier results (their Table III).",
        "The matrices grow with each round, but only linearly. The paper bounds the dimension of every Pfaffian by 4kn for k rounds on n modes, so the method is polynomial whenever the number of rounds is. The table gives the bound for three illustrative sizes.",
      ],
      table: {
        caption: "The paper’s bound of 4kn on the dimension of the Pfaffians in the adaptive algorithm, evaluated for illustrative sizes chosen for this page, next to the dimension of the state vector a direct qubit simulation would need.",
        headers: ["Modes n", "Rounds k", "Pfaffian dimension bound 4kn", "State-vector length 2ⁿ"],
        rows: [
          ["50", "1", "200", "≈ 1.13 × 10¹⁵"],
          ["50", "5", "1,000", "≈ 1.13 × 10¹⁵"],
          ["100", "10", "4,000", "≈ 1.27 × 10³⁰"],
        ],
      },
      after: [
        "For photons the same kind of feed-forward is decisive. In the Knill–Laflamme–Milburn scheme, which the abstract cites as quant-ph/0006088, linear optics with photon counting and gates chosen after the counts gives universal quantum computation. Both kinds of linear optics are described by an n × n mode matrix, yet the paper shows that feed-forward gives fermions nothing.",
        "The underlying reason is that measuring a free-fermion state in the occupation basis and keeping one outcome leaves a state that is still free-fermionic on the remaining modes, so every later stage is again a determinant or Pfaffian calculation. Knill’s companion paper gives a structural version of the point. The escape route is a measurement that is not quadratic: the paper cites Bravyi and Kitaev’s result that measuring a quartic fermion operator gives universality.",
      ],
    },
    {
      heading: "What the shortcut saves: a 2ⁿ state vector against an n × n matrix",
      body: [
        "The paper states its costs only as polynomial. For scale, the table compares what a state-vector simulator stores with what the free-fermion method stores, next to the terms in a permanent and the order of a determinant. All figures are computed for this page and count numbers stored or terms summed, not running times.",
        "A two-mode gate in the free-fermion picture changes two rows of the n × n mode matrix. For 50 modes that is about 300 multiplications and additions with the gate’s 2 × 2 block, while a state-vector simulator updates all 2⁵⁰ amplitudes for every two-qubit gate. Storing 2⁵⁰ complex numbers at 16 bytes each takes about 1.8 × 10¹⁶ bytes, or 16 pebibytes.",
      ],
      table: {
        caption: "Storage and term counts for free fermions and for a direct qubit simulation, computed for this page. The n³ column is the usual order of Gaussian elimination for an n × n determinant; constants are left out.",
        headers: ["Modes n", "State-vector amplitudes 2ⁿ", "Mode-matrix entries n²", "Terms in an n × n permanent, n!", "Elimination steps, order n³"],
        rows: [
          ["10", "1,024", "100", "≈ 3.63 × 10⁶", "1,000"],
          ["20", "≈ 1.05 × 10⁶", "400", "≈ 2.43 × 10¹⁸", "8,000"],
          ["30", "≈ 1.07 × 10⁹", "900", "≈ 2.65 × 10³²", "27,000"],
          ["50", "≈ 1.13 × 10¹⁵", "2,500", "≈ 3.04 × 10⁶⁴", "125,000"],
          ["100", "≈ 1.27 × 10³⁰", "10,000", "≈ 9.33 × 10¹⁵⁷", "1,000,000"],
        ],
      },
      after: [
        "The n! column overstates the permanent’s cost, since Ryser’s formula needs roughly 2ⁿ times a polynomial (see this site’s boson sampling pages), but that is still exponential. Jozsa and Miyake add a related count from the circuit side: any free-fermion operation on n qubits can be built from O(n³) nearest-neighbour matchgates, so restricting to neighbours costs only a polynomial factor.",
      ],
    },
    {
      heading: "What came after: inputs, measurements, magic states and experiments",
      body: [
        "Later work kept the paper’s physical picture and pushed on its edges: which inputs and measurements stay easy, which extra ingredient makes the model universal, and what a few such ingredients cost. A separate line used free-fermion circuits as test circuits on hardware. The table lists the follow-ups opened for this page.",
      ],
      table: {
        caption: "Selected follow-ups, as stated on the arXiv pages or full texts opened for this page on 30 December 2026.",
        headers: ["Year", "Authors", "Result", "Bearing on Terhal and DiVincenzo"],
        rows: [
          ["2001", "Knill", "States reachable by fermionic linear optics and particle measurements form the closure of a low-dimensional Lie group; matchgates generate a monoid of extended fermionic linear optics operators", "Explains why measurements do not add power; links the fermion picture to Valiant’s matchcircuits"],
          ["2004", "Bravyi", "Gaussian states and maps over Grassmann variables; simulation of fermionic linear optics reduced to Gaussian integrals", "A cleaner formalism for the same simulation"],
          ["2008", "Jozsa, Miyake", "Product-state inputs with single-qubit output are simulable; matchgates on nearest and next-nearest neighbours are universal", "Extends inputs; pins down where locality matters"],
          ["2011", "Brod, Galvão", "Any parity-preserving gate that is not a matchgate makes matchgates universal", "Shows how thin the easy region is"],
          ["2016", "Brod", "Product inputs, multi-qubit and adaptive computational-basis measurements simulated together", "Unifies the 2002 and 2008 results"],
          ["2019", "Hebenstreit, Jozsa, Kraus, Strelchuk, Yoganathan", "Every pure non-Gaussian fermionic state is a magic state for matchgates", "Fermionic analogue of magic states for Clifford circuits"],
          ["2020", "Google AI Quantum and collaborators", "Givens-rotation free-fermion circuits on up to 12 qubits of Sycamore; H₁₂ fidelity bound 0.9913 after mitigation, 0.010 raw", "Free fermions used as a classically checkable benchmark"],
          ["2023", "Mocherla, Lao, Browne", "Matchgate circuits with m added SWAP, CZ or controlled-phase gates simulated at cost O((en/(m+1))^(2m+2))", "Cost grows smoothly as non-free gates are added"],
        ],
      },
      after: [
        "The Google experiment is worth a closer look because it turns the paper’s theorem into a test. The team prepared Hartree–Fock states, the best single Slater determinant for a molecule, using Givens rotations, two-qubit gates that mix two modes and are free-fermion gates in the paper’s sense. Their full text reports η(N − η) Givens rotations for η electrons in N qubits, each compiled into two √iSWAP gates and three Z rotations; for H₁₂ that is 72 √iSWAP gates and 36 variational parameters. Because the ideal output is a determinant state, the team could compute it classically and compare; the 0.9913 figure is their reported average fidelity lower bound after post-selection, purification and variational optimisation.",
        "For readers who want the modern toolkit, Surace and Tagliacozzo’s lecture notes, posted to arXiv in 2021 and published in SciPost Physics Lecture Notes, give a practical introduction to fermionic Gaussian states, with the transverse-field Ising model as the main example and code in their F_utilities Julia package.",
      ],
    },
    {
      heading: "Common misreadings, and what is still open",
      body: [
        "The paper is often summarised in ways that go further than it does. The list below separates what it shows from what it is sometimes taken to show.",
      ],
      bullets: [
        "Misreading: “fermion systems are classically easy.” The theorem covers only Hamiltonians with quadratic terms. Interacting electrons, the hard case in chemistry and materials, are outside it, and a single quartic measurement or gate gives universality.",
        "Misreading: “the paper proved that bosons are hard.” It argued that its methods fail for bosons because amplitudes become permanents, which are #P-complete to compute exactly. Hardness of sampling bosons was argued later by Aaronson and Arkhipov, and their approximate result depends on two conjectures about permanents of Gaussian matrices.",
        "Misreading: “mid-circuit measurements never help.” The result covers complete occupation measurements. General POVMs were left open by the authors, and non-quadratic measurements do add power.",
      ],
      after: [
        "Some questions raised then are still studied. The authors themselves list three possible outcomes for any added ingredient: it makes the model universal, keeps it classically simulable, or lands somewhere in between, and they suggest the quantum and classical boundary may not be sharp. Brod’s 2016 paper names strong simulation of matchgates with measurements in arbitrary single-qubit bases as open. The magic-state results of 2019 and the 2023 simulation method for circuits with a few non-free gates are attempts to measure how far from free a circuit must be before classical simulation becomes impractical; neither gives a single sharp threshold.",
      ],
    },
  ],
  refs: [
    {
      title: "Classical simulation of noninteracting-fermion quantum circuits (arXiv abstract page)",
      url: "https://arxiv.org/abs/quant-ph/0108010",
      publisher: "arXiv, B. M. Terhal and D. P. DiVincenzo",
      note: "Opened 30 December 2026. Checked the title, the two authors, submission on 1 August 2001 with version 2 on 7 August 2001, the DOI 10.1103/PhysRevA.65.032325, and the abstract: Valiant’s class identified with noninteracting fermions in one dimension, the alternative proof, the extension to arbitrary pairwise interactions and outcome-conditioned gates, and the contrast with bosons citing quant-ph/0006088.",
    },
    {
      title: "Classical simulation of noninteracting-fermion quantum circuits (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0108010",
      publisher: "arXiv, B. M. Terhal and D. P. DiVincenzo",
      note: "Opened 30 December 2026. Full text. Checked the IBM T. J. Watson affiliation, the six sections, Theorem 1 in restricted form, the Jordan–Wigner step and the remark that the nearest-neighbour constraint is crucial, the determinant formula for number-conserving circuits, Wick’s theorem and Pfaffians with Tables I to III, Majorana operators and SO(2n), the seven-step adaptive algorithm with the 4kn bound, the remark that POVMs were not analysed, and the discussion of permanents.",
    },
    {
      title: "Fermionic linear optics and matchgates",
      url: "https://arxiv.org/abs/quant-ph/0108033",
      publisher: "arXiv, E. Knill",
      note: "Opened 30 December 2026. Checked the author, submission on 7 August 2001, and the abstract: reachable states form the closure of a low-dimensional Lie group, matchgates and Valiant’s matchcircuits generate a monoid of extended fermionic linear optics operators, and the reading of such simulations as non-deterministic quantum computation.",
    },
    {
      title: "Matchgates and classical simulation of quantum circuits (full text)",
      url: "https://arxiv.org/pdf/0804.4050",
      publisher: "arXiv, R. Jozsa and A. Miyake",
      note: "Opened 30 December 2026. Full text. Checked the G(A, B) form with det A = det B, the statement that matchgates arose from perfect matchings in graphs, the Valiant citation SIAM J. Computing 31:4, 1229–1254, universality with nearest and next-nearest neighbour gates, SWAP failing by a minus sign, the modified swap G(Z, X), product-state inputs, and Theorem 5 on O(n³) nearest-neighbour gates.",
    },
    {
      title: "Extending matchgates into universal quantum computation",
      url: "https://arxiv.org/abs/1106.1863",
      publisher: "arXiv, D. J. Brod and E. F. Galvão",
      note: "Opened 30 December 2026. Checked the authors, submission on 9 June 2011, the DOI 10.1103/PhysRevA.84.022310, and the abstract: any parity-preserving unitary that is not a matchgate extends matchgates to universality, decided by one local invariant.",
    },
    {
      title: "Lagrangian representation for fermionic linear optics",
      url: "https://arxiv.org/abs/quant-ph/0404180",
      publisher: "arXiv, S. Bravyi",
      note: "Opened 30 December 2026. Checked the author, submission on 30 April 2004 and version 2 on 20 September 2004, and the abstract: Gaussian states and maps over Grassmann variables, the Lagrangian representation of fermionic linear optics, and the reduction of its simulation to Gaussian integrals.",
    },
    {
      title: "Efficient classical simulation of matchgate circuits with generalized inputs and measurements (full text)",
      url: "https://arxiv.org/pdf/1602.03539",
      publisher: "arXiv, D. J. Brod",
      note: "Opened 30 December 2026. Full text. Checked the summary of earlier results (Valiant, Terhal and DiVincenzo, Jozsa and Miyake), the combined simulation of product inputs with multi-qubit and adaptive computational-basis measurements, the weak-simulation limit for arbitrary single-qubit bases, and the open problems listed.",
    },
    {
      title: "All pure fermionic non-Gaussian states are magic states for matchgate computations",
      url: "https://arxiv.org/abs/1905.08584v2",
      publisher: "arXiv, M. Hebenstreit, R. Jozsa, B. Kraus, S. Strelchuk and M. Yoganathan",
      note: "Opened 30 December 2026. Checked the five authors, the dates (21 May 2019, version 2 on 5 September 2019), the DOI 10.1103/PhysRevLett.123.080503, and the abstract’s main result that every pure non-Gaussian fermionic state is a magic state for matchgate circuits.",
    },
    {
      title: "Extending matchgate simulation methods to universal quantum circuits",
      url: "https://arxiv.org/abs/2302.02654",
      publisher: "arXiv, A. Mocherla, L. Lao and D. E. Browne",
      note: "Opened 30 December 2026. Checked the authors, submission on 6 February 2023, and the abstract: circuits with m SWAP, CZ or controlled-phase gates among matchgates, product inputs and Pauli measurements, cost O((en/(m+1))^(2m+2)) for fixed m and exponential scaling when m grows linearly with n.",
    },
    {
      title: "The computational complexity of linear optics",
      url: "https://arxiv.org/abs/1011.3245?context=cs",
      publisher: "arXiv, S. Aaronson and A. Arkhipov",
      note: "Opened 30 December 2026. Checked the authors, submission on 14 November 2010, and the abstract: exact classical sampling would give a collapse of the polynomial hierarchy, approximate sampling under the Permanent-of-Gaussians and Permanent Anti-Concentration conjectures, and the link between noninteracting bosons and the permanent.",
    },
    {
      title: "Hartree-Fock on a superconducting qubit quantum computer (full text)",
      url: "https://arxiv.org/pdf/2004.04174",
      publisher: "arXiv, Google AI Quantum and Collaborators (F. Arute and others)",
      note: "Opened 30 December 2026. Full text, and the abstract page for version 2. Checked the abstract’s 12 qubits, 78 two-qubit gates and 114 one-qubit gates, the Sycamore processor, η(N − η) Givens rotations each of two √iSWAP and three Z rotations, 72 √iSWAP gates for H₁₂, and Table I fidelity bounds (H₁₂ 0.9913 after mitigation, 0.010 raw). DOI 10.1126/science.abb9811.",
    },
    {
      title: "Fermionic Gaussian states: an introduction to numerical approaches",
      url: "https://arxiv.org/abs/2111.08343v1",
      publisher: "arXiv, J. Surace and L. Tagliacozzo",
      note: "Opened 30 December 2026. Checked the authors, submission on 16 November 2021, the DOI 10.21468/SciPostPhysLectNotes.54, and the abstract: a practical introduction to fermionic Gaussian states, the transverse-field Ising model as main example, links to matrix product states, and examples in the F_utilities Julia package.",
    },
  ],
};
